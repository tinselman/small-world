(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Cp="modulepreload",Pp=function(o,t){return new URL(o,t).href},Zh={},ou=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=Promise.allSettled(e.map(c=>{if(c=Pp(c,n),c in Zh)return;Zh[c]=!0;const f=c.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!n)for(let p=r.length-1;p>=0;p--){const m=r[p];if(m.href===c&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const u=document.createElement("link");if(u.rel=f?"stylesheet":Cp,f||(u.as="script"),u.crossOrigin="",u.href=c,l&&u.setAttribute("nonce",l),document.head.appendChild(u),f)return new Promise((p,m)=>{u.addEventListener("load",p),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return i.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eh="186",Lp=0,Kh=1,Ip=2,ha=1,ru=2,Go=3,bs=0,gn=1,En=2,Di=0,$o=1,gi=2,Jh=3,Qh=4,Dp=5,eo=100,Up=101,Np=102,kp=103,Fp=104,zp=200,Op=201,Bp=202,Vp=203,au=204,cu=205,Gp=206,Hp=207,Wp=208,Xp=209,qp=210,Yp=211,$p=212,Zp=213,Kp=214,al=0,cl=1,ll=2,ir=3,hl=4,fl=5,dl=6,ul=7,nh=0,Jp=1,Qp=2,ui=0,lu=1,hu=2,fu=3,ih=4,du=5,uu=6,pu=7,mu=300,ws=301,ao=302,sc=303,oc=304,Wa=306,pl=1e3,Li=1001,ml=1002,ln=1003,jp=1004,vr=1005,mn=1006,rc=1007,vs=1008,In=1009,gu=1010,xu=1011,sr=1012,sh=1013,xi=1014,Dn=1015,vi=1016,oh=1017,rh=1018,or=1020,vu=35902,_u=35899,Mu=1021,yu=1022,Un=1023,zi=1026,_s=1027,ah=1028,ch=1029,Es=1030,lh=1031,hh=1033,fa=33776,da=33777,ua=33778,pa=33779,gl=35840,xl=35841,vl=35842,_l=35843,Ml=36196,yl=37492,Sl=37496,bl=37488,wl=37489,Ea=37490,El=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Ll=37813,Il=37814,Dl=37815,Ul=37816,Nl=37817,kl=37818,Fl=37819,zl=37820,Ol=37821,Bl=36492,Vl=36494,Gl=36495,Hl=36283,Wl=36284,Ta=36285,Xl=36286,t0=3200,e0=3201,ql=0,n0=1,ts="",an="srgb",Aa="srgb-linear",Ra="linear",Pe="srgb",ac=7680,i0=519,s0=512,o0=513,r0=514,fh=515,a0=516,c0=517,dh=518,l0=519,Su=35044,jh="300 es",di=2e3,rr=2001;function h0(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ca(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function f0(){const o=Ca("canvas");return o.style.display="block",o}const tf={};function Pa(...o){const t="THREE."+o.shift();console.log(t,...o)}function bu(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function qt(...o){o=bu(o);const t="THREE."+o.shift();{const e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function ye(...o){o=bu(o);const t="THREE."+o.shift();{const e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function so(...o){const t=o.join(" ");t in tf||(tf[t]=!0,qt(...o))}function d0(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const u0={[al]:cl,[ll]:dl,[hl]:ul,[ir]:fl,[cl]:al,[dl]:ll,[ul]:hl,[fl]:ir};class Rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ef=1234567;const Zo=Math.PI/180,ar=180/Math.PI;function Ui(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[o&255]+dn[o>>8&255]+dn[o>>16&255]+dn[o>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function xe(o,t,e){return Math.max(t,Math.min(e,o))}function uh(o,t){return(o%t+t)%t}function p0(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function m0(o,t,e){return o!==t?(e-o)/(t-o):0}function Ko(o,t,e){return(1-e)*o+e*t}function g0(o,t,e,n){return Ko(o,t,1-Math.exp(-e*n))}function x0(o,t=1){return t-Math.abs(uh(o,t*2)-t)}function v0(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function _0(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function M0(o,t){return o+Math.floor(Math.random()*(t-o+1))}function y0(o,t){return o+Math.random()*(t-o)}function S0(o){return o*(.5-Math.random())}function b0(o){o!==void 0&&(ef=o);let t=ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function w0(o){return o*Zo}function E0(o){return o*ar}function T0(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function A0(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function R0(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function C0(o,t,e,n,i){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+n)/2),f=r((t+n)/2),d=s((t-n)/2),h=r((t-n)/2),u=s((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":o.set(a*f,l*d,l*h,a*c);break;case"YZY":o.set(l*h,a*f,l*d,a*c);break;case"ZXZ":o.set(l*d,l*h,a*f,a*c);break;case"XZX":o.set(a*f,l*p,l*u,a*c);break;case"YXY":o.set(l*u,a*f,l*p,a*c);break;case"ZYZ":o.set(l*p,l*u,a*f,a*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Le(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Fe={DEG2RAD:Zo,RAD2DEG:ar,generateUUID:Ui,clamp:xe,euclideanModulo:uh,mapLinear:p0,inverseLerp:m0,lerp:Ko,damp:g0,pingpong:x0,smoothstep:v0,smootherstep:_0,randInt:M0,randFloat:y0,randFloatSpread:S0,seededRandom:b0,degToRad:w0,radToDeg:E0,isPowerOfTwo:T0,ceilPowerOfTwo:A0,floorPowerOfTwo:R0,setQuaternionFromProperEuler:C0,normalize:Le,denormalize:Qn};class Yt{static{Yt.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],f=n[i+2],d=n[i+3],h=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(d!==m||l!==h||c!==u||f!==p){let x=l*h+c*u+f*p+d*m;x<0&&(h=-h,u=-u,p=-p,m=-m,x=-x);let g=1-a;if(x<.9995){const v=Math.acos(x),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+m*a}else{l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+m*a;const v=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=v,c*=v,f*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],d=s[r],h=s[r+1],u=s[r+2],p=s[r+3];return t[e]=a*p+f*d+l*u-c*h,t[e+1]=l*p+f*h+c*d-a*u,t[e+2]=c*p+f*u+a*h-l*d,t[e+3]=f*p-a*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),d=a(s/2),h=l(n/2),u=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(f-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+f)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+r*a+i*c-s*l,this._y=i*f+r*l+s*a-n*c,this._z=s*f+r*c+n*l-i*a,this._w=r*f-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{static{R.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),f=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+l*c+r*d-a*f,this.y=n+l*f+a*c-s*d,this.z=i+l*d+s*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cc=new R,nf=new Ee;class Qt{static{Qt.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],m=i[0],x=i[3],g=i[6],v=i[1],M=i[4],y=i[7],S=i[2],w=i[5],E=i[8];return s[0]=r*m+a*v+l*S,s[3]=r*x+a*M+l*w,s[6]=r*g+a*y+l*E,s[1]=c*m+f*v+d*S,s[4]=c*x+f*M+d*w,s[7]=c*g+f*y+d*E,s[2]=h*m+u*v+p*S,s[5]=h*x+u*M+p*w,s[8]=h*g+u*y+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*r*f-e*a*c-n*s*f+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*r-a*c,h=a*l-f*s,u=c*s-r*l,p=e*d+n*h+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=d*m,t[1]=(i*c-f*n)*m,t[2]=(a*n-i*r)*m,t[3]=h*m,t[4]=(f*e-i*l)*m,t[5]=(i*s-a*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return so("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return so("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return so("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lc=new Qt,sf=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){const o={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Pe&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Pe&&(i.r=oo(i.r),i.g=oo(i.g),i.b=oo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?Ra:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return so("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return so("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Aa]:{primaries:t,whitePoint:n,transfer:Ra,toXYZ:sf,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:sf,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),o}const _e=P0();function Ni(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ds;class L0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Ca("canvas")),Ds.width=t.width,Ds.height=t.height;const i=Ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ca("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ni(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let I0=0;class ph{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(hc(i[r].image)):s.push(hc(i[r]))}else s=hc(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function hc(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?L0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let D0=0;const fc=new R;class xn extends Rs{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=Li,i=Li,s=mn,r=vs,a=Un,l=In,c=xn.DEFAULT_ANISOTROPY,f=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ui(),this.name="",this.source=new ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pl:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pl:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=mu;xn.DEFAULT_ANISOTROPY=1;class We{static{We.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],m=l[2],x=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(u+1)/2,S=(g+1)/2,w=(f+h)/4,E=(d+m)/4,_=(p+x)/4;return M>y&&M>S?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=w/n,s=E/n):y>S?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=_/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=E/s,i=_/s),this.set(n,i,s,e),this}let v=Math.sqrt((x-p)*(x-p)+(d-m)*(d-m)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(d-m)/v,this.z=(h-f)/v,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class U0 extends Rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},s=new xn(i),r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ph(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends U0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wu extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class N0 extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Kt{static{Kt.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,l,c,f,d,h,u,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,f,d,h,u,p,m,x)}set(t,e,n,i,s,r,a,l,c,f,d,h,u,p,m,x){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=u,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Us.setFromMatrixColumn(t,0).length(),s=1/Us.setFromMatrixColumn(t,1).length(),r=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const h=r*f,u=r*d,p=a*f,m=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=h-m*c,e[9]=-a*l,e[2]=m-h*c,e[6]=p+u*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*f,u=l*d,p=c*f,m=c*d;e[0]=h+m*a,e[4]=p*a-u,e[8]=r*c,e[1]=r*d,e[5]=r*f,e[9]=-a,e[2]=u*a-p,e[6]=m+h*a,e[10]=r*l}else if(t.order==="ZXY"){const h=l*f,u=l*d,p=c*f,m=c*d;e[0]=h-m*a,e[4]=-r*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*f,e[9]=m-h*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const h=r*f,u=r*d,p=a*f,m=a*d;e[0]=l*f,e[4]=p*c-u,e[8]=h*c+m,e[1]=l*d,e[5]=m*c+h,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,u=r*c,p=a*l,m=a*c;e[0]=l*f,e[4]=m-h*d,e[8]=p*d+u,e[1]=d,e[5]=r*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*d+p,e[10]=h-m*d}else if(t.order==="XZY"){const h=r*l,u=r*c,p=a*l,m=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+m,e[5]=r*f,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*f,e[10]=m*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,F0)}lookAt(t,e,n){const i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Hi.crossVectors(n,An),Hi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Hi.crossVectors(n,An)),Hi.normalize(),_r.crossVectors(An,Hi),i[0]=Hi.x,i[4]=_r.x,i[8]=An.x,i[1]=Hi.y,i[5]=_r.y,i[9]=An.y,i[2]=Hi.z,i[6]=_r.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],m=n[6],x=n[10],g=n[14],v=n[3],M=n[7],y=n[11],S=n[15],w=i[0],E=i[4],_=i[8],b=i[12],C=i[1],A=i[5],I=i[9],N=i[13],F=i[2],V=i[6],q=i[10],Z=i[14],st=i[3],tt=i[7],ot=i[11],ct=i[15];return s[0]=r*w+a*C+l*F+c*st,s[4]=r*E+a*A+l*V+c*tt,s[8]=r*_+a*I+l*q+c*ot,s[12]=r*b+a*N+l*Z+c*ct,s[1]=f*w+d*C+h*F+u*st,s[5]=f*E+d*A+h*V+u*tt,s[9]=f*_+d*I+h*q+u*ot,s[13]=f*b+d*N+h*Z+u*ct,s[2]=p*w+m*C+x*F+g*st,s[6]=p*E+m*A+x*V+g*tt,s[10]=p*_+m*I+x*q+g*ot,s[14]=p*b+m*N+x*Z+g*ct,s[3]=v*w+M*C+y*F+S*st,s[7]=v*E+M*A+y*V+S*tt,s[11]=v*_+M*I+y*q+S*ot,s[15]=v*b+M*N+y*Z+S*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],p=t[3],m=t[7],x=t[11],g=t[15],v=l*u-c*h,M=a*u-c*d,y=a*h-l*d,S=r*u-c*f,w=r*h-l*f,E=r*d-a*f;return e*(m*v-x*M+g*y)-n*(p*v-x*S+g*w)+i*(p*M-m*S+g*E)-s*(p*y-m*w+x*E)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(r*f-a*c)-n*(s*f-a*l)+i*(s*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],p=t[12],m=t[13],x=t[14],g=t[15],v=e*a-n*r,M=e*l-i*r,y=e*c-s*r,S=n*l-i*a,w=n*c-s*a,E=i*c-s*l,_=f*m-d*p,b=f*x-h*p,C=f*g-u*p,A=d*x-h*m,I=d*g-u*m,N=h*g-u*x,F=v*N-M*I+y*A+S*C-w*b+E*_;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/F;return t[0]=(a*N-l*I+c*A)*V,t[1]=(i*I-n*N-s*A)*V,t[2]=(m*E-x*w+g*S)*V,t[3]=(h*w-d*E-u*S)*V,t[4]=(l*C-r*N-c*b)*V,t[5]=(e*N-i*C+s*b)*V,t[6]=(x*y-p*E-g*M)*V,t[7]=(f*E-h*y+u*M)*V,t[8]=(r*I-a*C+c*_)*V,t[9]=(n*C-e*I-s*_)*V,t[10]=(p*w-m*y+g*v)*V,t[11]=(d*y-f*w-u*v)*V,t[12]=(a*b-r*A-l*_)*V,t[13]=(e*A-n*b+i*_)*V,t[14]=(m*M-p*S-x*v)*V,t[15]=(f*S-d*M+h*v)*V,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,f=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*r,0,c*l-i*a,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,f=r+r,d=a+a,h=s*c,u=s*f,p=s*d,m=r*f,x=r*d,g=a*d,v=l*c,M=l*f,y=l*d,S=n.x,w=n.y,E=n.z;return i[0]=(1-(m+g))*S,i[1]=(u+y)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(u-y)*w,i[5]=(1-(h+g))*w,i[6]=(x+v)*w,i[7]=0,i[8]=(p+M)*E,i[9]=(x-v)*E,i[10]=(1-(h+m))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Us.set(i[0],i[1],i[2]).length();const a=Us.set(i[4],i[5],i[6]).length(),l=Us.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Xn.copy(this);const c=1/r,f=1/a,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,r,a=di,l=!1){const c=this.elements,f=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(a===di)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===rr)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=di,l=!1){const c=this.elements,f=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),u=-(n+i)/(n-i);let p,m;if(l)p=1/(r-s),m=r/(r-s);else if(a===di)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===rr)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Us=new R,Xn=new Kt,k0=new R(0,0,0),F0=new R(1,1,1),Hi=new R,_r=new R,An=new R,rf=new Kt,af=new Ee;class Oi{constructor(t=0,e=0,n=0,i=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],f=i[9],d=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-xe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let z0=0;const cf=new R,Ns=new Ee,_i=new Kt,Mr=new R,xo=new R,O0=new R,B0=new Ee,lf=new R(1,0,0),hf=new R(0,1,0),ff=new R(0,0,1),df={type:"added"},V0={type:"removed"},ks={type:"childadded",child:null},dc={type:"childremoved",child:null};class nn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new R,e=new Oi,n=new Ee,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Qt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(xo,Mr,this.up):_i.lookAt(Mr,xo,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(_i),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),ks.child=t,this.dispatchEvent(ks),ks.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V0),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,O0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),d=r(t.shapes),h=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}nn.DEFAULT_UP=new R(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Be extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class uc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const m of t.hand.values()){const x=e.getJointPose(m,n),g=this._getHandJoint(c,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},yr={h:0,s:0,l:0};function pc(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=uh(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=pc(r,s,t+1/3),this.g=pc(r,s,t),this.b=pc(r,s,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=an){function n(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return _e.workingToColorSpace(un.copy(this),t),Math.round(xe(un.r*255,0,255))*65536+Math.round(xe(un.g*255,0,255))*256+Math.round(xe(un.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,s=un.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const f=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=f<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=an){_e.workingToColorSpace(un.copy(this),t);const e=un.r,n=un.g,i=un.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(yr);const n=Ko(Wi.h,yr.h,e),i=Ko(Wi.s,yr.s,e),s=Ko(Wi.l,yr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new bt;bt.NAMES=Eu;class gh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new gh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xh extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const qn=new R,Mi=new R,mc=new R,yi=new R,Fs=new R,zs=new R,uf=new R,gc=new R,xc=new R,vc=new R,_c=new We,Mc=new We,yc=new We;class Vn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){qn.subVectors(i,e),Mi.subVectors(n,e),mc.subVectors(t,e);const r=qn.dot(qn),a=qn.dot(Mi),l=qn.dot(mc),c=Mi.dot(Mi),f=Mi.dot(mc),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,u=(c*l-a*f)*h,p=(r*f-a*l)*h;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(r,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return _c.setScalar(0),Mc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(_c,s.x),r.addScaledVector(Mc,s.y),r.addScaledVector(yc,s.z),r}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),Mi.subVectors(t,e),qn.cross(Mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),qn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;Fs.subVectors(i,n),zs.subVectors(s,n),gc.subVectors(t,n);const l=Fs.dot(gc),c=zs.dot(gc);if(l<=0&&c<=0)return e.copy(n);xc.subVectors(t,i);const f=Fs.dot(xc),d=zs.dot(xc);if(f>=0&&d<=f)return e.copy(i);const h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return r=l/(l-f),e.copy(n).addScaledVector(Fs,r);vc.subVectors(t,s);const u=Fs.dot(vc),p=zs.dot(vc);if(p>=0&&u<=p)return e.copy(s);const m=u*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(zs,a);const x=f*p-u*d;if(x<=0&&d-f>=0&&u-p>=0)return uf.subVectors(s,i),a=(d-f)/(d-f+(u-p)),e.copy(i).addScaledVector(uf,a);const g=1/(x+m+h);return r=m*g,a=h*g,e.copy(n).addScaledVector(Fs,r).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Cs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Yn):Yn.fromBufferAttribute(s,r),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),br.subVectors(this.max,vo),Os.subVectors(t.a,vo),Bs.subVectors(t.b,vo),Vs.subVectors(t.c,vo),Xi.subVectors(Bs,Os),qi.subVectors(Vs,Bs),cs.subVectors(Os,Vs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-cs.z,cs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,cs.z,0,-cs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-cs.y,cs.x,0];return!Sc(e,Os,Bs,Vs,br)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Os,Bs,Vs,br))?!1:(wr.crossVectors(Xi,qi),e=[wr.x,wr.y,wr.z],Sc(e,Os,Bs,Vs,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Si=[new R,new R,new R,new R,new R,new R,new R,new R],Yn=new R,Sr=new Cs,Os=new R,Bs=new R,Vs=new R,Xi=new R,qi=new R,cs=new R,vo=new R,br=new R,wr=new R,ls=new R;function Sc(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){ls.fromArray(o,s);const a=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),f=n.dot(ls);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Qe=new R,Er=new Yt;let H0=0;class De extends Rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Tu extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Au extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}const W0=new Cs,_o=new R,bc=new R;class uo{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);const e=_o.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_o,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(bc)),this.expandByPoint(_o.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let X0=0;const Fn=new Kt,wc=new nn,Gs=new R,Rn=new Cs,Mo=new Cs,rn=new R;class Ce extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h0(t)?Au:Tu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Rn.min,Mo.min),Rn.expandByPoint(rn),rn.addVectors(Rn.max,Mo.max),Rn.expandByPoint(rn)):(Rn.expandByPoint(Mo.min),Rn.expandByPoint(Mo.max))}Rn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)rn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(rn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)rn.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),rn.add(Gs)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new R,l[_]=new R;const c=new R,f=new R,d=new R,h=new Yt,u=new Yt,p=new Yt,m=new R,x=new R;function g(_,b,C){c.fromBufferAttribute(n,_),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,C),h.fromBufferAttribute(s,_),u.fromBufferAttribute(s,b),p.fromBufferAttribute(s,C),f.sub(c),d.sub(c),u.sub(h),p.sub(h);const A=1/(u.x*p.y-p.x*u.y);isFinite(A)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(A),x.copy(d).multiplyScalar(u.x).addScaledVector(f,-p.x).multiplyScalar(A),a[_].add(m),a[b].add(m),a[C].add(m),l[_].add(x),l[b].add(x),l[C].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let _=0,b=v.length;_<b;++_){const C=v[_],A=C.start,I=C.count;for(let N=A,F=A+I;N<F;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new R,y=new R,S=new R,w=new R;function E(_){S.fromBufferAttribute(i,_),w.copy(S);const b=a[_];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(w,b);const A=y.dot(l[_])<0?-1:1;r.setXYZW(_,M.x,M.y,M.z,A)}for(let _=0,b=v.length;_<b;++_){const C=v[_],A=C.start,I=C.count;for(let N=A,F=A+I;N<F;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const i=new R,s=new R,r=new R,a=new R,l=new R,c=new R,f=new R,d=new R;if(t)for(let h=0,u=t.count;h<u;h+=3){const p=t.getX(h+0),m=t.getX(h+1),x=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),f.subVectors(r,s),d.subVectors(i,s),f.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),f.subVectors(r,s),d.subVectors(i,s),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f);let u=0,p=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?u=l[m]*a.data.stride+a.offset:u=l[m]*f;for(let g=0;g<f;g++)h[p++]=c[u++]}return new De(h,f,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,d=c.length;f<d;f++){const h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){const u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(i[l]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const f=i[c];this.setAttribute(c,f.clone(e))}const s=t.morphAttributes;for(const c in s){const f=[],d=s[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,f=r.length;c<f;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class q0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Mn=new R;class La{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new La(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ec=new R,Y0=new R,$0=new Qt;class ji{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ec.subVectors(n,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Ec),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$0.getNormalMatrix(t),i=this.coplanarPoint(Ec).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Z0=0;class Ps extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=$o,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=cu,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Xa extends Ps{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hs;const yo=new R,Ws=new R,Xs=new R,qs=new Yt,So=new Yt,Ru=new Kt,Tr=new R,bo=new R,Ar=new R,pf=new Yt,Tc=new Yt,mf=new Yt;class vh extends nn{constructor(t=new Xa){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new q0(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new La(n,3,0,!1)),Hs.setAttribute("uv",new La(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new Yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Ru.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Rr(Tr.set(-.5,-.5,0),Xs,r,Ws,i,s),Rr(bo.set(.5,-.5,0),Xs,r,Ws,i,s),Rr(Ar.set(.5,.5,0),Xs,r,Ws,i,s),pf.set(0,0),Tc.set(1,0),mf.set(1,1);let a=t.ray.intersectTriangle(Tr,bo,Ar,!1,yo);if(a===null&&(Rr(bo.set(-.5,.5,0),Xs,r,Ws,i,s),Tc.set(0,1),a=t.ray.intersectTriangle(Tr,Ar,bo,!1,yo),a===null))return;const l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:Vn.getInterpolation(yo,Tr,bo,Ar,pf,Tc,mf,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rr(o,t,e,n,i,s){qs.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(So.x=s*qs.x-i*qs.y,So.y=i*qs.x+s*qs.y):So.copy(qs),o.copy(t),o.x+=So.x,o.y+=So.y,o.applyMatrix4(Ru)}const bi=new R,Ac=new R,Cr=new R,Pr=new R;class _h{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ac.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Pr.copy(this.origin).sub(Ac);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Cr),a=Pr.dot(this.direction),l=-Pr.dot(Cr),c=Pr.lengthSq(),f=Math.abs(1-r*r);let d,h,u,p;if(f>0)if(d=r*l-a,h=r*a-l,p=s*f,d>=0)if(h>=-p)if(h<=p){const m=1/f;d*=m,h*=m,u=d*(d+r*h+2*a)+h*(r*d+h+2*l)+c}else h=s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-r*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),u=h*(h+2*l)+c):(d=Math.max(0,-(r*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+h*(h+2*l)+c);else h=r>0?-s:s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ac).addScaledVector(Cr,h),u}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);const n=bi.dot(this.direction),i=bi.dot(bi)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(s=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,i,s){const r=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=t.x-r.x,h=t.y-r.y,u=t.z-r.z,p=e.x-r.x,m=e.y-r.y,x=e.z-r.z,g=n.x-r.x,v=n.y-r.y,M=n.z-r.z,y=Math.abs(l),S=Math.abs(c),w=Math.abs(f);let E,_,b,C,A,I,N,F,V,q,Z,st;if(y>=S&&y>=w?(b=l,I=d,V=p,st=g,l>=0?(E=c,_=f,C=h,A=u,N=m,F=x,q=v,Z=M):(E=f,_=c,C=u,A=h,N=x,F=m,q=M,Z=v)):S>=w?(b=c,I=h,V=m,st=v,c>=0?(E=f,_=l,C=u,A=d,N=x,F=p,q=M,Z=g):(E=l,_=f,C=d,A=u,N=p,F=x,q=g,Z=M)):(b=f,I=u,V=x,st=M,f>=0?(E=l,_=c,C=d,A=h,N=p,F=m,q=g,Z=v):(E=c,_=l,C=h,A=d,N=m,F=p,q=v,Z=g)),b===0)return null;const tt=E/b,ot=_/b,ct=1/b,it=C-tt*I,U=A-ot*I,G=N-tt*V,z=F-ot*V,B=q-tt*st,L=Z-ot*st,D=B*z-L*G,O=it*L-U*B,Y=G*U-z*it;if(i){if(D<0||O<0||Y<0)return null}else if((D<0||O<0||Y<0)&&(D>0||O>0||Y>0))return null;const K=D+O+Y;if(K===0)return null;const ft=ct*(D*I+O*V+Y*st);return(K>0?ft<0:ft>0)?null:this.at(ft/K,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wn extends Ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gf=new Kt,hs=new _h,Lr=new uo,xf=new R,Ir=new R,Dr=new R,Ur=new R,Rc=new R,Nr=new R,vf=new R,kr=new R;class ie extends nn{constructor(t=new Ce,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Nr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],d=s[l];f!==0&&(Rc.fromBufferAttribute(d,t),r?Nr.addScaledVector(Rc,f):Nr.addScaledVector(Rc.sub(e),f))}e.add(Nr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),hs.copy(t.ray).recast(t.near),!(Lr.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Lr,xf)===null||hs.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(gf.copy(s).invert(),hs.copy(t.ray).applyMatrix4(gf),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,h=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=h.length;p<m;p++){const x=h[p],g=r[x.materialIndex],v=Math.max(x.start,u.start),M=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let y=v,S=M;y<S;y+=3){const w=a.getX(y),E=a.getX(y+1),_=a.getX(y+2);i=Fr(this,g,t,n,c,f,d,w,E,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let x=p,g=m;x<g;x+=3){const v=a.getX(x),M=a.getX(x+1),y=a.getX(x+2);i=Fr(this,r,t,n,c,f,d,v,M,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=h.length;p<m;p++){const x=h[p],g=r[x.materialIndex],v=Math.max(x.start,u.start),M=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let y=v,S=M;y<S;y+=3){const w=y,E=y+1,_=y+2;i=Fr(this,g,t,n,c,f,d,w,E,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let x=p,g=m;x<g;x+=3){const v=x,M=x+1,y=x+2;i=Fr(this,r,t,n,c,f,d,v,M,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}}function K0(o,t,e,n,i,s,r,a){let l;if(t.side===gn?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===bs,a),l===null)return null;kr.copy(a),kr.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:o}}function Fr(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,Ir),o.getVertexPosition(l,Dr),o.getVertexPosition(c,Ur);const f=K0(o,t,e,n,Ir,Dr,Ur,vf);if(f){const d=new R;Vn.getBarycoord(vf,Ir,Dr,Ur,d),i&&(f.uv=Vn.getInterpolatedAttribute(i,a,l,c,d,new Yt)),s&&(f.uv1=Vn.getInterpolatedAttribute(s,a,l,c,d,new Yt)),r&&(f.normal=Vn.getInterpolatedAttribute(r,a,l,c,d,new R),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new R,materialIndex:0};Vn.getNormal(Ir,Dr,Ur,h.normal),f.face=h,f.barycoord=d}return f}class qa extends xn{constructor(t=null,e=1,n=1,i,s,r,a,l,c=ln,f=ln,d,h){super(null,r,a,l,c,f,i,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _f extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ys=new Kt,Mf=new Kt,zr=[],yf=new Cs,J0=new Kt,wo=new ie,Eo=new uo;class ge extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _f(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,J0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),yf.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(yf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Eo.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ys),Mf.multiplyMatrices(n,Ys),wo.matrixWorld=Mf,wo.raycast(t,zr);for(let r=0,a=zr.length;r<a;r++){const l=zr[r];l.instanceId=s,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _f(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qa(new Float32Array(i*this.count),i,this.count,ah,Dn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fs=new uo,Q0=new Yt(.5,.5),Or=new R;class Mh{constructor(t=new ji,e=new ji,n=new ji,i=new ji,s=new ji,r=new ji){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){const i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],f=s[4],d=s[5],h=s[6],u=s[7],p=s[8],m=s[9],x=s[10],g=s[11],v=s[12],M=s[13],y=s[14],S=s[15];if(i[0].setComponents(c-r,u-f,g-p,S-v).normalize(),i[1].setComponents(c+r,u+f,g+p,S+v).normalize(),i[2].setComponents(c+a,u+d,g+m,S+M).normalize(),i[3].setComponents(c-a,u-d,g-m,S-M).normalize(),n)i[4].setComponents(l,h,x,y).normalize(),i[5].setComponents(c-l,u-h,g-x,S-y).normalize();else if(i[4].setComponents(c-l,u-h,g-x,S-y).normalize(),e===di)i[5].setComponents(c+l,u+h,g+x,S+y).normalize();else if(e===rr)i[5].setComponents(l,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);const e=Q0.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Or.x=i.normal.x>0?t.max.x:t.min.x,Or.y=i.normal.y>0?t.max.y:t.min.y,Or.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cu extends Ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ia=new R,Da=new R,Sf=new Kt,To=new _h,Br=new uo,Cc=new R,bf=new R;let Pu=class extends nn{constructor(t=new Ce,e=new Cu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ia.fromBufferAttribute(e,i-1),Da.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ia.distanceTo(Da);t.setAttribute("lineDistance",new $t(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(i),Br.radius+=s,t.ray.intersectsSphere(Br)===!1)return;Sf.copy(i).invert(),To.copy(t.ray).applyMatrix4(Sf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let m=u,x=p-1;m<x;m+=c){const g=f.getX(m),v=f.getX(m+1),M=Vr(this,t,To,l,g,v,m);M&&e.push(M)}if(this.isLineLoop){const m=f.getX(p-1),x=f.getX(u),g=Vr(this,t,To,l,m,x,p-1);g&&e.push(g)}}else{const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let m=u,x=p-1;m<x;m+=c){const g=Vr(this,t,To,l,m,m+1,m);g&&e.push(g)}if(this.isLineLoop){const m=Vr(this,t,To,l,p-1,u,p-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Vr(o,t,e,n,i,s,r){const a=o.geometry.attributes.position;if(Ia.fromBufferAttribute(a,i),Da.fromBufferAttribute(a,s),e.distanceSqToSegment(Ia,Da,Cc,bf)>n)return;Cc.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:bf.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const wf=new R,Ef=new R;class hS extends Pu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)wf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wf.distanceTo(Ef);t.setAttribute("lineDistance",new $t(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lu extends xn{constructor(t=[],e=ws,n,i,s,r,a,l,c,f){super(t,e,n,i,s,r,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class po extends xn{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cr extends xn{constructor(t,e,n=xi,i,s,r,a=ln,l=ln,c,f=zi,d=1){if(f!==zi&&f!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,i,s,r,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ph(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class j0 extends cr{constructor(t,e=xi,n=ws,i,s,r=ln,a=ln,l,c=zi){const f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,i,s,r,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Iu extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ce extends Ce{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],f=[],d=[];let h=0,u=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function p(m,x,g,v,M,y,S,w,E,_,b){const C=y/E,A=S/_,I=y/2,N=S/2,F=w/2,V=E+1,q=_+1;let Z=0,st=0;const tt=new R;for(let ot=0;ot<q;ot++){const ct=ot*A-N;for(let it=0;it<V;it++){const U=it*C-I;tt[m]=U*v,tt[x]=ct*M,tt[g]=F,c.push(tt.x,tt.y,tt.z),tt[m]=0,tt[x]=0,tt[g]=w>0?1:-1,f.push(tt.x,tt.y,tt.z),d.push(it/E),d.push(1-ot/_),Z+=1}}for(let ot=0;ot<_;ot++)for(let ct=0;ct<E;ct++){const it=h+ct+V*ot,U=h+ct+V*(ot+1),G=h+(ct+1)+V*(ot+1),z=h+(ct+1)+V*ot;l.push(it,U,z),l.push(U,G,z),st+=6}a.addGroup(u,st,b),u+=st,h+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ua extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new R,f=new Yt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(r[h]/t+1)/2,f.y=(r[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ua(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ye extends Ce{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const f=[],d=[],h=[],u=[];let p=0;const m=[],x=n/2;let g=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function v(){const y=new R,S=new R;let w=0;const E=(e-t)/n;for(let _=0;_<=s;_++){const b=[],C=_/s,A=C*(e-t)+t;for(let I=0;I<=i;I++){const N=I/i,F=N*l+a,V=Math.sin(F),q=Math.cos(F);S.x=A*V,S.y=-C*n+x,S.z=A*q,d.push(S.x,S.y,S.z),y.set(V,E,q).normalize(),h.push(y.x,y.y,y.z),u.push(N,1-C),b.push(p++)}m.push(b)}for(let _=0;_<i;_++)for(let b=0;b<s;b++){const C=m[b][_],A=m[b+1][_],I=m[b+1][_+1],N=m[b][_+1];(t>0||b!==0)&&(f.push(C,A,N),w+=3),(e>0||b!==s-1)&&(f.push(A,I,N),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){const S=p,w=new Yt,E=new R;let _=0;const b=y===!0?t:e,C=y===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,x*C,0),h.push(0,C,0),u.push(.5,.5),p++;const A=p;for(let I=0;I<=i;I++){const F=I/i*l+a,V=Math.cos(F),q=Math.sin(F);E.x=b*q,E.y=x*C,E.z=b*V,d.push(E.x,E.y,E.z),h.push(0,C,0),w.x=V*.5+.5,w.y=q*.5*C+.5,u.push(w.x,w.y),p++}for(let I=0;I<i;I++){const N=S+I,F=A+I;y===!0?f.push(F,F+1,N):f.push(F+1,F,N),_+=3}c.addGroup(g,_,y===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ns extends Ye{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yh extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),f(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new R,y=new R,S=new R;for(let w=0;w<e.length;w+=3)u(e[w+0],M),u(e[w+1],y),u(e[w+2],S),l(M,y,S,v)}function l(v,M,y,S){const w=S+1,E=[];for(let _=0;_<=w;_++){E[_]=[];const b=v.clone().lerp(y,_/w),C=M.clone().lerp(y,_/w),A=w-_;for(let I=0;I<=A;I++)I===0&&_===w?E[_][I]=b:E[_][I]=b.clone().lerp(C,I/A)}for(let _=0;_<w;_++)for(let b=0;b<2*(w-_)-1;b++){const C=Math.floor(b/2);b%2===0?(h(E[_][C+1]),h(E[_+1][C]),h(E[_][C])):(h(E[_][C+1]),h(E[_+1][C+1]),h(E[_+1][C]))}}function c(v){const M=new R;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(v),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function f(){const v=new R;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const y=x(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;r.push(y,1-S)}p(),d()}function d(){for(let v=0;v<r.length;v+=6){const M=r[v+0],y=r[v+2],S=r[v+4],w=Math.max(M,y,S),E=Math.min(M,y,S);w>.9&&E<.1&&(M<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),S<.2&&(r[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function u(v,M){const y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){const v=new R,M=new R,y=new R,S=new R,w=new Yt,E=new Yt,_=new Yt;for(let b=0,C=0;b<s.length;b+=9,C+=6){v.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),w.set(r[C+0],r[C+1]),E.set(r[C+2],r[C+3]),_.set(r[C+4],r[C+5]),S.copy(v).add(M).add(y).divideScalar(3);const A=x(S);m(w,C+0,v,A),m(E,C+2,M,A),m(_,C+4,y,A)}}function m(v,M,y,S){S<0&&v.x===1&&(r[M]=v.x-1),y.x===0&&y.z===0&&(r[M]=S/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yh(t.vertices,t.indices,t.radius,t.detail)}}class is extends yh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new is(t.radius,t.detail)}}class Hn extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,d=t/a,h=e/l,u=[],p=[],m=[],x=[];for(let g=0;g<f;g++){const v=g*h-r;for(let M=0;M<c;M++){const y=M*d-s;p.push(y,-v,0),m.push(0,0,1),x.push(M/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const M=v+c*g,y=v+c*(g+1),S=v+1+c*(g+1),w=v+1+c*g;u.push(M,y,w),u.push(y,S,w)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sh extends Ce{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],f=[];let d=t;const h=(e-t)/i,u=new R,p=new Yt;for(let m=0;m<=i;m++){for(let x=0;x<=n;x++){const g=s+x/n*r;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,f.push(p.x,p.y)}d+=h}for(let m=0;m<i;m++){const x=m*(n+1);for(let g=0;g<n;g++){const v=g+x,M=v,y=v+n+1,S=v+n+2,w=v+1;a.push(M,y,w),a.push(y,S,w)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ni extends Ce{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const f=[],d=new R,h=new R,u=[],p=[],m=[],x=[];for(let g=0;g<=n;g++){const v=[],M=g/n,y=r+M*a,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S);let E=0;g===0&&r===0?E=.5/e:g===n&&l===Math.PI&&(E=-.5/e);for(let _=0;_<=e;_++){const b=_/e,C=i+b*s;d.x=-w*Math.cos(C),d.y=S,d.z=w*Math.sin(C),p.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),x.push(b+E,1-M),v.push(c++)}f.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const M=f[g][v+1],y=f[g][v],S=f[g+1][v],w=f[g+1][v+1];(g!==0||r>0)&&u.push(M,y,w),(g!==n-1||l<Math.PI)&&u.push(y,S,w)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ya extends Ce{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],f=[],d=[],h=new R,u=new R,p=new R;for(let m=0;m<=n;m++){const x=r+m/n*a;for(let g=0;g<=i;g++){const v=g/i*s;u.x=(t+e*Math.cos(x))*Math.cos(v),u.y=(t+e*Math.cos(x))*Math.sin(v),u.z=e*Math.sin(x),c.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),f.push(p.x,p.y,p.z),d.push(g/i),d.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const g=(i+1)*m+x-1,v=(i+1)*(m-1)+x-1,M=(i+1)*(m-1)+x,y=(i+1)*m+x;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function co(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];if(Tf(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Tf(i[0])){const s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(o){const t={};for(let e=0;e<o.length;e++){const n=co(o[e]);for(const i in n)t[i]=n[i]}return t}function Tf(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function tm(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Du(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const em={clone:co,merge:yn};var nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends Ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=co(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new R().fromArray(i.value);break;case"v4":this.uniforms[n].value=new We().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class sm extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Me extends Ps{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=nh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Uu extends Ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class om extends Ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $a extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class rm extends $a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Pc=new Kt,Af=new R,Rf=new R;class Nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mh,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pc,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gr=new R,Hr=new Ee,ri=new R;class ku extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gr,Hr,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Gr,Hr,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new R,Cf=new Yt,Pf=new Yt;class bn extends ku{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Pf),e.subVectors(Pf,Cf)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class am extends Nu{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}}class cm extends $a{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new am}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class bh extends ku{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lm extends Nu{constructor(){super(new bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fu extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class hm extends $a{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const $s=-90,Zs=1;class fm extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new bn($s,Zs,t,e);i.layers=this.layers,this.add(i);const s=new bn($s,Zs,t,e);s.layers=this.layers,this.add(s);const r=new bn($s,Zs,t,e);r.layers=this.layers,this.add(r);const a=new bn($s,Zs,t,e);a.layers=this.layers,this.add(a);const l=new bn($s,Zs,t,e);l.layers=this.layers,this.add(l);const c=new bn($s,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class dm extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Lf=new Kt;class um{constructor(t,e,n=0,i=1/0){this.ray=new _h(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new mh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lf),this}intersectObject(t,e=!0,n=[]){return Yl(t,this,n,e),n.sort(If),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Yl(t[i],this,n,e);return n.sort(If),n}}function If(o,t){return o.distance-t.distance}function Yl(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)Yl(s[r],t,e,!0)}}class zu{static{zu.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function Df(o,t,e,n){const i=pm(n);switch(e){case Mu:return o*t;case ah:return o*t/i.components*i.byteLength;case ch:return o*t/i.components*i.byteLength;case Es:return o*t*2/i.components*i.byteLength;case lh:return o*t*2/i.components*i.byteLength;case yu:return o*t*3/i.components*i.byteLength;case Un:return o*t*4/i.components*i.byteLength;case hh:return o*t*4/i.components*i.byteLength;case fa:case da:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ua:case pa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case xl:case _l:return Math.max(o,16)*Math.max(t,8)/4;case gl:case vl:return Math.max(o,8)*Math.max(t,8)/2;case Ml:case yl:case bl:case wl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Ea:case El:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Bl:case Vl:case Gl:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Hl:case Wl:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ta:case Xl:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(o){switch(o){case In:case gu:return{byteLength:1,components:1};case sr:case xu:case vi:return{byteLength:2,components:1};case oh:case rh:return{byteLength:2,components:4};case xi:case sh:case Dn:return{byteLength:4,components:1};case vu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ou(){let o=null,t=!1,e=null,n=null;function i(s,r){n=o.requestAnimationFrame(i),e(s,r)}return{start:function(){t!==!0&&e!==null&&o!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function mm(o){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,d=c.byteLength,h=o.createBuffer();o.bindBuffer(l,h),o.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=o.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=o.HALF_FLOAT:u=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=o.SHORT;else if(c instanceof Uint32Array)u=o.UNSIGNED_INT;else if(c instanceof Int32Array)u=o.INT;else if(c instanceof Int8Array)u=o.BYTE;else if(c instanceof Uint8Array)u=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const f=l.array,d=l.updateRanges;if(o.bindBuffer(c,a),d.length===0)o.bufferSubData(c,0,f);else{d.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<d.length;u++){const p=d[h],m=d[u];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++h,d[h]=m)}d.length=h+1;for(let u=0,p=d.length;u<p;u++){const m=d[u];o.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,mg=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,Ox=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Bx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:_m,alphatest_fragment:Mm,alphatest_pars_fragment:ym,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:wm,batching_vertex:Em,begin_vertex:Tm,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:km,color_pars_vertex:Fm,color_vertex:zm,common:Om,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Hm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:$m,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Km,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:cg,envmap_vertex:Qm,fog_vertex:jm,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:og,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:hg,lights_phong_fragment:fg,lights_phong_pars_fragment:dg,lights_physical_fragment:ug,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,lightprobes_pars_fragment:vg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Dg,normal_fragment_begin:Ug,normal_fragment_maps:Ng,normal_pars_fragment:kg,normal_pars_vertex:Fg,normal_vertex:zg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Hg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:$g,dithering_pars_fragment:Zg,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:jg,shadowmap_vertex:tx,shadowmask_pars_fragment:ex,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:ox,specularmap_fragment:rx,specularmap_pars_fragment:ax,tonemapping_fragment:cx,tonemapping_pars_fragment:lx,transmission_fragment:hx,transmission_pars_fragment:fx,uv_pars_fragment:dx,uv_pars_vertex:ux,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:xx,backgroundCube_vert:vx,backgroundCube_frag:_x,cube_vert:Mx,cube_frag:yx,depth_vert:Sx,depth_frag:bx,distance_vert:wx,distance_frag:Ex,equirect_vert:Tx,equirect_frag:Ax,linedashed_vert:Rx,linedashed_frag:Cx,meshbasic_vert:Px,meshbasic_frag:Lx,meshlambert_vert:Ix,meshlambert_frag:Dx,meshmatcap_vert:Ux,meshmatcap_frag:Nx,meshnormal_vert:kx,meshnormal_frag:Fx,meshphong_vert:zx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:Vx,meshtoon_vert:Gx,meshtoon_frag:Hx,points_vert:Wx,points_frag:Xx,shadow_vert:qx,shadow_frag:Yx,sprite_vert:$x,sprite_frag:Zx},Et={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},fi={basic:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:yn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:yn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new bt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:yn([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:yn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:yn([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:yn([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:yn([Et.common,Et.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:yn([Et.lights,Et.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};fi.physical={uniforms:yn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Wr={r:0,b:0,g:0},Kx=new Kt,Bu=new Qt;Bu.set(-1,0,0,0,1,0,0,0,1);function Jx(o,t,e,n,i,s){const r=new bt(0);let a=i===!0?0:1,l,c,f=null,d=0,h=null;function u(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1;const y=u(v);y===null?x(r,a):y&&y.isColor&&(x(y,1),M=!0);const S=o.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(o.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(v,M){const y=u(M);y&&(y.isCubeTexture||y.mapping===Wa)?(c===void 0&&(c=new ie(new ce(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:co(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bu),c.material.toneMapped=_e.getTransfer(y.colorSpace)!==Pe,(f!==y||d!==y.version||h!==o.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,h=o.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ie(new Hn(2,2),new Tn({name:"BackgroundMaterial",uniforms:co(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_e.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||h!==o.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,h=o.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function x(v,M){v.getRGB(Wr,Du(o)),e.buffers.color.setClear(Wr.r,Wr.g,Wr.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,M=1){r.set(v),a=M,x(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,x(r,a)},render:p,addToRenderList:m,dispose:g}}function Qx(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,r=!1;function a(A,I,N,F,V){let q=!1;const Z=d(A,F,N,I);s!==Z&&(s=Z,c(s.object)),q=u(A,F,N,V),q&&p(A,F,N,V),V!==null&&t.update(V,o.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,y(A,I,N,F),V!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return o.createVertexArray()}function c(A){return o.bindVertexArray(A)}function f(A){return o.deleteVertexArray(A)}function d(A,I,N,F){const V=F.wireframe===!0;let q=n[I.id];q===void 0&&(q={},n[I.id]=q);const Z=A.isInstancedMesh===!0?A.id:0;let st=q[Z];st===void 0&&(st={},q[Z]=st);let tt=st[N.id];tt===void 0&&(tt={},st[N.id]=tt);let ot=tt[V];return ot===void 0&&(ot=h(l()),tt[V]=ot),ot}function h(A){const I=[],N=[],F=[];for(let V=0;V<e;V++)I[V]=0,N[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:F,object:A,attributes:{},index:null}}function u(A,I,N,F){const V=s.attributes,q=I.attributes;let Z=0;const st=N.getAttributes();for(const tt in st)if(st[tt].location>=0){const ct=V[tt];let it=q[tt];if(it===void 0&&(tt==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),tt==="instanceColor"&&A.instanceColor&&(it=A.instanceColor)),ct===void 0||ct.attribute!==it||it&&ct.data!==it.data)return!0;Z++}return s.attributesNum!==Z||s.index!==F}function p(A,I,N,F){const V={},q=I.attributes;let Z=0;const st=N.getAttributes();for(const tt in st)if(st[tt].location>=0){let ct=q[tt];ct===void 0&&(tt==="instanceMatrix"&&A.instanceMatrix&&(ct=A.instanceMatrix),tt==="instanceColor"&&A.instanceColor&&(ct=A.instanceColor));const it={};it.attribute=ct,ct&&ct.data&&(it.data=ct.data),V[tt]=it,Z++}s.attributes=V,s.attributesNum=Z,s.index=F}function m(){const A=s.newAttributes;for(let I=0,N=A.length;I<N;I++)A[I]=0}function x(A){g(A,0)}function g(A,I){const N=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;N[A]=1,F[A]===0&&(o.enableVertexAttribArray(A),F[A]=1),V[A]!==I&&(o.vertexAttribDivisor(A,I),V[A]=I)}function v(){const A=s.newAttributes,I=s.enabledAttributes;for(let N=0,F=I.length;N<F;N++)I[N]!==A[N]&&(o.disableVertexAttribArray(N),I[N]=0)}function M(A,I,N,F,V,q,Z){Z===!0?o.vertexAttribIPointer(A,I,N,V,q):o.vertexAttribPointer(A,I,N,F,V,q)}function y(A,I,N,F){m();const V=F.attributes,q=N.getAttributes(),Z=I.defaultAttributeValues;for(const st in q){const tt=q[st];if(tt.location>=0){let ot=V[st];if(ot===void 0&&(st==="instanceMatrix"&&A.instanceMatrix&&(ot=A.instanceMatrix),st==="instanceColor"&&A.instanceColor&&(ot=A.instanceColor)),ot!==void 0){const ct=ot.normalized,it=ot.itemSize,U=t.get(ot);if(U===void 0)continue;const G=U.buffer,z=U.type,B=U.bytesPerElement,L=z===o.INT||z===o.UNSIGNED_INT||ot.gpuType===sh;if(ot.isInterleavedBufferAttribute){const D=ot.data,O=D.stride,Y=ot.offset;if(D.isInstancedInterleavedBuffer){for(let K=0;K<tt.locationSize;K++)g(tt.location+K,D.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let K=0;K<tt.locationSize;K++)x(tt.location+K);o.bindBuffer(o.ARRAY_BUFFER,G);for(let K=0;K<tt.locationSize;K++)M(tt.location+K,it/tt.locationSize,z,ct,O*B,(Y+it/tt.locationSize*K)*B,L)}else{if(ot.isInstancedBufferAttribute){for(let D=0;D<tt.locationSize;D++)g(tt.location+D,ot.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let D=0;D<tt.locationSize;D++)x(tt.location+D);o.bindBuffer(o.ARRAY_BUFFER,G);for(let D=0;D<tt.locationSize;D++)M(tt.location+D,it/tt.locationSize,z,ct,it*B,it/tt.locationSize*D*B,L)}}else if(Z!==void 0){const ct=Z[st];if(ct!==void 0)switch(ct.length){case 2:o.vertexAttrib2fv(tt.location,ct);break;case 3:o.vertexAttrib3fv(tt.location,ct);break;case 4:o.vertexAttrib4fv(tt.location,ct);break;default:o.vertexAttrib1fv(tt.location,ct)}}}}v()}function S(){b();for(const A in n){const I=n[A];for(const N in I){const F=I[N];for(const V in F){const q=F[V];for(const Z in q)f(q[Z].object),delete q[Z];delete F[V]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;const I=n[A.id];for(const N in I){const F=I[N];for(const V in F){const q=F[V];for(const Z in q)f(q[Z].object),delete q[Z];delete F[V]}}delete n[A.id]}function E(A){for(const I in n){const N=n[I];for(const F in N){const V=N[F];if(V[A.id]===void 0)continue;const q=V[A.id];for(const Z in q)f(q[Z].object),delete q[Z];delete V[A.id]}}}function _(A){for(const I in n){const N=n[I],F=A.isInstancedMesh===!0?A.id:0,V=N[F];if(V!==void 0){for(const q in V){const Z=V[q];for(const st in Z)f(Z[st].object),delete Z[st];delete V[q]}delete N[F],Object.keys(N).length===0&&delete n[I]}}}function b(){C(),r=!0,s!==i&&(s=i,c(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:b,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:x,disableUnusedAttributes:v}}function jx(o,t,e){let n;function i(l){n=l}function s(l,c){o.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,f){f!==0&&(o.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function tv(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==Un&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const _=E===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==In&&E!==Dn&&!_&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),v=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),S=o.getParameter(o.MAX_SAMPLES),w=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:w}}function ev(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new ji,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const u=d.length!==0||h||n!==0||i;return i=h,n=d.length,u},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){const p=d.clippingPlanes,m=d.clipIntersection,x=d.clipShadows,g=o.get(d);if(!i||p===null||p.length===0||s&&!x)s?f(null):c();else{const v=s?0:n,M=v*4;let y=g.clippingState||null;l.value=y,y=f(p,h,M,u);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,p){const m=d!==null?d.length:0;let x=null;if(m!==0){if(x=l.value,p!==!0||x===null){const g=u+m*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,y=u;M!==m;++M,y+=4)r.copy(d[M]).applyMatrix4(v,a),r.normal.toArray(x,y),x[y+3]=r.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}const no=4,nv=6,iv=20,sv=256,Ao=new bh,Uf=new bt;let Lc=null,Ic=0,Dc=0,Uc=!1;const ov=new R,ds=new R;class Nf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:a=ov}=s;Lc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Lc,Ic,Dc),this._renderer.xr.enabled=Uc,t.scissorTest=!1,Ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:vi,format:Un,colorSpace:Aa,depthBuffer:!1},i=kf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kf(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=rv(s)),this._blurMaterial=cv(s,t,e),this._ggxMaterial=av(s,t,e)}return i}_compileMaterial(t){const e=new ie(new Ce,t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,n,i,s){const l=new bn(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Uf),d.toneMapping=ui,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ie(new ce,new wn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));const m=this._backgroundBox,x=m.material;let g=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,g=!0):(x.color.copy(Uf),g=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[M]));const S=this._cubeSize;Ks(i,y*S,M>2?S:0,S,S),d.setRenderTarget(i),g&&d.render(m,l),d.render(t,l)}d.toneMapping=u,d.autoClear=h,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ws||t.mapping===ao;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());const s=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ks(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[n];a.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-f*f),h=c*1.25,u=d*h,{_lodMax:p}=this,m=this._sizeLods[n],x=3*m*(n>p-no?n-p+no:0),g=4*(this._cubeSize-m);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=p-e,Ks(s,x,g,3*m,2*m),i.setRenderTarget(s),i.render(a,Ao),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,Ks(t,x,g,3*m,2*m),i.setRenderTarget(t),i.render(a,Ao)}_blur(t,e,n,i){const s=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,r),this._blurPass(s,t,n,n,r)}_blurPass(t,e,n,i,s){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[i];l.material=a;const c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;const f=this._sizeLods[i],d=3*f*(i>this._lodMax-no?i-this._lodMax+no:0),h=4*(this._cubeSize-f);Ks(e,d,h,3*f,2*f),r.setRenderTarget(e),r.render(l,Ao)}}function rv(o){const t=[],e=[];let n=o;const i=o-no+1+nv;for(let s=0;s<i;s++){const r=Math.pow(2,n);t.push(r);const a=1/(r-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,u=3,p=new Float32Array(u*h*d),m=new Float32Array(u*h*d);for(let g=0;g<d;g++){const v=g%3*2/3-1,M=g>2?0:-1,y=[v,M,0,v+2/3,M,0,v+2/3,M+1,0,v,M,0,v+2/3,M+1,0,v,M+1,0];p.set(y,u*h*g);for(let S=0;S<h;S++){const w=f[S*2]*2-1,E=f[S*2+1]*2-1;g===0?ds.set(1,E,w):g===1?ds.set(-w,1,-E):g===2?ds.set(-w,E,1):g===3?ds.set(-1,E,-w):g===4?ds.set(-w,-1,E):ds.set(w,E,-1),ds.toArray(m,(g*h+S)*u)}}const x=new Ce;x.setAttribute("position",new De(p,u)),x.setAttribute("outputDirection",new De(m,u)),e.push(new ie(x,null)),n>no&&n--}return{lodMeshes:e,sizeLods:t}}function kf(o,t,e){const n=new ei(o,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function av(o,t,e){return new Tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Za(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function cv(o,t,e){return new Tn({name:"SphericalGaussianBlur",defines:{SAMPLES:iv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Za(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ff(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function zf(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Za(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Vu extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lu(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ce(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Di});s.uniforms.tEquirect.value=e;const r=new ie(i,s),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=mn),new fm(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}function lv(o){let t=new WeakMap,e=new WeakMap,n=null;function i(h,u=!1){return h==null?null:u?r(h):s(h)}function s(h){if(h&&h.isTexture){const u=h.mapping;if(u===sc||u===oc)if(t.has(h)){const p=t.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new Vu(p.height);return m.fromEquirectangularTexture(o,h),t.set(h,m),h.addEventListener("dispose",c),a(m.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){const u=h.mapping,p=u===sc||u===oc,m=u===ws||u===ao;if(p||m){let x=e.get(h);const g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Nf(o)),x=p?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{const v=h.image;return p&&v&&v.height>0||m&&v&&l(v)?(n===null&&(n=new Nf(o)),x=p?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",f),x.texture):null}}}return h}function a(h,u){return u===sc?h.mapping=ws:u===oc&&(h.mapping=ao),h}function l(h){let u=0;const p=6;for(let m=0;m<p;m++)h[m]!==void 0&&u++;return u===p}function c(h){const u=h.target;u.removeEventListener("dispose",c);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(h){const u=h.target;u.removeEventListener("dispose",f);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function hv(o){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=o.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&so("WebGLRenderer: "+n+" extension not supported."),i}}}function fv(o,t,e,n){const i={},s=new WeakMap;function r(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",r),delete i[h.id];const u=s.get(h);u&&(t.remove(u),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const u in h)t.update(h[u],o.ARRAY_BUFFER)}function c(d){const h=[],u=d.index,p=d.attributes.position;let m=0;if(p===void 0)return;if(u!==null){const v=u.array;m=u.version;for(let M=0,y=v.length;M<y;M+=3){const S=v[M+0],w=v[M+1],E=v[M+2];h.push(S,w,w,E,E,S)}}else{const v=p.array;m=p.version;for(let M=0,y=v.length/3-1;M<y;M+=3){const S=M+0,w=M+1,E=M+2;h.push(S,w,w,E,E,S)}}const x=new(p.count>=65535?Au:Tu)(h,1);x.version=m;const g=s.get(d);g&&t.remove(g),s.set(d,x)}function f(d){const h=s.get(d);if(h){const u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function dv(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,h){o.drawElements(n,h,s,d*r),e.update(h,n,1)}function c(d,h,u){u!==0&&(o.drawElementsInstanced(n,h,s,d*r,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];e.update(m,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function uv(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:ye("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function pv(o,t,e){const n=new WeakMap,i=new We;function s(r,a,l){const c=r.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();const u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),p===!0&&(M=2),m===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const w=new Float32Array(y*S*4*d),E=new wu(w,y,S,d);E.type=Dn,E.needsUpdate=!0;const _=M*4;for(let C=0;C<d;C++){const A=x[C],I=g[C],N=v[C],F=y*S*4*C;for(let V=0;V<A.count;V++){const q=V*_;u===!0&&(i.fromBufferAttribute(A,V),w[F+q+0]=i.x,w[F+q+1]=i.y,w[F+q+2]=i.z,w[F+q+3]=0),p===!0&&(i.fromBufferAttribute(I,V),w[F+q+4]=i.x,w[F+q+5]=i.y,w[F+q+6]=i.z,w[F+q+7]=0),m===!0&&(i.fromBufferAttribute(N,V),w[F+q+8]=i.x,w[F+q+9]=i.y,w[F+q+10]=i.z,w[F+q+11]=N.itemSize===4?i.w:1)}}h={count:d,texture:E,size:new Yt(y,S)},n.set(a,h),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];const p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(o,"morphTargetBaseInfluence",p),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",h.size)}return{update:s}}function mv(o,t,e,n,i){let s=new WeakMap;function r(c){const f=i.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==f&&(t.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==f&&(u.update(),s.set(u,f))}return h}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:a}}const gv={[lu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function xv(o,t,e,n,i,s){const r=new ei(t,e,{type:o,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const c=new Ce;c.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new $t([0,2,0,0,2,0],2));const f=new sm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(c,f),h=new bh(-1,1,1,-1,0,1);let u=null,p=null,m=!1,x,g=null,v=[],M=!1;this.setSize=function(y,S){r.setSize(y,S),a!==null&&a.setSize(y,S),l!==null&&l.setSize(y,S);for(let w=0;w<v.length;w++){const E=v[w];E.setSize&&E.setSize(y,S)}},this.setEffects=function(y){v=y,M=v.length>0&&v[0].isRenderPass===!0;const S=r.width,w=r.height;v.length>0&&a===null&&(a=new ei(S,w,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new ei(S,w,{type:vi,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<v.length;E++){const _=v[E];_.setSize&&_.setSize(S,w)}},this.begin=function(y,S){if(m||y.toneMapping===ui&&v.length===0)return!1;if(g=S,S!==null){const w=S.width,E=S.height;(r.width!==w||r.height!==E)&&this.setSize(w,E)}return M===!1&&y.setRenderTarget(r),x=y.toneMapping,y.toneMapping=ui,!0},this.hasRenderPass=function(){return M},this.end=function(y,S){y.toneMapping=x,m=!0;let w=r,E=a;for(let _=0;_<v.length;_++){const b=v[_];b.enabled!==!1&&(b.render(y,E,w,S),b.needsSwap!==!1&&(w=E,E=E===a?l:a))}if(u!==y.outputColorSpace||p!==y.toneMapping){u=y.outputColorSpace,p=y.toneMapping,f.defines={},_e.getTransfer(u)===Pe&&(f.defines.SRGB_TRANSFER="");const _=gv[p];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(g),y.render(d,h),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const Gu=new xn,$l=new cr(1,1),Hu=new wu,Wu=new N0,Xu=new Lu,Of=[],Bf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Hf=new Float32Array(4);function mo(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Of[i];if(s===void 0&&(s=new Float32Array(i),Of[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function sn(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function on(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function Ka(o,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function vv(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function _v(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;o.uniform2fv(this.addr,t),on(e,t)}}function Mv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;o.uniform3fv(this.addr,t),on(e,t)}}function yv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;o.uniform4fv(this.addr,t),on(e,t)}}function Sv(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Hf.set(n),o.uniformMatrix2fv(this.addr,!1,Hf),on(e,n)}}function bv(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Gf.set(n),o.uniformMatrix3fv(this.addr,!1,Gf),on(e,n)}}function wv(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Vf.set(n),o.uniformMatrix4fv(this.addr,!1,Vf),on(e,n)}}function Ev(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Tv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;o.uniform2iv(this.addr,t),on(e,t)}}function Av(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;o.uniform3iv(this.addr,t),on(e,t)}}function Rv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;o.uniform4iv(this.addr,t),on(e,t)}}function Cv(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Pv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;o.uniform2uiv(this.addr,t),on(e,t)}}function Lv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;o.uniform3uiv(this.addr,t),on(e,t)}}function Iv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;o.uniform4uiv(this.addr,t),on(e,t)}}function Dv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?($l.compareFunction=e.isReversedDepthBuffer()?dh:fh,s=$l):s=Gu,e.setTexture2D(t||s,i)}function Uv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wu,i)}function Nv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Xu,i)}function kv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hu,i)}function Fv(o){switch(o){case 5126:return vv;case 35664:return _v;case 35665:return Mv;case 35666:return yv;case 35674:return Sv;case 35675:return bv;case 35676:return wv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Lv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return kv}}function zv(o,t){o.uniform1fv(this.addr,t)}function Ov(o,t){const e=mo(t,this.size,2);o.uniform2fv(this.addr,e)}function Bv(o,t){const e=mo(t,this.size,3);o.uniform3fv(this.addr,e)}function Vv(o,t){const e=mo(t,this.size,4);o.uniform4fv(this.addr,e)}function Gv(o,t){const e=mo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function Hv(o,t){const e=mo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Wv(o,t){const e=mo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Xv(o,t){o.uniform1iv(this.addr,t)}function qv(o,t){o.uniform2iv(this.addr,t)}function Yv(o,t){o.uniform3iv(this.addr,t)}function $v(o,t){o.uniform4iv(this.addr,t)}function Zv(o,t){o.uniform1uiv(this.addr,t)}function Kv(o,t){o.uniform2uiv(this.addr,t)}function Jv(o,t){o.uniform3uiv(this.addr,t)}function Qv(o,t){o.uniform4uiv(this.addr,t)}function jv(o,t,e){const n=this.cache,i=t.length,s=Ka(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));let r;this.type===o.SAMPLER_2D_SHADOW?r=$l:r=Gu;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||r,s[a])}function t1(o,t,e){const n=this.cache,i=t.length,s=Ka(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Wu,s[r])}function e1(o,t,e){const n=this.cache,i=t.length,s=Ka(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Xu,s[r])}function n1(o,t,e){const n=this.cache,i=t.length,s=Ka(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Hu,s[r])}function i1(o){switch(o){case 5126:return zv;case 35664:return Ov;case 35665:return Bv;case 35666:return Vv;case 35674:return Gv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return $v;case 5125:return Zv;case 36294:return Kv;case 36295:return Jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}class s1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fv(e.type)}}class o1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i1(e.type)}}class r1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Nc=/(\w+)(\])?(\[|\.)?/g;function Wf(o,t){o.seq.push(t),o.map[t.id]=t}function a1(o,t,e){const n=o.name,i=n.length;for(Nc.lastIndex=0;;){const s=Nc.exec(n),r=Nc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Wf(e,c===void 0?new s1(a,o,t):new o1(a,o,t));break}else{let d=e.map[a];d===void 0&&(d=new r1(a),Wf(e,d)),e=d}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);a1(a,l,this)}const i=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Xf(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const c1=37297;let l1=0;function h1(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const qf=new Qt;function f1(o){_e._getMatrix(qf,_e.workingColorSpace,o);const t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(o)){case Ra:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Yf(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+h1(o.getShaderSource(t),a)}else return s}function d1(o,t){const e=f1(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const u1={[lu]:"Linear",[hu]:"Reinhard",[fu]:"Cineon",[ih]:"ACESFilmic",[uu]:"AgX",[pu]:"Neutral",[du]:"Custom"};function p1(o,t){const e=u1[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xr=new R;function m1(){_e.getLuminanceCoefficients(Xr);const o=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function x1(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v1(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Ho(o){return o!==""}function $f(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zf(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(o){return o.replace(_1,y1)}const M1=new Map;function y1(o,t){let e=ae[t];if(e===void 0){const n=M1.get(t);if(n!==void 0)e=ae[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Zl(e)}const S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(o){return o.replace(S1,b1)}function b1(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Jf(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const w1={[ha]:"SHADOWMAP_TYPE_PCF",[Go]:"SHADOWMAP_TYPE_VSM"};function E1(o){return w1[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const T1={[ws]:"ENVMAP_TYPE_CUBE",[ao]:"ENVMAP_TYPE_CUBE",[Wa]:"ENVMAP_TYPE_CUBE_UV"};function A1(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":T1[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const R1={[ao]:"ENVMAP_MODE_REFRACTION"};function C1(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":R1[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const P1={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};function L1(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":P1[o.combine]||"ENVMAP_BLENDING_NONE"}function I1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function D1(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=E1(e),c=A1(e),f=C1(e),d=L1(e),h=I1(e),u=g1(e),p=x1(s),m=i.createProgram();let x,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ho).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ho).join(`
`),g.length>0&&(g+=`
`)):(x=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),g=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?ae.tonemapping_pars_fragment:"",e.toneMapping!==ui?p1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,d1("linearToOutputTexel",e.outputColorSpace),m1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),r=Zl(r),r=$f(r,e),r=Zf(r,e),a=Zl(a),a=$f(a,e),a=Zf(a,e),r=Kf(r),a=Kf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=v+x+r,y=v+g+a,S=Xf(i,i.VERTEX_SHADER,M),w=Xf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,S),i.attachShader(m,w),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(A){if(o.debug.checkShaderErrors){const I=i.getProgramInfoLog(m)||"",N=i.getShaderInfoLog(S)||"",F=i.getShaderInfoLog(w)||"",V=I.trim(),q=N.trim(),Z=F.trim();let st=!0,tt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(st=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,m,S,w);else{const ot=Yf(i,S,"vertex"),ct=Yf(i,w,"fragment");ye("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+ot+`
`+ct)}else V!==""?qt("WebGLProgram: Program Info Log:",V):(q===""||Z==="")&&(tt=!1);tt&&(A.diagnostics={runnable:st,programLog:V,vertexShader:{log:q,prefix:x},fragmentShader:{log:Z,prefix:g}})}i.deleteShader(S),i.deleteShader(w),_=new ma(i,m),b=v1(i,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(m,c1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}let U1=0;class N1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new k1(t),e.set(t,n)),n}}class k1{constructor(t){this.id=U1++,this.code=t,this.usedTimes=0}}function F1(o){return o===Es||o===Ea||o===Ta}function z1(o,t,e,n,i,s){const r=new mh,a=new N1,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,C,A,I,N){const F=A.fog,V=I.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,st=t.get(_.envMap||q,Z),tt=st&&st.mapping===Wa?st.image.height:null,ot=u[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=ct!==void 0?ct.length:0;let U=0;V.morphAttributes.position!==void 0&&(U=1),V.morphAttributes.normal!==void 0&&(U=2),V.morphAttributes.color!==void 0&&(U=3);let G,z,B,L;if(ot){const ze=fi[ot];G=ze.vertexShader,z=ze.fragmentShader}else{G=_.vertexShader,z=_.fragmentShader;const ze=a.getVertexShaderStage(_),Ae=a.getFragmentShaderStage(_);a.update(_,ze,Ae),B=ze.id,L=Ae.id}const D=o.getRenderTarget(),O=o.state.buffers.depth.getReversed(),Y=I.isInstancedMesh===!0,K=I.isBatchedMesh===!0,ft=!!_.map,ut=!!_.matcap,mt=!!st,xt=!!_.aoMap,Rt=!!_.lightMap,Gt=!!_.bumpMap&&_.wireframe===!1,se=!!_.normalMap,Te=!!_.displacementMap,Ve=!!_.emissiveMap,Se=!!_.metalnessMap,Ne=!!_.roughnessMap,H=_.anisotropy>0,Xe=_.clearcoat>0,oe=_.dispersion>0,k=_.retroreflectivity>0,T=_.iridescence>0,$=_.sheen>0,j=_.transmission>0,rt=H&&!!_.anisotropyMap,gt=Xe&&!!_.clearcoatMap,vt=Xe&&!!_.clearcoatNormalMap,at=Xe&&!!_.clearcoatRoughnessMap,ht=T&&!!_.iridescenceMap,_t=T&&!!_.iridescenceThicknessMap,Ot=$&&!!_.sheenColorMap,wt=$&&!!_.sheenRoughnessMap,Mt=!!_.specularMap,Bt=!!_.specularColorMap,Wt=!!_.specularIntensityMap,te=j&&!!_.transmissionMap,X=j&&!!_.thicknessMap,yt=!!_.gradientMap,lt=!!_.alphaMap,St=_.alphaTest>0,Ct=!!_.alphaHash,dt=!!_.extensions;let Vt=ui;_.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Vt=o.toneMapping);const Ft={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:z,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:L,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:K,batchingColor:K&&I._colorsTexture!==null,instancing:Y,instancingColor:Y&&I.instanceColor!==null,instancingMorph:Y&&I.morphTexture!==null,outputColorSpace:D===null?o.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ft,matcap:ut,envMap:mt,envMapMode:mt&&st.mapping,envMapCubeUVHeight:tt,aoMap:xt,lightMap:Rt,bumpMap:Gt,normalMap:se,displacementMap:Te,emissiveMap:Ve,normalMapObjectSpace:se&&_.normalMapType===n0,normalMapTangentSpace:se&&_.normalMapType===ql,packedNormalMap:se&&_.normalMapType===ql&&F1(_.normalMap.format),metalnessMap:Se,roughnessMap:Ne,anisotropy:H,anisotropyMap:rt,clearcoat:Xe,clearcoatMap:gt,clearcoatNormalMap:vt,clearcoatRoughnessMap:at,dispersion:oe,retroreflection:k,iridescence:T,iridescenceMap:ht,iridescenceThicknessMap:_t,sheen:$,sheenColorMap:Ot,sheenRoughnessMap:wt,specularMap:Mt,specularColorMap:Bt,specularIntensityMap:Wt,transmission:j,transmissionMap:te,thicknessMap:X,gradientMap:yt,opaque:_.transparent===!1&&_.blending===$o&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:St,alphaHash:Ct,combine:_.combine,mapUv:ft&&p(_.map.channel),aoMapUv:xt&&p(_.aoMap.channel),lightMapUv:Rt&&p(_.lightMap.channel),bumpMapUv:Gt&&p(_.bumpMap.channel),normalMapUv:se&&p(_.normalMap.channel),displacementMapUv:Te&&p(_.displacementMap.channel),emissiveMapUv:Ve&&p(_.emissiveMap.channel),metalnessMapUv:Se&&p(_.metalnessMap.channel),roughnessMapUv:Ne&&p(_.roughnessMap.channel),anisotropyMapUv:rt&&p(_.anisotropyMap.channel),clearcoatMapUv:gt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:vt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:wt&&p(_.sheenRoughnessMap.channel),specularMapUv:Mt&&p(_.specularMap.channel),specularColorMapUv:Bt&&p(_.specularColorMap.channel),specularIntensityMapUv:Wt&&p(_.specularIntensityMap.channel),transmissionMapUv:te&&p(_.transmissionMap.channel),thicknessMapUv:X&&p(_.thicknessMap.channel),alphaMapUv:lt&&p(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(se||H),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(ft||lt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:U,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:o.shadowMap.enabled&&C.length>0,shadowMapType:o.shadowMap.type,toneMapping:Vt,decodeVideoTexture:ft&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===En,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:dt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&_.extensions.multiDraw===!0||K)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(b,_),v(b,_),b.push(o.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function v(_,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function M(_){const b=u[_.type];let C;if(b){const A=fi[b];C=em.clone(A.uniforms)}else C=_.uniforms;return C}function y(_,b){let C=f.get(b);return C!==void 0?++C.usedTimes:(C=new D1(o,b,_,i),c.push(C),f.set(b,C)),C}function S(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function O1(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function B1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Qf(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function jf(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,p,m,x,g){let v=o[t];return v===void 0?(v={id:h.id,object:h,geometry:u,material:p,materialVariant:r(h),groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},o[t]=v):(v.id=h.id,v.object=h,v.geometry=u,v.material=p,v.materialVariant=r(h),v.groupOrder=m,v.renderOrder=h.renderOrder,v.z=x,v.group=g),t++,v}function l(h,u,p,m,x,g,v){v.reversedDepth===!0&&(x=-x);const M=a(h,u,p,m,x,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(h,u,p,m,x,g){const v=a(h,u,p,m,x,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function f(h,u){e.length>1&&e.sort(h||B1),n.length>1&&n.sort(u||Qf),i.length>1&&i.sort(u||Qf)}function d(){for(let h=t,u=o.length;h<u;h++){const p=o[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:f}}function V1(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new jf,o.set(n,[r])):i>=s.length?(r=new jf,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function G1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new bt};break;case"SpotLight":e={position:new R,direction:new R,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new R,halfWidth:new R,halfHeight:new R};break}return o[t.id]=e,e}}}function H1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let W1=0;function X1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function q1(o){const t=new G1,e=H1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new Kt,r=new Kt;function a(c){let f=0,d=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,p=0,m=0,x=0,g=0,v=0,M=0,y=0,S=0,w=0,E=0,_=0,b=0,C=0;c.sort(X1);for(let I=0,N=c.length;I<N;I++){const F=c[I],V=F.color,q=F.intensity,Z=F.distance;let st=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Es?st=F.shadow.map.texture:st=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=V.r*q,d+=V.g*q,h+=V.b*q;else if(F.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(F.sh.coefficients[tt],q);C++}else if(F.isSunLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ot=F.shadow,ct=e.get(F);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[p]=ct,n.sunShadowMap[p]=st;const it=ot.getViewportCount();for(let U=0;U<it;U++)n.sunShadowMatrix[m+U]=ot.getMatrix(U),n.sunShadowCascade[m+U]=ot._cascadeData[U];m+=it,p++}n.sun[u]=tt,u++}else if(F.isDirectionalLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ot=F.shadow,ct=e.get(F);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,n.directionalShadow[x]=ct,n.directionalShadowMap[x]=st,n.directionalShadowMatrix[x]=F.shadow.matrix,S++}n.directional[x]=tt,x++}else if(F.isSpotLight){const tt=t.get(F);tt.position.setFromMatrixPosition(F.matrixWorld),tt.color.copy(V).multiplyScalar(q),tt.distance=Z,tt.coneCos=Math.cos(F.angle),tt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),tt.decay=F.decay,n.spot[v]=tt;const ot=F.shadow;if(F.map&&(n.spotLightMap[_]=F.map,_++,ot.updateMatrices(F),F.castShadow&&b++),n.spotLightMatrix[v]=ot.matrix,F.castShadow){const ct=e.get(F);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,n.spotShadow[v]=ct,n.spotShadowMap[v]=st,E++}v++}else if(F.isRectAreaLight){const tt=t.get(F);tt.color.copy(V).multiplyScalar(q),tt.halfWidth.set(F.width*.5,0,0),tt.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=tt,M++}else if(F.isPointLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),tt.distance=F.distance,tt.decay=F.decay,F.castShadow){const ot=F.shadow,ct=e.get(F);ct.shadowIntensity=ot.intensity,ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,ct.shadowCameraNear=ot.camera.near,ct.shadowCameraFar=ot.camera.far,n.pointShadow[g]=ct,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=F.shadow.matrix,w++}n.point[g]=tt,g++}else if(F.isHemisphereLight){const tt=t.get(F);tt.skyColor.copy(F.color).multiplyScalar(q),tt.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[y]=tt,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;const A=n.hash;(A.sunLength!==u||A.directionalLength!==x||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==w||A.numSpotShadows!==E||A.numSpotMaps!==_||A.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=x,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+_-b,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,A.sunLength=u,A.directionalLength=x,A.pointLength=g,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=w,A.numSpotShadows=E,A.numSpotMaps=_,A.numLightProbes=C,n.version=W1++)}function l(c,f){let d=0,h=0,u=0,p=0,m=0,x=0;const g=f.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const S=n.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),d++}else if(y.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),h++}else if(y.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),r.identity(),s.copy(y.matrixWorld),s.premultiply(g),r.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function td(o){const t=new q1(o),e=[],n=[],i=[];function s(h){d.camera=h,e.length=0,n.length=0,i.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function l(h){i.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:f,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function Y1(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new td(o),t.set(i,[a])):s>=r.length?(a=new td(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`,K1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],J1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],ed=new Kt,Ro=new R,kc=new R;function Q1(o,t,e){let n=new Mh;const i=new Yt,s=new Yt,r=new We,a=new Uu,l=new om,c={},f=e.maxTextureSize,d={[bs]:gn,[gn]:bs,[En]:En},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:$1,fragmentShader:Z1}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const p=new Ce;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new ie(p,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let g=this.type;this.render=function(w,E,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===ru&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);const b=o.getRenderTarget(),C=o.getActiveCubeFace(),A=o.getActiveMipmapLevel(),I=o.state;I.setBlending(Di),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=g!==this.type;N&&E.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=w.length;F<V;F++){const q=w[F],Z=q.shadow;if(Z===void 0){qt("WebGLShadowMap:",q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);const st=Z.getFrameExtents();i.multiply(st),s.copy(Z.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/st.x),i.x=s.x*st.x,Z.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/st.y),i.y=s.y*st.y,Z.mapSize.y=s.y));const tt=o.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=tt,Z.map===null||N===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Go){if(q.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ei(i.x,i.y,{format:Es,type:vi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),Z.map.texture.name=q.name+".shadowMap",Z.map.depthTexture=new cr(i.x,i.y,Dn),Z.map.depthTexture.name=q.name+".shadowMapDepth",Z.map.depthTexture.format=zi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ln,Z.map.depthTexture.magFilter=ln}else q.isPointLight?(Z.map=new Vu(i.x),Z.map.depthTexture=new j0(i.x,xi)):(Z.map=new ei(i.x,i.y),Z.map.depthTexture=new cr(i.x,i.y,xi)),Z.map.depthTexture.name=q.name+".shadowMap",Z.map.depthTexture.format=zi,this.type===ha?(Z.map.depthTexture.compareFunction=tt?dh:fh,Z.map.depthTexture.minFilter=mn,Z.map.depthTexture.magFilter=mn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ln,Z.map.depthTexture.magFilter=ln);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);const ot=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();q.isPointLight!==!0&&Z.updateMatrices(q,_);for(let ct=0;ct<ot;ct++){const it=Z.getCamera(ct);if(q.isPointLight){const U=Z.camera,G=Z.matrix,z=q.distance||U.far;z!==U.far&&(U.far=z,U.updateProjectionMatrix()),Ro.setFromMatrixPosition(q.matrixWorld),U.position.copy(Ro),kc.copy(U.position),kc.add(K1[ct]),U.up.copy(J1[ct]),U.lookAt(kc),U.updateMatrixWorld(),G.makeTranslation(-Ro.x,-Ro.y,-Ro.z),ed.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(ed,U.coordinateSystem,U.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)o.setRenderTarget(Z.map,ct),o.clear();else{ct===0&&(o.setRenderTarget(Z.map),o.clear());const U=Z.getViewport(ct);r.set(s.x*U.x,s.y*U.y,s.x*U.z,s.y*U.w),I.viewport(r)}n=Z.getFrustum(ct),y(E,_,it,q,this.type)}Z.isPointLightShadow!==!0&&this.type===Go&&v(Z,_),Z.needsUpdate=!1}g=this.type,x.needsUpdate=!1,o.setRenderTarget(b,C,A)};function v(w,E){const _=t.update(m);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new ei(i.x,i.y,{format:Es,type:vi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(E,null,_,h,m,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(E,null,_,u,m,null)}function M(w,E,_,b){let C=null;const A=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)C=A;else if(C=_.isPointLight===!0?l:a,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const I=C.uuid,N=E.uuid;let F=c[I];F===void 0&&(F={},c[I]=F);let V=F[N];V===void 0&&(V=C.clone(),F[N]=V,E.addEventListener("dispose",S)),C=V}if(C.visible=E.visible,C.wireframe=E.wireframe,b===Go?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:d[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=o.properties.get(C);I.light=_}return C}function y(w,E,_,b,C){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Go)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const N=t.update(w),F=w.material;if(Array.isArray(F)){const V=N.groups;for(let q=0,Z=V.length;q<Z;q++){const st=V[q],tt=F[st.materialIndex];if(tt&&tt.visible){const ot=M(w,tt,b,C);w.onBeforeShadow(o,w,E,_,N,ot,st),o.renderBufferDirect(_,null,N,ot,w,st),w.onAfterShadow(o,w,E,_,N,ot,st)}}}else if(F.visible){const V=M(w,F,b,C);w.onBeforeShadow(o,w,E,_,N,V,null),o.renderBufferDirect(_,null,N,V,w,null),w.onAfterShadow(o,w,E,_,N,V,null)}}const I=w.children;for(let N=0,F=I.length;N<F;N++)y(I[N],E,_,b,C)}function S(w){w.target.removeEventListener("dispose",S);for(const _ in c){const b=c[_],C=w.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}function j1(o,t){function e(){let X=!1;const yt=new We;let lt=null;const St=new We(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!X&&(o.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){X=Ct},setClear:function(Ct,dt,Vt,Ft,ze){ze===!0&&(Ct*=Ft,dt*=Ft,Vt*=Ft),yt.set(Ct,dt,Vt,Ft),St.equals(yt)===!1&&(o.clearColor(Ct,dt,Vt,Ft),St.copy(yt))},reset:function(){X=!1,lt=null,St.set(-1,0,0,0)}}}function n(){let X=!1,yt=!1,lt=null,St=null,Ct=null;return{setReversed:function(dt){if(yt!==dt){const Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),yt=dt;const Ft=Ct;Ct=null,this.setClear(Ft)}},getReversed:function(){return yt},setTest:function(dt){dt?D(o.DEPTH_TEST):O(o.DEPTH_TEST)},setMask:function(dt){lt!==dt&&!X&&(o.depthMask(dt),lt=dt)},setFunc:function(dt){if(yt&&(dt=u0[dt]),St!==dt){switch(dt){case al:o.depthFunc(o.NEVER);break;case cl:o.depthFunc(o.ALWAYS);break;case ll:o.depthFunc(o.LESS);break;case ir:o.depthFunc(o.LEQUAL);break;case hl:o.depthFunc(o.EQUAL);break;case fl:o.depthFunc(o.GEQUAL);break;case dl:o.depthFunc(o.GREATER);break;case ul:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}St=dt}},setLocked:function(dt){X=dt},setClear:function(dt){Ct!==dt&&(Ct=dt,yt&&(dt=1-dt),o.clearDepth(dt))},reset:function(){X=!1,lt=null,St=null,Ct=null,yt=!1}}}function i(){let X=!1,yt=null,lt=null,St=null,Ct=null,dt=null,Vt=null,Ft=null,ze=null;return{setTest:function(Ae){X||(Ae?D(o.STENCIL_TEST):O(o.STENCIL_TEST))},setMask:function(Ae){yt!==Ae&&!X&&(o.stencilMask(Ae),yt=Ae)},setFunc:function(Ae,Wn,si){(lt!==Ae||St!==Wn||Ct!==si)&&(o.stencilFunc(Ae,Wn,si),lt=Ae,St=Wn,Ct=si)},setOp:function(Ae,Wn,si){(dt!==Ae||Vt!==Wn||Ft!==si)&&(o.stencilOp(Ae,Wn,si),dt=Ae,Vt=Wn,Ft=si)},setLocked:function(Ae){X=Ae},setClear:function(Ae){ze!==Ae&&(o.clearStencil(Ae),ze=Ae)},reset:function(){X=!1,yt=null,lt=null,St=null,Ct=null,dt=null,Vt=null,Ft=null,ze=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let f={},d={},h={},u=new WeakMap,p=[],m=null,x=!1,g=null,v=null,M=null,y=null,S=null,w=null,E=null,_=new bt(0,0,0),b=0,C=!1,A=null,I=null,N=null,F=null,V=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,st=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Z=st>=1):tt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Z=st>=2);let ot=null,ct={};const it=o.getParameter(o.SCISSOR_BOX),U=o.getParameter(o.VIEWPORT),G=new We().fromArray(it),z=new We().fromArray(U);function B(X,yt,lt,St){const Ct=new Uint8Array(4),dt=o.createTexture();o.bindTexture(X,dt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Vt=0;Vt<lt;Vt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(yt,0,o.RGBA,1,1,St,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(yt+Vt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return dt}const L={};L[o.TEXTURE_2D]=B(o.TEXTURE_2D,o.TEXTURE_2D,1),L[o.TEXTURE_CUBE_MAP]=B(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[o.TEXTURE_2D_ARRAY]=B(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),L[o.TEXTURE_3D]=B(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),D(o.DEPTH_TEST),r.setFunc(ir),Gt(!1),se(Kh),D(o.CULL_FACE),xt(Di);function D(X){f[X]!==!0&&(o.enable(X),f[X]=!0)}function O(X){f[X]!==!1&&(o.disable(X),f[X]=!1)}function Y(X,yt){return h[X]!==yt?(o.bindFramebuffer(X,yt),h[X]=yt,X===o.DRAW_FRAMEBUFFER&&(h[o.FRAMEBUFFER]=yt),X===o.FRAMEBUFFER&&(h[o.DRAW_FRAMEBUFFER]=yt),!0):!1}function K(X,yt){let lt=p,St=!1;if(X){lt=u.get(yt),lt===void 0&&(lt=[],u.set(yt,lt));const Ct=X.textures;if(lt.length!==Ct.length||lt[0]!==o.COLOR_ATTACHMENT0){for(let dt=0,Vt=Ct.length;dt<Vt;dt++)lt[dt]=o.COLOR_ATTACHMENT0+dt;lt.length=Ct.length,St=!0}}else lt[0]!==o.BACK&&(lt[0]=o.BACK,St=!0);St&&o.drawBuffers(lt)}function ft(X){return m!==X?(o.useProgram(X),m=X,!0):!1}const ut={[eo]:o.FUNC_ADD,[Up]:o.FUNC_SUBTRACT,[Np]:o.FUNC_REVERSE_SUBTRACT};ut[kp]=o.MIN,ut[Fp]=o.MAX;const mt={[zp]:o.ZERO,[Op]:o.ONE,[Bp]:o.SRC_COLOR,[au]:o.SRC_ALPHA,[qp]:o.SRC_ALPHA_SATURATE,[Wp]:o.DST_COLOR,[Gp]:o.DST_ALPHA,[Vp]:o.ONE_MINUS_SRC_COLOR,[cu]:o.ONE_MINUS_SRC_ALPHA,[Xp]:o.ONE_MINUS_DST_COLOR,[Hp]:o.ONE_MINUS_DST_ALPHA,[Yp]:o.CONSTANT_COLOR,[$p]:o.ONE_MINUS_CONSTANT_COLOR,[Zp]:o.CONSTANT_ALPHA,[Kp]:o.ONE_MINUS_CONSTANT_ALPHA};function xt(X,yt,lt,St,Ct,dt,Vt,Ft,ze,Ae){if(X===Di){x===!0&&(O(o.BLEND),x=!1);return}if(x===!1&&(D(o.BLEND),x=!0),X!==Dp){if(X!==g||Ae!==C){if((v!==eo||S!==eo)&&(o.blendEquation(o.FUNC_ADD),v=eo,S=eo),Ae)switch(X){case $o:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case gi:o.blendFunc(o.ONE,o.ONE);break;case Jh:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qh:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:ye("WebGLState: Invalid blending: ",X);break}else switch(X){case $o:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case gi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Jh:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",X);break}M=null,y=null,w=null,E=null,_.set(0,0,0),b=0,g=X,C=Ae}return}Ct=Ct||yt,dt=dt||lt,Vt=Vt||St,(yt!==v||Ct!==S)&&(o.blendEquationSeparate(ut[yt],ut[Ct]),v=yt,S=Ct),(lt!==M||St!==y||dt!==w||Vt!==E)&&(o.blendFuncSeparate(mt[lt],mt[St],mt[dt],mt[Vt]),M=lt,y=St,w=dt,E=Vt),(Ft.equals(_)===!1||ze!==b)&&(o.blendColor(Ft.r,Ft.g,Ft.b,ze),_.copy(Ft),b=ze),g=X,C=!1}function Rt(X,yt){X.side===En?O(o.CULL_FACE):D(o.CULL_FACE);let lt=X.side===gn;yt&&(lt=!lt),Gt(lt),X.blending===$o&&X.transparent===!1?xt(Di):xt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),s.setMask(X.colorWrite);const St=X.stencilWrite;a.setTest(St),St&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ve(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?D(o.SAMPLE_ALPHA_TO_COVERAGE):O(o.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(X){A!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),A=X)}function se(X){X!==Lp?(D(o.CULL_FACE),X!==I&&(X===Kh?o.cullFace(o.BACK):X===Ip?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):O(o.CULL_FACE),I=X}function Te(X){X!==N&&(Z&&o.lineWidth(X),N=X)}function Ve(X,yt,lt){X?(D(o.POLYGON_OFFSET_FILL),(F!==yt||V!==lt)&&(F=yt,V=lt,r.getReversed()&&(yt=-yt),o.polygonOffset(yt,lt))):O(o.POLYGON_OFFSET_FILL)}function Se(X){X?D(o.SCISSOR_TEST):O(o.SCISSOR_TEST)}function Ne(X){X===void 0&&(X=o.TEXTURE0+q-1),ot!==X&&(o.activeTexture(X),ot=X)}function H(X,yt,lt){lt===void 0&&(ot===null?lt=o.TEXTURE0+q-1:lt=ot);let St=ct[lt];St===void 0&&(St={type:void 0,texture:void 0},ct[lt]=St),(St.type!==X||St.texture!==yt)&&(ot!==lt&&(o.activeTexture(lt),ot=lt),o.bindTexture(X,yt||L[X]),St.type=X,St.texture=yt)}function Xe(){const X=ct[ot];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function oe(){try{o.compressedTexImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function k(){try{o.compressedTexImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function T(){try{o.texSubImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function $(){try{o.texSubImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function j(){try{o.compressedTexSubImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function rt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function gt(){try{o.texStorage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function vt(){try{o.texStorage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function at(){try{o.texImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function ht(){try{o.texImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function _t(X){return d[X]!==void 0?d[X]:o.getParameter(X)}function Ot(X,yt){d[X]!==yt&&(o.pixelStorei(X,yt),d[X]=yt)}function wt(X){G.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function Mt(X){z.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),z.copy(X))}function Bt(X,yt){let lt=c.get(yt);lt===void 0&&(lt=new WeakMap,c.set(yt,lt));let St=lt.get(X);St===void 0&&(St=o.getUniformBlockIndex(yt,X.name),lt.set(X,St))}function Wt(X,yt){const St=c.get(yt).get(X);l.get(yt)!==St&&(o.uniformBlockBinding(yt,St,X.__bindingPointIndex),l.set(yt,St))}function te(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),f={},d={},ot=null,ct={},h={},u=new WeakMap,p=[],m=null,x=!1,g=null,v=null,M=null,y=null,S=null,w=null,E=null,_=new bt(0,0,0),b=0,C=!1,A=null,I=null,N=null,F=null,V=null,G.set(0,0,o.canvas.width,o.canvas.height),z.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:D,disable:O,bindFramebuffer:Y,drawBuffers:K,useProgram:ft,setBlending:xt,setMaterial:Rt,setFlipSided:Gt,setCullFace:se,setLineWidth:Te,setPolygonOffset:Ve,setScissorTest:Se,activeTexture:Ne,bindTexture:H,unbindTexture:Xe,compressedTexImage2D:oe,compressedTexImage3D:k,texImage2D:at,texImage3D:ht,pixelStorei:Ot,getParameter:_t,updateUBOMapping:Bt,uniformBlockBinding:Wt,texStorage2D:gt,texStorage3D:vt,texSubImage2D:T,texSubImage3D:$,compressedTexSubImage2D:j,compressedTexSubImage3D:rt,scissor:wt,viewport:Mt,reset:te}}function t_(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,f=new WeakMap,d=new Set;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,T){return p?new OffscreenCanvas(k,T):Ca("canvas")}function x(k,T,$){let j=1;const rt=oe(k);if((rt.width>$||rt.height>$)&&(j=$/Math.max(rt.width,rt.height)),j<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const gt=Math.floor(j*rt.width),vt=Math.floor(j*rt.height);h===void 0&&(h=m(gt,vt));const at=T?m(gt,vt):h;return at.width=gt,at.height=vt,at.getContext("2d").drawImage(k,0,0,gt,vt),qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+vt+")."),at}else return"data"in k&&qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),k;return k}function g(k){return k.generateMipmaps}function v(k){o.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?o.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(k,T,$,j,rt,gt=!1){if(k!==null){if(o[k]!==void 0)return o[k];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let vt;j&&(vt=t.get("EXT_texture_norm16"),vt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===o.RED&&($===o.FLOAT&&(at=o.R32F),$===o.HALF_FLOAT&&(at=o.R16F),$===o.UNSIGNED_BYTE&&(at=o.R8),$===o.UNSIGNED_SHORT&&vt&&(at=vt.R16_EXT),$===o.SHORT&&vt&&(at=vt.R16_SNORM_EXT)),T===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(at=o.R8UI),$===o.UNSIGNED_SHORT&&(at=o.R16UI),$===o.UNSIGNED_INT&&(at=o.R32UI),$===o.BYTE&&(at=o.R8I),$===o.SHORT&&(at=o.R16I),$===o.INT&&(at=o.R32I)),T===o.RG&&($===o.FLOAT&&(at=o.RG32F),$===o.HALF_FLOAT&&(at=o.RG16F),$===o.UNSIGNED_BYTE&&(at=o.RG8),$===o.UNSIGNED_SHORT&&vt&&(at=vt.RG16_EXT),$===o.SHORT&&vt&&(at=vt.RG16_SNORM_EXT)),T===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(at=o.RG8UI),$===o.UNSIGNED_SHORT&&(at=o.RG16UI),$===o.UNSIGNED_INT&&(at=o.RG32UI),$===o.BYTE&&(at=o.RG8I),$===o.SHORT&&(at=o.RG16I),$===o.INT&&(at=o.RG32I)),T===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(at=o.RGB8UI),$===o.UNSIGNED_SHORT&&(at=o.RGB16UI),$===o.UNSIGNED_INT&&(at=o.RGB32UI),$===o.BYTE&&(at=o.RGB8I),$===o.SHORT&&(at=o.RGB16I),$===o.INT&&(at=o.RGB32I)),T===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(at=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(at=o.RGBA16UI),$===o.UNSIGNED_INT&&(at=o.RGBA32UI),$===o.BYTE&&(at=o.RGBA8I),$===o.SHORT&&(at=o.RGBA16I),$===o.INT&&(at=o.RGBA32I)),T===o.RGB&&($===o.UNSIGNED_SHORT&&vt&&(at=vt.RGB16_EXT),$===o.SHORT&&vt&&(at=vt.RGB16_SNORM_EXT),$===o.UNSIGNED_INT_5_9_9_9_REV&&(at=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(at=o.R11F_G11F_B10F)),T===o.RGBA){const ht=gt?Ra:_e.getTransfer(rt);$===o.FLOAT&&(at=o.RGBA32F),$===o.HALF_FLOAT&&(at=o.RGBA16F),$===o.UNSIGNED_BYTE&&(at=ht===Pe?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT&&vt&&(at=vt.RGBA16_EXT),$===o.SHORT&&vt&&(at=vt.RGBA16_SNORM_EXT),$===o.UNSIGNED_SHORT_4_4_4_4&&(at=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(at=o.RGB5_A1)}return(at===o.R16F||at===o.R32F||at===o.RG16F||at===o.RG32F||at===o.RGBA16F||at===o.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function S(k,T){let $;return k?T===null||T===xi||T===or?$=o.DEPTH24_STENCIL8:T===Dn?$=o.DEPTH32F_STENCIL8:T===sr&&($=o.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xi||T===or?$=o.DEPTH_COMPONENT24:T===Dn?$=o.DEPTH_COMPONENT32F:T===sr&&($=o.DEPTH_COMPONENT16),$}function w(k,T){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==ln&&k.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function E(k){const T=k.target;T.removeEventListener("dispose",E),b(T),T.isVideoTexture&&f.delete(T),T.isHTMLTexture&&d.delete(T)}function _(k){const T=k.target;T.removeEventListener("dispose",_),A(T)}function b(k){const T=n.get(k);if(T.__webglInit===void 0)return;const $=k.source,j=u.get($);if(j){const rt=j[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&C(k),Object.keys(j).length===0&&u.delete($)}n.remove(k)}function C(k){const T=n.get(k);o.deleteTexture(T.__webglTexture);const $=k.source,j=u.get($);delete j[T.__cacheKey],r.memory.textures--}function A(k){const T=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let rt=0;rt<T.__webglFramebuffer[j].length;rt++)o.deleteFramebuffer(T.__webglFramebuffer[j][rt]);else o.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)o.deleteFramebuffer(T.__webglFramebuffer[j]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=k.textures;for(let j=0,rt=$.length;j<rt;j++){const gt=n.get($[j]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove($[j])}n.remove(k)}let I=0;function N(){I=0}function F(){return I}function V(k){I=k}function q(){const k=I;return k>=i.maxTextures&&qt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+i.maxTextures),I+=1,k}function Z(k){const T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function st(k,T){const $=n.get(k);if(k.isVideoTexture&&H(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&$.__version!==k.version){const j=k.image;if(j===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{O($,k,T);return}}else k.isExternalTexture&&($.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+T)}function tt(k,T){const $=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&$.__version!==k.version){O($,k,T);return}else k.isExternalTexture&&($.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+T)}function ot(k,T){const $=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&$.__version!==k.version){O($,k,T);return}e.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+T)}function ct(k,T){const $=n.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&$.__version!==k.version){Y($,k,T);return}e.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+T)}const it={[pl]:o.REPEAT,[Li]:o.CLAMP_TO_EDGE,[ml]:o.MIRRORED_REPEAT},U={[ln]:o.NEAREST,[jp]:o.NEAREST_MIPMAP_NEAREST,[vr]:o.NEAREST_MIPMAP_LINEAR,[mn]:o.LINEAR,[rc]:o.LINEAR_MIPMAP_NEAREST,[vs]:o.LINEAR_MIPMAP_LINEAR},G={[s0]:o.NEVER,[l0]:o.ALWAYS,[o0]:o.LESS,[fh]:o.LEQUAL,[r0]:o.EQUAL,[dh]:o.GEQUAL,[a0]:o.GREATER,[c0]:o.NOTEQUAL};function z(k,T){if(T.type===Dn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===rc||T.magFilter===vr||T.magFilter===vs||T.minFilter===mn||T.minFilter===rc||T.minFilter===vr||T.minFilter===vs)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(k,o.TEXTURE_WRAP_S,it[T.wrapS]),o.texParameteri(k,o.TEXTURE_WRAP_T,it[T.wrapT]),(k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY)&&o.texParameteri(k,o.TEXTURE_WRAP_R,it[T.wrapR]),o.texParameteri(k,o.TEXTURE_MAG_FILTER,U[T.magFilter]),o.texParameteri(k,o.TEXTURE_MIN_FILTER,U[T.minFilter]),T.compareFunction&&(o.texParameteri(k,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(k,o.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==vr&&T.minFilter!==vs||T.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");o.texParameterf(k,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function B(k,T){let $=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",E));const j=T.source;let rt=u.get(j);rt===void 0&&(rt={},u.set(j,rt));const gt=Z(T);if(gt!==k.__cacheKey){rt[gt]===void 0&&(rt[gt]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,$=!0),rt[gt].usedTimes++;const vt=rt[k.__cacheKey];vt!==void 0&&(rt[k.__cacheKey].usedTimes--,vt.usedTimes===0&&C(T)),k.__cacheKey=gt,k.__webglTexture=rt[gt].texture}return $}function L(k,T,$){return Math.floor(Math.floor(k/$)/T)}function D(k,T,$,j){const gt=k.updateRanges;if(gt.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,$,j,T.data);else{gt.sort((Ot,wt)=>Ot.start-wt.start);let vt=0;for(let Ot=1;Ot<gt.length;Ot++){const wt=gt[vt],Mt=gt[Ot],Bt=wt.start+wt.count,Wt=L(Mt.start,T.width,4),te=L(wt.start,T.width,4);Mt.start<=Bt+1&&Wt===te&&L(Mt.start+Mt.count-1,T.width,4)===Wt?wt.count=Math.max(wt.count,Mt.start+Mt.count-wt.start):(++vt,gt[vt]=Mt)}gt.length=vt+1;const at=e.getParameter(o.UNPACK_ROW_LENGTH),ht=e.getParameter(o.UNPACK_SKIP_PIXELS),_t=e.getParameter(o.UNPACK_SKIP_ROWS);e.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,wt=gt.length;Ot<wt;Ot++){const Mt=gt[Ot],Bt=Math.floor(Mt.start/4),Wt=Math.ceil(Mt.count/4),te=Bt%T.width,X=Math.floor(Bt/T.width),yt=Wt,lt=1;e.pixelStorei(o.UNPACK_SKIP_PIXELS,te),e.pixelStorei(o.UNPACK_SKIP_ROWS,X),e.texSubImage2D(o.TEXTURE_2D,0,te,X,yt,lt,$,j,T.data)}k.clearUpdateRanges(),e.pixelStorei(o.UNPACK_ROW_LENGTH,at),e.pixelStorei(o.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(o.UNPACK_SKIP_ROWS,_t)}}function O(k,T,$){let j=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=o.TEXTURE_3D);const rt=B(k,T),gt=T.source;e.bindTexture(j,k.__webglTexture,o.TEXTURE0+$);const vt=n.get(gt);if(gt.version!==vt.__version||rt===!0){if(e.activeTexture(o.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const lt=_e.getPrimaries(_e.workingColorSpace),St=T.colorSpace===ts?null:_e.getPrimaries(T.colorSpace),Ct=T.colorSpace===ts||lt===St?o.NONE:o.BROWSER_DEFAULT_WEBGL;e.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let ht=x(T.image,!1,i.maxTextureSize);ht=Xe(T,ht);const _t=s.convert(T.format,T.colorSpace),Ot=s.convert(T.type);let wt=y(T.internalFormat,_t,Ot,T.normalized,T.colorSpace,T.isVideoTexture);z(j,T);let Mt;const Bt=T.mipmaps,Wt=T.isVideoTexture!==!0,te=vt.__version===void 0||rt===!0,X=gt.dataReady,yt=w(T,ht);if(T.isDepthTexture)wt=S(T.format===_s,T.type),te&&(Wt?e.texStorage2D(o.TEXTURE_2D,1,wt,ht.width,ht.height):e.texImage2D(o.TEXTURE_2D,0,wt,ht.width,ht.height,0,_t,Ot,null));else if(T.isDataTexture)if(Bt.length>0){Wt&&te&&e.texStorage2D(o.TEXTURE_2D,yt,wt,Bt[0].width,Bt[0].height);for(let lt=0,St=Bt.length;lt<St;lt++)Mt=Bt[lt],Wt?X&&e.texSubImage2D(o.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,_t,Ot,Mt.data):e.texImage2D(o.TEXTURE_2D,lt,wt,Mt.width,Mt.height,0,_t,Ot,Mt.data);T.generateMipmaps=!1}else Wt?(te&&e.texStorage2D(o.TEXTURE_2D,yt,wt,ht.width,ht.height),X&&D(T,ht,_t,Ot)):e.texImage2D(o.TEXTURE_2D,0,wt,ht.width,ht.height,0,_t,Ot,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&te&&e.texStorage3D(o.TEXTURE_2D_ARRAY,yt,wt,Bt[0].width,Bt[0].height,ht.depth);for(let lt=0,St=Bt.length;lt<St;lt++)if(Mt=Bt[lt],T.format!==Un)if(_t!==null)if(Wt){if(X)if(T.layerUpdates.size>0){const Ct=Df(Mt.width,Mt.height,T.format,T.type);for(const dt of T.layerUpdates){const Vt=Mt.data.subarray(dt*Ct/Mt.data.BYTES_PER_ELEMENT,(dt+1)*Ct/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,dt,Mt.width,Mt.height,1,_t,Vt)}}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Mt.width,Mt.height,ht.depth,_t,Mt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,lt,wt,Mt.width,Mt.height,ht.depth,0,Mt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?X&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Mt.width,Mt.height,ht.depth,_t,Ot,Mt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,lt,wt,Mt.width,Mt.height,ht.depth,0,_t,Ot,Mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Wt&&te&&e.texStorage2D(o.TEXTURE_2D,yt,wt,Bt[0].width,Bt[0].height);for(let lt=0,St=Bt.length;lt<St;lt++)Mt=Bt[lt],T.format!==Un?_t!==null?Wt?X&&e.compressedTexSubImage2D(o.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,_t,Mt.data):e.compressedTexImage2D(o.TEXTURE_2D,lt,wt,Mt.width,Mt.height,0,Mt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?X&&e.texSubImage2D(o.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,_t,Ot,Mt.data):e.texImage2D(o.TEXTURE_2D,lt,wt,Mt.width,Mt.height,0,_t,Ot,Mt.data)}else if(T.isDataArrayTexture)if(Wt){if(te&&e.texStorage3D(o.TEXTURE_2D_ARRAY,yt,wt,ht.width,ht.height,ht.depth),X)if(T.layerUpdates.size>0){const lt=Df(ht.width,ht.height,T.format,T.type);for(const St of T.layerUpdates){const Ct=ht.data.subarray(St*lt/ht.data.BYTES_PER_ELEMENT,(St+1)*lt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,ht.width,ht.height,1,_t,Ot,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,_t,Ot,ht.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,wt,ht.width,ht.height,ht.depth,0,_t,Ot,ht.data);else if(T.isData3DTexture)Wt?(te&&e.texStorage3D(o.TEXTURE_3D,yt,wt,ht.width,ht.height,ht.depth),X&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,_t,Ot,ht.data)):e.texImage3D(o.TEXTURE_3D,0,wt,ht.width,ht.height,ht.depth,0,_t,Ot,ht.data);else if(T.isFramebufferTexture){if(te)if(Wt)e.texStorage2D(o.TEXTURE_2D,yt,wt,ht.width,ht.height);else{let lt=ht.width,St=ht.height;for(let Ct=0;Ct<yt;Ct++)e.texImage2D(o.TEXTURE_2D,Ct,wt,lt,St,0,_t,Ot,null),lt>>=1,St>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const lt=o.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),ht.parentNode!==lt){lt.appendChild(ht),d.add(T),lt.onpaint=St=>{const Ct=St.changedElements;for(const dt of d)Ct.includes(dt.image)&&(dt.needsUpdate=!0)},lt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,ht);else{const Ct=o.RGBA,dt=o.RGBA,Vt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,Ct,dt,Vt,ht)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Wt&&te){const lt=oe(Bt[0]);e.texStorage2D(o.TEXTURE_2D,yt,wt,lt.width,lt.height)}for(let lt=0,St=Bt.length;lt<St;lt++)Mt=Bt[lt],Wt?X&&e.texSubImage2D(o.TEXTURE_2D,lt,0,0,_t,Ot,Mt):e.texImage2D(o.TEXTURE_2D,lt,wt,_t,Ot,Mt);T.generateMipmaps=!1}else if(Wt){if(te){const lt=oe(ht);e.texStorage2D(o.TEXTURE_2D,yt,wt,lt.width,lt.height)}X&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,_t,Ot,ht)}else e.texImage2D(o.TEXTURE_2D,0,wt,_t,Ot,ht);g(T)&&v(j),vt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Y(k,T,$){if(T.image.length!==6)return;const j=B(k,T),rt=T.source;e.bindTexture(o.TEXTURE_CUBE_MAP,k.__webglTexture,o.TEXTURE0+$);const gt=n.get(rt);if(rt.version!==gt.__version||j===!0){e.activeTexture(o.TEXTURE0+$);const vt=_e.getPrimaries(_e.workingColorSpace),at=T.colorSpace===ts?null:_e.getPrimaries(T.colorSpace),ht=T.colorSpace===ts||vt===at?o.NONE:o.BROWSER_DEFAULT_WEBGL;e.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let dt=0;dt<6;dt++)!_t&&!Ot?wt[dt]=x(T.image[dt],!0,i.maxCubemapSize):wt[dt]=Ot?T.image[dt].image:T.image[dt],wt[dt]=Xe(T,wt[dt]);const Mt=wt[0],Bt=s.convert(T.format,T.colorSpace),Wt=s.convert(T.type),te=y(T.internalFormat,Bt,Wt,T.normalized,T.colorSpace),X=T.isVideoTexture!==!0,yt=gt.__version===void 0||j===!0,lt=rt.dataReady;let St=w(T,Mt);z(o.TEXTURE_CUBE_MAP,T);let Ct;if(_t){X&&yt&&e.texStorage2D(o.TEXTURE_CUBE_MAP,St,te,Mt.width,Mt.height);for(let dt=0;dt<6;dt++){Ct=wt[dt].mipmaps;for(let Vt=0;Vt<Ct.length;Vt++){const Ft=Ct[Vt];T.format!==Un?Bt!==null?X?lt&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,Ft.width,Ft.height,Bt,Ft.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,te,Ft.width,Ft.height,0,Ft.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,Ft.width,Ft.height,Bt,Wt,Ft.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,te,Ft.width,Ft.height,0,Bt,Wt,Ft.data)}}}else{if(Ct=T.mipmaps,X&&yt){Ct.length>0&&St++;const dt=oe(wt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,St,te,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Ot){X?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,wt[dt].width,wt[dt].height,Bt,Wt,wt[dt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,te,wt[dt].width,wt[dt].height,0,Bt,Wt,wt[dt].data);for(let Vt=0;Vt<Ct.length;Vt++){const ze=Ct[Vt].image[dt].image;X?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,ze.width,ze.height,Bt,Wt,ze.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,te,ze.width,ze.height,0,Bt,Wt,ze.data)}}else{X?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Bt,Wt,wt[dt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,te,Bt,Wt,wt[dt]);for(let Vt=0;Vt<Ct.length;Vt++){const Ft=Ct[Vt];X?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,Bt,Wt,Ft.image[dt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,te,Bt,Wt,Ft.image[dt])}}}g(T)&&v(o.TEXTURE_CUBE_MAP),gt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function K(k,T,$,j,rt,gt){const vt=s.convert($.format,$.colorSpace),at=s.convert($.type),ht=y($.internalFormat,vt,at,$.normalized,$.colorSpace),_t=n.get(T),Ot=n.get($);if(Ot.__renderTarget=T,!_t.__hasExternalTextures){const wt=Math.max(1,T.width>>gt),Mt=Math.max(1,T.height>>gt);rt===o.TEXTURE_3D||rt===o.TEXTURE_2D_ARRAY?e.texImage3D(rt,gt,ht,wt,Mt,T.depth,0,vt,at,null):e.texImage2D(rt,gt,ht,wt,Mt,0,vt,at,null)}e.bindFramebuffer(o.FRAMEBUFFER,k),Ne(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,j,rt,Ot.__webglTexture,0,Se(T)):(rt===o.TEXTURE_2D||rt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,j,rt,Ot.__webglTexture,gt),e.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(k,T,$){if(o.bindRenderbuffer(o.RENDERBUFFER,k),T.depthBuffer){const j=T.depthTexture,rt=j&&j.isDepthTexture?j.type:null,gt=S(T.stencilBuffer,rt),vt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ne(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Se(T),gt,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Se(T),gt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,gt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,k)}else{const j=T.textures;for(let rt=0;rt<j.length;rt++){const gt=j[rt],vt=s.convert(gt.format,gt.colorSpace),at=s.convert(gt.type),ht=y(gt.internalFormat,vt,at,gt.normalized,gt.colorSpace);Ne(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Se(T),ht,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Se(T),ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ut(k,T,$){const j=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(o.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const rt=n.get(T.depthTexture);if(rt.__renderTarget=T,(!rt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j){if(rt.__webglInit===void 0&&(rt.__webglInit=!0,T.depthTexture.addEventListener("dispose",E)),rt.__webglTexture===void 0){rt.__webglTexture=o.createTexture(),e.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture),z(o.TEXTURE_CUBE_MAP,T.depthTexture);const _t=s.convert(T.depthTexture.format),Ot=s.convert(T.depthTexture.type);let wt;T.depthTexture.format===zi?wt=o.DEPTH_COMPONENT24:T.depthTexture.format===_s&&(wt=o.DEPTH24_STENCIL8);for(let Mt=0;Mt<6;Mt++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,wt,T.width,T.height,0,_t,Ot,null)}}else st(T.depthTexture,0);const gt=rt.__webglTexture,vt=Se(T),at=j?o.TEXTURE_CUBE_MAP_POSITIVE_X+$:o.TEXTURE_2D,ht=T.depthTexture.format===_s?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===zi)Ne(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,at,gt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,ht,at,gt,0);else if(T.depthTexture.format===_s)Ne(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,at,gt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,ht,at,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(k){const T=n.get(k),$=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){const j=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",rt)};j.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=j}if(k.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let j=0;j<6;j++)ut(T.__webglFramebuffer[j],k,j);else{const j=k.texture.mipmaps;j&&j.length>0?ut(T.__webglFramebuffer[0],k,0):ut(T.__webglFramebuffer,k,0)}else if($){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=o.createRenderbuffer(),ft(T.__webglDepthbuffer[j],k,!1);else{const rt=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[j];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,rt,o.RENDERBUFFER,gt)}}else{const j=k.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ft(T.__webglDepthbuffer,k,!1);else{const rt=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,rt,o.RENDERBUFFER,gt)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(k,T,$){const j=n.get(k);T!==void 0&&K(j.__webglFramebuffer,k,k.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&mt(k)}function Rt(k){const T=k.texture,$=n.get(k),j=n.get(T);k.addEventListener("dispose",_);const rt=k.textures,gt=k.isWebGLCubeRenderTarget===!0,vt=rt.length>1;if(vt||(j.__webglTexture===void 0&&(j.__webglTexture=o.createTexture()),j.__version=T.version,r.memory.textures++),gt){$.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[at]=[];for(let ht=0;ht<T.mipmaps.length;ht++)$.__webglFramebuffer[at][ht]=o.createFramebuffer()}else $.__webglFramebuffer[at]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)$.__webglFramebuffer[at]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(vt)for(let at=0,ht=rt.length;at<ht;at++){const _t=n.get(rt[at]);_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture(),r.memory.textures++)}if(k.samples>0&&Ne(k)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let at=0;at<rt.length;at++){const ht=rt[at];$.__webglColorRenderbuffer[at]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[at]);const _t=s.convert(ht.format,ht.colorSpace),Ot=s.convert(ht.type),wt=y(ht.internalFormat,_t,Ot,ht.normalized,ht.colorSpace,k.isXRRenderTarget===!0),Mt=Se(k);o.renderbufferStorageMultisample(o.RENDERBUFFER,Mt,wt,k.width,k.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+at,o.RENDERBUFFER,$.__webglColorRenderbuffer[at])}o.bindRenderbuffer(o.RENDERBUFFER,null),k.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),ft($.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){e.bindTexture(o.TEXTURE_CUBE_MAP,j.__webglTexture),z(o.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)K($.__webglFramebuffer[at][ht],k,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+at,ht);else K($.__webglFramebuffer[at],k,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(T)&&v(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let at=0,ht=rt.length;at<ht;at++){const _t=rt[at],Ot=n.get(_t);let wt=o.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(wt=k.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(wt,Ot.__webglTexture),z(wt,_t),K($.__webglFramebuffer,k,_t,o.COLOR_ATTACHMENT0+at,wt,0),g(_t)&&v(wt)}e.unbindTexture()}else{let at=o.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(at=k.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(at,j.__webglTexture),z(at,T),T.mipmaps&&T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)K($.__webglFramebuffer[ht],k,T,o.COLOR_ATTACHMENT0,at,ht);else K($.__webglFramebuffer,k,T,o.COLOR_ATTACHMENT0,at,0);g(T)&&v(at),e.unbindTexture()}k.depthBuffer&&mt(k)}function Gt(k){const T=k.textures;for(let $=0,j=T.length;$<j;$++){const rt=T[$];if(g(rt)){const gt=M(k),vt=n.get(rt).__webglTexture;e.bindTexture(gt,vt),v(gt),e.unbindTexture()}}}const se=[],Te=[];function Ve(k){if(k.samples>0){if(Ne(k)===!1){const T=k.textures,$=k.width,j=k.height;let rt=o.COLOR_BUFFER_BIT;const gt=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=n.get(k),at=T.length>1;if(at)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(o.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+_t,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+_t,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);const ht=k.texture.mipmaps;ht&&ht.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(rt|=o.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(rt|=o.STENCIL_BUFFER_BIT)),at){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);const Ot=n.get(T[_t]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ot,0)}o.blitFramebuffer(0,0,$,j,0,0,$,j,rt,o.NEAREST),l===!0&&(se.length=0,Te.length=0,se.push(o.COLOR_ATTACHMENT0+_t),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&(se.push(gt),Te.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Te)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),at)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(o.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+_t,o.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);const Ot=n.get(T[_t]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+_t,o.TEXTURE_2D,Ot,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const T=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Se(k){return Math.min(i.maxSamples,k.samples)}function Ne(k){const T=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function H(k){const T=r.render.frame;f.get(k)!==T&&(f.set(k,T),k.update())}function Xe(k,T){const $=k.colorSpace,j=k.format,rt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||$!==Aa&&$!==ts&&(_e.getTransfer($)===Pe?(j!==Un||rt!==In)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",$)),T}function oe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=N,this.getTextureUnits=F,this.setTextureUnits=V,this.setTexture2D=st,this.setTexture2DArray=tt,this.setTexture3D=ot,this.setTextureCube=ct,this.rebindTextures=xt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function e_(o,t){function e(n,i=ts){let s;const r=_e.getTransfer(i);if(n===In)return o.UNSIGNED_BYTE;if(n===oh)return o.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return o.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return o.BYTE;if(n===xu)return o.SHORT;if(n===sr)return o.UNSIGNED_SHORT;if(n===sh)return o.INT;if(n===xi)return o.UNSIGNED_INT;if(n===Dn)return o.FLOAT;if(n===vi)return o.HALF_FLOAT;if(n===Mu)return o.ALPHA;if(n===yu)return o.RGB;if(n===Un)return o.RGBA;if(n===zi)return o.DEPTH_COMPONENT;if(n===_s)return o.DEPTH_STENCIL;if(n===ah)return o.RED;if(n===ch)return o.RED_INTEGER;if(n===Es)return o.RG;if(n===lh)return o.RG_INTEGER;if(n===hh)return o.RGBA_INTEGER;if(n===fa||n===da||n===ua||n===pa)if(r===Pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===vl||n===_l)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===yl||n===Sl||n===bl||n===wl||n===Ea||n===El)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ml||n===yl)return r===Pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return s.COMPRESSED_R11_EAC;if(n===wl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return s.COMPRESSED_RG11_EAC;if(n===El)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Dl||n===Ul||n===Nl||n===kl||n===Fl||n===zl||n===Ol)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===Vl||n===Gl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Bl)return r===Pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Wl||n===Ta||n===Xl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`;class s_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Iu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Tn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o_ extends Rs{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null;const m=typeof XRWebGLBinding<"u",x=new s_,g={},v=e.getContextAttributes();let M=null,y=null;const S=[],w=[],E=new Yt;let _=null,b=null;const C=new bn;C.viewport=new We;const A=new bn;A.viewport=new We;const I=[C,A],N=new dm;let F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let D=S[L];return D===void 0&&(D=new uc,S[L]=D),D.getTargetRaySpace()},this.getControllerGrip=function(L){let D=S[L];return D===void 0&&(D=new uc,S[L]=D),D.getGripSpace()},this.getHand=function(L){let D=S[L];return D===void 0&&(D=new uc,S[L]=D),D.getHandSpace()};function q(L){const D=w.indexOf(L.inputSource);if(D===-1)return;const O=S[D];O!==void 0&&(O.update(L.inputSource,L.frame,c||r),O.dispatchEvent({type:L.type,data:L.inputSource}))}function Z(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",st);for(let L=0;L<S.length;L++){const D=w[L];D!==null&&(w[L]=null,S[L].disconnect(D))}F=null,V=null,x.reset();for(const L in g)delete g[L];if(t.setRenderTarget(M),u=null,h=null,d=null,i=null,y=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(E.width,E.height,!1),b!==null){const L=b.camera;L.fov=b.fov,L.zoom=b.zoom,L.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",st),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,Y=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=v.stencil?_s:zi,Y=v.stencil?or:xi);const ft={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ft),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new ei(h.textureWidth,h.textureHeight,{format:Un,type:In,depthTexture:new cr(h.textureWidth,h.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const O={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,O),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new ei(u.framebufferWidth,u.framebufferHeight,{format:Un,type:In,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),B.setContext(i),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(L){for(let D=0;D<L.removed.length;D++){const O=L.removed[D],Y=w.indexOf(O);Y>=0&&(w[Y]=null,S[Y].disconnect(O))}for(let D=0;D<L.added.length;D++){const O=L.added[D];let Y=w.indexOf(O);if(Y===-1){for(let ft=0;ft<S.length;ft++)if(ft>=w.length){w.push(O),Y=ft;break}else if(w[ft]===null){w[ft]=O,Y=ft;break}if(Y===-1)break}const K=S[Y];K&&K.connect(O)}}const tt=new R,ot=new R;function ct(L,D,O){tt.setFromMatrixPosition(D.matrixWorld),ot.setFromMatrixPosition(O.matrixWorld);const Y=tt.distanceTo(ot),K=D.projectionMatrix.elements,ft=O.projectionMatrix.elements,ut=K[14]/(K[10]-1),mt=K[14]/(K[10]+1),xt=(K[9]+1)/K[5],Rt=(K[9]-1)/K[5],Gt=(K[8]-1)/K[0],se=(ft[8]+1)/ft[0],Te=ut*Gt,Ve=ut*se,Se=Y/(-Gt+se),Ne=Se*-Gt;if(D.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Ne),L.translateZ(Se),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),K[10]===-1)L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{const H=ut+Se,Xe=mt+Se,oe=Te-Ne,k=Ve+(Y-Ne),T=xt*mt/Xe*H,$=Rt*mt/Xe*H;L.projectionMatrix.makePerspective(oe,k,T,$,H,Xe),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function it(L,D){D===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(D.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let D=L.near,O=L.far;x.texture!==null&&(x.depthNear>0&&(D=x.depthNear),x.depthFar>0&&(O=x.depthFar)),N.near=A.near=C.near=D,N.far=A.far=C.far=O,(F!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,V=N.far),N.layers.mask=L.layers.mask|6,C.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;const Y=L.parent,K=N.cameras;it(N,Y);for(let ft=0;ft<K.length;ft++)it(K[ft],Y);K.length===2?ct(N,C,A):N.projectionMatrix.copy(C.projectionMatrix),b===null&&L.isPerspectiveCamera&&(b={camera:L,fov:L.fov,zoom:L.zoom}),U(L,N,Y)};function U(L,D,O){O===null?L.matrix.copy(D.matrixWorld):(L.matrix.copy(O.matrixWorld),L.matrix.invert(),L.matrix.multiply(D.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=ar*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(L){l=L,h!==null&&(h.fixedFoveation=L),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=L)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(L){return g[L]};let G=null;function z(L,D){if(f=D.getViewerPose(c||r),p=D,f!==null){const O=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Y=!1;O.length!==N.cameras.length&&(N.cameras.length=0,Y=!0);for(let mt=0;mt<O.length;mt++){const xt=O[mt];let Rt=null;if(u!==null)Rt=u.getViewport(xt);else{const se=d.getViewSubImage(h,xt);Rt=se.viewport,mt===0&&(t.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),t.setRenderTarget(y))}let Gt=I[mt];Gt===void 0&&(Gt=new bn,Gt.layers.enable(mt),Gt.viewport=new We,I[mt]=Gt),Gt.matrix.fromArray(xt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(xt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),mt===0&&(N.matrix.copy(Gt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Y===!0&&N.cameras.push(Gt)}const K=i.enabledFeatures;if(K&&K.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){d=n.getBinding();const mt=d.getDepthInformation(O[0]);mt&&mt.isValid&&mt.texture&&x.init(mt,i.renderState)}if(K&&K.includes("camera-access")&&m){t.state.unbindTexture(),d=n.getBinding();for(let mt=0;mt<O.length;mt++){const xt=O[mt].camera;if(xt){let Rt=g[xt];Rt||(Rt=new Iu,g[xt]=Rt);const Gt=d.getCameraImage(xt);Rt.sourceTexture=Gt}}}}for(let O=0;O<S.length;O++){const Y=w[O],K=S[O];Y!==null&&K!==void 0&&K.update(Y,D,c||r)}G&&G(L,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),p=null}const B=new Ou;B.setAnimationLoop(z),this.setAnimationLoop=function(L){G=L},this.dispose=function(){}}}const r_=new Kt,qu=new Qt;qu.set(-1,0,0,0,1,0,0,0,1);function a_(o,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Du(o)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function i(x,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),d(x,g)):g.isMeshPhongMaterial?(s(x,g),f(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),h(x,g),g.isMeshPhysicalMaterial&&u(x,g,y)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),m(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(r(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,v,M):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===gn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===gn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qu),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function r(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,v,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=M*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function f(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function u(x,g,v){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){const v=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c_(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const w=S.program;n.uniformBlockBinding(y,w)}function c(y,S){let w=i[y.id];w===void 0&&(x(y),w=f(y),i[y.id]=w,y.addEventListener("dispose",v));const E=S.program;n.updateUBOMapping(y,E);const _=t.render.frame;s[y.id]!==_&&(h(y),s[y.id]=_)}function f(y){const S=d();y.__bindingPointIndex=S;const w=o.createBuffer(),E=y.__size,_=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,E,_),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,S,w),w}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const S=i[y.id],w=y.uniforms,E=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,S);for(let _=0,b=w.length;_<b;_++){const C=w[_];if(Array.isArray(C))for(let A=0,I=C.length;A<I;A++)u(C[A],_,A,E);else u(C,_,0,E)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function u(y,S,w,E){if(m(y,S,w,E)===!0){const _=y.__offset,b=y.value;if(Array.isArray(b)){let C=0;for(let A=0;A<b.length;A++){const I=b[A],N=g(I);p(I,y.__data,C),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(C+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(b,y.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,_,y.__data)}}function p(y,S,w){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,w)}function m(y,S,w,E){const _=y.value,b=S+"_"+w;if(E[b]===void 0)return typeof _=="number"||typeof _=="boolean"?E[b]=_:ArrayBuffer.isView(_)?E[b]=_.slice():E[b]=_.clone(),!0;{const C=E[b];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return E[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function x(y){const S=y.uniforms;let w=0;const E=16;for(let b=0,C=S.length;b<C;b++){const A=Array.isArray(S[b])?S[b]:[S[b]];for(let I=0,N=A.length;I<N;I++){const F=A[I],V=Array.isArray(F.value)?F.value:[F.value];for(let q=0,Z=V.length;q<Z;q++){const st=V[q],tt=g(st),ot=w%E,ct=ot%tt.boundary,it=ot+ct;w+=ct,it!==0&&E-it<tt.storage&&(w+=E-it),F.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=w,w+=tt.storage}}}const _=w%E;return _>0&&(w+=E-_),y.__size=w,y.__cache={},this}function g(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),S}function v(y){const S=y.target;S.removeEventListener("dispose",v);const w=r.indexOf(S.__bindingPointIndex);r.splice(w,1),o.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function M(){for(const y in i)o.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:l,update:c,dispose:M}}const l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ai=null;function h_(){return ai===null&&(ai=new qa(l_,16,16,Es,vi),ai.name="DFG_LUT",ai.minFilter=mn,ai.magFilter=mn,ai.wrapS=Li,ai.wrapT=Li,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}class f_{constructor(t={}){const{canvas:e=f0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=In}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const m=u,x=new Set([hh,lh,ch]),g=new Set([In,xi,sr,or,oh,rh]),v=new Uint32Array(4),M=new Int32Array(4),y=new R;let S=null,w=null;const E=[],_=[];let b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let A=!1,I=null,N=null,F=null,V=null;this._outputColorSpace=an;let q=0,Z=0,st=null,tt=-1,ot=null;const ct=new We,it=new We;let U=null;const G=new bt(0);let z=0,B=e.width,L=e.height,D=1,O=null,Y=null;const K=new We(0,0,B,L),ft=new We(0,0,B,L);let ut=!1;const mt=new Mh;let xt=!1,Rt=!1;const Gt=new Kt,se=new R,Te=new We,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function Ne(){return st===null?D:1}let H=n;function Xe(P,W){return e.getContext(P,W)}let oe,k,T,$,j,rt,gt,vt,at,ht,_t,Ot,wt,Mt,Bt,Wt,te,X,yt,lt,St,Ct,dt;try{const P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${eh}`),e.addEventListener("webglcontextlost",ze,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Wn,!1),H===null){const W="webgl2";if(H=Xe(W,P),H===null)throw Xe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(P){throw e.removeEventListener("webglcontextlost",ze,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Wn,!1),ye("WebGLRenderer: "+P.message),P}function Vt(){oe=new hv(H),oe.init(),St=new e_(H,oe),k=new tv(H,oe,t,St),T=new j1(H,oe),k.reversedDepthBuffer&&h&&T.buffers.depth.setReversed(!0),N=H.createFramebuffer(),F=H.createFramebuffer(),V=H.createFramebuffer(),$=new uv(H),j=new O1,rt=new t_(H,oe,T,j,k,St,$),gt=new lv(C),vt=new mm(H),Ct=new Qx(H,vt),at=new fv(H,vt,$,Ct),ht=new mv(H,at,vt,Ct,$),X=new pv(H,k,rt),Bt=new ev(j),_t=new z1(C,gt,oe,k,Ct,Bt),Ot=new a_(C,j),wt=new V1,Mt=new Y1(oe),te=new Jx(C,gt,T,ht,p,l),Wt=new Q1(C,ht,k),dt=new c_(H,$,k,T),yt=new jx(H,oe,$),lt=new dv(H,oe,$),$.programs=_t.programs,C.capabilities=k,C.extensions=oe,C.properties=j,C.renderLists=wt,C.shadowMap=Wt,C.state=T,C.info=$}m!==In&&(b=new xv(m,e.width,e.height,a,i,s));const Ft=new o_(C,H);this.xr=Ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const P=oe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=oe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(P){P!==void 0&&(D=P,this.setSize(B,L,!1))},this.getSize=function(P){return P.set(B,L)},this.setSize=function(P,W,et=!0){if(Ft.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,L=W,e.width=Math.floor(P*D),e.height=Math.floor(W*D),et===!0&&(e.style.width=P+"px",e.style.height=W+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(B*D,L*D).floor()},this.setDrawingBufferSize=function(P,W,et){B=P,L=W,D=et,e.width=Math.floor(P*et),e.height=Math.floor(W*et),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(m===In){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ct)},this.getViewport=function(P){return P.copy(K)},this.setViewport=function(P,W,et,J){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,W,et,J),T.viewport(ct.copy(K).multiplyScalar(D).round())},this.getScissor=function(P){return P.copy(ft)},this.setScissor=function(P,W,et,J){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,W,et,J),T.scissor(it.copy(ft).multiplyScalar(D).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(P){T.setScissorTest(ut=P)},this.setOpaqueSort=function(P){O=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,et=!0){let J=0;if(P){let Q=!1;if(st!==null){const At=st.texture.format;Q=x.has(At)}if(Q){const At=st.texture.type,Ut=g.has(At),Tt=te.getClearColor(),Nt=te.getClearAlpha(),zt=Tt.r,re=Tt.g,ue=Tt.b;Ut?(v[0]=zt,v[1]=re,v[2]=ue,v[3]=Nt,H.clearBufferuiv(H.COLOR,0,v)):(M[0]=zt,M[1]=re,M[2]=ue,M[3]=Nt,H.clearBufferiv(H.COLOR,0,M))}else J|=H.COLOR_BUFFER_BIT}W&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ze,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Wn,!1),te.dispose(),wt.dispose(),Mt.dispose(),j.dispose(),gt.dispose(),ht.dispose(),Ct.dispose(),dt.dispose(),_t.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Bh),Ft.removeEventListener("sessionend",Vh),as.stop()};function ze(P){P.preventDefault(),Pa("WebGLRenderer: Context Lost."),A=!0}function Ae(){Pa("WebGLRenderer: Context Restored."),A=!1;const P=$.autoReset,W=Wt.enabled,et=Wt.autoUpdate,J=Wt.needsUpdate,Q=Wt.type;Vt(),$.autoReset=P,Wt.enabled=W,Wt.autoUpdate=et,Wt.needsUpdate=J,Wt.type=Q}function Wn(P){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function si(P){const W=P.target;W.removeEventListener("dispose",si),Sp(W)}function Sp(P){bp(P),j.remove(P)}function bp(P){const W=j.get(P).programs;W!==void 0&&(W.forEach(function(et){_t.releaseProgram(et)}),P.isShaderMaterial&&_t.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,et,J,Q,At){W===null&&(W=Ve);const Ut=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Tt=Tp(P,W,et,J,Q);T.setMaterial(J,Ut);let Nt=et.index,zt=1;if(J.wireframe===!0){if(Nt=at.getWireframeAttribute(et),Nt===void 0)return;zt=2}const re=et.drawRange,ue=et.attributes.position;let kt=re.start*zt,Re=(re.start+re.count)*zt;At!==null&&(kt=Math.max(kt,At.start*zt),Re=Math.min(Re,(At.start+At.count)*zt)),Nt!==null?(kt=Math.max(kt,0),Re=Math.min(Re,Nt.count)):ue!=null&&(kt=Math.max(kt,0),Re=Math.min(Re,ue.count));const Je=Re-kt;if(Je<0||Je===1/0)return;Ct.setup(Q,J,Tt,et,Nt);let Ge,ke=yt;if(Nt!==null&&(Ge=vt.get(Nt),ke=lt,ke.setIndex(Ge)),Q.isMesh)J.wireframe===!0?(T.setLineWidth(J.wireframeLinewidth*Ne()),ke.setMode(H.LINES)):ke.setMode(H.TRIANGLES);else if(Q.isLine){let fn=J.linewidth;fn===void 0&&(fn=1),T.setLineWidth(fn*Ne()),Q.isLineSegments?ke.setMode(H.LINES):Q.isLineLoop?ke.setMode(H.LINE_LOOP):ke.setMode(H.LINE_STRIP)}else Q.isPoints?ke.setMode(H.POINTS):Q.isSprite&&ke.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))ke.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const fn=Q._multiDrawStarts,Dt=Q._multiDrawCounts,_n=Q._multiDrawCount,be=Nt?vt.get(Nt).bytesPerElement:1,kn=j.get(J).currentProgram.getUniforms();for(let oi=0;oi<_n;oi++)kn.setValue(H,"_gl_DrawID",oi),ke.render(fn[oi]/be,Dt[oi])}else if(Q.isInstancedMesh)ke.renderInstances(kt,Je,Q.count);else if(et.isInstancedBufferGeometry){const fn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Dt=Math.min(et.instanceCount,fn);ke.renderInstances(kt,Je,Dt)}else ke.render(kt,Je)};function Oh(P,W,et,J){I!==null&&P.isNodeMaterial&&I.setObject(J,P),xt===!0&&Bt.setState(P,et,!1),P.transparent===!0&&P.side===En&&P.forceSinglePass===!1?(P.side=gn,P.needsUpdate=!0,xr(P,W,J),P.side=bs,P.needsUpdate=!0,xr(P,W,J),P.side=En):xr(P,W,J)}this.compile=function(P,W,et=null){et===null&&(et=P),I!==null&&I.renderStart(P,W,et),w=Mt.get(et),w.init(W),_.push(w),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),P!==et&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Rt=this.localClippingEnabled,xt=Bt.init(this.clippingPlanes,Rt),xt===!0&&Bt.setGlobalState(this.clippingPlanes,W),I!==null&&Wt.render(w.state.shadowsArray,et,W);const J=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const At=Q.material;if(At)if(Array.isArray(At))for(let Ut=0;Ut<At.length;Ut++){const Tt=At[Ut];Oh(Tt,et,W,Q),J.add(Tt)}else Oh(At,et,W,Q),J.add(At)}),w=_.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(P,W,et=null){const J=this.compile(P,W,et);return new Promise(Q=>{function At(){if(J.forEach(function(Ut){const Nt=j.get(Ut).currentProgram;(Nt===void 0||Nt.isReady())&&J.delete(Ut)}),J.size===0){Q(P);return}setTimeout(At,10)}oe.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let nc=null;function wp(P){nc&&nc(P)}function Bh(){as.stop()}function Vh(){as.start()}const as=new Ou;as.setAnimationLoop(wp),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(P){nc=P,Ft.setAnimationLoop(P),P===null?as.stop():as.start()},Ft.addEventListener("sessionstart",Bh),Ft.addEventListener("sessionend",Vh),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(P,W);const et=Ft.enabled===!0&&Ft.isPresenting===!0,J=b!==null&&(st===null||et)&&b.begin(C,st);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(W),W=Ft.getCamera()),P.isScene===!0&&P.onBeforeRender(C,P,W,st),w=Mt.get(P,_.length),w.init(W),w.state.textureUnits=rt.getTextureUnits(),_.push(w),Gt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),mt.setFromProjectionMatrix(Gt,di,W.reversedDepth),Rt=this.localClippingEnabled,xt=Bt.init(this.clippingPlanes,Rt),S=wt.get(P,E.length),S.init(),E.push(S),Ft.enabled===!0&&Ft.isPresenting===!0){const Ut=C.xr.getDepthSensingMesh();Ut!==null&&ic(Ut,W,-1/0,C.sortObjects)}ic(P,W,0,C.sortObjects),S.finish(),I!==null&&I.updateLights(w.state.lightsArray),C.sortObjects===!0&&S.sort(O,Y),Se=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,Se&&te.addToRenderList(S,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),xt===!0&&Bt.beginShadows();const Q=w.state.shadowsArray;if(Wt.render(Q,P,W),xt===!0&&Bt.endShadows(),(J&&b.hasRenderPass())===!1){const Ut=S.opaque,Tt=S.transmissive;if(w.setupLights(),W.isArrayCamera){const Nt=W.cameras;if(Tt.length>0)for(let zt=0,re=Nt.length;zt<re;zt++){const ue=Nt[zt];Hh(Ut,Tt,P,ue)}Se&&te.render(P);for(let zt=0,re=Nt.length;zt<re;zt++){const ue=Nt[zt];Gh(S,P,ue,ue.viewport)}}else Tt.length>0&&Hh(Ut,Tt,P,W),Se&&te.render(P),Gh(S,P,W)}st!==null&&Z===0&&(rt.updateMultisampleRenderTarget(st),rt.updateRenderTargetMipmap(st)),J&&b.end(C),P.isScene===!0&&P.onAfterRender(C,P,W),Ct.resetDefaultState(),tt=-1,ot=null,_.pop(),_.length>0?(w=_[_.length-1],rt.setTextureUnits(w.state.textureUnits),xt===!0&&Bt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,I!==null&&I.renderEnd()};function ic(P,W,et,J){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLightProbeGrid)w.pushLightProbeGrid(P);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(mt)){J&&Te.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Gt);const Ut=ht.update(P),Tt=P.material;Tt.visible&&S.push(P,Ut,Tt,et,Te.z,null,W)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||P.intersectsFrustum(mt))){const Ut=ht.update(P),Tt=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Te.copy(P.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Te.copy(Ut.boundingSphere.center)),Te.applyMatrix4(P.matrixWorld).applyMatrix4(Gt)),Array.isArray(Tt)){const Nt=Ut.groups;for(let zt=0,re=Nt.length;zt<re;zt++){const ue=Nt[zt],kt=Tt[ue.materialIndex];kt&&kt.visible&&S.push(P,Ut,kt,et,Te.z,ue,W)}}else Tt.visible&&S.push(P,Ut,Tt,et,Te.z,null,W)}}const At=P.children;for(let Ut=0,Tt=At.length;Ut<Tt;Ut++)ic(At[Ut],W,et,J)}function Gh(P,W,et,J){const{opaque:Q,transmissive:At,transparent:Ut}=P;w.setupLightsView(et),xt===!0&&Bt.setGlobalState(C.clippingPlanes,et),J&&T.viewport(ct.copy(J)),Q.length>0&&gr(Q,W,et),At.length>0&&gr(At,W,et),Ut.length>0&&gr(Ut,W,et),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Hh(P,W,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){const kt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new ei(1,1,{generateMipmaps:!0,type:kt?vi:In,minFilter:vs,samples:Math.max(4,k.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}const At=w.state.transmissionRenderTarget[J.id],Ut=J.viewport||ct;At.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);const Tt=C.getRenderTarget(),Nt=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(G),z=C.getClearAlpha(),z<1&&C.setClearColor(16777215,.5),C.clear(),Se&&te.render(et);const re=C.toneMapping;C.toneMapping=ui;const ue=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),xt===!0&&Bt.setGlobalState(C.clippingPlanes,J),gr(P,et,J),rt.updateMultisampleRenderTarget(At),rt.updateRenderTargetMipmap(At),oe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Re=0,Je=W.length;Re<Je;Re++){const Ge=W[Re],{object:ke,geometry:fn,material:Dt,group:_n}=Ge;if(Dt.side===En&&ke.layers.test(J.layers)){const be=Dt.side;Dt.side=gn,Dt.needsUpdate=!0,Wh(ke,et,J,fn,Dt,_n),Dt.side=be,Dt.needsUpdate=!0,kt=!0}}kt===!0&&(rt.updateMultisampleRenderTarget(At),rt.updateRenderTargetMipmap(At))}C.setRenderTarget(Tt,Nt,zt),C.setClearColor(G,z),ue!==void 0&&(J.viewport=ue),C.toneMapping=re}function gr(P,W,et){const J=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,At=P.length;Q<At;Q++){const Ut=P[Q],{object:Tt,geometry:Nt,group:zt}=Ut;let re=Ut.material;re.allowOverride===!0&&J!==null&&(re=J),Tt.layers.test(et.layers)&&Wh(Tt,W,et,Nt,re,zt)}}function Wh(P,W,et,J,Q,At){I!==null&&Q.isNodeMaterial&&I.setObject(P,Q),P.onBeforeRender(C,W,et,J,Q,At),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(C,W,et,J,P,At),Q.transparent===!0&&Q.side===En&&Q.forceSinglePass===!1?(Q.side=gn,Q.needsUpdate=!0,C.renderBufferDirect(et,W,J,Q,P,At),Q.side=bs,Q.needsUpdate=!0,C.renderBufferDirect(et,W,J,Q,P,At),Q.side=En):C.renderBufferDirect(et,W,J,Q,P,At),P.onAfterRender(C,W,et,J,Q,At)}function xr(P,W,et){W.isScene!==!0&&(W=Ve);const J=j.get(P),Q=w.state.lights,At=w.state.shadowsArray,Ut=Q.state.version,Tt=_t.getParameters(P,Q.state,At,W,et,w.state.lightProbeGridArray),Nt=_t.getProgramCacheKey(Tt);let zt=J.programs;J.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;const re=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;J.envMap=gt.get(P.envMap||J.environment,re),J.envMapRotation=J.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,zt===void 0&&(P.addEventListener("dispose",si),zt=new Map,J.programs=zt);let ue=zt.get(Nt);if(ue!==void 0){if(J.currentProgram===ue&&J.lightsStateVersion===Ut)return qh(P,Tt),ue}else Tt.uniforms=_t.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,et,Tt),P.onBeforeCompile(Tt,C),ue=_t.acquireProgram(Tt,Nt),zt.set(Nt,ue),J.uniforms=Tt.uniforms;const kt=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=Bt.uniform),qh(P,Tt),J.needsLights=Rp(P),J.lightsStateVersion=Ut,J.needsLights&&(kt.ambientLightColor.value=Q.state.ambient,kt.lightProbe.value=Q.state.probe,kt.sunLights.value=Q.state.sun,kt.sunLightShadows.value=Q.state.sunShadow,kt.directionalLights.value=Q.state.directional,kt.directionalLightShadows.value=Q.state.directionalShadow,kt.spotLights.value=Q.state.spot,kt.spotLightShadows.value=Q.state.spotShadow,kt.rectAreaLights.value=Q.state.rectArea,kt.ltc_1.value=Q.state.rectAreaLTC1,kt.ltc_2.value=Q.state.rectAreaLTC2,kt.pointLights.value=Q.state.point,kt.pointLightShadows.value=Q.state.pointShadow,kt.hemisphereLights.value=Q.state.hemi,kt.sunShadowMatrix.value=Q.state.sunShadowMatrix,kt.sunShadowCascade.value=Q.state.sunShadowCascade,kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,kt.spotLightMatrix.value=Q.state.spotLightMatrix,kt.spotLightMap.value=Q.state.spotLightMap,kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.lightProbeGrid=w.state.lightProbeGridArray.length>0,J.currentProgram=ue,J.uniformsList=null,ue}function Xh(P){if(P.uniformsList===null){const W=P.currentProgram.getUniforms();P.uniformsList=ma.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function qh(P,W){const et=j.get(P);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function Ep(P,W){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;y.setFromMatrixPosition(W.matrixWorld);for(let et=0,J=P.length;et<J;et++){const Q=P[et];if(Q.texture!==null&&Q.boundingBox.containsPoint(y))return Q}return null}function Tp(P,W,et,J,Q){W.isScene!==!0&&(W=Ve),rt.resetTextureUnits();const At=W.fog,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Tt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:_e.workingColorSpace,Nt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,zt=gt.get(J.envMap||Ut,Nt),re=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ue=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!et.morphAttributes.position,Re=!!et.morphAttributes.normal,Je=!!et.morphAttributes.color;let Ge=ui;J.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ge=C.toneMapping);const ke=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,fn=ke!==void 0?ke.length:0,Dt=j.get(J),_n=w.state.lights;if(xt===!0&&(Rt===!0||P!==ot)){const Oe=P===ot&&J.id===tt;Bt.setState(J,P,Oe)}let be=!1;J.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==_n.state.version||Dt.outputColorSpace!==Tt||Q.isBatchedMesh&&Dt.batching===!1||!Q.isBatchedMesh&&Dt.batching===!0||Q.isBatchedMesh&&Dt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Dt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Dt.instancing===!1||!Q.isInstancedMesh&&Dt.instancing===!0||Q.isSkinnedMesh&&Dt.skinning===!1||!Q.isSkinnedMesh&&Dt.skinning===!0||Q.isInstancedMesh&&Dt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Dt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Dt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Dt.instancingMorph===!1&&Q.morphTexture!==null||Dt.envMap!==zt||J.fog===!0&&Dt.fog!==At||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Bt.numPlanes||Dt.numIntersection!==Bt.numIntersection)||Dt.vertexAlphas!==re||Dt.vertexTangents!==ue||Dt.morphTargets!==kt||Dt.morphNormals!==Re||Dt.morphColors!==Je||Dt.toneMapping!==Ge||Dt.morphTargetsCount!==fn||!!Dt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(be=!0):(be=!0,Dt.__version=J.version);let kn=Dt.currentProgram;be===!0&&(kn=xr(J,W,Q),I&&J.isNodeMaterial&&I.onUpdateProgram(J,kn,Dt));let oi=!1,Bi=!1,Ls=!1;const Ue=kn.getUniforms(),Ze=Dt.uniforms;if(T.useProgram(kn.program)&&(oi=!0,Bi=!0,Ls=!0),J.id!==tt&&(tt=J.id,Bi=!0),Dt.needsLights){const Oe=Ep(w.state.lightProbeGridArray,Q);Dt.lightProbeGrid!==Oe&&(Dt.lightProbeGrid=Oe,Bi=!0)}if(oi||ot!==P){T.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ue.setValue(H,"projectionMatrix",P.projectionMatrix),Ue.setValue(H,"viewMatrix",P.matrixWorldInverse);const Gi=Ue.map.cameraPosition;Gi!==void 0&&Gi.setValue(H,se.setFromMatrixPosition(P.matrixWorld)),k.logarithmicDepthBuffer&&Ue.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ue.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),ot!==P&&(ot=P,Bi=!0,Ls=!0)}if(Dt.needsLights&&(_n.state.sunShadowMap.length>0&&Ue.setValue(H,"sunShadowMap",_n.state.sunShadowMap,rt),_n.state.directionalShadowMap.length>0&&Ue.setValue(H,"directionalShadowMap",_n.state.directionalShadowMap,rt),_n.state.spotShadowMap.length>0&&Ue.setValue(H,"spotShadowMap",_n.state.spotShadowMap,rt),_n.state.pointShadowMap.length>0&&Ue.setValue(H,"pointShadowMap",_n.state.pointShadowMap,rt)),Q.isSkinnedMesh){Ue.setOptional(H,Q,"bindMatrix"),Ue.setOptional(H,Q,"bindMatrixInverse");const Oe=Q.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Ue.setValue(H,"boneTexture",Oe.boneTexture,rt))}Q.isBatchedMesh&&(Ue.setOptional(H,Q,"batchingTexture"),Ue.setValue(H,"batchingTexture",Q._matricesTexture,rt),Ue.setOptional(H,Q,"batchingIdTexture"),Ue.setValue(H,"batchingIdTexture",Q._indirectTexture,rt),Ue.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ue.setValue(H,"batchingColorTexture",Q._colorsTexture,rt));const Vi=et.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&X.update(Q,et,kn),(Bi||Dt.receiveShadow!==Q.receiveShadow)&&(Dt.receiveShadow=Q.receiveShadow,Ue.setValue(H,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Ze.envMapIntensity.value=W.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=h_()),Bi){if(Ue.setValue(H,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&Ap(Ze,Ls),At&&J.fog===!0&&Ot.refreshFogUniforms(Ze,At),Ot.refreshMaterialUniforms(Ze,J,D,L,w.state.transmissionRenderTarget[P.id]),Dt.needsLights&&Dt.lightProbeGrid){const Oe=Dt.lightProbeGrid;Ze.probesSH.value=Oe.texture,Ze.probesMin.value.copy(Oe.boundingBox.min),Ze.probesMax.value.copy(Oe.boundingBox.max),Ze.probesResolution.value.copy(Oe.resolution)}ma.upload(H,Xh(Dt),Ze,rt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ma.upload(H,Xh(Dt),Ze,rt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ue.setValue(H,"center",Q.center),Ue.setValue(H,"modelViewMatrix",Q.modelViewMatrix),Ue.setValue(H,"normalMatrix",Q.normalMatrix),Ue.setValue(H,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Oe=J.uniformsGroups;for(let Gi=0,Is=Oe.length;Gi<Is;Gi++){const $h=Oe[Gi];dt.update($h,kn),dt.bind($h,kn)}}return kn}function Ap(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Rp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(P,W,et){const J=j.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),j.get(P.texture).__webglTexture=W,j.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){const et=j.get(P);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,et=0){st=P,q=W,Z=et;let J=null,Q=!1,At=!1;if(P){const Tt=j.get(P);if(Tt.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(H.FRAMEBUFFER,Tt.__webglFramebuffer),ct.copy(P.viewport),it.copy(P.scissor),U=P.scissorTest,T.viewport(ct),T.scissor(it),T.setScissorTest(U),tt=-1;return}else if(Tt.__webglFramebuffer===void 0)rt.setupRenderTarget(P);else if(Tt.__hasExternalTextures)rt.rebindTextures(P,j.get(P.texture).__webglTexture,j.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const re=P.depthTexture;if(Tt.__boundDepthTexture!==re){if(re!==null&&j.has(re)&&(P.width!==re.image.width||P.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(P)}}const Nt=P.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);const zt=j.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(zt[W])?J=zt[W][et]:J=zt[W],Q=!0):P.samples>0&&rt.useMultisampledRTT(P)===!1?J=j.get(P).__webglMultisampledFramebuffer:Array.isArray(zt)?J=zt[et]:J=zt,ct.copy(P.viewport),it.copy(P.scissor),U=P.scissorTest}else ct.copy(K).multiplyScalar(D).floor(),it.copy(ft).multiplyScalar(D).floor(),U=ut;if(et!==0&&(J=N),T.bindFramebuffer(H.FRAMEBUFFER,J)&&T.drawBuffers(P,J),T.viewport(ct),T.scissor(it),T.setScissorTest(U),Q){const Tt=j.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Tt.__webglTexture,et)}else if(At){const Tt=W;for(let Nt=0;Nt<P.textures.length;Nt++){const zt=j.get(P.textures[Nt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Nt,zt.__webglTexture,et,Tt)}}else if(P!==null&&et!==0){const Tt=j.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,et)}tt=-1};function Yh(P){const W=j.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=k.textureFormatReadable(P.format),W.__typeReadable=k.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,et,J,Q,At,Ut,Tt=0){if(!(P&&P.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){T.bindFramebuffer(H.FRAMEBUFFER,Nt);try{const zt=P.textures[Tt],re=zt.format,ue=zt.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);const kt=Yh(zt);if(kt.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-J&&et>=0&&et<=P.height-Q&&H.readPixels(W,et,J,Q,St.convert(re),St.convert(ue),At)}finally{const zt=st!==null?j.get(st).__webglFramebuffer:null;T.bindFramebuffer(H.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(P,W,et,J,Q,At,Ut,Tt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt)if(W>=0&&W<=P.width-J&&et>=0&&et<=P.height-Q){T.bindFramebuffer(H.FRAMEBUFFER,Nt);const zt=P.textures[Tt],re=zt.format,ue=zt.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);const kt=Yh(zt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.bufferData(H.PIXEL_PACK_BUFFER,At.byteLength,H.STREAM_READ),H.readPixels(W,et,J,Q,St.convert(re),St.convert(ue),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Je=st!==null?j.get(st).__webglFramebuffer:null;T.bindFramebuffer(H.FRAMEBUFFER,Je);const Ge=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await d0(H,Ge,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,At),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Re),H.deleteSync(Ge),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,et=0){const J=Math.pow(2,-et),Q=Math.floor(P.image.width*J),At=Math.floor(P.image.height*J),Ut=W!==null?W.x:0,Tt=W!==null?W.y:0;rt.setTexture2D(P,0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,Ut,Tt,Q,At),T.unbindTexture()},this.copyTextureToTexture=function(P,W,et=null,J=null,Q=0,At=0){let Ut,Tt,Nt,zt,re,ue,kt,Re,Je;const Ge=P.isCompressedTexture?P.mipmaps[At]:P.image;if(et!==null)Ut=et.max.x-et.min.x,Tt=et.max.y-et.min.y,Nt=et.isBox3?et.max.z-et.min.z:1,zt=et.min.x,re=et.min.y,ue=et.isBox3?et.min.z:0;else{const Ze=Math.pow(2,-Q);Ut=Math.floor(Ge.width*Ze),Tt=Math.floor(Ge.height*Ze),P.isDataArrayTexture?Nt=Ge.depth:P.isData3DTexture?Nt=Math.floor(Ge.depth*Ze):Nt=1,zt=0,re=0,ue=0}J!==null?(kt=J.x,Re=J.y,Je=J.z):(kt=0,Re=0,Je=0);const ke=St.convert(W.format),fn=St.convert(W.type);let Dt;W.isData3DTexture?(rt.setTexture3D(W,0),Dt=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(rt.setTexture2DArray(W,0),Dt=H.TEXTURE_2D_ARRAY):(rt.setTexture2D(W,0),Dt=H.TEXTURE_2D),T.activeTexture(H.TEXTURE0),T.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),T.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),T.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const _n=T.getParameter(H.UNPACK_ROW_LENGTH),be=T.getParameter(H.UNPACK_IMAGE_HEIGHT),kn=T.getParameter(H.UNPACK_SKIP_PIXELS),oi=T.getParameter(H.UNPACK_SKIP_ROWS),Bi=T.getParameter(H.UNPACK_SKIP_IMAGES);T.pixelStorei(H.UNPACK_ROW_LENGTH,Ge.width),T.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ge.height),T.pixelStorei(H.UNPACK_SKIP_PIXELS,zt),T.pixelStorei(H.UNPACK_SKIP_ROWS,re),T.pixelStorei(H.UNPACK_SKIP_IMAGES,ue);const Ls=P.isDataArrayTexture||P.isData3DTexture,Ue=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){const Ze=j.get(P),Vi=j.get(W),Oe=j.get(Ze.__renderTarget),Gi=j.get(Vi.__renderTarget);T.bindFramebuffer(H.READ_FRAMEBUFFER,Oe.__webglFramebuffer),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Is=0;Is<Nt;Is++)Ls&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,j.get(P).__webglTexture,Q,ue+Is),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,j.get(W).__webglTexture,At,Je+Is)),H.blitFramebuffer(zt,re,Ut,Tt,kt,Re,Ut,Tt,H.DEPTH_BUFFER_BIT,H.NEAREST);T.bindFramebuffer(H.READ_FRAMEBUFFER,null),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||j.has(P)){const Ze=j.get(P),Vi=j.get(W);T.bindFramebuffer(H.READ_FRAMEBUFFER,F),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let Oe=0;Oe<Nt;Oe++)Ls?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.__webglTexture,Q,ue+Oe):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ze.__webglTexture,Q),Ue?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vi.__webglTexture,At,Je+Oe):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Vi.__webglTexture,At),Q!==0?H.blitFramebuffer(zt,re,Ut,Tt,kt,Re,Ut,Tt,H.COLOR_BUFFER_BIT,H.NEAREST):Ue?H.copyTexSubImage3D(Dt,At,kt,Re,Je+Oe,zt,re,Ut,Tt):H.copyTexSubImage2D(Dt,At,kt,Re,zt,re,Ut,Tt);T.bindFramebuffer(H.READ_FRAMEBUFFER,null),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ue?P.isDataTexture||P.isData3DTexture?H.texSubImage3D(Dt,At,kt,Re,Je,Ut,Tt,Nt,ke,fn,Ge.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Dt,At,kt,Re,Je,Ut,Tt,Nt,ke,Ge.data):H.texSubImage3D(Dt,At,kt,Re,Je,Ut,Tt,Nt,ke,fn,Ge):P.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,At,kt,Re,Ut,Tt,ke,fn,Ge.data):P.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,At,kt,Re,Ge.width,Ge.height,ke,Ge.data):H.texSubImage2D(H.TEXTURE_2D,At,kt,Re,Ut,Tt,ke,fn,Ge);T.pixelStorei(H.UNPACK_ROW_LENGTH,_n),T.pixelStorei(H.UNPACK_IMAGE_HEIGHT,be),T.pixelStorei(H.UNPACK_SKIP_PIXELS,kn),T.pixelStorei(H.UNPACK_SKIP_ROWS,oi),T.pixelStorei(H.UNPACK_SKIP_IMAGES,Bi),At===0&&W.generateMipmaps&&H.generateMipmap(Dt),T.unbindTexture()},this.initRenderTarget=function(P){j.get(P).__webglFramebuffer===void 0&&rt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?rt.setTextureCube(P,0):P.isData3DTexture?rt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?rt.setTexture2DArray(P,0):rt.setTexture2D(P,0),T.unbindTexture()},this.resetState=function(){q=0,Z=0,st=null,T.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}function pi(o){let t=o>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function lo(...o){let t=2166136261;for(const e of o)t^=(e|0)+2654435769+(t<<6)+(t>>>2),t=Math.imul(t,16777619)>>>0;return t^=t>>>13,t=Math.imul(t,1540483477)>>>0,t^=t>>>15,(t>>>0)/4294967296}const Xt=(o,t)=>t[Math.floor(o()*t.length)],Jt=(o,t,e)=>t+(e-t)*o(),pt=250,wi=3.6,ss=5.2,Ms=6.8,Pi=[7,9,7],Jo=[];for(let o=0;o<3;o++)for(const t of[1,-1])Jo.push({k:o,s:t,i:(o+1)%3,j:(o+2)%3});const ga=(o,t,e)=>{t===0?o.x=e:t===1?o.y=e:o.z=e};function Fc(o,t,e,n=new R){const i=Jo[o];return n.set(0,0,0),ga(n,i.k,i.s),ga(n,i.i,Math.tan(t*Math.PI/4)),ga(n,i.j,Math.tan(e*Math.PI/4)),n.normalize()}const lr=new R(.16,.27,1).normalize(),us={masonry:["#a5503e","#c46d45","#e7d8b8","#cfb486","#ddd3c0","#93ab8c","#7f97b2","#d4a545","#de7c6c","#6f7987","#8a5a78","#9fcdb5","#b8a0d0","#e3b6a0"],glass:["#3f8592","#4570a8","#bf9a4c","#529070","#8e9caa","#6a5c9e","#2f7d7a"],glassFrame:["#dfe4ea","#3a3f48","#c8a860","#e9e3d6","#5a6e85"],row:["#6e4a3a","#8b3f32","#c76f5a","#e2c99d","#7aa6a0","#d9a3a8","#a7b97f","#e8d070","#9cb4d8"],house:["#e9c46a","#a8dadc","#f4a261","#e76f51","#90be6d","#cdb4db","#ffcad4","#b5e48c","#f1efe6","#8ecae6"],trim:["#f3efe6","#ffffff","#ece3cf","#3b3b40","#5e4636"],roofs:["#5b4b49","#3d405b","#7a3e3e","#4b5d4b","#6b6158"]};class d_{nodes=[];edges=[];blocks=[];buildings=[];props=[];parks=[];nodeKey=new Map;edgeKey=new Map;grid=new Map;constructor(t=1977){const e=pi(t);this.lay(),this.choosePark();for(const n of this.blocks)this.fill(n,e);this.streetProps(e);for(const n of this.buildings){const i=this.cell(n.O);(this.grid.get(i)??this.grid.set(i,[]).get(i)).push(n.id)}}node(t){const e=`${Math.round(t.x*2e4)},${Math.round(t.y*2e4)},${Math.round(t.z*2e4)}`;let n=this.nodeKey.get(e);return n===void 0&&(n=this.nodes.length,this.nodes.push({id:n,p:t.clone(),edges:[],fams:[]}),this.nodeKey.set(e,n)),n}edge(t,e,n){const i=t<e?`${t},${e}`:`${e},${t}`;if(this.edgeKey.has(i))return;const s=this.nodes[t].p,r=this.nodes[e].p,a=this.edges.length,l=s.clone().add(r).normalize();this.edges.push({id:a,a:t,b:e,fam:n,len:s.angleTo(r)*pt,n:s.clone().cross(r).normalize(),district:this.districtAt(l).d}),this.edgeKey.set(i,a),this.nodes[t].edges.push(a),this.nodes[e].edges.push(a),this.nodes[t].fams.includes(n)||this.nodes[t].fams.push(n),this.nodes[e].fams.includes(n)||this.nodes[e].fams.push(n)}lay(){const t=new R;Jo.forEach((e,n)=>{const i=Pi[e.i],s=Pi[e.j],r=[];for(let a=0;a<=i;a++){r.push([]);for(let l=0;l<=s;l++)r[a].push(this.node(Fc(n,-1+2*a/i,-1+2*l/s,t)))}for(let a=0;a<=i;a++)for(let l=0;l<=s;l++)a<i&&this.edge(r[a][l],r[a+1][l],e.j),l<s&&this.edge(r[a][l],r[a][l+1],e.i);for(let a=0;a<i;a++)for(let l=0;l<s;l++)this.block(n,a,l)})}districtAt(t){const e=Math.acos(Math.max(-1,Math.min(1,t.dot(lr))))*180/Math.PI,n=Math.sin(t.x*7.1+t.y*3.3)*5+Math.sin(t.z*5.7-t.x*2.1)*4,i=e+n;return{d:i<44?"downtown":i<78?"midtown":i<108?"rows":"suburb",theta:e}}block(t,e,n){const i=Jo[t],s=Pi[i.i],r=Pi[i.j],a=-1+2*e/s,l=-1+2*(e+1)/s,c=-1+2*n/r,f=-1+2*(n+1)/r,d=Fc(t,(a+l)/2,(c+f)/2),h=new R;ga(h,i.i,1);const u=h.sub(d.clone().multiplyScalar(h.dot(d))).normalize(),p=new R().crossVectors(u,d),m=(A,I)=>{const N=Fc(t,A,I),F=pt/N.dot(d);return[N.x*F,N.y*F,N.z*F]},x=A=>{const I=new R(A[0],A[1],A[2]);return[I.dot(u),I.dot(p)]},g=x(m(a,c)),v=x(m(l,c)),M=x(m(a,f)),y=x(m(l,f)),S=Math.max(Math.min(g[0],v[0]),Math.min(M[0],y[0])),w=Math.min(Math.max(g[0],v[0]),Math.max(M[0],y[0])),E=Math.max(Math.min(g[1],M[1]),Math.min(v[1],y[1])),_=Math.min(Math.max(g[1],M[1]),Math.max(v[1],y[1])),{d:b,theta:C}=this.districtAt(d);this.blocks.push({id:this.blocks.length,f:t,m:e,n,up:d,X:u,Z:p,x0:S+Ms,x1:w-Ms,z0:E+Ms,z1:_-Ms,district:b,theta:C,buildings:[]})}choosePark(){const t=lr.clone().applyAxisAngle(new R(1,-.4,.1).normalize(),62*Math.PI/180);let e=this.blocks[0];for(const l of this.blocks)l.up.dot(t)>e.up.dot(t)&&(e=l);const n=Jo[e.f],i=Math.min(e.m,Pi[n.i]-2),s=Math.min(e.n,Pi[n.j]-2);for(const l of this.blocks)l.f===e.f&&l.m>=i&&l.m<=i+1&&l.n>=s&&l.n<=s+1&&(l.district="park");const r=Pi[n.i],a=Pi[n.j];this.parks.push([e.f,-1+2*i/r,-1+2*(i+2)/r,-1+2*s/a,-1+2*(s+2)/a])}fill(t,e){if(t.district==="park"){this.park(t,e);return}const n=t.x1-t.x0,i=t.z1-t.z0,s=n>=i,r=s?n:i,a=s?i:n,l=t.district,c=()=>l==="downtown"?Jt(e,18,30):l==="midtown"?Jt(e,13,22):l==="rows"?Jt(e,6.5,9):Jt(e,15,21),f=l==="downtown"&&a<44||l==="midtown"&&a<30||l==="rows"&&a<22||l==="suburb"&&a<26,d=f?[1]:[-1,1];for(const h of d){const u=f?a:a/2;let p=0;const m=[];for(;r-p>.1;){let x=c();r-p-x<(l==="rows"?5.5:10)&&(x=r-p),m.push(x),p+=x}p=0;for(const x of m){const g=(s?t.x0:t.z0)+p+x/2,v=f?0:h*a/4,M=f?lo(t.id,7)<.5?1:-1:h;p+=x;const y=(s?(t.z0+t.z1)/2:(t.x0+t.x1)/2)+v;this.building(t,e,s,g,y,x,u,M)}}}building(t,e,n,i,s,r,a,l){const c=t.district;let f=r-(c==="rows"?.25:c==="suburb"?Jt(e,6,9):Jt(e,.8,1.8)),d,h=0;if(c==="suburb"?(f=Math.min(f,Jt(e,8.5,11.5)),d=Math.min(a-6,Jt(e,8,10.5)),h=Jt(e,4,6)):c==="rows"?(d=Math.min(a-2,Jt(e,12,15)),h=.3):(d=a-Jt(e,.8,1.8),h=(a-d)/2),f<5||d<6)return;const u=s+l*(a/2-h-d/2),p=n?i:u,m=n?u:i,g=t.up.clone().multiplyScalar(pt).addScaledVector(t.X,p).addScaledVector(t.Z,m).clone().normalize(),v=(n?t.Z:t.X).clone().multiplyScalar(l),M=v.sub(g.clone().multiplyScalar(v.dot(g))).normalize(),y=new R().crossVectors(g,M),S=g.clone().multiplyScalar(pt),w=this.buildings.length,E=pi(w*7919+13);let _,b,C,A;const I=Math.max(0,1-t.theta/44);if(c==="downtown")_=E()<.68?"office":"apartment",b=_==="office"&&E()<.6?"glass":"masonry",C=_==="office"?3.8:3.3,A=40+330*Math.pow(I,1.35)*(.42+.58*E())+E()*24,E()<.12*I&&(A*=1.25),t.theta<16&&E()<.45&&(A*=1.4);else if(c==="midtown"){_=E()<.4?"office":"apartment",b=_==="office"&&E()<.35?"glass":"masonry",C=_==="office"?3.8:3.3;const xt=Math.max(0,1-(t.theta-40)/40);A=16+60*Math.pow(E(),1.6)+50*xt*E()}else if(c==="rows"){const xt=E()<.22;_=xt?"apartment":"row",b=xt?"masonry":"row",C=3.3,A=xt?Jt(E,18,24):Jt(E,9.6,16.5)}else _="house",b="house",C=3,A=E()<.55?6:3;(_==="office"||_==="apartment")&&(d<13||f<11)&&(_="row",b="row",C=3.3,A=Math.min(A,16.5));let N=Math.max(1,Math.round(A/C));(_==="office"||_==="apartment")&&(N=Math.max(N,4)),A=N*C;const F=[];if(A>70&&E()<.75&&f>18&&d>18){const xt=A>160&&E()<.6?3:2;let Rt=0,Gt=f,se=d;for(let Te=0;Te<xt;Te++){const Ve=Te===xt-1?N:Math.max(Rt+3,Math.round(N*(Te===0?Jt(E,.35,.6):Jt(E,.7,.88))));if(F.push({y0:Rt*C,y1:Ve*C,w:Gt,d:se}),Rt=Ve,Gt=Math.max(14,Gt-Jt(E,3,7)),se=Math.max(13,se-Jt(E,3,7)),Rt>=N)break}}else F.push({y0:0,y1:A,w:f,d});const V=new bt(Xt(E,b==="glass"?us.glassFrame:b==="row"?us.row:b==="house"?us.house:us.masonry)),q=new bt(b==="glass"?Xt(E,us.glass):Xt(E,["#2c3a48","#33404a","#2b3542","#3a4652"])),Z=new bt(b==="house"?Xt(E,us.roofs):Xt(E,us.trim)),st=b==="glass"?Jt(E,1.6,2.2):b==="house"?Jt(E,2.6,3.4):Jt(E,2.2,3),tt=b==="glass"?.92:Jt(E,.42,.62),ot=b==="glass"?.15:Jt(E,.75,.95),ct=b==="glass"?C-.55:Math.min(C-ot-.5,Jt(E,1.5,1.9)),it=A>45,U=b==="house"?"gable":c==="downtown"&&it&&E()<.32?"spire":(c==="midtown"||c==="rows"||c==="downtown"&&!it)&&_!=="row"&&E()<.55?"water":E()<.12?"garden":"flat",G=c==="midtown"&&_==="apartment"&&E()<.6?Xt(E,["cafe","deli","pizza","books"]):c==="rows"&&_==="apartment"&&E()<.5?Xt(E,["deli","pizza","cafe"]):"",z=d/2,B=Math.sqrt(pt*pt+z*z)-pt,L=b==="row"?Jt(E,.9,1.4):b==="house"?.45:.15,D=B+L,O=L+A+(U==="spire"?A*.18:U==="gable"?2.4:6),Y=S.clone().addScaledVector(g,O/2),K=Math.hypot(f/2,d/2,O/2),ft={id:w,block:t.id,district:c,kind:_,style:b,O:S,X:y,Y:g,Z:M,w:f,d,fh:C,floors:N,tiers:F,height:A,color:V,trim:Z,glass:q,bay:st,winW:tt,sill:ot,winH:ct,stoop:D,lift:L,sag:B,water:null,roof:U,shop:G,mid:Y,rad:K,seed:w*31+7};this.buildings.push(ft),t.buildings.push(w);const ut=F[F.length-1],mt=(xt,Rt,Gt)=>S.clone().addScaledVector(y,xt).addScaledVector(M,Rt).addScaledVector(g,Gt);if(U==="water"){const xt=Jt(E,ut.w*.12,ut.w/2-2.2),Rt=Jt(E,-ut.d/2+2.2,ut.d/2-2.2);ft.water=[xt,Rt],this.props.push({kind:"water",p:mt(xt,Rt,L+A),up:g,fwd:M,s:1})}if(U==="spire"&&this.props.push({kind:"spire",p:mt(0,0,L+A+3.2),up:g,fwd:M,s:A*.18}),U!=="gable"&&U!=="spire"&&b!=="row"){const xt=1+Math.floor(E()*3);for(let Rt=0;Rt<xt;Rt++)this.props.push({kind:"hvac",p:mt(Jt(E,1,ut.w/2-1.5),Jt(E,-ut.d/3,ut.d/3),L+A),up:g,fwd:M,s:Jt(E,.8,1.3)})}if(c==="suburb")for(let xt=0;xt<1+Math.floor(E()*2);xt++){const Rt=Jt(E,-r/2+2,r/2-2),Gt=d/2+Jt(E,1.5,h-1),se=mt(Rt,Gt,0).normalize().multiplyScalar(pt);Math.abs(Rt)<f/2+1&&Gt<d/2+2||this.props.push({kind:"tree",p:se,up:se.clone().normalize(),fwd:M,s:Jt(E,.8,1.3)})}}park(t,e){const i=lo(t.id,3)<.5;for(let s=0;s<26;s++){const r=Jt(e,t.x0+1,t.x1-1),a=Jt(e,t.z0+1,t.z1-1);if(i&&Math.hypot(r/(t.x1-t.x0),a/(t.z1-t.z0))<.24)continue;const l=t.up.clone().multiplyScalar(pt).addScaledVector(t.X,r).addScaledVector(t.Z,a).normalize();this.props.push({kind:"tree",p:l.clone().multiplyScalar(pt),up:l,fwd:t.Z,s:Jt(e,.9,1.5)})}i&&this.props.push({kind:"pond",p:t.up.clone().multiplyScalar(pt),up:t.up.clone(),fwd:t.Z.clone(),s:Math.min(t.x1-t.x0,t.z1-t.z0)*.24});for(let s=0;s<6;s++){const r=s%2?1:-1,a=Jt(e,t.x0+3,t.x1-3),l=r*((t.z1-t.z0)/2-1.4),c=t.up.clone().multiplyScalar(pt).addScaledVector(t.X,a).addScaledVector(t.Z,l).normalize();this.props.push({kind:"bench",p:c.clone().multiplyScalar(pt),up:c,fwd:t.Z.clone().multiplyScalar(-r),s:1})}}streetProps(t){const e=new R,n=new R;for(const i of this.edges){const s=this.nodes[i.a].p,r=this.nodes[i.b].p,a=Math.max(1,Math.floor((i.len-16)/22));for(let l=0;l<a;l++){const c=(8+(l+.5)*((i.len-16)/a))/i.len;for(const f of[-1,1])(l+(f>0?1:0))%2?(this.at(s,r,c,f*(ss+1),e,n),this.props.push({kind:"lamp",p:e.clone(),up:e.clone().normalize(),fwd:i.n.clone().multiplyScalar(f),s:1})):i.district!=="downtown"&&i.district!=="midtown"&&t()<.8?(this.at(s,r,c,f*(ss+.9),e,n),this.props.push({kind:"tree",p:e.clone(),up:e.clone().normalize(),fwd:n.clone(),s:Jt(t,.7,1)})):t()<.15&&(this.at(s,r,c,f*(ss+.9),e,n),this.props.push({kind:"hydrant",p:e.clone(),up:e.clone().normalize(),fwd:n.clone(),s:1}))}}for(const i of this.edges)for(const s of[0,1]){const r=this.nodes[s?i.b:i.a].p,a=this.nodes[s?i.a:i.b].p,l=7.4/i.len,c=this.at(r,a,l,-5.8,e,n).clone();this.props.push({kind:"signal",p:c,up:c.clone().normalize(),fwd:n.clone(),s:1,c:i.fam*1e5+(s?i.b:i.a)})}}at(t,e,n,i,s,r){const a=t.angleTo(e),l=Math.sin(a)||1,c=Math.sin((1-n)*a)/l,f=Math.sin(n*a)/l;s.copy(t).multiplyScalar(c).addScaledVector(e,f).normalize();const d=u_.crossVectors(t,e).normalize();return r&&r.crossVectors(d,s).normalize(),i&&s.addScaledVector(d,-i/pt).normalize(),s.multiplyScalar(pt)}cell(t){return`${Math.floor(t.x/32)},${Math.floor(t.y/32)},${Math.floor(t.z/32)}`}near(t,e,n=[]){n.length=0;const i=p_.copy(t).normalize().multiplyScalar(pt),s=Math.ceil(e/32),r=Math.floor(i.x/32),a=Math.floor(i.y/32),l=Math.floor(i.z/32);for(let c=r-s;c<=r+s;c++)for(let f=a-s;f<=a+s;f++)for(let d=l-s;d<=l+s;d++){const h=this.grid.get(`${c},${f},${d}`);if(h)for(const u of h)this.buildings[u].O.distanceTo(i)<e&&n.push(u)}return n}local(t,e,n=new R){const i=e.x-t.O.x,s=e.y-t.O.y,r=e.z-t.O.z;return n.set(i*t.X.x+s*t.X.y+r*t.X.z,i*t.Y.x+s*t.Y.y+r*t.Y.z,i*t.Z.x+s*t.Z.y+r*t.Z.z)}world(t,e,n=new R){return n.copy(t.O).addScaledVector(t.X,e.x).addScaledVector(t.Y,e.y).addScaledVector(t.Z,e.z)}tierAt(t,e){for(const n of t.tiers)if(e<n.y1)return n;return null}}const u_=new R,p_=new R,Qo={downtown:"Downtown",midtown:"Midtown",rows:"The Rowhouses",suburb:"The Suburbs",park:"The Park"},m_=20*60,mi={uSun:{value:new R(1,0,0)},uTime:{value:0}},qr=new R(.18,1,-.12).normalize();function g_(o,t,e=new R){const n=t.clone().sub(qr.clone().multiplyScalar(t.dot(qr))).normalize(),i=.32;return e.copy(n).applyAxisAngle(qr,(o-.5)*Math.PI*2).multiplyScalar(Math.cos(i)).addScaledVector(qr,Math.sin(i)),e.normalize()}const x_=`
uniform vec3 uSun;
uniform float uTime;
varying vec3 vSwPos;
varying vec3 vSwNor;
float swElev(vec3 p) { return dot(normalize(p), uSun); }
float swDay(vec3 p) { return smoothstep(-0.16, 0.16, swElev(p)); }
vec3 swSky(vec3 p, vec3 n) {
  float e = swElev(p);
  vec3 up = normalize(p);
  float day = smoothstep(-0.16, 0.2, e);
  float dusk = exp(-pow(e / 0.12, 2.0));
  vec3 sky = mix(vec3(0.045, 0.06, 0.12), vec3(0.36, 0.44, 0.58), day) + vec3(0.36, 0.17, 0.05) * dusk;
  vec3 gnd = mix(vec3(0.025, 0.025, 0.035), vec3(0.2, 0.18, 0.15), day);
  float h = dot(n, up) * 0.5 + 0.5;
  return mix(gnd, sky, h);
}
vec3 swSunTint(vec3 p) {
  float e = swElev(p);
  float vis = smoothstep(-0.03, 0.07, e);
  return vis * mix(vec3(1.0, 0.5, 0.25), vec3(1.0, 0.97, 0.92), smoothstep(0.0, 0.4, e));
}
`,v_=`
varying vec3 vSwPos;
varying vec3 vSwNor;
`,__=`
{
  vec4 swW = vec4(transformed, 1.0);
  vec3 swN = objectNormal;
  #ifdef USE_INSTANCING
  swW = instanceMatrix * swW;
  swN = mat3(instanceMatrix) * swN;
  #endif
  swW = modelMatrix * swW;
  vSwPos = swW.xyz;
  vSwNor = normalize(mat3(modelMatrix) * swN);
}
`;function Ie(o,t={}){const e=JSON.stringify([t.vPars,t.vMain,t.fPars,t.fColor,t.fEmissive,t.interior,t.ambient,t.under,t.lamp]);return o.customProgramCacheKey=()=>e,o.onBeforeCompile=n=>{Object.assign(n.uniforms,mi,t.uniforms??{});const i=t.interior==="attr";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+v_+(i?`attribute float aIn; varying float vIn;
`:"")+(t.vPars??"")).replace("#include <project_vertex>",`#include <project_vertex>
`+__+(i?`vIn = aIn;
`:"")+(t.vMain??"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+x_+(i?`varying float vIn;
`:"")+(t.fPars??"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.fColor??"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fEmissive??"")).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
reflectedLight.directDiffuse *= `+(t.under?"0.0":"swSunTint(vSwPos)")+";").replace("#include <lights_fragment_end>",`
        ${t.under?`irradiance += vec3(1.0, 0.95, 0.86) * ${((t.lamp??.7)*Math.PI).toFixed(3)} * (0.7 + 0.3 * dot(normalize(vSwNor), normalize(vSwPos)));`:`{
          vec3 swn = normalize(vSwNor);
          float swIn = ${i?"vIn":t.interior?"1.0":"0.0"};
          irradiance += swSky(vSwPos, swn) * ${((t.ambient??1)*Math.PI).toFixed(3)} * mix(1.0, 0.45, swIn);
          float swNight = 1.0 - swDay(vSwPos);
          irradiance += vec3(1.0, 0.9, 0.76) * (0.26 + 0.5 * swNight) * (0.62 + 0.38 * dot(swn, normalize(vSwPos))) * 3.14159 * swIn;
        }`}
        #include <lights_fragment_end>`)},o}const M_=`
uniform vec3 uN;
uniform vec4 uPark[2];
uniform float uParkF[2];
uniform vec3 uCity;
float swHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float swNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(swHash(i), swHash(i + vec2(1, 0)), f.x), mix(swHash(i + vec2(0, 1)), swHash(i + vec2(1, 1)), f.x), f.y); }
// (pw: how many metres one pixel covers — fine lines and grain fade to their average when they're thinner than that;
// they glittered from the roofs and from orbit)
vec3 swGround(vec3 P, float pw) {
  vec3 d = normalize(P);
  vec3 a = abs(d);
  int k = a.x >= a.y && a.x >= a.z ? 0 : (a.y >= a.z ? 1 : 2);
  int i = (k + 1) % 3, j = (k + 2) % 3;
  float dk = a[k];
  float u = d[i] / dk, v = d[j] / dk;
  float al = atan(u) * 4.0 / 3.14159265, be = atan(v) * 4.0 / 3.14159265;
  float Ni = uN[i], Nj = uN[j];
  float m = floor((al + 1.0) * Ni / 2.0 + 0.5), n = floor((be + 1.0) * Nj / 2.0 + 0.5);
  float um = tan((-1.0 + 2.0 * m / Ni) * 0.78539816), vn = tan((-1.0 + 2.0 * n / Nj) * 0.78539816);
  float sA = (um * dk - d[i]) / sqrt(1.0 + um * um) * ${pt.toFixed(1)};   // across street A (constant alpha)
  float sB = (vn * dk - d[j]) / sqrt(1.0 + vn * vn) * ${pt.toFixed(1)};
  float dA = abs(sA), dB = abs(sB);
  // along each street, metres (near enough)
  float alongA = be * ${(pt*Math.PI/4).toFixed(2)}, alongB = al * ${(pt*Math.PI/4).toFixed(2)};
  float fid = float(k * 2) + (d[k] > 0.0 ? 0.0 : 1.0);
  // the district (as planet.ts districtAt)
  float th = degrees(acos(clamp(dot(d, uCity), -1.0, 1.0)));
  float wob = sin(d.x * 7.1 + d.y * 3.3) * 5.0 + sin(d.z * 5.7 - d.x * 2.1) * 4.0;
  float t = th + wob;
  bool park = false;
  for (int q = 0; q < 2; q++) if (abs(uParkF[q] - fid) < 0.5 && al > uPark[q].x && al < uPark[q].y && be > uPark[q].z && be < uPark[q].w) park = true;
  float nz = swNoise(P.xz * 0.35 + P.y * 0.2);
  vec3 asphalt = vec3(0.20, 0.205, 0.215) * (0.9 + 0.2 * mix(swNoise(vec2(alongA, sA) * 1.7), 0.5, smoothstep(0.2, 0.7, pw)));
  float aaThin = 1.0 - smoothstep(0.05, 0.25, pw), aaMid = smoothstep(0.25, 0.9, pw);
  float onA = step(dA, ${wi.toFixed(2)}), onB = step(dB, ${wi.toFixed(2)});
  if (onA + onB > 0.5) {
    vec3 c = asphalt;
    bool box = onA > 0.5 && onB > 0.5;
    if (!box) {
      float s = onA > 0.5 ? sA : sB, other = onA > 0.5 ? dB : dA, along = onA > 0.5 ? alongA : alongB;
      // the double yellow line
      float y = abs(abs(s) - 0.14);
      if (y < 0.06 && other > ${(Ms+1.2).toFixed(2)}) c = mix(c, vec3(0.86, 0.68, 0.18), aaThin);
      // zebra crossings, and the stop line before them
      if (other > ${(wi+.6).toFixed(2)} && other < ${(wi+3.4).toFixed(2)}) c = mix(fract(s / 1.1) < 0.55 ? vec3(0.88) : c, mix(c, vec3(0.88), 0.55), aaMid);
      if (other > ${(wi+3.7).toFixed(2)} && other < ${(wi+4.1).toFixed(2)}) c = vec3(0.86);
      // a lane's edge
      if (abs(abs(s) - ${(wi-.25).toFixed(2)}) < 0.05 && other > ${Ms.toFixed(2)}) c = mix(c, vec3(0.75), aaThin);
    }
    return c;
  }
  float dm = min(dA, dB);
  if (dm < ${(wi+.28).toFixed(2)}) return vec3(0.72, 0.71, 0.68);            // the curb
  if (dm < ${Ms.toFixed(2)}) {
    if (park) return vec3(0.6, 0.56, 0.48);
    float along = dA < dB ? alongA : alongB;
    float seam = min(fract(along / 1.6), fract((dm - ${wi.toFixed(2)}) / 1.6));
    vec3 c = t > 108.0 ? vec3(0.70, 0.68, 0.63) : vec3(0.66, 0.64, 0.60);
    c *= 0.94 + 0.08 * nz;
    if (seam < 0.025) c *= mix(0.82, 1.0, smoothstep(0.03, 0.15, pw));
    return c;
  }
  if (park) {
    vec3 g = vec3(0.30, 0.50, 0.22) * (0.85 + 0.3 * swNoise(P.xy * 0.5 + P.z * 0.3));
    float path = abs(sin(al * 60.0 + sin(be * 41.0) * 2.2)) ;
    float path2 = abs(sin(be * 52.0 + sin(al * 37.0) * 2.0));
    if (min(path, path2) < 0.05) g = mix(g, vec3(0.68, 0.62, 0.5), 1.0 - smoothstep(0.4, 1.5, pw));
    return g;
  }
  if (t > 108.0) return vec3(0.33, 0.52, 0.22) * (0.82 + 0.3 * nz);                  // lawns
  if (t > 78.0) return mix(vec3(0.42, 0.45, 0.3), vec3(0.5, 0.44, 0.36), nz);        // little yards
  return vec3(0.60, 0.58, 0.54) * (0.92 + 0.1 * nz);                                 // plazas
}
`,y_=`
attribute vec3 aWall;     // along the wall (m), up the building (m), the wall's width (0: a roof)
attribute vec4 aB;        // id, bay, window's share, sill
attribute vec4 aB2;       // floor height, window height, style, floors
attribute vec3 aGlass;
attribute vec3 aT;        // along the wall, world
varying vec3 vWall; varying vec4 vB; varying vec4 vB2; varying vec3 vGlass; varying vec3 vT;
`,S_=`
vWall = aWall; vB = aB; vB2 = aB2; vGlass = aGlass;
vT = normalize(mat3(modelMatrix) * aT);
`,b_=`
varying vec3 vWall; varying vec4 vB; varying vec4 vB2; varying vec3 vGlass; varying vec3 vT;
uniform sampler2D uCut;
float bh(float a, float b, float c) { return fract(sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453); }
vec3 swWinEmit = vec3(0.0);
`,w_=`
{
  float id = vB.x;
  vec2 cut = texelFetch(uCut, ivec2(int(mod(id, 2048.0)), int(id / 2048.0)), 0).rg;
  if (vWall.y >= cut.x && vWall.y < cut.y) discard;
  // how many metres of wall one pixel covers: when the windows shrink to a few pixels, draw their average instead
  // of picking one room, frame or pane per pixel (Robyn, 2026-11-30: "visual anomalies all around the world" — far
  // facades shimmered into a purple speckle, worst at a slant)
  float swFw = max(length(vec2(dFdx(vWall.x), dFdy(vWall.x))), length(vec2(dFdx(vWall.y), dFdy(vWall.y))));
  if (vWall.z > 0.0) {
    float fh = vB2.x, winH = vB2.y, style = vB2.z, floors = vB2.w;
    float y = vWall.y, u = vWall.x;
    vec3 swWallC = diffuseColor.rgb;
    float fl = floor(y / fh), fy = y - fl * fh;
    float bays = max(1.0, floor(vWall.z / vB.y + 0.5));
    float bw = vWall.z / bays, bi = floor(u / bw), bx = u - bi * bw;
    float ww = bw * vB.z, x0 = (bw - ww) * 0.5;
    float sill = vB.w;
    bool ground = fl < 0.5;
    if (ground && style < 1.5) { sill = 0.35; winH = fh - 0.9; ww = bw * 0.86; x0 = (bw - ww) * 0.5; }
    bool win = y > 0.0 && fl < floors && bx > x0 && bx < x0 + ww && fy > sill && fy < sill + winH;
    float swK = smoothstep(0.1, 0.4, swFw / min(bw, fh));
    // glass towers: thin mullions only, the spandrel between floors in the frame colour
    if (win) {
      // a room behind the pane (interior mapping)
      vec3 V = normalize(vSwPos - cameraPosition);
      vec3 N = normalize(vSwNor), T = normalize(vT), B = cross(N, T);
      vec3 r = vec3(dot(V, T), dot(V, B), -dot(V, N));
      float depth = 4.5;
      vec3 o = vec3(bx, fy, 0.0);
      float tx = r.x > 0.0 ? (bw - o.x) / r.x : -o.x / min(r.x, -1e-4);
      float ty = r.y > 0.0 ? (fh - o.y) / r.y : -o.y / min(r.y, -1e-4);
      float tz = depth / max(r.z, 1e-4);
      float tt = min(tx, min(ty, tz));
      vec3 hit = o + r * tt;
      float h1 = bh(id, fl, bi), h2 = bh(id + 3.1, fl, bi * 1.7);
      vec3 wallC = mix(vec3(0.86, 0.82, 0.74), vec3(0.62 + 0.3 * h2, 0.7, 0.78 - 0.2 * h2), step(0.6, h1));
      vec3 room;
      if (tt == tz) room = wallC * 0.9;
      else if (tt == ty) room = r.y > 0.0 ? vec3(0.95) : mix(vec3(0.45, 0.33, 0.22), vec3(0.5, 0.5, 0.52), step(0.5, h2));
      else room = wallC * 0.78;
      // furniture: a dark block low against the back
      if (hit.y < 0.9 && hit.z > depth * 0.55 && abs(hit.x - bw * (0.3 + 0.4 * h2)) < bw * 0.3) room *= 0.45;
      float night = 1.0 - swDay(vSwPos);
      // which rooms are lit: offices by day, homes by night — changing now and then
      float kind = style;   // 0 glass (offices), 1 masonry, 2 rows, 3 houses
      float tick = floor(uTime / 90.0 + h1 * 7.0);
      float lh = bh(id + tick * 0.13, fl * 1.3, bi);
      float want = kind < 0.5 ? mix(0.75, 0.18, night) : mix(0.15, 0.62, night);
      float lit = step(lh, want);
      // blinds
      float bl = step(0.62, h2) * (0.25 + 0.6 * fract(h1 * 9.3));
      bool blind = (fy - sill) > winH * (1.0 - bl);
      vec3 inside = room * (0.03 + 0.2 * swDay(vSwPos));
      vec3 glow = (room * 0.6 + 0.12) * vec3(1.0, 0.78, 0.5) * 1.05 * lit * (0.3 + 0.7 * night);
      if (blind) { inside = vec3(0.85, 0.82, 0.74) * (0.12 + 0.22 * swDay(vSwPos)); glow = vec3(1.0, 0.8, 0.52) * 0.7 * lit * (0.3 + 0.7 * night); }
      // the sky in the glass, more at a slant
      float cosv = clamp(-dot(V, N), 0.0, 1.0);
      float F = 0.06 + 0.9 * pow(1.0 - cosv, 4.0);
      vec3 rd = reflect(V, N);
      vec3 upw = normalize(vSwPos);
      float re = dot(rd, upw);
      vec3 skyC = mix(vec3(0.7, 0.74, 0.78), vec3(0.42, 0.58, 0.82), clamp(re * 2.0, 0.0, 1.0)) * swDay(vSwPos) + vec3(0.02, 0.03, 0.06);
      if (re < 0.0) skyC = vec3(0.25, 0.24, 0.22) * swDay(vSwPos);
      vec3 tint = vGlass * 1.4;
      diffuseColor.rgb = vec3(0.02);
      swWinEmit = mix((inside + glow) * mix(vec3(1.0), tint, 0.35), skyC * tint * 1.4, F * (1.0 - 0.6 * lit * night));
      // a frame round the pane
      float e = min(min(bx - x0, x0 + ww - bx), min(fy - sill, sill + winH - fy));
      if (e < 0.05) { diffuseColor.rgb = vTrim(); swWinEmit = vec3(0.0); }
    } else {
      // walls: a little texture (gone where it's finer than the pixels); floors marked on the masonry; glass
      // towers' frames
      float n = bh(floor(u * 2.0), floor(y * 4.0), id);
      diffuseColor.rgb *= 0.93 + 0.07 * mix(n, 0.5, smoothstep(0.15, 0.5, swFw));
      if (style > 0.5 && style < 2.5 && fy < 0.18 && y > 0.5) diffuseColor.rgb *= mix(0.85, 0.97, swK);
      if (style < 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vGlass * 0.7, 0.15);
      // the top: a cornice
      if (abs(vWall.y - floors * fh) < 0.5) diffuseColor.rgb = vTrim();
    }
    // far off: the windows' average, lit rooms by their share, the sky in the glass, the wall between
    if (swK > 0.0 && y > 0.0 && fl < floors) {
      float frac = (ww / bw) * (winH / fh);
      float night = 1.0 - swDay(vSwPos);
      float want = style < 0.5 ? mix(0.75, 0.18, night) : mix(0.15, 0.62, night);
      vec3 room = vec3(0.72, 0.7, 0.68);
      vec3 inside = room * (0.03 + 0.2 * swDay(vSwPos));
      vec3 glow = (room * 0.6 + 0.12) * vec3(1.0, 0.78, 0.5) * 1.05 * want * (0.3 + 0.7 * night);
      vec3 V = normalize(vSwPos - cameraPosition), N = normalize(vSwNor);
      float cosv = clamp(-dot(V, N), 0.0, 1.0);
      float F = 0.06 + 0.9 * pow(1.0 - cosv, 4.0);
      vec3 rd = reflect(V, N);
      float re = dot(rd, normalize(vSwPos));
      vec3 skyC = re < 0.0 ? vec3(0.25, 0.24, 0.22) * swDay(vSwPos) : mix(vec3(0.7, 0.74, 0.78), vec3(0.42, 0.58, 0.82), clamp(re * 2.0, 0.0, 1.0)) * swDay(vSwPos) + vec3(0.02, 0.03, 0.06);
      vec3 tint = vGlass * 1.4;
      vec3 aEmit = mix((inside + glow) * mix(vec3(1.0), tint, 0.35), skyC * tint * 1.4, F * (1.0 - 0.6 * want * night)) * frac;
      vec3 aWall = swWallC;
      if (style < 0.5) aWall = mix(aWall, vGlass * 0.7, 0.15);
      vec3 aDiff = mix(aWall, vec3(0.02), frac);
      if (abs(vWall.y - floors * fh) < 0.5) { aDiff = vTrim(); aEmit = vec3(0.0); }
      diffuseColor.rgb = mix(diffuseColor.rgb, aDiff, swK);
      swWinEmit = mix(swWinEmit, aEmit, swK);
    }
  } else if (vWall.z < -0.5) {
    // a sloping house roof: shingle rows
    float rr = fract(vWall.y * 3.0);
    diffuseColor.rgb = vTrim() * (0.85 + 0.15 * step(0.12, rr));
  } else {
    // a flat roof: gravel
    diffuseColor.rgb *= 0.55 + 0.1 * mix(bh(floor(vSwPos.x * 3.0), floor(vSwPos.y * 3.0), floor(vSwPos.z * 3.0)), 0.5, smoothstep(0.1, 0.33, swFw));
  }
}
`;class E_{constructor(t,e={}){this.P=t,this.opts=e,this.cutData=new Float32Array(2048*Math.ceil(t.buildings.length/2048)*4);for(let n=0;n<this.cutData.length;n+=4)this.cutData[n]=1e6,this.cutData[n+1]=-1e6;this.cutTex=new qa(this.cutData,2048,Math.ceil(t.buildings.length/2048),Un,Dn),this.cutTex.needsUpdate=!0,this.ground=this.makeGround(),this.group.add(this.ground),this.makeBuildings(),this.makeProps()}group=new Be;ground;cutTex;cutData;buildingMeshes=[];lampPools;signalLights;signalInfo=[];own=[];cut(t,e,n){const i=t.id*4,s=n>e?e:1e6,r=n>e?n:-1e6;this.cutData[i]===s&&this.cutData[i+1]===r||(this.cutData[i]=s,this.cutData[i+1]=r,this.cutTex.needsUpdate=!0)}makeGround(){const e=[],n=[],i=new R;for(let f=0;f<6;f++){const d=e.length/3;for(let h=0;h<=96;h++)for(let u=0;u<=96;u++){const p=Math.floor(f/2),m=f%2?-1:1,x=(p+1)%3,g=(p+2)%3,v=[0,0,0];v[p]=m,v[x]=Math.tan((-1+2*u/96)*Math.PI/4),v[g]=Math.tan((-1+2*h/96)*Math.PI/4),i.set(v[0],v[1],v[2]).normalize().multiplyScalar(pt),e.push(i.x,i.y,i.z)}for(let h=0;h<96;h++)for(let u=0;u<96;u++){const p=d+h*97+u,m=p+1,x=p+96+1,g=x+1;f%2===0?n.push(p,m,g,p,g,x):n.push(p,g,m,p,x,g)}}const s=new Ce;s.setAttribute("position",new $t(e,3));const r=e.map((f,d)=>f/pt);s.setAttribute("normal",new $t(r,3)),s.setIndex(n);const a=this.P.parks.slice(0,2);for(;a.length<2;)a.push([-9,0,0,0,0]);const l=Ie(new Me({color:16777215}),{uniforms:{uN:{value:new R(...Pi)},uPark:{value:a.map(f=>new We(f[1],f[2],f[3],f[4]))},uParkF:{value:a.map(f=>f[0])},uCity:{value:lr},uHoles:{value:this.opts.holes??null},uNHoles:{value:this.opts.nHoles??0}},fPars:M_+`
uniform sampler2D uHoles; uniform int uNHoles;
bool swHole(vec3 P) {
  vec3 d = normalize(P);
  for (int i = 0; i < 128; i++) {
    if (i >= uNHoles) break;
    vec4 a = texelFetch(uHoles, ivec2(i * 4, 0), 0);
    if (dot(d, a.xyz) < 0.995) continue;
    vec4 b = texelFetch(uHoles, ivec2(i * 4 + 1, 0), 0), c = texelFetch(uHoles, ivec2(i * 4 + 2, 0), 0);
    vec3 v = P - a.xyz * ${pt.toFixed(1)};
    if (abs(dot(v, b.xyz)) < a.w && abs(dot(v, c.xyz)) < b.w) return true;
  }
  return false;
}`,fColor:`float swPw = length(fwidth(vSwPos));
if (swHole(vSwPos)) discard;
diffuseColor.rgb = swGround(vSwPos, swPw);`});this.own.push(s,l);const c=new ie(s,l);return c.receiveShadow=!0,c}makeBuildings(){const t=[[],[],[],[],[],[]];for(const i of this.P.buildings)t[this.P.blocks[i.block].f].push(i.id);const e=Ie(new Me({vertexColors:!0}),{uniforms:{uCut:{value:this.cutTex}},vPars:y_+"attribute vec3 aTrim; varying vec3 vTrimC;",vMain:S_+"vTrimC = aTrim;",fPars:b_+"varying vec3 vTrimC; vec3 vTrim() { return vTrimC; }",fColor:w_,fEmissive:"totalEmissiveRadiance += swWinEmit;"});this.own.push(e);const n=new Uu({depthPacking:e0});n.onBeforeCompile=i=>{i.uniforms.uCut={value:this.cutTex},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aWall; attribute vec4 aB; varying vec3 vWall; varying float vId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall = aWall; vId = aB.x;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uCut; varying vec3 vWall; varying float vId;`).replace("void main() {",`void main() {
  vec2 cut = texelFetch(uCut, ivec2(int(mod(vId, 2048.0)), int(vId / 2048.0)), 0).rg;
  if (vWall.y >= cut.x && vWall.y < cut.y) discard;`)},this.own.push(n);for(const i of t){if(!i.length)continue;const s=R_(i.map(a=>this.P.buildings[a])),r=new ie(s,e);r.customDepthMaterial=n,r.castShadow=!0,r.receiveShadow=!0,this.group.add(r),this.buildingMeshes.push(r),this.own.push(s)}}makeProps(){const t=this.P,e=new Map;for(const M of t.props)this.opts.skip&&(M.kind==="lamp"||M.kind==="tree"||M.kind==="hydrant"||M.kind==="signal"||M.kind==="bench")&&this.opts.skip(M.p)||(e.get(M.kind)??e.set(M.kind,[]).get(M.kind)).push(M);const n=new Kt,i=new R,s=new R,r=(M,y,S=w=>new R(w,w,w))=>{y.forEach((w,E)=>{i.crossVectors(w.up,w.fwd).normalize(),s.crossVectors(i,w.up).normalize();const _=S(w.s);n.makeBasis(i.clone().multiplyScalar(_.x),w.up.clone().multiplyScalar(_.y),s.clone().multiplyScalar(_.z)).setPosition(w.p),M.setMatrixAt(E,n)}),M.castShadow=!0,M.receiveShadow=!0,M.computeBoundingSphere(),this.group.add(M)},a=M=>{const y=M.map(([w,E])=>{const _=w.toNonIndexed(),b=new Float32Array(_.attributes.position.count*3),C=new bt(...E??[1,1,1]);for(let A=0;A<b.length;A+=3)b[A]=C.r,b[A+1]=C.g,b[A+2]=C.b;return _.setAttribute("color",new De(b,3)),_.deleteAttribute("uv"),_}),S=T_(y);return this.own.push(S),S},l=M=>{const y=Ie(new Me({vertexColors:!0,emissive:"#000"}));return this.own.push(y),y},c=M=>{const y=new bt(M);return[y.r,y.g,y.b]},f=e.get("lamp")??[];{const M=new Ye(.07,.1,5.2,6).translate(0,2.6,0),y=new ce(.08,.08,1.4).translate(0,5.15,.68),S=a([[M,c("#2f3a33")],[y,c("#2f3a33")]]);r(new ge(S,l(),f.length),f);const w=new ce(.34,.12,.6).translate(0,5.05,1.35),E=Ie(new Me({color:"#d8d2c0"}),{fEmissive:"totalEmissiveRadiance += vec3(1.0, 0.82, 0.55) * 2.2 * (1.0 - swDay(vSwPos));"});this.own.push(w,E),r(new ge(w,E,f.length),f);const _=new Hn(9,9).rotateX(-Math.PI/2).translate(0,.05,1.6),b=new Tn({uniforms:mi,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform vec3 uSun; varying vec2 vUv; varying vec3 vW; void main(){ float e = dot(normalize(vW), uSun); float night = 1.0 - smoothstep(-0.16, 0.16, e); float r = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - r), 2.0) * 0.55 * night; gl_FragColor = vec4(vec3(1.0, 0.78, 0.48) * a, 1.0); }",transparent:!0,depthWrite:!1,blending:gi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.own.push(_,b),this.lampPools=new ge(_,b,f.length),r(this.lampPools,f),this.lampPools.castShadow=!1,this.lampPools.receiveShadow=!1}const d=e.get("signal")??[];{const M=new Ye(.06,.08,3.6,6).translate(0,1.8,0),y=new ce(.34,.95,.3).translate(0,3.3,0),S=new ce(.26,.26,.22).translate(.25,2.4,0),w=a([[M,c("#25292c")],[y,c("#1b1e20")],[S,c("#1b1e20")]]);r(new ge(w,l(),d.length),d);const E=new Ua(.1,10).translate(0,3.3,.16),_=new wn({color:16777215,toneMapped:!1});this.own.push(E,_),this.signalLights=new ge(E,_,d.length),r(this.signalLights,d),this.signalLights.castShadow=!1,d.forEach(b=>this.signalInfo.push({node:(b.c??0)%1e5,fam:Math.floor((b.c??0)/1e5)}))}const h=e.get("tree")??[];{const M=new Ye(.12,.2,3.2,6).translate(0,1.6,0),y=new is(1.7,1).translate(0,4.2,0),S=new is(1.3,1).translate(.9,3.6,.4),w=new is(1.2,1).translate(-.8,3.8,-.5),E=a([[M,c("#5a4030")],[y,c("#4f8a3a")],[S,c("#5c9842")],[w,c("#467d34")]]);r(new ge(E,l(),h.length),h)}const u=e.get("bench")??[];if(u.length){const M=new ce(1.8,.08,.45).translate(0,.45,0),y=new ce(1.8,.45,.06).translate(0,.72,-.22),S=new ce(.06,.45,.45).translate(-.8,.22,0),w=S.clone().translate(1.6,0,0),E=a([[M,c("#7a5636")],[y,c("#7a5636")],[S,c("#222")],[w,c("#222")]]);r(new ge(E,l(),u.length),u)}const p=e.get("hydrant")??[];if(p.length){const M=new Ye(.13,.15,.6,8).translate(0,.3,0),y=new ni(.13,8,4,0,Math.PI*2,0,Math.PI/2).translate(0,.6,0),S=new Ye(.05,.05,.42,6).rotateZ(Math.PI/2).translate(0,.4,0);r(new ge(a([[M,c("#c33a2c")],[y,c("#c33a2c")],[S,c("#c33a2c")]]),l(),p.length),p)}const m=e.get("water")??[];if(m.length){const M=new Ye(1.5,1.5,3,12).translate(0,4.3,0),y=new ns(1.7,1.2,12).translate(0,6.4,0),S=[[M,c("#7b5a3c")],[y,c("#3a3330")]];for(const[w,E]of[[-1,-1],[1,-1],[-1,1],[1,1]])S.push([new ce(.12,2.8,.12).translate(w*1,1.4,E*1),c("#2c2a28")]);S.push([new Ye(1.6,1.6,.12,12).translate(0,2.8,0),c("#2c2a28")]),r(new ge(a(S),l(),m.length),m)}const x=e.get("spire")??[];if(x.length){const M=new ns(.22,1,8).translate(0,.5,0),y=new Ye(.12,.12,.25,8).translate(0,.125,0),S=a([[M,c("#c9ccd2")],[y,c("#9aa0a8")]]);r(new ge(S,l(),x.length),x,b=>new R(b*.16,b,b*.16));const w=new ni(.5,8,6).translate(0,0,0),E=Ie(new Me({color:"#ff3030"}),{fEmissive:"totalEmissiveRadiance += vec3(3.0, 0.1, 0.05) * step(0.5, fract(uTime * 0.5));"});this.own.push(w,E);const _=x.map(b=>({...b,p:b.p.clone().addScaledVector(b.up,b.s),s:.6}));r(new ge(w,E,_.length),_)}const g=e.get("hvac")??[];if(g.length){const M=new ce(2.2,1.2,1.6).translate(0,.6,0),y=new Ye(.5,.5,.1,10).translate(.4,1.25,0);r(new ge(a([[M,c("#9ea2a6")],[y,c("#55595d")]]),l(),g.length),g)}const v=e.get("pond")??[];if(v.length){const M=new Ua(1,40).rotateX(-Math.PI/2).translate(0,.06,0),y=Ie(new Me({color:"#2f5f7a"}),{fEmissive:"totalEmissiveRadiance += vec3(0.05, 0.12, 0.18) * swDay(vSwPos);"});this.own.push(M,y);const S=new ge(M,y,v.length);r(S,v,w=>new R(w*1.4,1,w)),S.castShadow=!1}}signals(t){const e=new bt,n=new bt(.2,2,.6),i=new bt(2.2,1.4,.1),s=new bt(2.4,.15,.1);this.signalInfo.forEach((r,a)=>{const l=t(r.node,r.fam);this.signalLights.setColorAt(a,e.copy(l==="g"?n:l==="y"?i:s))}),this.signalLights.instanceColor&&(this.signalLights.instanceColor.needsUpdate=!0)}dispose(){for(const t of this.own)t.dispose();this.cutTex.dispose()}}function T_(o){const t=Object.keys(o[0].attributes);let e=0;for(const i of o)e+=i.attributes.position.count;const n=new Ce;for(const i of t){const s=o[0].attributes[i].itemSize,r=new Float32Array(e*s);let a=0;for(const l of o){const c=l.attributes[i].array;r.set(c,a),a+=c.length}n.setAttribute(i,new De(r,s))}return n}const A_={glass:0,masonry:1,row:2,house:3};function R_(o){const t=[],e=[],n=[],i=[],s=[],r=[],a=[],l=[],c=[],f=[],d=new R,h=new R,u=new R;for(const m of o){const x=A_[m.style],g=m.color,v=m.glass,M=m.trim,y=(S,w,E,_,b)=>{const C=t.length/3;h.set(0,0,0).addScaledVector(m.X,w[0]).addScaledVector(m.Y,w[1]).addScaledVector(m.Z,w[2]),u.set(0,0,0).addScaledVector(m.X,E[0]).addScaledVector(m.Y,E[1]).addScaledVector(m.Z,E[2]),S.forEach((A,I)=>{d.copy(m.O).addScaledVector(m.X,A[0]).addScaledVector(m.Y,A[1]+m.lift).addScaledVector(m.Z,A[2]),t.push(d.x,d.y,d.z),e.push(h.x,h.y,h.z),n.push(g.r,g.g,g.b),i.push(_[I][0],_[I][1],b),s.push(m.id,m.bay,m.winW,m.sill),r.push(m.fh,m.winH,x,m.floors),a.push(v.r,v.g,v.b),l.push(u.x,u.y,u.z),c.push(M.r,M.g,M.b)}),f.push(C,C+1,C+2,C,C+2,C+3)};m.tiers.forEach((S,w)=>{const E=S.w/2,_=S.d/2,b=w===0?-2.5:S.y0,C=S.y1;if(y([[-E,b,_],[E,b,_],[E,C,_],[-E,C,_]],[0,0,1],[1,0,0],[[0,b],[S.w,b],[S.w,C],[0,C]],S.w),y([[E,b,-_],[-E,b,-_],[-E,C,-_],[E,C,-_]],[0,0,-1],[-1,0,0],[[0,b],[S.w,b],[S.w,C],[0,C]],S.w),y([[E,b,_],[E,b,-_],[E,C,-_],[E,C,_]],[1,0,0],[0,0,-1],[[0,b],[S.d,b],[S.d,C],[0,C]],S.d),y([[-E,b,-_],[-E,b,_],[-E,C,_],[-E,C,-_]],[-1,0,0],[0,0,1],[[0,b],[S.d,b],[S.d,C],[0,C]],S.d),w===m.tiers.length-1&&m.roof==="gable"){const F=C+2.4,V=Math.hypot(_+.35,2.4);y([[-E-.35,C-.2,_+.35],[E+.35,C-.2,_+.35],[E+.35,F,0],[-E-.35,F,0]],[0,(_+.35)/V,2.4/V],[1,0,0],[[0,C],[S.w,C],[S.w,C+V],[0,C+V]],-1),y([[E+.35,C-.2,-_-.35],[-E-.35,C-.2,-_-.35],[-E-.35,F,0],[E+.35,F,0]],[0,(_+.35)/V,-2.4/V],[-1,0,0],[[0,C],[S.w,C],[S.w,C+V],[0,C+V]],-1),y([[E,C,_],[E,C,-_],[E,F,0],[E,F,0]],[1,0,0],[0,0,-1],[[0,1e4],[0,1e4],[0,1e4],[0,1e4]],.001),y([[-E,C,-_],[-E,C,_],[-E,F,0],[-E,F,0]],[-1,0,0],[0,0,1],[[0,1e4],[0,1e4],[0,1e4],[0,1e4]],.001)}else y([[-E,C,_],[E,C,_],[E,C,-_],[-E,C,-_]],[0,1,0],[1,0,0],[[0,C],[0,C],[0,C],[0,C]],0)})}const p=new Ce;return p.setAttribute("position",new $t(t,3)),p.setAttribute("normal",new $t(e,3)),p.setAttribute("color",new $t(n,3)),p.setAttribute("aWall",new $t(i,3)),p.setAttribute("aB",new $t(s,4)),p.setAttribute("aB2",new $t(r,4)),p.setAttribute("aGlass",new $t(a,3)),p.setAttribute("aT",new $t(l,3)),p.setAttribute("aTrim",new $t(c,3)),p.setIndex(f),p.computeBoundingSphere(),p}class C_{mesh;glow;uUp={value:new R(0,1,0)};uSpace={value:0};own=[];constructor(){const t=new ni(6e3,48,24),e=new Tn({uniforms:{uSun:mi.uSun,uUp:this.uUp,uSpace:this.uSpace},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz); vec4 p = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
        uniform vec3 uSun; uniform vec3 uUp; uniform float uSpace;
        varying vec3 vDir;
        float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        void main() {
          vec3 d = normalize(vDir);
          float se = dot(uUp, uSun);
          float day = smoothstep(-0.18, 0.15, se);
          float e = dot(d, uUp);
          vec3 zen = mix(vec3(0.008, 0.012, 0.035), vec3(0.16, 0.36, 0.8), day);
          vec3 hor = mix(vec3(0.03, 0.04, 0.08), vec3(0.58, 0.7, 0.88), day);
          float dusk = exp(-pow(se / 0.16, 2.0));
          float toward = pow(max(dot(d, uSun), 0.0), 2.5);
          hor += vec3(0.9, 0.38, 0.12) * dusk * (0.35 + 0.9 * toward);
          vec3 c = mix(hor, zen, pow(clamp(e, 0.0, 1.0), 0.55));
          if (e < 0.0) c = hor * (0.75 + 0.25 * exp(e * 6.0));
          // the sun
          float sd = dot(d, uSun);
          c += vec3(1.0, 0.92, 0.78) * smoothstep(0.9993, 0.9997, sd) * 6.0;
          c += vec3(1.0, 0.8, 0.55) * pow(max(sd, 0.0), 400.0) * 0.8 * (1.0 - uSpace * 0.5);
          // stars
          vec3 q = floor(d * 260.0);
          float s = h3(q);
          float star = step(0.9965, s) * (0.4 + 0.6 * h3(q + 1.7));
          vec3 space = vec3(0.0) + vec3(star);
          c += vec3(star) * (1.0 - day) * smoothstep(-0.05, 0.2, e);
          c = mix(c, space + vec3(1.0, 0.92, 0.78) * smoothstep(0.9993, 0.9997, sd) * 6.0, uSpace);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,side:gn,depthWrite:!1});this.mesh=new ie(t,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10;const n=new ni(pt*1.13,64,32),i=new Tn({uniforms:{uSun:mi.uSun,uSpace:this.uSpace},vertexShader:"varying vec3 vN; varying vec3 vW; void main(){ vN = normalize((modelMatrix * vec4(normal,0.0)).xyz); vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }",fragmentShader:`uniform vec3 uSun; uniform float uSpace; varying vec3 vN; varying vec3 vW;
        void main(){ vec3 V = normalize(cameraPosition - vW); float f = pow(1.0 - abs(dot(V, vN)), 3.0);
          float lit = smoothstep(-0.3, 0.4, dot(vN, uSun));
          vec3 c = mix(vec3(0.05, 0.06, 0.12), vec3(0.35, 0.6, 1.0), lit) * f * 1.4 * uSpace;
          gl_FragColor = vec4(c, 1.0); }`,transparent:!0,blending:gi,depthWrite:!1,side:gn});this.glow=new ie(n,i),this.own.push(t,e,n,i)}update(t){this.mesh.position.copy(t),this.uUp.value.copy(t).normalize();const e=t.length()-pt;this.uSpace.value=Fe.smoothstep(e,380,760)}haze(t,e){const n=t.clone().normalize().dot(mi.uSun.value),i=Fe.smoothstep(n,-.18,.15),s=Math.exp(-Math.pow(n/.16,2));return e.setRGB(.03+(.72-.03)*i+.9*s*.4,.04+(.8-.04)*i+.38*s*.4,.08+(.9-.08)*i+.12*s*.4),e}dispose(){for(const t of this.own)t.dispose()}}const Yr=new R,$r=new R,ys=new R;function P_(o,t,e=pt){const n=o.dot(t),i=o.lengthSq()-e*e,s=n*n-i;if(s<0)return 1/0;const r=Math.sqrt(s),a=-n-r,l=-n+r;return a>=0?a:l>=0&&i<0?l:1/0}function L_(o,t,e,n,i){ys.subVectors(t,o.O),Yr.set(ys.dot(o.X),ys.dot(o.Y)-o.lift,ys.dot(o.Z)),$r.set(e.dot(o.X),e.dot(o.Y),e.dot(o.Z));let s=n;for(let r=0;r<o.tiers.length;r++){const a=o.tiers[r],l=[-a.w/2,r===0?-3:a.y0,-a.d/2],c=[a.w/2,a.y1+(r===o.tiers.length-1&&o.roof==="gable"?1.2:0),a.d/2];let f=-1/0,d=1/0,h=-1,u=0;const p=[Yr.x,Yr.y,Yr.z],m=[$r.x,$r.y,$r.z];let x=!1;for(let v=0;v<3;v++){if(Math.abs(m[v])<1e-9){if(p[v]<l[v]||p[v]>c[v]){x=!0;break}continue}let M=(l[v]-p[v])/m[v],y=(c[v]-p[v])/m[v],S=-1;if(M>y){const w=M;M=y,y=w,S=1}if(M>f&&(f=M,h=v,u=S),y<d&&(d=y),f>d){x=!0;break}}if(x||d<0)continue;const g=f>=0?f:0;g<s&&(s=g,i.set(0,0,0),h>=0&&i.setComponent(h,u))}return s}const Zr=new R;function I_(o,t,e,n=5e3){let i=P_(t,e,pt),s=null;const r=new R;i<n&&r.copy(t).addScaledVector(e,i).normalize();for(const l of o.buildings){ys.subVectors(l.mid,t);const c=ys.dot(e);if(c<-l.rad||c-l.rad>Math.min(i,n)||ys.lengthSq()-c*c>l.rad*l.rad)continue;const f=L_(l,t,e,Math.min(i,n),Zr);f<i&&f<n&&(i=f,s=l,r.set(0,0,0).addScaledVector(l.X,Zr.x).addScaledVector(l.Y,Zr.y).addScaledVector(l.Z,Zr.z))}if(!(i<n))return null;const a=t.clone().addScaledVector(e,i);return{t:i,point:a,normal:r,building:s,roof:!!s&&r.dot(s.Y)>.7}}const de=0,jo=1,Yu=2,Kl=3,$u=4,wh=5,On=1,li=2,Pn=4,Zu=8,Zn=16,Ji=32,Ht=o=>new bt(o),ps=.58,Co=.17,Bn=["#8a6243","#a57a52","#6f4e37","#c09a6b","#5b4033"].map(Ht),Po=["#5a7d9a","#9a5a5a","#6a8a5a","#c9a24a","#7a6a9a","#d08a6a","#4a6a6a","#b85c7a","#e0d6c4","#3e4a5c"].map(Ht),D_=["#ece6da","#e8e2d0","#dfe6e8","#efe2d2","#e6ecdf","#f1ece4","#e4dce8"].map(Ht),U_=["#9a7350","#b08a62","#7d5a3e","#c4a37a","#8c8f94"].map(Ht),N_=["#6f7479","#8a8478","#5f6870","#7c766c"].map(Ht),hi=Ht("#f2f0ea"),Kr=Ht("#2a2c30"),tr=Ht("#9aa2ab"),Jr=Ht("#a8a49c"),k_=Ht("#9cc4d4"),Qr=Ht("#8c8a86"),zc=Ht("#3b3d40"),nd=Ht("#1c2430"),id=Ht("#4f8a3a"),F_=Ht("#b5654a"),z_=Ht("#dfe3e4");Ht("#b9b3a6");const O_=Ht("#b8964a");class pr{constructor(t){this.b=t,this.fh=t.fh,this.floors=t.floors,this.H=t.floors*t.fh,this.minW=Math.min(...t.tiers.map(n=>n.w)),this.minD=Math.min(...t.tiers.map(n=>n.d)),this.minW;const e=this.minD;if(t.kind==="office"||t.kind==="apartment"){const n=t.floors>30?2:t.floors>6?1:0,i=.15+2.5+.15+n*2.25,s=6.4;let r=Math.max(-.75,-e/2+.3+s);r=Math.min(r,e/2-2.2);const a=r-s,l=-i/2;this.core={x0:l,x1:l+i,z0:a,z1:r};const c=l+.15,f=c+2.5,d=12,h=this.fh/2/d;this.stair={kind:"switch",x0:c,x1:f,z0:a+.15,z1:r-.15,n:d,rise:h,tread:(s-.3-2.5)/d};for(let u=0;u<n;u++){const p=f+.15+u*2.25,m=p+2.1;this.lifts.push({x0:p,x1:m,z0:a+.15,z1:a+.15+2.1,door0:p+.5,door1:m-.5})}t.kind==="apartment"&&(this.corr=[r,r+1.5])}else{const n=Math.round(this.fh/.18),i=this.fh/n,s=.25,r=-t.w/2+.25,a=r+1,l=t.d/2-1.5;this.stair={kind:"straight",x0:r,x1:a,z0:l-n*s,z1:l,n,rise:i,tread:s}}}fh;floors;H;stair;lifts=[];core=null;corr=null;minW;minD;doorX(){const t=this.b,{n:e,bw:n}=this.bays(t.w,0),i=this.doorBays(e)[0];return-t.w/2+(i+.5)*n}doorBays(t){const e=this.b;let n=e.kind==="row"?0:e.shop&&t>=3?t-1:Math.floor(t/2);const i=e.shop&&t>=3?0:-1;if(e.doorShift){const s=n+e.doorShift;s>=0&&s<t&&s!==i&&(n=s)}return[n,i]}tier(t){const e=t*this.fh+.1;for(const n of this.b.tiers)if(e<n.y1)return n;return this.b.tiers[this.b.tiers.length-1]}floor(t,e,n=!1,i=!1){const s=[],r=[],a=[],l=[],c=this.b,f=this.fh,d=t*f,h=d+f,u=pi(c.seed*1e3+t*7+1),p=(I,N,F,V,q,Z,st,tt=de,ot=0,ct=0,it=!1)=>{const U={x0:Math.min(I,V),y0:Math.min(N,q),z0:Math.min(F,Z),x1:Math.max(I,V),y1:Math.max(N,q),z1:Math.max(F,Z),c:st,k:tt,ref:ot,out:ct,furn:it};return s.push(U),U};if(t>=this.floors){this.roof(p,a,u);for(const I of s)I.out=63;return{parts:s,seats:r,acts:a,swings:l}}const m=this.tier(t),x=m.w,g=m.d,v=x/2,M=g/2,y=h-.3,S=Xt(u,D_),E=c.kind==="apartment"||c.kind==="row"||c.kind==="house"?Xt(u,U_):Xt(u,N_),_=[],b=this.stair;t>0&&(b.kind==="switch"?n||_.push([b.x0,b.z0,b.x1,b.z1-1.25]):n||_.push([b.x0,b.z0,b.x1,b.z1]));for(const I of this.lifts)_.push([I.x0,I.z0,I.x1,I.z1]);const C=t===0?-(c.lift+c.sag)-1.2:d-.3,A=.25;for(const[I,N,F,V]of Oc([-v+A,-M+A,v-A,M-A],_))p(I,C,N,F,d,V,E,de,0,t===0?Zu:0);if(t===0)for(const I of this.lifts)p(I.x0,C,I.z0,I.x1,d-.02,I.z1,Jr);if(i){const I=p(-v+A,y,-M+A,v-A,h,M-A,hi);I.ghost=!0}if(e&&!i)for(const[I,N,F,V]of Oc([-v+.25,-M+.25,v-.25,M-.25],B_(this,t)))p(I,y-.02,N,F,y,V,hi).ghost=!0;if(this.walls(t,x,g,p,a,l,S),b.kind==="switch"?this.switchStair(t,p,S):this.straightStair(t,p),this.liftShafts(t,p,a),e){const I=new V_(p,r,u,t,d,y,S);I.inner=[-v+.25,-M+.25,v-.25,M-.25],c.kind==="office"?this.officeFloor(t,I,x,g,a,l):c.kind==="apartment"?this.apartmentFloor(t,I,x,g,a,l):this.homeFloor(t,I,x,g,a,l)}return{parts:s,seats:r,acts:a,swings:l}}bays(t,e){const n=this.b,i=Math.max(1,Math.round(t/n.bay)),s=t/i;let r=s*n.winW,a=n.sill,l=n.winH;e===0&&(n.style==="glass"||n.style==="masonry")&&(a=.35,l=this.fh-.9,r=s*.86);const c=(s-r)/2;return{n:i,bw:s,ww:r,x0:c,sill:a,winH:l}}walls(t,e,n,i,s,r,a){const l=this.b,c=this.fh,f=t*c,d=f+c,h=.25,u=l.color,p=e/2,m=n/2,x=[{name:"front",width:e,at:v=>[-p+v,m],inward:[0,-1],out:Zn},{name:"back",width:e,at:v=>[p-v,-m],inward:[0,1],out:Ji},{name:"right",width:n,at:v=>[p,m-v],inward:[-1,0],out:On},{name:"left",width:n,at:v=>[-p,-m+v],inward:[1,0],out:li}];let g=0;if(t===0){const v=-(l.lift+l.sag)-1.2,M=l.color.clone().multiplyScalar(.72);i(-p,v,m-h,p,0,m,M,de,0,Zn),i(-p,v,-m,p,0,-m+h,M,de,0,Ji),i(p-h,v,-m+h,p,0,m-h,M,de,0,On),i(-p,v,-m+h,-p+h,0,m-h,M,de,0,li)}for(const[v,M]of x.entries()){const{n:y,bw:S,ww:w,x0:E,sill:_,winH:b}=this.bays(M.width,t),C=(q,Z,st,tt)=>{if(Z-q<.01||tt-st<.01||v>=2&&(q=Math.max(q,h),Z=Math.min(Z,M.width-h),Z<=q))return;const[ot,ct]=M.at(q),[it,U]=M.at(Z),G=M.inward[0]*h,z=M.inward[1]*h;i(ot,st,ct,it+G,tt,U+z,u,de,0,M.out).cIn=a},[A,I]=this.doorBays(y),N=t===0&&M.name==="front"?A:-1,F=t===0&&M.name==="front"?I:-1;let V=0;for(let q=0;q<y;q++){const Z=q*S,st=Z+E,tt=Z+E+w;if(q===N||q===F){const O=l.kind==="house"||l.kind==="row"?1:q===F?1.2:Math.min(2.2,S-.3),Y=Z+(S-O)/2,K=Y+O;if(C(V,Y,f,d),C(Y,K,f+2.45,d),l.kind==="house"||l.kind==="row"){const[ft,ut]=M.at(Y),[mt,xt]=M.at(K),Rt={x0:Math.min(ft,mt),y0:f,z0:Math.min(ut,xt)-.16,x1:Math.max(ft,mt),y1:f+2.42,z1:Math.max(ut,xt)-.1,c:Ht("#5a2d24"),k:Kl,ref:9e5+q,out:0};r.push({ref:Rt.ref,f:t,box:Rt,hx:Rt.x0,hz:(Rt.z0+Rt.z1)/2,dir:1,kind:"door"}),s.push({x:(Rt.x0+Rt.x1)/2,y:f+1.1,z:Rt.z1+.1,kind:"door",ref:Rt.ref,f:t}),od(i,{...Rt,c:null})}if(t===0){const ft=M.at(Y)[0],ut=M.at(K)[0];this.stoop(Math.min(ft,ut)-.3,Math.max(ft,ut)+.3,m,i)}V=K;continue}C(V,st,f,d),C(st,tt,f,f+_),C(st,tt,f+_+b,d),V=tt;const[ot,ct]=M.at(st),[it,U]=M.at(tt),G=M.inward[0],z=M.inward[1],B=.12,L={x0:Math.min(ot,it)+(G?G*B-.025:0),x1:Math.max(ot,it)+(G?G*B+.025:0),y0:f+_,y1:f+_+b,z0:Math.min(ct,U)+(z?z*B-.025:0),z1:Math.max(ct,U)+(z?z*B+.025:0),c:null,k:jo,ref:0,out:0};if(t>0||l.kind==="house"||l.kind==="row"){L.k=Yu,L.ref=t*1e3+v*200+g++;const[O,Y]=[ot+G*B,ct+z*B];r.push({ref:L.ref,f:t,box:L,hx:O,hz:Y,dir:1,kind:"window"}),s.push({x:(L.x0+L.x1)/2,y:(L.y0+L.y1)/2,z:(L.z0+L.z1)/2,kind:"window",ref:L.ref,f:t})}od(i,L)}C(V,M.width,f,d)}}stoop(t,e,n,i){const s=sd(this.b,n);if(!s)return;const{n:r,rise:a,tread:l,cheek:c}=s,f=this.b.stoop,d=this.b.style==="row"?this.b.color.clone().multiplyScalar(.8):Ht("#b9b2a6");for(let h=0;h<r;h++){const u=-h*a;i(t,-f-.6,n+h*l,e,u,n+(h+1)*l,d,de,0,Pn|Zn|On|li)}if(c){const h=d.clone().multiplyScalar(.88);for(let u=0;u<r;u++){const p=Math.max(-u*a+.7,-f+.25);i(t-c,-f-.6,n+u*l,t,p,n+(u+1)*l,h,de,0,Pn|Zn|On|li),i(e,-f-.6,n+u*l,e+c,p,n+(u+1)*l,h,de,0,Pn|Zn|On|li)}}}stoops(){const t=this.b,e=[];for(const[n,i]of this.frontDoors()){const s=sd(t,t.d/2);s&&e.push({x0:n-.3-s.cheek,x1:i+.3+s.cheek,z0:t.d/2,z1:t.d/2+s.n*s.tread,top:s.cheek?.7:0})}return e}frontDoors(){const t=this.b,{n:e,bw:n}=this.bays(t.w,0),i=t.w/2,s=[],[r,a]=this.doorBays(e);for(const l of[r,a]){if(l<0)continue;const c=t.kind==="house"||t.kind==="row"?1:l===a?1.2:Math.min(2.2,n-.3),f=l*n+(n-c)/2;s.push([-i+f,-i+f+c])}return s}switchStair(t,e,n){const i=this.stair,s=this.fh,r=t*s,a=r+s,{x0:l,x1:c,z0:f,z1:d,n:h,rise:u,tread:p}=i,m=(c-l-.1)/2,x=d-1.25,g=.15;e(l-g,r,f-g,c+g,a,f,n),e(l-g,r,d,c+g,a,d+g,n),e(l-g,r,f,l,a,d,n),e(c,r,f,c+g,a,x+.1,n),e(c,r+2.3,x+.1,c+g,a,d,n);for(let v=0;v<h;v++){const M=r+(v+1)*u;e(l,M-.3,x-(v+1)*p,l+m,M,x-v*p,Qr)}e(l,r+s/2-.3,f,c,r+s/2,f+1.25,Qr);for(let v=0;v<h;v++){const M=r+s/2+(v+1)*u;e(c-m,M-.3,f+1.25+v*p,c,M,f+1.25+(v+1)*p,Qr)}e(l+m,r,f+1.25,c-m,a-.4,x,zc)}straightStair(t,e){const n=this.stair,i=this.fh,s=t*i,{x0:r,x1:a,z0:l,z1:c,n:f,rise:d,tread:h}=n;if(!(t>=this.floors-(this.b.kind==="house"?1:0))){for(let u=0;u<f;u++){const p=s+(u+1)*d;e(r,Math.max(s,p-.3),c-(u+1)*h,a,p,c-u*h,Qr)}(t+1<this.floors||this.b.kind==="row")&&e(a,s+i,l,a+.06,s+i+1,c-.1,zc)}}liftShafts(t,e,n){const i=t*this.fh,s=i+this.fh,r=.15;this.lifts.forEach((a,l)=>{e(a.x0-r,i,a.z0-r,a.x1+r,s,a.z0,Jr),e(a.x0-r,i,a.z0,a.x0,s,a.z1+r,Jr),e(a.x1,i,a.z0,a.x1+r,s,a.z1+r,Jr),e(a.x0,i,a.z1,a.door0,s,a.z1+r,tr),e(a.door1,i,a.z1,a.x1,s,a.z1+r,tr),e(a.door0,i+2.3,a.z1,a.door1,s,a.z1+r,tr),e(a.door0,i,a.z1+.03,a.door1,i+2.3,a.z1+.12,null,$u,t*10+l),n.push({x:a.door1+.25,y:i+1.15,z:a.z1+r+.02,kind:"call",ref:t*10+l,f:t,lift:l})})}officeFloor(t,e,n,i,s,r){const a=this.core,l=n/2,c=i/2,f=.3;if(t===0){e.reception(0,Math.min(c-3.2,a.z1+2.2),Math.PI),e.plant(-l+1,c-1),e.plant(l-1,c-1),e.plant(-l+1,-c+1),e.plant(l-1,-c+1),e.bench(-l+1.2,0,Math.PI/2),e.bench(l-1.2,0,-Math.PI/2),e.rug(-2,a.z1+1,2,c-1.5,Ht("#7a2e2e"));return}const d=3.8,h=4.2,u=[[a.x0-1.4,a.z0-1.4,a.x1+1.4,a.z1+2.6]],p=Math.min(6,n/3),m=Math.min(4.5,i/3),x=-l+f,g=-c+f;n>16&&i>14&&(e.glassRoom(x,g,x+p,g+m),e.meeting(x+p/2,g+m/2,p-1.4,m-2.3),u.push([x-1,g-1,x+p+1.2,g+m+1.2])),e.counter(l-f-3.2,-c+f,l-f,-c+f+.62,!0),e.fridge(l-f-4,-c+f+.35,0),u.push([l-f-4.8,-c,l,-c+f+2.2]);for(let v=-l+2.2;v+2.2<l;v+=d)for(let M=-c+2;M+1.6<c;M+=h)if(!u.some(([y,S,w,E])=>v+1.6>y&&v-1.6<w&&M+1.6>S&&M-1.6<E)){if(e.r()<.12){e.plant(v,M);continue}e.desks(v,M)}e.plant(-l+.8,c-.8),e.plant(l-.8,c-.8)}apartmentFloor(t,e,n,i,s,r){const a=this.core,[l,c]=this.corr,f=n/2,d=i/2,h=.12,u=e.y0,p=e.ceil;e.wallC;const m=[];if(d-c>=3.2){const M=Math.max(1,Math.floor(n/7)),y=n/M;for(let S=0;S<M;S++)m.push({x0:-f+S*y,x1:-f+(S+1)*y,z0:c,z1:d,door:-f+S*y+y/2,side:1})}const g=a.x0+f,v=f-a.x1;if(l+d>=3.2&&(g>=3.2&&m.push({x0:-f,x1:a.x0,z0:-d,z1:l,door:a.x0-.9,side:-1}),v>=3.2&&m.push({x0:a.x1,x1:f,z0:-d,z1:l,door:a.x1+.9,side:-1})),t===0){const M=this.b.shop?Math.max(-f+4,f-5.5):-f,y=m.filter(S=>S.side===1);for(const S of y)m.splice(m.indexOf(S),1);this.b.shop&&(e.wall(M,u,c,M+h,p,d-.25),e.wall(-f,u,c,M,p,c+h),e.shop(this.b.shop,-f+.25,c+h,M,d-.25)),e.mailboxes(f-.5,(c+d)/2),e.plant(M+.8,d-.9),e.rug(M+1.5,c+.4,f-1.5,d-1.2,Ht("#3e4a6a"))}for(const M of m){const y=M.side===1?M.z0:M.z1,S=M.side===1?y:y-h,w=S+h;e.wall(M.x0,u,S,M.door-.5,p,w),e.wall(M.door+.5,u,S,M.x1,p,w),e.wall(M.door-.5,u+2.15,S,M.door+.5,p,w);const E=5e5+t*100+m.indexOf(M),_={x0:M.door-.48,y0:u,z0:S+.03,x1:M.door+.48,y1:u+2.12,z1:w-.03,c:Xt(e.r,Bn),k:Kl,ref:E,out:0};r.push({ref:E,f:t,box:_,hx:_.x0,hz:(_.z0+_.z1)/2,dir:M.side===1?-1:1,kind:"door"}),e.put({..._,c:null}),s.push({x:M.door,y:u+1.1,z:M.side===1?S:w,kind:"door",ref:E,f:t}),M.side===1&&M.x1<f-.5&&e.wall(M.x1-h/2,u,M.z0,M.x1+h/2,p,M.z1-.25),e.unit(M.x0+(M.x0<=-f+.01?.25:h/2),M.side===1?M.z0+h:M.z0+.25,M.x1-(M.x1>=f-.01?.25:h/2),M.side===1?M.z1-.25:M.z1-h,M.side,M.door)}}homeFloor(t,e,n,i,s,r){const a=n/2,l=i/2,f=this.stair.x1+.9,d=a-.25,h=-l+.25,u=l-.25,p=0,m=.12;e.wall(f-.9+.9,e.y0,p-m/2,f+.6,e.ceil,p+m/2),e.wall(f+1.5,e.y0,p-m/2,d,e.ceil,p+m/2);const x=t===this.floors-1;if(t===0&&this.floors===1){e.living(f,p+m,d,u,1);const g=(f+d)/2;e.wall(g,e.y0,h,g+m,e.ceil,p-m-1),e.kitchen(f,h,g,p-m,-1),e.bedroom(g+m,h,d,p-m,-1)}else t===0?(e.living(f,p+m,d,u,1),e.kitchen(f,h,d,p-m,-1)):!x||this.floors<=2?(e.bedroom(f,p+m,d,u,1),d-f>5?(e.bath(f,h,f+2.4,p-m,-1),e.wall(f+2.4,e.y0,h,f+2.4+m,e.ceil,p-m-1),e.bedroom(f+2.6,h,d,p-m,-1)):e.bath(f,h,d,p-m,-1)):(e.living(f,p+m,d,u,1),e.bedroom(f,h,d,p-m,-1))}roof(t,e,n){const i=this.b,s=this.H,r=i.tiers[i.tiers.length-1],a=r.w/2,l=r.d/2;if(i.roof==="gable"){for(let m=0;m<5;m++){const x=(m+1)/5,g=(l+.35)*(1-x*.92),v=t(-a-.35,s-.2,-g,a+.35,s+2.4*x,g,null);v.ghost=!1}return}const c=this.stair,f=[];c.kind==="switch"?f.push([c.x0,c.z0,c.x1,c.z1-1.25]):f.push([c.x0,c.z0,c.x1,c.z1]);for(const m of this.lifts)f.push([m.x0,m.z0,m.x1,m.z1]);const d=i.color.clone().multiplyScalar(.55);for(const[m,x,g,v]of Oc([-a+.25,-l+.25,a-.25,l-.25],f))t(m,s-.3,x,g,s,v,d,de,0,Pn);i.tiers.forEach((m,x)=>{const g=x===i.tiers.length-1?s:m.y1,v=m.w/2,M=m.d/2,y=.25,S=1.05;for(const[w,E,_]of[[i.color.clone().multiplyScalar(.86),g,g+S-.1],[i.trim,g+S-.1,g+S]])t(-v,E,M-y,v,_,M,w,de,0,Zn|Pn),t(-v,E,-M,v,_,-M+y,w,de,0,Ji|Pn),t(-v,E,-M+y,-v+y,_,M-y,w,de,0,li|Pn),t(v-y,E,-M+y,v,_,M-y,w,de,0,On|Pn)});const h=3,u=.15,p=i.color.clone().multiplyScalar(.8);if(c.kind==="switch"){const m=c.z1-1.25;if(t(c.x0-u,s,c.z0-u,c.x1+u,s+h,c.z0,p,de,0,Ji),t(c.x0-u,s,c.z1,c.x1+u,s+h,c.z1+u,p,de,0,Zn),t(c.x0-u,s,c.z0,c.x0,s+h,c.z1,p,de,0,li),t(c.x1,s,c.z0,c.x1+u,s+h,m+.1,p,de,0,On),t(c.x1,s+2.3,m+.1,c.x1+u,s+h,c.z1,p,de,0,On),t(c.x0-u,s+h,c.z0-u,c.x1+u,s+h+.2,c.z1+u,d,de,0,Pn),this.lifts.length){const x=this.lifts[0],g=this.lifts[this.lifts.length-1];t(x.x0-u,s,x.z0-u,g.x1+u,s+2.6,g.z1+u,p,de,0,On|Zn|Pn|Ji)}}else{const m=c.z0-1.2;t(c.x0-u,s,m-u,c.x1+1.2,s+2.6,m,p,de,0,Ji),t(c.x0-u,s,m,c.x0,s+2.6,c.z1+u,p,de,0,li),t(c.x0-u,s,c.z1,c.x1+1.2,s+2.6,c.z1+u,p,de,0,Zn),t(c.x1+1.2,s+2.2,m,c.x1+1.35,s+2.6,c.z1,p,de,0,On),t(c.x1,s,c.z0+.3,c.x1+.06,s+1,c.z1,zc),t(c.x0-u,s+2.6,m-u,c.x1+1.35,s+2.8,c.z1+u,d,de,0,Pn)}if(Ku(i)&&c.kind==="switch"){const m=(c.z0+c.z1)/2,x=c.x0-.3,g=x-.6;t(g,s,m-.55,x,s+2,m+.55,Ht("#c8322a"),de,0,On|li|Pn|Zn|Ji),t(g-.02,s+.6,m-.08,g,s+1.6,m+.08,Ht("#f2efe6"),de,0,63),t(g-.02,s+.6,m-.3,g,s+.75,m+.3,Ht("#f2efe6"),de,0,63),t(g-.02,s+1.85,m-.5,g,s+1.95,m+.5,Ht("#ffd24a"),de,0,63),e.push({x:g-.1,y:s+1.2,z:m,kind:"locker",ref:i.id,f:this.floors})}if(i.water){const[m,x]=i.water;t(m-1.5,s,x-1.5,m+1.5,s+5.8,x+1.5,null)}}}function sd(o,t){const e=o.stoop;if(e<.05)return null;const n=.28;let i=Math.max(1,Math.ceil(e/.2));const s=e/i,r=250;for(;i<40&&-(i-1)*s>-(o.lift+Math.sqrt(r*r+(t+i*n)**2)-r)+.02;)i++;return{n:i,rise:s,tread:n,cheek:o.style==="row"&&i>2?.22:0}}function od(o,t){o(t.x0,t.y0,t.z0,t.x1,t.y1,t.z1,t.c,t.k,t.ref,t.out)}function B_(o,t){const e=o.stair,n=[];e.kind==="switch"?n.push([e.x0,e.z0,e.x1,e.z1-1.25]):t+1<o.floors&&n.push([e.x0,e.z0,e.x1,e.z1]);for(const i of o.lifts)n.push([i.x0,i.z0,i.x1,i.z1]);return n}function Oc(o,t){const e=[o[0],o[2]];for(const i of t)i[0]>o[0]&&i[0]<o[2]&&e.push(i[0]),i[2]>o[0]&&i[2]<o[2]&&e.push(i[2]);e.sort((i,s)=>i-s);const n=[];for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1];if(r-s<1e-4)continue;const a=(s+r)/2,l=t.filter(f=>a>f[0]&&a<f[2]).map(f=>[Math.max(f[1],o[1]),Math.min(f[3],o[3])]).sort((f,d)=>f[0]-d[0]);let c=o[1];for(const[f,d]of l)f>c&&n.push([s,c,r,f]),c=Math.max(c,d);c<o[3]&&n.push([s,c,r,o[3]])}return n}class V_{constructor(t,e,n,i,s,r,a){this.box=t,this.seats=e,this.r=n,this.f=i,this.y0=s,this.ceil=r,this.wallC=a}b(t,e,n,i,s,r,a,l=de){return this.box(t,this.y0+e,n,i,this.y0+s,r,a,l,0,0,!0)}at(t,e,n,i,s,r,a,l=0){const c=Math.round(l/(Math.PI/2))&1,f=(c?i:n)/2,d=(c?n:i)/2;return this.b(t-f,s,e-d,t+f,r,e+d,a)}seat(t,e,n,i,s,r){this.seats.push({x:t,y:this.y0+e,z:n,yaw:i,pose:s,where:r,f:this.f})}inner=null;wall(t,e,n,i,s,r){if(this.inner){const[a,l,c,f]=this.inner;t=Math.max(t,a),n=Math.max(n,l),i=Math.min(i,c),r=Math.min(r,f)}return i-t<.02||r-n<.02?null:this.box(t,e,n,i,s,r,this.wallC,de,0,0,!0)}put(t){return this.box(t.x0,t.y0,t.z0,t.x1,t.y1,t.z1,t.c,t.k,t.ref,t.out,!0)}rug(t,e,n,i,s){const r=this.b(t,0,e,n,.015,i,s,wh);r.ghost=!0}plant(t,e){this.at(t,e,.45,.45,0,.45,F_),this.at(t,e,.7,.7,.45,1.25,id),this.at(t,e,.45,.45,1.25,1.6,id)}bench(t,e,n){this.at(t,e,1.8,.5,0,.45,Xt(this.r,Bn),n),this.seat(t,.45,e,n+Math.PI,"sit","lobby")}reception(t,e,n){this.at(t,e,3,.7,0,1.1,Xt(this.r,Bn)),this.at(t,e-.1,3,.5,1.1,1.14,Ht("#e8e4da")),this.seat(t,0,e-1,n+Math.PI,"stand","lobby")}glassRoom(t,e,n,i){const s=(r,a,l,c)=>this.box(r,this.y0,a,l,this.ceil,c,k_,jo,0,0,!0);s(n-.05,e,n+.05,i-1),s(t,i-.05,n+.05,i+.05)}meeting(t,e,n,i){this.at(t,e,Math.max(1.2,n),Math.max(.9,i),.72,.76,Xt(this.r,Bn)),this.at(t,e,.3,.3,0,.72,Kr);const s=Math.max(1,Math.floor(n/.8));for(let r=0;r<s;r++){const a=t-n/2+(r+.5)*(n/s);for(const l of[-1,1])this.chair(a,e+l*(i/2+ps),l<0?0:Math.PI),this.r()<.35&&this.seat(a,.46,e+l*(i/2+ps-Co),l<0?0:Math.PI,"sit","office")}}chair(t,e,n){const i=Kr;this.at(t,e,.48,.48,.42,.48,i);const s=t-Math.sin(n)*.22,r=e-Math.cos(n)*.22;this.at(s,r,.46,.06,.48,.95,i,n),this.at(t,e,.08,.08,0,.42,i)}desks(t,e){const n=Xt(this.r,[Ht("#e6e2d8"),Ht("#c9b08a"),Ht("#ffffff"),Ht("#9c7a56")]);for(const i of[-1,1])for(const s of[-1,1]){const r=t+i*.72,a=e+s*.38;this.at(r,a,1.4,.7,.71,.75,n),this.at(r-.66,a,.05,.7,0,.71,n),this.at(r+.66,a,.05,.7,0,.71,n),this.at(r,a-s*.15,.56,.04,.85,1.18,nd),this.at(r,a-s*.15,.06,.06,.75,.85,Kr);const l=a+s*.9,c=s>0?Math.PI:0;this.chair(r,l,c),this.r()<.55&&this.seat(r,.46,l-s*Co,c,"type","office")}this.at(t,e,2.9,.04,.75,1.15,Ht("#9fa8a0"))}counter(t,e,n,i,s=!1){this.b(t,0,e,n,.86,i,Xt(this.r,[Ht("#f0eee8"),Ht("#5d6b7a"),Ht("#8a6a4a"),Ht("#3f5f52")])),this.b(t-.02,.86,e-.02,n+.02,.92,i+.02,Xt(this.r,[Ht("#2e2e30"),Ht("#e8e4dc"),Ht("#c7b9a2")])),s&&this.at((t+n)/2,(e+i)/2,.5,.36,.92,.94,tr)}fridge(t,e,n){this.at(t,e,.72,.7,0,1.82,Xt(this.r,[Ht("#e9e9e6"),tr,Ht("#c94a3a")]),n)}table(t,e,n){const i=Xt(this.r,Bn);this.at(t,e,1.2,.8,.72,.76,i),this.at(t,e,.1,.1,0,.72,i);const s={"-z":[0,-.98,0],"+z":[0,.4+ps,Math.PI],"-x":[-1.18,0,Math.PI/2],"+x":[.6+ps,0,-Math.PI/2]};for(const r of n){const[a,l,c]=s[r];this.chair(t+a,e+l,c),this.r()<.4&&this.seat(t+a+Math.sin(c)*Co,.46,e+l+Math.cos(c)*Co,c,"sit","home")}}sofa(t,e,n,i=2){const s=Xt(this.r,Po),r=Math.sin(n),a=Math.cos(n),l=Math.abs(r)>.5?Math.PI/2:0;this.at(t,e,i,.9,0,.42,s,l),this.at(t-r*.36,e-a*.36,i,.2,.42,.85,s,l),this.at(t+(l?0:-i/2+.1),e+(l?-i/2+.1:0),l?.9:.2,l?.2:.9,.42,.62,s),this.at(t+(l?0:i/2-.1),e+(l?i/2-.1:0),l?.9:.2,l?.2:.9,.42,.62,s);const c=i-.45,f=Math.max(1,Math.floor(c/.72));for(let d=0;d<f;d++){const h=-c/2+(d+.5)*(c/f);this.r()<.45&&this.seat(t+(l?0:h)+r*.13,.42,e+(l?h:0)+a*.13,n,"sit","home")}}tv(t,e,n){const i=Math.abs(Math.sin(n))>.5?Math.PI/2:0;this.at(t,e,1.5,.42,0,.5,Xt(this.r,Bn),i),this.at(t,e,1.15,.05,.62,1.28,nd,i)}bed(t,e,n){const i=Math.sin(n),s=Math.cos(n),r=Math.abs(i)>.5?Math.PI/2:0;this.at(t,e,1.5,2,0,.32,Xt(this.r,Bn),r),this.at(t,e,1.46,1.96,.32,.55,hi,r),this.at(t+i*.35,e+s*.35,1.48,1.2,.55,.6,Xt(this.r,Po),r),this.at(t-i*.98,e-s*.98,r?.1:1.6,r?1.6:.1,0,1.05,Xt(this.r,Bn)),this.at(t-i*.75,e-s*.75,r?.35:1.1,r?1.1:.35,.55,.68,hi),this.seats.push({x:t+i*.2,y:this.y0+.62,z:e+s*.2,yaw:n,pose:"lie",where:"home",f:this.f})}dresser(t,e,n){this.at(t,e,1.2,.5,0,.9,Xt(this.r,Bn),n)}shelf(t,e,n){const i=Xt(this.r,Bn);this.at(t,e,.9,.35,0,1.9,i,n);for(let s=0;s<4;s++)this.at(t,e,.8,.3,.3+s*.42,.55+s*.42,Xt(this.r,Po),n)}mailboxes(t,e){this.at(t,e,.3,1.6,.6,1.8,O_)}unit(t,e,n,i,s,r){const a=n-t,l=i-e,c=.12,f=s===1?e:i,d=s===1?i:e,h=(u,p)=>[Math.min(u,p),Math.max(u,p)];if(l>=6&&a>=5){const u=Math.min(3,l*.42),p=f+s*u,m=Fe.clamp(r,t+.7,n-.7);this.wall(t,this.y0,p-c/2,m-.5,this.ceil,p+c/2),this.wall(m+.5,this.y0,p-c/2,n,this.ceil,p+c/2);const x=Math.min(2.4,a*.35),g=m>(t+n)/2,v=g?t:n-x,M=g?t+x:n,y=g?M:v-c,[S,w]=h(f,p-s*.95);this.wall(y,this.y0,S,y+c,this.ceil,w);const[E,_]=h(f,p-s*c/2);this.bath(v,E,M,_,s),this.kitchen(g?M+c:t,E,g?n:v-c,_,s,!0);const b=t+a*.58,[C,A]=h(p+s*1,d);this.wall(b,this.y0,C,b+c,this.ceil,A);const[I,N]=h(p+s*c/2,d);this.living(t,I,b,N,s),this.bedroom(b+c,I,n,N,s)}else{const[u,p]=h(f+s*1.4,d);p-u>2.2&&this.living(t,u,t+a*.55,p,s),this.bedroom(t+a*.55,e,n,i,s,!0);const[m,x]=h(f+s*.1,f+s*.72);this.counter(t+.2,m,t+Math.min(2.4,a*.4),x,!0)}}living(t,e,n,i,s){const r=(t+n)/2,a=(e+i)/2,l=n-t,c=i-e;if(l>=c)this.sofa(t+.55,a,Math.PI/2,Math.min(2,c-.6)),this.tv(n-.3,a,-Math.PI/2),this.at(r-.1,a,.55,1,0,.4,Xt(this.r,Bn));else{const f=s;this.sofa(r,f===1?e+.55:i-.55,f===1?0:Math.PI,Math.min(2,l-.6)),this.tv(r,f===1?i-.3:e+.3,f===1?Math.PI:0),this.at(r,a,1,.55,0,.4,Xt(this.r,Bn))}this.rug(r-Math.min(1.4,l/3),a-Math.min(1,c/3),r+Math.min(1.4,l/3),a+Math.min(1,c/3),Xt(this.r,Po)),l>3&&c>3&&(this.shelf(n-.25,s===1?i-.6:e+.6,Math.PI/2),this.plant(t+.35,s===1?i-.35:e+.35))}bedroom(t,e,n,i,s,r=!1){const a=(t+n)/2,l=n-t,c=i-e;if(l<1.8||c<2.2)return;const f=s===1?i:e;this.bed(a,f-s*1.05,s===1?Math.PI:0),!r&&l>2.6&&this.dresser(t+.3,(e+i)/2,Math.PI/2)}kitchen(t,e,n,i,s,r=!1){const a=n-t,l=i-e;if(a<1.4||l<1.4)return;const c=s===1?e:i,f=s===1?c+.05:c-.67,d=f+.62;if(this.counter(t+.05,f,n-.85,d,!0),this.fridge(n-.42,(f+d)/2+(s===1?.04:-.04),0),this.seats.push({x:(t+n)/2-.4,y:this.y0,z:s===1?d+.5:f-.5,yaw:s===1?Math.PI:0,pose:"stand",where:"home",f:this.f}),!r&&l>3.4&&a>2){const h=s===1?i-1.45:e+1.45,u=[s===1?"+z":"-z"];a>3.3&&u.push("-x","+x"),this.table((t+n)/2,h,u)}}bath(t,e,n,i,s){const r=n-t,a=i-e;r<1.2||a<1.4||(this.b(t+.02,.016,e+.02,n-.02,.02,i-.02,z_).ghost=!0,this.at(t+.42,(e+i)/2,.75,Math.min(1.6,a-.2),0,.55,hi),this.at(n-.3,e+.45,.42,.62,0,.42,hi),this.at(n-.12,e+.45,.2,.5,.42,.8,hi),this.at(n-.28,i-.45,.5,.42,.78,.86,hi),this.at(n-.28,i-.45,.3,.3,0,.78,hi))}shop(t,e,n,i,s){const r=i-e,a=s-n;if(r<2.5||a<2.5)return;const l=(e+i)/2;if(t==="deli"){this.counter(e+.3,n+.85,e+Math.min(3,r*.5),n+1.5),this.seats.push({x:e+1.2,y:this.y0,z:n+.45,yaw:0,pose:"stand",where:"shop",f:this.f});for(let c=0;c<3;c++){const f=n+2.4+c*1.3;if(f>s-.8)break;this.b(l-r*.3,0,f-.25,l+r*.3,1.7,f+.25,Ht("#d8d2c4"));for(let d=0;d<6;d++)this.b(l-r*.3+d*(r*.6/6)+.03,.2+d%3*.5,f-.27,l-r*.3+(d+1)*(r*.6/6)-.03,.55+d%3*.5,f+.27,Xt(this.r,Po))}}else if(t==="books"){for(let c=0;c<Math.floor(r/1);c++)this.shelf(e+.5+c*1,n+.3,0);this.counter(i-2.2,s-1.6,i-.3,s-1),s-2.45>n+.5&&this.seats.push({x:i-1.2,y:this.y0,z:s-2.05,yaw:0,pose:"stand",where:"shop",f:this.f})}else{this.counter(e+.3,n+.85,i-.3,n+1.5,t==="cafe"),t==="pizza"&&this.b(i-1.6,.95,n+.85,i-.4,1.9,n+1.45,Ht("#8a3a2a")),this.seats.push({x:l,y:this.y0,z:n+.45,yaw:0,pose:"stand",where:"shop",f:this.f});for(let c=e+1.4;c<i-1.2;c+=2.7)for(let f=n+2.3;f<s-.7;f+=1.8)this.at(c,f,.7,.7,.72,.75,Xt(this.r,[hi,Ht("#2e2e30"),Ht("#b87a4a")])),this.at(c,f,.08,.08,0,.72,Kr),this.chair(c-(.35+ps),f,Math.PI/2),this.chair(c+.35+ps,f,-Math.PI/2),this.r()<.5&&this.seat(c-(.35+ps)+Co,.46,f,Math.PI/2,"sit","shop")}}}function Ku(o){return o.height>=150&&(o.kind==="office"||o.kind==="apartment")}class G_{constructor(t,e,n,i){this.P=t,this.cam=e,this.canvas=n;const s=i.clone().normalize();this.q.setFromUnitVectors(new R(0,0,1),s),this.marker=new Be;const r=new ie(new Sh(5,7.5,40).rotateX(-Math.PI/2),new wn({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!1,toneMapped:!1})),a=new ie(new Ye(.5,.5,40,6).translate(0,20,0),new wn({color:"#ffffff",transparent:!0,opacity:.5,depthTest:!1,toneMapped:!1}));r.renderOrder=20,a.renderOrder=20,this.marker.add(r,a),this.marker.visible=!1,this.label=document.createElement("div"),this.label.className="globe-label",document.body.append(this.label),n.addEventListener("pointerdown",l=>{if(this.on){this.drag={x:l.clientX,y:l.clientY,moved:0};try{n.setPointerCapture(l.pointerId)}catch{}}}),n.addEventListener("pointermove",l=>{if(this.on&&(this.mouse.set(l.clientX,l.clientY),this.drag)){const c=l.clientX-this.drag.x,f=l.clientY-this.drag.y;this.drag.moved+=Math.abs(c)+Math.abs(f),this.drag.x=l.clientX,this.drag.y=l.clientY;const d=.0042*(this.dist/1350);this.q.multiply(new Ee().setFromAxisAngle(new R(0,1,0),-c*d)),this.q.multiply(new Ee().setFromAxisAngle(new R(1,0,0),-f*d)),this.q.normalize()}}),n.addEventListener("pointerup",l=>{if(!this.on||!this.drag)return;const c=this.drag.moved;if(this.drag=null,c<6){this.mouse.set(l.clientX,l.clientY);const f=this.pickAt();f&&this.onLand(f)}}),n.addEventListener("pointerleave",()=>{this.mouse.set(-9,-9)}),n.addEventListener("wheel",l=>{this.on&&(l.preventDefault(),this.dist=Fe.clamp(this.dist*Math.exp(l.deltaY*.0012),720,2600))},{passive:!1})}q=new Ee;dist=1150;on=!0;hover=null;marker;drag=null;mouse=new Yt(-9,-9);label;ray=new um;onLand=()=>{};pickAt(){if(this.mouse.x<0)return null;const t=new Yt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1);return this.ray.setFromCamera(t,this.cam),I_(this.P,this.ray.ray.origin,this.ray.ray.direction)}update(){const t=new R(0,0,this.dist).applyQuaternion(this.q);this.cam.position.copy(t),this.cam.up.set(0,1,0).applyQuaternion(this.q),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld();const e=this.drag&&this.drag.moved>6?null:this.pickAt();if(this.hover=e,e){const n=e.building&&e.roof?e.building.Y:e.point.clone().normalize();this.marker.position.copy(e.point),this.marker.quaternion.setFromUnitVectors(new R(0,1,0),n),this.marker.scale.setScalar(this.dist/1350),this.marker.visible=!0;const i=e.building?e.building.district:this.P.districtAt(e.point.clone().normalize()).d,s=!e.building&&this.inPark(e.point),r=s?Qo.park:Qo[i],a=e.building?e.roof?`a roof, ${Math.round(e.point.length()-pt)} m up${Ku(e.building)?" · rocket packs":""}`:`beside a ${e.building.kind==="office"?"office tower":e.building.kind==="house"?"house":e.building.kind==="row"?"rowhouse":"apartment building"}`:s?"the grass":"the street";this.label.innerHTML=`<b>${r}</b><span>${a}</span>`,this.label.style.left=`${this.mouse.x+18}px`,this.label.style.top=`${this.mouse.y+14}px`,this.label.classList.add("on")}else this.marker.visible=!1,this.label.classList.remove("on")}inPark(t){const e=t.clone().normalize();let n=this.P.blocks[0],i=-2;for(const s of this.P.blocks){const r=s.up.dot(e);r>i&&(i=r,n=s)}return n.district==="park"}show(t){this.on=t,this.marker.visible=t&&!!this.hover,t||this.label.classList.remove("on")}}const es={inside:Ie(new Me({vertexColors:!0}),{interior:"attr"}),glass:Ie(new Me({color:"#b8d2dc",transparent:!0,opacity:.2,depthWrite:!1,side:En}),{fEmissive:"totalEmissiveRadiance += vec3(0.05, 0.07, 0.09) * swDay(vSwPos);"}),leaf:Ie(new Me({color:"#ffffff"}),{interior:!0,ambient:.8}),liftLamp:new wn({color:"#fff3d8"})},Wo=new ce(1,1,1),H_=[{n:[1,0,0],c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],bit:1},{n:[-1,0,0],c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],bit:2},{n:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],bit:4},{n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],bit:8},{n:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],bit:16},{n:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],bit:32}],Bc=.004;function W_(o){if(o.length<2)return o;const e=(h,u)=>u===0?h.x0:u===1?h.y0:h.z0,n=(h,u)=>u===0?h.x1:u===1?h.y1:h.z1,i=(h,u)=>{const p=h.out&u?0:1,m=p&&h.cIn?h.cIn:h.c;return m?m.getHex()*2+p:-1},s=[...o.keys()].sort((h,u)=>o[h].x0-o[u].x0),r=new Map,a=h=>r.get(h)??o[h],l=h=>{let u=r.get(h);return u||(u={...o[h]},r.set(h,u)),u},c=(h,u,p,m)=>{u===0?p?h.x1=m:h.x0=m:u===1?p?h.y1=m:h.y0=m:p?h.z1=m:h.z0=m},f=[[li,On],[Zu,Pn],[Ji,Zn]],d=[];for(const h of s){const u=o[h];for(let p=d.length-1;p>=0;p--)o[d[p]].x1<u.x0-1e-4&&d.splice(p,1);for(const p of d){const m=o[p];if(!(!u.c||!m.c||u.ghost!==m.ghost)&&!(Math.min(u.y1,m.y1)<Math.max(u.y0,m.y0)-1e-4||Math.min(u.z1,m.z1)<Math.max(u.z0,m.z0)-1e-4))for(let x=0;x<3;x++){const g=(x+1)%3,v=(x+2)%3,M=Math.min(n(u,g),n(m,g))-Math.max(e(u,g),e(m,g)),y=Math.min(n(u,v),n(m,v))-Math.max(e(u,v),e(m,v));if(!(M<.001||y<.001))for(const S of[!1,!0]){const w=S?n(u,x):e(u,x),E=S?n(m,x):e(m,x);if(Math.abs(w-E)>1e-4)continue;const _=f[x][S?1:0];if(i(u,_)===i(m,_))continue;const b=I=>(n(I,g)-e(I,g))*(n(I,v)-e(I,v)),C=b(u)<=b(m)?h:p,A=a(C);n(A,x)-e(A,x)<Bc*3||c(l(C),x,S,S?n(A,x)-Bc:e(A,x)+Bc)}}}d.push(h)}return r.size?o.map((h,u)=>r.get(u)??h):o}function ki(o){o=W_(o);const t=o.length,e=new Float32Array(t*72),n=new Float32Array(t*72),i=new Float32Array(t*72),s=new Float32Array(t*24),r=new Uint32Array(t*36);let a=0,l=0;for(const f of o){const d=[f.x0,f.y0,f.z0],h=[f.x1,f.y1,f.z1];for(const u of H_){const p=f.out&u.bit?0:1,m=p&&f.cIn?f.cIn:f.c;for(const g of u.c)e[a*3]=g[0]?h[0]:d[0],e[a*3+1]=g[1]?h[1]:d[1],e[a*3+2]=g[2]?h[2]:d[2],n[a*3]=u.n[0],n[a*3+1]=u.n[1],n[a*3+2]=u.n[2],i[a*3]=m.r,i[a*3+1]=m.g,i[a*3+2]=m.b,s[a]=p,a++;const x=a-4;r[l++]=x,r[l++]=x+1,r[l++]=x+2,r[l++]=x,r[l++]=x+2,r[l++]=x+3}}const c=new Ce;return c.setAttribute("position",new De(e,3)),c.setAttribute("normal",new De(n,3)),c.setAttribute("color",new De(i,3)),c.setAttribute("aIn",new De(s,1)),c.setIndex(new De(r,1)),c.computeBoundingSphere(),c}function X_(o){const t=o.filter(n=>!n.ghost&&n.k!==wh),e=new Float32Array(t.length*8);return t.forEach((n,i)=>{e.set([n.x0,n.y0,n.z0,n.x1,n.y1,n.z1,n.k,n.ref],i*8)}),e}const jr=new Map,Vc=(o,t)=>`${o}:${t}`;class Ja{constructor(t){this.B=t;const e=t.plan;this.vmax=e.floors>30?9:3.5,e.lifts.forEach((n,i)=>{const s=new Be,r=n.x1-n.x0-.06,a=n.z1-n.z0-.06,l=[],c=(g,v,M,y,S,w,E)=>l.push({x0:g,y0:v,z0:M,x1:y,y1:S,z1:w,c:E,k:de,ref:0,out:0}),f=Ht("#b9b3a6"),d=Ht("#6b5a4a"),h=Ht("#a0a6ad");c(-r/2,-.15,-a/2,r/2,0,a/2,d),c(-r/2,0,-a/2,r/2,2.5,-a/2+.05,f),c(-r/2,0,-a/2,-r/2+.05,2.5,a/2,f),c(r/2-.05,0,-a/2,r/2,2.5,a/2,f),c(-r/2,2.5,-a/2,r/2,2.6,a/2,Ht("#e8e4da")),c(-r/2+.05,.9,-a/2+.05,-r/2+.1,.95,a/2-.1,h),c(r/2-.08,.9,a/2-.55,r/2-.05,1.5,a/2-.2,Ht("#30343a"));const u=(n.door1-n.door0)/2;c(-r/2,0,a/2-.05,-u,2.5,a/2,h),c(u,0,a/2-.05,r/2,2.5,a/2,h),c(-u,2.3,a/2-.05,u,2.5,a/2,h);const p=new ie(ki(l),es.inside);p.castShadow=!1,p.receiveShadow=!0,s.add(p);const m=new ie(new Hn(r*.5,a*.5).rotateX(Math.PI/2),es.liftLamp);m.position.y=2.49,s.add(m);const x=[];for(const g of[-1,1]){const v=new ie(Wo,es.leaf);v.side=g,v.scale.set(.3,2.3,.04),s.add(v),x.push(v)}s.position.set((n.x0+n.x1)/2,0,(n.z0+n.z1)/2),t.group.add(s),this.cars.push({li:i,y:0,v:0,target:null,door:0,open:!1,dwell:0,queue:[],group:s,leaves:x})})}static onArrive=()=>{};cars=[];vmax;call(t,e){const n=this.cars[t],i=e*this.B.plan.fh;if(n.target===null&&Math.abs(n.y-i)<.02){n.open=!0,n.dwell=6;return}n.target!==i&&!n.queue.includes(e)&&n.queue.push(e)}go(t,e){const n=this.cars[t];n.queue=[e],n.dwell=0}doorAt(t,e){const n=this.cars[t];return Math.abs(n.y-e*this.B.plan.fh)<.03?n.door:0}update(t,e){const n=this.B.plan.fh;for(const i of this.cars){const s=this.B.plan.lifts[i.li];if(i.door=Fe.clamp(i.door+(i.open?1:-1)*t*1.3,0,1),i.open&&(i.dwell-=t,i.dwell<=0&&!e(i.li)&&(i.open=!1)),i.target===null&&!i.open&&i.door===0&&i.queue.length&&(i.target=i.queue.shift()*n,Math.abs(i.target-i.y)<.02&&(i.target=null,i.open=!0,i.dwell=6)),i.target!==null&&i.door===0){const l=i.target-i.y,f=Math.sign(l)*Math.min(this.vmax,Math.sqrt(2*1.6*Math.abs(l)));i.v+=Fe.clamp(f-i.v,-2.2*t,2.2*t);const d=i.v*t;Math.abs(d)>=Math.abs(l)||Math.abs(l)<.005?(i.y=i.target,i.v=0,i.target=null,i.open=!0,i.dwell=6,Ja.onArrive(this.B,i)):i.y+=d}i.group.position.y=i.y,s.x1-s.x0-.06;const r=s.z1-s.z0-.06,a=s.door1-s.door0;for(const l of i.leaves){const c=l.side,f=a/2;l.scale.set(f,2.3,.04),l.position.set(c*(f/2+i.door*f*.95),1.15,r/2-.02)}}}cols(t){for(const e of this.cars){const n=this.B.plan.lifts[e.li],i=e.y;t.push(n.x0,i-.25,n.z0,n.x1,i,n.z1,de,0),t.push(n.x0,i+2.5,n.z0,n.x1,i+2.75,n.z1,de,0),e.door<.7&&t.push(n.door0,i,n.z1-.06,n.door1,i+2.3,n.z1+.01,de,0)}}inside(t,e,n){for(const i of this.cars){const s=this.B.plan.lifts[i.li];if(t>s.x0&&t<s.x1&&n>s.z0&&n<s.z1+.05&&e>i.y-.4&&e<i.y+2.3)return i}return null}}class q_{constructor(t,e){this.b=t,this.city=e,this.plan=new pr(t);const n=new Kt().makeBasis(t.X,t.Y,t.Z);n.setPosition(t.O.clone().addScaledVector(t.Y,t.lift)),this.group.matrixAutoUpdate=!1,this.group.matrix.copy(n),this.group.matrixWorldNeedsUpdate=!0;const i=[];for(let r=0;r<=this.plan.floors;r++)i.push([]);const s=this.plan.fh;for(let r=0;r<=this.plan.floors;r++){const{parts:a}=this.plan.floor(r,!1);for(const l of a){if(l.ghost||l.k===wh)continue;const c=Math.max(0,Math.min(this.plan.floors,Math.floor((l.y0+.01)/s))),f=Math.max(0,Math.min(this.plan.floors,Math.floor((l.y1-.01)/s)));for(let d=c;d<=f;d++)i[d].push(l.x0,l.y0,l.z0,l.x1,l.y1,l.z1,l.k,l.ref)}}this.stat=i.map(r=>new Float32Array(r)),this.lifts=new Ja(this)}plan;group=new Be;stat=[];floorsBuilt=new Map;range=[-1,-1];furnishRange=[-1,-1];lifts;swingMesh=null;paneMesh=null;ldoorMesh=null;swingAngles=new Map;lastUsed=0;setRange(t,e,n,i,s={n:3}){const r=this.plan.floors;t=Math.max(0,t),e=Math.min(r,e),e>=r-1&&(e=r);const a=h=>h===t&&h>0,l=h=>h===e&&h<r;let c=0;for(const[h,u]of this.floorsBuilt)(h<t||h>e||u.furnished!==(h>=n&&h<=i)||u.capB!==a(h)||u.capA!==l(h))&&(u.dispose(),this.group.remove(u.group),this.floorsBuilt.delete(h),c++);this.range=[t,e],this.furnishRange=[n,i];const f=[],d=Math.max(t,Math.min(e,Math.round((n+i)/2)));for(let h=0;h<=e-t;h++)for(const u of[d-h,d+h])u>=t&&u<=e&&!f.includes(u)&&f.push(u);for(const h of f){if(this.floorsBuilt.has(h))continue;if(s.n<=0)break;s.n--,c++;const u=this.makeFloor(h,h>=n&&h<=i,a(h),l(h));this.floorsBuilt.set(h,u)}return this.city.cut(this.b,t===0?-10:t*this.plan.fh,e>=r?this.b.roof==="gable"?r*this.plan.fh:1e5:(e+1)*this.plan.fh),c&&this.rebuildSwings(),c}complete(){for(let t=this.range[0];t<=this.range[1];t++)if(!this.floorsBuilt.has(t))return!1;return!0}makeFloor(t,e,n,i){const{parts:s,seats:r,acts:a,swings:l}=this.plan.floor(t,e,n,i),c=new Be,f=s.filter(p=>p.c&&p.k!==jo),d=s.filter(p=>p.k===jo),h=[];if(f.length){const p=ki(f),m=new ie(p,es.inside);m.castShadow=!0,m.receiveShadow=!0,c.add(m),h.push(p)}if(d.length){const p=ki(d.map(x=>({...x,c:x.c??Ht("#a8c8d8")}))),m=new ie(p,es.glass);m.renderOrder=2,c.add(m),h.push(p)}this.group.add(c);const u=X_(s.filter(p=>p.furn));return{f:t,furnished:e,capB:n,capA:i,group:c,seats:r,acts:a,swings:l,furn:u,dispose:()=>{for(const p of h)p.dispose()}}}rebuildSwings(){for(const s of[this.swingMesh,this.paneMesh,this.ldoorMesh])s&&(this.group.remove(s),s.dispose());const t=[],e=[];for(const s of this.floorsBuilt.values())for(const r of s.swings)(r.kind==="door"?t:e).push(r);this.swingMesh=new ge(Wo,es.leaf,Math.max(1,t.length)),this.swingMesh.count=t.length,t.forEach((s,r)=>this.swingMesh.setColorAt(r,s.box.c??Ht("#6a4a3a"))),this.swingMesh.list=t,this.paneMesh=new ge(Wo,es.glass,Math.max(1,e.length)),this.paneMesh.count=e.length,this.paneMesh.renderOrder=2,this.paneMesh.list=e;const n=this.plan.lifts.length,i=[...this.floorsBuilt.keys()].filter(s=>s<this.plan.floors);this.ldoorMesh=new ge(Wo,es.leaf,Math.max(1,n*i.length*2)),this.ldoorMesh.count=n*i.length*2;for(let s=0;s<this.ldoorMesh.count;s++)this.ldoorMesh.setColorAt(s,Ht("#a4abb3"));this.ldoorMesh.floors=i;for(const s of[this.swingMesh,this.paneMesh,this.ldoorMesh])s.frustumCulled=!1,s.castShadow=s!==this.paneMesh,this.group.add(s);this.updateSwings(0,!0)}m4=new Kt;q=new Ee;v=new R;s=new R;updateSwings(t,e=!1){const n=(s,r)=>{if(!s)return;const a=s.list;let l=e;a.forEach((c,f)=>{const d=jr.get(Vc(this.b.id,c.ref))?1:0,h=this.swingAngles.get(c.ref)??d,u=e?h:h+Fe.clamp(d-h,-t*2.6,t*2.6);if(u===h&&!e)return;this.swingAngles.set(c.ref,u),l=!0;const p=c.box,m=c.dir*u*r;this.q.setFromAxisAngle(Y_,m),this.v.set((p.x0+p.x1)/2-c.hx,(p.y0+p.y1)/2,(p.z0+p.z1)/2-c.hz).applyQuaternion(this.q),this.v.x+=c.hx,this.v.z+=c.hz,this.s.set(p.x1-p.x0,p.y1-p.y0,p.z1-p.z0),this.m4.compose(this.v,this.q,this.s),s.setMatrixAt(f,this.m4)}),l&&(s.instanceMatrix.needsUpdate=!0)};n(this.swingMesh,Math.PI*.5),n(this.paneMesh,Math.PI*.42);const i=this.ldoorMesh;if(i){const s=i.floors;let r=0;for(const a of s)this.plan.lifts.forEach((l,c)=>{const f=this.lifts.doorAt(c,a),d=l.door1-l.door0,h=d/2;for(const u of[-1,1]){const p=(l.door0+l.door1)/2+u*(h/2+f*h*.95);this.m4.compose(this.v.set(p,a*this.plan.fh+1.15,l.z1+.075),this.q.identity(),this.s.set(h,2.3,.05)),i.setMatrixAt(r++,this.m4)}});i.instanceMatrix.needsUpdate=!0}}seats(){const t=[];for(const e of this.floorsBuilt.values())t.push(...e.seats);return t}acts(){const t=[];for(const e of this.floorsBuilt.values())t.push(...e.acts);return t}solid(t,e){return t===de||t===jo?!0:t===Yu||t===Kl?!jr.get(Vc(this.b.id,e)):t===$u?this.lifts.doorAt(e%10,Math.floor(e/10))<.75:!1}toggle(t){const e=Vc(this.b.id,t);jr.set(e,!jr.get(e))}forBoxes(t,e,n){const i=this.plan.fh,s=this.plan.floors,r=Math.max(0,Math.min(s,Math.floor(t/i))),a=Math.max(0,Math.min(s,Math.floor(e/i)));for(let c=r;c<=a;c++){const f=this.stat[c];for(let h=0;h<f.length;h+=8)this.solid(f[h+6],f[h+7])&&n(f,h);const d=this.floorsBuilt.get(c);if(d){const h=d.furn;for(let u=0;u<h.length;u+=8)this.solid(h[u+6],h[u+7])&&n(h,u)}}const l=[];this.lifts.cols(l);for(let c=0;c<l.length;c+=8)n(l,c)}dispose(){for(const t of this.floorsBuilt.values())t.dispose();for(const t of[this.swingMesh,this.paneMesh,this.ldoorMesh])t?.dispose();this.group.traverse(t=>{t.isMesh&&t.geometry!==Wo&&t.geometry.dispose()}),this.city.cut(this.b,0,0)}}const Y_=new R(0,1,0),$_=o=>{Ja.onArrive=o};class Z_{constructor(t,e){this.P=t,this.city=e}map=new Map;group=new Be;near=[];where(t,e){const n=this.P.local(t,e,K_),i=n.y-t.lift,s=this.P.tierAt(t,Math.max(0,i))??t.tiers[t.tiers.length-1],r=Math.max(0,Math.abs(n.x)-s.w/2),a=Math.max(0,Math.abs(n.z)-s.d/2),l=i<-3?-3-i:i>t.height+4?i-t.height-4:0;return{d:Math.hypot(r,l,a),y:i,x:n.x,z:n.z}}update(t,e,n){const i=this.P.near(t,90,this.near),s=[];for(const l of i){const c=this.where(this.P.buildings[l],t);s.push({id:l,d:c.d,y:c.y})}s.sort((l,c)=>l.d-c.d);let r=!1;const a={n:3};for(const l of s.slice(0,9)){if(l.d>32)break;let c=this.map.get(l.id);if(!c){if(r)continue;c=new q_(this.P.buildings[l.id],this.city),this.map.set(l.id,c),this.group.add(c.group),r=!0}c.lastUsed=n;const f=c.plan.fh,d=c.plan.floors,h=Math.max(0,Math.min(d,Math.floor(l.y/f))),u=l.d<2?4:2,p=l.d<2?2:1;let m=Math.max(0,h-u),x=Math.min(d,h+u);x>=d-1&&(x=d),(c.range[0]!==m||c.range[1]!==x||c.furnishRange[0]!==h-p||c.furnishRange[1]!==h+p||!c.complete())&&c.setRange(m,x,h-p,h+p,a)}for(const[l,c]of this.map)n-c.lastUsed>1.5&&(c.dispose(),this.group.remove(c.group),this.map.delete(l));for(const l of this.map.values())l.lifts.update(e,()=>!1),l.updateSwings(e)}}const K_=new R,Jl=1.62,Lo=1.75,zn=.3,Ju=9.81,J_=3.4,Q_=6.8,j_=14,tM=10,eM=3,nM=4.9,iM=2,sM=9,oM=1.7,rM=9,ta=1.55,rd=.0022,ad=.42,Na=45,aM=8,cM=13,lM=(o,t)=>t?1.9*o+6:1.4*o+3.5,cd=2400;function Xo(o){return Ju*(pt/Math.max(o,pt*.5))**2}class hM{constructor(t,e,n){this.canvas=t,this.P=e,this.B=n,addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||i.altKey||i.target.closest?.("input, textarea, select")||(this.keys.has(i.code)||this.pressed.add(i.code),i.code==="KeyG"&&!i.repeat&&(this.pressedG=!0),this.keys.add(i.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault())}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("mousemove",i=>{if(!this.frozen){if(this.vehicle){this.locked?(this.mdx+=i.movementX,this.mdy+=i.movementY):this.dragLook&&this.dragAt&&(this.mdx+=i.clientX-this.dragAt.x,this.mdy+=i.clientY-this.dragAt.y,this.dragAt={x:i.clientX,y:i.clientY});return}this.locked?this.look(i.movementX,i.movementY):this.dragLook&&this.dragAt&&(this.look(i.clientX-this.dragAt.x,i.clientY-this.dragAt.y),this.dragAt={x:i.clientX,y:i.clientY})}}),t.addEventListener("mousedown",i=>{if(!this.frozen){if(this.locked){i.button===0?this.onFire():i.button===2&&this.onZoom(!0);return}if(this.dragLook){this.dragAt={x:i.clientX,y:i.clientY};return}}}),addEventListener("mouseup",i=>{this.dragAt=null,i.button===0?this.onFireUp():i.button===2&&this.onZoom(!1)}),t.addEventListener("contextmenu",i=>i.preventDefault())}pos=new R;vel=new R;q=new Ee;pitch=0;yawVel=0;pitchVel=0;grounded=!1;sinceGround=0;keys=new Set;pressed=new Set;frozen=!1;dip=0;dipV=0;inside=null;onUse=()=>{};onFire=()=>{};onFireUp=()=>{};onZoom=()=>{};lookScale=1;onLand=()=>{};onJump=()=>{};pack={on:!1,fuel:Na,thrust:0,hover:!1,armed:!1};glide={have:!1,open:!1,roll:0};onGlide=()=>{};dragLook=!1;frames=()=>[];under=()=>!1;vehicle=!1;mdx=0;mdy=0;dragAt=null;get locked(){return document.pointerLockElement===this.canvas}async lock(){try{await this.canvas.requestPointerLock()}catch{this.dragLook=!0}this.locked||setTimeout(()=>{this.locked||(this.dragLook=!0)},400)}look(t,e){const n=this.up;this.q.premultiply(Js.setFromAxisAngle(n,-t*rd*this.lookScale)),this.pitch=Fe.clamp(this.pitch-e*rd*this.lookScale,-ta,ta)}get up(){return fM.set(0,1,0).applyQuaternion(this.q)}place(t,e,n){this.pos.copy(t),this.vel.set(0,0,0);const i=n.clone().addScaledVector(e,-n.dot(e)).normalize(),s=new R().crossVectors(i,e).normalize(),r=i.clone().negate();this.q.setFromRotationMatrix(new Kt().makeBasis(s,e,r)),this.pitch=0}camera(t){const e=this.up;t.position.copy(this.pos).addScaledVector(e,Jl-this.dip),t.quaternion.copy(this.q).multiply(Js.setFromAxisAngle(Gc.set(1,0,0),this.pitch)),this.glide.roll&&t.quaternion.multiply(Js.setFromAxisAngle(Gc.set(0,0,1),this.glide.roll)),t.up.copy(e)}look3(t=new R){return t.set(0,0,-1).applyQuaternion(this.q.clone().multiply(Js.setFromAxisAngle(Gc.set(1,0,0),this.pitch)))}eye(t=new R){return t.copy(this.pos).addScaledVector(this.up,Jl-this.dip)}update(t){const e=this.keys;this.pressed.has("KeyE")&&!this.frozen&&this.onUse();const n=this.pressed.has("Space");this.pressed.has("KeyG")&&(this.pressedG=!0),this.pressed.clear();const i=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),s=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);this.yawVel+=(i*iM-this.yawVel)*Math.min(1,t*sM),this.pitchVel+=(s*oM-this.pitchVel)*Math.min(1,t*rM),this.frozen||(Math.abs(this.yawVel)>1e-4&&this.q.premultiply(Js.setFromAxisAngle(this.up,this.yawVel*t)),this.pitch=Fe.clamp(this.pitch+this.pitchVel*t,-ta,ta));const r=this.upHere(dM),a=this.up.clone(),l=a.angleTo(r);if(l>1e-5){const A=Math.min(1,t*3/l),I=new Ee().setFromUnitVectors(a,r),N=new Ee().slerp(I,A);this.q.premultiply(N).normalize()}const c=this.up.clone(),f=this.pressedG;if(this.pressedG=!1,this.glide.have&&!this.frozen&&!this.grounded&&(f||n&&!this.pack.on)?(this.glide.open=!this.glide.open,this.onGlide(this.glide.open)):this.glide.have&&f&&this.grounded&&this.onGlide(!1),this.glide.open){this.gliding(t,c);return}this.glide.roll*=Math.exp(-t*6);let d=0,h=0;this.frozen||(e.has("KeyW")&&(d+=1),e.has("KeyS")&&(d-=1),e.has("KeyD")&&(h+=1),e.has("KeyA")&&(h-=1));const u=ld.set(0,0,-1).applyQuaternion(this.q),p=uM.set(1,0,0).applyQuaternion(this.q),m=hd.set(0,0,0).addScaledVector(u,d).addScaledVector(p,h);m.lengthSq()>1&&m.normalize(),m.multiplyScalar(e.has("ShiftLeft")||e.has("ShiftRight")?Q_:J_);const x=this.vel.dot(c),g=fd.copy(this.vel).addScaledVector(c,-x),v=this.grounded?m.lengthSq()>0?j_:tM:eM,M=pM.subVectors(m,g);!this.grounded&&(m.lengthSq()===0||this.pack.on)&&M.set(0,0,0);const y=v*t;if(M.length()>y&&M.setLength(y),this.vel.add(M),n&&!this.frozen&&(this.grounded||this.sinceGround<.14)&&(this.vel.addScaledVector(c,nM-Math.min(0,this.vel.dot(c))),this.grounded=!1,this.sinceGround=1,this.onJump()),this.pack.thrust=0,this.pack.on&&!this.frozen){const A=e.has("ShiftLeft")||e.has("ShiftRight"),I=vM.set(0,0,0);e.has("Space")&&!(this.grounded&&n)&&this.vel.dot(c)<(A?24:13)&&I.addScaledVector(c,lM(Xo(this.pos.length()),A));const N=e.has("KeyC")||e.has("ControlLeft");N&&I.addScaledVector(c,-6),this.pack.hover=!1;const F=this.pos.length()-pt;if(this.grounded?this.pack.armed=!1:(e.has("Space")||d||h)&&(this.pack.armed=!0),!this.grounded&&this.pack.armed&&!N&&!e.has("Space")&&F>25&&this.pack.fuel>0){const V=_M.copy(this.pos).normalize(),q=this.vel.dot(V),Z=this.vel.lengthSq()-q*q,st=Xo(this.pos.length())-Z/this.pos.length()-q*2.5;I.addScaledVector(V,Fe.clamp(st,-6,18)),this.pack.hover=!0}if(!this.grounded&&(d||h)){const V=MM.set(0,0,0).addScaledVector(u,d).addScaledVector(p,h);V.addScaledVector(c,-V.dot(c)).normalize(),I.addScaledVector(V,A?cM:aM)}if(I.lengthSq()>1e-4&&this.pack.fuel>0){this.vel.addScaledVector(I,t);const V=Math.min(1.6,I.length()/12);this.pack.fuel=Math.max(0,this.pack.fuel-t*V*(A?1.4:1)),this.pack.thrust=Math.min(1,V)}this.grounded&&(this.pack.fuel=Math.min(Na,this.pack.fuel+t*6))}const S=this.pos.length();S>cd&&this.vel.addScaledVector(this.pos,-((S-cd)*.02*t)/S);const w=Xo(this.pos.length());this.vel.addScaledVector(c,-w*t);const E=this.grounded,_=this.vel.dot(c);this.grounded=!1;const b=this.vel.length()*t,C=Math.min(40,Math.max(1,Math.ceil(b/.2)));for(let A=0;A<C;A++)this.pos.addScaledVector(this.vel,t/C),this.collide(c);if(E&&!this.grounded&&this.vel.dot(c)<.5){const A=this.pos.clone(),I=this.vel.clone();this.pos.addScaledVector(c,-ad),this.collide(c),this.grounded||(this.pos.copy(A),this.vel.copy(I))}this.grounded?(!E&&_<-6&&(this.onLand(-_),this.dipV=-_*.06),this.sinceGround=0):this.sinceGround+=t,this.dipV-=this.dip*60*t,this.dipV*=Math.exp(-9*t),this.dip=Math.max(-.1,Math.min(.9,this.dip+this.dipV*t))}pressedG=!1;gliding(t,e){const n=this.keys,i=(n.has("KeyW")?1:0)-(n.has("KeyS")?1:0),s=(n.has("KeyA")?1:0)-(n.has("KeyD")?1:0);s&&this.q.premultiply(Js.setFromAxisAngle(e,s*1.1*t)),this.glide.roll+=(-s*.32-this.glide.roll)*Math.min(1,t*3);const r=Xo(this.pos.length()),a=Math.pow(r/Ju,.35),l=ld.set(0,0,-1).applyQuaternion(this.q);l.addScaledVector(e,-l.dot(e)).normalize();const c=10.5+7*Math.max(0,i)-3.5*Math.max(0,-i),f=(1.4+3.6*Math.max(0,i)+.5*Math.max(0,-i))*a,d=this.vel.dot(e),h=fd.copy(this.vel).addScaledVector(e,-d);h.lerp(hd.copy(l).multiplyScalar(c),Math.min(1,t*1.4));const u=d+(-f-d)*Math.min(1,t*1.6);this.vel.copy(h).addScaledVector(e,u),this.grounded=!1;const p=Math.min(40,Math.max(1,Math.ceil(this.vel.length()*t/.2)));for(let m=0;m<p;m++)this.pos.addScaledVector(this.vel,t/p),this.collide(e);this.grounded&&(this.glide.open=!1,this.onGlide(!1),this.onLand(Math.max(0,-u)))}upHere(t){t.copy(this.pos).normalize(),this.inside=null;for(const e of this.B.map.values()){const n=this.B.where(e.b,this.pos);if(n.d<.01&&n.y>-.5){t.copy(e.b.Y),this.inside=e.b;break}}return t}collide(t){const e=this.pos.length();if(e<pt&&!this.under(this.pos)){const i=mM.copy(this.pos).divideScalar(e);this.pos.copy(i).multiplyScalar(pt);const s=this.vel.dot(i);s<0&&this.vel.addScaledVector(i,-s),i.dot(t)>.7&&(this.grounded=!0)}const n=this.P.near(this.pos,60,xM);for(const i of n){const s=this.P.buildings[i],r=this.B.map.get(i),a=this.P.local(s,this.pos,gM),l=a.y-s.lift,c=s.tiers[0];if(!(Math.abs(a.x)>c.w/2+4||Math.abs(a.z)>c.d/2+8||l>s.height+8||l<-6))for(let f=0;f<2&&(r?this.resolveBuilt(r,t):this.resolveTiers(s,t));f++);}for(const i of this.frames(this.pos))for(let s=0;s<2&&this.resolveFrame(i,t);s++);}resolveFrame(t,e){const n=Hc.copy(this.pos).sub(t.O),i=yM.set(n.dot(t.X),n.dot(t.Y),n.dot(t.Z));let s=!1;$i.length=0;const r=i.x-zn-.01,a=i.x+zn+.01,l=i.z-zn-.01,c=i.z+zn+.01,f=i.y-.01,d=i.y+Lo+.01;t.forBoxes(i.y-.6,i.y+Lo+.6,(h,u)=>{a<=h[u]||r>=h[u+3]||d<=h[u+1]||f>=h[u+4]||c<=h[u+2]||l>=h[u+5]||$i.push([h[u],h[u+1],h[u+2],h[u+3],h[u+4],h[u+5]])}),$i.sort((h,u)=>h[4]-u[4]);for(const h of $i)this.pushBox(t,i,h[0],h[1],h[2],h[3],h[4],h[5],e)&&(s=!0);return s}pushBox(t,e,n,i,s,r,a,l,c){const f=e.x-zn,d=e.x+zn,h=e.y,u=e.y+Lo,p=e.z-zn,m=e.z+zn;if(d<=n||f>=r||u<=i||h>=a||m<=s||p>=l)return!1;const x=c.dot(t.Y),g=a-h,v=[r-f,d-n,g,u-i,l-p,m-s];let M=0;for(let C=1;C<6;C++)v[C]<v[M]&&(M=C);const y=this.vel.dot(t.Y);M!==2&&g<=ad&&x>.8&&y<1.5&&(this.grounded||this.sinceGround<.2||g<.12)&&(M=2);const S=v[M]+1e-4,w=M>>1,E=M&1?-1:1,_=w===0?t.X:w===1?t.Y:t.Z;this.pos.addScaledVector(_,S*E),w===0?e.x+=S*E:w===1?e.y+=S*E:e.z+=S*E;const b=this.vel.dot(_)*E;return b<0&&this.vel.addScaledVector(_,-b*E),M===2&&x>.6&&(this.grounded=!0),!0}resolveBuilt(t,e){const n=t.b,i=this.P.local(n,this.pos,Hc);i.y-=n.lift;let s=!1;$i.length=0;const r=i.x-zn-.01,a=i.x+zn+.01,l=i.z-zn-.01,c=i.z+zn+.01,f=i.y-.01,d=i.y+Lo+.01;t.forBoxes(i.y-.6,i.y+Lo+.6,(h,u)=>{a<=h[u]||r>=h[u+3]||d<=h[u+1]||f>=h[u+4]||c<=h[u+2]||l>=h[u+5]||$i.push([h[u],h[u+1],h[u+2],h[u+3],h[u+4],h[u+5]])}),$i.sort((h,u)=>h[4]-u[4]);for(const h of $i)this.pushBox(n,i,h[0],h[1],h[2],h[3],h[4],h[5],e)&&(s=!0);return s}resolveTiers(t,e){const n=this.P.local(t,this.pos,Hc);n.y-=t.lift;let i=!1;return t.tiers.forEach((s,r)=>{this.pushBox(t,n,-s.w/2,r===0?-3:s.y0,-s.d/2,s.w/2,s.y1+(r===t.tiers.length-1&&t.roof!=="gable"?1:0),s.d/2,e)&&(i=!0)}),i}}const Js=new Ee,Gc=new R,fM=new R,dM=new R,ld=new R,uM=new R,hd=new R,fd=new R,pM=new R,mM=new R,gM=new R,Hc=new R,xM=[],$i=[],vM=new R,_M=new R,MM=new R,yM=new R,xs=9.81*pt*pt,SM=pt+420;function bM(o,t){const e=o.length(),n=t.length(),i=n*n/2-xs/e,s=EM.crossVectors(o,t),r=TM.crossVectors(t,s).divideScalar(xs).addScaledVector(o,-1/e).length();if(i>=0)return{r:e,v:n,energy:i,peri:s.lengthSq()/xs/(1+r),apo:1/0,period:1/0,kind:"escape"};const a=-xs/(2*i),l=a*(1-r),c=a*(1+r),f=2*Math.PI*Math.sqrt(a*a*a/xs);return{r:e,v:n,energy:i,peri:l,apo:c,period:f,kind:l>SM?"orbit":"falling"}}class wM{group=new Be;line;pts;flame;glow;t=0;panel;constructor(){this.pts=new Float32Array(600*3);const t=new Ce;t.setAttribute("position",new De(this.pts,3)),this.line=new Pu(t,new Cu({color:"#7dff9a",transparent:!0,opacity:.85,depthWrite:!1})),this.line.frustumCulled=!1,this.line.visible=!1,this.line.renderOrder=5,this.group.add(this.line);const e=new ns(.22,1.4,12,1,!0).rotateX(Math.PI).translate(0,-.7,0);this.flame=new ie(e,new wn({color:"#ffb24a",transparent:!0,opacity:.85,blending:gi,depthWrite:!1,side:En,toneMapped:!1})),this.flame.visible=!1;const n=document.createElement("canvas");n.width=n.height=64;const i=n.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,220,150,1)"),s.addColorStop(.4,"rgba(255,140,40,0.5)"),s.addColorStop(1,"rgba(255,80,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),this.glow=new vh(new Xa({map:new po(n),blending:gi,depthWrite:!1,toneMapped:!1,opacity:.55})),this.glow.visible=!1,this.group.add(this.flame,this.glow),this.panel=document.createElement("div"),this.panel.className="flight",document.body.append(this.panel)}update(t,e,n,i,s,r,a,l){this.t+=t;const c=bM(e,n),f=e.length()-pt,d=s.on&&!a,h=s.on?s.thrust:0;if(this.flame.visible=h>.15&&l,this.glow.visible=this.flame.visible,this.flame.visible){const x=AM.copy(e).addScaledVector(i,.55);this.flame.position.copy(x),this.flame.quaternion.setFromUnitVectors(RM.set(0,1,0),i);const g=.8+.3*Math.sin(this.t*40)+h*.6;this.flame.scale.set(1,g,1),this.glow.position.copy(x).addScaledVector(i,-.6*g),this.glow.scale.setScalar(.5+h*.7)}if(this.line.visible=l&&s.on&&(f>40||!a)&&f>15,this.line.visible&&this.path(e,n,c),!l||!s.on)return this.panel.classList.remove("on"),c;this.panel.classList.add("on");const u=Math.round(s.fuel/r*10),p='<span class="fuel">'+"▮".repeat(u)+"<i>"+"▮".repeat(10-u)+"</i></span>",m=a?"on the ground":c.kind==="orbit"?`IN ORBIT · once round every ${dd(c.period)}`:c.kind==="escape"?"leaving the planet!":s.hover?"hovering — the pack holds you up":f>60?`falling · lands in ${dd(this.landIn)}`:"flying";return this.panel.innerHTML=`<b>ROCKET PACK</b> ${p}<br>${Math.round(f)} m up · ${c.v.toFixed(0)} m/s · <span class="st ${c.kind==="orbit"&&!a?"ok":""}">${m}</span>`+(d&&c.kind!=="orbit"&&f>120?`<br><small>for an orbit here: about ${Math.sqrt(xs/e.length()).toFixed(0)} m/s sideways</small>`:""),c}landIn=0;path(t,e,n){const i=CM.copy(t),s=PM.copy(e),r=600,l=(n.kind==="orbit"?Math.min(n.period,600):120)/r;let c=0,f=-1;for(;c<r;c++){if(this.pts[c*3]=i.x,this.pts[c*3+1]=i.y,this.pts[c*3+2]=i.z,i.length()<pt+2){f=c;break}for(let u=0;u<4;u++){const p=i.length();s.addScaledVector(i,-xs/(p*p*p)*(l/4)),i.addScaledVector(s,l/4)}}this.landIn=f>=0?f*l:1/0;const d=this.line.geometry;d.setDrawRange(0,Math.max(2,f>=0?f+1:c)),d.attributes.position.needsUpdate=!0,d.computeBoundingSphere(),this.line.material.color.set(n.kind==="orbit"?"#7dff9a":n.kind==="escape"?"#ff6a6a":"#ffb24a")}hide(){this.line.visible=!1,this.flame.visible=!1,this.glow.visible=!1,this.panel.classList.remove("on")}}const dd=o=>isFinite(o)?o>=90?`${(o/60).toFixed(1)} min`:`${Math.round(o)} s`:"—",EM=new R,TM=new R,AM=new R,RM=new R,CM=new R,PM=new R,Ss=[{id:"glob",slot:1,name:"Glob Gun",auto:!1,every:.18},{id:"rifle",slot:2,name:"Candy Rifle",auto:!1,every:.32},{id:"sniper",slot:3,name:"Long Rifle",auto:!1,every:.9},{id:"gatling",slot:4,name:"Gumball Gatling",auto:!0,every:1/12},{id:"laser",slot:5,name:"Laser Shooter",auto:!0,every:1/16},{id:"missile",slot:6,name:"Candy Missiles",auto:!1,every:1.1},{id:"shotgun",slot:7,name:"Candy Shotgun",auto:!1,every:.75},{id:"hose",slot:8,name:"Slime Hose",auto:!0,every:1/22},{id:"cotton",slot:9,name:"Cotton Candy Cannon",auto:!1,every:1}],Ql=o=>Ss.find(t=>t.id===o);class Qu{constructor(t){this.globs=t,this.hemi=new rm(16777215,4210760,1.6),this.sunL=new Fu(16777215,1.6),this.sunL.position.set(1,2,1.5),this.scene.add(this.hemi,this.sunL);for(const e of Ss){const n=ud(e.id);n.visible=!1,this.models.set(e.id,n),this.scene.add(n)}this.bar=document.createElement("div"),this.bar.className="wbar",document.body.append(this.bar),this.scope=document.createElement("div"),this.scope.className="scope",document.body.append(this.scope),this.drawBar()}owned=new Set(["glob"]);current="glob";held=!1;zoom=!1;scene=new xh;cam=new bn(50,1,.01,10);models=new Map;cool=0;kick=0;swap=0;spin=0;hemi;sunL;bar;scope;visible=!0;onShot=()=>{};onBeam=()=>{};static model(t){return ud(t)}choose(t){!this.owned.has(t)||t===this.current||(this.current=t,this.swap=1,this.zoom=!1,this.drawBar())}give(t){const e=this.owned.has(t);return this.owned.add(t),this.current=t,this.swap=1,this.drawBar(),!e}next(){const t=Ss.filter(n=>this.owned.has(n.id)),e=t.findIndex(n=>n.id===this.current);this.choose(t[(e+1)%t.length].id)}key(t){const e=/^Digit([1-9])$/.exec(t);if(e){const n=Ss.find(i=>i.slot===+e[1]);return n&&this.choose(n.id),!0}return t==="KeyQ"?(this.next(),!0):t==="KeyZ"&&this.current==="sniper"?(this.zoom=!this.zoom,!0):!1}drawBar(){const t=Ss.filter(e=>this.owned.has(e.id));this.bar.innerHTML=t.map(e=>`<span class="${e.id===this.current?"on":""}"><b>${e.slot}</b> ${e.name}</span>`).join(""),this.bar.classList.toggle("one",t.length===1)}trigger(t,e){this.held=t,t&&this.cool<=0&&this.fire(e())}update(t,e,n){this.cool-=t;const i=Ql(this.current);this.held&&i.auto&&this.cool<=0&&this.fire(e()),!i.auto&&this.held&&this.current==="glob"&&this.cool<=0,this.kick=Math.max(0,this.kick-t*6),this.swap=Math.max(0,this.swap-t*4),this.current==="gatling"&&(this.spin+=t*(this.held?30:4));for(const[a,l]of this.models)l.visible=this.visible&&a===this.current&&!this.zoom;const s=this.models.get(this.current),r=performance.now()/1e3;if(s.position.set(.26,-.24-this.swap*.3+Math.sin(r*1.3)*.004,-.55+this.kick*.08),s.rotation.set(this.kick*.25,.05,0),this.current==="gatling"){const a=s.getObjectByName("barrels");a&&(a.rotation.z=this.spin)}this.hemi.intensity=.5+1.3*n,this.sunL.intensity=.3+1.4*n,this.scope.classList.toggle("on",this.zoom&&this.visible)}render(t){if(!this.visible||this.zoom)return;this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix();const e=t.autoClear;t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=e}fire(t){const e=Ql(this.current);this.cool=e.every,this.kick=e.id==="missile"||e.id==="cotton"?1:e.auto?.35:.7;const n=this.globs,i=r=>t.dir.clone().addScaledVector(t.right,(Math.random()-.5)*r).addScaledVector(t.up,(Math.random()-.5)*r).normalize(),s=()=>["gumball","wrapped","lolly","cane"][Math.floor(Math.random()*4)];switch(e.id){case"glob":n.fire(t.from,t.dir,t.vel,"goo",28);break;case"rifle":n.fire(t.from,i(.005),t.vel,"wrapped",48);break;case"sniper":n.fire(t.from,t.dir,t.vel,"blue",95);break;case"gatling":n.fire(t.from,i(.05),t.vel,"gumball",36);break;case"laser":this.onBeam(n.beam(t.from,t.dir,150,"pink",t.muzzle));break;case"missile":n.fire(t.from,t.dir,t.vel,"missile",24);break;case"shotgun":for(let r=0;r<9;r++)n.fire(t.from,i(.14),t.vel,s(),30+Math.random()*6);break;case"hose":n.fire(t.from,i(.06),t.vel,"slime",15);break;case"cotton":n.fire(t.from,t.dir,t.vel,"cotton",16);break}this.onShot(e.id)}}function ud(o){const t=new Be,e=(l,c="#000000")=>new Me({color:l,emissive:c}),n=(l,c,f,d,h,u,p)=>{const m=new ie(new ce(l,c,f),typeof p=="string"?e(p):p);return m.position.set(d,h,u),t.add(m),m},i=(l,c,f,d,h,u,p=12,m=t)=>{const x=new ie(new Ye(l,l,c,p).rotateX(Math.PI/2),typeof u=="string"?e(u):u);return x.position.set(f,d,h),m.add(x),x},s=(l,c,f,d,h)=>{const u=new ie(new ni(l,14,10),typeof h=="string"?e(h):h);return u.position.set(c,f,d),t.add(u),u},r=(l,c,f,d,h,u,p=0)=>{for(let m=0;m<d;m++)i(l,c/d,0,p,f-(m+.5)*(c/d),m%2?h:u)},a=l=>{const c=n(.05,.13,.06,0,-.09,.05,l);c.rotation.x=-.25};switch(o){case"glob":i(.055,.22,0,0,0,"#5fe36a"),s(.06,0,0,.11,"#5fe36a"),i(.02,.2,0,0,-.2,"#9aa0a6"),i(.03,.03,0,0,-.3,"#3a3d40"),n(.02,.05,.08,0,.07,0,"#3a3d40"),a("#3a3d40");break;case"rifle":r(.022,.6,-.05,8,"#ffffff","#ff4a8a"),n(.06,.08,.28,0,-.02,.17,"#8a5a36"),n(.04,.03,.06,0,.04,-.05,"#3a3d40"),a("#6a4428"),s(.03,0,0,-.67,"#ffd24a");break;case"sniper":i(.016,.85,0,0,-.38,"#2a2d32"),i(.03,.08,0,0,-.82,"#2a2d32"),i(.03,.26,0,.065,-.06,"#1c1e22"),i(.036,.04,0,.065,-.2,"#1c1e22"),i(.036,.04,0,.065,.08,"#1c1e22"),n(.055,.09,.34,0,-.03,.15,"#3f5a46"),a("#2a2d32");for(const l of[-1,1]){const c=n(.012,.16,.012,l*.03,-.08,-.55,"#2a2d32");c.rotation.z=l*.4}break;case"gatling":{n(.1,.08,.2,0,-.03,.04,"#d8322a");const l=new Be;l.name="barrels",l.position.set(0,0,-.12),t.add(l);for(let d=0;d<6;d++){const h=d/6*Math.PI*2;i(.014,.36,Math.cos(h)*.035,Math.sin(h)*.035,-.18,"#b9bec4",8,l)}i(.05,.02,0,0,-.05,"#7a7e84",12,l);const c=new ie(new ni(.05,14,10,0,Math.PI*2,0,Math.PI/2),new Me({color:"#ffffff",transparent:!0,opacity:.35}));c.position.set(0,.035,.02),t.add(c);const f=["#ff4a6a","#ffe34a","#4ad67a","#3fb0ff","#ff7ad9","#ffb02e"];for(let d=0;d<10;d++)s(.012,(Math.random()-.5)*.06,.042+Math.random()*.02,.02+(Math.random()-.5)*.06,f[d%f.length]);a("#3a3d40");break}case"laser":n(.07,.08,.3,0,0,.02,"#f2f2f4"),i(.03,.22,0,0,-.22,"#e8e8ec");for(let l=0;l<3;l++)i(.036,.015,0,0,-.14-l*.06,e("#2ee6ff","#2ee6ff"));s(.025,0,0,-.34,e("#ff7ae0","#ff4ad0")),n(.02,.03,.12,0,.055,.02,"#2ee6ff"),a("#c8cad0");break;case"missile":t.position.x=.05,r(.07,.75,.25,10,"#ffffff","#e8323a",.03),i(.075,.03,0,.03,-.5,"#3a3d40"),i(.075,.03,0,.03,.25,"#3a3d40"),n(.04,.06,.06,-.06,.1,-.1,"#3a3d40"),a("#3a3d40");break;case"shotgun":i(.022,.55,-.024,0,-.2,"#8fd0ff"),i(.022,.55,.024,0,-.2,"#8fd0ff"),n(.09,.05,.12,0,-.04,-.2,"#ffd0e8"),n(.07,.09,.26,0,-.02,.17,"#ffe7a8"),a("#c89a5a");break;case"hose":{i(.02,.3,0,0,-.12,"#3a8a3a"),i(.035,.06,0,0,-.29,"#c6f03a"),n(.05,.05,.08,0,.02,.05,"#ffd24a"),a("#2a5a2a");const l=new ie(new Ya(.12,.018,6,16,Math.PI),e("#2a5a2a"));l.position.set(.08,-.12,.12),l.rotation.y=Math.PI/2,t.add(l);break}case"cotton":{i(.05,.3,0,0,-.05,"#ff8ac8");const l=new ie(new Ye(.12,.05,.2,16,1,!0).rotateX(-Math.PI/2),new Me({color:"#ffb6dc",side:En}));l.position.set(0,0,-.3),t.add(l);for(let c=0;c<7;c++)s(.04+Math.random()*.03,(Math.random()-.5)*.12,(Math.random()-.5)*.12,-.36,"#ffd6ea");n(.05,.07,.1,0,-.01,.12,"#a860c8"),a("#7a3a9a");break}}return t}function Wc(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new Ce;let c=0;for(let f=0;f<o.length;++f){const d=o[f];let h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(d.attributes[u]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,f),c+=u}}if(e){let f=0;const d=[];for(let h=0;h<o.length;++h){const u=o[h].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+f);f+=o[h].attributes.position.count}l.setIndex(d)}for(const f in s){const d=pd(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in r){const d=r[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<d;++h){const u=[];for(let m=0;m<r[f].length;++m)u.push(r[f][m][h]);const p=pd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function pd(o){let t,e,n,i=-1,s=0;for(let c=0;c<o.length;++c){const f=o[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*e}const r=new t(s),a=new De(r,e,n);let l=0;for(let c=0;c<o.length;++c){const f=o[c];if(f.isInterleavedBufferAttribute){const d=l/e;for(let h=0,u=f.count;h<u;h++)for(let p=0;p<e;p++){const m=f.getComponent(h,p);a.setComponent(h+d,p,m)}}else r.set(f.array,l);l+=f.count*e}return i!==void 0&&(a.gpuType=i),a}const Io={subway:-6.55,el:6.5},pn={subway:-5.5,el:7.55},Ei=1.9,Zi=3.3,Ki=6.4,ka=12,ju=.7,Fa=3,md=Fa*ka+(Fa-1)*ju,Ln=21,It=o=>new bt(o),gd={downtown:["Tower Square","Planet Plaza","Spire Street","Glass Street","Exchange","Skyline Avenue","Rooftop Square"],midtown:["Midtown Hall","Grand Concourse","Theater Row","Library","Hotel Street","Clock Street","Market Square"],rows:["Elm Avenue","Stoop Street","Brick Lane","Water Tower Road","Bakers Avenue","Fire Escape Way","Laundry Row"],suburb:["Maple Lane","Lawn Terrace","Picket Fence","Garden Way","Swing Set Court","Far Side","Cul-de-Sac"],park:["Park Pond","Park Gate"]};class Eh{u=[];len=0;nodeS=[];static STEP=1;constructor(t){const e=[];let n=0;for(let f=0;f<t.length;f++){const d=t[f],h=t[(f+1)%t.length],u=d.angleTo(h),p=Math.max(1,Math.ceil(u*pt));this.nodeS.push(n);for(let m=0;m<p;m++)e.push(new R().copy(d).lerp(h,m/p).normalize());n+=u*pt}const i=e.length,s=10;let r=e;for(let f=0;f<2;f++){const d=[];for(let h=0;h<i;h++){const u=new R;for(let p=-s;p<=s;p++)u.add(r[(h+p+i)%i]);d.push(u.normalize())}r=d}const a=[0];for(let f=1;f<=i;f++)a.push(a[f-1]+r[f-1].angleTo(r[f%i])*pt);this.len=a[i];const l=Math.round(this.len/Eh.STEP);let c=0;for(let f=0;f<l;f++){const d=f/l*this.len;for(;a[c+1]<d;)c++;const h=(d-a[c])/Math.max(1e-6,a[c+1]-a[c]);this.u.push(r[c].clone().lerp(r[(c+1)%i],h).normalize())}this.nodeS=this.nodeS.map(f=>f/n*this.len)}at(t,e,n){const i=this.len,s=this.u.length;t=(t%i+i)%i;const r=t/i*s,a=Math.floor(r)%s,l=r-Math.floor(r),c=this.u[a],f=this.u[(a+1)%s];return e.copy(c).lerp(f,l).normalize(),n&&(n.copy(f).sub(c),n.addScaledVector(e,-n.dot(e)).normalize()),e}frame(t,e=0,n=new Kt){const i=this.at(t,qo,ro),s=tp.crossVectors(i,ro).normalize();return n.makeBasis(s,i,ro).setPosition(ep.copy(i).multiplyScalar(pt+e)),n}}const qo=new R,ro=new R,tp=new R,ep=new R;class LM{O=new R;X=new R;Y=new R;Z=new R;boxes=new Float32Array(0);void=null;constructor(t){t.extractBasis(this.X,this.Y,this.Z),this.O.setFromMatrixPosition(t)}forBoxes(t,e,n){const i=this.boxes;for(let s=0;s<i.length;s+=8)i[s+4]>t&&i[s+1]<e&&n(i,s)}local(t,e){const n=IM.copy(t).sub(this.O);return e.set(n.dot(this.X),n.dot(this.Y),n.dot(this.Z))}}const IM=new R;class xd{constructor(t,e,n,i,s,r,a,l){this.kind=t,this.name=e,this.color=n,this.ring=new Eh(i.map(c=>s.nodes[c].p));for(let c=0;c<i.length;c+=r){const f=this.ring.nodeS[c],d=c+1<i.length?this.ring.nodeS[c+1]:this.ring.len;if(d-f<38)continue;const h=(f+d)/2,u=s.districtAt(this.ring.at(h,new R)).d,p=gd[u].filter(x=>!l.has(x)),m=p.length?Xt(a,p):`${gd[u][0]} ${l.size}`;l.add(m),this.stations.push({line:this,s:h,name:m,district:u,i:this.stations.length,pieces:[]})}}ring;stations=[];trains=[];pieces=[];group=new Be;stationAt(t){const e=this.ring.len;for(const n of this.stations){let i=t-n.s;if(i-=Math.round(i/e)*e,Math.abs(i)<Ln+.5)return n}return null}}class DM{constructor(t){this.P=t;const e=pi(7070),n=document.createElement("canvas");n.width=1024,n.height=2048,this.signCtx=n.getContext("2d"),this.signTex=new po(n),this.signTex.colorSpace=an,this.signTex.anisotropy=4;const i=this.loops(),s=(h,u)=>{let p=0;for(let m=0;m<h.length;m++){const x=this.edgeBetween(h[m],h[(m+1)%h.length]);x>=0&&(p+=u[t.edges[x].district]??0)}return p},r=i.reduce((h,u)=>s(u,{downtown:3,midtown:1})>s(h,{downtown:3,midtown:1})?u:h),a=new Set(r),c=i.filter(h=>h.filter(u=>a.has(u)).length<=2).reduce((h,u)=>s(u,{rows:3,midtown:2,downtown:-2})>s(h,{rows:3,midtown:2,downtown:-2})?u:h),f=new Set;this.lines.push(new xd("subway","1",It("#d8322a"),r,t,3,e,f)),this.lines.push(new xd("el","7",It("#8a3fa8"),c,t,3,e,f));for(const h of this.lines)this.build(h);Math.max(1,this.openings.length);const d=new Float32Array(256*4*4);this.openings.forEach((h,u)=>{d.set([h.c.x,h.c.y,h.c.z,h.hl],u*4*4),d.set([h.t.x,h.t.y,h.t.z,h.hw],(u*4+1)*4),d.set([h.s.x,h.s.y,h.s.z,0],(u*4+2)*4)}),this.holesTex=new qa(d,1024,1,Un,Dn),this.holesTex.needsUpdate=!0,this.signTex.needsUpdate=!0;for(const h of this.lines)for(const u of[1,-1])for(let p=0;p<2;p++){const m=h.stations[Math.floor((p+(u>0?0:.5))/2*h.stations.length)%h.stations.length];this.addTrain(h,u,m)}this.makeCars()}lines=[];group=new Be;openings=[];holesTex;keepClear=[];carMeshes={};signTex;signCtx;signRows=0;onArrive=()=>{};onDepart=()=>{};edgeBetween(t,e){for(const n of this.P.nodes[t].edges){const i=this.P.edges[n];if(i.a===t&&i.b===e||i.a===e&&i.b===t)return n}return-1}loops(){const t=this.P,e=new Set,n=[];for(const i of t.edges){const s=[i.a];let r=i.a,a=i.b,l=!1;for(let f=0;f<120;f++){if(a===i.a){l=!0;break}s.push(a);const d=t.nodes[r].p,h=t.nodes[a].p,u=new R().crossVectors(d,h).cross(h).normalize().negate();let p=-1,m=-2;for(const x of t.nodes[a].edges){const g=t.edges[x],v=g.a===a?g.b:g.a;if(v===r)continue;const M=new R().crossVectors(h,t.nodes[v].p).cross(h).normalize().negate(),y=u.dot(M);y>m&&(m=y,p=v)}if(p<0||m<.8)break;r=a,a=p}if(!l)continue;const c=[...s].sort((f,d)=>f-d).join(",");e.has(c)||(e.add(c),n.push(s))}return n}build(t){const e=[],n=[],i=[],s=new Kt,r=(h,u,p,m,x=0)=>{t.ring.frame(h,x,s);const g=new LM(s),v=u.filter(S=>!S.ghost),M=new Float32Array(v.length*8);v.forEach((S,w)=>M.set([S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,S.k,S.ref],w*8)),g.boxes=M,g.void=m,t.pieces.push(g);const y=u.filter(S=>S.c);if(y.length){const S=ki(y);S.applyMatrix4(s),e.push(S)}if(p.length){const S=ki(p);S.applyMatrix4(s),n.push(S)}return g},a=t.kind==="subway",l=a?6:5;for(let h=0;h<t.ring.len;h+=l){if(t.stationAt(h+l/2))continue;const p=this.nearNode(t,h+l/2);r(h+l/2,a?this.tunnel(l,h):this.viaduct(l,h,p),a?this.tunnelLamps(l,h):[],a?[-3.6,Io.subway-.6,-l/2-.05,3.6,-1.3,l/2+.05]:null)}for(const h of t.stations){const p=Ln*2/6;for(let m=0;m<6;m++){const x=-Ln+(m+.5)*p,g=r(h.s+x,a?this.subwayStation(p,x,h,t):this.elStation(p,x,h,t,this.nearNode(t,h.s+x)),a?this.stationLamps(p,x):this.elLamps(p,x),a?[-6.7,Io.subway-.8,-p/2-.05,6.7,-1.15,p/2+.05]:null);h.pieces.push(g),i.push(...this.signs(h,p,x,a,s))}for(const m of[-1,1])for(const x of[-1,1])a?this.subwayStair(t,h,m,x,r):this.elStair(t,h,m,x,r)}const c=Wc(e,!1),f=a?Ie(new Me({vertexColors:!0}),{under:!0,lamp:.62}):Ie(new Me({vertexColors:!0}),{interior:"attr",ambient:1}),d=new ie(c,f);if(d.receiveShadow=!a,d.castShadow=!a,t.group.add(d),n.length){const h=Ie(new Me({vertexColors:!0}),{fEmissive:a?"totalEmissiveRadiance += vColor.rgb * 1.6;":"totalEmissiveRadiance += vColor.rgb * (0.2 + 2.0 * (1.0 - swDay(vSwPos)));"});t.group.add(new ie(Wc(n,!1),h))}if(i.length){const h=new wn({map:this.signTex,toneMapped:!0}),u=Wc(i,!1),p=new ie(u,a?h:Ie(new Me({map:this.signTex,emissive:"#ffffff",emissiveMap:this.signTex,emissiveIntensity:.35})));t.group.add(p)}this.group.add(t.group)}nearNode(t,e){let n=1/0;for(const i of t.ring.nodeS){let s=e-i;s-=Math.round(s/t.ring.len)*t.ring.len,n=Math.min(n,Math.abs(s))}return n}track(t,e,n,i,s){const r=(l,c,f,d,h,u,p,m=!1)=>i.push({x0:l,y0:c,z0:f,x1:d,y1:h,z1:u,c:p,k:0,ref:0,out:63,ghost:m}),a=It("#8a8d92");for(const l of[-Ei,Ei]){for(let c=-t/2+(.6-e%.6)%.6;c<t/2;c+=.6)r(l-1.2,n,c-.11,l+1.2,n+.14,c+.11,s,!0);for(const c of[-.72,.72])r(l+c-.04,n+.14,-t/2,l+c+.04,n+.3,t/2,a,!0)}}tunnel(t,e){const n=[],i=(a,l,c,f,d,h,u)=>n.push({x0:a,y0:l,z0:c,x1:f,y1:d,z1:h,c:u,k:0,ref:0,out:0}),s=Io.subway-.3,r=t/2;i(-3.7,s-.5,-r,3.7,s,r,It("#4a4844")),this.track(t,e,s,n,It("#3a2e26"));for(const a of[-Ei,Ei])i(a+Math.sign(a)*1.15-.06,s+.2,-r,a+Math.sign(a)*1.15+.06,s+.32,r,It("#6a6458"));i(-3.9,s-.5,-r,-3.6,-1.3,r,It("#5c5a54")),i(3.6,s-.5,-r,3.9,-1.3,r,It("#5c5a54")),i(-3.9,-1.4,-r,3.9,-.6,r,It("#55534e")),i(-3.6,-2.4,-r,-3.5,-2.2,r,It("#202022")),i(3.5,-2.4,-r,3.6,-2.2,r,It("#202022"));for(let a=-r+1.5;a<r;a+=3)this.ibeam(n,0,a,s,-1.4,It("#3a4a44"));return n}tunnelLamps(t,e){const n=[];if(Math.floor(e/6)%2===0)for(const i of[-3.55,3.55])n.push({x0:i-.06,y0:-2.9,z0:-.15,x1:i+.06,y1:-2.7,z1:.15,c:It("#ffe6b0"),k:0,ref:0,out:0});return n}ibeam(t,e,n,i,s,r,a=.3){t.push({x0:e-a/2,y0:i,z0:n-a/2,x1:e+a/2,y1:s,z1:n-a/2+.05,c:r,k:0,ref:0,out:0}),t.push({x0:e-a/2,y0:i,z0:n+a/2-.05,x1:e+a/2,y1:s,z1:n+a/2,c:r,k:0,ref:0,out:0}),t.push({x0:e-.03,y0:i,z0:n-a/2,x1:e+.03,y1:s,z1:n+a/2,c:r,k:0,ref:0,out:0})}subwayStation(t,e,n,i){const s=[],r=(p,m,x,g,v,M,y,S=!1)=>s.push({x0:p,y0:m,z0:x,x1:g,y1:v,z1:M,c:y,k:0,ref:0,out:0,ghost:S}),a=t/2,l=Io.subway-.3,c=pn.subway,f=-1.2;r(-Zi,l-.5,-a,Zi,l,a,It("#4a4844")),this.track(t,n.s+e,l,s,It("#3a2e26"));for(const p of[-Ei,Ei])r(p+Math.sign(p)*1.15-.06,l+.2,-a,p+Math.sign(p)*1.15+.06,l+.32,a,It("#6a6458"));const d=It("#e9e4d6"),h=i.color.clone().lerp(It("#e9e4d6"),.25);for(const p of[-1,1]){const m=p*Zi,x=p*Ki;r(Math.min(m,x),l-.5,-a,Math.max(m,x),c,a,It("#8d8a84")),r(Math.min(m,m+p*.6),c,-a,Math.max(m,m+p*.6),c+.01,a,It("#e3b821"),!0);const g=p*Ki,v=p*(Ki+.3);r(Math.min(g,v),c,-a,Math.max(g,v),f,a,d),r(Math.min(g,g-p*.02),c+2.3,-a,Math.max(g,g-p*.02),c+2.75,a,h,!0),r(Math.min(g,g-p*.02),c,-a,Math.max(g,g-p*.02),c+.25,a,It("#6c6a64"),!0);for(let M=-a;M<a;M+=.5){const y=e+M,S=Math.abs(y)>8.9&&Math.abs(y)<20.6;Math.abs((y%9+9)%9-4.5)<.25&&!S&&this.ibeam(s,p*4.9,M,c,f,It("#2e5a4a")),Math.abs((y%12+12)%12-6)<.25&&Math.abs(y)<8&&r(Math.min(p*5.7,p*6.25),c,M-.9,Math.max(p*5.7,p*6.25),c+.45,M+.9,It("#7a5636")),Math.abs((y%15+15)%15-2)<.25&&Math.abs(y)<8&&r(Math.min(p*6,p*6.35),c,M-.2,Math.max(p*6,p*6.35),c+.85,M+.2,It("#3a3d40"))}for(const M of[-1,1]){const y=M*18.4-e;if(y>-a&&y<a)for(let S=0;S<2;S++){const w=p*(Zi+.45+S*.55);r(Math.min(w-.1,w+.1),c,y-.4,Math.max(w-.1,w+.1),c+1,y+.4,It("#9aa0a6"),!0),r(Math.min(w,w+.4*p),c+.85,y-.02,Math.max(w,w+.4*p),c+.9,y+.02,It("#c4c8cc"),!0)}}}for(const p of[-1,1])if(Math.abs(e+p*a)>Ln-.1){const m=p*a;for(const x of[-1,1])r(Math.min(x*3.65,x*6.9),l-.5,Math.min(m,m-p*.3),Math.max(x*3.65,x*6.9),f,Math.max(m,m-p*.3),It("#e9e4d6"))}const u=[];for(const p of[-1,1])for(const m of[-1,1]){const x=p>0?9.6:-20.1,g=p>0?20.1:-9.6;u.push([Math.min(m*4.5,m*Ki),x-e,Math.max(m*4.5,m*Ki),g-e])}for(const[p,m,x,g]of Xc([-Ki-.3,-a,Ki+.3,a],u))r(p,f,m,x,-.5,g,It("#d8d3c6"));for(let p=-a;p<a;p+=.5)Math.abs(((e+p)%4.5+4.5)%4.5-2.25)<.25&&this.ibeam(s,0,p,l,f,It("#2e5a4a"));return s}stationLamps(t,e){const n=[];for(const i of[-1,1])for(let s=-t/2+.6;s<t/2;s+=3.5)Math.abs(e+s)<Ln-1&&n.push({x0:Math.min(i*4.3,i*5.5),y0:-1.32,z0:s,x1:Math.max(i*4.3,i*5.5),y1:-1.24,z1:s+2.2,c:It("#fff6e0"),k:0,ref:0,out:0});return n}subwayStair(t,e,n,i,s){const r=i*14.8,a=t.ring.frame(e.s+r,0,new Kt),l=new R,c=new R,f=new R;a.extractBasis(l,c,f);const d=i>0,h=n*5.4*(d?-1:1),u=[],p=(N,F,V,q,Z,st,tt,ot=!1)=>u.push({x0:Math.min(N,q),y0:F,z0:Math.min(V,st),x1:Math.max(N,q),y1:Z,z1:Math.max(V,st),c:tt,k:0,ref:0,out:0,ghost:ot}),m=pn.subway,x=30,g=-m/x,v=.3,M=-5.2,y=It("#9a968e"),S=It("#e9e4d6"),w=It("#1f4a38");for(let N=0;N<x;N++)p(h-.8,m+N*g-.4,M+N*v,h+.8,m+(N+1)*g,M+(N+1)*v,y);p(h-.8,-.6,M+x*v,h+.8,0,5.6,y),p(h-.95,m,M-.3,h-.8,0,5.6,S),p(h+.8,m,M-.3,h+.95,0,5.6,S),p(h-.95,-.5,M-.3,h+.95,0,-2,It("#8d8a84")),p(h-1,0,-2,h-.9,1.05,5.6,w),p(h+.9,0,-2,h+1,1.05,5.6,w),p(h-1,0,-2.1,h+1,1.05,-2,w);for(const N of[-1,1])p(h+N*.95-.06,0,5.5,h+N*.95+.06,2.4,5.62,w);const E=[];for(const N of[-1,1])E.push({x0:h+N*.95-.17,y0:2.4,z0:5.39,x1:h+N*.95+.17,y1:2.74,z1:5.73,c:It("#5fd68a"),k:0,ref:0,out:0});if(d)for(const N of[...u,...E]){const F=-N.z1,V=-N.z0;N.z0=F,N.z1=V;const q=-N.x1,Z=-N.x0;N.x0=q,N.x1=Z}const _=s(e.s+r,u,E,d?[-h-.95,m-.6,-5.8,-h+.95,1.2,-M+.3]:[h-.95,m-.6,M-.3,h+.95,1.2,5.8]);e.pieces.push(_);const b=d?-h:h,C=d?-5.6:-2,A=d?2:5.6,I=_.O.clone().addScaledVector(_.X,b).addScaledVector(_.Z,(C+A)/2).normalize();this.openings.push({c:I,t:_.Z.clone(),s:_.X.clone(),hl:(A-C)/2-.02,hw:.94}),this.keepClear.push({c:I.clone().multiplyScalar(pt),r:4.2})}viaduct(t,e,n,i=!1){const s=[],r=(h,u,p,m,x,g,v,M=!1)=>s.push({x0:h,y0:u,z0:p,x1:m,y1:x,z1:g,c:v,k:0,ref:0,out:63,ghost:M}),a=t/2,l=It("#3e5a4a"),c=It("#2e4238"),f=Io.el-.3;this.track(t,e,f,s,It("#4a3a2c"));for(const h of[-Ei,Ei])for(const u of[-.85,.85])r(h+u-.06,f-1,-a,h+u+.06,f,a,l);if(r(-.6,f-.08,-a,.6,f,a,c),!i)for(const h of[-1,1])r(h*3.3-.05,f,-a,h*3.3+.05,f+.9,a,l);if((e%10+10)%10<t&&n>9){for(const u of[-1,1])this.ibeam(s,u*3.9,0,0,f-1,l,.42),r(u*3.9-.35,0,0-.35,u*3.9+.35,.25,0+.35,c);r(-4.2,f-1.45,0-.25,4.2,f-1,0+.25,l);for(const u of[-1,1])r(u*3.9-.06-(u>0?.6:0),f-2.2,0-.06,u*3.9+.06+(u<0?.6:0),f-2.05,0+.06,l)}return s}elStation(t,e,n,i,s){const r=this.viaduct(t,n.s+e,s,!0),a=(h,u,p,m,x,g,v,M=!1)=>r.push({x0:Math.min(h,m),y0:u,z0:p,x1:Math.max(h,m),y1:x,z1:g,c:v,k:0,ref:0,out:63,ghost:M}),l=t/2,c=pn.el,f=It("#3e5a4a"),d=It("#7a6a58");for(const h of[-1,1]){const u=[];for(const p of[-1,1]){const m=p>0?14.4:-19.3,x=p>0?19.3:-14.4;u.push([Math.min(h*4.85,h*6.35),m-e,Math.max(h*4.85,h*6.35),x-e])}for(const[p,m,x,g]of Xc([Math.min(h*Zi,h*6.3),-l,Math.max(h*Zi,h*6.3),l],u))a(p,c-.35,m,x,c,g,d);a(h*Zi,c,-l,h*(Zi+.6),c+.01,l,It("#e3b821"),!0);for(const[,p,,m]of Xc([h*6.2,-l,h*6.3,l],u.map(x=>[Math.min(x[0],x[2])-.2,x[1],Math.max(x[0],x[2])+.2,x[3]])))a(h*6.2,c,p,h*6.3,c+1.1,m,f);a(h*6,c-1,-l,h*6.3,c-.35,l,f);for(let p=-l;p<l;p+=.5){const m=e+p;Math.abs((m%10+10)%10-5)<.25&&s>9&&this.ibeam(r,h*6.15,p,0,c-1,f,.3),Math.abs((m%6+6)%6-3)<.25&&a(h*5.55,c,p-.07,h*5.7,c+2.9,p+.07,f),Math.abs((m%12+12)%12-6)<.25&&Math.abs(m)<10&&a(h*5.1,c,p-.9,h*5.5,c+.45,p+.9,It("#6a4a30"))}a(h*3.6,c+2.9,-l,h*6.6,c+3.05,l,It("#5a6a62")),a(h*3.55,c+2.75,-l,h*3.65,c+2.95,l,f)}return r}elLamps(t,e){const n=[];for(const i of[-1,1])for(let s=-t/2+1;s<t/2;s+=4)Math.abs(e+s)<Ln-1&&n.push({x0:Math.min(i*4.6,i*4.9),y0:pn.el+2.75,z0:s,x1:Math.max(i*4.6,i*4.9),y1:pn.el+2.85,z1:s+.6,c:It("#fff2d0"),k:0,ref:0,out:0});return n}elStair(t,e,n,i,s){const r=i*12.2,a=i<0,l=n*5.6*(a?-1:1),c=[],f=(w,E,_,b,C,A,I,N=!1)=>c.push({x0:Math.min(w,b),y0:E,z0:Math.min(_,A),x1:Math.max(w,b),y1:C,z1:Math.max(_,A),c:I,k:0,ref:0,out:63,ghost:N}),d=pn.el,h=42,u=d/h,p=.3,m=6.8,x=m-h*p,g=It("#3e5a4a"),v=It("#6c6a66");for(let w=0;w<h;w++)f(l-.65,d-(w+1)*u-.08+u,m-(w+1)*p,l+.65,d-w*u,m-w*p,v);for(const w of[-1,1])for(let E=0;E<h;E+=3)f(l+w*.7-.04,d-(E+3)*u,m-(E+3)*p,l+w*.7+.04,d-E*u+1,m-E*p,g);for(const w of[m-4.5,m-9])for(const E of[-1,1])f(l+E*.6-.07,0,w-.07,l+E*.6+.07,d-(m-w)/p*u-.1,w+.07,g);if(a)for(const w of c){const E=-w.z1,_=-w.z0;w.z0=E,w.z1=_;const b=-w.x1,C=-w.x0;w.x0=b,w.x1=C}const M=s(e.s+r,c,[],null);e.pieces.push(M);const y=M.O.clone().addScaledVector(M.X,a?-l:l).addScaledVector(M.Z,a?-x:x);this.keepClear.push({c:y.setLength(pt),r:3});const S=M.O.clone().addScaledVector(M.X,a?-l:l).setLength(pt);this.keepClear.push({c:S,r:4})}signs(t,e,n,i,s){let r=t.signRow;if(r===void 0){r=this.signRows++,t.signRow=r;const f=this.signCtx,d=r*64;f.fillStyle="#16181b",f.fillRect(0,d,1024,64),f.fillStyle="#f4f2ec",f.font='600 40px "Helvetica Neue", Helvetica, Arial, sans-serif',f.textBaseline="middle",f.fillText(t.name,92,d+33),f.fillStyle="#"+t.line.color.getHexString(),f.beginPath(),f.arc(46,d+32,24,0,Math.PI*2),f.fill(),f.fillStyle="#fff",f.font='700 32px "Helvetica Neue", Helvetica, Arial, sans-serif',f.textAlign="center",f.fillText(t.line.name,46,d+34),f.textAlign="left"}const a=[],l=1-(r*64+64)/2048,c=1-r*64/2048;for(let f=-e/2;f<e/2;f+=.5){const d=n+f;if(!(Math.abs((d%10+10)%10-5)>=.25||Math.abs(d)>Ln-3))for(const h of[-1,1]){const u=new Hn(3.2,.2),p=u.attributes.uv;for(let m=0;m<p.count;m++)p.setXY(m,p.getX(m)*(420/1024)*1.15,l+p.getY(m)*(c-l));u.scale(1,1.6,1),u.rotateY(h>0?-Math.PI/2:Math.PI/2),i?u.translate(h*(Ki-.03),pn.subway+1.75,f):u.translate(h*3.62,pn.el+2.55,f),u.applyMatrix4(s),a.push(u)}}return a}addTrain(t,e,n){const i={line:t,dir:e,s:n.s+e*md/2,v:0,next:n.i,state:"dwell",t:4+Math.random()*6,doors:1,cars:[],peopled:!1,atStation:n};for(let s=0;s<Fa;s++){const r={p:new R,up:new R,fwd:new R,on:!0,frame:new kM(t.kind),train:i,i:s,ss:0,v:0,vel:new R,model:"sedan"};i.cars.push(r)}t.trains.push(i),this.place(i)}stopS(t){return t.line.stations[t.next].s+t.dir*md/2}place(t){const e=t.line;for(const n of t.cars){const i=t.s-t.dir*(n.i*(ka+ju)+ka/2);n.ss=i,e.ring.at(i,qo,ro);const s=tp.crossVectors(ro,qo).normalize();n.up.copy(qo),n.fwd.copy(ro).multiplyScalar(t.dir),n.p.copy(qo).multiplyScalar(pt+pn[e.kind]).addScaledVector(s,Ei*t.dir),n.vel.copy(n.fwd).multiplyScalar(t.v),n.v=t.v,n.frame.set(n.p,n.up,n.fwd,t.doors,t.dir)}}update(t,e){for(const n of this.lines)for(const i of n.trains){const s=[];for(const a of i.cars){const l=a.frame.local(e.pos,new R);a.frame.inside(l)&&s.push({c:a,l})}const r=s.length?s[0].c.frame.quat():null;if(i.state==="dwell")i.t-=t,i.doors=Fe.clamp(i.doors+(i.t>1.6?1:-1)*t*1.1,0,1),i.t<=0&&i.doors<=0&&(i.atStation&&this.onDepart(i,i.atStation),i.state="run",i.atStation=null,i.next=(i.next+i.dir+n.stations.length)%n.stations.length);else{let a=(this.stopS(i)-i.s)*i.dir;a=(a%n.ring.len+n.ring.len)%n.ring.len;const l=n.kind==="subway"?17:15,c=Math.min(l,Math.sqrt(2*1.1*Math.max(0,a)));i.v+=Fe.clamp(c-i.v,-1.6*t,1.2*t);const f=Math.min(a,i.v*t);i.s+=i.dir*f,a-f<.02&&(i.s=this.stopS(i),i.v=0,i.state="dwell",i.t=9,i.atStation=n.stations[i.next],this.onArrive(i,i.atStation))}this.place(i);for(const a of s){a.c.frame.world(a.l,e.pos);const l=a.c.frame.quat();e.q.premultiply(l.multiply(r.clone().invert()));break}}this.drawCars()}framesNear(t,e=[]){e.length=0;for(const n of this.lines){for(const i of n.pieces)i.O.distanceToSquared(t)<15*15&&e.push(i);for(const i of n.stations)for(const s of i.pieces)s.O.distanceToSquared(t)<15*15&&e.push(s);for(const i of n.trains)for(const s of i.cars)s.p.distanceToSquared(t)<12*12&&e.push(s.frame)}return e}under(t){const e=t.length();if(e>pt+1.3||e<pt-9)return!1;const n=this.lines[0],i=new R;for(const s of n.pieces)if(s.void&&s.O.distanceToSquared(t)<12*12&&(s.local(t,i),vd(i,s.void)))return!0;for(const s of n.stations)for(const r of s.pieces)if(r.void&&r.O.distanceToSquared(t)<14*14&&(r.local(t,i),vd(i,r.void)))return!0;return!1}stationOf(t){for(const e of this.lines)for(const n of e.stations)for(const i of n.pieces){if(i.O.distanceToSquared(t)>30*30)continue;const s=i.local(t,new R),r=e.kind==="subway"?pn.subway-1.5:pn.el-.5,a=e.kind==="subway"?-.6:pn.el+3;if(Math.abs(s.x)<7&&s.y>r&&s.y<a&&Math.abs(s.z)<6)return n}return null}carOf(t){const e=new R;for(const n of this.lines)for(const i of n.trains)for(const s of i.cars)if(!(s.p.distanceToSquared(t)>64)&&(s.frame.local(t,e),s.frame.inside(e)))return s;return null}nextName(t){return t.line.stations[t.state==="dwell"?(t.next+t.dir+t.line.stations.length)%t.line.stations.length:t.next].name}makeCars(){for(const t of["subway","el"]){const e=zM(t,this.lines.find(l=>l.kind===t).color),n=this.lines.filter(l=>l.kind===t).reduce((l,c)=>l+c.trains.length*Fa,0),i=new ge(e.body,Ie(new Me({vertexColors:!0}),{interior:"attr"}),n),s=new ge(e.glass,Ie(new Me({color:"#a9c4d0",transparent:!0,opacity:.28,depthWrite:!1,side:En})),n),r=new ge(e.lamps,new wn({vertexColors:!0}),n),a=new ge(new ce(1,1,1),Ie(new Me({color:t==="subway"?"#b8bcc2":"#7a2a26"}),{interior:!0,ambient:.8}),n*12);for(const l of[i,s,r,a])l.frustumCulled=!1,this.group.add(l);i.castShadow=!0,i.receiveShadow=!0,a.castShadow=!0,s.renderOrder=2,this.carMeshes[t]={body:i,glass:s,lamps:r,doors:a}}}m4=new Kt;dm=new Kt;drawCars(){for(const t of["subway","el"]){const e=this.carMeshes[t];let n=0,i=0;for(const s of this.lines)if(s.kind===t)for(const r of s.trains)for(const a of r.cars){const l=a.frame;this.m4.makeBasis(l.X,l.Y,l.Z).setPosition(l.O),e.body.setMatrixAt(n,this.m4),e.glass.setMatrixAt(n,this.m4),e.lamps.setMatrixAt(n,this.m4),n++;for(const c of[-1,1])for(const f of[-4,0,4])for(const d of[-1,1]){const h=c===l.doorSide?r.doors:0,u=f+d*(.33+h*.6);this.dm.compose(ep.set(c*1.4,1,u),UM.identity(),NM.set(.05,2,.64)),e.doors.setMatrixAt(i++,this.m4.clone().multiply(this.dm))}}for(const s of[e.body,e.glass,e.lamps])s.count=n,s.instanceMatrix.needsUpdate=!0;e.doors.count=i,e.doors.instanceMatrix.needsUpdate=!0}}cars(){const t=[];for(const e of this.lines)for(const n of e.trains)t.push(...n.cars);return t}clearOf(t){for(const e of this.keepClear)if(e.c.distanceTo(t)<e.r)return!1;return!0}}const UM=new Ee,NM=new R;function vd(o,t){return o.x>t[0]&&o.x<t[3]&&o.y>t[1]&&o.y<t[4]&&o.z>t[2]&&o.z<t[5]}function Xc(o,t){const e=[o[0],o[2]];for(const i of t)i[0]>o[0]&&i[0]<o[2]&&e.push(i[0]),i[2]>o[0]&&i[2]<o[2]&&e.push(i[2]);e.sort((i,s)=>i-s);const n=[];for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1];if(r-s<1e-4)continue;const a=(s+r)/2,l=t.filter(f=>a>f[0]&&a<f[2]).map(f=>[Math.max(f[1],o[1]),Math.min(f[3],o[3])]).filter(f=>f[1]>f[0]).sort((f,d)=>f[0]-d[0]);let c=o[1];for(const[f,d]of l)f>c&&n.push([s,c,r,f]),c=Math.max(c,d);c<o[3]&&n.push([s,c,r,o[3]])}return n}const ne=1.4,en=2.45,jt=ka/2,za=[-4,0,4],io=.65;class kM{O=new R;X=new R;Y=new R;Z=new R;doors=0;doorSide=1;fixed;door;constructor(t){const e=[],n=(i,s,r,a,l,c)=>e.push(i,s,r,a,l,c,0,0);n(-ne,-1,-jt,ne,0,jt),n(-ne,en,-jt,ne,en+.3,jt),n(-ne,0,-jt-.05,ne,en,-jt+.05),n(-ne,0,jt-.05,ne,en,jt+.05);for(const i of[-1,1]){let s=-jt;for(const r of za)n(Math.min(i*ne,i*(ne-.08)),0,s,Math.max(i*ne,i*(ne-.08)),en,r-io),s=r+io;n(Math.min(i*ne,i*(ne-.08)),0,s,Math.max(i*ne,i*(ne-.08)),en,jt),n(Math.min(i*ne,i*(ne-.08)),2.05,-jt,Math.max(i*ne,i*(ne-.08)),en,jt);for(const[r,a]of[[-5.85,-4.7],[-3.3,-.7],[.7,3.3],[4.7,5.85]])n(Math.min(i*1,i*(ne-.08)),0,r,Math.max(i*1,i*(ne-.08)),.45,a)}this.fixed=new Float32Array(e),this.door=new Float32Array(2*3*8)}set(t,e,n,i,s){this.O.copy(t),this.Y.copy(e),this.Z.copy(n),this.X.crossVectors(e,n).normalize(),this.doors=i,this.doorSide=-1;let r=0;for(const a of[-1,1])for(const l of za){const c=a!==this.doorSide||i<.6;this.door.set(c?[Math.min(a*ne,a*(ne-.08)),0,l-io,Math.max(a*ne,a*(ne-.08)),2.05,l+io,0,0]:[0,0,0,0,0,0,0,0],r),r+=8}}forBoxes(t,e,n){for(const i of[this.fixed,this.door])for(let s=0;s<i.length;s+=8)i[s+3]>i[s]&&i[s+4]>t&&i[s+1]<e&&n(i,s)}local(t,e){const n=FM.copy(t).sub(this.O);return e.set(n.dot(this.X),n.dot(this.Y),n.dot(this.Z))}world(t,e){return e.copy(this.O).addScaledVector(this.X,t.x).addScaledVector(this.Y,t.y).addScaledVector(this.Z,t.z)}inside(t){return Math.abs(t.x)<ne-.05&&t.y>-.35&&t.y<en&&Math.abs(t.z)<jt-.05}quat(){return new Ee().setFromRotationMatrix(new Kt().makeBasis(this.X,this.Y,this.Z))}}const FM=new R;function zM(o,t){const e=[],n=[],i=[],s=It(o==="subway"?"#c9cdd2":"#8a2e2a"),r=It("#e6e0d2"),a=(c,f,d,h,u,p,m,x=0,g)=>e.push({x0:Math.min(c,h),y0:f,z0:Math.min(d,p),x1:Math.max(c,h),y1:u,z1:Math.max(d,p),c:m,cIn:g,k:0,ref:0,out:x});a(-1.35,-.95,-jt+.2,1.35,0,jt-.2,It("#3a3c40"),63);for(const c of[-4.3,4.3]){a(-1.15,-1.05,c-1.2,1.15,-.55,c+1.2,It("#1c1d20"),63);for(const f of[-1,1])for(const d of[-.8,.8])a(f*.78-.08,-1.05,c+d-.42,f*.78+.08,-.25,c+d+.42,It("#2a2b2e"),63)}a(-ne+.05,-.1,-jt,ne-.05,0,jt,It("#8a8780"),0);const l=[[-5.85,-4.7],[-3.3,-.7],[.7,3.3],[4.7,5.85]];for(const c of[-1,1]){const f=c*ne,d=c*(ne-.07),h=c>0?1:2;for(const[p,m]of l)a(f,0,p,d,.95,m,s,h,r),a(f,1.85,p,d,2.05,m,s,h,r),n.push({x0:Math.min(f,d)+.02,y0:.95,z0:p,x1:Math.max(f,d)-.02,y1:1.85,z1:m,c:It("#a9c4d0"),k:0,ref:0,out:0});for(const p of za)for(const m of[-1,1]){const x=p+m*io,g=p+m*(io+.05);a(f,0,x,d,2.05,g,s,h,r)}for(const[p,m]of[[-jt,-5.85],[5.85,jt]])a(f,0,p,d,2.05,m,s,h,r);a(f,2.05,-jt,d,en,jt,s,h,r),a(c*(ne+.01),2.1,-jt,c*(ne-.01),2.25,jt,t,h),a(c*(ne-.07),2.08,-jt+.3,c*(ne-.09),2.38,jt-.3,It("#d9c9a6"));const u=It(o==="subway"?"#e0912a":"#2f5f9a");for(const[p,m]of l)a(c*1,.38,p+.05,c*(ne-.08),.45,m-.05,u),a(c*1,0,p+.1,c*1.04,.38,m-.1,It("#6a6a6a")),a(c*(ne-.16),.45,p+.05,c*(ne-.08),.95,m-.05,u);for(const p of za)for(const m of[-1,1])a(c*.62-.025,0,p+m*.75-.025,c*.62+.025,en,p+m*.75+.025,It("#d4d8dc"));a(c*.62-.02,2,-jt+.3,c*.62+.02,2.04,jt-.3,It("#d4d8dc"))}a(-ne-.02,en,-jt,ne+.02,en+.14,jt,s,4,It("#efece4"));for(const c of[-3.5,3.5])a(-.8,en+.14,c-1.1,.8,en+.45,c+1.1,It("#9ea2a6"),63);for(const c of[-1,1]){const f=c*jt,d=c*(jt-.08);a(-ne,0,f,-.45,en,d,s,c>0?16:32,r),a(.45,0,f,ne,en,d,s,c>0?16:32,r),a(-.45,1.95,f,.45,en,d,s,c>0?16:32,r),a(-.45,0,f,.45,1.95,d,It("#6e6a64"),c>0?16:32),a(.7,1.85,c*(jt+.02),1.05,2.2,c*(jt+.04),t,63),i.push({x0:-1.1,y0:.5,z0:Math.min(c*jt,c*(jt+.05)),x1:-.85,y1:.7,z1:Math.max(c*jt,c*(jt+.05)),c:c>0?It("#fff4d6"):It("#ff3020"),k:0,ref:0,out:0}),i.push({x0:.85,y0:.5,z0:Math.min(c*jt,c*(jt+.05)),x1:1.1,y1:.7,z1:Math.max(c*jt,c*(jt+.05)),c:c>0?It("#fff4d6"):It("#ff3020"),k:0,ref:0,out:0})}for(const c of[-1,1])i.push({x0:Math.min(c*.35,c*.55),y0:en-.05,z0:-jt+.5,x1:Math.max(c*.35,c*.55),y1:en-.01,z1:jt-.5,c:It("#fffaf0"),k:0,ref:0,out:0});return{body:ki(e),glass:ki(n),lamps:ki(i)}}const OM=["Sunset","Bumblebee","Zebra","Rainbow","Midnight","Peppermint","Lemon","Ocean","Flamingo","Tangerine","Mint","Grape","Cherry","Lime","Sky","Tiger","Polka","Checkers","Candy Cane","Watermelon","Blueberry","Pumpkin","Lavender","Coral","Snowflake","Ember","Moss","Gold","Silver","Jade","Plum","Desert","Storm","Rose","Teal","Cocoa","Banana","Bubblegum","Galaxy","Lightning"],_d=[["#ff7a3d","#ffd24a"],["#ffd21a","#1c1c1c"],["#ffffff","#141414"],["#ff4a6a","#3fb0ff"],["#141c3a","#6a7ad8"],["#ffffff","#e8323a"],["#fff07a","#ffffff"],["#1f6fb0","#7fd8e8"],["#ff7ab8","#ffd0e4"],["#ff8a1a","#ffc87a"],["#7fe0b0","#ffffff"],["#7a3aa8","#c89af0"],["#c8102e","#ff8a9a"],["#8ad61a","#2a6a1a"],["#8ad0ff","#ffffff"],["#ff8a1a","#141414"],["#ff4a6a","#ffffff"],["#141414","#f2f2f2"],["#e8323a","#ffffff"],["#3ab84a","#ff5a6a"],["#3a4ad8","#9ab0ff"],["#ff7a1a","#3a2a1a"],["#b89af0","#f2eaff"],["#ff7a6a","#ffd8c8"],["#e8f4ff","#7ab0e8"],["#ff4a1a","#ffb02e"],["#4a6a2a","#9ab86a"],["#d8a832","#fff0b0"],["#b8c0c8","#ffffff"],["#1a8a6a","#7ae0c0"],["#5a1a4a","#c86aa8"],["#d8b07a","#fff0d0"],["#3a4250","#c8d0dc"],["#e85a8a","#ffd0e0"],["#1aa8a8","#b0f0f0"],["#6a3a1a","#d8a878"],["#ffe34a","#7a5a1a"],["#ff8ad8","#8ad8ff"],["#1a1040","#c8a8ff"],["#ffe800","#2a2a6a"]],Md=["stripes","chevrons","halves","dots","rays"],Qa=OM.map((o,t)=>({name:o,a:_d[t][0],b:_d[t][1],pattern:Md[t%Md.length]})),qc=new Map;function BM(o){if(qc.has(o))return qc.get(o);const t=Qa[o],e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");if(n.fillStyle=t.a,n.fillRect(0,0,256,256),n.fillStyle=t.b,t.pattern==="stripes")for(let s=0;s<256;s+=64)n.fillRect(s,0,32,256);else if(t.pattern==="halves")n.fillRect(128,0,128,256);else if(t.pattern==="dots")for(let s=16;s<256;s+=48)for(let r=16;r<256;r+=48)n.beginPath(),n.arc(r+(s%96?24:0),s,12,0,Math.PI*2),n.fill();else if(t.pattern==="chevrons")for(let s=-64;s<256;s+=64)n.beginPath(),n.moveTo(0,s),n.lineTo(128,s+64),n.lineTo(256,s),n.lineTo(256,s+28),n.lineTo(128,s+92),n.lineTo(0,s+28),n.fill();else for(let s=0;s<8;s++)n.beginPath(),n.moveTo(128,0),n.lineTo(s*36-10,256),n.lineTo(s*36+8,256),n.fill();const i=new po(e);return i.colorSpace=an,qc.set(o,i),i}function np(o,t=9.6){const e=new Be,n=t/2,i=3.4,s=new Ce,r=new Float32Array([0,.25,-i*.62,-n,-.12,i*.42,0,.18,i*.18,0,.25,-i*.62,0,.18,i*.18,n,-.12,i*.42]),a=new Float32Array([.5,0,0,1,.5,.75,.5,0,.5,.75,1,1]);s.setAttribute("position",new De(r,3)),s.setAttribute("uv",new De(a,2)),s.computeVertexNormals();const l=new ie(s,Ie(new Me({map:BM(o),side:En}),{ambient:1.3}));l.castShadow=!0,e.add(l);const c=(d,h,u=.03)=>{const p=new ie(new Ye(u,u,d.distanceTo(h),6),Ie(new Me({color:"#d8dce2"}),{ambient:1.3}));p.position.copy(d).add(h).multiplyScalar(.5),p.quaternion.setFromUnitVectors(new R(0,1,0),h.clone().sub(d).normalize()),e.add(p)},f=(d,h,u)=>new R(d,h,u);return c(f(0,.22,-i*.62),f(0,.15,i*.3)),c(f(-n*.55,.05,.4),f(n*.55,.05,.4)),c(f(0,.15,-.1),f(-.75,-1.25,-.8),.011),c(f(0,.15,-.1),f(.75,-1.25,-.8),.011),c(f(-.8,-1.25,-.8),f(.8,-1.25,-.8),.016),e}class VM{which=-1;open=!1;roll=0;group=new Be;wing=null;shownFor=-2;update(t,e){this.which!==this.shownFor&&(this.wing&&this.group.remove(this.wing),this.wing=this.which>=0?np(this.which):null,this.wing&&this.group.add(this.wing),this.shownFor=this.which),this.group.visible=this.open&&!!this.wing,this.group.visible&&(this.group.position.copy(t).addScaledVector(GM.set(0,1,0).applyQuaternion(e),.95),this.group.quaternion.copy(e).multiply(WM.setFromAxisAngle(HM.set(0,0,1),this.roll*1.2)))}}const GM=new R,HM=new R,WM=new Ee,ip="smallworld.found.v1";function XM(){try{const o=JSON.parse(localStorage.getItem(ip)??"");if(o&&Array.isArray(o.found))return o}catch{}return{found:[],weapons:["glob"],glider:-1}}function jl(o){try{localStorage.setItem(ip,JSON.stringify(o))}catch{}}class qM{items=[];group=new Be;saved=XM();halo;t=0;constructor(t,e,n,i=()=>!0){const s=pi(4040),r=A=>{for(let I=A.length-1;I>0;I--){const N=Math.floor(s()*(I+1));[A[I],A[N]]=[A[N],A[I]]}return A},a=[],l=(A,I,N,F)=>t.world(A,new R(I,N,F)),c=(A,I=.9)=>A.setLength(pt+I),f=r([...t.buildings]);let d=0;for(const A of f){if(d>=12)break;if(A.roof==="gable"||A.floors<3)continue;const I=A.tiers[A.tiers.length-1],N=A.kind==="row"?I.w/2-1.2:-I.w/2+1.4;a.push({p:l(A,N,A.lift+A.height+.9,-I.d/2+1.4),up:A.Y.clone(),where:`on the roof of a ${A.kind==="row"?"rowhouse":"tower"}, ${Math.round(A.height)} m up`,hard:A.height>40}),d++}d=0;for(const A of f){if(d>=4)break;if(A.tiers.length<2)continue;const I=A.tiers[0],N=A.tiers[1];a.push({p:l(A,0,A.lift+I.y1+.9,(I.d/2+N.d/2)/2),up:A.Y.clone(),where:"on a terrace where a tower steps in",hard:!0}),d++}let h=0,u=0,p=0;for(const A of f){if(h>=4&&u>=5&&p>=2)break;if(A.kind!=="office"&&A.kind!=="apartment"||A.floors<6)continue;const I=new pr(A),N=I.core;if(A.kind==="office"&&h<4){const F=2+Math.floor(s()*(A.floors-3));a.push({p:l(A,N.x1+1.2,A.lift+F*A.fh+.9,N.z1+1.3),up:A.Y.clone(),where:`on floor ${F} of an office tower, by the elevators`,hard:!0}),h++}else if(A.kind==="office"&&p<2)a.push({p:l(A,N.x1+1.2,A.lift+.9,N.z1+2.4),up:A.Y.clone(),where:"in an office lobby",hard:!1}),p++;else if(A.kind==="apartment"&&u<5&&I.corr){const F=2+Math.floor(s()*(A.floors-3));a.push({p:l(A,0,A.lift+F*A.fh+.9,(I.corr[0]+I.corr[1])/2),up:A.Y.clone(),where:`in a corridor on floor ${F} of an apartment building`,hard:!0}),u++}}d=0;for(const A of f){if(d>=6)break;A.kind==="house"&&(a.push({p:c(l(A,0,0,A.d/2+2.2)),up:new R,where:"in a front yard in the suburbs",hard:!1}),d++)}const m=t.blocks.filter(A=>A.district==="park");for(let A=0;A<3&&m.length;A++){const I=m[A%m.length],N=I.up.clone().multiplyScalar(pt).addScaledVector(I.X,(s()-.5)*(I.x1-I.x0)*.7).addScaledVector(I.Z,(s()-.5)*(I.z1-I.z0)*.7);a.push({p:c(N),up:new R,where:"in the park",hard:!1})}const x=e.lines.find(A=>A.kind==="subway"),g=e.lines.find(A=>A.kind==="el");for(let A=0;A<4;A++){const I=x.stations[(A*3+1)%x.stations.length],N=I.pieces[A%2?1:4];a.push({p:N.O.clone().addScaledVector(N.X,(A%2?1:-1)*5.7).addScaledVector(N.Y,pn.subway+.9),up:N.Y.clone(),where:`on the subway platform at ${I.name}`,hard:!1})}for(let A=0;A<3;A++){const I=g.stations[(A*4+2)%g.stations.length],N=I.pieces[A%2?2:3];a.push({p:N.O.clone().addScaledVector(N.X,(A%2?1:-1)*4.6).addScaledVector(N.Y,pn.el+.9),up:N.Y.clone(),where:`on the el platform at ${I.name}`,hard:!1})}for(let A=0;A<2;A++){const I=g.pieces[Math.floor(s()*g.pieces.length)];a.push({p:c(I.O.clone().addScaledVector(I.X,(A?1:-1)*5)),up:new R,where:"on the sidewalk under the el",hard:!1})}d=0;for(const A of f){if(d>=4)break;A.water&&(a.push({p:l(A,A.water[0],A.lift+A.height+7,A.water[1]),up:A.Y.clone(),where:"on top of a water tower",hard:!0}),d++)}const v=t.props.filter(A=>A.kind==="spire");for(let A=0;A<2&&v.length;A++){const I=v[Math.floor(s()*v.length)];a.push({p:I.p.clone().addScaledVector(I.up,I.s+1.2),up:I.up.clone(),where:"at the very tip of a spire",hard:!0})}for(let A=0;A<4;A++){const I=t.edges[Math.floor(s()*t.edges.length)],N=t.at(t.nodes[I.a].p,t.nodes[I.b].p,.3+s()*.4,(s()<.5?-1:1)*ss,new R);if(!e.clearOf(N)||!i(N)){A--;continue}a.push({p:c(N),up:new R,where:"on a sidewalk",hard:!1})}n.stops.length&&a.push({p:n.shelterTop(Math.floor(s()*n.stops.length)).addScaledVector(new R,0),up:new R,where:"on the roof of a bus shelter",hard:!0});for(const A of a)A.up.lengthSq()<.5&&A.up.copy(A.p).normalize();const M=r(a.filter(A=>!A.hard)),y=r(a.filter(A=>A.hard)),S=new Set;Ss.filter(A=>A.id!=="glob").forEach((A,I)=>{for(const[N,F]of[[0,M],[1,y]]){const V=F.find(q=>!S.has(q))??a.find(q=>!S.has(q));S.add(V),this.items.push({id:`w:${A.id}:${N}`,type:"weapon",weapon:A.id,p:V.p,up:V.up,where:V.where,group:null,taken:!1})}});const E=r(a.filter(A=>!S.has(A)));for(let A=0;A<Qa.length;A++){const I=E[A%E.length];this.items.push({id:`g:${A}`,type:"glider",glider:A,p:I.p.clone(),up:I.up,where:I.where,group:null,taken:!1})}for(const A of this.items)this.saved.found.includes(A.id)&&(A.taken=!0);const _=document.createElement("canvas");_.width=_.height=64;const b=_.getContext("2d"),C=b.createRadialGradient(32,32,0,32,32,32);C.addColorStop(0,"rgba(255,250,220,0.9)"),C.addColorStop(.4,"rgba(255,230,150,0.35)"),C.addColorStop(1,"rgba(255,220,120,0)"),b.fillStyle=C,b.fillRect(0,0,64,64),this.halo=new po(_)}get gliderCount(){return this.items.filter(t=>t.type==="glider"&&t.taken).length}update(t,e,n,i){this.t+=t;for(const s of this.items){if(s.taken){s.group&&(this.group.remove(s.group),s.group=null);continue}const r=s.p.distanceTo(n);if(r>140){s.group&&(s.group.visible=!1);continue}s.group||(s.group=this.make(s)),s.group.visible=!0;const a=s.group.userData.spin;a.rotation.y=this.t*.9,a.position.y=Math.sin(this.t*1.7+s.p.x)*.08,s.group.userData.halo.scale.setScalar(1.6+Math.sin(this.t*2.3+s.p.y)*.25),(s.p.distanceTo(e)<1.6||r<1.2)&&(s.taken=!0,this.saved.found.push(s.id),jl(this.saved),i(s))}}make(t){const e=new Be;e.position.copy(t.p),e.quaternion.setFromUnitVectors(new R(0,1,0),t.up);const n=new Be;if(e.add(n),t.type==="weapon"){const s=Qu.model(t.weapon);s.scale.setScalar(1.7),n.add(s),s.traverse(r=>{const a=r;if(a.isMesh&&!a.material.__sw){const l=Ie(a.material.clone(),{ambient:1.2});l.__sw=!0,a.material=l}})}else{const s=np(t.glider);s.scale.setScalar(.17),s.rotation.x=-.35,s.position.y=.15,n.add(s)}const i=new vh(new Xa({map:this.halo,blending:gi,depthWrite:!1,transparent:!0}));return e.add(i),e.userData={spin:n,halo:i},this.group.add(e),e}reset(){this.saved={found:[],weapons:["glob"],glider:-1},jl(this.saved);for(const t of this.items)t.taken=!1}}const hr=1.8,ci=7.8,Do=120;function sp(o,t,e,n,i,s,r){return o.at(o.nodes[t.a].p,o.nodes[t.b].p,Math.max(0,Math.min(1,e/t.len)),n*(hr+i),s,r),n<0&&r.negate(),s}function op(o,t=()=>!0){const e=[];for(const n of o.edges)if(n.id%3===0&&n.len>30&&n.district!=="suburb")for(const i of[1,-1]){const s=sp(o,n,n.len/2+i*3,i,ss-hr+.2,new R,new R);t(s)&&e.push({e:n.id,dir:i,s:n.len/2})}return e}function Th(o,t,e,n,i,s){const r=new R;return sp(o,o.edges[t.e],t.s+t.dir*3,t.dir,ss-hr+.2,e,r),i.copy(e).normalize(),s.crossVectors(r,i).normalize(),n.crossVectors(i,s).normalize(),e}const yd=["sedan","taxi","van","bus","police"],tn={sedan:4.4,taxi:4.6,van:5.2,bus:10.5,police:4.7},Jn={sedan:1.8,taxi:1.85,van:2,bus:2.5,police:1.9},xa={sedan:1.45,taxi:1.5,van:2.1,bus:3,police:1.55},Qs={sedan:1,taxi:1,van:1.4,bus:4,police:1.2},YM={sedan:{acc:8,vmax:24,turn:2},taxi:{acc:8,vmax:24,turn:2},van:{acc:6,vmax:20,turn:1.7},bus:{acc:3,vmax:14,turn:1.1},police:{acc:10,vmax:27,turn:2.2}},$M=["#c23b32","#2f5d8a","#e7e3d8","#2a2d31","#8a8f96","#3f7a4f","#d9a23a","#6b3f6e","#b8b2a8","#1f4a6b","#9c2f2f","#f0efe9"];class ZM{constructor(t,e,n,i=()=>!0,s){this.P=t,this.sig=e,this.B=n,this.clearOf=i;const r=Ie(new Me({color:16777215})),a=Ie(new Me({vertexColors:!0})),l=Ie(new Me({vertexColors:!0}),{fEmissive:"totalEmissiveRadiance += vColor.rgb * (0.4 + 2.4 * (1.0 - swDay(vSwPos)));"});for(const d of yd){const h=QM(d),u=new ge(h.body,r,Do),p=new ge(h.det,a,Do),m=new ge(h.lights,l,Do);for(const x of[u,p,m])x.count=0,x.frustumCulled=!1,x.castShadow=x!==m,x.receiveShadow=!0,this.group.add(x);this.meshes[d]={body:u,det:p,lights:m}}for(const d of[-1,1]){const h=new ce(.62,.16,.3).translate(d*.34,xa.police+.1,-.15),u=new ge(h,new wn({color:16777215,toneMapped:!1}),16);u.count=0,u.frustumCulled=!1,this.bar.push(u),this.group.add(u)}const c=new Hn(3.2,9).rotateX(-Math.PI/2).translate(0,.06,6.5),f=new Tn({uniforms:{uSun:{value:new R}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform vec3 uSun; varying vec2 vUv; varying vec3 vW; void main(){ float night = 1.0 - smoothstep(-0.16, 0.16, dot(normalize(vW), uSun)); float x = abs(vUv.x - 0.5) * 2.0; float a = (1.0 - vUv.y) * (1.0 - x * x) * vUv.y * 2.6 * night * 0.5; gl_FragColor = vec4(vec3(1.0, 0.92, 0.72) * a, 1.0); }",transparent:!0,depthWrite:!1,blending:gi,polygonOffset:!0,polygonOffsetFactor:-2});this.beams=new ge(c,f,Do),this.beams.count=0,this.beams.frustumCulled=!1,this.group.add(this.beams);for(let d=0;d<Do;d++)this.cars.push({n:d,on:!1,model:"sedan",mode:"lane",e:0,dir:1,s:0,v:0,vmax:9,turn:null,route:[],fare:!1,hold:0,served:-1,p:new R,fwd:new R,up:new R,vel:new R,yawV:0,ctl:{throttle:0,steer:0,hand:!1,boost:!1},stuck:0,back:0,way:[],wayT:0,sees:!1,honk:0,stopped:0,blocked:0,off:0,offTo:0,glued:0,color:new bt,out:0});for(const d of t.nodes)this.adj.push(d.edges.map(h=>{const u=t.edges[h];return[h,u.a===d.id?u.b:u.a]}));this.stops=s??op(t,this.clearOf),this.makeShelters()}cars=[];group=new Be;stops=[];meshes={};beams;bar=[];rnd=pi(99);spawnT=0;nearEdges=[];nearAt=new R(1e9,0,0);adj=[];clock=0;onHonk=()=>{};onHit=()=>{};onCrash=()=>{};onArrive=()=>{};setSun(t){this.beams.material.uniforms.uSun.value.copy(t)}lane(t,e,n,i,s,r){const a=this.P.nodes[t.a].p,l=this.P.nodes[t.b].p;return this.P.at(a,l,Math.max(0,Math.min(1,e/t.len)),n*(hr+i),s,r),n<0&&r.negate(),s}refreshNear(t){if(!(this.nearAt.distanceTo(t)<25)){this.nearAt.copy(t),this.nearEdges=[];for(const e of this.P.edges)this.P.nodes[e.a].p.clone().add(this.P.nodes[e.b].p).normalize().multiplyScalar(pt).distanceTo(t)<140+e.len/2&&this.nearEdges.push(e.id)}}fresh(t){t.on=!0,t.mode="lane",t.turn=null,t.route=[],t.fare=!1,t.hold=0,t.served=-1,t.honk=0,t.stopped=0,t.blocked=0,t.off=0,t.offTo=0,t.glued=0,t.yawV=0,t.vel.set(0,0,0),t.ctl.throttle=0,t.ctl.steer=0,t.ctl.hand=!1,t.ctl.boost=!1,t.stuck=0,t.back=0,t.way=[],t.wayT=0,t.sees=!1,t.out=0}spawn(t,e,n,i){const s=this.cars.find(r=>!r.on);if(!s||!this.nearEdges.length)return null;for(let r=0;r<14;r++){const a=this.P.edges[this.nearEdges[Math.floor(this.rnd()*this.nearEdges.length)]],l=this.rnd()<.5?1:-1,c=10+this.rnd()*Math.max(.1,a.len-20),f=this.lane(a,c,l,0,KM,Ti),d=f.distanceTo(t);if(d<e||d>n||this.cars.some(u=>u.on&&u.p.distanceTo(f)<9))continue;const h=this.rnd();return this.fresh(s),s.model=i??(a.district==="suburb"?h<.7?"sedan":"van":h<.34?"taxi":h<.82?"sedan":h<.93?"van":"bus"),s.color.set(s.model==="taxi"?"#f2c230":s.model==="bus"?Xt(this.rnd,["#2d6cb5","#e0e2e4"]):s.model==="police"?"#f4f4f2":Xt(this.rnd,$M)),s.e=a.id,s.dir=l,s.s=c,s.v=4,s.vmax=s.model==="bus"?7:8+this.rnd()*4,s.p.copy(f),s.fwd.copy(Ti),s.up.copy(f).normalize(),s.vel.copy(Ti).multiplyScalar(s.v),s}return null}spawnPolice(t){const e=this.spawn(t,85,135,"police");return e?(e.mode="police",e.vel.copy(e.fwd).multiplyScalar(12),e):null}free(t){t.mode==="lane"&&(t.mode="free",t.vel.copy(t.fwd).multiplyScalar(t.v),t.turn=null,t.fare=!1)}push(t,e){if(t.mode==="lane"&&e.length()<2){t.honk=0,this.onHonk(t);return}t.mode==="lane"&&this.free(t);const n=ms.copy(e).addScaledVector(t.up,-e.dot(t.up));t.vel.addScaledVector(n,1/Qs[t.model]),t.yawV+=(this.rnd()-.5)*n.length()*.3/Qs[t.model]}knock(t,e){t.mode==="lane"&&this.free(t);const n=ms.copy(e).addScaledVector(t.up,-e.dot(t.up));n.lengthSq()<1e-6&&n.crossVectors(t.up,t.fwd),n.normalize(),t.vel.addScaledVector(n,7/Qs[t.model]),t.yawV+=(this.rnd()<.5?-1:1)*1.6/Qs[t.model],t.glued=120}nearestNode(t){const e=Sd.copy(t).normalize();let n=0,i=-2;for(const s of this.P.nodes){const r=s.p.dot(e);r>i&&(i=r,n=s.id)}return n}path(t,e){if(t===e)return[];const n=new Int32Array(this.P.nodes.length).fill(-1);n[t]=t;const i=[t];for(let r=0;r<i.length;r++){const a=i[r];if(a===e)break;for(const[,l]of this.adj[a])n[l]<0&&(n[l]=a,i.push(l))}if(n[e]<0)return[];const s=[];for(let r=e;r!==t;r=n[r])s.push(r);return s.reverse()}distTo=-1;dist=new Float32Array(0);distances(t){if(t===this.distTo)return this.dist;const e=this.P.nodes.length,n=new Float32Array(e).fill(1/0),i=new Uint8Array(e);n[t]=0;for(let s=0;s<e;s++){let r=-1,a=1/0;for(let l=0;l<e;l++)!i[l]&&n[l]<a&&(a=n[l],r=l);if(r<0)break;i[r]=1;for(const[l,c]of this.adj[r]){const f=a+this.P.edges[l].len;f<n[c]&&(n[c]=f)}}return this.distTo=t,this.dist=n,n}sendTo(t,e){const n=this.P.edges[t.e],i=t.dir>0?n.b:n.a;t.route=[i,...this.path(i,e)]}update(t,e,n,i,s){this.clock+=t;const r=e.pos.clone().setLength(pt);if(this.refreshNear(r),this.spawnT-=t,this.spawnT<=0){this.spawnT=.3;const c=this.P.districtAt(r.clone().normalize()).d,f=c==="downtown"?80:c==="midtown"?70:c==="rows"?50:c==="park"?45:28;let d=0;for(const u of this.cars)if(u.on){if(u.mode!=="you"&&u.mode!=="police"&&!u.fare&&u.p.distanceTo(r)>s&&u.glued<=0){u.on=!1;continue}if(u.mode==="police"&&u.p.distanceTo(r)>260){u.on=!1;continue}u.model!=="police"&&d++}const h=d<f*.5;for(let u=0;u<(h?30:2)&&d<f;u++,d++)this.spawn(r,h?12:70,110)}const a=new Map;for(const c of this.cars)if(c.on&&c.mode==="lane"&&!c.turn){const f=`${c.e}:${c.dir}`;(a.get(f)??a.set(f,[]).get(f)).push(c)}for(const c of a.values())c.sort((f,d)=>(f.s-d.s)*f.dir);const l=this.cars.filter(c=>c.on&&c.mode!=="lane");for(const c of this.cars)c.on&&(c.mode==="lane"?this.laneStep(c,t,a,l,e,!!n):(c.mode==="police"?this.chase(c,t,i):c.mode==="free"&&(c.ctl.throttle=0,c.ctl.steer=0,c.ctl.hand=c.vel.length()<3,c.ctl.boost=!1),this.integrate(c,t),this.walls(c)),c.glued=Math.max(0,c.glued-t),(!n||c!==n)&&this.knockYou(c,e,!!n));this.carsHit(),this.draw()}laneStep(t,e,n,i,s,r){t.off+=(t.offTo-t.off)*Math.min(1,e*1.5);let a=t.vmax;if(t.turn){const g=t.turn;if(g.t+=t.v*e/g.len,g.t>=1)t.e=g.e2,t.dir=g.dir2,t.s=t.dir>0?ci-1:this.P.edges[g.e2].len-ci+1,t.turn=null;else{const v=g.t,M=1-v;t.p.copy(g.a).multiplyScalar(M*M).addScaledVector(g.c,2*M*v).addScaledVector(g.b,v*v).setLength(pt),Ti.copy(g.c).sub(g.a).multiplyScalar(2*M).addScaledVector(JM.copy(g.b).sub(g.c),2*v),t.up.copy(t.p).normalize(),t.fwd.copy(Ti).addScaledVector(t.up,-Ti.dot(t.up)).normalize(),t.v+=(Math.min(a,6)-t.v)*Math.min(1,e*1.5),t.vel.copy(t.fwd).multiplyScalar(t.v);return}}const l=this.P.edges[t.e],c=t.dir>0?l.len-ci-t.s:t.s-ci,f=t.dir>0?l.b:l.a,d=this.sig.phase(f,l.fam);if(!(t.fare&&t.model==="taxi")&&(d==="r"||d==="y"&&c>5)&&(a=Math.min(a,Math.max(0,c-.5)*.9)),t.hold>0&&(t.hold-=e,a=0),t.model==="bus"&&t.served!==l.id){const g=this.stops.find(v=>v.e===l.id&&v.dir===t.dir);if(g){const v=(g.s-t.s)*t.dir;v>-.5&&v<18&&(a=Math.min(a,Math.max(0,v)*.7),v<.6&&t.v<.4&&(t.served=l.id,t.hold=t.fare?7:4.5,t.fare&&this.onArrive(t)))}}if(t.model==="taxi"&&t.fare&&!t.route.length){const g=l.len/2,v=(g-t.s)*t.dir;v<20&&(a=Math.min(a,Math.max(0,v)*.6)),v<1&&t.v<.4&&t.hold<=0&&(t.hold=1e9,this.onArrive(t))}const h=n.get(`${t.e}:${t.dir}`),u=h?h[h.indexOf(t)+1]:void 0;if(u){const g=Math.abs(u.s-t.s)-(tn[t.model]+tn[u.model])/2-2.5;t.fare&&t.model==="taxi"&&u.v<1&&g<6?(t.blocked+=e,t.blocked>.8&&(t.offTo=-2.9)):t.off>-1&&(t.blocked=0),t.off>-1.6&&(a=Math.min(a,Math.max(0,g)*.9))}const p=Ai.crossVectors(t.up,t.fwd);let m=null;for(const g of i){const v=ms.copy(g.p).sub(t.p),M=v.dot(t.fwd),y=Math.abs(v.dot(p));M>0&&M<18&&y<(Jn[t.model]+Jn[g.model])/2+.3&&(a=Math.min(a,Math.max(0,M-(tn[t.model]+tn[g.model])/2-1.5)*.9),m=g)}for(const g of i)g.mode==="police"&&g.p.distanceTo(t.p)<30&&(a=Math.min(a,3),t.offTo=Math.max(t.offTo,1.4));if(!r){const g=ms.copy(s.pos).sub(t.p),v=g.dot(t.fwd),M=Math.abs(g.dot(p));s.pos.length()-pt<2.5&&v>0&&v<14&&M<Jn[t.model]/2+.6&&(a=Math.min(a,Math.max(0,v-tn[t.model]/2-1.6)*1.2),m=m??t)}m&&t.v<.5&&t.hold<=0?(t.stopped+=e,t.stopped>.8&&t.honk<=0&&(this.onHonk(t),t.honk=2.5+this.rnd()*2),m!==t&&t.stopped>2.5&&m.vel.length()<1&&(t.offTo=-2.7)):m||(t.stopped=0,t.offTo<0&&(t.offTo=0)),t.honk-=e;const x=a<t.v?9:2.6;t.v+=Fe.clamp(a-t.v,-x*e,x*e),t.s+=t.dir*t.v*e,(t.dir>0?l.len-ci-t.s:t.s-ci)<=0?this.turnAt(t,l,f):this.place(t),t.vel.copy(t.fwd).multiplyScalar(t.v)}turnAt(t,e,n){const i=this.P.nodes[n];t.route.length&&t.route[0]===n&&t.route.shift();let s=-1;if(t.route.length){const h=t.route[0],u=this.adj[n].find(([,p])=>p===h);u&&(s=u[0])}if(s<0){const h=i.edges.filter(u=>u!==e.id);s=h.length?h[Math.floor(this.rnd()*h.length)]:e.id}const r=this.P.edges[s],a=r.a===n?1:-1,l=this.lane(e,t.dir>0?e.len-ci:ci,t.dir,t.off,new R,Ti).clone(),c=this.lane(r,a>0?ci-1:r.len-ci+1,a,0,new R,Ti).clone(),f=i.p.clone().multiplyScalar(pt),d=l.clone().add(c).multiplyScalar(.5).lerp(f,.45);t.turn={a:l,c:d,b:c,t:0,len:l.distanceTo(d)+d.distanceTo(c),e2:r.id,dir2:a},t.off=0,t.offTo=0}place(t){const e=this.P.edges[t.e];this.lane(e,t.s,t.dir,t.off,t.p,t.fwd),t.up.copy(t.p).normalize()}integrate(t,e){const n=t.up,i=YM[t.model],s=t.ctl,r=Ai.crossVectors(n,t.fwd).normalize();let a=t.vel.dot(t.fwd),l=t.vel.dot(r);const c=t.glued>0,f=c?0:s.throttle;f>0?a+=(a<-.5?16:i.acc*(s.boost?1.6:1)*f)*e:f<0?a+=(a>.5?-16:-5*-f)*e:a-=Math.sign(a)*Math.min(Math.abs(a),(.8+Math.abs(a)*.08)*e),(s.hand||c)&&(a-=Math.sign(a)*Math.min(Math.abs(a),7*e)),a=Fe.clamp(a,-8,i.vmax*(s.boost?1.35:1)),l*=Math.exp(-(s.hand?1.4:c?3:8)*e);const d=c?0:s.steer*i.turn*Fe.clamp(a/5,-1,1)*(1-.45*Math.min(1,Math.abs(a)/32));t.yawV*=Math.exp(-2.5*e),t.fwd.applyAxisAngle(n,(d+t.yawV)*e),r.crossVectors(n,t.fwd).normalize(),t.vel.copy(t.fwd).multiplyScalar(a).addScaledVector(r,l),t.p.addScaledVector(t.vel,e).setLength(pt),t.up.copy(t.p).normalize(),t.fwd.addScaledVector(t.up,-t.fwd.dot(t.up)).normalize(),t.vel.addScaledVector(t.up,-t.vel.dot(t.up)),t.v=Math.abs(a)}walls(t){const e=tn[t.model],n=Jn[t.model],i=n/2+.05,s=t.model==="bus"?3:2;let r=0;for(let a=0;a<s;a++){const l=-(e/2-i)+a*(e-2*i)/(s-1),c=Uo.copy(t.p).addScaledVector(t.fwd,l),f=this.P.near(c,40,Td);for(const d of f){const h=this.P.buildings[d],u=this.P.local(h,c,bd),p=u.y-h.lift,m=h.tiers[0];if(Math.abs(u.x)>m.w/2+4||Math.abs(u.z)>m.d/2+6)continue;const x=this.B.map.get(d),g=(v,M,y,S)=>{const w=Fe.clamp(u.x,v,y),E=Fe.clamp(u.z,M,S);let _=u.x-w,b=u.z-E,C=Math.hypot(_,b);if(C>=i)return;if(C<1e-5){const I=[u.x-v,y-u.x,u.z-M,S-u.z],N=I.indexOf(Math.min(...I));_=N===0?-1:N===1?1:0,b=N===2?-1:N===3?1:0,C=0;const F=I[N]+i;u.x+=_*F,u.z+=b*F,this.shove(t,h.X,h.Z,_,b,F),r=Math.max(r,this.bounce(t,h.X,h.Z,_,b));return}_/=C,b/=C;const A=i-C;u.x+=_*A,u.z+=b*A,this.shove(t,h.X,h.Z,_,b,A),r=Math.max(r,this.bounce(t,h.X,h.Z,_,b))};x?x.forBoxes(p-.5,p+1.6,(v,M)=>{v[M+4]>p+.35&&v[M+1]<p+1.3&&g(v[M],v[M+2],v[M+3],v[M+5])}):p<3&&g(-m.w/2,-m.d/2,m.w/2,m.d/2)}}r>4&&this.onCrash(t,null,r)}shove(t,e,n,i,s,r){t.p.addScaledVector(e,i*r).addScaledVector(n,s*r).setLength(pt)}bounce(t,e,n,i,s){const r=wd.set(0,0,0).addScaledVector(e,i).addScaledVector(n,s),a=t.vel.dot(r);return a>=0?0:(t.vel.addScaledVector(r,-a*1.25),t.vel.multiplyScalar(.8),-a)}carsHit(){const t=this.cars.filter(e=>e.on);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const i=t[e],s=t[n];if(i.p.distanceTo(s.p)>(tn[i.model]+tn[s.model])/2+1||i.mode==="lane"&&s.mode==="lane"||i.mode==="police"&&s.mode==="lane"||s.mode==="police"&&i.mode==="lane")continue;let r=1/0;const a=new R,l=new R,c=Jn[i.model]/2,f=Jn[s.model]/2;for(const g of[-1,0,1])for(const v of[-1,0,1]){Uo.copy(i.p).addScaledVector(i.fwd,g*(tn[i.model]/2-c)),ea.copy(s.p).addScaledVector(s.fwd,v*(tn[s.model]/2-f));const M=Uo.distanceTo(ea);M<r&&(r=M,a.copy(Uo),l.copy(ea))}if(r>=c+f)continue;const d=wd.subVectors(a,l);d.addScaledVector(i.up,-d.dot(i.up)),d.lengthSq()<1e-8&&d.crossVectors(i.up,i.fwd),d.normalize();const h=ms.subVectors(i.vel,s.vel).dot(d);i.mode==="lane"&&-h>2&&this.free(i),s.mode==="lane"&&-h>2&&this.free(s);const u=i.mode==="lane"?1/0:Qs[i.model],p=s.mode==="lane"?1/0:Qs[s.model];if(u===1/0&&p===1/0)continue;const m=c+f-r,x=u===1/0?0:p===1/0?1:p/(u+p);if(i.p.addScaledVector(d,m*x).setLength(pt),s.p.addScaledVector(d,-m*(1-x)).setLength(pt),h<0){const g=(u===1/0?0:1/u)+(p===1/0?0:1/p),v=-1.35*h/g;u!==1/0&&(i.vel.addScaledVector(d,v/u),i.yawV+=(this.rnd()-.5)*v*.25/u),p!==1/0&&(s.vel.addScaledVector(d,-v/p),s.yawV+=(this.rnd()-.5)*v*.25/p),-h>3&&this.onCrash(i,s,-h)}}}knockYou(t,e,n){if(n||t.v<2.5||t.mode==="police")return;const i=e.pos;if(t.p.distanceTo(i)>tn[t.model]/2+.5)return;const s=ms.copy(i).sub(t.p);if(Math.abs(s.dot(t.fwd))<tn[t.model]/2+.3&&Math.abs(s.dot(Ai.crossVectors(t.fwd,t.up)))<Jn[t.model]/2+.3&&i.length()-pt<xa[t.model]){const r=t.mode==="lane"?t.v:t.vel.length();e.vel.copy(t.vel).normalize().multiplyScalar(r*1.4).addScaledVector(t.up,4+r*.35),e.pos.addScaledVector(t.up,.3),t.mode==="lane"?t.v*=.3:t.vel.multiplyScalar(.6),this.onHit(t)}}chase(t,e,n){const i=t.p.distanceTo(n);if(t.wayT-=e,t.wayT<=0&&(t.wayT=.4,t.sees=i<45&&this.clear(t.p,n),!t.sees)){const d=this.distances(this.nearestNode(n));let h=-1,u=1/0;const p=new Set,m=this.P.edges[this.edgeAt(t.p)];p.add(m.a),p.add(m.b);for(const x of[m.a,m.b])if(Yc.copy(this.P.nodes[x].p).multiplyScalar(pt).distanceTo(t.p)<13)for(const[,g]of this.adj[x])p.add(g);for(const x of p){const g=this.P.nodes[x],v=Yc.copy(g.p).multiplyScalar(pt),M=v.distanceTo(t.p);if(M<7||t.way.includes(-1-g.id))continue;const y=Ed.copy(v).sub(t.p).normalize().dot(t.fwd),S=M+d[g.id]+(y<-.2?60:0);S<u&&(u=S,h=g.id)}h>=0&&(t.way=[h,...t.way.filter(x=>x<0).slice(0,2)])}let s=n;!t.sees&&t.way.length&&t.way[0]>=0&&(s=Yc.copy(this.P.nodes[t.way[0]].p).multiplyScalar(pt),s.distanceTo(t.p)<8&&(t.way=[-1-t.way[0],...t.way.slice(1).filter(d=>d<0).slice(0,2)],t.wayT=0));const r=Ed.copy(s).sub(t.p);r.addScaledVector(t.up,-r.dot(t.up)),r.length(),r.normalize();const a=Ai.crossVectors(t.up,t.fwd),l=Math.atan2(r.dot(a),r.dot(t.fwd));let c=t.sees?i<12?Math.max(0,(i-5.5)*1.6):22:18;if(!t.sees&&Math.abs(l)>.8&&(c=Math.min(c,8)),t.back>0){t.back-=e,t.ctl.throttle=-1,t.ctl.steer=-Math.sign(l)||1,t.ctl.hand=!1,t.ctl.boost=!1;return}const f=t.vel.dot(t.fwd);c>2&&f<1?(t.stuck+=e,t.stuck>1.6&&(t.stuck=0,t.back=1.1)):t.stuck=0,t.ctl.steer=Fe.clamp(l*2.2,-1,1),t.ctl.throttle=f<c?1:c<1?-.6:0,t.ctl.hand=!1,t.ctl.boost=t.sees&&i>20}edgeAt(t){const e=Sd.copy(t).normalize();let n=0,i=1/0;for(const s of this.nearEdges){const r=this.P.edges[s],a=this.P.nodes[r.a].p,l=this.P.nodes[r.b].p,c=ea.copy(a).add(l).normalize();if(e.dot(c)<Math.cos(r.len/pt/2+8/pt))continue;const f=Math.abs(e.dot(r.n));f<i&&(i=f,n=s)}return n}clear(t,e){const n=Math.ceil(t.distanceTo(e)/3);for(let i=1;i<n;i++){const s=Uo.copy(t).lerp(e,i/n).setLength(pt+1);for(const r of this.P.near(s,30,Td)){const a=this.P.buildings[r],l=this.P.local(a,s,bd),c=a.tiers[0];if(Math.abs(l.x)<c.w/2&&Math.abs(l.z)<c.d/2)return!1}}return!0}m=new Kt;bas=new Kt;draw(){const t={sedan:0,taxi:0,van:0,bus:0,police:0};let e=0,n=0;const i=Math.floor(this.clock*5)%2,s=new bt(3,.2,.15),r=new bt(.2,.5,3.2),a=new bt(.25,.25,.28);for(const l of this.cars){if(!l.on)continue;Ai.crossVectors(l.up,l.fwd).normalize(),this.bas.makeBasis(Ai,l.up,l.fwd).setPosition(l.p);const c=this.meshes[l.model],f=t[l.model]++;if(c.body.setMatrixAt(f,this.bas),c.body.setColorAt(f,l.color),c.det.setMatrixAt(f,this.bas),c.lights.setMatrixAt(f,this.bas),l.glued<=0&&this.beams.setMatrixAt(e++,this.bas),l.model==="police"&&n<16){const d=l.mode==="police";this.bar[0].setMatrixAt(n,this.bas),this.bar[1].setMatrixAt(n,this.bas),this.bar[0].setColorAt(n,d?i?s:r:a),this.bar[1].setColorAt(n,d?i?r:s:a),n++}}for(const l of yd){const c=this.meshes[l];for(const f of[c.body,c.det,c.lights])f.count=t[l],f.instanceMatrix.needsUpdate=!0;c.body.instanceColor&&(c.body.instanceColor.needsUpdate=!0)}for(const l of this.bar)l.count=n,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0);this.beams.count=e,this.beams.instanceMatrix.needsUpdate=!0}makeShelters(){const t=[],e=(d,h)=>{const u=d.toNonIndexed();u.deleteAttribute("uv");const p=new bt(h),m=new Float32Array(u.attributes.position.count*3);for(let x=0;x<m.length;x+=3)m[x]=p.r,m[x+1]=p.g,m[x+2]=p.b;return u.setAttribute("color",new De(m,3)),u};t.push(e(new ce(3.2,.08,1.4).translate(0,2.4,.5),"#3a4a52")),t.push(e(new ce(3.2,1.9,.05).translate(0,1.35,1.15),"#9cc4d4"));for(const d of[-1.55,1.55])t.push(e(new ce(.08,2.4,.08).translate(d,1.2,1.15),"#3a4a52"));t.push(e(new ce(2.4,.08,.4).translate(0,.45,.85),"#7a5636")),t.push(e(new Ye(.04,.04,2.9,6).translate(-2.1,1.45,-.2),"#3a4a52")),t.push(e(new ce(.06,.5,.5).translate(-2.1,2.7,-.2),"#2d6cb5"));const n=Object.keys(t[0].attributes);let i=0;for(const d of t)i+=d.attributes.position.count;const s=new Ce;for(const d of n){const h=t[0].attributes[d].itemSize,u=new Float32Array(i*h);let p=0;for(const m of t)u.set(m.attributes[d].array,p),p+=m.attributes[d].array.length;s.setAttribute(d,new De(u,h))}const r=new ge(s,Ie(new Me({vertexColors:!0})),this.stops.length),a=new R,l=new R,c=new R,f=new R;this.stops.forEach((d,h)=>{Th(this.P,d,a,l,f,c),this.m.makeBasis(l,f,c).setPosition(a),r.setMatrixAt(h,this.m)}),r.castShadow=!0,r.receiveShadow=!0,r.computeBoundingSphere(),this.group.add(r)}shelterTop(t){const e=this.stops[t],n=this.P.edges[e.e],i=this.lane(n,e.s+e.dir*3,e.dir,ss-hr+.2+.5,new R,new R);return i.clone().addScaledVector(i.clone().normalize(),2.5)}hitTest(t,e,n=null){let i=null,s=1/0;const r=Ti.subVectors(e,t),a=r.length();if(a<1e-6)return null;for(const l of this.cars){if(!l.on||l===n||l.p.distanceTo(t)>a+8)continue;Ai.crossVectors(l.up,l.fwd).normalize();const c=ms.subVectors(t,l.p),f=[c.dot(Ai),c.dot(l.up),c.dot(l.fwd)],d=[r.dot(Ai),r.dot(l.up),r.dot(l.fwd)],h=[-Jn[l.model]/2,0,-tn[l.model]/2],u=[Jn[l.model]/2,xa[l.model],tn[l.model]/2];let p=0,m=1,x=!1;for(let g=0;g<3;g++){if(Math.abs(d[g])<1e-9){if(f[g]<h[g]||f[g]>u[g]){x=!0;break}continue}let v=(h[g]-f[g])/d[g],M=(u[g]-f[g])/d[g];if(v>M){const y=v;v=M,M=y}if(p=Math.max(p,v),m=Math.min(m,M),p>m){x=!0;break}}!x&&p<s&&(s=p,i=l)}return i?{c:i,t:s}:null}nearest(t,e,n){let i=null,s=e;for(const r of this.cars){if(!r.on||!n(r))continue;const a=r.p.distanceTo(t)-tn[r.model]/2;a<s&&(s=a,i=r)}return i}count(){return this.cars.filter(t=>t.on).length}}const KM=new R,Ti=new R,ms=new R,Ai=new R,JM=new R,Sd=new R,Uo=new R,ea=new R,bd=new R,wd=new R,Yc=new R,Ed=new R,Td=[];function QM(o){const t=tn[o],e=Jn[o],n=xa[o],i=[],s=[],r=[],a=(d,h)=>{const u=d.toNonIndexed();u.deleteAttribute("uv");const p=new bt(h),m=new Float32Array(u.attributes.position.count*3);for(let x=0;x<m.length;x+=3)m[x]=p.r,m[x+1]=p.g,m[x+2]=p.b;return u.setAttribute("color",new De(m,3)),u},l=d=>{const h=d.toNonIndexed();return h.deleteAttribute("uv"),h},c=o==="bus"?.5:.36;if(o==="bus"||o==="van")i.push(l(new ce(e,n-c*.9,t).translate(0,c*.9+(n-c*.9)/2,0))),s.push(a(new ce(e+.02,n*.3,t*(o==="bus"?.9:.5)).translate(0,n*.68,o==="bus"?0:t*.18),"#20262e")),o==="bus"&&(s.push(a(new Hn(e*.86,n*.36).translate(0,n*.66,t/2+.02),"#20262e")),s.push(a(new Hn(1.1,n*.72).rotateY(-Math.PI/2).translate(-e/2-.02,n*.42,t/2-1.4),"#1a2026")));else if(i.push(l(new ce(e,.62,t).translate(0,c+.31-.05,0))),i.push(l(new ce(e*.86,.5,t*.5).translate(0,c+.57+.25,-t*.04))),s.push(a(new ce(e*.88,.4,t*.46).translate(0,c+.57+.22,-t*.04),"#1e252d")),o==="taxi"&&s.push(a(new ce(.5,.16,.22).translate(0,c+1.12,-t*.05),"#f6f2dc")),o==="police"){for(const d of[-1,1])s.push(a(new ce(.03,.5,t*.42).translate(d*(e/2+.005),c+.33,0),"#1c2a4a")),s.push(a(new ce(.03,.08,t*.94).translate(d*(e/2+.01),c+.6,0),"#2a5bd0"));s.push(a(new ce(1.4,.08,.34).translate(0,n+.02,-.15),"#202226"))}for(const[d,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.push(a(new Ye(c,c,.26,12).rotateZ(Math.PI/2).translate(d*(e/2-.1),c,h*(t/2-(o==="bus"?1.6:.85))),"#17181a"));s.push(a(new ce(e*.96,.16,.08).translate(0,c+.12,t/2+.02),"#3a3d40")),s.push(a(new ce(e*.96,.16,.08).translate(0,c+.12,-t/2-.02),"#3a3d40"));for(const d of[-1,1])r.push(a(new ce(.34,.14,.05).translate(d*(e/2-.3),c+.4,t/2+.02),"#fff4d6")),r.push(a(new ce(.3,.14,.05).translate(d*(e/2-.28),c+.42,-t/2-.02),"#d12a20"));const f=d=>{const h=Object.keys(d[0].attributes);let u=0;for(const m of d)u+=m.attributes.position.count;const p=new Ce;for(const m of h){const x=d[0].attributes[m].itemSize,g=new Float32Array(u*x);let v=0;for(const M of d)g.set(M.attributes[m].array,v),v+=M.attributes[m].array.length;p.setAttribute(m,new De(g,x))}return p};return{body:f(i),det:f(s),lights:f(r)}}const $c=.03;function rs(o,t,e,n,i,s,r,a,l,c,f,d){return{c:o.clone().addScaledVector(t,(i+a)/2).addScaledVector(e,(s+l)/2).addScaledVector(n,(r+c)/2),a:[t.clone(),e.clone(),n.clone()],h:[Math.max(0,(a-i)/2-$c),Math.max(0,(l-s)/2-$c),Math.max(0,(c-r)/2-$c)],kind:f,src:d}}const jM=new R,Zc=new R;function ty(o,t){const e=jM.subVectors(t.c,o.c),n=i=>{const s=o.h[0]*Math.abs(o.a[0].dot(i))+o.h[1]*Math.abs(o.a[1].dot(i))+o.h[2]*Math.abs(o.a[2].dot(i)),r=t.h[0]*Math.abs(t.a[0].dot(i))+t.h[1]*Math.abs(t.a[1].dot(i))+t.h[2]*Math.abs(t.a[2].dot(i));return Math.abs(e.dot(i))<=s+r};for(const i of o.a)if(!n(i))return!1;for(const i of t.a)if(!n(i))return!1;for(const i of o.a)for(const s of t.a){Zc.crossVectors(i,s);const r=Zc.length();if(r>.001&&!n(Zc.divideScalar(r)))return!1}return!0}const va=o=>Math.hypot(o.h[0],o.h[1],o.h[2]);class gs{constructor(t=12){this.cell=t}grid=new Map;keys(t,e){const n=va(t),i=this.cell,s=Math.floor((t.c.x-n)/i),r=Math.floor((t.c.x+n)/i),a=Math.floor((t.c.y-n)/i),l=Math.floor((t.c.y+n)/i),c=Math.floor((t.c.z-n)/i),f=Math.floor((t.c.z+n)/i);for(let d=s;d<=r;d++)for(let h=a;h<=l;h++)for(let u=c;u<=f;u++)e(d+","+h+","+u)}add(t){this.keys(t,e=>(this.grid.get(e)??this.grid.set(e,[]).get(e)).push(t))}remove(t){for(const e of this.grid.values())for(let n=e.length-1;n>=0;n--)e[n].src===t&&e.splice(n,1)}hit(t,e){let n=null;const i=new Set;return this.keys(t,s=>{if(!n){for(const r of this.grid.get(s)??[])if(!i.has(r)&&(i.add(r),!(r.src===t.src||e&&e(r))&&!(r.c.distanceTo(t.c)>va(r)+va(t))&&ty(t,r))){n=r;return}}}),n}}const rp=o=>{const t=o.up.clone().normalize(),e=new R().crossVectors(t,o.fwd).normalize(),n=new R().crossVectors(e,t).normalize();return{X:e,Y:t,Z:n}};function na(o,t){const{X:e,Y:n,Z:i}=rp(o),s=o.s,r=[],a=(l,c,f,d,h,u,p=o.kind)=>r.push(rs(o.p,e,n,i,l,c,f,d,h,u,p,t));return o.kind==="lamp"?(a(-.1,0,-.1,.1,5.2,.1),a(-.17,4.95,.1,.17,5.22,1.65,"lamp arm")):o.kind==="signal"?(a(-.09,0,-.09,.09,3.6,.09),a(-.17,2.8,-.15,.38,3.8,.15)):o.kind==="tree"?(a(-.2*s,0,-.2*s,.2*s,2.6*s,.2*s,"tree trunk"),a(-1.9*s,2.6*s,-1.6*s,2.1*s,5.8*s,1.6*s,"tree top")):o.kind==="bench"?a(-.9,0,-.25,.9,.95,.25):o.kind==="hydrant"?a(-.22,0,-.16,.22,.72,.16):o.kind==="water"?a(-1.65,.05,-1.65,1.65,7,1.65):o.kind==="hvac"&&a(-1.1*s,.02,-.8*s,1.1*s,1.3*s,.8*s),r}function Ad(o,t){const e=[];o.tiers.forEach((n,i)=>e.push(rs(o.O,o.X,o.Y,o.Z,-n.w/2,(i?n.y0:-.4)+o.lift,-n.d/2,n.w/2,n.y1+o.lift,n.d/2,"building","b"+o.id)));for(const n of t.stoops())e.push(rs(o.O,o.X,o.Y,o.Z,n.x0,o.lift-o.stoop-.3,n.z0,n.x1,o.lift+Math.max(.05,n.top),n.z1,"stoop","b"+o.id));return e}function ey(o){const t=[];for(const e of o.lines){const n=new Set([...e.pieces,...e.stations.flatMap(s=>s.pieces)]);let i=0;for(const s of n){const r=s.boxes;for(let a=0;a<r.length;a+=8){const l=rs(s.O,s.X,s.Y,s.Z,r[a],r[a+1],r[a+2],r[a+3],r[a+4],r[a+5],e.kind,e.kind+i);l.c.length()+va(l)<pt+.2||t.push(l)}i++}}return t}function Rd(o,t){const e=[],n=new R,i=new R,s=new R,r=new R;return t.forEach((a,l)=>{Th(o,a,n,i,s,r),e.push(rs(n,i,s,r,-1.6,0,-.2,1.6,2.45,1.2,"shelter","sh"+l)),e.push(rs(n,i,s,r,-2.2,0,-.3,-2,2.95,-.1,"shelter sign","sh"+l))}),e}function ny(o,t,e){const n={stops:[],doorsMoved:0,moved:0,dropped:0,lowered:0,roofMoved:0,roofDropped:0,fixed:new gs,kept:new gs},i=new Map,s=v=>i.get(v.id)??i.set(v.id,new pr(v)).get(v.id),r=ey(t),a=new gs;for(const v of r)a.add(v);const l=v=>Ad(v,s(v)).some(M=>M.kind==="stoop"&&a.hit(M));for(const v of o.buildings)if(l(v)&&!(v.stoop>=.4&&(iy(o,v,.15),i.delete(v.id),n.lowered++,!l(v)))&&!(v.kind==="row"||v.kind==="house")){for(const M of[1,-1,2,-2,3,-3]){if(v.doorShift=M,i.delete(v.id),!l(v))break;v.doorShift=0}i.delete(v.id),v.doorShift&&n.doorsMoved++}const c=new gs;for(const v of r)c.add(v);for(const v of o.buildings)for(const M of Ad(v,s(v)))c.add(M);n.stops=op(o,v=>e(v)),n.stops=n.stops.filter(v=>!Rd(o,[v]).some(M=>c.hit(M)));for(const v of Rd(o,n.stops))c.add(v);const f=new gs,d=[],h=v=>v.kind==="tree top",u=v=>v.kind==="lamp"||v.kind==="tree"||v.kind==="hydrant"||v.kind==="signal"||v.kind==="bench";let p=0;for(const v of o.props){if(!u(v)){d.push(v);continue}const M="p"+p++,y=w=>{for(const E of na(w,M))if(c.hit(E)||f.hit(E,E.kind==="tree top"?h:void 0))return!0;return!1};let S=v;if(y(v)){S=null;const w=v.kind==="lamp"?new R().crossVectors(v.up,v.fwd).normalize():v.fwd.clone().addScaledVector(v.up,-v.fwd.dot(v.up)).normalize(),E=v.kind==="tree"?[v.s,v.s*.85,Math.max(.55,v.s*.7)]:[v.s],_=v.kind==="signal"?1.2:v.kind==="bench"?2:4.2;t:for(const b of E)for(let C=0;C<=_/.6;C++)for(const A of C?[1,-1]:[1]){const I={...v,s:b,p:v.p.clone().addScaledVector(w,A*C*.6)};if(I.p.setLength(v.p.length()),I.up=I.p.clone().normalize(),!(I.kind!=="signal"&&!e(I.p))&&!y(I)){S=I;break t}}S?n.moved++:n.dropped++}if(S){d.push(S);for(const w of na(S,M))f.add(w)}}const m=d.filter(v=>v.kind==="water"||v.kind==="hvac"),x=new Map;for(const v of m){const M=o.near(v.p,40);let y=-1;for(const S of M){const w=o.buildings[S],E=o.local(w,v.p),_=w.tiers[w.tiers.length-1];if(Math.abs(E.x)<_.w/2+.1&&Math.abs(E.z)<_.d/2+.1&&Math.abs(E.y-(w.lift+w.height))<.5){y=S;break}}y>=0&&(x.get(y)??x.set(y,[]).get(y)).push(v)}const g=new Set;for(const[v,M]of x){const y=o.buildings[v],S=y.tiers[y.tiers.length-1],w=y.lift+y.height,E=new gs(4);for(const _ of s(y).floor(y.floors,!1).parts)!_.c||_.y1-_.y0<.5||E.add(rs(y.O,y.X,y.Y,y.Z,_.x0,_.y0+y.lift,_.z0,_.x1,_.y1+y.lift,_.z1,"roof","r"));M.sort((_,b)=>(_.kind==="water"?0:1)-(b.kind==="water"?0:1)),M.forEach((_,b)=>{const C="roof"+v+":"+b,A=I=>na(I,C).every(N=>!E.hit(N));if(!A(_)){const I=o.local(y,_.p),N=_.kind==="water"?1.9:1.4;let F=null,V=1/0;for(let q=-S.w/2+N;q<=S.w/2-N;q+=.5)for(let Z=-S.d/2+N;Z<=S.d/2-N;Z+=.5){const st=Math.hypot(q-I.x,Z-I.z);if(st>=V)continue;const tt={..._,p:o.world(y,new R(q,w,Z))};A(tt)&&(V=st,F=tt.p)}if(F){if(_.p.copy(F),n.roofMoved++,_.kind==="water"){const q=o.local(y,F);y.water=[q.x,q.z]}}else{g.add(_),n.roofDropped++,_.kind==="water"&&(y.water=null);return}}for(const I of na(_,C))E.add(I)})}return o.props=d.filter(v=>!g.has(v)),n.fixed=c,n.kept=f,n}function iy(o,t,e){const n=t.lift-e;if(n<=0)return;const i=t.tiers[t.tiers.length-1],s=t.lift+t.height;for(const r of o.props){if(r.kind!=="water"&&r.kind!=="hvac"&&r.kind!=="spire")continue;const a=o.local(t,r.p);Math.abs(a.x)<i.w/2+.1&&Math.abs(a.z)<i.d/2+.1&&a.y>s-.5&&a.y<s+4&&r.p.addScaledVector(t.Y,-n)}t.lift=e,t.stoop=t.sag+e,t.mid.addScaledVector(t.Y,-n/2)}class Ah{grid=new Map;key(t,e,n){return Math.floor(t/8)+","+Math.floor(e/8)+","+Math.floor(n/8)}add(t){const{c:e,r:n}=t;for(let i=Math.floor((e.x-n-1)/8);i<=Math.floor((e.x+n+1)/8);i++)for(let s=Math.floor((e.y-n-1)/8);s<=Math.floor((e.y+n+1)/8);s++)for(let r=Math.floor((e.z-n-1)/8);r<=Math.floor((e.z+n+1)/8);r++){const a=i+","+s+","+r;(this.grid.get(a)??this.grid.set(a,[]).get(a)).push(t)}}circle(t,e){this.add({c:t.clone(),r:e})}box(t,e,n,i,s,r,a){const l=t.clone().addScaledVector(e,(i+r)/2).addScaledVector(n,(s+a)/2);this.add({O:t.clone(),X:e.clone(),Z:n.clone(),x0:i,z0:s,x1:r,z1:a,c:l,r:Math.hypot(r-i,a-s)/2})}free(t,e=.35){for(const n of this.grid.get(this.key(t.x,t.y,t.z))??[])if("O"in n){ia.subVectors(t,n.O);const i=ia.dot(n.X),s=ia.dot(n.Z);if(i>n.x0-e&&i<n.x1+e&&s>n.z0-e&&s<n.z1+e)return!1}else if(ia.subVectors(t,n.c).length()<n.r+e)return!1;return!0}static of(t,e){const n=new Ah;for(const l of t.props)if(l.kind==="lamp")n.circle(l.p,.12);else if(l.kind==="signal")n.circle(l.p,.12);else if(l.kind==="hydrant")n.circle(l.p,.22);else if(l.kind==="tree")n.circle(l.p,.22*l.s);else if(l.kind==="bench"){const{X:c,Z:f}=rp(l);n.box(l.p,c,f,-.9,-.25,.9,.25)}for(const l of t.buildings)for(const c of new pr(l).stoops())n.box(l.O,l.X,l.Z,c.x0,c.z0,c.x1,c.z1);const i=new R,s=new R,r=new R,a=new R;for(const l of e)Th(t,l,i,s,r,a),n.box(i,s,a,-1.6,-.2,1.6,1.2),n.box(i,s,a,-2.2,-.3,-2,-.1);return n}}const ia=new R;class sy{O;X;Y;Z;boxes;constructor(t,e){this.O=t.p,this.X=t.X,this.Y=t.Y,this.Z=t.Z,this.boxes=new Float32Array(e.length*8),e.forEach((n,i)=>this.boxes.set([n[0],n[1],n[2],n[3],n[4],n[5],0,0],i*8))}forBoxes(t,e,n){const i=this.boxes;for(let s=0;s<i.length;s+=8)i[s+4]>t&&i[s+1]<e&&n(i,s)}}function Cd(o){const t=(n,i,s)=>{let r=n*374761393+i*668265263+s*2147483647+o*144269|0;return r=(r^r>>>13)*1274126177,((r^r>>>16)>>>0)/4294967296},e=n=>n*n*(3-2*n);return(n,i,s)=>{const r=Math.floor(n),a=Math.floor(i),l=Math.floor(s),c=e(n-r),f=e(i-a),d=e(s-l),h=(u,p,m)=>u+(p-u)*m;return h(h(h(t(r,a,l),t(r+1,a,l),c),h(t(r,a+1,l),t(r+1,a+1,l),c),f),h(h(t(r,a,l+1),t(r+1,a,l+1),c),h(t(r,a+1,l+1),t(r+1,a+1,l+1),c),f),d)}}const Pd=[{name:"granite",base:new bt("#8f8b84"),var:new bt("#6f6c68")},{name:"sandstone",base:new bt("#a88e6a"),var:new bt("#8a6f50")},{name:"basalt",base:new bt("#6e6b68"),var:new bt("#57555a")}],oy=new bt("#9aa35a");class ry{group=new Be;rocks=[];frames=[];constructor(t,e){const n=pi(2911),i=Ie(new Me({vertexColors:!0,flatShading:!0}),{ambient:1.1}),s=["park","park","suburb","suburb","suburb","rows","midtown","midtown","downtown","downtown"],r=new gs(8);for(const a of s){let l=!1;for(let c=0;c<4e3&&!l;c++){const f=c<2500?a:["park","suburb","rows","midtown"][c%4],d=t.blocks.filter(A=>A.district===f);if(!d.length)continue;const h=d[Math.floor(n()*d.length)],u=f==="park"||f==="suburb",p=u?Jt(n,1.1,2.3):Jt(n,.8,1.6),m=p*Jt(n,.6,1),x=Math.min(p*1.3,u?Jt(n,1,2.4):Jt(n,.8,1.6)),g=Math.max(p,m)+1;if(h.x1-h.x0<2*g||h.z1-h.z0<2*g)continue;const v=Jt(n,h.x0+g,h.x1-g),M=Jt(n,h.z0+g,h.z1-g),y=h.up.clone().multiplyScalar(pt).addScaledVector(h.X,v).addScaledVector(h.Z,M).setLength(pt),S=y.clone().normalize(),w=n()*Math.PI*2,E=h.X.clone().applyAxisAngle(S,w).addScaledVector(S,-h.X.clone().applyAxisAngle(S,w).dot(S)).normalize(),_=new R().crossVectors(E,S),b=rs(y,E,S,_,-p-.6,-.2,-m-.6,p+.6,x+.3,m+.6,"rock","rock"+this.rocks.length);if(!e(b)||r.hit(b))continue;const C={p:y,X:E,Y:S,Z:_,rx:p,rz:m,h:x,kind:Math.floor(n()*Pd.length),district:f};this.rocks.push(C),r.add(b),this.build(C,n,i),l=!0}}}build(t,e,n){const i=Math.floor(e()*1e6),s=Cd(i),r=Cd(i+7),a=new is(1,3),l=a.attributes.position,c=t.h/1.55,f=c*.55,d=new R,h=new Map;for(let S=0;S<l.count;S++){d.fromBufferAttribute(l,S);const w=d.x.toFixed(4)+","+d.y.toFixed(4)+","+d.z.toFixed(4);let E=h.get(w);if(!E){const _=1+.2*(s(d.x*1.8+3,d.y*1.8,d.z*1.8)-.5)*2+.07*(r(d.x*4.5,d.y*4.5+1,d.z*4.5)-.5)*2;E=new R(d.x*_*t.rx,d.y*_*c+f,d.z*_*t.rz),E.y>f+c*.55&&(E.y=f+c*.55+(E.y-f-c*.55)*.55),h.set(w,E)}l.setXYZ(S,E.x,E.y,E.z)}a.computeVertexNormals();const u=Pd[t.kind],p=new Float32Array(l.count*3),m=new bt,x=a.attributes.normal;for(let S=0;S<l.count;S++){d.fromBufferAttribute(l,S);const w=r(d.x*2.2+9,d.y*2.2,d.z*2.2);m.copy(u.base).lerp(u.var,w);const E=Fe.clamp(d.y/(t.h*.6),0,1);m.multiplyScalar(.72+.28*E),x.getY(S)>.55&&s(d.x*3.1,d.y*3.1+5,d.z*3.1)>.62&&m.lerp(oy,.55),p[S*3]=m.r,p[S*3+1]=m.g,p[S*3+2]=m.b}a.setAttribute("color",new De(p,3));const g=new ie(a,n);g.matrixAutoUpdate=!1,g.matrix.makeBasis(t.X,t.Y,t.Z).setPosition(t.p),g.castShadow=!0,g.receiveShadow=!0,this.group.add(g);const v=8,M=[],y=Math.max(...[...h.values()].map(S=>S.y));for(let S=0;S<v;S++){const w=y*S/v,E=y*(S+1)/v;let _=0,b=0;for(const C of h.values())C.y>=w-.05&&C.y<=E+.05&&(_=Math.max(_,Math.abs(C.x)),b=Math.max(b,Math.abs(C.z)));_<.1||b<.1||M.push([-_*.82,S?w:-.5,-b*.82,_*.82,E,b*.82])}this.frames.push(new sy(t,M))}framesNear(t,e){for(const n of this.frames)n.O.distanceToSquared(t)<14*14&&e.push(n);return e}}const ay=28,Kc=300,Jc=240,er=o=>o==="gumball"||o==="wrapped"||o==="lolly"||o==="cane",Ld={goo:"#5fe36a",blue:"#3fa8ff",pink:"#ff5fc8",slime:"#c6f03a",cotton:"#ffb6dc"},Id=["#ff4a6a","#ffb02e","#ffe34a","#4ad67a","#3fb0ff","#a86bff","#ff7ad9","#ffffff","#ff6a3d"],No={goo:{grav:.35,size:.11,life:6},blue:{grav:.08,size:.08,life:8},pink:{grav:0,size:.06,life:1},slime:{grav:1,size:.07,life:1.6},cotton:{grav:.5,size:.42,life:6},gumball:{grav:.6,size:.075,life:8},wrapped:{grav:.5,size:.09,life:8},lolly:{grav:.6,size:.1,life:8},cane:{grav:.6,size:.12,life:8},missile:{grav:0,size:1,life:5}};class cy{constructor(t,e){this.P=t,this.B=e;const n=new is(1,2),i=n.attributes.position;for(let h=0;h<i.count;h++){const u=1+.16*Math.sin(i.getX(h)*9+i.getY(h)*7)*Math.cos(i.getZ(h)*8);i.setXYZ(h,i.getX(h)*u,i.getY(h)*u,i.getZ(h)*u)}n.computeVertexNormals();const s=Ie(new Me({color:"#ffffff",transparent:!0,opacity:.88}),{fEmissive:"totalEmissiveRadiance += diffuseColor.rgb * (0.06 + 0.25 * (1.0 - swDay(vSwPos)));"});this.flying=new ge(n,s,160),this.stuck=new ge(n,s,500);for(const h of[this.flying,this.stuck])h.count=0,h.frustumCulled=!1,h.setColorAt(0,new bt);this.stuck.receiveShadow=!0,this.group.add(this.flying,this.stuck);const r=Ie(new Me({color:"#ffffff",emissive:"#151515"})),a={gumball:new ni(1,12,8),wrapped:sa([new ni(1,12,8).scale(1.3,.85,.85),new ns(.55,.7,8).rotateZ(Math.PI/2).translate(1.55,0,0),new ns(.55,.7,8).rotateZ(-Math.PI/2).translate(-1.55,0,0)]),lolly:sa([new Ye(1,1,.45,16).rotateX(Math.PI/2),new Ye(.1,.1,2.2,6).translate(0,-1.6,0)]),cane:sa([new Ye(.18,.18,2.2,8).translate(0,-.6,0),new Ya(.45,.18,6,10,Math.PI).translate(-.45,.5,0)])};for(const[h,u]of Object.entries(a)){const p=new ge(u,r,420);p.count=0,p.frustumCulled=!1,p.castShadow=!0,p.setColorAt(0,new bt),this.candyMesh[h]=p,this.group.add(p)}const l=[];for(let h=0;h<6;h++)l.push(Qc(new Ye(.11,.11,.16,12).rotateX(Math.PI/2).translate(0,0,-.4+h*.16),h%2?"#ffffff":"#e8323a"));l.push(Qc(new ns(.11,.3,12).rotateX(Math.PI/2).translate(0,0,.63),"#e8323a"));for(let h=0;h<4;h++)l.push(Qc(new ce(.02,.22,.18).translate(0,.14,-.4).applyMatrix4(new Kt().makeRotationZ(h*Math.PI/2)),"#ffd24a"));this.missiles=new ge(sa(l),Ie(new Me({vertexColors:!0})),12),this.missiles.count=0,this.missiles.frustumCulled=!1,this.smoke=new ge(new is(1,3),new wn({color:"#f2eee6",transparent:!0,opacity:.3,depthWrite:!1}),300),this.smoke.count=0,this.smoke.frustumCulled=!1,this.group.add(this.missiles,this.smoke);const c=document.createElement("canvas");c.width=c.height=64;const f=c.getContext("2d"),d=f.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,255,230,1)"),d.addColorStop(.35,"rgba(255,180,220,0.7)"),d.addColorStop(1,"rgba(255,120,200,0)"),f.fillStyle=d,f.fillRect(0,0,64,64),this.flash=new vh(new Xa({map:new po(c),blending:gi,depthWrite:!1,toneMapped:!1})),this.flash.visible=!1,this.beamMesh=new ie(new Ye(.025,.025,1,6,1,!0).translate(0,.5,0),new wn({color:"#ff8ae0",transparent:!0,opacity:.85,blending:gi,depthWrite:!1,toneMapped:!1})),this.beamMesh.visible=!1,this.beamMesh.frustumCulled=!1,this.group.add(this.flash,this.beamMesh)}shots=[];splats=[];candies=[];group=new Be;targets=[];flying;stuck;candyMesh={};missiles;smoke;puffs=[];flash;flashT=0;beamMesh;beamT=0;m=new Kt;onSplat=()=>{};onBurst=()=>{};onCandy=()=>{};frames=()=>[];under=()=>!1;fire(t,e,n,i="goo",s=ay){const r=e.clone().multiplyScalar(s);n&&r.addScaledVector(n,.5);const a=new bt(Ld[i]??Id[Math.floor(Math.random()*Id.length)]);this.shots.push({p:t.clone().addScaledVector(e,.45),v:r,age:0,kind:i,color:a,spin:new Ee().random(),bounces:0}),this.shots.length>150&&this.shots.shift()}update(t){const e=new R;for(let n=this.shots.length-1;n>=0;n--){const i=this.shots[n],s=No[i.kind];i.age+=t;const r=Math.max(1,Math.ceil(i.v.length()*t/.25));let a=!1;for(let l=0;l<r&&!a;l++){const c=t/r,f=ly.copy(i.p).normalize();i.v.addScaledVector(f,-Xo(i.p.length())*s.grav*c),e.copy(i.p).addScaledVector(i.v,c);let d=null;for(const u of this.targets){const p=u.hitTest(i.p,e);p&&(!d||p.t<d.t)&&(d=p)}if(d){const u=i.p.clone().lerp(e,d.t);if(d.onHit(u,i.v,i.kind),i.kind==="missile")this.burst(u);else if(er(i.kind)){i.v.multiplyScalar(-.3),i.p.copy(u).addScaledVector(i.v.clone().normalize(),.3),i.bounces++,i.bounces>3&&(a=!0);continue}a=!0;break}let h=null;if(e.length()<pt+.04&&!this.under(e)?(e.setLength(pt+.02),h=e.clone().normalize()):h=this.hitWorld(e),h){if(i.kind==="missile"){this.burst(e.clone().addScaledVector(h,.3)),a=!0;break}if(er(i.kind)){const u=i.v.dot(h);i.v.addScaledVector(h,-u*1.5).multiplyScalar(.7),i.p.copy(e).addScaledVector(h,.05),i.bounces++,(i.v.length()<1.6||i.bounces>5)&&(this.rest(i,e.clone().addScaledVector(h,No[i.kind].size*.6),h),a=!0);continue}this.splat(e.clone(),h,i.kind==="cotton"?3.2:i.kind==="slime"?.5:i.kind==="blue"?.8:1,i.color),a=!0;break}i.p.copy(e),i.kind==="missile"&&Math.random()<.6&&this.puffs.push({p:i.p.clone(),age:0,s:.15+Math.random()*.1})}!a&&i.age>s.life&&(i.kind==="missile"&&this.burst(i.p.clone()),a=!0),a&&this.shots.splice(n,1)}for(let n=this.splats.length-1;n>=0;n--)this.splats[n].age+=t,this.splats[n].age>Kc&&this.splats.splice(n,1);for(let n=this.candies.length-1;n>=0;n--)this.candies[n].age+=t,this.candies[n].age>Jc&&this.candies.splice(n,1);for(let n=this.puffs.length-1;n>=0;n--){const i=this.puffs[n];i.age+=t,i.s+=t*.5,i.age>1.6&&this.puffs.splice(n,1)}this.puffs.length>300&&this.puffs.splice(0,this.puffs.length-300),this.flashT-=t,this.flash.visible=this.flashT>0,this.flash.visible&&this.flash.scale.setScalar(8*(1-this.flashT/.35)+2),this.beamT-=t,this.beamMesh.visible=this.beamT>0,this.draw()}rest(t,e,n){const i=new Ee().setFromUnitVectors(ko,n).multiply(new Ee().setFromAxisAngle(ko,Math.random()*6.3));t.kind!=="gumball"&&i.multiply(new Ee().setFromAxisAngle(Ud,Math.PI/2)),this.candies.push({p:e,q:i,age:0,kind:t.kind,color:t.color}),this.candies.length>400&&this.candies.shift(),this.onCandy(e)}burst(t){this.flash.position.copy(t),this.flashT=.35;const e=t.clone().normalize(),n=["gumball","wrapped","lolly","cane"];for(let i=0;i<28;i++){const s=new R().randomDirection().addScaledVector(e,.9).normalize();this.fire(t.clone().addScaledVector(s,-.4),s,void 0,n[i%4],6+Math.random()*8)}for(let i=0;i<18;i++)this.puffs.push({p:t.clone().addScaledVector(new R().randomDirection(),Math.random()*1.5),age:Math.random()*.3,s:.6+Math.random()*.6});this.onBurst(t)}beam(t,e,n=150,i="pink",s){const a=t.clone(),l=new R;let c=t.clone().addScaledVector(e,n),f=null,d=null;for(let p=0;p<n;p+=.5){l.copy(a).addScaledVector(e,.5);let m=null;for(const v of this.targets){const M=v.hitTest(a,l);M&&(!m||M.t<m.t)&&(m=M)}if(m){c=a.clone().lerp(l,m.t),d=m.onHit;break}if(l.length()<pt+.04&&!this.under(l)){c=l.clone().setLength(pt+.02),f=c.clone().normalize();break}const x=l.clone(),g=this.hitWorld(x);if(g){c=x,f=g;break}a.copy(l)}const h=s??t,u=h.distanceTo(c);return this.beamMesh.position.copy(h),this.beamMesh.quaternion.setFromUnitVectors(ko,c.clone().sub(h).normalize()),this.beamMesh.scale.set(1,u,1),this.beamT=.07,{end:c,n:f,onHit:d,kind:i,dir:e}}hitWorld(t){const e=this.P.near(t,50,fy);for(const n of e){const i=this.P.buildings[n],s=this.P.local(i,t,Dd);s.y-=i.lift;const r=i.tiers[0];if(Math.abs(s.x)>r.w/2+4||Math.abs(s.z)>r.d/2+8||s.y>i.height+8||s.y<-4)continue;const a=this.B.map.get(n);let l=null;const c=(f,d,h,u,p,m)=>{if(s.x<f-.08||s.x>u+.08||s.y<d-.08||s.y>p+.08||s.z<h-.08||s.z>m+.08)return;const g=[s.x-(f-.08),u+.08-s.x,s.y-(d-.08),p+.08-s.y,s.z-(h-.08),m+.08-s.z];let v=0;for(let y=1;y<6;y++)g[y]<g[v]&&(v=y);const M=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]][v];l=new R().addScaledVector(i.X,M[0]).addScaledVector(i.Y,M[1]).addScaledVector(i.Z,M[2]),t.addScaledVector(l,g[v]-.08-.02)};if(a?a.forBoxes(s.y-.5,s.y+.5,(f,d)=>{l||c(f[d],f[d+1],f[d+2],f[d+3],f[d+4],f[d+5])}):i.tiers.forEach((f,d)=>{l||c(-f.w/2,d===0?-3:f.y0,-f.d/2,f.w/2,f.y1,f.d/2)}),l)return l}for(const n of this.frames(t)){const i=Dd.copy(t).sub(n.O),s=new R(i.dot(n.X),i.dot(n.Y),i.dot(n.Z));let r=null;if(n.forBoxes(s.y-.5,s.y+.5,(a,l)=>{if(r)return;const c=.08;if(s.x<a[l]-c||s.x>a[l+3]+c||s.y<a[l+1]-c||s.y>a[l+4]+c||s.z<a[l+2]-c||s.z>a[l+5]+c)return;const f=[s.x-(a[l]-c),a[l+3]+c-s.x,s.y-(a[l+1]-c),a[l+4]+c-s.y,s.z-(a[l+2]-c),a[l+5]+c-s.z];let d=0;for(let u=1;u<6;u++)f[u]<f[d]&&(d=u);const h=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]][d];r=new R().addScaledVector(n.X,h[0]).addScaledVector(n.Y,h[1]).addScaledVector(n.Z,h[2]),t.addScaledVector(r,f[d]-c-.02)}),r)return r}return null}splat(t,e,n=1,i){this.splats.push({p:t,n:e,age:0,s:(.32+Math.random()*.18)*n,spin:Math.random()*Math.PI*2,color:i??new bt(Ld.goo)}),this.splats.length>500&&this.splats.shift(),this.onSplat(t)}take(t,e){const n=this.candies.findIndex(i=>i.p.distanceTo(t)<e);return n<0?!1:(this.candies.splice(n,1),!0)}draw(){const t=new Ee,e=new R;let n=0;const i={gumball:0,wrapped:0,lolly:0,cane:0};let s=0;for(const r of this.shots){if(r.kind==="missile"){s<12&&(t.setFromUnitVectors(hy,r.v.clone().normalize()),this.m.compose(r.p,t,e.setScalar(1)),this.missiles.setMatrixAt(s++,this.m));continue}if(er(r.kind)){const a=this.candyMesh[r.kind],l=i[r.kind]++;l<420&&(r.spin.multiply(Nd.setFromAxisAngle(Ud,.3)),this.m.compose(r.p,r.spin,e.setScalar(No[r.kind].size)),a.setMatrixAt(l,this.m),a.setColorAt(l,r.color));continue}n>=160||(this.m.compose(r.p,t.identity(),e.setScalar(No[r.kind].size)),this.flying.setMatrixAt(n,this.m),this.flying.setColorAt(n++,r.color))}this.flying.count=n,this.flying.instanceMatrix.needsUpdate=!0,this.flying.instanceColor&&(this.flying.instanceColor.needsUpdate=!0),this.missiles.count=s,this.missiles.instanceMatrix.needsUpdate=!0;for(const r of this.candies){const a=this.candyMesh[r.kind],l=i[r.kind]++;if(l>=420)continue;const c=No[r.kind].size*(r.age>Jc-20?(Jc-r.age)/20:1);this.m.compose(r.p,r.q,e.setScalar(Math.max(.001,c))),a.setMatrixAt(l,this.m),a.setColorAt(l,r.color)}for(const[r,a]of Object.entries(this.candyMesh))a.count=Math.min(420,i[r]),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0);n=0;for(const r of this.splats){const a=r.age<.25?r.age/.25:r.age>Kc-30?(Kc-r.age)/30:1;t.setFromUnitVectors(ko,r.n).multiply(Nd.setFromAxisAngle(ko,r.spin));const l=r.s*Math.max(.01,a);this.m.compose(r.p,t,e.set(l,l*.22,l*.85)),this.stuck.setMatrixAt(n,this.m),this.stuck.setColorAt(n++,r.color)}this.stuck.count=n,this.stuck.instanceMatrix.needsUpdate=!0,this.stuck.instanceColor&&(this.stuck.instanceColor.needsUpdate=!0),n=0;for(const r of this.puffs){if(n>=300)break;this.m.compose(r.p,t.identity(),e.setScalar(r.s*(1-r.age/1.8))),this.smoke.setMatrixAt(n++,this.m)}this.smoke.count=n,this.smoke.instanceMatrix.needsUpdate=!0}}const ly=new R,Dd=new R,ko=new R(0,1,0),Ud=new R(1,0,0),hy=new R(0,0,1),Nd=new Ee,fy=[];function Qc(o,t){const e=o.index?o.toNonIndexed():o;e.deleteAttribute("uv");const n=new bt(t),i=new Float32Array(e.attributes.position.count*3);for(let s=0;s<i.length;s+=3)i[s]=n.r,i[s+1]=n.g,i[s+2]=n.b;return e.setAttribute("color",new De(i,3)),e}function sa(o){const t=o.map(s=>{const r=s.index?s.toNonIndexed():s;return r.attributes.uv&&r.deleteAttribute("uv"),r}),e=Object.keys(t[0].attributes);let n=0;for(const s of t)n+=s.attributes.position.count;const i=new Ce;for(const s of e){const r=t[0].attributes[s].itemSize,a=new Float32Array(n*r);let l=0;for(const c of t)a.set(c.attributes[s].array,l),l+=c.attributes[s].array.length;i.setAttribute(s,new De(a,r))}return i.computeVertexNormals(),i}class dy{cross;keys;where;msg;picker;back;hint;msgUntil=0;pickerOn=!1;pick=0;pickMax=0;typed="";onPick=()=>{};onBack=()=>{};list=null;listTitle="";onChoose=()=>{};heatEl;bustEl;constructor(){const t=(e,n="")=>{const i=document.createElement("div");return i.className=e,i.innerHTML=n,document.body.append(i),i};this.cross=t("cross"),this.keys=t("keys","Click to look about &nbsp;·&nbsp; <b>W A S D</b> walk &nbsp;·&nbsp; <b>Shift</b> runs &nbsp;·&nbsp; <b>Space</b> jumps &nbsp;·&nbsp; <b>E</b> uses (doors, windows, elevators) &nbsp;·&nbsp; <b>click</b> the glob gun &nbsp;·&nbsp; <b>Esc</b> lets go"),this.where=t("where"),this.msg=t("msg"),this.hint=t("hint"),this.picker=t("picker"),this.heatEl=t("heat"),this.bustEl=t("bust"),this.back=document.createElement("button"),this.back.className="back",this.back.textContent="Back to the globe",this.back.addEventListener("click",()=>this.onBack()),document.body.append(this.back),addEventListener("keydown",e=>{if(this.pickerOn){if(e.preventDefault(),e.stopPropagation(),this.list){const n=this.list.length;if(e.code==="ArrowUp"||e.code==="KeyW")this.pick=(this.pick-1+n)%n;else if(e.code==="ArrowDown"||e.code==="KeyS")this.pick=(this.pick+1)%n;else if(/^Digit[1-9]$/.test(e.code)&&+e.code.slice(5)<=n)this.pick=+e.code.slice(5)-1;else if(e.code==="KeyE"||e.code==="Enter"||e.code==="Space"){const i=this.pick;this.close(),this.onChoose(i);return}else if(e.code==="Escape"||e.code==="KeyQ"){this.close(),this.onChoose(-1);return}this.drawList();return}if(e.code==="ArrowUp"||e.code==="KeyW")this.pick=Math.min(this.pickMax,this.pick+1),this.typed="";else if(e.code==="ArrowDown"||e.code==="KeyS")this.pick=Math.max(0,this.pick-1),this.typed="";else if(e.code==="KeyL"||e.code==="KeyG")this.pick=0,this.typed="";else if(e.code==="KeyT"||e.code==="KeyR")this.pick=this.pickMax,this.typed="";else if(/^Digit\d$/.test(e.code))this.typed=(this.typed+e.code.slice(5)).slice(-3),this.pick=Math.min(this.pickMax,Math.max(0,+this.typed));else if(e.code==="Backspace")this.typed=this.typed.slice(0,-1),this.pick=Math.min(this.pickMax,+this.typed||0);else if(e.code==="KeyE"||e.code==="Enter"||e.code==="Space"){const n=this.pick;this.close(),this.onPick(n);return}else if(e.code==="Escape"||e.code==="KeyQ"){this.close();return}this.drawPicker()}},!0)}openPicker(t,e){this.pickerOn=!0,this.pick=t,this.pickMax=e,this.typed="",this.picker.classList.add("on"),this.drawPicker()}close(){this.pickerOn=!1,this.list=null,this.picker.classList.remove("on")}openList(t,e){this.pickerOn=!0,this.list=e,this.listTitle=t,this.pick=0,this.picker.classList.add("on"),this.drawList()}drawList(){this.picker.innerHTML=`<div class="pk-title">${this.listTitle}</div><div class="pk-list">${this.list.map((t,e)=>`<div class="${e===this.pick?"sel":""}">${e+1}&nbsp; ${t}</div>`).join("")}</div>
      <div class="pk-help">↑ ↓ or the number &nbsp;·&nbsp; <b>E</b> go &nbsp;·&nbsp; <b>Q</b> never mind</div>`}police(t,e){this.heatEl.classList.toggle("on",t>0),t>0&&(this.heatEl.innerHTML=Array.from({length:5},(n,i)=>`<span class="${i<t?"lit":""}"></span>`).join("")),this.bustEl.classList.toggle("on",e>.05),e>.05&&(this.bustEl.innerHTML=`BUSTED in ${Math.max(1,Math.ceil(3-e))}<small>glob the officers to get away</small>`)}drawPicker(){const t=e=>e===0?"L":String(e);this.picker.innerHTML=`<div class="pk-title">Which floor?</div><div class="pk-num">${t(this.pick)}</div>
      <div class="pk-help">↑ ↓ or type the number &nbsp;·&nbsp; <b>L</b> lobby &nbsp;·&nbsp; <b>T</b> top &nbsp;·&nbsp; <b>E</b> go &nbsp;·&nbsp; <b>Q</b> never mind</div>
      <div class="pk-range">L – ${this.pickMax}</div>`}keysText="";setKeys(t){t!==this.keysText&&(this.keysText=t,this.keys.innerHTML=t)}hideAll(){for(const t of[this.cross,this.keys,this.where,this.msg,this.hint,this.heatEl,this.bustEl])t.classList.remove("on");this.back.classList.remove("on")}say(t,e=3){this.msg.textContent=t,this.msg.classList.add("on"),this.msgUntil=performance.now()+e*1e3}update(t,e){this.cross.classList.toggle("on",t),this.back.classList.toggle("on",t&&!e),this.keys.classList.toggle("on",t&&!e),this.where.classList.toggle("on",t),performance.now()>this.msgUntil&&this.msg.classList.remove("on")}}const ap=9,uy=2.5,js=ap+uy;class py{constructor(t){this.P=t}t=0;phase(t,e){const n=this.P.nodes[t],i=n.fams.length;if(i<2)return"g";const s=n.fams.indexOf(e);if(s<0)return"g";const r=i*js,a=(this.t+lo(t,11)*r)%r,l=Math.floor(a/js),c=a-l*js;return l!==s?"r":c<ap?"g":"y"}walk(t,e){if(this.phase(t,e)!=="r")return!1;const n=this.P.nodes[t],i=n.fams.length,s=i*js,r=(this.t+lo(t,11)*s)%s,l=(n.fams.indexOf(e)+1)*js,c=(r-l+s)%s;return c>1&&c<s-js-2.5}}const my=[[233,196,106],[237,214,197],[247,74,158],[124,196,124],[56,134,232],[150,106,76]],gy=[[18,20,26],[198,44,48],[240,241,246],[72,178,96]],cp=[[255,196,160],[255,132,112],[236,92,124],[255,110,178]],fr=.12,Rh=[58,44,40],kd=["none","birthday","mickey","tophat","gangster","cowboy","crown","beanie","wizard","viking","pilot","model","halo","flowers","goggles","headphones","curls","afro","mohawk","bob","longhair","ponytail","braids","bun","pigtails","buzz"],jc=o=>{const t=o/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},xy=o=>{const t=o<=.0031308?o*12.92:1.055*o**.4166666666666667-.055;return Math.round(Math.max(0,Math.min(1,t))*255)};function ja(o,t){const e=Math.max(0,Math.min(1,t))*(o.length-1),n=Math.min(o.length-2,Math.floor(e)),i=e-n,s=o[n],r=o[n+1];return[0,1,2].map(a=>xy(jc(s[a])+(jc(r[a])-jc(s[a]))*i))}function Oa([o,t,e]){const n=o/255,i=t/255,s=e/255,r=Math.max(n,i,s),a=Math.min(n,i,s),l=(r+a)/2,c=r-a;if(!c)return[0,0,l];const f=l>.5?c/(2-r-a):c/(r+a);let d;return r===n?d=(i-s)/c+(i<s?6:0):r===i?d=(s-n)/c+2:d=(n-i)/c+4,[d*60,f,l]}function vy(o,t,e){if(o=(o%360+360)%360,t<=0){const c=Math.round(e*255);return[c,c,c]}const n=(1-Math.abs(2*e-1))*t,i=n*(1-Math.abs(o/60%2-1)),s=e-n/2;let r=0,a=0,l=0;return o<60?(r=n,a=i):o<120?(r=i,a=n):o<180?(a=n,l=i):o<240?(a=i,l=n):o<300?(r=i,l=n):(r=n,l=i),[Math.round((r+s)*255),Math.round((a+s)*255),Math.round((l+s)*255)]}function _y(o,t){const[e,n,i]=Oa(o);return n<.02?o:vy(e+t,n,i)}(()=>{const o=[];for(let t=0;t<=24;t++)o.push(`hsl(${t/24*360}, 72%, 56%) ${(t/24*100).toFixed(1)}%`);return`linear-gradient(90deg, ${o.join(", ")})`})();const Ch=o=>ja(my,o.skin),My=o=>ja(gy,o.mouthColor),yy=o=>ja(cp,(o.cheeks-fr)/(1-fr)),Sy=o=>{const t=Math.max(0,Math.min(1,o.cheeks/fr));return t*t*(3-2*t)};(()=>{const o=["rgb(255,255,255) 0%"];for(let t=0;t<=16;t++){const[e,n,i]=ja(cp,t/16);o.push(`rgb(${e},${n},${i}) ${((fr+t/16*(1-fr))*100).toFixed(1)}%`)}return`linear-gradient(90deg, ${o.join(", ")})`})();Oa(Rh)[0]/360;function lp(){const o=()=>Math.random();return{shape:o(),eyeSize:o(),eyeSpacing:o(),eyeHeight:o(),browWeight:o(),browHeight:o(),noseLength:o(),noseHeight:o(),mouthWidth:o(),mouthColor:o(),cheeks:Math.random()<.4?0:o(),skin:o(),hairColor:o(),hat:kd[Math.floor(Math.random()*kd.length)]}}const Zt=16,ee=16,fe=16,Fo=[26,32,42],Fd=[236,240,246],Cn=(o,t)=>[Math.max(0,Math.min(255,Math.round(o[0]*t))),Math.max(0,Math.min(255,Math.round(o[1]*t))),Math.max(0,Math.min(255,Math.round(o[2]*t)))],Pt={felt:[44,52,66],leather:[122,84,56],band:[188,76,76],party:[226,120,92],partyAlt:[240,214,120],hair:Rh,glass:[120,176,208],brass:[186,156,96],steel:[124,134,150],red:[190,58,54],gold:[216,178,82],leaf:[94,158,82],cream:[234,228,208],plum:[124,70,132]},Ri=(o,t)=>Math.round(Math.max(0,Math.min(1,o))*t),zd=2.2,by=18,wy=6,Od=.55;function Ey(o){const t=zd*Math.pow(by/zd,Math.max(0,Math.min(1,o))),e=Zt/2,n=ee/2,i=fe/2;return(s,r,a)=>{const l=Math.abs(s+.5-e)/e,c=Math.abs(r+.5-n)/n,f=l**t+c**t;if(f>1)return!1;const d=Math.abs(a+.5-i)/i;if(a>=fe-wy){const h=f<=Od?1:((1-f)/(1-Od))**(1/t);return d<=h}return f+d**t<=1}}function Ty(o){const t=Ch(o),e=Ey(o.shape),n=new Map,i=(U,G,z)=>`${U},${G},${z}`;let s=null;const r=new Set,a=new Set;let l;const c=(U,G,z,B)=>{const L=i(U,G,z);n.set(L,l?{x:U,y:G,z,c:B,part:l}:{x:U,y:G,z,c:B}),s&&s.add(L)},f=(U,G,z,B)=>{const L=i(U,G,z);n.set(L,{x:U,y:G,z,c:B}),r.delete(L),a.delete(L)},d=(U,G,z)=>n.has(i(U,G,z));for(let U=0;U<Zt;U++)for(let G=0;G<ee;G++)for(let z=0;z<fe;z++)e(U,G,z)&&c(U,G,z,t);const h=(U,G)=>{for(let z=ee-1;z>=0;z--)if(d(U,z,G))return z;return-1},u=(U,G)=>{for(let z=fe-1;z>=0;z--)if(d(U,G,z))return z;return-1},p=(U,G,z)=>{if(U<0||U>=Zt||G<0||G>=ee)return;const B=u(U,G);B>=0&&c(U,G,B,z)},m=Zt/2,x=1+Ri(o.eyeSize,3),g=1+Ri(o.eyeSize,3),v=Math.max(1,6-x),M=1+Ri(o.eyeSpacing,v-1),y=8+Ri(o.eyeHeight,4)-2-Math.floor((g-1)/2),S=y+g-1,w=[[m-M-x,m-M-1],[m+M,m+M+x-1]],E=x>=3&&g>=3;for(const[U,G]of w)for(let z=U;z<=G;z++)for(let B=y;B<=S;B++){const L=!!(E&&z>U&&z<G&&B>y&&B<S);l=E&&!L?"eye":"pupil",p(z,B,E?L?Fo:Fd:Fo)}l=void 0,s=r;const _=Ri(o.browWeight,3),b=S+2+(Ri(o.browHeight,4)-2);if(_>0){l="brow";for(const[U,G]of w)for(let z=U-1;z<=G+1;z++)for(let B=0;B<_;B++)p(z,b+B,Pt.hair);l=void 0}s=null;const C=Ri(o.noseLength,8),A=5+(Ri(o.noseHeight,6)-3);if(C>0){const U=Cn(t,.9);l="nose";for(let G=m-1;G<=m;G++)for(let z=A;z<=A+1;z++){const B=u(G,z);if(!(B<0))for(let L=1;L<=C;L++)c(G,z,B+L,U)}l=void 0}const I=2*Ri(o.mouthWidth,4),N=3;if(I>0){const U=My(o),G=I>=6?2:1;l="mouth";for(let z=m-I/2;z<=m+I/2-1;z++)for(let B=N;B<N+G;B++)p(z,B,U);l=void 0}const F=Sy(o);if(F>0){const U=yy(o),G=(D,O)=>D[0]===O[0]&&D[1]===O[1]&&D[2]===O[2],z=y-1,B=N+(I>=6?2:1),L=Math.max(B+.5,z-.5);for(const[D,O]of w){const Y=O<m,K=(D+O)/2,ft=K+.35*((Y?m-1.5:m+.5)-K);for(let ut=Math.floor(ft-2);ut<=Math.ceil(ft+2);ut++)if(!(Y?ut>m-2:ut<m+1))for(let mt=B;mt<=z;mt++){const xt=1-((ut-ft)/1.9)**2-((mt-L)/1.3)**2;if(xt<=0)continue;const Rt=u(ut,mt),Gt=Rt>=0?n.get(i(ut,mt,Rt)):void 0;if(!Gt||Gt.part||!G(Gt.c,t))continue;const se=F*.72*Math.pow(xt,.8),Te=[0,1,2].map(Ve=>Math.round(t[Ve]+(U[Ve]-t[Ve])*se));n.set(i(ut,mt,Rt),{x:ut,y:mt,z:Rt,c:Te,blend:t})}}}const V=(U,G=1)=>{for(let z=0;z<Zt;z++)for(let B=0;B<fe;B++){const L=h(z,B);if(!(L<0))for(let D=1;D<=G;D++)c(z,L+D,B,U)}},q=(U,G,z)=>{const B=Math.ceil(G)+1;for(let L=m-B;L<m+B;L++)for(let D=m-B;D<m+B;D++)Math.hypot(L+.5-m,D+.5-m)<=G&&c(L,U,D,z)},Z=(U,G,z,B)=>{for(let L=U;L<=G;L++)for(let D=0;D<Zt;D++)for(let O=0;O<fe;O++)Math.hypot(D+.5-m,O+.5-m)<=z&&c(D,L,O,B)},st=(U,G,z,B,L)=>{const D=Math.ceil(B)+1;for(let O=Math.floor(U-D);O<=U+D;O++)for(let Y=Math.floor(G-D);Y<=G+D;Y++)for(let K=Math.floor(z-D);K<=z+D;K++)Math.hypot(O+.5-U,Y+.5-G,K+.5-z)<=B&&c(O,Y,K,L)},tt=(U,G,z,B=1)=>{for(let L=U;L<=G;L++)for(let D=0;D<Zt;D++){const O=u(D,L);O>=0&&c(D,L,O+B,z)}};switch(s=a,o.hat){case"birthday":{for(let U=0;U<9;U++)Z(ee+U,ee+U,5.4-U*.62,U%2?Pt.partyAlt:Pt.party);st(m,ee+9.5,m,1.6,Fd);break}case"mickey":{const U=h(m,m)+2;for(const G of[-.5,Zt+.5])st(G,U,m,4.2,Fo);break}case"tophat":{q(ee,8.6,Pt.felt),Z(ee+1,ee+10,5,Pt.felt),Z(ee+3,ee+4,5.05,Pt.band);break}case"gangster":{q(ee,9.6,Pt.felt),Z(ee+1,ee+5,5,Pt.felt),Z(ee+1,ee+2,5.05,Pt.band);break}case"goggles":{tt(y,S,Pt.brass);for(const[U,G]of w)for(let z=U;z<=G;z++)for(let B=y;B<=S;B++){const L=u(z,B);L>=0&&c(z,B,L+1,Pt.glass)}break}case"pilot":{V(Pt.leather,2),tt(ee-4,ee-3,Pt.brass);for(let U=ee-4;U>=4;U--)for(const G of[0,1,Zt-2,Zt-1])for(let z=0;z<fe;z++)d(G,U,z)&&c(G,U,z,Pt.leather);break}case"model":{q(ee,12.5,Pt.partyAlt),Z(ee+1,ee+2,4.4,Pt.partyAlt);break}case"curls":{let U=7;const G=()=>(U=(U*1103515245+12345)%2147483648)/2147483648;for(let z=-2;z<Zt+2;z++)for(let B=-2;B<fe+2;B++){const L=h(Math.max(0,Math.min(Zt-1,z)),Math.max(0,Math.min(fe-1,B)));L<0||(G()<.6&&c(z,L+1,B,Pt.hair),G()<.34&&c(z,L+2,B,Pt.hair),G()<.14&&c(z,L+3,B,Pt.hair))}break}case"bob":{V(Pt.hair,2);for(let U=S+1;U<ee;U++)for(let G=0;G<Zt;G++)for(let z=0;z<fe;z++)(G<=1||G>=Zt-2||z<=1)&&d(G,U,z)&&c(G,U,z,Pt.hair);break}case"pigtails":{V(Pt.hair,2);for(const U of[-1.5,Zt+1.5])st(U,ee-5,m,3.4,Pt.hair);break}case"crown":{const U=Pt.gold,G=Cn(U,1.15),z=Pt.band,B=(O,Y)=>{const K=Math.hypot(O+.5-m,Y+.5-m);return K>=5.1&&K<=6.9};let L=0;for(let O=0;O<Zt;O++)for(let Y=0;Y<fe;Y++)B(O,Y)&&(L=Math.max(L,h(O,Y)+3));for(let O=0;O<Zt;O++)for(let Y=0;Y<fe;Y++){if(!B(O,Y))continue;const K=h(O,Y);if(!(K<0))for(let ft=K+1;ft<=L;ft++)c(O,ft,Y,ft===L?G:U)}const D=[[7,13],[12,10],[2,10],[12,4],[2,4]];for(const[O,Y]of D){const K=Math.hypot(O+1-m,Y+1-m);for(let ft=O;ft<=O+1;ft++)for(let ut=Y;ut<=Y+1;ut++){const mt=Math.hypot(ft+.5-m,ut+.5-m)>K;for(let xt=1;xt<=(mt?5:3);xt++)c(ft,L+xt,ut,mt&&xt===5?G:U)}}for(let O=m-1;O<=m;O++)for(let Y=L+2;Y<=L+3;Y++)for(let K=14;K<=15;K++)c(O,Y,K,z);break}case"beanie":{const U=Pt.red,G=Pt.cream,z=Math.max(S+1,ee-6),B=Math.min(z+2,ee-1),L=[];for(let D=z;D<=B;D++)for(let O=-1;O<=Zt;O++)for(let Y=-1;Y<=fe;Y++)d(O,D,Y)?c(O,D,Y,G):(d(O-1,D,Y)||d(O+1,D,Y)||d(O,D,Y-1)||d(O,D,Y+1))&&L.push([O,D,Y]);for(const[D,O,Y]of L)c(D,O,Y,G);for(let D=B+1;D<ee;D++)for(let O=0;O<Zt;O++)for(let Y=0;Y<fe;Y++)d(O,D,Y)&&c(O,D,Y,D===B+1?Cn(U,.82):U);for(let D=0;D<Zt;D++)for(let O=0;O<fe;O++){const Y=h(D,O);Y<=B||(c(D,Y+1,O,U),c(D,Y+2,O,U))}st(m,h(m,m)+4.5,m,1.9,G);break}case"cowboy":{let U=0;for(let G=0;G<Zt;G++)for(let z=0;z<fe;z++)U=Math.max(U,h(G,z)+1);for(let G=0;G<Zt;G++)for(let z=0;z<fe;z++){const B=h(G,z);if(!(B<0||Math.hypot(G+.5-m,z+.5-m)>5))for(let L=B+1;L<U;L++)c(G,L,z,Pt.leather)}for(let G=m-11;G<m+11;G++)for(let z=m-11;z<m+11;z++){const B=Math.abs(G+.5-m);if(Math.hypot(B,z+.5-m)>10.7)continue;const L=B>7.5?2:B>5.5?1:0;for(let D=0;D<=L;D++)c(G,U+D,z,Pt.leather)}for(let G=0;G<Zt;G++)for(let z=0;z<fe;z++){const B=Math.abs(G+.5-m);if(Math.hypot(B,z+.5-m)>5)continue;const L=B<1?2:B<2?1:0;for(let D=U+1;D<=U+7-L;D++)c(G,D,z,Pt.leather);L>0&&c(G,U+7-L,z,Cn(Pt.leather,.8))}Z(U+1,U+2,5.05,Pt.felt);break}case"wizard":{const U=Pt.plum,G=Cn(U,.82),z=h(m,m)+1;for(let O=m-6;O<m+6;O++)for(let Y=m-6;Y<m+6;Y++){if(Math.hypot(O+.5-m,Y+.5-m)>5.2)continue;const K=h(O,Y);if(!(K<0))for(let ft=K+1;ft<=z;ft++)c(O,ft,Y,U)}const B=11;for(let O=m-12;O<m+12;O++)for(let Y=m-12;Y<m+12;Y++){const K=Math.hypot(O+.5-m,Y+.5-m);if(K<=5.2||K>B)continue;const ft=O>=0&&O<Zt&&Y>=0&&Y<fe?h(O,Y):-1;c(O,Math.max(z-Math.max(0,Math.round(K)-8),ft+1,S+2),Y,G)}const L=13;for(let O=0;O<=L;O++){const Y=O/L,K=5-4.1*Y,ft=m-6.5*Y*Y;for(let ut=m-6;ut<m+6;ut++)for(let mt=-2;mt<fe;mt++)Math.hypot(ut+.5-m,mt+.5-ft)<=K&&c(ut,z+O,mt,U)}const D=(O,Y)=>{for(let K=m-Y;K<m+Y;K++){const ft=u(K,O);ft>=0&&c(K,O,ft,Pt.gold)}};D(z+3,1),D(z+4,2),D(z+5,1),D(z+8,1),D(z+11,1);break}case"halo":{let U=-1;for(let O=0;O<Zt;O++)for(let Y=0;Y<fe;Y++)U=Math.max(U,h(O,Y));const G=U+3,z=Cn(Pt.gold,1.15),B=4.9,L=6.7,D=Math.ceil(L)+1;for(let O=m-D;O<m+D;O++)for(let Y=m-D;Y<m+D;Y++){const K=Math.hypot(O+.5-m,Y+.5-m);K<B||K>L||c(O,G,Y,Y>=m?z:Pt.gold)}break}case"headphones":{const U=Math.min(S+1,10),G=m-2,z=m+1;for(let B=0;B<Zt;B++)for(let L=G;L<=z;L++){const D=h(B,L);D<0||(c(B,D+1,L,Pt.steel),c(B,D+2,L,Pt.steel))}for(let B=U+3;B<ee;B++)for(const L of[0,Zt-1])for(let D=G;D<=z;D++)d(L,B,D)&&c(L,B,D,Pt.steel);for(let B=0;B<3;B++)for(let L=U-4;L<=U+3;L++)for(let D=m-4;D<=m+3;D++)Math.hypot(L+.5-U,D+.5-m)>3.6||(c(-B,L,D,Fo),c(Zt-1+B,L,D,Fo));for(let B=U-2;B<=U+1;B++)for(let L=m-2;L<=m+1;L++)Math.hypot(B+.5-U,L+.5-m)<=1.6&&(c(-2,B,L,Pt.steel),c(Zt+1,B,L,Pt.steel));break}case"viking":{const U=Cn(Pt.steel,.78),G=Math.max(S+2,ee-5);for(let L=G;L<ee;L++)for(let D=0;D<Zt;D++)for(let O=0;O<fe;O++)d(D,L,O)&&c(D,L,O,L===G?U:Pt.steel);for(let L=0;L<Zt;L++)for(let D=0;D<fe;D++){const O=h(L,D);O<G||(c(L,O+1,D,Pt.steel),c(L,O+2,D,Pt.steel))}const z=Math.max(S+1,G-1);for(let L=z;L<=ee;L++)for(let D=m-1;D<=m;D++){const O=u(D,L);O>=0&&c(D,L,O+1,U)}const B=Math.max(h(5,m)-4,S+4);for(const L of[-1,1])for(let D=0;D<=18;D++){const O=D/18,Y=O*2.05,K=m+L*(6.2+6*Math.sin(Y));st(K,B+8.4-8.4*Math.cos(Y),m,2.6-1.6*O,Pt.cream)}break}case"flowers":{const U=Math.max(S+1,Math.min(S+3,ee-4)),G=Pt.leaf,z=Cn(Pt.leaf,.82),B=(K,ft)=>Math.floor(m+K*ft),L=[[0,1],[.87,.5],[.87,-.5],[0,-1]],D=[];for(const[K,ft]of L){let ut=2;for(;ut<12&&d(B(K,ut),U,B(ft,ut));)ut+=.5;D.push(ut)}const O=[];for(let K=U;K<=U+1;K++)for(let ft=0;ft<Zt;ft++)for(let ut=0;ut<fe;ut++){if(!d(ft,K,ut))continue;let mt=!1;for(let xt=-1;xt<=1;xt++)for(let Rt=-1;Rt<=1;Rt++)d(ft+xt,K,ut+Rt)||(mt=!0,O.push([ft+xt,K,ut+Rt]));mt&&O.push([ft,K,ut])}for(const[K,ft,ut]of O)c(K,ft,ut,ft===U?z:G);const Y=[Pt.red,Pt.gold,Pt.cream];for(let K=0;K<L.length;K++){const[ft,ut]=L[K],mt=Math.round(m+ft*(D[K]+1)),xt=Math.round(m+ut*(D[K]+1)),Rt=Y[K%Y.length];st(mt,U+1.5,xt,1.5,Rt),ft>0&&st(2*m-mt,U+1.5,xt,1.5,Rt)}break}case"afro":{const z=h(m,m),B=Math.max(S+2,ee-3);for(let L=m-10;L<m+10;L++)for(let D=m-10;D<m+10;D++){const O=Math.abs(L+.5-m),Y=Math.abs(D+.5-m),K=(O*O+Y*Y)/(10*10),ft=h(L,D);if(K>1&&ft<0)continue;const ut=K>1?0:7.5*Math.sqrt(1-K),xt=D>=fe-6?Math.max(S+1,B-Math.max(0,O-4.5)):S+1,Rt=ft>=0?xt:Math.max(xt,Math.ceil(z+.5-ut)),Gt=K>1?ft:Math.max(ft,Math.floor(z-.5+ut));for(let se=Rt;se<=Gt;se++)c(L,se,D,se<xt+2?Cn(Pt.hair,.8):Pt.hair)}break}case"mohawk":{const U=Pt.hair,G=Cn(t,.74);for(let B=0;B<Zt;B++)for(let L=0;L<fe;L++){const D=h(B,L);if(!(D<0))for(let O=S+2;O<=D;O++)d(B,O,L)&&f(B,O,L,G)}const z=h(m,m);for(let B=1;B<fe-1;B++){if(h(m,B)<z-4)continue;const D=(B-1)/(fe-3),O=2+Math.round(4*Math.sin(Math.PI*D));for(const Y of[m-1,m])for(let K=h(Y,B)+1;K<=h(Y,B)+O;K++)c(Y,K,B,U)}break}case"ponytail":{const U=Pt.hair,G=Math.max(h(m-1,2),h(m,2))-2;for(let z=0;z<Zt;z++)for(let B=0;B<fe;B++){const L=h(z,B);L>S&&c(z,L,B,U)}V(U,2);for(let z=S+1;z<ee;z++)for(let B=0;B<Zt;B++)for(let L=0;L<fe;L++)(B<=1||B>=Zt-2||L<=3)&&d(B,z,L)&&c(B,z,L,U);for(let z=3;z<=S;z++){const B=6-Math.max(0,Math.min(3,S-z));for(let L=m-B;L<m+B;L++)for(let D=0;D<=2;D++)d(L,z,D)&&c(L,z,D,U)}for(let z=0;z<=14;z++){const B=z/14;st(m,G-10*B*B,1.5-4.4*Math.sqrt(B),2.7-1.3*B,U)}st(m,G-.5,-.6,2.1,Pt.band);break}case"longhair":{const U=Pt.hair,G=fe-5,z=2;V(U,2);for(let B=0;B<ee;B++)for(let L=0;L<Zt;L++)for(let D=0;D<fe;D++){if(!d(L,B,D))continue;const O=D>=G,Y=L<z||L>=Zt-z;O&&!Y||O&&Y&&B>=y&&B<=S||c(L,B,D,U)}for(let B=Math.max(ee-3,S+2);B<ee;B++)for(let L=0;L<Zt;L++)for(let D=G;D<fe;D++)d(L,B,D)&&c(L,B,D,U);for(let B=0;B<Zt;B++)for(let L=0;L<fe;L++){if(!(B<z||B>=Zt-z||L<z)||h(B,L)<0)continue;let O=0;for(;!d(B,O,L);)O++;for(let Y=O-1;Y>=O-3;Y--)c(B,Y,L,U)}break}case"buzz":{const U=Pt.hair,G=Cn(Pt.hair,1.75),z=Math.min(ee-2,Math.max(S+3,ee-3));for(let B=0;B<Zt;B++)for(let L=0;L<fe;L++){const D=h(B,L);if(D<0)continue;const O=Math.abs(B+.5-m),K=L>=fe-6?O<5.5?0:O<6.5?1:2:3,ft=Math.max(S+1,Math.min(z-K,D-1));for(let ut=ft;ut<=D;ut++)d(B,ut,L)&&c(B,ut,L,ut<z?G:U)}break}case"bun":{const U=Cn(Pt.hair,.74),G=S+2;for(let L=0;L<Zt;L++)for(let D=0;D<fe;D++){const O=h(L,D);if(O<G)continue;const Y=D<=5?5:D<=9?3:2;for(let K=O;K>O-Y&&K>=G;K--)d(L,K,D)&&c(L,K,D,Pt.hair);c(L,O+1,D,Pt.hair)}const z=4.5,B=h(m,4);st(m,B+3,z,3.1,Pt.hair);for(let L=m-4;L<m+4;L++)for(let D=1;D<=8;D++)if(Math.hypot(L+.5-m,D+.5-z)<=2.6)for(let O=B+1;O<=B+2;O++)c(L,O,D,U);break}case"braids":{V(Pt.hair,2);for(let z=S+1;z<ee;z++)for(let B=0;B<Zt;B++)for(let L=0;L<fe;L++)(B<=1||B>=Zt-2||L<=1)&&d(B,z,L)&&c(B,z,L,Pt.hair);const U=Cn(Pt.hair,1.3),G=-5;for(const z of[-1,Zt]){const B=Math.max(0,Math.min(Zt-1,z)),L=Math.min(h(B,6),ee-4);if(!(L<0)){for(let D=G;D<=L;D++){const O=D<=G+3,Y=D<=G+1;let K=(D%4+4)%4<2?Pt.hair:U;Y&&(K=Pt.band);for(let ft=-1;ft<=1;ft++)for(let ut=-1;ut<=1;ut++)(!O||Math.abs(ft)+Math.abs(ut)<2)&&c(z+ft,D,6+ut,K)}st(z+.5,G-2,6.5,1.9,Pt.band)}}break}}s=null;const ot=.18,ct=.25;let it=-1;if(a.size){const U=new Map;let G=0,z=0;for(const D of a){const O=n.get(D);if(!O)continue;z++;const Y=`${O.c[0]},${O.c[1]},${O.c[2]}`,K=U.get(Y);K?K.n++:U.set(Y,{n:1,c:O.c,chroma:(Math.max(...O.c)-Math.min(...O.c))/255}),U.get(Y).chroma>=ot&&G++}const B=z>0&&G/z<ct;let L=null;for(const D of U.values())!B&&D.chroma<ot||(!L||D.n>L.n)&&(L=D);L&&(it=Oa(L.c)[0])}else r.size&&(it=Oa(Rh)[0]);if(it>=0){const U=o.hairColor*360-it;if(Math.abs(U)>.5)for(const G of[...a,...r]){const z=n.get(G);z&&(z.c=_y(z.c,U))}}return{voxels:[...n.values()],anchor:it}}function th(o){return Ty(o).voxels}const Ay=[{n:[1,0,0],t1:[0,1,0],t2:[0,0,1]},{n:[-1,0,0],t1:[0,0,1],t2:[0,1,0]},{n:[0,1,0],t1:[0,0,1],t2:[1,0,0]},{n:[0,-1,0],t1:[1,0,0],t2:[0,0,1]},{n:[0,0,1],t1:[1,0,0],t2:[0,1,0]},{n:[0,0,-1],t1:[0,1,0],t2:[1,0,0]}],tl=.42,oa=new bt,Bd=(o,t,e)=>(oa.setRGB(o/255,t/255,e/255,an),[oa.r,oa.g,oa.b]);function fS(o,t){const e=new Map;for(const b of o)e.set(`${b.x},${b.y},${b.z}`,b);const n=(b,C,A)=>e.get(`${b},${C},${A}`),i=(b,C)=>b[0]===C[0]&&b[1]===C[1]&&b[2]===C[2],s=(b,C)=>i(b.c,C.c)||!!b.blend&&(!!C.blend||i(b.blend,C.c))||!!C.blend&&i(C.blend,b.c);let r=1/0,a=1/0,l=1/0,c=-1/0,f=-1/0,d=-1/0;for(const b of o)b.x<r&&(r=b.x),b.y<a&&(a=b.y),b.z<l&&(l=b.z),b.x>c&&(c=b.x),b.y>f&&(f=b.y),b.z>d&&(d=b.z);const h=(r+c)/2,u=(a+f)/2,p=(l+d)/2,m=[],x=[],g=[],v=[],M=[],y=new Set;for(const b of o){const C=b.x-h,A=b.y-u,I=b.z-p,N=Bd(b.c[0],b.c[1],b.c[2]),F=Bd(b.c[0]*tl,b.c[1]*tl,b.c[2]*tl);for(const{n:V,t1:q,t2:Z}of Ay){if(n(b.x+V[0],b.y+V[1],b.z+V[2]))continue;const st=(U,G)=>[C+V[0]/2+q[0]*U+Z[0]*G,A+V[1]/2+q[1]*U+Z[1]*G,I+V[2]/2+q[2]*U+Z[2]*G],tt=st(-.5,-.5),ot=st(.5,-.5),ct=st(.5,.5),it=st(-.5,.5);for(const U of[tt,ot,ct,tt,ct,it])m.push(U[0],U[1],U[2]),x.push(V[0],V[1],V[2]),g.push(N[0],N[1],N[2]);for(const[U,G,z]of[[q,Z,1],[q,Z,-1],[Z,q,1],[Z,q,-1]]){const B=n(b.x+U[0]*z,b.y+U[1]*z,b.z+U[2]*z);if(B&&s(B,b)&&!n(b.x+U[0]*z+V[0],b.y+U[1]*z+V[1],b.z+U[2]*z+V[2]))continue;const L=mt=>[C+V[0]/2+U[0]*z/2+G[0]*mt/2,A+V[1]/2+U[1]*z/2+G[1]*mt/2,I+V[2]/2+U[2]*z/2+G[2]*mt/2],D=L(1),O=L(-1),Y=D.map(mt=>mt.toFixed(2)).join(),K=O.map(mt=>mt.toFixed(2)).join(),ft=Y<K?`${Y}|${K}`:`${K}|${Y}`;if(y.has(ft))continue;y.add(ft);const ut=.006;v.push(D[0]+V[0]*ut,D[1]+V[1]*ut,D[2]+V[2]*ut,O[0]+V[0]*ut,O[1]+V[1]*ut,O[2]+V[2]*ut),M.push(F[0],F[1],F[2],F[0],F[1],F[2])}}}const S=new Ce;S.setAttribute("position",new $t(m,3)),S.setAttribute("normal",new $t(x,3)),S.setAttribute("color",new $t(g,3));const w=new Ce;w.setAttribute("position",new $t(v,3)),w.setAttribute("color",new $t(M,3));const E=[(c-r)/2+.5,(f-a)/2+.5,(d-l)/2+.5],_=Math.max(E[0],E[1],E[2])*1.15;return{faces:S,edges:w,radius:_}}function _a(o,t=2,e=.42){let n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(const it of o)n=[Math.min(n[0],it.x),Math.min(n[1],it.y),Math.min(n[2],it.z)],i=[Math.max(i[0],it.x),Math.max(i[1],it.y),Math.max(i[2],it.z)];const s=2,r=n[0]-s,a=n[1]-s,l=n[2]-s,c=i[0]-n[0]+1+s*2,f=i[1]-n[1]+1+s*2,d=i[2]-n[2]+1+s*2,h=new Int32Array(c*f*d).fill(-1);o.forEach((it,U)=>{h[it.x-r+c*(it.y-a+f*(it.z-l))]=U});const u=(it,U,G)=>it<0||U<0||G<0||it>=c||U>=f||G>=d?-1:h[it+c*(U+f*G)],p=Math.ceil(c*t),m=Math.ceil(f*t),x=Math.ceil(d*t);let g=new Float32Array(p*m*x);for(let it=0;it<x;it++)for(let U=0;U<m;U++)for(let G=0;G<p;G++)g[G+p*(U+m*it)]=u(Math.floor((G+.5)/t),Math.floor((U+.5)/t),Math.floor((it+.5)/t))>=0?1:0;const v=e*t,M=Math.max(1,Math.ceil(v*2.2)),y=[];let S=0;for(let it=-M;it<=M;it++){const U=Math.exp(-(it*it)/(2*v*v));y.push(U),S+=U}for(let it=0;it<y.length;it++)y[it]/=S;const w=(it,U)=>{const G=new Float32Array(it.length),z=U===0?1:U===1?p:p*m,B=U===0?p:U===1?m:x;for(let L=0;L<x;L++)for(let D=0;D<m;D++)for(let O=0;O<p;O++){const Y=O+p*(D+m*L),K=U===0?O:U===1?D:L;let ft=0;for(let ut=-M;ut<=M;ut++){const mt=K+ut;mt<0||mt>=B||(ft+=it[Y+ut*z]*y[ut+M])}G[Y]=ft}return G};g=w(w(w(g,0),1),2);const E=(it,U,G)=>it<0||U<0||G<0||it>=p||U>=m||G>=x?0:g[it+p*(U+m*G)],_=.5,b=new Int32Array((p-1)*(m-1)*(x-1)).fill(-1),C=[],A=[],I=[],N=(it,U,G)=>it+(p-1)*(U+(m-1)*G),F=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],V=it=>[it&1,it>>1&1,it>>2&1],q=new bt,Z=(n[0]+i[0])/2,st=(n[1]+i[1])/2,tt=(n[2]+i[2])/2;for(let it=0;it<x-1;it++)for(let U=0;U<m-1;U++)for(let G=0;G<p-1;G++){const z=[];let B=0;for(let Se=0;Se<8;Se++){const[Ne,H,Xe]=V(Se),oe=E(G+Ne,U+H,it+Xe);z.push(oe),oe>_&&B++}if(B===0||B===8)continue;let L=0,D=0,O=0,Y=0;for(const[Se,Ne]of F){const H=z[Se],Xe=z[Ne];if(H>_==Xe>_)continue;const oe=(_-H)/(Xe-H),k=V(Se),T=V(Ne);L+=k[0]+(T[0]-k[0])*oe,D+=k[1]+(T[1]-k[1])*oe,O+=k[2]+(T[2]-k[2])*oe,Y++}L=G+L/Y,D=U+D/Y,O=it+O/Y;const K=(L+.5)/t+r,ft=(D+.5)/t+a,ut=(O+.5)/t+l,mt=Ry(E,L,D,O),xt=Math.hypot(mt[0],mt[1],mt[2])||1,Rt=-mt[0]/xt,Gt=-mt[1]/xt,se=-mt[2]/xt;let Te=u(Math.floor(K-Rt*.45-r),Math.floor(ft-Gt*.45-a),Math.floor(ut-se*.45-l));if(Te<0){let Se=1/0;const Ne=Math.floor(K-r),H=Math.floor(ft-a),Xe=Math.floor(ut-l);for(let oe=-1;oe<=1;oe++)for(let k=-1;k<=1;k++)for(let T=-1;T<=1;T++){const $=u(Ne+T,H+k,Xe+oe);if($<0)continue;const j=o[$],rt=(j.x+.5-K)**2+(j.y+.5-ft)**2+(j.z+.5-ut)**2;rt<Se&&(Se=rt,Te=$)}}const Ve=Te>=0?o[Te].c:[200,160,140];q.setRGB(Ve[0]/255,Ve[1]/255,Ve[2]/255,an),b[N(G,U,it)]=C.length/3,C.push((K-Z-.5)/16,(ft-st-.5)/16,(ut-tt-.5)/16),A.push(Rt,Gt,se),I.push(q.r,q.g,q.b)}const ot=[];for(let it=1;it<x-1;it++)for(let U=1;U<m-1;U++)for(let G=1;G<p-1;G++){const z=E(G,U,it)>_;G<p-1&&z!==E(G+1,U,it)>_&&el(ot,b[N(G,U-1,it-1)],b[N(G,U,it-1)],b[N(G,U,it)],b[N(G,U-1,it)],z),U<m-1&&z!==E(G,U+1,it)>_&&el(ot,b[N(G-1,U,it-1)],b[N(G-1,U,it)],b[N(G,U,it)],b[N(G,U,it-1)],z),it<x-1&&z!==E(G,U,it+1)>_&&el(ot,b[N(G-1,U-1,it)],b[N(G,U-1,it)],b[N(G,U,it)],b[N(G-1,U,it)],z)}const ct=new Ce;return ct.setAttribute("position",new $t(C,3)),ct.setAttribute("normal",new $t(A,3)),ct.setAttribute("color",new $t(I,3)),ct.setIndex(ot),ct.computeBoundingSphere(),ct}function el(o,t,e,n,i,s){t<0||e<0||n<0||i<0||(s?o.push(t,e,n,t,n,i):o.push(t,n,e,t,i,n))}function Ry(o,t,e,n){const i=(r,a,l)=>{const c=Math.floor(r),f=Math.floor(a),d=Math.floor(l),h=r-c,u=a-f,p=l-d;let m=0;for(let x=0;x<8;x++){const g=x&1,v=x>>1&1,M=x>>2&1;m+=o(c+g,f+v,d+M)*(g?h:1-h)*(v?u:1-u)*(M?p:1-p)}return m};return[i(t+.5,e,n)-i(t-.5,e,n),i(t,e+.5,n)-i(t,e-.5,n),i(t,e,n+.5)-i(t,e,n-.5)]}const Ci=.56,nl=.42,Cy=.36,zo=.085,to=480,Kn=20,ra=Kn+2,Vd=150,Py=["none","none","birthday","tophat","cowboy","beanie","wizard","flowers","goggles","headphones","curls","afro","mohawk","bob","longhair","ponytail","braids","bun","pigtails","buzz","crown","viking"];class Ly{constructor(t,e,n){this.P=t,this.B=e,this.sig=n;const i=pi(1977);this.headMat=Ie(new Me({vertexColors:!0}),{ambient:1.05});for(let f=0;f<ra;f++){let d=lp();for(const y of Object.keys(d))y!=="hat"&&(d[y]=i());d.cheeks=i()<.4?0:i(),d.hat=Xt(i,Py),f>=Kn&&(d={...d,hat:"pilot",hairColor:.6+(f-Kn)*.02,skin:f===Kn?.18:.85,eyeSize:.45,browWeight:.8,cheeks:0}),this.params.push(d);const[h,u,p]=Ch(d);this.skin.push(f>=Kn?new bt("#2346a0"):new bt().setRGB(h/255,u/255,p/255,an));const m=th(d),x=_a(m,1,.5),g=new ge(x,this.headMat,Math.ceil(to/Kn*2.4));g.count=0,g.frustumCulled=!1,this.lo.push(g),this.group.add(g);const v=_a(m,.5,.7),M=new ge(v,this.headMat,Math.ceil(to/Kn*2.4));M.count=0,M.frustumCulled=!1,this.far.push(M),this.group.add(M),this.hi.push(null),this.pending.push(f)}const s=new ce(1,1,1).translate(0,-.5,0);this.limbs=new ge(s,Ie(new Me({color:16777215})),to*4),this.limbs.count=0,this.limbs.frustumCulled=!1,this.group.add(this.limbs);const r=document.createElement("canvas");r.width=r.height=64;const a=r.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(0,0,0,0.42)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64);const c=new wn({map:new po(r),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});this.blobs=new ge(new Hn(1,1).rotateX(-Math.PI/2),c,to),this.blobs.count=0,this.blobs.frustumCulled=!1,this.group.add(this.blobs);for(let f=0;f<to;f++)this.agents.push(this.blank(f))}group=new Be;agents=[];hi=[];lo=[];far=[];limbs;blobs;params=[];skin=[];pending=[];headMat;rnd=pi(4242);spawnT=0;occupied=new Set;onSay=()=>{};onStuck=()=>{};blank(t){return{n:t,design:t%Kn,S:1,on:!1,kind:"street",p:new R,up:new R(0,1,0),fwd:new R(0,0,1),e:0,side:1,dir:1,s:0,speed:1.2,lat:0,cross:null,waitT:0,aside:0,bid:-1,seat:null,key:"",phase:0,swing:0,armsUp:0,lean:0,sit:0,lie:0,type:0,wave:0,hop:0,hopV:0,flee:0,stuck:0,stuckP:null,stuckUp:null,stuckFwd:null,fly:0,turnTo:null,said:0,ride:null,linger:0,walk:null,veh:null,air:null,from:null}}free(){for(const t of this.agents)if(!t.on)return t;return null}dress(t,e=this.rnd){t.design=Math.floor(e()*Kn),t.S=1+e()*.25,t.phase=e()*6,t.hop=0,t.hopV=0,t.flee=0,t.stuck=0,t.stuckP=null,t.fly=0,t.sit=0,t.lie=0,t.type=0,t.armsUp=0,t.lean=0,t.wave=0,t.turnTo=null,t.said=0,t.lat=0,t.ride=null,t.linger=0,t.walk=null,t.veh=null,t.air=null,t.from=null}laneAt(t,e,n,i,s,r){return this.P.at(this.P.nodes[t.a].p,this.P.nodes[t.b].p,Math.max(0,Math.min(1,e/t.len)),n*(ss+i),s,r)}nearEdges=[];nearAt=new R(1e9,0,0);spawnStreet(t,e,n){const i=this.free();if(!i)return;const s=t.clone().setLength(pt);if(this.nearAt.distanceTo(s)>15&&(this.nearAt.copy(s),this.nearEdges=this.P.edges.filter(r=>this.P.nodes[r.a].p.clone().add(this.P.nodes[r.b].p).normalize().multiplyScalar(pt).distanceTo(s)<66+r.len/2).map(r=>r.id)),!!this.nearEdges.length)for(let r=0;r<12;r++){const a=this.P.edges[this.nearEdges[Math.floor(this.rnd()*this.nearEdges.length)]],l=9+this.rnd()*Math.max(.1,a.len-18),c=this.rnd()<.5?-1:1,f=this.laneAt(a,l,c,0,Gd,je),d=f.distanceTo(s);if(!(d<e||d>n)){this.dress(i),i.on=!0,i.kind="street",i.e=a.id,i.s=l,i.side=c,i.dir=this.rnd()<.5?-1:1,i.speed=1+this.rnd()*.7,i.cross=null,i.waitT=0,i.bid=-1,i.seat=null,i.p.copy(f),i.up.copy(f).normalize(),i.fwd.copy(je).multiplyScalar(i.dir);return}}}nextLeg(t){const e=this.P.edges[t.e],n=t.dir>0?e.b:e.a,i=this.P.nodes[n],s=i.edges.filter(m=>m!==t.e),r=this.P.edges[s.length?s[Math.floor(this.rnd()*s.length)]:t.e],a=r.a===n?1:-1,l=a>0?8.5:r.len-8.5,c=t.p.clone(),f=[-1,1].map(m=>({side:m,p:this.laneAt(r,l,m,0,new R,je).clone()}));f.sort((m,x)=>m.p.distanceTo(c)-x.p.distanceTo(c));let d=f[0];this.rnd()<.35&&(d=f[1]);const h=m=>{const x=[];for(const g of i.edges){const v=this.P.edges[g];Math.sign(c.dot(v.n))!==Math.sign(m.dot(v.n))&&x.push(g)}return x};let u=h(d.p);u.length>1&&(d=f[0],u=h(d.p));const p=u.length?this.P.edges[u[0]].fam:-1;t.cross={a:c,b:d.p,t:0,len:c.distanceTo(d.p),node:n,fam:p,e2:r.id,side2:d.side,dir2:a},t.waitT=0}walkStreet(t,e){const n=t.flee>0?4.6:t.speed;if(t.cross){const l=t.cross;if(l.t===0&&l.fam>=0&&!this.sig.walk(l.node,l.fam)&&t.flee<=0){t.waitT+=e,t.swing=Math.max(0,t.swing-e*4),je.copy(l.b).sub(l.a),t.fwd.copy(je).addScaledVector(t.up,-je.dot(t.up)).normalize();return}if(l.t+=n*(l.fam>=0?1.25:1)*e/Math.max(.1,l.len),l.t>=1)t.e=l.e2,t.side=l.side2,t.dir=l.dir2,t.s=l.dir2>0?8.5:this.P.edges[l.e2].len-8.5,t.cross=null;else{t.p.lerpVectors(l.a,l.b,l.t).setLength(pt),t.up.copy(t.p).normalize(),je.copy(l.b).sub(l.a),t.fwd.copy(je).addScaledVector(t.up,-je.dot(t.up)).normalize(),t.swing=Math.min(1,t.swing+e*4),t.phase+=e*n*5.2;return}}const i=this.P.edges[t.e];t.s+=t.dir*n*e;const s=t.dir>0?t.s>=i.len-8.5:t.s<=8.5,r=this.laneAt(i,t.s+t.dir*1.5,t.side,t.lat,qd,Yd);(!this.clear(r)||!this.clear(this.laneAt(i,t.s,t.side,0,qd,Yd)))&&(t.aside=.7),t.aside-=e,t.aside>0?t.lat+=(-1.3-t.lat)*Math.min(1,e*5):t.lat*=Math.exp(-e*.6);const a=this.laneAt(i,t.s,t.side,t.lat,Gd,je);t.p.copy(a),t.up.copy(a).normalize(),t.fwd.copy(je).multiplyScalar(t.dir),t.swing=Math.min(1,t.swing+e*4),t.phase+=e*n*5.2,s&&this.nextLeg(t)}floorCount=new Map;seatAll(t,e){const n=new Set,i=this.floorCount;i.clear();for(const l of this.agents)l.on&&l.kind==="inside"&&!l.ride&&!l.linger&&i.set(l.key,(i.get(l.key)??0)+1);let s=0;for(const l of this.agents)l.on&&l.kind==="inside"&&(l.ride||l.linger)&&s++;const r=[];for(const l of this.B.map.values()){const c=this.B.where(l.b,e),f=c.d<1.5;for(const d of l.floorsBuilt.keys())!l.floorsBuilt.get(d).furnished||!f&&d>0||r.push({Bt:l,f:d,d:f?Math.abs(c.y-(d+.5)*l.plan.fh):20+c.d})}r.sort((l,c)=>l.d-c.d);let a=s;for(const{Bt:l,f:c}of r){const f=`${l.b.id}:${c}`;if(this.occupied.has(f)){const p=i.get(f)??0;if(a+p>Vd)continue;a+=p,n.add(f);continue}const d=l.floorsBuilt.get(c),h=t(l.b.O),u=[];if(d.seats.forEach((p,m)=>{const x=lo(l.b.id,c,m);let g=0;p.where==="office"?g=p.pose==="type"?.72*(1-h)+.06:.3*(1-h):p.where==="home"?g=p.pose==="lie"?.65*h+.04:.32*(1-h*.5):p.where==="shop"?g=p.pose==="stand"?.95:.45*(1-h*.7):g=.85,x<=g&&u.push(m)}),!(a+u.length>Vd-8)){n.add(f),this.occupied.add(f);for(const p of u){const m=d.seats[p],x=this.free();if(!x)break;a++,this.dress(x,pi(Math.floor(lo(l.b.id,c,p,7)*4294967296))),x.on=!0,x.kind="inside",x.bid=l.b.id,x.seat=m,x.key=f;const g=l.b;this.P.world(g,Bo.set(m.x,m.y+g.lift,m.z),x.p),x.up.copy(g.Y),x.fwd.set(0,0,0).addScaledVector(g.X,Math.sin(m.yaw)).addScaledVector(g.Z,Math.cos(m.yaw)).normalize(),x.sit=m.pose==="sit"||m.pose==="type"?1:0,x.type=m.pose==="type"?1:0,x.lie=m.pose==="lie"?1:0}}}for(const l of this.agents)l.on&&l.ride&&!this.B.map.has(l.ride.bid)&&(l.on=!1);for(const l of this.occupied)if(!n.has(l)){this.occupied.delete(l);for(const c of this.agents)c.on&&c.kind==="inside"&&c.key===l&&!c.stuck&&!c.ride&&(c.on=!1)}}liftArrived(t,e,n,i){const s=t.plan.lifts[e],r=t.b,a=Math.round(n/t.plan.fh);if(i&&!this.agents.some(l=>l.on&&l.ride&&l.ride.bid===r.id&&l.ride.li===e)){const l=1+Math.floor(this.rnd()*2.6);for(let c=0;c<l;c++)this.board(t,e,n)}for(const l of this.agents)if(!(!l.on||!l.ride||l.ride.bid!==r.id||l.ride.li!==e)&&this.rnd()<.65){const c=l.p.clone();l.ride=null,l.linger=14+this.rnd()*14;const f=(s.x0+s.x1)/2+(this.rnd()-.5)*2.6,d=s.z1+1.4+this.rnd()*1.8,h=this.P.world(r,Bo.set(f,n+r.lift,d),new R);l.walk={from:c,to:h,t:-.6-this.rnd()*.8},l.fwd.copy(r.Z),l.key=`${r.id}:${a}`,l.seat={x:f,y:n,z:d,yaw:0,pose:"stand",where:"lobby",f:a},this.rnd()<.3&&this.onSay(l,Xt(this.rnd,["Excuse me.","My floor!","Bye now.","Mind the doors."]))}}board(t,e,n){const i=t.plan.lifts[e],s=t.b,r=this.free();r&&(this.dress(r),r.on=!0,r.kind="inside",r.bid=s.id,r.key=`lift:${s.id}:${e}`,r.seat=null,r.ride={bid:s.id,li:e,x:(this.rnd()-.5)*(i.x1-i.x0-.9),z:-.6+this.rnd()*.6},r.up.copy(s.Y),r.fwd.copy(s.Z))}carry(t){const e=this.B.map.get(t.ride.bid);if(!e){t.on=!1;return}const n=e.lifts.cars[t.ride.li],i=e.plan.lifts[t.ride.li];this.P.world(e.b,Bo.set((i.x0+i.x1)/2+t.ride.x,n.y+e.b.lift,(i.z0+i.z1)/2+t.ride.z),t.p)}startle(t,e){for(const n of this.agents){if(!n.on||n.stuck>0)continue;const i=n.p.distanceTo(t);i>e||(n.hopV=2.2+this.rnd(),n.flee=4+this.rnd()*3,n.kind==="street"?je.copy(n.p).sub(t).dot(n.fwd)<0&&!n.cross&&(n.dir=-n.dir,n.fwd.negate()):n.lie&&(n.lie=0),i<e*.6&&this.rnd()<.5&&this.onSay(n,Xt(this.rnd,["Eek!","Whoa!","Hey!","Yikes!","Watch it!","Aaah!"])))}}candyHit(t){t.stuck>0||(t.hopV=2.4,t.wave=1.2,this.onSay(t,Xt(this.rnd,["Ow! …ooh, candy!","Hey! Thanks?","Candy!","Ow! Lemon, my favourite.","Is this a gumball?","Sweet!"])))}blast(t,e,n){let i=0;for(const s of this.agents){if(!s.on||s.veh||s.ride||s.air||s.stuck>0)continue;const r=s.p.distanceTo(t);if(r>e)continue;const a=s.p.clone().sub(t);a.addScaledVector(s.up,-a.dot(s.up)),a.lengthSq()<1e-4&&a.set(1,0,0),a.normalize();const l=n*(1-r/e);s.kind==="street"||s.kind==="cop"?(s.air=a.multiplyScalar(3+l*6).addScaledVector(s.up,3+l*4),s.cross=null):s.hopV=2+l*2,i++<2&&this.onSay(s,Xt(this.rnd,["Wheee!","CANDY!","Whoa!","Sweets from the sky!","My hat!"]))}}noticeCandy(t){for(const e of this.agents)if(!(!e.on||e.kind!=="street"||e.stuck>0||e.air)&&!(e.p.distanceTo(t)>5))return e.hopV=1.6,e.turnTo=t.clone().sub(e.p).normalize(),this.rnd()<.5&&this.onSay(e,Xt(this.rnd,["Candy!","Mine!","Ooh!","Five-second rule!"])),e;return null}stick(t,e){if(t.stuck=120,t.fly=0,t.cross=null,t.flee=0,e){t.stuckUp=t.kind==="inside"?this.P.buildings[t.bid].Y.clone():e.p.clone().normalize();const n=e.n.clone().addScaledVector(t.stuckUp,-e.n.dot(t.stuckUp)).normalize();t.stuckFwd=n,t.stuckP=e.p.clone().addScaledVector(n,.32).addScaledVector(t.stuckUp,.35),this.onStuck(e.p.clone().addScaledVector(t.stuckUp,.9),n)}else t.stuckUp=t.up.clone(),t.stuckFwd=t.fwd.clone(),t.stuckP=t.p.clone(),this.onStuck(t.p.clone().addScaledVector(t.up,.05),t.up.clone());t.sit=0,t.lie=0,t.type=0,this.onSay(t,Xt(this.rnd,["Mmmf!","Mmmmf!","Hmmf!"])),this.startle(t.p,9),t.hopV=0,t.flee=0}update(t,e,n,i){if(this.pending.length){const a=this.pending.shift(),l=_a(th(this.params[a]),2,.42),c=new ge(l,this.headMat,Math.ceil(to/Kn*2.4));c.count=0,c.frustumCulled=!1,this.hi[a]=c,this.group.add(c)}this.seatAll(i,e.pos),this.spawnT-=t;const s=e.pos.clone().setLength(pt);if(this.spawnT<=0){this.spawnT=.25;const a=this.P.districtAt(s.clone().normalize()).d,l=a==="downtown"?320:a==="midtown"?270:a==="rows"?170:a==="park"?120:70;let c=0;for(const d of this.agents)if(d.on&&d.kind==="street"){if(d.p.distanceTo(s)>70&&d.stuck<=0){d.on=!1;continue}c++}const f=c<l*.5;for(let d=0;d<(f?60:4)&&c<l;d++,c++)this.spawnStreet(s,f?3:40,64)}const r=e.pos;for(const a of this.agents){if(!a.on)continue;if(a.stuck>0){if(a.stuck-=t,a.fly=Math.min(1,a.fly+t*5),a.stuckP&&(a.p.lerp(a.stuckP,Math.min(1,t*10)),a.up.copy(a.stuckUp),a.fwd.copy(a.stuckFwd)),a.armsUp=.85+Math.sin(performance.now()/180+a.n)*.08,a.lean=.22,a.swing=0,a.phase+=t*8,a.stuck<=0){if(a.armsUp=0,a.lean=0,a.flee=5,a.hopV=2,this.onSay(a,Xt(this.rnd,["Ugh!","Gross.","Finally!","Ugh, goo."])),a.kind==="street")a.p.setLength(pt),a.up.copy(a.p).normalize(),this.relane(a);else if(a.seat){const c=this.P.buildings[a.bid];this.P.world(c,Bo.set(a.seat.x,a.seat.y+c.lift,a.seat.z),a.p)}}continue}if(a.flee=Math.max(0,a.flee-t),a.air){a.p.addScaledVector(a.air,t),a.up.copy(a.p).normalize(),a.air.addScaledVector(a.up,-9.8*t),a.phase+=t*14,a.swing=1,a.armsUp=.6,a.p.length()<=pt&&(a.p.setLength(pt),a.air=null,a.armsUp=0,a.flee=4,a.kind==="street"&&this.relane(a),this.onSay(a,Xt(this.rnd,["Ow!","Oof!","Hey!","My hat!","Road hog!"])));continue}if(a.veh){const c=a.veh.car;if(!c.on){a.on=!1;continue}const f=Oo.crossVectors(c.up,c.fwd).normalize(),d=a.veh;if(d.tx!==void 0){const h=d.tx-d.x,u=Math.min(Math.abs(h),t*1.4)*Math.sign(h);if(d.x+=u,a.swing=Math.min(1,a.swing+t*4),a.phase+=t*6,Math.abs(h)<.02&&(d.tx=void 0,d.off!==void 0)){const p=d.off;a.p.copy(c.p).addScaledVector(f,d.x).addScaledVector(c.up,d.y).addScaledVector(c.fwd,d.z),this.alight(a,a.p,p),a.walk=null;continue}}a.p.copy(c.p).addScaledVector(f,d.x).addScaledVector(c.up,d.y).addScaledVector(c.fwd,d.z),a.up.copy(c.up),d.tx!==void 0?a.fwd.copy(f).multiplyScalar(Math.sign(d.tx-d.x)||1):d.fx?a.fwd.copy(f).multiplyScalar(d.fx):a.fwd.copy(c.fwd),a.p.distanceTo(r)>140&&(a.on=!1)}if(a.kind==="cop"&&this.copStep(a,t),a.ride&&this.carry(a),a.walk){const c=a.walk;c.t+=t/1.4;const f=Fe.clamp(c.t,0,1);a.p.lerpVectors(c.from,c.to,f),c.t>0&&c.t<1&&(a.swing=Math.min(1,a.swing+t*4),a.phase+=t*6,a.fwd.copy(c.to).sub(c.from).addScaledVector(a.up,-c.to.clone().sub(c.from).dot(a.up)).normalize()),c.t>=1&&(a.walk=null)}if(a.linger>0&&(a.linger-=t,a.linger<=0)){a.on=!1;continue}a.kind==="street"?this.walkStreet(a,t):a.kind==="cop"||a.walk||(a.swing=Math.max(0,a.swing-t*3),a.type&&(a.phase+=t*9));const l=a.p.distanceTo(r);if(l<4.5&&a.lie===0){const c=je.copy(r).sub(a.p);if(c.addScaledVector(a.up,-c.dot(a.up)).normalize(),a.kind==="street"&&l<1.6&&!a.cross){const f=Math.sign(c.dot(Oo.crossVectors(a.fwd,a.up)))||1;a.lat=Fe.clamp(a.lat-f*t*2.5,-1.3,1.3)}(a.kind==="inside"||a.speed<.5||l<2.5)&&(a.turnTo=c.clone()),l<3&&this.rnd()<t*.15&&(a.wave=1.5)}else a.turnTo=null;a.wave=Math.max(0,a.wave-t),(a.hopV>0||a.hop>0)&&(a.hop+=a.hopV*t,a.hopV-=9*t,a.hop<=0&&(a.hop=0,a.hopV=0))}this.draw(n)}copTarget=null;cop(t){const e=this.free();if(!e)return null;this.dress(e),e.design=Kn+(this.rnd()<.5?0:1),e.S=1.12,e.on=!0,e.kind="cop",e.from=t,e.bid=-1,e.seat=null;const n=Oo.crossVectors(t.up,t.fwd).normalize();return e.p.copy(t.p).addScaledVector(n,(this.rnd()<.5?-1:1)*1.6).setLength(pt),e.up.copy(e.p).normalize(),e.fwd.copy(t.fwd),this.onSay(e,Xt(this.rnd,["Stop right there!","Freeze!","Police! Don't move!","Hands where I can see them!"])),e}copStep(t,e){const n=this.copTarget;if(!n){t.linger=t.linger>0?t.linger:8,t.from&&t.from.on&&(je.copy(t.from.p).sub(t.p).length()>1.5?this.stepToward(t,t.from.p,2.2,e):t.on=!1);return}t.linger=0,je.copy(n).sub(t.p).length()>.9?this.stepToward(t,n,t.flee>0?2.5:4.9,e):(t.swing=Math.max(0,t.swing-e*4),t.turnTo=je.copy(n).sub(t.p).normalize().clone())}stepToward(t,e,n,i){const s=je.copy(e).setLength(pt).sub(t.p);s.addScaledVector(t.up,-s.dot(t.up));const r=s.length();r<1e-4||(s.divideScalar(r),t.p.addScaledVector(s,Math.min(r,n*i)).setLength(pt),t.up.copy(t.p).normalize(),t.fwd.copy(s),t.swing=Math.min(1,t.swing+i*4),t.phase+=i*n*5,this.pushOut(t.p,.3))}pushOut(t,e){for(const n of this.P.near(t,40,ky)){const i=this.P.buildings[n],s=this.P.local(i,t,Bo),r=i.tiers[0],a=r.w/2+e,l=r.d/2+e;if(Math.abs(s.x)>=a||Math.abs(s.z)>=l)continue;const c=a-Math.abs(s.x),f=l-Math.abs(s.z);c<f?t.addScaledVector(i.X,Math.sign(s.x)*c):t.addScaledVector(i.Z,Math.sign(s.z)*f),t.setLength(pt)}}copsAt(t,e){let n=0;for(const i of this.agents)i.on&&i.kind==="cop"&&i.stuck<=0&&!i.air&&i.p.distanceTo(t)<e&&n++;return n}clearCops(t=!1){for(const e of this.agents)e.on&&e.kind==="cop"&&(t||e.stuck<=0)&&(e.on=!1)}passenger(t,e,n,i,s=!0){const r=this.free();return r?(this.dress(r),r.S=.85+this.rnd()*.15,r.on=!0,r.kind="veh",r.bid=-1,r.seat=null,r.sit=s?1:0,r.veh={car:t,x:e,y:n,z:i,sit:s},r.p.copy(t.p),r.up.copy(t.up),r.fwd.copy(t.fwd),r):null}boardVehicle(t,e,n,i,s){t.kind="veh",t.seat=null,t.sit=0,t.walk=null,t.linger=0,t.key="",t.veh={car:e,x:n,y:i,z:s,sit:!1}}alight(t,e,n){t.veh=null,t.kind="inside",t.bid=-1,t.key=n,t.seat={x:0,y:0,z:0,yaw:0,pose:"stand",where:"lobby",f:0},t.walk={from:t.p.clone(),to:e.clone(),t:0},t.linger=10+this.rnd()*10}waiter(t,e,n,i,s=!1){const r=this.free();return r?(this.dress(r),r.on=!0,r.kind="inside",r.bid=-1,r.key=i,r.sit=s?1:0,r.seat={x:0,y:0,z:0,yaw:0,pose:s?"sit":"stand",where:"lobby",f:0},r.p.copy(t),r.up.copy(e),r.fwd.copy(n).addScaledVector(e,-n.dot(e)).normalize(),r):null}dropKey(t){for(const e of this.agents)e.on&&e.key===t&&!e.veh&&e.stuck<=0&&(e.on=!1)}clear=()=>!0;unload(t){for(const e of this.agents)e.on&&e.veh&&e.veh.car===t&&(e.on=!1)}bail(t){const e=this.free();if(!e)return;this.dress(e);const n=Oo.crossVectors(t.up,t.fwd).normalize();e.on=!0,e.kind="street",e.p.copy(t.p).addScaledVector(n,1.6).setLength(pt),e.up.copy(e.p).normalize(),this.relaneNear(e),e.air=n.clone().multiplyScalar(2.5).addScaledVector(e.up,3.2),e.flee=6,this.onSay(e,Xt(this.rnd,["Hey! My car!","That's MY car!","Thief!","Not again!","Bring it back!"]))}carsNear(t,e){for(const n of t){if(!n.on||n.mode==="lane")continue;const i=n.vel.length();if(i<2)continue;const s=Oo.crossVectors(n.up,n.fwd).normalize(),r=n.model==="bus"?10.5:4.8,a=n.model==="bus"?2.5:1.9;for(const l of this.agents){if(!l.on||l.air||l.veh||l.ride||l.kind!=="street"&&l.kind!=="cop")continue;const c=je.copy(l.p).sub(n.p),f=c.dot(n.fwd),d=c.dot(s);Math.abs(d)>a/2+1.6||f<-r/2-.5||f>r/2+7||(Math.abs(f)<r/2+.3&&Math.abs(d)<a/2+.3&&l.stuck<=0?(l.air=n.vel.clone().multiplyScalar(.7).addScaledVector(n.up,3.5+i*.18).addScaledVector(s,Math.sign(d||1)*2),l.cross=null,e(l,n)):f>0&&l.kind==="street"&&l.hop<=0&&l.stuck<=0&&(l.hopV=2.6,l.flee=3,l.lat=Fe.clamp(l.lat+Math.sign(d||1)*1.3,-1.4,1.4)))}}}relaneNear(t){let e=0,n=1/0;const i=t.p.clone().normalize();for(const s of this.nearEdges.length?this.nearEdges:this.P.edges.map(r=>r.id)){const r=this.P.edges[s],a=Math.abs(i.dot(r.n)),l=this.P.nodes[r.a].p,c=this.P.nodes[r.b].p;i.dot(l.clone().add(c).normalize())<Math.cos(r.len/pt/2+.02)||a<n&&(n=a,e=s)}t.e=e,t.dir=this.rnd()<.5?1:-1,this.relane(t)}relane(t){const e=this.P.edges[t.e],n=this.P.nodes[e.a].p;this.P.nodes[e.b].p;const i=t.p.clone().normalize(),s=Math.atan2(i.dot(je.crossVectors(e.n,n)),i.dot(n))*pt;t.s=Fe.clamp(s,9,e.len-9),t.side=Math.sign(-i.dot(e.n))||1}m=new Kt;q=new Ee;q2=new Ee;v=new R;s=new R;e=new Oi;basis=new Kt;draw(t){const e=new Array(ra).fill(0),n=new Array(ra).fill(0),i=new Array(ra).fill(0);let s=0,r=0;const{m:a,q:l,q2:c,v:f,s:d,e:h}=this;for(const u of this.agents){if(!u.on)continue;const p=u.S;let m=u.fwd;u.turnTo&&u.stuck<=0&&(Hd.copy(u.fwd).lerp(u.turnTo,u.sit?.45:.85).normalize(),m=Hd);const x=u.up;il.crossVectors(x,m).normalize(),Wd.crossVectors(il,x).normalize(),this.basis.makeBasis(il,x,Wd),l.setFromRotationMatrix(this.basis),u.lean&&l.multiply(c.setFromAxisAngle(sl.set(1,0,0),-u.lean)),u.lie&&l.multiply(c.setFromAxisAngle(sl.set(1,0,0),-Math.PI/2));const g=Math.abs(Math.sin(u.phase))*.035*u.swing,v=u.lie?Ci*p/2+.06:u.sit?.03:nl*p+g,M=Iy.copy(u.p).addScaledVector(x,v+u.hop);u.lie&&M.addScaledVector(x,0).addScaledVector(m,-.15);const y=(A,I)=>Dy.set(A,I,0).applyQuaternion(l).add(M),S=t.distanceTo(M),w=S<9&&this.hi[u.design],E=S>24,_=w?this.hi[u.design]:E?this.far[u.design]:this.lo[u.design],b=w?e[u.design]++:E?i[u.design]++:n[u.design]++;if(b>=_.instanceMatrix.count)continue;a.compose(y(0,Ci*p/2),l,d.setScalar(Ci*p)),_.setMatrixAt(b,a);const C=Math.sin(u.phase)*.55*u.swing;for(let A=0;A<2;A++){const I=A?1:-1;h.set(u.sit?-Math.PI/2*.95:I*C,0,0),c.copy(l).multiply(Xd.setFromEuler(h)),a.compose(y(I*.11*p,.02),c,d.set(zo*p,nl*p,zo*p)),this.limbs.setMatrixAt(s,a),this.limbs.setColorAt(s++,this.skin[u.design])}for(let A=0;A<2;A++){const I=A?1:-1,N=u.armsUp*Math.PI*.92;let F=-I*C*.8*(1-u.armsUp),V=I*(.12+N);u.type&&(F=-1.25+Math.sin(u.phase+A*2)*.08,V=I*.15),u.wave>0&&A===1&&(V=I*(2.4+Math.sin(performance.now()/120)*.35),F=0),h.set(F,0,V),c.copy(l).multiply(Xd.setFromEuler(h)),a.compose(y(I*(Ci*p/2+zo*p*.5),Ci*p*.32),c,d.set(zo*p,Cy*p,zo*p)),this.limbs.setMatrixAt(s,a),this.limbs.setColorAt(s++,this.skin[u.design])}u.kind==="street"&&u.hop<.5&&u.stuck<=0&&(c.setFromUnitVectors(sl.set(0,1,0),x),a.compose(f.copy(u.p).addScaledVector(x,.03),c,d.set(.95*p,1,.95*p)),this.blobs.setMatrixAt(r++,a))}this.hi.forEach((u,p)=>{u&&(u.count=Math.min(e[p],u.instanceMatrix.count),u.instanceMatrix.needsUpdate=!0)}),this.lo.forEach((u,p)=>{u.count=Math.min(n[p],u.instanceMatrix.count),u.instanceMatrix.needsUpdate=!0}),this.far.forEach((u,p)=>{u.count=Math.min(i[p],u.instanceMatrix.count),u.instanceMatrix.needsUpdate=!0}),this.limbs.count=s,this.limbs.instanceMatrix.needsUpdate=!0,this.limbs.instanceColor&&(this.limbs.instanceColor.needsUpdate=!0),this.blobs.count=r,this.blobs.instanceMatrix.needsUpdate=!0}headOf(t,e=new R){const n=t.lie?Ci*t.S/2+.06:t.sit?.03:nl*t.S;return e.copy(t.p).addScaledVector(t.up,n+t.hop+Ci*t.S*(t.lie?.5:1))}hitTest(t,e){let n=null,i=1/0;const s=je.subVectors(e,t),r=s.length();if(r<1e-6)return null;s.divideScalar(r);for(const a of this.agents){if(!a.on||a.stuck>0)continue;const l=this.headOf(a,Uy).addScaledVector(a.up,-Ci*a.S*.5),c=Ci*a.S*.62,f=Ny.subVectors(t,l),d=f.dot(s),h=f.lengthSq()-c*c,u=d*d-h;if(u<0)continue;const p=-d-Math.sqrt(u);p<-c||p>r||p<i&&(i=p,n=a)}return n?{a:n,t:Math.max(0,i)/r}:null}count(){let t=0;for(const e of this.agents)e.on&&t++;return t}}const Gd=new R,je=new R,Oo=new R,Bo=new R,Hd=new R,il=new R,Wd=new R,sl=new R,Iy=new R,Dy=new R,Uy=new R,Ny=new R,Xd=new Ee,qd=new R,Yd=new R,ky=[];class Fy{constructor(t,e){this.T=t,this.player=e;const n=s=>new Me({color:s}),i=(s,r,a,l,c,f,d)=>{const h=new ie(new ce(s,r,a),n(d));h.position.set(l,c,f),this.cabin.add(h)};i(1.7,.3,.5,0,.98,1,"#2a2a2e"),i(.55,.5,.15,.42,.8,.25,"#3c3a40"),i(.55,.5,.15,-.42,.8,.25,"#3c3a40"),i(.3,.2,.12,-.42,1.12,.27,"#3c3a40"),i(1.7,.07,1.9,0,1.47,-.2,"#4a4648");for(const s of[-.82,.82])i(.07,.5,.08,s,1.22,1.1,"#202024"),i(.07,.5,.08,s,1.22,-1.05,"#202024");i(1.6,.06,.06,0,1.45,1.12,"#202024"),i(.55,.06,.06,0,1.05,.4,"#151515"),this.cabin.visible=!1}car=null;kind=null;yaw=0;pitch=.22;camPos=new R;camSet=!1;wantOff=!1;blocked=()=>!1;cabin=new Be;get on(){return!!this.car}enter(t,e){this.car=t,this.kind=e,this.wantOff=!1,this.yaw=0,this.pitch=e==="drive"?.22:0,this.camSet=!1,this.player.vehicle=!0,this.player.mdx=0,this.player.mdy=0,e==="drive"?(t.mode==="lane"||t.mode==="free"||t.mode==="police")&&(this.T.free(t),t.mode="you"):(t.fare=!0,t.hold=Math.max(t.hold,e==="bus"?3:1e9)),this.player.vel.set(0,0,0)}exit(){const t=this.car;if(!t)return;const e=new R().crossVectors(t.up,t.fwd).normalize(),n=this.kind==="drive"?[1,-1]:[-1,1];let i=t.p.clone();for(const s of n){const r=t.p.clone().addScaledVector(e,s*(Jn[t.model]/2+.9)).addScaledVector(t.fwd,this.kind==="bus"?tn.bus/2-1.4:0).setLength(pt);if(!this.blocked(r.clone().addScaledVector(t.up,1))){i=r;break}}this.player.place(i,i.clone().normalize(),t.fwd),this.player.vel.copy(t.vel).multiplyScalar(this.kind==="drive"?.3:0),this.kind==="drive"?(t.mode="free",t.ctl.throttle=0,t.ctl.steer=0,t.ctl.hand=!0):(t.fare=!1,t.hold=2.5,t.route=[]),this.car=null,this.kind=null,this.wantOff=!1,this.player.vehicle=!1}update(t){const e=this.car;if(!e)return;const n=this.player.keys;if(this.yaw-=this.player.mdx*.0035,this.pitch=Fe.clamp(this.pitch+this.player.mdy*.0025,this.kind==="drive"?-.1:-1,this.kind==="drive"?1.1:1),this.player.mdx=0,this.player.mdy=0,this.kind==="drive"&&(e.ctl.throttle=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),e.ctl.steer=(n.has("KeyA")||n.has("ArrowLeft")?1:0)-(n.has("KeyD")||n.has("ArrowRight")?1:0),e.ctl.boost=n.has("ShiftLeft")||n.has("ShiftRight"),e.ctl.hand=n.has("Space"),e.v>4&&(this.yaw*=Math.exp(-t*.8))),this.player.pos.copy(e.p),this.player.vel.copy(e.vel),this.wantOff&&e.v<.4&&this.exit(),this.car&&this.kind==="taxi"){const i=this.car,s=$d.crossVectors(i.up,i.fwd).normalize();this.cabin.matrixAutoUpdate=!1,this.cabin.matrix.makeBasis(s,i.up,i.fwd).setPosition(i.p),this.cabin.matrixWorldNeedsUpdate=!0,this.cabin.visible=!0}else this.cabin.visible=!1}camera(t,e){const n=this.car,i=n.up,s=$d.crossVectors(i,n.fwd).normalize();if(this.kind==="drive"){const r=aa.copy(n.p).addScaledVector(i,1.4),a=zy.copy(n.fwd).negate().applyAxisAngle(i,this.yaw),l=7.2+(n.model==="van"?1:0),c=Oy.copy(r).addScaledVector(a,l*Math.cos(this.pitch)).addScaledVector(i,l*Math.sin(this.pitch)+.6),f=30;let d=1;for(let h=1;h<=f;h++){const u=Vy.copy(r).lerp(c,h/f);if(this.blocked(u.clone())){d=(h-1)/f;break}}d<1&&(d<.4?c.copy(r).addScaledVector(i,4.2).addScaledVector(n.fwd,-1.8):c.copy(r).lerp(By.copy(c),d)),this.camSet||(this.camPos.copy(c),this.camSet=!0),this.camPos.lerp(c,1-Math.exp(-e*9)),t.position.copy(this.camPos),t.up.copy(i),t.lookAt(aa.copy(n.p).addScaledVector(i,1.2).addScaledVector(n.fwd,3))}else{const r=this.kind==="taxi"?aa.copy(n.p).addScaledVector(i,1.22).addScaledVector(n.fwd,-.75).addScaledVector(s,-.42):aa.copy(n.p).addScaledVector(i,1.85).addScaledVector(n.fwd,tn.bus/2-3.4).addScaledVector(s,-.55);t.position.copy(r);const a=new Kt().makeBasis(s.clone().negate(),i,n.fwd.clone().negate());t.quaternion.setFromRotationMatrix(a).multiply(Wy.setFromAxisAngle(Gy.set(0,1,0),this.yaw)).multiply(Xy.setFromAxisAngle(Hy.set(1,0,0),-this.pitch)),t.up.copy(i)}}aim(t){const e=new R(0,0,-1).applyQuaternion(t.quaternion),n=t.position.clone();return this.kind==="drive"&&n.copy(this.car.p).addScaledVector(this.car.up,2).addScaledVector(e,2.6),{from:n,dir:e}}}const $d=new R,aa=new R,zy=new R,Oy=new R,By=new R,Vy=new R,Gy=new R,Hy=new R,Wy=new Ee,Xy=new Ee,qy=3;class Yy{constructor(t,e){this.T=t,this.C=e}heat=0;unseen=0;bust=0;spawnT=0;onSay=()=>{};onBusted=()=>{};onLost=()=>{};get level(){return Math.min(5,Math.floor(this.heat))}add(t){const e=this.level;this.heat=Math.min(5.5,this.heat+t),this.unseen=0,this.level>=1&&e===0?this.onSay("Sirens! The police are coming."):this.level>e&&this.onSay(this.level>=4?"Every police car on the planet is after you.":"More police!")}cars(){return this.T.cars.filter(t=>t.on&&t.mode==="police")}update(t,e,n,i){const s=e.clone().setLength(pt),r=this.cars();if(this.level>=1){this.spawnT-=t;const f=Math.min(4,this.level);r.length<f&&this.spawnT<=0&&(this.T.spawnPolice(s),this.spawnT=3.5),this.C.copTarget=i?s:n?n.p:e}else this.C.copTarget=null;let a=!1;for(const f of r)(f.sees||f.p.distanceTo(s)<22)&&(a=!0);this.C.copsAt(s,18)>0&&(a=!0),this.unseen=a?0:this.unseen+t,this.heat>0&&this.unseen>12&&(this.heat=Math.max(0,this.heat-t*.12),this.heat<.35&&this.giveUp());for(const f of r){const d=f.p.distanceTo(n?n.p:s);f.out<2&&d<11&&f.vel.length()<3&&(!n||n.vel.length()<4)&&(f.out++,this.C.cop(f),f.out<2&&Math.random()<.6&&(f.out++,this.C.cop(f)))}const l=n?3:1.3;(i?0:this.C.copsAt(n?n.p:s,l))>0&&this.level>=1?(this.bust+=t,this.bust>=qy&&(this.bust=0,this.onBusted())):this.bust=Math.max(0,this.bust-t*1.5)}giveUp(){this.heat=0,this.bust=0;for(const t of this.cars())t.mode="free",t.ctl.throttle=0,t.ctl.steer=0;this.C.copTarget=null,this.onLost()}reset(){this.heat=0,this.bust=0,this.unseen=0;for(const t of this.T.cars)t.on&&t.model==="police"&&(t.on=!1);this.C.clearCops(!0),this.C.copTarget=null}}const Zd=["First time?","They took my shoelaces too.","I only jaywalked.","The food here is goo. Oh — that's yours.","Small world, isn't it?"];class $y{scene=new xh;cam=new bn(60,1,.05,100);t=0;line="";mate;constructor(){const t=[],e=d=>new bt(d),n=(d,h,u,p,m,x,g)=>t.push({x0:d,y0:h,z0:u,x1:p,y1:m,z1:x,c:g,k:0,ref:0,out:0}),i=e("#8d8f88"),s=e("#5d5f5a");n(-2,-.2,-2.5,2,0,2,s),n(-2.2,0,-2.7,2.2,3,-2.5,i),n(-2.2,0,-2.5,-2,3,2,i),n(2,0,-2.5,2.2,3,2,i),n(-2.2,3,-2.7,2.2,3.2,2,e("#7b7d77"));for(let d=-1.9;d<=1.9;d+=.22)n(d-.025,0,1.95,d+.025,3,2,e("#3a3d40"));n(-2,1.4,1.94,2,1.48,2.01,e("#3a3d40")),n(-1.95,.45,-2.5,1.2,.52,-1.9,e("#6a4a32")),n(-1.95,0,-2.45,-1.85,.45,-1.95,e("#3a3d40")),n(1.1,0,-2.45,1.2,.45,-1.95,e("#3a3d40")),n(1.4,0,-2.3,1.8,.45,-1.9,e("#9aa0a6"));for(let d=-.45;d<=.45;d+=.15)n(d-.02,2.1,-2.52,d+.02,2.7,-2.48,e("#2a2c30"));const r=ki(t),a=new Me({vertexColors:!0});this.scene.add(new ie(r,a));const l=new ie(new Hn(1,.65),new wn({color:"#16224a"}));l.position.set(0,2.4,-2.49),this.scene.add(l),this.scene.add(new hm(8949928,.55));const c=new cm(16769712,9,9,1.6);c.position.set(0,2.8,0),this.scene.add(c);const f=new ie(new ni(.07,10,8),new wn({color:"#fff2cc"}));f.position.copy(c.position),this.scene.add(f),this.scene.background=new bt("#000"),this.mate=new Be,this.scene.add(this.mate)}start(){this.t=0,this.mate.clear();const t=lp(),e=th(t),n=new ie(_a(e,2,.42),new Me({vertexColors:!0}));n.scale.setScalar(.62),n.position.set(-1,.52+.31,-2),n.rotation.y=.5;const[i,s,r]=Ch(t),a=new Me({color:new bt().setRGB(i/255,s/255,r/255,an)});for(const l of[-1,1]){const c=new ie(new ce(.09,.42,.09).translate(0,-.21,0),a);c.position.set(-1+l*.12,.54,-2),c.rotation.x=-Math.PI/2*.95,c.rotation.y=.5,this.mate.add(c)}this.mate.add(n),this.line=Zd[Math.floor(Math.random()*Zd.length)]}update(t,e){this.t+=t;const n=Math.min(1,this.t/6);return this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix(),this.cam.position.set(.9-n*.5,1.55,1.4-n*.3),this.cam.lookAt(-.6,1,-2),e.render(this.scene,this.cam),this.t>6.5}}const Zy=o=>Math.max(2.6,1.4+o.split(/\s+/).length/2.6);class Kd{el;svg;path;text=null;until=0;who=null;anchor=null;w=0;h=0;dx=0;dy=0;set=!1;constructor(){this.el=document.createElement("div"),this.el.className="bub",document.body.append(this.el),this.svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.svg.setAttribute("class","bub-string"),this.path=document.createElementNS("http://www.w3.org/2000/svg","path"),this.svg.append(this.path),document.body.append(this.svg)}say(t,e,n){this.who=t,this.text=e,this.until=n+Zy(e),this.el.textContent=e,this.el.style.width="",this.el.classList.remove("on"),this.el.offsetWidth,this.w=Math.min(220,this.el.offsetWidth+1),this.h=this.el.offsetHeight,this.el.style.width=`${this.w}px`,this.el.classList.add("on"),this.anchor=null,this.set=!1}end(){this.text=null,this.who=null,this.el.classList.remove("on"),this.svg.classList.remove("on")}place(t,e){if(!this.text)return;const n=innerWidth,i=innerHeight,s=!!t&&!t.behind&&t.x>0&&t.x<n&&t.y>0&&t.y<i;if(!this.anchor)if(s){const v=t.x<n/2?1:-1;this.anchor={x:t.x+v*(this.w/2+22),y:t.y-8}}else{const v=t&&(t.behind?-(t.x-n/2):t.x-n/2)<0?-1:1;this.anchor={x:n/2+v*n*.28,y:i*.7}}const r=Math.max(this.w/2+10,Math.min(n-this.w/2-10,this.anchor.x)),a=Math.max(this.h+12,Math.min(i-16,this.anchor.y));if(this.set?(this.dx+=(r-this.dx)*.2,this.dy+=(a-this.dy)*.2):(this.dx=r,this.dy=a,this.set=!0),this.el.style.left=`${this.dx-this.w/2}px`,this.el.style.top=`${this.dy-this.h}px`,!t){this.svg.classList.remove("on");return}let l=t.x,c=t.y+10;if(!s){let v=l-n/2,M=c-i/2;t.behind&&(v=-v,M=-M);const y=Math.min(Math.abs((n/2+60)/(v||1e-6)),Math.abs((i/2+60)/(M||1e-6)));l=n/2+v*y,c=i/2+M*y}const f=Fe.clamp(l,this.dx-this.w/2+10,this.dx+this.w/2-10),d=this.dy-2,h=Math.hypot(l-f,c-d);if(h<14){this.svg.classList.remove("on");return}const u=Math.sin(e*1.4)*.08,p=-(c-d)/h,m=(l-f)/h,x=(f+l)/2+p*h*(.12+u),g=(d+c)/2+m*h*(.12+u)+12;this.path.setAttribute("d",`M${f.toFixed(1)},${d.toFixed(1)} Q${x.toFixed(1)},${g.toFixed(1)} ${l.toFixed(1)},${c.toFixed(1)}`),this.svg.classList.add("on")}}class Ky{list=[new Kd,new Kd];v=new R;say(t,e,n,i=!1){let s=this.list.find(r=>r.who===t)??this.list.find(r=>!r.text);return!s&&i&&(s=this.list.reduce((r,a)=>r.until<a.until?r:a)),s?(s.say(t,e,n),!0):!1}busy(){return this.list.filter(t=>t.text).length}speaking(t){return this.list.some(e=>e.who===t&&e.text)}update(t,e,n,i=!1){for(const s of this.list){if(!s.text)continue;if(t>s.until||i){s.end();continue}const r=n(s.who);if(!r){s.place(null,t);continue}this.v.copy(r).project(e);const a=this.v.z>1;s.place({x:(this.v.x*.5+.5)*innerWidth,y:(-this.v.y*.5+.5)*innerHeight,behind:a},t)}}clear(){for(const t of this.list)t.end()}}class Jy{ctx;master;el;noise;hum;humF;wind;room;muted=!1;start(){if(this.ctx){this.ctx.resume(),this.el?.play().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createMediaStreamDestination(),i=e.createGain();i.gain.value=this.muted?0:.8,i.connect(n),this.master=i;const s=new Audio;s.srcObject=n.stream,s.play().catch(()=>{}),this.el=s;const r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=r.getChannelData(0);let l=0;for(let g=0;g<a.length;g++)l=.97*l+.03*(Math.random()*2-1),a[g]=l*6;this.noise=r;const c=e.createBuffer(2,e.sampleRate*1.4,e.sampleRate);for(let g=0;g<2;g++){const v=c.getChannelData(g);for(let M=0;M<v.length;M++)v[M]=(Math.random()*2-1)*Math.pow(1-M/v.length,3)*.5}this.room=e.createConvolver(),this.room.buffer=c;const f=e.createGain();f.gain.value=.25,this.room.connect(f),f.connect(i);const d=e.createBufferSource();d.buffer=r,d.loop=!0;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=380;const u=e.createGain();u.gain.value=0,d.connect(h),h.connect(u),u.connect(i),d.start(),this.hum=u,this.humF=h;const p=e.createBufferSource();p.buffer=r,p.loop=!0,p.playbackRate.value=.6;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=600,m.Q.value=.7;const x=e.createGain();x.gain.value=0,p.connect(m),m.connect(x),x.connect(i),p.start(),this.wind=x}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.05)}ambience(t,e){if(!this.ctx||!this.hum||!this.wind||!this.humF)return;const n=this.ctx.currentTime;this.hum.gain.setTargetAtTime(.05+.22*t,n,.4),this.humF.frequency.setTargetAtTime(220+380*t,n,.4),this.wind.gain.setTargetAtTime(.18*e,n,.6)}env(t,e,n,i,s,r){t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(i,e+n),t.gain.setValueAtTime(i,e+n+s),t.gain.exponentialRampToValueAtTime(1e-4,e+n+s+r)}honk(t,e=1){const n=this.ctx;if(!n||!this.master||t<=.02)return;const i=n.currentTime,s=n.createGain();s.connect(this.master),this.room&&s.connect(this.room);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=2200,r.connect(s);for(const l of[370*e,466*e]){const c=n.createOscillator();c.type="square",c.frequency.value=l,c.connect(r),c.start(i),c.stop(i+.9)}const a=Math.random()<.4;this.env(s,i,.01,.07*t,a?.12:.35,.08),a&&(s.gain.setValueAtTime(1e-4,i+.25),s.gain.linearRampToValueAtTime(.07*t,i+.3),s.gain.setValueAtTime(.07*t,i+.62),s.gain.exponentialRampToValueAtTime(1e-4,i+.72))}pop(){const t=this.ctx;if(!t||!this.master)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(110,e+.14);const i=t.createGain();this.env(i,e,.004,.32,.02,.13),n.connect(i),i.connect(this.master),n.start(e),n.stop(e+.25)}splat(t){const e=this.ctx;if(!e||!this.master||!this.noise||t<=.02)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise,i.playbackRate.value=.7+Math.random()*.3;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(900,n),s.frequency.exponentialRampToValueAtTime(220,n+.18),s.Q.value=1.4;const r=e.createGain();this.env(r,n,.003,.5*t,.03,.18),i.connect(s),s.connect(r),r.connect(this.master),i.start(n,Math.random()),i.stop(n+.3)}thump(t){const e=this.ctx;if(!e||!this.master||!this.noise)return;const n=e.currentTime,i=Math.min(1,t/40),s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(90,n),s.frequency.exponentialRampToValueAtTime(38,n+.25);const r=e.createGain();this.env(r,n,.004,.25+.45*i,.03,.3),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.4);const a=e.createBufferSource();a.buffer=this.noise;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=600;const c=e.createGain();this.env(c,n,.002,.2*i,.02,.2),a.connect(l),l.connect(c),c.connect(this.master),a.start(n),a.stop(n+.3)}ding(){const t=this.ctx;if(!t||!this.master)return;const e=t.currentTime;for(const[n,i]of[[1318.5,0],[1046.5,.32]]){const s=t.createOscillator();s.type="sine",s.frequency.value=n;const r=t.createGain();this.env(r,e+i,.005,.12,.05,1.1),s.connect(r),r.connect(this.master),this.room&&r.connect(this.room),s.start(e+i),s.stop(e+i+1.3)}}creak(){const t=this.ctx;if(!t||!this.master||!this.noise)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise,n.playbackRate.value=.35;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=520,i.Q.value=6;const s=t.createGain();this.env(s,e,.02,.18,.15,.2),n.connect(i),i.connect(s),s.connect(this.master),n.start(e,Math.random()),n.stop(e+.5)}eng;sir;engine(t,e,n){const i=this.ctx;if(!i||!this.master)return;if(!this.eng){const c=i.createOscillator(),f=i.createOscillator();c.type="sawtooth",f.type="square";const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=400,d.Q.value=2;const h=i.createGain();h.gain.value=0,c.connect(d),f.connect(d),d.connect(h),h.connect(this.master),c.start(),f.start(),this.eng={o1:c,o2:f,f:d,g:h}}const s=i.currentTime,r=this.eng,l=38+e%9/9*55+Math.min(e,30)*1.2;r.o1.frequency.setTargetAtTime(l,s,.06),r.o2.frequency.setTargetAtTime(l*.5,s,.06),r.f.frequency.setTargetAtTime(250+Math.abs(n)*700+e*15,s,.08),r.g.gain.setTargetAtTime(t?.05+Math.abs(n)*.06:0,s,.12)}siren(t){const e=this.ctx;if(!(!e||!this.master)){if(!this.sir){const n=e.createOscillator();n.type="triangle";const i=e.createOscillator();i.frequency.value=.55;const s=e.createGain();s.gain.value=210,i.connect(s),s.connect(n.frequency),n.frequency.value=820;const r=e.createGain();r.gain.value=0,n.connect(r),r.connect(this.master),this.room&&r.connect(this.room),n.start(),i.start(),this.sir={o:n,g:r}}this.sir.g.gain.setTargetAtTime(.11*t*t,e.currentTime,.2)}}crash(t,e){const n=this.ctx;if(!n||!this.master||!this.noise||t<=.02)return;const i=n.currentTime,s=Math.min(1,e/20)*t,r=n.createBufferSource();r.buffer=this.noise,r.playbackRate.value=1.6;const a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=1800,a.Q.value=.7;const l=n.createGain();this.env(l,i,.002,.55*s,.05,.35),r.connect(a),a.connect(l),l.connect(this.master),this.room&&l.connect(this.room),r.start(i,Math.random()),r.stop(i+.6);for(const c of[180,247,333]){const f=n.createOscillator();f.type="square",f.frequency.value=c*(.9+Math.random()*.2);const d=n.createGain();this.env(d,i,.002,.05*s,.02,.25),f.connect(d),d.connect(this.master),f.start(i),f.stop(i+.35)}this.thump(e*t)}rum;train(t,e){const n=this.ctx;if(!n||!this.master||!this.noise)return;if(!this.rum){const r=n.createBufferSource();r.buffer=this.noise,r.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=200,a.Q.value=3;const l=n.createGain();l.gain.value=0,r.connect(a),a.connect(l),l.connect(this.master),this.room&&l.connect(this.room),r.start(),this.rum={g:l,f:a,s:r}}const i=n.currentTime,s=Math.min(1,e/16);this.rum.f.frequency.setTargetAtTime(120+420*s,i,.2),this.rum.s.playbackRate.setTargetAtTime(.5+.7*s,i,.2),this.rum.g.gain.setTargetAtTime(t*t*(.08+.42*s),i,.25)}chime(t){const e=this.ctx;if(!e||!this.master)return;const n=e.currentTime;(t?[784,622]:[622,784]).forEach((s,r)=>{const a=e.createOscillator();a.type="sine",a.frequency.value=s;const l=e.createGain();this.env(l,n+r*.38,.005,.12,.1,.6),a.connect(l),l.connect(this.master),this.room&&l.connect(this.room),a.start(n+r*.38),a.stop(n+r*.38+.8)})}screech(t){const e=this.ctx;if(!e||!this.master||t<=.02)return;const n=e.currentTime,i=e.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(2300,n),i.frequency.linearRampToValueAtTime(1900,n+1.6);const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=2100,s.Q.value=8;const r=e.createGain();this.env(r,n,.15,.05*t,1,.5),i.connect(s),s.connect(r),r.connect(this.master),this.room&&r.connect(this.room),i.start(n),i.stop(n+1.9)}jet;roar(t){const e=this.ctx;if(!e||!this.master||!this.noise)return;if(!this.jet){const i=e.createBufferSource();i.buffer=this.noise,i.loop=!0,i.playbackRate.value=1.8;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=500,s.Q.value=.6;const r=e.createGain();r.gain.value=0,i.connect(s),s.connect(r),r.connect(this.master),i.start(),this.jet={g:r,f:s}}const n=e.currentTime;this.jet.g.gain.setTargetAtTime(t*.32,n,.06),this.jet.f.frequency.setTargetAtTime(380+t*520,n,.1)}shot(t){const e=this.ctx;if(!e||!this.master||!this.noise)return;const n=e.currentTime,i=(r,a,l,c,f)=>{const d=e.createOscillator();d.type=r,d.frequency.setValueAtTime(a,n),d.frequency.exponentialRampToValueAtTime(Math.max(20,l),n+c);const h=e.createGain();this.env(h,n,.003,f,c*.2,c*.8),d.connect(h),h.connect(this.master),d.start(n),d.stop(n+c+.05)},s=(r,a,l,c)=>{const f=e.createBufferSource();f.buffer=this.noise,f.playbackRate.value=1.5;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=r,d.Q.value=a;const h=e.createGain();this.env(h,n,.005,c,l*.3,l*.7),f.connect(d),d.connect(h),h.connect(this.master),f.start(n,Math.random()),f.stop(n+l+.05)};switch(t){case"glob":this.pop();break;case"rifle":i("square",900,300,.08,.12),s(2500,1,.08,.15);break;case"sniper":i("sawtooth",1400,200,.18,.13),s(1500,.6,.25,.3);break;case"gatling":i("square",520+Math.random()*80,260,.04,.07);break;case"laser":i("sine",1800,1500,.06,.04);break;case"missile":s(600,.5,.8,.35),i("sawtooth",120,60,.4,.1);break;case"shotgun":s(900,.4,.3,.45),i("sine",160,60,.2,.3);break;case"hose":s(3e3,.8,.06,.05);break;case"cotton":i("sine",220,90,.3,.3),s(400,.5,.3,.2);break}}boom(t){const e=this.ctx;if(!e||!this.master||!this.noise||t<=.02)return;const n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(110,n),i.frequency.exponentialRampToValueAtTime(30,n+.6);const s=e.createGain();this.env(s,n,.004,.6*t,.05,.6),i.connect(s),s.connect(this.master),i.start(n),i.stop(n+.8);const r=e.createBufferSource();r.buffer=this.noise;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=1500;const l=e.createGain();this.env(l,n,.002,.5*t,.05,.7),r.connect(a),a.connect(l),l.connect(this.master),this.room&&l.connect(this.room),r.start(n),r.stop(n+.9);for(let c=0;c<6;c++)setTimeout(()=>this.splat(t*.5),300+c*90)}found(){const t=this.ctx;if(!t||!this.master)return;const e=t.currentTime;[784,988,1175,1568].forEach((n,i)=>{const s=t.createOscillator();s.type="triangle",s.frequency.value=n;const r=t.createGain();this.env(r,e+i*.08,.005,.12,.05,.4),s.connect(r),r.connect(this.master),this.room&&r.connect(this.room),s.start(e+i*.08),s.stop(e+i*.08+.6)})}door(){const t=this.ctx;if(!t||!this.master||!this.noise)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(140,e),n.frequency.exponentialRampToValueAtTime(70,e+.12);const i=t.createGain();this.env(i,e,.003,.3,.02,.12),n.connect(i),i.connect(this.master),n.start(e),n.stop(e+.2)}whoosh(){const t=this.ctx;if(!t||!this.master||!this.noise)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(900,e+.2),i.Q.value=1;const s=t.createGain();this.env(s,e,.02,.06,.05,.15),n.connect(i),i.connect(s),s.connect(this.master),n.start(e,Math.random()),n.stop(e+.3)}}const $n={street:["Nice day for it.","Have you seen a small orange cat?","The whole planet takes ten minutes to walk round. I timed it.","Excuse me.","Lovely hat. Oh — you have no hat.","I live on the fortieth floor. The elevator smells of soup.","Is it Tuesday?","Don't look up too long, you'll fall off.","Taxi! Taxi!","My feet hurt.","Late, late, late.","Is that a goo gun?","Walk faster, it's a small world.","I saw you jump off that roof.","Hi!","Morning!","They're building another tower. Where do they find the room?","Best pizza is round the corner. Every corner.","You dropped something. No you didn't.","I've never been to the suburbs. Too far. Two blocks."],streetNight:["Out late?","Can't sleep either?","The stars are close tonight.","Shh — people are sleeping up there.","Night, stranger.","Is it morning yet on the other side?","Mind the dark bits.","I like the city when it hums."],office:["Meeting in five.","Who took my stapler?","Reply all. Classic.","Are you the new hire?","Don't touch the thermostat.","This could have been an email.","I'm on a call.","Lunch?","You can't be up here without a badge.","Circle back!","Is it Friday yet?","The coffee machine is broken again."],home:["Hey! This is my home!","Shoes off, please.","Who let you in?","Do you want a sandwich?","Close the window, it's drafty.","I was just about to watch my show.","Please don't glob the sofa.","Mum? Is that you?","Are you here about the leak?"],homeNight:["Zzz…","Mmph — what? Who?","It's the middle of the night!","Go home!"],shop:["What can I get you?","We close at nine.","Slice of pizza? Two?","Coffee's fresh.","Exact change, please.","No goo in the shop."],lobby:["Can I help you?","Sign in, please.","Elevators are on your left. Or right.","Have a nice day."],lift:["Going up?","Which floor?","Hold the door!","I always take the stairs. Not today.","Lovely weather in here.","Don't press all the buttons.","My ears just popped."],subway:["Is this the downtown train?","Mind the gap.","It's always the other train that comes first.","Showtime! …just kidding.","I've been waiting since Tuesday.","Do you smell that? It's the tunnel.","This train goes all the way round. Every time.","Excuse me, I'm getting off. Eventually.","Hold the doors!","Next one's in a minute."],el:["You can see my kitchen from here.","The el rattles my teacups every four minutes.","Best view in the city, this.","Watch your step, the boards are old.","Pigeons. Everywhere, pigeons."]},Qy=1e4;let hp=performance.now(),Ph=!0,Lh=window.top===window&&!document.hasFocus(),Ma=[];function fp(){if(hp=performance.now(),!Ma.length)return;const o=Ma;Ma=[];for(const t of o)t()}const Ih=()=>{Lh=!1,fp()},dp={capture:!0,passive:!0};addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Ph=!0),Ih()},dp);for(const o of["pointerdown","keydown","wheel","touchstart","focus","resize"])addEventListener(o,Ih,dp);addEventListener("message",o=>{o.origin!=="https://www.youtube.com"&&fp()});document.addEventListener("mouseout",o=>{o.relatedTarget||(Ph=!1)});addEventListener("blur",()=>{if(Lh=!0,document.pointerLockElement)try{document.exitPointerLock()}catch{}});document.addEventListener("visibilitychange",()=>{document.hidden||Ih()});const jy=()=>(Lh||!Ph)&&performance.now()-hp>Qy;function tS(o){return jy()?(Ma.push(o),!0):!1}const Ts=new URLSearchParams(location.search),mr=document.getElementById("view"),Nn=new f_({canvas:mr,antialias:!0,powerPreference:"high-performance"});Nn.setPixelRatio(Math.min(devicePixelRatio,2));Nn.setSize(innerWidth,innerHeight,!1);Nn.toneMapping=ih;Nn.toneMappingExposure=1;Nn.shadowMap.enabled=!0;Nn.shadowMap.type=ru;const cn=new xh,pe=new bn(60,innerWidth/innerHeight,.06,12e3),le=new d_,we=new DM(le),dr=ny(le,we,o=>we.clearOf(o)),Dh=Ah.of(le,dr.stops),tc=new E_(le,{holes:we.holesTex,nHoles:we.openings.length,skip:o=>!we.clearOf(o)});cn.add(we.group);cn.add(tc.group);const Ba=new C_;cn.add(Ba.mesh,Ba.glow);const Qi=new gh(10466508,200,1400);cn.fog=Qi;const ii=new Z_(le,tc);cn.add(ii.group);const nt=new hM(mr,le,ii),vn=new cy(le,ii);cn.add(vn.group);const he=new dy,Ii=document.getElementById("title"),ho=new py(le),ve=new Ly(le,ii,ho);cn.add(ve.group);const $e=new ZM(le,ho,ii,o=>we.clearOf(o),dr.stops);cn.add($e.group);const Lt=new Fy($e,nt);cn.add(Lt.cabin);Lt.blocked=o=>{if(o.length()<pt+.3)return!0;for(const t of le.near(o,45)){const e=le.buildings[t],n=le.local(e,o),i=n.y-e.lift,s=le.tierAt(e,Math.max(0,i));if(s&&i>-3&&Math.abs(n.x)<s.w/2+.3&&Math.abs(n.z)<s.d/2+.3)return!0}return!!vn.hitWorld(o)};const hn=new Yy($e,ve),Va=new $y,ur=document.createElement("div");ur.className="jailcap";document.body.append(ur);const Fi=new Ky,Ga=new wM,Ke=new Qu(vn),os=new VM;cn.add(os.group);const jn=new qM(le,we,$e,o=>Dh.free(o,.8));cn.add(jn.group);const Ha=document.createElement("div");Ha.className="found";document.body.append(Ha);function eS(o){if(me.found(),o.type==="weapon"){const t=Ql(o.weapon),e=Ke.give(t.id);jn.saved.weapons.includes(t.id)||jn.saved.weapons.push(t.id),he.say(e?`You found the ${t.name}! Press ${t.slot} (or Q) to choose it.`:`Another ${t.name} — you have one already.`,4)}else nt.glide.have=!0,os.which=o.glider,jn.saved.glider=o.glider,he.say(`A hand glider — “${Qa[o.glider].name}” (${jn.gliderCount} of 40). Jump off something high and press G to fly.`,5);jl(jn.saved)}cn.add(Ga.group);const nS=[];nt.frames=o=>fo.framesNear(o,we.framesNear(o,nS));nt.under=o=>we.under(o);vn.frames=o=>fo.framesNear(o,we.framesNear(o,[]));vn.under=o=>we.under(o);ve.clear=o=>we.clearOf(o)&&Dh.free(o);const fo=new ry(le,o=>!dr.fixed.hit(o)&&!dr.kept.hit(o)&&jn.items.every(t=>t.p.distanceTo(o.c)>4.5)&&!le.props.some(t=>t.kind==="pond"&&t.p.distanceTo(o.c)<t.s*1.5+3));cn.add(fo.group);for(const o of fo.rocks)Dh.circle(o.p,Math.max(o.rx,o.rz));const me=new Jy,ec=o=>1-Fe.smoothstep(o.clone().normalize().dot(mi.uSun.value),-.16,.16);function Jd(o,t){const e=o.clone().addScaledVector(t,.6),n=new R(1,0,0);Math.abs(n.dot(t))>.9&&n.set(0,0,1),n.addScaledVector(t,-n.dot(t)).normalize();const i=new R().crossVectors(t,n);let s=null;for(let r=0;r<12;r++){const a=r/12*Math.PI*2,l=n.clone().multiplyScalar(Math.cos(a)).addScaledVector(i,Math.sin(a));for(let c=.3;c<8&&!(s&&c>s.d);c+=.25){const f=e.clone().addScaledVector(l,c),d=vn.hitWorld(f);if(d){(!s||c<s.d)&&(s={p:f,n:d,d:c});break}}}return s?{p:s.p.addScaledVector(t,-.6),n:s.n}:null}vn.targets.push({hitTest:(o,t)=>{const e=ve.hitTest(o,t);return e?{t:e.t,onHit:(n,i,s)=>{if(s!=="missile"){if(er(s)){ve.candyHit(e.a),me.splat(.4);return}if(e.a.kind==="cop"&&hn.add(.8),ve.stick(e.a,Jd(e.a.p,e.a.up)),me.splat(1),s==="cotton")for(const r of ve.agents)r.on&&r!==e.a&&r.stuck<=0&&!r.veh&&r.p.distanceTo(n)<2.6&&ve.stick(r,Jd(r.p,r.up))}}}:null}},{hitTest:(o,t)=>{const e=$e.hitTest(o,t,Lt.car);return e?{t:e.t,onHit:(n,i,s)=>{if(s!=="missile"){if(er(s)){$e.push(e.c,i.clone().multiplyScalar(.05)),me.splat(.4),hn.add(.15);return}$e.knock(e.c,i),vn.splat(n.clone(),i.clone().normalize().negate(),s==="cotton"?3:1.4),me.splat(1),hn.add(e.c.model==="police"?1:.5)}}}:null}});ve.onStuck=(o,t)=>vn.splat(o,t,2.2);vn.onBurst=o=>{me.boom(Math.max(0,1-o.distanceTo(nt.pos)/120)),ve.blast(o,8,1);let t=0;for(const n of $e.cars){if(!n.on||n===Lt.car)continue;const i=n.p.distanceTo(o);if(i>8)continue;const s=n.p.clone().sub(o);s.addScaledVector(n.up,-s.dot(n.up)),s.lengthSq()<1e-4&&s.copy(n.fwd),$e.push(n,s.normalize().multiplyScalar(14*(1-i/8)+3)),t++}t&&hn.add(t>2?1.2:.8);const e=nt.pos.distanceTo(o);e<4&&!Lt.on&&nt.vel.addScaledVector(nt.pos.clone().sub(o).normalize(),6*(1-e/4)).addScaledVector(nt.up,3)};const ya=[];vn.onCandy=o=>{const t=ve.noticeCandy(o);t&&ya.push({p:o,t:1.4,a:t})};let iS=0;Ke.onBeam=o=>{o.onHit?o.onHit(o.end,o.dir.clone().multiplyScalar(30),"pink"):o.n&&iS++%3===0&&vn.splat(o.end.clone(),o.n,.7,new bt("#ff5fc8"))};Ke.onShot=o=>me.shot(o);for(const o of up().weapons)Ke.owned.add(o);Ke.give("glob");Ke.current="glob";function up(){try{return JSON.parse(localStorage.getItem("smallworld.found.v1")??"")??{weapons:[],glider:-1}}catch{return{weapons:[],glider:-1}}}{const o=up().glider;typeof o=="number"&&o>=0&&(nt.glide.have=!0,os.which=o)}$_((o,t)=>{const e=o.plan.lifts[t.li],i=le.world(o.b,new R((e.x0+e.x1)/2,t.y+o.b.lift,(e.z0+e.z1)/2)).distanceTo(nt.pos)<14;i&&me.ding(),ve.liftArrived(o,t.li,t.y,i)});ve.onSay=(o,t)=>{o.p.distanceTo(nt.pos)<14&&Fi.say(o,t,Sn,!0)};vn.onSplat=o=>{ve.startle(o,2.5),me.splat(Math.max(0,1-o.distanceTo(nt.pos)/40))};$e.onHonk=o=>me.honk(Math.max(0,1-o.p.distanceTo(nt.pos)/70),o.model==="bus"?.75:.9+o.n%5*.06);$e.onHit=()=>{me.thump(22),he.say("BONK!",1.2)};$e.onCrash=(o,t,e)=>{const n=Lt.car,i=Math.max(0,1-o.p.distanceTo(nt.pos)/80);if(me.crash(i,e),n&&(o===n||t===n)&&t){const s=o===n?t:o;hn.add(s.model==="police"?1:.6),s.mode==="free"&&e>6&&he.say(e>16?"CRUNCH!":"Crunch.",1)}};$e.onArrive=o=>{Lt.car===o&&(Lt.kind==="taxi"?(nr(o,"Here we are!"),Lt.wantOff=!0):Lt.kind==="bus"&&he.say("A bus stop. E to get off.",3))};hn.onSay=o=>he.say(o,3);const Uh=o=>`st:${o.line.name}:${o.i}`;function Nh(o){return Math.min(...o.cars.map(t=>t.p.distanceTo(nt.pos)))}we.onArrive=(o,t)=>{const e=Nh(o);if(e<60&&me.screech(Math.max(0,1-e/60)),e<40&&setTimeout(()=>me.chime(!1),900),we.carOf(nt.pos)?.train===o&&he.say(`${t.name}. ${Xt(Math.random,["Doors opening.","This is "+t.name+".","Step off carefully."])}`,3),e>60)return;const i=Uh(t);for(const s of ve.agents)!s.on||!s.veh||!o.cars.includes(s.veh.car)||s.veh.tx!==void 0||Math.random()<.35&&(s.veh.z=[-4,0,4][Math.floor(Math.random()*3)]+(Math.random()-.5)*.6,s.veh.tx=-2.4,s.veh.off=i,s.sit=0,s.veh.y=0);for(const s of ve.agents){if(!s.on||s.key!==i||s.veh||s.sit||Math.random()>.55)continue;let r=null,a=14;for(const f of o.cars){const d=s.p.distanceTo(f.p);d<a&&f.frame.local(s.p,As).x<0&&(a=d,r=f)}if(!r)continue;const l=r.frame.local(s.p,As),c=[-4,0,4].reduce((f,d)=>Math.abs(d-l.z)<Math.abs(f-l.z)?d:f);ve.boardVehicle(s,r,l.x,0,c+(Math.random()-.5)*.8),s.veh.tx=-.4+Math.random()*.8}};we.onDepart=(o,t)=>{Nh(o)<40&&me.chime(!0),we.carOf(nt.pos)?.train===o&&he.say(`Doors closing. Next stop: ${we.nextName(o)}.`,3)};let ol=0;const ca=new Set;function sS(){for(const o of we.lines){for(const t of o.stations){const e=Uh(t),i=t.pieces[2].O.distanceTo(nt.pos);if(i<70&&!ca.has(e)){ca.add(e);const s=8+Math.floor(Math.random()*8);for(let r=0;r<s;r++){const a=Math.random()<.5?-1:1,l=(Math.random()-.5)*(o.kind==="subway"?16:26),c=t.pieces[Math.max(0,Math.min(5,Math.floor((l+Ln)/(Ln*2/6))))],f=l-(-Ln+(t.pieces.indexOf(c)+.5)*(Ln*2/6)),d=a*(3.9+Math.random()*1.9),h=c.O.clone().addScaledVector(c.X,d).addScaledVector(c.Y,pn[o.kind]).addScaledVector(c.Z,f),u=c.X.clone().multiplyScalar(-a).addScaledVector(c.Z,(Math.random()-.5)*.8);ve.waiter(h,c.Y,u,e)}}else i>110&&ca.has(e)&&(ca.delete(e),ve.dropKey(e))}for(const t of o.trains){const e=Nh(t);if(e<120&&!t.peopled){t.peopled=!0;for(const n of t.cars){const i=2+Math.floor(Math.random()*4),s=Math.floor(Math.random()*3),r=[[-5.6,-4.9],[-3.1,-.9],[.9,3.1],[4.9,5.6]];for(let a=0;a<i;a++){const l=Math.random()<.5?-1:1,c=r[Math.floor(Math.random()*4)],f=ve.passenger(n,l*1.12,.45,c[0]+Math.random()*(c[1]-c[0]));f?.veh&&(f.veh.fx=-l)}for(let a=0;a<s;a++)ve.passenger(n,(Math.random()-.5)*1,0,(Math.random()-.5)*9,!1)}}else e>160&&(t.peopled=!1)}}}hn.onLost=()=>he.say("You lost them.",3);hn.onBusted=()=>rS();function nr(o,t){const e=ve.agents.find(n=>n.on&&n.veh&&n.veh.car===o&&n.veh.z>0);e?Fi.say(e,t,Sn,!0):he.say(t,2.5)}const Gn=new Fu(16777215,3.4);Gn.castShadow=!0;Gn.shadow.mapSize.set(4096,4096);Gn.shadow.bias=-8e-4;Gn.shadow.normalBias=.12;cn.add(Gn,Gn.target);let Sa=Ts.has("day")?+Ts.get("day"):.4,ba=performance.now(),Sn=0,rl=0,Qd=-99,pp=-99,jd=-99,tu=!1;const ti=new G_(le,pe,mr,lr.clone().applyAxisAngle(new R(0,1,0),.5));cn.add(ti.marker);let He="globe";const qe={t:0,from:new R,fromQ:new Ee,feet:new R,up:new R,ahead:new R,toQ:new Ee};function oS(o){const t=o.point.clone();let e=t.clone().normalize();o.building&&o.roof?(e=o.building.Y.clone(),t.addScaledVector(e,.05)):o.building?(t.addScaledVector(o.normal,2).setLength(pt),e=t.clone().normalize()):t.setLength(pt);const n=new R(0,0,-1).applyQuaternion(pe.quaternion);let i=n.clone().addScaledVector(e,-n.dot(e));i.lengthSq()<1e-4&&(i=new R(0,0,1).applyQuaternion(pe.quaternion).addScaledVector(e,0)),i.normalize(),qe.t=0,qe.from.copy(pe.position),qe.fromQ.copy(pe.quaternion),qe.feet.copy(t),qe.up.copy(e),qe.ahead.copy(i),nt.place(t,e,i),nt.camera(pe),qe.toQ.copy(pe.quaternion),pe.position.copy(qe.from),pe.quaternion.copy(qe.fromQ),He="dive",ti.show(!1),Ii.classList.remove("on")}ti.onLand=oS;function mp(){document.pointerLockElement&&document.exitPointerLock(),Lt.on&&Lt.exit(),hn.reset(),nt.pack.on=!1,Ga.hide(),nt.glide.open=!1,Ke.zoom=!1,Ke.held=!1,He="globe",ti.show(!0),Ii.classList.add("on"),he.close()}he.onBack=mp;function rS(){Lt.on&&Lt.exit(),document.pointerLockElement&&document.exitPointerLock(),He="jail",Va.start(),Fi.clear(),he.close(),ur.innerHTML=`Caught. A night in the cells.<small>“${Va.line}”</small>`,ur.classList.add("on"),me.siren(0),me.engine(!1,0,0)}let Yo=null;function gp(o=2.6){const t=nt.eye(),e=nt.look3();let n=null,i=1/0;for(const s of ii.map.values())for(const r of s.acts()){const a=le.world(s.b,As.set(r.x,r.y+s.b.lift,r.z)),l=a.distanceTo(t);if(l>o)continue;const c=e.angleTo(a.clone().sub(t));if(c>.55)continue;const f=c*(1+l*.25);f<i&&(i=f,n={B:s,a:r,w:a.clone()})}return n}function xp(){for(const o of ii.map.values()){const t=le.local(o.b,nt.pos,As);t.y-=o.b.lift;const e=o.lifts.inside(t.x,t.y+.5,t.z);if(e)return{B:o,li:e.li,f:Math.round(e.y/o.plan.fh)}}return null}nt.onUse=()=>{const o=xp();if(o){Yo={B:o.B,li:o.li},nt.frozen=!0,he.openPicker(o.f,o.B.plan.floors-1);return}const t=gp(),e=nt.inside?null:kh();if(e&&(!t||e.p.distanceTo(nt.pos)<t.w.distanceTo(nt.eye())+1)){vp(e);return}if(!t)return;const{B:n,a:i}=t;i.kind==="window"||i.kind==="door"?(n.toggle(i.ref),me.creak()):i.kind==="call"?(n.lifts.call(i.lift,i.f),he.say("The elevator is coming.",2)):i.kind==="locker"&&(me.door(),nt.pack.on?(nt.pack.on=!1,he.say("You hang the rocket pack back up.",2.5)):(nt.pack.on=!0,nt.pack.fuel=Na,he.say("A rocket pack! Hold Space to fly. Go high, then fast sideways, and you won’t come down.",5)))};function kh(){return $e.nearest(nt.pos,2.4,o=>o.glued<=0&&!(o.mode==="police"&&hn.level>0&&o.vel.length()>1))}const eu=[["Downtown","downtown"],["Midtown","midtown"],["The Park","park"],["The Rowhouses","rows"],["The Suburbs","suburb"],["Just drive around",""]];function vp(o){if(me.door(),pp=Sn,o.model==="taxi"&&o.mode==="lane"){Lt.enter(o,"taxi"),ve.passenger(o,.42,.55,.25),nr(o,"Where to?"),he.openList("Where to?",eu.map(t=>t[0])),he.onChoose=t=>{if(Lt.car===o){if(t<0){nr(o,"Suit yourself."),Lt.wantOff=!0;return}$e.sendTo(o,aS(eu[t][1],o.p)),o.hold=0,o.vmax=15,nr(o,Xt(Math.random,["You got it.","Hold on to something.","Ten minutes. Maybe two.","Buckle up."]))}};return}if(o.model==="bus"&&o.mode==="lane"){if(Lt.enter(o,"bus"),!ve.agents.some(t=>t.on&&t.veh&&t.veh.car===o)){ve.passenger(o,.6,.95,tn.bus/2-1.2);const t=3+Math.floor(Math.random()*4);for(let e=0;e<t;e++)ve.passenger(o,(Math.random()<.5?-1:1)*.72,1,-4+Math.random()*6)}he.say("On the bus. E to get off.",2.5);return}o.mode==="lane"&&ve.bail(o),o.model==="police"&&(hn.add(2),he.say("You stole a police car!",2.5)),ve.unload(o),Lt.enter(o,"drive")}function aS(o,t){const e=le.nodes.filter(n=>{const i=n.p.clone().multiplyScalar(pt);return i.distanceTo(t)<70?!1:o?o==="park"?!1:le.districtAt(n.p).d===o:i.distanceTo(t)>160});if(o==="park"){let n=0,i=-2;const r=le.blocks.filter(a=>a.district==="park").reduce((a,l)=>a.add(l.up),new R).normalize();for(const a of le.nodes){const l=a.p.dot(r);l>i&&(i=l,n=a.id)}return n}return e.length?e[Math.floor(Math.random()*e.length)].id:$e.nearestNode(t)}function _p(){if(Lt.car){if(me.door(),Lt.kind==="drive"){Lt.exit();return}if(Lt.car.v<.5){Lt.exit();return}Lt.wantOff=!0,Lt.car.hold=Math.max(Lt.car.hold,6),Lt.kind==="taxi"&&nr(Lt.car,"Right here? Okay.")}}he.onPick=o=>{nt.frozen=!1,Yo&&(Yo.B.lifts.go(Yo.li,o),Yo=null)};function Fh(){const o=new R(0,0,-1).applyQuaternion(pe.quaternion),t=new R(0,1,0).applyQuaternion(pe.quaternion),e=new R(1,0,0).applyQuaternion(pe.quaternion);if(Lt.on){const s=Lt.aim(pe);return{from:s.from,dir:s.dir,up:t,right:e,vel:Lt.car.vel.clone(),muzzle:s.from}}const n=nt.eye(),i=n.clone().addScaledVector(e,.26).addScaledVector(t,-.2).addScaledVector(o,.7);return{from:n,dir:o,up:t,right:e,vel:nt.vel.clone(),muzzle:i}}nt.onFire=()=>{nt.glide.open||Ke.trigger(!0,Fh)};nt.onFireUp=()=>Ke.trigger(!1,Fh);nt.onZoom=o=>{Ke.current==="sniper"&&(Ke.zoom=o)};nt.onGlide=o=>{me.whoosh(),o&&he.say(`The ${Qa[os.which]?.name??""} glider: W dives, S floats, A D turn, G folds it.`,3.5)};nt.onLand=o=>{me.thump(o),ve.startle(nt.pos,2+o*.12),o>14&&he.say(o>35?"THUMP.":"Thump.",1.2)};nt.onJump=()=>me.whoosh();mr.addEventListener("click",()=>{me.start(),He==="walk"&&!nt.locked&&!nt.dragLook&&nt.lock()});mr.addEventListener("pointerdown",()=>me.start());const go=document.createElement("button");go.className="snd";go.textContent="♪";go.title="sound (M)";document.body.append(go);const Mp=()=>{me.setMuted(!me.muted),go.classList.toggle("off",me.muted)};go.addEventListener("click",o=>{o.stopPropagation(),me.start(),Mp()});addEventListener("keydown",o=>{he.pickerOn||o.metaKey||o.ctrlKey||(o.code==="KeyM"?Mp():He==="walk"&&Ke.key(o.code))});let Vo=3;function nu(o){if(Vo-=o,Vo>0||Fi.busy()>=2)return;const t=nt.eye(),e=[],n=nt.inside,i=n?Math.floor((le.local(n,nt.pos,As).y-n.lift+.3)/n.fh):0,s=we.carOf(nt.pos),r=s?null:we.stationOf(nt.pos);for(const d of ve.agents){if(!d.on||d.stuck>0)continue;const h=d.p.distanceTo(t);if(!(h>7)){if(s){if(!d.veh||d.veh.car.train!==s.train)continue}else if(r){if(d.key!==Uh(r))continue}else if(n){if(d.kind!=="inside"||d.bid!==n.id||(d.seat?d.seat.f!==i:!d.ride))continue}else if(d.kind!=="street"||nt.pos.length()-d.p.length()>2.5)continue;e.push({a:d,d:h})}}if(!e.length){Vo=1;return}e.sort((d,h)=>d.d-h.d);const a=e[Math.random()<.75||e.length<2?0:1].a;if(Fi.speaking(a)){Vo=1.5;return}const l=ec(a.p)>.5;let c=$n.street;const f=s?s.train.line:r?r.line:null;f?c=f.kind==="subway"?$n.subway:$n.el:a.kind==="street"?c=l?$n.streetNight:$n.street:a.ride?c=$n.lift:a.seat?.where==="office"?c=$n.office:a.seat?.where==="shop"?c=$n.shop:a.seat?.where==="lobby"?c=$n.lobby:c=a.lie?$n.homeNight:$n.home,Fi.say(a,Xt(Math.random,c),Sn),Vo=5+Math.random()*6}function la(o,t){const e=mi.uSun.value;Gn.target.position.copy(o),Gn.position.copy(o).addScaledVector(e,900);const n=Gn.shadow.camera;n.left=-t,n.right=t,n.top=t,n.bottom=-t,n.near=400,n.far=1500,n.updateProjectionMatrix(),Gn.target.updateMatrixWorld(),Gn.updateMatrixWorld()}function cS(){const o=we.carOf(nt.pos);if(o){const s=o.train;return`<b>LINE ${s.line.name} · ${s.line.kind==="subway"?"THE SUBWAY":"THE EL"}</b><br>${s.state==="dwell"&&s.atStation?s.atStation.name+" · next: "+we.nextName(s):"Next stop: "+we.nextName(s)}`}const t=we.stationOf(nt.pos);if(t)return`<b>${t.name.toUpperCase()}</b><br>Line ${t.line.name} · ${t.line.kind==="subway"?"the subway":"the el"}`;const e=nt.inside;if(e){const r=le.local(e,nt.pos,As).y-e.lift,a=Math.floor((r+.3)/e.fh),l=e.kind==="office"?"Offices":e.kind==="apartment"?"Apartments":e.kind==="row"?"A rowhouse":"A house",c=a>=e.floors?"the roof":a<=0?"the ground floor":`floor ${a} of ${e.floors-1}`;return`<b>${Qo[e.district].toUpperCase()}</b><br>${l} · ${c}`}const n=le.districtAt(nt.pos.clone().normalize()).d,i=nt.pos.length()-pt;return i>450?`<b>${window.__orbit?.kind==="orbit"&&!nt.grounded?"IN ORBIT":"THE SKY"}</b><br>over ${Qo[n]}`:`<b>${Qo[n].toUpperCase()}</b>${i>4?`<br>${Math.round(i)} m up`:""}`}function yp(o){if(ii.update(nt.pos,o,Sn),we.update(o,nt),ol-=o,ol<=0&&(ol=.5,sS()),Lt.on)nt.pressed.has("KeyE")&&!he.pickerOn&&_p(),nt.pressed.clear(),Lt.update(o);else{for(const i of ii.map.values())for(const s of i.lifts.cars){const r=s.prevY??s.y;if(s.prevY=s.y,r===s.y)continue;const a=le.local(i.b,nt.pos,As);a.y-=i.b.lift,i.lifts.inside(a.x,a.y+.3-(s.y-r),a.z)===s&&nt.pos.addScaledVector(i.b.Y,s.y-r)}nt.update(o)}const t=Lt.car?Lt.car.p:nt.pos;(nt.pos.length()-pt<=250||Lt.on)&&$e.update(o,nt,Lt.car,t,125),Lt.on&&Lt.update(0),vn.update(o);const e=nt.pos.length()-pt>250&&!Lt.on;if(ve.group.visible=!e,$e.group.visible=!e,e){nu(o),iu(o);return}ve.update(o,nt,pe.position,ec),ve.carsNear($e.cars,(i,s)=>{s===Lt.car&&Lt.kind==="drive"&&hn.add(i.kind==="cop"?1:.5),me.thump(10)});const n=!Lt.on&&(nt.pos.length()-pt>3||!!nt.inside);hn.update(o,t,Lt.kind==="drive"?Lt.car:null,n),nu(o),iu(o)}function iu(o){jn.update(o,nt.pos,nt.eye(),eS),Ke.visible=!Lt.on&&!nt.glide.open;const t=nt.inside?.7:we.under(nt.pos)?.55:.15+.85*(1-ec(nt.pos));Ke.update(o,Fh,t);for(let e=ya.length-1;e>=0;e--){const n=ya[e];n.t-=o,n.t<=0&&(vn.take(n.p,.8)&&n.a.on&&n.a.p.distanceTo(nt.pos)<14&&Fi.say(n.a,Xt(Math.random,["Yum!","Mmm, lemon.","Sticky.","Thanks!"]),Sn),ya.splice(e,1))}}const su=new bt,As=new R;function wa(){if(tS(()=>{ba=performance.now(),requestAnimationFrame(wa)}))return;const o=performance.now(),t=Math.min(.05,(o-ba)/1e3);if(ba=o,Sn+=t,Sa=(Sa+t/m_)%1,mi.uTime.value+=t,g_(Sa,lr,mi.uSun.value),ho.t+=t,rl-=t,rl<=0&&(rl=.25,tc.signals((e,n)=>ho.phase(e,n))),$e.setSun(mi.uSun.value),He==="globe")ti.update(),la(new R,700),Qi.near=1e6,Qi.far=1e6;else if(He==="dive"){qe.t=Math.min(1,qe.t+t/2.6);const e=qe.t<.5?4*qe.t**3:1-Math.pow(-2*qe.t+2,3)/2,n=qe.feet.clone().addScaledVector(qe.up,Jl),i=qe.from.clone(),s=n.clone(),r=s.clone().normalize().multiplyScalar(Math.max(s.length()+160,i.length()*.55)),a=i.clone().multiplyScalar((1-e)**2).addScaledVector(r,2*(1-e)*e).addScaledVector(s,e*e);pe.position.copy(a),pe.quaternion.slerpQuaternions(qe.fromQ,qe.toQ,Fe.smoothstep(e,.25,1)),ii.update(qe.feet,t,Sn),nt.pos.copy(qe.feet),ve.update(t,nt,pe.position,ec),$e.update(t,nt,null,nt.pos,125),la(qe.feet,120+500*(1-e)),Qi.near=1e6,Qi.far=1e6,qe.t>=1&&(He="walk",Qd=Sn)}else if(He==="jail"){he.hideAll(),Va.update(t,Nn)&&(ur.classList.remove("on"),mp()),window.__ready=!0,requestAnimationFrame(wa);return}else{yp(t),Lt.on?Lt.camera(pe,t):nt.camera(pe),os.open=nt.glide.open,os.roll=nt.glide.roll,os.update(nt.eye(),nt.q);const e=Ke.zoom?12:60;Math.abs(pe.fov-e)>.05&&(pe.fov+=(e-pe.fov)*Math.min(1,t*14),pe.updateProjectionMatrix()),nt.lookScale=pe.fov/60,Ha.innerHTML=`Gliders ${jn.gliderCount}/40 &nbsp;·&nbsp; Weapons ${Ke.owned.size}/${Ss.length}`;{const s=Lt.car;me.engine(Lt.kind==="drive",s?s.vel.length():0,s?s.ctl.throttle:0);let r=1/0;for(const f of hn.cars())r=Math.min(r,f.p.distanceTo(nt.pos));me.siren(Math.max(0,1-r/150));let a=1/0,l=0;for(const f of we.cars()){const d=f.p.distanceTo(nt.pos);d<a&&(a=d,l=f.v)}const c=!!we.carOf(nt.pos);me.train(c?.7:Math.max(0,1-a/90),l)}{const s=nt.pos.length()-pt,r=nt.inside?.35:1;me.ambience(Math.max(0,1-s/160)*r,Math.min(1,Math.max(0,(s-30)/200)))}const n=nt.pos.length()-pt;n>250?la(new R,700):la(Lt.on?Lt.car.p:nt.pos,Math.min(300,70+n*.6));const i=Ga.update(t,nt.pos,nt.vel,nt.up,nt.pack,Na,nt.grounded,!Lt.on);if(me.roar(nt.pack.on?nt.pack.thrust:0),window.__orbit=i,Qi.near=160+n,Qi.far=1300+n*2,Ba.haze(pe.position,su),Qi.color.copy(su),he.where.innerHTML=cS(),Lt.on)he.hint.textContent=Lt.kind==="drive"?"E: get out":Lt.kind==="taxi"?Lt.wantOff?"":"E: stop here":Lt.car.v<.5?"E: get off":"E: get off at the next chance";else{const s=xp(),r=!s&&!he.pickerOn?gp():null,a=!r&&!s&&!nt.inside?kh():null;he.hint.textContent=s?"E: choose a floor":r?r.a.kind==="window"?"E: the window":r.a.kind==="door"?"E: the door":r.a.kind==="locker"?nt.pack.on?"E: hang the rocket pack back up":"E: take a rocket pack":"E: call the elevator":a?a.model==="taxi"&&a.mode==="lane"?"E: hail the taxi":a.model==="bus"&&a.mode==="lane"?"E: get on the bus":a.model==="police"?"E: steal the police car":"E: drive it":""}he.hint.classList.toggle("on",!!he.hint.textContent),he.police(hn.level,hn.bust)}He!=="walk"&&(he.hint.classList.remove("on"),he.police(0,0)),Fi.update(Sn,pe,e=>{const n=e;return n.on?ve.headOf(n):null},He!=="walk"),he.setKeys(Lt.kind==="drive"?"<b>W</b> go &nbsp;·&nbsp; <b>S</b> brake, reverse &nbsp;·&nbsp; <b>A D</b> steer &nbsp;·&nbsp; <b>Shift</b> boost &nbsp;·&nbsp; <b>Space</b> handbrake &nbsp;·&nbsp; the mouse turns the view &nbsp;·&nbsp; <b>click</b> goo &nbsp;·&nbsp; <b>E</b> get out":Lt.kind?"The mouse looks about &nbsp;·&nbsp; <b>click</b> goo out of the window &nbsp;·&nbsp; <b>E</b> "+(Lt.kind==="taxi"?"stop here":"get off"):nt.pack.on?"<b>Space</b> thrust up &nbsp;·&nbsp; <b>W A S D</b> thrust the way you face &nbsp;·&nbsp; <b>Shift</b> more &nbsp;·&nbsp; <b>C</b> down &nbsp;·&nbsp; the mouse looks &nbsp;·&nbsp; <b>click</b> goo &nbsp;·&nbsp; <b>E</b> at a locker: hang it up":nt.glide.open?"<b>W</b> dive &nbsp;·&nbsp; <b>S</b> float &nbsp;·&nbsp; <b>A D</b> turn &nbsp;·&nbsp; the mouse looks &nbsp;·&nbsp; <b>G</b> fold the glider":"Click to look about &nbsp;·&nbsp; <b>W A S D</b> walk &nbsp;·&nbsp; <b>Shift</b> runs &nbsp;·&nbsp; <b>Space</b> jumps &nbsp;·&nbsp; <b>E</b> uses (doors, windows, elevators, cars) &nbsp;·&nbsp; <b>click</b> shoots"+(Ke.owned.size>1?" &nbsp;·&nbsp; <b>1–9</b> / <b>Q</b> weapons":"")+(nt.glide.have?" &nbsp;·&nbsp; <b>G</b> glider (in the air)":"")+" &nbsp;·&nbsp; <b>Esc</b> lets go"),he.update(He==="walk",(nt.locked||nt.dragLook)&&Sn-Qd>9&&!(Lt.on&&Sn-pp<6)&&!(nt.pack.on&&Sn-jd<8)),nt.pack.on&&!tu&&(jd=Sn),tu=nt.pack.on,He!=="walk"&&Ga.hide(),Ba.update(pe.position),Nn.render(cn,pe),He==="walk"&&Ke.render(Nn),Ha.classList.toggle("on",He==="walk"),Ke.bar.classList.toggle("on",He==="walk"&&!Lt.on),window.__ready=!0,requestAnimationFrame(wa)}addEventListener("resize",()=>{Nn.setSize(innerWidth,innerHeight,!1),pe.aspect=innerWidth/innerHeight,pe.updateProjectionMatrix()});function zh(o,t){if(t){const e=o.tiers[o.tiers.length-1],n=le.world(o,new R(e.w*.25,o.lift+o.height+.05,0));nt.place(n,o.Y,o.X)}else{const e=le.world(o,new R(new pr(o).doorX(),0,o.d/2+3)).setLength(pt);nt.place(e,e.clone().normalize(),o.Z.clone().negate())}He="walk",ti.show(!1),Ii.classList.remove("on")}Ts.has("at")&&zh(le.buildings[+Ts.get("at")],!1);Ts.has("roof")&&zh(le.buildings[+Ts.get("roof")],!0);window.__sw={P:le,city:tc,camera:pe,globe:ti,renderer:Nn,scene:cn,builder:ii,player:nt,globs:vn,hud:he,crowd:ve,traffic:$e,signals:ho,bubbles:Fi,sound:me,sun:Gn,veh:Lt,police:hn,jail:Va,weapons:Ke,items:jn,glider:os,transit:we,toStation:(o,t,e=1,n=4.6)=>{const i=we.lines[o],s=i.stations[t],r=s.pieces[3],a=r.O.clone().addScaledVector(r.X,e*n).addScaledVector(r.Y,pn[i.kind]+.05);return nt.place(a,r.Y.clone(),r.Z.clone()),He="walk",ti.show(!1),Ii.classList.remove("on"),{name:s.name,kind:i.kind}},nearStation:(o,t,e,n,i,s)=>{const r=we.lines[o],a=r.stations[t],l=a.pieces[3],c=l.O.clone().addScaledVector(l.X,e).addScaledVector(l.Z,n-(-Ln+3.5*(Ln*2/6))).setLength(pt);nt.place(c,c.clone().normalize(),l.X.clone().multiplyScalar(i).addScaledVector(l.Z,s)),He="walk",ti.show(!1),Ii.classList.remove("on")},walkAt:(o,t)=>{nt.place(o,o.clone().normalize(),t),He="walk",ti.show(!1),Ii.classList.remove("on")},getIn:o=>vp(o),use:()=>nt.onUse(),vehicleUse:()=>_p(),mode:()=>He,nearCar:()=>kh(),setDay:o=>{Sa=o},testLand:(o,t=!1)=>zh(le.buildings[o],t),step:(o,t=[])=>{for(const e of t)nt.keys.has(e)||nt.pressed.add(e),nt.keys.add(e);for(let e=0;e<o&&(ba=performance.now()-1e3/60,ho.t+=1/60,Sn+=1/60,yp(1/60),Lt.on?Lt.camera(pe,1/60):nt.camera(pe),He==="walk");e++);for(const e of t)nt.keys.delete(e);return Lt.on?Lt.camera(pe,1/60):nt.camera(pe),{pos:nt.pos.toArray(),grounded:nt.grounded,h:nt.pos.length()-pt,inside:nt.inside?.id??null}},placeLocal:(o,t,e,n,i=0,s=-1)=>{const r=le.buildings[o],a=le.world(r,new R(t,e+r.lift,n)),l=new R().addScaledVector(r.X,i).addScaledVector(r.Z,s);nt.place(a,r.Y.clone(),l),He="walk",ti.show(!1),Ii.classList.remove("on")},local:o=>{const t=le.buildings[o],e=le.local(t,nt.pos);return[e.x,e.y-t.lift,e.z].map(n=>+n.toFixed(2))},look:(o,t)=>{nt.q.premultiply(new Ee().setFromAxisAngle(nt.up,o)),nt.pitch=t,nt.camera(pe)},frameNow:()=>{Nn.render(cn,pe)},audit:()=>ou(()=>import("./audit-DmIwSgSB.js"),[],import.meta.url).then(o=>o.audit(le,we,$e,jn,fo)),tidied:dr,rocks:fo};Ii.classList.toggle("on",He==="globe");Ts.has("heads")?ou(async()=>{const{testHeads:o}=await import("./testheads-DoWhj3Ao.js");return{testHeads:o}},[],import.meta.url).then(({testHeads:o})=>{window.__heads=o(Nn),Ii.classList.remove("on"),window.__ready=!0}):requestAnimationFrame(wa);export{bt as C,Fu as D,Be as G,rm as H,hS as L,ie as M,pr as P,xh as S,R as V,ty as a,Ad as b,bn as c,th as d,Me as e,Cu as f,_a as g,lp as h,pi as i,fS as m,rs as o,na as p,va as r,Rd as s,ey as t,W_ as u};
