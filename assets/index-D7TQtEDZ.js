(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const ep="modulepreload",np=function(o,t){return new URL(o,t).href},Uh={},ip=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");i=Promise.allSettled(e.map(l=>{if(l=np(l,n),l in Uh)return;Uh[l]=!0;const h=l.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!n)for(let p=r.length-1;p>=0;p--){const m=r[p];if(m.href===l&&(!h||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":ep,h||(u.as="script"),u.crossOrigin="",u.href=l,c&&u.setAttribute("nonce",c),document.head.appendChild(u),h)return new Promise((p,m)=>{u.addEventListener("load",p),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return i.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gc="186",sp=0,Nh=1,op=2,na=1,Fd=2,Fo=3,Ms=0,gn=1,En=2,Ci=0,Go=1,di=2,Fh=3,kh=4,rp=5,Qs=100,ap=101,lp=102,cp=103,hp=104,fp=200,dp=201,up=202,pp=203,kd=204,Od=205,mp=206,gp=207,xp=208,vp=209,_p=210,Mp=211,yp=212,Sp=213,bp=214,$l=0,Zl=1,Kl=2,Jo=3,Jl=4,Ql=5,jl=6,tc=7,Hc=0,wp=1,Ep=2,hi=0,zd=1,Bd=2,Vd=3,Wc=4,Gd=5,Hd=6,Wd=7,Xd=300,ys=301,so=302,Za=303,Ka=304,Na=306,ec=1e3,Ai=1001,nc=1002,ln=1003,Tp=1004,hr=1005,mn=1006,Ja=1007,ps=1008,Ln=1009,qd=1010,Yd=1011,Qo=1012,Xc=1013,ui=1014,In=1015,pi=1016,qc=1017,Yc=1018,jo=1020,$d=35902,Zd=35899,Kd=1021,Jd=1022,Dn=1023,Ui=1026,ms=1027,$c=1028,Zc=1029,Ss=1030,Kc=1031,Jc=1033,ia=33776,sa=33777,oa=33778,ra=33779,ic=35840,sc=35841,oc=35842,rc=35843,ac=36196,lc=37492,cc=37496,hc=37488,fc=37489,ga=37490,dc=37491,uc=37808,pc=37809,mc=37810,gc=37811,xc=37812,vc=37813,_c=37814,Mc=37815,yc=37816,Sc=37817,bc=37818,wc=37819,Ec=37820,Tc=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Lc=36284,xa=36285,Ic=36286,Ap=3200,Rp=3201,Dc=0,Cp=1,Ji="",an="srgb",va="srgb-linear",_a="linear",Pe="srgb",Qa=7680,Pp=519,Lp=512,Ip=513,Dp=514,Qc=515,Up=516,Np=517,jc=518,Fp=519,Qd=35044,Oh="300 es",ci=2e3,tr=2001;function kp(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ma(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Op(){const o=Ma("canvas");return o.style.display="block",o}const zh={};function ya(...o){const t="THREE."+o.shift();console.log(t,...o)}function jd(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function qt(...o){o=jd(o);const t="THREE."+o.shift();{const e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function Me(...o){o=jd(o);const t="THREE."+o.shift();{const e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function eo(...o){const t=o.join(" ");t in zh||(zh[t]=!0,qt(...o))}function zp(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Bp={[$l]:Zl,[Kl]:jl,[Jl]:tc,[Jo]:Ql,[Zl]:$l,[jl]:Kl,[tc]:Jl,[Ql]:Jo};class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bh=1234567;const Ho=Math.PI/180,er=180/Math.PI;function Pi(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[o&255]+dn[o>>8&255]+dn[o>>16&255]+dn[o>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ge(o,t,e){return Math.max(t,Math.min(e,o))}function th(o,t){return(o%t+t)%t}function Vp(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Gp(o,t,e){return o!==t?(e-o)/(t-o):0}function Wo(o,t,e){return(1-e)*o+e*t}function Hp(o,t,e,n){return Wo(o,t,1-Math.exp(-e*n))}function Wp(o,t=1){return t-Math.abs(th(o,t*2)-t)}function Xp(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function qp(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function Yp(o,t){return o+Math.floor(Math.random()*(t-o+1))}function $p(o,t){return o+Math.random()*(t-o)}function Zp(o){return o*(.5-Math.random())}function Kp(o){o!==void 0&&(Bh=o);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jp(o){return o*Ho}function Qp(o){return o*er}function jp(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function t0(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function e0(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function n0(o,t,e,n,i){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+n)/2),h=r((t+n)/2),d=s((t-n)/2),f=r((t-n)/2),u=s((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":o.set(a*h,c*d,c*f,a*l);break;case"YZY":o.set(c*f,a*h,c*d,a*l);break;case"ZXZ":o.set(c*d,c*f,a*h,a*l);break;case"XZX":o.set(a*h,c*p,c*u,a*l);break;case"YXY":o.set(c*u,a*h,c*p,a*l);break;case"ZYZ":o.set(c*p,c*u,a*h,a*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Kn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Le(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ze={DEG2RAD:Ho,RAD2DEG:er,generateUUID:Pi,clamp:ge,euclideanModulo:th,mapLinear:Vp,inverseLerp:Gp,lerp:Wo,damp:Hp,pingpong:Wp,smoothstep:Xp,smootherstep:qp,randInt:Yp,randFloat:$p,randFloatSpread:Zp,seededRandom:Kp,degToRad:Jp,radToDeg:Qp,isPowerOfTwo:jp,ceilPowerOfTwo:t0,floorPowerOfTwo:e0,setQuaternionFromProperEuler:n0,normalize:Le,denormalize:Kn};class Yt{static{Yt.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class we{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],f=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(d!==m||c!==f||l!==u||h!==p){let x=c*f+l*u+h*p+d*m;x<0&&(f=-f,u=-u,p=-p,m=-m,x=-x);let g=1-a;if(x<.9995){const M=Math.acos(x),_=Math.sin(M);g=Math.sin(g*M)/_,a=Math.sin(a*M)/_,c=c*g+f*a,l=l*g+u*a,h=h*g+p*a,d=d*g+m*a}else{c=c*g+f*a,l=l*g+u*a,h=h*g+p*a,d=d*g+m*a;const M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[r],f=s[r+1],u=s[r+2],p=s[r+3];return t[e]=a*p+h*d+c*u-l*f,t[e+1]=c*p+h*f+l*d-a*u,t[e+2]=l*p+h*u+a*f-c*d,t[e+3]=h*p-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),f=c(n/2),u=c(i/2),p=c(s/2);switch(r){case"XYZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"YZX":this._x=f*h*d+l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d-f*u*p;break;case"XZY":this._x=f*h*d-l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d+f*u*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-s*c,this._y=i*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{static{R.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new R,Vh=new we;class Jt{static{Jt.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l)}set(t,e,n,i,s,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],m=i[0],x=i[3],g=i[6],M=i[1],_=i[4],y=i[7],b=i[2],T=i[5],A=i[8];return s[0]=r*m+a*M+c*b,s[3]=r*x+a*_+c*T,s[6]=r*g+a*y+c*A,s[1]=l*m+h*M+d*b,s[4]=l*x+h*_+d*T,s[7]=l*g+h*y+d*A,s[2]=f*m+u*M+p*b,s[5]=f*x+u*_+p*T,s[8]=f*g+u*y+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*s*h+n*a*c+i*s*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,f=a*c-h*s,u=l*s-r*c,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=d*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*r)*m,t[3]=f*m,t[4]=(h*e-i*c)*m,t[5]=(i*s-a*e)*m,t[6]=u*m,t[7]=(n*c-l*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tl.makeScale(t,e)),this}rotate(t){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tl=new Jt,Gh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){const o={enabled:!0,workingColorSpace:va,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Pe&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Pe&&(i.r=no(i.r),i.g=no(i.g),i.b=no(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ji?_a:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return eo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return eo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[va]:{primaries:t,whitePoint:n,transfer:_a,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),o}const ve=i0();function Li(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ps;class s0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Ma("canvas")),Ps.width=t.width,Ps.height=t.height;const i=Ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ma("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Li(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let o0=0;class eh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(el(i[r].image)):s.push(el(i[r]))}else s=el(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function el(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?s0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let r0=0;const nl=new R;class xn extends Es{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=Ai,i=Ai,s=mn,r=ps,a=Dn,c=Ln,l=xn.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Pi(),this.name="",this.source=new eh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ec:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ec:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Xd;xn.DEFAULT_ANISOTROPY=1;class We{static{We.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],p=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+m)<.1&&Math.abs(p+x)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,y=(u+1)/2,b=(g+1)/2,T=(h+f)/4,A=(d+m)/4,v=(p+x)/4;return _>y&&_>b?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=A/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=v/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=A/s,i=v/s),this.set(n,i,s,e),this}let M=Math.sqrt((x-p)*(x-p)+(d-m)*(d-m)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(x-p)/M,this.y=(d-m)/M,this.z=(f-h)/M,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a0 extends Es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},s=new xn(i),r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new eh(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends a0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class tu extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class l0 extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Kt{static{Kt.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,c,l,h,d,f,u,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l,h,d,f,u,p,m,x)}set(t,e,n,i,s,r,a,c,l,h,d,f,u,p,m,x){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ls.setFromMatrixColumn(t,0).length(),s=1/Ls.setFromMatrixColumn(t,1).length(),r=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const f=r*h,u=r*d,p=a*h,m=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+p*l,e[5]=f-m*l,e[9]=-a*c,e[2]=m-f*l,e[6]=p+u*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,p=l*h,m=l*d;e[0]=f+m*a,e[4]=p*a-u,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=m+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,p=l*h,m=l*d;e[0]=f-m*a,e[4]=-r*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=m-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,u=r*d,p=a*h,m=a*d;e[0]=c*h,e[4]=p*l-u,e[8]=f*l+m,e[1]=c*d,e[5]=m*l+f,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,u=r*l,p=a*c,m=a*l;e[0]=c*h,e[4]=m-f*d,e[8]=p*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+p,e[10]=f-m*d}else if(t.order==="XZY"){const f=r*c,u=r*l,p=a*c,m=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+m,e[5]=r*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c0,t,h0)}lookAt(t,e,n){const i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),zi.crossVectors(n,An),zi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),zi.crossVectors(n,An)),zi.normalize(),fr.crossVectors(An,zi),i[0]=zi.x,i[4]=fr.x,i[8]=An.x,i[1]=zi.y,i[5]=fr.y,i[9]=An.y,i[2]=zi.z,i[6]=fr.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],m=n[6],x=n[10],g=n[14],M=n[3],_=n[7],y=n[11],b=n[15],T=i[0],A=i[4],v=i[8],w=i[12],S=i[1],L=i[5],U=i[9],O=i[13],F=i[2],B=i[6],Z=i[10],K=i[14],st=i[3],tt=i[7],ot=i[11],lt=i[15];return s[0]=r*T+a*S+c*F+l*st,s[4]=r*A+a*L+c*B+l*tt,s[8]=r*v+a*U+c*Z+l*ot,s[12]=r*w+a*O+c*K+l*lt,s[1]=h*T+d*S+f*F+u*st,s[5]=h*A+d*L+f*B+u*tt,s[9]=h*v+d*U+f*Z+u*ot,s[13]=h*w+d*O+f*K+u*lt,s[2]=p*T+m*S+x*F+g*st,s[6]=p*A+m*L+x*B+g*tt,s[10]=p*v+m*U+x*Z+g*ot,s[14]=p*w+m*O+x*K+g*lt,s[3]=M*T+_*S+y*F+b*st,s[7]=M*A+_*L+y*B+b*tt,s[11]=M*v+_*U+y*Z+b*ot,s[15]=M*w+_*O+y*K+b*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],m=t[7],x=t[11],g=t[15],M=c*u-l*f,_=a*u-l*d,y=a*f-c*d,b=r*u-l*h,T=r*f-c*h,A=r*d-a*h;return e*(m*M-x*_+g*y)-n*(p*M-x*b+g*T)+i*(p*_-m*b+g*A)-s*(p*y-m*T+x*A)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-a*l)-n*(s*h-a*c)+i*(s*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],m=t[13],x=t[14],g=t[15],M=e*a-n*r,_=e*c-i*r,y=e*l-s*r,b=n*c-i*a,T=n*l-s*a,A=i*l-s*c,v=h*m-d*p,w=h*x-f*p,S=h*g-u*p,L=d*x-f*m,U=d*g-u*m,O=f*g-u*x,F=M*O-_*U+y*L+b*S-T*w+A*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/F;return t[0]=(a*O-c*U+l*L)*B,t[1]=(i*U-n*O-s*L)*B,t[2]=(m*A-x*T+g*b)*B,t[3]=(f*T-d*A-u*b)*B,t[4]=(c*S-r*O-l*w)*B,t[5]=(e*O-i*S+s*w)*B,t[6]=(x*y-p*A-g*_)*B,t[7]=(h*A-f*y+u*_)*B,t[8]=(r*U-a*S+l*v)*B,t[9]=(n*S-e*U-s*v)*B,t[10]=(p*T-m*y+g*M)*B,t[11]=(d*y-h*T-u*M)*B,t[12]=(a*w-r*L-c*v)*B,t[13]=(e*L-n*w+i*v)*B,t[14]=(m*_-p*b-x*M)*B,t[15]=(h*b-d*_+f*M)*B,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,h=r+r,d=a+a,f=s*l,u=s*h,p=s*d,m=r*h,x=r*d,g=a*d,M=c*l,_=c*h,y=c*d,b=n.x,T=n.y,A=n.z;return i[0]=(1-(m+g))*b,i[1]=(u+y)*b,i[2]=(p-_)*b,i[3]=0,i[4]=(u-y)*T,i[5]=(1-(f+g))*T,i[6]=(x+M)*T,i[7]=0,i[8]=(p+_)*A,i[9]=(x-M)*A,i[10]=(1-(f+m))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Ls.set(i[0],i[1],i[2]).length();const a=Ls.set(i[4],i[5],i[6]).length(),c=Ls.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Hn.copy(this);const l=1/r,h=1/a,d=1/c;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,i,s,r,a=ci,c=!1){const l=this.elements,h=2*s/(e-t),d=2*s/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i);let p,m;if(c)p=s/(r-s),m=r*s/(r-s);else if(a===ci)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===tr)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=ci,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i);let p,m;if(c)p=1/(r-s),m=r/(r-s);else if(a===ci)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===tr)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ls=new R,Hn=new Kt,c0=new R(0,0,0),h0=new R(1,1,1),zi=new R,fr=new R,An=new R,Wh=new Kt,Xh=new we;class Ni{constructor(t=0,e=0,n=0,i=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let f0=0;const qh=new R,Is=new we,mi=new Kt,dr=new R,fo=new R,d0=new R,u0=new we,Yh=new R(1,0,0),$h=new R(0,1,0),Zh=new R(0,0,1),Kh={type:"added"},p0={type:"removed"},Ds={type:"childadded",child:null},il={type:"childremoved",child:null};class nn extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new R,e=new Ni,n=new we,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Jt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(fo,dr,this.up):mi.lookAt(dr,fo,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(mi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,u0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}nn.DEFAULT_UP=new R(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ge extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m0={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const m of t.hand.values()){const x=e.getJointPose(m,n),g=this._getHandJoint(l,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;l.inputState.pinching&&f>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function ol(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=th(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ol(r,s,t+1/3),this.g=ol(r,s,t),this.b=ol(r,s,t-1/3)}return ve.colorSpaceToWorking(this,i),this}setStyle(t,e=an){function n(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ve.workingToColorSpace(un.copy(this),t),Math.round(ge(un.r*255,0,255))*65536+Math.round(ge(un.g*255,0,255))*256+Math.round(ge(un.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,s=un.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=an){ve.workingToColorSpace(un.copy(this),t);const e=un.r,n=un.g,i=un.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(ur);const n=Wo(Bi.h,ur.h,e),i=Wo(Bi.s,ur.s,e),s=Wo(Bi.l,ur.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Lt;Lt.NAMES=eu;class ih{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new ih(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sh extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Wn=new R,gi=new R,rl=new R,xi=new R,Us=new R,Ns=new R,Jh=new R,al=new R,ll=new R,cl=new R,hl=new We,fl=new We,dl=new We;class zn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wn.subVectors(t,e),i.cross(Wn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Wn.subVectors(i,e),gi.subVectors(n,e),rl.subVectors(t,e);const r=Wn.dot(Wn),a=Wn.dot(gi),c=Wn.dot(rl),l=gi.dot(gi),h=gi.dot(rl),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,p=(r*h-a*c)*f;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,i,s,r,a,c){return this.getBarycoord(t,e,n,i,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xi.x),c.addScaledVector(r,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(t,e,n,i,s,r){return hl.setScalar(0),fl.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(hl,s.x),r.addScaledVector(fl,s.y),r.addScaledVector(dl,s.z),r}static isFrontFacing(t,e,n,i){return Wn.subVectors(n,e),gi.subVectors(t,e),Wn.cross(gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return zn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;Us.subVectors(i,n),Ns.subVectors(s,n),al.subVectors(t,n);const c=Us.dot(al),l=Ns.dot(al);if(c<=0&&l<=0)return e.copy(n);ll.subVectors(t,i);const h=Us.dot(ll),d=Ns.dot(ll);if(h>=0&&d<=h)return e.copy(i);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Us,r);cl.subVectors(t,s);const u=Us.dot(cl),p=Ns.dot(cl);if(p>=0&&u<=p)return e.copy(s);const m=u*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ns,a);const x=h*p-u*d;if(x<=0&&d-h>=0&&u-p>=0)return Jh.subVectors(s,i),a=(d-h)/(d-h+(u-p)),e.copy(i).addScaledVector(Jh,a);const g=1/(x+m+f);return r=m*g,a=f*g,e.copy(n).addScaledVector(Us,r).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ts{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Xn):Xn.fromBufferAttribute(s,r),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(uo),mr.subVectors(this.max,uo),Fs.subVectors(t.a,uo),ks.subVectors(t.b,uo),Os.subVectors(t.c,uo),Vi.subVectors(ks,Fs),Gi.subVectors(Os,ks),ss.subVectors(Fs,Os);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ss.z,ss.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ss.z,0,-ss.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ss.y,ss.x,0];return!ul(e,Fs,ks,Os,mr)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Fs,ks,Os,mr))?!1:(gr.crossVectors(Vi,Gi),e=[gr.x,gr.y,gr.z],ul(e,Fs,ks,Os,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const vi=[new R,new R,new R,new R,new R,new R,new R,new R],Xn=new R,pr=new Ts,Fs=new R,ks=new R,Os=new R,Vi=new R,Gi=new R,ss=new R,uo=new R,mr=new R,gr=new R,os=new R;function ul(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){os.fromArray(o,s);const a=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),c=t.dot(os),l=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Qe=new R,xr=new Yt;let g0=0;class Ue extends Es{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class nu extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class iu extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}const x0=new Ts,po=new R,pl=new R;class ao{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):x0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);const e=po.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(po,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(pl)),this.expandByPoint(po.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let v0=0;const Fn=new Kt,ml=new nn,zs=new R,Rn=new Ts,mo=new Ts,rn=new R;class Ce extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?iu:nu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Rn.min,mo.min),Rn.expandByPoint(rn),rn.addVectors(Rn.max,mo.max),Rn.expandByPoint(rn)):(Rn.expandByPoint(mo.min),Rn.expandByPoint(mo.max))}Rn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)rn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(rn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(t,l),rn.add(zs)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new R,c[v]=new R;const l=new R,h=new R,d=new R,f=new Yt,u=new Yt,p=new Yt,m=new R,x=new R;function g(v,w,S){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),f.fromBufferAttribute(s,v),u.fromBufferAttribute(s,w),p.fromBufferAttribute(s,S),h.sub(l),d.sub(l),u.sub(f),p.sub(f);const L=1/(u.x*p.y-p.x*u.y);isFinite(L)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(L),x.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(L),a[v].add(m),a[w].add(m),a[S].add(m),c[v].add(x),c[w].add(x),c[S].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let v=0,w=M.length;v<w;++v){const S=M[v],L=S.start,U=S.count;for(let O=L,F=L+U;O<F;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new R,y=new R,b=new R,T=new R;function A(v){b.fromBufferAttribute(i,v),T.copy(b);const w=a[v];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(T,w);const L=y.dot(c[v])<0?-1:1;r.setXYZW(v,_.x,_.y,_.z,L)}for(let v=0,w=M.length;v<w;++v){const S=M[v],L=S.start,U=S.count;for(let O=L,F=L+U;O<F;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new R,s=new R,r=new R,a=new R,c=new R,l=new R,h=new R,d=new R;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,p=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*h;for(let g=0;g<h;g++)f[p++]=l[u++]}return new Ue(f,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],d=s[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qd,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Mn=new R;class Sa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const gl=new R,M0=new R,y0=new Jt;class Ki{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=gl.subVectors(n,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(gl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||y0.getNormalMatrix(t),i=this.coplanarPoint(gl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let S0=0;class As extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Go,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=Od,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Fa extends As{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bs;const go=new R,Vs=new R,Gs=new R,Hs=new Yt,xo=new Yt,su=new Kt,vr=new R,vo=new R,_r=new R,Qh=new Yt,xl=new Yt,jh=new Yt;class oh extends nn{constructor(t=new Fa){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _0(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Sa(n,3,0,!1)),Bs.setAttribute("uv",new Sa(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new Yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),su.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Gs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Mr(vr.set(-.5,-.5,0),Gs,r,Vs,i,s),Mr(vo.set(.5,-.5,0),Gs,r,Vs,i,s),Mr(_r.set(.5,.5,0),Gs,r,Vs,i,s),Qh.set(0,0),xl.set(1,0),jh.set(1,1);let a=t.ray.intersectTriangle(vr,vo,_r,!1,go);if(a===null&&(Mr(vo.set(-.5,.5,0),Gs,r,Vs,i,s),xl.set(0,1),a=t.ray.intersectTriangle(vr,_r,vo,!1,go),a===null))return;const c=t.ray.origin.distanceTo(go);c<t.near||c>t.far||e.push({distance:c,point:go.clone(),uv:zn.getInterpolation(go,vr,vo,_r,Qh,xl,jh,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Mr(o,t,e,n,i,s){Hs.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(xo.x=s*Hs.x-i*Hs.y,xo.y=i*Hs.x+s*Hs.y):xo.copy(Hs),o.copy(t),o.x+=xo.x,o.y+=xo.y,o.applyMatrix4(su)}const _i=new R,vl=new R,yr=new R,Sr=new R;class rh{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vl.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),Sr.copy(this.origin).sub(vl);const s=t.distanceTo(e)*.5,r=-this.direction.dot(yr),a=Sr.dot(this.direction),c=-Sr.dot(yr),l=Sr.lengthSq(),h=Math.abs(1-r*r);let d,f,u,p;if(h>0)if(d=r*c-a,f=r*a-c,p=s*h,d>=0)if(f>=-p)if(f<=p){const m=1/h;d*=m,f*=m,u=d*(d+r*f+2*a)+f*(r*d+f+2*c)+l}else f=s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-c),s),u=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-s,-c),s),u=f*(f+2*c)+l):(d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-c),s),u=-d*d+f*(f+2*c)+l);else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(vl).addScaledVector(yr,f),u}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),i=_i.dot(_i)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,s){const r=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-r.x,f=t.y-r.y,u=t.z-r.z,p=e.x-r.x,m=e.y-r.y,x=e.z-r.z,g=n.x-r.x,M=n.y-r.y,_=n.z-r.z,y=Math.abs(c),b=Math.abs(l),T=Math.abs(h);let A,v,w,S,L,U,O,F,B,Z,K,st;if(y>=b&&y>=T?(w=c,U=d,B=p,st=g,c>=0?(A=l,v=h,S=f,L=u,O=m,F=x,Z=M,K=_):(A=h,v=l,S=u,L=f,O=x,F=m,Z=_,K=M)):b>=T?(w=l,U=f,B=m,st=M,l>=0?(A=h,v=c,S=u,L=d,O=x,F=p,Z=_,K=g):(A=c,v=h,S=d,L=u,O=p,F=x,Z=g,K=_)):(w=h,U=u,B=x,st=_,h>=0?(A=c,v=l,S=d,L=f,O=p,F=m,Z=g,K=M):(A=l,v=c,S=f,L=d,O=m,F=p,Z=M,K=g)),w===0)return null;const tt=A/w,ot=v/w,lt=1/w,nt=S-tt*U,D=L-ot*U,G=O-tt*B,k=F-ot*B,V=Z-tt*st,P=K-ot*st,I=V*k-P*G,z=nt*P-D*V,Y=G*D-k*nt;if(i){if(I<0||z<0||Y<0)return null}else if((I<0||z<0||Y<0)&&(I>0||z>0||Y>0))return null;const $=I+z+Y;if($===0)return null;const ft=lt*(I*U+z*B+Y*st);return($>0?ft<0:ft>0)?null:this.at(ft/$,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wn extends As{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tf=new Kt,rs=new rh,br=new ao,ef=new R,wr=new R,Er=new R,Tr=new R,_l=new R,Ar=new R,nf=new R,Rr=new R;class ie extends nn{constructor(t=new Ce,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ar.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],d=s[c];h!==0&&(_l.fromBufferAttribute(d,t),r?Ar.addScaledVector(_l,h):Ar.addScaledVector(_l.sub(e),h))}e.add(Ar)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(br.containsPoint(rs.origin)===!1&&(rs.intersectSphere(br,ef)===null||rs.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(s).invert(),rs.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){const x=f[p],g=r[x.materialIndex],M=Math.max(x.start,u.start),_=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let y=M,b=_;y<b;y+=3){const T=a.getX(y),A=a.getX(y+1),v=a.getX(y+2);i=Cr(this,g,t,n,l,h,d,T,A,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let x=p,g=m;x<g;x+=3){const M=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);i=Cr(this,r,t,n,l,h,d,M,_,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){const x=f[p],g=r[x.materialIndex],M=Math.max(x.start,u.start),_=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let y=M,b=_;y<b;y+=3){const T=y,A=y+1,v=y+2;i=Cr(this,g,t,n,l,h,d,T,A,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let x=p,g=m;x<g;x+=3){const M=x,_=x+1,y=x+2;i=Cr(this,r,t,n,l,h,d,M,_,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}}function b0(o,t,e,n,i,s,r,a){let c;if(t.side===gn?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,t.side===Ms,a),c===null)return null;Rr.copy(a),Rr.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Rr);return l<e.near||l>e.far?null:{distance:l,point:Rr.clone(),object:o}}function Cr(o,t,e,n,i,s,r,a,c,l){o.getVertexPosition(a,wr),o.getVertexPosition(c,Er),o.getVertexPosition(l,Tr);const h=b0(o,t,e,n,wr,Er,Tr,nf);if(h){const d=new R;zn.getBarycoord(nf,wr,Er,Tr,d),i&&(h.uv=zn.getInterpolatedAttribute(i,a,c,l,d,new Yt)),s&&(h.uv1=zn.getInterpolatedAttribute(s,a,c,l,d,new Yt)),r&&(h.normal=zn.getInterpolatedAttribute(r,a,c,l,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new R,materialIndex:0};zn.getNormal(wr,Er,Tr,f.normal),h.face=f,h.barycoord=d}return h}class ka extends xn{constructor(t=null,e=1,n=1,i,s,r,a,c,l=ln,h=ln,d,f){super(null,r,a,c,l,h,i,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sf extends Ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ws=new Kt,of=new Kt,Pr=[],rf=new Ts,w0=new Kt,_o=new ie,Mo=new ao;class me extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,w0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),rf.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(rf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Mo.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ws),of.multiplyMatrices(n,Ws),_o.matrixWorld=of,_o.raycast(t,Pr);for(let r=0,a=Pr.length;r<a;r++){const c=Pr[r];c.instanceId=s,c.object=this,e.push(c)}Pr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(i*this.count),i,this.count,$c,In));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new ao,E0=new Yt(.5,.5),Lr=new R;class ah{constructor(t=new Ki,e=new Ki,n=new Ki,i=new Ki,s=new Ki,r=new Ki){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){const i=this.planes,s=t.elements,r=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],m=s[9],x=s[10],g=s[11],M=s[12],_=s[13],y=s[14],b=s[15];if(i[0].setComponents(l-r,u-h,g-p,b-M).normalize(),i[1].setComponents(l+r,u+h,g+p,b+M).normalize(),i[2].setComponents(l+a,u+d,g+m,b+_).normalize(),i[3].setComponents(l-a,u-d,g-m,b-_).normalize(),n)i[4].setComponents(c,f,x,y).normalize(),i[5].setComponents(l-c,u-f,g-x,b-y).normalize();else if(i[4].setComponents(l-c,u-f,g-x,b-y).normalize(),e===ci)i[5].setComponents(l+c,u+f,g+x,b+y).normalize();else if(e===tr)i[5].setComponents(c,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);const e=E0.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Lr.x=i.normal.x>0?t.max.x:t.min.x,Lr.y=i.normal.y>0?t.max.y:t.min.y,Lr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ou extends As{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ba=new R,wa=new R,af=new Kt,yo=new rh,Ir=new ao,Ml=new R,lf=new R;let ru=class extends nn{constructor(t=new Ce,e=new ou){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ba.fromBufferAttribute(e,i-1),wa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ba.distanceTo(wa);t.setAttribute("lineDistance",new $t(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(i),Ir.radius+=s,t.ray.intersectsSphere(Ir)===!1)return;af.copy(i).invert(),yo.copy(t.ray).applyMatrix4(af);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let m=u,x=p-1;m<x;m+=l){const g=h.getX(m),M=h.getX(m+1),_=Dr(this,t,yo,c,g,M,m);_&&e.push(_)}if(this.isLineLoop){const m=h.getX(p-1),x=h.getX(u),g=Dr(this,t,yo,c,m,x,p-1);g&&e.push(g)}}else{const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let m=u,x=p-1;m<x;m+=l){const g=Dr(this,t,yo,c,m,m+1,m);g&&e.push(g)}if(this.isLineLoop){const m=Dr(this,t,yo,c,p-1,u,p-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dr(o,t,e,n,i,s,r){const a=o.geometry.attributes.position;if(ba.fromBufferAttribute(a,i),wa.fromBufferAttribute(a,s),e.distanceSqToSegment(ba,wa,Ml,lf)>n)return;Ml.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(Ml);if(!(l<t.near||l>t.far))return{distance:l,point:lf.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const cf=new R,hf=new R;class Cy extends ru{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)cf.fromBufferAttribute(e,i),hf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cf.distanceTo(hf);t.setAttribute("lineDistance",new $t(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class au extends xn{constructor(t=[],e=ys,n,i,s,r,a,c,l,h){super(t,e,n,i,s,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lo extends xn{constructor(t,e,n,i,s,r,a,c,l){super(t,e,n,i,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nr extends xn{constructor(t,e,n=ui,i,s,r,a=ln,c=ln,l,h=Ui,d=1){if(h!==Ui&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,i,s,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class T0 extends nr{constructor(t,e=ui,n=ys,i,s,r=ln,a=ln,c,l=Ui){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,s,r,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class lu extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ae extends Ce{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function p(m,x,g,M,_,y,b,T,A,v,w){const S=y/A,L=b/v,U=y/2,O=b/2,F=T/2,B=A+1,Z=v+1;let K=0,st=0;const tt=new R;for(let ot=0;ot<Z;ot++){const lt=ot*L-O;for(let nt=0;nt<B;nt++){const D=nt*S-U;tt[m]=D*M,tt[x]=lt*_,tt[g]=F,l.push(tt.x,tt.y,tt.z),tt[m]=0,tt[x]=0,tt[g]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(nt/A),d.push(1-ot/v),K+=1}}for(let ot=0;ot<v;ot++)for(let lt=0;lt<A;lt++){const nt=f+lt+B*ot,D=f+lt+B*(ot+1),G=f+(lt+1)+B*(ot+1),k=f+(lt+1)+B*ot;c.push(nt,D,k),c.push(D,G,k),st+=6}a.addGroup(u,st,w),u+=st,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ea extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new R,h=new Yt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ye extends Ce{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],f=[],u=[];let p=0;const m=[],x=n/2;let g=0;M(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(u,2));function M(){const y=new R,b=new R;let T=0;const A=(e-t)/n;for(let v=0;v<=s;v++){const w=[],S=v/s,L=S*(e-t)+t;for(let U=0;U<=i;U++){const O=U/i,F=O*c+a,B=Math.sin(F),Z=Math.cos(F);b.x=L*B,b.y=-S*n+x,b.z=L*Z,d.push(b.x,b.y,b.z),y.set(B,A,Z).normalize(),f.push(y.x,y.y,y.z),u.push(O,1-S),w.push(p++)}m.push(w)}for(let v=0;v<i;v++)for(let w=0;w<s;w++){const S=m[w][v],L=m[w+1][v],U=m[w+1][v+1],O=m[w][v+1];(t>0||w!==0)&&(h.push(S,L,O),T+=3),(e>0||w!==s-1)&&(h.push(L,U,O),T+=3)}l.addGroup(g,T,0),g+=T}function _(y){const b=p,T=new Yt,A=new R;let v=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,x*S,0),f.push(0,S,0),u.push(.5,.5),p++;const L=p;for(let U=0;U<=i;U++){const F=U/i*c+a,B=Math.cos(F),Z=Math.sin(F);A.x=w*Z,A.y=x*S,A.z=w*B,d.push(A.x,A.y,A.z),f.push(0,S,0),T.x=B*.5+.5,T.y=Z*.5*S+.5,u.push(T.x,T.y),p++}for(let U=0;U<i;U++){const O=b+U,F=L+U;y===!0?h.push(F,F+1,O):h.push(F+1,F,O),v+=3}l.addGroup(g,v,y===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ji extends Ye{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lh extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),l(n),h(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new R,y=new R,b=new R;for(let T=0;T<e.length;T+=3)u(e[T+0],_),u(e[T+1],y),u(e[T+2],b),c(_,y,b,M)}function c(M,_,y,b){const T=b+1,A=[];for(let v=0;v<=T;v++){A[v]=[];const w=M.clone().lerp(y,v/T),S=_.clone().lerp(y,v/T),L=T-v;for(let U=0;U<=L;U++)U===0&&v===T?A[v][U]=w:A[v][U]=w.clone().lerp(S,U/L)}for(let v=0;v<T;v++)for(let w=0;w<2*(T-v)-1;w++){const S=Math.floor(w/2);w%2===0?(f(A[v][S+1]),f(A[v+1][S]),f(A[v][S])):(f(A[v][S+1]),f(A[v+1][S+1]),f(A[v+1][S]))}}function l(M){const _=new R;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(M),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){const M=new R;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];const y=x(M)/2/Math.PI+.5,b=g(M)/Math.PI+.5;r.push(y,1-b)}p(),d()}function d(){for(let M=0;M<r.length;M+=6){const _=r[M+0],y=r[M+2],b=r[M+4],T=Math.max(_,y,b),A=Math.min(_,y,b);T>.9&&A<.1&&(_<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),b<.2&&(r[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function u(M,_){const y=M*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){const M=new R,_=new R,y=new R,b=new R,T=new Yt,A=new Yt,v=new Yt;for(let w=0,S=0;w<s.length;w+=9,S+=6){M.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),T.set(r[S+0],r[S+1]),A.set(r[S+2],r[S+3]),v.set(r[S+4],r[S+5]),b.copy(M).add(_).add(y).divideScalar(3);const L=x(b);m(T,S+0,M,L),m(A,S+2,_,L),m(v,S+4,y,L)}}function m(M,_,y,b){b<0&&M.x===1&&(r[_]=M.x-1),y.x===0&&y.z===0&&(r[_]=b/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lh(t.vertices,t.indices,t.radius,t.detail)}}class _s extends lh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _s(t.radius,t.detail)}}class Vn extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,f=e/c,u=[],p=[],m=[],x=[];for(let g=0;g<h;g++){const M=g*f-r;for(let _=0;_<l;_++){const y=_*d-s;p.push(y,-M,0),m.push(0,0,1),x.push(_/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<a;M++){const _=M+l*g,y=M+l*(g+1),b=M+1+l*(g+1),T=M+1+l*g;u.push(_,y,T),u.push(y,b,T)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ch extends Ce{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=t;const f=(e-t)/i,u=new R,p=new Yt;for(let m=0;m<=i;m++){for(let x=0;x<=n;x++){const g=s+x/n*r;u.x=d*Math.cos(g),u.y=d*Math.sin(g),c.push(u.x,u.y,u.z),l.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let m=0;m<i;m++){const x=m*(n+1);for(let g=0;g<n;g++){const M=g+x,_=M,y=M+n+1,b=M+n+2,T=M+1;a.push(_,y,T),a.push(y,b,T)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class jn extends Ce{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new R,f=new R,u=[],p=[],m=[],x=[];for(let g=0;g<=n;g++){const M=[],_=g/n,y=r+_*a,b=t*Math.cos(y),T=Math.sqrt(t*t-b*b);let A=0;g===0&&r===0?A=.5/e:g===n&&c===Math.PI&&(A=-.5/e);for(let v=0;v<=e;v++){const w=v/e,S=i+w*s;d.x=-T*Math.cos(S),d.y=b,d.z=T*Math.sin(S),p.push(d.x,d.y,d.z),f.copy(d).normalize(),m.push(f.x,f.y,f.z),x.push(w+A,1-_),M.push(l++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const _=h[g][M+1],y=h[g][M],b=h[g+1][M],T=h[g+1][M+1];(g!==0||r>0)&&u.push(_,y,T),(g!==n-1||c<Math.PI)&&u.push(y,b,T)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oa extends Ce{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],d=[],f=new R,u=new R,p=new R;for(let m=0;m<=n;m++){const x=r+m/n*a;for(let g=0;g<=i;g++){const M=g/i*s;u.x=(t+e*Math.cos(x))*Math.cos(M),u.y=(t+e*Math.cos(x))*Math.sin(M),u.z=e*Math.sin(x),l.push(u.x,u.y,u.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const g=(i+1)*m+x-1,M=(i+1)*(m-1)+x-1,_=(i+1)*(m-1)+x,y=(i+1)*m+x;c.push(g,M,y),c.push(M,_,y)}this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function oo(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];if(ff(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ff(i[0])){const s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(o){const t={};for(let e=0;e<o.length;e++){const n=oo(o[e]);for(const i in n)t[i]=n[i]}return t}function ff(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function A0(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function cu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const R0={clone:oo,merge:yn};var C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends As{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=A0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new R().fromArray(i.value);break;case"v4":this.uniforms[n].value=new We().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class L0 extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ye extends As{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hu extends As{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class I0 extends As{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class za extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class D0 extends za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const yl=new Kt,df=new R,uf=new R;class fu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ah,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;df.setFromMatrixPosition(t.matrixWorld),e.position.copy(df),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yl,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ur=new R,Nr=new we,ii=new R;class du extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ur,Nr,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Nr,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ur,Nr,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Nr,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new R,pf=new Yt,mf=new Yt;class bn extends du{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class U0 extends fu{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}}class N0 extends za{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new U0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class hh extends du{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class F0 extends fu{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uu extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new F0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class k0 extends za{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Xs=-90,qs=1;class O0 extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new bn(Xs,qs,t,e);i.layers=this.layers,this.add(i);const s=new bn(Xs,qs,t,e);s.layers=this.layers,this.add(s);const r=new bn(Xs,qs,t,e);r.layers=this.layers,this.add(r);const a=new bn(Xs,qs,t,e);a.layers=this.layers,this.add(a);const c=new bn(Xs,qs,t,e);c.layers=this.layers,this.add(c);const l=new bn(Xs,qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class z0 extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const gf=new Kt;class B0{constructor(t,e,n=0,i=1/0){this.ray=new rh(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new nh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(t,e=!0,n=[]){return Uc(t,this,n,e),n.sort(xf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Uc(t[i],this,n,e);return n.sort(xf),n}}function xf(o,t){return o.distance-t.distance}function Uc(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)Uc(s[r],t,e,!0)}}class pu{static{pu.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function vf(o,t,e,n){const i=V0(n);switch(e){case Kd:return o*t;case $c:return o*t/i.components*i.byteLength;case Zc:return o*t/i.components*i.byteLength;case Ss:return o*t*2/i.components*i.byteLength;case Kc:return o*t*2/i.components*i.byteLength;case Jd:return o*t*3/i.components*i.byteLength;case Dn:return o*t*4/i.components*i.byteLength;case Jc:return o*t*4/i.components*i.byteLength;case ia:case sa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case oa:case ra:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case sc:case rc:return Math.max(o,16)*Math.max(t,8)/4;case ic:case oc:return Math.max(o,8)*Math.max(t,8)/2;case ac:case lc:case hc:case fc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case cc:case ga:case dc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Pc:case Lc:return Math.ceil(o/4)*Math.ceil(t/4)*8;case xa:case Ic:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V0(o){switch(o){case Ln:case qd:return{byteLength:1,components:1};case Qo:case Yd:case pi:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case ui:case Xc:case In:return{byteLength:4,components:1};case $d:case Zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mu(){let o=null,t=!1,e=null,n=null;function i(s,r){n=o.requestAnimationFrame(i),e(s,r)}return{start:function(){t!==!0&&e!==null&&o!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function G0(o){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=o.createBuffer();o.bindBuffer(c,f),o.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=o.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=o.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=o.HALF_FLOAT:u=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=o.SHORT;else if(l instanceof Uint32Array)u=o.UNSIGNED_INT;else if(l instanceof Int32Array)u=o.INT;else if(l instanceof Int8Array)u=o.BYTE;else if(l instanceof Uint8Array)u=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(o.bindBuffer(l,a),d.length===0)o.bufferSubData(l,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],m=d[u];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,d[f]=m)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const m=d[u];o.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(o.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:r}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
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
}`,Gm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,ax=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:H0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:Z0,aomap_pars_fragment:K0,batching_pars_vertex:J0,batching_vertex:Q0,begin_vertex:j0,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:fm,common:dm,cube_uv_reflection_fragment:um,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:vm,colorspace_fragment:_m,colorspace_pars_fragment:Mm,envmap_fragment:ym,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Nm,envmap_vertex:Em,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Dm,lights_pars_begin:Um,lights_toon_fragment:Fm,lights_toon_pars_fragment:km,lights_phong_fragment:Om,lights_phong_pars_fragment:zm,lights_physical_fragment:Bm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Gm,lights_fragment_maps:Hm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Zm,map_fragment:Km,map_pars_fragment:Jm,map_particle_fragment:Qm,map_particle_pars_fragment:jm,metalnessmap_fragment:tg,metalnessmap_pars_fragment:eg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:og,morphtarget_vertex:rg,normal_fragment_begin:ag,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:xg,packing:vg,premultiplied_alpha_fragment:_g,project_vertex:Mg,dithering_fragment:yg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Ig,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Ng,tonemapping_pars_fragment:Fg,transmission_fragment:kg,transmission_pars_fragment:Og,uv_pars_fragment:zg,uv_pars_vertex:Bg,uv_vertex:Vg,worldpos_vertex:Gg,background_vert:Hg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:$g,depth_vert:Zg,depth_frag:Kg,distance_vert:Jg,distance_frag:Qg,equirect_vert:jg,equirect_frag:tx,linedashed_vert:ex,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:ox,meshlambert_frag:rx,meshmatcap_vert:ax,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:hx,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:ux,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:xx,points_frag:vx,shadow_vert:_x,shadow_frag:Mx,sprite_vert:yx,sprite_frag:Sx},wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},li={basic:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:yn([wt.points,wt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:yn([wt.common,wt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:yn([wt.sprite,wt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:yn([wt.common,wt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:yn([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};li.physical={uniforms:yn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Fr={r:0,b:0,g:0},bx=new Kt,gu=new Jt;gu.set(-1,0,0,0,1,0,0,0,1);function wx(o,t,e,n,i,s){const r=new Lt(0);let a=i===!0?0:1,c,l,h=null,d=0,f=null;function u(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){const y=M.backgroundBlurriness>0;_=t.get(_,y)}return _}function p(M){let _=!1;const y=u(M);y===null?x(r,a):y&&y.isColor&&(x(y,1),_=!0);const b=o.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(o.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(M,_){const y=u(_);y&&(y.isCubeTexture||y.mapping===Na)?(l===void 0&&(l=new ie(new ae(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:oo(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gu),l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,(h!==y||d!==y.version||f!==o.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=o.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ie(new Vn(2,2),new Tn({name:"BackgroundMaterial",uniforms:oo(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function x(M,_){M.getRGB(Fr,cu(o)),e.buffers.color.setClear(Fr.r,Fr.g,Fr.b,_,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,_=1){r.set(M),a=_,x(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,x(r,a)},render:p,addToRenderList:m,dispose:g}}function Ex(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,r=!1;function a(L,U,O,F,B){let Z=!1;const K=d(L,F,O,U);s!==K&&(s=K,l(s.object)),Z=u(L,F,O,B),Z&&p(L,F,O,B),B!==null&&t.update(B,o.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(L,U,O,F),B!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return o.createVertexArray()}function l(L){return o.bindVertexArray(L)}function h(L){return o.deleteVertexArray(L)}function d(L,U,O,F){const B=F.wireframe===!0;let Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);const K=L.isInstancedMesh===!0?L.id:0;let st=Z[K];st===void 0&&(st={},Z[K]=st);let tt=st[O.id];tt===void 0&&(tt={},st[O.id]=tt);let ot=tt[B];return ot===void 0&&(ot=f(c()),tt[B]=ot),ot}function f(L){const U=[],O=[],F=[];for(let B=0;B<e;B++)U[B]=0,O[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:F,object:L,attributes:{},index:null}}function u(L,U,O,F){const B=s.attributes,Z=U.attributes;let K=0;const st=O.getAttributes();for(const tt in st)if(st[tt].location>=0){const lt=B[tt];let nt=Z[tt];if(nt===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor)),lt===void 0||lt.attribute!==nt||nt&&lt.data!==nt.data)return!0;K++}return s.attributesNum!==K||s.index!==F}function p(L,U,O,F){const B={},Z=U.attributes;let K=0;const st=O.getAttributes();for(const tt in st)if(st[tt].location>=0){let lt=Z[tt];lt===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor));const nt={};nt.attribute=lt,lt&&lt.data&&(nt.data=lt.data),B[tt]=nt,K++}s.attributes=B,s.attributesNum=K,s.index=F}function m(){const L=s.newAttributes;for(let U=0,O=L.length;U<O;U++)L[U]=0}function x(L){g(L,0)}function g(L,U){const O=s.newAttributes,F=s.enabledAttributes,B=s.attributeDivisors;O[L]=1,F[L]===0&&(o.enableVertexAttribArray(L),F[L]=1),B[L]!==U&&(o.vertexAttribDivisor(L,U),B[L]=U)}function M(){const L=s.newAttributes,U=s.enabledAttributes;for(let O=0,F=U.length;O<F;O++)U[O]!==L[O]&&(o.disableVertexAttribArray(O),U[O]=0)}function _(L,U,O,F,B,Z,K){K===!0?o.vertexAttribIPointer(L,U,O,B,Z):o.vertexAttribPointer(L,U,O,F,B,Z)}function y(L,U,O,F){m();const B=F.attributes,Z=O.getAttributes(),K=U.defaultAttributeValues;for(const st in Z){const tt=Z[st];if(tt.location>=0){let ot=B[st];if(ot===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor)),ot!==void 0){const lt=ot.normalized,nt=ot.itemSize,D=t.get(ot);if(D===void 0)continue;const G=D.buffer,k=D.type,V=D.bytesPerElement,P=k===o.INT||k===o.UNSIGNED_INT||ot.gpuType===Xc;if(ot.isInterleavedBufferAttribute){const I=ot.data,z=I.stride,Y=ot.offset;if(I.isInstancedInterleavedBuffer){for(let $=0;$<tt.locationSize;$++)g(tt.location+$,I.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let $=0;$<tt.locationSize;$++)x(tt.location+$);o.bindBuffer(o.ARRAY_BUFFER,G);for(let $=0;$<tt.locationSize;$++)_(tt.location+$,nt/tt.locationSize,k,lt,z*V,(Y+nt/tt.locationSize*$)*V,P)}else{if(ot.isInstancedBufferAttribute){for(let I=0;I<tt.locationSize;I++)g(tt.location+I,ot.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let I=0;I<tt.locationSize;I++)x(tt.location+I);o.bindBuffer(o.ARRAY_BUFFER,G);for(let I=0;I<tt.locationSize;I++)_(tt.location+I,nt/tt.locationSize,k,lt,nt*V,nt/tt.locationSize*I*V,P)}}else if(K!==void 0){const lt=K[st];if(lt!==void 0)switch(lt.length){case 2:o.vertexAttrib2fv(tt.location,lt);break;case 3:o.vertexAttrib3fv(tt.location,lt);break;case 4:o.vertexAttrib4fv(tt.location,lt);break;default:o.vertexAttrib1fv(tt.location,lt)}}}}M()}function b(){w();for(const L in n){const U=n[L];for(const O in U){const F=U[O];for(const B in F){const Z=F[B];for(const K in Z)h(Z[K].object),delete Z[K];delete F[B]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;const U=n[L.id];for(const O in U){const F=U[O];for(const B in F){const Z=F[B];for(const K in Z)h(Z[K].object),delete Z[K];delete F[B]}}delete n[L.id]}function A(L){for(const U in n){const O=n[U];for(const F in O){const B=O[F];if(B[L.id]===void 0)continue;const Z=B[L.id];for(const K in Z)h(Z[K].object),delete Z[K];delete B[L.id]}}}function v(L){for(const U in n){const O=n[U],F=L.isInstancedMesh===!0?L.id:0,B=O[F];if(B!==void 0){for(const Z in B){const K=B[Z];for(const st in K)h(K[st].object),delete K[st];delete B[Z]}delete O[F],Object.keys(O).length===0&&delete n[U]}}}function w(){S(),r=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:x,disableUnusedAttributes:M}}function Tx(o,t,e){let n;function i(c){n=c}function s(c,l){o.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,h){h!==0&&(o.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];e.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function Ax(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Dn&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const v=A===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ln&&A!==In&&!v&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),_=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),b=o.getParameter(o.MAX_SAMPLES),T=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:b,samples:T}}function Rx(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Ki,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,m=d.clipIntersection,x=d.clipShadows,g=o.get(d);if(!i||p===null||p.length===0||s&&!x)s?h(null):l();else{const M=s?0:n,_=M*4;let y=g.clippingState||null;c.value=y,y=h(p,f,_,u);for(let b=0;b!==_;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){const m=d!==null?d.length:0;let x=null;if(m!==0){if(x=c.value,p!==!0||x===null){const g=u+m*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<g)&&(x=new Float32Array(g));for(let _=0,y=u;_!==m;++_,y+=4)r.copy(d[_]).applyMatrix4(M,a),r.normal.toArray(x,y),x[y+3]=r.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}const js=4,Cx=6,Px=20,Lx=256,So=new hh,_f=new Lt;let Sl=null,bl=0,wl=0,El=!1;const Ix=new R,ls=new R;class Mf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:a=Ix}=s;Sl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Sl,bl,wl),this._renderer.xr.enabled=El,t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===so?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:pi,format:Dn,colorSpace:va,depthBuffer:!1},i=yf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yf(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Dx(s)),this._blurMaterial=Nx(s,t,e),this._ggxMaterial=Ux(s,t,e)}return i}_compileMaterial(t){const e=new ie(new Ce,t);this._renderer.compile(e,So)}_sceneToCubeUV(t,e,n,i,s){const c=new bn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(_f),d.toneMapping=hi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ie(new ae,new wn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));const m=this._backgroundBox,x=m.material;let g=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,g=!0):(x.color.copy(_f),g=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));const b=this._cubeSize;Ys(i,y*b,_>2?b:0,b,b),d.setRenderTarget(i),g&&d.render(m,c),d.render(t,c)}d.toneMapping=u,d.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ys||t.mapping===so;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());const s=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Ys(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,So)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[n];a.material=r;const c=r.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),f=l*1.25,u=d*f,{_lodMax:p}=this,m=this._sizeLods[n],x=3*m*(n>p-js?n-p+js:0),g=4*(this._cubeSize-m);c.envMap.value=t.texture,c.roughness.value=u,c.mipInt.value=p-e,Ys(s,x,g,3*m,2*m),i.setRenderTarget(s),i.render(a,So),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=p-n,Ys(t,x,g,3*m,2*m),i.setRenderTarget(t),i.render(a,So)}_blur(t,e,n,i){const s=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,r),this._blurPass(s,t,n,n,r)}_blurPass(t,e,n,i,s){const r=this._renderer,a=this._blurMaterial,c=this._lodMeshes[i];c.material=a;const l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;const h=this._sizeLods[i],d=3*h*(i>this._lodMax-js?i-this._lodMax+js:0),f=4*(this._cubeSize-h);Ys(e,d,f,3*h,2*h),r.setRenderTarget(e),r.render(c,So)}}function Dx(o){const t=[],e=[];let n=o;const i=o-js+1+Cx;for(let s=0;s<i;s++){const r=Math.pow(2,n);t.push(r);const a=1/(r-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,f=6,u=3,p=new Float32Array(u*f*d),m=new Float32Array(u*f*d);for(let g=0;g<d;g++){const M=g%3*2/3-1,_=g>2?0:-1,y=[M,_,0,M+2/3,_,0,M+2/3,_+1,0,M,_,0,M+2/3,_+1,0,M,_+1,0];p.set(y,u*f*g);for(let b=0;b<f;b++){const T=h[b*2]*2-1,A=h[b*2+1]*2-1;g===0?ls.set(1,A,T):g===1?ls.set(-T,1,-A):g===2?ls.set(-T,A,1):g===3?ls.set(-1,A,-T):g===4?ls.set(-T,-1,A):ls.set(T,A,-1),ls.toArray(m,(g*f+b)*u)}}const x=new Ce;x.setAttribute("position",new Ue(p,u)),x.setAttribute("outputDirection",new Ue(m,u)),e.push(new ie(x,null)),n>js&&n--}return{lodMeshes:e,sizeLods:t}}function yf(o,t,e){const n=new Qn(o,t,e);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ys(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Ux(o,t,e){return new Tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Lx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Nx(o,t,e){return new Tn({name:"SphericalGaussianBlur",defines:{SAMPLES:Px,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Sf(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function bf(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ba(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class xu extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new au(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ci});s.uniforms.tEquirect.value=e;const r=new ie(i,s),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=mn),new O0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}function Fx(o){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?r(f):s(f)}function s(f){if(f&&f.isTexture){const u=f.mapping;if(u===Za||u===Ka)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new xu(p.height);return m.fromEquirectangularTexture(o,f),t.set(f,m),f.addEventListener("dispose",l),a(m.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture){const u=f.mapping,p=u===Za||u===Ka,m=u===ys||u===so;if(p||m){let x=e.get(f);const g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Mf(o)),x=p?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{const M=f.image;return p&&M&&M.height>0||m&&M&&c(M)?(n===null&&(n=new Mf(o)),x=p?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function a(f,u){return u===Za?f.mapping=ys:u===Ka&&(f.mapping=so),f}function c(f){let u=0;const p=6;for(let m=0;m<p;m++)f[m]!==void 0&&u++;return u===p}function l(f){const u=f.target;u.removeEventListener("dispose",l);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function kx(o){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=o.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&eo("WebGLRenderer: "+n+" extension not supported."),i}}}function Ox(o,t,e,n){const i={},s=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",r),delete i[f.id];const u=s.get(f);u&&(t.remove(u),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const u in f)t.update(f[u],o.ARRAY_BUFFER)}function l(d){const f=[],u=d.index,p=d.attributes.position;let m=0;if(p===void 0)return;if(u!==null){const M=u.array;m=u.version;for(let _=0,y=M.length;_<y;_+=3){const b=M[_+0],T=M[_+1],A=M[_+2];f.push(b,T,T,A,A,b)}}else{const M=p.array;m=p.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const b=_+0,T=_+1,A=_+2;f.push(b,T,T,A,A,b)}}const x=new(p.count>=65535?iu:nu)(f,1);x.version=m;const g=s.get(d);g&&t.remove(g),s.set(d,x)}function h(d){const f=s.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function zx(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function c(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function l(d,f,u){u!==0&&(o.drawElementsInstanced(n,f,s,d*r,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,u);let m=0;for(let x=0;x<u;x++)m+=f[x];e.update(m,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Bx(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:Me("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Vx(o,t,e){const n=new WeakMap,i=new We;function s(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;u===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*b*4*d),A=new tu(T,y,b,d);A.type=In,A.needsUpdate=!0;const v=_*4;for(let S=0;S<d;S++){const L=x[S],U=g[S],O=M[S],F=y*b*4*S;for(let B=0;B<L.count;B++){const Z=B*v;u===!0&&(i.fromBufferAttribute(L,B),T[F+Z+0]=i.x,T[F+Z+1]=i.y,T[F+Z+2]=i.z,T[F+Z+3]=0),p===!0&&(i.fromBufferAttribute(U,B),T[F+Z+4]=i.x,T[F+Z+5]=i.y,T[F+Z+6]=i.z,T[F+Z+7]=0),m===!0&&(i.fromBufferAttribute(O,B),T[F+Z+8]=i.x,T[F+Z+9]=i.y,T[F+Z+10]=i.z,T[F+Z+11]=O.itemSize===4?i.w:1)}}f={count:d,texture:A,size:new Yt(y,b)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];const p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(o,"morphTargetBaseInfluence",p),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",f.size)}return{update:s}}function Gx(o,t,e,n,i){let s=new WeakMap;function r(l){const h=i.render.frame,d=l.geometry,f=t.get(l,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function a(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const Hx={[zd]:"LINEAR_TONE_MAPPING",[Bd]:"REINHARD_TONE_MAPPING",[Vd]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[Hd]:"AGX_TONE_MAPPING",[Wd]:"NEUTRAL_TONE_MAPPING",[Gd]:"CUSTOM_TONE_MAPPING"};function Wx(o,t,e,n,i,s){const r=new Qn(t,e,{type:o,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null;const l=new Ce;l.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new $t([0,2,0,0,2,0],2));const h=new L0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(l,h),f=new hh(-1,1,1,-1,0,1);let u=null,p=null,m=!1,x,g=null,M=[],_=!1;this.setSize=function(y,b){r.setSize(y,b),a!==null&&a.setSize(y,b),c!==null&&c.setSize(y,b);for(let T=0;T<M.length;T++){const A=M[T];A.setSize&&A.setSize(y,b)}},this.setEffects=function(y){M=y,_=M.length>0&&M[0].isRenderPass===!0;const b=r.width,T=r.height;M.length>0&&a===null&&(a=new Qn(b,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(b,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const v=M[A];v.setSize&&v.setSize(b,T)}},this.begin=function(y,b){if(m||y.toneMapping===hi&&M.length===0)return!1;if(g=b,b!==null){const T=b.width,A=b.height;(r.width!==T||r.height!==A)&&this.setSize(T,A)}return _===!1&&y.setRenderTarget(r),x=y.toneMapping,y.toneMapping=hi,!0},this.hasRenderPass=function(){return _},this.end=function(y,b){y.toneMapping=x,m=!0;let T=r,A=a;for(let v=0;v<M.length;v++){const w=M[v];w.enabled!==!1&&(w.render(y,A,T,b),w.needsSwap!==!1&&(T=A,A=A===a?c:a))}if(u!==y.outputColorSpace||p!==y.toneMapping){u=y.outputColorSpace,p=y.toneMapping,h.defines={},ve.getTransfer(u)===Pe&&(h.defines.SRGB_TRANSFER="");const v=Hx[p];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(g),y.render(d,f),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}const vu=new xn,Nc=new nr(1,1),_u=new tu,Mu=new l0,yu=new au,wf=[],Ef=[],Tf=new Float32Array(16),Af=new Float32Array(9),Rf=new Float32Array(4);function co(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=wf[i];if(s===void 0&&(s=new Float32Array(i),wf[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function sn(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function on(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function Va(o,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Xx(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function qx(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;o.uniform2fv(this.addr,t),on(e,t)}}function Yx(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;o.uniform3fv(this.addr,t),on(e,t)}}function $x(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;o.uniform4fv(this.addr,t),on(e,t)}}function Zx(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Rf.set(n),o.uniformMatrix2fv(this.addr,!1,Rf),on(e,n)}}function Kx(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Af.set(n),o.uniformMatrix3fv(this.addr,!1,Af),on(e,n)}}function Jx(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Tf.set(n),o.uniformMatrix4fv(this.addr,!1,Tf),on(e,n)}}function Qx(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function jx(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;o.uniform2iv(this.addr,t),on(e,t)}}function tv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;o.uniform3iv(this.addr,t),on(e,t)}}function ev(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;o.uniform4iv(this.addr,t),on(e,t)}}function nv(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function iv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;o.uniform2uiv(this.addr,t),on(e,t)}}function sv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;o.uniform3uiv(this.addr,t),on(e,t)}}function ov(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;o.uniform4uiv(this.addr,t),on(e,t)}}function rv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Nc.compareFunction=e.isReversedDepthBuffer()?jc:Qc,s=Nc):s=vu,e.setTexture2D(t||s,i)}function av(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mu,i)}function lv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||yu,i)}function cv(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_u,i)}function hv(o){switch(o){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return $x;case 35674:return Zx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return Qx;case 35667:case 35671:return jx;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function fv(o,t){o.uniform1fv(this.addr,t)}function dv(o,t){const e=co(t,this.size,2);o.uniform2fv(this.addr,e)}function uv(o,t){const e=co(t,this.size,3);o.uniform3fv(this.addr,e)}function pv(o,t){const e=co(t,this.size,4);o.uniform4fv(this.addr,e)}function mv(o,t){const e=co(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function gv(o,t){const e=co(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function xv(o,t){const e=co(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function vv(o,t){o.uniform1iv(this.addr,t)}function _v(o,t){o.uniform2iv(this.addr,t)}function Mv(o,t){o.uniform3iv(this.addr,t)}function yv(o,t){o.uniform4iv(this.addr,t)}function Sv(o,t){o.uniform1uiv(this.addr,t)}function bv(o,t){o.uniform2uiv(this.addr,t)}function wv(o,t){o.uniform3uiv(this.addr,t)}function Ev(o,t){o.uniform4uiv(this.addr,t)}function Tv(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));let r;this.type===o.SAMPLER_2D_SHADOW?r=Nc:r=vu;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||r,s[a])}function Av(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Mu,s[r])}function Rv(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||yu,s[r])}function Cv(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);sn(n,s)||(o.uniform1iv(this.addr,s),on(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||_u,s[r])}function Pv(o){switch(o){case 5126:return fv;case 35664:return dv;case 35665:return uv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return vv;case 35667:case 35671:return _v;case 35668:case 35672:return Mv;case 35669:case 35673:return yv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}class Lv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}}class Iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pv(e.type)}}class Dv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Tl=/(\w+)(\])?(\[|\.)?/g;function Cf(o,t){o.seq.push(t),o.map[t.id]=t}function Uv(o,t,e){const n=o.name,i=n.length;for(Tl.lastIndex=0;;){const s=Tl.exec(n),r=Tl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){Cf(e,l===void 0?new Lv(a,o,t):new Iv(a,o,t));break}else{let d=e.map[a];d===void 0&&(d=new Dv(a),Cf(e,d)),e=d}}}class aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=t.getActiveUniform(e,r),c=t.getUniformLocation(e,a.name);Uv(a,c,this)}const i=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Pf(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const Nv=37297;let Fv=0;function kv(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Lf=new Jt;function Ov(o){ve._getMatrix(Lf,ve.workingColorSpace,o);const t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(o)){case _a:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function If(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kv(o.getShaderSource(t),a)}else return s}function zv(o,t){const e=Ov(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Bv={[zd]:"Linear",[Bd]:"Reinhard",[Vd]:"Cineon",[Wc]:"ACESFilmic",[Hd]:"AgX",[Wd]:"Neutral",[Gd]:"Custom"};function Vv(o,t){const e=Bv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new R;function Gv(){ve.getLuminanceCoefficients(kr);const o=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Wv(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xv(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function ko(o){return o!==""}function Df(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uf(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(o){return o.replace(qv,$v)}const Yv=new Map;function $v(o,t){let e=re[t];if(e===void 0){const n=Yv.get(t);if(n!==void 0)e=re[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Fc(e)}const Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(o){return o.replace(Zv,Kv)}function Kv(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ff(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const Jv={[na]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function Qv(o){return Jv[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jv={[ys]:"ENVMAP_TYPE_CUBE",[so]:"ENVMAP_TYPE_CUBE",[Na]:"ENVMAP_TYPE_CUBE_UV"};function t_(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":jv[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const e_={[so]:"ENVMAP_MODE_REFRACTION"};function n_(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":e_[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const i_={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[wp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function s_(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":i_[o.combine]||"ENVMAP_BLENDING_NONE"}function o_(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function r_(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Qv(e),l=t_(e),h=n_(e),d=s_(e),f=o_(e),u=Hv(e),p=Wv(s),m=i.createProgram();let x,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),g.length>0&&(g+=`
`)):(x=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),g=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?re.tonemapping_pars_fragment:"",e.toneMapping!==hi?Vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),r=Fc(r),r=Df(r,e),r=Uf(r,e),a=Fc(a),a=Df(a,e),a=Uf(a,e),r=Nf(r),a=Nf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=M+x+r,y=M+g+a,b=Pf(i,i.VERTEX_SHADER,_),T=Pf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,T),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(L){if(o.debug.checkShaderErrors){const U=i.getProgramInfoLog(m)||"",O=i.getShaderInfoLog(b)||"",F=i.getShaderInfoLog(T)||"",B=U.trim(),Z=O.trim(),K=F.trim();let st=!0,tt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(st=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,m,b,T);else{const ot=If(i,b,"vertex"),lt=If(i,T,"fragment");Me("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+ot+`
`+lt)}else B!==""?qt("WebGLProgram: Program Info Log:",B):(Z===""||K==="")&&(tt=!1);tt&&(L.diagnostics={runnable:st,programLog:B,vertexShader:{log:Z,prefix:x},fragmentShader:{log:K,prefix:g}})}i.deleteShader(b),i.deleteShader(T),v=new aa(i,m),w=Xv(i,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(m,Nv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}let a_=0;class l_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new c_(t),e.set(t,n)),n}}class c_{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}}function h_(o){return o===Ss||o===ga||o===xa}function f_(o,t,e,n,i,s){const r=new nh,a=new l_,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer;let f=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,S,L,U,O){const F=L.fog,B=U.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,st=t.get(v.envMap||Z,K),tt=st&&st.mapping===Na?st.image.height:null,ot=u[v.type];v.precision!==null&&(f=n.getMaxPrecision(v.precision),f!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,nt=lt!==void 0?lt.length:0;let D=0;B.morphAttributes.position!==void 0&&(D=1),B.morphAttributes.normal!==void 0&&(D=2),B.morphAttributes.color!==void 0&&(D=3);let G,k,V,P;if(ot){const ke=li[ot];G=ke.vertexShader,k=ke.fragmentShader}else{G=v.vertexShader,k=v.fragmentShader;const ke=a.getVertexShaderStage(v),Te=a.getFragmentShaderStage(v);a.update(v,ke,Te),V=ke.id,P=Te.id}const I=o.getRenderTarget(),z=o.state.buffers.depth.getReversed(),Y=U.isInstancedMesh===!0,$=U.isBatchedMesh===!0,ft=!!v.map,ut=!!v.matcap,mt=!!st,St=!!v.aoMap,Ft=!!v.lightMap,Gt=!!v.bumpMap&&v.wireframe===!1,ne=!!v.normalMap,Ee=!!v.displacementMap,Be=!!v.emissiveMap,Se=!!v.metalnessMap,Ne=!!v.roughnessMap,H=v.anisotropy>0,Xe=v.clearcoat>0,se=v.dispersion>0,N=v.retroreflectivity>0,E=v.iridescence>0,q=v.sheen>0,j=v.transmission>0,rt=H&&!!v.anisotropyMap,gt=Xe&&!!v.clearcoatMap,xt=Xe&&!!v.clearcoatNormalMap,at=Xe&&!!v.clearcoatRoughnessMap,ht=E&&!!v.iridescenceMap,vt=E&&!!v.iridescenceThicknessMap,zt=q&&!!v.sheenColorMap,bt=q&&!!v.sheenRoughnessMap,_t=!!v.specularMap,Bt=!!v.specularColorMap,Wt=!!v.specularIntensityMap,jt=j&&!!v.transmissionMap,X=j&&!!v.thicknessMap,Mt=!!v.gradientMap,ct=!!v.alphaMap,yt=v.alphaTest>0,At=!!v.alphaHash,dt=!!v.extensions;let Vt=hi;v.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Vt=o.toneMapping);const kt={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:k,defines:v.defines,customVertexShaderID:V,customFragmentShaderID:P,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:$,batchingColor:$&&U._colorsTexture!==null,instancing:Y,instancingColor:Y&&U.instanceColor!==null,instancingMorph:Y&&U.morphTexture!==null,outputColorSpace:I===null?o.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ft,matcap:ut,envMap:mt,envMapMode:mt&&st.mapping,envMapCubeUVHeight:tt,aoMap:St,lightMap:Ft,bumpMap:Gt,normalMap:ne,displacementMap:Ee,emissiveMap:Be,normalMapObjectSpace:ne&&v.normalMapType===Cp,normalMapTangentSpace:ne&&v.normalMapType===Dc,packedNormalMap:ne&&v.normalMapType===Dc&&h_(v.normalMap.format),metalnessMap:Se,roughnessMap:Ne,anisotropy:H,anisotropyMap:rt,clearcoat:Xe,clearcoatMap:gt,clearcoatNormalMap:xt,clearcoatRoughnessMap:at,dispersion:se,retroreflection:N,iridescence:E,iridescenceMap:ht,iridescenceThicknessMap:vt,sheen:q,sheenColorMap:zt,sheenRoughnessMap:bt,specularMap:_t,specularColorMap:Bt,specularIntensityMap:Wt,transmission:j,transmissionMap:jt,thicknessMap:X,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===Go&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:yt,alphaHash:At,combine:v.combine,mapUv:ft&&p(v.map.channel),aoMapUv:St&&p(v.aoMap.channel),lightMapUv:Ft&&p(v.lightMap.channel),bumpMapUv:Gt&&p(v.bumpMap.channel),normalMapUv:ne&&p(v.normalMap.channel),displacementMapUv:Ee&&p(v.displacementMap.channel),emissiveMapUv:Be&&p(v.emissiveMap.channel),metalnessMapUv:Se&&p(v.metalnessMap.channel),roughnessMapUv:Ne&&p(v.roughnessMap.channel),anisotropyMapUv:rt&&p(v.anisotropyMap.channel),clearcoatMapUv:gt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:xt&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:bt&&p(v.sheenRoughnessMap.channel),specularMapUv:_t&&p(v.specularMap.channel),specularColorMapUv:Bt&&p(v.specularColorMap.channel),specularIntensityMapUv:Wt&&p(v.specularIntensityMap.channel),transmissionMapUv:jt&&p(v.transmissionMap.channel),thicknessMapUv:X&&p(v.thicknessMap.channel),alphaMapUv:ct&&p(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||H),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(ft||ct),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&ne===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:z,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:D,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:o.shadowMap.enabled&&S.length>0,shadowMapType:o.shadowMap.type,toneMapping:Vt,decodeVideoTexture:ft&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Pe,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&ve.getTransfer(v.emissiveMap.colorSpace)===Pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===En,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:dt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&v.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function x(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const S in v.defines)w.push(S),w.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(g(w,v),M(w,v),w.push(o.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function M(v,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function _(v){const w=u[v.type];let S;if(w){const L=li[w];S=R0.clone(L.uniforms)}else S=v.uniforms;return S}function y(v,w){let S=h.get(w);return S!==void 0?++S.usedTimes:(S=new r_(o,w,v,i),l.push(S),h.set(w,S)),S}function b(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:A}}function d_(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,c){o.get(r)[a]=c}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function u_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function kf(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Of(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,m,x,g){let M=o[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:p,materialVariant:r(f),groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},o[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=p,M.materialVariant=r(f),M.groupOrder=m,M.renderOrder=f.renderOrder,M.z=x,M.group=g),t++,M}function c(f,u,p,m,x,g,M){M.reversedDepth===!0&&(x=-x);const _=a(f,u,p,m,x,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):e.push(_)}function l(f,u,p,m,x,g){const M=a(f,u,p,m,x,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||u_),n.length>1&&n.sort(u||kf),i.length>1&&i.sort(u||kf)}function d(){for(let f=t,u=o.length;f<u;f++){const p=o[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:d,sort:h}}function p_(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new Of,o.set(n,[r])):i>=s.length?(r=new Of,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function m_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Lt};break;case"SpotLight":e={position:new R,direction:new R,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new R,halfWidth:new R,halfHeight:new R};break}return o[t.id]=e,e}}}function g_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let x_=0;function v_(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function __(o){const t=new m_,e=g_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const i=new R,s=new Kt,r=new Kt;function a(l){let h=0,d=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,p=0,m=0,x=0,g=0,M=0,_=0,y=0,b=0,T=0,A=0,v=0,w=0,S=0;l.sort(v_);for(let U=0,O=l.length;U<O;U++){const F=l[U],B=F.color,Z=F.intensity,K=F.distance;let st=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ss?st=F.shadow.map.texture:st=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=B.r*Z,d+=B.g*Z,f+=B.b*Z;else if(F.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(F.sh.coefficients[tt],Z);S++}else if(F.isSunLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ot=F.shadow,lt=e.get(F);lt.shadowIntensity=ot.intensity,lt.shadowBias=ot.bias,lt.shadowNormalBias=ot.normalBias,lt.shadowRadius=ot.radius,lt.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[p]=lt,n.sunShadowMap[p]=st;const nt=ot.getViewportCount();for(let D=0;D<nt;D++)n.sunShadowMatrix[m+D]=ot.getMatrix(D),n.sunShadowCascade[m+D]=ot._cascadeData[D];m+=nt,p++}n.sun[u]=tt,u++}else if(F.isDirectionalLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ot=F.shadow,lt=e.get(F);lt.shadowIntensity=ot.intensity,lt.shadowBias=ot.bias,lt.shadowNormalBias=ot.normalBias,lt.shadowRadius=ot.radius,lt.shadowMapSize=ot.mapSize,n.directionalShadow[x]=lt,n.directionalShadowMap[x]=st,n.directionalShadowMatrix[x]=F.shadow.matrix,b++}n.directional[x]=tt,x++}else if(F.isSpotLight){const tt=t.get(F);tt.position.setFromMatrixPosition(F.matrixWorld),tt.color.copy(B).multiplyScalar(Z),tt.distance=K,tt.coneCos=Math.cos(F.angle),tt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),tt.decay=F.decay,n.spot[M]=tt;const ot=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,ot.updateMatrices(F),F.castShadow&&w++),n.spotLightMatrix[M]=ot.matrix,F.castShadow){const lt=e.get(F);lt.shadowIntensity=ot.intensity,lt.shadowBias=ot.bias,lt.shadowNormalBias=ot.normalBias,lt.shadowRadius=ot.radius,lt.shadowMapSize=ot.mapSize,n.spotShadow[M]=lt,n.spotShadowMap[M]=st,A++}M++}else if(F.isRectAreaLight){const tt=t.get(F);tt.color.copy(B).multiplyScalar(Z),tt.halfWidth.set(F.width*.5,0,0),tt.halfHeight.set(0,F.height*.5,0),n.rectArea[_]=tt,_++}else if(F.isPointLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),tt.distance=F.distance,tt.decay=F.decay,F.castShadow){const ot=F.shadow,lt=e.get(F);lt.shadowIntensity=ot.intensity,lt.shadowBias=ot.bias,lt.shadowNormalBias=ot.normalBias,lt.shadowRadius=ot.radius,lt.shadowMapSize=ot.mapSize,lt.shadowCameraNear=ot.camera.near,lt.shadowCameraFar=ot.camera.far,n.pointShadow[g]=lt,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=F.shadow.matrix,T++}n.point[g]=tt,g++}else if(F.isHemisphereLight){const tt=t.get(F);tt.skyColor.copy(F.color).multiplyScalar(Z),tt.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[y]=tt,y++}}_>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const L=n.hash;(L.sunLength!==u||L.directionalLength!==x||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==_||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==T||L.numSpotShadows!==A||L.numSpotMaps!==v||L.numLightProbes!==S)&&(n.sun.length=u,n.directional.length=x,n.spot.length=M,n.rectArea.length=_,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,L.sunLength=u,L.directionalLength=x,L.pointLength=g,L.spotLength=M,L.rectAreaLength=_,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=T,L.numSpotShadows=A,L.numSpotMaps=v,L.numLightProbes=S,n.version=x_++)}function c(l,h){let d=0,f=0,u=0,p=0,m=0,x=0;const g=h.matrixWorldInverse;for(let M=0,_=l.length;M<_;M++){const y=l[M];if(y.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),d++}else if(y.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),f++}else if(y.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),r.identity(),s.copy(y.matrixWorld),s.premultiply(g),r.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const b=n.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function zf(o){const t=new __(o),e=[],n=[],i=[];function s(f){d.camera=f,e.length=0,n.length=0,i.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function c(f){i.push(f)}function l(){t.setup(e)}function h(f){t.setupView(e,f)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:a,pushLightProbeGrid:c}}function M_(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new zf(o),t.set(i,[a])):s>=r.length?(a=new zf(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,b_=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],w_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Bf=new Kt,bo=new R,Al=new R;function E_(o,t,e){let n=new ah;const i=new Yt,s=new Yt,r=new We,a=new hu,c=new I0,l={},h=e.maxTextureSize,d={[Ms]:gn,[gn]:Ms,[En]:En},f=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:y_,fragmentShader:S_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new Ce;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new ie(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let g=this.type;this.render=function(T,A,v){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===Fd&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);const w=o.getRenderTarget(),S=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),U=o.state;U.setBlending(Ci),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=g!==this.type;O&&A.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=T.length;F<B;F++){const Z=T[F],K=Z.shadow;if(K===void 0){qt("WebGLShadowMap:",Z,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);const st=K.getFrameExtents();i.multiply(st),s.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,K.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,K.mapSize.y=s.y));const tt=o.state.buffers.depth.getReversed();if(K.camera._reversedDepth=tt,K.map===null||O===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Fo){if(Z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Qn(i.x,i.y,{format:Ss,type:pi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),K.map.texture.name=Z.name+".shadowMap",K.map.depthTexture=new nr(i.x,i.y,In),K.map.depthTexture.name=Z.name+".shadowMapDepth",K.map.depthTexture.format=Ui,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ln,K.map.depthTexture.magFilter=ln}else Z.isPointLight?(K.map=new xu(i.x),K.map.depthTexture=new T0(i.x,ui)):(K.map=new Qn(i.x,i.y),K.map.depthTexture=new nr(i.x,i.y,ui)),K.map.depthTexture.name=Z.name+".shadowMap",K.map.depthTexture.format=Ui,this.type===na?(K.map.depthTexture.compareFunction=tt?jc:Qc,K.map.depthTexture.minFilter=mn,K.map.depthTexture.magFilter=mn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ln,K.map.depthTexture.magFilter=ln);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==i.x||K.map.height!==i.y)&&K.map.setSize(i.x,i.y);const ot=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Z.isPointLight!==!0&&K.updateMatrices(Z,v);for(let lt=0;lt<ot;lt++){const nt=K.getCamera(lt);if(Z.isPointLight){const D=K.camera,G=K.matrix,k=Z.distance||D.far;k!==D.far&&(D.far=k,D.updateProjectionMatrix()),bo.setFromMatrixPosition(Z.matrixWorld),D.position.copy(bo),Al.copy(D.position),Al.add(b_[lt]),D.up.copy(w_[lt]),D.lookAt(Al),D.updateMatrixWorld(),G.makeTranslation(-bo.x,-bo.y,-bo.z),Bf.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Bf,D.coordinateSystem,D.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)o.setRenderTarget(K.map,lt),o.clear();else{lt===0&&(o.setRenderTarget(K.map),o.clear());const D=K.getViewport(lt);r.set(s.x*D.x,s.y*D.y,s.x*D.z,s.y*D.w),U.viewport(r)}n=K.getFrustum(lt),y(A,v,nt,Z,this.type)}K.isPointLightShadow!==!0&&this.type===Fo&&M(K,v),K.needsUpdate=!1}g=this.type,x.needsUpdate=!1,o.setRenderTarget(w,S,L)};function M(T,A){const v=t.update(m);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qn(i.x,i.y,{format:Ss,type:pi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,o.setRenderTarget(T.mapPass),o.clear(),o.renderBufferDirect(A,null,v,f,m,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,o.setRenderTarget(T.map),o.clear(),o.renderBufferDirect(A,null,v,u,m,null)}function _(T,A,v,w){let S=null;const L=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=v.isPointLight===!0?c:a,o.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,O=A.uuid;let F=l[U];F===void 0&&(F={},l[U]=F);let B=F[O];B===void 0&&(B=S.clone(),F[O]=B,A.addEventListener("dispose",b)),S=B}if(S.visible=A.visible,S.wireframe=A.wireframe,w===Fo?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=o.properties.get(S);U.light=v}return S}function y(T,A,v,w,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Fo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);const O=t.update(T),F=T.material;if(Array.isArray(F)){const B=O.groups;for(let Z=0,K=B.length;Z<K;Z++){const st=B[Z],tt=F[st.materialIndex];if(tt&&tt.visible){const ot=_(T,tt,w,S);T.onBeforeShadow(o,T,A,v,O,ot,st),o.renderBufferDirect(v,null,O,ot,T,st),T.onAfterShadow(o,T,A,v,O,ot,st)}}}else if(F.visible){const B=_(T,F,w,S);T.onBeforeShadow(o,T,A,v,O,B,null),o.renderBufferDirect(v,null,O,B,T,null),T.onAfterShadow(o,T,A,v,O,B,null)}}const U=T.children;for(let O=0,F=U.length;O<F;O++)y(U[O],A,v,w,S)}function b(T){T.target.removeEventListener("dispose",b);for(const v in l){const w=l[v],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function T_(o,t){function e(){let X=!1;const Mt=new We;let ct=null;const yt=new We(0,0,0,0);return{setMask:function(At){ct!==At&&!X&&(o.colorMask(At,At,At,At),ct=At)},setLocked:function(At){X=At},setClear:function(At,dt,Vt,kt,ke){ke===!0&&(At*=kt,dt*=kt,Vt*=kt),Mt.set(At,dt,Vt,kt),yt.equals(Mt)===!1&&(o.clearColor(At,dt,Vt,kt),yt.copy(Mt))},reset:function(){X=!1,ct=null,yt.set(-1,0,0,0)}}}function n(){let X=!1,Mt=!1,ct=null,yt=null,At=null;return{setReversed:function(dt){if(Mt!==dt){const Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Mt=dt;const kt=At;At=null,this.setClear(kt)}},getReversed:function(){return Mt},setTest:function(dt){dt?I(o.DEPTH_TEST):z(o.DEPTH_TEST)},setMask:function(dt){ct!==dt&&!X&&(o.depthMask(dt),ct=dt)},setFunc:function(dt){if(Mt&&(dt=Bp[dt]),yt!==dt){switch(dt){case $l:o.depthFunc(o.NEVER);break;case Zl:o.depthFunc(o.ALWAYS);break;case Kl:o.depthFunc(o.LESS);break;case Jo:o.depthFunc(o.LEQUAL);break;case Jl:o.depthFunc(o.EQUAL);break;case Ql:o.depthFunc(o.GEQUAL);break;case jl:o.depthFunc(o.GREATER);break;case tc:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=dt}},setLocked:function(dt){X=dt},setClear:function(dt){At!==dt&&(At=dt,Mt&&(dt=1-dt),o.clearDepth(dt))},reset:function(){X=!1,ct=null,yt=null,At=null,Mt=!1}}}function i(){let X=!1,Mt=null,ct=null,yt=null,At=null,dt=null,Vt=null,kt=null,ke=null;return{setTest:function(Te){X||(Te?I(o.STENCIL_TEST):z(o.STENCIL_TEST))},setMask:function(Te){Mt!==Te&&!X&&(o.stencilMask(Te),Mt=Te)},setFunc:function(Te,Gn,ei){(ct!==Te||yt!==Gn||At!==ei)&&(o.stencilFunc(Te,Gn,ei),ct=Te,yt=Gn,At=ei)},setOp:function(Te,Gn,ei){(dt!==Te||Vt!==Gn||kt!==ei)&&(o.stencilOp(Te,Gn,ei),dt=Te,Vt=Gn,kt=ei)},setLocked:function(Te){X=Te},setClear:function(Te){ke!==Te&&(o.clearStencil(Te),ke=Te)},reset:function(){X=!1,Mt=null,ct=null,yt=null,At=null,dt=null,Vt=null,kt=null,ke=null}}}const s=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],m=null,x=!1,g=null,M=null,_=null,y=null,b=null,T=null,A=null,v=new Lt(0,0,0),w=0,S=!1,L=null,U=null,O=null,F=null,B=null;const Z=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,st=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(tt)[1]),K=st>=1):tt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),K=st>=2);let ot=null,lt={};const nt=o.getParameter(o.SCISSOR_BOX),D=o.getParameter(o.VIEWPORT),G=new We().fromArray(nt),k=new We().fromArray(D);function V(X,Mt,ct,yt){const At=new Uint8Array(4),dt=o.createTexture();o.bindTexture(X,dt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Vt=0;Vt<ct;Vt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Mt,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(Mt+Vt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return dt}const P={};P[o.TEXTURE_2D]=V(o.TEXTURE_2D,o.TEXTURE_2D,1),P[o.TEXTURE_CUBE_MAP]=V(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[o.TEXTURE_2D_ARRAY]=V(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),P[o.TEXTURE_3D]=V(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),I(o.DEPTH_TEST),r.setFunc(Jo),Gt(!1),ne(Nh),I(o.CULL_FACE),St(Ci);function I(X){h[X]!==!0&&(o.enable(X),h[X]=!0)}function z(X){h[X]!==!1&&(o.disable(X),h[X]=!1)}function Y(X,Mt){return f[X]!==Mt?(o.bindFramebuffer(X,Mt),f[X]=Mt,X===o.DRAW_FRAMEBUFFER&&(f[o.FRAMEBUFFER]=Mt),X===o.FRAMEBUFFER&&(f[o.DRAW_FRAMEBUFFER]=Mt),!0):!1}function $(X,Mt){let ct=p,yt=!1;if(X){ct=u.get(Mt),ct===void 0&&(ct=[],u.set(Mt,ct));const At=X.textures;if(ct.length!==At.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let dt=0,Vt=At.length;dt<Vt;dt++)ct[dt]=o.COLOR_ATTACHMENT0+dt;ct.length=At.length,yt=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,yt=!0);yt&&o.drawBuffers(ct)}function ft(X){return m!==X?(o.useProgram(X),m=X,!0):!1}const ut={[Qs]:o.FUNC_ADD,[ap]:o.FUNC_SUBTRACT,[lp]:o.FUNC_REVERSE_SUBTRACT};ut[cp]=o.MIN,ut[hp]=o.MAX;const mt={[fp]:o.ZERO,[dp]:o.ONE,[up]:o.SRC_COLOR,[kd]:o.SRC_ALPHA,[_p]:o.SRC_ALPHA_SATURATE,[xp]:o.DST_COLOR,[mp]:o.DST_ALPHA,[pp]:o.ONE_MINUS_SRC_COLOR,[Od]:o.ONE_MINUS_SRC_ALPHA,[vp]:o.ONE_MINUS_DST_COLOR,[gp]:o.ONE_MINUS_DST_ALPHA,[Mp]:o.CONSTANT_COLOR,[yp]:o.ONE_MINUS_CONSTANT_COLOR,[Sp]:o.CONSTANT_ALPHA,[bp]:o.ONE_MINUS_CONSTANT_ALPHA};function St(X,Mt,ct,yt,At,dt,Vt,kt,ke,Te){if(X===Ci){x===!0&&(z(o.BLEND),x=!1);return}if(x===!1&&(I(o.BLEND),x=!0),X!==rp){if(X!==g||Te!==S){if((M!==Qs||b!==Qs)&&(o.blendEquation(o.FUNC_ADD),M=Qs,b=Qs),Te)switch(X){case Go:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case di:o.blendFunc(o.ONE,o.ONE);break;case Fh:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case kh:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Me("WebGLState: Invalid blending: ",X);break}else switch(X){case Go:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case di:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Fh:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",X);break}_=null,y=null,T=null,A=null,v.set(0,0,0),w=0,g=X,S=Te}return}At=At||Mt,dt=dt||ct,Vt=Vt||yt,(Mt!==M||At!==b)&&(o.blendEquationSeparate(ut[Mt],ut[At]),M=Mt,b=At),(ct!==_||yt!==y||dt!==T||Vt!==A)&&(o.blendFuncSeparate(mt[ct],mt[yt],mt[dt],mt[Vt]),_=ct,y=yt,T=dt,A=Vt),(kt.equals(v)===!1||ke!==w)&&(o.blendColor(kt.r,kt.g,kt.b,ke),v.copy(kt),w=ke),g=X,S=!1}function Ft(X,Mt){X.side===En?z(o.CULL_FACE):I(o.CULL_FACE);let ct=X.side===gn;Mt&&(ct=!ct),Gt(ct),X.blending===Go&&X.transparent===!1?St(Ci):St(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),s.setMask(X.colorWrite);const yt=X.stencilWrite;a.setTest(yt),yt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Be(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?I(o.SAMPLE_ALPHA_TO_COVERAGE):z(o.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(X){L!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),L=X)}function ne(X){X!==sp?(I(o.CULL_FACE),X!==U&&(X===Nh?o.cullFace(o.BACK):X===op?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):z(o.CULL_FACE),U=X}function Ee(X){X!==O&&(K&&o.lineWidth(X),O=X)}function Be(X,Mt,ct){X?(I(o.POLYGON_OFFSET_FILL),(F!==Mt||B!==ct)&&(F=Mt,B=ct,r.getReversed()&&(Mt=-Mt),o.polygonOffset(Mt,ct))):z(o.POLYGON_OFFSET_FILL)}function Se(X){X?I(o.SCISSOR_TEST):z(o.SCISSOR_TEST)}function Ne(X){X===void 0&&(X=o.TEXTURE0+Z-1),ot!==X&&(o.activeTexture(X),ot=X)}function H(X,Mt,ct){ct===void 0&&(ot===null?ct=o.TEXTURE0+Z-1:ct=ot);let yt=lt[ct];yt===void 0&&(yt={type:void 0,texture:void 0},lt[ct]=yt),(yt.type!==X||yt.texture!==Mt)&&(ot!==ct&&(o.activeTexture(ct),ot=ct),o.bindTexture(X,Mt||P[X]),yt.type=X,yt.texture=Mt)}function Xe(){const X=lt[ot];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function se(){try{o.compressedTexImage2D(...arguments)}catch(X){Me("WebGLState:",X)}}function N(){try{o.compressedTexImage3D(...arguments)}catch(X){Me("WebGLState:",X)}}function E(){try{o.texSubImage2D(...arguments)}catch(X){Me("WebGLState:",X)}}function q(){try{o.texSubImage3D(...arguments)}catch(X){Me("WebGLState:",X)}}function j(){try{o.compressedTexSubImage2D(...arguments)}catch(X){Me("WebGLState:",X)}}function rt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){Me("WebGLState:",X)}}function gt(){try{o.texStorage2D(...arguments)}catch(X){Me("WebGLState:",X)}}function xt(){try{o.texStorage3D(...arguments)}catch(X){Me("WebGLState:",X)}}function at(){try{o.texImage2D(...arguments)}catch(X){Me("WebGLState:",X)}}function ht(){try{o.texImage3D(...arguments)}catch(X){Me("WebGLState:",X)}}function vt(X){return d[X]!==void 0?d[X]:o.getParameter(X)}function zt(X,Mt){d[X]!==Mt&&(o.pixelStorei(X,Mt),d[X]=Mt)}function bt(X){G.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function _t(X){k.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),k.copy(X))}function Bt(X,Mt){let ct=l.get(Mt);ct===void 0&&(ct=new WeakMap,l.set(Mt,ct));let yt=ct.get(X);yt===void 0&&(yt=o.getUniformBlockIndex(Mt,X.name),ct.set(X,yt))}function Wt(X,Mt){const yt=l.get(Mt).get(X);c.get(Mt)!==yt&&(o.uniformBlockBinding(Mt,yt,X.__bindingPointIndex),c.set(Mt,yt))}function jt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),h={},d={},ot=null,lt={},f={},u=new WeakMap,p=[],m=null,x=!1,g=null,M=null,_=null,y=null,b=null,T=null,A=null,v=new Lt(0,0,0),w=0,S=!1,L=null,U=null,O=null,F=null,B=null,G.set(0,0,o.canvas.width,o.canvas.height),k.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:I,disable:z,bindFramebuffer:Y,drawBuffers:$,useProgram:ft,setBlending:St,setMaterial:Ft,setFlipSided:Gt,setCullFace:ne,setLineWidth:Ee,setPolygonOffset:Be,setScissorTest:Se,activeTexture:Ne,bindTexture:H,unbindTexture:Xe,compressedTexImage2D:se,compressedTexImage3D:N,texImage2D:at,texImage3D:ht,pixelStorei:zt,getParameter:vt,updateUBOMapping:Bt,uniformBlockBinding:Wt,texStorage2D:gt,texStorage3D:xt,texSubImage2D:E,texSubImage3D:q,compressedTexSubImage2D:j,compressedTexSubImage3D:rt,scissor:bt,viewport:_t,reset:jt}}function A_(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,h=new WeakMap,d=new Set;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return p?new OffscreenCanvas(N,E):Ma("canvas")}function x(N,E,q){let j=1;const rt=se(N);if((rt.width>q||rt.height>q)&&(j=q/Math.max(rt.width,rt.height)),j<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const gt=Math.floor(j*rt.width),xt=Math.floor(j*rt.height);f===void 0&&(f=m(gt,xt));const at=E?m(gt,xt):f;return at.width=gt,at.height=xt,at.getContext("2d").drawImage(N,0,0,gt,xt),qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+xt+")."),at}else return"data"in N&&qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function g(N){return N.generateMipmaps}function M(N){o.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(N,E,q,j,rt,gt=!1){if(N!==null){if(o[N]!==void 0)return o[N];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xt;j&&(xt=t.get("EXT_texture_norm16"),xt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===o.RED&&(q===o.FLOAT&&(at=o.R32F),q===o.HALF_FLOAT&&(at=o.R16F),q===o.UNSIGNED_BYTE&&(at=o.R8),q===o.UNSIGNED_SHORT&&xt&&(at=xt.R16_EXT),q===o.SHORT&&xt&&(at=xt.R16_SNORM_EXT)),E===o.RED_INTEGER&&(q===o.UNSIGNED_BYTE&&(at=o.R8UI),q===o.UNSIGNED_SHORT&&(at=o.R16UI),q===o.UNSIGNED_INT&&(at=o.R32UI),q===o.BYTE&&(at=o.R8I),q===o.SHORT&&(at=o.R16I),q===o.INT&&(at=o.R32I)),E===o.RG&&(q===o.FLOAT&&(at=o.RG32F),q===o.HALF_FLOAT&&(at=o.RG16F),q===o.UNSIGNED_BYTE&&(at=o.RG8),q===o.UNSIGNED_SHORT&&xt&&(at=xt.RG16_EXT),q===o.SHORT&&xt&&(at=xt.RG16_SNORM_EXT)),E===o.RG_INTEGER&&(q===o.UNSIGNED_BYTE&&(at=o.RG8UI),q===o.UNSIGNED_SHORT&&(at=o.RG16UI),q===o.UNSIGNED_INT&&(at=o.RG32UI),q===o.BYTE&&(at=o.RG8I),q===o.SHORT&&(at=o.RG16I),q===o.INT&&(at=o.RG32I)),E===o.RGB_INTEGER&&(q===o.UNSIGNED_BYTE&&(at=o.RGB8UI),q===o.UNSIGNED_SHORT&&(at=o.RGB16UI),q===o.UNSIGNED_INT&&(at=o.RGB32UI),q===o.BYTE&&(at=o.RGB8I),q===o.SHORT&&(at=o.RGB16I),q===o.INT&&(at=o.RGB32I)),E===o.RGBA_INTEGER&&(q===o.UNSIGNED_BYTE&&(at=o.RGBA8UI),q===o.UNSIGNED_SHORT&&(at=o.RGBA16UI),q===o.UNSIGNED_INT&&(at=o.RGBA32UI),q===o.BYTE&&(at=o.RGBA8I),q===o.SHORT&&(at=o.RGBA16I),q===o.INT&&(at=o.RGBA32I)),E===o.RGB&&(q===o.UNSIGNED_SHORT&&xt&&(at=xt.RGB16_EXT),q===o.SHORT&&xt&&(at=xt.RGB16_SNORM_EXT),q===o.UNSIGNED_INT_5_9_9_9_REV&&(at=o.RGB9_E5),q===o.UNSIGNED_INT_10F_11F_11F_REV&&(at=o.R11F_G11F_B10F)),E===o.RGBA){const ht=gt?_a:ve.getTransfer(rt);q===o.FLOAT&&(at=o.RGBA32F),q===o.HALF_FLOAT&&(at=o.RGBA16F),q===o.UNSIGNED_BYTE&&(at=ht===Pe?o.SRGB8_ALPHA8:o.RGBA8),q===o.UNSIGNED_SHORT&&xt&&(at=xt.RGBA16_EXT),q===o.SHORT&&xt&&(at=xt.RGBA16_SNORM_EXT),q===o.UNSIGNED_SHORT_4_4_4_4&&(at=o.RGBA4),q===o.UNSIGNED_SHORT_5_5_5_1&&(at=o.RGB5_A1)}return(at===o.R16F||at===o.R32F||at===o.RG16F||at===o.RG32F||at===o.RGBA16F||at===o.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(N,E){let q;return N?E===null||E===ui||E===jo?q=o.DEPTH24_STENCIL8:E===In?q=o.DEPTH32F_STENCIL8:E===Qo&&(q=o.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ui||E===jo?q=o.DEPTH_COMPONENT24:E===In?q=o.DEPTH_COMPONENT32F:E===Qo&&(q=o.DEPTH_COMPONENT16),q}function T(N,E){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==ln&&N.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function A(N){const E=N.target;E.removeEventListener("dispose",A),w(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function v(N){const E=N.target;E.removeEventListener("dispose",v),L(E)}function w(N){const E=n.get(N);if(E.__webglInit===void 0)return;const q=N.source,j=u.get(q);if(j){const rt=j[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(N),Object.keys(j).length===0&&u.delete(q)}n.remove(N)}function S(N){const E=n.get(N);o.deleteTexture(E.__webglTexture);const q=N.source,j=u.get(q);delete j[E.__cacheKey],r.memory.textures--}function L(N){const E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let rt=0;rt<E.__webglFramebuffer[j].length;rt++)o.deleteFramebuffer(E.__webglFramebuffer[j][rt]);else o.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)o.deleteFramebuffer(E.__webglFramebuffer[j]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=N.textures;for(let j=0,rt=q.length;j<rt;j++){const gt=n.get(q[j]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(q[j])}n.remove(N)}let U=0;function O(){U=0}function F(){return U}function B(N){U=N}function Z(){const N=U;return N>=i.maxTextures&&qt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,N}function K(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function st(N,E){const q=n.get(N);if(N.isVideoTexture&&H(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){const j=N.image;if(j===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{z(q,N,E);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,q.__webglTexture,o.TEXTURE0+E)}function tt(N,E){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){z(q,N,E);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(o.TEXTURE_2D_ARRAY,q.__webglTexture,o.TEXTURE0+E)}function ot(N,E){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){z(q,N,E);return}e.bindTexture(o.TEXTURE_3D,q.__webglTexture,o.TEXTURE0+E)}function lt(N,E){const q=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&q.__version!==N.version){Y(q,N,E);return}e.bindTexture(o.TEXTURE_CUBE_MAP,q.__webglTexture,o.TEXTURE0+E)}const nt={[ec]:o.REPEAT,[Ai]:o.CLAMP_TO_EDGE,[nc]:o.MIRRORED_REPEAT},D={[ln]:o.NEAREST,[Tp]:o.NEAREST_MIPMAP_NEAREST,[hr]:o.NEAREST_MIPMAP_LINEAR,[mn]:o.LINEAR,[Ja]:o.LINEAR_MIPMAP_NEAREST,[ps]:o.LINEAR_MIPMAP_LINEAR},G={[Lp]:o.NEVER,[Fp]:o.ALWAYS,[Ip]:o.LESS,[Qc]:o.LEQUAL,[Dp]:o.EQUAL,[jc]:o.GEQUAL,[Up]:o.GREATER,[Np]:o.NOTEQUAL};function k(N,E){if(E.type===In&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===Ja||E.magFilter===hr||E.magFilter===ps||E.minFilter===mn||E.minFilter===Ja||E.minFilter===hr||E.minFilter===ps)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,nt[E.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,nt[E.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,nt[E.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,D[E.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,D[E.minFilter]),E.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,G[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==hr&&E.minFilter!==ps||E.type===In&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");o.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function V(N,E){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",A));const j=E.source;let rt=u.get(j);rt===void 0&&(rt={},u.set(j,rt));const gt=K(E);if(gt!==N.__cacheKey){rt[gt]===void 0&&(rt[gt]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,q=!0),rt[gt].usedTimes++;const xt=rt[N.__cacheKey];xt!==void 0&&(rt[N.__cacheKey].usedTimes--,xt.usedTimes===0&&S(E)),N.__cacheKey=gt,N.__webglTexture=rt[gt].texture}return q}function P(N,E,q){return Math.floor(Math.floor(N/q)/E)}function I(N,E,q,j){const gt=N.updateRanges;if(gt.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,q,j,E.data);else{gt.sort((zt,bt)=>zt.start-bt.start);let xt=0;for(let zt=1;zt<gt.length;zt++){const bt=gt[xt],_t=gt[zt],Bt=bt.start+bt.count,Wt=P(_t.start,E.width,4),jt=P(bt.start,E.width,4);_t.start<=Bt+1&&Wt===jt&&P(_t.start+_t.count-1,E.width,4)===Wt?bt.count=Math.max(bt.count,_t.start+_t.count-bt.start):(++xt,gt[xt]=_t)}gt.length=xt+1;const at=e.getParameter(o.UNPACK_ROW_LENGTH),ht=e.getParameter(o.UNPACK_SKIP_PIXELS),vt=e.getParameter(o.UNPACK_SKIP_ROWS);e.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let zt=0,bt=gt.length;zt<bt;zt++){const _t=gt[zt],Bt=Math.floor(_t.start/4),Wt=Math.ceil(_t.count/4),jt=Bt%E.width,X=Math.floor(Bt/E.width),Mt=Wt,ct=1;e.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(o.UNPACK_SKIP_ROWS,X),e.texSubImage2D(o.TEXTURE_2D,0,jt,X,Mt,ct,q,j,E.data)}N.clearUpdateRanges(),e.pixelStorei(o.UNPACK_ROW_LENGTH,at),e.pixelStorei(o.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(o.UNPACK_SKIP_ROWS,vt)}}function z(N,E,q){let j=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=o.TEXTURE_3D);const rt=V(N,E),gt=E.source;e.bindTexture(j,N.__webglTexture,o.TEXTURE0+q);const xt=n.get(gt);if(gt.version!==xt.__version||rt===!0){if(e.activeTexture(o.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ct=ve.getPrimaries(ve.workingColorSpace),yt=E.colorSpace===Ji?null:ve.getPrimaries(E.colorSpace),At=E.colorSpace===Ji||ct===yt?o.NONE:o.BROWSER_DEFAULT_WEBGL;e.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment);let ht=x(E.image,!1,i.maxTextureSize);ht=Xe(E,ht);const vt=s.convert(E.format,E.colorSpace),zt=s.convert(E.type);let bt=y(E.internalFormat,vt,zt,E.normalized,E.colorSpace,E.isVideoTexture);k(j,E);let _t;const Bt=E.mipmaps,Wt=E.isVideoTexture!==!0,jt=xt.__version===void 0||rt===!0,X=gt.dataReady,Mt=T(E,ht);if(E.isDepthTexture)bt=b(E.format===ms,E.type),jt&&(Wt?e.texStorage2D(o.TEXTURE_2D,1,bt,ht.width,ht.height):e.texImage2D(o.TEXTURE_2D,0,bt,ht.width,ht.height,0,vt,zt,null));else if(E.isDataTexture)if(Bt.length>0){Wt&&jt&&e.texStorage2D(o.TEXTURE_2D,Mt,bt,Bt[0].width,Bt[0].height);for(let ct=0,yt=Bt.length;ct<yt;ct++)_t=Bt[ct],Wt?X&&e.texSubImage2D(o.TEXTURE_2D,ct,0,0,_t.width,_t.height,vt,zt,_t.data):e.texImage2D(o.TEXTURE_2D,ct,bt,_t.width,_t.height,0,vt,zt,_t.data);E.generateMipmaps=!1}else Wt?(jt&&e.texStorage2D(o.TEXTURE_2D,Mt,bt,ht.width,ht.height),X&&I(E,ht,vt,zt)):e.texImage2D(o.TEXTURE_2D,0,bt,ht.width,ht.height,0,vt,zt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Wt&&jt&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Mt,bt,Bt[0].width,Bt[0].height,ht.depth);for(let ct=0,yt=Bt.length;ct<yt;ct++)if(_t=Bt[ct],E.format!==Dn)if(vt!==null)if(Wt){if(X)if(E.layerUpdates.size>0){const At=vf(_t.width,_t.height,E.format,E.type);for(const dt of E.layerUpdates){const Vt=_t.data.subarray(dt*At/_t.data.BYTES_PER_ELEMENT,(dt+1)*At/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,dt,_t.width,_t.height,1,vt,Vt)}}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,_t.width,_t.height,ht.depth,vt,_t.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,bt,_t.width,_t.height,ht.depth,0,_t.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?X&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,_t.width,_t.height,ht.depth,vt,zt,_t.data):e.texImage3D(o.TEXTURE_2D_ARRAY,ct,bt,_t.width,_t.height,ht.depth,0,vt,zt,_t.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Wt&&jt&&e.texStorage2D(o.TEXTURE_2D,Mt,bt,Bt[0].width,Bt[0].height);for(let ct=0,yt=Bt.length;ct<yt;ct++)_t=Bt[ct],E.format!==Dn?vt!==null?Wt?X&&e.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(o.TEXTURE_2D,ct,bt,_t.width,_t.height,0,_t.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?X&&e.texSubImage2D(o.TEXTURE_2D,ct,0,0,_t.width,_t.height,vt,zt,_t.data):e.texImage2D(o.TEXTURE_2D,ct,bt,_t.width,_t.height,0,vt,zt,_t.data)}else if(E.isDataArrayTexture)if(Wt){if(jt&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Mt,bt,ht.width,ht.height,ht.depth),X)if(E.layerUpdates.size>0){const ct=vf(ht.width,ht.height,E.format,E.type);for(const yt of E.layerUpdates){const At=ht.data.subarray(yt*ct/ht.data.BYTES_PER_ELEMENT,(yt+1)*ct/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,ht.width,ht.height,1,vt,zt,At)}E.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,vt,zt,ht.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,bt,ht.width,ht.height,ht.depth,0,vt,zt,ht.data);else if(E.isData3DTexture)Wt?(jt&&e.texStorage3D(o.TEXTURE_3D,Mt,bt,ht.width,ht.height,ht.depth),X&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,vt,zt,ht.data)):e.texImage3D(o.TEXTURE_3D,0,bt,ht.width,ht.height,ht.depth,0,vt,zt,ht.data);else if(E.isFramebufferTexture){if(jt)if(Wt)e.texStorage2D(o.TEXTURE_2D,Mt,bt,ht.width,ht.height);else{let ct=ht.width,yt=ht.height;for(let At=0;At<Mt;At++)e.texImage2D(o.TEXTURE_2D,At,bt,ct,yt,0,vt,zt,null),ct>>=1,yt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in o){const ct=o.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),ht.parentNode!==ct){ct.appendChild(ht),d.add(E),ct.onpaint=yt=>{const At=yt.changedElements;for(const dt of d)At.includes(dt.image)&&(dt.needsUpdate=!0)},ct.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,ht);else{const At=o.RGBA,dt=o.RGBA,Vt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,At,dt,Vt,ht)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Wt&&jt){const ct=se(Bt[0]);e.texStorage2D(o.TEXTURE_2D,Mt,bt,ct.width,ct.height)}for(let ct=0,yt=Bt.length;ct<yt;ct++)_t=Bt[ct],Wt?X&&e.texSubImage2D(o.TEXTURE_2D,ct,0,0,vt,zt,_t):e.texImage2D(o.TEXTURE_2D,ct,bt,vt,zt,_t);E.generateMipmaps=!1}else if(Wt){if(jt){const ct=se(ht);e.texStorage2D(o.TEXTURE_2D,Mt,bt,ct.width,ct.height)}X&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,vt,zt,ht)}else e.texImage2D(o.TEXTURE_2D,0,bt,vt,zt,ht);g(E)&&M(j),xt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Y(N,E,q){if(E.image.length!==6)return;const j=V(N,E),rt=E.source;e.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+q);const gt=n.get(rt);if(rt.version!==gt.__version||j===!0){e.activeTexture(o.TEXTURE0+q);const xt=ve.getPrimaries(ve.workingColorSpace),at=E.colorSpace===Ji?null:ve.getPrimaries(E.colorSpace),ht=E.colorSpace===Ji||xt===at?o.NONE:o.BROWSER_DEFAULT_WEBGL;e.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const vt=E.isCompressedTexture||E.image[0].isCompressedTexture,zt=E.image[0]&&E.image[0].isDataTexture,bt=[];for(let dt=0;dt<6;dt++)!vt&&!zt?bt[dt]=x(E.image[dt],!0,i.maxCubemapSize):bt[dt]=zt?E.image[dt].image:E.image[dt],bt[dt]=Xe(E,bt[dt]);const _t=bt[0],Bt=s.convert(E.format,E.colorSpace),Wt=s.convert(E.type),jt=y(E.internalFormat,Bt,Wt,E.normalized,E.colorSpace),X=E.isVideoTexture!==!0,Mt=gt.__version===void 0||j===!0,ct=rt.dataReady;let yt=T(E,_t);k(o.TEXTURE_CUBE_MAP,E);let At;if(vt){X&&Mt&&e.texStorage2D(o.TEXTURE_CUBE_MAP,yt,jt,_t.width,_t.height);for(let dt=0;dt<6;dt++){At=bt[dt].mipmaps;for(let Vt=0;Vt<At.length;Vt++){const kt=At[Vt];E.format!==Dn?Bt!==null?X?ct&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,kt.width,kt.height,Bt,kt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,jt,kt.width,kt.height,0,kt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?ct&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,0,0,kt.width,kt.height,Bt,Wt,kt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt,jt,kt.width,kt.height,0,Bt,Wt,kt.data)}}}else{if(At=E.mipmaps,X&&Mt){At.length>0&&yt++;const dt=se(bt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,yt,jt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(zt){X?ct&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,bt[dt].width,bt[dt].height,Bt,Wt,bt[dt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,jt,bt[dt].width,bt[dt].height,0,Bt,Wt,bt[dt].data);for(let Vt=0;Vt<At.length;Vt++){const ke=At[Vt].image[dt].image;X?ct&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,ke.width,ke.height,Bt,Wt,ke.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,jt,ke.width,ke.height,0,Bt,Wt,ke.data)}}else{X?ct&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Bt,Wt,bt[dt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,jt,Bt,Wt,bt[dt]);for(let Vt=0;Vt<At.length;Vt++){const kt=At[Vt];X?ct&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,0,0,Bt,Wt,kt.image[dt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Vt+1,jt,Bt,Wt,kt.image[dt])}}}g(E)&&M(o.TEXTURE_CUBE_MAP),gt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function $(N,E,q,j,rt,gt){const xt=s.convert(q.format,q.colorSpace),at=s.convert(q.type),ht=y(q.internalFormat,xt,at,q.normalized,q.colorSpace),vt=n.get(E),zt=n.get(q);if(zt.__renderTarget=E,!vt.__hasExternalTextures){const bt=Math.max(1,E.width>>gt),_t=Math.max(1,E.height>>gt);rt===o.TEXTURE_3D||rt===o.TEXTURE_2D_ARRAY?e.texImage3D(rt,gt,ht,bt,_t,E.depth,0,xt,at,null):e.texImage2D(rt,gt,ht,bt,_t,0,xt,at,null)}e.bindFramebuffer(o.FRAMEBUFFER,N),Ne(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,j,rt,zt.__webglTexture,0,Se(E)):(rt===o.TEXTURE_2D||rt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,j,rt,zt.__webglTexture,gt),e.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(N,E,q){if(o.bindRenderbuffer(o.RENDERBUFFER,N),E.depthBuffer){const j=E.depthTexture,rt=j&&j.isDepthTexture?j.type:null,gt=b(E.stencilBuffer,rt),xt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ne(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Se(E),gt,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,Se(E),gt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,gt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,N)}else{const j=E.textures;for(let rt=0;rt<j.length;rt++){const gt=j[rt],xt=s.convert(gt.format,gt.colorSpace),at=s.convert(gt.type),ht=y(gt.internalFormat,xt,at,gt.normalized,gt.colorSpace);Ne(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Se(E),ht,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,Se(E),ht,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ht,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ut(N,E,q){const j=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(o.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const rt=n.get(E.depthTexture);if(rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j){if(rt.__webglInit===void 0&&(rt.__webglInit=!0,E.depthTexture.addEventListener("dispose",A)),rt.__webglTexture===void 0){rt.__webglTexture=o.createTexture(),e.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture),k(o.TEXTURE_CUBE_MAP,E.depthTexture);const vt=s.convert(E.depthTexture.format),zt=s.convert(E.depthTexture.type);let bt;E.depthTexture.format===Ui?bt=o.DEPTH_COMPONENT24:E.depthTexture.format===ms&&(bt=o.DEPTH24_STENCIL8);for(let _t=0;_t<6;_t++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,bt,E.width,E.height,0,vt,zt,null)}}else st(E.depthTexture,0);const gt=rt.__webglTexture,xt=Se(E),at=j?o.TEXTURE_CUBE_MAP_POSITIVE_X+q:o.TEXTURE_2D,ht=E.depthTexture.format===ms?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ui)Ne(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,at,gt,0,xt):o.framebufferTexture2D(o.FRAMEBUFFER,ht,at,gt,0);else if(E.depthTexture.format===ms)Ne(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,at,gt,0,xt):o.framebufferTexture2D(o.FRAMEBUFFER,ht,at,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(N){const E=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const j=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",rt)};j.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=j}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let j=0;j<6;j++)ut(E.__webglFramebuffer[j],N,j);else{const j=N.texture.mipmaps;j&&j.length>0?ut(E.__webglFramebuffer[0],N,0):ut(E.__webglFramebuffer,N,0)}else if(q){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=o.createRenderbuffer(),ft(E.__webglDepthbuffer[j],N,!1);else{const rt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[j];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,rt,o.RENDERBUFFER,gt)}}else{const j=N.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),ft(E.__webglDepthbuffer,N,!1);else{const rt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,rt,o.RENDERBUFFER,gt)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function St(N,E,q){const j=n.get(N);E!==void 0&&$(j.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),q!==void 0&&mt(N)}function Ft(N){const E=N.texture,q=n.get(N),j=n.get(E);N.addEventListener("dispose",v);const rt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(j.__webglTexture===void 0&&(j.__webglTexture=o.createTexture()),j.__version=E.version,r.memory.textures++),gt){q.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[at]=[];for(let ht=0;ht<E.mipmaps.length;ht++)q.__webglFramebuffer[at][ht]=o.createFramebuffer()}else q.__webglFramebuffer[at]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)q.__webglFramebuffer[at]=o.createFramebuffer()}else q.__webglFramebuffer=o.createFramebuffer();if(xt)for(let at=0,ht=rt.length;at<ht;at++){const vt=n.get(rt[at]);vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture(),r.memory.textures++)}if(N.samples>0&&Ne(N)===!1){q.__webglMultisampledFramebuffer=o.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let at=0;at<rt.length;at++){const ht=rt[at];q.__webglColorRenderbuffer[at]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,q.__webglColorRenderbuffer[at]);const vt=s.convert(ht.format,ht.colorSpace),zt=s.convert(ht.type),bt=y(ht.internalFormat,vt,zt,ht.normalized,ht.colorSpace,N.isXRRenderTarget===!0),_t=Se(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,_t,bt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+at,o.RENDERBUFFER,q.__webglColorRenderbuffer[at])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){e.bindTexture(o.TEXTURE_CUBE_MAP,j.__webglTexture),k(o.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)$(q.__webglFramebuffer[at][ht],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+at,ht);else $(q.__webglFramebuffer[at],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(E)&&M(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let at=0,ht=rt.length;at<ht;at++){const vt=rt[at],zt=n.get(vt);let bt=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(bt,zt.__webglTexture),k(bt,vt),$(q.__webglFramebuffer,N,vt,o.COLOR_ATTACHMENT0+at,bt,0),g(vt)&&M(bt)}e.unbindTexture()}else{let at=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(at,j.__webglTexture),k(at,E),E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)$(q.__webglFramebuffer[ht],N,E,o.COLOR_ATTACHMENT0,at,ht);else $(q.__webglFramebuffer,N,E,o.COLOR_ATTACHMENT0,at,0);g(E)&&M(at),e.unbindTexture()}N.depthBuffer&&mt(N)}function Gt(N){const E=N.textures;for(let q=0,j=E.length;q<j;q++){const rt=E[q];if(g(rt)){const gt=_(N),xt=n.get(rt).__webglTexture;e.bindTexture(gt,xt),M(gt),e.unbindTexture()}}}const ne=[],Ee=[];function Be(N){if(N.samples>0){if(Ne(N)===!1){const E=N.textures,q=N.width,j=N.height;let rt=o.COLOR_BUFFER_BIT;const gt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=n.get(N),at=E.length>1;if(at)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(o.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);const ht=N.texture.mipmaps;ht&&ht.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=o.STENCIL_BUFFER_BIT)),at){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);const zt=n.get(E[vt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,zt,0)}o.blitFramebuffer(0,0,q,j,0,0,q,j,rt,o.NEAREST),c===!0&&(ne.length=0,Ee.length=0,ne.push(o.COLOR_ATTACHMENT0+vt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(ne.push(gt),Ee.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Ee)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),at)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(o.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);const zt=n.get(E[vt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.TEXTURE_2D,zt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){const E=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function Se(N){return Math.min(i.maxSamples,N.samples)}function Ne(N){const E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function H(N){const E=r.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Xe(N,E){const q=N.colorSpace,j=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==va&&q!==Ji&&(ve.getTransfer(q)===Pe?(j!==Dn||rt!==Ln)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",q)),E}function se(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=O,this.getTextureUnits=F,this.setTextureUnits=B,this.setTexture2D=st,this.setTexture2DArray=tt,this.setTexture3D=ot,this.setTextureCube=lt,this.rebindTextures=St,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function R_(o,t){function e(n,i=Ji){let s;const r=ve.getTransfer(i);if(n===Ln)return o.UNSIGNED_BYTE;if(n===qc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===$d)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===qd)return o.BYTE;if(n===Yd)return o.SHORT;if(n===Qo)return o.UNSIGNED_SHORT;if(n===Xc)return o.INT;if(n===ui)return o.UNSIGNED_INT;if(n===In)return o.FLOAT;if(n===pi)return o.HALF_FLOAT;if(n===Kd)return o.ALPHA;if(n===Jd)return o.RGB;if(n===Dn)return o.RGBA;if(n===Ui)return o.DEPTH_COMPONENT;if(n===ms)return o.DEPTH_STENCIL;if(n===$c)return o.RED;if(n===Zc)return o.RED_INTEGER;if(n===Ss)return o.RG;if(n===Kc)return o.RG_INTEGER;if(n===Jc)return o.RGBA_INTEGER;if(n===ia||n===sa||n===oa||n===ra)if(r===Pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===oc||n===rc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ic)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc||n===hc||n===fc||n===ga||n===dc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ac||n===lc)return r===Pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return s.COMPRESSED_R11_EAC;if(n===fc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return s.COMPRESSED_RG11_EAC;if(n===dc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===Mc||n===yc||n===Sc||n===bc||n===wc||n===Ec||n===Tc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===uc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return r===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ac)return r===Pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Lc||n===xa||n===Ic)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jo?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new lu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Tn({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I_ extends Es{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,p=null;const m=typeof XRWebGLBinding<"u",x=new L_,g={},M=e.getContextAttributes();let _=null,y=null;const b=[],T=[],A=new Yt;let v=null,w=null;const S=new bn;S.viewport=new We;const L=new bn;L.viewport=new We;const U=[S,L],O=new z0;let F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let I=b[P];return I===void 0&&(I=new sl,b[P]=I),I.getTargetRaySpace()},this.getControllerGrip=function(P){let I=b[P];return I===void 0&&(I=new sl,b[P]=I),I.getGripSpace()},this.getHand=function(P){let I=b[P];return I===void 0&&(I=new sl,b[P]=I),I.getHandSpace()};function Z(P){const I=T.indexOf(P.inputSource);if(I===-1)return;const z=b[I];z!==void 0&&(z.update(P.inputSource,P.frame,l||r),z.dispatchEvent({type:P.type,data:P.inputSource}))}function K(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",st);for(let P=0;P<b.length;P++){const I=T[P];I!==null&&(T[P]=null,b[P].disconnect(I))}F=null,B=null,x.reset();for(const P in g)delete g[P];if(t.setRenderTarget(_),u=null,f=null,d=null,i=null,y=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),w!==null){const P=w.camera;P.fov=w.fov,P.zoom=w.zoom,P.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){s=P,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){a=P,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(P){if(i=P,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",K),i.addEventListener("inputsourceschange",st),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(A),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,Y=null,$=null;M.depth&&($=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=M.stencil?ms:Ui,Y=M.stencil?jo:ui);const ft={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ft),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Qn(f.textureWidth,f.textureHeight,{format:Dn,type:Ln,depthTexture:new nr(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const z={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,z),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Qn(u.framebufferWidth,u.framebufferHeight,{format:Dn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(P){for(let I=0;I<P.removed.length;I++){const z=P.removed[I],Y=T.indexOf(z);Y>=0&&(T[Y]=null,b[Y].disconnect(z))}for(let I=0;I<P.added.length;I++){const z=P.added[I];let Y=T.indexOf(z);if(Y===-1){for(let ft=0;ft<b.length;ft++)if(ft>=T.length){T.push(z),Y=ft;break}else if(T[ft]===null){T[ft]=z,Y=ft;break}if(Y===-1)break}const $=b[Y];$&&$.connect(z)}}const tt=new R,ot=new R;function lt(P,I,z){tt.setFromMatrixPosition(I.matrixWorld),ot.setFromMatrixPosition(z.matrixWorld);const Y=tt.distanceTo(ot),$=I.projectionMatrix.elements,ft=z.projectionMatrix.elements,ut=$[14]/($[10]-1),mt=$[14]/($[10]+1),St=($[9]+1)/$[5],Ft=($[9]-1)/$[5],Gt=($[8]-1)/$[0],ne=(ft[8]+1)/ft[0],Ee=ut*Gt,Be=ut*ne,Se=Y/(-Gt+ne),Ne=Se*-Gt;if(I.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Ne),P.translateZ(Se),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),$[10]===-1)P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{const H=ut+Se,Xe=mt+Se,se=Ee-Ne,N=Be+(Y-Ne),E=St*mt/Xe*H,q=Ft*mt/Xe*H;P.projectionMatrix.makePerspective(se,N,E,q,H,Xe),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function nt(P,I){I===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(I.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(i===null)return;let I=P.near,z=P.far;x.texture!==null&&(x.depthNear>0&&(I=x.depthNear),x.depthFar>0&&(z=x.depthFar)),O.near=L.near=S.near=I,O.far=L.far=S.far=z,(F!==O.near||B!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,B=O.far),O.layers.mask=P.layers.mask|6,S.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;const Y=P.parent,$=O.cameras;nt(O,Y);for(let ft=0;ft<$.length;ft++)nt($[ft],Y);$.length===2?lt(O,S,L):O.projectionMatrix.copy(S.projectionMatrix),w===null&&P.isPerspectiveCamera&&(w={camera:P,fov:P.fov,zoom:P.zoom}),D(P,O,Y)};function D(P,I,z){z===null?P.matrix.copy(I.matrixWorld):(P.matrix.copy(z.matrixWorld),P.matrix.invert(),P.matrix.multiply(I.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=er*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(P){c=P,f!==null&&(f.fixedFoveation=P),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=P)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(P){return g[P]};let G=null;function k(P,I){if(h=I.getViewerPose(l||r),p=I,h!==null){const z=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Y=!1;z.length!==O.cameras.length&&(O.cameras.length=0,Y=!0);for(let mt=0;mt<z.length;mt++){const St=z[mt];let Ft=null;if(u!==null)Ft=u.getViewport(St);else{const ne=d.getViewSubImage(f,St);Ft=ne.viewport,mt===0&&(t.setRenderTargetTextures(y,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(y))}let Gt=U[mt];Gt===void 0&&(Gt=new bn,Gt.layers.enable(mt),Gt.viewport=new We,U[mt]=Gt),Gt.matrix.fromArray(St.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(St.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),mt===0&&(O.matrix.copy(Gt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Y===!0&&O.cameras.push(Gt)}const $=i.enabledFeatures;if($&&$.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){d=n.getBinding();const mt=d.getDepthInformation(z[0]);mt&&mt.isValid&&mt.texture&&x.init(mt,i.renderState)}if($&&$.includes("camera-access")&&m){t.state.unbindTexture(),d=n.getBinding();for(let mt=0;mt<z.length;mt++){const St=z[mt].camera;if(St){let Ft=g[St];Ft||(Ft=new lu,g[St]=Ft);const Gt=d.getCameraImage(St);Ft.sourceTexture=Gt}}}}for(let z=0;z<b.length;z++){const Y=T[z],$=b[z];Y!==null&&$!==void 0&&$.update(Y,I,l||r)}G&&G(P,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),p=null}const V=new mu;V.setAnimationLoop(k),this.setAnimationLoop=function(P){G=P},this.dispose=function(){}}}const D_=new Kt,Su=new Jt;Su.set(-1,0,0,0,1,0,0,0,1);function U_(o,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,cu(o)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function i(x,g,M,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),d(x,g)):g.isMeshPhongMaterial?(s(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),f(x,g),g.isMeshPhysicalMaterial&&u(x,g,y)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),m(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(r(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?c(x,g,M,_):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===gn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===gn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const M=t.get(g),_=M.envMap,y=M.envMapRotation;_&&(x.envMap.value=_,x.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Su),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function r(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,M,_){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*M,x.scale.value=_*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function u(x,g,M){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){const M=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function N_(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const T=b.program;n.uniformBlockBinding(y,T)}function l(y,b){let T=i[y.id];T===void 0&&(x(y),T=h(y),i[y.id]=T,y.addEventListener("dispose",M));const A=b.program;n.updateUBOMapping(y,A);const v=t.render.frame;s[y.id]!==v&&(f(y),s[y.id]=v)}function h(y){const b=d();y.__bindingPointIndex=b;const T=o.createBuffer(),A=y.__size,v=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,A,v),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,b,T),T}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return Me("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const b=i[y.id],T=y.uniforms,A=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,b);for(let v=0,w=T.length;v<w;v++){const S=T[v];if(Array.isArray(S))for(let L=0,U=S.length;L<U;L++)u(S[L],v,L,A);else u(S,v,0,A)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function u(y,b,T,A){if(m(y,b,T,A)===!0){const v=y.__offset,w=y.value;if(Array.isArray(w)){let S=0;for(let L=0;L<w.length;L++){const U=w[L],O=g(U);p(U,y.__data,S),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(S+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(w,y.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,v,y.__data)}}function p(y,b,T){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,T)}function m(y,b,T,A){const v=y.value,w=b+"_"+T;if(A[w]===void 0)return typeof v=="number"||typeof v=="boolean"?A[w]=v:ArrayBuffer.isView(v)?A[w]=v.slice():A[w]=v.clone(),!0;{const S=A[w];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return A[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function x(y){const b=y.uniforms;let T=0;const A=16;for(let w=0,S=b.length;w<S;w++){const L=Array.isArray(b[w])?b[w]:[b[w]];for(let U=0,O=L.length;U<O;U++){const F=L[U],B=Array.isArray(F.value)?F.value:[F.value];for(let Z=0,K=B.length;Z<K;Z++){const st=B[Z],tt=g(st),ot=T%A,lt=ot%tt.boundary,nt=ot+lt;T+=lt,nt!==0&&A-nt<tt.storage&&(T+=A-nt),F.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=T,T+=tt.storage}}}const v=T%A;return v>0&&(T+=A-v),y.__size=T,y.__cache={},this}function g(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),b}function M(y){const b=y.target;b.removeEventListener("dispose",M);const T=r.indexOf(b.__bindingPointIndex);r.splice(T,1),o.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function _(){for(const y in i)o.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:c,update:l,dispose:_}}const F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let si=null;function k_(){return si===null&&(si=new ka(F_,16,16,Ss,pi),si.name="DFG_LUT",si.minFilter=mn,si.magFilter=mn,si.wrapS=Ai,si.wrapT=Ai,si.generateMipmaps=!1,si.needsUpdate=!0),si}class O_{constructor(t={}){const{canvas:e=Op(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const m=u,x=new Set([Jc,Kc,Zc]),g=new Set([Ln,ui,Qo,jo,qc,Yc]),M=new Uint32Array(4),_=new Int32Array(4),y=new R;let b=null,T=null;const A=[],v=[];let w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let L=!1,U=null,O=null,F=null,B=null;this._outputColorSpace=an;let Z=0,K=0,st=null,tt=-1,ot=null;const lt=new We,nt=new We;let D=null;const G=new Lt(0);let k=0,V=e.width,P=e.height,I=1,z=null,Y=null;const $=new We(0,0,V,P),ft=new We(0,0,V,P);let ut=!1;const mt=new ah;let St=!1,Ft=!1;const Gt=new Kt,ne=new R,Ee=new We,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function Ne(){return st===null?I:1}let H=n;function Xe(C,W){return e.getContext(C,W)}let se,N,E,q,j,rt,gt,xt,at,ht,vt,zt,bt,_t,Bt,Wt,jt,X,Mt,ct,yt,At,dt;try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",ke,!1),e.addEventListener("webglcontextrestored",Te,!1),e.addEventListener("webglcontextcreationerror",Gn,!1),H===null){const W="webgl2";if(H=Xe(W,C),H===null)throw Xe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(C){throw e.removeEventListener("webglcontextlost",ke,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",Gn,!1),Me("WebGLRenderer: "+C.message),C}function Vt(){se=new kx(H),se.init(),yt=new R_(H,se),N=new Ax(H,se,t,yt),E=new T_(H,se),N.reversedDepthBuffer&&f&&E.buffers.depth.setReversed(!0),O=H.createFramebuffer(),F=H.createFramebuffer(),B=H.createFramebuffer(),q=new Bx(H),j=new d_,rt=new A_(H,se,E,j,N,yt,q),gt=new Fx(S),xt=new G0(H),At=new Ex(H,xt),at=new Ox(H,xt,q,At),ht=new Gx(H,at,xt,At,q),X=new Vx(H,N,rt),Bt=new Rx(j),vt=new f_(S,gt,se,N,At,Bt),zt=new U_(S,j),bt=new p_,_t=new M_(se),jt=new wx(S,gt,E,ht,p,c),Wt=new E_(S,ht,N),dt=new N_(H,q,N,E),Mt=new Tx(H,se,q),ct=new zx(H,se,q),q.programs=vt.programs,S.capabilities=N,S.extensions=se,S.properties=j,S.renderLists=bt,S.shadowMap=Wt,S.state=E,S.info=q}m!==Ln&&(w=new Wx(m,e.width,e.height,a,i,s));const kt=new I_(S,H);this.xr=kt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(C){C!==void 0&&(I=C,this.setSize(V,P,!1))},this.getSize=function(C){return C.set(V,P)},this.setSize=function(C,W,et=!0){if(kt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,P=W,e.width=Math.floor(C*I),e.height=Math.floor(W*I),et===!0&&(e.style.width=C+"px",e.style.height=W+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(V*I,P*I).floor()},this.setDrawingBufferSize=function(C,W,et){V=C,P=W,I=et,e.width=Math.floor(C*et),e.height=Math.floor(W*et),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(m===Ln){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(lt)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,W,et,J){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,W,et,J),E.viewport(lt.copy($).multiplyScalar(I).round())},this.getScissor=function(C){return C.copy(ft)},this.setScissor=function(C,W,et,J){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,W,et,J),E.scissor(nt.copy(ft).multiplyScalar(I).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(C){E.setScissorTest(ut=C)},this.setOpaqueSort=function(C){z=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,et=!0){let J=0;if(C){let Q=!1;if(st!==null){const Tt=st.texture.format;Q=x.has(Tt)}if(Q){const Tt=st.texture.type,Dt=g.has(Tt),Et=jt.getClearColor(),Ut=jt.getClearAlpha(),Ot=Et.r,oe=Et.g,he=Et.b;Dt?(M[0]=Ot,M[1]=oe,M[2]=he,M[3]=Ut,H.clearBufferuiv(H.COLOR,0,M)):(_[0]=Ot,_[1]=oe,_[2]=he,_[3]=Ut,H.clearBufferiv(H.COLOR,0,_))}else J|=H.COLOR_BUFFER_BIT}W&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ke,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",Gn,!1),jt.dispose(),bt.dispose(),_t.dispose(),j.dispose(),gt.dispose(),ht.dispose(),At.dispose(),dt.dispose(),vt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Eh),kt.removeEventListener("sessionend",Th),is.stop()};function ke(C){C.preventDefault(),ya("WebGLRenderer: Context Lost."),L=!0}function Te(){ya("WebGLRenderer: Context Restored."),L=!1;const C=q.autoReset,W=Wt.enabled,et=Wt.autoUpdate,J=Wt.needsUpdate,Q=Wt.type;Vt(),q.autoReset=C,Wt.enabled=W,Wt.autoUpdate=et,Wt.needsUpdate=J,Wt.type=Q}function Gn(C){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ei(C){const W=C.target;W.removeEventListener("dispose",ei),$u(W)}function $u(C){Zu(C),j.remove(C)}function Zu(C){const W=j.get(C).programs;W!==void 0&&(W.forEach(function(et){vt.releaseProgram(et)}),C.isShaderMaterial&&vt.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,et,J,Q,Tt){W===null&&(W=Be);const Dt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Et=Qu(C,W,et,J,Q);E.setMaterial(J,Dt);let Ut=et.index,Ot=1;if(J.wireframe===!0){if(Ut=at.getWireframeAttribute(et),Ut===void 0)return;Ot=2}const oe=et.drawRange,he=et.attributes.position;let Nt=oe.start*Ot,Ae=(oe.start+oe.count)*Ot;Tt!==null&&(Nt=Math.max(Nt,Tt.start*Ot),Ae=Math.min(Ae,(Tt.start+Tt.count)*Ot)),Ut!==null?(Nt=Math.max(Nt,0),Ae=Math.min(Ae,Ut.count)):he!=null&&(Nt=Math.max(Nt,0),Ae=Math.min(Ae,he.count));const Je=Ae-Nt;if(Je<0||Je===1/0)return;At.setup(Q,J,Et,et,Ut);let Ve,Fe=Mt;if(Ut!==null&&(Ve=xt.get(Ut),Fe=ct,Fe.setIndex(Ve)),Q.isMesh)J.wireframe===!0?(E.setLineWidth(J.wireframeLinewidth*Ne()),Fe.setMode(H.LINES)):Fe.setMode(H.TRIANGLES);else if(Q.isLine){let fn=J.linewidth;fn===void 0&&(fn=1),E.setLineWidth(fn*Ne()),Q.isLineSegments?Fe.setMode(H.LINES):Q.isLineLoop?Fe.setMode(H.LINE_LOOP):Fe.setMode(H.LINE_STRIP)}else Q.isPoints?Fe.setMode(H.POINTS):Q.isSprite&&Fe.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const fn=Q._multiDrawStarts,It=Q._multiDrawCounts,_n=Q._multiDrawCount,be=Ut?xt.get(Ut).bytesPerElement:1,Nn=j.get(J).currentProgram.getUniforms();for(let ni=0;ni<_n;ni++)Nn.setValue(H,"_gl_DrawID",ni),Fe.render(fn[ni]/be,It[ni])}else if(Q.isInstancedMesh)Fe.renderInstances(Nt,Je,Q.count);else if(et.isInstancedBufferGeometry){const fn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,It=Math.min(et.instanceCount,fn);Fe.renderInstances(Nt,Je,It)}else Fe.render(Nt,Je)};function wh(C,W,et,J){U!==null&&C.isNodeMaterial&&U.setObject(J,C),St===!0&&Bt.setState(C,et,!1),C.transparent===!0&&C.side===En&&C.forceSinglePass===!1?(C.side=gn,C.needsUpdate=!0,cr(C,W,J),C.side=Ms,C.needsUpdate=!0,cr(C,W,J),C.side=En):cr(C,W,J)}this.compile=function(C,W,et=null){et===null&&(et=C),U!==null&&U.renderStart(C,W,et),T=_t.get(et),T.init(W),v.push(T),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),C!==et&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ft=this.localClippingEnabled,St=Bt.init(this.clippingPlanes,Ft),St===!0&&Bt.setGlobalState(this.clippingPlanes,W),U!==null&&Wt.render(T.state.shadowsArray,et,W);const J=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Tt=Q.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){const Et=Tt[Dt];wh(Et,et,W,Q),J.add(Et)}else wh(Tt,et,W,Q),J.add(Tt)}),T=v.pop(),U!==null&&U.renderEnd(),J},this.compileAsync=function(C,W,et=null){const J=this.compile(C,W,et);return new Promise(Q=>{function Tt(){if(J.forEach(function(Dt){const Ut=j.get(Dt).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(Dt)}),J.size===0){Q(C);return}setTimeout(Tt,10)}se.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ya=null;function Ku(C){Ya&&Ya(C)}function Eh(){is.stop()}function Th(){is.start()}const is=new mu;is.setAnimationLoop(Ku),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(C){Ya=C,kt.setAnimationLoop(C),C===null?is.stop():is.start()},kt.addEventListener("sessionstart",Eh),kt.addEventListener("sessionend",Th),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(C,W);const et=kt.enabled===!0&&kt.isPresenting===!0,J=w!==null&&(st===null||et)&&w.begin(S,st);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(W),W=kt.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,W,st),T=_t.get(C,v.length),T.init(W),T.state.textureUnits=rt.getTextureUnits(),v.push(T),Gt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),mt.setFromProjectionMatrix(Gt,ci,W.reversedDepth),Ft=this.localClippingEnabled,St=Bt.init(this.clippingPlanes,Ft),b=bt.get(C,A.length),b.init(),A.push(b),kt.enabled===!0&&kt.isPresenting===!0){const Dt=S.xr.getDepthSensingMesh();Dt!==null&&$a(Dt,W,-1/0,S.sortObjects)}$a(C,W,0,S.sortObjects),b.finish(),U!==null&&U.updateLights(T.state.lightsArray),S.sortObjects===!0&&b.sort(z,Y),Se=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,Se&&jt.addToRenderList(b,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),St===!0&&Bt.beginShadows();const Q=T.state.shadowsArray;if(Wt.render(Q,C,W),St===!0&&Bt.endShadows(),(J&&w.hasRenderPass())===!1){const Dt=b.opaque,Et=b.transmissive;if(T.setupLights(),W.isArrayCamera){const Ut=W.cameras;if(Et.length>0)for(let Ot=0,oe=Ut.length;Ot<oe;Ot++){const he=Ut[Ot];Rh(Dt,Et,C,he)}Se&&jt.render(C);for(let Ot=0,oe=Ut.length;Ot<oe;Ot++){const he=Ut[Ot];Ah(b,C,he,he.viewport)}}else Et.length>0&&Rh(Dt,Et,C,W),Se&&jt.render(C),Ah(b,C,W)}st!==null&&K===0&&(rt.updateMultisampleRenderTarget(st),rt.updateRenderTargetMipmap(st)),J&&w.end(S),C.isScene===!0&&C.onAfterRender(S,C,W),At.resetDefaultState(),tt=-1,ot=null,v.pop(),v.length>0?(T=v[v.length-1],rt.setTextureUnits(T.state.textureUnits),St===!0&&Bt.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,U!==null&&U.renderEnd()};function $a(C,W,et,J){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLightProbeGrid)T.pushLightProbeGrid(C);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(mt)){J&&Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Gt);const Dt=ht.update(C),Et=C.material;Et.visible&&b.push(C,Dt,Et,et,Ee.z,null,W)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(mt))){const Dt=ht.update(C),Et=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ee.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ee.copy(Dt.boundingSphere.center)),Ee.applyMatrix4(C.matrixWorld).applyMatrix4(Gt)),Array.isArray(Et)){const Ut=Dt.groups;for(let Ot=0,oe=Ut.length;Ot<oe;Ot++){const he=Ut[Ot],Nt=Et[he.materialIndex];Nt&&Nt.visible&&b.push(C,Dt,Nt,et,Ee.z,he,W)}}else Et.visible&&b.push(C,Dt,Et,et,Ee.z,null,W)}}const Tt=C.children;for(let Dt=0,Et=Tt.length;Dt<Et;Dt++)$a(Tt[Dt],W,et,J)}function Ah(C,W,et,J){const{opaque:Q,transmissive:Tt,transparent:Dt}=C;T.setupLightsView(et),St===!0&&Bt.setGlobalState(S.clippingPlanes,et),J&&E.viewport(lt.copy(J)),Q.length>0&&lr(Q,W,et),Tt.length>0&&lr(Tt,W,et),Dt.length>0&&lr(Dt,W,et),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Rh(C,W,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){const Nt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new Qn(1,1,{generateMipmaps:!0,type:Nt?pi:Ln,minFilter:ps,samples:Math.max(4,N.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}const Tt=T.state.transmissionRenderTarget[J.id],Dt=J.viewport||lt;Tt.setSize(Dt.z*S.transmissionResolutionScale,Dt.w*S.transmissionResolutionScale);const Et=S.getRenderTarget(),Ut=S.getActiveCubeFace(),Ot=S.getActiveMipmapLevel();S.setRenderTarget(Tt),S.getClearColor(G),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear(),Se&&jt.render(et);const oe=S.toneMapping;S.toneMapping=hi;const he=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),St===!0&&Bt.setGlobalState(S.clippingPlanes,J),lr(C,et,J),rt.updateMultisampleRenderTarget(Tt),rt.updateRenderTargetMipmap(Tt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Ae=0,Je=W.length;Ae<Je;Ae++){const Ve=W[Ae],{object:Fe,geometry:fn,material:It,group:_n}=Ve;if(It.side===En&&Fe.layers.test(J.layers)){const be=It.side;It.side=gn,It.needsUpdate=!0,Ch(Fe,et,J,fn,It,_n),It.side=be,It.needsUpdate=!0,Nt=!0}}Nt===!0&&(rt.updateMultisampleRenderTarget(Tt),rt.updateRenderTargetMipmap(Tt))}S.setRenderTarget(Et,Ut,Ot),S.setClearColor(G,k),he!==void 0&&(J.viewport=he),S.toneMapping=oe}function lr(C,W,et){const J=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Tt=C.length;Q<Tt;Q++){const Dt=C[Q],{object:Et,geometry:Ut,group:Ot}=Dt;let oe=Dt.material;oe.allowOverride===!0&&J!==null&&(oe=J),Et.layers.test(et.layers)&&Ch(Et,W,et,Ut,oe,Ot)}}function Ch(C,W,et,J,Q,Tt){U!==null&&Q.isNodeMaterial&&U.setObject(C,Q),C.onBeforeRender(S,W,et,J,Q,Tt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(S,W,et,J,C,Tt),Q.transparent===!0&&Q.side===En&&Q.forceSinglePass===!1?(Q.side=gn,Q.needsUpdate=!0,S.renderBufferDirect(et,W,J,Q,C,Tt),Q.side=Ms,Q.needsUpdate=!0,S.renderBufferDirect(et,W,J,Q,C,Tt),Q.side=En):S.renderBufferDirect(et,W,J,Q,C,Tt),C.onAfterRender(S,W,et,J,Q,Tt)}function cr(C,W,et){W.isScene!==!0&&(W=Be);const J=j.get(C),Q=T.state.lights,Tt=T.state.shadowsArray,Dt=Q.state.version,Et=vt.getParameters(C,Q.state,Tt,W,et,T.state.lightProbeGridArray),Ut=vt.getProgramCacheKey(Et);let Ot=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;const oe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=gt.get(C.envMap||J.environment,oe),J.envMapRotation=J.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",ei),Ot=new Map,J.programs=Ot);let he=Ot.get(Ut);if(he!==void 0){if(J.currentProgram===he&&J.lightsStateVersion===Dt)return Lh(C,Et),he}else Et.uniforms=vt.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,et,Et),C.onBeforeCompile(Et,S),he=vt.acquireProgram(Et,Ut),Ot.set(Ut,he),J.uniforms=Et.uniforms;const Nt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=Bt.uniform),Lh(C,Et),J.needsLights=tp(C),J.lightsStateVersion=Dt,J.needsLights&&(Nt.ambientLightColor.value=Q.state.ambient,Nt.lightProbe.value=Q.state.probe,Nt.sunLights.value=Q.state.sun,Nt.sunLightShadows.value=Q.state.sunShadow,Nt.directionalLights.value=Q.state.directional,Nt.directionalLightShadows.value=Q.state.directionalShadow,Nt.spotLights.value=Q.state.spot,Nt.spotLightShadows.value=Q.state.spotShadow,Nt.rectAreaLights.value=Q.state.rectArea,Nt.ltc_1.value=Q.state.rectAreaLTC1,Nt.ltc_2.value=Q.state.rectAreaLTC2,Nt.pointLights.value=Q.state.point,Nt.pointLightShadows.value=Q.state.pointShadow,Nt.hemisphereLights.value=Q.state.hemi,Nt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Nt.sunShadowCascade.value=Q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Q.state.spotLightMatrix,Nt.spotLightMap.value=Q.state.spotLightMap,Nt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.lightProbeGrid=T.state.lightProbeGridArray.length>0,J.currentProgram=he,J.uniformsList=null,he}function Ph(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=aa.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Lh(C,W){const et=j.get(C);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function Ju(C,W){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition(W.matrixWorld);for(let et=0,J=C.length;et<J;et++){const Q=C[et];if(Q.texture!==null&&Q.boundingBox.containsPoint(y))return Q}return null}function Qu(C,W,et,J,Q){W.isScene!==!0&&(W=Be),rt.resetTextureUnits();const Tt=W.fog,Dt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Et=st===null?S.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ve.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ot=gt.get(J.envMap||Dt,Ut),oe=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,he=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Nt=!!et.morphAttributes.position,Ae=!!et.morphAttributes.normal,Je=!!et.morphAttributes.color;let Ve=hi;J.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ve=S.toneMapping);const Fe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,fn=Fe!==void 0?Fe.length:0,It=j.get(J),_n=T.state.lights;if(St===!0&&(Ft===!0||C!==ot)){const Oe=C===ot&&J.id===tt;Bt.setState(J,C,Oe)}let be=!1;J.version===It.__version?(It.needsLights&&It.lightsStateVersion!==_n.state.version||It.outputColorSpace!==Et||Q.isBatchedMesh&&It.batching===!1||!Q.isBatchedMesh&&It.batching===!0||Q.isBatchedMesh&&It.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&It.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&It.instancing===!1||!Q.isInstancedMesh&&It.instancing===!0||Q.isSkinnedMesh&&It.skinning===!1||!Q.isSkinnedMesh&&It.skinning===!0||Q.isInstancedMesh&&It.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&It.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&It.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&It.instancingMorph===!1&&Q.morphTexture!==null||It.envMap!==Ot||J.fog===!0&&It.fog!==Tt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Bt.numPlanes||It.numIntersection!==Bt.numIntersection)||It.vertexAlphas!==oe||It.vertexTangents!==he||It.morphTargets!==Nt||It.morphNormals!==Ae||It.morphColors!==Je||It.toneMapping!==Ve||It.morphTargetsCount!==fn||!!It.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(be=!0):(be=!0,It.__version=J.version);let Nn=It.currentProgram;be===!0&&(Nn=cr(J,W,Q),U&&J.isNodeMaterial&&U.onUpdateProgram(J,Nn,It));let ni=!1,Fi=!1,Rs=!1;const Ie=Nn.getUniforms(),Ze=It.uniforms;if(E.useProgram(Nn.program)&&(ni=!0,Fi=!0,Rs=!0),J.id!==tt&&(tt=J.id,Fi=!0),It.needsLights){const Oe=Ju(T.state.lightProbeGridArray,Q);It.lightProbeGrid!==Oe&&(It.lightProbeGrid=Oe,Fi=!0)}if(ni||ot!==C){E.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ie.setValue(H,"projectionMatrix",C.projectionMatrix),Ie.setValue(H,"viewMatrix",C.matrixWorldInverse);const Oi=Ie.map.cameraPosition;Oi!==void 0&&Oi.setValue(H,ne.setFromMatrixPosition(C.matrixWorld)),N.logarithmicDepthBuffer&&Ie.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ie.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),ot!==C&&(ot=C,Fi=!0,Rs=!0)}if(It.needsLights&&(_n.state.sunShadowMap.length>0&&Ie.setValue(H,"sunShadowMap",_n.state.sunShadowMap,rt),_n.state.directionalShadowMap.length>0&&Ie.setValue(H,"directionalShadowMap",_n.state.directionalShadowMap,rt),_n.state.spotShadowMap.length>0&&Ie.setValue(H,"spotShadowMap",_n.state.spotShadowMap,rt),_n.state.pointShadowMap.length>0&&Ie.setValue(H,"pointShadowMap",_n.state.pointShadowMap,rt)),Q.isSkinnedMesh){Ie.setOptional(H,Q,"bindMatrix"),Ie.setOptional(H,Q,"bindMatrixInverse");const Oe=Q.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Ie.setValue(H,"boneTexture",Oe.boneTexture,rt))}Q.isBatchedMesh&&(Ie.setOptional(H,Q,"batchingTexture"),Ie.setValue(H,"batchingTexture",Q._matricesTexture,rt),Ie.setOptional(H,Q,"batchingIdTexture"),Ie.setValue(H,"batchingIdTexture",Q._indirectTexture,rt),Ie.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ie.setValue(H,"batchingColorTexture",Q._colorsTexture,rt));const ki=et.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&X.update(Q,et,Nn),(Fi||It.receiveShadow!==Q.receiveShadow)&&(It.receiveShadow=Q.receiveShadow,Ie.setValue(H,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Ze.envMapIntensity.value=W.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=k_()),Fi){if(Ie.setValue(H,"toneMappingExposure",S.toneMappingExposure),It.needsLights&&ju(Ze,Rs),Tt&&J.fog===!0&&zt.refreshFogUniforms(Ze,Tt),zt.refreshMaterialUniforms(Ze,J,I,P,T.state.transmissionRenderTarget[C.id]),It.needsLights&&It.lightProbeGrid){const Oe=It.lightProbeGrid;Ze.probesSH.value=Oe.texture,Ze.probesMin.value.copy(Oe.boundingBox.min),Ze.probesMax.value.copy(Oe.boundingBox.max),Ze.probesResolution.value.copy(Oe.resolution)}aa.upload(H,Ph(It),Ze,rt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(aa.upload(H,Ph(It),Ze,rt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ie.setValue(H,"center",Q.center),Ie.setValue(H,"modelViewMatrix",Q.modelViewMatrix),Ie.setValue(H,"normalMatrix",Q.normalMatrix),Ie.setValue(H,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Oe=J.uniformsGroups;for(let Oi=0,Cs=Oe.length;Oi<Cs;Oi++){const Dh=Oe[Oi];dt.update(Dh,Nn),dt.bind(Dh,Nn)}}return Nn}function ju(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function tp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(C,W,et){const J=j.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),j.get(C.texture).__webglTexture=W,j.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const et=j.get(C);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,et=0){st=C,Z=W,K=et;let J=null,Q=!1,Tt=!1;if(C){const Et=j.get(C);if(Et.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(H.FRAMEBUFFER,Et.__webglFramebuffer),lt.copy(C.viewport),nt.copy(C.scissor),D=C.scissorTest,E.viewport(lt),E.scissor(nt),E.setScissorTest(D),tt=-1;return}else if(Et.__webglFramebuffer===void 0)rt.setupRenderTarget(C);else if(Et.__hasExternalTextures)rt.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const oe=C.depthTexture;if(Et.__boundDepthTexture!==oe){if(oe!==null&&j.has(oe)&&(C.width!==oe.image.width||C.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(C)}}const Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Tt=!0);const Ot=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ot[W])?J=Ot[W][et]:J=Ot[W],Q=!0):C.samples>0&&rt.useMultisampledRTT(C)===!1?J=j.get(C).__webglMultisampledFramebuffer:Array.isArray(Ot)?J=Ot[et]:J=Ot,lt.copy(C.viewport),nt.copy(C.scissor),D=C.scissorTest}else lt.copy($).multiplyScalar(I).floor(),nt.copy(ft).multiplyScalar(I).floor(),D=ut;if(et!==0&&(J=O),E.bindFramebuffer(H.FRAMEBUFFER,J)&&E.drawBuffers(C,J),E.viewport(lt),E.scissor(nt),E.setScissorTest(D),Q){const Et=j.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Et.__webglTexture,et)}else if(Tt){const Et=W;for(let Ut=0;Ut<C.textures.length;Ut++){const Ot=j.get(C.textures[Ut]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ut,Ot.__webglTexture,et,Et)}}else if(C!==null&&et!==0){const Et=j.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,et)}tt=-1};function Ih(C){const W=j.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=N.textureFormatReadable(C.format),W.__typeReadable=N.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,et,J,Q,Tt,Dt,Et=0){if(!(C&&C.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut){E.bindFramebuffer(H.FRAMEBUFFER,Ut);try{const Ot=C.textures[Et],oe=Ot.format,he=Ot.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Et);const Nt=Ih(Ot);if(Nt.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-J&&et>=0&&et<=C.height-Q&&H.readPixels(W,et,J,Q,yt.convert(oe),yt.convert(he),Tt)}finally{const Ot=st!==null?j.get(st).__webglFramebuffer:null;E.bindFramebuffer(H.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,W,et,J,Q,Tt,Dt,Et=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut)if(W>=0&&W<=C.width-J&&et>=0&&et<=C.height-Q){E.bindFramebuffer(H.FRAMEBUFFER,Ut);const Ot=C.textures[Et],oe=Ot.format,he=Ot.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Et);const Nt=Ih(Ot);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ae),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(W,et,J,Q,yt.convert(oe),yt.convert(he),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Je=st!==null?j.get(st).__webglFramebuffer:null;E.bindFramebuffer(H.FRAMEBUFFER,Je);const Ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await zp(H,Ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ae),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ae),H.deleteSync(Ve),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,et=0){const J=Math.pow(2,-et),Q=Math.floor(C.image.width*J),Tt=Math.floor(C.image.height*J),Dt=W!==null?W.x:0,Et=W!==null?W.y:0;rt.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,Dt,Et,Q,Tt),E.unbindTexture()},this.copyTextureToTexture=function(C,W,et=null,J=null,Q=0,Tt=0){let Dt,Et,Ut,Ot,oe,he,Nt,Ae,Je;const Ve=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(et!==null)Dt=et.max.x-et.min.x,Et=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Ot=et.min.x,oe=et.min.y,he=et.isBox3?et.min.z:0;else{const Ze=Math.pow(2,-Q);Dt=Math.floor(Ve.width*Ze),Et=Math.floor(Ve.height*Ze),C.isDataArrayTexture?Ut=Ve.depth:C.isData3DTexture?Ut=Math.floor(Ve.depth*Ze):Ut=1,Ot=0,oe=0,he=0}J!==null?(Nt=J.x,Ae=J.y,Je=J.z):(Nt=0,Ae=0,Je=0);const Fe=yt.convert(W.format),fn=yt.convert(W.type);let It;W.isData3DTexture?(rt.setTexture3D(W,0),It=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(rt.setTexture2DArray(W,0),It=H.TEXTURE_2D_ARRAY):(rt.setTexture2D(W,0),It=H.TEXTURE_2D),E.activeTexture(H.TEXTURE0),E.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),E.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),E.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const _n=E.getParameter(H.UNPACK_ROW_LENGTH),be=E.getParameter(H.UNPACK_IMAGE_HEIGHT),Nn=E.getParameter(H.UNPACK_SKIP_PIXELS),ni=E.getParameter(H.UNPACK_SKIP_ROWS),Fi=E.getParameter(H.UNPACK_SKIP_IMAGES);E.pixelStorei(H.UNPACK_ROW_LENGTH,Ve.width),E.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ve.height),E.pixelStorei(H.UNPACK_SKIP_PIXELS,Ot),E.pixelStorei(H.UNPACK_SKIP_ROWS,oe),E.pixelStorei(H.UNPACK_SKIP_IMAGES,he);const Rs=C.isDataArrayTexture||C.isData3DTexture,Ie=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const Ze=j.get(C),ki=j.get(W),Oe=j.get(Ze.__renderTarget),Oi=j.get(ki.__renderTarget);E.bindFramebuffer(H.READ_FRAMEBUFFER,Oe.__webglFramebuffer),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Cs=0;Cs<Ut;Cs++)Rs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,j.get(C).__webglTexture,Q,he+Cs),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,j.get(W).__webglTexture,Tt,Je+Cs)),H.blitFramebuffer(Ot,oe,Dt,Et,Nt,Ae,Dt,Et,H.DEPTH_BUFFER_BIT,H.NEAREST);E.bindFramebuffer(H.READ_FRAMEBUFFER,null),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||j.has(C)){const Ze=j.get(C),ki=j.get(W);E.bindFramebuffer(H.READ_FRAMEBUFFER,F),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,B);for(let Oe=0;Oe<Ut;Oe++)Rs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.__webglTexture,Q,he+Oe):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ze.__webglTexture,Q),Ie?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ki.__webglTexture,Tt,Je+Oe):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ki.__webglTexture,Tt),Q!==0?H.blitFramebuffer(Ot,oe,Dt,Et,Nt,Ae,Dt,Et,H.COLOR_BUFFER_BIT,H.NEAREST):Ie?H.copyTexSubImage3D(It,Tt,Nt,Ae,Je+Oe,Ot,oe,Dt,Et):H.copyTexSubImage2D(It,Tt,Nt,Ae,Ot,oe,Dt,Et);E.bindFramebuffer(H.READ_FRAMEBUFFER,null),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ie?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(It,Tt,Nt,Ae,Je,Dt,Et,Ut,Fe,fn,Ve.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(It,Tt,Nt,Ae,Je,Dt,Et,Ut,Fe,Ve.data):H.texSubImage3D(It,Tt,Nt,Ae,Je,Dt,Et,Ut,Fe,fn,Ve):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Nt,Ae,Dt,Et,Fe,fn,Ve.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Nt,Ae,Ve.width,Ve.height,Fe,Ve.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Nt,Ae,Dt,Et,Fe,fn,Ve);E.pixelStorei(H.UNPACK_ROW_LENGTH,_n),E.pixelStorei(H.UNPACK_IMAGE_HEIGHT,be),E.pixelStorei(H.UNPACK_SKIP_PIXELS,Nn),E.pixelStorei(H.UNPACK_SKIP_ROWS,ni),E.pixelStorei(H.UNPACK_SKIP_IMAGES,Fi),Tt===0&&W.generateMipmaps&&H.generateMipmap(It),E.unbindTexture()},this.initRenderTarget=function(C){j.get(C).__webglFramebuffer===void 0&&rt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?rt.setTextureCube(C,0):C.isData3DTexture?rt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?rt.setTexture2DArray(C,0):rt.setTexture2D(C,0),E.unbindTexture()},this.resetState=function(){Z=0,K=0,st=null,E.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}function ns(o){let t=o>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ir(...o){let t=2166136261;for(const e of o)t^=(e|0)+2654435769+(t<<6)+(t>>>2),t=Math.imul(t,16777619)>>>0;return t^=t>>>13,t=Math.imul(t,1540483477)>>>0,t^=t>>>15,(t>>>0)/4294967296}const Xt=(o,t)=>t[Math.floor(o()*t.length)],fe=(o,t,e)=>t+(e-t)*o(),pt=250,Mi=3.6,ts=5.2,gs=6.8,Ei=[7,9,7],Xo=[];for(let o=0;o<3;o++)for(const t of[1,-1])Xo.push({k:o,s:t,i:(o+1)%3,j:(o+2)%3});const la=(o,t,e)=>{t===0?o.x=e:t===1?o.y=e:o.z=e};function Rl(o,t,e,n=new R){const i=Xo[o];return n.set(0,0,0),la(n,i.k,i.s),la(n,i.i,Math.tan(t*Math.PI/4)),la(n,i.j,Math.tan(e*Math.PI/4)),n.normalize()}const sr=new R(.16,.27,1).normalize(),cs={masonry:["#a5503e","#c46d45","#e7d8b8","#cfb486","#ddd3c0","#93ab8c","#7f97b2","#d4a545","#de7c6c","#6f7987","#8a5a78","#9fcdb5","#b8a0d0","#e3b6a0"],glass:["#3f8592","#4570a8","#bf9a4c","#529070","#8e9caa","#6a5c9e","#2f7d7a"],glassFrame:["#dfe4ea","#3a3f48","#c8a860","#e9e3d6","#5a6e85"],row:["#6e4a3a","#8b3f32","#c76f5a","#e2c99d","#7aa6a0","#d9a3a8","#a7b97f","#e8d070","#9cb4d8"],house:["#e9c46a","#a8dadc","#f4a261","#e76f51","#90be6d","#cdb4db","#ffcad4","#b5e48c","#f1efe6","#8ecae6"],trim:["#f3efe6","#ffffff","#ece3cf","#3b3b40","#5e4636"],roofs:["#5b4b49","#3d405b","#7a3e3e","#4b5d4b","#6b6158"]};class z_{nodes=[];edges=[];blocks=[];buildings=[];props=[];parks=[];nodeKey=new Map;edgeKey=new Map;grid=new Map;constructor(t=1977){const e=ns(t);this.lay(),this.choosePark();for(const n of this.blocks)this.fill(n,e);this.streetProps(e);for(const n of this.buildings){const i=this.cell(n.O);(this.grid.get(i)??this.grid.set(i,[]).get(i)).push(n.id)}}node(t){const e=`${Math.round(t.x*2e4)},${Math.round(t.y*2e4)},${Math.round(t.z*2e4)}`;let n=this.nodeKey.get(e);return n===void 0&&(n=this.nodes.length,this.nodes.push({id:n,p:t.clone(),edges:[],fams:[]}),this.nodeKey.set(e,n)),n}edge(t,e,n){const i=t<e?`${t},${e}`:`${e},${t}`;if(this.edgeKey.has(i))return;const s=this.nodes[t].p,r=this.nodes[e].p,a=this.edges.length,c=s.clone().add(r).normalize();this.edges.push({id:a,a:t,b:e,fam:n,len:s.angleTo(r)*pt,n:s.clone().cross(r).normalize(),district:this.districtAt(c).d}),this.edgeKey.set(i,a),this.nodes[t].edges.push(a),this.nodes[e].edges.push(a),this.nodes[t].fams.includes(n)||this.nodes[t].fams.push(n),this.nodes[e].fams.includes(n)||this.nodes[e].fams.push(n)}lay(){const t=new R;Xo.forEach((e,n)=>{const i=Ei[e.i],s=Ei[e.j],r=[];for(let a=0;a<=i;a++){r.push([]);for(let c=0;c<=s;c++)r[a].push(this.node(Rl(n,-1+2*a/i,-1+2*c/s,t)))}for(let a=0;a<=i;a++)for(let c=0;c<=s;c++)a<i&&this.edge(r[a][c],r[a+1][c],e.j),c<s&&this.edge(r[a][c],r[a][c+1],e.i);for(let a=0;a<i;a++)for(let c=0;c<s;c++)this.block(n,a,c)})}districtAt(t){const e=Math.acos(Math.max(-1,Math.min(1,t.dot(sr))))*180/Math.PI,n=Math.sin(t.x*7.1+t.y*3.3)*5+Math.sin(t.z*5.7-t.x*2.1)*4,i=e+n;return{d:i<44?"downtown":i<78?"midtown":i<108?"rows":"suburb",theta:e}}block(t,e,n){const i=Xo[t],s=Ei[i.i],r=Ei[i.j],a=-1+2*e/s,c=-1+2*(e+1)/s,l=-1+2*n/r,h=-1+2*(n+1)/r,d=Rl(t,(a+c)/2,(l+h)/2),f=new R;la(f,i.i,1);const u=f.sub(d.clone().multiplyScalar(f.dot(d))).normalize(),p=new R().crossVectors(u,d),m=(L,U)=>{const O=Rl(t,L,U),F=pt/O.dot(d);return[O.x*F,O.y*F,O.z*F]},x=L=>{const U=new R(L[0],L[1],L[2]);return[U.dot(u),U.dot(p)]},g=x(m(a,l)),M=x(m(c,l)),_=x(m(a,h)),y=x(m(c,h)),b=Math.max(Math.min(g[0],M[0]),Math.min(_[0],y[0])),T=Math.min(Math.max(g[0],M[0]),Math.max(_[0],y[0])),A=Math.max(Math.min(g[1],_[1]),Math.min(M[1],y[1])),v=Math.min(Math.max(g[1],_[1]),Math.max(M[1],y[1])),{d:w,theta:S}=this.districtAt(d);this.blocks.push({id:this.blocks.length,f:t,m:e,n,up:d,X:u,Z:p,x0:b+gs,x1:T-gs,z0:A+gs,z1:v-gs,district:w,theta:S,buildings:[]})}choosePark(){const t=sr.clone().applyAxisAngle(new R(1,-.4,.1).normalize(),62*Math.PI/180);let e=this.blocks[0];for(const c of this.blocks)c.up.dot(t)>e.up.dot(t)&&(e=c);const n=Xo[e.f],i=Math.min(e.m,Ei[n.i]-2),s=Math.min(e.n,Ei[n.j]-2);for(const c of this.blocks)c.f===e.f&&c.m>=i&&c.m<=i+1&&c.n>=s&&c.n<=s+1&&(c.district="park");const r=Ei[n.i],a=Ei[n.j];this.parks.push([e.f,-1+2*i/r,-1+2*(i+2)/r,-1+2*s/a,-1+2*(s+2)/a])}fill(t,e){if(t.district==="park"){this.park(t,e);return}const n=t.x1-t.x0,i=t.z1-t.z0,s=n>=i,r=s?n:i,a=s?i:n,c=t.district,l=()=>c==="downtown"?fe(e,18,30):c==="midtown"?fe(e,13,22):c==="rows"?fe(e,6.5,9):fe(e,15,21),h=c==="downtown"&&a<44||c==="midtown"&&a<30||c==="rows"&&a<22||c==="suburb"&&a<26,d=h?[1]:[-1,1];for(const f of d){const u=h?a:a/2;let p=0;const m=[];for(;r-p>.1;){let x=l();r-p-x<(c==="rows"?5.5:10)&&(x=r-p),m.push(x),p+=x}p=0;for(const x of m){const g=(s?t.x0:t.z0)+p+x/2,M=h?0:f*a/4,_=h?ir(t.id,7)<.5?1:-1:f;p+=x;const y=(s?(t.z0+t.z1)/2:(t.x0+t.x1)/2)+M;this.building(t,e,s,g,y,x,u,_)}}}building(t,e,n,i,s,r,a,c){const l=t.district;let h=r-(l==="rows"?.25:l==="suburb"?fe(e,6,9):fe(e,.8,1.8)),d,f=0;if(l==="suburb"?(h=Math.min(h,fe(e,8.5,11.5)),d=Math.min(a-6,fe(e,8,10.5)),f=fe(e,4,6)):l==="rows"?(d=Math.min(a-2,fe(e,12,15)),f=.3):(d=a-fe(e,.8,1.8),f=(a-d)/2),h<5||d<6)return;const u=s+c*(a/2-f-d/2),p=n?i:u,m=n?u:i,g=t.up.clone().multiplyScalar(pt).addScaledVector(t.X,p).addScaledVector(t.Z,m).clone().normalize(),M=(n?t.Z:t.X).clone().multiplyScalar(c),_=M.sub(g.clone().multiplyScalar(M.dot(g))).normalize(),y=new R().crossVectors(g,_),b=g.clone().multiplyScalar(pt),T=this.buildings.length,A=ns(T*7919+13);let v,w,S,L;const U=Math.max(0,1-t.theta/44);if(l==="downtown")v=A()<.68?"office":"apartment",w=v==="office"&&A()<.6?"glass":"masonry",S=v==="office"?3.8:3.3,L=40+330*Math.pow(U,1.35)*(.42+.58*A())+A()*24,A()<.12*U&&(L*=1.25),t.theta<16&&A()<.45&&(L*=1.4);else if(l==="midtown"){v=A()<.4?"office":"apartment",w=v==="office"&&A()<.35?"glass":"masonry",S=v==="office"?3.8:3.3;const St=Math.max(0,1-(t.theta-40)/40);L=16+60*Math.pow(A(),1.6)+50*St*A()}else if(l==="rows"){const St=A()<.22;v=St?"apartment":"row",w=St?"masonry":"row",S=3.3,L=St?fe(A,18,24):fe(A,9.6,16.5)}else v="house",w="house",S=3,L=A()<.55?6:3;(v==="office"||v==="apartment")&&(d<13||h<11)&&(v="row",w="row",S=3.3,L=Math.min(L,16.5));let O=Math.max(1,Math.round(L/S));(v==="office"||v==="apartment")&&(O=Math.max(O,4)),L=O*S;const F=[];if(L>70&&A()<.75&&h>18&&d>18){const St=L>160&&A()<.6?3:2;let Ft=0,Gt=h,ne=d;for(let Ee=0;Ee<St;Ee++){const Be=Ee===St-1?O:Math.max(Ft+3,Math.round(O*(Ee===0?fe(A,.35,.6):fe(A,.7,.88))));if(F.push({y0:Ft*S,y1:Be*S,w:Gt,d:ne}),Ft=Be,Gt=Math.max(14,Gt-fe(A,3,7)),ne=Math.max(13,ne-fe(A,3,7)),Ft>=O)break}}else F.push({y0:0,y1:L,w:h,d});const B=new Lt(Xt(A,w==="glass"?cs.glassFrame:w==="row"?cs.row:w==="house"?cs.house:cs.masonry)),Z=new Lt(w==="glass"?Xt(A,cs.glass):Xt(A,["#2c3a48","#33404a","#2b3542","#3a4652"])),K=new Lt(w==="house"?Xt(A,cs.roofs):Xt(A,cs.trim)),st=w==="glass"?fe(A,1.6,2.2):w==="house"?fe(A,2.6,3.4):fe(A,2.2,3),tt=w==="glass"?.92:fe(A,.42,.62),ot=w==="glass"?.15:fe(A,.75,.95),lt=w==="glass"?S-.55:Math.min(S-ot-.5,fe(A,1.5,1.9)),nt=L>45,D=w==="house"?"gable":l==="downtown"&&nt&&A()<.32?"spire":(l==="midtown"||l==="rows"||l==="downtown"&&!nt)&&v!=="row"&&A()<.55?"water":A()<.12?"garden":"flat",G=l==="midtown"&&v==="apartment"&&A()<.6?Xt(A,["cafe","deli","pizza","books"]):l==="rows"&&v==="apartment"&&A()<.5?Xt(A,["deli","pizza","cafe"]):"",k=d/2,V=Math.sqrt(pt*pt+k*k)-pt,P=w==="row"?fe(A,.9,1.4):w==="house"?.45:.15,I=V+P,z=P+L+(D==="spire"?L*.18:D==="gable"?2.4:6),Y=b.clone().addScaledVector(g,z/2),$=Math.hypot(h/2,d/2,z/2),ft={id:T,block:t.id,district:l,kind:v,style:w,O:b,X:y,Y:g,Z:_,w:h,d,fh:S,floors:O,tiers:F,height:L,color:B,trim:K,glass:Z,bay:st,winW:tt,sill:ot,winH:lt,stoop:I,lift:P,sag:V,water:null,roof:D,shop:G,mid:Y,rad:$,seed:T*31+7};this.buildings.push(ft),t.buildings.push(T);const ut=F[F.length-1],mt=(St,Ft,Gt)=>b.clone().addScaledVector(y,St).addScaledVector(_,Ft).addScaledVector(g,Gt);if(D==="water"){const St=fe(A,ut.w*.12,ut.w/2-2.2),Ft=fe(A,-ut.d/2+2.2,ut.d/2-2.2);ft.water=[St,Ft],this.props.push({kind:"water",p:mt(St,Ft,P+L),up:g,fwd:_,s:1})}if(D==="spire"&&this.props.push({kind:"spire",p:mt(0,0,P+L+3.2),up:g,fwd:_,s:L*.18}),D!=="gable"&&D!=="spire"&&w!=="row"){const St=1+Math.floor(A()*3);for(let Ft=0;Ft<St;Ft++)this.props.push({kind:"hvac",p:mt(fe(A,1,ut.w/2-1.5),fe(A,-ut.d/3,ut.d/3),P+L),up:g,fwd:_,s:fe(A,.8,1.3)})}if(l==="suburb")for(let St=0;St<1+Math.floor(A()*2);St++){const Ft=fe(A,-r/2+2,r/2-2),Gt=d/2+fe(A,1.5,f-1),ne=mt(Ft,Gt,0).normalize().multiplyScalar(pt);Math.abs(Ft)<h/2+1&&Gt<d/2+2||this.props.push({kind:"tree",p:ne,up:ne.clone().normalize(),fwd:_,s:fe(A,.8,1.3)})}}park(t,e){const i=ir(t.id,3)<.5;for(let s=0;s<26;s++){const r=fe(e,t.x0+1,t.x1-1),a=fe(e,t.z0+1,t.z1-1);if(i&&Math.hypot(r/(t.x1-t.x0),a/(t.z1-t.z0))<.24)continue;const c=t.up.clone().multiplyScalar(pt).addScaledVector(t.X,r).addScaledVector(t.Z,a).normalize();this.props.push({kind:"tree",p:c.clone().multiplyScalar(pt),up:c,fwd:t.Z,s:fe(e,.9,1.5)})}i&&this.props.push({kind:"pond",p:t.up.clone().multiplyScalar(pt),up:t.up.clone(),fwd:t.Z.clone(),s:Math.min(t.x1-t.x0,t.z1-t.z0)*.24});for(let s=0;s<6;s++){const r=s%2?1:-1,a=fe(e,t.x0+3,t.x1-3),c=r*((t.z1-t.z0)/2-1.4),l=t.up.clone().multiplyScalar(pt).addScaledVector(t.X,a).addScaledVector(t.Z,c).normalize();this.props.push({kind:"bench",p:l.clone().multiplyScalar(pt),up:l,fwd:t.Z.clone().multiplyScalar(-r),s:1})}}streetProps(t){const e=new R,n=new R;for(const i of this.edges){const s=this.nodes[i.a].p,r=this.nodes[i.b].p,a=Math.max(1,Math.floor((i.len-16)/22));for(let c=0;c<a;c++){const l=(8+(c+.5)*((i.len-16)/a))/i.len;for(const h of[-1,1])(c+(h>0?1:0))%2?(this.at(s,r,l,h*(ts+1),e,n),this.props.push({kind:"lamp",p:e.clone(),up:e.clone().normalize(),fwd:i.n.clone().multiplyScalar(h),s:1})):i.district!=="downtown"&&i.district!=="midtown"&&t()<.8?(this.at(s,r,l,h*(ts+.9),e,n),this.props.push({kind:"tree",p:e.clone(),up:e.clone().normalize(),fwd:n.clone(),s:fe(t,.7,1)})):t()<.15&&(this.at(s,r,l,h*(ts+.9),e,n),this.props.push({kind:"hydrant",p:e.clone(),up:e.clone().normalize(),fwd:n.clone(),s:1}))}}for(const i of this.edges)for(const s of[0,1]){const r=this.nodes[s?i.b:i.a].p,a=this.nodes[s?i.a:i.b].p,c=7.4/i.len,l=this.at(r,a,c,-5.8,e,n).clone();this.props.push({kind:"signal",p:l,up:l.clone().normalize(),fwd:n.clone(),s:1,c:i.fam*1e5+(s?i.b:i.a)})}}at(t,e,n,i,s,r){const a=t.angleTo(e),c=Math.sin(a)||1,l=Math.sin((1-n)*a)/c,h=Math.sin(n*a)/c;s.copy(t).multiplyScalar(l).addScaledVector(e,h).normalize();const d=B_.crossVectors(t,e).normalize();return r&&r.crossVectors(d,s).normalize(),i&&s.addScaledVector(d,-i/pt).normalize(),s.multiplyScalar(pt)}cell(t){return`${Math.floor(t.x/32)},${Math.floor(t.y/32)},${Math.floor(t.z/32)}`}near(t,e,n=[]){n.length=0;const i=V_.copy(t).normalize().multiplyScalar(pt),s=Math.ceil(e/32),r=Math.floor(i.x/32),a=Math.floor(i.y/32),c=Math.floor(i.z/32);for(let l=r-s;l<=r+s;l++)for(let h=a-s;h<=a+s;h++)for(let d=c-s;d<=c+s;d++){const f=this.grid.get(`${l},${h},${d}`);if(f)for(const u of f)this.buildings[u].O.distanceTo(i)<e&&n.push(u)}return n}local(t,e,n=new R){const i=e.x-t.O.x,s=e.y-t.O.y,r=e.z-t.O.z;return n.set(i*t.X.x+s*t.X.y+r*t.X.z,i*t.Y.x+s*t.Y.y+r*t.Y.z,i*t.Z.x+s*t.Z.y+r*t.Z.z)}world(t,e,n=new R){return n.copy(t.O).addScaledVector(t.X,e.x).addScaledVector(t.Y,e.y).addScaledVector(t.Z,e.z)}tierAt(t,e){for(const n of t.tiers)if(e<n.y1)return n;return null}}const B_=new R,V_=new R,qo={downtown:"Downtown",midtown:"Midtown",rows:"The Rowhouses",suburb:"The Suburbs",park:"The Park"},G_=20*60,fi={uSun:{value:new R(1,0,0)},uTime:{value:0}},Or=new R(.18,1,-.12).normalize();function H_(o,t,e=new R){const n=t.clone().sub(Or.clone().multiplyScalar(t.dot(Or))).normalize(),i=.32;return e.copy(n).applyAxisAngle(Or,(o-.5)*Math.PI*2).multiplyScalar(Math.cos(i)).addScaledVector(Or,Math.sin(i)),e.normalize()}const W_=`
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
`,X_=`
varying vec3 vSwPos;
varying vec3 vSwNor;
`,q_=`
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
`;function De(o,t={}){const e=JSON.stringify([t.vPars,t.vMain,t.fPars,t.fColor,t.fEmissive,t.interior,t.ambient,t.under,t.lamp]);return o.customProgramCacheKey=()=>e,o.onBeforeCompile=n=>{Object.assign(n.uniforms,fi,t.uniforms??{});const i=t.interior==="attr";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+X_+(i?`attribute float aIn; varying float vIn;
`:"")+(t.vPars??"")).replace("#include <project_vertex>",`#include <project_vertex>
`+q_+(i?`vIn = aIn;
`:"")+(t.vMain??"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+W_+(i?`varying float vIn;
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
        #include <lights_fragment_end>`)},o}const Y_=`
uniform vec3 uN;
uniform vec4 uPark[2];
uniform float uParkF[2];
uniform vec3 uCity;
float swHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float swNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(swHash(i), swHash(i + vec2(1, 0)), f.x), mix(swHash(i + vec2(0, 1)), swHash(i + vec2(1, 1)), f.x), f.y); }
vec3 swGround(vec3 P) {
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
  vec3 asphalt = vec3(0.20, 0.205, 0.215) * (0.9 + 0.2 * swNoise(vec2(alongA, sA) * 1.7));
  float onA = step(dA, ${Mi.toFixed(2)}), onB = step(dB, ${Mi.toFixed(2)});
  if (onA + onB > 0.5) {
    vec3 c = asphalt;
    bool box = onA > 0.5 && onB > 0.5;
    if (!box) {
      float s = onA > 0.5 ? sA : sB, other = onA > 0.5 ? dB : dA, along = onA > 0.5 ? alongA : alongB;
      // the double yellow line
      float y = abs(abs(s) - 0.14);
      if (y < 0.06 && other > ${(gs+1.2).toFixed(2)}) c = vec3(0.86, 0.68, 0.18);
      // zebra crossings, and the stop line before them
      if (other > ${(Mi+.6).toFixed(2)} && other < ${(Mi+3.4).toFixed(2)} && fract(s / 1.1) < 0.55) c = vec3(0.88);
      if (other > ${(Mi+3.7).toFixed(2)} && other < ${(Mi+4.1).toFixed(2)}) c = vec3(0.86);
      // a lane's edge
      if (abs(abs(s) - ${(Mi-.25).toFixed(2)}) < 0.05 && other > ${gs.toFixed(2)}) c = vec3(0.75);
    }
    return c;
  }
  float dm = min(dA, dB);
  if (dm < ${(Mi+.28).toFixed(2)}) return vec3(0.72, 0.71, 0.68);            // the curb
  if (dm < ${gs.toFixed(2)}) {
    if (park) return vec3(0.6, 0.56, 0.48);
    float along = dA < dB ? alongA : alongB;
    float seam = min(fract(along / 1.6), fract((dm - ${Mi.toFixed(2)}) / 1.6));
    vec3 c = t > 108.0 ? vec3(0.70, 0.68, 0.63) : vec3(0.66, 0.64, 0.60);
    c *= 0.94 + 0.08 * nz;
    if (seam < 0.025) c *= 0.82;
    return c;
  }
  if (park) {
    vec3 g = vec3(0.30, 0.50, 0.22) * (0.85 + 0.3 * swNoise(P.xy * 0.5 + P.z * 0.3));
    float path = abs(sin(al * 60.0 + sin(be * 41.0) * 2.2)) ;
    float path2 = abs(sin(be * 52.0 + sin(al * 37.0) * 2.0));
    if (min(path, path2) < 0.05) g = vec3(0.68, 0.62, 0.5);
    return g;
  }
  if (t > 108.0) return vec3(0.33, 0.52, 0.22) * (0.82 + 0.3 * nz);                  // lawns
  if (t > 78.0) return mix(vec3(0.42, 0.45, 0.3), vec3(0.5, 0.44, 0.36), nz);        // little yards
  return vec3(0.60, 0.58, 0.54) * (0.92 + 0.1 * nz);                                 // plazas
}
`,$_=`
attribute vec3 aWall;     // along the wall (m), up the building (m), the wall's width (0: a roof)
attribute vec4 aB;        // id, bay, window's share, sill
attribute vec4 aB2;       // floor height, window height, style, floors
attribute vec3 aGlass;
attribute vec3 aT;        // along the wall, world
varying vec3 vWall; varying vec4 vB; varying vec4 vB2; varying vec3 vGlass; varying vec3 vT;
`,Z_=`
vWall = aWall; vB = aB; vB2 = aB2; vGlass = aGlass;
vT = normalize(mat3(modelMatrix) * aT);
`,K_=`
varying vec3 vWall; varying vec4 vB; varying vec4 vB2; varying vec3 vGlass; varying vec3 vT;
uniform sampler2D uCut;
float bh(float a, float b, float c) { return fract(sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453); }
vec3 swWinEmit = vec3(0.0);
`,J_=`
{
  float id = vB.x;
  vec2 cut = texelFetch(uCut, ivec2(int(mod(id, 2048.0)), int(id / 2048.0)), 0).rg;
  if (vWall.y >= cut.x && vWall.y < cut.y) discard;
  if (vWall.z > 0.0) {
    float fh = vB2.x, winH = vB2.y, style = vB2.z, floors = vB2.w;
    float y = vWall.y, u = vWall.x;
    float fl = floor(y / fh), fy = y - fl * fh;
    float bays = max(1.0, floor(vWall.z / vB.y + 0.5));
    float bw = vWall.z / bays, bi = floor(u / bw), bx = u - bi * bw;
    float ww = bw * vB.z, x0 = (bw - ww) * 0.5;
    float sill = vB.w;
    bool ground = fl < 0.5;
    if (ground && style < 1.5) { sill = 0.35; winH = fh - 0.9; ww = bw * 0.86; x0 = (bw - ww) * 0.5; }
    bool win = y > 0.0 && fl < floors && bx > x0 && bx < x0 + ww && fy > sill && fy < sill + winH;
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
      // walls: a little texture; floors marked on the masonry; glass towers' frames
      float n = bh(floor(u * 2.0), floor(y * 4.0), id);
      diffuseColor.rgb *= 0.93 + 0.07 * n;
      if (style > 0.5 && style < 2.5 && fy < 0.18 && y > 0.5) diffuseColor.rgb *= 0.85;
      if (style < 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vGlass * 0.7, 0.15);
      // the top: a cornice
      if (abs(vWall.y - floors * fh) < 0.5) diffuseColor.rgb = vTrim();
    }
  } else if (vWall.z < -0.5) {
    // a sloping house roof: shingle rows
    float rr = fract(vWall.y * 3.0);
    diffuseColor.rgb = vTrim() * (0.85 + 0.15 * step(0.12, rr));
  } else {
    // a flat roof: gravel
    diffuseColor.rgb *= 0.55 + 0.1 * bh(floor(vSwPos.x * 3.0), floor(vSwPos.y * 3.0), floor(vSwPos.z * 3.0));
  }
}
`;class Q_{constructor(t,e={}){this.P=t,this.opts=e,this.cutData=new Float32Array(2048*Math.ceil(t.buildings.length/2048)*4);for(let n=0;n<this.cutData.length;n+=4)this.cutData[n]=1e6,this.cutData[n+1]=-1e6;this.cutTex=new ka(this.cutData,2048,Math.ceil(t.buildings.length/2048),Dn,In),this.cutTex.needsUpdate=!0,this.ground=this.makeGround(),this.group.add(this.ground),this.makeBuildings(),this.makeProps()}group=new Ge;ground;cutTex;cutData;buildingMeshes=[];lampPools;signalLights;signalInfo=[];own=[];cut(t,e,n){const i=t.id*4,s=n>e?e:1e6,r=n>e?n:-1e6;this.cutData[i]===s&&this.cutData[i+1]===r||(this.cutData[i]=s,this.cutData[i+1]=r,this.cutTex.needsUpdate=!0)}makeGround(){const e=[],n=[],i=new R;for(let h=0;h<6;h++){const d=e.length/3;for(let f=0;f<=96;f++)for(let u=0;u<=96;u++){const p=Math.floor(h/2),m=h%2?-1:1,x=(p+1)%3,g=(p+2)%3,M=[0,0,0];M[p]=m,M[x]=Math.tan((-1+2*u/96)*Math.PI/4),M[g]=Math.tan((-1+2*f/96)*Math.PI/4),i.set(M[0],M[1],M[2]).normalize().multiplyScalar(pt),e.push(i.x,i.y,i.z)}for(let f=0;f<96;f++)for(let u=0;u<96;u++){const p=d+f*97+u,m=p+1,x=p+96+1,g=x+1;h%2===0?n.push(p,m,g,p,g,x):n.push(p,g,m,p,x,g)}}const s=new Ce;s.setAttribute("position",new $t(e,3));const r=e.map((h,d)=>h/pt);s.setAttribute("normal",new $t(r,3)),s.setIndex(n);const a=this.P.parks.slice(0,2);for(;a.length<2;)a.push([-9,0,0,0,0]);const c=De(new ye({color:16777215}),{uniforms:{uN:{value:new R(...Ei)},uPark:{value:a.map(h=>new We(h[1],h[2],h[3],h[4]))},uParkF:{value:a.map(h=>h[0])},uCity:{value:sr},uHoles:{value:this.opts.holes??null},uNHoles:{value:this.opts.nHoles??0}},fPars:Y_+`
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
}`,fColor:`if (swHole(vSwPos)) discard;
diffuseColor.rgb = swGround(vSwPos);`});this.own.push(s,c);const l=new ie(s,c);return l.receiveShadow=!0,l}makeBuildings(){const t=[[],[],[],[],[],[]];for(const i of this.P.buildings)t[this.P.blocks[i.block].f].push(i.id);const e=De(new ye({vertexColors:!0}),{uniforms:{uCut:{value:this.cutTex}},vPars:$_+"attribute vec3 aTrim; varying vec3 vTrimC;",vMain:Z_+"vTrimC = aTrim;",fPars:K_+"varying vec3 vTrimC; vec3 vTrim() { return vTrimC; }",fColor:J_,fEmissive:"totalEmissiveRadiance += swWinEmit;"});this.own.push(e);const n=new hu({depthPacking:Rp});n.onBeforeCompile=i=>{i.uniforms.uCut={value:this.cutTex},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aWall; attribute vec4 aB; varying vec3 vWall; varying float vId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall = aWall; vId = aB.x;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uCut; varying vec3 vWall; varying float vId;`).replace("void main() {",`void main() {
  vec2 cut = texelFetch(uCut, ivec2(int(mod(vId, 2048.0)), int(vId / 2048.0)), 0).rg;
  if (vWall.y >= cut.x && vWall.y < cut.y) discard;`)},this.own.push(n);for(const i of t){if(!i.length)continue;const s=e1(i.map(a=>this.P.buildings[a])),r=new ie(s,e);r.customDepthMaterial=n,r.castShadow=!0,r.receiveShadow=!0,this.group.add(r),this.buildingMeshes.push(r),this.own.push(s)}}makeProps(){const t=this.P,e=new Map;for(const _ of t.props)this.opts.skip&&(_.kind==="lamp"||_.kind==="tree"||_.kind==="hydrant"||_.kind==="signal"||_.kind==="bench")&&this.opts.skip(_.p)||(e.get(_.kind)??e.set(_.kind,[]).get(_.kind)).push(_);const n=new Kt,i=new R,s=new R,r=(_,y,b=T=>new R(T,T,T))=>{y.forEach((T,A)=>{i.crossVectors(T.up,T.fwd).normalize(),s.crossVectors(i,T.up).normalize();const v=b(T.s);n.makeBasis(i.clone().multiplyScalar(v.x),T.up.clone().multiplyScalar(v.y),s.clone().multiplyScalar(v.z)).setPosition(T.p),_.setMatrixAt(A,n)}),_.castShadow=!0,_.receiveShadow=!0,_.computeBoundingSphere(),this.group.add(_)},a=_=>{const y=_.map(([T,A])=>{const v=T.toNonIndexed(),w=new Float32Array(v.attributes.position.count*3),S=new Lt(...A??[1,1,1]);for(let L=0;L<w.length;L+=3)w[L]=S.r,w[L+1]=S.g,w[L+2]=S.b;return v.setAttribute("color",new Ue(w,3)),v.deleteAttribute("uv"),v}),b=j_(y);return this.own.push(b),b},c=_=>{const y=De(new ye({vertexColors:!0,emissive:"#000"}));return this.own.push(y),y},l=_=>{const y=new Lt(_);return[y.r,y.g,y.b]},h=e.get("lamp")??[];{const _=new Ye(.07,.1,5.2,6).translate(0,2.6,0),y=new ae(.08,.08,1.4).translate(0,5.15,.68),b=a([[_,l("#2f3a33")],[y,l("#2f3a33")]]);r(new me(b,c(),h.length),h);const T=new ae(.34,.12,.6).translate(0,5.05,1.35),A=De(new ye({color:"#d8d2c0"}),{fEmissive:"totalEmissiveRadiance += vec3(1.0, 0.82, 0.55) * 2.2 * (1.0 - swDay(vSwPos));"});this.own.push(T,A),r(new me(T,A,h.length),h);const v=new Vn(9,9).rotateX(-Math.PI/2).translate(0,.05,1.6),w=new Tn({uniforms:fi,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform vec3 uSun; varying vec2 vUv; varying vec3 vW; void main(){ float e = dot(normalize(vW), uSun); float night = 1.0 - smoothstep(-0.16, 0.16, e); float r = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - r), 2.0) * 0.55 * night; gl_FragColor = vec4(vec3(1.0, 0.78, 0.48) * a, 1.0); }",transparent:!0,depthWrite:!1,blending:di,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.own.push(v,w),this.lampPools=new me(v,w,h.length),r(this.lampPools,h),this.lampPools.castShadow=!1,this.lampPools.receiveShadow=!1}const d=e.get("signal")??[];{const _=new Ye(.06,.08,3.6,6).translate(0,1.8,0),y=new ae(.34,.95,.3).translate(0,3.3,0),b=new ae(.26,.26,.22).translate(.25,2.4,0),T=a([[_,l("#25292c")],[y,l("#1b1e20")],[b,l("#1b1e20")]]);r(new me(T,c(),d.length),d);const A=new Ea(.1,10).translate(0,3.3,.16),v=new wn({color:16777215,toneMapped:!1});this.own.push(A,v),this.signalLights=new me(A,v,d.length),r(this.signalLights,d),this.signalLights.castShadow=!1,d.forEach(w=>this.signalInfo.push({node:(w.c??0)%1e5,fam:Math.floor((w.c??0)/1e5)}))}const f=e.get("tree")??[];{const _=new Ye(.12,.2,3.2,6).translate(0,1.6,0),y=new _s(1.7,1).translate(0,4.2,0),b=new _s(1.3,1).translate(.9,3.6,.4),T=new _s(1.2,1).translate(-.8,3.8,-.5),A=a([[_,l("#5a4030")],[y,l("#4f8a3a")],[b,l("#5c9842")],[T,l("#467d34")]]);r(new me(A,c(),f.length),f)}const u=e.get("bench")??[];if(u.length){const _=new ae(1.8,.08,.45).translate(0,.45,0),y=new ae(1.8,.45,.06).translate(0,.72,-.22),b=new ae(.06,.45,.45).translate(-.8,.22,0),T=b.clone().translate(1.6,0,0),A=a([[_,l("#7a5636")],[y,l("#7a5636")],[b,l("#222")],[T,l("#222")]]);r(new me(A,c(),u.length),u)}const p=e.get("hydrant")??[];if(p.length){const _=new Ye(.13,.15,.6,8).translate(0,.3,0),y=new jn(.13,8,4,0,Math.PI*2,0,Math.PI/2).translate(0,.6,0),b=new Ye(.05,.05,.42,6).rotateZ(Math.PI/2).translate(0,.4,0);r(new me(a([[_,l("#c33a2c")],[y,l("#c33a2c")],[b,l("#c33a2c")]]),c(),p.length),p)}const m=e.get("water")??[];if(m.length){const _=new Ye(1.5,1.5,3,12).translate(0,4.3,0),y=new ji(1.7,1.2,12).translate(0,6.4,0),b=[[_,l("#7b5a3c")],[y,l("#3a3330")]];for(const[T,A]of[[-1,-1],[1,-1],[-1,1],[1,1]])b.push([new ae(.12,2.8,.12).translate(T*1,1.4,A*1),l("#2c2a28")]);b.push([new Ye(1.6,1.6,.12,12).translate(0,2.8,0),l("#2c2a28")]),r(new me(a(b),c(),m.length),m)}const x=e.get("spire")??[];if(x.length){const _=new ji(.22,1,8).translate(0,.5,0),y=new Ye(.12,.12,.25,8).translate(0,.125,0),b=a([[_,l("#c9ccd2")],[y,l("#9aa0a8")]]);r(new me(b,c(),x.length),x,w=>new R(w*.16,w,w*.16));const T=new jn(.5,8,6).translate(0,0,0),A=De(new ye({color:"#ff3030"}),{fEmissive:"totalEmissiveRadiance += vec3(3.0, 0.1, 0.05) * step(0.5, fract(uTime * 0.5));"});this.own.push(T,A);const v=x.map(w=>({...w,p:w.p.clone().addScaledVector(w.up,w.s),s:.6}));r(new me(T,A,v.length),v)}const g=e.get("hvac")??[];if(g.length){const _=new ae(2.2,1.2,1.6).translate(0,.6,0),y=new Ye(.5,.5,.1,10).translate(.4,1.25,0);r(new me(a([[_,l("#9ea2a6")],[y,l("#55595d")]]),c(),g.length),g)}const M=e.get("pond")??[];if(M.length){const _=new Ea(1,40).rotateX(-Math.PI/2).translate(0,.06,0),y=De(new ye({color:"#2f5f7a"}),{fEmissive:"totalEmissiveRadiance += vec3(0.05, 0.12, 0.18) * swDay(vSwPos);"});this.own.push(_,y);const b=new me(_,y,M.length);r(b,M,T=>new R(T*1.4,1,T)),b.castShadow=!1}}signals(t){const e=new Lt,n=new Lt(.2,2,.6),i=new Lt(2.2,1.4,.1),s=new Lt(2.4,.15,.1);this.signalInfo.forEach((r,a)=>{const c=t(r.node,r.fam);this.signalLights.setColorAt(a,e.copy(c==="g"?n:c==="y"?i:s))}),this.signalLights.instanceColor&&(this.signalLights.instanceColor.needsUpdate=!0)}dispose(){for(const t of this.own)t.dispose();this.cutTex.dispose()}}function j_(o){const t=Object.keys(o[0].attributes);let e=0;for(const i of o)e+=i.attributes.position.count;const n=new Ce;for(const i of t){const s=o[0].attributes[i].itemSize,r=new Float32Array(e*s);let a=0;for(const c of o){const l=c.attributes[i].array;r.set(l,a),a+=l.length}n.setAttribute(i,new Ue(r,s))}return n}const t1={glass:0,masonry:1,row:2,house:3};function e1(o){const t=[],e=[],n=[],i=[],s=[],r=[],a=[],c=[],l=[],h=[],d=new R,f=new R,u=new R;for(const m of o){const x=t1[m.style],g=m.color,M=m.glass,_=m.trim,y=(b,T,A,v,w)=>{const S=t.length/3;f.set(0,0,0).addScaledVector(m.X,T[0]).addScaledVector(m.Y,T[1]).addScaledVector(m.Z,T[2]),u.set(0,0,0).addScaledVector(m.X,A[0]).addScaledVector(m.Y,A[1]).addScaledVector(m.Z,A[2]),b.forEach((L,U)=>{d.copy(m.O).addScaledVector(m.X,L[0]).addScaledVector(m.Y,L[1]+m.lift).addScaledVector(m.Z,L[2]),t.push(d.x,d.y,d.z),e.push(f.x,f.y,f.z),n.push(g.r,g.g,g.b),i.push(v[U][0],v[U][1],w),s.push(m.id,m.bay,m.winW,m.sill),r.push(m.fh,m.winH,x,m.floors),a.push(M.r,M.g,M.b),c.push(u.x,u.y,u.z),l.push(_.r,_.g,_.b)}),h.push(S,S+1,S+2,S,S+2,S+3)};m.tiers.forEach((b,T)=>{const A=b.w/2,v=b.d/2,w=T===0?-2.5:b.y0,S=b.y1;if(y([[-A,w,v],[A,w,v],[A,S,v],[-A,S,v]],[0,0,1],[1,0,0],[[0,w],[b.w,w],[b.w,S],[0,S]],b.w),y([[A,w,-v],[-A,w,-v],[-A,S,-v],[A,S,-v]],[0,0,-1],[-1,0,0],[[0,w],[b.w,w],[b.w,S],[0,S]],b.w),y([[A,w,v],[A,w,-v],[A,S,-v],[A,S,v]],[1,0,0],[0,0,-1],[[0,w],[b.d,w],[b.d,S],[0,S]],b.d),y([[-A,w,-v],[-A,w,v],[-A,S,v],[-A,S,-v]],[-1,0,0],[0,0,1],[[0,w],[b.d,w],[b.d,S],[0,S]],b.d),T===m.tiers.length-1&&m.roof==="gable"){const F=S+2.4,B=Math.hypot(v+.35,2.4);y([[-A-.35,S-.2,v+.35],[A+.35,S-.2,v+.35],[A+.35,F,0],[-A-.35,F,0]],[0,(v+.35)/B,2.4/B],[1,0,0],[[0,S],[b.w,S],[b.w,S+B],[0,S+B]],-1),y([[A+.35,S-.2,-v-.35],[-A-.35,S-.2,-v-.35],[-A-.35,F,0],[A+.35,F,0]],[0,(v+.35)/B,-2.4/B],[-1,0,0],[[0,S],[b.w,S],[b.w,S+B],[0,S+B]],-1),y([[A,S,v],[A,S,-v],[A,F,0],[A,F,0]],[1,0,0],[0,0,-1],[[0,1e4],[0,1e4],[0,1e4],[0,1e4]],.001),y([[-A,S,-v],[-A,S,v],[-A,F,0],[-A,F,0]],[-1,0,0],[0,0,1],[[0,1e4],[0,1e4],[0,1e4],[0,1e4]],.001)}else y([[-A,S,v],[A,S,v],[A,S,-v],[-A,S,-v]],[0,1,0],[1,0,0],[[0,S],[0,S],[0,S],[0,S]],0)})}const p=new Ce;return p.setAttribute("position",new $t(t,3)),p.setAttribute("normal",new $t(e,3)),p.setAttribute("color",new $t(n,3)),p.setAttribute("aWall",new $t(i,3)),p.setAttribute("aB",new $t(s,4)),p.setAttribute("aB2",new $t(r,4)),p.setAttribute("aGlass",new $t(a,3)),p.setAttribute("aT",new $t(c,3)),p.setAttribute("aTrim",new $t(l,3)),p.setIndex(h),p.computeBoundingSphere(),p}class n1{mesh;glow;uUp={value:new R(0,1,0)};uSpace={value:0};own=[];constructor(){const t=new jn(6e3,48,24),e=new Tn({uniforms:{uSun:fi.uSun,uUp:this.uUp,uSpace:this.uSpace},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz); vec4 p = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
        }`,side:gn,depthWrite:!1});this.mesh=new ie(t,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10;const n=new jn(pt*1.13,64,32),i=new Tn({uniforms:{uSun:fi.uSun,uSpace:this.uSpace},vertexShader:"varying vec3 vN; varying vec3 vW; void main(){ vN = normalize((modelMatrix * vec4(normal,0.0)).xyz); vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }",fragmentShader:`uniform vec3 uSun; uniform float uSpace; varying vec3 vN; varying vec3 vW;
        void main(){ vec3 V = normalize(cameraPosition - vW); float f = pow(1.0 - abs(dot(V, vN)), 3.0);
          float lit = smoothstep(-0.3, 0.4, dot(vN, uSun));
          vec3 c = mix(vec3(0.05, 0.06, 0.12), vec3(0.35, 0.6, 1.0), lit) * f * 1.4 * uSpace;
          gl_FragColor = vec4(c, 1.0); }`,transparent:!0,blending:di,depthWrite:!1,side:gn});this.glow=new ie(n,i),this.own.push(t,e,n,i)}update(t){this.mesh.position.copy(t),this.uUp.value.copy(t).normalize();const e=t.length()-pt;this.uSpace.value=ze.smoothstep(e,380,760)}haze(t,e){const n=t.clone().normalize().dot(fi.uSun.value),i=ze.smoothstep(n,-.18,.15),s=Math.exp(-Math.pow(n/.16,2));return e.setRGB(.03+(.72-.03)*i+.9*s*.4,.04+(.8-.04)*i+.38*s*.4,.08+(.9-.08)*i+.12*s*.4),e}dispose(){for(const t of this.own)t.dispose()}}const zr=new R,Br=new R,xs=new R;function i1(o,t,e=pt){const n=o.dot(t),i=o.lengthSq()-e*e,s=n*n-i;if(s<0)return 1/0;const r=Math.sqrt(s),a=-n-r,c=-n+r;return a>=0?a:c>=0&&i<0?c:1/0}function s1(o,t,e,n,i){xs.subVectors(t,o.O),zr.set(xs.dot(o.X),xs.dot(o.Y)-o.lift,xs.dot(o.Z)),Br.set(e.dot(o.X),e.dot(o.Y),e.dot(o.Z));let s=n;for(let r=0;r<o.tiers.length;r++){const a=o.tiers[r],c=[-a.w/2,r===0?-3:a.y0,-a.d/2],l=[a.w/2,a.y1+(r===o.tiers.length-1&&o.roof==="gable"?1.2:0),a.d/2];let h=-1/0,d=1/0,f=-1,u=0;const p=[zr.x,zr.y,zr.z],m=[Br.x,Br.y,Br.z];let x=!1;for(let M=0;M<3;M++){if(Math.abs(m[M])<1e-9){if(p[M]<c[M]||p[M]>l[M]){x=!0;break}continue}let _=(c[M]-p[M])/m[M],y=(l[M]-p[M])/m[M],b=-1;if(_>y){const T=_;_=y,y=T,b=1}if(_>h&&(h=_,f=M,u=b),y<d&&(d=y),h>d){x=!0;break}}if(x||d<0)continue;const g=h>=0?h:0;g<s&&(s=g,i.set(0,0,0),f>=0&&i.setComponent(f,u))}return s}const Vr=new R;function o1(o,t,e,n=5e3){let i=i1(t,e,pt),s=null;const r=new R;i<n&&r.copy(t).addScaledVector(e,i).normalize();for(const c of o.buildings){xs.subVectors(c.mid,t);const l=xs.dot(e);if(l<-c.rad||l-c.rad>Math.min(i,n)||xs.lengthSq()-l*l>c.rad*c.rad)continue;const h=s1(c,t,e,Math.min(i,n),Vr);h<i&&h<n&&(i=h,s=c,r.set(0,0,0).addScaledVector(c.X,Vr.x).addScaledVector(c.Y,Vr.y).addScaledVector(c.Z,Vr.z))}if(!(i<n))return null;const a=t.clone().addScaledVector(e,i);return{t:i,point:a,normal:r,building:s,roof:!!s&&r.dot(s.Y)>.7}}const de=0,Yo=1,bu=2,kc=3,wu=4,fh=5,oi=1,Wi=2,qn=4,r1=8,Xi=16,hs=32,Ht=o=>new Lt(o),On=["#8a6243","#a57a52","#6f4e37","#c09a6b","#5b4033"].map(Ht),wo=["#5a7d9a","#9a5a5a","#6a8a5a","#c9a24a","#7a6a9a","#d08a6a","#4a6a6a","#b85c7a","#e0d6c4","#3e4a5c"].map(Ht),a1=["#ece6da","#e8e2d0","#dfe6e8","#efe2d2","#e6ecdf","#f1ece4","#e4dce8"].map(Ht),l1=["#9a7350","#b08a62","#7d5a3e","#c4a37a","#8c8f94"].map(Ht),c1=["#6f7479","#8a8478","#5f6870","#7c766c"].map(Ht),ai=Ht("#f2f0ea"),Gr=Ht("#2a2c30"),$o=Ht("#9aa2ab"),Hr=Ht("#a8a49c"),h1=Ht("#9cc4d4"),Wr=Ht("#8c8a86"),Xr=Ht("#3b3d40"),Vf=Ht("#1c2430"),Gf=Ht("#4f8a3a"),f1=Ht("#b5654a"),d1=Ht("#dfe3e4");Ht("#b9b3a6");const u1=Ht("#b8964a");class dh{constructor(t){this.b=t,this.fh=t.fh,this.floors=t.floors,this.H=t.floors*t.fh,this.minW=Math.min(...t.tiers.map(n=>n.w)),this.minD=Math.min(...t.tiers.map(n=>n.d)),this.minW;const e=this.minD;if(t.kind==="office"||t.kind==="apartment"){const n=t.floors>30?2:t.floors>6?1:0,i=.15+2.5+.15+n*2.25,s=6.4;let r=Math.max(-.75,-e/2+.3+s);r=Math.min(r,e/2-2.2);const a=r-s,c=-i/2;this.core={x0:c,x1:c+i,z0:a,z1:r};const l=c+.15,h=l+2.5,d=12,f=this.fh/2/d;this.stair={kind:"switch",x0:l,x1:h,z0:a+.15,z1:r-.15,n:d,rise:f,tread:(s-.3-2.5)/d};for(let u=0;u<n;u++){const p=h+.15+u*2.25,m=p+2.1;this.lifts.push({x0:p,x1:m,z0:a+.15,z1:a+.15+2.1,door0:p+.5,door1:m-.5})}t.kind==="apartment"&&(this.corr=[r,r+1.5])}else{const n=Math.round(this.fh/.18),i=this.fh/n,s=.25,r=-t.w/2+.25,a=r+1,c=t.d/2-1.5;this.stair={kind:"straight",x0:r,x1:a,z0:c-n*s,z1:c,n,rise:i,tread:s}}}fh;floors;H;stair;lifts=[];core=null;corr=null;minW;minD;doorX(){const t=this.b,{n:e,bw:n}=this.bays(t.w,0),i=t.kind==="row"?0:t.shop&&e>=3?e-1:Math.floor(e/2);return-t.w/2+(i+.5)*n}tier(t){const e=t*this.fh+.1;for(const n of this.b.tiers)if(e<n.y1)return n;return this.b.tiers[this.b.tiers.length-1]}floor(t,e,n=!1,i=!1){const s=[],r=[],a=[],c=[],l=this.b,h=this.fh,d=t*h,f=d+h,u=ns(l.seed*1e3+t*7+1),p=(U,O,F,B,Z,K,st,tt=de,ot=0,lt=0,nt=!1)=>{const D={x0:Math.min(U,B),y0:Math.min(O,Z),z0:Math.min(F,K),x1:Math.max(U,B),y1:Math.max(O,Z),z1:Math.max(F,K),c:st,k:tt,ref:ot,out:lt,furn:nt};return s.push(D),D};if(t>=this.floors)return this.roof(p,a,u),{parts:s,seats:r,acts:a,swings:c};const m=this.tier(t),x=m.w,g=m.d,M=x/2,_=g/2,y=f-.3,b=Xt(u,a1),A=l.kind==="apartment"||l.kind==="row"||l.kind==="house"?Xt(u,l1):Xt(u,c1),v=[],w=this.stair;t>0&&(w.kind==="switch"?n||v.push([w.x0,w.z0,w.x1,w.z1-1.25]):n||v.push([w.x0,w.z0,w.x1,w.z1]));for(const U of this.lifts)v.push([U.x0,U.z0,U.x1,U.z1]);const S=t===0?-(l.lift+l.sag)-1.2:d-.3,L=.25;for(const[U,O,F,B]of Cl([-M+L,-_+L,M-L,_-L],v))p(U,S,O,F,d,B,A,de,0,t===0?r1:0);if(t===0)for(const U of this.lifts)p(U.x0,S,U.z0,U.x1,d-.02,U.z1,Hr);if(i){const U=p(-M+L,y,-_+L,M-L,f,_-L,ai);U.ghost=!0}if(e&&!i)for(const[U,O,F,B]of Cl([-M+.25,-_+.25,M-.25,_-.25],p1(this,t)))p(U,y-.02,O,F,y,B,ai).ghost=!0;if(this.walls(t,x,g,p,a,c,b),w.kind==="switch"?this.switchStair(t,p,b):this.straightStair(t,p),this.liftShafts(t,p,a),e){const U=new m1(p,r,u,t,d,y,b);l.kind==="office"?this.officeFloor(t,U,x,g,a,c):l.kind==="apartment"?this.apartmentFloor(t,U,x,g,a,c):this.homeFloor(t,U,x,g,a,c)}return{parts:s,seats:r,acts:a,swings:c}}bays(t,e){const n=this.b,i=Math.max(1,Math.round(t/n.bay)),s=t/i;let r=s*n.winW,a=n.sill,c=n.winH;e===0&&(n.style==="glass"||n.style==="masonry")&&(a=.35,c=this.fh-.9,r=s*.86);const l=(s-r)/2;return{n:i,bw:s,ww:r,x0:l,sill:a,winH:c}}walls(t,e,n,i,s,r,a){const c=this.b,l=this.fh,h=t*l,d=h+l,f=.25,u=c.color,p=e/2,m=n/2,x=[{name:"front",width:e,at:M=>[-p+M,m],inward:[0,-1],out:Xi},{name:"back",width:e,at:M=>[p-M,-m],inward:[0,1],out:hs},{name:"right",width:n,at:M=>[p,m-M],inward:[-1,0],out:oi},{name:"left",width:n,at:M=>[-p,-m+M],inward:[1,0],out:Wi}];let g=0;if(t===0){const M=-(c.lift+c.sag)-1.2,_=c.color.clone().multiplyScalar(.72);i(-p,M,m-f,p,0,m,_,de,0,Xi),i(-p,M,-m,p,0,-m+f,_,de,0,hs),i(p-f,M,-m+f,p,0,m-f,_,de,0,oi),i(-p,M,-m+f,-p+f,0,m-f,_,de,0,Wi)}for(const[M,_]of x.entries()){const{n:y,bw:b,ww:T,x0:A,sill:v,winH:w}=this.bays(_.width,t),S=(F,B,Z,K)=>{if(B-F<.01||K-Z<.01||M>=2&&(F=Math.max(F,f),B=Math.min(B,_.width-f),B<=F))return;const[st,tt]=_.at(F),[ot,lt]=_.at(B),nt=_.inward[0]*f,D=_.inward[1]*f;i(st,Z,tt,ot+nt,K,lt+D,u,de,0,_.out).cIn=a},L=t===0&&_.name==="front"?c.kind==="row"?0:c.shop&&y>=3?y-1:Math.floor(y/2):-1,U=t===0&&_.name==="front"&&c.shop&&y>=3?0:-1;let O=0;for(let F=0;F<y;F++){const B=F*b,Z=B+A,K=B+A+T;if(F===L||F===U){const P=c.kind==="house"||c.kind==="row"?1:F===U?1.2:Math.min(2.2,b-.3),I=B+(b-P)/2,z=I+P;if(S(O,I,h,d),S(I,z,h+2.45,d),c.kind==="house"||c.kind==="row"){const[Y,$]=_.at(I),[ft,ut]=_.at(z),mt={x0:Math.min(Y,ft),y0:h,z0:Math.min($,ut)-.16,x1:Math.max(Y,ft),y1:h+2.42,z1:Math.max($,ut)-.1,c:Ht("#5a2d24"),k:kc,ref:9e5+F,out:0};r.push({ref:mt.ref,f:t,box:mt,hx:mt.x0,hz:(mt.z0+mt.z1)/2,dir:1,kind:"door"}),s.push({x:(mt.x0+mt.x1)/2,y:h+1.1,z:mt.z1+.1,kind:"door",ref:mt.ref,f:t}),Hf(i,{...mt,c:null})}if(t===0){const Y=_.at(I)[0],$=_.at(z)[0];this.stoop(Math.min(Y,$)-.3,Math.max(Y,$)+.3,m,i)}O=z;continue}S(O,Z,h,d),S(Z,K,h,h+v),S(Z,K,h+v+w,d),O=K;const[st,tt]=_.at(Z),[ot,lt]=_.at(K),nt=_.inward[0],D=_.inward[1],G=.12,k={x0:Math.min(st,ot)+(nt?nt*G-.025:0),x1:Math.max(st,ot)+(nt?nt*G+.025:0),y0:h+v,y1:h+v+w,z0:Math.min(tt,lt)+(D?D*G-.025:0),z1:Math.max(tt,lt)+(D?D*G+.025:0),c:null,k:Yo,ref:0,out:0};if(t>0||c.kind==="house"||c.kind==="row"){k.k=bu,k.ref=t*1e3+M*200+g++;const[P,I]=[st+nt*G,tt+D*G];r.push({ref:k.ref,f:t,box:k,hx:P,hz:I,dir:1,kind:"window"}),s.push({x:(k.x0+k.x1)/2,y:(k.y0+k.y1)/2,z:(k.z0+k.z1)/2,kind:"window",ref:k.ref,f:t})}Hf(i,k)}S(O,_.width,h,d)}}stoop(t,e,n,i){const s=this.b.stoop,r=this.b;if(s<.05)return;let a=Math.max(1,Math.ceil(s/.18));const c=s/a,l=250;for(;a<40&&-(a-1)*c>-(r.lift+Math.sqrt(l*l+(n+a*.3)**2)-l)+.02;)a++;const h=this.b.style==="row"?this.b.color.clone().multiplyScalar(.8):Ht("#b9b2a6");for(let d=0;d<a;d++){const f=-d*c;i(t,-s-.6,n+d*.3,e,f,n+(d+1)*.3,h,de,0,qn|Xi|oi|Wi)}if(this.b.style==="row"&&a>2)for(const d of[t,e-.08])i(d,-s,n,d+.08,.9,n+a*.3,Xr,de,0,oi|Wi|qn)}switchStair(t,e,n){const i=this.stair,s=this.fh,r=t*s,a=r+s,{x0:c,x1:l,z0:h,z1:d,n:f,rise:u,tread:p}=i,m=(l-c-.1)/2,x=d-1.25,g=.15;e(c-g,r,h-g,l+g,a,h,n),e(c-g,r,d,l+g,a,d+g,n),e(c-g,r,h,c,a,d,n),e(l,r,h,l+g,a,x+.1,n),e(l,r+2.3,x+.1,l+g,a,d,n);for(let M=0;M<f;M++){const _=r+(M+1)*u;e(c,_-.3,x-(M+1)*p,c+m,_,x-M*p,Wr)}e(c,r+s/2-.3,h,l,r+s/2,h+1.25,Wr);for(let M=0;M<f;M++){const _=r+s/2+(M+1)*u;e(l-m,_-.3,h+1.25+M*p,l,_,h+1.25+(M+1)*p,Wr)}e(c+m,r,h+1.25,l-m,a-.4,x,Xr)}straightStair(t,e){const n=this.stair,i=this.fh,s=t*i,{x0:r,x1:a,z0:c,z1:l,n:h,rise:d,tread:f}=n;if(!(t>=this.floors-(this.b.kind==="house"?1:0))){for(let u=0;u<h;u++){const p=s+(u+1)*d;e(r,Math.max(s,p-.3),l-(u+1)*f,a,p,l-u*f,Wr)}(t+1<this.floors||this.b.kind==="row")&&e(a,s+i,c,a+.06,s+i+1,l-.1,Xr)}}liftShafts(t,e,n){const i=t*this.fh,s=i+this.fh,r=.15;this.lifts.forEach((a,c)=>{e(a.x0-r,i,a.z0-r,a.x1+r,s,a.z0,Hr),e(a.x0-r,i,a.z0,a.x0,s,a.z1+r,Hr),e(a.x1,i,a.z0,a.x1+r,s,a.z1+r,Hr),e(a.x0,i,a.z1,a.door0,s,a.z1+r,$o),e(a.door1,i,a.z1,a.x1,s,a.z1+r,$o),e(a.door0,i+2.3,a.z1,a.door1,s,a.z1+r,$o),e(a.door0,i,a.z1+.03,a.door1,i+2.3,a.z1+.12,null,wu,t*10+c),n.push({x:a.door1+.25,y:i+1.15,z:a.z1+r+.02,kind:"call",ref:t*10+c,f:t,lift:c})})}officeFloor(t,e,n,i,s,r){const a=this.core,c=n/2,l=i/2,h=.3;if(t===0){e.reception(0,Math.min(l-3.2,a.z1+2.2),Math.PI),e.plant(-c+1,l-1),e.plant(c-1,l-1),e.plant(-c+1,-l+1),e.plant(c-1,-l+1),e.bench(-c+1.2,0,Math.PI/2),e.bench(c-1.2,0,-Math.PI/2),e.rug(-2,a.z1+1,2,l-1.5,Ht("#7a2e2e"));return}const d=3.8,f=3.6,u=[[a.x0-1.4,a.z0-1.4,a.x1+1.4,a.z1+2.6]],p=Math.min(6,n/3),m=Math.min(4.5,i/3),x=-c+h,g=-l+h;n>16&&i>14&&(e.glassRoom(x,g,x+p,g+m),e.meeting(x+p/2,g+m/2,p-1.4,m-1.6),u.push([x-1,g-1,x+p+1.2,g+m+1.2])),e.counter(c-h-3.2,-l+h,c-h,-l+h+.62,!0),e.fridge(c-h-4,-l+h+.35,0),u.push([c-h-4.8,-l,c,-l+h+2.2]);for(let M=-c+2.2;M+2.2<c;M+=d)for(let _=-l+2;_+1.6<l;_+=f)if(!u.some(([y,b,T,A])=>M+1.6>y&&M-1.6<T&&_+1.6>b&&_-1.6<A)){if(e.r()<.12){e.plant(M,_);continue}e.desks(M,_)}e.plant(-c+.8,l-.8),e.plant(c-.8,l-.8)}apartmentFloor(t,e,n,i,s,r){const a=this.core,[c,l]=this.corr,h=n/2,d=i/2,f=.12,u=e.y0,p=e.ceil;e.wallC;const m=[];if(d-l>=3.2){const _=Math.max(1,Math.floor(n/7)),y=n/_;for(let b=0;b<_;b++)m.push({x0:-h+b*y,x1:-h+(b+1)*y,z0:l,z1:d,door:-h+b*y+y/2,side:1})}const g=a.x0+h,M=h-a.x1;if(c+d>=3.2&&(g>=3.2&&m.push({x0:-h,x1:a.x0,z0:-d,z1:c,door:a.x0-.9,side:-1}),M>=3.2&&m.push({x0:a.x1,x1:h,z0:-d,z1:c,door:a.x1+.9,side:-1})),t===0){const _=this.b.shop?Math.max(-h+4,h-5.5):-h,y=m.filter(b=>b.side===1);for(const b of y)m.splice(m.indexOf(b),1);this.b.shop&&(e.wall(_,u,l,_+f,p,d-.25),e.wall(-h,u,l,_,p,l+f),e.shop(this.b.shop,-h+.25,l+f,_,d-.25)),e.mailboxes(h-.5,(l+d)/2),e.plant(_+.8,d-.9),e.rug(_+1.5,l+.4,h-1.5,d-1.2,Ht("#3e4a6a"))}for(const _ of m){const y=_.side===1?_.z0:_.z1,b=_.side===1?y:y-f,T=b+f;e.wall(_.x0,u,b,_.door-.5,p,T),e.wall(_.door+.5,u,b,_.x1,p,T),e.wall(_.door-.5,u+2.15,b,_.door+.5,p,T);const A=5e5+t*100+m.indexOf(_),v={x0:_.door-.48,y0:u,z0:b+.03,x1:_.door+.48,y1:u+2.12,z1:T-.03,c:Xt(e.r,On),k:kc,ref:A,out:0};r.push({ref:A,f:t,box:v,hx:v.x0,hz:(v.z0+v.z1)/2,dir:_.side===1?-1:1,kind:"door"}),e.put({...v,c:null}),s.push({x:_.door,y:u+1.1,z:_.side===1?b:T,kind:"door",ref:A,f:t}),_.side===1&&_.x1<h-.5&&e.wall(_.x1-f/2,u,_.z0,_.x1+f/2,p,_.z1-.25),e.unit(_.x0+(_.x0<=-h+.01?.25:f/2),_.side===1?_.z0+f:_.z0+.25,_.x1-(_.x1>=h-.01?.25:f/2),_.side===1?_.z1-.25:_.z1-f,_.side,_.door)}}homeFloor(t,e,n,i,s,r){const a=n/2,c=i/2,h=this.stair.x1+.9,d=a-.25,f=-c+.25,u=c-.25,p=0,m=.12;e.wall(h-.9+.9,e.y0,p-m/2,h+.6,e.ceil,p+m/2),e.wall(h+1.5,e.y0,p-m/2,d,e.ceil,p+m/2);const x=t===this.floors-1;if(t===0&&this.floors===1){e.living(h,p+m,d,u,1);const g=(h+d)/2;e.wall(g,e.y0,f,g+m,e.ceil,p-m-1),e.kitchen(h,f,g,p-m,-1),e.bedroom(g+m,f,d,p-m,-1)}else t===0?(e.living(h,p+m,d,u,1),e.kitchen(h,f,d,p-m,-1)):!x||this.floors<=2?(e.bedroom(h,p+m,d,u,1),d-h>5?(e.bath(h,f,h+2.4,p-m,-1),e.wall(h+2.4,e.y0,f,h+2.4+m,e.ceil,p-m-1),e.bedroom(h+2.6,f,d,p-m,-1)):e.bath(h,f,d,p-m,-1)):(e.living(h,p+m,d,u,1),e.bedroom(h,f,d,p-m,-1))}roof(t,e,n){const i=this.b,s=this.H,r=i.tiers[i.tiers.length-1],a=r.w/2,c=r.d/2;if(i.roof==="gable"){for(let m=0;m<5;m++){const x=(m+1)/5,g=(c+.35)*(1-x*.92),M=t(-a-.35,s-.2,-g,a+.35,s+2.4*x,g,null);M.ghost=!1}return}const l=this.stair,h=[];l.kind==="switch"?h.push([l.x0,l.z0,l.x1,l.z1-1.25]):h.push([l.x0,l.z0,l.x1,l.z1]);for(const m of this.lifts)h.push([m.x0,m.z0,m.x1,m.z1]);const d=i.color.clone().multiplyScalar(.55);for(const[m,x,g,M]of Cl([-a+.25,-c+.25,a-.25,c-.25],h))t(m,s-.3,x,g,s,M,d,de,0,qn);i.tiers.forEach((m,x)=>{const g=x===i.tiers.length-1?s:m.y1,M=m.w/2,_=m.d/2,y=.25,b=1.05,T=i.trim;t(-M,g,_-y,M,g+b,_,T,de,0,Xi|qn),t(-M,g,-_,M,g+b,-_+y,T,de,0,hs|qn),t(-M,g,-_+y,-M+y,g+b,_-y,T,de,0,Wi|qn),t(M-y,g,-_+y,M,g+b,_-y,T,de,0,oi|qn)});const f=3,u=.15,p=i.color.clone().multiplyScalar(.8);if(l.kind==="switch"){const m=l.z1-1.25;if(t(l.x0-u,s,l.z0-u,l.x1+u,s+f,l.z0,p,de,0,hs),t(l.x0-u,s,l.z1,l.x1+u,s+f,l.z1+u,p,de,0,Xi),t(l.x0-u,s,l.z0,l.x0,s+f,l.z1,p,de,0,Wi),t(l.x1,s,l.z0,l.x1+u,s+f,m+.1,p,de,0,oi),t(l.x1,s+2.3,m+.1,l.x1+u,s+f,l.z1,p,de,0,oi),t(l.x0-u,s+f,l.z0-u,l.x1+u,s+f+.2,l.z1+u,d,de,0,qn),this.lifts.length){const x=this.lifts[0],g=this.lifts[this.lifts.length-1];t(x.x0-u,s,x.z0-u,g.x1+u,s+2.6,g.z1+u,p,de,0,oi|Xi|qn|hs)}}else{const m=l.z0-1.2;t(l.x0-u,s,m-u,l.x1+1.2,s+2.6,m,p,de,0,hs),t(l.x0-u,s,m,l.x0,s+2.6,l.z1+u,p,de,0,Wi),t(l.x0-u,s,l.z1,l.x1+1.2,s+2.6,l.z1+u,p,de,0,Xi),t(l.x1+1.2,s+2.2,m,l.x1+1.35,s+2.6,l.z1,p,de,0,oi),t(l.x1,s,l.z0+.3,l.x1+.06,s+1,l.z1,Xr),t(l.x0-u,s+2.6,m-u,l.x1+1.35,s+2.8,l.z1+u,d,de,0,qn)}if(Eu(i)&&l.kind==="switch"){const m=(l.z0+l.z1)/2,x=l.x0-.3,g=x-.6;t(g,s,m-.55,x,s+2,m+.55,Ht("#c8322a"),de,0,oi|Wi|qn|Xi|hs),t(g-.02,s+.6,m-.08,g,s+1.6,m+.08,Ht("#f2efe6"),de,0,63),t(g-.02,s+.6,m-.3,g,s+.75,m+.3,Ht("#f2efe6"),de,0,63),t(g-.02,s+1.85,m-.5,g,s+1.95,m+.5,Ht("#ffd24a"),de,0,63),e.push({x:g-.1,y:s+1.2,z:m,kind:"locker",ref:i.id,f:this.floors})}if(i.water){const[m,x]=i.water;t(m-1.5,s,x-1.5,m+1.5,s+5.8,x+1.5,null)}}}function Hf(o,t){o(t.x0,t.y0,t.z0,t.x1,t.y1,t.z1,t.c,t.k,t.ref,t.out)}function p1(o,t){const e=o.stair,n=[];e.kind==="switch"?n.push([e.x0,e.z0,e.x1,e.z1-1.25]):t+1<o.floors&&n.push([e.x0,e.z0,e.x1,e.z1]);for(const i of o.lifts)n.push([i.x0,i.z0,i.x1,i.z1]);return n}function Cl(o,t){const e=[o[0],o[2]];for(const i of t)i[0]>o[0]&&i[0]<o[2]&&e.push(i[0]),i[2]>o[0]&&i[2]<o[2]&&e.push(i[2]);e.sort((i,s)=>i-s);const n=[];for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1];if(r-s<1e-4)continue;const a=(s+r)/2,c=t.filter(h=>a>h[0]&&a<h[2]).map(h=>[Math.max(h[1],o[1]),Math.min(h[3],o[3])]).sort((h,d)=>h[0]-d[0]);let l=o[1];for(const[h,d]of c)h>l&&n.push([s,l,r,h]),l=Math.max(l,d);l<o[3]&&n.push([s,l,r,o[3]])}return n}class m1{constructor(t,e,n,i,s,r,a){this.box=t,this.seats=e,this.r=n,this.f=i,this.y0=s,this.ceil=r,this.wallC=a}b(t,e,n,i,s,r,a,c=de){return this.box(t,this.y0+e,n,i,this.y0+s,r,a,c,0,0,!0)}at(t,e,n,i,s,r,a,c=0){const l=Math.round(c/(Math.PI/2))&1,h=(l?i:n)/2,d=(l?n:i)/2;return this.b(t-h,s,e-d,t+h,r,e+d,a)}seat(t,e,n,i,s,r){this.seats.push({x:t,y:this.y0+e,z:n,yaw:i,pose:s,where:r,f:this.f})}wall(t,e,n,i,s,r){return i-t<.02||r-n<.02?null:this.box(t,e,n,i,s,r,this.wallC,de,0,0,!0)}put(t){return this.box(t.x0,t.y0,t.z0,t.x1,t.y1,t.z1,t.c,t.k,t.ref,t.out,!0)}rug(t,e,n,i,s){const r=this.b(t,0,e,n,.015,i,s,fh);r.ghost=!0}plant(t,e){this.at(t,e,.45,.45,0,.45,f1),this.at(t,e,.7,.7,.45,1.25,Gf),this.at(t,e,.45,.45,1.25,1.6,Gf)}bench(t,e,n){this.at(t,e,1.8,.5,0,.45,Xt(this.r,On),n),this.seat(t,.45,e,n+Math.PI,"sit","lobby")}reception(t,e,n){this.at(t,e,3,.7,0,1.1,Xt(this.r,On)),this.at(t,e-.1,3,.5,1.1,1.14,Ht("#e8e4da")),this.seat(t,0,e-1,n+Math.PI,"stand","lobby")}glassRoom(t,e,n,i){const s=(r,a,c,l)=>this.box(r,this.y0,a,c,this.ceil,l,h1,Yo,0,0,!0);s(n-.05,e,n+.05,i-1),s(t,i-.05,n+.05,i+.05)}meeting(t,e,n,i){this.at(t,e,Math.max(1.2,n),Math.max(.9,i),.72,.76,Xt(this.r,On)),this.at(t,e,.3,.3,0,.72,Gr);const s=Math.max(1,Math.floor(n/.8));for(let r=0;r<s;r++){const a=t-n/2+(r+.5)*(n/s);for(const c of[-1,1])this.chair(a,e+c*(i/2+.4),c<0?0:Math.PI),this.r()<.35&&this.seat(a,.46,e+c*(i/2+.4),c<0?0:Math.PI,"sit","office")}}chair(t,e,n){const i=Gr;this.at(t,e,.48,.48,.42,.48,i);const s=t-Math.sin(n)*.22,r=e-Math.cos(n)*.22;this.at(s,r,.46,.06,.48,.95,i,n),this.at(t,e,.08,.08,0,.42,i)}desks(t,e){const n=Xt(this.r,[Ht("#e6e2d8"),Ht("#c9b08a"),Ht("#ffffff"),Ht("#9c7a56")]);for(const i of[-1,1])for(const s of[-1,1]){const r=t+i*.72,a=e+s*.38;this.at(r,a,1.4,.7,.71,.75,n),this.at(r-.66,a,.05,.7,0,.71,n),this.at(r+.66,a,.05,.7,0,.71,n),this.at(r,a-s*.15,.56,.04,.85,1.18,Vf),this.at(r,a-s*.15,.06,.06,.75,.85,Gr);const c=a+s*.62,l=s>0?Math.PI:0;this.chair(r,c,l),this.r()<.55&&this.seat(r,.46,c,l,"type","office")}this.at(t,e,2.9,.04,.75,1.15,Ht("#9fa8a0"))}counter(t,e,n,i,s=!1){this.b(t,0,e,n,.86,i,Xt(this.r,[Ht("#f0eee8"),Ht("#5d6b7a"),Ht("#8a6a4a"),Ht("#3f5f52")])),this.b(t-.02,.86,e-.02,n+.02,.92,i+.02,Xt(this.r,[Ht("#2e2e30"),Ht("#e8e4dc"),Ht("#c7b9a2")])),s&&this.at((t+n)/2,(e+i)/2,.5,.36,.92,.94,$o)}fridge(t,e,n){this.at(t,e,.72,.7,0,1.82,Xt(this.r,[Ht("#e9e9e6"),$o,Ht("#c94a3a")]),n)}table(t,e,n){const i=Xt(this.r,On);this.at(t,e,1.2,.8,.72,.76,i),this.at(t,e,.1,.1,0,.72,i);const s=[[0,-.7,0],[0,.7,Math.PI],[-.9,0,Math.PI/2],[.9,0,-Math.PI/2]];for(let r=0;r<n;r++){const[a,c,l]=s[r];this.chair(t+a,e+c,l),this.r()<.4&&this.seat(t+a,.46,e+c,l,"sit","home")}}sofa(t,e,n,i=2){const s=Xt(this.r,wo),r=Math.sin(n),a=Math.cos(n),c=Math.abs(r)>.5?Math.PI/2:0;this.at(t,e,i,.9,0,.42,s,c),this.at(t-r*.36,e-a*.36,i,.2,.42,.85,s,c),this.at(t+(c?0:-i/2+.1),e+(c?-i/2+.1:0),c?.9:.2,c?.2:.9,.42,.62,s),this.at(t+(c?0:i/2-.1),e+(c?i/2-.1:0),c?.9:.2,c?.2:.9,.42,.62,s);const l=Math.floor(i/.75);for(let h=0;h<l;h++){const d=-i/2+(h+.5)*(i/l);this.r()<.45&&this.seat(t+(c?0:d)+r*.05,.42,e+(c?d:0)+a*.05,n,"sit","home")}}tv(t,e,n){const i=Math.abs(Math.sin(n))>.5?Math.PI/2:0;this.at(t,e,1.5,.42,0,.5,Xt(this.r,On),i),this.at(t,e,1.15,.05,.62,1.28,Vf,i)}bed(t,e,n){const i=Math.sin(n),s=Math.cos(n),r=Math.abs(i)>.5?Math.PI/2:0;this.at(t,e,1.5,2,0,.32,Xt(this.r,On),r),this.at(t,e,1.46,1.96,.32,.55,ai,r),this.at(t+i*.35,e+s*.35,1.48,1.2,.55,.6,Xt(this.r,wo),r),this.at(t-i*.98,e-s*.98,r?.1:1.6,r?1.6:.1,0,1.05,Xt(this.r,On)),this.at(t-i*.75,e-s*.75,r?.35:1.1,r?1.1:.35,.55,.68,ai),this.seats.push({x:t+i*.2,y:this.y0+.62,z:e+s*.2,yaw:n,pose:"lie",where:"home",f:this.f})}dresser(t,e,n){this.at(t,e,1.2,.5,0,.9,Xt(this.r,On),n)}shelf(t,e,n){const i=Xt(this.r,On);this.at(t,e,.9,.35,0,1.9,i,n);for(let s=0;s<4;s++)this.at(t,e,.8,.3,.3+s*.42,.55+s*.42,Xt(this.r,wo),n)}mailboxes(t,e){this.at(t,e,.3,1.6,.6,1.8,u1)}unit(t,e,n,i,s,r){const a=n-t,c=i-e,l=.12,h=s===1?e:i,d=s===1?i:e,f=(u,p)=>[Math.min(u,p),Math.max(u,p)];if(c>=6&&a>=5){const u=Math.min(3,c*.42),p=h+s*u,m=ze.clamp(r,t+.7,n-.7);this.wall(t,this.y0,p-l/2,m-.5,this.ceil,p+l/2),this.wall(m+.5,this.y0,p-l/2,n,this.ceil,p+l/2);const x=Math.min(2.4,a*.35),g=m>(t+n)/2,M=g?t:n-x,_=g?t+x:n,y=g?_:M-l,[b,T]=f(h,p-s*.95);this.wall(y,this.y0,b,y+l,this.ceil,T);const[A,v]=f(h,p-s*l/2);this.bath(M,A,_,v,s),this.kitchen(g?_+l:t,A,g?n:M-l,v,s,!0);const w=t+a*.58,[S,L]=f(p+s*1,d);this.wall(w,this.y0,S,w+l,this.ceil,L);const[U,O]=f(p+s*l/2,d);this.living(t,U,w,O,s),this.bedroom(w+l,U,n,O,s)}else{this.living(t,e,t+a*.55,i,s),this.bedroom(t+a*.55,e,n,i,s,!0);const[u,p]=f(h+s*.1,h+s*.72);this.counter(t+.2,u,t+Math.min(2.4,a*.4),p,!0)}}living(t,e,n,i,s){const r=(t+n)/2,a=(e+i)/2,c=n-t,l=i-e;if(c>=l)this.sofa(t+.55,a,Math.PI/2,Math.min(2,l-.6)),this.tv(n-.3,a,-Math.PI/2),this.at(r-.1,a,.55,1,0,.4,Xt(this.r,On));else{const h=s;this.sofa(r,h===1?e+.55:i-.55,h===1?0:Math.PI,Math.min(2,c-.6)),this.tv(r,h===1?i-.3:e+.3,h===1?Math.PI:0),this.at(r,a,1,.55,0,.4,Xt(this.r,On))}this.rug(r-Math.min(1.4,c/3),a-Math.min(1,l/3),r+Math.min(1.4,c/3),a+Math.min(1,l/3),Xt(this.r,wo)),c>3&&l>3&&(this.shelf(n-.25,s===1?i-.6:e+.6,Math.PI/2),this.plant(t+.35,s===1?i-.35:e+.35))}bedroom(t,e,n,i,s,r=!1){const a=(t+n)/2,c=n-t,l=i-e;if(c<1.8||l<2.2)return;const h=s===1?i:e;this.bed(a,h-s*1.05,s===1?Math.PI:0),!r&&c>2.6&&this.dresser(t+.3,(e+i)/2,Math.PI/2)}kitchen(t,e,n,i,s,r=!1){const a=n-t,c=i-e;if(a<1.4||c<1.4)return;const l=s===1?e:i,h=s===1?l+.05:l-.67,d=h+.62;this.counter(t+.05,h,n-.85,d,!0),this.fridge(n-.42,(h+d)/2+(s===1?.04:-.04),0),this.seats.push({x:(t+n)/2-.4,y:this.y0,z:s===1?d+.5:h-.5,yaw:s===1?Math.PI:0,pose:"stand",where:"home",f:this.f}),!r&&c>3.2&&a>2.6&&this.table((t+n)/2,s===1?i-1.2:e+1.2,4)}bath(t,e,n,i,s){const r=n-t,a=i-e;r<1.2||a<1.4||(this.b(t+.02,.016,e+.02,n-.02,.02,i-.02,d1).ghost=!0,this.at(t+.42,(e+i)/2,.75,Math.min(1.6,a-.2),0,.55,ai),this.at(n-.3,e+.45,.42,.62,0,.42,ai),this.at(n-.12,e+.45,.2,.5,.42,.8,ai),this.at(n-.28,i-.45,.5,.42,.78,.86,ai),this.at(n-.28,i-.45,.3,.3,0,.78,ai))}shop(t,e,n,i,s){const r=i-e,a=s-n;if(r<2.5||a<2.5)return;const c=(e+i)/2;if(t==="deli"){this.counter(e+.3,n+.3,e+Math.min(3,r*.5),n+.95),this.seats.push({x:e+1.2,y:this.y0,z:n+0+.35-.3+0,yaw:0,pose:"stand",where:"shop",f:this.f});for(let l=0;l<3;l++){const h=n+1.8+l*1.3;if(h>s-.8)break;this.b(c-r*.3,0,h-.25,c+r*.3,1.7,h+.25,Ht("#d8d2c4"));for(let d=0;d<6;d++)this.b(c-r*.3+d*(r*.6/6)+.03,.2+d%3*.5,h-.27,c-r*.3+(d+1)*(r*.6/6)-.03,.55+d%3*.5,h+.27,Xt(this.r,wo))}}else if(t==="books"){for(let l=0;l<Math.floor(r/1);l++)this.shelf(e+.5+l*1,n+.3,0);this.counter(i-2.2,s-1.6,i-.3,s-1),this.seats.push({x:i-1.2,y:this.y0,z:s-1.8,yaw:Math.PI,pose:"stand",where:"shop",f:this.f})}else{this.counter(e+.3,n+.3,i-.3,n+.95,t==="cafe"),t==="pizza"&&this.b(i-1.6,.95,n+.3,i-.4,1.9,n+.9,Ht("#8a3a2a")),this.seats.push({x:c,y:this.y0,z:n+.25,yaw:0,pose:"stand",where:"shop",f:this.f});for(let l=e+1;l<i-.8;l+=1.9)for(let h=n+2.2;h<s-.7;h+=1.8)this.at(l,h,.7,.7,.72,.75,Xt(this.r,[ai,Ht("#2e2e30"),Ht("#b87a4a")])),this.at(l,h,.08,.08,0,.72,Gr),this.chair(l-.55,h,Math.PI/2),this.chair(l+.55,h,-Math.PI/2),this.r()<.5&&this.seat(l-.55,.46,h,Math.PI/2,"sit","shop")}}}function Eu(o){return o.height>=150&&(o.kind==="office"||o.kind==="apartment")}class g1{constructor(t,e,n,i){this.P=t,this.cam=e,this.canvas=n;const s=i.clone().normalize();this.q.setFromUnitVectors(new R(0,0,1),s),this.marker=new Ge;const r=new ie(new ch(5,7.5,40).rotateX(-Math.PI/2),new wn({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!1,toneMapped:!1})),a=new ie(new Ye(.5,.5,40,6).translate(0,20,0),new wn({color:"#ffffff",transparent:!0,opacity:.5,depthTest:!1,toneMapped:!1}));r.renderOrder=20,a.renderOrder=20,this.marker.add(r,a),this.marker.visible=!1,this.label=document.createElement("div"),this.label.className="globe-label",document.body.append(this.label),n.addEventListener("pointerdown",c=>{if(this.on){this.drag={x:c.clientX,y:c.clientY,moved:0};try{n.setPointerCapture(c.pointerId)}catch{}}}),n.addEventListener("pointermove",c=>{if(this.on&&(this.mouse.set(c.clientX,c.clientY),this.drag)){const l=c.clientX-this.drag.x,h=c.clientY-this.drag.y;this.drag.moved+=Math.abs(l)+Math.abs(h),this.drag.x=c.clientX,this.drag.y=c.clientY;const d=.0042*(this.dist/1350);this.q.multiply(new we().setFromAxisAngle(new R(0,1,0),-l*d)),this.q.multiply(new we().setFromAxisAngle(new R(1,0,0),-h*d)),this.q.normalize()}}),n.addEventListener("pointerup",c=>{if(!this.on||!this.drag)return;const l=this.drag.moved;if(this.drag=null,l<6){this.mouse.set(c.clientX,c.clientY);const h=this.pickAt();h&&this.onLand(h)}}),n.addEventListener("pointerleave",()=>{this.mouse.set(-9,-9)}),n.addEventListener("wheel",c=>{this.on&&(c.preventDefault(),this.dist=ze.clamp(this.dist*Math.exp(c.deltaY*.0012),720,2600))},{passive:!1})}q=new we;dist=1150;on=!0;hover=null;marker;drag=null;mouse=new Yt(-9,-9);label;ray=new B0;onLand=()=>{};pickAt(){if(this.mouse.x<0)return null;const t=new Yt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1);return this.ray.setFromCamera(t,this.cam),o1(this.P,this.ray.ray.origin,this.ray.ray.direction)}update(){const t=new R(0,0,this.dist).applyQuaternion(this.q);this.cam.position.copy(t),this.cam.up.set(0,1,0).applyQuaternion(this.q),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld();const e=this.drag&&this.drag.moved>6?null:this.pickAt();if(this.hover=e,e){const n=e.building&&e.roof?e.building.Y:e.point.clone().normalize();this.marker.position.copy(e.point),this.marker.quaternion.setFromUnitVectors(new R(0,1,0),n),this.marker.scale.setScalar(this.dist/1350),this.marker.visible=!0;const i=e.building?e.building.district:this.P.districtAt(e.point.clone().normalize()).d,s=!e.building&&this.inPark(e.point),r=s?qo.park:qo[i],a=e.building?e.roof?`a roof, ${Math.round(e.point.length()-pt)} m up${Eu(e.building)?" · rocket packs":""}`:`beside a ${e.building.kind==="office"?"office tower":e.building.kind==="house"?"house":e.building.kind==="row"?"rowhouse":"apartment building"}`:s?"the grass":"the street";this.label.innerHTML=`<b>${r}</b><span>${a}</span>`,this.label.style.left=`${this.mouse.x+18}px`,this.label.style.top=`${this.mouse.y+14}px`,this.label.classList.add("on")}else this.marker.visible=!1,this.label.classList.remove("on")}inPark(t){const e=t.clone().normalize();let n=this.P.blocks[0],i=-2;for(const s of this.P.blocks){const r=s.up.dot(e);r>i&&(i=r,n=s)}return n.district==="park"}show(t){this.on=t,this.marker.visible=t&&!!this.hover,t||this.label.classList.remove("on")}}const Qi={inside:De(new ye({vertexColors:!0}),{interior:"attr"}),glass:De(new ye({color:"#b8d2dc",transparent:!0,opacity:.2,depthWrite:!1,side:En}),{fEmissive:"totalEmissiveRadiance += vec3(0.05, 0.07, 0.09) * swDay(vSwPos);"}),leaf:De(new ye({color:"#ffffff"}),{interior:!0,ambient:.8}),liftLamp:new wn({color:"#fff3d8"})},Oo=new ae(1,1,1),x1=[{n:[1,0,0],c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],bit:1},{n:[-1,0,0],c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],bit:2},{n:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],bit:4},{n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],bit:8},{n:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],bit:16},{n:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],bit:32}];function Ii(o){const t=o.length,e=new Float32Array(t*72),n=new Float32Array(t*72),i=new Float32Array(t*72),s=new Float32Array(t*24),r=new Uint32Array(t*36);let a=0,c=0;for(const h of o){const d=[h.x0,h.y0,h.z0],f=[h.x1,h.y1,h.z1];for(const u of x1){const p=h.out&u.bit?0:1,m=p&&h.cIn?h.cIn:h.c;for(const g of u.c)e[a*3]=g[0]?f[0]:d[0],e[a*3+1]=g[1]?f[1]:d[1],e[a*3+2]=g[2]?f[2]:d[2],n[a*3]=u.n[0],n[a*3+1]=u.n[1],n[a*3+2]=u.n[2],i[a*3]=m.r,i[a*3+1]=m.g,i[a*3+2]=m.b,s[a]=p,a++;const x=a-4;r[c++]=x,r[c++]=x+1,r[c++]=x+2,r[c++]=x,r[c++]=x+2,r[c++]=x+3}}const l=new Ce;return l.setAttribute("position",new Ue(e,3)),l.setAttribute("normal",new Ue(n,3)),l.setAttribute("color",new Ue(i,3)),l.setAttribute("aIn",new Ue(s,1)),l.setIndex(new Ue(r,1)),l.computeBoundingSphere(),l}function v1(o){const t=o.filter(n=>!n.ghost&&n.k!==fh),e=new Float32Array(t.length*8);return t.forEach((n,i)=>{e.set([n.x0,n.y0,n.z0,n.x1,n.y1,n.z1,n.k,n.ref],i*8)}),e}const qr=new Map,Pl=(o,t)=>`${o}:${t}`;class Ga{constructor(t){this.B=t;const e=t.plan;this.vmax=e.floors>30?9:3.5,e.lifts.forEach((n,i)=>{const s=new Ge,r=n.x1-n.x0-.06,a=n.z1-n.z0-.06,c=[],l=(g,M,_,y,b,T,A)=>c.push({x0:g,y0:M,z0:_,x1:y,y1:b,z1:T,c:A,k:de,ref:0,out:0}),h=Ht("#b9b3a6"),d=Ht("#6b5a4a"),f=Ht("#a0a6ad");l(-r/2,-.15,-a/2,r/2,0,a/2,d),l(-r/2,0,-a/2,r/2,2.5,-a/2+.05,h),l(-r/2,0,-a/2,-r/2+.05,2.5,a/2,h),l(r/2-.05,0,-a/2,r/2,2.5,a/2,h),l(-r/2,2.5,-a/2,r/2,2.6,a/2,Ht("#e8e4da")),l(-r/2+.05,.9,-a/2+.05,-r/2+.1,.95,a/2-.1,f),l(r/2-.08,.9,a/2-.55,r/2-.05,1.5,a/2-.2,Ht("#30343a"));const u=(n.door1-n.door0)/2;l(-r/2,0,a/2-.05,-u,2.5,a/2,f),l(u,0,a/2-.05,r/2,2.5,a/2,f),l(-u,2.3,a/2-.05,u,2.5,a/2,f);const p=new ie(Ii(c),Qi.inside);p.castShadow=!1,p.receiveShadow=!0,s.add(p);const m=new ie(new Vn(r*.5,a*.5).rotateX(Math.PI/2),Qi.liftLamp);m.position.y=2.49,s.add(m);const x=[];for(const g of[-1,1]){const M=new ie(Oo,Qi.leaf);M.side=g,M.scale.set(.3,2.3,.04),s.add(M),x.push(M)}s.position.set((n.x0+n.x1)/2,0,(n.z0+n.z1)/2),t.group.add(s),this.cars.push({li:i,y:0,v:0,target:null,door:0,open:!1,dwell:0,queue:[],group:s,leaves:x})})}static onArrive=()=>{};cars=[];vmax;call(t,e){const n=this.cars[t],i=e*this.B.plan.fh;if(n.target===null&&Math.abs(n.y-i)<.02){n.open=!0,n.dwell=6;return}n.target!==i&&!n.queue.includes(e)&&n.queue.push(e)}go(t,e){const n=this.cars[t];n.queue=[e],n.dwell=0}doorAt(t,e){const n=this.cars[t];return Math.abs(n.y-e*this.B.plan.fh)<.03?n.door:0}update(t,e){const n=this.B.plan.fh;for(const i of this.cars){const s=this.B.plan.lifts[i.li];if(i.door=ze.clamp(i.door+(i.open?1:-1)*t*1.3,0,1),i.open&&(i.dwell-=t,i.dwell<=0&&!e(i.li)&&(i.open=!1)),i.target===null&&!i.open&&i.door===0&&i.queue.length&&(i.target=i.queue.shift()*n,Math.abs(i.target-i.y)<.02&&(i.target=null,i.open=!0,i.dwell=6)),i.target!==null&&i.door===0){const c=i.target-i.y,h=Math.sign(c)*Math.min(this.vmax,Math.sqrt(2*1.6*Math.abs(c)));i.v+=ze.clamp(h-i.v,-2.2*t,2.2*t);const d=i.v*t;Math.abs(d)>=Math.abs(c)||Math.abs(c)<.005?(i.y=i.target,i.v=0,i.target=null,i.open=!0,i.dwell=6,Ga.onArrive(this.B,i)):i.y+=d}i.group.position.y=i.y,s.x1-s.x0-.06;const r=s.z1-s.z0-.06,a=s.door1-s.door0;for(const c of i.leaves){const l=c.side,h=a/2;c.scale.set(h,2.3,.04),c.position.set(l*(h/2+i.door*h*.95),1.15,r/2-.02)}}}cols(t){for(const e of this.cars){const n=this.B.plan.lifts[e.li],i=e.y;t.push(n.x0,i-.25,n.z0,n.x1,i,n.z1,de,0),t.push(n.x0,i+2.5,n.z0,n.x1,i+2.75,n.z1,de,0),e.door<.7&&t.push(n.door0,i,n.z1-.06,n.door1,i+2.3,n.z1+.01,de,0)}}inside(t,e,n){for(const i of this.cars){const s=this.B.plan.lifts[i.li];if(t>s.x0&&t<s.x1&&n>s.z0&&n<s.z1+.05&&e>i.y-.4&&e<i.y+2.3)return i}return null}}class _1{constructor(t,e){this.b=t,this.city=e,this.plan=new dh(t);const n=new Kt().makeBasis(t.X,t.Y,t.Z);n.setPosition(t.O.clone().addScaledVector(t.Y,t.lift)),this.group.matrixAutoUpdate=!1,this.group.matrix.copy(n),this.group.matrixWorldNeedsUpdate=!0;const i=[];for(let r=0;r<=this.plan.floors;r++)i.push([]);const s=this.plan.fh;for(let r=0;r<=this.plan.floors;r++){const{parts:a}=this.plan.floor(r,!1);for(const c of a){if(c.ghost||c.k===fh)continue;const l=Math.max(0,Math.min(this.plan.floors,Math.floor((c.y0+.01)/s))),h=Math.max(0,Math.min(this.plan.floors,Math.floor((c.y1-.01)/s)));for(let d=l;d<=h;d++)i[d].push(c.x0,c.y0,c.z0,c.x1,c.y1,c.z1,c.k,c.ref)}}this.stat=i.map(r=>new Float32Array(r)),this.lifts=new Ga(this)}plan;group=new Ge;stat=[];floorsBuilt=new Map;range=[-1,-1];furnishRange=[-1,-1];lifts;swingMesh=null;paneMesh=null;ldoorMesh=null;swingAngles=new Map;lastUsed=0;setRange(t,e,n,i,s={n:3}){const r=this.plan.floors;t=Math.max(0,t),e=Math.min(r,e),e>=r-1&&(e=r);const a=f=>f===t&&f>0,c=f=>f===e&&f<r;let l=0;for(const[f,u]of this.floorsBuilt)(f<t||f>e||u.furnished!==(f>=n&&f<=i)||u.capB!==a(f)||u.capA!==c(f))&&(u.dispose(),this.group.remove(u.group),this.floorsBuilt.delete(f),l++);this.range=[t,e],this.furnishRange=[n,i];const h=[],d=Math.max(t,Math.min(e,Math.round((n+i)/2)));for(let f=0;f<=e-t;f++)for(const u of[d-f,d+f])u>=t&&u<=e&&!h.includes(u)&&h.push(u);for(const f of h){if(this.floorsBuilt.has(f))continue;if(s.n<=0)break;s.n--,l++;const u=this.makeFloor(f,f>=n&&f<=i,a(f),c(f));this.floorsBuilt.set(f,u)}return this.city.cut(this.b,t===0?-10:t*this.plan.fh,e>=r?this.b.roof==="gable"?r*this.plan.fh:1e5:(e+1)*this.plan.fh),l&&this.rebuildSwings(),l}complete(){for(let t=this.range[0];t<=this.range[1];t++)if(!this.floorsBuilt.has(t))return!1;return!0}makeFloor(t,e,n,i){const{parts:s,seats:r,acts:a,swings:c}=this.plan.floor(t,e,n,i),l=new Ge,h=s.filter(p=>p.c&&p.k!==Yo),d=s.filter(p=>p.k===Yo),f=[];if(h.length){const p=Ii(h),m=new ie(p,Qi.inside);m.castShadow=!0,m.receiveShadow=!0,l.add(m),f.push(p)}if(d.length){const p=Ii(d.map(x=>({...x,c:x.c??Ht("#a8c8d8")}))),m=new ie(p,Qi.glass);m.renderOrder=2,l.add(m),f.push(p)}this.group.add(l);const u=v1(s.filter(p=>p.furn));return{f:t,furnished:e,capB:n,capA:i,group:l,seats:r,acts:a,swings:c,furn:u,dispose:()=>{for(const p of f)p.dispose()}}}rebuildSwings(){for(const s of[this.swingMesh,this.paneMesh,this.ldoorMesh])s&&(this.group.remove(s),s.dispose());const t=[],e=[];for(const s of this.floorsBuilt.values())for(const r of s.swings)(r.kind==="door"?t:e).push(r);this.swingMesh=new me(Oo,Qi.leaf,Math.max(1,t.length)),this.swingMesh.count=t.length,t.forEach((s,r)=>this.swingMesh.setColorAt(r,s.box.c??Ht("#6a4a3a"))),this.swingMesh.list=t,this.paneMesh=new me(Oo,Qi.glass,Math.max(1,e.length)),this.paneMesh.count=e.length,this.paneMesh.renderOrder=2,this.paneMesh.list=e;const n=this.plan.lifts.length,i=[...this.floorsBuilt.keys()].filter(s=>s<this.plan.floors);this.ldoorMesh=new me(Oo,Qi.leaf,Math.max(1,n*i.length*2)),this.ldoorMesh.count=n*i.length*2;for(let s=0;s<this.ldoorMesh.count;s++)this.ldoorMesh.setColorAt(s,Ht("#a4abb3"));this.ldoorMesh.floors=i;for(const s of[this.swingMesh,this.paneMesh,this.ldoorMesh])s.frustumCulled=!1,s.castShadow=s!==this.paneMesh,this.group.add(s);this.updateSwings(0,!0)}m4=new Kt;q=new we;v=new R;s=new R;updateSwings(t,e=!1){const n=(s,r)=>{if(!s)return;const a=s.list;let c=e;a.forEach((l,h)=>{const d=qr.get(Pl(this.b.id,l.ref))?1:0,f=this.swingAngles.get(l.ref)??d,u=e?f:f+ze.clamp(d-f,-t*2.6,t*2.6);if(u===f&&!e)return;this.swingAngles.set(l.ref,u),c=!0;const p=l.box,m=l.dir*u*r;this.q.setFromAxisAngle(M1,m),this.v.set((p.x0+p.x1)/2-l.hx,(p.y0+p.y1)/2,(p.z0+p.z1)/2-l.hz).applyQuaternion(this.q),this.v.x+=l.hx,this.v.z+=l.hz,this.s.set(p.x1-p.x0,p.y1-p.y0,p.z1-p.z0),this.m4.compose(this.v,this.q,this.s),s.setMatrixAt(h,this.m4)}),c&&(s.instanceMatrix.needsUpdate=!0)};n(this.swingMesh,Math.PI*.5),n(this.paneMesh,Math.PI*.42);const i=this.ldoorMesh;if(i){const s=i.floors;let r=0;for(const a of s)this.plan.lifts.forEach((c,l)=>{const h=this.lifts.doorAt(l,a),d=c.door1-c.door0,f=d/2;for(const u of[-1,1]){const p=(c.door0+c.door1)/2+u*(f/2+h*f*.95);this.m4.compose(this.v.set(p,a*this.plan.fh+1.15,c.z1+.075),this.q.identity(),this.s.set(f,2.3,.05)),i.setMatrixAt(r++,this.m4)}});i.instanceMatrix.needsUpdate=!0}}seats(){const t=[];for(const e of this.floorsBuilt.values())t.push(...e.seats);return t}acts(){const t=[];for(const e of this.floorsBuilt.values())t.push(...e.acts);return t}solid(t,e){return t===de||t===Yo?!0:t===bu||t===kc?!qr.get(Pl(this.b.id,e)):t===wu?this.lifts.doorAt(e%10,Math.floor(e/10))<.75:!1}toggle(t){const e=Pl(this.b.id,t);qr.set(e,!qr.get(e))}forBoxes(t,e,n){const i=this.plan.fh,s=this.plan.floors,r=Math.max(0,Math.min(s,Math.floor(t/i))),a=Math.max(0,Math.min(s,Math.floor(e/i)));for(let l=r;l<=a;l++){const h=this.stat[l];for(let f=0;f<h.length;f+=8)this.solid(h[f+6],h[f+7])&&n(h,f);const d=this.floorsBuilt.get(l);if(d){const f=d.furn;for(let u=0;u<f.length;u+=8)this.solid(f[u+6],f[u+7])&&n(f,u)}}const c=[];this.lifts.cols(c);for(let l=0;l<c.length;l+=8)n(c,l)}dispose(){for(const t of this.floorsBuilt.values())t.dispose();for(const t of[this.swingMesh,this.paneMesh,this.ldoorMesh])t?.dispose();this.group.traverse(t=>{t.isMesh&&t.geometry!==Oo&&t.geometry.dispose()}),this.city.cut(this.b,0,0)}}const M1=new R(0,1,0),y1=o=>{Ga.onArrive=o};class S1{constructor(t,e){this.P=t,this.city=e}map=new Map;group=new Ge;near=[];where(t,e){const n=this.P.local(t,e,b1),i=n.y-t.lift,s=this.P.tierAt(t,Math.max(0,i))??t.tiers[t.tiers.length-1],r=Math.max(0,Math.abs(n.x)-s.w/2),a=Math.max(0,Math.abs(n.z)-s.d/2),c=i<-3?-3-i:i>t.height+4?i-t.height-4:0;return{d:Math.hypot(r,c,a),y:i,x:n.x,z:n.z}}update(t,e,n){const i=this.P.near(t,90,this.near),s=[];for(const c of i){const l=this.where(this.P.buildings[c],t);s.push({id:c,d:l.d,y:l.y})}s.sort((c,l)=>c.d-l.d);let r=!1;const a={n:3};for(const c of s.slice(0,9)){if(c.d>32)break;let l=this.map.get(c.id);if(!l){if(r)continue;l=new _1(this.P.buildings[c.id],this.city),this.map.set(c.id,l),this.group.add(l.group),r=!0}l.lastUsed=n;const h=l.plan.fh,d=l.plan.floors,f=Math.max(0,Math.min(d,Math.floor(c.y/h))),u=c.d<2?4:2,p=c.d<2?2:1;let m=Math.max(0,f-u),x=Math.min(d,f+u);x>=d-1&&(x=d),(l.range[0]!==m||l.range[1]!==x||l.furnishRange[0]!==f-p||l.furnishRange[1]!==f+p||!l.complete())&&l.setRange(m,x,f-p,f+p,a)}for(const[c,l]of this.map)n-l.lastUsed>1.5&&(l.dispose(),this.group.remove(l.group),this.map.delete(c));for(const c of this.map.values())c.lifts.update(e,()=>!1),c.updateSwings(e)}}const b1=new R,Oc=1.62,Eo=1.75,kn=.3,Tu=9.81,w1=3.4,E1=6.8,T1=14,A1=10,R1=3,C1=4.9,P1=2,L1=9,I1=1.7,D1=9,Yr=1.55,Wf=.0022,Xf=.42,Ta=45,U1=8,N1=13,F1=(o,t)=>t?1.9*o+6:1.4*o+3.5,qf=2400;function zo(o){return Tu*(pt/Math.max(o,pt*.5))**2}class k1{constructor(t,e,n){this.canvas=t,this.P=e,this.B=n,addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||i.altKey||i.target.closest?.("input, textarea, select")||(this.keys.has(i.code)||this.pressed.add(i.code),i.code==="KeyG"&&!i.repeat&&(this.pressedG=!0),this.keys.add(i.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault())}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("mousemove",i=>{if(!this.frozen){if(this.vehicle){this.locked?(this.mdx+=i.movementX,this.mdy+=i.movementY):this.dragLook&&this.dragAt&&(this.mdx+=i.clientX-this.dragAt.x,this.mdy+=i.clientY-this.dragAt.y,this.dragAt={x:i.clientX,y:i.clientY});return}this.locked?this.look(i.movementX,i.movementY):this.dragLook&&this.dragAt&&(this.look(i.clientX-this.dragAt.x,i.clientY-this.dragAt.y),this.dragAt={x:i.clientX,y:i.clientY})}}),t.addEventListener("mousedown",i=>{if(!this.frozen){if(this.locked){i.button===0?this.onFire():i.button===2&&this.onZoom(!0);return}if(this.dragLook){this.dragAt={x:i.clientX,y:i.clientY};return}}}),addEventListener("mouseup",i=>{this.dragAt=null,i.button===0?this.onFireUp():i.button===2&&this.onZoom(!1)}),t.addEventListener("contextmenu",i=>i.preventDefault())}pos=new R;vel=new R;q=new we;pitch=0;yawVel=0;pitchVel=0;grounded=!1;sinceGround=0;keys=new Set;pressed=new Set;frozen=!1;dip=0;dipV=0;inside=null;onUse=()=>{};onFire=()=>{};onFireUp=()=>{};onZoom=()=>{};lookScale=1;onLand=()=>{};onJump=()=>{};pack={on:!1,fuel:Ta,thrust:0,hover:!1,armed:!1};glide={have:!1,open:!1,roll:0};onGlide=()=>{};dragLook=!1;frames=()=>[];under=()=>!1;vehicle=!1;mdx=0;mdy=0;dragAt=null;get locked(){return document.pointerLockElement===this.canvas}async lock(){try{await this.canvas.requestPointerLock()}catch{this.dragLook=!0}this.locked||setTimeout(()=>{this.locked||(this.dragLook=!0)},400)}look(t,e){const n=this.up;this.q.premultiply($s.setFromAxisAngle(n,-t*Wf*this.lookScale)),this.pitch=ze.clamp(this.pitch-e*Wf*this.lookScale,-Yr,Yr)}get up(){return O1.set(0,1,0).applyQuaternion(this.q)}place(t,e,n){this.pos.copy(t),this.vel.set(0,0,0);const i=n.clone().addScaledVector(e,-n.dot(e)).normalize(),s=new R().crossVectors(i,e).normalize(),r=i.clone().negate();this.q.setFromRotationMatrix(new Kt().makeBasis(s,e,r)),this.pitch=0}camera(t){const e=this.up;t.position.copy(this.pos).addScaledVector(e,Oc-this.dip),t.quaternion.copy(this.q).multiply($s.setFromAxisAngle(Ll.set(1,0,0),this.pitch)),this.glide.roll&&t.quaternion.multiply($s.setFromAxisAngle(Ll.set(0,0,1),this.glide.roll)),t.up.copy(e)}look3(t=new R){return t.set(0,0,-1).applyQuaternion(this.q.clone().multiply($s.setFromAxisAngle(Ll.set(1,0,0),this.pitch)))}eye(t=new R){return t.copy(this.pos).addScaledVector(this.up,Oc-this.dip)}update(t){const e=this.keys;this.pressed.has("KeyE")&&!this.frozen&&this.onUse();const n=this.pressed.has("Space");this.pressed.has("KeyG")&&(this.pressedG=!0),this.pressed.clear();const i=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),s=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);this.yawVel+=(i*P1-this.yawVel)*Math.min(1,t*L1),this.pitchVel+=(s*I1-this.pitchVel)*Math.min(1,t*D1),this.frozen||(Math.abs(this.yawVel)>1e-4&&this.q.premultiply($s.setFromAxisAngle(this.up,this.yawVel*t)),this.pitch=ze.clamp(this.pitch+this.pitchVel*t,-Yr,Yr));const r=this.upHere(z1),a=this.up.clone(),c=a.angleTo(r);if(c>1e-5){const L=Math.min(1,t*3/c),U=new we().setFromUnitVectors(a,r),O=new we().slerp(U,L);this.q.premultiply(O).normalize()}const l=this.up.clone(),h=this.pressedG;if(this.pressedG=!1,this.glide.have&&!this.frozen&&!this.grounded&&(h||n&&!this.pack.on)?(this.glide.open=!this.glide.open,this.onGlide(this.glide.open)):this.glide.have&&h&&this.grounded&&this.onGlide(!1),this.glide.open){this.gliding(t,l);return}this.glide.roll*=Math.exp(-t*6);let d=0,f=0;this.frozen||(e.has("KeyW")&&(d+=1),e.has("KeyS")&&(d-=1),e.has("KeyD")&&(f+=1),e.has("KeyA")&&(f-=1));const u=Yf.set(0,0,-1).applyQuaternion(this.q),p=B1.set(1,0,0).applyQuaternion(this.q),m=$f.set(0,0,0).addScaledVector(u,d).addScaledVector(p,f);m.lengthSq()>1&&m.normalize(),m.multiplyScalar(e.has("ShiftLeft")||e.has("ShiftRight")?E1:w1);const x=this.vel.dot(l),g=Zf.copy(this.vel).addScaledVector(l,-x),M=this.grounded?m.lengthSq()>0?T1:A1:R1,_=V1.subVectors(m,g);!this.grounded&&(m.lengthSq()===0||this.pack.on)&&_.set(0,0,0);const y=M*t;if(_.length()>y&&_.setLength(y),this.vel.add(_),n&&!this.frozen&&(this.grounded||this.sinceGround<.14)&&(this.vel.addScaledVector(l,C1-Math.min(0,this.vel.dot(l))),this.grounded=!1,this.sinceGround=1,this.onJump()),this.pack.thrust=0,this.pack.on&&!this.frozen){const L=e.has("ShiftLeft")||e.has("ShiftRight"),U=X1.set(0,0,0);e.has("Space")&&!(this.grounded&&n)&&this.vel.dot(l)<(L?24:13)&&U.addScaledVector(l,F1(zo(this.pos.length()),L));const O=e.has("KeyC")||e.has("ControlLeft");O&&U.addScaledVector(l,-6),this.pack.hover=!1;const F=this.pos.length()-pt;if(this.grounded?this.pack.armed=!1:(e.has("Space")||d||f)&&(this.pack.armed=!0),!this.grounded&&this.pack.armed&&!O&&!e.has("Space")&&F>25&&this.pack.fuel>0){const B=q1.copy(this.pos).normalize(),Z=this.vel.dot(B),K=this.vel.lengthSq()-Z*Z,st=zo(this.pos.length())-K/this.pos.length()-Z*2.5;U.addScaledVector(B,ze.clamp(st,-6,18)),this.pack.hover=!0}if(!this.grounded&&(d||f)){const B=Y1.set(0,0,0).addScaledVector(u,d).addScaledVector(p,f);B.addScaledVector(l,-B.dot(l)).normalize(),U.addScaledVector(B,L?N1:U1)}if(U.lengthSq()>1e-4&&this.pack.fuel>0){this.vel.addScaledVector(U,t);const B=Math.min(1.6,U.length()/12);this.pack.fuel=Math.max(0,this.pack.fuel-t*B*(L?1.4:1)),this.pack.thrust=Math.min(1,B)}this.grounded&&(this.pack.fuel=Math.min(Ta,this.pack.fuel+t*6))}const b=this.pos.length();b>qf&&this.vel.addScaledVector(this.pos,-((b-qf)*.02*t)/b);const T=zo(this.pos.length());this.vel.addScaledVector(l,-T*t);const A=this.grounded,v=this.vel.dot(l);this.grounded=!1;const w=this.vel.length()*t,S=Math.min(40,Math.max(1,Math.ceil(w/.2)));for(let L=0;L<S;L++)this.pos.addScaledVector(this.vel,t/S),this.collide(l);if(A&&!this.grounded&&this.vel.dot(l)<.5){const L=this.pos.clone(),U=this.vel.clone();this.pos.addScaledVector(l,-Xf),this.collide(l),this.grounded||(this.pos.copy(L),this.vel.copy(U))}this.grounded?(!A&&v<-6&&(this.onLand(-v),this.dipV=-v*.06),this.sinceGround=0):this.sinceGround+=t,this.dipV-=this.dip*60*t,this.dipV*=Math.exp(-9*t),this.dip=Math.max(-.1,Math.min(.9,this.dip+this.dipV*t))}pressedG=!1;gliding(t,e){const n=this.keys,i=(n.has("KeyW")?1:0)-(n.has("KeyS")?1:0),s=(n.has("KeyA")?1:0)-(n.has("KeyD")?1:0);s&&this.q.premultiply($s.setFromAxisAngle(e,s*1.1*t)),this.glide.roll+=(-s*.32-this.glide.roll)*Math.min(1,t*3);const r=zo(this.pos.length()),a=Math.pow(r/Tu,.35),c=Yf.set(0,0,-1).applyQuaternion(this.q);c.addScaledVector(e,-c.dot(e)).normalize();const l=10.5+7*Math.max(0,i)-3.5*Math.max(0,-i),h=(1.4+3.6*Math.max(0,i)+.5*Math.max(0,-i))*a,d=this.vel.dot(e),f=Zf.copy(this.vel).addScaledVector(e,-d);f.lerp($f.copy(c).multiplyScalar(l),Math.min(1,t*1.4));const u=d+(-h-d)*Math.min(1,t*1.6);this.vel.copy(f).addScaledVector(e,u),this.grounded=!1;const p=Math.min(40,Math.max(1,Math.ceil(this.vel.length()*t/.2)));for(let m=0;m<p;m++)this.pos.addScaledVector(this.vel,t/p),this.collide(e);this.grounded&&(this.glide.open=!1,this.onGlide(!1),this.onLand(Math.max(0,-u)))}upHere(t){t.copy(this.pos).normalize(),this.inside=null;for(const e of this.B.map.values()){const n=this.B.where(e.b,this.pos);if(n.d<.01&&n.y>-.5){t.copy(e.b.Y),this.inside=e.b;break}}return t}collide(t){const e=this.pos.length();if(e<pt&&!this.under(this.pos)){const i=G1.copy(this.pos).divideScalar(e);this.pos.copy(i).multiplyScalar(pt);const s=this.vel.dot(i);s<0&&this.vel.addScaledVector(i,-s),i.dot(t)>.7&&(this.grounded=!0)}const n=this.P.near(this.pos,60,W1);for(const i of n){const s=this.P.buildings[i],r=this.B.map.get(i),a=this.P.local(s,this.pos,H1),c=a.y-s.lift,l=s.tiers[0];if(!(Math.abs(a.x)>l.w/2+4||Math.abs(a.z)>l.d/2+8||c>s.height+8||c<-6))for(let h=0;h<2&&(r?this.resolveBuilt(r,t):this.resolveTiers(s,t));h++);}for(const i of this.frames(this.pos))for(let s=0;s<2&&this.resolveFrame(i,t);s++);}resolveFrame(t,e){const n=Il.copy(this.pos).sub(t.O),i=$1.set(n.dot(t.X),n.dot(t.Y),n.dot(t.Z));let s=!1;qi.length=0;const r=i.x-kn-.01,a=i.x+kn+.01,c=i.z-kn-.01,l=i.z+kn+.01,h=i.y-.01,d=i.y+Eo+.01;t.forBoxes(i.y-.6,i.y+Eo+.6,(f,u)=>{a<=f[u]||r>=f[u+3]||d<=f[u+1]||h>=f[u+4]||l<=f[u+2]||c>=f[u+5]||qi.push([f[u],f[u+1],f[u+2],f[u+3],f[u+4],f[u+5]])}),qi.sort((f,u)=>f[4]-u[4]);for(const f of qi)this.pushBox(t,i,f[0],f[1],f[2],f[3],f[4],f[5],e)&&(s=!0);return s}pushBox(t,e,n,i,s,r,a,c,l){const h=e.x-kn,d=e.x+kn,f=e.y,u=e.y+Eo,p=e.z-kn,m=e.z+kn;if(d<=n||h>=r||u<=i||f>=a||m<=s||p>=c)return!1;const x=l.dot(t.Y),g=a-f,M=[r-h,d-n,g,u-i,c-p,m-s];let _=0;for(let S=1;S<6;S++)M[S]<M[_]&&(_=S);const y=this.vel.dot(t.Y);_!==2&&g<=Xf&&x>.8&&y<1.5&&(this.grounded||this.sinceGround<.2||g<.12)&&(_=2);const b=M[_]+1e-4,T=_>>1,A=_&1?-1:1,v=T===0?t.X:T===1?t.Y:t.Z;this.pos.addScaledVector(v,b*A),T===0?e.x+=b*A:T===1?e.y+=b*A:e.z+=b*A;const w=this.vel.dot(v)*A;return w<0&&this.vel.addScaledVector(v,-w*A),_===2&&x>.6&&(this.grounded=!0),!0}resolveBuilt(t,e){const n=t.b,i=this.P.local(n,this.pos,Il);i.y-=n.lift;let s=!1;qi.length=0;const r=i.x-kn-.01,a=i.x+kn+.01,c=i.z-kn-.01,l=i.z+kn+.01,h=i.y-.01,d=i.y+Eo+.01;t.forBoxes(i.y-.6,i.y+Eo+.6,(f,u)=>{a<=f[u]||r>=f[u+3]||d<=f[u+1]||h>=f[u+4]||l<=f[u+2]||c>=f[u+5]||qi.push([f[u],f[u+1],f[u+2],f[u+3],f[u+4],f[u+5]])}),qi.sort((f,u)=>f[4]-u[4]);for(const f of qi)this.pushBox(n,i,f[0],f[1],f[2],f[3],f[4],f[5],e)&&(s=!0);return s}resolveTiers(t,e){const n=this.P.local(t,this.pos,Il);n.y-=t.lift;let i=!1;return t.tiers.forEach((s,r)=>{this.pushBox(t,n,-s.w/2,r===0?-3:s.y0,-s.d/2,s.w/2,s.y1+(r===t.tiers.length-1&&t.roof!=="gable"?1:0),s.d/2,e)&&(i=!0)}),i}}const $s=new we,Ll=new R,O1=new R,z1=new R,Yf=new R,B1=new R,$f=new R,Zf=new R,V1=new R,G1=new R,H1=new R,Il=new R,W1=[],qi=[],X1=new R,q1=new R,Y1=new R,$1=new R,us=9.81*pt*pt,Z1=pt+420;function K1(o,t){const e=o.length(),n=t.length(),i=n*n/2-us/e,s=Q1.crossVectors(o,t),r=j1.crossVectors(t,s).divideScalar(us).addScaledVector(o,-1/e).length();if(i>=0)return{r:e,v:n,energy:i,peri:s.lengthSq()/us/(1+r),apo:1/0,period:1/0,kind:"escape"};const a=-us/(2*i),c=a*(1-r),l=a*(1+r),h=2*Math.PI*Math.sqrt(a*a*a/us);return{r:e,v:n,energy:i,peri:c,apo:l,period:h,kind:c>Z1?"orbit":"falling"}}class J1{group=new Ge;line;pts;flame;glow;t=0;panel;constructor(){this.pts=new Float32Array(600*3);const t=new Ce;t.setAttribute("position",new Ue(this.pts,3)),this.line=new ru(t,new ou({color:"#7dff9a",transparent:!0,opacity:.85,depthWrite:!1})),this.line.frustumCulled=!1,this.line.visible=!1,this.line.renderOrder=5,this.group.add(this.line);const e=new ji(.22,1.4,12,1,!0).rotateX(Math.PI).translate(0,-.7,0);this.flame=new ie(e,new wn({color:"#ffb24a",transparent:!0,opacity:.85,blending:di,depthWrite:!1,side:En,toneMapped:!1})),this.flame.visible=!1;const n=document.createElement("canvas");n.width=n.height=64;const i=n.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,220,150,1)"),s.addColorStop(.4,"rgba(255,140,40,0.5)"),s.addColorStop(1,"rgba(255,80,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),this.glow=new oh(new Fa({map:new lo(n),blending:di,depthWrite:!1,toneMapped:!1,opacity:.55})),this.glow.visible=!1,this.group.add(this.flame,this.glow),this.panel=document.createElement("div"),this.panel.className="flight",document.body.append(this.panel)}update(t,e,n,i,s,r,a,c){this.t+=t;const l=K1(e,n),h=e.length()-pt,d=s.on&&!a,f=s.on?s.thrust:0;if(this.flame.visible=f>.15&&c,this.glow.visible=this.flame.visible,this.flame.visible){const x=tM.copy(e).addScaledVector(i,.55);this.flame.position.copy(x),this.flame.quaternion.setFromUnitVectors(eM.set(0,1,0),i);const g=.8+.3*Math.sin(this.t*40)+f*.6;this.flame.scale.set(1,g,1),this.glow.position.copy(x).addScaledVector(i,-.6*g),this.glow.scale.setScalar(.5+f*.7)}if(this.line.visible=c&&s.on&&(h>40||!a)&&h>15,this.line.visible&&this.path(e,n,l),!c||!s.on)return this.panel.classList.remove("on"),l;this.panel.classList.add("on");const u=Math.round(s.fuel/r*10),p='<span class="fuel">'+"▮".repeat(u)+"<i>"+"▮".repeat(10-u)+"</i></span>",m=a?"on the ground":l.kind==="orbit"?`IN ORBIT · once round every ${Kf(l.period)}`:l.kind==="escape"?"leaving the planet!":s.hover?"hovering — the pack holds you up":h>60?`falling · lands in ${Kf(this.landIn)}`:"flying";return this.panel.innerHTML=`<b>ROCKET PACK</b> ${p}<br>${Math.round(h)} m up · ${l.v.toFixed(0)} m/s · <span class="st ${l.kind==="orbit"&&!a?"ok":""}">${m}</span>`+(d&&l.kind!=="orbit"&&h>120?`<br><small>for an orbit here: about ${Math.sqrt(us/e.length()).toFixed(0)} m/s sideways</small>`:""),l}landIn=0;path(t,e,n){const i=nM.copy(t),s=iM.copy(e),r=600,c=(n.kind==="orbit"?Math.min(n.period,600):120)/r;let l=0,h=-1;for(;l<r;l++){if(this.pts[l*3]=i.x,this.pts[l*3+1]=i.y,this.pts[l*3+2]=i.z,i.length()<pt+2){h=l;break}for(let u=0;u<4;u++){const p=i.length();s.addScaledVector(i,-us/(p*p*p)*(c/4)),i.addScaledVector(s,c/4)}}this.landIn=h>=0?h*c:1/0;const d=this.line.geometry;d.setDrawRange(0,Math.max(2,h>=0?h+1:l)),d.attributes.position.needsUpdate=!0,d.computeBoundingSphere(),this.line.material.color.set(n.kind==="orbit"?"#7dff9a":n.kind==="escape"?"#ff6a6a":"#ffb24a")}hide(){this.line.visible=!1,this.flame.visible=!1,this.glow.visible=!1,this.panel.classList.remove("on")}}const Kf=o=>isFinite(o)?o>=90?`${(o/60).toFixed(1)} min`:`${Math.round(o)} s`:"—",Q1=new R,j1=new R,tM=new R,eM=new R,nM=new R,iM=new R,vs=[{id:"glob",slot:1,name:"Glob Gun",auto:!1,every:.18},{id:"rifle",slot:2,name:"Candy Rifle",auto:!1,every:.32},{id:"sniper",slot:3,name:"Long Rifle",auto:!1,every:.9},{id:"gatling",slot:4,name:"Gumball Gatling",auto:!0,every:1/12},{id:"laser",slot:5,name:"Laser Shooter",auto:!0,every:1/16},{id:"missile",slot:6,name:"Candy Missiles",auto:!1,every:1.1},{id:"shotgun",slot:7,name:"Candy Shotgun",auto:!1,every:.75},{id:"hose",slot:8,name:"Slime Hose",auto:!0,every:1/22},{id:"cotton",slot:9,name:"Cotton Candy Cannon",auto:!1,every:1}],zc=o=>vs.find(t=>t.id===o);class Au{constructor(t){this.globs=t,this.hemi=new D0(16777215,4210760,1.6),this.sunL=new uu(16777215,1.6),this.sunL.position.set(1,2,1.5),this.scene.add(this.hemi,this.sunL);for(const e of vs){const n=Jf(e.id);n.visible=!1,this.models.set(e.id,n),this.scene.add(n)}this.bar=document.createElement("div"),this.bar.className="wbar",document.body.append(this.bar),this.scope=document.createElement("div"),this.scope.className="scope",document.body.append(this.scope),this.drawBar()}owned=new Set(["glob"]);current="glob";held=!1;zoom=!1;scene=new sh;cam=new bn(50,1,.01,10);models=new Map;cool=0;kick=0;swap=0;spin=0;hemi;sunL;bar;scope;visible=!0;onShot=()=>{};onBeam=()=>{};static model(t){return Jf(t)}choose(t){!this.owned.has(t)||t===this.current||(this.current=t,this.swap=1,this.zoom=!1,this.drawBar())}give(t){const e=this.owned.has(t);return this.owned.add(t),this.current=t,this.swap=1,this.drawBar(),!e}next(){const t=vs.filter(n=>this.owned.has(n.id)),e=t.findIndex(n=>n.id===this.current);this.choose(t[(e+1)%t.length].id)}key(t){const e=/^Digit([1-9])$/.exec(t);if(e){const n=vs.find(i=>i.slot===+e[1]);return n&&this.choose(n.id),!0}return t==="KeyQ"?(this.next(),!0):t==="KeyZ"&&this.current==="sniper"?(this.zoom=!this.zoom,!0):!1}drawBar(){const t=vs.filter(e=>this.owned.has(e.id));this.bar.innerHTML=t.map(e=>`<span class="${e.id===this.current?"on":""}"><b>${e.slot}</b> ${e.name}</span>`).join(""),this.bar.classList.toggle("one",t.length===1)}trigger(t,e){this.held=t,t&&this.cool<=0&&this.fire(e())}update(t,e,n){this.cool-=t;const i=zc(this.current);this.held&&i.auto&&this.cool<=0&&this.fire(e()),!i.auto&&this.held&&this.current==="glob"&&this.cool<=0,this.kick=Math.max(0,this.kick-t*6),this.swap=Math.max(0,this.swap-t*4),this.current==="gatling"&&(this.spin+=t*(this.held?30:4));for(const[a,c]of this.models)c.visible=this.visible&&a===this.current&&!this.zoom;const s=this.models.get(this.current),r=performance.now()/1e3;if(s.position.set(.26,-.24-this.swap*.3+Math.sin(r*1.3)*.004,-.55+this.kick*.08),s.rotation.set(this.kick*.25,.05,0),this.current==="gatling"){const a=s.getObjectByName("barrels");a&&(a.rotation.z=this.spin)}this.hemi.intensity=.5+1.3*n,this.sunL.intensity=.3+1.4*n,this.scope.classList.toggle("on",this.zoom&&this.visible)}render(t){if(!this.visible||this.zoom)return;this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix();const e=t.autoClear;t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.cam),t.autoClear=e}fire(t){const e=zc(this.current);this.cool=e.every,this.kick=e.id==="missile"||e.id==="cotton"?1:e.auto?.35:.7;const n=this.globs,i=r=>t.dir.clone().addScaledVector(t.right,(Math.random()-.5)*r).addScaledVector(t.up,(Math.random()-.5)*r).normalize(),s=()=>["gumball","wrapped","lolly","cane"][Math.floor(Math.random()*4)];switch(e.id){case"glob":n.fire(t.from,t.dir,t.vel,"goo",28);break;case"rifle":n.fire(t.from,i(.005),t.vel,"wrapped",48);break;case"sniper":n.fire(t.from,t.dir,t.vel,"blue",95);break;case"gatling":n.fire(t.from,i(.05),t.vel,"gumball",36);break;case"laser":this.onBeam(n.beam(t.from,t.dir,150,"pink",t.muzzle));break;case"missile":n.fire(t.from,t.dir,t.vel,"missile",24);break;case"shotgun":for(let r=0;r<9;r++)n.fire(t.from,i(.14),t.vel,s(),30+Math.random()*6);break;case"hose":n.fire(t.from,i(.06),t.vel,"slime",15);break;case"cotton":n.fire(t.from,t.dir,t.vel,"cotton",16);break}this.onShot(e.id)}}function Jf(o){const t=new Ge,e=(c,l="#000000")=>new ye({color:c,emissive:l}),n=(c,l,h,d,f,u,p)=>{const m=new ie(new ae(c,l,h),typeof p=="string"?e(p):p);return m.position.set(d,f,u),t.add(m),m},i=(c,l,h,d,f,u,p=12,m=t)=>{const x=new ie(new Ye(c,c,l,p).rotateX(Math.PI/2),typeof u=="string"?e(u):u);return x.position.set(h,d,f),m.add(x),x},s=(c,l,h,d,f)=>{const u=new ie(new jn(c,14,10),typeof f=="string"?e(f):f);return u.position.set(l,h,d),t.add(u),u},r=(c,l,h,d,f,u,p=0)=>{for(let m=0;m<d;m++)i(c,l/d,0,p,h-(m+.5)*(l/d),m%2?f:u)},a=c=>{const l=n(.05,.13,.06,0,-.09,.05,c);l.rotation.x=-.25};switch(o){case"glob":i(.055,.22,0,0,0,"#5fe36a"),s(.06,0,0,.11,"#5fe36a"),i(.02,.2,0,0,-.2,"#9aa0a6"),i(.03,.03,0,0,-.3,"#3a3d40"),n(.02,.05,.08,0,.07,0,"#3a3d40"),a("#3a3d40");break;case"rifle":r(.022,.6,-.05,8,"#ffffff","#ff4a8a"),n(.06,.08,.28,0,-.02,.17,"#8a5a36"),n(.04,.03,.06,0,.04,-.05,"#3a3d40"),a("#6a4428"),s(.03,0,0,-.67,"#ffd24a");break;case"sniper":i(.016,.85,0,0,-.38,"#2a2d32"),i(.03,.08,0,0,-.82,"#2a2d32"),i(.03,.26,0,.065,-.06,"#1c1e22"),i(.036,.04,0,.065,-.2,"#1c1e22"),i(.036,.04,0,.065,.08,"#1c1e22"),n(.055,.09,.34,0,-.03,.15,"#3f5a46"),a("#2a2d32");for(const c of[-1,1]){const l=n(.012,.16,.012,c*.03,-.08,-.55,"#2a2d32");l.rotation.z=c*.4}break;case"gatling":{n(.1,.08,.2,0,-.03,.04,"#d8322a");const c=new Ge;c.name="barrels",c.position.set(0,0,-.12),t.add(c);for(let d=0;d<6;d++){const f=d/6*Math.PI*2;i(.014,.36,Math.cos(f)*.035,Math.sin(f)*.035,-.18,"#b9bec4",8,c)}i(.05,.02,0,0,-.05,"#7a7e84",12,c);const l=new ie(new jn(.05,14,10,0,Math.PI*2,0,Math.PI/2),new ye({color:"#ffffff",transparent:!0,opacity:.35}));l.position.set(0,.035,.02),t.add(l);const h=["#ff4a6a","#ffe34a","#4ad67a","#3fb0ff","#ff7ad9","#ffb02e"];for(let d=0;d<10;d++)s(.012,(Math.random()-.5)*.06,.042+Math.random()*.02,.02+(Math.random()-.5)*.06,h[d%h.length]);a("#3a3d40");break}case"laser":n(.07,.08,.3,0,0,.02,"#f2f2f4"),i(.03,.22,0,0,-.22,"#e8e8ec");for(let c=0;c<3;c++)i(.036,.015,0,0,-.14-c*.06,e("#2ee6ff","#2ee6ff"));s(.025,0,0,-.34,e("#ff7ae0","#ff4ad0")),n(.02,.03,.12,0,.055,.02,"#2ee6ff"),a("#c8cad0");break;case"missile":t.position.x=.05,r(.07,.75,.25,10,"#ffffff","#e8323a",.03),i(.075,.03,0,.03,-.5,"#3a3d40"),i(.075,.03,0,.03,.25,"#3a3d40"),n(.04,.06,.06,-.06,.1,-.1,"#3a3d40"),a("#3a3d40");break;case"shotgun":i(.022,.55,-.024,0,-.2,"#8fd0ff"),i(.022,.55,.024,0,-.2,"#8fd0ff"),n(.09,.05,.12,0,-.04,-.2,"#ffd0e8"),n(.07,.09,.26,0,-.02,.17,"#ffe7a8"),a("#c89a5a");break;case"hose":{i(.02,.3,0,0,-.12,"#3a8a3a"),i(.035,.06,0,0,-.29,"#c6f03a"),n(.05,.05,.08,0,.02,.05,"#ffd24a"),a("#2a5a2a");const c=new ie(new Oa(.12,.018,6,16,Math.PI),e("#2a5a2a"));c.position.set(.08,-.12,.12),c.rotation.y=Math.PI/2,t.add(c);break}case"cotton":{i(.05,.3,0,0,-.05,"#ff8ac8");const c=new ie(new Ye(.12,.05,.2,16,1,!0).rotateX(-Math.PI/2),new ye({color:"#ffb6dc",side:En}));c.position.set(0,0,-.3),t.add(c);for(let l=0;l<7;l++)s(.04+Math.random()*.03,(Math.random()-.5)*.12,(Math.random()-.5)*.12,-.36,"#ffd6ea");n(.05,.07,.1,0,-.01,.12,"#a860c8"),a("#7a3a9a");break}}return t}function Dl(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,c=new Ce;let l=0;for(let h=0;h<o.length;++h){const d=o[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<o.length;++f){const u=o[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=o[f].attributes.position.count}c.setIndex(d)}for(const h in s){const d=Qf(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let m=0;m<r[h].length;++m)u.push(r[h][m][f]);const p=Qf(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Qf(o){let t,e,n,i=-1,s=0;for(let l=0;l<o.length;++l){const h=o[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const r=new t(s),a=new Ue(r,e,n);let c=0;for(let l=0;l<o.length;++l){const h=o[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const m=h.getComponent(f,p);a.setComponent(f+d,p,m)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const To={subway:-6.55,el:6.5},pn={subway:-5.5,el:7.55},yi=1.9,Yi=3.3,$i=6.4,Aa=12,Ru=.7,Ra=3,jf=Ra*Aa+(Ra-1)*Ru,Pn=21,Pt=o=>new Lt(o),td={downtown:["Tower Square","Planet Plaza","Spire Street","Glass Street","Exchange","Skyline Avenue","Rooftop Square"],midtown:["Midtown Hall","Grand Concourse","Theater Row","Library","Hotel Street","Clock Street","Market Square"],rows:["Elm Avenue","Stoop Street","Brick Lane","Water Tower Road","Bakers Avenue","Fire Escape Way","Laundry Row"],suburb:["Maple Lane","Lawn Terrace","Picket Fence","Garden Way","Swing Set Court","Far Side","Cul-de-Sac"],park:["Park Pond","Park Gate"]};class uh{u=[];len=0;nodeS=[];static STEP=1;constructor(t){const e=[];let n=0;for(let h=0;h<t.length;h++){const d=t[h],f=t[(h+1)%t.length],u=d.angleTo(f),p=Math.max(1,Math.ceil(u*pt));this.nodeS.push(n);for(let m=0;m<p;m++)e.push(new R().copy(d).lerp(f,m/p).normalize());n+=u*pt}const i=e.length,s=10;let r=e;for(let h=0;h<2;h++){const d=[];for(let f=0;f<i;f++){const u=new R;for(let p=-s;p<=s;p++)u.add(r[(f+p+i)%i]);d.push(u.normalize())}r=d}const a=[0];for(let h=1;h<=i;h++)a.push(a[h-1]+r[h-1].angleTo(r[h%i])*pt);this.len=a[i];const c=Math.round(this.len/uh.STEP);let l=0;for(let h=0;h<c;h++){const d=h/c*this.len;for(;a[l+1]<d;)l++;const f=(d-a[l])/Math.max(1e-6,a[l+1]-a[l]);this.u.push(r[l].clone().lerp(r[(l+1)%i],f).normalize())}this.nodeS=this.nodeS.map(h=>h/n*this.len)}at(t,e,n){const i=this.len,s=this.u.length;t=(t%i+i)%i;const r=t/i*s,a=Math.floor(r)%s,c=r-Math.floor(r),l=this.u[a],h=this.u[(a+1)%s];return e.copy(l).lerp(h,c).normalize(),n&&(n.copy(h).sub(l),n.addScaledVector(e,-n.dot(e)).normalize()),e}frame(t,e=0,n=new Kt){const i=this.at(t,Bo,io),s=Cu.crossVectors(i,io).normalize();return n.makeBasis(s,i,io).setPosition(Pu.copy(i).multiplyScalar(pt+e)),n}}const Bo=new R,io=new R,Cu=new R,Pu=new R;class sM{O=new R;X=new R;Y=new R;Z=new R;boxes=new Float32Array(0);void=null;constructor(t){t.extractBasis(this.X,this.Y,this.Z),this.O.setFromMatrixPosition(t)}forBoxes(t,e,n){const i=this.boxes;for(let s=0;s<i.length;s+=8)i[s+4]>t&&i[s+1]<e&&n(i,s)}local(t,e){const n=oM.copy(t).sub(this.O);return e.set(n.dot(this.X),n.dot(this.Y),n.dot(this.Z))}}const oM=new R;class ed{constructor(t,e,n,i,s,r,a,c){this.kind=t,this.name=e,this.color=n,this.ring=new uh(i.map(l=>s.nodes[l].p));for(let l=0;l<i.length;l+=r){const h=this.ring.nodeS[l],d=l+1<i.length?this.ring.nodeS[l+1]:this.ring.len;if(d-h<38)continue;const f=(h+d)/2,u=s.districtAt(this.ring.at(f,new R)).d,p=td[u].filter(x=>!c.has(x)),m=p.length?Xt(a,p):`${td[u][0]} ${c.size}`;c.add(m),this.stations.push({line:this,s:f,name:m,district:u,i:this.stations.length,pieces:[]})}}ring;stations=[];trains=[];pieces=[];group=new Ge;stationAt(t){const e=this.ring.len;for(const n of this.stations){let i=t-n.s;if(i-=Math.round(i/e)*e,Math.abs(i)<Pn+.5)return n}return null}}class rM{constructor(t){this.P=t;const e=ns(7070),n=document.createElement("canvas");n.width=1024,n.height=2048,this.signCtx=n.getContext("2d"),this.signTex=new lo(n),this.signTex.colorSpace=an,this.signTex.anisotropy=4;const i=this.loops(),s=(f,u)=>{let p=0;for(let m=0;m<f.length;m++){const x=this.edgeBetween(f[m],f[(m+1)%f.length]);x>=0&&(p+=u[t.edges[x].district]??0)}return p},r=i.reduce((f,u)=>s(u,{downtown:3,midtown:1})>s(f,{downtown:3,midtown:1})?u:f),a=new Set(r),l=i.filter(f=>f.filter(u=>a.has(u)).length<=2).reduce((f,u)=>s(u,{rows:3,midtown:2,downtown:-2})>s(f,{rows:3,midtown:2,downtown:-2})?u:f),h=new Set;this.lines.push(new ed("subway","1",Pt("#d8322a"),r,t,3,e,h)),this.lines.push(new ed("el","7",Pt("#8a3fa8"),l,t,3,e,h));for(const f of this.lines)this.build(f);Math.max(1,this.openings.length);const d=new Float32Array(256*4*4);this.openings.forEach((f,u)=>{d.set([f.c.x,f.c.y,f.c.z,f.hl],u*4*4),d.set([f.t.x,f.t.y,f.t.z,f.hw],(u*4+1)*4),d.set([f.s.x,f.s.y,f.s.z,0],(u*4+2)*4)}),this.holesTex=new ka(d,1024,1,Dn,In),this.holesTex.needsUpdate=!0,this.signTex.needsUpdate=!0;for(const f of this.lines)for(const u of[1,-1])for(let p=0;p<2;p++){const m=f.stations[Math.floor((p+(u>0?0:.5))/2*f.stations.length)%f.stations.length];this.addTrain(f,u,m)}this.makeCars()}lines=[];group=new Ge;openings=[];holesTex;keepClear=[];carMeshes={};signTex;signCtx;signRows=0;onArrive=()=>{};onDepart=()=>{};edgeBetween(t,e){for(const n of this.P.nodes[t].edges){const i=this.P.edges[n];if(i.a===t&&i.b===e||i.a===e&&i.b===t)return n}return-1}loops(){const t=this.P,e=new Set,n=[];for(const i of t.edges){const s=[i.a];let r=i.a,a=i.b,c=!1;for(let h=0;h<120;h++){if(a===i.a){c=!0;break}s.push(a);const d=t.nodes[r].p,f=t.nodes[a].p,u=new R().crossVectors(d,f).cross(f).normalize().negate();let p=-1,m=-2;for(const x of t.nodes[a].edges){const g=t.edges[x],M=g.a===a?g.b:g.a;if(M===r)continue;const _=new R().crossVectors(f,t.nodes[M].p).cross(f).normalize().negate(),y=u.dot(_);y>m&&(m=y,p=M)}if(p<0||m<.8)break;r=a,a=p}if(!c)continue;const l=[...s].sort((h,d)=>h-d).join(",");e.has(l)||(e.add(l),n.push(s))}return n}build(t){const e=[],n=[],i=[],s=new Kt,r=(f,u,p,m,x=0)=>{t.ring.frame(f,x,s);const g=new sM(s),M=u.filter(b=>!b.ghost),_=new Float32Array(M.length*8);M.forEach((b,T)=>_.set([b.x0,b.y0,b.z0,b.x1,b.y1,b.z1,b.k,b.ref],T*8)),g.boxes=_,g.void=m,t.pieces.push(g);const y=u.filter(b=>b.c);if(y.length){const b=Ii(y);b.applyMatrix4(s),e.push(b)}if(p.length){const b=Ii(p);b.applyMatrix4(s),n.push(b)}return g},a=t.kind==="subway",c=a?6:5;for(let f=0;f<t.ring.len;f+=c){if(t.stationAt(f+c/2))continue;const p=this.nearNode(t,f+c/2);r(f+c/2,a?this.tunnel(c,f):this.viaduct(c,f,p),a?this.tunnelLamps(c,f):[],a?[-3.6,To.subway-.6,-c/2-.05,3.6,-1.3,c/2+.05]:null)}for(const f of t.stations){const p=Pn*2/6;for(let m=0;m<6;m++){const x=-Pn+(m+.5)*p,g=r(f.s+x,a?this.subwayStation(p,x,f,t):this.elStation(p,x,f,t,this.nearNode(t,f.s+x)),a?this.stationLamps(p,x):this.elLamps(p,x),a?[-6.7,To.subway-.8,-p/2-.05,6.7,-1.15,p/2+.05]:null);f.pieces.push(g),i.push(...this.signs(f,p,x,a,s))}for(const m of[-1,1])for(const x of[-1,1])a?this.subwayStair(t,f,m,x,r):this.elStair(t,f,m,x,r)}const l=Dl(e,!1),h=a?De(new ye({vertexColors:!0}),{under:!0,lamp:.62}):De(new ye({vertexColors:!0}),{interior:"attr",ambient:1}),d=new ie(l,h);if(d.receiveShadow=!a,d.castShadow=!a,t.group.add(d),n.length){const f=De(new ye({vertexColors:!0}),{fEmissive:a?"totalEmissiveRadiance += vColor.rgb * 1.6;":"totalEmissiveRadiance += vColor.rgb * (0.2 + 2.0 * (1.0 - swDay(vSwPos)));"});t.group.add(new ie(Dl(n,!1),f))}if(i.length){const f=new wn({map:this.signTex,toneMapped:!0}),u=Dl(i,!1),p=new ie(u,a?f:De(new ye({map:this.signTex,emissive:"#ffffff",emissiveMap:this.signTex,emissiveIntensity:.35})));t.group.add(p)}this.group.add(t.group)}nearNode(t,e){let n=1/0;for(const i of t.ring.nodeS){let s=e-i;s-=Math.round(s/t.ring.len)*t.ring.len,n=Math.min(n,Math.abs(s))}return n}track(t,e,n,i,s){const r=(c,l,h,d,f,u,p,m=!1)=>i.push({x0:c,y0:l,z0:h,x1:d,y1:f,z1:u,c:p,k:0,ref:0,out:63,ghost:m}),a=Pt("#8a8d92");for(const c of[-yi,yi]){for(let l=-t/2+(.6-e%.6)%.6;l<t/2;l+=.6)r(c-1.2,n,l-.11,c+1.2,n+.14,l+.11,s,!0);for(const l of[-.72,.72])r(c+l-.04,n+.14,-t/2,c+l+.04,n+.3,t/2,a,!0)}}tunnel(t,e){const n=[],i=(a,c,l,h,d,f,u)=>n.push({x0:a,y0:c,z0:l,x1:h,y1:d,z1:f,c:u,k:0,ref:0,out:0}),s=To.subway-.3,r=t/2;i(-3.7,s-.5,-r,3.7,s,r,Pt("#4a4844")),this.track(t,e,s,n,Pt("#3a2e26"));for(const a of[-yi,yi])i(a+Math.sign(a)*1.15-.06,s+.2,-r,a+Math.sign(a)*1.15+.06,s+.32,r,Pt("#6a6458"));i(-3.9,s-.5,-r,-3.6,-1.3,r,Pt("#5c5a54")),i(3.6,s-.5,-r,3.9,-1.3,r,Pt("#5c5a54")),i(-3.9,-1.4,-r,3.9,-.6,r,Pt("#55534e")),i(-3.6,-2.4,-r,-3.5,-2.2,r,Pt("#202022")),i(3.5,-2.4,-r,3.6,-2.2,r,Pt("#202022"));for(let a=-r+1.5;a<r;a+=3)this.ibeam(n,0,a,s,-1.4,Pt("#3a4a44"));return n}tunnelLamps(t,e){const n=[];if(Math.floor(e/6)%2===0)for(const i of[-3.55,3.55])n.push({x0:i-.06,y0:-2.9,z0:-.15,x1:i+.06,y1:-2.7,z1:.15,c:Pt("#ffe6b0"),k:0,ref:0,out:0});return n}ibeam(t,e,n,i,s,r,a=.3){t.push({x0:e-a/2,y0:i,z0:n-a/2,x1:e+a/2,y1:s,z1:n-a/2+.05,c:r,k:0,ref:0,out:0}),t.push({x0:e-a/2,y0:i,z0:n+a/2-.05,x1:e+a/2,y1:s,z1:n+a/2,c:r,k:0,ref:0,out:0}),t.push({x0:e-.03,y0:i,z0:n-a/2,x1:e+.03,y1:s,z1:n+a/2,c:r,k:0,ref:0,out:0})}subwayStation(t,e,n,i){const s=[],r=(p,m,x,g,M,_,y,b=!1)=>s.push({x0:p,y0:m,z0:x,x1:g,y1:M,z1:_,c:y,k:0,ref:0,out:0,ghost:b}),a=t/2,c=To.subway-.3,l=pn.subway,h=-1.2;r(-Yi,c-.5,-a,Yi,c,a,Pt("#4a4844")),this.track(t,n.s+e,c,s,Pt("#3a2e26"));for(const p of[-yi,yi])r(p+Math.sign(p)*1.15-.06,c+.2,-a,p+Math.sign(p)*1.15+.06,c+.32,a,Pt("#6a6458"));const d=Pt("#e9e4d6"),f=i.color.clone().lerp(Pt("#e9e4d6"),.25);for(const p of[-1,1]){const m=p*Yi,x=p*$i;r(Math.min(m,x),c-.5,-a,Math.max(m,x),l,a,Pt("#8d8a84")),r(Math.min(m,m+p*.6),l,-a,Math.max(m,m+p*.6),l+.01,a,Pt("#e3b821"),!0);const g=p*$i,M=p*($i+.3);r(Math.min(g,M),l,-a,Math.max(g,M),h,a,d),r(Math.min(g,g-p*.02),l+2.3,-a,Math.max(g,g-p*.02),l+2.75,a,f,!0),r(Math.min(g,g-p*.02),l,-a,Math.max(g,g-p*.02),l+.25,a,Pt("#6c6a64"),!0);for(let _=-a;_<a;_+=.5){const y=e+_,b=Math.abs(y)>8.9&&Math.abs(y)<20.6;Math.abs((y%9+9)%9-4.5)<.25&&!b&&this.ibeam(s,p*4.9,_,l,h,Pt("#2e5a4a")),Math.abs((y%12+12)%12-6)<.25&&Math.abs(y)<8&&r(Math.min(p*5.7,p*6.25),l,_-.9,Math.max(p*5.7,p*6.25),l+.45,_+.9,Pt("#7a5636")),Math.abs((y%15+15)%15-2)<.25&&Math.abs(y)<8&&r(Math.min(p*6,p*6.35),l,_-.2,Math.max(p*6,p*6.35),l+.85,_+.2,Pt("#3a3d40"))}for(const _ of[-1,1]){const y=_*18.4-e;if(y>-a&&y<a)for(let b=0;b<2;b++){const T=p*(Yi+.45+b*.55);r(Math.min(T-.1,T+.1),l,y-.4,Math.max(T-.1,T+.1),l+1,y+.4,Pt("#9aa0a6"),!0),r(Math.min(T,T+.4*p),l+.85,y-.02,Math.max(T,T+.4*p),l+.9,y+.02,Pt("#c4c8cc"),!0)}}}for(const p of[-1,1])if(Math.abs(e+p*a)>Pn-.1){const m=p*a;for(const x of[-1,1])r(Math.min(x*3.65,x*6.9),c-.5,Math.min(m,m-p*.3),Math.max(x*3.65,x*6.9),h,Math.max(m,m-p*.3),Pt("#e9e4d6"))}const u=[];for(const p of[-1,1])for(const m of[-1,1]){const x=p>0?9.6:-20.1,g=p>0?20.1:-9.6;u.push([Math.min(m*4.5,m*$i),x-e,Math.max(m*4.5,m*$i),g-e])}for(const[p,m,x,g]of Ul([-$i-.3,-a,$i+.3,a],u))r(p,h,m,x,-.5,g,Pt("#d8d3c6"));for(let p=-a;p<a;p+=.5)Math.abs(((e+p)%4.5+4.5)%4.5-2.25)<.25&&this.ibeam(s,0,p,c,h,Pt("#2e5a4a"));return s}stationLamps(t,e){const n=[];for(const i of[-1,1])for(let s=-t/2+.6;s<t/2;s+=3.5)Math.abs(e+s)<Pn-1&&n.push({x0:Math.min(i*4.3,i*5.5),y0:-1.32,z0:s,x1:Math.max(i*4.3,i*5.5),y1:-1.24,z1:s+2.2,c:Pt("#fff6e0"),k:0,ref:0,out:0});return n}subwayStair(t,e,n,i,s){const r=i*14.8,a=t.ring.frame(e.s+r,0,new Kt),c=new R,l=new R,h=new R;a.extractBasis(c,l,h);const d=i>0,f=n*5.4*(d?-1:1),u=[],p=(O,F,B,Z,K,st,tt,ot=!1)=>u.push({x0:Math.min(O,Z),y0:F,z0:Math.min(B,st),x1:Math.max(O,Z),y1:K,z1:Math.max(B,st),c:tt,k:0,ref:0,out:0,ghost:ot}),m=pn.subway,x=30,g=-m/x,M=.3,_=-5.2,y=Pt("#9a968e"),b=Pt("#e9e4d6"),T=Pt("#1f4a38");for(let O=0;O<x;O++)p(f-.8,m+O*g-.4,_+O*M,f+.8,m+(O+1)*g,_+(O+1)*M,y);p(f-.8,-.6,_+x*M,f+.8,0,5.6,y),p(f-.95,m,_-.3,f-.8,0,5.6,b),p(f+.8,m,_-.3,f+.95,0,5.6,b),p(f-.95,-.5,_-.3,f+.95,0,-2,Pt("#8d8a84")),p(f-1,0,-2,f-.9,1.05,5.6,T),p(f+.9,0,-2,f+1,1.05,5.6,T),p(f-1,0,-2.1,f+1,1.05,-2,T);for(const O of[-1,1])p(f+O*.95-.06,0,5.5,f+O*.95+.06,2.4,5.62,T);const A=[];for(const O of[-1,1])A.push({x0:f+O*.95-.17,y0:2.4,z0:5.39,x1:f+O*.95+.17,y1:2.74,z1:5.73,c:Pt("#5fd68a"),k:0,ref:0,out:0});if(d)for(const O of[...u,...A]){const F=-O.z1,B=-O.z0;O.z0=F,O.z1=B;const Z=-O.x1,K=-O.x0;O.x0=Z,O.x1=K}const v=s(e.s+r,u,A,d?[-f-.95,m-.6,-5.8,-f+.95,1.2,-_+.3]:[f-.95,m-.6,_-.3,f+.95,1.2,5.8]);e.pieces.push(v);const w=d?-f:f,S=d?-5.6:-2,L=d?2:5.6,U=v.O.clone().addScaledVector(v.X,w).addScaledVector(v.Z,(S+L)/2).normalize();this.openings.push({c:U,t:v.Z.clone(),s:v.X.clone(),hl:(L-S)/2-.02,hw:.94}),this.keepClear.push({c:U.clone().multiplyScalar(pt),r:4.2})}viaduct(t,e,n,i=!1){const s=[],r=(f,u,p,m,x,g,M,_=!1)=>s.push({x0:f,y0:u,z0:p,x1:m,y1:x,z1:g,c:M,k:0,ref:0,out:63,ghost:_}),a=t/2,c=Pt("#3e5a4a"),l=Pt("#2e4238"),h=To.el-.3;this.track(t,e,h,s,Pt("#4a3a2c"));for(const f of[-yi,yi])for(const u of[-.85,.85])r(f+u-.06,h-1,-a,f+u+.06,h,a,c);if(r(-.6,h-.08,-a,.6,h,a,l),!i)for(const f of[-1,1])r(f*3.3-.05,h,-a,f*3.3+.05,h+.9,a,c);if((e%10+10)%10<t&&n>9){for(const u of[-1,1])this.ibeam(s,u*3.9,0,0,h-1,c,.42),r(u*3.9-.35,0,0-.35,u*3.9+.35,.25,0+.35,l);r(-4.2,h-1.45,0-.25,4.2,h-1,0+.25,c);for(const u of[-1,1])r(u*3.9-.06-(u>0?.6:0),h-2.2,0-.06,u*3.9+.06+(u<0?.6:0),h-2.05,0+.06,c)}return s}elStation(t,e,n,i,s){const r=this.viaduct(t,n.s+e,s,!0),a=(f,u,p,m,x,g,M,_=!1)=>r.push({x0:Math.min(f,m),y0:u,z0:p,x1:Math.max(f,m),y1:x,z1:g,c:M,k:0,ref:0,out:63,ghost:_}),c=t/2,l=pn.el,h=Pt("#3e5a4a"),d=Pt("#7a6a58");for(const f of[-1,1]){const u=[];for(const p of[-1,1]){const m=p>0?14.4:-19.3,x=p>0?19.3:-14.4;u.push([Math.min(f*4.85,f*6.35),m-e,Math.max(f*4.85,f*6.35),x-e])}for(const[p,m,x,g]of Ul([Math.min(f*Yi,f*6.3),-c,Math.max(f*Yi,f*6.3),c],u))a(p,l-.35,m,x,l,g,d);a(f*Yi,l,-c,f*(Yi+.6),l+.01,c,Pt("#e3b821"),!0);for(const[,p,,m]of Ul([f*6.2,-c,f*6.3,c],u.map(x=>[Math.min(x[0],x[2])-.2,x[1],Math.max(x[0],x[2])+.2,x[3]])))a(f*6.2,l,p,f*6.3,l+1.1,m,h);a(f*6,l-1,-c,f*6.3,l-.35,c,h);for(let p=-c;p<c;p+=.5){const m=e+p;Math.abs((m%10+10)%10-5)<.25&&s>9&&this.ibeam(r,f*6.15,p,0,l-1,h,.3),Math.abs((m%6+6)%6-3)<.25&&a(f*5.55,l,p-.07,f*5.7,l+2.9,p+.07,h),Math.abs((m%12+12)%12-6)<.25&&Math.abs(m)<10&&a(f*5.1,l,p-.9,f*5.5,l+.45,p+.9,Pt("#6a4a30"))}a(f*3.6,l+2.9,-c,f*6.6,l+3.05,c,Pt("#5a6a62")),a(f*3.55,l+2.75,-c,f*3.65,l+2.95,c,h)}return r}elLamps(t,e){const n=[];for(const i of[-1,1])for(let s=-t/2+1;s<t/2;s+=4)Math.abs(e+s)<Pn-1&&n.push({x0:Math.min(i*4.6,i*4.9),y0:pn.el+2.75,z0:s,x1:Math.max(i*4.6,i*4.9),y1:pn.el+2.85,z1:s+.6,c:Pt("#fff2d0"),k:0,ref:0,out:0});return n}elStair(t,e,n,i,s){const r=i*12.2,a=i<0,c=n*5.6*(a?-1:1),l=[],h=(T,A,v,w,S,L,U,O=!1)=>l.push({x0:Math.min(T,w),y0:A,z0:Math.min(v,L),x1:Math.max(T,w),y1:S,z1:Math.max(v,L),c:U,k:0,ref:0,out:63,ghost:O}),d=pn.el,f=42,u=d/f,p=.3,m=6.8,x=m-f*p,g=Pt("#3e5a4a"),M=Pt("#6c6a66");for(let T=0;T<f;T++)h(c-.65,d-(T+1)*u-.08+u,m-(T+1)*p,c+.65,d-T*u,m-T*p,M);for(const T of[-1,1])for(let A=0;A<f;A+=3)h(c+T*.7-.04,d-(A+3)*u,m-(A+3)*p,c+T*.7+.04,d-A*u+1,m-A*p,g);for(const T of[m-4.5,m-9])for(const A of[-1,1])h(c+A*.6-.07,0,T-.07,c+A*.6+.07,d-(m-T)/p*u-.1,T+.07,g);if(a)for(const T of l){const A=-T.z1,v=-T.z0;T.z0=A,T.z1=v;const w=-T.x1,S=-T.x0;T.x0=w,T.x1=S}const _=s(e.s+r,l,[],null);e.pieces.push(_);const y=_.O.clone().addScaledVector(_.X,a?-c:c).addScaledVector(_.Z,a?-x:x);this.keepClear.push({c:y.setLength(pt),r:3});const b=_.O.clone().addScaledVector(_.X,a?-c:c).setLength(pt);this.keepClear.push({c:b,r:4})}signs(t,e,n,i,s){let r=t.signRow;if(r===void 0){r=this.signRows++,t.signRow=r;const h=this.signCtx,d=r*64;h.fillStyle="#16181b",h.fillRect(0,d,1024,64),h.fillStyle="#f4f2ec",h.font='600 40px "Helvetica Neue", Helvetica, Arial, sans-serif',h.textBaseline="middle",h.fillText(t.name,92,d+33),h.fillStyle="#"+t.line.color.getHexString(),h.beginPath(),h.arc(46,d+32,24,0,Math.PI*2),h.fill(),h.fillStyle="#fff",h.font='700 32px "Helvetica Neue", Helvetica, Arial, sans-serif',h.textAlign="center",h.fillText(t.line.name,46,d+34),h.textAlign="left"}const a=[],c=1-(r*64+64)/2048,l=1-r*64/2048;for(let h=-e/2;h<e/2;h+=.5){const d=n+h;if(!(Math.abs((d%10+10)%10-5)>=.25||Math.abs(d)>Pn-3))for(const f of[-1,1]){const u=new Vn(3.2,.2),p=u.attributes.uv;for(let m=0;m<p.count;m++)p.setXY(m,p.getX(m)*(420/1024)*1.15,c+p.getY(m)*(l-c));u.scale(1,1.6,1),u.rotateY(f>0?-Math.PI/2:Math.PI/2),i?u.translate(f*($i-.03),pn.subway+1.75,h):u.translate(f*3.62,pn.el+2.55,h),u.applyMatrix4(s),a.push(u)}}return a}addTrain(t,e,n){const i={line:t,dir:e,s:n.s+e*jf/2,v:0,next:n.i,state:"dwell",t:4+Math.random()*6,doors:1,cars:[],peopled:!1,atStation:n};for(let s=0;s<Ra;s++){const r={p:new R,up:new R,fwd:new R,on:!0,frame:new cM(t.kind),train:i,i:s,ss:0,v:0,vel:new R,model:"sedan"};i.cars.push(r)}t.trains.push(i),this.place(i)}stopS(t){return t.line.stations[t.next].s+t.dir*jf/2}place(t){const e=t.line;for(const n of t.cars){const i=t.s-t.dir*(n.i*(Aa+Ru)+Aa/2);n.ss=i,e.ring.at(i,Bo,io);const s=Cu.crossVectors(io,Bo).normalize();n.up.copy(Bo),n.fwd.copy(io).multiplyScalar(t.dir),n.p.copy(Bo).multiplyScalar(pt+pn[e.kind]).addScaledVector(s,yi*t.dir),n.vel.copy(n.fwd).multiplyScalar(t.v),n.v=t.v,n.frame.set(n.p,n.up,n.fwd,t.doors,t.dir)}}update(t,e){for(const n of this.lines)for(const i of n.trains){const s=[];for(const a of i.cars){const c=a.frame.local(e.pos,new R);a.frame.inside(c)&&s.push({c:a,l:c})}const r=s.length?s[0].c.frame.quat():null;if(i.state==="dwell")i.t-=t,i.doors=ze.clamp(i.doors+(i.t>1.6?1:-1)*t*1.1,0,1),i.t<=0&&i.doors<=0&&(i.atStation&&this.onDepart(i,i.atStation),i.state="run",i.atStation=null,i.next=(i.next+i.dir+n.stations.length)%n.stations.length);else{let a=(this.stopS(i)-i.s)*i.dir;a=(a%n.ring.len+n.ring.len)%n.ring.len;const c=n.kind==="subway"?17:15,l=Math.min(c,Math.sqrt(2*1.1*Math.max(0,a)));i.v+=ze.clamp(l-i.v,-1.6*t,1.2*t);const h=Math.min(a,i.v*t);i.s+=i.dir*h,a-h<.02&&(i.s=this.stopS(i),i.v=0,i.state="dwell",i.t=9,i.atStation=n.stations[i.next],this.onArrive(i,i.atStation))}this.place(i);for(const a of s){a.c.frame.world(a.l,e.pos);const c=a.c.frame.quat();e.q.premultiply(c.multiply(r.clone().invert()));break}}this.drawCars()}framesNear(t,e=[]){e.length=0;for(const n of this.lines){for(const i of n.pieces)i.O.distanceToSquared(t)<15*15&&e.push(i);for(const i of n.stations)for(const s of i.pieces)s.O.distanceToSquared(t)<15*15&&e.push(s);for(const i of n.trains)for(const s of i.cars)s.p.distanceToSquared(t)<12*12&&e.push(s.frame)}return e}under(t){const e=t.length();if(e>pt+1.3||e<pt-9)return!1;const n=this.lines[0],i=new R;for(const s of n.pieces)if(s.void&&s.O.distanceToSquared(t)<12*12&&(s.local(t,i),nd(i,s.void)))return!0;for(const s of n.stations)for(const r of s.pieces)if(r.void&&r.O.distanceToSquared(t)<14*14&&(r.local(t,i),nd(i,r.void)))return!0;return!1}stationOf(t){for(const e of this.lines)for(const n of e.stations)for(const i of n.pieces){if(i.O.distanceToSquared(t)>30*30)continue;const s=i.local(t,new R),r=e.kind==="subway"?pn.subway-1.5:pn.el-.5,a=e.kind==="subway"?-.6:pn.el+3;if(Math.abs(s.x)<7&&s.y>r&&s.y<a&&Math.abs(s.z)<6)return n}return null}carOf(t){const e=new R;for(const n of this.lines)for(const i of n.trains)for(const s of i.cars)if(!(s.p.distanceToSquared(t)>64)&&(s.frame.local(t,e),s.frame.inside(e)))return s;return null}nextName(t){return t.line.stations[t.state==="dwell"?(t.next+t.dir+t.line.stations.length)%t.line.stations.length:t.next].name}makeCars(){for(const t of["subway","el"]){const e=fM(t,this.lines.find(c=>c.kind===t).color),n=this.lines.filter(c=>c.kind===t).reduce((c,l)=>c+l.trains.length*Ra,0),i=new me(e.body,De(new ye({vertexColors:!0}),{interior:"attr"}),n),s=new me(e.glass,De(new ye({color:"#a9c4d0",transparent:!0,opacity:.28,depthWrite:!1,side:En})),n),r=new me(e.lamps,new wn({vertexColors:!0}),n),a=new me(new ae(1,1,1),De(new ye({color:t==="subway"?"#b8bcc2":"#7a2a26"}),{interior:!0,ambient:.8}),n*12);for(const c of[i,s,r,a])c.frustumCulled=!1,this.group.add(c);i.castShadow=!0,i.receiveShadow=!0,a.castShadow=!0,s.renderOrder=2,this.carMeshes[t]={body:i,glass:s,lamps:r,doors:a}}}m4=new Kt;dm=new Kt;drawCars(){for(const t of["subway","el"]){const e=this.carMeshes[t];let n=0,i=0;for(const s of this.lines)if(s.kind===t)for(const r of s.trains)for(const a of r.cars){const c=a.frame;this.m4.makeBasis(c.X,c.Y,c.Z).setPosition(c.O),e.body.setMatrixAt(n,this.m4),e.glass.setMatrixAt(n,this.m4),e.lamps.setMatrixAt(n,this.m4),n++;for(const l of[-1,1])for(const h of[-4,0,4])for(const d of[-1,1]){const f=l===c.doorSide?r.doors:0,u=h+d*(.33+f*.6);this.dm.compose(Pu.set(l*1.4,1,u),aM.identity(),lM.set(.05,2,.64)),e.doors.setMatrixAt(i++,this.m4.clone().multiply(this.dm))}}for(const s of[e.body,e.glass,e.lamps])s.count=n,s.instanceMatrix.needsUpdate=!0;e.doors.count=i,e.doors.instanceMatrix.needsUpdate=!0}}cars(){const t=[];for(const e of this.lines)for(const n of e.trains)t.push(...n.cars);return t}clearOf(t){for(const e of this.keepClear)if(e.c.distanceTo(t)<e.r)return!1;return!0}}const aM=new we,lM=new R;function nd(o,t){return o.x>t[0]&&o.x<t[3]&&o.y>t[1]&&o.y<t[4]&&o.z>t[2]&&o.z<t[5]}function Ul(o,t){const e=[o[0],o[2]];for(const i of t)i[0]>o[0]&&i[0]<o[2]&&e.push(i[0]),i[2]>o[0]&&i[2]<o[2]&&e.push(i[2]);e.sort((i,s)=>i-s);const n=[];for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1];if(r-s<1e-4)continue;const a=(s+r)/2,c=t.filter(h=>a>h[0]&&a<h[2]).map(h=>[Math.max(h[1],o[1]),Math.min(h[3],o[3])]).filter(h=>h[1]>h[0]).sort((h,d)=>h[0]-d[0]);let l=o[1];for(const[h,d]of c)h>l&&n.push([s,l,r,h]),l=Math.max(l,d);l<o[3]&&n.push([s,l,r,o[3]])}return n}const ee=1.4,en=2.45,Qt=Aa/2,Ca=[-4,0,4],to=.65;class cM{O=new R;X=new R;Y=new R;Z=new R;doors=0;doorSide=1;fixed;door;constructor(t){const e=[],n=(i,s,r,a,c,l)=>e.push(i,s,r,a,c,l,0,0);n(-ee,-1,-Qt,ee,0,Qt),n(-ee,en,-Qt,ee,en+.3,Qt),n(-ee,0,-Qt-.05,ee,en,-Qt+.05),n(-ee,0,Qt-.05,ee,en,Qt+.05);for(const i of[-1,1]){let s=-Qt;for(const r of Ca)n(Math.min(i*ee,i*(ee-.08)),0,s,Math.max(i*ee,i*(ee-.08)),en,r-to),s=r+to;n(Math.min(i*ee,i*(ee-.08)),0,s,Math.max(i*ee,i*(ee-.08)),en,Qt),n(Math.min(i*ee,i*(ee-.08)),2.05,-Qt,Math.max(i*ee,i*(ee-.08)),en,Qt);for(const[r,a]of[[-5.85,-4.7],[-3.3,-.7],[.7,3.3],[4.7,5.85]])n(Math.min(i*1,i*(ee-.08)),0,r,Math.max(i*1,i*(ee-.08)),.45,a)}this.fixed=new Float32Array(e),this.door=new Float32Array(2*3*8)}set(t,e,n,i,s){this.O.copy(t),this.Y.copy(e),this.Z.copy(n),this.X.crossVectors(e,n).normalize(),this.doors=i,this.doorSide=-1;let r=0;for(const a of[-1,1])for(const c of Ca){const l=a!==this.doorSide||i<.6;this.door.set(l?[Math.min(a*ee,a*(ee-.08)),0,c-to,Math.max(a*ee,a*(ee-.08)),2.05,c+to,0,0]:[0,0,0,0,0,0,0,0],r),r+=8}}forBoxes(t,e,n){for(const i of[this.fixed,this.door])for(let s=0;s<i.length;s+=8)i[s+3]>i[s]&&i[s+4]>t&&i[s+1]<e&&n(i,s)}local(t,e){const n=hM.copy(t).sub(this.O);return e.set(n.dot(this.X),n.dot(this.Y),n.dot(this.Z))}world(t,e){return e.copy(this.O).addScaledVector(this.X,t.x).addScaledVector(this.Y,t.y).addScaledVector(this.Z,t.z)}inside(t){return Math.abs(t.x)<ee-.05&&t.y>-.35&&t.y<en&&Math.abs(t.z)<Qt-.05}quat(){return new we().setFromRotationMatrix(new Kt().makeBasis(this.X,this.Y,this.Z))}}const hM=new R;function fM(o,t){const e=[],n=[],i=[],s=Pt(o==="subway"?"#c9cdd2":"#8a2e2a"),r=Pt("#e6e0d2"),a=(l,h,d,f,u,p,m,x=0,g)=>e.push({x0:Math.min(l,f),y0:h,z0:Math.min(d,p),x1:Math.max(l,f),y1:u,z1:Math.max(d,p),c:m,cIn:g,k:0,ref:0,out:x});a(-1.35,-.95,-Qt+.2,1.35,0,Qt-.2,Pt("#3a3c40"),63);for(const l of[-4.3,4.3]){a(-1.15,-1.05,l-1.2,1.15,-.55,l+1.2,Pt("#1c1d20"),63);for(const h of[-1,1])for(const d of[-.8,.8])a(h*.78-.08,-1.05,l+d-.42,h*.78+.08,-.25,l+d+.42,Pt("#2a2b2e"),63)}a(-ee+.05,-.1,-Qt,ee-.05,0,Qt,Pt("#8a8780"),0);const c=[[-5.85,-4.7],[-3.3,-.7],[.7,3.3],[4.7,5.85]];for(const l of[-1,1]){const h=l*ee,d=l*(ee-.07),f=l>0?1:2;for(const[p,m]of c)a(h,0,p,d,.95,m,s,f,r),a(h,1.85,p,d,2.05,m,s,f,r),n.push({x0:Math.min(h,d)+.02,y0:.95,z0:p,x1:Math.max(h,d)-.02,y1:1.85,z1:m,c:Pt("#a9c4d0"),k:0,ref:0,out:0});for(const p of Ca)for(const m of[-1,1]){const x=p+m*to,g=p+m*(to+.05);a(h,0,x,d,2.05,g,s,f,r)}for(const[p,m]of[[-Qt,-5.85],[5.85,Qt]])a(h,0,p,d,2.05,m,s,f,r);a(h,2.05,-Qt,d,en,Qt,s,f,r),a(l*(ee+.01),2.1,-Qt,l*(ee-.01),2.25,Qt,t,f),a(l*(ee-.07),2.08,-Qt+.3,l*(ee-.09),2.38,Qt-.3,Pt("#d9c9a6"));const u=Pt(o==="subway"?"#e0912a":"#2f5f9a");for(const[p,m]of c)a(l*1,.38,p+.05,l*(ee-.08),.45,m-.05,u),a(l*1,0,p+.1,l*1.04,.38,m-.1,Pt("#6a6a6a")),a(l*(ee-.16),.45,p+.05,l*(ee-.08),.95,m-.05,u);for(const p of Ca)for(const m of[-1,1])a(l*.62-.025,0,p+m*.75-.025,l*.62+.025,en,p+m*.75+.025,Pt("#d4d8dc"));a(l*.62-.02,2,-Qt+.3,l*.62+.02,2.04,Qt-.3,Pt("#d4d8dc"))}a(-ee-.02,en,-Qt,ee+.02,en+.14,Qt,s,4,Pt("#efece4"));for(const l of[-3.5,3.5])a(-.8,en+.14,l-1.1,.8,en+.45,l+1.1,Pt("#9ea2a6"),63);for(const l of[-1,1]){const h=l*Qt,d=l*(Qt-.08);a(-ee,0,h,-.45,en,d,s,l>0?16:32,r),a(.45,0,h,ee,en,d,s,l>0?16:32,r),a(-.45,1.95,h,.45,en,d,s,l>0?16:32,r),a(-.45,0,h,.45,1.95,d,Pt("#6e6a64"),l>0?16:32),a(.7,1.85,l*(Qt+.02),1.05,2.2,l*(Qt+.04),t,63),i.push({x0:-1.1,y0:.5,z0:Math.min(l*Qt,l*(Qt+.05)),x1:-.85,y1:.7,z1:Math.max(l*Qt,l*(Qt+.05)),c:l>0?Pt("#fff4d6"):Pt("#ff3020"),k:0,ref:0,out:0}),i.push({x0:.85,y0:.5,z0:Math.min(l*Qt,l*(Qt+.05)),x1:1.1,y1:.7,z1:Math.max(l*Qt,l*(Qt+.05)),c:l>0?Pt("#fff4d6"):Pt("#ff3020"),k:0,ref:0,out:0})}for(const l of[-1,1])i.push({x0:Math.min(l*.35,l*.55),y0:en-.05,z0:-Qt+.5,x1:Math.max(l*.35,l*.55),y1:en-.01,z1:Qt-.5,c:Pt("#fffaf0"),k:0,ref:0,out:0});return{body:Ii(e),glass:Ii(n),lamps:Ii(i)}}const dM=["Sunset","Bumblebee","Zebra","Rainbow","Midnight","Peppermint","Lemon","Ocean","Flamingo","Tangerine","Mint","Grape","Cherry","Lime","Sky","Tiger","Polka","Checkers","Candy Cane","Watermelon","Blueberry","Pumpkin","Lavender","Coral","Snowflake","Ember","Moss","Gold","Silver","Jade","Plum","Desert","Storm","Rose","Teal","Cocoa","Banana","Bubblegum","Galaxy","Lightning"],id=[["#ff7a3d","#ffd24a"],["#ffd21a","#1c1c1c"],["#ffffff","#141414"],["#ff4a6a","#3fb0ff"],["#141c3a","#6a7ad8"],["#ffffff","#e8323a"],["#fff07a","#ffffff"],["#1f6fb0","#7fd8e8"],["#ff7ab8","#ffd0e4"],["#ff8a1a","#ffc87a"],["#7fe0b0","#ffffff"],["#7a3aa8","#c89af0"],["#c8102e","#ff8a9a"],["#8ad61a","#2a6a1a"],["#8ad0ff","#ffffff"],["#ff8a1a","#141414"],["#ff4a6a","#ffffff"],["#141414","#f2f2f2"],["#e8323a","#ffffff"],["#3ab84a","#ff5a6a"],["#3a4ad8","#9ab0ff"],["#ff7a1a","#3a2a1a"],["#b89af0","#f2eaff"],["#ff7a6a","#ffd8c8"],["#e8f4ff","#7ab0e8"],["#ff4a1a","#ffb02e"],["#4a6a2a","#9ab86a"],["#d8a832","#fff0b0"],["#b8c0c8","#ffffff"],["#1a8a6a","#7ae0c0"],["#5a1a4a","#c86aa8"],["#d8b07a","#fff0d0"],["#3a4250","#c8d0dc"],["#e85a8a","#ffd0e0"],["#1aa8a8","#b0f0f0"],["#6a3a1a","#d8a878"],["#ffe34a","#7a5a1a"],["#ff8ad8","#8ad8ff"],["#1a1040","#c8a8ff"],["#ffe800","#2a2a6a"]],sd=["stripes","chevrons","halves","dots","rays"],Ha=dM.map((o,t)=>({name:o,a:id[t][0],b:id[t][1],pattern:sd[t%sd.length]})),Nl=new Map;function uM(o){if(Nl.has(o))return Nl.get(o);const t=Ha[o],e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");if(n.fillStyle=t.a,n.fillRect(0,0,256,256),n.fillStyle=t.b,t.pattern==="stripes")for(let s=0;s<256;s+=64)n.fillRect(s,0,32,256);else if(t.pattern==="halves")n.fillRect(128,0,128,256);else if(t.pattern==="dots")for(let s=16;s<256;s+=48)for(let r=16;r<256;r+=48)n.beginPath(),n.arc(r+(s%96?24:0),s,12,0,Math.PI*2),n.fill();else if(t.pattern==="chevrons")for(let s=-64;s<256;s+=64)n.beginPath(),n.moveTo(0,s),n.lineTo(128,s+64),n.lineTo(256,s),n.lineTo(256,s+28),n.lineTo(128,s+92),n.lineTo(0,s+28),n.fill();else for(let s=0;s<8;s++)n.beginPath(),n.moveTo(128,0),n.lineTo(s*36-10,256),n.lineTo(s*36+8,256),n.fill();const i=new lo(e);return i.colorSpace=an,Nl.set(o,i),i}function Lu(o,t=9.6){const e=new Ge,n=t/2,i=3.4,s=new Ce,r=new Float32Array([0,.25,-i*.62,-n,-.12,i*.42,0,.18,i*.18,0,.25,-i*.62,0,.18,i*.18,n,-.12,i*.42]),a=new Float32Array([.5,0,0,1,.5,.75,.5,0,.5,.75,1,1]);s.setAttribute("position",new Ue(r,3)),s.setAttribute("uv",new Ue(a,2)),s.computeVertexNormals();const c=new ie(s,De(new ye({map:uM(o),side:En}),{ambient:1.3}));c.castShadow=!0,e.add(c);const l=(d,f,u=.03)=>{const p=new ie(new Ye(u,u,d.distanceTo(f),6),De(new ye({color:"#d8dce2"}),{ambient:1.3}));p.position.copy(d).add(f).multiplyScalar(.5),p.quaternion.setFromUnitVectors(new R(0,1,0),f.clone().sub(d).normalize()),e.add(p)},h=(d,f,u)=>new R(d,f,u);return l(h(0,.22,-i*.62),h(0,.15,i*.3)),l(h(-n*.55,.05,.4),h(n*.55,.05,.4)),l(h(0,.15,-.1),h(-.75,-1.25,-.8),.011),l(h(0,.15,-.1),h(.75,-1.25,-.8),.011),l(h(-.8,-1.25,-.8),h(.8,-1.25,-.8),.016),e}class pM{which=-1;open=!1;roll=0;group=new Ge;wing=null;shownFor=-2;update(t,e){this.which!==this.shownFor&&(this.wing&&this.group.remove(this.wing),this.wing=this.which>=0?Lu(this.which):null,this.wing&&this.group.add(this.wing),this.shownFor=this.which),this.group.visible=this.open&&!!this.wing,this.group.visible&&(this.group.position.copy(t).addScaledVector(mM.set(0,1,0).applyQuaternion(e),.95),this.group.quaternion.copy(e).multiply(xM.setFromAxisAngle(gM.set(0,0,1),this.roll*1.2)))}}const mM=new R,gM=new R,xM=new we,Iu="smallworld.found.v1";function vM(){try{const o=JSON.parse(localStorage.getItem(Iu)??"");if(o&&Array.isArray(o.found))return o}catch{}return{found:[],weapons:["glob"],glider:-1}}function Bc(o){try{localStorage.setItem(Iu,JSON.stringify(o))}catch{}}class _M{items=[];group=new Ge;saved=vM();halo;t=0;constructor(t,e,n){const i=ns(4040),s=S=>{for(let L=S.length-1;L>0;L--){const U=Math.floor(i()*(L+1));[S[L],S[U]]=[S[U],S[L]]}return S},r=[],a=(S,L,U,O)=>t.world(S,new R(L,U,O)),c=(S,L=.9)=>S.setLength(pt+L),l=s([...t.buildings]);let h=0;for(const S of l){if(h>=12)break;if(S.roof==="gable"||S.floors<3)continue;const L=S.tiers[S.tiers.length-1],U=S.kind==="row"?L.w/2-1.2:-L.w/2+1.4;r.push({p:a(S,U,S.lift+S.height+.9,-L.d/2+1.4),up:S.Y.clone(),where:`on the roof of a ${S.kind==="row"?"rowhouse":"tower"}, ${Math.round(S.height)} m up`,hard:S.height>40}),h++}h=0;for(const S of l){if(h>=4)break;if(S.tiers.length<2)continue;const L=S.tiers[0],U=S.tiers[1];r.push({p:a(S,0,S.lift+L.y1+.9,(L.d/2+U.d/2)/2),up:S.Y.clone(),where:"on a terrace where a tower steps in",hard:!0}),h++}let d=0,f=0,u=0;for(const S of l){if(d>=4&&f>=5&&u>=2)break;if(S.kind!=="office"&&S.kind!=="apartment"||S.floors<6)continue;const L=new dh(S),U=L.core;if(S.kind==="office"&&d<4){const O=2+Math.floor(i()*(S.floors-3));r.push({p:a(S,U.x1+1.2,S.lift+O*S.fh+.9,U.z1+1.3),up:S.Y.clone(),where:`on floor ${O} of an office tower, by the elevators`,hard:!0}),d++}else if(S.kind==="office"&&u<2)r.push({p:a(S,U.x1+1.2,S.lift+.9,U.z1+2.4),up:S.Y.clone(),where:"in an office lobby",hard:!1}),u++;else if(S.kind==="apartment"&&f<5&&L.corr){const O=2+Math.floor(i()*(S.floors-3));r.push({p:a(S,0,S.lift+O*S.fh+.9,(L.corr[0]+L.corr[1])/2),up:S.Y.clone(),where:`in a corridor on floor ${O} of an apartment building`,hard:!0}),f++}}h=0;for(const S of l){if(h>=6)break;S.kind==="house"&&(r.push({p:c(a(S,0,0,S.d/2+2.2)),up:new R,where:"in a front yard in the suburbs",hard:!1}),h++)}const p=t.blocks.filter(S=>S.district==="park");for(let S=0;S<3&&p.length;S++){const L=p[S%p.length],U=L.up.clone().multiplyScalar(pt).addScaledVector(L.X,(i()-.5)*(L.x1-L.x0)*.7).addScaledVector(L.Z,(i()-.5)*(L.z1-L.z0)*.7);r.push({p:c(U),up:new R,where:"in the park",hard:!1})}const m=e.lines.find(S=>S.kind==="subway"),x=e.lines.find(S=>S.kind==="el");for(let S=0;S<4;S++){const L=m.stations[(S*3+1)%m.stations.length],U=L.pieces[S%2?1:4];r.push({p:U.O.clone().addScaledVector(U.X,(S%2?1:-1)*5.7).addScaledVector(U.Y,pn.subway+.9),up:U.Y.clone(),where:`on the subway platform at ${L.name}`,hard:!1})}for(let S=0;S<3;S++){const L=x.stations[(S*4+2)%x.stations.length],U=L.pieces[S%2?2:3];r.push({p:U.O.clone().addScaledVector(U.X,(S%2?1:-1)*4.6).addScaledVector(U.Y,pn.el+.9),up:U.Y.clone(),where:`on the el platform at ${L.name}`,hard:!1})}for(let S=0;S<2;S++){const L=x.pieces[Math.floor(i()*x.pieces.length)];r.push({p:c(L.O.clone().addScaledVector(L.X,(S?1:-1)*5)),up:new R,where:"on the sidewalk under the el",hard:!1})}h=0;for(const S of l){if(h>=4)break;S.water&&(r.push({p:a(S,S.water[0],S.lift+S.height+7,S.water[1]),up:S.Y.clone(),where:"on top of a water tower",hard:!0}),h++)}const g=t.props.filter(S=>S.kind==="spire");for(let S=0;S<2&&g.length;S++){const L=g[Math.floor(i()*g.length)];r.push({p:L.p.clone().addScaledVector(L.up,L.s+1.2),up:L.up.clone(),where:"at the very tip of a spire",hard:!0})}for(let S=0;S<4;S++){const L=t.edges[Math.floor(i()*t.edges.length)],U=t.at(t.nodes[L.a].p,t.nodes[L.b].p,.3+i()*.4,(i()<.5?-1:1)*ts,new R);if(!e.clearOf(U)){S--;continue}r.push({p:c(U),up:new R,where:"on a sidewalk",hard:!1})}n.stops.length&&r.push({p:n.shelterTop(Math.floor(i()*n.stops.length)).addScaledVector(new R,0),up:new R,where:"on the roof of a bus shelter",hard:!0});for(const S of r)S.up.lengthSq()<.5&&S.up.copy(S.p).normalize();const M=s(r.filter(S=>!S.hard)),_=s(r.filter(S=>S.hard)),y=new Set;vs.filter(S=>S.id!=="glob").forEach((S,L)=>{for(const[U,O]of[[0,M],[1,_]]){const F=O.find(B=>!y.has(B))??r.find(B=>!y.has(B));y.add(F),this.items.push({id:`w:${S.id}:${U}`,type:"weapon",weapon:S.id,p:F.p,up:F.up,where:F.where,group:null,taken:!1})}});const T=s(r.filter(S=>!y.has(S)));for(let S=0;S<Ha.length;S++){const L=T[S%T.length];this.items.push({id:`g:${S}`,type:"glider",glider:S,p:L.p.clone(),up:L.up,where:L.where,group:null,taken:!1})}for(const S of this.items)this.saved.found.includes(S.id)&&(S.taken=!0);const A=document.createElement("canvas");A.width=A.height=64;const v=A.getContext("2d"),w=v.createRadialGradient(32,32,0,32,32,32);w.addColorStop(0,"rgba(255,250,220,0.9)"),w.addColorStop(.4,"rgba(255,230,150,0.35)"),w.addColorStop(1,"rgba(255,220,120,0)"),v.fillStyle=w,v.fillRect(0,0,64,64),this.halo=new lo(A)}get gliderCount(){return this.items.filter(t=>t.type==="glider"&&t.taken).length}update(t,e,n,i){this.t+=t;for(const s of this.items){if(s.taken){s.group&&(this.group.remove(s.group),s.group=null);continue}const r=s.p.distanceTo(n);if(r>140){s.group&&(s.group.visible=!1);continue}s.group||(s.group=this.make(s)),s.group.visible=!0;const a=s.group.userData.spin;a.rotation.y=this.t*.9,a.position.y=Math.sin(this.t*1.7+s.p.x)*.08,s.group.userData.halo.scale.setScalar(1.6+Math.sin(this.t*2.3+s.p.y)*.25),(s.p.distanceTo(e)<1.6||r<1.2)&&(s.taken=!0,this.saved.found.push(s.id),Bc(this.saved),i(s))}}make(t){const e=new Ge;e.position.copy(t.p),e.quaternion.setFromUnitVectors(new R(0,1,0),t.up);const n=new Ge;if(e.add(n),t.type==="weapon"){const s=Au.model(t.weapon);s.scale.setScalar(1.7),n.add(s),s.traverse(r=>{const a=r;if(a.isMesh&&!a.material.__sw){const c=De(a.material.clone(),{ambient:1.2});c.__sw=!0,a.material=c}})}else{const s=Lu(t.glider);s.scale.setScalar(.17),s.rotation.x=-.35,s.position.y=.15,n.add(s)}const i=new oh(new Fa({map:this.halo,blending:di,depthWrite:!1,transparent:!0}));return e.add(i),e.userData={spin:n,halo:i},this.group.add(e),e}reset(){this.saved={found:[],weapons:["glob"],glider:-1},Bc(this.saved);for(const t of this.items)t.taken=!1}}const MM=28,Fl=300,kl=240,Zo=o=>o==="gumball"||o==="wrapped"||o==="lolly"||o==="cane",od={goo:"#5fe36a",blue:"#3fa8ff",pink:"#ff5fc8",slime:"#c6f03a",cotton:"#ffb6dc"},rd=["#ff4a6a","#ffb02e","#ffe34a","#4ad67a","#3fb0ff","#a86bff","#ff7ad9","#ffffff","#ff6a3d"],Ao={goo:{grav:.35,size:.11,life:6},blue:{grav:.08,size:.08,life:8},pink:{grav:0,size:.06,life:1},slime:{grav:1,size:.07,life:1.6},cotton:{grav:.5,size:.42,life:6},gumball:{grav:.6,size:.075,life:8},wrapped:{grav:.5,size:.09,life:8},lolly:{grav:.6,size:.1,life:8},cane:{grav:.6,size:.12,life:8},missile:{grav:0,size:1,life:5}};class yM{constructor(t,e){this.P=t,this.B=e;const n=new _s(1,2),i=n.attributes.position;for(let f=0;f<i.count;f++){const u=1+.16*Math.sin(i.getX(f)*9+i.getY(f)*7)*Math.cos(i.getZ(f)*8);i.setXYZ(f,i.getX(f)*u,i.getY(f)*u,i.getZ(f)*u)}n.computeVertexNormals();const s=De(new ye({color:"#ffffff",transparent:!0,opacity:.88}),{fEmissive:"totalEmissiveRadiance += diffuseColor.rgb * (0.06 + 0.25 * (1.0 - swDay(vSwPos)));"});this.flying=new me(n,s,160),this.stuck=new me(n,s,500);for(const f of[this.flying,this.stuck])f.count=0,f.frustumCulled=!1,f.setColorAt(0,new Lt);this.stuck.receiveShadow=!0,this.group.add(this.flying,this.stuck);const r=De(new ye({color:"#ffffff",emissive:"#151515"})),a={gumball:new jn(1,12,8),wrapped:$r([new jn(1,12,8).scale(1.3,.85,.85),new ji(.55,.7,8).rotateZ(Math.PI/2).translate(1.55,0,0),new ji(.55,.7,8).rotateZ(-Math.PI/2).translate(-1.55,0,0)]),lolly:$r([new Ye(1,1,.45,16).rotateX(Math.PI/2),new Ye(.1,.1,2.2,6).translate(0,-1.6,0)]),cane:$r([new Ye(.18,.18,2.2,8).translate(0,-.6,0),new Oa(.45,.18,6,10,Math.PI).translate(-.45,.5,0)])};for(const[f,u]of Object.entries(a)){const p=new me(u,r,420);p.count=0,p.frustumCulled=!1,p.castShadow=!0,p.setColorAt(0,new Lt),this.candyMesh[f]=p,this.group.add(p)}const c=[];for(let f=0;f<6;f++)c.push(Ol(new Ye(.11,.11,.16,12).rotateX(Math.PI/2).translate(0,0,-.4+f*.16),f%2?"#ffffff":"#e8323a"));c.push(Ol(new ji(.11,.3,12).rotateX(Math.PI/2).translate(0,0,.63),"#e8323a"));for(let f=0;f<4;f++)c.push(Ol(new ae(.02,.22,.18).translate(0,.14,-.4).applyMatrix4(new Kt().makeRotationZ(f*Math.PI/2)),"#ffd24a"));this.missiles=new me($r(c),De(new ye({vertexColors:!0})),12),this.missiles.count=0,this.missiles.frustumCulled=!1,this.smoke=new me(new _s(1,3),new wn({color:"#f2eee6",transparent:!0,opacity:.3,depthWrite:!1}),300),this.smoke.count=0,this.smoke.frustumCulled=!1,this.group.add(this.missiles,this.smoke);const l=document.createElement("canvas");l.width=l.height=64;const h=l.getContext("2d"),d=h.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,255,230,1)"),d.addColorStop(.35,"rgba(255,180,220,0.7)"),d.addColorStop(1,"rgba(255,120,200,0)"),h.fillStyle=d,h.fillRect(0,0,64,64),this.flash=new oh(new Fa({map:new lo(l),blending:di,depthWrite:!1,toneMapped:!1})),this.flash.visible=!1,this.beamMesh=new ie(new Ye(.025,.025,1,6,1,!0).translate(0,.5,0),new wn({color:"#ff8ae0",transparent:!0,opacity:.85,blending:di,depthWrite:!1,toneMapped:!1})),this.beamMesh.visible=!1,this.beamMesh.frustumCulled=!1,this.group.add(this.flash,this.beamMesh)}shots=[];splats=[];candies=[];group=new Ge;targets=[];flying;stuck;candyMesh={};missiles;smoke;puffs=[];flash;flashT=0;beamMesh;beamT=0;m=new Kt;onSplat=()=>{};onBurst=()=>{};onCandy=()=>{};frames=()=>[];under=()=>!1;fire(t,e,n,i="goo",s=MM){const r=e.clone().multiplyScalar(s);n&&r.addScaledVector(n,.5);const a=new Lt(od[i]??rd[Math.floor(Math.random()*rd.length)]);this.shots.push({p:t.clone().addScaledVector(e,.45),v:r,age:0,kind:i,color:a,spin:new we().random(),bounces:0}),this.shots.length>150&&this.shots.shift()}update(t){const e=new R;for(let n=this.shots.length-1;n>=0;n--){const i=this.shots[n],s=Ao[i.kind];i.age+=t;const r=Math.max(1,Math.ceil(i.v.length()*t/.25));let a=!1;for(let c=0;c<r&&!a;c++){const l=t/r,h=SM.copy(i.p).normalize();i.v.addScaledVector(h,-zo(i.p.length())*s.grav*l),e.copy(i.p).addScaledVector(i.v,l);let d=null;for(const u of this.targets){const p=u.hitTest(i.p,e);p&&(!d||p.t<d.t)&&(d=p)}if(d){const u=i.p.clone().lerp(e,d.t);if(d.onHit(u,i.v,i.kind),i.kind==="missile")this.burst(u);else if(Zo(i.kind)){i.v.multiplyScalar(-.3),i.p.copy(u).addScaledVector(i.v.clone().normalize(),.3),i.bounces++,i.bounces>3&&(a=!0);continue}a=!0;break}let f=null;if(e.length()<pt+.04&&!this.under(e)?(e.setLength(pt+.02),f=e.clone().normalize()):f=this.hitWorld(e),f){if(i.kind==="missile"){this.burst(e.clone().addScaledVector(f,.3)),a=!0;break}if(Zo(i.kind)){const u=i.v.dot(f);i.v.addScaledVector(f,-u*1.5).multiplyScalar(.7),i.p.copy(e).addScaledVector(f,.05),i.bounces++,(i.v.length()<1.6||i.bounces>5)&&(this.rest(i,e.clone().addScaledVector(f,Ao[i.kind].size*.6),f),a=!0);continue}this.splat(e.clone(),f,i.kind==="cotton"?3.2:i.kind==="slime"?.5:i.kind==="blue"?.8:1,i.color),a=!0;break}i.p.copy(e),i.kind==="missile"&&Math.random()<.6&&this.puffs.push({p:i.p.clone(),age:0,s:.15+Math.random()*.1})}!a&&i.age>s.life&&(i.kind==="missile"&&this.burst(i.p.clone()),a=!0),a&&this.shots.splice(n,1)}for(let n=this.splats.length-1;n>=0;n--)this.splats[n].age+=t,this.splats[n].age>Fl&&this.splats.splice(n,1);for(let n=this.candies.length-1;n>=0;n--)this.candies[n].age+=t,this.candies[n].age>kl&&this.candies.splice(n,1);for(let n=this.puffs.length-1;n>=0;n--){const i=this.puffs[n];i.age+=t,i.s+=t*.5,i.age>1.6&&this.puffs.splice(n,1)}this.puffs.length>300&&this.puffs.splice(0,this.puffs.length-300),this.flashT-=t,this.flash.visible=this.flashT>0,this.flash.visible&&this.flash.scale.setScalar(8*(1-this.flashT/.35)+2),this.beamT-=t,this.beamMesh.visible=this.beamT>0,this.draw()}rest(t,e,n){const i=new we().setFromUnitVectors(Ro,n).multiply(new we().setFromAxisAngle(Ro,Math.random()*6.3));t.kind!=="gumball"&&i.multiply(new we().setFromAxisAngle(ld,Math.PI/2)),this.candies.push({p:e,q:i,age:0,kind:t.kind,color:t.color}),this.candies.length>400&&this.candies.shift(),this.onCandy(e)}burst(t){this.flash.position.copy(t),this.flashT=.35;const e=t.clone().normalize(),n=["gumball","wrapped","lolly","cane"];for(let i=0;i<28;i++){const s=new R().randomDirection().addScaledVector(e,.9).normalize();this.fire(t.clone().addScaledVector(s,-.4),s,void 0,n[i%4],6+Math.random()*8)}for(let i=0;i<18;i++)this.puffs.push({p:t.clone().addScaledVector(new R().randomDirection(),Math.random()*1.5),age:Math.random()*.3,s:.6+Math.random()*.6});this.onBurst(t)}beam(t,e,n=150,i="pink",s){const a=t.clone(),c=new R;let l=t.clone().addScaledVector(e,n),h=null,d=null;for(let p=0;p<n;p+=.5){c.copy(a).addScaledVector(e,.5);let m=null;for(const M of this.targets){const _=M.hitTest(a,c);_&&(!m||_.t<m.t)&&(m=_)}if(m){l=a.clone().lerp(c,m.t),d=m.onHit;break}if(c.length()<pt+.04&&!this.under(c)){l=c.clone().setLength(pt+.02),h=l.clone().normalize();break}const x=c.clone(),g=this.hitWorld(x);if(g){l=x,h=g;break}a.copy(c)}const f=s??t,u=f.distanceTo(l);return this.beamMesh.position.copy(f),this.beamMesh.quaternion.setFromUnitVectors(Ro,l.clone().sub(f).normalize()),this.beamMesh.scale.set(1,u,1),this.beamT=.07,{end:l,n:h,onHit:d,kind:i,dir:e}}hitWorld(t){const e=this.P.near(t,50,wM);for(const n of e){const i=this.P.buildings[n],s=this.P.local(i,t,ad);s.y-=i.lift;const r=i.tiers[0];if(Math.abs(s.x)>r.w/2+4||Math.abs(s.z)>r.d/2+8||s.y>i.height+8||s.y<-4)continue;const a=this.B.map.get(n);let c=null;const l=(h,d,f,u,p,m)=>{if(s.x<h-.08||s.x>u+.08||s.y<d-.08||s.y>p+.08||s.z<f-.08||s.z>m+.08)return;const g=[s.x-(h-.08),u+.08-s.x,s.y-(d-.08),p+.08-s.y,s.z-(f-.08),m+.08-s.z];let M=0;for(let y=1;y<6;y++)g[y]<g[M]&&(M=y);const _=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]][M];c=new R().addScaledVector(i.X,_[0]).addScaledVector(i.Y,_[1]).addScaledVector(i.Z,_[2]),t.addScaledVector(c,g[M]-.08-.02)};if(a?a.forBoxes(s.y-.5,s.y+.5,(h,d)=>{c||l(h[d],h[d+1],h[d+2],h[d+3],h[d+4],h[d+5])}):i.tiers.forEach((h,d)=>{c||l(-h.w/2,d===0?-3:h.y0,-h.d/2,h.w/2,h.y1,h.d/2)}),c)return c}for(const n of this.frames(t)){const i=ad.copy(t).sub(n.O),s=new R(i.dot(n.X),i.dot(n.Y),i.dot(n.Z));let r=null;if(n.forBoxes(s.y-.5,s.y+.5,(a,c)=>{if(r)return;const l=.08;if(s.x<a[c]-l||s.x>a[c+3]+l||s.y<a[c+1]-l||s.y>a[c+4]+l||s.z<a[c+2]-l||s.z>a[c+5]+l)return;const h=[s.x-(a[c]-l),a[c+3]+l-s.x,s.y-(a[c+1]-l),a[c+4]+l-s.y,s.z-(a[c+2]-l),a[c+5]+l-s.z];let d=0;for(let u=1;u<6;u++)h[u]<h[d]&&(d=u);const f=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]][d];r=new R().addScaledVector(n.X,f[0]).addScaledVector(n.Y,f[1]).addScaledVector(n.Z,f[2]),t.addScaledVector(r,h[d]-l-.02)}),r)return r}return null}splat(t,e,n=1,i){this.splats.push({p:t,n:e,age:0,s:(.32+Math.random()*.18)*n,spin:Math.random()*Math.PI*2,color:i??new Lt(od.goo)}),this.splats.length>500&&this.splats.shift(),this.onSplat(t)}take(t,e){const n=this.candies.findIndex(i=>i.p.distanceTo(t)<e);return n<0?!1:(this.candies.splice(n,1),!0)}draw(){const t=new we,e=new R;let n=0;const i={gumball:0,wrapped:0,lolly:0,cane:0};let s=0;for(const r of this.shots){if(r.kind==="missile"){s<12&&(t.setFromUnitVectors(bM,r.v.clone().normalize()),this.m.compose(r.p,t,e.setScalar(1)),this.missiles.setMatrixAt(s++,this.m));continue}if(Zo(r.kind)){const a=this.candyMesh[r.kind],c=i[r.kind]++;c<420&&(r.spin.multiply(cd.setFromAxisAngle(ld,.3)),this.m.compose(r.p,r.spin,e.setScalar(Ao[r.kind].size)),a.setMatrixAt(c,this.m),a.setColorAt(c,r.color));continue}n>=160||(this.m.compose(r.p,t.identity(),e.setScalar(Ao[r.kind].size)),this.flying.setMatrixAt(n,this.m),this.flying.setColorAt(n++,r.color))}this.flying.count=n,this.flying.instanceMatrix.needsUpdate=!0,this.flying.instanceColor&&(this.flying.instanceColor.needsUpdate=!0),this.missiles.count=s,this.missiles.instanceMatrix.needsUpdate=!0;for(const r of this.candies){const a=this.candyMesh[r.kind],c=i[r.kind]++;if(c>=420)continue;const l=Ao[r.kind].size*(r.age>kl-20?(kl-r.age)/20:1);this.m.compose(r.p,r.q,e.setScalar(Math.max(.001,l))),a.setMatrixAt(c,this.m),a.setColorAt(c,r.color)}for(const[r,a]of Object.entries(this.candyMesh))a.count=Math.min(420,i[r]),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0);n=0;for(const r of this.splats){const a=r.age<.25?r.age/.25:r.age>Fl-30?(Fl-r.age)/30:1;t.setFromUnitVectors(Ro,r.n).multiply(cd.setFromAxisAngle(Ro,r.spin));const c=r.s*Math.max(.01,a);this.m.compose(r.p,t,e.set(c,c*.22,c*.85)),this.stuck.setMatrixAt(n,this.m),this.stuck.setColorAt(n++,r.color)}this.stuck.count=n,this.stuck.instanceMatrix.needsUpdate=!0,this.stuck.instanceColor&&(this.stuck.instanceColor.needsUpdate=!0),n=0;for(const r of this.puffs){if(n>=300)break;this.m.compose(r.p,t.identity(),e.setScalar(r.s*(1-r.age/1.8))),this.smoke.setMatrixAt(n++,this.m)}this.smoke.count=n,this.smoke.instanceMatrix.needsUpdate=!0}}const SM=new R,ad=new R,Ro=new R(0,1,0),ld=new R(1,0,0),bM=new R(0,0,1),cd=new we,wM=[];function Ol(o,t){const e=o.index?o.toNonIndexed():o;e.deleteAttribute("uv");const n=new Lt(t),i=new Float32Array(e.attributes.position.count*3);for(let s=0;s<i.length;s+=3)i[s]=n.r,i[s+1]=n.g,i[s+2]=n.b;return e.setAttribute("color",new Ue(i,3)),e}function $r(o){const t=o.map(s=>{const r=s.index?s.toNonIndexed():s;return r.attributes.uv&&r.deleteAttribute("uv"),r}),e=Object.keys(t[0].attributes);let n=0;for(const s of t)n+=s.attributes.position.count;const i=new Ce;for(const s of e){const r=t[0].attributes[s].itemSize,a=new Float32Array(n*r);let c=0;for(const l of t)a.set(l.attributes[s].array,c),c+=l.attributes[s].array.length;i.setAttribute(s,new Ue(a,r))}return i.computeVertexNormals(),i}class EM{cross;keys;where;msg;picker;back;hint;msgUntil=0;pickerOn=!1;pick=0;pickMax=0;typed="";onPick=()=>{};onBack=()=>{};list=null;listTitle="";onChoose=()=>{};heatEl;bustEl;constructor(){const t=(e,n="")=>{const i=document.createElement("div");return i.className=e,i.innerHTML=n,document.body.append(i),i};this.cross=t("cross"),this.keys=t("keys","Click to look about &nbsp;·&nbsp; <b>W A S D</b> walk &nbsp;·&nbsp; <b>Shift</b> runs &nbsp;·&nbsp; <b>Space</b> jumps &nbsp;·&nbsp; <b>E</b> uses (doors, windows, elevators) &nbsp;·&nbsp; <b>click</b> the glob gun &nbsp;·&nbsp; <b>Esc</b> lets go"),this.where=t("where"),this.msg=t("msg"),this.hint=t("hint"),this.picker=t("picker"),this.heatEl=t("heat"),this.bustEl=t("bust"),this.back=document.createElement("button"),this.back.className="back",this.back.textContent="Back to the globe",this.back.addEventListener("click",()=>this.onBack()),document.body.append(this.back),addEventListener("keydown",e=>{if(this.pickerOn){if(e.preventDefault(),e.stopPropagation(),this.list){const n=this.list.length;if(e.code==="ArrowUp"||e.code==="KeyW")this.pick=(this.pick-1+n)%n;else if(e.code==="ArrowDown"||e.code==="KeyS")this.pick=(this.pick+1)%n;else if(/^Digit[1-9]$/.test(e.code)&&+e.code.slice(5)<=n)this.pick=+e.code.slice(5)-1;else if(e.code==="KeyE"||e.code==="Enter"||e.code==="Space"){const i=this.pick;this.close(),this.onChoose(i);return}else if(e.code==="Escape"||e.code==="KeyQ"){this.close(),this.onChoose(-1);return}this.drawList();return}if(e.code==="ArrowUp"||e.code==="KeyW")this.pick=Math.min(this.pickMax,this.pick+1),this.typed="";else if(e.code==="ArrowDown"||e.code==="KeyS")this.pick=Math.max(0,this.pick-1),this.typed="";else if(e.code==="KeyL"||e.code==="KeyG")this.pick=0,this.typed="";else if(e.code==="KeyT"||e.code==="KeyR")this.pick=this.pickMax,this.typed="";else if(/^Digit\d$/.test(e.code))this.typed=(this.typed+e.code.slice(5)).slice(-3),this.pick=Math.min(this.pickMax,Math.max(0,+this.typed));else if(e.code==="Backspace")this.typed=this.typed.slice(0,-1),this.pick=Math.min(this.pickMax,+this.typed||0);else if(e.code==="KeyE"||e.code==="Enter"||e.code==="Space"){const n=this.pick;this.close(),this.onPick(n);return}else if(e.code==="Escape"||e.code==="KeyQ"){this.close();return}this.drawPicker()}},!0)}openPicker(t,e){this.pickerOn=!0,this.pick=t,this.pickMax=e,this.typed="",this.picker.classList.add("on"),this.drawPicker()}close(){this.pickerOn=!1,this.list=null,this.picker.classList.remove("on")}openList(t,e){this.pickerOn=!0,this.list=e,this.listTitle=t,this.pick=0,this.picker.classList.add("on"),this.drawList()}drawList(){this.picker.innerHTML=`<div class="pk-title">${this.listTitle}</div><div class="pk-list">${this.list.map((t,e)=>`<div class="${e===this.pick?"sel":""}">${e+1}&nbsp; ${t}</div>`).join("")}</div>
      <div class="pk-help">↑ ↓ or the number &nbsp;·&nbsp; <b>E</b> go &nbsp;·&nbsp; <b>Q</b> never mind</div>`}police(t,e){this.heatEl.classList.toggle("on",t>0),t>0&&(this.heatEl.innerHTML=Array.from({length:5},(n,i)=>`<span class="${i<t?"lit":""}"></span>`).join("")),this.bustEl.classList.toggle("on",e>.05),e>.05&&(this.bustEl.innerHTML=`BUSTED in ${Math.max(1,Math.ceil(3-e))}<small>glob the officers to get away</small>`)}drawPicker(){const t=e=>e===0?"L":String(e);this.picker.innerHTML=`<div class="pk-title">Which floor?</div><div class="pk-num">${t(this.pick)}</div>
      <div class="pk-help">↑ ↓ or type the number &nbsp;·&nbsp; <b>L</b> lobby &nbsp;·&nbsp; <b>T</b> top &nbsp;·&nbsp; <b>E</b> go &nbsp;·&nbsp; <b>Q</b> never mind</div>
      <div class="pk-range">L – ${this.pickMax}</div>`}keysText="";setKeys(t){t!==this.keysText&&(this.keysText=t,this.keys.innerHTML=t)}hideAll(){for(const t of[this.cross,this.keys,this.where,this.msg,this.hint,this.heatEl,this.bustEl])t.classList.remove("on");this.back.classList.remove("on")}say(t,e=3){this.msg.textContent=t,this.msg.classList.add("on"),this.msgUntil=performance.now()+e*1e3}update(t,e){this.cross.classList.toggle("on",t),this.back.classList.toggle("on",t&&!e),this.keys.classList.toggle("on",t&&!e),this.where.classList.toggle("on",t),performance.now()>this.msgUntil&&this.msg.classList.remove("on")}}const Du=9,TM=2.5,Zs=Du+TM;class AM{constructor(t){this.P=t}t=0;phase(t,e){const n=this.P.nodes[t],i=n.fams.length;if(i<2)return"g";const s=n.fams.indexOf(e);if(s<0)return"g";const r=i*Zs,a=(this.t+ir(t,11)*r)%r,c=Math.floor(a/Zs),l=a-c*Zs;return c!==s?"r":l<Du?"g":"y"}walk(t,e){if(this.phase(t,e)!=="r")return!1;const n=this.P.nodes[t],i=n.fams.length,s=i*Zs,r=(this.t+ir(t,11)*s)%s,c=(n.fams.indexOf(e)+1)*Zs,l=(r-c+s)%s;return l>1&&l<s-Zs-2.5}}const RM=[[233,196,106],[237,214,197],[247,74,158],[124,196,124],[56,134,232],[150,106,76]],CM=[[18,20,26],[198,44,48],[240,241,246],[72,178,96]],Uu=[[255,196,160],[255,132,112],[236,92,124],[255,110,178]],or=.12,ph=[58,44,40],hd=["none","birthday","mickey","tophat","gangster","cowboy","crown","beanie","wizard","viking","pilot","model","halo","flowers","goggles","headphones","curls","afro","mohawk","bob","longhair","ponytail","braids","bun","pigtails","buzz"],zl=o=>{const t=o/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},PM=o=>{const t=o<=.0031308?o*12.92:1.055*o**.4166666666666667-.055;return Math.round(Math.max(0,Math.min(1,t))*255)};function Wa(o,t){const e=Math.max(0,Math.min(1,t))*(o.length-1),n=Math.min(o.length-2,Math.floor(e)),i=e-n,s=o[n],r=o[n+1];return[0,1,2].map(a=>PM(zl(s[a])+(zl(r[a])-zl(s[a]))*i))}function Pa([o,t,e]){const n=o/255,i=t/255,s=e/255,r=Math.max(n,i,s),a=Math.min(n,i,s),c=(r+a)/2,l=r-a;if(!l)return[0,0,c];const h=c>.5?l/(2-r-a):l/(r+a);let d;return r===n?d=(i-s)/l+(i<s?6:0):r===i?d=(s-n)/l+2:d=(n-i)/l+4,[d*60,h,c]}function LM(o,t,e){if(o=(o%360+360)%360,t<=0){const l=Math.round(e*255);return[l,l,l]}const n=(1-Math.abs(2*e-1))*t,i=n*(1-Math.abs(o/60%2-1)),s=e-n/2;let r=0,a=0,c=0;return o<60?(r=n,a=i):o<120?(r=i,a=n):o<180?(a=n,c=i):o<240?(a=i,c=n):o<300?(r=i,c=n):(r=n,c=i),[Math.round((r+s)*255),Math.round((a+s)*255),Math.round((c+s)*255)]}function IM(o,t){const[e,n,i]=Pa(o);return n<.02?o:LM(e+t,n,i)}(()=>{const o=[];for(let t=0;t<=24;t++)o.push(`hsl(${t/24*360}, 72%, 56%) ${(t/24*100).toFixed(1)}%`);return`linear-gradient(90deg, ${o.join(", ")})`})();const mh=o=>Wa(RM,o.skin),DM=o=>Wa(CM,o.mouthColor),UM=o=>Wa(Uu,(o.cheeks-or)/(1-or)),NM=o=>{const t=Math.max(0,Math.min(1,o.cheeks/or));return t*t*(3-2*t)};(()=>{const o=["rgb(255,255,255) 0%"];for(let t=0;t<=16;t++){const[e,n,i]=Wa(Uu,t/16);o.push(`rgb(${e},${n},${i}) ${((or+t/16*(1-or))*100).toFixed(1)}%`)}return`linear-gradient(90deg, ${o.join(", ")})`})();Pa(ph)[0]/360;function Nu(){const o=()=>Math.random();return{shape:o(),eyeSize:o(),eyeSpacing:o(),eyeHeight:o(),browWeight:o(),browHeight:o(),noseLength:o(),noseHeight:o(),mouthWidth:o(),mouthColor:o(),cheeks:Math.random()<.4?0:o(),skin:o(),hairColor:o(),hat:hd[Math.floor(Math.random()*hd.length)]}}const Zt=16,te=16,ce=16,Co=[26,32,42],fd=[236,240,246],Cn=(o,t)=>[Math.max(0,Math.min(255,Math.round(o[0]*t))),Math.max(0,Math.min(255,Math.round(o[1]*t))),Math.max(0,Math.min(255,Math.round(o[2]*t)))],Rt={felt:[44,52,66],leather:[122,84,56],band:[188,76,76],party:[226,120,92],partyAlt:[240,214,120],hair:ph,glass:[120,176,208],brass:[186,156,96],steel:[124,134,150],red:[190,58,54],gold:[216,178,82],leaf:[94,158,82],cream:[234,228,208],plum:[124,70,132]},Si=(o,t)=>Math.round(Math.max(0,Math.min(1,o))*t),dd=2.2,FM=18,kM=6,ud=.55;function OM(o){const t=dd*Math.pow(FM/dd,Math.max(0,Math.min(1,o))),e=Zt/2,n=te/2,i=ce/2;return(s,r,a)=>{const c=Math.abs(s+.5-e)/e,l=Math.abs(r+.5-n)/n,h=c**t+l**t;if(h>1)return!1;const d=Math.abs(a+.5-i)/i;if(a>=ce-kM){const f=h<=ud?1:((1-h)/(1-ud))**(1/t);return d<=f}return h+d**t<=1}}function zM(o){const t=mh(o),e=OM(o.shape),n=new Map,i=(D,G,k)=>`${D},${G},${k}`;let s=null;const r=new Set,a=new Set;let c;const l=(D,G,k,V)=>{const P=i(D,G,k);n.set(P,c?{x:D,y:G,z:k,c:V,part:c}:{x:D,y:G,z:k,c:V}),s&&s.add(P)},h=(D,G,k,V)=>{const P=i(D,G,k);n.set(P,{x:D,y:G,z:k,c:V}),r.delete(P),a.delete(P)},d=(D,G,k)=>n.has(i(D,G,k));for(let D=0;D<Zt;D++)for(let G=0;G<te;G++)for(let k=0;k<ce;k++)e(D,G,k)&&l(D,G,k,t);const f=(D,G)=>{for(let k=te-1;k>=0;k--)if(d(D,k,G))return k;return-1},u=(D,G)=>{for(let k=ce-1;k>=0;k--)if(d(D,G,k))return k;return-1},p=(D,G,k)=>{if(D<0||D>=Zt||G<0||G>=te)return;const V=u(D,G);V>=0&&l(D,G,V,k)},m=Zt/2,x=1+Si(o.eyeSize,3),g=1+Si(o.eyeSize,3),M=Math.max(1,6-x),_=1+Si(o.eyeSpacing,M-1),y=8+Si(o.eyeHeight,4)-2-Math.floor((g-1)/2),b=y+g-1,T=[[m-_-x,m-_-1],[m+_,m+_+x-1]],A=x>=3&&g>=3;for(const[D,G]of T)for(let k=D;k<=G;k++)for(let V=y;V<=b;V++){const P=!!(A&&k>D&&k<G&&V>y&&V<b);c=A&&!P?"eye":"pupil",p(k,V,A?P?Co:fd:Co)}c=void 0,s=r;const v=Si(o.browWeight,3),w=b+2+(Si(o.browHeight,4)-2);if(v>0){c="brow";for(const[D,G]of T)for(let k=D-1;k<=G+1;k++)for(let V=0;V<v;V++)p(k,w+V,Rt.hair);c=void 0}s=null;const S=Si(o.noseLength,8),L=5+(Si(o.noseHeight,6)-3);if(S>0){const D=Cn(t,.9);c="nose";for(let G=m-1;G<=m;G++)for(let k=L;k<=L+1;k++){const V=u(G,k);if(!(V<0))for(let P=1;P<=S;P++)l(G,k,V+P,D)}c=void 0}const U=2*Si(o.mouthWidth,4),O=3;if(U>0){const D=DM(o),G=U>=6?2:1;c="mouth";for(let k=m-U/2;k<=m+U/2-1;k++)for(let V=O;V<O+G;V++)p(k,V,D);c=void 0}const F=NM(o);if(F>0){const D=UM(o),G=(I,z)=>I[0]===z[0]&&I[1]===z[1]&&I[2]===z[2],k=y-1,V=O+(U>=6?2:1),P=Math.max(V+.5,k-.5);for(const[I,z]of T){const Y=z<m,$=(I+z)/2,ft=$+.35*((Y?m-1.5:m+.5)-$);for(let ut=Math.floor(ft-2);ut<=Math.ceil(ft+2);ut++)if(!(Y?ut>m-2:ut<m+1))for(let mt=V;mt<=k;mt++){const St=1-((ut-ft)/1.9)**2-((mt-P)/1.3)**2;if(St<=0)continue;const Ft=u(ut,mt),Gt=Ft>=0?n.get(i(ut,mt,Ft)):void 0;if(!Gt||Gt.part||!G(Gt.c,t))continue;const ne=F*.72*Math.pow(St,.8),Ee=[0,1,2].map(Be=>Math.round(t[Be]+(D[Be]-t[Be])*ne));n.set(i(ut,mt,Ft),{x:ut,y:mt,z:Ft,c:Ee,blend:t})}}}const B=(D,G=1)=>{for(let k=0;k<Zt;k++)for(let V=0;V<ce;V++){const P=f(k,V);if(!(P<0))for(let I=1;I<=G;I++)l(k,P+I,V,D)}},Z=(D,G,k)=>{const V=Math.ceil(G)+1;for(let P=m-V;P<m+V;P++)for(let I=m-V;I<m+V;I++)Math.hypot(P+.5-m,I+.5-m)<=G&&l(P,D,I,k)},K=(D,G,k,V)=>{for(let P=D;P<=G;P++)for(let I=0;I<Zt;I++)for(let z=0;z<ce;z++)Math.hypot(I+.5-m,z+.5-m)<=k&&l(I,P,z,V)},st=(D,G,k,V,P)=>{const I=Math.ceil(V)+1;for(let z=Math.floor(D-I);z<=D+I;z++)for(let Y=Math.floor(G-I);Y<=G+I;Y++)for(let $=Math.floor(k-I);$<=k+I;$++)Math.hypot(z+.5-D,Y+.5-G,$+.5-k)<=V&&l(z,Y,$,P)},tt=(D,G,k,V=1)=>{for(let P=D;P<=G;P++)for(let I=0;I<Zt;I++){const z=u(I,P);z>=0&&l(I,P,z+V,k)}};switch(s=a,o.hat){case"birthday":{for(let D=0;D<9;D++)K(te+D,te+D,5.4-D*.62,D%2?Rt.partyAlt:Rt.party);st(m,te+9.5,m,1.6,fd);break}case"mickey":{const D=f(m,m)+2;for(const G of[-.5,Zt+.5])st(G,D,m,4.2,Co);break}case"tophat":{Z(te,8.6,Rt.felt),K(te+1,te+10,5,Rt.felt),K(te+3,te+4,5.05,Rt.band);break}case"gangster":{Z(te,9.6,Rt.felt),K(te+1,te+5,5,Rt.felt),K(te+1,te+2,5.05,Rt.band);break}case"goggles":{tt(y,b,Rt.brass);for(const[D,G]of T)for(let k=D;k<=G;k++)for(let V=y;V<=b;V++){const P=u(k,V);P>=0&&l(k,V,P+1,Rt.glass)}break}case"pilot":{B(Rt.leather,2),tt(te-4,te-3,Rt.brass);for(let D=te-4;D>=4;D--)for(const G of[0,1,Zt-2,Zt-1])for(let k=0;k<ce;k++)d(G,D,k)&&l(G,D,k,Rt.leather);break}case"model":{Z(te,12.5,Rt.partyAlt),K(te+1,te+2,4.4,Rt.partyAlt);break}case"curls":{let D=7;const G=()=>(D=(D*1103515245+12345)%2147483648)/2147483648;for(let k=-2;k<Zt+2;k++)for(let V=-2;V<ce+2;V++){const P=f(Math.max(0,Math.min(Zt-1,k)),Math.max(0,Math.min(ce-1,V)));P<0||(G()<.6&&l(k,P+1,V,Rt.hair),G()<.34&&l(k,P+2,V,Rt.hair),G()<.14&&l(k,P+3,V,Rt.hair))}break}case"bob":{B(Rt.hair,2);for(let D=b+1;D<te;D++)for(let G=0;G<Zt;G++)for(let k=0;k<ce;k++)(G<=1||G>=Zt-2||k<=1)&&d(G,D,k)&&l(G,D,k,Rt.hair);break}case"pigtails":{B(Rt.hair,2);for(const D of[-1.5,Zt+1.5])st(D,te-5,m,3.4,Rt.hair);break}case"crown":{const D=Rt.gold,G=Cn(D,1.15),k=Rt.band,V=(z,Y)=>{const $=Math.hypot(z+.5-m,Y+.5-m);return $>=5.1&&$<=6.9};let P=0;for(let z=0;z<Zt;z++)for(let Y=0;Y<ce;Y++)V(z,Y)&&(P=Math.max(P,f(z,Y)+3));for(let z=0;z<Zt;z++)for(let Y=0;Y<ce;Y++){if(!V(z,Y))continue;const $=f(z,Y);if(!($<0))for(let ft=$+1;ft<=P;ft++)l(z,ft,Y,ft===P?G:D)}const I=[[7,13],[12,10],[2,10],[12,4],[2,4]];for(const[z,Y]of I){const $=Math.hypot(z+1-m,Y+1-m);for(let ft=z;ft<=z+1;ft++)for(let ut=Y;ut<=Y+1;ut++){const mt=Math.hypot(ft+.5-m,ut+.5-m)>$;for(let St=1;St<=(mt?5:3);St++)l(ft,P+St,ut,mt&&St===5?G:D)}}for(let z=m-1;z<=m;z++)for(let Y=P+2;Y<=P+3;Y++)for(let $=14;$<=15;$++)l(z,Y,$,k);break}case"beanie":{const D=Rt.red,G=Rt.cream,k=Math.max(b+1,te-6),V=Math.min(k+2,te-1),P=[];for(let I=k;I<=V;I++)for(let z=-1;z<=Zt;z++)for(let Y=-1;Y<=ce;Y++)d(z,I,Y)?l(z,I,Y,G):(d(z-1,I,Y)||d(z+1,I,Y)||d(z,I,Y-1)||d(z,I,Y+1))&&P.push([z,I,Y]);for(const[I,z,Y]of P)l(I,z,Y,G);for(let I=V+1;I<te;I++)for(let z=0;z<Zt;z++)for(let Y=0;Y<ce;Y++)d(z,I,Y)&&l(z,I,Y,I===V+1?Cn(D,.82):D);for(let I=0;I<Zt;I++)for(let z=0;z<ce;z++){const Y=f(I,z);Y<=V||(l(I,Y+1,z,D),l(I,Y+2,z,D))}st(m,f(m,m)+4.5,m,1.9,G);break}case"cowboy":{let D=0;for(let G=0;G<Zt;G++)for(let k=0;k<ce;k++)D=Math.max(D,f(G,k)+1);for(let G=0;G<Zt;G++)for(let k=0;k<ce;k++){const V=f(G,k);if(!(V<0||Math.hypot(G+.5-m,k+.5-m)>5))for(let P=V+1;P<D;P++)l(G,P,k,Rt.leather)}for(let G=m-11;G<m+11;G++)for(let k=m-11;k<m+11;k++){const V=Math.abs(G+.5-m);if(Math.hypot(V,k+.5-m)>10.7)continue;const P=V>7.5?2:V>5.5?1:0;for(let I=0;I<=P;I++)l(G,D+I,k,Rt.leather)}for(let G=0;G<Zt;G++)for(let k=0;k<ce;k++){const V=Math.abs(G+.5-m);if(Math.hypot(V,k+.5-m)>5)continue;const P=V<1?2:V<2?1:0;for(let I=D+1;I<=D+7-P;I++)l(G,I,k,Rt.leather);P>0&&l(G,D+7-P,k,Cn(Rt.leather,.8))}K(D+1,D+2,5.05,Rt.felt);break}case"wizard":{const D=Rt.plum,G=Cn(D,.82),k=f(m,m)+1;for(let z=m-6;z<m+6;z++)for(let Y=m-6;Y<m+6;Y++){if(Math.hypot(z+.5-m,Y+.5-m)>5.2)continue;const $=f(z,Y);if(!($<0))for(let ft=$+1;ft<=k;ft++)l(z,ft,Y,D)}const V=11;for(let z=m-12;z<m+12;z++)for(let Y=m-12;Y<m+12;Y++){const $=Math.hypot(z+.5-m,Y+.5-m);if($<=5.2||$>V)continue;const ft=z>=0&&z<Zt&&Y>=0&&Y<ce?f(z,Y):-1;l(z,Math.max(k-Math.max(0,Math.round($)-8),ft+1,b+2),Y,G)}const P=13;for(let z=0;z<=P;z++){const Y=z/P,$=5-4.1*Y,ft=m-6.5*Y*Y;for(let ut=m-6;ut<m+6;ut++)for(let mt=-2;mt<ce;mt++)Math.hypot(ut+.5-m,mt+.5-ft)<=$&&l(ut,k+z,mt,D)}const I=(z,Y)=>{for(let $=m-Y;$<m+Y;$++){const ft=u($,z);ft>=0&&l($,z,ft,Rt.gold)}};I(k+3,1),I(k+4,2),I(k+5,1),I(k+8,1),I(k+11,1);break}case"halo":{let D=-1;for(let z=0;z<Zt;z++)for(let Y=0;Y<ce;Y++)D=Math.max(D,f(z,Y));const G=D+3,k=Cn(Rt.gold,1.15),V=4.9,P=6.7,I=Math.ceil(P)+1;for(let z=m-I;z<m+I;z++)for(let Y=m-I;Y<m+I;Y++){const $=Math.hypot(z+.5-m,Y+.5-m);$<V||$>P||l(z,G,Y,Y>=m?k:Rt.gold)}break}case"headphones":{const D=Math.min(b+1,10),G=m-2,k=m+1;for(let V=0;V<Zt;V++)for(let P=G;P<=k;P++){const I=f(V,P);I<0||(l(V,I+1,P,Rt.steel),l(V,I+2,P,Rt.steel))}for(let V=D+3;V<te;V++)for(const P of[0,Zt-1])for(let I=G;I<=k;I++)d(P,V,I)&&l(P,V,I,Rt.steel);for(let V=0;V<3;V++)for(let P=D-4;P<=D+3;P++)for(let I=m-4;I<=m+3;I++)Math.hypot(P+.5-D,I+.5-m)>3.6||(l(-V,P,I,Co),l(Zt-1+V,P,I,Co));for(let V=D-2;V<=D+1;V++)for(let P=m-2;P<=m+1;P++)Math.hypot(V+.5-D,P+.5-m)<=1.6&&(l(-2,V,P,Rt.steel),l(Zt+1,V,P,Rt.steel));break}case"viking":{const D=Cn(Rt.steel,.78),G=Math.max(b+2,te-5);for(let P=G;P<te;P++)for(let I=0;I<Zt;I++)for(let z=0;z<ce;z++)d(I,P,z)&&l(I,P,z,P===G?D:Rt.steel);for(let P=0;P<Zt;P++)for(let I=0;I<ce;I++){const z=f(P,I);z<G||(l(P,z+1,I,Rt.steel),l(P,z+2,I,Rt.steel))}const k=Math.max(b+1,G-1);for(let P=k;P<=te;P++)for(let I=m-1;I<=m;I++){const z=u(I,P);z>=0&&l(I,P,z+1,D)}const V=Math.max(f(5,m)-4,b+4);for(const P of[-1,1])for(let I=0;I<=18;I++){const z=I/18,Y=z*2.05,$=m+P*(6.2+6*Math.sin(Y));st($,V+8.4-8.4*Math.cos(Y),m,2.6-1.6*z,Rt.cream)}break}case"flowers":{const D=Math.max(b+1,Math.min(b+3,te-4)),G=Rt.leaf,k=Cn(Rt.leaf,.82),V=($,ft)=>Math.floor(m+$*ft),P=[[0,1],[.87,.5],[.87,-.5],[0,-1]],I=[];for(const[$,ft]of P){let ut=2;for(;ut<12&&d(V($,ut),D,V(ft,ut));)ut+=.5;I.push(ut)}const z=[];for(let $=D;$<=D+1;$++)for(let ft=0;ft<Zt;ft++)for(let ut=0;ut<ce;ut++){if(!d(ft,$,ut))continue;let mt=!1;for(let St=-1;St<=1;St++)for(let Ft=-1;Ft<=1;Ft++)d(ft+St,$,ut+Ft)||(mt=!0,z.push([ft+St,$,ut+Ft]));mt&&z.push([ft,$,ut])}for(const[$,ft,ut]of z)l($,ft,ut,ft===D?k:G);const Y=[Rt.red,Rt.gold,Rt.cream];for(let $=0;$<P.length;$++){const[ft,ut]=P[$],mt=Math.round(m+ft*(I[$]+1)),St=Math.round(m+ut*(I[$]+1)),Ft=Y[$%Y.length];st(mt,D+1.5,St,1.5,Ft),ft>0&&st(2*m-mt,D+1.5,St,1.5,Ft)}break}case"afro":{const k=f(m,m),V=Math.max(b+2,te-3);for(let P=m-10;P<m+10;P++)for(let I=m-10;I<m+10;I++){const z=Math.abs(P+.5-m),Y=Math.abs(I+.5-m),$=(z*z+Y*Y)/(10*10),ft=f(P,I);if($>1&&ft<0)continue;const ut=$>1?0:7.5*Math.sqrt(1-$),St=I>=ce-6?Math.max(b+1,V-Math.max(0,z-4.5)):b+1,Ft=ft>=0?St:Math.max(St,Math.ceil(k+.5-ut)),Gt=$>1?ft:Math.max(ft,Math.floor(k-.5+ut));for(let ne=Ft;ne<=Gt;ne++)l(P,ne,I,ne<St+2?Cn(Rt.hair,.8):Rt.hair)}break}case"mohawk":{const D=Rt.hair,G=Cn(t,.74);for(let V=0;V<Zt;V++)for(let P=0;P<ce;P++){const I=f(V,P);if(!(I<0))for(let z=b+2;z<=I;z++)d(V,z,P)&&h(V,z,P,G)}const k=f(m,m);for(let V=1;V<ce-1;V++){if(f(m,V)<k-4)continue;const I=(V-1)/(ce-3),z=2+Math.round(4*Math.sin(Math.PI*I));for(const Y of[m-1,m])for(let $=f(Y,V)+1;$<=f(Y,V)+z;$++)l(Y,$,V,D)}break}case"ponytail":{const D=Rt.hair,G=Math.max(f(m-1,2),f(m,2))-2;for(let k=0;k<Zt;k++)for(let V=0;V<ce;V++){const P=f(k,V);P>b&&l(k,P,V,D)}B(D,2);for(let k=b+1;k<te;k++)for(let V=0;V<Zt;V++)for(let P=0;P<ce;P++)(V<=1||V>=Zt-2||P<=3)&&d(V,k,P)&&l(V,k,P,D);for(let k=3;k<=b;k++){const V=6-Math.max(0,Math.min(3,b-k));for(let P=m-V;P<m+V;P++)for(let I=0;I<=2;I++)d(P,k,I)&&l(P,k,I,D)}for(let k=0;k<=14;k++){const V=k/14;st(m,G-10*V*V,1.5-4.4*Math.sqrt(V),2.7-1.3*V,D)}st(m,G-.5,-.6,2.1,Rt.band);break}case"longhair":{const D=Rt.hair,G=ce-5,k=2;B(D,2);for(let V=0;V<te;V++)for(let P=0;P<Zt;P++)for(let I=0;I<ce;I++){if(!d(P,V,I))continue;const z=I>=G,Y=P<k||P>=Zt-k;z&&!Y||z&&Y&&V>=y&&V<=b||l(P,V,I,D)}for(let V=Math.max(te-3,b+2);V<te;V++)for(let P=0;P<Zt;P++)for(let I=G;I<ce;I++)d(P,V,I)&&l(P,V,I,D);for(let V=0;V<Zt;V++)for(let P=0;P<ce;P++){if(!(V<k||V>=Zt-k||P<k)||f(V,P)<0)continue;let z=0;for(;!d(V,z,P);)z++;for(let Y=z-1;Y>=z-3;Y--)l(V,Y,P,D)}break}case"buzz":{const D=Rt.hair,G=Cn(Rt.hair,1.75),k=Math.min(te-2,Math.max(b+3,te-3));for(let V=0;V<Zt;V++)for(let P=0;P<ce;P++){const I=f(V,P);if(I<0)continue;const z=Math.abs(V+.5-m),$=P>=ce-6?z<5.5?0:z<6.5?1:2:3,ft=Math.max(b+1,Math.min(k-$,I-1));for(let ut=ft;ut<=I;ut++)d(V,ut,P)&&l(V,ut,P,ut<k?G:D)}break}case"bun":{const D=Cn(Rt.hair,.74),G=b+2;for(let P=0;P<Zt;P++)for(let I=0;I<ce;I++){const z=f(P,I);if(z<G)continue;const Y=I<=5?5:I<=9?3:2;for(let $=z;$>z-Y&&$>=G;$--)d(P,$,I)&&l(P,$,I,Rt.hair);l(P,z+1,I,Rt.hair)}const k=4.5,V=f(m,4);st(m,V+3,k,3.1,Rt.hair);for(let P=m-4;P<m+4;P++)for(let I=1;I<=8;I++)if(Math.hypot(P+.5-m,I+.5-k)<=2.6)for(let z=V+1;z<=V+2;z++)l(P,z,I,D);break}case"braids":{B(Rt.hair,2);for(let k=b+1;k<te;k++)for(let V=0;V<Zt;V++)for(let P=0;P<ce;P++)(V<=1||V>=Zt-2||P<=1)&&d(V,k,P)&&l(V,k,P,Rt.hair);const D=Cn(Rt.hair,1.3),G=-5;for(const k of[-1,Zt]){const V=Math.max(0,Math.min(Zt-1,k)),P=Math.min(f(V,6),te-4);if(!(P<0)){for(let I=G;I<=P;I++){const z=I<=G+3,Y=I<=G+1;let $=(I%4+4)%4<2?Rt.hair:D;Y&&($=Rt.band);for(let ft=-1;ft<=1;ft++)for(let ut=-1;ut<=1;ut++)(!z||Math.abs(ft)+Math.abs(ut)<2)&&l(k+ft,I,6+ut,$)}st(k+.5,G-2,6.5,1.9,Rt.band)}}break}}s=null;const ot=.18,lt=.25;let nt=-1;if(a.size){const D=new Map;let G=0,k=0;for(const I of a){const z=n.get(I);if(!z)continue;k++;const Y=`${z.c[0]},${z.c[1]},${z.c[2]}`,$=D.get(Y);$?$.n++:D.set(Y,{n:1,c:z.c,chroma:(Math.max(...z.c)-Math.min(...z.c))/255}),D.get(Y).chroma>=ot&&G++}const V=k>0&&G/k<lt;let P=null;for(const I of D.values())!V&&I.chroma<ot||(!P||I.n>P.n)&&(P=I);P&&(nt=Pa(P.c)[0])}else r.size&&(nt=Pa(ph)[0]);if(nt>=0){const D=o.hairColor*360-nt;if(Math.abs(D)>.5)for(const G of[...a,...r]){const k=n.get(G);k&&(k.c=IM(k.c,D))}}return{voxels:[...n.values()],anchor:nt}}function Vc(o){return zM(o).voxels}const BM=[{n:[1,0,0],t1:[0,1,0],t2:[0,0,1]},{n:[-1,0,0],t1:[0,0,1],t2:[0,1,0]},{n:[0,1,0],t1:[0,0,1],t2:[1,0,0]},{n:[0,-1,0],t1:[1,0,0],t2:[0,0,1]},{n:[0,0,1],t1:[1,0,0],t2:[0,1,0]},{n:[0,0,-1],t1:[0,1,0],t2:[1,0,0]}],Bl=.42,Zr=new Lt,pd=(o,t,e)=>(Zr.setRGB(o/255,t/255,e/255,an),[Zr.r,Zr.g,Zr.b]);function Py(o,t){const e=new Map;for(const w of o)e.set(`${w.x},${w.y},${w.z}`,w);const n=(w,S,L)=>e.get(`${w},${S},${L}`),i=(w,S)=>w[0]===S[0]&&w[1]===S[1]&&w[2]===S[2],s=(w,S)=>i(w.c,S.c)||!!w.blend&&(!!S.blend||i(w.blend,S.c))||!!S.blend&&i(S.blend,w.c);let r=1/0,a=1/0,c=1/0,l=-1/0,h=-1/0,d=-1/0;for(const w of o)w.x<r&&(r=w.x),w.y<a&&(a=w.y),w.z<c&&(c=w.z),w.x>l&&(l=w.x),w.y>h&&(h=w.y),w.z>d&&(d=w.z);const f=(r+l)/2,u=(a+h)/2,p=(c+d)/2,m=[],x=[],g=[],M=[],_=[],y=new Set;for(const w of o){const S=w.x-f,L=w.y-u,U=w.z-p,O=pd(w.c[0],w.c[1],w.c[2]),F=pd(w.c[0]*Bl,w.c[1]*Bl,w.c[2]*Bl);for(const{n:B,t1:Z,t2:K}of BM){if(n(w.x+B[0],w.y+B[1],w.z+B[2]))continue;const st=(D,G)=>[S+B[0]/2+Z[0]*D+K[0]*G,L+B[1]/2+Z[1]*D+K[1]*G,U+B[2]/2+Z[2]*D+K[2]*G],tt=st(-.5,-.5),ot=st(.5,-.5),lt=st(.5,.5),nt=st(-.5,.5);for(const D of[tt,ot,lt,tt,lt,nt])m.push(D[0],D[1],D[2]),x.push(B[0],B[1],B[2]),g.push(O[0],O[1],O[2]);for(const[D,G,k]of[[Z,K,1],[Z,K,-1],[K,Z,1],[K,Z,-1]]){const V=n(w.x+D[0]*k,w.y+D[1]*k,w.z+D[2]*k);if(V&&s(V,w)&&!n(w.x+D[0]*k+B[0],w.y+D[1]*k+B[1],w.z+D[2]*k+B[2]))continue;const P=mt=>[S+B[0]/2+D[0]*k/2+G[0]*mt/2,L+B[1]/2+D[1]*k/2+G[1]*mt/2,U+B[2]/2+D[2]*k/2+G[2]*mt/2],I=P(1),z=P(-1),Y=I.map(mt=>mt.toFixed(2)).join(),$=z.map(mt=>mt.toFixed(2)).join(),ft=Y<$?`${Y}|${$}`:`${$}|${Y}`;if(y.has(ft))continue;y.add(ft);const ut=.006;M.push(I[0]+B[0]*ut,I[1]+B[1]*ut,I[2]+B[2]*ut,z[0]+B[0]*ut,z[1]+B[1]*ut,z[2]+B[2]*ut),_.push(F[0],F[1],F[2],F[0],F[1],F[2])}}}const b=new Ce;b.setAttribute("position",new $t(m,3)),b.setAttribute("normal",new $t(x,3)),b.setAttribute("color",new $t(g,3));const T=new Ce;T.setAttribute("position",new $t(M,3)),T.setAttribute("color",new $t(_,3));const A=[(l-r)/2+.5,(h-a)/2+.5,(d-c)/2+.5],v=Math.max(A[0],A[1],A[2])*1.15;return{faces:b,edges:T,radius:v}}function ca(o,t=2,e=.42){let n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(const nt of o)n=[Math.min(n[0],nt.x),Math.min(n[1],nt.y),Math.min(n[2],nt.z)],i=[Math.max(i[0],nt.x),Math.max(i[1],nt.y),Math.max(i[2],nt.z)];const s=2,r=n[0]-s,a=n[1]-s,c=n[2]-s,l=i[0]-n[0]+1+s*2,h=i[1]-n[1]+1+s*2,d=i[2]-n[2]+1+s*2,f=new Int32Array(l*h*d).fill(-1);o.forEach((nt,D)=>{f[nt.x-r+l*(nt.y-a+h*(nt.z-c))]=D});const u=(nt,D,G)=>nt<0||D<0||G<0||nt>=l||D>=h||G>=d?-1:f[nt+l*(D+h*G)],p=Math.ceil(l*t),m=Math.ceil(h*t),x=Math.ceil(d*t);let g=new Float32Array(p*m*x);for(let nt=0;nt<x;nt++)for(let D=0;D<m;D++)for(let G=0;G<p;G++)g[G+p*(D+m*nt)]=u(Math.floor((G+.5)/t),Math.floor((D+.5)/t),Math.floor((nt+.5)/t))>=0?1:0;const M=e*t,_=Math.max(1,Math.ceil(M*2.2)),y=[];let b=0;for(let nt=-_;nt<=_;nt++){const D=Math.exp(-(nt*nt)/(2*M*M));y.push(D),b+=D}for(let nt=0;nt<y.length;nt++)y[nt]/=b;const T=(nt,D)=>{const G=new Float32Array(nt.length),k=D===0?1:D===1?p:p*m,V=D===0?p:D===1?m:x;for(let P=0;P<x;P++)for(let I=0;I<m;I++)for(let z=0;z<p;z++){const Y=z+p*(I+m*P),$=D===0?z:D===1?I:P;let ft=0;for(let ut=-_;ut<=_;ut++){const mt=$+ut;mt<0||mt>=V||(ft+=nt[Y+ut*k]*y[ut+_])}G[Y]=ft}return G};g=T(T(T(g,0),1),2);const A=(nt,D,G)=>nt<0||D<0||G<0||nt>=p||D>=m||G>=x?0:g[nt+p*(D+m*G)],v=.5,w=new Int32Array((p-1)*(m-1)*(x-1)).fill(-1),S=[],L=[],U=[],O=(nt,D,G)=>nt+(p-1)*(D+(m-1)*G),F=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],B=nt=>[nt&1,nt>>1&1,nt>>2&1],Z=new Lt,K=(n[0]+i[0])/2,st=(n[1]+i[1])/2,tt=(n[2]+i[2])/2;for(let nt=0;nt<x-1;nt++)for(let D=0;D<m-1;D++)for(let G=0;G<p-1;G++){const k=[];let V=0;for(let Se=0;Se<8;Se++){const[Ne,H,Xe]=B(Se),se=A(G+Ne,D+H,nt+Xe);k.push(se),se>v&&V++}if(V===0||V===8)continue;let P=0,I=0,z=0,Y=0;for(const[Se,Ne]of F){const H=k[Se],Xe=k[Ne];if(H>v==Xe>v)continue;const se=(v-H)/(Xe-H),N=B(Se),E=B(Ne);P+=N[0]+(E[0]-N[0])*se,I+=N[1]+(E[1]-N[1])*se,z+=N[2]+(E[2]-N[2])*se,Y++}P=G+P/Y,I=D+I/Y,z=nt+z/Y;const $=(P+.5)/t+r,ft=(I+.5)/t+a,ut=(z+.5)/t+c,mt=VM(A,P,I,z),St=Math.hypot(mt[0],mt[1],mt[2])||1,Ft=-mt[0]/St,Gt=-mt[1]/St,ne=-mt[2]/St;let Ee=u(Math.floor($-Ft*.45-r),Math.floor(ft-Gt*.45-a),Math.floor(ut-ne*.45-c));if(Ee<0){let Se=1/0;const Ne=Math.floor($-r),H=Math.floor(ft-a),Xe=Math.floor(ut-c);for(let se=-1;se<=1;se++)for(let N=-1;N<=1;N++)for(let E=-1;E<=1;E++){const q=u(Ne+E,H+N,Xe+se);if(q<0)continue;const j=o[q],rt=(j.x+.5-$)**2+(j.y+.5-ft)**2+(j.z+.5-ut)**2;rt<Se&&(Se=rt,Ee=q)}}const Be=Ee>=0?o[Ee].c:[200,160,140];Z.setRGB(Be[0]/255,Be[1]/255,Be[2]/255,an),w[O(G,D,nt)]=S.length/3,S.push(($-K-.5)/16,(ft-st-.5)/16,(ut-tt-.5)/16),L.push(Ft,Gt,ne),U.push(Z.r,Z.g,Z.b)}const ot=[];for(let nt=1;nt<x-1;nt++)for(let D=1;D<m-1;D++)for(let G=1;G<p-1;G++){const k=A(G,D,nt)>v;G<p-1&&k!==A(G+1,D,nt)>v&&Vl(ot,w[O(G,D-1,nt-1)],w[O(G,D,nt-1)],w[O(G,D,nt)],w[O(G,D-1,nt)],k),D<m-1&&k!==A(G,D+1,nt)>v&&Vl(ot,w[O(G-1,D,nt-1)],w[O(G-1,D,nt)],w[O(G,D,nt)],w[O(G,D,nt-1)],k),nt<x-1&&k!==A(G,D,nt+1)>v&&Vl(ot,w[O(G-1,D-1,nt)],w[O(G,D-1,nt)],w[O(G,D,nt)],w[O(G-1,D,nt)],k)}const lt=new Ce;return lt.setAttribute("position",new $t(S,3)),lt.setAttribute("normal",new $t(L,3)),lt.setAttribute("color",new $t(U,3)),lt.setIndex(ot),lt.computeBoundingSphere(),lt}function Vl(o,t,e,n,i,s){t<0||e<0||n<0||i<0||(s?o.push(t,e,n,t,n,i):o.push(t,n,e,t,i,n))}function VM(o,t,e,n){const i=(r,a,c)=>{const l=Math.floor(r),h=Math.floor(a),d=Math.floor(c),f=r-l,u=a-h,p=c-d;let m=0;for(let x=0;x<8;x++){const g=x&1,M=x>>1&1,_=x>>2&1;m+=o(l+g,h+M,d+_)*(g?f:1-f)*(M?u:1-u)*(_?p:1-p)}return m};return[i(t+.5,e,n)-i(t-.5,e,n),i(t,e+.5,n)-i(t,e-.5,n),i(t,e,n+.5)-i(t,e,n-.5)]}const fs=.56,Gl=.42,GM=.36,Po=.085,Ks=480,$n=20,Kr=$n+2,HM=["none","none","birthday","tophat","cowboy","beanie","wizard","flowers","goggles","headphones","curls","afro","mohawk","bob","longhair","ponytail","braids","bun","pigtails","buzz","crown","viking"];class WM{constructor(t,e,n){this.P=t,this.B=e,this.sig=n;const i=ns(1977);this.headMat=De(new ye({vertexColors:!0}),{ambient:1.05});for(let h=0;h<Kr;h++){let d=Nu();for(const y of Object.keys(d))y!=="hat"&&(d[y]=i());d.cheeks=i()<.4?0:i(),d.hat=Xt(i,HM),h>=$n&&(d={...d,hat:"pilot",hairColor:.6+(h-$n)*.02,skin:h===$n?.18:.85,eyeSize:.45,browWeight:.8,cheeks:0}),this.params.push(d);const[f,u,p]=mh(d);this.skin.push(h>=$n?new Lt("#2346a0"):new Lt().setRGB(f/255,u/255,p/255,an));const m=Vc(d),x=ca(m,1,.5),g=new me(x,this.headMat,Math.ceil(Ks/$n*2.4));g.count=0,g.frustumCulled=!1,this.lo.push(g),this.group.add(g);const M=ca(m,.5,.7),_=new me(M,this.headMat,Math.ceil(Ks/$n*2.4));_.count=0,_.frustumCulled=!1,this.far.push(_),this.group.add(_),this.hi.push(null),this.pending.push(h)}const s=new ae(1,1,1).translate(0,-.5,0);this.limbs=new me(s,De(new ye({color:16777215})),Ks*4),this.limbs.count=0,this.limbs.frustumCulled=!1,this.group.add(this.limbs);const r=document.createElement("canvas");r.width=r.height=64;const a=r.getContext("2d"),c=a.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(0,0,0,0.42)"),c.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=c,a.fillRect(0,0,64,64);const l=new wn({map:new lo(r),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});this.blobs=new me(new Vn(1,1).rotateX(-Math.PI/2),l,Ks),this.blobs.count=0,this.blobs.frustumCulled=!1,this.group.add(this.blobs);for(let h=0;h<Ks;h++)this.agents.push(this.blank(h))}group=new Ge;agents=[];hi=[];lo=[];far=[];limbs;blobs;params=[];skin=[];pending=[];headMat;rnd=ns(4242);spawnT=0;occupied=new Set;onSay=()=>{};onStuck=()=>{};blank(t){return{n:t,design:t%$n,S:1,on:!1,kind:"street",p:new R,up:new R(0,1,0),fwd:new R(0,0,1),e:0,side:1,dir:1,s:0,speed:1.2,lat:0,cross:null,waitT:0,bid:-1,seat:null,key:"",phase:0,swing:0,armsUp:0,lean:0,sit:0,lie:0,type:0,wave:0,hop:0,hopV:0,flee:0,stuck:0,stuckP:null,stuckUp:null,stuckFwd:null,fly:0,turnTo:null,said:0,ride:null,linger:0,walk:null,veh:null,air:null,from:null}}free(){for(const t of this.agents)if(!t.on)return t;return null}dress(t){t.design=Math.floor(this.rnd()*$n),t.S=1+this.rnd()*.25,t.phase=this.rnd()*6,t.hop=0,t.hopV=0,t.flee=0,t.stuck=0,t.stuckP=null,t.fly=0,t.sit=0,t.lie=0,t.type=0,t.armsUp=0,t.lean=0,t.wave=0,t.turnTo=null,t.said=0,t.lat=0,t.ride=null,t.linger=0,t.walk=null,t.veh=null,t.air=null,t.from=null}laneAt(t,e,n,i,s,r){return this.P.at(this.P.nodes[t.a].p,this.P.nodes[t.b].p,Math.max(0,Math.min(1,e/t.len)),n*(ts+i),s,r)}nearEdges=[];nearAt=new R(1e9,0,0);spawnStreet(t,e,n){const i=this.free();if(!i)return;const s=t.clone().setLength(pt);if(this.nearAt.distanceTo(s)>15&&(this.nearAt.copy(s),this.nearEdges=this.P.edges.filter(r=>this.P.nodes[r.a].p.clone().add(this.P.nodes[r.b].p).normalize().multiplyScalar(pt).distanceTo(s)<66+r.len/2).map(r=>r.id)),!!this.nearEdges.length)for(let r=0;r<12;r++){const a=this.P.edges[this.nearEdges[Math.floor(this.rnd()*this.nearEdges.length)]],c=9+this.rnd()*Math.max(.1,a.len-18),l=this.rnd()<.5?-1:1,h=this.laneAt(a,c,l,0,md,je),d=h.distanceTo(s);if(!(d<e||d>n)){this.dress(i),i.on=!0,i.kind="street",i.e=a.id,i.s=c,i.side=l,i.dir=this.rnd()<.5?-1:1,i.speed=1+this.rnd()*.7,i.cross=null,i.waitT=0,i.bid=-1,i.seat=null,i.p.copy(h),i.up.copy(h).normalize(),i.fwd.copy(je).multiplyScalar(i.dir);return}}}nextLeg(t){const e=this.P.edges[t.e],n=t.dir>0?e.b:e.a,i=this.P.nodes[n],s=i.edges.filter(m=>m!==t.e),r=this.P.edges[s.length?s[Math.floor(this.rnd()*s.length)]:t.e],a=r.a===n?1:-1,c=a>0?8.5:r.len-8.5,l=t.p.clone(),h=[-1,1].map(m=>({side:m,p:this.laneAt(r,c,m,0,new R,je).clone()}));h.sort((m,x)=>m.p.distanceTo(l)-x.p.distanceTo(l));let d=h[0];this.rnd()<.35&&(d=h[1]);const f=m=>{const x=[];for(const g of i.edges){const M=this.P.edges[g];Math.sign(l.dot(M.n))!==Math.sign(m.dot(M.n))&&x.push(g)}return x};let u=f(d.p);u.length>1&&(d=h[0],u=f(d.p));const p=u.length?this.P.edges[u[0]].fam:-1;t.cross={a:l,b:d.p,t:0,len:l.distanceTo(d.p),node:n,fam:p,e2:r.id,side2:d.side,dir2:a},t.waitT=0}walkStreet(t,e){const n=t.flee>0?4.6:t.speed;if(t.cross){const a=t.cross;if(a.t===0&&a.fam>=0&&!this.sig.walk(a.node,a.fam)&&t.flee<=0){t.waitT+=e,t.swing=Math.max(0,t.swing-e*4),je.copy(a.b).sub(a.a),t.fwd.copy(je).addScaledVector(t.up,-je.dot(t.up)).normalize();return}if(a.t+=n*(a.fam>=0?1.25:1)*e/Math.max(.1,a.len),a.t>=1)t.e=a.e2,t.side=a.side2,t.dir=a.dir2,t.s=a.dir2>0?8.5:this.P.edges[a.e2].len-8.5,t.cross=null;else{t.p.lerpVectors(a.a,a.b,a.t).setLength(pt),t.up.copy(t.p).normalize(),je.copy(a.b).sub(a.a),t.fwd.copy(je).addScaledVector(t.up,-je.dot(t.up)).normalize(),t.swing=Math.min(1,t.swing+e*4),t.phase+=e*n*5.2;return}}const i=this.P.edges[t.e];t.s+=t.dir*n*e;const s=t.dir>0?t.s>=i.len-8.5:t.s<=8.5;t.lat*=Math.exp(-e*.6),this.clear(t.p)||(t.lat+=(-1.3-t.lat)*Math.min(1,e*4));const r=this.laneAt(i,t.s,t.side,t.lat,md,je);t.p.copy(r),t.up.copy(r).normalize(),t.fwd.copy(je).multiplyScalar(t.dir),t.swing=Math.min(1,t.swing+e*4),t.phase+=e*n*5.2,s&&this.nextLeg(t)}seatAll(t,e){const n=new Set;let i=0;for(const s of this.agents)s.on&&s.kind==="inside"&&i++;for(const s of this.B.map.values()){const a=this.B.where(s.b,e).d<1.5;for(const c of s.floorsBuilt.keys()){const l=s.floorsBuilt.get(c);if(!l.furnished||!a&&c>0||i>130)continue;const h=`${s.b.id}:${c}`;if(n.add(h),this.occupied.has(h))continue;this.occupied.add(h);const d=t(s.b.O);l.seats.forEach((f,u)=>{const p=ir(s.b.id,c,u);let m=0;if(f.where==="office"?m=f.pose==="type"?.72*(1-d)+.06:.3*(1-d):f.where==="home"?m=f.pose==="lie"?.65*d+.04:.32*(1-d*.5):f.where==="shop"?m=f.pose==="stand"?.95:.45*(1-d*.7):m=.85,p>m)return;const x=this.free();if(!x)return;i++,this.dress(x),x.on=!0,x.kind="inside",x.bid=s.b.id,x.seat=f,x.key=h;const g=s.b;this.P.world(g,Io.set(f.x,f.y+g.lift,f.z),x.p),x.up.copy(g.Y),x.fwd.set(0,0,0).addScaledVector(g.X,Math.sin(f.yaw)).addScaledVector(g.Z,Math.cos(f.yaw)).normalize(),x.sit=f.pose==="sit"||f.pose==="type"?1:0,x.type=f.pose==="type"?1:0,x.lie=f.pose==="lie"?1:0})}}for(const s of this.agents)s.on&&s.ride&&!this.B.map.has(s.ride.bid)&&(s.on=!1);for(const s of this.occupied)if(!n.has(s)){this.occupied.delete(s);for(const r of this.agents)r.on&&r.kind==="inside"&&r.key===s&&!r.stuck&&!r.ride&&(r.on=!1)}}liftArrived(t,e,n,i){const s=t.plan.lifts[e],r=t.b,a=Math.round(n/t.plan.fh);if(i&&!this.agents.some(c=>c.on&&c.ride&&c.ride.bid===r.id&&c.ride.li===e)){const c=1+Math.floor(this.rnd()*2.6);for(let l=0;l<c;l++)this.board(t,e,n)}for(const c of this.agents)if(!(!c.on||!c.ride||c.ride.bid!==r.id||c.ride.li!==e)&&this.rnd()<.65){const l=c.p.clone();c.ride=null,c.linger=14+this.rnd()*14;const h=(s.x0+s.x1)/2+(this.rnd()-.5)*2.6,d=s.z1+1.4+this.rnd()*1.8,f=this.P.world(r,Io.set(h,n+r.lift,d),new R);c.walk={from:l,to:f,t:-.6-this.rnd()*.8},c.fwd.copy(r.Z),c.key=`${r.id}:${a}`,c.seat={x:h,y:n,z:d,yaw:0,pose:"stand",where:"lobby",f:a},this.rnd()<.3&&this.onSay(c,Xt(this.rnd,["Excuse me.","My floor!","Bye now.","Mind the doors."]))}}board(t,e,n){const i=t.plan.lifts[e],s=t.b,r=this.free();r&&(this.dress(r),r.on=!0,r.kind="inside",r.bid=s.id,r.key=`lift:${s.id}:${e}`,r.seat=null,r.ride={bid:s.id,li:e,x:(this.rnd()-.5)*(i.x1-i.x0-.9),z:-.6+this.rnd()*.6},r.up.copy(s.Y),r.fwd.copy(s.Z))}carry(t){const e=this.B.map.get(t.ride.bid);if(!e){t.on=!1;return}const n=e.lifts.cars[t.ride.li],i=e.plan.lifts[t.ride.li];this.P.world(e.b,Io.set((i.x0+i.x1)/2+t.ride.x,n.y+e.b.lift,(i.z0+i.z1)/2+t.ride.z),t.p)}startle(t,e){for(const n of this.agents){if(!n.on||n.stuck>0)continue;const i=n.p.distanceTo(t);i>e||(n.hopV=2.2+this.rnd(),n.flee=4+this.rnd()*3,n.kind==="street"?je.copy(n.p).sub(t).dot(n.fwd)<0&&!n.cross&&(n.dir=-n.dir,n.fwd.negate()):n.lie&&(n.lie=0),i<e*.6&&this.rnd()<.5&&this.onSay(n,Xt(this.rnd,["Eek!","Whoa!","Hey!","Yikes!","Watch it!","Aaah!"])))}}candyHit(t){t.stuck>0||(t.hopV=2.4,t.wave=1.2,this.onSay(t,Xt(this.rnd,["Ow! …ooh, candy!","Hey! Thanks?","Candy!","Ow! Lemon, my favourite.","Is this a gumball?","Sweet!"])))}blast(t,e,n){let i=0;for(const s of this.agents){if(!s.on||s.veh||s.ride||s.air||s.stuck>0)continue;const r=s.p.distanceTo(t);if(r>e)continue;const a=s.p.clone().sub(t);a.addScaledVector(s.up,-a.dot(s.up)),a.lengthSq()<1e-4&&a.set(1,0,0),a.normalize();const c=n*(1-r/e);s.kind==="street"||s.kind==="cop"?(s.air=a.multiplyScalar(3+c*6).addScaledVector(s.up,3+c*4),s.cross=null):s.hopV=2+c*2,i++<2&&this.onSay(s,Xt(this.rnd,["Wheee!","CANDY!","Whoa!","Sweets from the sky!","My hat!"]))}}noticeCandy(t){for(const e of this.agents)if(!(!e.on||e.kind!=="street"||e.stuck>0||e.air)&&!(e.p.distanceTo(t)>5))return e.hopV=1.6,e.turnTo=t.clone().sub(e.p).normalize(),this.rnd()<.5&&this.onSay(e,Xt(this.rnd,["Candy!","Mine!","Ooh!","Five-second rule!"])),e;return null}stick(t,e){if(t.stuck=120,t.fly=0,t.cross=null,t.flee=0,e){t.stuckUp=t.kind==="inside"?this.P.buildings[t.bid].Y.clone():e.p.clone().normalize();const n=e.n.clone().addScaledVector(t.stuckUp,-e.n.dot(t.stuckUp)).normalize();t.stuckFwd=n,t.stuckP=e.p.clone().addScaledVector(n,.32).addScaledVector(t.stuckUp,.35),this.onStuck(e.p.clone().addScaledVector(t.stuckUp,.9),n)}else t.stuckUp=t.up.clone(),t.stuckFwd=t.fwd.clone(),t.stuckP=t.p.clone(),this.onStuck(t.p.clone().addScaledVector(t.up,.05),t.up.clone());t.sit=0,t.lie=0,t.type=0,this.onSay(t,Xt(this.rnd,["Mmmf!","Mmmmf!","Hmmf!"])),this.startle(t.p,9),t.hopV=0,t.flee=0}update(t,e,n,i){if(this.pending.length){const a=this.pending.shift(),c=ca(Vc(this.params[a]),2,.42),l=new me(c,this.headMat,Math.ceil(Ks/$n*2.4));l.count=0,l.frustumCulled=!1,this.hi[a]=l,this.group.add(l)}this.seatAll(i,e.pos),this.spawnT-=t;const s=e.pos.clone().setLength(pt);if(this.spawnT<=0){this.spawnT=.25;const a=this.P.districtAt(s.clone().normalize()).d,c=a==="downtown"?320:a==="midtown"?270:a==="rows"?170:a==="park"?120:70;let l=0;for(const d of this.agents)if(d.on&&d.kind==="street"){if(d.p.distanceTo(s)>70&&d.stuck<=0){d.on=!1;continue}l++}const h=l<c*.5;for(let d=0;d<(h?60:4)&&l<c;d++,l++)this.spawnStreet(s,h?3:40,64)}const r=e.pos;for(const a of this.agents){if(!a.on)continue;if(a.stuck>0){if(a.stuck-=t,a.fly=Math.min(1,a.fly+t*5),a.stuckP&&(a.p.lerp(a.stuckP,Math.min(1,t*10)),a.up.copy(a.stuckUp),a.fwd.copy(a.stuckFwd)),a.armsUp=.85+Math.sin(performance.now()/180+a.n)*.08,a.lean=.22,a.swing=0,a.phase+=t*8,a.stuck<=0){if(a.armsUp=0,a.lean=0,a.flee=5,a.hopV=2,this.onSay(a,Xt(this.rnd,["Ugh!","Gross.","Finally!","Ugh, goo."])),a.kind==="street")a.p.setLength(pt),a.up.copy(a.p).normalize(),this.relane(a);else if(a.seat){const l=this.P.buildings[a.bid];this.P.world(l,Io.set(a.seat.x,a.seat.y+l.lift,a.seat.z),a.p)}}continue}if(a.flee=Math.max(0,a.flee-t),a.air){a.p.addScaledVector(a.air,t),a.up.copy(a.p).normalize(),a.air.addScaledVector(a.up,-9.8*t),a.phase+=t*14,a.swing=1,a.armsUp=.6,a.p.length()<=pt&&(a.p.setLength(pt),a.air=null,a.armsUp=0,a.flee=4,a.kind==="street"&&this.relane(a),this.onSay(a,Xt(this.rnd,["Ow!","Oof!","Hey!","My hat!","Road hog!"])));continue}if(a.veh){const l=a.veh.car;if(!l.on){a.on=!1;continue}const h=Lo.crossVectors(l.up,l.fwd).normalize(),d=a.veh;if(d.tx!==void 0){const f=d.tx-d.x,u=Math.min(Math.abs(f),t*1.4)*Math.sign(f);if(d.x+=u,a.swing=Math.min(1,a.swing+t*4),a.phase+=t*6,Math.abs(f)<.02&&(d.tx=void 0,d.off!==void 0)){const p=d.off;a.p.copy(l.p).addScaledVector(h,d.x).addScaledVector(l.up,d.y).addScaledVector(l.fwd,d.z),this.alight(a,a.p,p),a.walk=null;continue}}a.p.copy(l.p).addScaledVector(h,d.x).addScaledVector(l.up,d.y).addScaledVector(l.fwd,d.z),a.up.copy(l.up),d.tx!==void 0?a.fwd.copy(h).multiplyScalar(Math.sign(d.tx-d.x)||1):d.fx?a.fwd.copy(h).multiplyScalar(d.fx):a.fwd.copy(l.fwd),a.p.distanceTo(r)>140&&(a.on=!1)}if(a.kind==="cop"&&this.copStep(a,t),a.ride&&this.carry(a),a.walk){const l=a.walk;l.t+=t/1.4;const h=ze.clamp(l.t,0,1);a.p.lerpVectors(l.from,l.to,h),l.t>0&&l.t<1&&(a.swing=Math.min(1,a.swing+t*4),a.phase+=t*6,a.fwd.copy(l.to).sub(l.from).addScaledVector(a.up,-l.to.clone().sub(l.from).dot(a.up)).normalize()),l.t>=1&&(a.walk=null)}if(a.linger>0&&(a.linger-=t,a.linger<=0)){a.on=!1;continue}a.kind==="street"?this.walkStreet(a,t):a.kind==="cop"||a.walk||(a.swing=Math.max(0,a.swing-t*3),a.type&&(a.phase+=t*9));const c=a.p.distanceTo(r);if(c<4.5&&a.lie===0){const l=je.copy(r).sub(a.p);if(l.addScaledVector(a.up,-l.dot(a.up)).normalize(),a.kind==="street"&&c<1.6&&!a.cross){const h=Math.sign(l.dot(Lo.crossVectors(a.fwd,a.up)))||1;a.lat=ze.clamp(a.lat-h*t*2.5,-1.3,1.3)}(a.kind==="inside"||a.speed<.5||c<2.5)&&(a.turnTo=l.clone()),c<3&&this.rnd()<t*.15&&(a.wave=1.5)}else a.turnTo=null;a.wave=Math.max(0,a.wave-t),(a.hopV>0||a.hop>0)&&(a.hop+=a.hopV*t,a.hopV-=9*t,a.hop<=0&&(a.hop=0,a.hopV=0))}this.draw(n)}copTarget=null;cop(t){const e=this.free();if(!e)return null;this.dress(e),e.design=$n+(this.rnd()<.5?0:1),e.S=1.12,e.on=!0,e.kind="cop",e.from=t,e.bid=-1,e.seat=null;const n=Lo.crossVectors(t.up,t.fwd).normalize();return e.p.copy(t.p).addScaledVector(n,(this.rnd()<.5?-1:1)*1.6).setLength(pt),e.up.copy(e.p).normalize(),e.fwd.copy(t.fwd),this.onSay(e,Xt(this.rnd,["Stop right there!","Freeze!","Police! Don't move!","Hands where I can see them!"])),e}copStep(t,e){const n=this.copTarget;if(!n){t.linger=t.linger>0?t.linger:8,t.from&&t.from.on&&(je.copy(t.from.p).sub(t.p).length()>1.5?this.stepToward(t,t.from.p,2.2,e):t.on=!1);return}t.linger=0,je.copy(n).sub(t.p).length()>.9?this.stepToward(t,n,t.flee>0?2.5:4.9,e):(t.swing=Math.max(0,t.swing-e*4),t.turnTo=je.copy(n).sub(t.p).normalize().clone())}stepToward(t,e,n,i){const s=je.copy(e).setLength(pt).sub(t.p);s.addScaledVector(t.up,-s.dot(t.up));const r=s.length();r<1e-4||(s.divideScalar(r),t.p.addScaledVector(s,Math.min(r,n*i)).setLength(pt),t.up.copy(t.p).normalize(),t.fwd.copy(s),t.swing=Math.min(1,t.swing+i*4),t.phase+=i*n*5,this.pushOut(t.p,.3))}pushOut(t,e){for(const n of this.P.near(t,40,ZM)){const i=this.P.buildings[n],s=this.P.local(i,t,Io),r=i.tiers[0],a=r.w/2+e,c=r.d/2+e;if(Math.abs(s.x)>=a||Math.abs(s.z)>=c)continue;const l=a-Math.abs(s.x),h=c-Math.abs(s.z);l<h?t.addScaledVector(i.X,Math.sign(s.x)*l):t.addScaledVector(i.Z,Math.sign(s.z)*h),t.setLength(pt)}}copsAt(t,e){let n=0;for(const i of this.agents)i.on&&i.kind==="cop"&&i.stuck<=0&&!i.air&&i.p.distanceTo(t)<e&&n++;return n}clearCops(t=!1){for(const e of this.agents)e.on&&e.kind==="cop"&&(t||e.stuck<=0)&&(e.on=!1)}passenger(t,e,n,i,s=!0){const r=this.free();return r?(this.dress(r),r.S=.85+this.rnd()*.15,r.on=!0,r.kind="veh",r.bid=-1,r.seat=null,r.sit=s?1:0,r.veh={car:t,x:e,y:n,z:i,sit:s},r.p.copy(t.p),r.up.copy(t.up),r.fwd.copy(t.fwd),r):null}boardVehicle(t,e,n,i,s){t.kind="veh",t.seat=null,t.sit=0,t.walk=null,t.linger=0,t.key="",t.veh={car:e,x:n,y:i,z:s,sit:!1}}alight(t,e,n){t.veh=null,t.kind="inside",t.bid=-1,t.key=n,t.seat={x:0,y:0,z:0,yaw:0,pose:"stand",where:"lobby",f:0},t.walk={from:t.p.clone(),to:e.clone(),t:0},t.linger=10+this.rnd()*10}waiter(t,e,n,i,s=!1){const r=this.free();return r?(this.dress(r),r.on=!0,r.kind="inside",r.bid=-1,r.key=i,r.sit=s?1:0,r.seat={x:0,y:0,z:0,yaw:0,pose:s?"sit":"stand",where:"lobby",f:0},r.p.copy(t),r.up.copy(e),r.fwd.copy(n).addScaledVector(e,-n.dot(e)).normalize(),r):null}dropKey(t){for(const e of this.agents)e.on&&e.key===t&&!e.veh&&e.stuck<=0&&(e.on=!1)}clear=()=>!0;unload(t){for(const e of this.agents)e.on&&e.veh&&e.veh.car===t&&(e.on=!1)}bail(t){const e=this.free();if(!e)return;this.dress(e);const n=Lo.crossVectors(t.up,t.fwd).normalize();e.on=!0,e.kind="street",e.p.copy(t.p).addScaledVector(n,1.6).setLength(pt),e.up.copy(e.p).normalize(),this.relaneNear(e),e.air=n.clone().multiplyScalar(2.5).addScaledVector(e.up,3.2),e.flee=6,this.onSay(e,Xt(this.rnd,["Hey! My car!","That's MY car!","Thief!","Not again!","Bring it back!"]))}carsNear(t,e){for(const n of t){if(!n.on||n.mode==="lane")continue;const i=n.vel.length();if(i<2)continue;const s=Lo.crossVectors(n.up,n.fwd).normalize(),r=n.model==="bus"?10.5:4.8,a=n.model==="bus"?2.5:1.9;for(const c of this.agents){if(!c.on||c.air||c.veh||c.ride||c.kind!=="street"&&c.kind!=="cop")continue;const l=je.copy(c.p).sub(n.p),h=l.dot(n.fwd),d=l.dot(s);Math.abs(d)>a/2+1.6||h<-r/2-.5||h>r/2+7||(Math.abs(h)<r/2+.3&&Math.abs(d)<a/2+.3&&c.stuck<=0?(c.air=n.vel.clone().multiplyScalar(.7).addScaledVector(n.up,3.5+i*.18).addScaledVector(s,Math.sign(d||1)*2),c.cross=null,e(c,n)):h>0&&c.kind==="street"&&c.hop<=0&&c.stuck<=0&&(c.hopV=2.6,c.flee=3,c.lat=ze.clamp(c.lat+Math.sign(d||1)*1.3,-1.4,1.4)))}}}relaneNear(t){let e=0,n=1/0;const i=t.p.clone().normalize();for(const s of this.nearEdges.length?this.nearEdges:this.P.edges.map(r=>r.id)){const r=this.P.edges[s],a=Math.abs(i.dot(r.n)),c=this.P.nodes[r.a].p,l=this.P.nodes[r.b].p;i.dot(c.clone().add(l).normalize())<Math.cos(r.len/pt/2+.02)||a<n&&(n=a,e=s)}t.e=e,t.dir=this.rnd()<.5?1:-1,this.relane(t)}relane(t){const e=this.P.edges[t.e],n=this.P.nodes[e.a].p;this.P.nodes[e.b].p;const i=t.p.clone().normalize(),s=Math.atan2(i.dot(je.crossVectors(e.n,n)),i.dot(n))*pt;t.s=ze.clamp(s,9,e.len-9),t.side=Math.sign(-i.dot(e.n))||1}m=new Kt;q=new we;q2=new we;v=new R;s=new R;e=new Ni;basis=new Kt;draw(t){const e=new Array(Kr).fill(0),n=new Array(Kr).fill(0),i=new Array(Kr).fill(0);let s=0,r=0;const{m:a,q:c,q2:l,v:h,s:d,e:f}=this;for(const u of this.agents){if(!u.on)continue;const p=u.S;let m=u.fwd;u.turnTo&&u.stuck<=0&&(gd.copy(u.fwd).lerp(u.turnTo,u.sit?.45:.85).normalize(),m=gd);const x=u.up;Hl.crossVectors(x,m).normalize(),xd.crossVectors(Hl,x).normalize(),this.basis.makeBasis(Hl,x,xd),c.setFromRotationMatrix(this.basis),u.lean&&c.multiply(l.setFromAxisAngle(Wl.set(1,0,0),-u.lean)),u.lie&&c.multiply(l.setFromAxisAngle(Wl.set(1,0,0),-Math.PI/2));const g=Math.abs(Math.sin(u.phase))*.035*u.swing,M=u.sit||u.lie?.03:Gl*p+g,_=XM.copy(u.p).addScaledVector(x,M+u.hop);u.lie&&_.addScaledVector(x,0).addScaledVector(m,-.15);const y=(L,U)=>qM.set(L,U,0).applyQuaternion(c).add(_),b=t.distanceTo(_),T=b<9&&this.hi[u.design],A=b>24,v=T?this.hi[u.design]:A?this.far[u.design]:this.lo[u.design],w=T?e[u.design]++:A?i[u.design]++:n[u.design]++;if(w>=v.instanceMatrix.count)continue;a.compose(y(0,fs*p/2),c,d.setScalar(fs*p)),v.setMatrixAt(w,a);const S=Math.sin(u.phase)*.55*u.swing;for(let L=0;L<2;L++){const U=L?1:-1;f.set(u.sit?-Math.PI/2*.95:U*S,0,0),l.copy(c).multiply(vd.setFromEuler(f)),a.compose(y(U*.11*p,.02),l,d.set(Po*p,Gl*p,Po*p)),this.limbs.setMatrixAt(s,a),this.limbs.setColorAt(s++,this.skin[u.design])}for(let L=0;L<2;L++){const U=L?1:-1,O=u.armsUp*Math.PI*.92;let F=-U*S*.8*(1-u.armsUp),B=U*(.12+O);u.type&&(F=-1.25+Math.sin(u.phase+L*2)*.08,B=U*.15),u.wave>0&&L===1&&(B=U*(2.4+Math.sin(performance.now()/120)*.35),F=0),f.set(F,0,B),l.copy(c).multiply(vd.setFromEuler(f)),a.compose(y(U*(fs*p/2+Po*p*.5),fs*p*.32),l,d.set(Po*p,GM*p,Po*p)),this.limbs.setMatrixAt(s,a),this.limbs.setColorAt(s++,this.skin[u.design])}u.kind==="street"&&u.hop<.5&&u.stuck<=0&&(l.setFromUnitVectors(Wl.set(0,1,0),x),a.compose(h.copy(u.p).addScaledVector(x,.03),l,d.set(.95*p,1,.95*p)),this.blobs.setMatrixAt(r++,a))}this.hi.forEach((u,p)=>{u&&(u.count=Math.min(e[p],u.instanceMatrix.count),u.instanceMatrix.needsUpdate=!0)}),this.lo.forEach((u,p)=>{u.count=Math.min(n[p],u.instanceMatrix.count),u.instanceMatrix.needsUpdate=!0}),this.far.forEach((u,p)=>{u.count=Math.min(i[p],u.instanceMatrix.count),u.instanceMatrix.needsUpdate=!0}),this.limbs.count=s,this.limbs.instanceMatrix.needsUpdate=!0,this.limbs.instanceColor&&(this.limbs.instanceColor.needsUpdate=!0),this.blobs.count=r,this.blobs.instanceMatrix.needsUpdate=!0}headOf(t,e=new R){const n=t.sit||t.lie?.03:Gl*t.S;return e.copy(t.p).addScaledVector(t.up,n+t.hop+fs*t.S*(t.lie?.5:1))}hitTest(t,e){let n=null,i=1/0;const s=je.subVectors(e,t),r=s.length();if(r<1e-6)return null;s.divideScalar(r);for(const a of this.agents){if(!a.on||a.stuck>0)continue;const c=this.headOf(a,YM).addScaledVector(a.up,-fs*a.S*.5),l=fs*a.S*.62,h=$M.subVectors(t,c),d=h.dot(s),f=h.lengthSq()-l*l,u=d*d-f;if(u<0)continue;const p=-d-Math.sqrt(u);p<-l||p>r||p<i&&(i=p,n=a)}return n?{a:n,t:Math.max(0,i)/r}:null}count(){let t=0;for(const e of this.agents)e.on&&t++;return t}}const md=new R,je=new R,Lo=new R,Io=new R,gd=new R,Hl=new R,xd=new R,Wl=new R,XM=new R,qM=new R,YM=new R,$M=new R,vd=new we,ZM=[],Jr=1.8,ri=7.8,Do=120,_d=["sedan","taxi","van","bus","police"],tn={sedan:4.4,taxi:4.6,van:5.2,bus:10.5,police:4.7},Zn={sedan:1.8,taxi:1.85,van:2,bus:2.5,police:1.9},ha={sedan:1.45,taxi:1.5,van:2.1,bus:3,police:1.55},Js={sedan:1,taxi:1,van:1.4,bus:4,police:1.2},KM={sedan:{acc:8,vmax:24,turn:2},taxi:{acc:8,vmax:24,turn:2},van:{acc:6,vmax:20,turn:1.7},bus:{acc:3,vmax:14,turn:1.1},police:{acc:10,vmax:27,turn:2.2}},JM=["#c23b32","#2f5d8a","#e7e3d8","#2a2d31","#8a8f96","#3f7a4f","#d9a23a","#6b3f6e","#b8b2a8","#1f4a6b","#9c2f2f","#f0efe9"];class QM{constructor(t,e,n,i=()=>!0){this.P=t,this.sig=e,this.B=n,this.clearOf=i;const s=De(new ye({color:16777215})),r=De(new ye({vertexColors:!0})),a=De(new ye({vertexColors:!0}),{fEmissive:"totalEmissiveRadiance += vColor.rgb * (0.4 + 2.4 * (1.0 - swDay(vSwPos)));"});for(const h of _d){const d=ey(h),f=new me(d.body,s,Do),u=new me(d.det,r,Do),p=new me(d.lights,a,Do);for(const m of[f,u,p])m.count=0,m.frustumCulled=!1,m.castShadow=m!==p,m.receiveShadow=!0,this.group.add(m);this.meshes[h]={body:f,det:u,lights:p}}for(const h of[-1,1]){const d=new ae(.62,.16,.3).translate(h*.34,ha.police+.1,-.15),f=new me(d,new wn({color:16777215,toneMapped:!1}),16);f.count=0,f.frustumCulled=!1,this.bar.push(f),this.group.add(f)}const c=new Vn(3.2,9).rotateX(-Math.PI/2).translate(0,.06,6.5),l=new Tn({uniforms:{uSun:{value:new R}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform vec3 uSun; varying vec2 vUv; varying vec3 vW; void main(){ float night = 1.0 - smoothstep(-0.16, 0.16, dot(normalize(vW), uSun)); float x = abs(vUv.x - 0.5) * 2.0; float a = (1.0 - vUv.y) * (1.0 - x * x) * vUv.y * 2.6 * night * 0.5; gl_FragColor = vec4(vec3(1.0, 0.92, 0.72) * a, 1.0); }",transparent:!0,depthWrite:!1,blending:di,polygonOffset:!0,polygonOffsetFactor:-2});this.beams=new me(c,l,Do),this.beams.count=0,this.beams.frustumCulled=!1,this.group.add(this.beams);for(let h=0;h<Do;h++)this.cars.push({n:h,on:!1,model:"sedan",mode:"lane",e:0,dir:1,s:0,v:0,vmax:9,turn:null,route:[],fare:!1,hold:0,served:-1,p:new R,fwd:new R,up:new R,vel:new R,yawV:0,ctl:{throttle:0,steer:0,hand:!1,boost:!1},stuck:0,back:0,way:[],wayT:0,sees:!1,honk:0,stopped:0,blocked:0,off:0,offTo:0,glued:0,color:new Lt,out:0});for(const h of t.nodes)this.adj.push(h.edges.map(d=>{const f=t.edges[d];return[d,f.a===h.id?f.b:f.a]}));for(const h of t.edges)if(h.id%3===0&&h.len>30&&h.district!=="suburb")for(const d of[1,-1]){const f=this.lane(h,h.len/2+d*3,d,ts-Jr+.2,new R,new R);this.clearOf(f)&&this.stops.push({e:h.id,dir:d,s:h.len/2})}this.makeShelters()}cars=[];group=new Ge;stops=[];meshes={};beams;bar=[];rnd=ns(99);spawnT=0;nearEdges=[];nearAt=new R(1e9,0,0);adj=[];clock=0;onHonk=()=>{};onHit=()=>{};onCrash=()=>{};onArrive=()=>{};setSun(t){this.beams.material.uniforms.uSun.value.copy(t)}lane(t,e,n,i,s,r){const a=this.P.nodes[t.a].p,c=this.P.nodes[t.b].p;return this.P.at(a,c,Math.max(0,Math.min(1,e/t.len)),n*(Jr+i),s,r),n<0&&r.negate(),s}refreshNear(t){if(!(this.nearAt.distanceTo(t)<25)){this.nearAt.copy(t),this.nearEdges=[];for(const e of this.P.edges)this.P.nodes[e.a].p.clone().add(this.P.nodes[e.b].p).normalize().multiplyScalar(pt).distanceTo(t)<140+e.len/2&&this.nearEdges.push(e.id)}}fresh(t){t.on=!0,t.mode="lane",t.turn=null,t.route=[],t.fare=!1,t.hold=0,t.served=-1,t.honk=0,t.stopped=0,t.blocked=0,t.off=0,t.offTo=0,t.glued=0,t.yawV=0,t.vel.set(0,0,0),t.ctl.throttle=0,t.ctl.steer=0,t.ctl.hand=!1,t.ctl.boost=!1,t.stuck=0,t.back=0,t.way=[],t.wayT=0,t.sees=!1,t.out=0}spawn(t,e,n,i){const s=this.cars.find(r=>!r.on);if(!s||!this.nearEdges.length)return null;for(let r=0;r<14;r++){const a=this.P.edges[this.nearEdges[Math.floor(this.rnd()*this.nearEdges.length)]],c=this.rnd()<.5?1:-1,l=10+this.rnd()*Math.max(.1,a.len-20),h=this.lane(a,l,c,0,jM,bi),d=h.distanceTo(t);if(d<e||d>n||this.cars.some(u=>u.on&&u.p.distanceTo(h)<9))continue;const f=this.rnd();return this.fresh(s),s.model=i??(a.district==="suburb"?f<.7?"sedan":"van":f<.34?"taxi":f<.82?"sedan":f<.93?"van":"bus"),s.color.set(s.model==="taxi"?"#f2c230":s.model==="bus"?Xt(this.rnd,["#2d6cb5","#e0e2e4"]):s.model==="police"?"#f4f4f2":Xt(this.rnd,JM)),s.e=a.id,s.dir=c,s.s=l,s.v=4,s.vmax=s.model==="bus"?7:8+this.rnd()*4,s.p.copy(h),s.fwd.copy(bi),s.up.copy(h).normalize(),s.vel.copy(bi).multiplyScalar(s.v),s}return null}spawnPolice(t){const e=this.spawn(t,85,135,"police");return e?(e.mode="police",e.vel.copy(e.fwd).multiplyScalar(12),e):null}free(t){t.mode==="lane"&&(t.mode="free",t.vel.copy(t.fwd).multiplyScalar(t.v),t.turn=null,t.fare=!1)}push(t,e){if(t.mode==="lane"&&e.length()<2){t.honk=0,this.onHonk(t);return}t.mode==="lane"&&this.free(t);const n=ds.copy(e).addScaledVector(t.up,-e.dot(t.up));t.vel.addScaledVector(n,1/Js[t.model]),t.yawV+=(this.rnd()-.5)*n.length()*.3/Js[t.model]}knock(t,e){t.mode==="lane"&&this.free(t);const n=ds.copy(e).addScaledVector(t.up,-e.dot(t.up));n.lengthSq()<1e-6&&n.crossVectors(t.up,t.fwd),n.normalize(),t.vel.addScaledVector(n,7/Js[t.model]),t.yawV+=(this.rnd()<.5?-1:1)*1.6/Js[t.model],t.glued=120}nearestNode(t){const e=Md.copy(t).normalize();let n=0,i=-2;for(const s of this.P.nodes){const r=s.p.dot(e);r>i&&(i=r,n=s.id)}return n}path(t,e){if(t===e)return[];const n=new Int32Array(this.P.nodes.length).fill(-1);n[t]=t;const i=[t];for(let r=0;r<i.length;r++){const a=i[r];if(a===e)break;for(const[,c]of this.adj[a])n[c]<0&&(n[c]=a,i.push(c))}if(n[e]<0)return[];const s=[];for(let r=e;r!==t;r=n[r])s.push(r);return s.reverse()}distTo=-1;dist=new Float32Array(0);distances(t){if(t===this.distTo)return this.dist;const e=this.P.nodes.length,n=new Float32Array(e).fill(1/0),i=new Uint8Array(e);n[t]=0;for(let s=0;s<e;s++){let r=-1,a=1/0;for(let c=0;c<e;c++)!i[c]&&n[c]<a&&(a=n[c],r=c);if(r<0)break;i[r]=1;for(const[c,l]of this.adj[r]){const h=a+this.P.edges[c].len;h<n[l]&&(n[l]=h)}}return this.distTo=t,this.dist=n,n}sendTo(t,e){const n=this.P.edges[t.e],i=t.dir>0?n.b:n.a;t.route=[i,...this.path(i,e)]}update(t,e,n,i,s){this.clock+=t;const r=e.pos.clone().setLength(pt);if(this.refreshNear(r),this.spawnT-=t,this.spawnT<=0){this.spawnT=.3;const l=this.P.districtAt(r.clone().normalize()).d,h=l==="downtown"?80:l==="midtown"?70:l==="rows"?50:l==="park"?45:28;let d=0;for(const u of this.cars)if(u.on){if(u.mode!=="you"&&u.mode!=="police"&&!u.fare&&u.p.distanceTo(r)>s&&u.glued<=0){u.on=!1;continue}if(u.mode==="police"&&u.p.distanceTo(r)>260){u.on=!1;continue}u.model!=="police"&&d++}const f=d<h*.5;for(let u=0;u<(f?30:2)&&d<h;u++,d++)this.spawn(r,f?12:70,110)}const a=new Map;for(const l of this.cars)if(l.on&&l.mode==="lane"&&!l.turn){const h=`${l.e}:${l.dir}`;(a.get(h)??a.set(h,[]).get(h)).push(l)}for(const l of a.values())l.sort((h,d)=>(h.s-d.s)*h.dir);const c=this.cars.filter(l=>l.on&&l.mode!=="lane");for(const l of this.cars)l.on&&(l.mode==="lane"?this.laneStep(l,t,a,c,e,!!n):(l.mode==="police"?this.chase(l,t,i):l.mode==="free"&&(l.ctl.throttle=0,l.ctl.steer=0,l.ctl.hand=l.vel.length()<3,l.ctl.boost=!1),this.integrate(l,t),this.walls(l)),l.glued=Math.max(0,l.glued-t),(!n||l!==n)&&this.knockYou(l,e,!!n));this.carsHit(),this.draw()}laneStep(t,e,n,i,s,r){t.off+=(t.offTo-t.off)*Math.min(1,e*1.5);let a=t.vmax;if(t.turn){const g=t.turn;if(g.t+=t.v*e/g.len,g.t>=1)t.e=g.e2,t.dir=g.dir2,t.s=t.dir>0?ri-1:this.P.edges[g.e2].len-ri+1,t.turn=null;else{const M=g.t,_=1-M;t.p.copy(g.a).multiplyScalar(_*_).addScaledVector(g.c,2*_*M).addScaledVector(g.b,M*M).setLength(pt),bi.copy(g.c).sub(g.a).multiplyScalar(2*_).addScaledVector(ty.copy(g.b).sub(g.c),2*M),t.up.copy(t.p).normalize(),t.fwd.copy(bi).addScaledVector(t.up,-bi.dot(t.up)).normalize(),t.v+=(Math.min(a,6)-t.v)*Math.min(1,e*1.5),t.vel.copy(t.fwd).multiplyScalar(t.v);return}}const c=this.P.edges[t.e],l=t.dir>0?c.len-ri-t.s:t.s-ri,h=t.dir>0?c.b:c.a,d=this.sig.phase(h,c.fam);if(!(t.fare&&t.model==="taxi")&&(d==="r"||d==="y"&&l>5)&&(a=Math.min(a,Math.max(0,l-.5)*.9)),t.hold>0&&(t.hold-=e,a=0),t.model==="bus"&&t.served!==c.id){const g=this.stops.find(M=>M.e===c.id&&M.dir===t.dir);if(g){const M=(g.s-t.s)*t.dir;M>-.5&&M<18&&(a=Math.min(a,Math.max(0,M)*.7),M<.6&&t.v<.4&&(t.served=c.id,t.hold=t.fare?7:4.5,t.fare&&this.onArrive(t)))}}if(t.model==="taxi"&&t.fare&&!t.route.length){const g=c.len/2,M=(g-t.s)*t.dir;M<20&&(a=Math.min(a,Math.max(0,M)*.6)),M<1&&t.v<.4&&t.hold<=0&&(t.hold=1e9,this.onArrive(t))}const f=n.get(`${t.e}:${t.dir}`),u=f?f[f.indexOf(t)+1]:void 0;if(u){const g=Math.abs(u.s-t.s)-(tn[t.model]+tn[u.model])/2-2.5;t.fare&&t.model==="taxi"&&u.v<1&&g<6?(t.blocked+=e,t.blocked>.8&&(t.offTo=-2.9)):t.off>-1&&(t.blocked=0),t.off>-1.6&&(a=Math.min(a,Math.max(0,g)*.9))}const p=wi.crossVectors(t.up,t.fwd);let m=null;for(const g of i){const M=ds.copy(g.p).sub(t.p),_=M.dot(t.fwd),y=Math.abs(M.dot(p));_>0&&_<18&&y<(Zn[t.model]+Zn[g.model])/2+.3&&(a=Math.min(a,Math.max(0,_-(tn[t.model]+tn[g.model])/2-1.5)*.9),m=g)}for(const g of i)g.mode==="police"&&g.p.distanceTo(t.p)<30&&(a=Math.min(a,3),t.offTo=Math.max(t.offTo,1.4));if(!r){const g=ds.copy(s.pos).sub(t.p),M=g.dot(t.fwd),_=Math.abs(g.dot(p));s.pos.length()-pt<2.5&&M>0&&M<14&&_<Zn[t.model]/2+.6&&(a=Math.min(a,Math.max(0,M-tn[t.model]/2-1.6)*1.2),m=m??t)}m&&t.v<.5&&t.hold<=0?(t.stopped+=e,t.stopped>.8&&t.honk<=0&&(this.onHonk(t),t.honk=2.5+this.rnd()*2),m!==t&&t.stopped>2.5&&m.vel.length()<1&&(t.offTo=-2.7)):m||(t.stopped=0,t.offTo<0&&(t.offTo=0)),t.honk-=e;const x=a<t.v?9:2.6;t.v+=ze.clamp(a-t.v,-x*e,x*e),t.s+=t.dir*t.v*e,(t.dir>0?c.len-ri-t.s:t.s-ri)<=0?this.turnAt(t,c,h):this.place(t),t.vel.copy(t.fwd).multiplyScalar(t.v)}turnAt(t,e,n){const i=this.P.nodes[n];t.route.length&&t.route[0]===n&&t.route.shift();let s=-1;if(t.route.length){const f=t.route[0],u=this.adj[n].find(([,p])=>p===f);u&&(s=u[0])}if(s<0){const f=i.edges.filter(u=>u!==e.id);s=f.length?f[Math.floor(this.rnd()*f.length)]:e.id}const r=this.P.edges[s],a=r.a===n?1:-1,c=this.lane(e,t.dir>0?e.len-ri:ri,t.dir,t.off,new R,bi).clone(),l=this.lane(r,a>0?ri-1:r.len-ri+1,a,0,new R,bi).clone(),h=i.p.clone().multiplyScalar(pt),d=c.clone().add(l).multiplyScalar(.5).lerp(h,.45);t.turn={a:c,c:d,b:l,t:0,len:c.distanceTo(d)+d.distanceTo(l),e2:r.id,dir2:a},t.off=0,t.offTo=0}place(t){const e=this.P.edges[t.e];this.lane(e,t.s,t.dir,t.off,t.p,t.fwd),t.up.copy(t.p).normalize()}integrate(t,e){const n=t.up,i=KM[t.model],s=t.ctl,r=wi.crossVectors(n,t.fwd).normalize();let a=t.vel.dot(t.fwd),c=t.vel.dot(r);const l=t.glued>0,h=l?0:s.throttle;h>0?a+=(a<-.5?16:i.acc*(s.boost?1.6:1)*h)*e:h<0?a+=(a>.5?-16:-5*-h)*e:a-=Math.sign(a)*Math.min(Math.abs(a),(.8+Math.abs(a)*.08)*e),(s.hand||l)&&(a-=Math.sign(a)*Math.min(Math.abs(a),7*e)),a=ze.clamp(a,-8,i.vmax*(s.boost?1.35:1)),c*=Math.exp(-(s.hand?1.4:l?3:8)*e);const d=l?0:s.steer*i.turn*ze.clamp(a/5,-1,1)*(1-.45*Math.min(1,Math.abs(a)/32));t.yawV*=Math.exp(-2.5*e),t.fwd.applyAxisAngle(n,(d+t.yawV)*e),r.crossVectors(n,t.fwd).normalize(),t.vel.copy(t.fwd).multiplyScalar(a).addScaledVector(r,c),t.p.addScaledVector(t.vel,e).setLength(pt),t.up.copy(t.p).normalize(),t.fwd.addScaledVector(t.up,-t.fwd.dot(t.up)).normalize(),t.vel.addScaledVector(t.up,-t.vel.dot(t.up)),t.v=Math.abs(a)}walls(t){const e=tn[t.model],n=Zn[t.model],i=n/2+.05,s=t.model==="bus"?3:2;let r=0;for(let a=0;a<s;a++){const c=-(e/2-i)+a*(e-2*i)/(s-1),l=Uo.copy(t.p).addScaledVector(t.fwd,c),h=this.P.near(l,40,wd);for(const d of h){const f=this.P.buildings[d],u=this.P.local(f,l,yd),p=u.y-f.lift,m=f.tiers[0];if(Math.abs(u.x)>m.w/2+4||Math.abs(u.z)>m.d/2+6)continue;const x=this.B.map.get(d),g=(M,_,y,b)=>{const T=ze.clamp(u.x,M,y),A=ze.clamp(u.z,_,b);let v=u.x-T,w=u.z-A,S=Math.hypot(v,w);if(S>=i)return;if(S<1e-5){const U=[u.x-M,y-u.x,u.z-_,b-u.z],O=U.indexOf(Math.min(...U));v=O===0?-1:O===1?1:0,w=O===2?-1:O===3?1:0,S=0;const F=U[O]+i;u.x+=v*F,u.z+=w*F,this.shove(t,f.X,f.Z,v,w,F),r=Math.max(r,this.bounce(t,f.X,f.Z,v,w));return}v/=S,w/=S;const L=i-S;u.x+=v*L,u.z+=w*L,this.shove(t,f.X,f.Z,v,w,L),r=Math.max(r,this.bounce(t,f.X,f.Z,v,w))};x?x.forBoxes(p-.5,p+1.6,(M,_)=>{M[_+4]>p+.35&&M[_+1]<p+1.3&&g(M[_],M[_+2],M[_+3],M[_+5])}):p<3&&g(-m.w/2,-m.d/2,m.w/2,m.d/2)}}r>4&&this.onCrash(t,null,r)}shove(t,e,n,i,s,r){t.p.addScaledVector(e,i*r).addScaledVector(n,s*r).setLength(pt)}bounce(t,e,n,i,s){const r=Sd.set(0,0,0).addScaledVector(e,i).addScaledVector(n,s),a=t.vel.dot(r);return a>=0?0:(t.vel.addScaledVector(r,-a*1.25),t.vel.multiplyScalar(.8),-a)}carsHit(){const t=this.cars.filter(e=>e.on);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const i=t[e],s=t[n];if(i.p.distanceTo(s.p)>(tn[i.model]+tn[s.model])/2+1||i.mode==="lane"&&s.mode==="lane"||i.mode==="police"&&s.mode==="lane"||s.mode==="police"&&i.mode==="lane")continue;let r=1/0;const a=new R,c=new R,l=Zn[i.model]/2,h=Zn[s.model]/2;for(const g of[-1,0,1])for(const M of[-1,0,1]){Uo.copy(i.p).addScaledVector(i.fwd,g*(tn[i.model]/2-l)),Qr.copy(s.p).addScaledVector(s.fwd,M*(tn[s.model]/2-h));const _=Uo.distanceTo(Qr);_<r&&(r=_,a.copy(Uo),c.copy(Qr))}if(r>=l+h)continue;const d=Sd.subVectors(a,c);d.addScaledVector(i.up,-d.dot(i.up)),d.lengthSq()<1e-8&&d.crossVectors(i.up,i.fwd),d.normalize();const f=ds.subVectors(i.vel,s.vel).dot(d);i.mode==="lane"&&-f>2&&this.free(i),s.mode==="lane"&&-f>2&&this.free(s);const u=i.mode==="lane"?1/0:Js[i.model],p=s.mode==="lane"?1/0:Js[s.model];if(u===1/0&&p===1/0)continue;const m=l+h-r,x=u===1/0?0:p===1/0?1:p/(u+p);if(i.p.addScaledVector(d,m*x).setLength(pt),s.p.addScaledVector(d,-m*(1-x)).setLength(pt),f<0){const g=(u===1/0?0:1/u)+(p===1/0?0:1/p),M=-1.35*f/g;u!==1/0&&(i.vel.addScaledVector(d,M/u),i.yawV+=(this.rnd()-.5)*M*.25/u),p!==1/0&&(s.vel.addScaledVector(d,-M/p),s.yawV+=(this.rnd()-.5)*M*.25/p),-f>3&&this.onCrash(i,s,-f)}}}knockYou(t,e,n){if(n||t.v<2.5||t.mode==="police")return;const i=e.pos;if(t.p.distanceTo(i)>tn[t.model]/2+.5)return;const s=ds.copy(i).sub(t.p);if(Math.abs(s.dot(t.fwd))<tn[t.model]/2+.3&&Math.abs(s.dot(wi.crossVectors(t.fwd,t.up)))<Zn[t.model]/2+.3&&i.length()-pt<ha[t.model]){const r=t.mode==="lane"?t.v:t.vel.length();e.vel.copy(t.vel).normalize().multiplyScalar(r*1.4).addScaledVector(t.up,4+r*.35),e.pos.addScaledVector(t.up,.3),t.mode==="lane"?t.v*=.3:t.vel.multiplyScalar(.6),this.onHit(t)}}chase(t,e,n){const i=t.p.distanceTo(n);if(t.wayT-=e,t.wayT<=0&&(t.wayT=.4,t.sees=i<45&&this.clear(t.p,n),!t.sees)){const d=this.distances(this.nearestNode(n));let f=-1,u=1/0;const p=new Set,m=this.P.edges[this.edgeAt(t.p)];p.add(m.a),p.add(m.b);for(const x of[m.a,m.b])if(Xl.copy(this.P.nodes[x].p).multiplyScalar(pt).distanceTo(t.p)<13)for(const[,g]of this.adj[x])p.add(g);for(const x of p){const g=this.P.nodes[x],M=Xl.copy(g.p).multiplyScalar(pt),_=M.distanceTo(t.p);if(_<7||t.way.includes(-1-g.id))continue;const y=bd.copy(M).sub(t.p).normalize().dot(t.fwd),b=_+d[g.id]+(y<-.2?60:0);b<u&&(u=b,f=g.id)}f>=0&&(t.way=[f,...t.way.filter(x=>x<0).slice(0,2)])}let s=n;!t.sees&&t.way.length&&t.way[0]>=0&&(s=Xl.copy(this.P.nodes[t.way[0]].p).multiplyScalar(pt),s.distanceTo(t.p)<8&&(t.way=[-1-t.way[0],...t.way.slice(1).filter(d=>d<0).slice(0,2)],t.wayT=0));const r=bd.copy(s).sub(t.p);r.addScaledVector(t.up,-r.dot(t.up)),r.length(),r.normalize();const a=wi.crossVectors(t.up,t.fwd),c=Math.atan2(r.dot(a),r.dot(t.fwd));let l=t.sees?i<12?Math.max(0,(i-5.5)*1.6):22:18;if(!t.sees&&Math.abs(c)>.8&&(l=Math.min(l,8)),t.back>0){t.back-=e,t.ctl.throttle=-1,t.ctl.steer=-Math.sign(c)||1,t.ctl.hand=!1,t.ctl.boost=!1;return}const h=t.vel.dot(t.fwd);l>2&&h<1?(t.stuck+=e,t.stuck>1.6&&(t.stuck=0,t.back=1.1)):t.stuck=0,t.ctl.steer=ze.clamp(c*2.2,-1,1),t.ctl.throttle=h<l?1:l<1?-.6:0,t.ctl.hand=!1,t.ctl.boost=t.sees&&i>20}edgeAt(t){const e=Md.copy(t).normalize();let n=0,i=1/0;for(const s of this.nearEdges){const r=this.P.edges[s],a=this.P.nodes[r.a].p,c=this.P.nodes[r.b].p,l=Qr.copy(a).add(c).normalize();if(e.dot(l)<Math.cos(r.len/pt/2+8/pt))continue;const h=Math.abs(e.dot(r.n));h<i&&(i=h,n=s)}return n}clear(t,e){const n=Math.ceil(t.distanceTo(e)/3);for(let i=1;i<n;i++){const s=Uo.copy(t).lerp(e,i/n).setLength(pt+1);for(const r of this.P.near(s,30,wd)){const a=this.P.buildings[r],c=this.P.local(a,s,yd),l=a.tiers[0];if(Math.abs(c.x)<l.w/2&&Math.abs(c.z)<l.d/2)return!1}}return!0}m=new Kt;bas=new Kt;draw(){const t={sedan:0,taxi:0,van:0,bus:0,police:0};let e=0,n=0;const i=Math.floor(this.clock*5)%2,s=new Lt(3,.2,.15),r=new Lt(.2,.5,3.2),a=new Lt(.25,.25,.28);for(const c of this.cars){if(!c.on)continue;wi.crossVectors(c.up,c.fwd).normalize(),this.bas.makeBasis(wi,c.up,c.fwd).setPosition(c.p);const l=this.meshes[c.model],h=t[c.model]++;if(l.body.setMatrixAt(h,this.bas),l.body.setColorAt(h,c.color),l.det.setMatrixAt(h,this.bas),l.lights.setMatrixAt(h,this.bas),c.glued<=0&&this.beams.setMatrixAt(e++,this.bas),c.model==="police"&&n<16){const d=c.mode==="police";this.bar[0].setMatrixAt(n,this.bas),this.bar[1].setMatrixAt(n,this.bas),this.bar[0].setColorAt(n,d?i?s:r:a),this.bar[1].setColorAt(n,d?i?r:s:a),n++}}for(const c of _d){const l=this.meshes[c];for(const h of[l.body,l.det,l.lights])h.count=t[c],h.instanceMatrix.needsUpdate=!0;l.body.instanceColor&&(l.body.instanceColor.needsUpdate=!0)}for(const c of this.bar)c.count=n,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0);this.beams.count=e,this.beams.instanceMatrix.needsUpdate=!0}makeShelters(){const t=[],e=(f,u)=>{const p=f.toNonIndexed();p.deleteAttribute("uv");const m=new Lt(u),x=new Float32Array(p.attributes.position.count*3);for(let g=0;g<x.length;g+=3)x[g]=m.r,x[g+1]=m.g,x[g+2]=m.b;return p.setAttribute("color",new Ue(x,3)),p};t.push(e(new ae(3.2,.08,1.4).translate(0,2.4,.5),"#3a4a52")),t.push(e(new ae(3.2,1.9,.05).translate(0,1.35,1.15),"#9cc4d4"));for(const f of[-1.55,1.55])t.push(e(new ae(.08,2.4,.08).translate(f,1.2,1.15),"#3a4a52"));t.push(e(new ae(2.4,.08,.4).translate(0,.45,.85),"#7a5636")),t.push(e(new Ye(.04,.04,2.9,6).translate(-2.1,1.45,-.2),"#3a4a52")),t.push(e(new ae(.06,.5,.5).translate(-2.1,2.7,-.2),"#2d6cb5"));const n=Object.keys(t[0].attributes);let i=0;for(const f of t)i+=f.attributes.position.count;const s=new Ce;for(const f of n){const u=t[0].attributes[f].itemSize,p=new Float32Array(i*u);let m=0;for(const x of t)p.set(x.attributes[f].array,m),m+=x.attributes[f].array.length;s.setAttribute(f,new Ue(p,u))}const r=new me(s,De(new ye({vertexColors:!0})),this.stops.length),a=new R,c=new R,l=new R,h=new R,d=new R;this.stops.forEach((f,u)=>{const p=this.P.edges[f.e];this.lane(p,f.s+f.dir*3,f.dir,ts-Jr+.2,a,c),d.copy(a).normalize(),h.crossVectors(c,d).normalize(),l.crossVectors(d,h).normalize(),this.m.makeBasis(l,d,h).setPosition(a),r.setMatrixAt(u,this.m)}),r.castShadow=!0,r.receiveShadow=!0,r.computeBoundingSphere(),this.group.add(r)}shelterTop(t){const e=this.stops[t],n=this.P.edges[e.e],i=this.lane(n,e.s+e.dir*3,e.dir,ts-Jr+.2+.5,new R,new R);return i.clone().addScaledVector(i.clone().normalize(),2.5)}hitTest(t,e,n=null){let i=null,s=1/0;const r=bi.subVectors(e,t),a=r.length();if(a<1e-6)return null;for(const c of this.cars){if(!c.on||c===n||c.p.distanceTo(t)>a+8)continue;wi.crossVectors(c.up,c.fwd).normalize();const l=ds.subVectors(t,c.p),h=[l.dot(wi),l.dot(c.up),l.dot(c.fwd)],d=[r.dot(wi),r.dot(c.up),r.dot(c.fwd)],f=[-Zn[c.model]/2,0,-tn[c.model]/2],u=[Zn[c.model]/2,ha[c.model],tn[c.model]/2];let p=0,m=1,x=!1;for(let g=0;g<3;g++){if(Math.abs(d[g])<1e-9){if(h[g]<f[g]||h[g]>u[g]){x=!0;break}continue}let M=(f[g]-h[g])/d[g],_=(u[g]-h[g])/d[g];if(M>_){const y=M;M=_,_=y}if(p=Math.max(p,M),m=Math.min(m,_),p>m){x=!0;break}}!x&&p<s&&(s=p,i=c)}return i?{c:i,t:s}:null}nearest(t,e,n){let i=null,s=e;for(const r of this.cars){if(!r.on||!n(r))continue;const a=r.p.distanceTo(t)-tn[r.model]/2;a<s&&(s=a,i=r)}return i}count(){return this.cars.filter(t=>t.on).length}}const jM=new R,bi=new R,ds=new R,wi=new R,ty=new R,Md=new R,Uo=new R,Qr=new R,yd=new R,Sd=new R,Xl=new R,bd=new R,wd=[];function ey(o){const t=tn[o],e=Zn[o],n=ha[o],i=[],s=[],r=[],a=(d,f)=>{const u=d.toNonIndexed();u.deleteAttribute("uv");const p=new Lt(f),m=new Float32Array(u.attributes.position.count*3);for(let x=0;x<m.length;x+=3)m[x]=p.r,m[x+1]=p.g,m[x+2]=p.b;return u.setAttribute("color",new Ue(m,3)),u},c=d=>{const f=d.toNonIndexed();return f.deleteAttribute("uv"),f},l=o==="bus"?.5:.36;if(o==="bus"||o==="van")i.push(c(new ae(e,n-l*.9,t).translate(0,l*.9+(n-l*.9)/2,0))),s.push(a(new ae(e+.02,n*.3,t*(o==="bus"?.9:.5)).translate(0,n*.68,o==="bus"?0:t*.18),"#20262e")),o==="bus"&&(s.push(a(new Vn(e*.86,n*.36).translate(0,n*.66,t/2+.02),"#20262e")),s.push(a(new Vn(1.1,n*.72).rotateY(-Math.PI/2).translate(-e/2-.02,n*.42,t/2-1.4),"#1a2026")));else if(i.push(c(new ae(e,.62,t).translate(0,l+.31-.05,0))),i.push(c(new ae(e*.86,.5,t*.5).translate(0,l+.57+.25,-t*.04))),s.push(a(new ae(e*.88,.4,t*.46).translate(0,l+.57+.22,-t*.04),"#1e252d")),o==="taxi"&&s.push(a(new ae(.5,.16,.22).translate(0,l+1.12,-t*.05),"#f6f2dc")),o==="police"){for(const d of[-1,1])s.push(a(new ae(.03,.5,t*.42).translate(d*(e/2+.005),l+.33,0),"#1c2a4a")),s.push(a(new ae(.03,.08,t*.94).translate(d*(e/2+.01),l+.6,0),"#2a5bd0"));s.push(a(new ae(1.4,.08,.34).translate(0,n+.02,-.15),"#202226"))}for(const[d,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.push(a(new Ye(l,l,.26,12).rotateZ(Math.PI/2).translate(d*(e/2-.1),l,f*(t/2-(o==="bus"?1.6:.85))),"#17181a"));s.push(a(new ae(e*.96,.16,.08).translate(0,l+.12,t/2+.02),"#3a3d40")),s.push(a(new ae(e*.96,.16,.08).translate(0,l+.12,-t/2-.02),"#3a3d40"));for(const d of[-1,1])r.push(a(new ae(.34,.14,.05).translate(d*(e/2-.3),l+.4,t/2+.02),"#fff4d6")),r.push(a(new ae(.3,.14,.05).translate(d*(e/2-.28),l+.42,-t/2-.02),"#d12a20"));const h=d=>{const f=Object.keys(d[0].attributes);let u=0;for(const m of d)u+=m.attributes.position.count;const p=new Ce;for(const m of f){const x=d[0].attributes[m].itemSize,g=new Float32Array(u*x);let M=0;for(const _ of d)g.set(_.attributes[m].array,M),M+=_.attributes[m].array.length;p.setAttribute(m,new Ue(g,x))}return p};return{body:h(i),det:h(s),lights:h(r)}}class ny{constructor(t,e){this.T=t,this.player=e;const n=s=>new ye({color:s}),i=(s,r,a,c,l,h,d)=>{const f=new ie(new ae(s,r,a),n(d));f.position.set(c,l,h),this.cabin.add(f)};i(1.7,.3,.5,0,.98,1,"#2a2a2e"),i(.55,.5,.15,.42,.8,.25,"#3c3a40"),i(.55,.5,.15,-.42,.8,.25,"#3c3a40"),i(.3,.2,.12,-.42,1.12,.27,"#3c3a40"),i(1.7,.07,1.9,0,1.47,-.2,"#4a4648");for(const s of[-.82,.82])i(.07,.5,.08,s,1.22,1.1,"#202024"),i(.07,.5,.08,s,1.22,-1.05,"#202024");i(1.6,.06,.06,0,1.45,1.12,"#202024"),i(.55,.06,.06,0,1.05,.4,"#151515"),this.cabin.visible=!1}car=null;kind=null;yaw=0;pitch=.22;camPos=new R;camSet=!1;wantOff=!1;blocked=()=>!1;cabin=new Ge;get on(){return!!this.car}enter(t,e){this.car=t,this.kind=e,this.wantOff=!1,this.yaw=0,this.pitch=e==="drive"?.22:0,this.camSet=!1,this.player.vehicle=!0,this.player.mdx=0,this.player.mdy=0,e==="drive"?(t.mode==="lane"||t.mode==="free"||t.mode==="police")&&(this.T.free(t),t.mode="you"):(t.fare=!0,t.hold=Math.max(t.hold,e==="bus"?3:1e9)),this.player.vel.set(0,0,0)}exit(){const t=this.car;if(!t)return;const e=new R().crossVectors(t.up,t.fwd).normalize(),n=this.kind==="drive"?[1,-1]:[-1,1];let i=t.p.clone();for(const s of n){const r=t.p.clone().addScaledVector(e,s*(Zn[t.model]/2+.9)).addScaledVector(t.fwd,this.kind==="bus"?tn.bus/2-1.4:0).setLength(pt);if(!this.blocked(r.clone().addScaledVector(t.up,1))){i=r;break}}this.player.place(i,i.clone().normalize(),t.fwd),this.player.vel.copy(t.vel).multiplyScalar(this.kind==="drive"?.3:0),this.kind==="drive"?(t.mode="free",t.ctl.throttle=0,t.ctl.steer=0,t.ctl.hand=!0):(t.fare=!1,t.hold=2.5,t.route=[]),this.car=null,this.kind=null,this.wantOff=!1,this.player.vehicle=!1}update(t){const e=this.car;if(!e)return;const n=this.player.keys;if(this.yaw-=this.player.mdx*.0035,this.pitch=ze.clamp(this.pitch+this.player.mdy*.0025,this.kind==="drive"?-.1:-1,this.kind==="drive"?1.1:1),this.player.mdx=0,this.player.mdy=0,this.kind==="drive"&&(e.ctl.throttle=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),e.ctl.steer=(n.has("KeyA")||n.has("ArrowLeft")?1:0)-(n.has("KeyD")||n.has("ArrowRight")?1:0),e.ctl.boost=n.has("ShiftLeft")||n.has("ShiftRight"),e.ctl.hand=n.has("Space"),e.v>4&&(this.yaw*=Math.exp(-t*.8))),this.player.pos.copy(e.p),this.player.vel.copy(e.vel),this.wantOff&&e.v<.4&&this.exit(),this.car&&this.kind==="taxi"){const i=this.car,s=Ed.crossVectors(i.up,i.fwd).normalize();this.cabin.matrixAutoUpdate=!1,this.cabin.matrix.makeBasis(s,i.up,i.fwd).setPosition(i.p),this.cabin.matrixWorldNeedsUpdate=!0,this.cabin.visible=!0}else this.cabin.visible=!1}camera(t,e){const n=this.car,i=n.up,s=Ed.crossVectors(i,n.fwd).normalize();if(this.kind==="drive"){const r=jr.copy(n.p).addScaledVector(i,1.4),a=iy.copy(n.fwd).negate().applyAxisAngle(i,this.yaw),c=7.2+(n.model==="van"?1:0),l=sy.copy(r).addScaledVector(a,c*Math.cos(this.pitch)).addScaledVector(i,c*Math.sin(this.pitch)+.6),h=30;let d=1;for(let f=1;f<=h;f++){const u=ry.copy(r).lerp(l,f/h);if(this.blocked(u.clone())){d=(f-1)/h;break}}d<1&&(d<.4?l.copy(r).addScaledVector(i,4.2).addScaledVector(n.fwd,-1.8):l.copy(r).lerp(oy.copy(l),d)),this.camSet||(this.camPos.copy(l),this.camSet=!0),this.camPos.lerp(l,1-Math.exp(-e*9)),t.position.copy(this.camPos),t.up.copy(i),t.lookAt(jr.copy(n.p).addScaledVector(i,1.2).addScaledVector(n.fwd,3))}else{const r=this.kind==="taxi"?jr.copy(n.p).addScaledVector(i,1.22).addScaledVector(n.fwd,-.75).addScaledVector(s,-.42):jr.copy(n.p).addScaledVector(i,1.85).addScaledVector(n.fwd,tn.bus/2-3.4).addScaledVector(s,-.55);t.position.copy(r);const a=new Kt().makeBasis(s.clone().negate(),i,n.fwd.clone().negate());t.quaternion.setFromRotationMatrix(a).multiply(cy.setFromAxisAngle(ay.set(0,1,0),this.yaw)).multiply(hy.setFromAxisAngle(ly.set(1,0,0),-this.pitch)),t.up.copy(i)}}aim(t){const e=new R(0,0,-1).applyQuaternion(t.quaternion),n=t.position.clone();return this.kind==="drive"&&n.copy(this.car.p).addScaledVector(this.car.up,2).addScaledVector(e,2.6),{from:n,dir:e}}}const Ed=new R,jr=new R,iy=new R,sy=new R,oy=new R,ry=new R,ay=new R,ly=new R,cy=new we,hy=new we,fy=3;class dy{constructor(t,e){this.T=t,this.C=e}heat=0;unseen=0;bust=0;spawnT=0;onSay=()=>{};onBusted=()=>{};onLost=()=>{};get level(){return Math.min(5,Math.floor(this.heat))}add(t){const e=this.level;this.heat=Math.min(5.5,this.heat+t),this.unseen=0,this.level>=1&&e===0?this.onSay("Sirens! The police are coming."):this.level>e&&this.onSay(this.level>=4?"Every police car on the planet is after you.":"More police!")}cars(){return this.T.cars.filter(t=>t.on&&t.mode==="police")}update(t,e,n,i){const s=e.clone().setLength(pt),r=this.cars();if(this.level>=1){this.spawnT-=t;const h=Math.min(4,this.level);r.length<h&&this.spawnT<=0&&(this.T.spawnPolice(s),this.spawnT=3.5),this.C.copTarget=i?s:n?n.p:e}else this.C.copTarget=null;let a=!1;for(const h of r)(h.sees||h.p.distanceTo(s)<22)&&(a=!0);this.C.copsAt(s,18)>0&&(a=!0),this.unseen=a?0:this.unseen+t,this.heat>0&&this.unseen>12&&(this.heat=Math.max(0,this.heat-t*.12),this.heat<.35&&this.giveUp());for(const h of r){const d=h.p.distanceTo(n?n.p:s);h.out<2&&d<11&&h.vel.length()<3&&(!n||n.vel.length()<4)&&(h.out++,this.C.cop(h),h.out<2&&Math.random()<.6&&(h.out++,this.C.cop(h)))}const c=n?3:1.3;(i?0:this.C.copsAt(n?n.p:s,c))>0&&this.level>=1?(this.bust+=t,this.bust>=fy&&(this.bust=0,this.onBusted())):this.bust=Math.max(0,this.bust-t*1.5)}giveUp(){this.heat=0,this.bust=0;for(const t of this.cars())t.mode="free",t.ctl.throttle=0,t.ctl.steer=0;this.C.copTarget=null,this.onLost()}reset(){this.heat=0,this.bust=0,this.unseen=0;for(const t of this.T.cars)t.on&&t.model==="police"&&(t.on=!1);this.C.clearCops(!0),this.C.copTarget=null}}const Td=["First time?","They took my shoelaces too.","I only jaywalked.","The food here is goo. Oh — that's yours.","Small world, isn't it?"];class uy{scene=new sh;cam=new bn(60,1,.05,100);t=0;line="";mate;constructor(){const t=[],e=d=>new Lt(d),n=(d,f,u,p,m,x,g)=>t.push({x0:d,y0:f,z0:u,x1:p,y1:m,z1:x,c:g,k:0,ref:0,out:0}),i=e("#8d8f88"),s=e("#5d5f5a");n(-2,-.2,-2.5,2,0,2,s),n(-2.2,0,-2.7,2.2,3,-2.5,i),n(-2.2,0,-2.5,-2,3,2,i),n(2,0,-2.5,2.2,3,2,i),n(-2.2,3,-2.7,2.2,3.2,2,e("#7b7d77"));for(let d=-1.9;d<=1.9;d+=.22)n(d-.025,0,1.95,d+.025,3,2,e("#3a3d40"));n(-2,1.4,1.94,2,1.48,2.01,e("#3a3d40")),n(-1.95,.45,-2.5,1.2,.52,-1.9,e("#6a4a32")),n(-1.95,0,-2.45,-1.85,.45,-1.95,e("#3a3d40")),n(1.1,0,-2.45,1.2,.45,-1.95,e("#3a3d40")),n(1.4,0,-2.3,1.8,.45,-1.9,e("#9aa0a6"));for(let d=-.45;d<=.45;d+=.15)n(d-.02,2.1,-2.52,d+.02,2.7,-2.48,e("#2a2c30"));const r=Ii(t),a=new ye({vertexColors:!0});this.scene.add(new ie(r,a));const c=new ie(new Vn(1,.65),new wn({color:"#16224a"}));c.position.set(0,2.4,-2.49),this.scene.add(c),this.scene.add(new k0(8949928,.55));const l=new N0(16769712,9,9,1.6);l.position.set(0,2.8,0),this.scene.add(l);const h=new ie(new jn(.07,10,8),new wn({color:"#fff2cc"}));h.position.copy(l.position),this.scene.add(h),this.scene.background=new Lt("#000"),this.mate=new Ge,this.scene.add(this.mate)}start(){this.t=0,this.mate.clear();const t=Nu(),e=Vc(t),n=new ie(ca(e,2,.42),new ye({vertexColors:!0}));n.scale.setScalar(.62),n.position.set(-1,.52+.31,-2),n.rotation.y=.5;const[i,s,r]=mh(t),a=new ye({color:new Lt().setRGB(i/255,s/255,r/255,an)});for(const c of[-1,1]){const l=new ie(new ae(.09,.42,.09).translate(0,-.21,0),a);l.position.set(-1+c*.12,.54,-2),l.rotation.x=-Math.PI/2*.95,l.rotation.y=.5,this.mate.add(l)}this.mate.add(n),this.line=Td[Math.floor(Math.random()*Td.length)]}update(t,e){this.t+=t;const n=Math.min(1,this.t/6);return this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix(),this.cam.position.set(.9-n*.5,1.55,1.4-n*.3),this.cam.lookAt(-.6,1,-2),e.render(this.scene,this.cam),this.t>6.5}}const py=o=>Math.max(2.6,1.4+o.split(/\s+/).length/2.6);class Ad{el;svg;path;text=null;until=0;who=null;anchor=null;w=0;h=0;dx=0;dy=0;set=!1;constructor(){this.el=document.createElement("div"),this.el.className="bub",document.body.append(this.el),this.svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.svg.setAttribute("class","bub-string"),this.path=document.createElementNS("http://www.w3.org/2000/svg","path"),this.svg.append(this.path),document.body.append(this.svg)}say(t,e,n){this.who=t,this.text=e,this.until=n+py(e),this.el.textContent=e,this.el.style.width="",this.el.classList.remove("on"),this.el.offsetWidth,this.w=Math.min(220,this.el.offsetWidth+1),this.h=this.el.offsetHeight,this.el.style.width=`${this.w}px`,this.el.classList.add("on"),this.anchor=null,this.set=!1}end(){this.text=null,this.who=null,this.el.classList.remove("on"),this.svg.classList.remove("on")}place(t,e){if(!this.text)return;const n=innerWidth,i=innerHeight,s=!!t&&!t.behind&&t.x>0&&t.x<n&&t.y>0&&t.y<i;if(!this.anchor)if(s){const M=t.x<n/2?1:-1;this.anchor={x:t.x+M*(this.w/2+22),y:t.y-8}}else{const M=t&&(t.behind?-(t.x-n/2):t.x-n/2)<0?-1:1;this.anchor={x:n/2+M*n*.28,y:i*.7}}const r=Math.max(this.w/2+10,Math.min(n-this.w/2-10,this.anchor.x)),a=Math.max(this.h+12,Math.min(i-16,this.anchor.y));if(this.set?(this.dx+=(r-this.dx)*.2,this.dy+=(a-this.dy)*.2):(this.dx=r,this.dy=a,this.set=!0),this.el.style.left=`${this.dx-this.w/2}px`,this.el.style.top=`${this.dy-this.h}px`,!t){this.svg.classList.remove("on");return}let c=t.x,l=t.y+10;if(!s){let M=c-n/2,_=l-i/2;t.behind&&(M=-M,_=-_);const y=Math.min(Math.abs((n/2+60)/(M||1e-6)),Math.abs((i/2+60)/(_||1e-6)));c=n/2+M*y,l=i/2+_*y}const h=ze.clamp(c,this.dx-this.w/2+10,this.dx+this.w/2-10),d=this.dy-2,f=Math.hypot(c-h,l-d);if(f<14){this.svg.classList.remove("on");return}const u=Math.sin(e*1.4)*.08,p=-(l-d)/f,m=(c-h)/f,x=(h+c)/2+p*f*(.12+u),g=(d+l)/2+m*f*(.12+u)+12;this.path.setAttribute("d",`M${h.toFixed(1)},${d.toFixed(1)} Q${x.toFixed(1)},${g.toFixed(1)} ${c.toFixed(1)},${l.toFixed(1)}`),this.svg.classList.add("on")}}class my{list=[new Ad,new Ad];v=new R;say(t,e,n,i=!1){let s=this.list.find(r=>r.who===t)??this.list.find(r=>!r.text);return!s&&i&&(s=this.list.reduce((r,a)=>r.until<a.until?r:a)),s?(s.say(t,e,n),!0):!1}busy(){return this.list.filter(t=>t.text).length}speaking(t){return this.list.some(e=>e.who===t&&e.text)}update(t,e,n,i=!1){for(const s of this.list){if(!s.text)continue;if(t>s.until||i){s.end();continue}const r=n(s.who);if(!r){s.place(null,t);continue}this.v.copy(r).project(e);const a=this.v.z>1;s.place({x:(this.v.x*.5+.5)*innerWidth,y:(-this.v.y*.5+.5)*innerHeight,behind:a},t)}}clear(){for(const t of this.list)t.end()}}class gy{ctx;master;el;noise;hum;humF;wind;room;muted=!1;start(){if(this.ctx){this.ctx.resume(),this.el?.play().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createMediaStreamDestination(),i=e.createGain();i.gain.value=this.muted?0:.8,i.connect(n),this.master=i;const s=new Audio;s.srcObject=n.stream,s.play().catch(()=>{}),this.el=s;const r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=r.getChannelData(0);let c=0;for(let g=0;g<a.length;g++)c=.97*c+.03*(Math.random()*2-1),a[g]=c*6;this.noise=r;const l=e.createBuffer(2,e.sampleRate*1.4,e.sampleRate);for(let g=0;g<2;g++){const M=l.getChannelData(g);for(let _=0;_<M.length;_++)M[_]=(Math.random()*2-1)*Math.pow(1-_/M.length,3)*.5}this.room=e.createConvolver(),this.room.buffer=l;const h=e.createGain();h.gain.value=.25,this.room.connect(h),h.connect(i);const d=e.createBufferSource();d.buffer=r,d.loop=!0;const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=380;const u=e.createGain();u.gain.value=0,d.connect(f),f.connect(u),u.connect(i),d.start(),this.hum=u,this.humF=f;const p=e.createBufferSource();p.buffer=r,p.loop=!0,p.playbackRate.value=.6;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=600,m.Q.value=.7;const x=e.createGain();x.gain.value=0,p.connect(m),m.connect(x),x.connect(i),p.start(),this.wind=x}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.05)}ambience(t,e){if(!this.ctx||!this.hum||!this.wind||!this.humF)return;const n=this.ctx.currentTime;this.hum.gain.setTargetAtTime(.05+.22*t,n,.4),this.humF.frequency.setTargetAtTime(220+380*t,n,.4),this.wind.gain.setTargetAtTime(.18*e,n,.6)}env(t,e,n,i,s,r){t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(i,e+n),t.gain.setValueAtTime(i,e+n+s),t.gain.exponentialRampToValueAtTime(1e-4,e+n+s+r)}honk(t,e=1){const n=this.ctx;if(!n||!this.master||t<=.02)return;const i=n.currentTime,s=n.createGain();s.connect(this.master),this.room&&s.connect(this.room);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=2200,r.connect(s);for(const c of[370*e,466*e]){const l=n.createOscillator();l.type="square",l.frequency.value=c,l.connect(r),l.start(i),l.stop(i+.9)}const a=Math.random()<.4;this.env(s,i,.01,.07*t,a?.12:.35,.08),a&&(s.gain.setValueAtTime(1e-4,i+.25),s.gain.linearRampToValueAtTime(.07*t,i+.3),s.gain.setValueAtTime(.07*t,i+.62),s.gain.exponentialRampToValueAtTime(1e-4,i+.72))}pop(){const t=this.ctx;if(!t||!this.master)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(110,e+.14);const i=t.createGain();this.env(i,e,.004,.32,.02,.13),n.connect(i),i.connect(this.master),n.start(e),n.stop(e+.25)}splat(t){const e=this.ctx;if(!e||!this.master||!this.noise||t<=.02)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise,i.playbackRate.value=.7+Math.random()*.3;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(900,n),s.frequency.exponentialRampToValueAtTime(220,n+.18),s.Q.value=1.4;const r=e.createGain();this.env(r,n,.003,.5*t,.03,.18),i.connect(s),s.connect(r),r.connect(this.master),i.start(n,Math.random()),i.stop(n+.3)}thump(t){const e=this.ctx;if(!e||!this.master||!this.noise)return;const n=e.currentTime,i=Math.min(1,t/40),s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(90,n),s.frequency.exponentialRampToValueAtTime(38,n+.25);const r=e.createGain();this.env(r,n,.004,.25+.45*i,.03,.3),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.4);const a=e.createBufferSource();a.buffer=this.noise;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=600;const l=e.createGain();this.env(l,n,.002,.2*i,.02,.2),a.connect(c),c.connect(l),l.connect(this.master),a.start(n),a.stop(n+.3)}ding(){const t=this.ctx;if(!t||!this.master)return;const e=t.currentTime;for(const[n,i]of[[1318.5,0],[1046.5,.32]]){const s=t.createOscillator();s.type="sine",s.frequency.value=n;const r=t.createGain();this.env(r,e+i,.005,.12,.05,1.1),s.connect(r),r.connect(this.master),this.room&&r.connect(this.room),s.start(e+i),s.stop(e+i+1.3)}}creak(){const t=this.ctx;if(!t||!this.master||!this.noise)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise,n.playbackRate.value=.35;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=520,i.Q.value=6;const s=t.createGain();this.env(s,e,.02,.18,.15,.2),n.connect(i),i.connect(s),s.connect(this.master),n.start(e,Math.random()),n.stop(e+.5)}eng;sir;engine(t,e,n){const i=this.ctx;if(!i||!this.master)return;if(!this.eng){const l=i.createOscillator(),h=i.createOscillator();l.type="sawtooth",h.type="square";const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=400,d.Q.value=2;const f=i.createGain();f.gain.value=0,l.connect(d),h.connect(d),d.connect(f),f.connect(this.master),l.start(),h.start(),this.eng={o1:l,o2:h,f:d,g:f}}const s=i.currentTime,r=this.eng,c=38+e%9/9*55+Math.min(e,30)*1.2;r.o1.frequency.setTargetAtTime(c,s,.06),r.o2.frequency.setTargetAtTime(c*.5,s,.06),r.f.frequency.setTargetAtTime(250+Math.abs(n)*700+e*15,s,.08),r.g.gain.setTargetAtTime(t?.05+Math.abs(n)*.06:0,s,.12)}siren(t){const e=this.ctx;if(!(!e||!this.master)){if(!this.sir){const n=e.createOscillator();n.type="triangle";const i=e.createOscillator();i.frequency.value=.55;const s=e.createGain();s.gain.value=210,i.connect(s),s.connect(n.frequency),n.frequency.value=820;const r=e.createGain();r.gain.value=0,n.connect(r),r.connect(this.master),this.room&&r.connect(this.room),n.start(),i.start(),this.sir={o:n,g:r}}this.sir.g.gain.setTargetAtTime(.11*t*t,e.currentTime,.2)}}crash(t,e){const n=this.ctx;if(!n||!this.master||!this.noise||t<=.02)return;const i=n.currentTime,s=Math.min(1,e/20)*t,r=n.createBufferSource();r.buffer=this.noise,r.playbackRate.value=1.6;const a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=1800,a.Q.value=.7;const c=n.createGain();this.env(c,i,.002,.55*s,.05,.35),r.connect(a),a.connect(c),c.connect(this.master),this.room&&c.connect(this.room),r.start(i,Math.random()),r.stop(i+.6);for(const l of[180,247,333]){const h=n.createOscillator();h.type="square",h.frequency.value=l*(.9+Math.random()*.2);const d=n.createGain();this.env(d,i,.002,.05*s,.02,.25),h.connect(d),d.connect(this.master),h.start(i),h.stop(i+.35)}this.thump(e*t)}rum;train(t,e){const n=this.ctx;if(!n||!this.master||!this.noise)return;if(!this.rum){const r=n.createBufferSource();r.buffer=this.noise,r.loop=!0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=200,a.Q.value=3;const c=n.createGain();c.gain.value=0,r.connect(a),a.connect(c),c.connect(this.master),this.room&&c.connect(this.room),r.start(),this.rum={g:c,f:a,s:r}}const i=n.currentTime,s=Math.min(1,e/16);this.rum.f.frequency.setTargetAtTime(120+420*s,i,.2),this.rum.s.playbackRate.setTargetAtTime(.5+.7*s,i,.2),this.rum.g.gain.setTargetAtTime(t*t*(.08+.42*s),i,.25)}chime(t){const e=this.ctx;if(!e||!this.master)return;const n=e.currentTime;(t?[784,622]:[622,784]).forEach((s,r)=>{const a=e.createOscillator();a.type="sine",a.frequency.value=s;const c=e.createGain();this.env(c,n+r*.38,.005,.12,.1,.6),a.connect(c),c.connect(this.master),this.room&&c.connect(this.room),a.start(n+r*.38),a.stop(n+r*.38+.8)})}screech(t){const e=this.ctx;if(!e||!this.master||t<=.02)return;const n=e.currentTime,i=e.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(2300,n),i.frequency.linearRampToValueAtTime(1900,n+1.6);const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=2100,s.Q.value=8;const r=e.createGain();this.env(r,n,.15,.05*t,1,.5),i.connect(s),s.connect(r),r.connect(this.master),this.room&&r.connect(this.room),i.start(n),i.stop(n+1.9)}jet;roar(t){const e=this.ctx;if(!e||!this.master||!this.noise)return;if(!this.jet){const i=e.createBufferSource();i.buffer=this.noise,i.loop=!0,i.playbackRate.value=1.8;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=500,s.Q.value=.6;const r=e.createGain();r.gain.value=0,i.connect(s),s.connect(r),r.connect(this.master),i.start(),this.jet={g:r,f:s}}const n=e.currentTime;this.jet.g.gain.setTargetAtTime(t*.32,n,.06),this.jet.f.frequency.setTargetAtTime(380+t*520,n,.1)}shot(t){const e=this.ctx;if(!e||!this.master||!this.noise)return;const n=e.currentTime,i=(r,a,c,l,h)=>{const d=e.createOscillator();d.type=r,d.frequency.setValueAtTime(a,n),d.frequency.exponentialRampToValueAtTime(Math.max(20,c),n+l);const f=e.createGain();this.env(f,n,.003,h,l*.2,l*.8),d.connect(f),f.connect(this.master),d.start(n),d.stop(n+l+.05)},s=(r,a,c,l)=>{const h=e.createBufferSource();h.buffer=this.noise,h.playbackRate.value=1.5;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=r,d.Q.value=a;const f=e.createGain();this.env(f,n,.005,l,c*.3,c*.7),h.connect(d),d.connect(f),f.connect(this.master),h.start(n,Math.random()),h.stop(n+c+.05)};switch(t){case"glob":this.pop();break;case"rifle":i("square",900,300,.08,.12),s(2500,1,.08,.15);break;case"sniper":i("sawtooth",1400,200,.18,.13),s(1500,.6,.25,.3);break;case"gatling":i("square",520+Math.random()*80,260,.04,.07);break;case"laser":i("sine",1800,1500,.06,.04);break;case"missile":s(600,.5,.8,.35),i("sawtooth",120,60,.4,.1);break;case"shotgun":s(900,.4,.3,.45),i("sine",160,60,.2,.3);break;case"hose":s(3e3,.8,.06,.05);break;case"cotton":i("sine",220,90,.3,.3),s(400,.5,.3,.2);break}}boom(t){const e=this.ctx;if(!e||!this.master||!this.noise||t<=.02)return;const n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(110,n),i.frequency.exponentialRampToValueAtTime(30,n+.6);const s=e.createGain();this.env(s,n,.004,.6*t,.05,.6),i.connect(s),s.connect(this.master),i.start(n),i.stop(n+.8);const r=e.createBufferSource();r.buffer=this.noise;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=1500;const c=e.createGain();this.env(c,n,.002,.5*t,.05,.7),r.connect(a),a.connect(c),c.connect(this.master),this.room&&c.connect(this.room),r.start(n),r.stop(n+.9);for(let l=0;l<6;l++)setTimeout(()=>this.splat(t*.5),300+l*90)}found(){const t=this.ctx;if(!t||!this.master)return;const e=t.currentTime;[784,988,1175,1568].forEach((n,i)=>{const s=t.createOscillator();s.type="triangle",s.frequency.value=n;const r=t.createGain();this.env(r,e+i*.08,.005,.12,.05,.4),s.connect(r),r.connect(this.master),this.room&&r.connect(this.room),s.start(e+i*.08),s.stop(e+i*.08+.6)})}door(){const t=this.ctx;if(!t||!this.master||!this.noise)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(140,e),n.frequency.exponentialRampToValueAtTime(70,e+.12);const i=t.createGain();this.env(i,e,.003,.3,.02,.12),n.connect(i),i.connect(this.master),n.start(e),n.stop(e+.2)}whoosh(){const t=this.ctx;if(!t||!this.master||!this.noise)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(900,e+.2),i.Q.value=1;const s=t.createGain();this.env(s,e,.02,.06,.05,.15),n.connect(i),i.connect(s),s.connect(this.master),n.start(e,Math.random()),n.stop(e+.3)}}const Yn={street:["Nice day for it.","Have you seen a small orange cat?","The whole planet takes ten minutes to walk round. I timed it.","Excuse me.","Lovely hat. Oh — you have no hat.","I live on the fortieth floor. The elevator smells of soup.","Is it Tuesday?","Don't look up too long, you'll fall off.","Taxi! Taxi!","My feet hurt.","Late, late, late.","Is that a goo gun?","Walk faster, it's a small world.","I saw you jump off that roof.","Hi!","Morning!","They're building another tower. Where do they find the room?","Best pizza is round the corner. Every corner.","You dropped something. No you didn't.","I've never been to the suburbs. Too far. Two blocks."],streetNight:["Out late?","Can't sleep either?","The stars are close tonight.","Shh — people are sleeping up there.","Night, stranger.","Is it morning yet on the other side?","Mind the dark bits.","I like the city when it hums."],office:["Meeting in five.","Who took my stapler?","Reply all. Classic.","Are you the new hire?","Don't touch the thermostat.","This could have been an email.","I'm on a call.","Lunch?","You can't be up here without a badge.","Circle back!","Is it Friday yet?","The coffee machine is broken again."],home:["Hey! This is my home!","Shoes off, please.","Who let you in?","Do you want a sandwich?","Close the window, it's drafty.","I was just about to watch my show.","Please don't glob the sofa.","Mum? Is that you?","Are you here about the leak?"],homeNight:["Zzz…","Mmph — what? Who?","It's the middle of the night!","Go home!"],shop:["What can I get you?","We close at nine.","Slice of pizza? Two?","Coffee's fresh.","Exact change, please.","No goo in the shop."],lobby:["Can I help you?","Sign in, please.","Elevators are on your left. Or right.","Have a nice day."],lift:["Going up?","Which floor?","Hold the door!","I always take the stairs. Not today.","Lovely weather in here.","Don't press all the buttons.","My ears just popped."],subway:["Is this the downtown train?","Mind the gap.","It's always the other train that comes first.","Showtime! …just kidding.","I've been waiting since Tuesday.","Do you smell that? It's the tunnel.","This train goes all the way round. Every time.","Excuse me, I'm getting off. Eventually.","Hold the doors!","Next one's in a minute."],el:["You can see my kitchen from here.","The el rattles my teacups every four minutes.","Best view in the city, this.","Watch your step, the boards are old.","Pigeons. Everywhere, pigeons."]},xy=1e4;let Fu=performance.now(),gh=!0,xh=window.top===window&&!document.hasFocus(),fa=[];function ku(){if(Fu=performance.now(),!fa.length)return;const o=fa;fa=[];for(const t of o)t()}const vh=()=>{xh=!1,ku()},Ou={capture:!0,passive:!0};addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(gh=!0),vh()},Ou);for(const o of["pointerdown","keydown","wheel","touchstart","focus","resize"])addEventListener(o,vh,Ou);addEventListener("message",o=>{o.origin!=="https://www.youtube.com"&&ku()});document.addEventListener("mouseout",o=>{o.relatedTarget||(gh=!1)});addEventListener("blur",()=>{if(xh=!0,document.pointerLockElement)try{document.exitPointerLock()}catch{}});document.addEventListener("visibilitychange",()=>{document.hidden||vh()});const vy=()=>(xh||!gh)&&performance.now()-Fu>xy;function _y(o){return vy()?(fa.push(o),!0):!1}const bs=new URLSearchParams(location.search),ar=document.getElementById("view"),Un=new O_({canvas:ar,antialias:!0,powerPreference:"high-performance"});Un.setPixelRatio(Math.min(devicePixelRatio,2));Un.setSize(innerWidth,innerHeight,!1);Un.toneMapping=Wc;Un.toneMappingExposure=1;Un.shadowMap.enabled=!0;Un.shadowMap.type=Fd;const hn=new sh,ue=new bn(60,innerWidth/innerHeight,.06,12e3),_e=new z_,Re=new rM(_e),Xa=new Q_(_e,{holes:Re.holesTex,nHoles:Re.openings.length,skip:o=>!Re.clearOf(o)});hn.add(Re.group);hn.add(Xa.group);const La=new n1;hn.add(La.mesh,La.glow);const Zi=new ih(10466508,200,1400);hn.fog=Zi;const ti=new S1(_e,Xa);hn.add(ti.group);const it=new k1(ar,_e,ti),vn=new yM(_e,ti);hn.add(vn.group);const le=new EM,Ri=document.getElementById("title"),ro=new AM(_e),xe=new WM(_e,ti,ro);hn.add(xe.group);const $e=new QM(_e,ro,ti,o=>Re.clearOf(o));hn.add($e.group);const Ct=new ny($e,it);hn.add(Ct.cabin);Ct.blocked=o=>{if(o.length()<pt+.3)return!0;for(const t of _e.near(o,45)){const e=_e.buildings[t],n=_e.local(e,o),i=n.y-e.lift,s=_e.tierAt(e,Math.max(0,i));if(s&&i>-3&&Math.abs(n.x)<s.w/2+.3&&Math.abs(n.z)<s.d/2+.3)return!0}return!!vn.hitWorld(o)};const cn=new dy($e,xe),Ia=new uy,rr=document.createElement("div");rr.className="jailcap";document.body.append(rr);const Di=new my,Da=new J1,Ke=new Au(vn),es=new pM;hn.add(es.group);const Ti=new _M(_e,Re,$e);hn.add(Ti.group);const Ua=document.createElement("div");Ua.className="found";document.body.append(Ua);function My(o){if(pe.found(),o.type==="weapon"){const t=zc(o.weapon),e=Ke.give(t.id);Ti.saved.weapons.includes(t.id)||Ti.saved.weapons.push(t.id),le.say(e?`You found the ${t.name}! Press ${t.slot} (or Q) to choose it.`:`Another ${t.name} — you have one already.`,4)}else it.glide.have=!0,es.which=o.glider,Ti.saved.glider=o.glider,le.say(`A hand glider — “${Ha[o.glider].name}” (${Ti.gliderCount} of 40). Jump off something high and press G to fly.`,5);Bc(Ti.saved)}hn.add(Da.group);const yy=[];it.frames=o=>Re.framesNear(o,yy);it.under=o=>Re.under(o);vn.frames=o=>Re.framesNear(o,[]);vn.under=o=>Re.under(o);xe.clear=o=>Re.clearOf(o);const pe=new gy,qa=o=>1-ze.smoothstep(o.clone().normalize().dot(fi.uSun.value),-.16,.16);function Rd(o,t){const e=o.clone().addScaledVector(t,.6),n=new R(1,0,0);Math.abs(n.dot(t))>.9&&n.set(0,0,1),n.addScaledVector(t,-n.dot(t)).normalize();const i=new R().crossVectors(t,n);let s=null;for(let r=0;r<12;r++){const a=r/12*Math.PI*2,c=n.clone().multiplyScalar(Math.cos(a)).addScaledVector(i,Math.sin(a));for(let l=.3;l<8&&!(s&&l>s.d);l+=.25){const h=e.clone().addScaledVector(c,l),d=vn.hitWorld(h);if(d){(!s||l<s.d)&&(s={p:h,n:d,d:l});break}}}return s?{p:s.p.addScaledVector(t,-.6),n:s.n}:null}vn.targets.push({hitTest:(o,t)=>{const e=xe.hitTest(o,t);return e?{t:e.t,onHit:(n,i,s)=>{if(s!=="missile"){if(Zo(s)){xe.candyHit(e.a),pe.splat(.4);return}if(e.a.kind==="cop"&&cn.add(.8),xe.stick(e.a,Rd(e.a.p,e.a.up)),pe.splat(1),s==="cotton")for(const r of xe.agents)r.on&&r!==e.a&&r.stuck<=0&&!r.veh&&r.p.distanceTo(n)<2.6&&xe.stick(r,Rd(r.p,r.up))}}}:null}},{hitTest:(o,t)=>{const e=$e.hitTest(o,t,Ct.car);return e?{t:e.t,onHit:(n,i,s)=>{if(s!=="missile"){if(Zo(s)){$e.push(e.c,i.clone().multiplyScalar(.05)),pe.splat(.4),cn.add(.15);return}$e.knock(e.c,i),vn.splat(n.clone(),i.clone().normalize().negate(),s==="cotton"?3:1.4),pe.splat(1),cn.add(e.c.model==="police"?1:.5)}}}:null}});xe.onStuck=(o,t)=>vn.splat(o,t,2.2);vn.onBurst=o=>{pe.boom(Math.max(0,1-o.distanceTo(it.pos)/120)),xe.blast(o,8,1);let t=0;for(const n of $e.cars){if(!n.on||n===Ct.car)continue;const i=n.p.distanceTo(o);if(i>8)continue;const s=n.p.clone().sub(o);s.addScaledVector(n.up,-s.dot(n.up)),s.lengthSq()<1e-4&&s.copy(n.fwd),$e.push(n,s.normalize().multiplyScalar(14*(1-i/8)+3)),t++}t&&cn.add(t>2?1.2:.8);const e=it.pos.distanceTo(o);e<4&&!Ct.on&&it.vel.addScaledVector(it.pos.clone().sub(o).normalize(),6*(1-e/4)).addScaledVector(it.up,3)};const da=[];vn.onCandy=o=>{const t=xe.noticeCandy(o);t&&da.push({p:o,t:1.4,a:t})};let Sy=0;Ke.onBeam=o=>{o.onHit?o.onHit(o.end,o.dir.clone().multiplyScalar(30),"pink"):o.n&&Sy++%3===0&&vn.splat(o.end.clone(),o.n,.7,new Lt("#ff5fc8"))};Ke.onShot=o=>pe.shot(o);for(const o of zu().weapons)Ke.owned.add(o);Ke.give("glob");Ke.current="glob";function zu(){try{return JSON.parse(localStorage.getItem("smallworld.found.v1")??"")??{weapons:[],glider:-1}}catch{return{weapons:[],glider:-1}}}{const o=zu().glider;typeof o=="number"&&o>=0&&(it.glide.have=!0,es.which=o)}y1((o,t)=>{const e=o.plan.lifts[t.li],i=_e.world(o.b,new R((e.x0+e.x1)/2,t.y+o.b.lift,(e.z0+e.z1)/2)).distanceTo(it.pos)<14;i&&pe.ding(),xe.liftArrived(o,t.li,t.y,i)});xe.onSay=(o,t)=>{o.p.distanceTo(it.pos)<14&&Di.say(o,t,Sn,!0)};vn.onSplat=o=>{xe.startle(o,2.5),pe.splat(Math.max(0,1-o.distanceTo(it.pos)/40))};$e.onHonk=o=>pe.honk(Math.max(0,1-o.p.distanceTo(it.pos)/70),o.model==="bus"?.75:.9+o.n%5*.06);$e.onHit=()=>{pe.thump(22),le.say("BONK!",1.2)};$e.onCrash=(o,t,e)=>{const n=Ct.car,i=Math.max(0,1-o.p.distanceTo(it.pos)/80);if(pe.crash(i,e),n&&(o===n||t===n)&&t){const s=o===n?t:o;cn.add(s.model==="police"?1:.6),s.mode==="free"&&e>6&&le.say(e>16?"CRUNCH!":"Crunch.",1)}};$e.onArrive=o=>{Ct.car===o&&(Ct.kind==="taxi"?(Ko(o,"Here we are!"),Ct.wantOff=!0):Ct.kind==="bus"&&le.say("A bus stop. E to get off.",3))};cn.onSay=o=>le.say(o,3);const _h=o=>`st:${o.line.name}:${o.i}`;function Mh(o){return Math.min(...o.cars.map(t=>t.p.distanceTo(it.pos)))}Re.onArrive=(o,t)=>{const e=Mh(o);if(e<60&&pe.screech(Math.max(0,1-e/60)),e<40&&setTimeout(()=>pe.chime(!1),900),Re.carOf(it.pos)?.train===o&&le.say(`${t.name}. ${Xt(Math.random,["Doors opening.","This is "+t.name+".","Step off carefully."])}`,3),e>60)return;const i=_h(t);for(const s of xe.agents)!s.on||!s.veh||!o.cars.includes(s.veh.car)||s.veh.tx!==void 0||Math.random()<.35&&(s.veh.z=[-4,0,4][Math.floor(Math.random()*3)]+(Math.random()-.5)*.6,s.veh.tx=-2.4,s.veh.off=i,s.sit=0,s.veh.y=0);for(const s of xe.agents){if(!s.on||s.key!==i||s.veh||s.sit||Math.random()>.55)continue;let r=null,a=14;for(const h of o.cars){const d=s.p.distanceTo(h.p);d<a&&h.frame.local(s.p,ws).x<0&&(a=d,r=h)}if(!r)continue;const c=r.frame.local(s.p,ws),l=[-4,0,4].reduce((h,d)=>Math.abs(d-c.z)<Math.abs(h-c.z)?d:h);xe.boardVehicle(s,r,c.x,0,l+(Math.random()-.5)*.8),s.veh.tx=-.4+Math.random()*.8}};Re.onDepart=(o,t)=>{Mh(o)<40&&pe.chime(!0),Re.carOf(it.pos)?.train===o&&le.say(`Doors closing. Next stop: ${Re.nextName(o)}.`,3)};let ql=0;const ta=new Set;function by(){for(const o of Re.lines){for(const t of o.stations){const e=_h(t),i=t.pieces[2].O.distanceTo(it.pos);if(i<70&&!ta.has(e)){ta.add(e);const s=8+Math.floor(Math.random()*8);for(let r=0;r<s;r++){const a=Math.random()<.5?-1:1,c=(Math.random()-.5)*(o.kind==="subway"?16:26),l=t.pieces[Math.max(0,Math.min(5,Math.floor((c+Pn)/(Pn*2/6))))],h=c-(-Pn+(t.pieces.indexOf(l)+.5)*(Pn*2/6)),d=a*(3.9+Math.random()*1.9),f=l.O.clone().addScaledVector(l.X,d).addScaledVector(l.Y,pn[o.kind]).addScaledVector(l.Z,h),u=l.X.clone().multiplyScalar(-a).addScaledVector(l.Z,(Math.random()-.5)*.8);xe.waiter(f,l.Y,u,e)}}else i>110&&ta.has(e)&&(ta.delete(e),xe.dropKey(e))}for(const t of o.trains){const e=Mh(t);if(e<120&&!t.peopled){t.peopled=!0;for(const n of t.cars){const i=2+Math.floor(Math.random()*4),s=Math.floor(Math.random()*3),r=[[-5.6,-4.9],[-3.1,-.9],[.9,3.1],[4.9,5.6]];for(let a=0;a<i;a++){const c=Math.random()<.5?-1:1,l=r[Math.floor(Math.random()*4)],h=xe.passenger(n,c*1.12,.45,l[0]+Math.random()*(l[1]-l[0]));h?.veh&&(h.veh.fx=-c)}for(let a=0;a<s;a++)xe.passenger(n,(Math.random()-.5)*1,0,(Math.random()-.5)*9,!1)}}else e>160&&(t.peopled=!1)}}}cn.onLost=()=>le.say("You lost them.",3);cn.onBusted=()=>Ey();function Ko(o,t){const e=xe.agents.find(n=>n.on&&n.veh&&n.veh.car===o&&n.veh.z>0);e?Di.say(e,t,Sn,!0):le.say(t,2.5)}const Bn=new uu(16777215,3.4);Bn.castShadow=!0;Bn.shadow.mapSize.set(4096,4096);Bn.shadow.bias=-8e-4;Bn.shadow.normalBias=.12;hn.add(Bn,Bn.target);let ua=bs.has("day")?+bs.get("day"):.4,pa=performance.now(),Sn=0,Yl=0,Cd=-99,Bu=-99,Pd=-99,Ld=!1;const Jn=new g1(_e,ue,ar,sr.clone().applyAxisAngle(new R(0,1,0),.5));hn.add(Jn.marker);let He="globe";const qe={t:0,from:new R,fromQ:new we,feet:new R,up:new R,ahead:new R,toQ:new we};function wy(o){const t=o.point.clone();let e=t.clone().normalize();o.building&&o.roof?(e=o.building.Y.clone(),t.addScaledVector(e,.05)):o.building?(t.addScaledVector(o.normal,2).setLength(pt),e=t.clone().normalize()):t.setLength(pt);const n=new R(0,0,-1).applyQuaternion(ue.quaternion);let i=n.clone().addScaledVector(e,-n.dot(e));i.lengthSq()<1e-4&&(i=new R(0,0,1).applyQuaternion(ue.quaternion).addScaledVector(e,0)),i.normalize(),qe.t=0,qe.from.copy(ue.position),qe.fromQ.copy(ue.quaternion),qe.feet.copy(t),qe.up.copy(e),qe.ahead.copy(i),it.place(t,e,i),it.camera(ue),qe.toQ.copy(ue.quaternion),ue.position.copy(qe.from),ue.quaternion.copy(qe.fromQ),He="dive",Jn.show(!1),Ri.classList.remove("on")}Jn.onLand=wy;function Vu(){document.pointerLockElement&&document.exitPointerLock(),Ct.on&&Ct.exit(),cn.reset(),it.pack.on=!1,Da.hide(),it.glide.open=!1,Ke.zoom=!1,Ke.held=!1,He="globe",Jn.show(!0),Ri.classList.add("on"),le.close()}le.onBack=Vu;function Ey(){Ct.on&&Ct.exit(),document.pointerLockElement&&document.exitPointerLock(),He="jail",Ia.start(),Di.clear(),le.close(),rr.innerHTML=`Caught. A night in the cells.<small>“${Ia.line}”</small>`,rr.classList.add("on"),pe.siren(0),pe.engine(!1,0,0)}let Vo=null;function Gu(o=2.6){const t=it.eye(),e=it.look3();let n=null,i=1/0;for(const s of ti.map.values())for(const r of s.acts()){const a=_e.world(s.b,ws.set(r.x,r.y+s.b.lift,r.z)),c=a.distanceTo(t);if(c>o)continue;const l=e.angleTo(a.clone().sub(t));if(l>.55)continue;const h=l*(1+c*.25);h<i&&(i=h,n={B:s,a:r,w:a.clone()})}return n}function Hu(){for(const o of ti.map.values()){const t=_e.local(o.b,it.pos,ws);t.y-=o.b.lift;const e=o.lifts.inside(t.x,t.y+.5,t.z);if(e)return{B:o,li:e.li,f:Math.round(e.y/o.plan.fh)}}return null}it.onUse=()=>{const o=Hu();if(o){Vo={B:o.B,li:o.li},it.frozen=!0,le.openPicker(o.f,o.B.plan.floors-1);return}const t=Gu(),e=it.inside?null:yh();if(e&&(!t||e.p.distanceTo(it.pos)<t.w.distanceTo(it.eye())+1)){Wu(e);return}if(!t)return;const{B:n,a:i}=t;i.kind==="window"||i.kind==="door"?(n.toggle(i.ref),pe.creak()):i.kind==="call"?(n.lifts.call(i.lift,i.f),le.say("The elevator is coming.",2)):i.kind==="locker"&&(pe.door(),it.pack.on?(it.pack.on=!1,le.say("You hang the rocket pack back up.",2.5)):(it.pack.on=!0,it.pack.fuel=Ta,le.say("A rocket pack! Hold Space to fly. Go high, then fast sideways, and you won’t come down.",5)))};function yh(){return $e.nearest(it.pos,2.4,o=>o.glued<=0&&!(o.mode==="police"&&cn.level>0&&o.vel.length()>1))}const Id=[["Downtown","downtown"],["Midtown","midtown"],["The Park","park"],["The Rowhouses","rows"],["The Suburbs","suburb"],["Just drive around",""]];function Wu(o){if(pe.door(),Bu=Sn,o.model==="taxi"&&o.mode==="lane"){Ct.enter(o,"taxi"),xe.passenger(o,.42,.55,.25),Ko(o,"Where to?"),le.openList("Where to?",Id.map(t=>t[0])),le.onChoose=t=>{if(Ct.car===o){if(t<0){Ko(o,"Suit yourself."),Ct.wantOff=!0;return}$e.sendTo(o,Ty(Id[t][1],o.p)),o.hold=0,o.vmax=15,Ko(o,Xt(Math.random,["You got it.","Hold on to something.","Ten minutes. Maybe two.","Buckle up."]))}};return}if(o.model==="bus"&&o.mode==="lane"){if(Ct.enter(o,"bus"),!xe.agents.some(t=>t.on&&t.veh&&t.veh.car===o)){xe.passenger(o,.6,.95,tn.bus/2-1.2);const t=3+Math.floor(Math.random()*4);for(let e=0;e<t;e++)xe.passenger(o,(Math.random()<.5?-1:1)*.72,1,-4+Math.random()*6)}le.say("On the bus. E to get off.",2.5);return}o.mode==="lane"&&xe.bail(o),o.model==="police"&&(cn.add(2),le.say("You stole a police car!",2.5)),xe.unload(o),Ct.enter(o,"drive")}function Ty(o,t){const e=_e.nodes.filter(n=>{const i=n.p.clone().multiplyScalar(pt);return i.distanceTo(t)<70?!1:o?o==="park"?!1:_e.districtAt(n.p).d===o:i.distanceTo(t)>160});if(o==="park"){let n=0,i=-2;const r=_e.blocks.filter(a=>a.district==="park").reduce((a,c)=>a.add(c.up),new R).normalize();for(const a of _e.nodes){const c=a.p.dot(r);c>i&&(i=c,n=a.id)}return n}return e.length?e[Math.floor(Math.random()*e.length)].id:$e.nearestNode(t)}function Xu(){if(Ct.car){if(pe.door(),Ct.kind==="drive"){Ct.exit();return}if(Ct.car.v<.5){Ct.exit();return}Ct.wantOff=!0,Ct.car.hold=Math.max(Ct.car.hold,6),Ct.kind==="taxi"&&Ko(Ct.car,"Right here? Okay.")}}le.onPick=o=>{it.frozen=!1,Vo&&(Vo.B.lifts.go(Vo.li,o),Vo=null)};function Sh(){const o=new R(0,0,-1).applyQuaternion(ue.quaternion),t=new R(0,1,0).applyQuaternion(ue.quaternion),e=new R(1,0,0).applyQuaternion(ue.quaternion);if(Ct.on){const s=Ct.aim(ue);return{from:s.from,dir:s.dir,up:t,right:e,vel:Ct.car.vel.clone(),muzzle:s.from}}const n=it.eye(),i=n.clone().addScaledVector(e,.26).addScaledVector(t,-.2).addScaledVector(o,.7);return{from:n,dir:o,up:t,right:e,vel:it.vel.clone(),muzzle:i}}it.onFire=()=>{it.glide.open||Ke.trigger(!0,Sh)};it.onFireUp=()=>Ke.trigger(!1,Sh);it.onZoom=o=>{Ke.current==="sniper"&&(Ke.zoom=o)};it.onGlide=o=>{pe.whoosh(),o&&le.say(`The ${Ha[es.which]?.name??""} glider: W dives, S floats, A D turn, G folds it.`,3.5)};it.onLand=o=>{pe.thump(o),xe.startle(it.pos,2+o*.12),o>14&&le.say(o>35?"THUMP.":"Thump.",1.2)};it.onJump=()=>pe.whoosh();ar.addEventListener("click",()=>{pe.start(),He==="walk"&&!it.locked&&!it.dragLook&&it.lock()});ar.addEventListener("pointerdown",()=>pe.start());const ho=document.createElement("button");ho.className="snd";ho.textContent="♪";ho.title="sound (M)";document.body.append(ho);const qu=()=>{pe.setMuted(!pe.muted),ho.classList.toggle("off",pe.muted)};ho.addEventListener("click",o=>{o.stopPropagation(),pe.start(),qu()});addEventListener("keydown",o=>{le.pickerOn||o.metaKey||o.ctrlKey||(o.code==="KeyM"?qu():He==="walk"&&Ke.key(o.code))});let No=3;function Dd(o){if(No-=o,No>0||Di.busy()>=2)return;const t=it.eye(),e=[],n=it.inside,i=n?Math.floor((_e.local(n,it.pos,ws).y-n.lift+.3)/n.fh):0,s=Re.carOf(it.pos),r=s?null:Re.stationOf(it.pos);for(const d of xe.agents){if(!d.on||d.stuck>0)continue;const f=d.p.distanceTo(t);if(!(f>7)){if(s){if(!d.veh||d.veh.car.train!==s.train)continue}else if(r){if(d.key!==_h(r))continue}else if(n){if(d.kind!=="inside"||d.bid!==n.id||(d.seat?d.seat.f!==i:!d.ride))continue}else if(d.kind!=="street"||it.pos.length()-d.p.length()>2.5)continue;e.push({a:d,d:f})}}if(!e.length){No=1;return}e.sort((d,f)=>d.d-f.d);const a=e[Math.random()<.75||e.length<2?0:1].a;if(Di.speaking(a)){No=1.5;return}const c=qa(a.p)>.5;let l=Yn.street;const h=s?s.train.line:r?r.line:null;h?l=h.kind==="subway"?Yn.subway:Yn.el:a.kind==="street"?l=c?Yn.streetNight:Yn.street:a.ride?l=Yn.lift:a.seat?.where==="office"?l=Yn.office:a.seat?.where==="shop"?l=Yn.shop:a.seat?.where==="lobby"?l=Yn.lobby:l=a.lie?Yn.homeNight:Yn.home,Di.say(a,Xt(Math.random,l),Sn),No=5+Math.random()*6}function ea(o,t){const e=fi.uSun.value;Bn.target.position.copy(o),Bn.position.copy(o).addScaledVector(e,900);const n=Bn.shadow.camera;n.left=-t,n.right=t,n.top=t,n.bottom=-t,n.near=400,n.far=1500,n.updateProjectionMatrix(),Bn.target.updateMatrixWorld(),Bn.updateMatrixWorld()}function Ay(){const o=Re.carOf(it.pos);if(o){const s=o.train;return`<b>LINE ${s.line.name} · ${s.line.kind==="subway"?"THE SUBWAY":"THE EL"}</b><br>${s.state==="dwell"&&s.atStation?s.atStation.name+" · next: "+Re.nextName(s):"Next stop: "+Re.nextName(s)}`}const t=Re.stationOf(it.pos);if(t)return`<b>${t.name.toUpperCase()}</b><br>Line ${t.line.name} · ${t.line.kind==="subway"?"the subway":"the el"}`;const e=it.inside;if(e){const r=_e.local(e,it.pos,ws).y-e.lift,a=Math.floor((r+.3)/e.fh),c=e.kind==="office"?"Offices":e.kind==="apartment"?"Apartments":e.kind==="row"?"A rowhouse":"A house",l=a>=e.floors?"the roof":a<=0?"the ground floor":`floor ${a} of ${e.floors-1}`;return`<b>${qo[e.district].toUpperCase()}</b><br>${c} · ${l}`}const n=_e.districtAt(it.pos.clone().normalize()).d,i=it.pos.length()-pt;return i>450?`<b>${window.__orbit?.kind==="orbit"&&!it.grounded?"IN ORBIT":"THE SKY"}</b><br>over ${qo[n]}`:`<b>${qo[n].toUpperCase()}</b>${i>4?`<br>${Math.round(i)} m up`:""}`}function Yu(o){if(ti.update(it.pos,o,Sn),Re.update(o,it),ql-=o,ql<=0&&(ql=.5,by()),Ct.on)it.pressed.has("KeyE")&&!le.pickerOn&&Xu(),it.pressed.clear(),Ct.update(o);else{for(const i of ti.map.values())for(const s of i.lifts.cars){const r=s.prevY??s.y;if(s.prevY=s.y,r===s.y)continue;const a=_e.local(i.b,it.pos,ws);a.y-=i.b.lift,i.lifts.inside(a.x,a.y+.3-(s.y-r),a.z)===s&&it.pos.addScaledVector(i.b.Y,s.y-r)}it.update(o)}const t=Ct.car?Ct.car.p:it.pos;(it.pos.length()-pt<=250||Ct.on)&&$e.update(o,it,Ct.car,t,125),Ct.on&&Ct.update(0),vn.update(o);const e=it.pos.length()-pt>250&&!Ct.on;if(xe.group.visible=!e,$e.group.visible=!e,e){Dd(o),Ud(o);return}xe.update(o,it,ue.position,qa),xe.carsNear($e.cars,(i,s)=>{s===Ct.car&&Ct.kind==="drive"&&cn.add(i.kind==="cop"?1:.5),pe.thump(10)});const n=!Ct.on&&(it.pos.length()-pt>3||!!it.inside);cn.update(o,t,Ct.kind==="drive"?Ct.car:null,n),Dd(o),Ud(o)}function Ud(o){Ti.update(o,it.pos,it.eye(),My),Ke.visible=!Ct.on&&!it.glide.open;const t=it.inside?.7:Re.under(it.pos)?.55:.15+.85*(1-qa(it.pos));Ke.update(o,Sh,t);for(let e=da.length-1;e>=0;e--){const n=da[e];n.t-=o,n.t<=0&&(vn.take(n.p,.8)&&n.a.on&&n.a.p.distanceTo(it.pos)<14&&Di.say(n.a,Xt(Math.random,["Yum!","Mmm, lemon.","Sticky.","Thanks!"]),Sn),da.splice(e,1))}}const Nd=new Lt,ws=new R;function ma(){if(_y(()=>{pa=performance.now(),requestAnimationFrame(ma)}))return;const o=performance.now(),t=Math.min(.05,(o-pa)/1e3);if(pa=o,Sn+=t,ua=(ua+t/G_)%1,fi.uTime.value+=t,H_(ua,sr,fi.uSun.value),ro.t+=t,Yl-=t,Yl<=0&&(Yl=.25,Xa.signals((e,n)=>ro.phase(e,n))),$e.setSun(fi.uSun.value),He==="globe")Jn.update(),ea(new R,700),Zi.near=1e6,Zi.far=1e6;else if(He==="dive"){qe.t=Math.min(1,qe.t+t/2.6);const e=qe.t<.5?4*qe.t**3:1-Math.pow(-2*qe.t+2,3)/2,n=qe.feet.clone().addScaledVector(qe.up,Oc),i=qe.from.clone(),s=n.clone(),r=s.clone().normalize().multiplyScalar(Math.max(s.length()+160,i.length()*.55)),a=i.clone().multiplyScalar((1-e)**2).addScaledVector(r,2*(1-e)*e).addScaledVector(s,e*e);ue.position.copy(a),ue.quaternion.slerpQuaternions(qe.fromQ,qe.toQ,ze.smoothstep(e,.25,1)),ti.update(qe.feet,t,Sn),it.pos.copy(qe.feet),xe.update(t,it,ue.position,qa),$e.update(t,it,null,it.pos,125),ea(qe.feet,120+500*(1-e)),Zi.near=1e6,Zi.far=1e6,qe.t>=1&&(He="walk",Cd=Sn)}else if(He==="jail"){le.hideAll(),Ia.update(t,Un)&&(rr.classList.remove("on"),Vu()),window.__ready=!0,requestAnimationFrame(ma);return}else{Yu(t),Ct.on?Ct.camera(ue,t):it.camera(ue),es.open=it.glide.open,es.roll=it.glide.roll,es.update(it.eye(),it.q);const e=Ke.zoom?12:60;Math.abs(ue.fov-e)>.05&&(ue.fov+=(e-ue.fov)*Math.min(1,t*14),ue.updateProjectionMatrix()),it.lookScale=ue.fov/60,Ua.innerHTML=`Gliders ${Ti.gliderCount}/40 &nbsp;·&nbsp; Weapons ${Ke.owned.size}/${vs.length}`;{const s=Ct.car;pe.engine(Ct.kind==="drive",s?s.vel.length():0,s?s.ctl.throttle:0);let r=1/0;for(const h of cn.cars())r=Math.min(r,h.p.distanceTo(it.pos));pe.siren(Math.max(0,1-r/150));let a=1/0,c=0;for(const h of Re.cars()){const d=h.p.distanceTo(it.pos);d<a&&(a=d,c=h.v)}const l=!!Re.carOf(it.pos);pe.train(l?.7:Math.max(0,1-a/90),c)}{const s=it.pos.length()-pt,r=it.inside?.35:1;pe.ambience(Math.max(0,1-s/160)*r,Math.min(1,Math.max(0,(s-30)/200)))}const n=it.pos.length()-pt;n>250?ea(new R,700):ea(Ct.on?Ct.car.p:it.pos,Math.min(300,70+n*.6));const i=Da.update(t,it.pos,it.vel,it.up,it.pack,Ta,it.grounded,!Ct.on);if(pe.roar(it.pack.on?it.pack.thrust:0),window.__orbit=i,Zi.near=160+n,Zi.far=1300+n*2,La.haze(ue.position,Nd),Zi.color.copy(Nd),le.where.innerHTML=Ay(),Ct.on)le.hint.textContent=Ct.kind==="drive"?"E: get out":Ct.kind==="taxi"?Ct.wantOff?"":"E: stop here":Ct.car.v<.5?"E: get off":"E: get off at the next chance";else{const s=Hu(),r=!s&&!le.pickerOn?Gu():null,a=!r&&!s&&!it.inside?yh():null;le.hint.textContent=s?"E: choose a floor":r?r.a.kind==="window"?"E: the window":r.a.kind==="door"?"E: the door":r.a.kind==="locker"?it.pack.on?"E: hang the rocket pack back up":"E: take a rocket pack":"E: call the elevator":a?a.model==="taxi"&&a.mode==="lane"?"E: hail the taxi":a.model==="bus"&&a.mode==="lane"?"E: get on the bus":a.model==="police"?"E: steal the police car":"E: drive it":""}le.hint.classList.toggle("on",!!le.hint.textContent),le.police(cn.level,cn.bust)}He!=="walk"&&(le.hint.classList.remove("on"),le.police(0,0)),Di.update(Sn,ue,e=>{const n=e;return n.on?xe.headOf(n):null},He!=="walk"),le.setKeys(Ct.kind==="drive"?"<b>W</b> go &nbsp;·&nbsp; <b>S</b> brake, reverse &nbsp;·&nbsp; <b>A D</b> steer &nbsp;·&nbsp; <b>Shift</b> boost &nbsp;·&nbsp; <b>Space</b> handbrake &nbsp;·&nbsp; the mouse turns the view &nbsp;·&nbsp; <b>click</b> goo &nbsp;·&nbsp; <b>E</b> get out":Ct.kind?"The mouse looks about &nbsp;·&nbsp; <b>click</b> goo out of the window &nbsp;·&nbsp; <b>E</b> "+(Ct.kind==="taxi"?"stop here":"get off"):it.pack.on?"<b>Space</b> thrust up &nbsp;·&nbsp; <b>W A S D</b> thrust the way you face &nbsp;·&nbsp; <b>Shift</b> more &nbsp;·&nbsp; <b>C</b> down &nbsp;·&nbsp; the mouse looks &nbsp;·&nbsp; <b>click</b> goo &nbsp;·&nbsp; <b>E</b> at a locker: hang it up":it.glide.open?"<b>W</b> dive &nbsp;·&nbsp; <b>S</b> float &nbsp;·&nbsp; <b>A D</b> turn &nbsp;·&nbsp; the mouse looks &nbsp;·&nbsp; <b>G</b> fold the glider":"Click to look about &nbsp;·&nbsp; <b>W A S D</b> walk &nbsp;·&nbsp; <b>Shift</b> runs &nbsp;·&nbsp; <b>Space</b> jumps &nbsp;·&nbsp; <b>E</b> uses (doors, windows, elevators, cars) &nbsp;·&nbsp; <b>click</b> shoots"+(Ke.owned.size>1?" &nbsp;·&nbsp; <b>1–9</b> / <b>Q</b> weapons":"")+(it.glide.have?" &nbsp;·&nbsp; <b>G</b> glider (in the air)":"")+" &nbsp;·&nbsp; <b>Esc</b> lets go"),le.update(He==="walk",(it.locked||it.dragLook)&&Sn-Cd>9&&!(Ct.on&&Sn-Bu<6)&&!(it.pack.on&&Sn-Pd<8)),it.pack.on&&!Ld&&(Pd=Sn),Ld=it.pack.on,He!=="walk"&&Da.hide(),La.update(ue.position),Un.render(hn,ue),He==="walk"&&Ke.render(Un),Ua.classList.toggle("on",He==="walk"),Ke.bar.classList.toggle("on",He==="walk"&&!Ct.on),window.__ready=!0,requestAnimationFrame(ma)}addEventListener("resize",()=>{Un.setSize(innerWidth,innerHeight,!1),ue.aspect=innerWidth/innerHeight,ue.updateProjectionMatrix()});function bh(o,t){if(t){const e=o.tiers[o.tiers.length-1],n=_e.world(o,new R(e.w*.25,o.lift+o.height+.05,0));it.place(n,o.Y,o.X)}else{const e=_e.world(o,new R(new dh(o).doorX(),0,o.d/2+3)).setLength(pt);it.place(e,e.clone().normalize(),o.Z.clone().negate())}He="walk",Jn.show(!1),Ri.classList.remove("on")}bs.has("at")&&bh(_e.buildings[+bs.get("at")],!1);bs.has("roof")&&bh(_e.buildings[+bs.get("roof")],!0);window.__sw={P:_e,city:Xa,camera:ue,globe:Jn,renderer:Un,scene:hn,builder:ti,player:it,globs:vn,hud:le,crowd:xe,traffic:$e,signals:ro,bubbles:Di,sound:pe,sun:Bn,veh:Ct,police:cn,jail:Ia,weapons:Ke,items:Ti,glider:es,transit:Re,toStation:(o,t,e=1,n=4.6)=>{const i=Re.lines[o],s=i.stations[t],r=s.pieces[3],a=r.O.clone().addScaledVector(r.X,e*n).addScaledVector(r.Y,pn[i.kind]+.05);return it.place(a,r.Y.clone(),r.Z.clone()),He="walk",Jn.show(!1),Ri.classList.remove("on"),{name:s.name,kind:i.kind}},nearStation:(o,t,e,n,i,s)=>{const r=Re.lines[o],a=r.stations[t],c=a.pieces[3],l=c.O.clone().addScaledVector(c.X,e).addScaledVector(c.Z,n-(-Pn+3.5*(Pn*2/6))).setLength(pt);it.place(l,l.clone().normalize(),c.X.clone().multiplyScalar(i).addScaledVector(c.Z,s)),He="walk",Jn.show(!1),Ri.classList.remove("on")},walkAt:(o,t)=>{it.place(o,o.clone().normalize(),t),He="walk",Jn.show(!1),Ri.classList.remove("on")},getIn:o=>Wu(o),use:()=>it.onUse(),vehicleUse:()=>Xu(),mode:()=>He,nearCar:()=>yh(),setDay:o=>{ua=o},testLand:(o,t=!1)=>bh(_e.buildings[o],t),step:(o,t=[])=>{for(const e of t)it.keys.has(e)||it.pressed.add(e),it.keys.add(e);for(let e=0;e<o&&(pa=performance.now()-1e3/60,ro.t+=1/60,Sn+=1/60,Yu(1/60),Ct.on?Ct.camera(ue,1/60):it.camera(ue),He==="walk");e++);for(const e of t)it.keys.delete(e);return Ct.on?Ct.camera(ue,1/60):it.camera(ue),{pos:it.pos.toArray(),grounded:it.grounded,h:it.pos.length()-pt,inside:it.inside?.id??null}},placeLocal:(o,t,e,n,i=0,s=-1)=>{const r=_e.buildings[o],a=_e.world(r,new R(t,e+r.lift,n)),c=new R().addScaledVector(r.X,i).addScaledVector(r.Z,s);it.place(a,r.Y.clone(),c),He="walk",Jn.show(!1),Ri.classList.remove("on")},local:o=>{const t=_e.buildings[o],e=_e.local(t,it.pos);return[e.x,e.y-t.lift,e.z].map(n=>+n.toFixed(2))},look:(o,t)=>{it.q.premultiply(new we().setFromAxisAngle(it.up,o)),it.pitch=t,it.camera(ue)},frameNow:()=>{Un.render(hn,ue)}};Ri.classList.toggle("on",He==="globe");bs.has("heads")?ip(async()=>{const{testHeads:o}=await import("./testheads-Co2l8THT.js");return{testHeads:o}},[],import.meta.url).then(({testHeads:o})=>{window.__heads=o(Un),Ri.classList.remove("on"),window.__ready=!0}):requestAnimationFrame(ma);export{Lt as C,uu as D,Ge as G,D0 as H,Cy as L,ie as M,bn as P,sh as S,ye as a,Vc as b,ou as c,Nu as d,Py as m,ca as r,ns as s};
