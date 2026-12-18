(()=>{
"use strict";
const __earModule0=(()=>{
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const t="170",e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},n={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i=0,r=1,s=2,a=3,o=0,l=1,c=2,h=3,u=0,d=1,p=2,m=0,f=1,g=2,v=3,_=4,x=5,y=100,M=101,S=102,b=103,T=104,w=200,E=201,A=202,R=203,C=204,I=205,P=206,L=207,U=208,D=209,N=210,O=211,F=212,B=213,z=214,k=0,V=1,H=2,G=3,W=4,X=5,j=6,q=7,Y=0,Z=1,J=2,K=0,$=1,Q=2,tt=3,et=4,nt=5,it=6,rt=7,st="attached",at="detached",ot=300,lt=301,ct=302,ht=303,ut=304,dt=306,pt=1e3,mt=1001,ft=1002,gt=1003,vt=1004,_t=1004,xt=1005,yt=1005,Mt=1006,St=1007,bt=1007,Tt=1008,wt=1008,Et=1009,At=1010,Rt=1011,Ct=1012,It=1013,Pt=1014,Lt=1015,Ut=1016,Dt=1017,Nt=1018,Ot=1020,Ft=35902,Bt=1021,zt=1022,kt=1023,Vt=1024,Ht=1025,Gt=1026,Wt=1027,Xt=1028,jt=1029,qt=1030,Yt=1031,Zt=1032,Jt=1033,Kt=33776,$t=33777,Qt=33778,te=33779,ee=35840,ne=35841,ie=35842,re=35843,se=36196,ae=37492,oe=37496,le=37808,ce=37809,he=37810,ue=37811,de=37812,pe=37813,me=37814,fe=37815,ge=37816,ve=37817,_e=37818,xe=37819,ye=37820,Me=37821,Se=36492,be=36494,Te=36495,we=36283,Ee=36284,Ae=36285,Re=36286,Ce=2200,Ie=2201,Pe=2202,Le=2300,Ue=2301,De=2302,Ne=2400,Oe=2401,Fe=2402,Be=2500,ze=2501,ke=0,Ve=1,He=2,Ge=3200,We=3201,Xe=3202,je=3203,qe=0,Ye=1,Ze="",Je="srgb",Ke="srgb-linear",$e="linear",Qe="srgb",tn=0,en=7680,nn=7681,rn=7682,sn=7683,an=34055,on=34056,ln=5386,cn=512,hn=513,un=514,dn=515,pn=516,mn=517,fn=518,gn=519,vn=512,_n=513,xn=514,yn=515,Mn=516,Sn=517,bn=518,Tn=519,wn=35044,En=35048,An=35040,Rn=35045,Cn=35049,In=35041,Pn=35046,Ln=35050,Un=35042,Dn="100",Nn="300 es",On=2e3,Fn=2001;class Bn{addEventListener(t,e){void 0===this._listeners&&(this._listeners={});const n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)}hasEventListener(t,e){if(void 0===this._listeners)return!1;const n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)}removeEventListener(t,e){if(void 0===this._listeners)return;const n=this._listeners[t];if(void 0!==n){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}}dispatchEvent(t){if(void 0===this._listeners)return;const e=this._listeners[t.type];if(void 0!==e){t.target=this;const n=e.slice(0);for(let e=0,i=n.length;e<i;e++)n[e].call(this,t);t.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kn=1234567;const Vn=Math.PI/180,Hn=180/Math.PI;function Gn(){const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(zn[255&t]+zn[t>>8&255]+zn[t>>16&255]+zn[t>>24&255]+"-"+zn[255&e]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[63&n|128]+zn[n>>8&255]+"-"+zn[n>>16&255]+zn[n>>24&255]+zn[255&i]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function Wn(t,e,n){return Math.max(e,Math.min(n,t))}function Xn(t,e){return(t%e+e)%e}function jn(t,e,n){return(1-n)*t+n*e}function qn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Yn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}const Zn={DEG2RAD:Vn,RAD2DEG:Hn,generateUUID:Gn,clamp:Wn,euclideanModulo:Xn,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:jn,damp:function(t,e,n,i){return jn(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(Xn(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){void 0!==t&&(kn=t);let e=kn+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*Vn},radToDeg:function(t){return t*Hn},isPowerOfTwo:function(t){return!(t&t-1)&&0!==t},ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:function(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))},setQuaternionFromProperEuler:function(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Yn,denormalize:qn};class Jn{constructor(t=0,e=0){Jn.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(t,e,n,i,r,s,a,o,l){Kn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l)}set(t,e,n,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],f=i[3],g=i[6],v=i[1],_=i[4],x=i[7],y=i[2],M=i[5],S=i[8];return r[0]=s*m+a*v+o*y,r[3]=s*f+a*_+o*M,r[6]=s*g+a*x+o*S,r[1]=l*m+c*v+h*y,r[4]=l*f+c*_+h*M,r[7]=l*g+c*x+h*S,r[2]=u*m+d*v+p*y,r[5]=u*f+d*_+p*M,r[8]=u*g+d*x+p*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,u=a*o-c*r,d=l*r-s*o,p=e*h+n*u+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=h*m,t[1]=(i*l-c*n)*m,t[2]=(a*n-i*s)*m,t[3]=u*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*o-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($n.makeScale(t,e)),this}rotate(t){return this.premultiply($n.makeRotation(-t)),this}translate(t,e){return this.premultiply($n.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<9;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return(new this.constructor).fromArray(this.elements)}}const $n=new Kn;function Qn(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}const ti={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:Uint8ClampedArray,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};function ei(t,e){return new ti[t](e)}function ni(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ii(){const t=ni("canvas");return t.style.display="block",t}const ri={};function si(t){t in ri||(ri[t]=!0,console.warn(t))}const ai={enabled:!0,workingColorSpace:Ke,spaces:{},convert:function(t,e,n){return!1!==this.enabled&&e!==n&&e&&n?(this.spaces[e].transfer===Qe&&(t.r=oi(t.r),t.g=oi(t.g),t.b=oi(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Qe&&(t.r=li(t.r),t.g=li(t.g),t.b=li(t.b)),t):t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Ze?$e:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function oi(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function li(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}const ci=[.64,.33,.3,.6,.15,.06],hi=[.2126,.7152,.0722],ui=[.3127,.329],di=(new Kn).set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pi=(new Kn).set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);let mi;ai.define({[Ke]:{primaries:ci,whitePoint:ui,transfer:$e,toXYZ:di,fromXYZ:pi,luminanceCoefficients:hi,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:ci,whitePoint:ui,transfer:Qe,toXYZ:di,fromXYZ:pi,luminanceCoefficients:hi,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});class fi{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if("undefined"==typeof HTMLCanvasElement)return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{void 0===mi&&(mi=ni("canvas")),mi.width=t.width,mi.height=t.height;const n=mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const e=ni("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let t=0;t<r.length;t++)r[t]=255*oi(r[t]/255);return n.putImageData(i,0,0),e}if(t.data){const e=t.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(255*oi(e[t]/255)):e[t]=oi(e[t]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gi=0;class vi{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){!0===t&&this.version++}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.images[this.uuid])return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(null!==i){let t;if(Array.isArray(i)){t=[];for(let e=0,n=i.length;e<n;e++)i[e].isDataTexture?t.push(_i(i[e].image)):t.push(_i(i[e]))}else t=_i(i);n.url=t}return e||(t.images[this.uuid]=n),n}}function _i(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap?fi.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xi=0;class yi extends Bn{constructor(t=yi.DEFAULT_IMAGE,e=yi.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=yi.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xi++}),this.uuid=Gn(),this.name="",this.source=new vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Jn(0,0),this.repeat=new Jn(1,1),this.center=new Jn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return(new this.constructor).copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.textures[this.uuid])return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ot)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pt:t.x=t.x-Math.floor(t.x);break;case mt:t.x=t.x<0?0:1;break;case ft:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case pt:t.y=t.y-Math.floor(t.y);break;case mt:t.y=t.y<0?0:1;break;case ft:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){!0===t&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){!0===t&&this.pmremVersion++}}yi.DEFAULT_IMAGE=null,yi.DEFAULT_MAPPING=ot,yi.DEFAULT_ANISOTROPY=1;class Mi{constructor(t=0,e=0,n=0,i=1){Mi.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],f=o[6],g=o[10];if(Math.abs(c-u)<s&&Math.abs(h-m)<s&&Math.abs(p-f)<s){if(Math.abs(c+u)<a&&Math.abs(h+m)<a&&Math.abs(p+f)<a&&Math.abs(l+d+g-3)<a)return this.set(1,0,0,0),this;e=Math.PI;const t=(l+1)/2,o=(d+1)/2,v=(g+1)/2,_=(c+u)/4,x=(h+m)/4,y=(p+f)/4;return t>o&&t>v?t<s?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(t),i=_/n,r=x/n):o>v?o<s?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(o),n=_/i,r=y/i):v<s?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=x/r,i=y/r),this.set(n,i,r,e),this}let v=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(f-p)/v,this.y=(h-m)/v,this.z=(u-c)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Si extends Bn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Mi(0,0,t,e),this.scissorTest=!1,this.viewport=new Mi(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new yi(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const s=n.count;for(let t=0;t<s;t++)this.textures[t]=r.clone(),this.textures[t].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return(new this.constructor).copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++)this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new vi(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Si{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ti extends yi{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gt,this.minFilter=gt,this.wrapR=mt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wi extends bi{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ti(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class Ei extends yi{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gt,this.minFilter=gt,this.wrapR=mt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai extends bi{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ei(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class Ri{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3];const u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(0===a)return t[e+0]=o,t[e+1]=l,t[e+2]=c,void(t[e+3]=h);if(1===a)return t[e+0]=u,t[e+1]=d,t[e+2]=p,void(t[e+3]=m);if(h!==m||o!==u||l!==d||c!==p){let t=1-a;const e=o*u+l*d+c*p+h*m,n=e>=0?1:-1,i=1-e*e;if(i>Number.EPSILON){const r=Math.sqrt(i),s=Math.atan2(r,e*n);t=Math.sin(t*s)/r,a=Math.sin(a*s)/r}const r=a*n;if(o=o*t+u*r,l=l*t+d*r,c=c*t+p*r,h=h*t+m*r,t===1-a){const t=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=t,l*=t,c*=t,h*=t}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,s){const a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return!0===e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){const t=.5/Math.sqrt(u+1);this._w=.25/t,this._x=(c-o)*t,this._y=(r-l)*t,this._z=(s-i)*t}else if(n>a&&n>h){const t=2*Math.sqrt(1+n-a-h);this._w=(c-o)/t,this._x=.25*t,this._y=(i+s)/t,this._z=(r+l)/t}else if(a>h){const t=2*Math.sqrt(1+a-n-h);this._w=(r-l)/t,this._x=(i+s)/t,this._y=.25*t,this._z=(o+c)/t}else{const t=2*Math.sqrt(1+h-n-a);this._w=(s-i)/t,this._x=(r+l)/t,this._y=(o+c)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(0===n)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(0===e)return this;if(1===e)return this.copy(t);const n=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const t=1-e;return this._w=t*s+e*this._w,this._x=t*n+e*this._x,this._y=t*i+e*this._y,this._z=t*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Ci{constructor(t=0,e=0,n=0){Ci.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return void 0===n&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pi.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pi.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=2*(s*i-a*n),c=2*(a*e-r*i),h=2*(r*n-s*e);return this.x=e+o*l+s*h-a*c,this.y=n+o*c+a*l-r*h,this.z=i+o*h+r*c-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(0===e)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ii.copy(this).projectOnVector(t),this.sub(Ii)}reflect(t){return this.sub(Ii.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ii=new Ci,Pi=new Ri;class Li{constructor(t=new Ci(1/0,1/0,1/0),e=new Ci(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(void 0!==n){const i=n.getAttribute("position");if(!0===e&&void 0!==i&&!0!==t.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)!0===t.isMesh?t.getVertexPosition(e,Di):Di.fromBufferAttribute(i,e),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else void 0!==t.boundingBox?(null===t.boundingBox&&t.computeBoundingBox(),Ni.copy(t.boundingBox)):(null===n.boundingBox&&n.computeBoundingBox(),Ni.copy(n.boundingBox)),Ni.applyMatrix4(t.matrixWorld),this.union(Ni)}const i=t.children;for(let t=0,n=i.length;t<n;t++)this.expandByObject(i[t],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hi),Gi.subVectors(this.max,Hi),Oi.subVectors(t.a,Hi),Fi.subVectors(t.b,Hi),Bi.subVectors(t.c,Hi),zi.subVectors(Fi,Oi),ki.subVectors(Bi,Fi),Vi.subVectors(Oi,Bi);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-Vi.z,Vi.y,zi.z,0,-zi.x,ki.z,0,-ki.x,Vi.z,0,-Vi.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-Vi.y,Vi.x,0];return!!ji(e,Oi,Fi,Bi,Gi)&&(e=[1,0,0,0,1,0,0,0,1],!!ji(e,Oi,Fi,Bi,Gi)&&(Wi.crossVectors(zi,ki),e=[Wi.x,Wi.y,Wi.z],ji(e,Oi,Fi,Bi,Gi)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Di).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new Ci,new Ci,new Ci,new Ci,new Ci,new Ci,new Ci,new Ci],Di=new Ci,Ni=new Li,Oi=new Ci,Fi=new Ci,Bi=new Ci,zi=new Ci,ki=new Ci,Vi=new Ci,Hi=new Ci,Gi=new Ci,Wi=new Ci,Xi=new Ci;function ji(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Xi.fromArray(t,s);const a=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),o=e.dot(Xi),l=n.dot(Xi),c=i.dot(Xi);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const qi=new Li,Yi=new Ci,Zi=new Ci;class Ji{constructor(t=new Ci,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;void 0!==e?n.copy(e):qi.setFromPoints(t).getCenter(n);let i=0;for(let e=0,r=t.length;e<r;e++)i=Math.max(i,n.distanceToSquared(t[e]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);const e=Yi.lengthSq();if(e>this.radius*this.radius){const t=Math.sqrt(e),n=.5*(t-this.radius);this.center.addScaledVector(Yi,n/t),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(!0===this.center.equals(t.center)?this.radius=Math.max(this.radius,t.radius):(Zi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(Zi)),this.expandByPoint(Yi.copy(t.center).sub(Zi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return(new this.constructor).copy(this)}}const Ki=new Ci,$i=new Ci,Qi=new Ci,tr=new Ci,er=new Ci,nr=new Ci,ir=new Ci;class rr{constructor(t=new Ci,e=new Ci(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$i.copy(t).add(e).multiplyScalar(.5),Qi.copy(e).sub(t).normalize(),tr.copy(this.origin).sub($i);const r=.5*t.distanceTo(e),s=-this.direction.dot(Qi),a=tr.dot(this.direction),o=-tr.dot(Qi),l=tr.lengthSq(),c=Math.abs(1-s*s);let h,u,d,p;if(c>0)if(h=s*o-a,u=s*a-o,p=r*c,h>=0)if(u>=-p)if(u<=p){const t=1/c;h*=t,u*=t,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($i).addScaledVector(Qi,u),d}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);const n=Ki.dot(this.direction),i=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=n-s,o=n+s;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return null===n?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);if(0===e)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,s=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,s=(t.min.y-u.y)*c),n>s||r>i?null:((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),h>=0?(a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return null!==this.intersectBox(t,Ki)}intersectTriangle(t,e,n,i,r){er.subVectors(e,t),nr.subVectors(n,t),ir.crossVectors(er,nr);let s,a=this.direction.dot(ir);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}tr.subVectors(this.origin,t);const o=s*this.direction.dot(nr.crossVectors(tr,nr));if(o<0)return null;const l=s*this.direction.dot(er.cross(tr));if(l<0)return null;if(o+l>a)return null;const c=-s*tr.dot(ir);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return(new this.constructor).copy(this)}}class sr{constructor(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){sr.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f)}set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return(new sr).fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),s=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if("XYZ"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=n+i*l,e[5]=t-r*l,e[9]=-a*o,e[2]=r-t*l,e[6]=i+n*l,e[10]=s*o}else if("YXZ"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t+r*a,e[4]=i*a-n,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=n*a-i,e[6]=r+t*a,e[10]=s*o}else if("ZXY"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t-r*a,e[4]=-s*h,e[8]=i+n*a,e[1]=n+i*a,e[5]=s*c,e[9]=r-t*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if("ZYX"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=i*l-n,e[8]=t*l+r,e[1]=o*h,e[5]=r*l+t,e[9]=n*l-i,e[2]=-l,e[6]=a*o,e[10]=s*o}else if("YZX"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=r-t*h,e[8]=i*h+n,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=n*h+i,e[10]=t-r*h}else if("XZY"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=t*h+r,e[5]=s*c,e[9]=n*h-i,e[2]=i*h-n,e[6]=a*c,e[10]=r*h+t}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lr,t,cr)}lookAt(t,e,n){const i=this.elements;return dr.subVectors(t,e),0===dr.lengthSq()&&(dr.z=1),dr.normalize(),hr.crossVectors(n,dr),0===hr.lengthSq()&&(1===Math.abs(n.z)?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),hr.crossVectors(n,dr)),hr.normalize(),ur.crossVectors(dr,hr),i[0]=hr.x,i[4]=ur.x,i[8]=dr.x,i[1]=hr.y,i[5]=ur.y,i[9]=dr.y,i[2]=hr.z,i[6]=ur.z,i[10]=dr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],f=n[10],g=n[14],v=n[3],_=n[7],x=n[11],y=n[15],M=i[0],S=i[4],b=i[8],T=i[12],w=i[1],E=i[5],A=i[9],R=i[13],C=i[2],I=i[6],P=i[10],L=i[14],U=i[3],D=i[7],N=i[11],O=i[15];return r[0]=s*M+a*w+o*C+l*U,r[4]=s*S+a*E+o*I+l*D,r[8]=s*b+a*A+o*P+l*N,r[12]=s*T+a*R+o*L+l*O,r[1]=c*M+h*w+u*C+d*U,r[5]=c*S+h*E+u*I+d*D,r[9]=c*b+h*A+u*P+d*N,r[13]=c*T+h*R+u*L+d*O,r[2]=p*M+m*w+f*C+g*U,r[6]=p*S+m*E+f*I+g*D,r[10]=p*b+m*A+f*P+g*N,r[14]=p*T+m*R+f*L+g*O,r[3]=v*M+_*w+x*C+y*U,r[7]=v*S+_*E+x*I+y*D,r[11]=v*b+_*A+x*P+y*N,r[15]=v*T+_*R+x*L+y*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14];return t[3]*(+r*o*h-i*l*h-r*a*u+n*l*u+i*a*d-n*o*d)+t[7]*(+e*o*d-e*l*u+r*s*u-i*s*d+i*l*c-r*o*c)+t[11]*(+e*l*h-e*a*d-r*s*h+n*s*d+r*a*c-n*l*c)+t[15]*(-i*a*c-e*o*h+e*a*u+i*s*h-n*s*u+n*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],v=h*f*l-m*u*l+m*o*d-a*f*d-h*o*g+a*u*g,_=p*u*l-c*f*l-p*o*d+s*f*d+c*o*g-s*u*g,x=c*m*l-p*h*l+p*a*d-s*m*d-c*a*g+s*h*g,y=p*h*o-c*m*o-p*a*u+s*m*u+c*a*f-s*h*f,M=e*v+n*_+i*x+r*y;if(0===M)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=v*S,t[1]=(m*u*r-h*f*r-m*i*d+n*f*d+h*i*g-n*u*g)*S,t[2]=(a*f*r-m*o*r+m*i*l-n*f*l-a*i*g+n*o*g)*S,t[3]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*d-n*o*d)*S,t[4]=_*S,t[5]=(c*f*r-p*u*r+p*i*d-e*f*d-c*i*g+e*u*g)*S,t[6]=(p*o*r-s*f*r-p*i*l+e*f*l+s*i*g-e*o*g)*S,t[7]=(s*u*r-c*o*r+c*i*l-e*u*l-s*i*d+e*o*d)*S,t[8]=x*S,t[9]=(p*h*r-c*m*r-p*n*d+e*m*d+c*n*g-e*h*g)*S,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*g+e*a*g)*S,t[11]=(c*a*r-s*h*r-c*n*l+e*h*l+s*n*d-e*a*d)*S,t[12]=y*S,t[13]=(c*m*i-p*h*i+p*n*u-e*m*u-c*n*f+e*h*f)*S,t[14]=(p*a*i-s*m*i-p*n*o+e*m*o+s*n*f-e*a*f)*S,t[15]=(s*h*i-c*a*i+c*n*o-e*h*o-s*n*u+e*a*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,h=a+a,u=r*l,d=r*c,p=r*h,m=s*c,f=s*h,g=a*h,v=o*l,_=o*c,x=o*h,y=n.x,M=n.y,S=n.z;return i[0]=(1-(m+g))*y,i[1]=(d+x)*y,i[2]=(p-_)*y,i[3]=0,i[4]=(d-x)*M,i[5]=(1-(u+g))*M,i[6]=(f+v)*M,i[7]=0,i[8]=(p+_)*S,i[9]=(f-v)*S,i[10]=(1-(u+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ar.set(i[0],i[1],i[2]).length();const s=ar.set(i[4],i[5],i[6]).length(),a=ar.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],or.copy(this);const o=1/r,l=1/s,c=1/a;return or.elements[0]*=o,or.elements[1]*=o,or.elements[2]*=o,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=c,or.elements[9]*=c,or.elements[10]*=c,e.setFromRotationMatrix(or),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s,a=2e3){const o=this.elements,l=2*r/(e-t),c=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let d,p;if(a===On)d=-(s+r)/(s-r),p=-2*s*r/(s-r);else{if(a!==Fn)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-s/(s-r),p=-s*r/(s-r)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=2e3){const o=this.elements,l=1/(e-t),c=1/(n-i),h=1/(s-r),u=(e+t)*l,d=(n+i)*c;let p,m;if(a===On)p=(s+r)*h,m=-2*h;else{if(a!==Fn)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);p=r*h,m=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=m,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<16;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ar=new Ci,or=new sr,lr=new Ci(0,0,0),cr=new Ci(1,1,1),hr=new Ci,ur=new Ci,dr=new Ci,pr=new sr,mr=new Ri;class fr{constructor(t=0,e=0,n=0,i=fr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Wn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Wn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,!0===n&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mr.setFromEuler(this),this.setFromQuaternion(mr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fr.DEFAULT_ORDER="XYZ";class gr{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return!!(this.mask&t.mask)}isEnabled(t){return!!(this.mask&1<<t)}}let vr=0;const _r=new Ci,xr=new Ri,yr=new sr,Mr=new Ci,Sr=new Ci,br=new Ci,Tr=new Ri,wr=new Ci(1,0,0),Er=new Ci(0,1,0),Ar=new Ci(0,0,1),Rr={type:"added"},Cr={type:"removed"},Ir={type:"childadded",child:null},Pr={type:"childremoved",child:null};class Lr extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lr.DEFAULT_UP.clone();const t=new Ci,e=new fr,n=new Ri,i=new Ci(1,1,1);e._onChange((function(){n.setFromEuler(e,!1)})),n._onChange((function(){e.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new Kn}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=Lr.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(wr,t)}rotateY(t){return this.rotateOnAxis(Er,t)}rotateZ(t){return this.rotateOnAxis(Ar,t)}translateOnAxis(t,e){return _r.copy(t).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wr,t)}translateY(t){return this.translateOnAxis(Er,t)}translateZ(t){return this.translateOnAxis(Ar,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(Sr,Mr,this.up):yr.lookAt(Mr,Sr,this.up),this.quaternion.setFromRotationMatrix(yr),i&&(yr.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(yr),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rr),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}const e=this.children.indexOf(t);return-1!==e&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cr),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null),this}removeFromParent(){const t=this.parent;return null!==t&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),yr.multiply(t.parent.matrixWorld)),t.applyMatrix4(yr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rr),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,br),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Tr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(!1===this.visible)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(!0===this.matrixWorldAutoUpdate&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){e[n].updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(!0===t&&null!==n&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),!0===this.matrixWorldAutoUpdate&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),!0===e){const t=this.children;for(let e=0,n=t.length;e<n;e++){t[e].updateWorldMatrix(!1,!0)}}}toJSON(t){const e=void 0===t||"string"==typeof t,n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};function r(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((t=>({boxInitialized:t.boxInitialized,boxMin:t.box.min.toArray(),boxMax:t.box.max.toArray(),sphereInitialized:t.sphereInitialized,sphereRadius:t.sphere.radius,sphereCenter:t.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),null!==this._colorsTexture&&(i.colorsTexture=this._colorsTexture.toJSON(t)),null!==this.boundingSphere&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),null!==this.boundingBox&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const e=this.geometry.parameters;if(void 0!==e&&void 0!==e.shapes){const n=e.shapes;if(Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const i=n[e];r(t.shapes,i)}else r(t.shapes,n)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){const e=[];for(let n=0,i=this.material.length;n<i;n++)e.push(r(t.materials,this.material[n]));i.material=e}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let e=0;e<this.children.length;e++)i.children.push(this.children[e].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let e=0;e<this.animations.length;e++){const n=this.animations[e];i.animations.push(r(t.animations,n))}}if(e){const e=s(t.geometries),i=s(t.materials),r=s(t.textures),a=s(t.images),o=s(t.shapes),l=s(t.skeletons),c=s(t.animations),h=s(t.nodes);e.length>0&&(n.geometries=e),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),c.length>0&&(n.animations=c),h.length>0&&(n.nodes=h)}return n.object=i,n;function s(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}}clone(t){return(new this.constructor).copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(let e=0;e<t.children.length;e++){const n=t.children[e];this.add(n.clone())}return this}}Lr.DEFAULT_UP=new Ci(0,1,0),Lr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ur=new Ci,Dr=new Ci,Nr=new Ci,Or=new Ci,Fr=new Ci,Br=new Ci,zr=new Ci,kr=new Ci,Vr=new Ci,Hr=new Ci,Gr=new Mi,Wr=new Mi,Xr=new Mi;class jr{constructor(t=new Ci,e=new Ci,n=new Ci){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ur.subVectors(t,e),i.cross(Ur);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ur.subVectors(i,e),Dr.subVectors(n,e),Nr.subVectors(t,e);const s=Ur.dot(Ur),a=Ur.dot(Dr),o=Ur.dot(Nr),l=Dr.dot(Dr),c=Dr.dot(Nr),h=s*l-a*a;if(0===h)return r.set(0,0,0),null;const u=1/h,d=(l*o-a*c)*u,p=(s*c-a*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return null!==this.getBarycoord(t,e,n,i,Or)&&(Or.x>=0&&Or.y>=0&&Or.x+Or.y<=1)}static getInterpolation(t,e,n,i,r,s,a,o){return null===this.getBarycoord(t,e,n,i,Or)?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Or.x),o.addScaledVector(s,Or.y),o.addScaledVector(a,Or.z),o)}static getInterpolatedAttribute(t,e,n,i,r,s){return Gr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Gr.fromBufferAttribute(t,e),Wr.fromBufferAttribute(t,n),Xr.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(Gr,r.x),s.addScaledVector(Wr,r.y),s.addScaledVector(Xr,r.z),s}static isFrontFacing(t,e,n,i){return Ur.subVectors(n,e),Dr.subVectors(t,e),Ur.cross(Dr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ur.subVectors(this.c,this.b),Dr.subVectors(this.a,this.b),.5*Ur.cross(Dr).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jr.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return jr.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return jr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let s,a;Fr.subVectors(i,n),Br.subVectors(r,n),kr.subVectors(t,n);const o=Fr.dot(kr),l=Br.dot(kr);if(o<=0&&l<=0)return e.copy(n);Vr.subVectors(t,i);const c=Fr.dot(Vr),h=Br.dot(Vr);if(c>=0&&h<=c)return e.copy(i);const u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(n).addScaledVector(Fr,s);Hr.subVectors(t,r);const d=Fr.dot(Hr),p=Br.dot(Hr);if(p>=0&&d<=p)return e.copy(r);const m=d*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Br,a);const f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return zr.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(zr,a);const g=1/(f+m+u);return s=m*g,a=u*g,e.copy(n).addScaledVector(Fr,s).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yr={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Jr(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}class Kr{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(void 0===e&&void 0===n){const e=t;e&&e.isColor?this.copy(e):"number"==typeof e?this.setHex(e):"string"==typeof e&&this.setStyle(e)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,ai.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ai.workingColorSpace){return this.r=t,this.g=e,this.b=n,ai.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ai.workingColorSpace){if(t=Xn(t,1),e=Wn(e,0,1),n=Wn(n,0,1),0===e)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=Jr(r,i,t+1/3),this.g=Jr(r,i,t),this.b=Jr(r,i,t-1/3)}return ai.toWorkingColorSpace(this,i),this}setStyle(t,e=Je){function n(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=i[1],r=n.length;if(3===r)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(6===r)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=qr[t.toLowerCase()];return void 0!==n?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ai.fromWorkingColorSpace($r.copy(this),t),65536*Math.round(Wn(255*$r.r,0,255))+256*Math.round(Wn(255*$r.g,0,255))+Math.round(Wn(255*$r.b,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ai.workingColorSpace){ai.fromWorkingColorSpace($r.copy(this),e);const n=$r.r,i=$r.g,r=$r.b,s=Math.max(n,i,r),a=Math.min(n,i,r);let o,l;const c=(a+s)/2;if(a===s)o=0,l=0;else{const t=s-a;switch(l=c<=.5?t/(s+a):t/(2-s-a),s){case n:o=(i-r)/t+(i<r?6:0);break;case i:o=(r-n)/t+2;break;case r:o=(n-i)/t+4}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=ai.workingColorSpace){return ai.fromWorkingColorSpace($r.copy(this),e),t.r=$r.r,t.g=$r.g,t.b=$r.b,t}getStyle(t=Je){ai.fromWorkingColorSpace($r.copy(this),t);const e=$r.r,n=$r.g,i=$r.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(Yr),this.setHSL(Yr.h+t,Yr.s+e,Yr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yr),t.getHSL(Zr);const n=jn(Yr.h,Zr.h,e),i=jn(Yr.s,Zr.s,e),r=jn(Yr.l,Zr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $r=new Kr;Kr.NAMES=qr;let Qr=0;class ts extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qr++}),this.uuid=Gn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=C,this.blendDst=I,this.blendEquation=y,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=en,this.stencilZFail=en,this.stencilZPass=en,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(void 0!==t)for(const e in t){const n=t[e];if(void 0===n){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];void 0!==i?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){const e=void 0===t||"string"==typeof t;e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}if(n.uuid=this.uuid,n.type=this.type,""!==this.name&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),void 0!==this.roughness&&(n.roughness=this.roughness),void 0!==this.metalness&&(n.metalness=this.metalness),void 0!==this.sheen&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),void 0!==this.sheenRoughness&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),void 0!==this.emissiveIntensity&&1!==this.emissiveIntensity&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),void 0!==this.specularIntensity&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),void 0!==this.shininess&&(n.shininess=this.shininess),void 0!==this.clearcoat&&(n.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),void 0!==this.dispersion&&(n.dispersion=this.dispersion),void 0!==this.iridescence&&(n.iridescence=this.iridescence),void 0!==this.iridescenceIOR&&(n.iridescenceIOR=this.iridescenceIOR),void 0!==this.iridescenceThicknessRange&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),void 0!==this.anisotropy&&(n.anisotropy=this.anisotropy),void 0!==this.anisotropyRotation&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,void 0!==this.combine&&(n.combine=this.combine)),void 0!==this.envMapRotation&&(n.envMapRotation=this.envMapRotation.toArray()),void 0!==this.envMapIntensity&&(n.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(n.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.transmission&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),void 0!==this.thickness&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),void 0!==this.attenuationDistance&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),void 0!==this.attenuationColor&&(n.attenuationColor=this.attenuationColor.getHex()),void 0!==this.size&&(n.size=this.size),null!==this.shadowSide&&(n.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(n.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(n.blending=this.blending),0!==this.side&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==C&&(n.blendSrc=this.blendSrc),this.blendDst!==I&&(n.blendDst=this.blendDst),this.blendEquation!==y&&(n.blendEquation=this.blendEquation),null!==this.blendSrcAlpha&&(n.blendSrcAlpha=this.blendSrcAlpha),null!==this.blendDstAlpha&&(n.blendDstAlpha=this.blendDstAlpha),null!==this.blendEquationAlpha&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),0!==this.blendAlpha&&(n.blendAlpha=this.blendAlpha),3!==this.depthFunc&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),255!==this.stencilWriteMask&&(n.stencilWriteMask=this.stencilWriteMask),519!==this.stencilFunc&&(n.stencilFunc=this.stencilFunc),0!==this.stencilRef&&(n.stencilRef=this.stencilRef),255!==this.stencilFuncMask&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==en&&(n.stencilFail=this.stencilFail),this.stencilZFail!==en&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==en&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),void 0!==this.rotation&&0!==this.rotation&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),0!==this.polygonOffsetFactor&&(n.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(n.polygonOffsetUnits=this.polygonOffsetUnits),void 0!==this.linewidth&&1!==this.linewidth&&(n.linewidth=this.linewidth),void 0!==this.dashSize&&(n.dashSize=this.dashSize),void 0!==this.gapSize&&(n.gapSize=this.gapSize),void 0!==this.scale&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(n.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){const e=i(t.textures),r=i(t.images);e.length>0&&(n.textures=e),r.length>0&&(n.images=r)}return n}clone(){return(new this.constructor).copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(null!==e){const t=e.length;n=new Array(t);for(let i=0;i!==t;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){!0===t&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class es extends ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kr(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ns=is();function is(){const t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let t=0;t<256;++t){const e=t-127;e<-27?(i[t]=0,i[256|t]=32768,r[t]=24,r[256|t]=24):e<-14?(i[t]=1024>>-e-14,i[256|t]=1024>>-e-14|32768,r[t]=-e-1,r[256|t]=-e-1):e<=15?(i[t]=e+15<<10,i[256|t]=e+15<<10|32768,r[t]=13,r[256|t]=13):e<128?(i[t]=31744,i[256|t]=64512,r[t]=24,r[256|t]=24):(i[t]=31744,i[256|t]=64512,r[t]=13,r[256|t]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let t=1;t<1024;++t){let e=t<<13,n=0;for(;!(8388608&e);)e<<=1,n-=8388608;e&=-8388609,n+=947912704,s[t]=e|n}for(let t=1024;t<2048;++t)s[t]=939524096+(t-1024<<13);for(let t=1;t<31;++t)a[t]=t<<23;a[31]=1199570944,a[32]=2147483648;for(let t=33;t<63;++t)a[t]=2147483648+(t-32<<23);a[63]=3347054592;for(let t=1;t<64;++t)32!==t&&(o[t]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function rs(t){Math.abs(t)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),t=Wn(t,-65504,65504),ns.floatView[0]=t;const e=ns.uint32View[0],n=e>>23&511;return ns.baseTable[n]+((8388607&e)>>ns.shiftTable[n])}function ss(t){const e=t>>10;return ns.uint32View[0]=ns.mantissaTable[ns.offsetTable[e]+(1023&t)]+ns.exponentTable[e],ns.floatView[0]}const as={toHalfFloat:rs,fromHalfFloat:ss},os=new Ci,ls=new Jn;class cs{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=n,this.usage=wn,this.updateRanges=[],this.gpuType=Lt,this.version=0}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(2===this.itemSize)for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyMatrix3(t),this.setXY(e,ls.x,ls.y);else if(3===this.itemSize)for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyMatrix3(t),this.setXYZ(e,os.x,os.y,os.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyMatrix4(t),this.setXYZ(e,os.x,os.y,os.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyNormalMatrix(t),this.setXYZ(e,os.x,os.y,os.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.transformDirection(t),this.setXYZ(e,os.x,os.y,os.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),i=Yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),i=Yn(i,this.array),r=Yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return""!==this.name&&(t.name=this.name),this.usage!==wn&&(t.usage=this.usage),t}}class hs extends cs{constructor(t,e,n){super(new Int8Array(t),e,n)}}class us extends cs{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class ds extends cs{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}}class ps extends cs{constructor(t,e,n){super(new Int16Array(t),e,n)}}class ms extends cs{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fs extends cs{constructor(t,e,n){super(new Int32Array(t),e,n)}}class gs extends cs{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class vs extends cs{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=ss(this.array[t*this.itemSize]);return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize]=rs(e),this}getY(t){let e=ss(this.array[t*this.itemSize+1]);return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+1]=rs(e),this}getZ(t){let e=ss(this.array[t*this.itemSize+2]);return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+2]=rs(e),this}getW(t){let e=ss(this.array[t*this.itemSize+3]);return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+3]=rs(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array)),this.array[t+0]=rs(e),this.array[t+1]=rs(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),i=Yn(i,this.array)),this.array[t+0]=rs(e),this.array[t+1]=rs(n),this.array[t+2]=rs(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),i=Yn(i,this.array),r=Yn(r,this.array)),this.array[t+0]=rs(e),this.array[t+1]=rs(n),this.array[t+2]=rs(i),this.array[t+3]=rs(r),this}}class _s extends cs{constructor(t,e,n){super(new Float32Array(t),e,n)}}let xs=0;const ys=new sr,Ms=new Lr,Ss=new Ci,bs=new Li,Ts=new Li,ws=new Ci;class Es extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xs++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qn(t)?gs:ms)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return void 0!==this.attributes[t]}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;void 0!==e&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(void 0!==n){const e=(new Kn).getNormalMatrix(t);n.applyNormalMatrix(e),n.needsUpdate=!0}const i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(t),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}applyQuaternion(t){return ys.makeRotationFromQuaternion(t),this.applyMatrix4(ys),this}rotateX(t){return ys.makeRotationX(t),this.applyMatrix4(ys),this}rotateY(t){return ys.makeRotationY(t),this.applyMatrix4(ys),this}rotateZ(t){return ys.makeRotationZ(t),this.applyMatrix4(ys),this}translate(t,e,n){return ys.makeTranslation(t,e,n),this.applyMatrix4(ys),this}scale(t,e,n){return ys.makeScale(t,e,n),this.applyMatrix4(ys),this}lookAt(t){return Ms.lookAt(t),Ms.updateMatrix(),this.applyMatrix4(Ms.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(void 0===e){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n];e.push(i.x,i.y,i.z||0)}this.setAttribute("position",new _s(e,3))}else{for(let n=0,i=e.count;n<i;n++){const i=t[n];e.setXYZ(n,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new Ci(-1/0,-1/0,-1/0),new Ci(1/0,1/0,1/0));if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];bs.setFromBufferAttribute(n),this.morphTargetsRelative?(ws.addVectors(this.boundingBox.min,bs.min),this.boundingBox.expandByPoint(ws),ws.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(ws)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new Ci,1/0);if(t){const n=this.boundingSphere.center;if(bs.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Ts.setFromBufferAttribute(n),this.morphTargetsRelative?(ws.addVectors(bs.min,Ts.min),bs.expandByPoint(ws),ws.addVectors(bs.max,Ts.max),bs.expandByPoint(ws)):(bs.expandByPoint(Ts.min),bs.expandByPoint(Ts.max))}bs.getCenter(n);let i=0;for(let e=0,r=t.count;e<r;e++)ws.fromBufferAttribute(t,e),i=Math.max(i,n.distanceToSquared(ws));if(e)for(let r=0,s=e.length;r<s;r++){const s=e[r],a=this.morphTargetsRelative;for(let e=0,r=s.count;e<r;e++)ws.fromBufferAttribute(s,e),a&&(Ss.fromBufferAttribute(t,e),ws.add(Ss)),i=Math.max(i,n.distanceToSquared(ws))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(null===t||void 0===e.position||void 0===e.normal||void 0===e.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const n=e.position,i=e.normal,r=e.uv;!1===this.hasAttribute("tangent")&&this.setAttribute("tangent",new cs(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),a=[],o=[];for(let t=0;t<n.count;t++)a[t]=new Ci,o[t]=new Ci;const l=new Ci,c=new Ci,h=new Ci,u=new Jn,d=new Jn,p=new Jn,m=new Ci,f=new Ci;function g(t,e,i){l.fromBufferAttribute(n,t),c.fromBufferAttribute(n,e),h.fromBufferAttribute(n,i),u.fromBufferAttribute(r,t),d.fromBufferAttribute(r,e),p.fromBufferAttribute(r,i),c.sub(l),h.sub(l),d.sub(u),p.sub(u);const s=1/(d.x*p.y-p.x*d.y);isFinite(s)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(s),f.copy(h).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(s),a[t].add(m),a[e].add(m),a[i].add(m),o[t].add(f),o[e].add(f),o[i].add(f))}let v=this.groups;0===v.length&&(v=[{start:0,count:t.count}]);for(let e=0,n=v.length;e<n;++e){const n=v[e],i=n.start;for(let e=i,r=i+n.count;e<r;e+=3)g(t.getX(e+0),t.getX(e+1),t.getX(e+2))}const _=new Ci,x=new Ci,y=new Ci,M=new Ci;function S(t){y.fromBufferAttribute(i,t),M.copy(y);const e=a[t];_.copy(e),_.sub(y.multiplyScalar(y.dot(e))).normalize(),x.crossVectors(M,e);const n=x.dot(o[t])<0?-1:1;s.setXYZW(t,_.x,_.y,_.z,n)}for(let e=0,n=v.length;e<n;++e){const n=v[e],i=n.start;for(let e=i,r=i+n.count;e<r;e+=3)S(t.getX(e+0)),S(t.getX(e+1)),S(t.getX(e+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(void 0!==e){let n=this.getAttribute("normal");if(void 0===n)n=new cs(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let t=0,e=n.count;t<e;t++)n.setXYZ(t,0,0,0);const i=new Ci,r=new Ci,s=new Ci,a=new Ci,o=new Ci,l=new Ci,c=new Ci,h=new Ci;if(t)for(let u=0,d=t.count;u<d;u+=3){const d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let t=0,a=e.count;t<a;t+=3)i.fromBufferAttribute(e,t+0),r.fromBufferAttribute(e,t+1),s.fromBufferAttribute(e,t+2),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),n.setXYZ(t+0,c.x,c.y,c.z),n.setXYZ(t+1,c.x,c.y,c.z),n.setXYZ(t+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ws.fromBufferAttribute(t,e),ws.normalize(),t.setXYZ(e,ws.x,ws.y,ws.z)}toNonIndexed(){function t(t,e){const n=t.array,i=t.itemSize,r=t.normalized,s=new n.constructor(e.length*i);let a=0,o=0;for(let r=0,l=e.length;r<l;r++){a=t.isInterleavedBufferAttribute?e[r]*t.data.stride+t.offset:e[r]*i;for(let t=0;t<i;t++)s[o++]=n[a++]}return new cs(s,i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Es,n=this.index.array,i=this.attributes;for(const r in i){const s=t(i[r],n);e.setAttribute(r,s)}const r=this.morphAttributes;for(const i in r){const s=[],a=r[i];for(let e=0,i=a.length;e<i;e++){const i=t(a[e],n);s.push(i)}e.morphAttributes[i]=s}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let t=0,n=s.length;t<n;t++){const n=s[t];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){const e=this.parameters;for(const n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};const e=this.index;null!==e&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const e in n){const i=n[e];t.data.attributes[e]=i.toJSON(t.data)}const i={};let r=!1;for(const e in this.morphAttributes){const n=this.morphAttributes[e],s=[];for(let e=0,i=n.length;e<i;e++){const i=n[e];s.push(i.toJSON(t.data))}s.length>0&&(i[e]=s,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return null!==a&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return(new this.constructor).copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;null!==n&&this.setIndex(n.clone(e));const i=t.attributes;for(const t in i){const n=i[t];this.setAttribute(t,n.clone(e))}const r=t.morphAttributes;for(const t in r){const n=[],i=r[t];for(let t=0,r=i.length;t<r;t++)n.push(i[t].clone(e));this.morphAttributes[t]=n}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let t=0,e=s.length;t<e;t++){const e=s[t];this.addGroup(e.start,e.count,e.materialIndex)}const a=t.boundingBox;null!==a&&(this.boundingBox=a.clone());const o=t.boundingSphere;return null!==o&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const As=new sr,Rs=new rr,Cs=new Ji,Is=new Ci,Ps=new Ci,Ls=new Ci,Us=new Ci,Ds=new Ci,Ns=new Ci,Os=new Ci,Fs=new Ci;class Bs extends Lr{constructor(t=new Es,e=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ns.set(0,0,0);for(let n=0,i=r.length;n<i;n++){const i=a[n],o=r[n];0!==i&&(Ds.fromBufferAttribute(o,t),s?Ns.addScaledVector(Ds,i):Ns.addScaledVector(Ds.sub(e),i))}e.add(Ns)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(void 0!==i){if(null===n.boundingSphere&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!1===Cs.containsPoint(Rs.origin)){if(null===Rs.intersectSphere(Cs,Is))return;if(Rs.origin.distanceToSquared(Is)>(t.far-t.near)**2)return}As.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(As),null!==n.boundingBox&&!1===Rs.intersectsBox(n.boundingBox)||this._computeIntersections(t,e,Rs)}}_computeIntersections(t,e,n){let i;const r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(null!==a)if(Array.isArray(s))for(let r=0,o=u.length;r<o;r++){const o=u[r],p=s[o.materialIndex];for(let r=Math.max(o.start,d.start),s=Math.min(a.count,Math.min(o.start+o.count,d.start+d.count));r<s;r+=3){i=zs(this,p,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=o.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),o=Math.min(a.count,d.start+d.count);r<o;r+=3){i=zs(this,s,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}else if(void 0!==o)if(Array.isArray(s))for(let r=0,a=u.length;r<a;r++){const a=u[r],p=s[a.materialIndex];for(let r=Math.max(a.start,d.start),s=Math.min(o.count,Math.min(a.start+a.count,d.start+d.count));r<s;r+=3){i=zs(this,p,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=a.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),a=Math.min(o.count,d.start+d.count);r<a;r+=3){i=zs(this,s,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}}}function zs(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Ps),t.getVertexPosition(l,Ls),t.getVertexPosition(c,Us);const h=function(t,e,n,i,r,s,a,o){let l;if(l=1===e.side?i.intersectTriangle(a,s,r,!0,o):i.intersectTriangle(r,s,a,0===e.side,o),null===l)return null;Fs.copy(o),Fs.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Fs);return c<n.near||c>n.far?null:{distance:c,point:Fs.clone(),object:t}}(t,e,n,i,Ps,Ls,Us,Os);if(h){const t=new Ci;jr.getBarycoord(Os,Ps,Ls,Us,t),r&&(h.uv=jr.getInterpolatedAttribute(r,o,l,c,t,new Jn)),s&&(h.uv1=jr.getInterpolatedAttribute(s,o,l,c,t,new Jn)),a&&(h.normal=jr.getInterpolatedAttribute(a,o,l,c,t,new Ci),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const e={a:o,b:l,c:c,normal:new Ci,materialIndex:0};jr.getNormal(Ps,Ls,Us,e.normal),h.face=e,h.barycoord=t}return h}class ks extends Es{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],h=[];let u=0,d=0;function p(t,e,n,i,r,s,p,m,f,g,v){const _=s/f,x=p/g,y=s/2,M=p/2,S=m/2,b=f+1,T=g+1;let w=0,E=0;const A=new Ci;for(let s=0;s<T;s++){const a=s*x-M;for(let o=0;o<b;o++){const u=o*_-y;A[t]=u*i,A[e]=a*r,A[n]=S,l.push(A.x,A.y,A.z),A[t]=0,A[e]=0,A[n]=m>0?1:-1,c.push(A.x,A.y,A.z),h.push(o/f),h.push(1-s/g),w+=1}}for(let t=0;t<g;t++)for(let e=0;e<f;e++){const n=u+e+b*t,i=u+e+b*(t+1),r=u+(e+1)+b*(t+1),s=u+(e+1)+b*t;o.push(n,i,s),o.push(i,r,s),E+=6}a.addGroup(d,E,v),d+=E,u+=w}p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new _s(l,3)),this.setAttribute("normal",new _s(c,3)),this.setAttribute("uv",new _s(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Hs(t){const e={};for(let n=0;n<t.length;n++){const i=Vs(t[n]);for(const t in i)e[t]=i[t]}return e}function Gs(t){const e=t.getRenderTarget();return null===e?t.outputColorSpace:!0===e.isXRRenderTarget?e.texture.colorSpace:ai.workingColorSpace}const Ws={clone:Vs,merge:Hs};class Xs extends ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==t&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=function(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const i=this.uniforms[n].value;i&&i.isTexture?e.uniforms[n]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[n]={type:"m4",value:i.toArray()}:e.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const t in this.extensions)!0===this.extensions[t]&&(n[t]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class js extends Lr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return(new this.constructor).copy(this)}}const qs=new Ci,Ys=new Jn,Zs=new Jn;class Js extends js{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=2*Hn*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(.5*Vn*this.fov);return.5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Hn*Math.atan(Math.tan(.5*Vn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qs.x,qs.y).multiplyScalar(-t/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-t/qs.z)}getViewSize(t,e){return this.getViewBounds(t,Ys,Zs),e.subVectors(Zs,Ys)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(.5*Vn*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const s=this.view;if(null!==this.view&&this.view.enabled){const t=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/t,e-=s.offsetY*n/a,i*=s.width/t,n*=s.height/a}const a=this.filmOffset;0!==a&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ks=-90;class $s extends Lr{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Js(Ks,1,t,e);i.layers=this.layers,this.add(i);const r=new Js(Ks,1,t,e);r.layers=this.layers,this.add(r);const s=new Js(Ks,1,t,e);s.layers=this.layers,this.add(s);const a=new Js(Ks,1,t,e);a.layers=this.layers,this.add(a);const o=new Js(Ks,1,t,e);o.layers=this.layers,this.add(o);const l=new Js(Ks,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,s,a,o]=e;for(const t of e)this.remove(t);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(t!==Fn)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(const t of e)this.add(t),t.updateMatrixWorld()}update(t,e){null===this.parent&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,s),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,o),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Qs extends yi{constructor(t,e,n,i,r,s,a,o,l,c){super(t=void 0!==t?t:[],e=void 0!==e?e:lt,n,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ta extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qs(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=void 0!==e.generateMipmaps&&e.generateMipmaps,this.texture.minFilter=void 0!==e.minFilter?e.minFilter:Mt}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:"\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t",fragmentShader:"\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t"},i=new ks(5,5,5),r=new Xs({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const s=new Bs(i,r),a=e.minFilter;e.minFilter===Tt&&(e.minFilter=Mt);return new $s(1,10,this).update(t,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(r)}}const ea=new Ci,na=new Ci,ia=new Kn;class ra{constructor(t=new Ci(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ea.subVectors(n,e).cross(na.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ea),i=this.normal.dot(n);if(0===i)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ia.getNormalMatrix(t),i=this.coplanarPoint(ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return(new this.constructor).copy(this)}}const sa=new Ji,aa=new Ci;class oa{constructor(t=new ra,e=new ra,n=new ra,i=new ra,r=new ra,s=new ra){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,r=i[0],s=i[1],a=i[2],o=i[3],l=i[4],c=i[5],h=i[6],u=i[7],d=i[8],p=i[9],m=i[10],f=i[11],g=i[12],v=i[13],_=i[14],x=i[15];if(n[0].setComponents(o-r,u-l,f-d,x-g).normalize(),n[1].setComponents(o+r,u+l,f+d,x+g).normalize(),n[2].setComponents(o+s,u+c,f+p,x+v).normalize(),n[3].setComponents(o-s,u-c,f-p,x-v).normalize(),n[4].setComponents(o-a,u-h,f-m,x-_).normalize(),e===On)n[5].setComponents(o+a,u+h,f+m,x+_).normalize();else{if(e!==Fn)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(a,h,m,_).normalize()}return this}intersectsObject(t){if(void 0!==t.boundingSphere)null===t.boundingSphere&&t.computeBoundingSphere(),sa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;null===e.boundingSphere&&e.computeBoundingSphere(),sa.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sa)}intersectsSprite(t){return sa.center.set(0,0,0),sa.radius=.7071067811865476,sa.applyMatrix4(t.matrixWorld),this.intersectsSphere(sa)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let t=0;t<6;t++){if(e[t].distanceToPoint(n)<i)return!1}return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(aa.x=i.normal.x>0?t.max.x:t.min.x,aa.y=i.normal.y>0?t.max.y:t.min.y,aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return(new this.constructor).copy(this)}}function la(){let t=null,e=!1,n=null,i=null;function r(e,s){n(e,s),i=t.requestAnimationFrame(r)}return{start:function(){!0!==e&&null!==n&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(t){n=t},setContext:function(e){t=e}}}function ca(t){const e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);const i=e.get(n);i&&(t.deleteBuffer(i.buffer),e.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){const t=e.get(n);return void((!t||t.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}const r=e.get(n);if(void 0===r)e.set(n,function(e,n){const i=e.array,r=e.usage,s=i.byteLength,a=t.createBuffer();let o;if(t.bindBuffer(n,a),t.bufferData(n,i,r),e.onUploadCallback(),i instanceof Float32Array)o=t.FLOAT;else if(i instanceof Uint16Array)o=e.isFloat16BufferAttribute?t.HALF_FLOAT:t.UNSIGNED_SHORT;else if(i instanceof Int16Array)o=t.SHORT;else if(i instanceof Uint32Array)o=t.UNSIGNED_INT;else if(i instanceof Int32Array)o=t.INT;else if(i instanceof Int8Array)o=t.BYTE;else if(i instanceof Uint8Array)o=t.UNSIGNED_BYTE;else{if(!(i instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+i);o=t.UNSIGNED_BYTE}return{buffer:a,type:o,bytesPerElement:i.BYTES_PER_ELEMENT,version:e.version,size:s}}(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");!function(e,n,i){const r=n.array,s=n.updateRanges;if(t.bindBuffer(i,e),0===s.length)t.bufferSubData(i,0,r);else{s.sort(((t,e)=>t.start-e.start));let e=0;for(let t=1;t<s.length;t++){const n=s[e],i=s[t];i.start<=n.start+n.count+1?n.count=Math.max(n.count,i.start+i.count-n.start):(++e,s[e]=i)}s.length=e+1;for(let e=0,n=s.length;e<n;e++){const n=s[e];t.bufferSubData(i,n.start*r.BYTES_PER_ELEMENT,r,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}(r.buffer,n,i),r.version=n.version}}}}class ha extends Es{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],m=[],f=[];for(let t=0;t<c;t++){const e=t*u-s;for(let n=0;n<l;n++){const i=n*h-r;p.push(i,-e,0),m.push(0,0,1),f.push(n/a),f.push(1-t/o)}}for(let t=0;t<o;t++)for(let e=0;e<a;e++){const n=e+l*t,i=e+l*(t+1),r=e+1+l*(t+1),s=e+1+l*t;d.push(n,i,s),d.push(i,r,s)}this.setIndex(d),this.setAttribute("position",new _s(p,3)),this.setAttribute("normal",new _s(m,3)),this.setAttribute("uv",new _s(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ha(t.width,t.height,t.widthSegments,t.heightSegments)}}const ua={alphahash_fragment:"#ifdef USE_ALPHAHASH\n\tif ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",alphahash_pars_fragment:"#ifdef USE_ALPHAHASH\n\tconst float ALPHA_HASH_SCALE = 0.05;\n\tfloat hash2D( vec2 value ) {\n\t\treturn fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n\t}\n\tfloat hash3D( vec3 value ) {\n\t\treturn hash2D( vec2( hash2D( value.xy ), value.z ) );\n\t}\n\tfloat getAlphaHashThreshold( vec3 position ) {\n\t\tfloat maxDeriv = max(\n\t\t\tlength( dFdx( position.xyz ) ),\n\t\t\tlength( dFdy( position.xyz ) )\n\t\t);\n\t\tfloat pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n\t\tvec2 pixScales = vec2(\n\t\t\texp2( floor( log2( pixScale ) ) ),\n\t\t\texp2( ceil( log2( pixScale ) ) )\n\t\t);\n\t\tvec2 alpha = vec2(\n\t\t\thash3D( floor( pixScales.x * position.xyz ) ),\n\t\t\thash3D( floor( pixScales.y * position.xyz ) )\n\t\t);\n\t\tfloat lerpFactor = fract( log2( pixScale ) );\n\t\tfloat x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n\t\tfloat a = min( lerpFactor, 1.0 - lerpFactor );\n\t\tvec3 cases = vec3(\n\t\t\tx * x / ( 2.0 * a * ( 1.0 - a ) ),\n\t\t\t( x - 0.5 * a ) / ( 1.0 - a ),\n\t\t\t1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n\t\t);\n\t\tfloat threshold = ( x < ( 1.0 - a ) )\n\t\t\t? ( ( x < a ) ? cases.x : cases.y )\n\t\t\t: cases.z;\n\t\treturn clamp( threshold , 1.0e-6, 1.0 );\n\t}\n#endif",alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef USE_ALPHATEST\n\t#ifdef ALPHA_TO_COVERAGE\n\tdiffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n\tif ( diffuseColor.a == 0.0 ) discard;\n\t#else\n\tif ( diffuseColor.a < alphaTest ) discard;\n\t#endif\n#endif",alphatest_pars_fragment:"#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_CLEARCOAT ) \n\t\tclearcoatSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_SHEEN ) \n\t\tsheenSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",batching_pars_vertex:"#ifdef USE_BATCHING\n\t#if ! defined( GL_ANGLE_multi_draw )\n\t#define gl_DrawID _gl_DrawID\n\tuniform int _gl_DrawID;\n\t#endif\n\tuniform highp sampler2D batchingTexture;\n\tuniform highp usampler2D batchingIdTexture;\n\tmat4 getBatchingMatrix( const in float i ) {\n\t\tint size = textureSize( batchingTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n\tfloat getIndirectIndex( const in int i ) {\n\t\tint size = textureSize( batchingIdTexture, 0 ).x;\n\t\tint x = i % size;\n\t\tint y = i / size;\n\t\treturn float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n\t}\n#endif\n#ifdef USE_BATCHING_COLOR\n\tuniform sampler2D batchingColorTexture;\n\tvec3 getBatchingColor( const in float i ) {\n\t\tint size = textureSize( batchingColorTexture, 0 ).x;\n\t\tint j = int( i );\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\treturn texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n\t}\n#endif",batching_vertex:"#ifdef USE_BATCHING\n\tmat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif",begin_vertex:"vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n\tvPosition = vec3( position );\n#endif",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated",iridescence_fragment:"#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\treturn vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n\t\tvec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#ifdef ALPHA_TO_COVERAGE\n\t\tfloat distanceToPlane, distanceGradient;\n\t\tfloat clipOpacity = 1.0;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tdistanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n\t\t\tdistanceGradient = fwidth( distanceToPlane ) / 2.0;\n\t\t\tclipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n\t\t\tif ( clipOpacity == 0.0 ) discard;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\t\tfloat unionClipOpacity = 1.0;\n\t\t\t#pragma unroll_loop_start\n\t\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\t\tplane = clippingPlanes[ i ];\n\t\t\t\tdistanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n\t\t\t\tdistanceGradient = fwidth( distanceToPlane ) / 2.0;\n\t\t\t\tunionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n\t\t\t}\n\t\t\t#pragma unroll_loop_end\n\t\t\tclipOpacity *= 1.0 - unionClipOpacity;\n\t\t#endif\n\t\tdiffuseColor.a *= clipOpacity;\n\t\tif ( diffuseColor.a == 0.0 ) discard;\n\t#else\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\t\tbool clipped = true;\n\t\t\t#pragma unroll_loop_start\n\t\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\t\tplane = clippingPlanes[ i ];\n\t\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t\t}\n\t\t\t#pragma unroll_loop_end\n\t\t\tif ( clipped ) discard;\n\t\t#endif\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",color_fragment:"#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n\tvarying vec3 vColor;\n#endif",color_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n\tvec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n\tvColor.xyz *= batchingColor.xyz;\n#endif",common:"#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n\tvarying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n\tmat3 bm = mat3( batchingMatrix );\n\ttransformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n\ttransformedNormal = bm * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = bm * transformedTangent;\n\t#endif\n#endif\n#ifdef USE_INSTANCING\n\tmat3 im = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n\ttransformedNormal = im * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = im * transformedTangent;\n\t#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\ttransformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n\t\temissiveColor = sRGBTransferEOTF( emissiveColor );\n\t#endif\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:"vec4 LinearTransferOETF( in vec4 value ) {\n\treturn value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\tuniform mat3 envMapRotation;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_fragment:"LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",lights_lambert_pars_fragment:"varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert",lights_pars_begin:"uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n\tuniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\tif ( cutoffDistance > 0.0 ) {\n\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t}\n\treturn distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif",lights_toon_fragment:"ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",lights_toon_pars_fragment:"varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n\tmaterial.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tif( material.anisotropy == 0.0 ) {\n\t\tanisotropyV = vec2( 1.0, 0.0 );\n\t} else {\n\t\tanisotropyV /= material.anisotropy;\n\t\tmaterial.anisotropy = saturate( material.anisotropy );\n\t}\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\tfloat dispersion;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometryNormal;\n\t\tvec3 viewDir = geometryViewDir;\n\t\tvec3 position = geometryPosition;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n\tgeometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometryViewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometryPosition, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometryPosition, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\t#if defined( USE_LIGHT_PROBES )\n\t\tirradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n\t#endif\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometryNormal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF )\n\tgl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\tvFragDepth = 1.0 + gl_Position.w;\n\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",map_particle_pars_fragment:"#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphinstance_vertex:"#ifdef USE_INSTANCING_MORPH\n\tfloat morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\tfloat morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\tmorphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n\t}\n#endif",morphcolor_vertex:"#if defined( USE_MORPHCOLORS )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t}\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\t#ifndef USE_INSTANCING_MORPH\n\t\tuniform float morphTargetBaseInfluence;\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t#endif\n\tuniform sampler2DArray morphTargetsTexture;\n\tuniform ivec2 morphTargetsTextureSize;\n\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t}\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t}\n#endif",normal_fragment_begin:"float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal,\n\t\t#if defined( USE_NORMALMAP )\n\t\t\tvNormalMapUv\n\t\t#elif defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tvClearcoatNormalMapUv\n\t\t#else\n\t\t\tvUv\n\t\t#endif\n\t\t);\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 nonPerturbedNormal = normal;",normal_fragment_maps:"#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",normal_pars_fragment:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_pars_vertex:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_vertex:"#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = nonPerturbedNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",clearcoat_pars_fragment:"#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif",iridescence_pars_fragment:"#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif",opaque_fragment:"#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n\tif( v <= 0.0 )\n\t\treturn vec4( 0., 0., 0., 0. );\n\tif( v >= 1.0 )\n\t\treturn vec4( 1., 1., 1., 1. );\n\tfloat vuf;\n\tfloat af = modf( v * PackFactors.a, vuf );\n\tfloat bf = modf( vuf * ShiftRight8, vuf );\n\tfloat gf = modf( vuf * ShiftRight8, vuf );\n\treturn vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n\tif( v <= 0.0 )\n\t\treturn vec3( 0., 0., 0. );\n\tif( v >= 1.0 )\n\t\treturn vec3( 1., 1., 1. );\n\tfloat vuf;\n\tfloat bf = modf( v * PackFactors.b, vuf );\n\tfloat gf = modf( vuf * ShiftRight8, vuf );\n\treturn vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n\tif( v <= 0.0 )\n\t\treturn vec2( 0., 0. );\n\tif( v >= 1.0 )\n\t\treturn vec2( 1., 1. );\n\tfloat vuf;\n\tfloat gf = modf( v * 256., vuf );\n\treturn vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n\treturn dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n\treturn v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n\tmvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn mix( 1.0, shadow, shadowIntensity );\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tfloat shadow = 1.0;\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\t\n\t\tfloat lightToPositionLength = length( lightToPosition );\n\t\tif ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n\t\t\tfloat dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\t\tdp += shadowBias;\n\t\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\t\tshadow = (\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t\t) * ( 1.0 / 9.0 );\n\t\t\t#else\n\t\t\t\tshadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t\t#endif\n\t\t}\n\t\treturn mix( 1.0, shadow, shadowIntensity );\n\t}\n#endif",shadowmap_pars_vertex:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tint size = textureSize( boneTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.6605, - 0.1246, - 0.0182 ),\n\tvec3( - 0.5876, 1.1329, - 0.1006 ),\n\tvec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n\tvec3( 0.6274, 0.0691, 0.0164 ),\n\tvec3( 0.3293, 0.9195, 0.0880 ),\n\tvec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n\tvec3 x2 = x * x;\n\tvec3 x4 = x2 * x2;\n\treturn + 15.5 * x4 * x2\n\t\t- 40.14 * x4 * x\n\t\t+ 31.96 * x4\n\t\t- 6.868 * x2 * x\n\t\t+ 0.4298 * x2\n\t\t+ 0.1191 * x\n\t\t- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n\tconst mat3 AgXInsetMatrix = mat3(\n\t\tvec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n\t\tvec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n\t\tvec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n\t);\n\tconst mat3 AgXOutsetMatrix = mat3(\n\t\tvec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n\t\tvec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n\t\tvec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n\t);\n\tconst float AgxMinEv = - 12.47393;\tconst float AgxMaxEv = 4.026069;\n\tcolor *= toneMappingExposure;\n\tcolor = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n\tcolor = AgXInsetMatrix * color;\n\tcolor = max( color, 1e-10 );\tcolor = log2( color );\n\tcolor = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n\tcolor = clamp( color, 0.0, 1.0 );\n\tcolor = agxDefaultContrastApprox( color );\n\tcolor = AgXOutsetMatrix * color;\n\tcolor = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n\tcolor = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n\tcolor = clamp( color, 0.0, 1.0 );\n\treturn color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n\tconst float StartCompression = 0.8 - 0.04;\n\tconst float Desaturation = 0.15;\n\tcolor *= toneMappingExposure;\n\tfloat x = min( color.r, min( color.g, color.b ) );\n\tfloat offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n\tcolor -= offset;\n\tfloat peak = max( color.r, max( color.g, color.b ) );\n\tif ( peak < StartCompression ) return color;\n\tfloat d = 1. - StartCompression;\n\tfloat newPeak = 1. - d * d / ( peak + d - StartCompression );\n\tcolor *= newPeak / peak;\n\tfloat g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n\treturn mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",transmission_fragment:"#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",transmission_pars_fragment:"#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec4 transmittedLight;\n\t\tvec3 transmittance;\n\t\t#ifdef USE_DISPERSION\n\t\t\tfloat halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n\t\t\tvec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n\t\t\tfor ( int i = 0; i < 3; i ++ ) {\n\t\t\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n\t\t\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\t\n\t\t\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\t\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\t\t\trefractionCoords += 1.0;\n\t\t\t\trefractionCoords /= 2.0;\n\t\t\n\t\t\t\tvec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n\t\t\t\ttransmittedLight[ i ] = transmissionSample[ i ];\n\t\t\t\ttransmittedLight.a += transmissionSample.a;\n\t\t\t\ttransmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n\t\t\t}\n\t\t\ttransmittedLight.a /= 3.0;\n\t\t\n\t\t#else\n\t\t\n\t\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\t\trefractionCoords += 1.0;\n\t\t\trefractionCoords /= 2.0;\n\t\t\ttransmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\t\ttransmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\t\n\t\t#endif\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif",uv_pars_fragment:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_pars_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_BATCHING\n\t\tworldPosition = batchingMatrix * worldPosition;\n\t#endif\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",background_frag:"uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\ttexColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",backgroundCube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",backgroundCube_frag:"#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",cube_frag:"uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",depth_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#include <morphinstance_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <clipping_planes_fragment>\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#elif DEPTH_PACKING == 3202\n\t\tgl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n\t#elif DEPTH_PACKING == 3203\n\t\tgl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n\t#endif\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#include <morphinstance_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <clipping_planes_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",meshbasic_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshnormal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",meshnormal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n\tuniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n\t#endif\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshtoon_vert:"#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshtoon_frag:"#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",shadow_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix[ 3 ];\n\tvec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}"},da={common:{diffuse:{value:new Kr(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kn},alphaMap:{value:null},alphaMapTransform:{value:new Kn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kn}},envmap:{envMap:{value:null},envMapRotation:{value:new Kn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kn},normalScale:{value:new Jn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kr(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kr(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kn},alphaTest:{value:0},uvTransform:{value:new Kn}},sprite:{diffuse:{value:new Kr(16777215)},opacity:{value:1},center:{value:new Jn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kn},alphaMap:{value:null},alphaMapTransform:{value:new Kn},alphaTest:{value:0}}},pa={basic:{uniforms:Hs([da.common,da.specularmap,da.envmap,da.aomap,da.lightmap,da.fog]),vertexShader:ua.meshbasic_vert,fragmentShader:ua.meshbasic_frag},lambert:{uniforms:Hs([da.common,da.specularmap,da.envmap,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.fog,da.lights,{emissive:{value:new Kr(0)}}]),vertexShader:ua.meshlambert_vert,fragmentShader:ua.meshlambert_frag},phong:{uniforms:Hs([da.common,da.specularmap,da.envmap,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.fog,da.lights,{emissive:{value:new Kr(0)},specular:{value:new Kr(1118481)},shininess:{value:30}}]),vertexShader:ua.meshphong_vert,fragmentShader:ua.meshphong_frag},standard:{uniforms:Hs([da.common,da.envmap,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.roughnessmap,da.metalnessmap,da.fog,da.lights,{emissive:{value:new Kr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ua.meshphysical_vert,fragmentShader:ua.meshphysical_frag},toon:{uniforms:Hs([da.common,da.aomap,da.lightmap,da.emissivemap,da.bumpmap,da.normalmap,da.displacementmap,da.gradientmap,da.fog,da.lights,{emissive:{value:new Kr(0)}}]),vertexShader:ua.meshtoon_vert,fragmentShader:ua.meshtoon_frag},matcap:{uniforms:Hs([da.common,da.bumpmap,da.normalmap,da.displacementmap,da.fog,{matcap:{value:null}}]),vertexShader:ua.meshmatcap_vert,fragmentShader:ua.meshmatcap_frag},points:{uniforms:Hs([da.points,da.fog]),vertexShader:ua.points_vert,fragmentShader:ua.points_frag},dashed:{uniforms:Hs([da.common,da.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ua.linedashed_vert,fragmentShader:ua.linedashed_frag},depth:{uniforms:Hs([da.common,da.displacementmap]),vertexShader:ua.depth_vert,fragmentShader:ua.depth_frag},normal:{uniforms:Hs([da.common,da.bumpmap,da.normalmap,da.displacementmap,{opacity:{value:1}}]),vertexShader:ua.meshnormal_vert,fragmentShader:ua.meshnormal_frag},sprite:{uniforms:Hs([da.sprite,da.fog]),vertexShader:ua.sprite_vert,fragmentShader:ua.sprite_frag},background:{uniforms:{uvTransform:{value:new Kn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ua.background_vert,fragmentShader:ua.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kn}},vertexShader:ua.backgroundCube_vert,fragmentShader:ua.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ua.cube_vert,fragmentShader:ua.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ua.equirect_vert,fragmentShader:ua.equirect_frag},distanceRGBA:{uniforms:Hs([da.common,da.displacementmap,{referencePosition:{value:new Ci},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ua.distanceRGBA_vert,fragmentShader:ua.distanceRGBA_frag},shadow:{uniforms:Hs([da.lights,da.fog,{color:{value:new Kr(0)},opacity:{value:1}}]),vertexShader:ua.shadow_vert,fragmentShader:ua.shadow_frag}};pa.physical={uniforms:Hs([pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kn},clearcoatNormalScale:{value:new Jn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kn},sheen:{value:0},sheenColor:{value:new Kr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kn},transmissionSamplerSize:{value:new Jn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kn},attenuationDistance:{value:0},attenuationColor:{value:new Kr(0)},specularColor:{value:new Kr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kn},anisotropyVector:{value:new Jn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kn}}]),vertexShader:ua.meshphysical_vert,fragmentShader:ua.meshphysical_frag};const ma={r:0,b:0,g:0},fa=new fr,ga=new sr;function va(t,e,n,i,r,s,a){const o=new Kr(0);let l,c,h=!0===s?0:1,u=null,d=0,p=null;function m(t){let i=!0===t.isScene?t.background:null;if(i&&i.isTexture){i=(t.backgroundBlurriness>0?n:e).get(i)}return i}function f(e,n){e.getRGB(ma,Gs(t)),i.buffers.color.setClear(ma.r,ma.g,ma.b,n,a)}return{getClearColor:function(){return o},setClearColor:function(t,e=1){o.set(t),h=e,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(t){h=t,f(o,h)},render:function(e){let n=!1;const r=m(e);null===r?f(o,h):r&&r.isColor&&(f(r,1),n=!0);const s=t.xr.getEnvironmentBlendMode();"additive"===s?i.buffers.color.setClear(0,0,0,1,a):"alpha-blend"===s&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||n)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(e,n){const i=m(n);i&&(i.isCubeTexture||i.mapping===dt)?(void 0===c&&(c=new Bs(new ks(1,1,1),new Xs({name:"BackgroundCubeMaterial",uniforms:Vs(pa.backgroundCube.uniforms),vertexShader:pa.backgroundCube.vertexShader,fragmentShader:pa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),fa.copy(n.backgroundRotation),fa.x*=-1,fa.y*=-1,fa.z*=-1,i.isCubeTexture&&!1===i.isRenderTargetTexture&&(fa.y*=-1,fa.z*=-1),c.material.uniforms.envMap.value=i,c.material.uniforms.flipEnvMap.value=i.isCubeTexture&&!1===i.isRenderTargetTexture?-1:1,c.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ga.makeRotationFromEuler(fa)),c.material.toneMapped=ai.getTransfer(i.colorSpace)!==Qe,u===i&&d===i.version&&p===t.toneMapping||(c.material.needsUpdate=!0,u=i,d=i.version,p=t.toneMapping),c.layers.enableAll(),e.unshift(c,c.geometry,c.material,0,0,null)):i&&i.isTexture&&(void 0===l&&(l=new Bs(new ha(2,2),new Xs({name:"BackgroundMaterial",uniforms:Vs(pa.background.uniforms),vertexShader:pa.background.vertexShader,fragmentShader:pa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=ai.getTransfer(i.colorSpace)!==Qe,!0===i.matrixAutoUpdate&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),u===i&&d===i.version&&p===t.toneMapping||(l.material.needsUpdate=!0,u=i,d=i.version,p=t.toneMapping),l.layers.enableAll(),e.unshift(l,l.geometry,l.material,0,0,null))}}}function _a(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,a=!1;function o(e){return t.bindVertexArray(e)}function l(e){return t.deleteVertexArray(e)}function c(t){const e=[],i=[],r=[];for(let t=0;t<n;t++)e[t]=0,i[t]=0,r[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:e,enabledAttributes:i,attributeDivisors:r,object:t,attributes:{},index:null}}function h(){const t=s.newAttributes;for(let e=0,n=t.length;e<n;e++)t[e]=0}function u(t){d(t,0)}function d(e,n){const i=s.newAttributes,r=s.enabledAttributes,a=s.attributeDivisors;i[e]=1,0===r[e]&&(t.enableVertexAttribArray(e),r[e]=1),a[e]!==n&&(t.vertexAttribDivisor(e,n),a[e]=n)}function p(){const e=s.newAttributes,n=s.enabledAttributes;for(let i=0,r=n.length;i<r;i++)n[i]!==e[i]&&(t.disableVertexAttribArray(i),n[i]=0)}function m(e,n,i,r,s,a,o){!0===o?t.vertexAttribIPointer(e,n,i,s,a):t.vertexAttribPointer(e,n,i,r,s,a)}function f(){g(),a=!0,s!==r&&(s=r,o(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(n,r,l,f,g){let v=!1;const _=function(e,n,r){const s=!0===r.wireframe;let a=i[e.id];void 0===a&&(a={},i[e.id]=a);let o=a[n.id];void 0===o&&(o={},a[n.id]=o);let l=o[s];void 0===l&&(l=c(t.createVertexArray()),o[s]=l);return l}(f,l,r);s!==_&&(s=_,o(s.object)),v=function(t,e,n,i){const r=s.attributes,a=e.attributes;let o=0;const l=n.getAttributes();for(const e in l){if(l[e].location>=0){const n=r[e];let i=a[e];if(void 0===i&&("instanceMatrix"===e&&t.instanceMatrix&&(i=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(i=t.instanceColor)),void 0===n)return!0;if(n.attribute!==i)return!0;if(i&&n.data!==i.data)return!0;o++}}return s.attributesNum!==o||s.index!==i}(n,f,l,g),v&&function(t,e,n,i){const r={},a=e.attributes;let o=0;const l=n.getAttributes();for(const e in l){if(l[e].location>=0){let n=a[e];void 0===n&&("instanceMatrix"===e&&t.instanceMatrix&&(n=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(n=t.instanceColor));const i={};i.attribute=n,n&&n.data&&(i.data=n.data),r[e]=i,o++}}s.attributes=r,s.attributesNum=o,s.index=i}(n,f,l,g),null!==g&&e.update(g,t.ELEMENT_ARRAY_BUFFER),(v||a)&&(a=!1,function(n,i,r,s){h();const a=s.attributes,o=r.getAttributes(),l=i.defaultAttributeValues;for(const i in o){const r=o[i];if(r.location>=0){let o=a[i];if(void 0===o&&("instanceMatrix"===i&&n.instanceMatrix&&(o=n.instanceMatrix),"instanceColor"===i&&n.instanceColor&&(o=n.instanceColor)),void 0!==o){const i=o.normalized,a=o.itemSize,l=e.get(o);if(void 0===l)continue;const c=l.buffer,h=l.type,p=l.bytesPerElement,f=h===t.INT||h===t.UNSIGNED_INT||o.gpuType===It;if(o.isInterleavedBufferAttribute){const e=o.data,l=e.stride,g=o.offset;if(e.isInstancedInterleavedBuffer){for(let t=0;t<r.locationSize;t++)d(r.location+t,e.meshPerAttribute);!0!==n.isInstancedMesh&&void 0===s._maxInstanceCount&&(s._maxInstanceCount=e.meshPerAttribute*e.count)}else for(let t=0;t<r.locationSize;t++)u(r.location+t);t.bindBuffer(t.ARRAY_BUFFER,c);for(let t=0;t<r.locationSize;t++)m(r.location+t,a/r.locationSize,h,i,l*p,(g+a/r.locationSize*t)*p,f)}else{if(o.isInstancedBufferAttribute){for(let t=0;t<r.locationSize;t++)d(r.location+t,o.meshPerAttribute);!0!==n.isInstancedMesh&&void 0===s._maxInstanceCount&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let t=0;t<r.locationSize;t++)u(r.location+t);t.bindBuffer(t.ARRAY_BUFFER,c);for(let t=0;t<r.locationSize;t++)m(r.location+t,a/r.locationSize,h,i,a*p,a/r.locationSize*t*p,f)}}else if(void 0!==l){const e=l[i];if(void 0!==e)switch(e.length){case 2:t.vertexAttrib2fv(r.location,e);break;case 3:t.vertexAttrib3fv(r.location,e);break;case 4:t.vertexAttrib4fv(r.location,e);break;default:t.vertexAttrib1fv(r.location,e)}}}}p()}(n,r,l,f),null!==g&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(g).buffer))},reset:f,resetDefaultState:g,dispose:function(){f();for(const t in i){const e=i[t];for(const t in e){const n=e[t];for(const t in n)l(n[t].object),delete n[t];delete e[t]}delete i[t]}},releaseStatesOfGeometry:function(t){if(void 0===i[t.id])return;const e=i[t.id];for(const t in e){const n=e[t];for(const t in n)l(n[t].object),delete n[t];delete e[t]}delete i[t.id]},releaseStatesOfProgram:function(t){for(const e in i){const n=i[e];if(void 0===n[t.id])continue;const r=n[t.id];for(const t in r)l(r[t].object),delete r[t];delete n[t.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function xa(t,e,n){let i;function r(e,r,s){0!==s&&(t.drawArraysInstanced(i,e,r,s),n.update(r,i,s))}this.setMode=function(t){i=t},this.render=function(e,r){t.drawArrays(i,e,r),n.update(r,i,1)},this.renderInstances=r,this.renderMultiDraw=function(t,r,s){if(0===s)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,t,0,r,0,s);let a=0;for(let t=0;t<s;t++)a+=r[t];n.update(a,i,1)},this.renderMultiDrawInstances=function(t,s,a,o){if(0===a)return;const l=e.get("WEBGL_multi_draw");if(null===l)for(let e=0;e<t.length;e++)r(t[e],s[e],o[e]);else{l.multiDrawArraysInstancedWEBGL(i,t,0,s,0,o,0,a);let e=0;for(let t=0;t<a;t++)e+=s[t]*o[t];n.update(e,i,1)}}}function ya(t,e,n,i){let r;function s(e){if("highp"===e){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=void 0!==n.precision?n.precision:"highp";const o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);const l=!0===n.logarithmicDepthBuffer,c=!0===n.reverseDepthBuffer&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(void 0!==r)return r;if(!0===e.has("EXT_texture_filter_anisotropic")){const n=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(e){return e===kt||i.convert(e)===t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){const r=n===Ut&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(n!==Et&&i.convert(n)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==Lt&&!r)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxCubemapSize:t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:t.getParameter(t.MAX_VERTEX_ATTRIBS),maxVertexUniforms:t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:t.getParameter(t.MAX_VARYING_VECTORS),maxFragmentUniforms:t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:t.getParameter(t.MAX_SAMPLES)}}function Ma(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new ra,o=new Kn,l={value:null,needsUpdate:!1};function c(t,n,i,r){const s=null!==t?t.length:0;let c=null;if(0!==s){if(c=l.value,!0!==r||null===c){const e=i+4*s,r=n.matrixWorldInverse;o.getNormalMatrix(r),(null===c||c.length<e)&&(c=new Float32Array(e));for(let e=0,n=i;e!==s;++e,n+=4)a.copy(t[e]).applyMatrix4(r,o),a.normal.toArray(c,n),c[n+3]=a.constant}l.value=c,l.needsUpdate=!0}return e.numPlanes=s,e.numIntersection=0,c}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,e){const n=0!==t.length||e||0!==i||r;return r=e,i=t.length,n},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(t,e){n=c(t,e,0)},this.setState=function(a,o,h){const u=a.clippingPlanes,d=a.clipIntersection,p=a.clipShadows,m=t.get(a);if(!r||null===u||0===u.length||s&&!p)s?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0);e.numPlanes=i,e.numIntersection=0}();else{const t=s?0:i,e=4*t;let r=m.clippingState||null;l.value=r,r=c(u,o,e,h);for(let t=0;t!==e;++t)r[t]=n[t];m.clippingState=r,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=t}}}function Sa(t){let e=new WeakMap;function n(t,e){return e===ht?t.mapping=lt:e===ut&&(t.mapping=ct),t}function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping;if(s===ht||s===ut){if(e.has(r)){return n(e.get(r).texture,r.mapping)}{const s=r.image;if(s&&s.height>0){const a=new ta(s.height);return a.fromEquirectangularTexture(t,r),e.set(r,a),r.addEventListener("dispose",i),n(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}class ba extends js{constructor(t=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,s){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,s=n+t,a=i+e,o=i-e;if(null!==this.view&&this.view.enabled){const t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=t*this.view.offsetX,s=r+t*this.view.width,a-=e*this.view.offsetY,o=a-e*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}const Ta=[.125,.215,.35,.446,.526,.582],wa=20,Ea=new ba,Aa=new Kr;let Ra=null,Ca=0,Ia=0,Pa=!1;const La=(1+Math.sqrt(5))/2,Ua=1/La,Da=[new Ci(-La,Ua,0),new Ci(La,Ua,0),new Ci(-Ua,0,La),new Ci(Ua,0,La),new Ci(0,La,-Ua),new Ci(0,La,Ua),new Ci(-1,1,-1),new Ci(1,1,-1),new Ci(-1,1,1),new Ci(1,1,1)];class Na{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){null===this._cubemapMaterial&&(this._cubemapMaterial=za(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){null===this._equirectMaterial&&(this._equirectMaterial=Ba(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),null!==this._cubemapMaterial&&this._cubemapMaterial.dispose(),null!==this._equirectMaterial&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){null!==this._blurMaterial&&this._blurMaterial.dispose(),null!==this._pingPongRenderTarget&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ca,Ia),this._renderer.xr.enabled=Pa,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lt||t.mapping===ct?this._setSize(0===t.image.length?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Ut,format:kt,colorSpace:Ke,depthBuffer:!1},i=Oa(t,e,n);if(null===this._pingPongRenderTarget||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){null!==this._pingPongRenderTarget&&this._dispose(),this._pingPongRenderTarget=Oa(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(t){const e=[],n=[],i=[];let r=t;const s=t-4+1+Ta.length;for(let a=0;a<s;a++){const s=Math.pow(2,r);n.push(s);let o=1/s;a>t-4?o=Ta[a-t+4-1]:0===a&&(o=0),i.push(o);const l=1/(s-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,p=6,m=3,f=2,g=1,v=new Float32Array(m*p*d),_=new Float32Array(f*p*d),x=new Float32Array(g*p*d);for(let t=0;t<d;t++){const e=t%3*2/3-1,n=t>2?0:-1,i=[e,n,0,e+2/3,n,0,e+2/3,n+1,0,e,n,0,e+2/3,n+1,0,e,n+1,0];v.set(i,m*p*t),_.set(u,f*p*t);const r=[t,t,t,t,t,t];x.set(r,g*p*t)}const y=new Es;y.setAttribute("position",new cs(v,m)),y.setAttribute("uv",new cs(_,f)),y.setAttribute("faceIndex",new cs(x,g)),e.push(y),r>4&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}(i)),this._blurMaterial=function(t,e,n){const i=new Float32Array(wa),r=new Ci(0,1,0),s=new Xs({name:"SphericalGaussianBlur",defines:{n:wa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ka(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1});return s}(i,t,e)}return i}_compileMaterial(t){const e=new Bs(this._lodPlanes[0],t);this._renderer.compile(e,Ea)}_sceneToCubeUV(t,e,n,i){const r=new Js(90,1,e,n),s=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,c=o.toneMapping;o.getClearColor(Aa),o.toneMapping=0,o.autoClear=!1;const h=new es({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Bs(new ks,h);let d=!1;const p=t.background;p?p.isColor&&(h.color.copy(p),t.background=null,d=!0):(h.color.copy(Aa),d=!0);for(let e=0;e<6;e++){const n=e%3;0===n?(r.up.set(0,s[e],0),r.lookAt(a[e],0,0)):1===n?(r.up.set(0,0,s[e]),r.lookAt(0,a[e],0)):(r.up.set(0,s[e],0),r.lookAt(0,0,a[e]));const l=this._cubeSize;Fa(i,n*l,e>2?l:0,l,l),o.setRenderTarget(i),d&&o.render(u,r),o.render(t,r)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=c,o.autoClear=l,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===lt||t.mapping===ct;i?(null===this._cubemapMaterial&&(this._cubemapMaterial=za()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===t.isRenderTargetTexture?-1:1):null===this._equirectMaterial&&(this._equirectMaterial=Ba());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new Bs(this._lodPlanes[0],r);r.uniforms.envMap.value=t;const a=this._cubeSize;Fa(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(s,Ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let e=1;e<i;e++){const n=Math.sqrt(this._sigmas[e]*this._sigmas[e]-this._sigmas[e-1]*this._sigmas[e-1]),r=Da[(i-e-1)%Da.length];this._blur(t,e-1,e,n,r)}e.autoClear=n}_blur(t,e,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,i,"latitudinal",r),this._halfBlur(s,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,s,a){const o=this._renderer,l=this._blurMaterial;"latitudinal"!==s&&"longitudinal"!==s&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new Bs(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,p=r/d,m=isFinite(r)?1+Math.floor(3*p):wa;m>wa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);const f=[];let g=0;for(let t=0;t<wa;++t){const e=t/p,n=Math.exp(-e*e/2);f.push(n),0===t?g+=n:t<m&&(g+=2*n)}for(let t=0;t<f.length;t++)f[t]=f[t]/g;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value="latitudinal"===s,a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=d,h.mipInt.value=v-n;const _=this._sizeLods[i];Fa(e,3*_*(i>v-4?i-v+4:0),4*(this._cubeSize-_),3*_,2*_),o.setRenderTarget(e),o.render(c,Ea)}}function Oa(t,e,n){const i=new bi(t,e,n);return i.texture.mapping=dt,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Ba(){return new Xs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ka(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function za(){return new Xs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ka(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function ka(){return"\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t"}function Va(t){let e=new WeakMap,n=null;function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping,a=s===ht||s===ut,o=s===lt||s===ct;if(a||o){let s=e.get(r);const l=void 0!==s?s.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return null===n&&(n=new Na(t)),s=a?n.fromEquirectangular(r,s):n.fromCubemap(r,s),s.texture.pmremVersion=r.pmremVersion,e.set(r,s),s.texture;if(void 0!==s)return s.texture;{const l=r.image;return a&&l&&l.height>0||o&&l&&function(t){let e=0;const n=6;for(let i=0;i<n;i++)void 0!==t[i]&&e++;return e===n}(l)?(null===n&&(n=new Na(t)),s=a?n.fromEquirectangular(r):n.fromCubemap(r),s.texture.pmremVersion=r.pmremVersion,e.set(r,s),r.addEventListener("dispose",i),s.texture):null}}}return r},dispose:function(){e=new WeakMap,null!==n&&(n.dispose(),n=null)}}}function Ha(t){const e={};function n(n){if(void 0!==e[n])return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(t){return null!==n(t)},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(t){const e=n(t);return null===e&&si("THREE.WebGLRenderer: "+t+" extension not supported."),e}}}function Ga(t,e,n,i){const r={},s=new WeakMap;function a(t){const o=t.target;null!==o.index&&e.remove(o.index);for(const t in o.attributes)e.remove(o.attributes[t]);for(const t in o.morphAttributes){const n=o.morphAttributes[t];for(let t=0,i=n.length;t<i;t++)e.remove(n[t])}o.removeEventListener("dispose",a),delete r[o.id];const l=s.get(o);l&&(e.remove(l),s.delete(o)),i.releaseStatesOfGeometry(o),!0===o.isInstancedBufferGeometry&&delete o._maxInstanceCount,n.memory.geometries--}function o(t){const n=[],i=t.index,r=t.attributes.position;let a=0;if(null!==i){const t=i.array;a=i.version;for(let e=0,i=t.length;e<i;e+=3){const i=t[e+0],r=t[e+1],s=t[e+2];n.push(i,r,r,s,s,i)}}else{if(void 0===r)return;{const t=r.array;a=r.version;for(let e=0,i=t.length/3-1;e<i;e+=3){const t=e+0,i=e+1,r=e+2;n.push(t,i,i,r,r,t)}}}const o=new(Qn(n)?gs:ms)(n,1);o.version=a;const l=s.get(t);l&&e.remove(l),s.set(t,o)}return{get:function(t,e){return!0===r[e.id]||(e.addEventListener("dispose",a),r[e.id]=!0,n.memory.geometries++),e},update:function(n){const i=n.attributes;for(const n in i)e.update(i[n],t.ARRAY_BUFFER);const r=n.morphAttributes;for(const n in r){const i=r[n];for(let n=0,r=i.length;n<r;n++)e.update(i[n],t.ARRAY_BUFFER)}},getWireframeAttribute:function(t){const e=s.get(t);if(e){const n=t.index;null!==n&&e.version<n.version&&o(t)}else o(t);return s.get(t)}}}function Wa(t,e,n){let i,r,s;function a(e,a,o){0!==o&&(t.drawElementsInstanced(i,a,r,e*s,o),n.update(a,i,o))}this.setMode=function(t){i=t},this.setIndex=function(t){r=t.type,s=t.bytesPerElement},this.render=function(e,a){t.drawElements(i,a,r,e*s),n.update(a,i,1)},this.renderInstances=a,this.renderMultiDraw=function(t,s,a){if(0===a)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,s,0,r,t,0,a);let o=0;for(let t=0;t<a;t++)o+=s[t];n.update(o,i,1)},this.renderMultiDrawInstances=function(t,o,l,c){if(0===l)return;const h=e.get("WEBGL_multi_draw");if(null===h)for(let e=0;e<t.length;e++)a(t[e]/s,o[e],c[e]);else{h.multiDrawElementsInstancedWEBGL(i,o,0,r,t,0,c,0,l);let e=0;for(let t=0;t<l;t++)e+=o[t]*c[t];n.update(e,i,1)}}}function Xa(t){const e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function ja(t,e,n){const i=new WeakMap,r=new Mi;return{update:function(s,a,o){const l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=void 0!==c?c.length:0;let u=i.get(a);if(void 0===u||u.count!==h){void 0!==u&&u.texture.dispose();const d=void 0!==a.morphAttributes.position,p=void 0!==a.morphAttributes.normal,m=void 0!==a.morphAttributes.color,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;!0===d&&(_=1),!0===p&&(_=2),!0===m&&(_=3);let x=a.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const M=new Float32Array(x*y*4*h),S=new Ti(M,x,y,h);S.type=Lt,S.needsUpdate=!0;const b=4*_;for(let w=0;w<h;w++){const E=f[w],A=g[w],R=v[w],C=x*y*4*w;for(let I=0;I<E.count;I++){const P=I*b;!0===d&&(r.fromBufferAttribute(E,I),M[C+P+0]=r.x,M[C+P+1]=r.y,M[C+P+2]=r.z,M[C+P+3]=0),!0===p&&(r.fromBufferAttribute(A,I),M[C+P+4]=r.x,M[C+P+5]=r.y,M[C+P+6]=r.z,M[C+P+7]=0),!0===m&&(r.fromBufferAttribute(R,I),M[C+P+8]=r.x,M[C+P+9]=r.y,M[C+P+10]=r.z,M[C+P+11]=4===R.itemSize?r.w:1)}}function T(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)}u={count:h,texture:S,size:new Jn(x,y)},i.set(a,u),a.addEventListener("dispose",T)}if(!0===s.isInstancedMesh&&null!==s.morphTexture)o.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let L=0;for(let D=0;D<l.length;D++)L+=l[D];const U=a.morphTargetsRelative?1:1-L;o.getUniforms().setValue(t,"morphTargetBaseInfluence",U),o.getUniforms().setValue(t,"morphTargetInfluences",l)}o.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}}}function qa(t,e,n,i){let r=new WeakMap;function s(t){const e=t.target;e.removeEventListener("dispose",s),n.remove(e.instanceMatrix),null!==e.instanceColor&&n.remove(e.instanceColor)}return{update:function(a){const o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(!1===a.hasEventListener("dispose",s)&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),null!==a.instanceColor&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){const t=a.skeleton;r.get(t)!==o&&(t.update(),r.set(t,o))}return c},dispose:function(){r=new WeakMap}}}class Ya extends yi{constructor(t,e,n,i,r,s,a,o,l,c=1026){if(c!==Gt&&c!==Wt)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&c===Gt&&(n=Pt),void 0===n&&c===Wt&&(n=Ot),super(null,i,r,s,a,o,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=void 0!==a?a:gt,this.minFilter=void 0!==o?o:gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return null!==this.compareFunction&&(e.compareFunction=this.compareFunction),e}}const Za=new yi,Ja=new Ya(1,1),Ka=new Ti,$a=new Ei,Qa=new Qs,to=[],eo=[],no=new Float32Array(16),io=new Float32Array(9),ro=new Float32Array(4);function so(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=to[r];if(void 0===s&&(s=new Float32Array(r),to[r]=s),0!==e){i.toArray(s,0);for(let i=1,r=0;i!==e;++i)r+=n,t[i].toArray(s,r)}return s}function ao(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function oo(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function lo(t,e){let n=eo[e];void 0===n&&(n=new Int32Array(e),eo[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function co(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function ho(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ao(n,e))return;t.uniform2fv(this.addr,e),oo(n,e)}}function uo(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ao(n,e))return;t.uniform3fv(this.addr,e),oo(n,e)}}function po(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ao(n,e))return;t.uniform4fv(this.addr,e),oo(n,e)}}function mo(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ao(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),oo(n,e)}else{if(ao(n,i))return;ro.set(i),t.uniformMatrix2fv(this.addr,!1,ro),oo(n,i)}}function fo(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ao(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),oo(n,e)}else{if(ao(n,i))return;io.set(i),t.uniformMatrix3fv(this.addr,!1,io),oo(n,i)}}function go(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ao(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),oo(n,e)}else{if(ao(n,i))return;no.set(i),t.uniformMatrix4fv(this.addr,!1,no),oo(n,i)}}function vo(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function _o(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ao(n,e))return;t.uniform2iv(this.addr,e),oo(n,e)}}function xo(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ao(n,e))return;t.uniform3iv(this.addr,e),oo(n,e)}}function yo(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ao(n,e))return;t.uniform4iv(this.addr,e),oo(n,e)}}function Mo(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function So(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ao(n,e))return;t.uniform2uiv(this.addr,e),oo(n,e)}}function bo(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ao(n,e))return;t.uniform3uiv(this.addr,e),oo(n,e)}}function To(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ao(n,e))return;t.uniform4uiv(this.addr,e),oo(n,e)}}function wo(t,e,n){const i=this.cache,r=n.allocateTextureUnit();let s;i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),this.type===t.SAMPLER_2D_SHADOW?(Ja.compareFunction=515,s=Ja):s=Za,n.setTexture2D(e||s,r)}function Eo(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||$a,r)}function Ao(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Qa,r)}function Ro(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ka,r)}function Co(t,e){t.uniform1fv(this.addr,e)}function Io(t,e){const n=so(e,this.size,2);t.uniform2fv(this.addr,n)}function Po(t,e){const n=so(e,this.size,3);t.uniform3fv(this.addr,n)}function Lo(t,e){const n=so(e,this.size,4);t.uniform4fv(this.addr,n)}function Uo(t,e){const n=so(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Do(t,e){const n=so(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function No(t,e){const n=so(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Oo(t,e){t.uniform1iv(this.addr,e)}function Fo(t,e){t.uniform2iv(this.addr,e)}function Bo(t,e){t.uniform3iv(this.addr,e)}function zo(t,e){t.uniform4iv(this.addr,e)}function ko(t,e){t.uniform1uiv(this.addr,e)}function Vo(t,e){t.uniform2uiv(this.addr,e)}function Ho(t,e){t.uniform3uiv(this.addr,e)}function Go(t,e){t.uniform4uiv(this.addr,e)}function Wo(t,e,n){const i=this.cache,r=e.length,s=lo(n,r);ao(i,s)||(t.uniform1iv(this.addr,s),oo(i,s));for(let t=0;t!==r;++t)n.setTexture2D(e[t]||Za,s[t])}function Xo(t,e,n){const i=this.cache,r=e.length,s=lo(n,r);ao(i,s)||(t.uniform1iv(this.addr,s),oo(i,s));for(let t=0;t!==r;++t)n.setTexture3D(e[t]||$a,s[t])}function jo(t,e,n){const i=this.cache,r=e.length,s=lo(n,r);ao(i,s)||(t.uniform1iv(this.addr,s),oo(i,s));for(let t=0;t!==r;++t)n.setTextureCube(e[t]||Qa,s[t])}function qo(t,e,n){const i=this.cache,r=e.length,s=lo(n,r);ao(i,s)||(t.uniform1iv(this.addr,s),oo(i,s));for(let t=0;t!==r;++t)n.setTexture2DArray(e[t]||Ka,s[t])}class Yo{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(t){switch(t){case 5126:return co;case 35664:return ho;case 35665:return uo;case 35666:return po;case 35674:return mo;case 35675:return fo;case 35676:return go;case 5124:case 35670:return vo;case 35667:case 35671:return _o;case 35668:case 35672:return xo;case 35669:case 35673:return yo;case 5125:return Mo;case 36294:return So;case 36295:return bo;case 36296:return To;case 35678:case 36198:case 36298:case 36306:case 35682:return wo;case 35679:case 36299:case 36307:return Eo;case 35680:case 36300:case 36308:case 36293:return Ao;case 36289:case 36303:case 36311:case 36292:return Ro}}(e.type)}}class Zo{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(t){switch(t){case 5126:return Co;case 35664:return Io;case 35665:return Po;case 35666:return Lo;case 35674:return Uo;case 35675:return Do;case 35676:return No;case 5124:case 35670:return Oo;case 35667:case 35671:return Fo;case 35668:case 35672:return Bo;case 35669:case 35673:return zo;case 5125:return ko;case 36294:return Vo;case 36295:return Ho;case 36296:return Go;case 35678:case 36198:case 36298:case 36306:case 35682:return Wo;case 35679:case 36299:case 36307:return Xo;case 35680:case 36300:case 36308:case 36293:return jo;case 36289:case 36303:case 36311:case 36292:return qo}}(e.type)}}class Jo{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const s=i[r];s.setValue(t,e[s.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function $o(t,e){t.seq.push(e),t.map[e.id]=e}function Qo(t,e,n){const i=t.name,r=i.length;for(Ko.lastIndex=0;;){const s=Ko.exec(i),a=Ko.lastIndex;let o=s[1];const l="]"===s[2],c=s[3];if(l&&(o|=0),void 0===c||"["===c&&a+2===r){$o(n,void 0===c?new Yo(o,t,e):new Zo(o,t,e));break}{let t=n.map[o];void 0===t&&(t=new Jo(o),$o(n,t)),n=t}}}class tl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const n=t.getActiveUniform(e,i);Qo(n,t.getUniformLocation(e,n.name),this)}}setValue(t,e,n,i){const r=this.map[e];void 0!==r&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];void 0!==i&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,s=e.length;r!==s;++r){const s=e[r],a=n[s.id];!1!==a.needsUpdate&&s.setValue(t,a.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function el(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}let nl=0;const il=new Kn;function rl(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&""===r)return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const i=parseInt(s[1]);return n.toUpperCase()+"\n\n"+r+"\n\n"+function(t,e){const n=t.split("\n"),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let t=r;t<s;t++){const r=t+1;i.push(`${r===e?">":" "} ${r}: ${n[t]}`)}return i.join("\n")}(t.getShaderSource(e),i)}return r}function sl(t,e){const n=function(t){ai._getMatrix(il,ai.workingColorSpace,t);const e=`mat3( ${il.elements.map((t=>t.toFixed(4)))} )`;switch(ai.getTransfer(t)){case $e:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}(e);return[`vec4 ${t}( vec4 value ) {`,`\treturn ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join("\n")}function al(t,e){let n;switch(e){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ol=new Ci;function ll(){ai.getLuminanceCoefficients(ol);return["float luminance( const in vec3 rgb ) {",`\tconst vec3 weights = vec3( ${ol.x.toFixed(4)}, ${ol.y.toFixed(4)}, ${ol.z.toFixed(4)} );`,"\treturn dot( weights, rgb );","}"].join("\n")}function cl(t){return""!==t}function hl(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ul(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dl=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(t){return t.replace(dl,fl)}const ml=new Map;function fl(t,e){let n=ua[e];if(void 0===n){const t=ml.get(e);if(void 0===t)throw new Error("Can not resolve #include <"+e+">");n=ua[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t)}return pl(n)}const gl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(t){return t.replace(gl,_l)}function _l(t,e,n,i){let r="";for(let t=parseInt(e);t<parseInt(n);t++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return r}function xl(t){let e=`precision ${t.precision} float;\n\tprecision ${t.precision} int;\n\tprecision ${t.precision} sampler2D;\n\tprecision ${t.precision} samplerCube;\n\tprecision ${t.precision} sampler3D;\n\tprecision ${t.precision} sampler2DArray;\n\tprecision ${t.precision} sampler2DShadow;\n\tprecision ${t.precision} samplerCubeShadow;\n\tprecision ${t.precision} sampler2DArrayShadow;\n\tprecision ${t.precision} isampler2D;\n\tprecision ${t.precision} isampler3D;\n\tprecision ${t.precision} isamplerCube;\n\tprecision ${t.precision} isampler2DArray;\n\tprecision ${t.precision} usampler2D;\n\tprecision ${t.precision} usampler3D;\n\tprecision ${t.precision} usamplerCube;\n\tprecision ${t.precision} usampler2DArray;\n\t`;return"highp"===t.precision?e+="\n#define HIGH_PRECISION":"mediump"===t.precision?e+="\n#define MEDIUM_PRECISION":"lowp"===t.precision&&(e+="\n#define LOW_PRECISION"),e}function yl(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=function(t){let e="SHADOWMAP_TYPE_BASIC";return 1===t.shadowMapType?e="SHADOWMAP_TYPE_PCF":2===t.shadowMapType?e="SHADOWMAP_TYPE_PCF_SOFT":3===t.shadowMapType&&(e="SHADOWMAP_TYPE_VSM"),e}(n),c=function(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case lt:case ct:e="ENVMAP_TYPE_CUBE";break;case dt:e="ENVMAP_TYPE_CUBE_UV"}return e}(n),h=function(t){let e="ENVMAP_MODE_REFLECTION";t.envMap&&t.envMapMode===ct&&(e="ENVMAP_MODE_REFRACTION");return e}(n),u=function(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD"}return e}(n),d=function(t){const e=t.envMapCubeUVHeight;if(null===e)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}(n),p=function(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join("\n")}(n),m=function(t){const e=[];for(const n in t){const i=t[n];!1!==i&&e.push("#define "+n+" "+i)}return e.join("\n")}(s),f=r.createProgram();let g,v,_=n.glslVersion?"#version "+n.glslVersion+"\n":"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(cl).join("\n"),g.length>0&&(g+="\n"),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(cl).join("\n"),v.length>0&&(v+="\n")):(g=[xl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&!1===n.flatShading?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&!1===n.flatShading?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(cl).join("\n"),v=[xl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&!1===n.flatShading?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",0!==n.toneMapping?"#define TONE_MAPPING":"",0!==n.toneMapping?ua.tonemapping_pars_fragment:"",0!==n.toneMapping?al("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ua.colorspace_pars_fragment,sl("linearToOutputTexel",n.outputColorSpace),ll(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"","\n"].filter(cl).join("\n")),a=pl(a),a=hl(a,n),a=ul(a,n),o=pl(o),o=hl(o,n),o=ul(o,n),a=vl(a),o=vl(o),!0!==n.isRawShaderMaterial&&(_="#version 300 es\n",g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+g,v=["#define varying in",n.glslVersion===Nn?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Nn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+v);const x=_+g+a,y=_+v+o,M=el(r,r.VERTEX_SHADER,x),S=el(r,r.FRAGMENT_SHADER,y);function b(e){if(t.debug.checkShaderErrors){const n=r.getProgramInfoLog(f).trim(),i=r.getShaderInfoLog(M).trim(),s=r.getShaderInfoLog(S).trim();let a=!0,o=!0;if(!1===r.getProgramParameter(f,r.LINK_STATUS))if(a=!1,"function"==typeof t.debug.onShaderError)t.debug.onShaderError(r,f,M,S);else{const t=rl(r,M,"vertex"),i=rl(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+"\n\nMaterial Name: "+e.name+"\nMaterial Type: "+e.type+"\n\nProgram Info Log: "+n+"\n"+t+"\n"+i)}else""!==n?console.warn("THREE.WebGLProgram: Program Info Log:",n):""!==i&&""!==s||(o=!1);o&&(e.diagnostics={runnable:a,programLog:n,vertexShader:{log:i,prefix:g},fragmentShader:{log:s,prefix:v}})}r.deleteShader(M),r.deleteShader(S),T=new tl(r,f),w=function(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const i=t.getActiveAttrib(e,r),s=i.name;let a=1;i.type===t.FLOAT_MAT2&&(a=2),i.type===t.FLOAT_MAT3&&(a=3),i.type===t.FLOAT_MAT4&&(a=4),n[s]={type:i.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}(r,f)}let T,w;r.attachShader(f,M),r.attachShader(f,S),void 0!==n.index0AttributeName?r.bindAttribLocation(f,0,n.index0AttributeName):!0===n.morphTargets&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f),this.getUniforms=function(){return void 0===T&&b(this),T},this.getAttributes=function(){return void 0===w&&b(this),w};let E=!1===n.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===E&&(E=r.getProgramParameter(f,37297)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nl++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=S,this}let Ml=0;class Sl{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return!1===s.has(i)&&(s.add(i),i.usedTimes++),!1===s.has(r)&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const t of e)t.usedTimes--,0===t.usedTimes&&this.shaderCache.delete(t.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return void 0===n&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return void 0===n&&(n=new bl(t),e.set(t,n)),n}}class bl{constructor(t){this.id=Ml++,this.code=t,this.usedTimes=0}}function Tl(t,e,n,i,r,s,a){const o=new gr,l=new Sl,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(t){return c.add(t),0===t?"uv":`uv${t}`}return{getParameters:function(s,o,h,g,v){const _=g.fog,x=v.geometry,y=s.isMeshStandardMaterial?g.environment:null,M=(s.isMeshStandardMaterial?n:e).get(s.envMap||y),S=M&&M.mapping===dt?M.image.height:null,b=m[s.type];null!==s.precision&&(p=r.getMaxPrecision(s.precision),p!==s.precision&&console.warn("THREE.WebGLProgram.getParameters:",s.precision,"not supported, using",p,"instead."));const T=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,w=void 0!==T?T.length:0;let E,A,R,C,I=0;if(void 0!==x.morphAttributes.position&&(I=1),void 0!==x.morphAttributes.normal&&(I=2),void 0!==x.morphAttributes.color&&(I=3),b){const t=pa[b];E=t.vertexShader,A=t.fragmentShader}else E=s.vertexShader,A=s.fragmentShader,l.update(s),R=l.getVertexShaderID(s),C=l.getFragmentShaderID(s);const P=t.getRenderTarget(),L=t.state.buffers.depth.getReversed(),U=!0===v.isInstancedMesh,D=!0===v.isBatchedMesh,N=!!s.map,O=!!s.matcap,F=!!M,B=!!s.aoMap,z=!!s.lightMap,k=!!s.bumpMap,V=!!s.normalMap,H=!!s.displacementMap,G=!!s.emissiveMap,W=!!s.metalnessMap,X=!!s.roughnessMap,j=s.anisotropy>0,q=s.clearcoat>0,Y=s.dispersion>0,Z=s.iridescence>0,J=s.sheen>0,K=s.transmission>0,$=j&&!!s.anisotropyMap,Q=q&&!!s.clearcoatMap,tt=q&&!!s.clearcoatNormalMap,et=q&&!!s.clearcoatRoughnessMap,nt=Z&&!!s.iridescenceMap,it=Z&&!!s.iridescenceThicknessMap,rt=J&&!!s.sheenColorMap,st=J&&!!s.sheenRoughnessMap,at=!!s.specularMap,ot=!!s.specularColorMap,lt=!!s.specularIntensityMap,ct=K&&!!s.transmissionMap,ht=K&&!!s.thicknessMap,ut=!!s.gradientMap,pt=!!s.alphaMap,mt=s.alphaTest>0,ft=!!s.alphaHash,gt=!!s.extensions;let vt=0;s.toneMapped&&(null!==P&&!0!==P.isXRRenderTarget||(vt=t.toneMapping));const _t={shaderID:b,shaderType:s.type,shaderName:s.name,vertexShader:E,fragmentShader:A,defines:s.defines,customVertexShaderID:R,customFragmentShaderID:C,isRawShaderMaterial:!0===s.isRawShaderMaterial,glslVersion:s.glslVersion,precision:p,batching:D,batchingColor:D&&null!==v._colorsTexture,instancing:U,instancingColor:U&&null!==v.instanceColor,instancingMorph:U&&null!==v.morphTexture,supportsVertexTextures:d,outputColorSpace:null===P?t.outputColorSpace:!0===P.isXRRenderTarget?P.texture.colorSpace:Ke,alphaToCoverage:!!s.alphaToCoverage,map:N,matcap:O,envMap:F,envMapMode:F&&M.mapping,envMapCubeUVHeight:S,aoMap:B,lightMap:z,bumpMap:k,normalMap:V,displacementMap:d&&H,emissiveMap:G,normalMapObjectSpace:V&&1===s.normalMapType,normalMapTangentSpace:V&&0===s.normalMapType,metalnessMap:W,roughnessMap:X,anisotropy:j,anisotropyMap:$,clearcoat:q,clearcoatMap:Q,clearcoatNormalMap:tt,clearcoatRoughnessMap:et,dispersion:Y,iridescence:Z,iridescenceMap:nt,iridescenceThicknessMap:it,sheen:J,sheenColorMap:rt,sheenRoughnessMap:st,specularMap:at,specularColorMap:ot,specularIntensityMap:lt,transmission:K,transmissionMap:ct,thicknessMap:ht,gradientMap:ut,opaque:!1===s.transparent&&1===s.blending&&!1===s.alphaToCoverage,alphaMap:pt,alphaTest:mt,alphaHash:ft,combine:s.combine,mapUv:N&&f(s.map.channel),aoMapUv:B&&f(s.aoMap.channel),lightMapUv:z&&f(s.lightMap.channel),bumpMapUv:k&&f(s.bumpMap.channel),normalMapUv:V&&f(s.normalMap.channel),displacementMapUv:H&&f(s.displacementMap.channel),emissiveMapUv:G&&f(s.emissiveMap.channel),metalnessMapUv:W&&f(s.metalnessMap.channel),roughnessMapUv:X&&f(s.roughnessMap.channel),anisotropyMapUv:$&&f(s.anisotropyMap.channel),clearcoatMapUv:Q&&f(s.clearcoatMap.channel),clearcoatNormalMapUv:tt&&f(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&f(s.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&f(s.iridescenceMap.channel),iridescenceThicknessMapUv:it&&f(s.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&f(s.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(s.sheenRoughnessMap.channel),specularMapUv:at&&f(s.specularMap.channel),specularColorMapUv:ot&&f(s.specularColorMap.channel),specularIntensityMapUv:lt&&f(s.specularIntensityMap.channel),transmissionMapUv:ct&&f(s.transmissionMap.channel),thicknessMapUv:ht&&f(s.thicknessMap.channel),alphaMapUv:pt&&f(s.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(V||j),vertexColors:s.vertexColors,vertexAlphas:!0===s.vertexColors&&!!x.attributes.color&&4===x.attributes.color.itemSize,pointsUvs:!0===v.isPoints&&!!x.attributes.uv&&(N||pt),fog:!!_,useFog:!0===s.fog,fogExp2:!!_&&_.isFogExp2,flatShading:!0===s.flatShading,sizeAttenuation:!0===s.sizeAttenuation,logarithmicDepthBuffer:u,reverseDepthBuffer:L,skinning:!0===v.isSkinnedMesh,morphTargets:void 0!==x.morphAttributes.position,morphNormals:void 0!==x.morphAttributes.normal,morphColors:void 0!==x.morphAttributes.color,morphTargetsCount:w,morphTextureStride:I,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:s.dithering,shadowMapEnabled:t.shadowMap.enabled&&h.length>0,shadowMapType:t.shadowMap.type,toneMapping:vt,decodeVideoTexture:N&&!0===s.map.isVideoTexture&&ai.getTransfer(s.map.colorSpace)===Qe,decodeVideoTextureEmissive:G&&!0===s.emissiveMap.isVideoTexture&&ai.getTransfer(s.emissiveMap.colorSpace)===Qe,premultipliedAlpha:s.premultipliedAlpha,doubleSided:2===s.side,flipSided:1===s.side,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:gt&&!0===s.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&!0===s.extensions.multiDraw||D)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t},getProgramCacheKey:function(e){const n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),void 0!==e.defines)for(const t in e.defines)n.push(t),n.push(e.defines[t]);return!1===e.isRawShaderMaterial&&(!function(t,e){t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapCubeUVHeight),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.morphAttributeCount),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbes),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking)}(n,e),function(t,e){o.disableAll(),e.supportsVertexTextures&&o.enable(0);e.instancing&&o.enable(1);e.instancingColor&&o.enable(2);e.instancingMorph&&o.enable(3);e.matcap&&o.enable(4);e.envMap&&o.enable(5);e.normalMapObjectSpace&&o.enable(6);e.normalMapTangentSpace&&o.enable(7);e.clearcoat&&o.enable(8);e.iridescence&&o.enable(9);e.alphaTest&&o.enable(10);e.vertexColors&&o.enable(11);e.vertexAlphas&&o.enable(12);e.vertexUv1s&&o.enable(13);e.vertexUv2s&&o.enable(14);e.vertexUv3s&&o.enable(15);e.vertexTangents&&o.enable(16);e.anisotropy&&o.enable(17);e.alphaHash&&o.enable(18);e.batching&&o.enable(19);e.dispersion&&o.enable(20);e.batchingColor&&o.enable(21);t.push(o.mask),o.disableAll(),e.fog&&o.enable(0);e.useFog&&o.enable(1);e.flatShading&&o.enable(2);e.logarithmicDepthBuffer&&o.enable(3);e.reverseDepthBuffer&&o.enable(4);e.skinning&&o.enable(5);e.morphTargets&&o.enable(6);e.morphNormals&&o.enable(7);e.morphColors&&o.enable(8);e.premultipliedAlpha&&o.enable(9);e.shadowMapEnabled&&o.enable(10);e.doubleSided&&o.enable(11);e.flipSided&&o.enable(12);e.useDepthPacking&&o.enable(13);e.dithering&&o.enable(14);e.transmission&&o.enable(15);e.sheen&&o.enable(16);e.opaque&&o.enable(17);e.pointsUvs&&o.enable(18);e.decodeVideoTexture&&o.enable(19);e.decodeVideoTextureEmissive&&o.enable(20);e.alphaToCoverage&&o.enable(21);t.push(o.mask)}(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()},getUniforms:function(t){const e=m[t.type];let n;if(e){const t=pa[e];n=Ws.clone(t.uniforms)}else n=t.uniforms;return n},acquireProgram:function(e,n){let i;for(let t=0,e=h.length;t<e;t++){const e=h[t];if(e.cacheKey===n){i=e,++i.usedTimes;break}}return void 0===i&&(i=new yl(t,n,e,s),h.push(i)),i},releaseProgram:function(t){if(0==--t.usedTimes){const e=h.indexOf(t);h[e]=h[h.length-1],h.pop(),t.destroy()}},releaseShaderCache:function(t){l.remove(t)},programs:h,dispose:function(){l.dispose()}}}function wl(){let t=new WeakMap;return{has:function(e){return t.has(e)},get:function(e){let n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function El(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Al(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Rl(){const t=[];let e=0;const n=[],i=[],r=[];function s(n,i,r,s,a,o){let l=t[e];return void 0===l?(l={id:n.id,object:n,geometry:i,material:r,groupOrder:s,renderOrder:n.renderOrder,z:a,group:o},t[e]=l):(l.id=n.id,l.object=n,l.geometry=i,l.material=r,l.groupOrder=s,l.renderOrder=n.renderOrder,l.z=a,l.group=o),e++,l}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.push(h):!0===a.transparent?r.push(h):n.push(h)},unshift:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.unshift(h):!0===a.transparent?r.unshift(h):n.unshift(h)},finish:function(){for(let n=e,i=t.length;n<i;n++){const e=t[n];if(null===e.id)break;e.id=null,e.object=null,e.geometry=null,e.material=null,e.group=null}},sort:function(t,e){n.length>1&&n.sort(t||El),i.length>1&&i.sort(e||Al),r.length>1&&r.sort(e||Al)}}}function Cl(){let t=new WeakMap;return{get:function(e,n){const i=t.get(e);let r;return void 0===i?(r=new Rl,t.set(e,[r])):n>=i.length?(r=new Rl,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function Il(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Ci,color:new Kr};break;case"SpotLight":n={position:new Ci,direction:new Ci,color:new Kr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ci,color:new Kr,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ci,skyColor:new Kr,groundColor:new Kr};break;case"RectAreaLight":n={color:new Kr,position:new Ci,halfWidth:new Ci,halfHeight:new Ci}}return t[e.id]=n,n}}}let Pl=0;function Ll(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ul(t){const e=new Il,n=function(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jn};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jn,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=n,n}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let t=0;t<9;t++)i.probe.push(new Ci);const r=new Ci,s=new sr,a=new sr;return{setup:function(r){let s=0,a=0,o=0;for(let t=0;t<9;t++)i.probe[t].set(0,0,0);let l=0,c=0,h=0,u=0,d=0,p=0,m=0,f=0,g=0,v=0,_=0;r.sort(Ll);for(let t=0,x=r.length;t<x;t++){const x=r[t],y=x.color,M=x.intensity,S=x.distance,b=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)s+=y.r*M,a+=y.g*M,o+=y.b*M;else if(x.isLightProbe){for(let t=0;t<9;t++)i.probe[t].addScaledVector(x.sh.coefficients[t],M);_++}else if(x.isDirectionalLight){const t=e.get(x);if(t.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const t=x.shadow,e=n.get(x);e.shadowIntensity=t.intensity,e.shadowBias=t.bias,e.shadowNormalBias=t.normalBias,e.shadowRadius=t.radius,e.shadowMapSize=t.mapSize,i.directionalShadow[l]=e,i.directionalShadowMap[l]=b,i.directionalShadowMatrix[l]=x.shadow.matrix,p++}i.directional[l]=t,l++}else if(x.isSpotLight){const t=e.get(x);t.position.setFromMatrixPosition(x.matrixWorld),t.color.copy(y).multiplyScalar(M),t.distance=S,t.coneCos=Math.cos(x.angle),t.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),t.decay=x.decay,i.spot[h]=t;const r=x.shadow;if(x.map&&(i.spotLightMap[g]=x.map,g++,r.updateMatrices(x),x.castShadow&&v++),i.spotLightMatrix[h]=r.matrix,x.castShadow){const t=n.get(x);t.shadowIntensity=r.intensity,t.shadowBias=r.bias,t.shadowNormalBias=r.normalBias,t.shadowRadius=r.radius,t.shadowMapSize=r.mapSize,i.spotShadow[h]=t,i.spotShadowMap[h]=b,f++}h++}else if(x.isRectAreaLight){const t=e.get(x);t.color.copy(y).multiplyScalar(M),t.halfWidth.set(.5*x.width,0,0),t.halfHeight.set(0,.5*x.height,0),i.rectArea[u]=t,u++}else if(x.isPointLight){const t=e.get(x);if(t.color.copy(x.color).multiplyScalar(x.intensity),t.distance=x.distance,t.decay=x.decay,x.castShadow){const t=x.shadow,e=n.get(x);e.shadowIntensity=t.intensity,e.shadowBias=t.bias,e.shadowNormalBias=t.normalBias,e.shadowRadius=t.radius,e.shadowMapSize=t.mapSize,e.shadowCameraNear=t.camera.near,e.shadowCameraFar=t.camera.far,i.pointShadow[c]=e,i.pointShadowMap[c]=b,i.pointShadowMatrix[c]=x.shadow.matrix,m++}i.point[c]=t,c++}else if(x.isHemisphereLight){const t=e.get(x);t.skyColor.copy(x.color).multiplyScalar(M),t.groundColor.copy(x.groundColor).multiplyScalar(M),i.hemi[d]=t,d++}}u>0&&(!0===t.has("OES_texture_float_linear")?(i.rectAreaLTC1=da.LTC_FLOAT_1,i.rectAreaLTC2=da.LTC_FLOAT_2):(i.rectAreaLTC1=da.LTC_HALF_1,i.rectAreaLTC2=da.LTC_HALF_2)),i.ambient[0]=s,i.ambient[1]=a,i.ambient[2]=o;const x=i.hash;x.directionalLength===l&&x.pointLength===c&&x.spotLength===h&&x.rectAreaLength===u&&x.hemiLength===d&&x.numDirectionalShadows===p&&x.numPointShadows===m&&x.numSpotShadows===f&&x.numSpotMaps===g&&x.numLightProbes===_||(i.directional.length=l,i.spot.length=h,i.rectArea.length=u,i.point.length=c,i.hemi.length=d,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=f,i.spotShadowMap.length=f,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=f+g-v,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=_,x.directionalLength=l,x.pointLength=c,x.spotLength=h,x.rectAreaLength=u,x.hemiLength=d,x.numDirectionalShadows=p,x.numPointShadows=m,x.numSpotShadows=f,x.numSpotMaps=g,x.numLightProbes=_,i.version=Pl++)},setupView:function(t,e){let n=0,o=0,l=0,c=0,h=0;const u=e.matrixWorldInverse;for(let e=0,d=t.length;e<d;e++){const d=t[e];if(d.isDirectionalLight){const t=i.directional[n];t.direction.setFromMatrixPosition(d.matrixWorld),r.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(r),t.direction.transformDirection(u),n++}else if(d.isSpotLight){const t=i.spot[l];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),t.direction.setFromMatrixPosition(d.matrixWorld),r.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(r),t.direction.transformDirection(u),l++}else if(d.isRectAreaLight){const t=i.rectArea[c];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),a.identity(),s.copy(d.matrixWorld),s.premultiply(u),a.extractRotation(s),t.halfWidth.set(.5*d.width,0,0),t.halfHeight.set(0,.5*d.height,0),t.halfWidth.applyMatrix4(a),t.halfHeight.applyMatrix4(a),c++}else if(d.isPointLight){const t=i.point[o];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),o++}else if(d.isHemisphereLight){const t=i.hemi[h];t.direction.setFromMatrixPosition(d.matrixWorld),t.direction.transformDirection(u),h++}}},state:i}}function Dl(t){const e=new Ul(t),n=[],i=[];const r={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(t){r.camera=t,n.length=0,i.length=0},state:r,setupLights:function(){e.setup(n)},setupLightsView:function(t){e.setupView(n,t)},pushLight:function(t){n.push(t)},pushShadow:function(t){i.push(t)}}}function Nl(t){let e=new WeakMap;return{get:function(n,i=0){const r=e.get(n);let s;return void 0===r?(s=new Dl(t),e.set(n,[s])):i>=r.length?(s=new Dl(t),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}class Ol extends ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fl extends ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Bl(t,e,n){let i=new oa;const r=new Jn,s=new Jn,a=new Mi,o=new Ol({depthPacking:3201}),l=new Fl,c={},h=n.maxTextureSize,m={[u]:1,[d]:0,[p]:2},f=new Xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jn},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const v=new Es;v.setAttribute("position",new cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Bs(v,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;function M(n,i){const s=e.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),null===n.mapPass&&(n.mapPass=new bi(r.x,r.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(i,null,s,f,_,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value=n.mapSize,g.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(i,null,s,g,_,null)}function S(e,n,i,r){let s=null;const a=!0===i.isPointLight?e.customDistanceMaterial:e.customDepthMaterial;if(void 0!==a)s=a;else if(s=!0===i.isPointLight?l:o,t.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&0!==n.clippingPlanes.length||n.displacementMap&&0!==n.displacementScale||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){const t=s.uuid,e=n.uuid;let i=c[t];void 0===i&&(i={},c[t]=i);let r=i[e];void 0===r&&(r=s.clone(),i[e]=r,n.addEventListener("dispose",T)),s=r}if(s.visible=n.visible,s.wireframe=n.wireframe,s.side=3===r?null!==n.shadowSide?n.shadowSide:n.side:null!==n.shadowSide?n.shadowSide:m[n.side],s.alphaMap=n.alphaMap,s.alphaTest=n.alphaTest,s.map=n.map,s.clipShadows=n.clipShadows,s.clippingPlanes=n.clippingPlanes,s.clipIntersection=n.clipIntersection,s.displacementMap=n.displacementMap,s.displacementScale=n.displacementScale,s.displacementBias=n.displacementBias,s.wireframeLinewidth=n.wireframeLinewidth,s.linewidth=n.linewidth,!0===i.isPointLight&&!0===s.isMeshDistanceMaterial){t.properties.get(s).light=i}return s}function b(n,r,s,a,o){if(!1===n.visible)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&3===o)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,n.matrixWorld);const i=e.update(n),l=n.material;if(Array.isArray(l)){const e=i.groups;for(let c=0,h=e.length;c<h;c++){const h=e[c],u=l[h.materialIndex];if(u&&u.visible){const e=S(n,u,a,o);n.onBeforeShadow(t,n,r,s,i,e,h),t.renderBufferDirect(s,null,i,e,n,h),n.onAfterShadow(t,n,r,s,i,e,h)}}}else if(l.visible){const e=S(n,l,a,o);n.onBeforeShadow(t,n,r,s,i,e,null),t.renderBufferDirect(s,null,i,e,n,null),n.onAfterShadow(t,n,r,s,i,e,null)}}const l=n.children;for(let t=0,e=l.length;t<e;t++)b(l[t],r,s,a,o)}function T(t){t.target.removeEventListener("dispose",T);for(const e in c){const n=c[e],i=t.target.uuid;if(i in n){n[i].dispose(),delete n[i]}}}this.render=function(e,n,o){if(!1===x.enabled)return;if(!1===x.autoUpdate&&!1===x.needsUpdate)return;if(0===e.length)return;const l=t.getRenderTarget(),c=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);const p=3!==y&&3===this.type,m=3===y&&3!==this.type;for(let l=0,c=e.length;l<c;l++){const c=e[l],u=c.shadow;if(void 0===u){console.warn("THREE.WebGLShadowMap:",c,"has no shadow.");continue}if(!1===u.autoUpdate&&!1===u.needsUpdate)continue;r.copy(u.mapSize);const f=u.getFrameExtents();if(r.multiply(f),s.copy(u.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/f.x),r.x=s.x*f.x,u.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/f.y),r.y=s.y*f.y,u.mapSize.y=s.y)),null===u.map||!0===p||!0===m){const t=3!==this.type?{minFilter:gt,magFilter:gt}:{};null!==u.map&&u.map.dispose(),u.map=new bi(r.x,r.y,t),u.map.texture.name=c.name+".shadowMap",u.camera.updateProjectionMatrix()}t.setRenderTarget(u.map),t.clear();const g=u.getViewportCount();for(let t=0;t<g;t++){const e=u.getViewport(t);a.set(s.x*e.x,s.y*e.y,s.x*e.z,s.y*e.w),d.viewport(a),u.updateMatrices(c,t),i=u.getFrustum(),b(n,o,u.camera,c,this.type)}!0!==u.isPointLightShadow&&3===this.type&&M(u,o),u.needsUpdate=!1}y=this.type,x.needsUpdate=!1,t.setRenderTarget(l,c,u)}}const zl={[k]:1,[H]:6,[W]:7,[G]:5,[V]:0,[j]:2,[q]:4,[X]:3};function kl(t,e){const n=new function(){let e=!1;const n=new Mi;let i=null;const r=new Mi(0,0,0,0);return{setMask:function(n){i===n||e||(t.colorMask(n,n,n,n),i=n)},setLocked:function(t){e=t},setClear:function(e,i,s,a,o){!0===o&&(e*=a,i*=a,s*=a),n.set(e,i,s,a),!1===r.equals(n)&&(t.clearColor(e,i,s,a),r.copy(n))},reset:function(){e=!1,i=null,r.set(-1,0,0,0)}}},i=new function(){let n=!1,i=!1,r=null,s=null,a=null;return{setReversed:function(t){if(i!==t){const t=e.get("EXT_clip_control");i?t.clipControlEXT(t.LOWER_LEFT_EXT,t.ZERO_TO_ONE_EXT):t.clipControlEXT(t.LOWER_LEFT_EXT,t.NEGATIVE_ONE_TO_ONE_EXT);const n=a;a=null,this.setClear(n)}i=t},getReversed:function(){return i},setTest:function(e){e?rt(t.DEPTH_TEST):st(t.DEPTH_TEST)},setMask:function(e){r===e||n||(t.depthMask(e),r=e)},setFunc:function(e){if(i&&(e=zl[e]),s!==e){switch(e){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:default:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL)}s=e}},setLocked:function(t){n=t},setClear:function(e){a!==e&&(i&&(e=1-e),t.clearDepth(e),a=e)},reset:function(){n=!1,r=null,s=null,a=null,i=!1}}},r=new function(){let e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null;return{setTest:function(n){e||(n?rt(t.STENCIL_TEST):st(t.STENCIL_TEST))},setMask:function(i){n===i||e||(t.stencilMask(i),n=i)},setFunc:function(e,n,a){i===e&&r===n&&s===a||(t.stencilFunc(e,n,a),i=e,r=n,s=a)},setOp:function(e,n,i){a===e&&o===n&&l===i||(t.stencilOp(e,n,i),a=e,o=n,l=i)},setLocked:function(t){e=t},setClear:function(e){c!==e&&(t.clearStencil(e),c=e)},reset:function(){e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null}}},s=new WeakMap,a=new WeakMap;let o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,f=null,g=null,v=null,_=null,x=null,b=new Kr(0,0,0),T=0,k=!1,V=null,H=null,G=null,W=null,X=null;const j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Y=0;const Z=t.getParameter(t.VERSION);-1!==Z.indexOf("WebGL")?(Y=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=Y>=1):-1!==Z.indexOf("OpenGL ES")&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=Y>=2);let J=null,K={};const $=t.getParameter(t.SCISSOR_BOX),Q=t.getParameter(t.VIEWPORT),tt=(new Mi).fromArray($),et=(new Mi).fromArray(Q);function nt(e,n,i,r){const s=new Uint8Array(4),a=t.createTexture();t.bindTexture(e,a),t.texParameteri(e,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(e,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let a=0;a<i;a++)e===t.TEXTURE_3D||e===t.TEXTURE_2D_ARRAY?t.texImage3D(n,0,t.RGBA,1,1,r,0,t.RGBA,t.UNSIGNED_BYTE,s):t.texImage2D(n+a,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,s);return a}const it={};function rt(e){!0!==o[e]&&(t.enable(e),o[e]=!0)}function st(e){!1!==o[e]&&(t.disable(e),o[e]=!1)}it[t.TEXTURE_2D]=nt(t.TEXTURE_2D,t.TEXTURE_2D,1),it[t.TEXTURE_CUBE_MAP]=nt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[t.TEXTURE_2D_ARRAY]=nt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),it[t.TEXTURE_3D]=nt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),rt(t.DEPTH_TEST),i.setFunc(3),ct(!1),ht(1),rt(t.CULL_FACE),lt(0);const at={[y]:t.FUNC_ADD,[M]:t.FUNC_SUBTRACT,[S]:t.FUNC_REVERSE_SUBTRACT};at[103]=t.MIN,at[104]=t.MAX;const ot={[w]:t.ZERO,[E]:t.ONE,[A]:t.SRC_COLOR,[C]:t.SRC_ALPHA,[N]:t.SRC_ALPHA_SATURATE,[U]:t.DST_COLOR,[P]:t.DST_ALPHA,[R]:t.ONE_MINUS_SRC_COLOR,[I]:t.ONE_MINUS_SRC_ALPHA,[D]:t.ONE_MINUS_DST_COLOR,[L]:t.ONE_MINUS_DST_ALPHA,[O]:t.CONSTANT_COLOR,[F]:t.ONE_MINUS_CONSTANT_COLOR,[B]:t.CONSTANT_ALPHA,[z]:t.ONE_MINUS_CONSTANT_ALPHA};function lt(e,n,i,r,s,a,o,l,c,h){if(0!==e){if(!1===d&&(rt(t.BLEND),d=!0),5===e)s=s||n,a=a||i,o=o||r,n===m&&s===v||(t.blendEquationSeparate(at[n],at[s]),m=n,v=s),i===f&&r===g&&a===_&&o===x||(t.blendFuncSeparate(ot[i],ot[r],ot[a],ot[o]),f=i,g=r,_=a,x=o),!1!==l.equals(b)&&c===T||(t.blendColor(l.r,l.g,l.b,c),b.copy(l),T=c),p=e,k=!1;else if(e!==p||h!==k){if(m===y&&v===y||(t.blendEquation(t.FUNC_ADD),m=y,v=y),h)switch(e){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}f=null,g=null,_=null,x=null,b.set(0,0,0),T=0,p=e,k=h}}else!0===d&&(st(t.BLEND),d=!1)}function ct(e){V!==e&&(e?t.frontFace(t.CW):t.frontFace(t.CCW),V=e)}function ht(e){0!==e?(rt(t.CULL_FACE),e!==H&&(1===e?t.cullFace(t.BACK):2===e?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):st(t.CULL_FACE),H=e}function ut(e,n,i){e?(rt(t.POLYGON_OFFSET_FILL),W===n&&X===i||(t.polygonOffset(n,i),W=n,X=i)):st(t.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:rt,disable:st,bindFramebuffer:function(e,n){return l[e]!==n&&(t.bindFramebuffer(e,n),l[e]=n,e===t.DRAW_FRAMEBUFFER&&(l[t.FRAMEBUFFER]=n),e===t.FRAMEBUFFER&&(l[t.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(e,n){let i=h,r=!1;if(e){i=c.get(n),void 0===i&&(i=[],c.set(n,i));const s=e.textures;if(i.length!==s.length||i[0]!==t.COLOR_ATTACHMENT0){for(let e=0,n=s.length;e<n;e++)i[e]=t.COLOR_ATTACHMENT0+e;i.length=s.length,r=!0}}else i[0]!==t.BACK&&(i[0]=t.BACK,r=!0);r&&t.drawBuffers(i)},useProgram:function(e){return u!==e&&(t.useProgram(e),u=e,!0)},setBlending:lt,setMaterial:function(e,s){2===e.side?st(t.CULL_FACE):rt(t.CULL_FACE);let a=1===e.side;s&&(a=!a),ct(a),1===e.blending&&!1===e.transparent?lt(0):lt(e.blending,e.blendEquation,e.blendSrc,e.blendDst,e.blendEquationAlpha,e.blendSrcAlpha,e.blendDstAlpha,e.blendColor,e.blendAlpha,e.premultipliedAlpha),i.setFunc(e.depthFunc),i.setTest(e.depthTest),i.setMask(e.depthWrite),n.setMask(e.colorWrite);const o=e.stencilWrite;r.setTest(o),o&&(r.setMask(e.stencilWriteMask),r.setFunc(e.stencilFunc,e.stencilRef,e.stencilFuncMask),r.setOp(e.stencilFail,e.stencilZFail,e.stencilZPass)),ut(e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits),!0===e.alphaToCoverage?rt(t.SAMPLE_ALPHA_TO_COVERAGE):st(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ct,setCullFace:ht,setLineWidth:function(e){e!==G&&(q&&t.lineWidth(e),G=e)},setPolygonOffset:ut,setScissorTest:function(e){e?rt(t.SCISSOR_TEST):st(t.SCISSOR_TEST)},activeTexture:function(e){void 0===e&&(e=t.TEXTURE0+j-1),J!==e&&(t.activeTexture(e),J=e)},bindTexture:function(e,n,i){void 0===i&&(i=null===J?t.TEXTURE0+j-1:J);let r=K[i];void 0===r&&(r={type:void 0,texture:void 0},K[i]=r),r.type===e&&r.texture===n||(J!==i&&(t.activeTexture(i),J=i),t.bindTexture(e,n||it[e]),r.type=e,r.texture=n)},unbindTexture:function(){const e=K[J];void 0!==e&&void 0!==e.type&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexImage3D:function(){try{t.compressedTexImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},updateUBOMapping:function(e,n){let i=a.get(n);void 0===i&&(i=new WeakMap,a.set(n,i));let r=i.get(e);void 0===r&&(r=t.getUniformBlockIndex(n,e.name),i.set(e,r))},uniformBlockBinding:function(e,n){const i=a.get(n).get(e);s.get(n)!==i&&(t.uniformBlockBinding(n,i,e.__bindingPointIndex),s.set(n,i))},texStorage2D:function(){try{t.texStorage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texStorage3D:function(){try{t.texStorage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage2D:function(){try{t.texSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage3D:function(){try{t.texSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===tt.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),tt.copy(e))},viewport:function(e){!1===et.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),et.copy(e))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),i.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),o={},J=null,K={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,f=null,g=null,v=null,_=null,x=null,b=new Kr(0,0,0),T=0,k=!1,V=null,H=null,G=null,W=null,X=null,tt.set(0,0,t.canvas.width,t.canvas.height),et.set(0,0,t.canvas.width,t.canvas.height),n.reset(),i.reset(),r.reset()}}}function Vl(t,e,n,i){const r=function(t){switch(t){case Et:case At:return{byteLength:1,components:1};case Ct:case Rt:case Ut:return{byteLength:2,components:1};case Dt:case Nt:return{byteLength:2,components:4};case Pt:case It:case Lt:return{byteLength:4,components:1};case Ft:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}(i);switch(n){case Bt:case Vt:return t*e;case Ht:return t*e*2;case Xt:case jt:return t*e/r.components*r.byteLength;case qt:case Yt:return t*e*2/r.components*r.byteLength;case zt:return t*e*3/r.components*r.byteLength;case kt:case Jt:return t*e*4/r.components*r.byteLength;case Kt:case $t:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Qt:case te:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ne:case re:return Math.max(t,16)*Math.max(e,8)/4;case ee:case ie:return Math.max(t,8)*Math.max(e,8)/2;case se:case ae:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case oe:case le:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ce:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case he:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ue:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case de:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case pe:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case me:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case fe:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ge:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ve:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case _e:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case xe:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ye:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Me:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Se:case be:case Te:return Math.ceil(t/4)*Math.ceil(e/4)*16;case we:case Ee:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ae:case Re:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}const Hl={contain:function(t,e){const n=t.image&&t.image.width?t.image.width/t.image.height:1;return n>e?(t.repeat.x=1,t.repeat.y=n/e,t.offset.x=0,t.offset.y=(1-t.repeat.y)/2):(t.repeat.x=e/n,t.repeat.y=1,t.offset.x=(1-t.repeat.x)/2,t.offset.y=0),t},cover:function(t,e){const n=t.image&&t.image.width?t.image.width/t.image.height:1;return n>e?(t.repeat.x=e/n,t.repeat.y=1,t.offset.x=(1-t.repeat.x)/2,t.offset.y=0):(t.repeat.x=1,t.repeat.y=n/e,t.offset.x=0,t.offset.y=(1-t.repeat.y)/2),t},fill:function(t){return t.repeat.x=1,t.repeat.y=1,t.offset.x=0,t.offset.y=0,t},getByteLength:Vl};function Gl(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l="undefined"!=typeof navigator&&/OculusBrowser/g.test(navigator.userAgent),c=new Jn,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(t){}function m(t,e){return p?new OffscreenCanvas(t,e):ni("canvas")}function f(t,e,n){let i=1;const r=V(t);if((r.width>n||r.height>n)&&(i=n/Math.max(r.width,r.height)),i<1){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap||"undefined"!=typeof VideoFrame&&t instanceof VideoFrame){const n=Math.floor(i*r.width),s=Math.floor(i*r.height);void 0===u&&(u=m(n,s));const a=e?m(n,s):u;a.width=n,a.height=s;return a.getContext("2d").drawImage(t,0,0,n,s),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+n+"x"+s+")."),a}return"data"in t&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+")."),t}return t}function g(t){return t.generateMipmaps}function v(e){t.generateMipmap(e)}function _(e){return e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?t.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(n,i,r,s,a=!1){if(null!==n){if(void 0!==t[n])return t[n];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+n+"'")}let o=i;if(i===t.RED&&(r===t.FLOAT&&(o=t.R32F),r===t.HALF_FLOAT&&(o=t.R16F),r===t.UNSIGNED_BYTE&&(o=t.R8)),i===t.RED_INTEGER&&(r===t.UNSIGNED_BYTE&&(o=t.R8UI),r===t.UNSIGNED_SHORT&&(o=t.R16UI),r===t.UNSIGNED_INT&&(o=t.R32UI),r===t.BYTE&&(o=t.R8I),r===t.SHORT&&(o=t.R16I),r===t.INT&&(o=t.R32I)),i===t.RG&&(r===t.FLOAT&&(o=t.RG32F),r===t.HALF_FLOAT&&(o=t.RG16F),r===t.UNSIGNED_BYTE&&(o=t.RG8)),i===t.RG_INTEGER&&(r===t.UNSIGNED_BYTE&&(o=t.RG8UI),r===t.UNSIGNED_SHORT&&(o=t.RG16UI),r===t.UNSIGNED_INT&&(o=t.RG32UI),r===t.BYTE&&(o=t.RG8I),r===t.SHORT&&(o=t.RG16I),r===t.INT&&(o=t.RG32I)),i===t.RGB_INTEGER&&(r===t.UNSIGNED_BYTE&&(o=t.RGB8UI),r===t.UNSIGNED_SHORT&&(o=t.RGB16UI),r===t.UNSIGNED_INT&&(o=t.RGB32UI),r===t.BYTE&&(o=t.RGB8I),r===t.SHORT&&(o=t.RGB16I),r===t.INT&&(o=t.RGB32I)),i===t.RGBA_INTEGER&&(r===t.UNSIGNED_BYTE&&(o=t.RGBA8UI),r===t.UNSIGNED_SHORT&&(o=t.RGBA16UI),r===t.UNSIGNED_INT&&(o=t.RGBA32UI),r===t.BYTE&&(o=t.RGBA8I),r===t.SHORT&&(o=t.RGBA16I),r===t.INT&&(o=t.RGBA32I)),i===t.RGB&&r===t.UNSIGNED_INT_5_9_9_9_REV&&(o=t.RGB9_E5),i===t.RGBA){const e=a?$e:ai.getTransfer(s);r===t.FLOAT&&(o=t.RGBA32F),r===t.HALF_FLOAT&&(o=t.RGBA16F),r===t.UNSIGNED_BYTE&&(o=e===Qe?t.SRGB8_ALPHA8:t.RGBA8),r===t.UNSIGNED_SHORT_4_4_4_4&&(o=t.RGBA4),r===t.UNSIGNED_SHORT_5_5_5_1&&(o=t.RGB5_A1)}return o!==t.R16F&&o!==t.R32F&&o!==t.RG16F&&o!==t.RG32F&&o!==t.RGBA16F&&o!==t.RGBA32F||e.get("EXT_color_buffer_float"),o}function y(e,n){let i;return e?null===n||n===Pt||n===Ot?i=t.DEPTH24_STENCIL8:n===Lt?i=t.DEPTH32F_STENCIL8:n===Ct&&(i=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):null===n||n===Pt||n===Ot?i=t.DEPTH_COMPONENT24:n===Lt?i=t.DEPTH_COMPONENT32F:n===Ct&&(i=t.DEPTH_COMPONENT16),i}function M(t,e){return!0===g(t)||t.isFramebufferTexture&&t.minFilter!==gt&&t.minFilter!==Mt?Math.log2(Math.max(e.width,e.height))+1:void 0!==t.mipmaps&&t.mipmaps.length>0?t.mipmaps.length:t.isCompressedTexture&&Array.isArray(t.image)?e.mipmaps.length:1}function S(t){const e=t.target;e.removeEventListener("dispose",S),function(t){const e=i.get(t);if(void 0===e.__webglInit)return;const n=t.source,r=d.get(n);if(r){const i=r[e.__cacheKey];i.usedTimes--,0===i.usedTimes&&T(t),0===Object.keys(r).length&&d.delete(n)}i.remove(t)}(e),e.isVideoTexture&&h.delete(e)}function b(e){const n=e.target;n.removeEventListener("dispose",b),function(e){const n=i.get(e);e.depthTexture&&(e.depthTexture.dispose(),i.remove(e.depthTexture));if(e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(n.__webglFramebuffer[e]))for(let i=0;i<n.__webglFramebuffer[e].length;i++)t.deleteFramebuffer(n.__webglFramebuffer[e][i]);else t.deleteFramebuffer(n.__webglFramebuffer[e]);n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer[e])}else{if(Array.isArray(n.__webglFramebuffer))for(let e=0;e<n.__webglFramebuffer.length;e++)t.deleteFramebuffer(n.__webglFramebuffer[e]);else t.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&t.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let e=0;e<n.__webglColorRenderbuffer.length;e++)n.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(n.__webglColorRenderbuffer[e]);n.__webglDepthRenderbuffer&&t.deleteRenderbuffer(n.__webglDepthRenderbuffer)}const r=e.textures;for(let e=0,n=r.length;e<n;e++){const n=i.get(r[e]);n.__webglTexture&&(t.deleteTexture(n.__webglTexture),a.memory.textures--),i.remove(r[e])}i.remove(e)}(n)}function T(e){const n=i.get(e);t.deleteTexture(n.__webglTexture);const r=e.source;delete d.get(r)[n.__cacheKey],a.memory.textures--}let w=0;function E(e,r){const s=i.get(e);if(e.isVideoTexture&&function(t){const e=a.render.frame;h.get(t)!==e&&(h.set(t,e),t.update())}(e),!1===e.isRenderTargetTexture&&e.version>0&&s.__version!==e.version){const t=e.image;if(null===t)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(!1!==t.complete)return void L(s,e,r);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(t.TEXTURE_2D,s.__webglTexture,t.TEXTURE0+r)}const A={[pt]:t.REPEAT,[mt]:t.CLAMP_TO_EDGE,[ft]:t.MIRRORED_REPEAT},R={[gt]:t.NEAREST,[vt]:t.NEAREST_MIPMAP_NEAREST,[xt]:t.NEAREST_MIPMAP_LINEAR,[Mt]:t.LINEAR,[St]:t.LINEAR_MIPMAP_NEAREST,[Tt]:t.LINEAR_MIPMAP_LINEAR},C={[vn]:t.NEVER,[Tn]:t.ALWAYS,[_n]:t.LESS,[yn]:t.LEQUAL,[xn]:t.EQUAL,[bn]:t.GEQUAL,[Mn]:t.GREATER,[Sn]:t.NOTEQUAL};function I(n,s){if(s.type!==Lt||!1!==e.has("OES_texture_float_linear")||s.magFilter!==Mt&&s.magFilter!==St&&s.magFilter!==xt&&s.magFilter!==Tt&&s.minFilter!==Mt&&s.minFilter!==St&&s.minFilter!==xt&&s.minFilter!==Tt||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(n,t.TEXTURE_WRAP_S,A[s.wrapS]),t.texParameteri(n,t.TEXTURE_WRAP_T,A[s.wrapT]),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,A[s.wrapR]),t.texParameteri(n,t.TEXTURE_MAG_FILTER,R[s.magFilter]),t.texParameteri(n,t.TEXTURE_MIN_FILTER,R[s.minFilter]),s.compareFunction&&(t.texParameteri(n,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(n,t.TEXTURE_COMPARE_FUNC,C[s.compareFunction])),!0===e.has("EXT_texture_filter_anisotropic")){if(s.magFilter===gt)return;if(s.minFilter!==xt&&s.minFilter!==Tt)return;if(s.type===Lt&&!1===e.has("OES_texture_float_linear"))return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const a=e.get("EXT_texture_filter_anisotropic");t.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function P(e,n){let i=!1;void 0===e.__webglInit&&(e.__webglInit=!0,n.addEventListener("dispose",S));const r=n.source;let s=d.get(r);void 0===s&&(s={},d.set(r,s));const o=function(t){const e=[];return e.push(t.wrapS),e.push(t.wrapT),e.push(t.wrapR||0),e.push(t.magFilter),e.push(t.minFilter),e.push(t.anisotropy),e.push(t.internalFormat),e.push(t.format),e.push(t.type),e.push(t.generateMipmaps),e.push(t.premultiplyAlpha),e.push(t.flipY),e.push(t.unpackAlignment),e.push(t.colorSpace),e.join()}(n);if(o!==e.__cacheKey){void 0===s[o]&&(s[o]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,i=!0),s[o].usedTimes++;const r=s[e.__cacheKey];void 0!==r&&(s[e.__cacheKey].usedTimes--,0===r.usedTimes&&T(n)),e.__cacheKey=o,e.__webglTexture=s[o].texture}return i}function L(e,a,o){let l=t.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(l=t.TEXTURE_2D_ARRAY),a.isData3DTexture&&(l=t.TEXTURE_3D);const c=P(e,a),h=a.source;n.bindTexture(l,e.__webglTexture,t.TEXTURE0+o);const u=i.get(h);if(h.version!==u.__version||!0===c){n.activeTexture(t.TEXTURE0+o);const e=ai.getPrimaries(ai.workingColorSpace),i=a.colorSpace===Ze?null:ai.getPrimaries(a.colorSpace),d=a.colorSpace===Ze||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let p=f(a.image,!1,r.maxTextureSize);p=k(a,p);const m=s.convert(a.format,a.colorSpace),_=s.convert(a.type);let S,b=x(a.internalFormat,m,_,a.colorSpace,a.isVideoTexture);I(l,a);const T=a.mipmaps,w=!0!==a.isVideoTexture,E=void 0===u.__version||!0===c,A=h.dataReady,R=M(a,p);if(a.isDepthTexture)b=y(a.format===Wt,a.type),E&&(w?n.texStorage2D(t.TEXTURE_2D,1,b,p.width,p.height):n.texImage2D(t.TEXTURE_2D,0,b,p.width,p.height,0,m,_,null));else if(a.isDataTexture)if(T.length>0){w&&E&&n.texStorage2D(t.TEXTURE_2D,R,b,T[0].width,T[0].height);for(let e=0,i=T.length;e<i;e++)S=T[e],w?A&&n.texSubImage2D(t.TEXTURE_2D,e,0,0,S.width,S.height,m,_,S.data):n.texImage2D(t.TEXTURE_2D,e,b,S.width,S.height,0,m,_,S.data);a.generateMipmaps=!1}else w?(E&&n.texStorage2D(t.TEXTURE_2D,R,b,p.width,p.height),A&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,p.width,p.height,m,_,p.data)):n.texImage2D(t.TEXTURE_2D,0,b,p.width,p.height,0,m,_,p.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){w&&E&&n.texStorage3D(t.TEXTURE_2D_ARRAY,R,b,T[0].width,T[0].height,p.depth);for(let e=0,i=T.length;e<i;e++)if(S=T[e],a.format!==kt)if(null!==m)if(w){if(A)if(a.layerUpdates.size>0){const i=Vl(S.width,S.height,a.format,a.type);for(const r of a.layerUpdates){const s=S.data.subarray(r*i/S.data.BYTES_PER_ELEMENT,(r+1)*i/S.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,r,S.width,S.height,1,m,s)}a.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,p.depth,m,S.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,e,b,S.width,S.height,p.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?A&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,p.depth,m,_,S.data):n.texImage3D(t.TEXTURE_2D_ARRAY,e,b,S.width,S.height,p.depth,0,m,_,S.data)}else{w&&E&&n.texStorage2D(t.TEXTURE_2D,R,b,T[0].width,T[0].height);for(let e=0,i=T.length;e<i;e++)S=T[e],a.format!==kt?null!==m?w?A&&n.compressedTexSubImage2D(t.TEXTURE_2D,e,0,0,S.width,S.height,m,S.data):n.compressedTexImage2D(t.TEXTURE_2D,e,b,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?A&&n.texSubImage2D(t.TEXTURE_2D,e,0,0,S.width,S.height,m,_,S.data):n.texImage2D(t.TEXTURE_2D,e,b,S.width,S.height,0,m,_,S.data)}else if(a.isDataArrayTexture)if(w){if(E&&n.texStorage3D(t.TEXTURE_2D_ARRAY,R,b,p.width,p.height,p.depth),A)if(a.layerUpdates.size>0){const e=Vl(p.width,p.height,a.format,a.type);for(const i of a.layerUpdates){const r=p.data.subarray(i*e/p.data.BYTES_PER_ELEMENT,(i+1)*e/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,i,p.width,p.height,1,m,_,r)}a.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,_,p.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,b,p.width,p.height,p.depth,0,m,_,p.data);else if(a.isData3DTexture)w?(E&&n.texStorage3D(t.TEXTURE_3D,R,b,p.width,p.height,p.depth),A&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,_,p.data)):n.texImage3D(t.TEXTURE_3D,0,b,p.width,p.height,p.depth,0,m,_,p.data);else if(a.isFramebufferTexture){if(E)if(w)n.texStorage2D(t.TEXTURE_2D,R,b,p.width,p.height);else{let e=p.width,i=p.height;for(let r=0;r<R;r++)n.texImage2D(t.TEXTURE_2D,r,b,e,i,0,m,_,null),e>>=1,i>>=1}}else if(T.length>0){if(w&&E){const e=V(T[0]);n.texStorage2D(t.TEXTURE_2D,R,b,e.width,e.height)}for(let e=0,i=T.length;e<i;e++)S=T[e],w?A&&n.texSubImage2D(t.TEXTURE_2D,e,0,0,m,_,S):n.texImage2D(t.TEXTURE_2D,e,b,m,_,S);a.generateMipmaps=!1}else if(w){if(E){const e=V(p);n.texStorage2D(t.TEXTURE_2D,R,b,e.width,e.height)}A&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,m,_,p)}else n.texImage2D(t.TEXTURE_2D,0,b,m,_,p);g(a)&&v(l),u.__version=h.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}function U(e,r,a,l,c,h){const u=s.convert(a.format,a.colorSpace),d=s.convert(a.type),p=x(a.internalFormat,u,d,a.colorSpace),m=i.get(r),f=i.get(a);if(f.__renderTarget=r,!m.__hasExternalTextures){const e=Math.max(1,r.width>>h),i=Math.max(1,r.height>>h);c===t.TEXTURE_3D||c===t.TEXTURE_2D_ARRAY?n.texImage3D(c,h,p,e,i,r.depth,0,u,d,null):n.texImage2D(c,h,p,e,i,0,u,d,null)}n.bindFramebuffer(t.FRAMEBUFFER,e),z(r)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,l,c,f.__webglTexture,0,B(r)):(c===t.TEXTURE_2D||c>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,l,c,f.__webglTexture,h),n.bindFramebuffer(t.FRAMEBUFFER,null)}function D(e,n,i){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer){const r=n.depthTexture,s=r&&r.isDepthTexture?r.type:null,a=y(n.stencilBuffer,s),l=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,c=B(n);z(n)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,c,a,n.width,n.height):i?t.renderbufferStorageMultisample(t.RENDERBUFFER,c,a,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,a,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,l,t.RENDERBUFFER,e)}else{const e=n.textures;for(let r=0;r<e.length;r++){const a=e[r],l=s.convert(a.format,a.colorSpace),c=s.convert(a.type),h=x(a.internalFormat,l,c,a.colorSpace),u=B(n);i&&!1===z(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,u,h,n.width,n.height):z(n)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,u,h,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,h,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function N(e){const r=i.get(e),s=!0===e.isWebGLCubeRenderTarget;if(r.__boundDepthTexture!==e.depthTexture){const t=e.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),t){const e=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,t.removeEventListener("dispose",e)};t.addEventListener("dispose",e),r.__depthDisposeCallback=e}r.__boundDepthTexture=t}if(e.depthTexture&&!r.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");!function(e,r){if(r&&r.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,e),!r.depthTexture||!r.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const s=i.get(r.depthTexture);s.__renderTarget=r,s.__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),E(r.depthTexture,0);const a=s.__webglTexture,l=B(r);if(r.depthTexture.format===Gt)z(r)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,a,0,l):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,a,0);else{if(r.depthTexture.format!==Wt)throw new Error("Unknown depthTexture format");z(r)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,a,0,l):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,a,0)}}(r.__webglFramebuffer,e)}else if(s){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer[i]),void 0===r.__webglDepthbuffer[i])r.__webglDepthbuffer[i]=t.createRenderbuffer(),D(r.__webglDepthbuffer[i],e,!1);else{const n=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,s=r.__webglDepthbuffer[i];t.bindRenderbuffer(t.RENDERBUFFER,s),t.framebufferRenderbuffer(t.FRAMEBUFFER,n,t.RENDERBUFFER,s)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer),void 0===r.__webglDepthbuffer)r.__webglDepthbuffer=t.createRenderbuffer(),D(r.__webglDepthbuffer,e,!1);else{const n=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,n,t.RENDERBUFFER,i)}n.bindFramebuffer(t.FRAMEBUFFER,null)}const O=[],F=[];function B(t){return Math.min(r.maxSamples,t.samples)}function z(t){const n=i.get(t);return t.samples>0&&!0===e.has("WEBGL_multisampled_render_to_texture")&&!1!==n.__useRenderToTexture}function k(t,e){const n=t.colorSpace,i=t.format,r=t.type;return!0===t.isCompressedTexture||!0===t.isVideoTexture||n!==Ke&&n!==Ze&&(ai.getTransfer(n)===Qe?i===kt&&r===Et||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",n)),e}function V(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement?(c.width=t.naturalWidth||t.width,c.height=t.naturalHeight||t.height):"undefined"!=typeof VideoFrame&&t instanceof VideoFrame?(c.width=t.displayWidth,c.height=t.displayHeight):(c.width=t.width,c.height=t.height),c}this.allocateTextureUnit=function(){const t=w;return t>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+r.maxTextures),w+=1,t},this.resetTextureUnits=function(){w=0},this.setTexture2D=E,this.setTexture2DArray=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?L(s,e,r):n.bindTexture(t.TEXTURE_2D_ARRAY,s.__webglTexture,t.TEXTURE0+r)},this.setTexture3D=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?L(s,e,r):n.bindTexture(t.TEXTURE_3D,s.__webglTexture,t.TEXTURE0+r)},this.setTextureCube=function(e,a){const o=i.get(e);e.version>0&&o.__version!==e.version?function(e,a,o){if(6!==a.image.length)return;const l=P(e,a),c=a.source;n.bindTexture(t.TEXTURE_CUBE_MAP,e.__webglTexture,t.TEXTURE0+o);const h=i.get(c);if(c.version!==h.__version||!0===l){n.activeTexture(t.TEXTURE0+o);const e=ai.getPrimaries(ai.workingColorSpace),i=a.colorSpace===Ze?null:ai.getPrimaries(a.colorSpace),u=a.colorSpace===Ze||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);const d=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,m=[];for(let t=0;t<6;t++)m[t]=d||p?p?a.image[t].image:a.image[t]:f(a.image[t],!0,r.maxCubemapSize),m[t]=k(a,m[t]);const _=m[0],y=s.convert(a.format,a.colorSpace),S=s.convert(a.type),b=x(a.internalFormat,y,S,a.colorSpace),T=!0!==a.isVideoTexture,w=void 0===h.__version||!0===l,E=c.dataReady;let A,R=M(a,_);if(I(t.TEXTURE_CUBE_MAP,a),d){T&&w&&n.texStorage2D(t.TEXTURE_CUBE_MAP,R,b,_.width,_.height);for(let e=0;e<6;e++){A=m[e].mipmaps;for(let i=0;i<A.length;i++){const r=A[i];a.format!==kt?null!==y?T?E&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,y,r.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,b,r.width,r.height,0,r.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):T?E&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,y,S,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,b,r.width,r.height,0,y,S,r.data)}}}else{if(A=a.mipmaps,T&&w){A.length>0&&R++;const e=V(m[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,R,b,e.width,e.height)}for(let e=0;e<6;e++)if(p){T?E&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,y,S,m[e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,m[e].width,m[e].height,0,y,S,m[e].data);for(let i=0;i<A.length;i++){const r=A[i].image[e].image;T?E&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,r.width,r.height,y,S,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,b,r.width,r.height,0,y,S,r.data)}}else{T?E&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,y,S,m[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,y,S,m[e]);for(let i=0;i<A.length;i++){const r=A[i];T?E&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,y,S,r.image[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,b,y,S,r.image[e])}}}g(a)&&v(t.TEXTURE_CUBE_MAP),h.__version=c.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}(o,e,a):n.bindTexture(t.TEXTURE_CUBE_MAP,o.__webglTexture,t.TEXTURE0+a)},this.rebindTextures=function(e,n,r){const s=i.get(e);void 0!==n&&U(s.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),void 0!==r&&N(e)},this.setupRenderTarget=function(e){const r=e.texture,o=i.get(e),l=i.get(r);e.addEventListener("dispose",b);const c=e.textures,h=!0===e.isWebGLCubeRenderTarget,u=c.length>1;if(u||(void 0===l.__webglTexture&&(l.__webglTexture=t.createTexture()),l.__version=r.version,a.memory.textures++),h){o.__webglFramebuffer=[];for(let e=0;e<6;e++)if(r.mipmaps&&r.mipmaps.length>0){o.__webglFramebuffer[e]=[];for(let n=0;n<r.mipmaps.length;n++)o.__webglFramebuffer[e][n]=t.createFramebuffer()}else o.__webglFramebuffer[e]=t.createFramebuffer()}else{if(r.mipmaps&&r.mipmaps.length>0){o.__webglFramebuffer=[];for(let e=0;e<r.mipmaps.length;e++)o.__webglFramebuffer[e]=t.createFramebuffer()}else o.__webglFramebuffer=t.createFramebuffer();if(u)for(let e=0,n=c.length;e<n;e++){const n=i.get(c[e]);void 0===n.__webglTexture&&(n.__webglTexture=t.createTexture(),a.memory.textures++)}if(e.samples>0&&!1===z(e)){o.__webglMultisampledFramebuffer=t.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){const i=c[n];o.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,o.__webglColorRenderbuffer[n]);const r=s.convert(i.format,i.colorSpace),a=s.convert(i.type),l=x(i.internalFormat,r,a,i.colorSpace,!0===e.isXRRenderTarget),h=B(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,h,l,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,o.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(o.__webglDepthRenderbuffer=t.createRenderbuffer(),D(o.__webglDepthRenderbuffer,e,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(h){n.bindTexture(t.TEXTURE_CUBE_MAP,l.__webglTexture),I(t.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps&&r.mipmaps.length>0)for(let i=0;i<r.mipmaps.length;i++)U(o.__webglFramebuffer[n][i],e,r,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else U(o.__webglFramebuffer[n],e,r,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(r)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(u){for(let r=0,s=c.length;r<s;r++){const s=c[r],a=i.get(s);n.bindTexture(t.TEXTURE_2D,a.__webglTexture),I(t.TEXTURE_2D,s),U(o.__webglFramebuffer,e,s,t.COLOR_ATTACHMENT0+r,t.TEXTURE_2D,0),g(s)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let i=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(i,l.__webglTexture),I(i,r),r.mipmaps&&r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)U(o.__webglFramebuffer[n],e,r,t.COLOR_ATTACHMENT0,i,n);else U(o.__webglFramebuffer,e,r,t.COLOR_ATTACHMENT0,i,0);g(r)&&v(i),n.unbindTexture()}e.depthBuffer&&N(e)},this.updateRenderTargetMipmap=function(t){const e=t.textures;for(let r=0,s=e.length;r<s;r++){const s=e[r];if(g(s)){const e=_(t),r=i.get(s).__webglTexture;n.bindTexture(e,r),v(e),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0)if(!1===z(e)){const r=e.textures,s=e.width,a=e.height;let o=t.COLOR_BUFFER_BIT;const c=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,h=i.get(e),u=r.length>1;if(u)for(let e=0;e<r.length;e++)n.bindFramebuffer(t.FRAMEBUFFER,h.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,h.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,h.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,h.__webglFramebuffer);for(let n=0;n<r.length;n++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(o|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(o|=t.STENCIL_BUFFER_BIT)),u){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,h.__webglColorRenderbuffer[n]);const e=i.get(r[n]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,s,a,0,0,s,a,o,t.NEAREST),!0===l&&(O.length=0,F.length=0,O.push(t.COLOR_ATTACHMENT0+n),e.depthBuffer&&!1===e.resolveDepthBuffer&&(O.push(c),F.push(c),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,F)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,O))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),u)for(let e=0;e<r.length;e++){n.bindFramebuffer(t.FRAMEBUFFER,h.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,h.__webglColorRenderbuffer[e]);const s=i.get(r[e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,h.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,s,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,h.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&!1===e.resolveDepthBuffer&&l){const n=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[n])}},this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=U,this.useMultisampledRTT=z}function Wl(t,e){return{convert:function(n,i=""){let r;const s=ai.getTransfer(i);if(n===Et)return t.UNSIGNED_BYTE;if(n===Dt)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Nt)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Ft)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===At)return t.BYTE;if(n===Rt)return t.SHORT;if(n===Ct)return t.UNSIGNED_SHORT;if(n===It)return t.INT;if(n===Pt)return t.UNSIGNED_INT;if(n===Lt)return t.FLOAT;if(n===Ut)return t.HALF_FLOAT;if(n===Bt)return t.ALPHA;if(n===zt)return t.RGB;if(n===kt)return t.RGBA;if(n===Vt)return t.LUMINANCE;if(n===Ht)return t.LUMINANCE_ALPHA;if(n===Gt)return t.DEPTH_COMPONENT;if(n===Wt)return t.DEPTH_STENCIL;if(n===Xt)return t.RED;if(n===jt)return t.RED_INTEGER;if(n===qt)return t.RG;if(n===Yt)return t.RG_INTEGER;if(n===Jt)return t.RGBA_INTEGER;if(n===Kt||n===$t||n===Qt||n===te)if(s===Qe){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),null===r)return null;if(n===Kt)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$t)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qt)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===te)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),null===r)return null;if(n===Kt)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$t)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qt)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===te)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===ee||n===ne||n===ie||n===re){if(r=e.get("WEBGL_compressed_texture_pvrtc"),null===r)return null;if(n===ee)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ne)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ie)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===re)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===se||n===ae||n===oe){if(r=e.get("WEBGL_compressed_texture_etc"),null===r)return null;if(n===se||n===ae)return s===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oe)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===le||n===ce||n===he||n===ue||n===de||n===pe||n===me||n===fe||n===ge||n===ve||n===_e||n===xe||n===ye||n===Me){if(r=e.get("WEBGL_compressed_texture_astc"),null===r)return null;if(n===le)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ce)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===he)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ue)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===de)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pe)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===me)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fe)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ge)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ve)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_e)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xe)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ye)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Me)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Se||n===be||n===Te){if(r=e.get("EXT_texture_compression_bptc"),null===r)return null;if(n===Se)return s===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===be)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Te)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===we||n===Ee||n===Ae||n===Re){if(r=e.get("EXT_texture_compression_rgtc"),null===r)return null;if(n===Se)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ee)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ae)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Re)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Ot?t.UNSIGNED_INT_24_8:void 0!==t[n]?t[n]:null}}}class Xl extends Js{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class jl extends Lr{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ql={type:"move"};class Yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new jl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new jl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Ci,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Ci),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new jl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Ci,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Ci),this._grip}dispatchEvent(t){return null!==this._targetRay&&this._targetRay.dispatchEvent(t),null!==this._grip&&this._grip.dispatchEvent(t),null!==this._hand&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&"visible-blurred"!==e.session.visibilityState){if(l&&t.hand){s=!0;for(const i of t.hand.values()){const t=e.getJointPose(i,n),r=this._getHandJoint(l,i);null!==t&&(r.matrix.fromArray(t.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,r.jointRadius=t.radius),r.visible=null!==t}const i=l.joints["index-finger-tip"],r=l.joints["thumb-tip"],a=i.position.distanceTo(r.position),o=.02,c=.005;l.inputState.pinching&&a>o+c?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&a<=o-c&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else null!==o&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),null!==r&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));null!==a&&(i=e.getPose(t.targetRaySpace,n),null===i&&null!==r&&(i=r),null!==i&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ql)))}return null!==a&&(a.visible=null!==i),null!==o&&(o.visible=null!==r),null!==l&&(l.visible=null!==s),this}_getHandJoint(t,e){if(void 0===t.joints[e.jointName]){const n=new jl;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Zl{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(null===this.texture){const i=new yi;t.properties.get(i).__webglTexture=e.texture,e.depthNear==n.depthNear&&e.depthFar==n.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(null!==this.texture&&null===this.mesh){const e=t.cameras[0].viewport,n=new Xs({vertexShader:"\nvoid main() {\n\n\tgl_Position = vec4( position, 1.0 );\n\n}",fragmentShader:"\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n\tvec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n\tif ( coord.x >= 1.0 ) {\n\n\t\tgl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n\t} else {\n\n\t\tgl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n\t}\n\n}",uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bs(new ha(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jl extends Bn{constructor(t,e){super();const n=this;let i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null;const m=new Zl,f=e.getContextAttributes();let g=null,v=null;const _=[],x=[],y=new Jn;let M=null;const S=new Js;S.viewport=new Mi;const b=new Js;b.viewport=new Mi;const T=[S,b],w=new Xl;let E=null,A=null;function R(t){const e=x.indexOf(t.inputSource);if(-1===e)return;const n=_[e];void 0!==n&&(n.update(t.inputSource,t.frame,l||s),n.dispatchEvent({type:t.type,data:t.inputSource}))}function C(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",I);for(let t=0;t<_.length;t++){const e=x[t];null!==e&&(x[t]=null,_[t].disconnect(e))}E=null,A=null,m.reset(),t.setRenderTarget(g),d=null,u=null,h=null,i=null,v=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}function I(t){for(let e=0;e<t.removed.length;e++){const n=t.removed[e],i=x.indexOf(n);i>=0&&(x[i]=null,_[i].disconnect(n))}for(let e=0;e<t.added.length;e++){const n=t.added[e];let i=x.indexOf(n);if(-1===i){for(let t=0;t<_.length;t++){if(t>=x.length){x.push(n),i=t;break}if(null===x[t]){x[t]=n,i=t;break}}if(-1===i)break}const r=_[i];r&&r.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let e=_[t];return void 0===e&&(e=new Yl,_[t]=e),e.getTargetRaySpace()},this.getControllerGrip=function(t){let e=_[t];return void 0===e&&(e=new Yl,_[t]=e),e.getGripSpace()},this.getHand=function(t){let e=_[t];return void 0===e&&(e=new Yl,_[t]=e),e.getHandSpace()},this.setFramebufferScaleFactor=function(t){r=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){a=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(t){l=t},this.getBaseLayer=function(){return null!==u?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(c){if(i=c,null!==i){if(g=t.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",C),i.addEventListener("inputsourceschange",I),!0!==f.xrCompatible&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),void 0===i.renderState.layers){const n={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,n),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new bi(d.framebufferWidth,d.framebufferHeight,{format:kt,type:Et,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let n=null,s=null,a=null;f.depth&&(a=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,n=f.stencil?Wt:Gt,s=f.stencil?Ot:Pt);const o={colorFormat:e.RGBA8,depthFormat:a,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(o),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new bi(u.textureWidth,u.textureHeight,{format:kt,type:Et,depthTexture:new Ya(u.textureWidth,u.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:!1===u.ignoreDepthValues})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),N.setContext(i),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(null!==i)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};const P=new Ci,L=new Ci;function U(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(null===i)return;let e=t.near,n=t.far;null!==m.texture&&(m.depthNear>0&&(e=m.depthNear),m.depthFar>0&&(n=m.depthFar)),w.near=b.near=S.near=e,w.far=b.far=S.far=n,E===w.near&&A===w.far||(i.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,A=w.far),S.layers.mask=2|t.layers.mask,b.layers.mask=4|t.layers.mask,w.layers.mask=S.layers.mask|b.layers.mask;const r=t.parent,s=w.cameras;U(w,r);for(let t=0;t<s.length;t++)U(s[t],r);2===s.length?function(t,e,n){P.setFromMatrixPosition(e.matrixWorld),L.setFromMatrixPosition(n.matrixWorld);const i=P.distanceTo(L),r=e.projectionMatrix.elements,s=n.projectionMatrix.elements,a=r[14]/(r[10]-1),o=r[14]/(r[10]+1),l=(r[9]+1)/r[5],c=(r[9]-1)/r[5],h=(r[8]-1)/r[0],u=(s[8]+1)/s[0],d=a*h,p=a*u,m=i/(-h+u),f=m*-h;if(e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(f),t.translateZ(m),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert(),-1===r[10])t.projectionMatrix.copy(e.projectionMatrix),t.projectionMatrixInverse.copy(e.projectionMatrixInverse);else{const e=a+m,n=o+m,r=d-f,s=p+(i-f),h=l*o/n*e,u=c*o/n*e;t.projectionMatrix.makePerspective(r,s,h,u,e,n),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}}(w,S,b):w.projectionMatrix.copy(S.projectionMatrix),function(t,e,n){null===n?t.matrix.copy(e.matrixWorld):(t.matrix.copy(n.matrixWorld),t.matrix.invert(),t.matrix.multiply(e.matrixWorld));t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(e.projectionMatrix),t.projectionMatrixInverse.copy(e.projectionMatrixInverse),t.isPerspectiveCamera&&(t.fov=2*Hn*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1)}(t,w,r)},this.getCamera=function(){return w},this.getFoveation=function(){if(null!==u||null!==d)return o},this.setFoveation=function(t){o=t,null!==u&&(u.fixedFoveation=t),null!==d&&void 0!==d.fixedFoveation&&(d.fixedFoveation=t)},this.hasDepthSensing=function(){return null!==m.texture},this.getDepthSensingMesh=function(){return m.getMesh(w)};let D=null;const N=new la;N.setAnimationLoop((function(e,r){if(c=r.getViewerPose(l||s),p=r,null!==c){const e=c.views;null!==d&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let n=!1;e.length!==w.cameras.length&&(w.cameras.length=0,n=!0);for(let i=0;i<e.length;i++){const r=e[i];let s=null;if(null!==d)s=d.getViewport(r);else{const e=h.getViewSubImage(u,r);s=e.viewport,0===i&&(t.setRenderTargetTextures(v,e.colorTexture,u.ignoreDepthValues?void 0:e.depthStencilTexture),t.setRenderTarget(v))}let a=T[i];void 0===a&&(a=new Js,a.layers.enable(i),a.viewport=new Mi,T[i]=a),a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(r.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(s.x,s.y,s.width,s.height),0===i&&(w.matrix.copy(a.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),!0===n&&w.cameras.push(a)}const r=i.enabledFeatures;if(r&&r.includes("depth-sensing")){const n=h.getDepthInformation(e[0]);n&&n.isValid&&n.texture&&m.init(t,n,i.renderState)}}for(let t=0;t<_.length;t++){const e=x[t],n=_[t];null!==e&&void 0!==n&&n.update(e,r,l||s)}D&&D(e,r),r.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:r}),p=null})),this.setAnimationLoop=function(t){D=t},this.dispose=function(){}}}const Kl=new fr,$l=new sr;function Ql(t,e){function n(t,e){!0===t.matrixAutoUpdate&&t.updateMatrix(),e.value.copy(t.matrix)}function i(t,i){t.opacity.value=i.opacity,i.color&&t.diffuse.value.copy(i.color),i.emissive&&t.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(t.map.value=i.map,n(i.map,t.mapTransform)),i.alphaMap&&(t.alphaMap.value=i.alphaMap,n(i.alphaMap,t.alphaMapTransform)),i.bumpMap&&(t.bumpMap.value=i.bumpMap,n(i.bumpMap,t.bumpMapTransform),t.bumpScale.value=i.bumpScale,1===i.side&&(t.bumpScale.value*=-1)),i.normalMap&&(t.normalMap.value=i.normalMap,n(i.normalMap,t.normalMapTransform),t.normalScale.value.copy(i.normalScale),1===i.side&&t.normalScale.value.negate()),i.displacementMap&&(t.displacementMap.value=i.displacementMap,n(i.displacementMap,t.displacementMapTransform),t.displacementScale.value=i.displacementScale,t.displacementBias.value=i.displacementBias),i.emissiveMap&&(t.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,t.emissiveMapTransform)),i.specularMap&&(t.specularMap.value=i.specularMap,n(i.specularMap,t.specularMapTransform)),i.alphaTest>0&&(t.alphaTest.value=i.alphaTest);const r=e.get(i),s=r.envMap,a=r.envMapRotation;s&&(t.envMap.value=s,Kl.copy(a),Kl.x*=-1,Kl.y*=-1,Kl.z*=-1,s.isCubeTexture&&!1===s.isRenderTargetTexture&&(Kl.y*=-1,Kl.z*=-1),t.envMapRotation.value.setFromMatrix4($l.makeRotationFromEuler(Kl)),t.flipEnvMap.value=s.isCubeTexture&&!1===s.isRenderTargetTexture?-1:1,t.reflectivity.value=i.reflectivity,t.ior.value=i.ior,t.refractionRatio.value=i.refractionRatio),i.lightMap&&(t.lightMap.value=i.lightMap,t.lightMapIntensity.value=i.lightMapIntensity,n(i.lightMap,t.lightMapTransform)),i.aoMap&&(t.aoMap.value=i.aoMap,t.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,t.aoMapTransform))}return{refreshFogUniforms:function(e,n){n.color.getRGB(e.fogColor.value,Gs(t)),n.isFog?(e.fogNear.value=n.near,e.fogFar.value=n.far):n.isFogExp2&&(e.fogDensity.value=n.density)},refreshMaterialUniforms:function(t,r,s,a,o){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(t,r):r.isMeshToonMaterial?(i(t,r),function(t,e){e.gradientMap&&(t.gradientMap.value=e.gradientMap)}(t,r)):r.isMeshPhongMaterial?(i(t,r),function(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4)}(t,r)):r.isMeshStandardMaterial?(i(t,r),function(t,e){t.metalness.value=e.metalness,e.metalnessMap&&(t.metalnessMap.value=e.metalnessMap,n(e.metalnessMap,t.metalnessMapTransform));t.roughness.value=e.roughness,e.roughnessMap&&(t.roughnessMap.value=e.roughnessMap,n(e.roughnessMap,t.roughnessMapTransform));e.envMap&&(t.envMapIntensity.value=e.envMapIntensity)}(t,r),r.isMeshPhysicalMaterial&&function(t,e,i){t.ior.value=e.ior,e.sheen>0&&(t.sheenColor.value.copy(e.sheenColor).multiplyScalar(e.sheen),t.sheenRoughness.value=e.sheenRoughness,e.sheenColorMap&&(t.sheenColorMap.value=e.sheenColorMap,n(e.sheenColorMap,t.sheenColorMapTransform)),e.sheenRoughnessMap&&(t.sheenRoughnessMap.value=e.sheenRoughnessMap,n(e.sheenRoughnessMap,t.sheenRoughnessMapTransform)));e.clearcoat>0&&(t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.clearcoatMap&&(t.clearcoatMap.value=e.clearcoatMap,n(e.clearcoatMap,t.clearcoatMapTransform)),e.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=e.clearcoatRoughnessMap,n(e.clearcoatRoughnessMap,t.clearcoatRoughnessMapTransform)),e.clearcoatNormalMap&&(t.clearcoatNormalMap.value=e.clearcoatNormalMap,n(e.clearcoatNormalMap,t.clearcoatNormalMapTransform),t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),1===e.side&&t.clearcoatNormalScale.value.negate()));e.dispersion>0&&(t.dispersion.value=e.dispersion);e.iridescence>0&&(t.iridescence.value=e.iridescence,t.iridescenceIOR.value=e.iridescenceIOR,t.iridescenceThicknessMinimum.value=e.iridescenceThicknessRange[0],t.iridescenceThicknessMaximum.value=e.iridescenceThicknessRange[1],e.iridescenceMap&&(t.iridescenceMap.value=e.iridescenceMap,n(e.iridescenceMap,t.iridescenceMapTransform)),e.iridescenceThicknessMap&&(t.iridescenceThicknessMap.value=e.iridescenceThicknessMap,n(e.iridescenceThicknessMap,t.iridescenceThicknessMapTransform)));e.transmission>0&&(t.transmission.value=e.transmission,t.transmissionSamplerMap.value=i.texture,t.transmissionSamplerSize.value.set(i.width,i.height),e.transmissionMap&&(t.transmissionMap.value=e.transmissionMap,n(e.transmissionMap,t.transmissionMapTransform)),t.thickness.value=e.thickness,e.thicknessMap&&(t.thicknessMap.value=e.thicknessMap,n(e.thicknessMap,t.thicknessMapTransform)),t.attenuationDistance.value=e.attenuationDistance,t.attenuationColor.value.copy(e.attenuationColor));e.anisotropy>0&&(t.anisotropyVector.value.set(e.anisotropy*Math.cos(e.anisotropyRotation),e.anisotropy*Math.sin(e.anisotropyRotation)),e.anisotropyMap&&(t.anisotropyMap.value=e.anisotropyMap,n(e.anisotropyMap,t.anisotropyMapTransform)));t.specularIntensity.value=e.specularIntensity,t.specularColor.value.copy(e.specularColor),e.specularColorMap&&(t.specularColorMap.value=e.specularColorMap,n(e.specularColorMap,t.specularColorMapTransform));e.specularIntensityMap&&(t.specularIntensityMap.value=e.specularIntensityMap,n(e.specularIntensityMap,t.specularIntensityMapTransform))}(t,r,o)):r.isMeshMatcapMaterial?(i(t,r),function(t,e){e.matcap&&(t.matcap.value=e.matcap)}(t,r)):r.isMeshDepthMaterial?i(t,r):r.isMeshDistanceMaterial?(i(t,r),function(t,n){const i=e.get(n).light;t.referencePosition.value.setFromMatrixPosition(i.matrixWorld),t.nearDistance.value=i.shadow.camera.near,t.farDistance.value=i.shadow.camera.far}(t,r)):r.isMeshNormalMaterial?i(t,r):r.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform))}(t,r),r.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(t,r)):r.isPointsMaterial?function(t,e,i,r){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*i,t.scale.value=.5*r,e.map&&(t.map.value=e.map,n(e.map,t.uvTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r,s,a):r.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r):r.isShadowMaterial?(t.color.value.copy(r.color),t.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function tc(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(t,e,n,i){const r=t.value,s=e+"_"+n;if(void 0===i[s])return i[s]="number"==typeof r||"boolean"==typeof r?r:r.clone(),!0;{const t=i[s];if("number"==typeof r||"boolean"==typeof r){if(t!==r)return i[s]=r,!0}else if(!1===t.equals(r))return t.copy(r),!0}return!1}function c(t){const e={boundary:0,storage:0};return"number"==typeof t||"boolean"==typeof t?(e.boundary=4,e.storage=4):t.isVector2?(e.boundary=8,e.storage=8):t.isVector3||t.isColor?(e.boundary=16,e.storage=12):t.isVector4?(e.boundary=16,e.storage=16):t.isMatrix3?(e.boundary=48,e.storage=48):t.isMatrix4?(e.boundary=64,e.storage=64):t.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",t),e}function h(e){const n=e.target;n.removeEventListener("dispose",h);const i=a.indexOf(n.__bindingPointIndex);a.splice(i,1),t.deleteBuffer(r[n.id]),delete r[n.id],delete s[n.id]}return{bind:function(t,e){const n=e.program;i.uniformBlockBinding(t,n)},update:function(n,u){let d=r[n.id];void 0===d&&(!function(t){const e=t.uniforms;let n=0;const i=16;for(let t=0,r=e.length;t<r;t++){const r=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0,e=r.length;t<e;t++){const e=r[t],s=Array.isArray(e.value)?e.value:[e.value];for(let t=0,r=s.length;t<r;t++){const r=c(s[t]),a=n%i,o=a%r.boundary,l=a+o;n+=o,0!==l&&i-l<r.storage&&(n+=i-l),e.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),e.__offset=n,n+=r.storage}}}const r=n%i;r>0&&(n+=i-r);t.__size=n,t.__cache={}}(n),d=function(e){const n=function(){for(let t=0;t<o;t++)if(-1===a.indexOf(t))return a.push(t),t;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();e.__bindingPointIndex=n;const i=t.createBuffer(),r=e.__size,s=e.usage;return t.bindBuffer(t.UNIFORM_BUFFER,i),t.bufferData(t.UNIFORM_BUFFER,r,s),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,n,i),i}(n),r[n.id]=d,n.addEventListener("dispose",h));const p=u.program;i.updateUBOMapping(n,p);const m=e.render.frame;s[n.id]!==m&&(!function(e){const n=r[e.id],i=e.uniforms,s=e.__cache;t.bindBuffer(t.UNIFORM_BUFFER,n);for(let e=0,n=i.length;e<n;e++){const n=Array.isArray(i[e])?i[e]:[i[e]];for(let i=0,r=n.length;i<r;i++){const r=n[i];if(!0===l(r,e,i,s)){const e=r.__offset,n=Array.isArray(r.value)?r.value:[r.value];let i=0;for(let s=0;s<n.length;s++){const a=n[s],o=c(a);"number"==typeof a||"boolean"==typeof a?(r.__data[0]=a,t.bufferSubData(t.UNIFORM_BUFFER,e+i,r.__data)):a.isMatrix3?(r.__data[0]=a.elements[0],r.__data[1]=a.elements[1],r.__data[2]=a.elements[2],r.__data[3]=0,r.__data[4]=a.elements[3],r.__data[5]=a.elements[4],r.__data[6]=a.elements[5],r.__data[7]=0,r.__data[8]=a.elements[6],r.__data[9]=a.elements[7],r.__data[10]=a.elements[8],r.__data[11]=0):(a.toArray(r.__data,i),i+=o.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,e,r.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}(n),s[n.id]=m)},dispose:function(){for(const e in r)t.deleteBuffer(r[e]);a=[],r={},s={}}}}class ec{constructor(e={}){const{canvas:n=ii(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;let p;if(this.isWebGLRenderer=!0,null!==i){if("undefined"!=typeof WebGLRenderingContext&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const m=new Uint32Array(4),f=new Int32Array(4);let g=null,v=null;const _=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=0,this.toneMappingExposure=1;const y=this;let M=!1,S=0,b=0,T=null,w=-1,E=null;const A=new Mi,R=new Mi;let C=null;const I=new Kr(0);let P=0,L=n.width,U=n.height,D=1,N=null,O=null;const F=new Mi(0,0,L,U),B=new Mi(0,0,L,U);let z=!1;const k=new oa;let V=!1,H=!1;const G=new sr,W=new sr,X=new Ci,j=new Mi,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function Z(){return null===T?D:1}let J,K,$,Q,tt,et,nt,it,rt,st,at,ot,lt,ct,ht,ut,dt,pt,mt,ft,gt,vt,_t,xt,yt=i;function Mt(t,e){return n.getContext(t,e)}try{const e={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${t}`),n.addEventListener("webglcontextlost",wt,!1),n.addEventListener("webglcontextrestored",At,!1),n.addEventListener("webglcontextcreationerror",Rt,!1),null===yt){const t="webgl2";if(yt=Mt(t,e),null===yt)throw Mt(t)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}function St(){J=new Ha(yt),J.init(),vt=new Wl(yt,J),K=new ya(yt,J,e,vt),$=new kl(yt,J),K.reverseDepthBuffer&&d&&$.buffers.depth.setReversed(!0),Q=new Xa(yt),tt=new wl,et=new Gl(yt,J,$,tt,K,vt,Q),nt=new Sa(y),it=new Va(y),rt=new ca(yt),_t=new _a(yt,rt),st=new Ga(yt,rt,Q,_t),at=new qa(yt,st,rt,Q),mt=new ja(yt,K,et),ut=new Ma(tt),ot=new Tl(y,nt,it,J,K,_t,ut),lt=new Ql(y,tt),ct=new Cl,ht=new Nl(J),pt=new va(y,nt,it,$,at,p,l),dt=new Bl(y,at,K),xt=new tc(yt,Q,K,$),ft=new xa(yt,J,Q),gt=new Wa(yt,J,Q),Q.programs=ot.programs,y.capabilities=K,y.extensions=J,y.properties=tt,y.renderLists=ct,y.shadowMap=dt,y.state=$,y.info=Q}St();const bt=new Jl(y,yt);function wt(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const t=Q.autoReset,e=dt.enabled,n=dt.autoUpdate,i=dt.needsUpdate,r=dt.type;St(),Q.autoReset=t,dt.enabled=e,dt.autoUpdate=n,dt.needsUpdate=i,dt.type=r}function Rt(t){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",t.statusMessage)}function It(t){const e=t.target;e.removeEventListener("dispose",It),function(t){(function(t){const e=tt.get(t).programs;void 0!==e&&(e.forEach((function(t){ot.releaseProgram(t)})),t.isShaderMaterial&&ot.releaseShaderCache(t))})(t),tt.remove(t)}(e)}function Lt(t,e,n){!0===t.transparent&&2===t.side&&!1===t.forceSinglePass?(t.side=1,t.needsUpdate=!0,qt(t,e,n),t.side=0,t.needsUpdate=!0,qt(t,e,n),t.side=2):qt(t,e,n)}this.xr=bt,this.getContext=function(){return yt},this.getContextAttributes=function(){return yt.getContextAttributes()},this.forceContextLoss=function(){const t=J.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){const t=J.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(t){void 0!==t&&(D=t,this.setSize(L,U,!1))},this.getSize=function(t){return t.set(L,U)},this.setSize=function(t,e,i=!0){bt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(L=t,U=e,n.width=Math.floor(t*D),n.height=Math.floor(e*D),!0===i&&(n.style.width=t+"px",n.style.height=e+"px"),this.setViewport(0,0,t,e))},this.getDrawingBufferSize=function(t){return t.set(L*D,U*D).floor()},this.setDrawingBufferSize=function(t,e,i){L=t,U=e,D=i,n.width=Math.floor(t*i),n.height=Math.floor(e*i),this.setViewport(0,0,t,e)},this.getCurrentViewport=function(t){return t.copy(A)},this.getViewport=function(t){return t.copy(F)},this.setViewport=function(t,e,n,i){t.isVector4?F.set(t.x,t.y,t.z,t.w):F.set(t,e,n,i),$.viewport(A.copy(F).multiplyScalar(D).round())},this.getScissor=function(t){return t.copy(B)},this.setScissor=function(t,e,n,i){t.isVector4?B.set(t.x,t.y,t.z,t.w):B.set(t,e,n,i),$.scissor(R.copy(B).multiplyScalar(D).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(t){$.setScissorTest(z=t)},this.setOpaqueSort=function(t){N=t},this.setTransparentSort=function(t){O=t},this.getClearColor=function(t){return t.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(t=!0,e=!0,n=!0){let i=0;if(t){let t=!1;if(null!==T){const e=T.texture.format;t=e===Jt||e===Yt||e===jt}if(t){const t=T.texture.type,e=t===Et||t===Pt||t===Ct||t===Ot||t===Dt||t===Nt,n=pt.getClearColor(),i=pt.getClearAlpha(),r=n.r,s=n.g,a=n.b;e?(m[0]=r,m[1]=s,m[2]=a,m[3]=i,yt.clearBufferuiv(yt.COLOR,0,m)):(f[0]=r,f[1]=s,f[2]=a,f[3]=i,yt.clearBufferiv(yt.COLOR,0,f))}else i|=yt.COLOR_BUFFER_BIT}e&&(i|=yt.DEPTH_BUFFER_BIT),n&&(i|=yt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),yt.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",wt,!1),n.removeEventListener("webglcontextrestored",At,!1),n.removeEventListener("webglcontextcreationerror",Rt,!1),ct.dispose(),ht.dispose(),tt.dispose(),nt.dispose(),it.dispose(),at.dispose(),_t.dispose(),xt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Bt),bt.removeEventListener("sessionend",zt),kt.stop()},this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=q);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=function(t,e,n,i,r){!0!==e.isScene&&(e=q);et.resetTextureUnits();const s=e.fog,a=i.isMeshStandardMaterial?e.environment:null,o=null===T?y.outputColorSpace:!0===T.isXRRenderTarget?T.texture.colorSpace:Ke,l=(i.isMeshStandardMaterial?it:nt).get(i.envMap||a),c=!0===i.vertexColors&&!!n.attributes.color&&4===n.attributes.color.itemSize,h=!!n.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),u=!!n.morphAttributes.position,d=!!n.morphAttributes.normal,p=!!n.morphAttributes.color;let m=0;i.toneMapped&&(null!==T&&!0!==T.isXRRenderTarget||(m=y.toneMapping));const f=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=void 0!==f?f.length:0,_=tt.get(i),x=v.state.lights;if(!0===V&&(!0===H||t!==E)){const e=t===E&&i.id===w;ut.setState(i,t,e)}let M=!1;i.version===_.__version?_.needsLights&&_.lightsStateVersion!==x.state.version||_.outputColorSpace!==o||r.isBatchedMesh&&!1===_.batching?M=!0:r.isBatchedMesh||!0!==_.batching?r.isBatchedMesh&&!0===_.batchingColor&&null===r.colorTexture||r.isBatchedMesh&&!1===_.batchingColor&&null!==r.colorTexture||r.isInstancedMesh&&!1===_.instancing?M=!0:r.isInstancedMesh||!0!==_.instancing?r.isSkinnedMesh&&!1===_.skinning?M=!0:r.isSkinnedMesh||!0!==_.skinning?r.isInstancedMesh&&!0===_.instancingColor&&null===r.instanceColor||r.isInstancedMesh&&!1===_.instancingColor&&null!==r.instanceColor||r.isInstancedMesh&&!0===_.instancingMorph&&null===r.morphTexture||r.isInstancedMesh&&!1===_.instancingMorph&&null!==r.morphTexture||_.envMap!==l||!0===i.fog&&_.fog!==s?M=!0:void 0===_.numClippingPlanes||_.numClippingPlanes===ut.numPlanes&&_.numIntersection===ut.numIntersection?(_.vertexAlphas!==c||_.vertexTangents!==h||_.morphTargets!==u||_.morphNormals!==d||_.morphColors!==p||_.toneMapping!==m||_.morphTargetsCount!==g)&&(M=!0):M=!0:M=!0:M=!0:M=!0:(M=!0,_.__version=i.version);let S=_.currentProgram;!0===M&&(S=qt(i,e,r));let b=!1,A=!1,R=!1;const C=S.getUniforms(),I=_.uniforms;$.useProgram(S.program)&&(b=!0,A=!0,R=!0);i.id!==w&&(w=i.id,A=!0);if(b||E!==t){$.buffers.depth.getReversed()?(G.copy(t.projectionMatrix),function(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}(G),function(t){const e=t.elements;-1===e[11]?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}(G),C.setValue(yt,"projectionMatrix",G)):C.setValue(yt,"projectionMatrix",t.projectionMatrix),C.setValue(yt,"viewMatrix",t.matrixWorldInverse);const e=C.map.cameraPosition;void 0!==e&&e.setValue(yt,X.setFromMatrixPosition(t.matrixWorld)),K.logarithmicDepthBuffer&&C.setValue(yt,"logDepthBufFC",2/(Math.log(t.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&C.setValue(yt,"isOrthographic",!0===t.isOrthographicCamera),E!==t&&(E=t,A=!0,R=!0)}if(r.isSkinnedMesh){C.setOptional(yt,r,"bindMatrix"),C.setOptional(yt,r,"bindMatrixInverse");const t=r.skeleton;t&&(null===t.boneTexture&&t.computeBoneTexture(),C.setValue(yt,"boneTexture",t.boneTexture,et))}r.isBatchedMesh&&(C.setOptional(yt,r,"batchingTexture"),C.setValue(yt,"batchingTexture",r._matricesTexture,et),C.setOptional(yt,r,"batchingIdTexture"),C.setValue(yt,"batchingIdTexture",r._indirectTexture,et),C.setOptional(yt,r,"batchingColorTexture"),null!==r._colorsTexture&&C.setValue(yt,"batchingColorTexture",r._colorsTexture,et));const P=n.morphAttributes;void 0===P.position&&void 0===P.normal&&void 0===P.color||mt.update(r,n,S);(A||_.receiveShadow!==r.receiveShadow)&&(_.receiveShadow=r.receiveShadow,C.setValue(yt,"receiveShadow",r.receiveShadow));i.isMeshGouraudMaterial&&null!==i.envMap&&(I.envMap.value=l,I.flipEnvMap.value=l.isCubeTexture&&!1===l.isRenderTargetTexture?-1:1);i.isMeshStandardMaterial&&null===i.envMap&&null!==e.environment&&(I.envMapIntensity.value=e.environmentIntensity);A&&(C.setValue(yt,"toneMappingExposure",y.toneMappingExposure),_.needsLights&&(N=R,(L=I).ambientLightColor.needsUpdate=N,L.lightProbe.needsUpdate=N,L.directionalLights.needsUpdate=N,L.directionalLightShadows.needsUpdate=N,L.pointLights.needsUpdate=N,L.pointLightShadows.needsUpdate=N,L.spotLights.needsUpdate=N,L.spotLightShadows.needsUpdate=N,L.rectAreaLights.needsUpdate=N,L.hemisphereLights.needsUpdate=N),s&&!0===i.fog&&lt.refreshFogUniforms(I,s),lt.refreshMaterialUniforms(I,i,D,U,v.state.transmissionRenderTarget[t.id]),tl.upload(yt,Zt(_),I,et));var L,N;i.isShaderMaterial&&!0===i.uniformsNeedUpdate&&(tl.upload(yt,Zt(_),I,et),i.uniformsNeedUpdate=!1);i.isSpriteMaterial&&C.setValue(yt,"center",r.center);if(C.setValue(yt,"modelViewMatrix",r.modelViewMatrix),C.setValue(yt,"normalMatrix",r.normalMatrix),C.setValue(yt,"modelMatrix",r.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){const t=i.uniformsGroups;for(let e=0,n=t.length;e<n;e++){const n=t[e];xt.update(n,S),xt.bind(n,S)}}return S}(t,e,n,i,r);$.setMaterial(i,a);let l=n.index,c=1;if(!0===i.wireframe){if(l=st.getWireframeAttribute(n),void 0===l)return;c=2}const h=n.drawRange,u=n.attributes.position;let d=h.start*c,p=(h.start+h.count)*c;null!==s&&(d=Math.max(d,s.start*c),p=Math.min(p,(s.start+s.count)*c)),null!==l?(d=Math.max(d,0),p=Math.min(p,l.count)):null!=u&&(d=Math.max(d,0),p=Math.min(p,u.count));const m=p-d;if(m<0||m===1/0)return;let f;_t.setup(r,i,o,n,l);let g=ft;if(null!==l&&(f=rt.get(l),g=gt,g.setIndex(f)),r.isMesh)!0===i.wireframe?($.setLineWidth(i.wireframeLinewidth*Z()),g.setMode(yt.LINES)):g.setMode(yt.TRIANGLES);else if(r.isLine){let t=i.linewidth;void 0===t&&(t=1),$.setLineWidth(t*Z()),r.isLineSegments?g.setMode(yt.LINES):r.isLineLoop?g.setMode(yt.LINE_LOOP):g.setMode(yt.LINE_STRIP)}else r.isPoints?g.setMode(yt.POINTS):r.isSprite&&g.setMode(yt.TRIANGLES);if(r.isBatchedMesh)if(null!==r._multiDrawInstances)g.renderMultiDrawInstances(r._multiDrawStarts,r._multiDrawCounts,r._multiDrawCount,r._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))g.renderMultiDraw(r._multiDrawStarts,r._multiDrawCounts,r._multiDrawCount);else{const t=r._multiDrawStarts,e=r._multiDrawCounts,n=r._multiDrawCount,s=l?rt.get(l).bytesPerElement:1,a=tt.get(i).currentProgram.getUniforms();for(let i=0;i<n;i++)a.setValue(yt,"_gl_DrawID",i),g.render(t[i]/s,e[i])}else if(r.isInstancedMesh)g.renderInstances(d,m,r.count);else if(n.isInstancedBufferGeometry){const t=void 0!==n._maxInstanceCount?n._maxInstanceCount:1/0,e=Math.min(n.instanceCount,t);g.renderInstances(d,m,e)}else g.render(d,m)},this.compile=function(t,e,n=null){null===n&&(n=t),v=ht.get(n),v.init(e),x.push(v),n.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(v.pushLight(t),t.castShadow&&v.pushShadow(t))})),t!==n&&t.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(v.pushLight(t),t.castShadow&&v.pushShadow(t))})),v.setupLights();const i=new Set;return t.traverse((function(t){if(!(t.isMesh||t.isPoints||t.isLine||t.isSprite))return;const e=t.material;if(e)if(Array.isArray(e))for(let r=0;r<e.length;r++){const s=e[r];Lt(s,n,t),i.add(s)}else Lt(e,n,t),i.add(e)})),x.pop(),v=null,i},this.compileAsync=function(t,e,n=null){const i=this.compile(t,e,n);return new Promise((e=>{function n(){i.forEach((function(t){tt.get(t).currentProgram.isReady()&&i.delete(t)})),0!==i.size?setTimeout(n,10):e(t)}null!==J.get("KHR_parallel_shader_compile")?n():setTimeout(n,10)}))};let Ft=null;function Bt(){kt.stop()}function zt(){kt.start()}const kt=new la;function Vt(t,e,n,i){if(!1===t.visible)return;if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)v.pushLight(t),t.castShadow&&v.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||k.intersectsSprite(t)){i&&j.setFromMatrixPosition(t.matrixWorld).applyMatrix4(W);const e=at.update(t),r=t.material;r.visible&&g.push(t,e,r,n,j.z,null)}}else if((t.isMesh||t.isLine||t.isPoints)&&(!t.frustumCulled||k.intersectsObject(t))){const e=at.update(t),r=t.material;if(i&&(void 0!==t.boundingSphere?(null===t.boundingSphere&&t.computeBoundingSphere(),j.copy(t.boundingSphere.center)):(null===e.boundingSphere&&e.computeBoundingSphere(),j.copy(e.boundingSphere.center)),j.applyMatrix4(t.matrixWorld).applyMatrix4(W)),Array.isArray(r)){const i=e.groups;for(let s=0,a=i.length;s<a;s++){const a=i[s],o=r[a.materialIndex];o&&o.visible&&g.push(t,e,o,n,j.z,a)}}else r.visible&&g.push(t,e,r,n,j.z,null)}const r=t.children;for(let t=0,s=r.length;t<s;t++)Vt(r[t],e,n,i)}function Ht(t,e,n,i){const r=t.opaque,s=t.transmissive,a=t.transparent;v.setupLightsView(n),!0===V&&ut.setGlobalState(y.clippingPlanes,n),i&&$.viewport(A.copy(i)),r.length>0&&Wt(r,e,n),s.length>0&&Wt(s,e,n),a.length>0&&Wt(a,e,n),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Gt(t,e,n,i){if(null!==(!0===n.isScene?n.overrideMaterial:null))return;void 0===v.state.transmissionRenderTarget[i.id]&&(v.state.transmissionRenderTarget[i.id]=new bi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ut:Et,minFilter:Tt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ai.workingColorSpace}));const r=v.state.transmissionRenderTarget[i.id],a=i.viewport||A;r.setSize(a.z,a.w);const o=y.getRenderTarget();y.setRenderTarget(r),y.getClearColor(I),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear(),Y&&pt.render(n);const l=y.toneMapping;y.toneMapping=0;const c=i.viewport;if(void 0!==i.viewport&&(i.viewport=void 0),v.setupLightsView(i),!0===V&&ut.setGlobalState(y.clippingPlanes,i),Wt(t,n,i),et.updateMultisampleRenderTarget(r),et.updateRenderTargetMipmap(r),!1===J.has("WEBGL_multisampled_render_to_texture")){let t=!1;for(let r=0,s=e.length;r<s;r++){const s=e[r],a=s.object,o=s.geometry,l=s.material,c=s.group;if(2===l.side&&a.layers.test(i.layers)){const e=l.side;l.side=1,l.needsUpdate=!0,Xt(a,n,i,o,l,c),l.side=e,l.needsUpdate=!0,t=!0}}!0===t&&(et.updateMultisampleRenderTarget(r),et.updateRenderTargetMipmap(r))}y.setRenderTarget(o),y.setClearColor(I,P),void 0!==c&&(i.viewport=c),y.toneMapping=l}function Wt(t,e,n){const i=!0===e.isScene?e.overrideMaterial:null;for(let r=0,s=t.length;r<s;r++){const s=t[r],a=s.object,o=s.geometry,l=null===i?s.material:i,c=s.group;a.layers.test(n.layers)&&Xt(a,e,n,o,l,c)}}function Xt(t,e,n,i,r,s){t.onBeforeRender(y,e,n,i,r,s),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),r.onBeforeRender(y,e,n,i,t,s),!0===r.transparent&&2===r.side&&!1===r.forceSinglePass?(r.side=1,r.needsUpdate=!0,y.renderBufferDirect(n,e,i,r,t,s),r.side=0,r.needsUpdate=!0,y.renderBufferDirect(n,e,i,r,t,s),r.side=2):y.renderBufferDirect(n,e,i,r,t,s),t.onAfterRender(y,e,n,i,r,s)}function qt(t,e,n){!0!==e.isScene&&(e=q);const i=tt.get(t),r=v.state.lights,s=v.state.shadowsArray,a=r.state.version,o=ot.getParameters(t,r.state,s,e,n),l=ot.getProgramCacheKey(o);let c=i.programs;i.environment=t.isMeshStandardMaterial?e.environment:null,i.fog=e.fog,i.envMap=(t.isMeshStandardMaterial?it:nt).get(t.envMap||i.environment),i.envMapRotation=null!==i.environment&&null===t.envMap?e.environmentRotation:t.envMapRotation,void 0===c&&(t.addEventListener("dispose",It),c=new Map,i.programs=c);let h=c.get(l);if(void 0!==h){if(i.currentProgram===h&&i.lightsStateVersion===a)return Kt(t,o),h}else o.uniforms=ot.getUniforms(t),t.onBeforeCompile(o,y),h=ot.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;return(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(u.clippingPlanes=ut.uniform),Kt(t,o),i.needsLights=function(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&!0===t.lights}(t),i.lightsStateVersion=a,i.needsLights&&(u.ambientLightColor.value=r.state.ambient,u.lightProbe.value=r.state.probe,u.directionalLights.value=r.state.directional,u.directionalLightShadows.value=r.state.directionalShadow,u.spotLights.value=r.state.spot,u.spotLightShadows.value=r.state.spotShadow,u.rectAreaLights.value=r.state.rectArea,u.ltc_1.value=r.state.rectAreaLTC1,u.ltc_2.value=r.state.rectAreaLTC2,u.pointLights.value=r.state.point,u.pointLightShadows.value=r.state.pointShadow,u.hemisphereLights.value=r.state.hemi,u.directionalShadowMap.value=r.state.directionalShadowMap,u.directionalShadowMatrix.value=r.state.directionalShadowMatrix,u.spotShadowMap.value=r.state.spotShadowMap,u.spotLightMatrix.value=r.state.spotLightMatrix,u.spotLightMap.value=r.state.spotLightMap,u.pointShadowMap.value=r.state.pointShadowMap,u.pointShadowMatrix.value=r.state.pointShadowMatrix),i.currentProgram=h,i.uniformsList=null,h}function Zt(t){if(null===t.uniformsList){const e=t.currentProgram.getUniforms();t.uniformsList=tl.seqWithValue(e.seq,t.uniforms)}return t.uniformsList}function Kt(t,e){const n=tt.get(t);n.outputColorSpace=e.outputColorSpace,n.batching=e.batching,n.batchingColor=e.batchingColor,n.instancing=e.instancing,n.instancingColor=e.instancingColor,n.instancingMorph=e.instancingMorph,n.skinning=e.skinning,n.morphTargets=e.morphTargets,n.morphNormals=e.morphNormals,n.morphColors=e.morphColors,n.morphTargetsCount=e.morphTargetsCount,n.numClippingPlanes=e.numClippingPlanes,n.numIntersection=e.numClipIntersection,n.vertexAlphas=e.vertexAlphas,n.vertexTangents=e.vertexTangents,n.toneMapping=e.toneMapping}kt.setAnimationLoop((function(t){Ft&&Ft(t)})),"undefined"!=typeof self&&kt.setContext(self),this.setAnimationLoop=function(t){Ft=t,bt.setAnimationLoop(t),null===t?kt.stop():kt.start()},bt.addEventListener("sessionstart",Bt),bt.addEventListener("sessionend",zt),this.render=function(t,e){if(void 0!==e&&!0!==e.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===M)return;if(!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),null===e.parent&&!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),!0===bt.enabled&&!0===bt.isPresenting&&(!0===bt.cameraAutoUpdate&&bt.updateCamera(e),e=bt.getCamera()),!0===t.isScene&&t.onBeforeRender(y,t,e,T),v=ht.get(t,x.length),v.init(e),x.push(v),W.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),k.setFromProjectionMatrix(W),H=this.localClippingEnabled,V=ut.init(this.clippingPlanes,H),g=ct.get(t,_.length),g.init(),_.push(g),!0===bt.enabled&&!0===bt.isPresenting){const t=y.xr.getDepthSensingMesh();null!==t&&Vt(t,e,-1/0,y.sortObjects)}Vt(t,e,0,y.sortObjects),g.finish(),!0===y.sortObjects&&g.sort(N,O),Y=!1===bt.enabled||!1===bt.isPresenting||!1===bt.hasDepthSensing(),Y&&pt.addToRenderList(g,t),this.info.render.frame++,!0===V&&ut.beginShadows();const n=v.state.shadowsArray;dt.render(n,t,e),!0===V&&ut.endShadows(),!0===this.info.autoReset&&this.info.reset();const i=g.opaque,r=g.transmissive;if(v.setupLights(),e.isArrayCamera){const n=e.cameras;if(r.length>0)for(let e=0,s=n.length;e<s;e++){Gt(i,r,t,n[e])}Y&&pt.render(t);for(let e=0,i=n.length;e<i;e++){const i=n[e];Ht(g,t,i,i.viewport)}}else r.length>0&&Gt(i,r,t,e),Y&&pt.render(t),Ht(g,t,e);null!==T&&(et.updateMultisampleRenderTarget(T),et.updateRenderTargetMipmap(T)),!0===t.isScene&&t.onAfterRender(y,t,e),_t.resetDefaultState(),w=-1,E=null,x.pop(),x.length>0?(v=x[x.length-1],!0===V&&ut.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),g=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(t,e,n){tt.get(t.texture).__webglTexture=e,tt.get(t.depthTexture).__webglTexture=n;const i=tt.get(t);i.__hasExternalTextures=!0,i.__autoAllocateDepthBuffer=void 0===n,i.__autoAllocateDepthBuffer||!0===J.has("WEBGL_multisampled_render_to_texture")&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),i.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(t,e){const n=tt.get(t);n.__webglFramebuffer=e,n.__useDefaultFramebuffer=void 0===e},this.setRenderTarget=function(t,e=0,n=0){T=t,S=e,b=n;let i=!0,r=null,s=!1,a=!1;if(t){const o=tt.get(t);if(void 0!==o.__useDefaultFramebuffer)$.bindFramebuffer(yt.FRAMEBUFFER,null),i=!1;else if(void 0===o.__webglFramebuffer)et.setupRenderTarget(t);else if(o.__hasExternalTextures)et.rebindTextures(t,tt.get(t.texture).__webglTexture,tt.get(t.depthTexture).__webglTexture);else if(t.depthBuffer){const e=t.depthTexture;if(o.__boundDepthTexture!==e){if(null!==e&&tt.has(e)&&(t.width!==e.image.width||t.height!==e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(t)}}const l=t.texture;(l.isData3DTexture||l.isDataArrayTexture||l.isCompressedArrayTexture)&&(a=!0);const c=tt.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(r=Array.isArray(c[e])?c[e][n]:c[e],s=!0):r=t.samples>0&&!1===et.useMultisampledRTT(t)?tt.get(t).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,A.copy(t.viewport),R.copy(t.scissor),C=t.scissorTest}else A.copy(F).multiplyScalar(D).floor(),R.copy(B).multiplyScalar(D).floor(),C=z;if($.bindFramebuffer(yt.FRAMEBUFFER,r)&&i&&$.drawBuffers(t,r),$.viewport(A),$.scissor(R),$.setScissorTest(C),s){const i=tt.get(t.texture);yt.framebufferTexture2D(yt.FRAMEBUFFER,yt.COLOR_ATTACHMENT0,yt.TEXTURE_CUBE_MAP_POSITIVE_X+e,i.__webglTexture,n)}else if(a){const i=tt.get(t.texture),r=e||0;yt.framebufferTextureLayer(yt.FRAMEBUFFER,yt.COLOR_ATTACHMENT0,i.__webglTexture,n||0,r)}w=-1},this.readRenderTargetPixels=function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=tt.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){$.bindFramebuffer(yt.FRAMEBUFFER,o);try{const a=t.texture,o=a.format,l=a.type;if(!K.textureFormatReadable(o))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(l))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r&&yt.readPixels(e,n,i,r,vt.convert(o),vt.convert(l),s)}finally{const t=null!==T?tt.get(T).__webglFramebuffer:null;$.bindFramebuffer(yt.FRAMEBUFFER,t)}}},this.readRenderTargetPixelsAsync=async function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=tt.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){const a=t.texture,l=a.format,c=a.type;if(!K.textureFormatReadable(l))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(c))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r){$.bindFramebuffer(yt.FRAMEBUFFER,o);const t=yt.createBuffer();yt.bindBuffer(yt.PIXEL_PACK_BUFFER,t),yt.bufferData(yt.PIXEL_PACK_BUFFER,s.byteLength,yt.STREAM_READ),yt.readPixels(e,n,i,r,vt.convert(l),vt.convert(c),0);const a=null!==T?tt.get(T).__webglFramebuffer:null;$.bindFramebuffer(yt.FRAMEBUFFER,a);const h=yt.fenceSync(yt.SYNC_GPU_COMMANDS_COMPLETE,0);return yt.flush(),await function(t,e,n){return new Promise((function(i,r){setTimeout((function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}),n)}))}(yt,h,4),yt.bindBuffer(yt.PIXEL_PACK_BUFFER,t),yt.getBufferSubData(yt.PIXEL_PACK_BUFFER,0,s),yt.deleteBuffer(t),yt.deleteSync(h),s}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(t,e=null,n=0){!0!==t.isTexture&&(si("WebGLRenderer: copyFramebufferToTexture function signature has changed."),e=arguments[0]||null,t=arguments[1]);const i=Math.pow(2,-n),r=Math.floor(t.image.width*i),s=Math.floor(t.image.height*i),a=null!==e?e.x:0,o=null!==e?e.y:0;et.setTexture2D(t,0),yt.copyTexSubImage2D(yt.TEXTURE_2D,n,0,0,a,o,r,s),$.unbindTexture()},this.copyTextureToTexture=function(t,e,n=null,i=null,r=0){let s,a,o,l,c,h,u,d,p;!0!==t.isTexture&&(si("WebGLRenderer: copyTextureToTexture function signature has changed."),i=arguments[0]||null,t=arguments[1],e=arguments[2],r=arguments[3]||0,n=null);const m=t.isCompressedTexture?t.mipmaps[r]:t.image;null!==n?(s=n.max.x-n.min.x,a=n.max.y-n.min.y,o=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,c=n.min.y,h=n.isBox3?n.min.z:0):(s=m.width,a=m.height,o=m.depth||1,l=0,c=0,h=0),null!==i?(u=i.x,d=i.y,p=i.z):(u=0,d=0,p=0);const f=vt.convert(e.format),g=vt.convert(e.type);let v;e.isData3DTexture?(et.setTexture3D(e,0),v=yt.TEXTURE_3D):e.isDataArrayTexture||e.isCompressedArrayTexture?(et.setTexture2DArray(e,0),v=yt.TEXTURE_2D_ARRAY):(et.setTexture2D(e,0),v=yt.TEXTURE_2D),yt.pixelStorei(yt.UNPACK_FLIP_Y_WEBGL,e.flipY),yt.pixelStorei(yt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,e.premultiplyAlpha),yt.pixelStorei(yt.UNPACK_ALIGNMENT,e.unpackAlignment);const _=yt.getParameter(yt.UNPACK_ROW_LENGTH),x=yt.getParameter(yt.UNPACK_IMAGE_HEIGHT),y=yt.getParameter(yt.UNPACK_SKIP_PIXELS),M=yt.getParameter(yt.UNPACK_SKIP_ROWS),S=yt.getParameter(yt.UNPACK_SKIP_IMAGES);yt.pixelStorei(yt.UNPACK_ROW_LENGTH,m.width),yt.pixelStorei(yt.UNPACK_IMAGE_HEIGHT,m.height),yt.pixelStorei(yt.UNPACK_SKIP_PIXELS,l),yt.pixelStorei(yt.UNPACK_SKIP_ROWS,c),yt.pixelStorei(yt.UNPACK_SKIP_IMAGES,h);const b=t.isDataArrayTexture||t.isData3DTexture,T=e.isDataArrayTexture||e.isData3DTexture;if(t.isRenderTargetTexture||t.isDepthTexture){const n=tt.get(t),i=tt.get(e),m=tt.get(n.__renderTarget),f=tt.get(i.__renderTarget);$.bindFramebuffer(yt.READ_FRAMEBUFFER,m.__webglFramebuffer),$.bindFramebuffer(yt.DRAW_FRAMEBUFFER,f.__webglFramebuffer);for(let n=0;n<o;n++)b&&yt.framebufferTextureLayer(yt.READ_FRAMEBUFFER,yt.COLOR_ATTACHMENT0,tt.get(t).__webglTexture,r,h+n),t.isDepthTexture?(T&&yt.framebufferTextureLayer(yt.DRAW_FRAMEBUFFER,yt.COLOR_ATTACHMENT0,tt.get(e).__webglTexture,r,p+n),yt.blitFramebuffer(l,c,s,a,u,d,s,a,yt.DEPTH_BUFFER_BIT,yt.NEAREST)):T?yt.copyTexSubImage3D(v,r,u,d,p+n,l,c,s,a):yt.copyTexSubImage2D(v,r,u,d,p+n,l,c,s,a);$.bindFramebuffer(yt.READ_FRAMEBUFFER,null),$.bindFramebuffer(yt.DRAW_FRAMEBUFFER,null)}else T?t.isDataTexture||t.isData3DTexture?yt.texSubImage3D(v,r,u,d,p,s,a,o,f,g,m.data):e.isCompressedArrayTexture?yt.compressedTexSubImage3D(v,r,u,d,p,s,a,o,f,m.data):yt.texSubImage3D(v,r,u,d,p,s,a,o,f,g,m):t.isDataTexture?yt.texSubImage2D(yt.TEXTURE_2D,r,u,d,s,a,f,g,m.data):t.isCompressedTexture?yt.compressedTexSubImage2D(yt.TEXTURE_2D,r,u,d,m.width,m.height,f,m.data):yt.texSubImage2D(yt.TEXTURE_2D,r,u,d,s,a,f,g,m);yt.pixelStorei(yt.UNPACK_ROW_LENGTH,_),yt.pixelStorei(yt.UNPACK_IMAGE_HEIGHT,x),yt.pixelStorei(yt.UNPACK_SKIP_PIXELS,y),yt.pixelStorei(yt.UNPACK_SKIP_ROWS,M),yt.pixelStorei(yt.UNPACK_SKIP_IMAGES,S),0===r&&e.generateMipmaps&&yt.generateMipmap(v),$.unbindTexture()},this.copyTextureToTexture3D=function(t,e,n=null,i=null,r=0){return!0!==t.isTexture&&(si("WebGLRenderer: copyTextureToTexture3D function signature has changed."),n=arguments[0]||null,i=arguments[1]||null,t=arguments[2],e=arguments[3],r=arguments[4]||0),si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(t,e,n,i,r)},this.initRenderTarget=function(t){void 0===tt.get(t).__webglFramebuffer&&et.setupRenderTarget(t)},this.initTexture=function(t){t.isCubeTexture?et.setTextureCube(t,0):t.isData3DTexture?et.setTexture3D(t,0):t.isDataArrayTexture||t.isCompressedArrayTexture?et.setTexture2DArray(t,0):et.setTexture2D(t,0),$.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,$.reset(),_t.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ai._getDrawingBufferColorSpace(t),e.unpackColorSpace=ai._getUnpackColorSpace()}}class nc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kr(t),this.density=e}clone(){return new nc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ic{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kr(t),this.near=e,this.far=n}clone(){return new ic(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rc extends Lr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return null!==this.fog&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),1!==this.backgroundIntensity&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),1!==this.environmentIntensity&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sc{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.usage=wn,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=Gn()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=Gn()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ac=new Ci;class oc{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix4(t),this.setXYZ(e,ac.x,ac.y,ac.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyNormalMatrix(t),this.setXYZ(e,ac.x,ac.y,ac.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.transformDirection(t),this.setXYZ(e,ac.x,ac.y,ac.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Yn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),i=Yn(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),i=Yn(i,this.array),r=Yn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return new cs(new this.array.constructor(t),this.itemSize,this.normalized)}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lc extends ts{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Kr(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cc;const hc=new Ci,uc=new Ci,dc=new Ci,pc=new Jn,mc=new Jn,fc=new sr,gc=new Ci,vc=new Ci,_c=new Ci,xc=new Jn,yc=new Jn,Mc=new Jn;class Sc extends Lr{constructor(t=new lc){if(super(),this.isSprite=!0,this.type="Sprite",void 0===cc){cc=new Es;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new sc(t,5);cc.setIndex([0,1,2,0,2,3]),cc.setAttribute("position",new oc(e,3,0,!1)),cc.setAttribute("uv",new oc(e,2,3,!1))}this.geometry=cc,this.material=t,this.center=new Jn(.5,.5)}raycast(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uc.setFromMatrixScale(this.matrixWorld),fc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dc.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&uc.multiplyScalar(-dc.z);const n=this.material.rotation;let i,r;0!==n&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;bc(gc.set(-.5,-.5,0),dc,s,uc,i,r),bc(vc.set(.5,-.5,0),dc,s,uc,i,r),bc(_c.set(.5,.5,0),dc,s,uc,i,r),xc.set(0,0),yc.set(1,0),Mc.set(1,1);let a=t.ray.intersectTriangle(gc,vc,_c,!1,hc);if(null===a&&(bc(vc.set(-.5,.5,0),dc,s,uc,i,r),yc.set(0,1),a=t.ray.intersectTriangle(gc,_c,vc,!1,hc),null===a))return;const o=t.ray.origin.distanceTo(hc);o<t.near||o>t.far||e.push({distance:o,point:hc.clone(),uv:jr.getInterpolation(hc,gc,vc,_c,xc,yc,Mc,new Jn),face:null,object:this})}copy(t,e){return super.copy(t,e),void 0!==t.center&&this.center.copy(t.center),this.material=t.material,this}}function bc(t,e,n,i,r,s){pc.subVectors(t,n).addScalar(.5).multiply(i),void 0!==r?(mc.x=s*pc.x-r*pc.y,mc.y=r*pc.x+s*pc.y):mc.copy(pc),t.copy(e),t.x+=mc.x,t.y+=mc.y,t.applyMatrix4(fc)}const Tc=new Ci,wc=new Ci;class Ec extends Lr{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let t=0,n=e.length;t<n;t++){const n=e[t];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const t=e.splice(n,1);return this.remove(t[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let i=e[n].distance;if(e[n].object.visible&&(i-=i*e[n].hysteresis),t<i)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Tc.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(Tc);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Tc.setFromMatrixPosition(t.matrixWorld),wc.setFromMatrixPosition(this.matrixWorld);const n=Tc.distanceTo(wc)/t.zoom;let i,r;for(e[0].object.visible=!0,i=1,r=e.length;i<r;i++){let t=e[i].distance;if(e[i].object.visible&&(t-=t*e[i].hysteresis),!(n>=t))break;e[i-1].object.visible=!1,e[i].object.visible=!0}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);!1===this.autoUpdate&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let t=0,i=n.length;t<i;t++){const i=n[t];e.object.levels.push({object:i.object.uuid,distance:i.distance,hysteresis:i.hysteresis})}return e}}const Ac=new Ci,Rc=new Mi,Cc=new Mi,Ic=new Ci,Pc=new sr,Lc=new Ci,Uc=new Ji,Dc=new sr,Nc=new rr;class Oc extends Bs{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=st,this.bindMatrix=new sr,this.bindMatrixInverse=new sr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;null===this.boundingBox&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Lc),this.boundingBox.expandByPoint(Lc)}computeBoundingSphere(){const t=this.geometry;null===this.boundingSphere&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Lc),this.boundingSphere.expandByPoint(Lc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;void 0!==n&&(null===this.boundingSphere&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(i),!1!==t.ray.intersectsSphere(Uc)&&(Dc.copy(i).invert(),Nc.copy(t.ray).applyMatrix4(Dc),null!==this.boundingBox&&!1===Nc.intersectsBox(this.boundingBox)||this._computeIntersections(t,e,Nc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Mi,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===st?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===at?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Rc.fromBufferAttribute(i.attributes.skinIndex,t),Cc.fromBufferAttribute(i.attributes.skinWeight,t),Ac.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let t=0;t<4;t++){const i=Cc.getComponent(t);if(0!==i){const r=Rc.getComponent(t);Pc.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Ic.copy(Ac).applyMatrix4(Pc),i)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Fc extends Lr{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Bc extends yi{constructor(t=null,e=1,n=1,i,r,s,a,o,l=1003,c=1003,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zc=new sr,kc=new sr;class Vc{constructor(t=[],e=[]){this.uuid=Gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),0===e.length)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,e=this.bones.length;t<e;t++)this.boneInverses.push(new sr)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const e=new sr;this.bones[t]&&e.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&e.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let i=0,r=t.length;i<r;i++){const r=t[i]?t[i].matrixWorld:kc;zc.multiplyMatrices(r,e[i]),zc.toArray(n,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new Vc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(4*this.bones.length);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Bc(e,t,t,kt,Lt);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const i=t.bones[n];let r=e[i];void 0===r&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new Fc),this.bones.push(r),this.boneInverses.push((new sr).fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const r=e[i];t.bones.push(r.uuid);const s=n[i];t.boneInverses.push(s.toArray())}return t}}class Hc extends cs{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Gc=new sr,Wc=new sr,Xc=[],jc=new Li,qc=new sr,Yc=new Bs,Zc=new Ji;class Jc extends Bs{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hc(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<n;t++)this.setMatrixAt(t,qc)}computeBoundingBox(){const t=this.geometry,e=this.count;null===this.boundingBox&&(this.boundingBox=new Li),null===t.boundingBox&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gc),jc.copy(t.boundingBox).applyMatrix4(Gc),this.boundingBox.union(jc)}computeBoundingSphere(){const t=this.geometry,e=this.count;null===this.boundingSphere&&(this.boundingSphere=new Ji),null===t.boundingSphere&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gc),Zc.copy(t.boundingSphere).applyMatrix4(Gc),this.boundingSphere.union(Zc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),null!==t.morphTexture&&(this.morphTexture=t.morphTexture.clone()),null!==t.instanceColor&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=t*(n.length+1)+1;for(let t=0;t<n.length;t++)n[t]=i[r+t]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Yc.geometry=this.geometry,Yc.material=this.material,void 0!==Yc.material&&(null===this.boundingSphere&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(n),!1!==t.ray.intersectsSphere(Zc)))for(let r=0;r<i;r++){this.getMatrixAt(r,Gc),Wc.multiplyMatrices(n,Gc),Yc.matrixWorld=Wc,Yc.raycast(t,Xc);for(let t=0,n=Xc.length;t<n;t++){const n=Xc[t];n.instanceId=r,n.object=this,e.push(n)}Xc.length=0}}setColorAt(t,e){null===this.instanceColor&&(this.instanceColor=new Hc(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;null===this.morphTexture&&(this.morphTexture=new Bc(new Float32Array(i*this.count),i,this.count,Xt,Lt));const r=this.morphTexture.source.data.data;let s=0;for(let t=0;t<n.length;t++)s+=n[t];const a=this.geometry.morphTargetsRelative?1:1-s,o=i*t;r[o]=a,r.set(n,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),null!==this.morphTexture&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function Kc(t,e){return t-e}function $c(t,e){return t.z-e.z}function Qc(t,e){return e.z-t.z}class th{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){const r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const a=r[this.index];s.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}const eh=new sr,nh=new Kr(1,1,1),ih=new oa,rh=new Li,sh=new Ji,ah=new Ci,oh=new Ci,lh=new Ci,ch=new th,hh=new Bs,uh=[];function dh(t,e,n=0){const i=e.itemSize;if(t.isInterleavedBufferAttribute||t.array.constructor!==e.array.constructor){const r=t.count;for(let s=0;s<r;s++)for(let r=0;r<i;r++)e.setComponent(s+n,r,t.getComponent(s,r))}else e.array.set(t.array,n*i);e.needsUpdate=!0}function ph(t,e){if(t.constructor!==e.constructor){const n=Math.min(t.length,e.length);for(let i=0;i<n;i++)e[i]=t[i]}else{const n=Math.min(t.length,e.length);e.set(new t.constructor(t.buffer,0,n))}}class mh extends Bs{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=2*e,i){super(new Es,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(4*this._maxInstanceCount);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Bc(e,t,t,kt,Lt);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new Bc(e,t,t,jt,Pt);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Bc(e,t,t,kt,Lt);n.colorSpace=ai.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(!1===this._geometryInitialized){for(const i in t.attributes){const r=t.getAttribute(i),{array:s,itemSize:a,normalized:o}=r,l=new s.constructor(n*a),c=new cs(l,a,o);e.setAttribute(i,c)}if(null!==t.getIndex()){const t=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new cs(t,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(Boolean(t.getIndex())!==Boolean(e.getIndex()))throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new Li);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(!1===e[n].active)continue;const i=e[n].geometryIndex;this.getMatrixAt(n,eh),this.getBoundingBoxAt(i,rh).applyMatrix4(eh),t.union(rh)}}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new Ji);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(!1===e[n].active)continue;const i=e[n].geometryIndex;this.getMatrixAt(n,eh),this.getBoundingSphereAt(i,sh).applyMatrix4(eh),t.union(sh)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&0===this._availableInstanceIds.length)throw new Error("BatchedMesh: Maximum item count reached.");const e={visible:!0,active:!0,geometryIndex:t};let n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Kc),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=e):(n=this._instanceInfo.length,this._instanceInfo.push(e));const i=this._matricesTexture;eh.identity().toArray(i.image.data,16*n),i.needsUpdate=!0;const r=this._colorsTexture;return r&&(nh.toArray(r.image.data,4*n),r.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=-1===e?t.getAttribute("position").count:e;const s=t.getIndex();if(null!==s&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=-1===n?s.count:n),-1!==i.indexStart&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let a;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Kc),a=this._availableGeometryIds.shift(),r[a]=i):(a=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(a,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,a}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=null!==n.getIndex(),r=n.getIndex(),s=e.getIndex(),a=this._geometryInfo[t];if(i&&s.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const o=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(const t in n.attributes){const i=e.getAttribute(t),r=n.getAttribute(t);dh(i,r,o);const s=i.itemSize;for(let t=i.count,e=l;t<e;t++){const e=o+t;for(let t=0;t<s;t++)r.setComponent(e,t,0)}r.needsUpdate=!0,r.addUpdateRange(o*s,l*s)}if(i){const t=a.indexStart,n=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let e=0;e<s.count;e++)r.setX(t+e,o+s.getX(e));for(let e=s.count,i=n;e<i;e++)r.setX(t+e,o);r.needsUpdate=!0,r.addUpdateRange(t,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,null!==e.boundingBox&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,null!==e.boundingSphere&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||!1===e[t].active)return this;const n=this._instanceInfo;for(let e=0,i=n.length;e<i;e++)n[e].geometryIndex===t&&this.deleteInstance(e);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){const e=this._instanceInfo;return t>=e.length||!1===e[t].active||(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0),this}optimize(){let t=0,e=0;const n=this._geometryInfo,i=n.map(((t,e)=>e)).sort(((t,e)=>n[t].vertexStart-n[e].vertexStart)),r=this.geometry;for(let s=0,a=n.length;s<a;s++){const a=i[s],o=n[a];if(!1!==o.active){if(null!==r.index){if(o.indexStart!==e){const{indexStart:n,vertexStart:i,reservedIndexCount:s}=o,a=r.index,l=a.array,c=t-i;for(let t=n;t<n+s;t++)l[t]=l[t]+c;a.array.copyWithin(e,n,n+s),a.addUpdateRange(e,s),o.indexStart=e}e+=o.reservedIndexCount}if(o.vertexStart!==t){const{vertexStart:e,reservedVertexCount:n}=o,i=r.attributes;for(const r in i){const s=i[r],{array:a,itemSize:o}=s;a.copyWithin(t*o,e*o,(e+n)*o),s.addUpdateRange(t*o,n*o)}o.vertexStart=t}t+=o.reservedVertexCount,o.start=r.index?o.indexStart:o.vertexStart,this._nextIndexStart=r.index?o.indexStart+o.reservedIndexCount:0,this._nextVertexStart=o.vertexStart+o.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(null===i.boundingBox){const t=new Li,e=n.index,r=n.attributes.position;for(let n=i.start,s=i.start+i.count;n<s;n++){let i=n;e&&(i=e.getX(i)),t.expandByPoint(ah.fromBufferAttribute(r,i))}i.boundingBox=t}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(null===i.boundingSphere){const e=new Ji;this.getBoundingBoxAt(t,rh),rh.getCenter(e.center);const r=n.index,s=n.attributes.position;let a=0;for(let t=i.start,n=i.start+i.count;t<n;t++){let n=t;r&&(n=r.getX(n)),ah.fromBufferAttribute(s,n),a=Math.max(a,e.center.distanceToSquared(ah))}e.radius=Math.sqrt(a),i.boundingSphere=e}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){const n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||!1===n[t].active||(e.toArray(r,16*t),i.needsUpdate=!0),this}getMatrixAt(t,e){const n=this._instanceInfo,i=this._matricesTexture.image.data;return t>=n.length||!1===n[t].active?null:e.fromArray(i,16*t)}setColorAt(t,e){null===this._colorsTexture&&this._initColorsTexture();const n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return t>=r.length||!1===r[t].active||(e.toArray(i,4*t),n.needsUpdate=!0),this}getColorAt(t,e){const n=this._colorsTexture.image.data,i=this._instanceInfo;return t>=i.length||!1===i[t].active?null:e.fromArray(n,4*t)}setVisibleAt(t,e){const n=this._instanceInfo;return t>=n.length||!1===n[t].active||n[t].visible===e||(n[t].visible=e,this._visibilityChanged=!0),this}getVisibleAt(t){const e=this._instanceInfo;return!(t>=e.length||!1===e[t].active)&&e[t].visible}setGeometryIdAt(t,e){const n=this._instanceInfo,i=this._geometryInfo;return t>=n.length||!1===n[t].active||e>=i.length||!1===i[e].active?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){const e=this._instanceInfo;return t>=e.length||!1===e[t].active?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Kc);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const i=new Int32Array(t),r=new Int32Array(t);ph(this._multiDrawCounts,i),ph(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;const s=this._indirectTexture,a=this._matricesTexture,o=this._colorsTexture;s.dispose(),this._initIndirectTexture(),ph(s.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ph(a.image.data,this._matricesTexture.image.data),o&&(o.dispose(),this._initColorsTexture(),ph(o.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const n=[...this._geometryInfo].filter((t=>t.active));if(Math.max(...n.map((t=>t.vertexStart+t.reservedVertexCount)))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index){if(Math.max(...n.map((t=>t.indexStart+t.reservedIndexCount)))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`)}const i=this.geometry;i.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Es,this._initializeGeometry(i));const r=this.geometry;i.index&&ph(i.index.array,r.index.array);for(const t in i.attributes)ph(i.attributes[t].array,r.attributes[t].array)}raycast(t,e){const n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,s=this.geometry;hh.material=this.material,hh.geometry.index=s.index,hh.geometry.attributes=s.attributes,null===hh.geometry.boundingBox&&(hh.geometry.boundingBox=new Li),null===hh.geometry.boundingSphere&&(hh.geometry.boundingSphere=new Ji);for(let s=0,a=n.length;s<a;s++){if(!n[s].visible||!n[s].active)continue;const a=n[s].geometryIndex,o=i[a];hh.geometry.setDrawRange(o.start,o.count),this.getMatrixAt(s,hh.matrixWorld).premultiply(r),this.getBoundingBoxAt(a,hh.geometry.boundingBox),this.getBoundingSphereAt(a,hh.geometry.boundingSphere),hh.raycast(t,uh);for(let t=0,n=uh.length;t<n;t++){const n=uh[t];n.object=this,n.batchId=s,e.push(n)}uh.length=0}hh.material=null,hh.geometry.index=null,hh.geometry.attributes={},hh.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=null!==t.boundingBox?t.boundingBox.clone():null,this.boundingSphere=null!==t.boundingSphere?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map((t=>({...t,boundingBox:null!==t.boundingBox?t.boundingBox.clone():null,boundingSphere:null!==t.boundingSphere?t.boundingSphere.clone():null}))),this._instanceInfo=t._instanceInfo.map((t=>({...t}))),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),null!==this._colorsTexture&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,null!==this._colorsTexture&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const s=i.getIndex(),a=null===s?1:s.array.BYTES_PER_ELEMENT,o=this._instanceInfo,l=this._multiDrawStarts,c=this._multiDrawCounts,h=this._geometryInfo,u=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data;u&&(eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),ih.setFromProjectionMatrix(eh,t.coordinateSystem));let m=0;if(this.sortObjects){eh.copy(this.matrixWorld).invert(),ah.setFromMatrixPosition(n.matrixWorld).applyMatrix4(eh),oh.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(eh);for(let t=0,e=o.length;t<e;t++)if(o[t].visible&&o[t].active){const e=o[t].geometryIndex;this.getMatrixAt(t,eh),this.getBoundingSphereAt(e,sh).applyMatrix4(eh);let n=!1;if(u&&(n=!ih.intersectsSphere(sh)),!n){const n=h[e],i=lh.subVectors(sh.center,ah).dot(oh);ch.push(n.start,n.count,i,t)}}const t=ch.list,e=this.customSort;null===e?t.sort(r.transparent?Qc:$c):e.call(this,t,n);for(let e=0,n=t.length;e<n;e++){const n=t[e];l[m]=n.start*a,c[m]=n.count,p[m]=n.index,m++}ch.reset()}else for(let t=0,e=o.length;t<e;t++)if(o[t].visible&&o[t].active){const e=o[t].geometryIndex;let n=!1;if(u&&(this.getMatrixAt(t,eh),this.getBoundingSphereAt(e,sh).applyMatrix4(eh),n=!ih.intersectsSphere(sh)),!n){const n=h[e];l[m]=n.start*a,c[m]=n.count,p[m]=t,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,s){this.onBeforeRender(t,null,i,r,s)}}class fh extends ts{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Kr(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gh=new Ci,vh=new Ci,_h=new sr,xh=new rr,yh=new Ji,Mh=new Ci,Sh=new Ci;class bh extends Lr{constructor(t=new Es,e=new fh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[0];for(let t=1,i=e.count;t<i;t++)gh.fromBufferAttribute(e,t-1),vh.fromBufferAttribute(e,t),n[t]=n[t-1],n[t]+=gh.distanceTo(vh);t.setAttribute("lineDistance",new _s(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),yh.copy(n.boundingSphere),yh.applyMatrix4(i),yh.radius+=r,!1===t.ray.intersectsSphere(yh))return;_h.copy(i).invert(),xh.copy(t.ray).applyMatrix4(_h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(null!==c){const n=Math.max(0,s.start),i=Math.min(c.count,s.start+s.count);for(let r=n,s=i-1;r<s;r+=l){const n=c.getX(r),i=c.getX(r+1),s=Th(this,t,xh,o,n,i);s&&e.push(s)}if(this.isLineLoop){const r=c.getX(i-1),s=c.getX(n),a=Th(this,t,xh,o,r,s);a&&e.push(a)}}else{const n=Math.max(0,s.start),i=Math.min(h.count,s.start+s.count);for(let r=n,s=i-1;r<s;r+=l){const n=Th(this,t,xh,o,r,r+1);n&&e.push(n)}if(this.isLineLoop){const r=Th(this,t,xh,o,i-1,n);r&&e.push(r)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}function Th(t,e,n,i,r,s){const a=t.geometry.attributes.position;gh.fromBufferAttribute(a,r),vh.fromBufferAttribute(a,s);if(n.distanceSqToSegment(gh,vh,Mh,Sh)>i)return;Mh.applyMatrix4(t.matrixWorld);const o=e.ray.origin.distanceTo(Mh);return o<e.near||o>e.far?void 0:{distance:o,point:Sh.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const wh=new Ci,Eh=new Ci;class Ah extends bh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[];for(let t=0,i=e.count;t<i;t+=2)wh.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,t+1),n[t]=0===t?0:n[t-1],n[t+1]=n[t]+wh.distanceTo(Eh);t.setAttribute("lineDistance",new _s(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rh extends bh{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Ch extends ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kr(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ih=new sr,Ph=new rr,Lh=new Ji,Uh=new Ci;class Dh extends Lr{constructor(t=new Es,e=new Ch){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),Lh.copy(n.boundingSphere),Lh.applyMatrix4(i),Lh.radius+=r,!1===t.ray.intersectsSphere(Lh))return;Ih.copy(i).invert(),Ph.copy(t.ray).applyMatrix4(Ih);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,c=n.attributes.position;if(null!==l){for(let n=Math.max(0,s.start),r=Math.min(l.count,s.start+s.count);n<r;n++){const r=l.getX(n);Uh.fromBufferAttribute(c,r),Nh(Uh,r,o,i,t,e,this)}}else{for(let n=Math.max(0,s.start),r=Math.min(c.count,s.start+s.count);n<r;n++)Uh.fromBufferAttribute(c,n),Nh(Uh,n,o,i,t,e,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}function Nh(t,e,n,i,r,s,a){const o=Ph.distanceSqToPoint(t);if(o<n){const n=new Ci;Ph.closestPointToPoint(t,n),n.applyMatrix4(i);const l=r.ray.origin.distanceTo(n);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:n,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Oh extends yi{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isVideoTexture=!0,this.minFilter=void 0!==s?s:Mt,this.magFilter=void 0!==r?r:Mt,this.generateMipmaps=!1;const c=this;"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback((function e(){c.needsUpdate=!0,t.requestVideoFrameCallback(e)}))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;!1==="requestVideoFrameCallback"in t&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class Fh extends yi{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=gt,this.minFilter=gt,this.generateMipmaps=!1,this.needsUpdate=!0}}class Bh extends yi{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class zh extends Bh{constructor(t,e,n,i,r,s){super(t,e,n,r,s),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=mt,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kh extends Bh{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,lt),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class Vh extends yi{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hh{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let s;s=e||t*n[r-1];let a,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(r-1);const c=n[i];return(i+(s-c)/(n[i+1]-c))/(r-1)}getTangent(t,e){const n=1e-4;let i=t-n,r=t+n;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new Jn:new Ci);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new Ci,i=[],r=[],s=[],a=new Ci,o=new sr;for(let e=0;e<=t;e++){const n=e/t;i[e]=this.getTangentAt(n,new Ci)}r[0]=new Ci,s[0]=new Ci;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let e=1;e<=t;e++){if(r[e]=r[e-1].clone(),s[e]=s[e-1].clone(),a.crossVectors(i[e-1],i[e]),a.length()>Number.EPSILON){a.normalize();const t=Math.acos(Wn(i[e-1].dot(i[e]),-1,1));r[e].applyMatrix4(o.makeRotationAxis(a,t))}s[e].crossVectors(i[e],r[e])}if(!0===e){let e=Math.acos(Wn(r[0].dot(r[t]),-1,1));e/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(e=-e);for(let n=1;n<=t;n++)r[n].applyMatrix4(o.makeRotationAxis(i[n],e*n)),s[n].crossVectors(i[n],r[n])}return{tangents:i,normals:r,binormals:s}}clone(){return(new this.constructor).copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gh extends Hh{constructor(t=0,e=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new Jn){const n=e,i=2*Math.PI;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),!0!==this.aClockwise||s||(r===i?r=-i:r-=i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(0!==this.aRotation){const t=Math.cos(this.aRotation),e=Math.sin(this.aRotation),n=o-this.aX,i=l-this.aY;o=n*t-i*e+this.aX,l=n*e+i*t+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wh extends Gh{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Xh(){let t=0,e=0,n=0,i=0;function r(r,s,a,o){t=r,e=a,n=-3*r+3*s-2*a-o,i=2*r-2*s+a+o}return{initCatmullRom:function(t,e,n,i,s){r(e,n,s*(n-t),s*(i-e))},initNonuniformCatmullRom:function(t,e,n,i,s,a,o){let l=(e-t)/s-(n-t)/(s+a)+(n-e)/a,c=(n-e)/a-(i-e)/(a+o)+(i-n)/o;l*=a,c*=a,r(e,n,l,c)},calc:function(r){const s=r*r;return t+e*r+n*s+i*(s*r)}}}const jh=new Ci,qh=new Xh,Yh=new Xh,Zh=new Xh;class Jh extends Hh{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Ci){const n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:0===c&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=i[(l-1)%r]:(jh.subVectors(i[0],i[1]).add(i[0]),a=jh);const h=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(jh.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=jh),"centripetal"===this.curveType||"chordal"===this.curveType){const t="chordal"===this.curveType?.5:.25;let e=Math.pow(a.distanceToSquared(h),t),n=Math.pow(h.distanceToSquared(u),t),i=Math.pow(u.distanceToSquared(o),t);n<1e-4&&(n=1),e<1e-4&&(e=n),i<1e-4&&(i=n),qh.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,e,n,i),Yh.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,e,n,i),Zh.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,e,n,i)}else"catmullrom"===this.curveType&&(qh.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),Yh.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),Zh.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return n.set(qh.calc(c),Yh.calc(c),Zh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new Ci).fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Kh(t,e,n,i,r){const s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function $h(t,e,n,i){return function(t,e){const n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,i)}function Qh(t,e,n,i,r){return function(t,e){const n=1-t;return n*n*n*e}(t,e)+function(t,e){const n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,i)+function(t,e){return t*t*t*e}(t,r)}class tu extends Hh{constructor(t=new Jn,e=new Jn,n=new Jn,i=new Jn){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Jn){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Qh(t,i.x,r.x,s.x,a.x),Qh(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eu extends Hh{constructor(t=new Ci,e=new Ci,n=new Ci,i=new Ci){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ci){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Qh(t,i.x,r.x,s.x,a.x),Qh(t,i.y,r.y,s.y,a.y),Qh(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nu extends Hh{constructor(t=new Jn,e=new Jn){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jn){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jn){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iu extends Hh{constructor(t=new Ci,e=new Ci){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Ci){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ci){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends Hh{constructor(t=new Jn,e=new Jn,n=new Jn){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Jn){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set($h(t,i.x,r.x,s.x),$h(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class su extends Hh{constructor(t=new Ci,e=new Ci,n=new Ci){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ci){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set($h(t,i.x,r.x,s.x),$h(t,i.y,r.y,s.y),$h(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends Hh{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jn){const n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[0===s?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(Kh(a,o.x,l.x,c.x,h.x),Kh(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new Jn).fromArray(n))}return this}}var ou=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Jh,CubicBezierCurve:tu,CubicBezierCurve3:eu,EllipseCurve:Gh,LineCurve:nu,LineCurve3:iu,QuadraticBezierCurve:ru,QuadraticBezierCurve3:su,SplineCurve:au});class lu extends Hh{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=!0===t.isVector2?"LineCurve":"LineCurve3";this.curves.push(new ou[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const t=i[r]-n,s=this.curves[r],a=s.getLength(),o=0===a?0:1-t/a;return s.getPointAt(o,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s.isEllipseCurve?2*t:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let t=0;t<o.length;t++){const i=o[t];n&&n.equals(i)||(e.push(i),n=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push((new ou[n.type]).fromJSON(n))}return this}}class cu extends lu{constructor(t){super(),this.type="Path",this.currentPoint=new Jn,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new nu(this.currentPoint.clone(),new Jn(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ru(this.currentPoint.clone(),new Jn(t,e),new Jn(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){const a=new tu(this.currentPoint.clone(),new Jn(t,e),new Jn(n,i),new Jn(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new au(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,r,s,a,o),this}absellipse(t,e,n,i,r,s,a,o){const l=new Gh(t,e,n,i,r,s,a,o);if(this.curves.length>0){const t=l.getPoint(0);t.equals(this.currentPoint)||this.lineTo(t.x,t.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hu extends Es{constructor(t=[new Jn(0,-.5),new Jn(.5,0),new Jn(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Wn(i,0,2*Math.PI);const r=[],s=[],a=[],o=[],l=[],c=1/e,h=new Ci,u=new Jn,d=new Ci,p=new Ci,m=new Ci;let f=0,g=0;for(let e=0;e<=t.length-1;e++)switch(e){case 0:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,m.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:o.push(m.x,m.y,m.z);break;default:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),o.push(d.x,d.y,d.z),m.copy(p)}for(let r=0;r<=e;r++){const d=n+r*c*i,p=Math.sin(d),m=Math.cos(d);for(let n=0;n<=t.length-1;n++){h.x=t[n].x*p,h.y=t[n].y,h.z=t[n].x*m,s.push(h.x,h.y,h.z),u.x=r/e,u.y=n/(t.length-1),a.push(u.x,u.y);const i=o[3*n+0]*p,c=o[3*n+1],d=o[3*n+0]*m;l.push(i,c,d)}}for(let n=0;n<e;n++)for(let e=0;e<t.length-1;e++){const i=e+n*t.length,s=i,a=i+t.length,o=i+t.length+1,l=i+1;r.push(s,a,l),r.push(o,l,a)}this.setIndex(r),this.setAttribute("position",new _s(s,3)),this.setAttribute("uv",new _s(a,2)),this.setAttribute("normal",new _s(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hu(t.points,t.segments,t.phiStart,t.phiLength)}}class uu extends hu{constructor(t=1,e=1,n=4,i=8){const r=new cu;r.absarc(0,-e/2,t,1.5*Math.PI,0),r.absarc(0,e/2,t,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new uu(t.radius,t.length,t.capSegments,t.radialSegments)}}class du extends Es{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],s=[],a=[],o=[],l=new Ci,c=new Jn;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let r=0,h=3;r<=e;r++,h+=3){const u=n+r/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,o.push(c.x,c.y)}for(let t=1;t<=e;t++)r.push(t,t+1,0);this.setIndex(r),this.setAttribute("position",new _s(s,3)),this.setAttribute("normal",new _s(a,3)),this.setAttribute("uv",new _s(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new du(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pu extends Es{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[];let p=0;const m=[],f=n/2;let g=0;function v(n){const r=p,s=new Jn,m=new Ci;let v=0;const _=!0===n?t:e,x=!0===n?1:-1;for(let t=1;t<=i;t++)h.push(0,f*x,0),u.push(0,x,0),d.push(.5,.5),p++;const y=p;for(let t=0;t<=i;t++){const e=t/i*o+a,n=Math.cos(e),r=Math.sin(e);m.x=_*r,m.y=f*x,m.z=_*n,h.push(m.x,m.y,m.z),u.push(0,x,0),s.x=.5*n+.5,s.y=.5*r*x+.5,d.push(s.x,s.y),p++}for(let t=0;t<i;t++){const e=r+t,i=y+t;!0===n?c.push(i,i+1,e):c.push(i+1,i,e),v+=3}l.addGroup(g,v,!0===n?1:2),g+=v}!function(){const s=new Ci,v=new Ci;let _=0;const x=(e-t)/n;for(let l=0;l<=r;l++){const c=[],g=l/r,_=g*(e-t)+t;for(let t=0;t<=i;t++){const e=t/i,r=e*o+a,l=Math.sin(r),m=Math.cos(r);v.x=_*l,v.y=-g*n+f,v.z=_*m,h.push(v.x,v.y,v.z),s.set(l,x,m).normalize(),u.push(s.x,s.y,s.z),d.push(e,1-g),c.push(p++)}m.push(c)}for(let n=0;n<i;n++)for(let i=0;i<r;i++){const s=m[i][n],a=m[i+1][n],o=m[i+1][n+1],l=m[i][n+1];(t>0||0!==i)&&(c.push(s,a,l),_+=3),(e>0||i!==r-1)&&(c.push(a,o,l),_+=3)}l.addGroup(g,_,0),g+=_}(),!1===s&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new _s(h,3)),this.setAttribute("normal",new _s(u,3)),this.setAttribute("uv",new _s(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mu extends pu{constructor(t=1,e=1,n=32,i=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new mu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fu extends Es{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],s=[];function a(t,e,n,i){const r=i+1,s=[];for(let i=0;i<=r;i++){s[i]=[];const a=t.clone().lerp(n,i/r),o=e.clone().lerp(n,i/r),l=r-i;for(let t=0;t<=l;t++)s[i][t]=0===t&&i===r?a:a.clone().lerp(o,t/l)}for(let t=0;t<r;t++)for(let e=0;e<2*(r-t)-1;e++){const n=Math.floor(e/2);e%2==0?(o(s[t][n+1]),o(s[t+1][n]),o(s[t][n])):(o(s[t][n+1]),o(s[t+1][n+1]),o(s[t+1][n]))}}function o(t){r.push(t.x,t.y,t.z)}function l(e,n){const i=3*e;n.x=t[i+0],n.y=t[i+1],n.z=t[i+2]}function c(t,e,n,i){i<0&&1===t.x&&(s[e]=t.x-1),0===n.x&&0===n.z&&(s[e]=i/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}!function(t){const n=new Ci,i=new Ci,r=new Ci;for(let s=0;s<e.length;s+=3)l(e[s+0],n),l(e[s+1],i),l(e[s+2],r),a(n,i,r,t)}(i),function(t){const e=new Ci;for(let n=0;n<r.length;n+=3)e.x=r[n+0],e.y=r[n+1],e.z=r[n+2],e.normalize().multiplyScalar(t),r[n+0]=e.x,r[n+1]=e.y,r[n+2]=e.z}(n),function(){const t=new Ci;for(let n=0;n<r.length;n+=3){t.x=r[n+0],t.y=r[n+1],t.z=r[n+2];const i=h(t)/2/Math.PI+.5,a=(e=t,Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))/Math.PI+.5);s.push(i,1-a)}var e;(function(){const t=new Ci,e=new Ci,n=new Ci,i=new Ci,a=new Jn,o=new Jn,l=new Jn;for(let u=0,d=0;u<r.length;u+=9,d+=6){t.set(r[u+0],r[u+1],r[u+2]),e.set(r[u+3],r[u+4],r[u+5]),n.set(r[u+6],r[u+7],r[u+8]),a.set(s[d+0],s[d+1]),o.set(s[d+2],s[d+3]),l.set(s[d+4],s[d+5]),i.copy(t).add(e).add(n).divideScalar(3);const p=h(i);c(a,d+0,t,p),c(o,d+2,e,p),c(l,d+4,n,p)}})(),function(){for(let t=0;t<s.length;t+=6){const e=s[t+0],n=s[t+2],i=s[t+4],r=Math.max(e,n,i),a=Math.min(e,n,i);r>.9&&a<.1&&(e<.2&&(s[t+0]+=1),n<.2&&(s[t+2]+=1),i<.2&&(s[t+4]+=1))}}()}(),this.setAttribute("position",new _s(r,3)),this.setAttribute("normal",new _s(r.slice(),3)),this.setAttribute("uv",new _s(s,2)),0===i?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fu(t.vertices,t.indices,t.radius,t.details)}}class gu extends fu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gu(t.radius,t.detail)}}const vu=new Ci,_u=new Ci,xu=new Ci,yu=new jr;class Mu extends Es{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},null!==t){const n=4,i=Math.pow(10,n),r=Math.cos(Vn*e),s=t.getIndex(),a=t.getAttribute("position"),o=s?s.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u={},d=[];for(let t=0;t<o;t+=3){s?(l[0]=s.getX(t),l[1]=s.getX(t+1),l[2]=s.getX(t+2)):(l[0]=t,l[1]=t+1,l[2]=t+2);const{a:e,b:n,c:o}=yu;if(e.fromBufferAttribute(a,l[0]),n.fromBufferAttribute(a,l[1]),o.fromBufferAttribute(a,l[2]),yu.getNormal(xu),h[0]=`${Math.round(e.x*i)},${Math.round(e.y*i)},${Math.round(e.z*i)}`,h[1]=`${Math.round(n.x*i)},${Math.round(n.y*i)},${Math.round(n.z*i)}`,h[2]=`${Math.round(o.x*i)},${Math.round(o.y*i)},${Math.round(o.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let t=0;t<3;t++){const e=(t+1)%3,n=h[t],i=h[e],s=yu[c[t]],a=yu[c[e]],o=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(xu.dot(u[p].normal)<=r&&(d.push(s.x,s.y,s.z),d.push(a.x,a.y,a.z)),u[p]=null):o in u||(u[o]={index0:l[t],index1:l[e],normal:xu.clone()})}}for(const t in u)if(u[t]){const{index0:e,index1:n}=u[t];vu.fromBufferAttribute(a,e),_u.fromBufferAttribute(a,n),d.push(vu.x,vu.y,vu.z),d.push(_u.x,_u.y,_u.z)}this.setAttribute("position",new _s(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Su extends cu{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push((new cu).fromJSON(n))}return this}}const bu=function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=Tu(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=function(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=Tu(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Nu(c));for(r.sort(Pu),s=0;s<r.length;s++)n=Lu(r[s],n);return n}(t,e,s,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let e=n;e<r;e+=n)u=t[e],d=t[e+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=0!==p?32767/p:0}return Eu(s,a,n,o,l,p,0),a};function Tu(t,e,n,i,r){let s,a;if(r===function(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}(t,e,n,i)>0)for(s=e;s<n;s+=i)a=Xu(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=Xu(s,t[s],t[s+1],a);return a&&zu(a,a.next)&&(ju(a),a=a.next),a}function wu(t,e){if(!t)return t;e||(e=t);let n,i=t;do{if(n=!1,i.steiner||!zu(i,i.next)&&0!==Bu(i.prev,i,i.next))i=i.next;else{if(ju(i),i=e=i.prev,i===i.next)break;n=!0}}while(n||i!==e);return e}function Eu(t,e,n,i,r,s,a){if(!t)return;!a&&s&&function(t,e,n,i){let r=t;do{0===r.z&&(r.z=Du(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,function(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,i);e++);for(l=c;o>0||l>0&&i;)0!==o&&(0===l||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1)}(r)}(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?Ru(t,i,r,s):Au(t))e.push(o.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),ju(t),t=l.next,c=l.next;else if((t=l)===c){a?1===a?Eu(t=Cu(wu(t),e,n),e,n,i,r,s,2):2===a&&Iu(t,e,n,i,r,s):Eu(wu(t),e,n,i,r,s,1);break}}function Au(t){const e=t.prev,n=t,i=t.next;if(Bu(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Ou(r,o,s,l,a,c,m.x,m.y)&&Bu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ru(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Bu(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,v=Du(p,m,e,n,i),_=Du(f,g,e,n,i);let x=t.prevZ,y=t.nextZ;for(;x&&x.z>=v&&y&&y.z<=_;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Ou(o,h,l,u,c,d,x.x,x.y)&&Bu(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Ou(o,h,l,u,c,d,y.x,y.y)&&Bu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Ou(o,h,l,u,c,d,x.x,x.y)&&Bu(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Ou(o,h,l,u,c,d,y.x,y.y)&&Bu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cu(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!zu(r,s)&&ku(r,i,i.next,s)&&Gu(r,s)&&Gu(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),ju(i),ju(i.next),i=t=s),i=i.next}while(i!==t);return wu(i)}function Iu(t,e,n,i,r,s){let a=t;do{let t=a.next.next;for(;t!==a.prev;){if(a.i!==t.i&&Fu(a,t)){let o=Wu(a,t);return a=wu(a,a.next),o=wu(o,o.next),Eu(a,e,n,i,r,s,0),void Eu(o,e,n,i,r,s,0)}t=t.next}a=a.next}while(a!==t)}function Pu(t,e){return t.x-e.x}function Lu(t,e){const n=function(t,e){let n,i=e,r=-1/0;const s=t.x,a=t.y;do{if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){const t=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(t<=s&&t>r&&(r=t,n=i.x<i.next.x?i:i.next,t===s))return n}i=i.next}while(i!==e);if(!n)return null;const o=n,l=n.x,c=n.y;let h,u=1/0;i=n;do{s>=i.x&&i.x>=l&&s!==i.x&&Ou(a<c?s:r,a,l,c,a<c?r:s,a,i.x,i.y)&&(h=Math.abs(a-i.y)/(s-i.x),Gu(i,t)&&(h<u||h===u&&(i.x>n.x||i.x===n.x&&Uu(n,i)))&&(n=i,u=h)),i=i.next}while(i!==o);return n}(t,e);if(!n)return e;const i=Wu(n,t);return wu(i,i.next),wu(n,n.next)}function Uu(t,e){return Bu(t.prev,t,e.prev)<0&&Bu(e.next,t,t.next)<0}function Du(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Nu(t){let e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function Ou(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Fu(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ku(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&(Gu(t,e)&&Gu(e,t)&&function(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next}while(n!==t);return i}(t,e)&&(Bu(t.prev,t,e.prev)||Bu(t,e.prev,e))||zu(t,e)&&Bu(t.prev,t,t.next)>0&&Bu(e.prev,e,e.next)>0)}function Bu(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function zu(t,e){return t.x===e.x&&t.y===e.y}function ku(t,e,n,i){const r=Hu(Bu(t,e,n)),s=Hu(Bu(t,e,i)),a=Hu(Bu(n,i,t)),o=Hu(Bu(n,i,e));return r!==s&&a!==o||(!(0!==r||!Vu(t,n,e))||(!(0!==s||!Vu(t,i,e))||(!(0!==a||!Vu(n,t,i))||!(0!==o||!Vu(n,e,i)))))}function Vu(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Hu(t){return t>0?1:t<0?-1:0}function Gu(t,e){return Bu(t.prev,t,t.next)<0?Bu(t,e,t.next)>=0&&Bu(t,t.prev,e)>=0:Bu(t,e,t.prev)<0||Bu(t,t.next,e)<0}function Wu(t,e){const n=new qu(t.i,t.x,t.y),i=new qu(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Xu(t,e,n,i){const r=new qu(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ju(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function qu(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Yu{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return.5*n}static isClockWise(t){return Yu.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Zu(t),Ju(n,t);let s=t.length;e.forEach(Zu);for(let t=0;t<e.length;t++)i.push(s),s+=e[t].length,Ju(n,e[t]);const a=bu(n,i);for(let t=0;t<a.length;t+=3)r.push(a.slice(t,t+3));return r}}function Zu(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Ju(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ku extends Es{constructor(t=new Su([new Jn(.5,.5),new Jn(-.5,.5),new Jn(-.5,-.5),new Jn(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let e=0,n=t.length;e<n;e++){s(t[e])}function s(t){const s=[],a=void 0!==e.curveSegments?e.curveSegments:12,o=void 0!==e.steps?e.steps:1,l=void 0!==e.depth?e.depth:1;let c=void 0===e.bevelEnabled||e.bevelEnabled,h=void 0!==e.bevelThickness?e.bevelThickness:.2,u=void 0!==e.bevelSize?e.bevelSize:h-.1,d=void 0!==e.bevelOffset?e.bevelOffset:0,p=void 0!==e.bevelSegments?e.bevelSegments:3;const m=e.extrudePath,f=void 0!==e.UVGenerator?e.UVGenerator:$u;let g,v,_,x,y,M=!1;m&&(g=m.getSpacedPoints(o),M=!0,c=!1,v=m.computeFrenetFrames(o,!1),_=new Ci,x=new Ci,y=new Ci),c||(p=0,h=0,u=0,d=0);const S=t.extractPoints(a);let b=S.shape;const T=S.holes;if(!Yu.isClockWise(b)){b=b.reverse();for(let t=0,e=T.length;t<e;t++){const e=T[t];Yu.isClockWise(e)&&(T[t]=e.reverse())}}const w=Yu.triangulateShape(b,T),E=b;for(let t=0,e=T.length;t<e;t++){const e=T[t];b=b.concat(e)}function A(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),t.clone().addScaledVector(e,n)}const R=b.length,C=w.length;function I(t,e,n){let i,r,s;const a=t.x-e.x,o=t.y-e.y,l=n.x-t.x,c=n.y-t.y,h=a*a+o*o,u=a*c-o*l;if(Math.abs(u)>Number.EPSILON){const u=Math.sqrt(h),d=Math.sqrt(l*l+c*c),p=e.x-o/u,m=e.y+a/u,f=((n.x-c/d-p)*c-(n.y+l/d-m)*l)/(a*c-o*l);i=p+a*f-t.x,r=m+o*f-t.y;const g=i*i+r*r;if(g<=2)return new Jn(i,r);s=Math.sqrt(g/2)}else{let t=!1;a>Number.EPSILON?l>Number.EPSILON&&(t=!0):a<-Number.EPSILON?l<-Number.EPSILON&&(t=!0):Math.sign(o)===Math.sign(c)&&(t=!0),t?(i=-o,r=a,s=Math.sqrt(h)):(i=a,r=o,s=Math.sqrt(h/2))}return new Jn(i/s,r/s)}const P=[];for(let t=0,e=E.length,n=e-1,i=t+1;t<e;t++,n++,i++)n===e&&(n=0),i===e&&(i=0),P[t]=I(E[t],E[n],E[i]);const L=[];let U,D=P.concat();for(let t=0,e=T.length;t<e;t++){const e=T[t];U=[];for(let t=0,n=e.length,i=n-1,r=t+1;t<n;t++,i++,r++)i===n&&(i=0),r===n&&(r=0),U[t]=I(e[t],e[i],e[r]);L.push(U),D=D.concat(U)}for(let t=0;t<p;t++){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=E.length;t<e;t++){const e=A(E[t],P[t],i);F(e.x,e.y,-n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=L[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);F(r.x,r.y,-n)}}}const N=u+d;for(let t=0;t<R;t++){const e=c?A(b[t],D[t],N):b[t];M?(x.copy(v.normals[0]).multiplyScalar(e.x),_.copy(v.binormals[0]).multiplyScalar(e.y),y.copy(g[0]).add(x).add(_),F(y.x,y.y,y.z)):F(e.x,e.y,0)}for(let t=1;t<=o;t++)for(let e=0;e<R;e++){const n=c?A(b[e],D[e],N):b[e];M?(x.copy(v.normals[t]).multiplyScalar(n.x),_.copy(v.binormals[t]).multiplyScalar(n.y),y.copy(g[t]).add(x).add(_),F(y.x,y.y,y.z)):F(n.x,n.y,l/o*t)}for(let t=p-1;t>=0;t--){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=E.length;t<e;t++){const e=A(E[t],P[t],i);F(e.x,e.y,l+n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=L[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);M?F(r.x,r.y+g[o-1].y,g[o-1].x+n):F(r.x,r.y,l+n)}}}function O(t,e){let n=t.length;for(;--n>=0;){const i=n;let r=n-1;r<0&&(r=t.length-1);for(let t=0,n=o+2*p;t<n;t++){const n=R*t,s=R*(t+1);z(e+i+n,e+r+n,e+r+s,e+i+s)}}}function F(t,e,n){s.push(t),s.push(e),s.push(n)}function B(t,e,r){k(t),k(e),k(r);const s=i.length/3,a=f.generateTopUV(n,i,s-3,s-2,s-1);V(a[0]),V(a[1]),V(a[2])}function z(t,e,r,s){k(t),k(e),k(s),k(e),k(r),k(s);const a=i.length/3,o=f.generateSideWallUV(n,i,a-6,a-3,a-2,a-1);V(o[0]),V(o[1]),V(o[3]),V(o[1]),V(o[2]),V(o[3])}function k(t){i.push(s[3*t+0]),i.push(s[3*t+1]),i.push(s[3*t+2])}function V(t){r.push(t.x),r.push(t.y)}!function(){const t=i.length/3;if(c){let t=0,e=R*t;for(let t=0;t<C;t++){const n=w[t];B(n[2]+e,n[1]+e,n[0]+e)}t=o+2*p,e=R*t;for(let t=0;t<C;t++){const n=w[t];B(n[0]+e,n[1]+e,n[2]+e)}}else{for(let t=0;t<C;t++){const e=w[t];B(e[2],e[1],e[0])}for(let t=0;t<C;t++){const e=w[t];B(e[0]+R*o,e[1]+R*o,e[2]+R*o)}}n.addGroup(t,i.length/3-t,0)}(),function(){const t=i.length/3;let e=0;O(E,e),e+=E.length;for(let t=0,n=T.length;t<n;t++){const n=T[t];O(n,e),e+=n.length}n.addGroup(t,i.length/3-t,1)}()}this.setAttribute("position",new _s(i,3)),this.setAttribute("uv",new _s(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e,n){if(n.shapes=[],Array.isArray(t))for(let e=0,i=t.length;e<i;e++){const i=t[e];n.shapes.push(i.uuid)}else n.shapes.push(t.uuid);n.options=Object.assign({},e),void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON());return n}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}const i=t.options.extrudePath;return void 0!==i&&(t.options.extrudePath=(new ou[i.type]).fromJSON(i)),new Ku(n,t.options)}}const $u={generateTopUV:function(t,e,n,i,r){const s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new Jn(s,a),new Jn(o,l),new Jn(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],f=e[3*s],g=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Jn(a,1-l),new Jn(c,1-u),new Jn(d,1-m),new Jn(f,1-v)]:[new Jn(o,1-l),new Jn(h,1-u),new Jn(p,1-m),new Jn(g,1-v)]}};class Qu extends fu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qu(t.radius,t.detail)}}class td extends fu{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new td(t.radius,t.detail)}}class ed extends Es{constructor(t=.5,e=1,n=32,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);const a=[],o=[],l=[],c=[];let h=t;const u=(e-t)/(i=Math.max(1,i)),d=new Ci,p=new Jn;for(let t=0;t<=i;t++){for(let t=0;t<=n;t++){const i=r+t/n*s;d.x=h*Math.cos(i),d.y=h*Math.sin(i),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let t=0;t<i;t++){const e=t*(n+1);for(let t=0;t<n;t++){const i=t+e,r=i,s=i+n+1,o=i+n+2,l=i+1;a.push(r,s,l),a.push(s,o,l)}}this.setIndex(a),this.setAttribute("position",new _s(o,3)),this.setAttribute("normal",new _s(l,3)),this.setAttribute("uv",new _s(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ed(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class nd extends Es{constructor(t=new Su([new Jn(0,.5),new Jn(-.5,-.5),new Jn(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],s=[];let a=0,o=0;if(!1===Array.isArray(t))l(t);else for(let e=0;e<t.length;e++)l(t[e]),this.addGroup(a,o,e),a+=o,o=0;function l(t){const a=i.length/3,l=t.extractPoints(e);let c=l.shape;const h=l.holes;!1===Yu.isClockWise(c)&&(c=c.reverse());for(let t=0,e=h.length;t<e;t++){const e=h[t];!0===Yu.isClockWise(e)&&(h[t]=e.reverse())}const u=Yu.triangulateShape(c,h);for(let t=0,e=h.length;t<e;t++){const e=h[t];c=c.concat(e)}for(let t=0,e=c.length;t<e;t++){const e=c[t];i.push(e.x,e.y,0),r.push(0,0,1),s.push(e.x,e.y)}for(let t=0,e=u.length;t<e;t++){const e=u[t],i=e[0]+a,r=e[1]+a,s=e[2]+a;n.push(i,r,s),o+=3}}this.setIndex(n),this.setAttribute("position",new _s(i,3)),this.setAttribute("normal",new _s(r,3)),this.setAttribute("uv",new _s(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}(this.parameters.shapes,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}return new nd(n,t.curveSegments)}}class id extends Es{constructor(t=1,e=32,n=16,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(s+a,Math.PI);let l=0;const c=[],h=new Ci,u=new Ci,d=[],p=[],m=[],f=[];for(let d=0;d<=n;d++){const g=[],v=d/n;let _=0;0===d&&0===s?_=.5/e:d===n&&o===Math.PI&&(_=-.5/e);for(let n=0;n<=e;n++){const o=n/e;h.x=-t*Math.cos(i+o*r)*Math.sin(s+v*a),h.y=t*Math.cos(s+v*a),h.z=t*Math.sin(i+o*r)*Math.sin(s+v*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(o+_,1-v),g.push(l++)}c.push(g)}for(let t=0;t<n;t++)for(let i=0;i<e;i++){const e=c[t][i+1],r=c[t][i],a=c[t+1][i],l=c[t+1][i+1];(0!==t||s>0)&&d.push(e,r,l),(t!==n-1||o<Math.PI)&&d.push(r,a,l)}this.setIndex(d),this.setAttribute("position",new _s(p,3)),this.setAttribute("normal",new _s(m,3)),this.setAttribute("uv",new _s(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new id(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rd extends fu{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rd(t.radius,t.detail)}}class sd extends Es{constructor(t=1,e=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new Ci,h=new Ci,u=new Ci;for(let s=0;s<=n;s++)for(let d=0;d<=i;d++){const p=d/i*r,m=s/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(p),h.y=(t+e*Math.cos(m))*Math.sin(p),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(d/i),l.push(s/n)}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*t+e-1,r=(i+1)*(t-1)+e-1,a=(i+1)*(t-1)+e,o=(i+1)*t+e;s.push(n,r,o),s.push(r,a,o)}this.setIndex(s),this.setAttribute("position",new _s(a,3)),this.setAttribute("normal",new _s(o,3)),this.setAttribute("uv",new _s(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sd(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ad extends Es{constructor(t=1,e=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new Ci,u=new Ci,d=new Ci,p=new Ci,m=new Ci,f=new Ci,g=new Ci;for(let a=0;a<=n;++a){const _=a/n*r*Math.PI*2;v(_,r,s,t,d),v(_+.01,r,s,t,p),f.subVectors(p,d),g.addVectors(p,d),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let t=0;t<=i;++t){const r=t/i*Math.PI*2,s=-e*Math.cos(r),p=e*Math.sin(r);h.x=d.x+(s*g.x+p*m.x),h.y=d.y+(s*g.y+p*m.y),h.z=d.z+(s*g.z+p*m.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(a/n),c.push(t/i)}}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,o=(i+1)*(t-1)+e;a.push(n,r,o),a.push(r,s,o)}function v(t,e,n,i,r){const s=Math.cos(t),a=Math.sin(t),o=n/e*t,l=Math.cos(o);r.x=i*(2+l)*.5*s,r.y=i*(2+l)*a*.5,r.z=i*Math.sin(o)*.5}this.setIndex(a),this.setAttribute("position",new _s(o,3)),this.setAttribute("normal",new _s(l,3)),this.setAttribute("uv",new _s(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ad(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class od extends Es{constructor(t=new su(new Ci(-1,-1,0),new Ci(-1,1,0),new Ci(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new Ci,o=new Ci,l=new Jn;let c=new Ci;const h=[],u=[],d=[],p=[];function m(r){c=t.getPointAt(r/e,c);const l=s.normals[r],d=s.binormals[r];for(let t=0;t<=i;t++){const e=t/i*Math.PI*2,r=Math.sin(e),s=-Math.cos(e);o.x=s*l.x+r*d.x,o.y=s*l.y+r*d.y,o.z=s*l.z+r*d.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}!function(){for(let t=0;t<e;t++)m(t);m(!1===r?e:0),function(){for(let t=0;t<=e;t++)for(let n=0;n<=i;n++)l.x=t/e,l.y=n/i,d.push(l.x,l.y)}(),function(){for(let t=1;t<=e;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,a=(i+1)*(t-1)+e;p.push(n,r,a),p.push(r,s,a)}}()}(),this.setIndex(p),this.setAttribute("position",new _s(h,3)),this.setAttribute("normal",new _s(u,3)),this.setAttribute("uv",new _s(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new od((new ou[t.path.type]).fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ld extends Es{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},null!==t){const e=[],n=new Set,i=new Ci,r=new Ci;if(null!==t.index){const s=t.attributes.position,a=t.index;let o=t.groups;0===o.length&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let t=0,l=o.length;t<l;++t){const l=o[t],c=l.start;for(let t=c,o=c+l.count;t<o;t+=3)for(let o=0;o<3;o++){const l=a.getX(t+o),c=a.getX(t+(o+1)%3);i.fromBufferAttribute(s,l),r.fromBufferAttribute(s,c),!0===cd(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const s=t.attributes.position;for(let t=0,a=s.count/3;t<a;t++)for(let a=0;a<3;a++){const o=3*t+a,l=3*t+(a+1)%3;i.fromBufferAttribute(s,o),r.fromBufferAttribute(s,l),!0===cd(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new _s(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function cd(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return!0!==n.has(i)&&!0!==n.has(r)&&(n.add(i),n.add(r),!0)}var hd=Object.freeze({__proto__:null,BoxGeometry:ks,CapsuleGeometry:uu,CircleGeometry:du,ConeGeometry:mu,CylinderGeometry:pu,DodecahedronGeometry:gu,EdgesGeometry:Mu,ExtrudeGeometry:Ku,IcosahedronGeometry:Qu,LatheGeometry:hu,OctahedronGeometry:td,PlaneGeometry:ha,PolyhedronGeometry:fu,RingGeometry:ed,ShapeGeometry:nd,SphereGeometry:id,TetrahedronGeometry:rd,TorusGeometry:sd,TorusKnotGeometry:ad,TubeGeometry:od,WireframeGeometry:ld});class ud extends ts{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Kr(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class dd extends Xs{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class pd extends ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kr(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class md extends pd{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jn(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kr(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kr(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kr(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class fd extends ts{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Kr(16777215),this.specular=new Kr(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gd extends ts{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Kr(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class vd extends ts{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class _d extends ts{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Kr(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xd extends ts{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new Kr(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yd extends fh{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function Md(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)}function Sd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function bd(t){const e=t.length,n=new Array(e);for(let t=0;t!==e;++t)n[t]=t;return n.sort((function(e,n){return t[e]-t[n]})),n}function Td(t,e,n){const i=t.length,r=new t.constructor(i);for(let s=0,a=0;a!==i;++s){const i=n[s]*e;for(let n=0;n!==e;++n)r[a++]=t[i+n]}return r}function wd(t,e,n,i){let r=1,s=t[0];for(;void 0!==s&&void 0===s[i];)s=t[r++];if(void 0===s)return;let a=s[i];if(void 0!==a)if(Array.isArray(a))do{a=s[i],void 0!==a&&(e.push(s.time),n.push.apply(n,a)),s=t[r++]}while(void 0!==s);else if(void 0!==a.toArray)do{a=s[i],void 0!==a&&(e.push(s.time),a.toArray(n,n.length)),s=t[r++]}while(void 0!==s);else do{a=s[i],void 0!==a&&(e.push(s.time),n.push(a)),s=t[r++]}while(void 0!==s)}const Ed={convertArray:Md,isTypedArray:Sd,getKeyframeOrder:bd,sortedArray:Td,flattenJSON:wd,subclip:function(t,e,n,i,r=30){const s=t.clone();s.name=e;const a=[];for(let t=0;t<s.tracks.length;++t){const e=s.tracks[t],o=e.getValueSize(),l=[],c=[];for(let t=0;t<e.times.length;++t){const s=e.times[t]*r;if(!(s<n||s>=i)){l.push(e.times[t]);for(let n=0;n<o;++n)c.push(e.values[t*o+n])}}0!==l.length&&(e.times=Md(l,e.times.constructor),e.values=Md(c,e.values.constructor),a.push(e))}s.tracks=a;let o=1/0;for(let t=0;t<s.tracks.length;++t)o>s.tracks[t].times[0]&&(o=s.tracks[t].times[0]);for(let t=0;t<s.tracks.length;++t)s.tracks[t].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(t,e=0,n=t,i=30){i<=0&&(i=30);const r=n.tracks.length,s=e/i;for(let e=0;e<r;++e){const i=n.tracks[e],r=i.ValueTypeName;if("bool"===r||"string"===r)continue;const a=t.tracks.find((function(t){return t.name===i.name&&t.ValueTypeName===r}));if(void 0===a)continue;let o=0;const l=i.getValueSize();i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=l/3);let c=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);const u=i.times.length-1;let d;if(s<=i.times[0]){const t=o,e=l-o;d=i.values.slice(t,e)}else if(s>=i.times[u]){const t=u*l+o,e=t+l-o;d=i.values.slice(t,e)}else{const t=i.createInterpolant(),e=o,n=l-o;t.evaluate(s),d=t.resultBuffer.slice(e,n)}if("quaternion"===r){(new Ri).fromArray(d).normalize().conjugate().toArray(d)}const p=a.times.length;for(let t=0;t<p;++t){const e=t*h+c;if("quaternion"===r)Ri.multiplyQuaternionsFlat(a.values,e,d,0,a.values,e);else{const t=h-2*c;for(let n=0;n<t;++n)a.values[e+n]-=d[n]}}}return t.blendMode=ze,t}};class Ad{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let s;n:{i:if(!(t<i)){for(let s=n+2;;){if(void 0===i){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=e[++n],t<i)break e}s=e.length;break n}if(t>=r)break t;{const a=e[1];t<a&&(n=2,r=a);for(let s=n-2;;){if(void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=r,r=e[--n-1],t>=r)break e}s=n,n=0}}for(;n<s;){const i=n+s>>>1;t<e[i]?s=i:n=i+1}if(i=e[n],r=e[n-1],void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(void 0===i)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let t=0;t!==i;++t)e[t]=n[r+t];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Rd extends Ad{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,s=t+1,a=i[r],o=i[s];if(void 0===a)switch(this.getSettings_().endingStart){case Oe:r=t,a=2*e-n;break;case Fe:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(void 0===o)switch(this.getSettings_().endingEnd){case Oe:s=t,o=2*n-e;break;case Fe:s=1,o=n+i[1]-i[0];break;default:s=t-1,o=e}const l=.5*(n-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,v=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,_=(-1-d)*f+(1.5+d)*m+.5*p,x=d*f-d*m;for(let t=0;t!==a;++t)r[t]=g*s[c+t]+v*s[l+t]+_*s[o+t]+x*s[h+t];return r}}class Cd extends Ad{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let t=0;t!==a;++t)r[t]=s[l+t]*h+s[o+t]*c;return r}}class Id extends Ad{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Pd{constructor(t,e,n,i){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Md(e,this.TimeBufferType),this.values=Md(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Md(t.times,Array),values:Md(t.values,Array)};const e=t.getInterpolation();e!==t.DefaultInterpolation&&(n.interpolation=e)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Id(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Le:e=this.InterpolantFactoryMethodDiscrete;break;case Ue:e=this.InterpolantFactoryMethodLinear;break;case De:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){const e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(e);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Le;case this.InterpolantFactoryMethodLinear:return Ue;case this.InterpolantFactoryMethodSmooth:return De}}getValueSize(){return this.values.length/this.times.length}shift(t){if(0!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(1!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;-1!==s&&n[s]>e;)--s;if(++s,0!==r||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const t=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*t,s*t)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;0===r&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let e=0;e!==r;e++){const i=n[e];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,e,i),t=!1;break}if(null!==s&&s>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,e,i,s),t=!1;break}s=i}if(void 0!==i&&Sd(i))for(let e=0,n=i.length;e!==n;++e){const n=i[e];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,e,n),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===De,r=t.length-1;let s=1;for(let a=1;a<r;++a){let r=!1;const o=t[a];if(o!==t[a+1]&&(1!==a||o!==t[0]))if(i)r=!0;else{const t=a*n,i=t-n,s=t+n;for(let a=0;a!==n;++a){const n=e[t+a];if(n!==e[i+a]||n!==e[s+a]){r=!0;break}}}if(r){if(a!==s){t[s]=t[a];const i=a*n,r=s*n;for(let t=0;t!==n;++t)e[r+t]=e[i+t]}++s}}if(r>0){t[s]=t[r];for(let t=r*n,i=s*n,a=0;a!==n;++a)e[i+a]=e[t+a];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}Pd.prototype.TimeBufferType=Float32Array,Pd.prototype.ValueBufferType=Float32Array,Pd.prototype.DefaultInterpolation=Ue;class Ld extends Pd{constructor(t,e,n){super(t,e,n)}}Ld.prototype.ValueTypeName="bool",Ld.prototype.ValueBufferType=Array,Ld.prototype.DefaultInterpolation=Le,Ld.prototype.InterpolantFactoryMethodLinear=void 0,Ld.prototype.InterpolantFactoryMethodSmooth=void 0;class Ud extends Pd{}Ud.prototype.ValueTypeName="color";class Dd extends Pd{}Dd.prototype.ValueTypeName="number";class Nd extends Ad{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e);let l=t*a;for(let t=l+a;l!==t;l+=4)Ri.slerpFlat(r,0,s,l-a,s,l,o);return r}}class Od extends Pd{InterpolantFactoryMethodLinear(t){return new Nd(this.times,this.values,this.getValueSize(),t)}}Od.prototype.ValueTypeName="quaternion",Od.prototype.InterpolantFactoryMethodSmooth=void 0;class Fd extends Pd{constructor(t,e,n){super(t,e,n)}}Fd.prototype.ValueTypeName="string",Fd.prototype.ValueBufferType=Array,Fd.prototype.DefaultInterpolation=Le,Fd.prototype.InterpolantFactoryMethodLinear=void 0,Fd.prototype.InterpolantFactoryMethodSmooth=void 0;class Bd extends Pd{}Bd.prototype.ValueTypeName="vector";class zd{constructor(t="",e=-1,n=[],i=2500){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let t=0,r=n.length;t!==r;++t)e.push(kd(n[t]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let t=0,i=n.length;t!==i;++t)e.push(Pd.toJSON(n[t]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,s=[];for(let t=0;t<r;t++){let a=[],o=[];a.push((t+r-1)%r,t,(t+1)%r),o.push(0,1,0);const l=bd(a);a=Td(a,1,l),o=Td(o,1,l),i||0!==a[0]||(a.push(r),o.push(o[0])),s.push(new Dd(".morphTargetInfluences["+e[t].name+"]",a,o).scale(1/n))}return new this(t,-1,s)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const e=t;n=e.geometry&&e.geometry.animations||e.animations}for(let t=0;t<n.length;t++)if(n[t].name===e)return n[t];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let e=0,n=t.length;e<n;e++){const n=t[e],s=n.name.match(r);if(s&&s.length>1){const t=s[1];let e=i[t];e||(i[t]=e=[]),e.push(n)}}const s=[];for(const t in i)s.push(this.CreateFromMorphTargetSequence(t,i[t],e,n));return s}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(t,e,n,i,r){if(0!==n.length){const s=[],a=[];wd(n,s,a,i),0!==s.length&&r.push(new t(e,s,a))}},i=[],r=t.name||"default",s=t.fps||30,a=t.blendMode;let o=t.length||-1;const l=t.hierarchy||[];for(let t=0;t<l.length;t++){const r=l[t].keys;if(r&&0!==r.length)if(r[0].morphTargets){const t={};let e;for(e=0;e<r.length;e++)if(r[e].morphTargets)for(let n=0;n<r[e].morphTargets.length;n++)t[r[e].morphTargets[n]]=-1;for(const n in t){const t=[],s=[];for(let i=0;i!==r[e].morphTargets.length;++i){const i=r[e];t.push(i.time),s.push(i.morphTarget===n?1:0)}i.push(new Dd(".morphTargetInfluence["+n+"]",t,s))}o=t.length*s}else{const s=".bones["+e[t].name+"]";n(Bd,s+".position",r,"pos",i),n(Od,s+".quaternion",r,"rot",i),n(Bd,s+".scale",r,"scl",i)}}if(0===i.length)return null;return new this(r,o,i,a)}resetDuration(){let t=0;for(let e=0,n=this.tracks.length;e!==n;++e){const n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function kd(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dd;case"vector":case"vector2":case"vector3":case"vector4":return Bd;case"color":return Ud;case"quaternion":return Od;case"bool":case"boolean":return Ld;case"string":return Fd}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type);if(void 0===t.times){const e=[],n=[];wd(t.keys,e,n,"value"),t.times=e,t.values=n}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}const Vd={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Hd{constructor(t,e,n){const i=this;let r,s=!1,a=0,o=0;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===s&&void 0!==i.onStart&&i.onStart(t,a,o),s=!0},this.itemEnd=function(t){a++,void 0!==i.onProgress&&i.onProgress(t,a,o),a===o&&(s=!1,void 0!==i.onLoad&&i.onLoad())},this.itemError=function(t){void 0!==i.onError&&i.onError(t)},this.resolveURL=function(t){return r?r(t):t},this.setURLModifier=function(t){return r=t,this},this.addHandler=function(t,e){return l.push(t,e),this},this.removeHandler=function(t){const e=l.indexOf(t);return-1!==e&&l.splice(e,2),this},this.getHandler=function(t){for(let e=0,n=l.length;e<n;e+=2){const n=l[e],i=l[e+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null}}}const Gd=new Hd;class Wd{constructor(t){this.manager=void 0!==t?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise((function(i,r){n.load(t,i,e,r)}))}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Wd.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xd={};class jd extends Error{constructor(t,e){super(t),this.response=e}}class qd extends Wd{constructor(t){super(t)}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Vd.get(t);if(void 0!==r)return this.manager.itemStart(t),setTimeout((()=>{e&&e(r),this.manager.itemEnd(t)}),0),r;if(void 0!==Xd[t])return void Xd[t].push({onLoad:e,onProgress:n,onError:i});Xd[t]=[],Xd[t].push({onLoad:e,onProgress:n,onError:i});const s=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(s).then((e=>{if(200===e.status||0===e.status){if(0===e.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),"undefined"==typeof ReadableStream||void 0===e.body||void 0===e.body.getReader)return e;const n=Xd[t],i=e.body.getReader(),r=e.headers.get("X-File-Size")||e.headers.get("Content-Length"),s=r?parseInt(r):0,a=0!==s;let o=0;const l=new ReadableStream({start(t){!function e(){i.read().then((({done:i,value:r})=>{if(i)t.close();else{o+=r.byteLength;const i=new ProgressEvent("progress",{lengthComputable:a,loaded:o,total:s});for(let t=0,e=n.length;t<e;t++){const e=n[t];e.onProgress&&e.onProgress(i)}t.enqueue(r),e()}}),(e=>{t.error(e)}))}()}});return new Response(l)}throw new jd(`fetch for "${e.url}" responded with ${e.status}: ${e.statusText}`,e)})).then((t=>{switch(o){case"arraybuffer":return t.arrayBuffer();case"blob":return t.blob();case"document":return t.text().then((t=>(new DOMParser).parseFromString(t,a)));case"json":return t.json();default:if(void 0===a)return t.text();{const e=/charset="?([^;"\s]*)"?/i.exec(a),n=e&&e[1]?e[1].toLowerCase():void 0,i=new TextDecoder(n);return t.arrayBuffer().then((t=>i.decode(t)))}}})).then((e=>{Vd.add(t,e);const n=Xd[t];delete Xd[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onLoad&&i.onLoad(e)}})).catch((e=>{const n=Xd[t];if(void 0===n)throw this.manager.itemError(t),e;delete Xd[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}this.manager.itemError(t)})).finally((()=>{this.manager.itemEnd(t)})),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Yd extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new qd(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=zd.parse(t[n]);e.push(i)}return e}}class Zd extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=this,s=[],a=new Bh,o=new qd(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials);let l=0;function c(c){o.load(t[c],(function(t){const n=r.parse(t,!0);s[c]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},l+=1,6===l&&(1===n.mipmapCount&&(a.minFilter=Mt),a.image=s,a.format=n.format,a.needsUpdate=!0,e&&e(a))}),n,i)}if(Array.isArray(t))for(let e=0,n=t.length;e<n;++e)c(e);else o.load(t,(function(t){const n=r.parse(t,!0);if(n.isCubemap){const t=n.mipmaps.length/n.mipmapCount;for(let e=0;e<t;e++){s[e]={mipmaps:[]};for(let t=0;t<n.mipmapCount;t++)s[e].mipmaps.push(n.mipmaps[e*n.mipmapCount+t]),s[e].format=n.format,s[e].width=n.width,s[e].height=n.height}a.image=s}else a.image.width=n.width,a.image.height=n.height,a.mipmaps=n.mipmaps;1===n.mipmapCount&&(a.minFilter=Mt),a.format=n.format,a.needsUpdate=!0,e&&e(a)}),n,i);return a}}class Jd extends Wd{constructor(t){super(t)}load(t,e,n,i){void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Vd.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a=ni("img");function o(){c(),Vd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(e){c(),i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),"data:"!==t.slice(0,5)&&void 0!==this.crossOrigin&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Kd extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=new Qs;r.colorSpace=Je;const s=new Jd(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function o(n){s.load(t[n],(function(t){r.images[n]=t,a++,6===a&&(r.needsUpdate=!0,e&&e(r))}),void 0,i)}for(let e=0;e<t.length;++e)o(e);return r}}class $d extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new Bc,a=new qd(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,(function(t){let n;try{n=r.parse(t)}catch(t){if(void 0===i)return void console.error(t);i(t)}void 0!==n.image?s.image=n.image:void 0!==n.data&&(s.image.width=n.width,s.image.height=n.height,s.image.data=n.data),s.wrapS=void 0!==n.wrapS?n.wrapS:mt,s.wrapT=void 0!==n.wrapT?n.wrapT:mt,s.magFilter=void 0!==n.magFilter?n.magFilter:Mt,s.minFilter=void 0!==n.minFilter?n.minFilter:Mt,s.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.colorSpace&&(s.colorSpace=n.colorSpace),void 0!==n.flipY&&(s.flipY=n.flipY),void 0!==n.format&&(s.format=n.format),void 0!==n.type&&(s.type=n.type),void 0!==n.mipmaps&&(s.mipmaps=n.mipmaps,s.minFilter=Tt),1===n.mipmapCount&&(s.minFilter=Mt),void 0!==n.generateMipmaps&&(s.generateMipmaps=n.generateMipmaps),s.needsUpdate=!0,e&&e(s,n)}),n,i),s}}class Qd extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=new yi,s=new Jd(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,(function(t){r.image=t,r.needsUpdate=!0,void 0!==e&&e(r)}),n,i),r}}class tp extends Lr{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kr(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),void 0!==this.target&&(e.object.target=this.target.uuid),e}}class ep extends tp{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kr(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const np=new sr,ip=new Ci,rp=new Ci;class sp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jn(512,512),this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new Jn(1,1),this._viewportCount=1,this._viewports=[new Mi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rp),e.updateMatrixWorld(),np.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(np),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(np)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return(new this.constructor).copy(this)}toJSON(){const t={};return 1!==this.intensity&&(t.intensity=this.intensity),0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ap extends sp{constructor(){super(new Js(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=2*Hn*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;n===e.fov&&i===e.aspect&&r===e.far||(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class op extends tp{constructor(t,e,n=0,i=Math.PI/3,r=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lr.DEFAULT_UP),this.updateMatrix(),this.target=new Lr,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new ap}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const lp=new sr,cp=new Ci,hp=new Ci;class up extends sp{constructor(){super(new Js(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jn(4,2),this._viewportCount=6,this._viewports=[new Mi(2,1,1,1),new Mi(0,1,1,1),new Mi(3,1,1,1),new Mi(1,1,1,1),new Mi(3,0,1,1),new Mi(1,0,1,1)],this._cubeDirections=[new Ci(1,0,0),new Ci(-1,0,0),new Ci(0,0,1),new Ci(0,0,-1),new Ci(0,1,0),new Ci(0,-1,0)],this._cubeUps=[new Ci(0,1,0),new Ci(0,1,0),new Ci(0,1,0),new Ci(0,1,0),new Ci(0,0,1),new Ci(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cp.setFromMatrixPosition(t.matrixWorld),n.position.copy(cp),hp.copy(n.position),hp.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hp),n.updateMatrixWorld(),i.makeTranslation(-cp.x,-cp.y,-cp.z),lp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lp)}}class dp extends tp{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new up}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pp extends sp{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mp extends tp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lr.DEFAULT_UP),this.updateMatrix(),this.target=new Lr,this.shadow=new pp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fp extends tp{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class gp extends tp{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class vp{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new Ci)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],n*i*1.092548),e.addScaledVector(s[5],i*r*1.092548),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],n*r*1.092548),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],1.023328*i),e.addScaledVector(s[2],1.023328*r),e.addScaledVector(s[3],1.023328*n),e.addScaledVector(s[4],.858086*n*i),e.addScaledVector(s[5],.858086*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],.858086*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return(new this.constructor).copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+3*i);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+3*i);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}class _p extends tp{constructor(t=new vp,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class xp extends Wd{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,s=new qd(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=this.textures;function n(t){return void 0===e[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),e[t]}const i=this.createMaterialFromType(t.type);if(void 0!==t.uuid&&(i.uuid=t.uuid),void 0!==t.name&&(i.name=t.name),void 0!==t.color&&void 0!==i.color&&i.color.setHex(t.color),void 0!==t.roughness&&(i.roughness=t.roughness),void 0!==t.metalness&&(i.metalness=t.metalness),void 0!==t.sheen&&(i.sheen=t.sheen),void 0!==t.sheenColor&&(i.sheenColor=(new Kr).setHex(t.sheenColor)),void 0!==t.sheenRoughness&&(i.sheenRoughness=t.sheenRoughness),void 0!==t.emissive&&void 0!==i.emissive&&i.emissive.setHex(t.emissive),void 0!==t.specular&&void 0!==i.specular&&i.specular.setHex(t.specular),void 0!==t.specularIntensity&&(i.specularIntensity=t.specularIntensity),void 0!==t.specularColor&&void 0!==i.specularColor&&i.specularColor.setHex(t.specularColor),void 0!==t.shininess&&(i.shininess=t.shininess),void 0!==t.clearcoat&&(i.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(i.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.dispersion&&(i.dispersion=t.dispersion),void 0!==t.iridescence&&(i.iridescence=t.iridescence),void 0!==t.iridescenceIOR&&(i.iridescenceIOR=t.iridescenceIOR),void 0!==t.iridescenceThicknessRange&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),void 0!==t.transmission&&(i.transmission=t.transmission),void 0!==t.thickness&&(i.thickness=t.thickness),void 0!==t.attenuationDistance&&(i.attenuationDistance=t.attenuationDistance),void 0!==t.attenuationColor&&void 0!==i.attenuationColor&&i.attenuationColor.setHex(t.attenuationColor),void 0!==t.anisotropy&&(i.anisotropy=t.anisotropy),void 0!==t.anisotropyRotation&&(i.anisotropyRotation=t.anisotropyRotation),void 0!==t.fog&&(i.fog=t.fog),void 0!==t.flatShading&&(i.flatShading=t.flatShading),void 0!==t.blending&&(i.blending=t.blending),void 0!==t.combine&&(i.combine=t.combine),void 0!==t.side&&(i.side=t.side),void 0!==t.shadowSide&&(i.shadowSide=t.shadowSide),void 0!==t.opacity&&(i.opacity=t.opacity),void 0!==t.transparent&&(i.transparent=t.transparent),void 0!==t.alphaTest&&(i.alphaTest=t.alphaTest),void 0!==t.alphaHash&&(i.alphaHash=t.alphaHash),void 0!==t.depthFunc&&(i.depthFunc=t.depthFunc),void 0!==t.depthTest&&(i.depthTest=t.depthTest),void 0!==t.depthWrite&&(i.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(i.colorWrite=t.colorWrite),void 0!==t.blendSrc&&(i.blendSrc=t.blendSrc),void 0!==t.blendDst&&(i.blendDst=t.blendDst),void 0!==t.blendEquation&&(i.blendEquation=t.blendEquation),void 0!==t.blendSrcAlpha&&(i.blendSrcAlpha=t.blendSrcAlpha),void 0!==t.blendDstAlpha&&(i.blendDstAlpha=t.blendDstAlpha),void 0!==t.blendEquationAlpha&&(i.blendEquationAlpha=t.blendEquationAlpha),void 0!==t.blendColor&&void 0!==i.blendColor&&i.blendColor.setHex(t.blendColor),void 0!==t.blendAlpha&&(i.blendAlpha=t.blendAlpha),void 0!==t.stencilWriteMask&&(i.stencilWriteMask=t.stencilWriteMask),void 0!==t.stencilFunc&&(i.stencilFunc=t.stencilFunc),void 0!==t.stencilRef&&(i.stencilRef=t.stencilRef),void 0!==t.stencilFuncMask&&(i.stencilFuncMask=t.stencilFuncMask),void 0!==t.stencilFail&&(i.stencilFail=t.stencilFail),void 0!==t.stencilZFail&&(i.stencilZFail=t.stencilZFail),void 0!==t.stencilZPass&&(i.stencilZPass=t.stencilZPass),void 0!==t.stencilWrite&&(i.stencilWrite=t.stencilWrite),void 0!==t.wireframe&&(i.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(i.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(i.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(i.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(i.rotation=t.rotation),void 0!==t.linewidth&&(i.linewidth=t.linewidth),void 0!==t.dashSize&&(i.dashSize=t.dashSize),void 0!==t.gapSize&&(i.gapSize=t.gapSize),void 0!==t.scale&&(i.scale=t.scale),void 0!==t.polygonOffset&&(i.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(i.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(i.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.dithering&&(i.dithering=t.dithering),void 0!==t.alphaToCoverage&&(i.alphaToCoverage=t.alphaToCoverage),void 0!==t.premultipliedAlpha&&(i.premultipliedAlpha=t.premultipliedAlpha),void 0!==t.forceSinglePass&&(i.forceSinglePass=t.forceSinglePass),void 0!==t.visible&&(i.visible=t.visible),void 0!==t.toneMapped&&(i.toneMapped=t.toneMapped),void 0!==t.userData&&(i.userData=t.userData),void 0!==t.vertexColors&&("number"==typeof t.vertexColors?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),void 0!==t.uniforms)for(const e in t.uniforms){const r=t.uniforms[e];switch(i.uniforms[e]={},r.type){case"t":i.uniforms[e].value=n(r.value);break;case"c":i.uniforms[e].value=(new Kr).setHex(r.value);break;case"v2":i.uniforms[e].value=(new Jn).fromArray(r.value);break;case"v3":i.uniforms[e].value=(new Ci).fromArray(r.value);break;case"v4":i.uniforms[e].value=(new Mi).fromArray(r.value);break;case"m3":i.uniforms[e].value=(new Kn).fromArray(r.value);break;case"m4":i.uniforms[e].value=(new sr).fromArray(r.value);break;default:i.uniforms[e].value=r.value}}if(void 0!==t.defines&&(i.defines=t.defines),void 0!==t.vertexShader&&(i.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(i.fragmentShader=t.fragmentShader),void 0!==t.glslVersion&&(i.glslVersion=t.glslVersion),void 0!==t.extensions)for(const e in t.extensions)i.extensions[e]=t.extensions[e];if(void 0!==t.lights&&(i.lights=t.lights),void 0!==t.clipping&&(i.clipping=t.clipping),void 0!==t.size&&(i.size=t.size),void 0!==t.sizeAttenuation&&(i.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(i.map=n(t.map)),void 0!==t.matcap&&(i.matcap=n(t.matcap)),void 0!==t.alphaMap&&(i.alphaMap=n(t.alphaMap)),void 0!==t.bumpMap&&(i.bumpMap=n(t.bumpMap)),void 0!==t.bumpScale&&(i.bumpScale=t.bumpScale),void 0!==t.normalMap&&(i.normalMap=n(t.normalMap)),void 0!==t.normalMapType&&(i.normalMapType=t.normalMapType),void 0!==t.normalScale){let e=t.normalScale;!1===Array.isArray(e)&&(e=[e,e]),i.normalScale=(new Jn).fromArray(e)}return void 0!==t.displacementMap&&(i.displacementMap=n(t.displacementMap)),void 0!==t.displacementScale&&(i.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(i.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(i.roughnessMap=n(t.roughnessMap)),void 0!==t.metalnessMap&&(i.metalnessMap=n(t.metalnessMap)),void 0!==t.emissiveMap&&(i.emissiveMap=n(t.emissiveMap)),void 0!==t.emissiveIntensity&&(i.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(i.specularMap=n(t.specularMap)),void 0!==t.specularIntensityMap&&(i.specularIntensityMap=n(t.specularIntensityMap)),void 0!==t.specularColorMap&&(i.specularColorMap=n(t.specularColorMap)),void 0!==t.envMap&&(i.envMap=n(t.envMap)),void 0!==t.envMapRotation&&i.envMapRotation.fromArray(t.envMapRotation),void 0!==t.envMapIntensity&&(i.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(i.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(i.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(i.lightMap=n(t.lightMap)),void 0!==t.lightMapIntensity&&(i.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(i.aoMap=n(t.aoMap)),void 0!==t.aoMapIntensity&&(i.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(i.gradientMap=n(t.gradientMap)),void 0!==t.clearcoatMap&&(i.clearcoatMap=n(t.clearcoatMap)),void 0!==t.clearcoatRoughnessMap&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),void 0!==t.clearcoatNormalMap&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(i.clearcoatNormalScale=(new Jn).fromArray(t.clearcoatNormalScale)),void 0!==t.iridescenceMap&&(i.iridescenceMap=n(t.iridescenceMap)),void 0!==t.iridescenceThicknessMap&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),void 0!==t.transmissionMap&&(i.transmissionMap=n(t.transmissionMap)),void 0!==t.thicknessMap&&(i.thicknessMap=n(t.thicknessMap)),void 0!==t.anisotropyMap&&(i.anisotropyMap=n(t.anisotropyMap)),void 0!==t.sheenColorMap&&(i.sheenColorMap=n(t.sheenColorMap)),void 0!==t.sheenRoughnessMap&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return xp.createMaterialFromType(t)}static createMaterialFromType(t){return new{ShadowMaterial:ud,SpriteMaterial:lc,RawShaderMaterial:dd,ShaderMaterial:Xs,PointsMaterial:Ch,MeshPhysicalMaterial:md,MeshStandardMaterial:pd,MeshPhongMaterial:fd,MeshToonMaterial:gd,MeshNormalMaterial:vd,MeshLambertMaterial:_d,MeshDepthMaterial:Ol,MeshDistanceMaterial:Fl,MeshBasicMaterial:es,MeshMatcapMaterial:xd,LineDashedMaterial:yd,LineBasicMaterial:fh,Material:ts}[t]}}class yp{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),"undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return-1===e?"./":t.slice(0,e+1)}static resolveURL(t,e){return"string"!=typeof t||""===t?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Mp extends Es{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Sp extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new qd(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e={},n={};function i(t,i){if(void 0!==e[i])return e[i];const r=t.interleavedBuffers[i],s=function(t,e){if(void 0!==n[e])return n[e];const i=t.arrayBuffers,r=i[e],s=new Uint32Array(r).buffer;return n[e]=s,s}(t,r.buffer),a=ei(r.type,s),o=new sc(a,r.stride);return o.uuid=r.uuid,e[i]=o,o}const r=t.isInstancedBufferGeometry?new Mp:new Es,s=t.data.index;if(void 0!==s){const t=ei(s.type,s.array);r.setIndex(new cs(t,1))}const a=t.data.attributes;for(const e in a){const n=a[e];let s;if(n.isInterleavedBufferAttribute){const e=i(t.data,n.data);s=new oc(e,n.itemSize,n.offset,n.normalized)}else{const t=ei(n.type,n.array);s=new(n.isInstancedBufferAttribute?Hc:cs)(t,n.itemSize,n.normalized)}void 0!==n.name&&(s.name=n.name),void 0!==n.usage&&s.setUsage(n.usage),r.setAttribute(e,s)}const o=t.data.morphAttributes;if(o)for(const e in o){const n=o[e],s=[];for(let e=0,r=n.length;e<r;e++){const r=n[e];let a;if(r.isInterleavedBufferAttribute){const e=i(t.data,r.data);a=new oc(e,r.itemSize,r.offset,r.normalized)}else{const t=ei(r.type,r.array);a=new cs(t,r.itemSize,r.normalized)}void 0!==r.name&&(a.name=r.name),s.push(a)}r.morphAttributes[e]=s}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const l=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==l)for(let t=0,e=l.length;t!==e;++t){const e=l[t];r.addGroup(e.start,e.count,e.materialIndex)}const c=t.data.boundingSphere;if(void 0!==c){const t=new Ci;void 0!==c.center&&t.fromArray(c.center),r.boundingSphere=new Ji(t,c.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}class bp extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=this,s=""===this.path?yp.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const a=new qd(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,(function(n){let s=null;try{s=JSON.parse(n)}catch(e){return void 0!==i&&i(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}const a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())return void 0!==i&&i(new Error("THREE.ObjectLoader: Can't load "+t)),void console.error("THREE.ObjectLoader: Can't load "+t);r.parse(s,e)}),n,i)}async loadAsync(t,e){const n=""===this.path?yp.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;const i=new qd(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);const r=await i.loadAsync(t,e),s=JSON.parse(r),a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())throw new Error("THREE.ObjectLoader: Can't load "+t);return await this.parseAsync(s)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),s=this.parseImages(t.images,(function(){void 0!==e&&e(l)})),a=this.parseTextures(t.textures,s),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,o,a,n),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),this.bindLightTargets(l),void 0!==e){let t=!1;for(const e in s)if(s[e].data instanceof HTMLImageElement){t=!0;break}!1===t&&e(l)}return l}async parseAsync(t){const e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),s=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,s),o=this.parseObject(t.object,i,a,s,e),l=this.parseSkeletons(t.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}parseShapes(t){const e={};if(void 0!==t)for(let n=0,i=t.length;n<i;n++){const i=(new Su).fromJSON(t[n]);e[i.uuid]=i}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse((function(t){t.isBone&&(i[t.uuid]=t)})),void 0!==t)for(let e=0,r=t.length;e<r;e++){const r=(new Vc).fromJSON(t[e],i);n[r.uuid]=r}return n}parseGeometries(t,e){const n={};if(void 0!==t){const i=new Sp;for(let r=0,s=t.length;r<s;r++){let s;const a=t[r];switch(a.type){case"BufferGeometry":case"InstancedBufferGeometry":s=i.parse(a);break;default:a.type in hd?s=hd[a.type].fromJSON(a,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${a.type}"`)}s.uuid=a.uuid,void 0!==a.name&&(s.name=a.name),void 0!==a.userData&&(s.userData=a.userData),n[a.uuid]=s}}return n}parseMaterials(t,e){const n={},i={};if(void 0!==t){const r=new xp;r.setTextures(e);for(let e=0,s=t.length;e<s;e++){const s=t[e];void 0===n[s.uuid]&&(n[s.uuid]=r.parse(s)),i[s.uuid]=n[s.uuid]}}return i}parseAnimations(t){const e={};if(void 0!==t)for(let n=0;n<t.length;n++){const i=t[n],r=zd.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function s(t){if("string"==typeof t){const e=t;return function(t){return n.manager.itemStart(t),r.load(t,(function(){n.manager.itemEnd(t)}),void 0,(function(){n.manager.itemError(t),n.manager.itemEnd(t)}))}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e)}return t.data?{data:ei(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){const n=new Hd(e);r=new Jd(n),r.setCrossOrigin(this.crossOrigin);for(let e=0,n=t.length;e<n;e++){const n=t[e],r=n.url;if(Array.isArray(r)){const t=[];for(let e=0,n=r.length;e<n;e++){const n=s(r[e]);null!==n&&(n instanceof HTMLImageElement?t.push(n):t.push(new Bc(n.data,n.width,n.height)))}i[n.uuid]=new vi(t)}else{const t=s(n.url);i[n.uuid]=new vi(t)}}}return i}async parseImagesAsync(t){const e=this,n={};let i;async function r(t){if("string"==typeof t){const n=t,r=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(n)?n:e.resourcePath+n;return await i.loadAsync(r)}return t.data?{data:ei(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){i=new Jd(this.manager),i.setCrossOrigin(this.crossOrigin);for(let e=0,i=t.length;e<i;e++){const i=t[e],s=i.url;if(Array.isArray(s)){const t=[];for(let e=0,n=s.length;e<n;e++){const n=s[e],i=await r(n);null!==i&&(i instanceof HTMLImageElement?t.push(i):t.push(new Bc(i.data,i.width,i.height)))}n[i.uuid]=new vi(t)}else{const t=await r(i.url);n[i.uuid]=new vi(t)}}}return n}parseTextures(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}const i={};if(void 0!==t)for(let r=0,s=t.length;r<s;r++){const s=t[r];void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image);const a=e[s.image],o=a.data;let l;Array.isArray(o)?(l=new Qs,6===o.length&&(l.needsUpdate=!0)):(l=o&&o.data?new Bc:new yi,o&&(l.needsUpdate=!0)),l.source=a,l.uuid=s.uuid,void 0!==s.name&&(l.name=s.name),void 0!==s.mapping&&(l.mapping=n(s.mapping,Tp)),void 0!==s.channel&&(l.channel=s.channel),void 0!==s.offset&&l.offset.fromArray(s.offset),void 0!==s.repeat&&l.repeat.fromArray(s.repeat),void 0!==s.center&&l.center.fromArray(s.center),void 0!==s.rotation&&(l.rotation=s.rotation),void 0!==s.wrap&&(l.wrapS=n(s.wrap[0],wp),l.wrapT=n(s.wrap[1],wp)),void 0!==s.format&&(l.format=s.format),void 0!==s.internalFormat&&(l.internalFormat=s.internalFormat),void 0!==s.type&&(l.type=s.type),void 0!==s.colorSpace&&(l.colorSpace=s.colorSpace),void 0!==s.minFilter&&(l.minFilter=n(s.minFilter,Ep)),void 0!==s.magFilter&&(l.magFilter=n(s.magFilter,Ep)),void 0!==s.anisotropy&&(l.anisotropy=s.anisotropy),void 0!==s.flipY&&(l.flipY=s.flipY),void 0!==s.generateMipmaps&&(l.generateMipmaps=s.generateMipmaps),void 0!==s.premultiplyAlpha&&(l.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(l.unpackAlignment=s.unpackAlignment),void 0!==s.compareFunction&&(l.compareFunction=s.compareFunction),void 0!==s.userData&&(l.userData=s.userData),i[s.uuid]=l}return i}parseObject(t,e,n,i,r){let s,a,o;function l(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function c(t){if(void 0!==t){if(Array.isArray(t)){const e=[];for(let i=0,r=t.length;i<r;i++){const r=t[i];void 0===n[r]&&console.warn("THREE.ObjectLoader: Undefined material",r),e.push(n[r])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}function h(t){return void 0===i[t]&&console.warn("THREE.ObjectLoader: Undefined texture",t),i[t]}switch(t.type){case"Scene":s=new rc,void 0!==t.background&&(Number.isInteger(t.background)?s.background=new Kr(t.background):s.background=h(t.background)),void 0!==t.environment&&(s.environment=h(t.environment)),void 0!==t.fog&&("Fog"===t.fog.type?s.fog=new ic(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(s.fog=new nc(t.fog.color,t.fog.density)),""!==t.fog.name&&(s.fog.name=t.fog.name)),void 0!==t.backgroundBlurriness&&(s.backgroundBlurriness=t.backgroundBlurriness),void 0!==t.backgroundIntensity&&(s.backgroundIntensity=t.backgroundIntensity),void 0!==t.backgroundRotation&&s.backgroundRotation.fromArray(t.backgroundRotation),void 0!==t.environmentIntensity&&(s.environmentIntensity=t.environmentIntensity),void 0!==t.environmentRotation&&s.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":s=new Js(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(s.focus=t.focus),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.filmGauge&&(s.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(s.filmOffset=t.filmOffset),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"OrthographicCamera":s=new ba(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"AmbientLight":s=new fp(t.color,t.intensity);break;case"DirectionalLight":s=new mp(t.color,t.intensity),s.target=t.target||"";break;case"PointLight":s=new dp(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":s=new gp(t.color,t.intensity,t.width,t.height);break;case"SpotLight":s=new op(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),s.target=t.target||"";break;case"HemisphereLight":s=new ep(t.color,t.groundColor,t.intensity);break;case"LightProbe":s=(new _p).fromJSON(t);break;case"SkinnedMesh":a=l(t.geometry),o=c(t.material),s=new Oc(a,o),void 0!==t.bindMode&&(s.bindMode=t.bindMode),void 0!==t.bindMatrix&&s.bindMatrix.fromArray(t.bindMatrix),void 0!==t.skeleton&&(s.skeleton=t.skeleton);break;case"Mesh":a=l(t.geometry),o=c(t.material),s=new Bs(a,o);break;case"InstancedMesh":a=l(t.geometry),o=c(t.material);const e=t.count,n=t.instanceMatrix,i=t.instanceColor;s=new Jc(a,o,e),s.instanceMatrix=new Hc(new Float32Array(n.array),16),void 0!==i&&(s.instanceColor=new Hc(new Float32Array(i.array),i.itemSize));break;case"BatchedMesh":a=l(t.geometry),o=c(t.material),s=new mh(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,o),s.geometry=a,s.perObjectFrustumCulled=t.perObjectFrustumCulled,s.sortObjects=t.sortObjects,s._drawRanges=t.drawRanges,s._reservedRanges=t.reservedRanges,s._visibility=t.visibility,s._active=t.active,s._bounds=t.bounds.map((t=>{const e=new Li;e.min.fromArray(t.boxMin),e.max.fromArray(t.boxMax);const n=new Ji;return n.radius=t.sphereRadius,n.center.fromArray(t.sphereCenter),{boxInitialized:t.boxInitialized,box:e,sphereInitialized:t.sphereInitialized,sphere:n}})),s._maxInstanceCount=t.maxInstanceCount,s._maxVertexCount=t.maxVertexCount,s._maxIndexCount=t.maxIndexCount,s._geometryInitialized=t.geometryInitialized,s._geometryCount=t.geometryCount,s._matricesTexture=h(t.matricesTexture.uuid),void 0!==t.colorsTexture&&(s._colorsTexture=h(t.colorsTexture.uuid));break;case"LOD":s=new Ec;break;case"Line":s=new bh(l(t.geometry),c(t.material));break;case"LineLoop":s=new Rh(l(t.geometry),c(t.material));break;case"LineSegments":s=new Ah(l(t.geometry),c(t.material));break;case"PointCloud":case"Points":s=new Dh(l(t.geometry),c(t.material));break;case"Sprite":s=new Sc(c(t.material));break;case"Group":s=new jl;break;case"Bone":s=new Fc;break;default:s=new Lr}if(s.uuid=t.uuid,void 0!==t.name&&(s.name=t.name),void 0!==t.matrix?(s.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(s.matrixAutoUpdate=t.matrixAutoUpdate),s.matrixAutoUpdate&&s.matrix.decompose(s.position,s.quaternion,s.scale)):(void 0!==t.position&&s.position.fromArray(t.position),void 0!==t.rotation&&s.rotation.fromArray(t.rotation),void 0!==t.quaternion&&s.quaternion.fromArray(t.quaternion),void 0!==t.scale&&s.scale.fromArray(t.scale)),void 0!==t.up&&s.up.fromArray(t.up),void 0!==t.castShadow&&(s.castShadow=t.castShadow),void 0!==t.receiveShadow&&(s.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.intensity&&(s.shadow.intensity=t.shadow.intensity),void 0!==t.shadow.bias&&(s.shadow.bias=t.shadow.bias),void 0!==t.shadow.normalBias&&(s.shadow.normalBias=t.shadow.normalBias),void 0!==t.shadow.radius&&(s.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&s.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(s.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(s.visible=t.visible),void 0!==t.frustumCulled&&(s.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(s.renderOrder=t.renderOrder),void 0!==t.userData&&(s.userData=t.userData),void 0!==t.layers&&(s.layers.mask=t.layers),void 0!==t.children){const a=t.children;for(let t=0;t<a.length;t++)s.add(this.parseObject(a[t],e,n,i,r))}if(void 0!==t.animations){const e=t.animations;for(let t=0;t<e.length;t++){const n=e[t];s.animations.push(r[n])}}if("LOD"===t.type){void 0!==t.autoUpdate&&(s.autoUpdate=t.autoUpdate);const e=t.levels;for(let t=0;t<e.length;t++){const n=e[t],i=s.getObjectByProperty("uuid",n.object);void 0!==i&&s.addLevel(i,n.distance,n.hysteresis)}}return s}bindSkeletons(t,e){0!==Object.keys(e).length&&t.traverse((function(t){if(!0===t.isSkinnedMesh&&void 0!==t.skeleton){const n=e[t.skeleton];void 0===n?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",t.skeleton):t.bind(n,t.bindMatrix)}}))}bindLightTargets(t){t.traverse((function(e){if(e.isDirectionalLight||e.isSpotLight){const n=e.target,i=t.getObjectByProperty("uuid",n);e.target=void 0!==i?i:new Lr}}))}}const Tp={UVMapping:ot,CubeReflectionMapping:lt,CubeRefractionMapping:ct,EquirectangularReflectionMapping:ht,EquirectangularRefractionMapping:ut,CubeUVReflectionMapping:dt},wp={RepeatWrapping:pt,ClampToEdgeWrapping:mt,MirroredRepeatWrapping:ft},Ep={NearestFilter:gt,NearestMipmapNearestFilter:vt,NearestMipmapLinearFilter:xt,LinearFilter:Mt,LinearMipmapNearestFilter:St,LinearMipmapLinearFilter:Tt};class Ap extends Wd{constructor(t){super(t),this.isImageBitmapLoader=!0,"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Vd.get(t);if(void 0!==s)return r.manager.itemStart(t),s.then?void s.then((n=>{e&&e(n),r.manager.itemEnd(t)})).catch((t=>{i&&i(t)})):(setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s);const a={};a.credentials="anonymous"===this.crossOrigin?"same-origin":"include",a.headers=this.requestHeader;const o=fetch(t,a).then((function(t){return t.blob()})).then((function(t){return createImageBitmap(t,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(n){return Vd.add(t,n),e&&e(n),r.manager.itemEnd(t),n})).catch((function(e){i&&i(e),Vd.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)}));Vd.add(t,o),r.manager.itemStart(t)}}let Rp;class Cp{static getContext(){return void 0===Rp&&(Rp=new(window.AudioContext||window.webkitAudioContext)),Rp}static setContext(t){Rp=t}}class Ip extends Wd{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new qd(this.manager);function a(e){i?i(e):console.error(e),r.manager.itemError(t)}s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(t){try{const n=t.slice(0);Cp.getContext().decodeAudioData(n,(function(t){e(t)})).catch(a)}catch(t){a(t)}}),n,i)}}const Pp=new sr,Lp=new sr,Up=new sr;class Dp{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Js,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Js,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Up.copy(t.projectionMatrix);const n=e.eyeSep/2,i=n*e.near/e.focus,r=e.near*Math.tan(Vn*e.fov*.5)/e.zoom;let s,a;Lp.elements[12]=-n,Pp.elements[12]=n,s=-r*e.aspect+i,a=r*e.aspect+i,Up.elements[0]=2*e.near/(a-s),Up.elements[8]=(a+s)/(a-s),this.cameraL.projectionMatrix.copy(Up),s=-r*e.aspect-i,a=r*e.aspect-i,Up.elements[0]=2*e.near/(a-s),Up.elements[8]=(a+s)/(a-s),this.cameraR.projectionMatrix.copy(Up)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Lp),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Pp)}}class Np{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Op(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Op();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Op(){return performance.now()}const Fp=new Ci,Bp=new Ri,zp=new Ci,kp=new Ci;class Vp extends Lr{constructor(){super(),this.type="AudioListener",this.context=Cp.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Np}getInput(){return this.gain}removeFilter(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Fp,Bp,zp),kp.set(0,0,-1).applyQuaternion(Bp),e.positionX){const t=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Fp.x,t),e.positionY.linearRampToValueAtTime(Fp.y,t),e.positionZ.linearRampToValueAtTime(Fp.z,t),e.forwardX.linearRampToValueAtTime(kp.x,t),e.forwardY.linearRampToValueAtTime(kp.y,t),e.forwardZ.linearRampToValueAtTime(kp.z,t),e.upX.linearRampToValueAtTime(n.x,t),e.upY.linearRampToValueAtTime(n.y,t),e.upZ.linearRampToValueAtTime(n.z,t)}else e.setPosition(Fp.x,Fp.y,Fp.z),e.setOrientation(kp.x,kp.y,kp.z,n.x,n.y,n.z)}}class Hp extends Lr{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(!0===this.isPlaying)return void console.warn("THREE.Audio: Audio is already playing.");if(!1===this.hasPlaybackControl)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,!0===this.loop&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(t=0){if(!1!==this.hasPlaybackControl)return this._progress=0,null!==this.source&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(!1!==this._connected){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),!0===this._connected?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,!0===this.isPlaying&&void 0!==this.source.detune&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const Gp=new Ci,Wp=new Ri,Xp=new Ci,jp=new Ci;class qp extends Hp{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),!0===this.hasPlaybackControl&&!1===this.isPlaying)return;this.matrixWorld.decompose(Gp,Wp,Xp),jp.set(0,0,1).applyQuaternion(Wp);const e=this.panner;if(e.positionX){const t=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Gp.x,t),e.positionY.linearRampToValueAtTime(Gp.y,t),e.positionZ.linearRampToValueAtTime(Gp.z,t),e.orientationX.linearRampToValueAtTime(jp.x,t),e.orientationY.linearRampToValueAtTime(jp.y,t),e.orientationZ.linearRampToValueAtTime(jp.z,t)}else e.setPosition(Gp.x,Gp.y,Gp.z),e.setOrientation(jp.x,jp.y,jp.z)}}class Yp{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}}class Zp{constructor(t,e,n){let i,r,s;switch(this.binding=t,this.valueSize=n,e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let s=this.cumulativeWeight;if(0===s){for(let t=0;t!==i;++t)n[r+t]=n[t];s=e}else{s+=e;const t=e/s;this._mixBufferRegion(n,r,0,t,i)}this.cumulativeWeight=s}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;0===this.cumulativeWeightAdditive&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const t=e*this._origIndex;this._mixBufferRegion(n,i,t,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let t=e,r=e+e;t!==r;++t)if(n[t]!==n[t+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let t=n,r=i;t!==r;++t)e[t]=e[i+t%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let i=0;i!==r;++i)t[e+i]=t[n+i]}_slerp(t,e,n,i){Ri.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const s=this._workIndex*r;Ri.multiplyQuaternionsFlat(t,s,t,e,t,n),Ri.slerpFlat(t,e,t,e,t,s,i)}_lerp(t,e,n,i,r){const s=1-i;for(let a=0;a!==r;++a){const r=e+a;t[r]=t[r]*s+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let s=0;s!==r;++s){const r=e+s;t[r]=t[r]+t[n+s]*i}}}const Jp="\\[\\]\\.:\\/",Kp=new RegExp("["+Jp+"]","g"),$p="[^"+Jp+"]",Qp="[^"+Jp.replace("\\.","")+"]",tm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",$p)+/(WCOD+)?/.source.replace("WCOD",Qp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$p)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$p)+"$"),em=["material","materials","bones","map"];class nm{constructor(t,e,n){this.path=e,this.parsedPath=n||nm.parseTrackName(e),this.node=nm.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new nm.Composite(t,e,n):new nm(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(t){const e=tm.exec(t);if(null===e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){const t=n.nodeName.substring(i+1);-1!==em.indexOf(t)&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=t)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(void 0===e||""===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){const n=function(t){for(let i=0;i<t.length;i++){const r=t[i];if(r.name===e||r.uuid===e)return r;const s=n(r.children);if(s)return s}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=nm.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let i=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let e=0;e<t.length;e++)if(t[e].name===i){i=e;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==i){if(void 0===t[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[i]}}const s=t[i];if(void 0===s){const n=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?a=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(void 0!==r){if("morphTargetInfluences"===i){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==t.morphTargetDictionary[r]&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else void 0!==s.fromArray&&void 0!==s.toArray?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}nm.Composite=class{constructor(t,e,n){const i=n||nm.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];void 0!==i&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nm.prototype.GetterByBindingType=[nm.prototype._getValue_direct,nm.prototype._getValue_array,nm.prototype._getValue_arrayElement,nm.prototype._getValue_toArray],nm.prototype.SetterByBindingTypeAndVersioning=[[nm.prototype._setValue_direct,nm.prototype._setValue_direct_setNeedsUpdate,nm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_array,nm.prototype._setValue_array_setNeedsUpdate,nm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_arrayElement,nm.prototype._setValue_arrayElement_setNeedsUpdate,nm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_fromArray,nm.prototype._setValue_fromArray_setNeedsUpdate,nm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class im{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Gn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let e=0,n=arguments.length;e!==n;++e)t[arguments[e].uuid]=e;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length;let a,o=t.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){const h=arguments[c],u=h.uuid;let d=e[u];if(void 0===d){d=o++,e[u]=d,t.push(h);for(let t=0,e=s;t!==e;++t)r[t].push(new nm(h,n[t],i[t]))}else if(d<l){a=t[d];const o=--l,c=t[o];e[c.uuid]=d,t[d]=c,e[u]=o,t[o]=h;for(let t=0,e=s;t!==e;++t){const e=r[t],s=e[o];let a=e[d];e[d]=s,void 0===a&&(a=new nm(h,n[t],i[t])),e[o]=a}}else t[d]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const a=arguments[s],o=a.uuid,l=e[o];if(void 0!==l&&l>=r){const s=r++,c=t[s];e[c.uuid]=l,t[l]=c,e[o]=s,t[s]=a;for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[s],r=e[l];e[l]=i,e[s]=r}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,s=t.length;for(let a=0,o=arguments.length;a!==o;++a){const o=arguments[a].uuid,l=e[o];if(void 0!==l)if(delete e[o],l<r){const a=--r,o=t[a],c=--s,h=t[c];e[o.uuid]=l,t[l]=o,e[h.uuid]=a,t[a]=h,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[a],r=e[c];e[l]=i,e[a]=r,e.pop()}}else{const r=--s,a=t[r];r>0&&(e[a.uuid]=l),t[l]=a,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t];e[l]=e[r],e.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(void 0!==i)return r[i];const s=this._paths,a=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);i=r.length,n[t]=i,s.push(t),a.push(e),r.push(h);for(let n=c,i=o.length;n!==i;++n){const i=o[n];h[n]=new nm(i,t,e)}return h}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){const i=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length-1,o=s[a];e[t[a]]=n,s[n]=o,s.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}}class rm{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,s=r.length,a=new Array(s),o={endingStart:Ne,endingEnd:Ne};for(let t=0;t!==s;++t){const e=r[t].createInterpolant(null);a[t]=e,e.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const n=this._clip.duration,i=t._clip.duration,r=i/n,s=n/i;t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,s=this.timeScale;let a=this._timeScaleInterpolant;null===a&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,o[1]=r+n,l[0]=t/s,l[1]=e/s,this}stopWarping(){const t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled)return void this._updateWeight(t);const r=this._startTime;if(null!==r){const i=(t-r)*n;i<0||0===n?e=0:(this._startTime=null,e=n*i)}e*=this._updateTimeScale(t);const s=this._updateTime(e),a=this._updateWeight(t);if(a>0){const t=this._interpolants,e=this._propertyBindings;if(this.blendMode===ze)for(let n=0,i=t.length;n!==i;++n)t[n].evaluate(s),e[n].accumulateAdditive(a);else for(let n=0,r=t.length;n!==r;++n)t[n].evaluate(s),e[n].accumulate(i,a)}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(null!==n){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),0===i&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(null!==n){e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const s=2202===n;if(0===t)return-1===r||!s||1&~r?i:e-i;if(2200===n){-1===r&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else{if(!(i<0)){this.time=i;break t}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===r&&(t>=0?(r=0,this._setEndings(!0,0===this.repetitions,s)):this._setEndings(0===this.repetitions,!0,s)),i>=e||i<0){const n=Math.floor(i/e);i-=e*n,r+=Math.abs(n);const a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===a){const e=t<0;this._setEndings(e,!e,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:n})}}else this.time=i;if(s&&!(1&~r))return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Oe,i.endingEnd=Oe):(i.endingStart=t?this.zeroSlopeAtStart?Oe:Ne:Fe,i.endingEnd=e?this.zeroSlopeAtEnd?Oe:Ne:Fe)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let s=this._weightInterpolant;null===s&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,o=s.sampleValues;return a[0]=r,o[0]=e,a[1]=r+t,o[1]=n,this}}const sm=new Float32Array(1);class am extends Bn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,s=t._propertyBindings,a=t._interpolants,o=n.uuid,l=this._bindingsByRootAndName;let c=l[o];void 0===c&&(c={},l[o]=c);for(let t=0;t!==r;++t){const r=i[t],l=r.name;let h=c[l];if(void 0!==h)++h.referenceCount,s[t]=h;else{if(h=s[t],void 0!==h){null===h._cacheIndex&&(++h.referenceCount,this._addInactiveBinding(h,o,l));continue}const i=e&&e._propertyBindings[t].binding.parsedPath;h=new Zp(nm.create(n,l,i),r.ValueTypeName,r.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,o,l),s[t]=h}a[t].resultBuffer=h.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){const e=(t._localRoot||this._root).uuid,n=t._clip.uuid,i=this._actionsByClip[n];this._bindAction(t,i&&i.knownActions[0]),this._addInactiveAction(t,n,e)}const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==n.useCount++&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.useCount&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return null!==e&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let s=r[e];if(void 0===s)s={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=s;else{const e=s.knownActions;t._byClipCacheIndex=e.length,e.push(t)}t._cacheIndex=i.length,i.push(t),s.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,s=this._actionsByClip,a=s[r],o=a.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;delete a.actionByRoot[(t._localRoot||this._root).uuid],0===o.length&&delete s[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.referenceCount&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let s=i[e];void 0===s&&(s={},i[e]=s),s[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,a=s[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete a[r],0===Object.keys(a).length&&delete s[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return void 0===n&&(n=new Cd(new Float32Array(2),new Float32Array(2),1,sm),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let s="string"==typeof t?zd.findByName(i,t):t;const a=null!==s?s.uuid:t,o=this._actionsByClip[a];let l=null;if(void 0===n&&(n=null!==s?s.blendMode:Be),void 0!==o){const t=o.actionByRoot[r];if(void 0!==t&&t.blendMode===n)return t;l=o.knownActions[0],null===s&&(s=l._clip)}if(null===s)return null;const c=new rm(this,s,e,n);return this._bindAction(c,l),this._addInactiveAction(c,a,r),c}existingAction(t,e){const n=e||this._root,i=n.uuid,r="string"==typeof t?zd.findByName(n,t):t,s=r?r.uuid:t,a=this._actionsByClip[s];return void 0!==a&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),s=this._accuIndex^=1;for(let a=0;a!==n;++a){e[a]._update(i,t,r,s)}const a=this._bindings,o=this._nActiveBindings;for(let t=0;t!==o;++t)a[t].apply(s);return this}setTime(t){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(void 0!==r){const t=r.knownActions;for(let n=0,i=t.length;n!==i;++n){const i=t[n];this._deactivateAction(i);const r=i._cacheIndex,s=e[e.length-1];i._cacheIndex=null,i._byClipCacheIndex=null,s._cacheIndex=r,e[r]=s,e.pop(),this._removeInactiveBindingsForAction(i)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const t in n){const i=n[t].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}const i=this._bindingsByRootAndName[e];if(void 0!==i)for(const t in i){const e=i[t];e.restoreOriginalState(),this._removeInactiveBinding(e)}}uncacheAction(t,e){const n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class om{constructor(t){this.value=t}clone(){return new om(void 0===this.value.clone?this.value:this.value.clone())}}let lm=0;class cm extends Bn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.usage=wn,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return-1!==e&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let t=0,n=e.length;t<n;t++){const n=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0;t<n.length;t++)this.uniforms.push(n[t].clone())}return this}clone(){return(new this.constructor).copy(this)}}class hm extends sc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}class um{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){!0===t&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}const dm=new sr;class pm{constructor(t,e,n=0,i=1/0){this.ray=new rr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dm),this}intersectObject(t,e=!0,n=[]){return fm(t,this,n,e),n.sort(mm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)fm(t[i],this,n,e);return n.sort(mm),n}}function mm(t,e){return t.distance-e.distance}function fm(t,e,n,i){let r=!0;if(t.layers.test(e.layers)){!1===t.raycast(e,n)&&(r=!1)}if(!0===r&&!0===i){const i=t.children;for(let t=0,r=i.length;t<r;t++)fm(i[t],e,n,!0)}}class gm{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){const t=1e-6;return this.phi=Math.max(t,Math.min(Math.PI-t,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wn(e/this.radius,-1,1))),this}clone(){return(new this.constructor).copy(this)}}class vm{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return(new this.constructor).copy(this)}}class _m{constructor(t,e,n,i){_m.prototype.isMatrix2=!0,this.elements=[1,0,0,1],void 0!==t&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}}const xm=new Jn;class ym{constructor(t=new Jn(1/0,1/0),e=new Jn(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mm=new Ci,Sm=new Ci;class bm{constructor(t=new Ci,e=new Ci){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Mm.subVectors(t,this.start),Sm.subVectors(this.end,this.start);const n=Sm.dot(Sm);let i=Sm.dot(Mm)/n;return e&&(i=Wn(i,0,1)),i}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return(new this.constructor).copy(this)}}const Tm=new Ci;class wm extends Lr{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const n=new Es,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let t=0,e=1,n=32;t<n;t++,e++){const r=t/n*Math.PI*2,s=e/n*Math.PI*2;i.push(Math.cos(r),Math.sin(r),1,Math.cos(s),Math.sin(s),1)}n.setAttribute("position",new _s(i,3));const r=new fh({fog:!1,toneMapped:!1});this.cone=new Ah(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Tm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Tm),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const Em=new Ci,Am=new sr,Rm=new sr;class Cm extends Ah{constructor(t){const e=Im(t),n=new Es,i=[],r=[],s=new Kr(0,0,1),a=new Kr(0,1,0);for(let t=0;t<e.length;t++){const n=e[t];n.parent&&n.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new _s(i,3)),n.setAttribute("color",new _s(r,3));super(n,new fh({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");Rm.copy(this.root.matrixWorld).invert();for(let t=0,n=0;t<e.length;t++){const r=e[t];r.parent&&r.parent.isBone&&(Am.multiplyMatrices(Rm,r.matrixWorld),Em.setFromMatrixPosition(Am),i.setXYZ(n,Em.x,Em.y,Em.z),Am.multiplyMatrices(Rm,r.parent.matrixWorld),Em.setFromMatrixPosition(Am),i.setXYZ(n+1,Em.x,Em.y,Em.z),n+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}}function Im(t){const e=[];!0===t.isBone&&e.push(t);for(let n=0;n<t.children.length;n++)e.push.apply(e,Im(t.children[n]));return e}class Pm extends Bs{constructor(t,e,n){super(new id(e,4,2),new es({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const Lm=new Ci,Um=new Kr,Dm=new Kr;class Nm extends Lr{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new td(e);i.rotateY(.5*Math.PI),this.material=new es({wireframe:!0,fog:!1,toneMapped:!1}),void 0===this.color&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new cs(s,3)),this.add(new Bs(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");Um.copy(this.light.color),Dm.copy(this.light.groundColor);for(let t=0,n=e.count;t<n;t++){const i=t<n/2?Um:Dm;e.setXYZ(t,i.r,i.g,i.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Lm.setFromMatrixPosition(this.light.matrixWorld).negate())}}class Om extends Ah{constructor(t=10,e=10,n=4473924,i=8947848){n=new Kr(n),i=new Kr(i);const r=e/2,s=t/e,a=t/2,o=[],l=[];for(let t=0,c=0,h=-a;t<=e;t++,h+=s){o.push(-a,0,h,a,0,h),o.push(h,0,-a,h,0,a);const e=t===r?n:i;e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3}const c=new Es;c.setAttribute("position",new _s(o,3)),c.setAttribute("color",new _s(l,3));super(c,new fh({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Fm extends Ah{constructor(t=10,e=16,n=8,i=64,r=4473924,s=8947848){r=new Kr(r),s=new Kr(s);const a=[],o=[];if(e>1)for(let n=0;n<e;n++){const i=n/e*(2*Math.PI),l=Math.sin(i)*t,c=Math.cos(i)*t;a.push(0,0,0),a.push(l,0,c);const h=1&n?r:s;o.push(h.r,h.g,h.b),o.push(h.r,h.g,h.b)}for(let e=0;e<n;e++){const l=1&e?r:s,c=t-t/n*e;for(let t=0;t<i;t++){let e=t/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c;a.push(n,0,r),o.push(l.r,l.g,l.b),e=(t+1)/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c,a.push(n,0,r),o.push(l.r,l.g,l.b)}}const l=new Es;l.setAttribute("position",new _s(a,3)),l.setAttribute("color",new _s(o,3));super(l,new fh({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Bm=new Ci,zm=new Ci,km=new Ci;class Vm extends Lr{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",void 0===e&&(e=1);let i=new Es;i.setAttribute("position",new _s([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new fh({fog:!1,toneMapped:!1});this.lightPlane=new bh(i,r),this.add(this.lightPlane),i=new Es,i.setAttribute("position",new _s([0,0,0,0,0,1],3)),this.targetLine=new bh(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Bm.setFromMatrixPosition(this.light.matrixWorld),zm.setFromMatrixPosition(this.light.target.matrixWorld),km.subVectors(zm,Bm),this.lightPlane.lookAt(zm),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(zm),this.targetLine.scale.z=km.length()}}const Hm=new Ci,Gm=new js;class Wm extends Ah{constructor(t){const e=new Es,n=new fh({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={};function a(t,e){o(t),o(e)}function o(t){i.push(0,0,0),r.push(0,0,0),void 0===s[t]&&(s[t]=[]),s[t].push(i.length/3-1)}a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4"),e.setAttribute("position",new _s(i,3)),e.setAttribute("color",new _s(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update();const l=new Kr(16755200),c=new Kr(16711680),h=new Kr(43775),u=new Kr(16777215),d=new Kr(3355443);this.setColors(l,c,h,u,d)}setColors(t,e,n,i,r){const s=this.geometry.getAttribute("color");s.setXYZ(0,t.r,t.g,t.b),s.setXYZ(1,t.r,t.g,t.b),s.setXYZ(2,t.r,t.g,t.b),s.setXYZ(3,t.r,t.g,t.b),s.setXYZ(4,t.r,t.g,t.b),s.setXYZ(5,t.r,t.g,t.b),s.setXYZ(6,t.r,t.g,t.b),s.setXYZ(7,t.r,t.g,t.b),s.setXYZ(8,t.r,t.g,t.b),s.setXYZ(9,t.r,t.g,t.b),s.setXYZ(10,t.r,t.g,t.b),s.setXYZ(11,t.r,t.g,t.b),s.setXYZ(12,t.r,t.g,t.b),s.setXYZ(13,t.r,t.g,t.b),s.setXYZ(14,t.r,t.g,t.b),s.setXYZ(15,t.r,t.g,t.b),s.setXYZ(16,t.r,t.g,t.b),s.setXYZ(17,t.r,t.g,t.b),s.setXYZ(18,t.r,t.g,t.b),s.setXYZ(19,t.r,t.g,t.b),s.setXYZ(20,t.r,t.g,t.b),s.setXYZ(21,t.r,t.g,t.b),s.setXYZ(22,t.r,t.g,t.b),s.setXYZ(23,t.r,t.g,t.b),s.setXYZ(24,e.r,e.g,e.b),s.setXYZ(25,e.r,e.g,e.b),s.setXYZ(26,e.r,e.g,e.b),s.setXYZ(27,e.r,e.g,e.b),s.setXYZ(28,e.r,e.g,e.b),s.setXYZ(29,e.r,e.g,e.b),s.setXYZ(30,e.r,e.g,e.b),s.setXYZ(31,e.r,e.g,e.b),s.setXYZ(32,n.r,n.g,n.b),s.setXYZ(33,n.r,n.g,n.b),s.setXYZ(34,n.r,n.g,n.b),s.setXYZ(35,n.r,n.g,n.b),s.setXYZ(36,n.r,n.g,n.b),s.setXYZ(37,n.r,n.g,n.b),s.setXYZ(38,i.r,i.g,i.b),s.setXYZ(39,i.r,i.g,i.b),s.setXYZ(40,r.r,r.g,r.b),s.setXYZ(41,r.r,r.g,r.b),s.setXYZ(42,r.r,r.g,r.b),s.setXYZ(43,r.r,r.g,r.b),s.setXYZ(44,r.r,r.g,r.b),s.setXYZ(45,r.r,r.g,r.b),s.setXYZ(46,r.r,r.g,r.b),s.setXYZ(47,r.r,r.g,r.b),s.setXYZ(48,r.r,r.g,r.b),s.setXYZ(49,r.r,r.g,r.b),s.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap;Gm.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Xm("c",e,t,Gm,0,0,-1),Xm("t",e,t,Gm,0,0,1),Xm("n1",e,t,Gm,-1,-1,-1),Xm("n2",e,t,Gm,1,-1,-1),Xm("n3",e,t,Gm,-1,1,-1),Xm("n4",e,t,Gm,1,1,-1),Xm("f1",e,t,Gm,-1,-1,1),Xm("f2",e,t,Gm,1,-1,1),Xm("f3",e,t,Gm,-1,1,1),Xm("f4",e,t,Gm,1,1,1),Xm("u1",e,t,Gm,.7,1.1,-1),Xm("u2",e,t,Gm,-.7,1.1,-1),Xm("u3",e,t,Gm,0,2,-1),Xm("cf1",e,t,Gm,-1,0,1),Xm("cf2",e,t,Gm,1,0,1),Xm("cf3",e,t,Gm,0,-1,1),Xm("cf4",e,t,Gm,0,1,1),Xm("cn1",e,t,Gm,-1,0,-1),Xm("cn2",e,t,Gm,1,0,-1),Xm("cn3",e,t,Gm,0,-1,-1),Xm("cn4",e,t,Gm,0,1,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function Xm(t,e,n,i,r,s,a){Hm.set(r,s,a).unproject(i);const o=e[t];if(void 0!==o){const t=n.getAttribute("position");for(let e=0,n=o.length;e<n;e++)t.setXYZ(o[e],Hm.x,Hm.y,Hm.z)}}const jm=new Li;class qm extends Ah{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Es;r.setIndex(new cs(n,1)),r.setAttribute("position",new cs(i,3)),super(r,new fh({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&jm.setFromObject(this.object),jm.isEmpty())return;const e=jm.min,n=jm.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Ym extends Ah{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Es;i.setIndex(new cs(n,1)),i.setAttribute("position",new _s([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new fh({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class Zm extends bh{constructor(t,e=1,n=16776960){const i=n,r=new Es;r.setAttribute("position",new _s([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),r.computeBoundingSphere(),super(r,new fh({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const s=new Es;s.setAttribute("position",new _s([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),s.computeBoundingSphere(),this.add(new Bs(s,new es({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const Jm=new Ci;let Km,$m;class Qm extends Lr{constructor(t=new Ci(0,0,1),e=new Ci(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",void 0===Km&&(Km=new Es,Km.setAttribute("position",new _s([0,0,0,0,1,0],3)),$m=new pu(0,.5,1,5,1),$m.translate(0,-.5,0)),this.position.copy(e),this.line=new bh(Km,new fh({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Bs($m,new es({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,s)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Jm.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Jm,e)}}setLength(t,e=.2*t,n=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class tf extends Ah{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new Es;n.setAttribute("position",new _s(e,3)),n.setAttribute("color",new _s([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));super(n,new fh({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(t,e,n){const i=new Kr,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class ef{constructor(){this.type="ShapePath",this.color=new Kr,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new cu,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(t,e){const n=e.length;let i=!1;for(let r=n-1,s=0;s<n;r=s++){let n=e[r],a=e[s],o=a.x-n.x,l=a.y-n.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(n=e[s],o=-o,a=e[r],l=-l),t.y<n.y||t.y>a.y)continue;if(t.y===n.y){if(t.x===n.x)return!0}else{const e=l*(t.x-n.x)-o*(t.y-n.y);if(0===e)return!0;if(e<0)continue;i=!i}}else{if(t.y!==n.y)continue;if(a.x<=t.x&&t.x<=n.x||n.x<=t.x&&t.x<=a.x)return!0}}return i}const n=Yu.isClockWise,i=this.subPaths;if(0===i.length)return[];let r,s,a;const o=[];if(1===i.length)return s=i[0],a=new Su,a.curves=s.curves,o.push(a),o;let l=!n(i[0].getPoints());l=t?!l:l;const c=[],h=[];let u,d,p=[],m=0;h[m]=void 0,p[m]=[];for(let e=0,a=i.length;e<a;e++)s=i[e],u=s.getPoints(),r=n(u),r=t?!r:r,r?(!l&&h[m]&&m++,h[m]={s:new Su,p:u},h[m].s.curves=s.curves,l&&m++,p[m]=[]):p[m].push({h:s,p:u[0]});if(!h[0])return function(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n],r=new Su;r.curves=i.curves,e.push(r)}return e}(i);if(h.length>1){let t=!1,n=0;for(let t=0,e=h.length;t<e;t++)c[t]=[];for(let i=0,r=h.length;i<r;i++){const r=p[i];for(let s=0;s<r.length;s++){const a=r[s];let o=!0;for(let r=0;r<h.length;r++)e(a.p,h[r].p)&&(i!==r&&n++,o?(o=!1,c[r].push(a)):t=!0);o&&c[i].push(a)}}n>0&&!1===t&&(p=c)}for(let t=0,e=h.length;t<e;t++){a=h[t].s,o.push(a),d=p[t];for(let t=0,e=d.length;t<e;t++)a.holes.push(d[t].h)}return o}}class nf extends Bn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}class rf extends bi{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:t}})),"undefined"!=typeof window&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=t);
return {ACESFilmicToneMapping:et,AddEquation:y,AddOperation:J,AdditiveAnimationBlendMode:ze,AdditiveBlending:g,AgXToneMapping:it,AlphaFormat:Bt,AlwaysCompare:Tn,AlwaysDepth:V,AlwaysStencilFunc:gn,AmbientLight:fp,AnimationAction:rm,AnimationClip:zd,AnimationLoader:Yd,AnimationMixer:am,AnimationObjectGroup:im,AnimationUtils:Ed,ArcCurve:Wh,ArrayCamera:Xl,ArrowHelper:Qm,AttachedBindMode:st,Audio:Hp,AudioAnalyser:Yp,AudioContext:Cp,AudioListener:Vp,AudioLoader:Ip,AxesHelper:tf,BackSide:d,BasicDepthPacking:Ge,BasicShadowMap:o,BatchedMesh:mh,Bone:Fc,BooleanKeyframeTrack:Ld,Box2:ym,Box3:Li,Box3Helper:Ym,BoxGeometry:ks,BoxHelper:qm,BufferAttribute:cs,BufferGeometry:Es,BufferGeometryLoader:Sp,ByteType:At,Cache:Vd,Camera:js,CameraHelper:Wm,CanvasTexture:Vh,CapsuleGeometry:uu,CatmullRomCurve3:Jh,CineonToneMapping:tt,CircleGeometry:du,ClampToEdgeWrapping:mt,Clock:Np,Color:Kr,ColorKeyframeTrack:Ud,ColorManagement:ai,CompressedArrayTexture:zh,CompressedCubeTexture:kh,CompressedTexture:Bh,CompressedTextureLoader:Zd,ConeGeometry:mu,ConstantAlphaFactor:B,ConstantColorFactor:O,Controls:nf,CubeCamera:$s,CubeReflectionMapping:lt,CubeRefractionMapping:ct,CubeTexture:Qs,CubeTextureLoader:Kd,CubeUVReflectionMapping:dt,CubicBezierCurve:tu,CubicBezierCurve3:eu,CubicInterpolant:Rd,CullFaceBack:r,CullFaceFront:s,CullFaceFrontBack:a,CullFaceNone:i,Curve:Hh,CurvePath:lu,CustomBlending:x,CustomToneMapping:nt,CylinderGeometry:pu,Cylindrical:vm,Data3DTexture:Ei,DataArrayTexture:Ti,DataTexture:Bc,DataTextureLoader:$d,DataUtils:as,DecrementStencilOp:sn,DecrementWrapStencilOp:on,DefaultLoadingManager:Gd,DepthFormat:Gt,DepthStencilFormat:Wt,DepthTexture:Ya,DetachedBindMode:at,DirectionalLight:mp,DirectionalLightHelper:Vm,DiscreteInterpolant:Id,DodecahedronGeometry:gu,DoubleSide:p,DstAlphaFactor:P,DstColorFactor:U,DynamicCopyUsage:Ln,DynamicDrawUsage:En,DynamicReadUsage:Cn,EdgesGeometry:Mu,EllipseCurve:Gh,EqualCompare:xn,EqualDepth:W,EqualStencilFunc:un,EquirectangularReflectionMapping:ht,EquirectangularRefractionMapping:ut,Euler:fr,EventDispatcher:Bn,ExtrudeGeometry:Ku,FileLoader:qd,Float16BufferAttribute:vs,Float32BufferAttribute:_s,FloatType:Lt,Fog:ic,FogExp2:nc,FramebufferTexture:Fh,FrontSide:u,Frustum:oa,GLBufferAttribute:um,GLSL1:Dn,GLSL3:Nn,GreaterCompare:Mn,GreaterDepth:j,GreaterEqualCompare:bn,GreaterEqualDepth:X,GreaterEqualStencilFunc:fn,GreaterStencilFunc:pn,GridHelper:Om,Group:jl,HalfFloatType:Ut,HemisphereLight:ep,HemisphereLightHelper:Nm,IcosahedronGeometry:Qu,ImageBitmapLoader:Ap,ImageLoader:Jd,ImageUtils:fi,IncrementStencilOp:rn,IncrementWrapStencilOp:an,InstancedBufferAttribute:Hc,InstancedBufferGeometry:Mp,InstancedInterleavedBuffer:hm,InstancedMesh:Jc,Int16BufferAttribute:ps,Int32BufferAttribute:fs,Int8BufferAttribute:hs,IntType:It,InterleavedBuffer:sc,InterleavedBufferAttribute:oc,Interpolant:Ad,InterpolateDiscrete:Le,InterpolateLinear:Ue,InterpolateSmooth:De,InvertStencilOp:ln,KeepStencilOp:en,KeyframeTrack:Pd,LOD:Ec,LatheGeometry:hu,Layers:gr,LessCompare:_n,LessDepth:H,LessEqualCompare:yn,LessEqualDepth:G,LessEqualStencilFunc:dn,LessStencilFunc:hn,Light:tp,LightProbe:_p,Line:bh,Line3:bm,LineBasicMaterial:fh,LineCurve:nu,LineCurve3:iu,LineDashedMaterial:yd,LineLoop:Rh,LineSegments:Ah,LinearFilter:Mt,LinearInterpolant:Cd,LinearMipMapLinearFilter:wt,LinearMipMapNearestFilter:bt,LinearMipmapLinearFilter:Tt,LinearMipmapNearestFilter:St,LinearSRGBColorSpace:Ke,LinearToneMapping:$,LinearTransfer:$e,Loader:Wd,LoaderUtils:yp,LoadingManager:Hd,LoopOnce:Ce,LoopPingPong:Pe,LoopRepeat:Ie,LuminanceAlphaFormat:Ht,LuminanceFormat:Vt,MOUSE:e,Material:ts,MaterialLoader:xp,MathUtils:Zn,Matrix2:_m,Matrix3:Kn,Matrix4:sr,MaxEquation:T,Mesh:Bs,MeshBasicMaterial:es,MeshDepthMaterial:Ol,MeshDistanceMaterial:Fl,MeshLambertMaterial:_d,MeshMatcapMaterial:xd,MeshNormalMaterial:vd,MeshPhongMaterial:fd,MeshPhysicalMaterial:md,MeshStandardMaterial:pd,MeshToonMaterial:gd,MinEquation:b,MirroredRepeatWrapping:ft,MixOperation:Z,MultiplyBlending:_,MultiplyOperation:Y,NearestFilter:gt,NearestMipMapLinearFilter:yt,NearestMipMapNearestFilter:_t,NearestMipmapLinearFilter:xt,NearestMipmapNearestFilter:vt,NeutralToneMapping:rt,NeverCompare:vn,NeverDepth:k,NeverStencilFunc:cn,NoBlending:m,NoColorSpace:Ze,NoToneMapping:K,NormalAnimationBlendMode:Be,NormalBlending:f,NotEqualCompare:Sn,NotEqualDepth:q,NotEqualStencilFunc:mn,NumberKeyframeTrack:Dd,Object3D:Lr,ObjectLoader:bp,ObjectSpaceNormalMap:Ye,OctahedronGeometry:td,OneFactor:E,OneMinusConstantAlphaFactor:z,OneMinusConstantColorFactor:F,OneMinusDstAlphaFactor:L,OneMinusDstColorFactor:D,OneMinusSrcAlphaFactor:I,OneMinusSrcColorFactor:R,OrthographicCamera:ba,PCFShadowMap:l,PCFSoftShadowMap:c,PMREMGenerator:Na,Path:cu,PerspectiveCamera:Js,Plane:ra,PlaneGeometry:ha,PlaneHelper:Zm,PointLight:dp,PointLightHelper:Pm,Points:Dh,PointsMaterial:Ch,PolarGridHelper:Fm,PolyhedronGeometry:fu,PositionalAudio:qp,PropertyBinding:nm,PropertyMixer:Zp,QuadraticBezierCurve:ru,QuadraticBezierCurve3:su,Quaternion:Ri,QuaternionKeyframeTrack:Od,QuaternionLinearInterpolant:Nd,RED_GREEN_RGTC2_Format:Ae,RED_RGTC1_Format:we,REVISION:t,RGBADepthPacking:We,RGBAFormat:kt,RGBAIntegerFormat:Jt,RGBA_ASTC_10x10_Format:xe,RGBA_ASTC_10x5_Format:ge,RGBA_ASTC_10x6_Format:ve,RGBA_ASTC_10x8_Format:_e,RGBA_ASTC_12x10_Format:ye,RGBA_ASTC_12x12_Format:Me,RGBA_ASTC_4x4_Format:le,RGBA_ASTC_5x4_Format:ce,RGBA_ASTC_5x5_Format:he,RGBA_ASTC_6x5_Format:ue,RGBA_ASTC_6x6_Format:de,RGBA_ASTC_8x5_Format:pe,RGBA_ASTC_8x6_Format:me,RGBA_ASTC_8x8_Format:fe,RGBA_BPTC_Format:Se,RGBA_ETC2_EAC_Format:oe,RGBA_PVRTC_2BPPV1_Format:re,RGBA_PVRTC_4BPPV1_Format:ie,RGBA_S3TC_DXT1_Format:$t,RGBA_S3TC_DXT3_Format:Qt,RGBA_S3TC_DXT5_Format:te,RGBDepthPacking:Xe,RGBFormat:zt,RGBIntegerFormat:Zt,RGB_BPTC_SIGNED_Format:be,RGB_BPTC_UNSIGNED_Format:Te,RGB_ETC1_Format:se,RGB_ETC2_Format:ae,RGB_PVRTC_2BPPV1_Format:ne,RGB_PVRTC_4BPPV1_Format:ee,RGB_S3TC_DXT1_Format:Kt,RGDepthPacking:je,RGFormat:qt,RGIntegerFormat:Yt,RawShaderMaterial:dd,Ray:rr,Raycaster:pm,RectAreaLight:gp,RedFormat:Xt,RedIntegerFormat:jt,ReinhardToneMapping:Q,RenderTarget:Si,RepeatWrapping:pt,ReplaceStencilOp:nn,ReverseSubtractEquation:S,RingGeometry:ed,SIGNED_RED_GREEN_RGTC2_Format:Re,SIGNED_RED_RGTC1_Format:Ee,SRGBColorSpace:Je,SRGBTransfer:Qe,Scene:rc,ShaderChunk:ua,ShaderLib:pa,ShaderMaterial:Xs,ShadowMaterial:ud,Shape:Su,ShapeGeometry:nd,ShapePath:ef,ShapeUtils:Yu,ShortType:Rt,Skeleton:Vc,SkeletonHelper:Cm,SkinnedMesh:Oc,Source:vi,Sphere:Ji,SphereGeometry:id,Spherical:gm,SphericalHarmonics3:vp,SplineCurve:au,SpotLight:op,SpotLightHelper:wm,Sprite:Sc,SpriteMaterial:lc,SrcAlphaFactor:C,SrcAlphaSaturateFactor:N,SrcColorFactor:A,StaticCopyUsage:Pn,StaticDrawUsage:wn,StaticReadUsage:Rn,StereoCamera:Dp,StreamCopyUsage:Un,StreamDrawUsage:An,StreamReadUsage:In,StringKeyframeTrack:Fd,SubtractEquation:M,SubtractiveBlending:v,TOUCH:n,TangentSpaceNormalMap:qe,TetrahedronGeometry:rd,Texture:yi,TextureLoader:Qd,TextureUtils:Hl,TorusGeometry:sd,TorusKnotGeometry:ad,Triangle:jr,TriangleFanDrawMode:He,TriangleStripDrawMode:Ve,TrianglesDrawMode:ke,TubeGeometry:od,UVMapping:ot,Uint16BufferAttribute:ms,Uint32BufferAttribute:gs,Uint8BufferAttribute:us,Uint8ClampedBufferAttribute:ds,Uniform:om,UniformsGroup:cm,UniformsLib:da,UniformsUtils:Ws,UnsignedByteType:Et,UnsignedInt248Type:Ot,UnsignedInt5999Type:Ft,UnsignedIntType:Pt,UnsignedShort4444Type:Dt,UnsignedShort5551Type:Nt,UnsignedShortType:Ct,VSMShadowMap:h,Vector2:Jn,Vector3:Ci,Vector4:Mi,VectorKeyframeTrack:Bd,VideoTexture:Oh,WebGL3DRenderTarget:Ai,WebGLArrayRenderTarget:wi,WebGLCoordinateSystem:On,WebGLCubeRenderTarget:ta,WebGLMultipleRenderTargets:rf,WebGLRenderTarget:bi,WebGLRenderer:ec,WebGLUtils:Wl,WebGPUCoordinateSystem:Fn,WireframeGeometry:ld,WrapAroundEnding:Fe,ZeroCurvatureEnding:Ne,ZeroFactor:w,ZeroSlopeEnding:Oe,ZeroStencilOp:tn,createCanvasElement:ii};
})();
const __earModule1=(()=>{
const T=__earModule0;
const {sin,cos,PI,hypot,min,max,exp}=Math, tau=2*PI;
const limit=(x,lo=0,hi=1)=>max(lo,min(x,hi));
const easing=t=>limit(t)**2*(3-2*limit(t));
const HALF=200, STEP=213, END=895;
const zones=['入口','中段','深处'];
const profiles=[
 // semi axes, rotation, lateral bend and phase
 [99,94,.16,22,.52],[85,106,-.48,32,1.17],[91,87,.14,20,1.89],[80,101,.39,35,-.59]
];
function axis(c,s){
 const [,,,bend,k]=profiles[c-1];
 return new T.Vector3(bend*sin(s*.0092+k)+6.5*sin(.017*s+.3*k),
  (.47*bend+3)*cos(s*.012+k*1.51)+5*sin(s*.027+k),-s);
}
// A single surface, parameterized by axial depth and angle. The same function
// locates the roots of hairs, wall shadows, and the contact patch of a piece.
function wall(c,s,a){
 const [w,h,roll,,k]=profiles[c-1],t=s*.01;
 const angle=roll+.17*cos(t*1.42+k);
 const u=a-angle,ca=cos(angle),sa=sin(angle);
 const fold=sin(2.4*t+1.18*cos(a*2+1.55*t)+1.8*sin(a-.77*t)+k);
 const dimple=sin(4.9*t+.91*sin(3*a+2*t)+cos(2*a+k));
 const arch=cos(a*3+.91*sin(t*2.8)+k+1.06*t);
 let r=1+.059*arch+.04*sin(2*a-2.24*t+k)+.032*sin(a*5-t*1.23)+
  .056*fold+.018*dimple+.013*cos(8*a+2.6*t+sin(a*4-1.4*t))+.012*sin(12.6*t+cos(5*a-t)*1.54);
 if(c===3)r+=.032*sin(4*a-3*t+k)+.014*sin(6*a+t*6);
 if(c===4)r-=.082*cos(2.9*t+k);
 r*=1+.16*(1-easing((s-6)/85))-.048*easing((s-145)/580);
 r*=Math.sqrt(1-limit((s-END+92)/92)**2);
 const x=w*r*cos(u),y=h*r*sin(u);
 return axis(c,s).add(new T.Vector3(ca*x-sa*y,sa*x+ca*y,0));
}
function moveCamera(cam,c,s,dx=0,dy=0,focus=0,shiftX=0,shiftY=0){
 const from=axis(c,s),to=axis(c,s+187);
 // Translate the entrance pupil as well as rotating it. A side look reveals
 // the far side of bends and moves near and far debris by different amounts.
 from.x+=dx*29+shiftX;from.y-=dy*26+shiftY;
 to.x+=shiftX-dx*19;to.y+=dy*17-shiftY;
 cam.position.copy(from);cam.lookAt(to);
 cam.fov=68-focus*4.6;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
}
const camera=()=>new T.PerspectiveCamera(68,1,3,1400);
function atScreen(cam,x,y,d){
 const q=d/(cam.projectionMatrix.elements[5]*HALF);
 return new T.Vector3(x*q,-y*q,-d).applyMatrix4(cam.matrixWorld);
}

function wallGap(c,point){
 const s=-point.z,mid=axis(c,s),v=point.clone().sub(mid);
 const [w,h,roll,,k]=profiles[c-1],tilt=roll+.17*cos(s*.0142+k);
 const a=Math.atan2(v.y,v.x)-tilt;
 const param=tilt+Math.atan2(sin(a)/h,cos(a)/w);
 return wall(c,s,param).distanceTo(mid)-v.length();
}

return {END,HALF,STEP,atScreen,axis,camera,easing,limit,moveCamera,wall,wallGap,zones};
})();
const __earModule2=(()=>{
const T=__earModule0;

const {sin,cos,sqrt,PI,exp,max,min,pow}=Math, TAU=PI*2;
const clamp=t=>max(0,min(1,t)), bell=(t,w)=>exp(-t*t/(w*w));
function palette(stops,t) {
 let i=1;while(i<stops.length-1&&t>stops[i][0])++i;
 const a=stops[i-1],b=stops[i],f=clamp((t-a[0])/(b[0]-a[0]));
 return [a[1]+f*(b[1]-a[1]),a[2]+f*(b[2]-a[2]),a[3]+f*(b[3]-a[3])];
}
const silver=[[-1,96,82,126],[-.91,194,177,205],[-.78,245,227,216],[-.60,148,133,160],[-.36,80,81,122],[-.17,117,132,159],[.02,192,205,218],[.27,225,233,244],[.53,255,255,255],[.63,244,255,255],[.77,181,195,220],[.89,149,164,204],[1,249,255,255]];
const lilac=[[-1,118,82,177],[-.84,139,96,205],[-.62,127,82,193],[-.36,156,116,222],[.04,180,143,242],[.46,208,180,255],[.68,230,209,255],[.87,200,170,253],[1,239,226,255]];
const mint=[[-1,51,133,157],[-.82,72,169,174],[-.54,43,164,168],[-.21,80,192,187],[.34,119,226,207],[.64,204,255,240],[.84,138,234,223],[1,223,255,247]];
const peach=[[-1,186,88,113],[-.79,228,120,146],[-.46,231,105,131],[.07,251,143,160],[.42,255,172,187],[.66,255,223,224],[.81,255,179,186],[1,255,234,214]];
const milk=[[-1,134,123,161],[-.85,220,207,233],[-.44,197,190,222],[.12,244,246,255],[.68,255,255,255],[1,204,217,245]];
const gold=[[-1,176,84,42],[-.87,255,209,110],[-.58,199,106,40],[-.31,216,138,51],[.13,255,206,112],[.47,255,252,196],[.72,255,184,54],[1,255,250,167]];
const metal=(c,t,brightness)=>palette(c,t).map(x=>x*brightness);
const toLinear=new Float32Array(Array.from({length:256},(_,i)=>T.ColorManagement.toWorkingColorSpace(new T.Color(i/255,i/255,i/255),T.SRGBColorSpace).r));
function coloredMesh(p,idx,colors){
 const geo=new T.BufferGeometry(), rgb=new Uint8ClampedArray(colors);
 geo.userData.rgb=rgb;
 geo.setIndex(idx);
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(Float32Array.from(rgb,x=>toLinear[x]),3));
 geo.computeVertexNormals();
 return new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
}
function connect(indices,a,b,c,d){indices.push(a,b,c,b,d,c)}
// Lathed segments with a bent centerline and a continuous softbox reflection.
function lathe(group,profiles,shade=silver,n=60,finish=null){
 let p=[],idx=[],col=[];
 for(let i=0;i<profiles.length;i++){
  const [x,r,y=0,z=0,depth=1,shadeBias=1]=profiles[i];
  let left=profiles[max(0,i-1)],right=profiles[min(profiles.length-1,i+1)];
  let slope=Math.atan2(right[1]-left[1],right[0]-left[0]);
  for(let j=0;j<n;j++){
   let a=TAU*j/n,v=cos(a),h=sin(a);
   p.push(x,y+v*r,z+h*r*depth);
   let tint=v*.96+sin(slope)*.14+sin(x*.013)*.035;
   let value=(1+sin(slope)*.13-.14*(1-cos(slope)))*shadeBias;
   let c=metal(shade,tint,value);
   if(finish)c=finish(c,x,v,h,slope);
   col.push(...c);
   let a0=(i-1)*n+j,a1=(i-1)*n+(j+1)%n;
   if(i)connect(idx,a0,a1,a0+n,a1+n);
  }
 }
 const m=coloredMesh(p,idx,col);group.add(m);return m;
}
function handle(g,start,r,mat,end,offset=0){
 let px=[[start-5,r*.68],[start-4,r*.82],[start-2,r*.96],[start,r],[start+4,r],[start+10,r],[start+15,r]];
 for(let i=0;i<10;i++){
  const x=start+20+i*13;
  px.push([x,r],[x+2,r-.65],[x+3.8,r-1.75],[x+5,r-1.85],[x+7,r-.8],[x+9,r]);
 }
 px.push([start+160,r],[start+180,r],[start+204,r],[start+220,r],[end-37,r],[end-19,r*.92],[end-7,r*.7],[end,r*.35],[end+1,.01]);
 lathe(g,px.map(([x,w])=>[x,w,offset]),mat,52,(c,x,v,h,slope)=>{
  let shine=bell(v-.54,.08)*.54*clamp((x-start)/12)*clamp((end-x)/16);
  return c.map(y=>y+(255-y)*shine);
 });
 const band=(x,m)=>lathe(g,[[x,r*.94,offset],[x+1,r+.45,offset],[x+3,r+1,offset],[x+7,r+1,offset],[x+8,r+.3,offset],[x+9,r*.97,offset]],m);
 band(start+1,silver);band(start+171,silver);
}
function arm(side){
 const g=new T.Group();
 // Hinge at the far end. Each prong rotates separately around the pivot.
 const row=[[0,.2,19],[1,3,19],[4,5,19.5],[11,6,21],[22,6,24],[36,6.5,27],[55,7,29.6],[77,8,31],[106,10.5,32],[145,12,32],[185,13,31],[228,13,30],[320,14,25],[446,15,20],[570,16,16],[653,15,15],[672,13,13],[684,6,6],[686,.5,1]];
 lathe(g,row.map(([x,r,y])=>[x,r,y*side,0,1.1]),silver,64,(c,x,v,h)=>{
  let shade=1-(side*v<0?.11:0)*clamp((x-100)/140);
  return c.map(y=>y*shade);
 });
 const pad=new T.Group();
 handle(pad,208,17.8,lilac,634);
 pad.position.set(0,side*42,4);pad.rotation.z=-side*.041;g.add(pad);
 return g;
}
function buildTool(index,pro=false){
 let g=new T.Group();
 if(!index){
  const a=arm(1),b=arm(-1);g.add(a,b);
  if(pro){
   const mid=arm(1);mid.rotation.x=1.57;g.add(mid);
   lathe(g,[[93,16],[99,19],[115,18],[119,15]],gold);
  }
  g.userData.close=u=>{for(let [m,k] of [[a,1],[b,-1]]){
   const theta=k*u*.023;m.rotation.z=theta;m.position.y=-k*u*14.7;
  }};
 }else if(index===1){
  lathe(g,[[42,2,0,-6],[51,7,0,-5],[55,8,0,-2],[63,8],[92,7],[167,8],[196,13],[206,18],[216,18],[224,0]],silver);
  // A recessed polished bowl, made from concentric elliptical sections.
  const p=[],col=[],idx=[],rings=[[.001,-6],[.2,-6],[.48,-4],[.72,-1],[.86,3],[.95,7],[1,8],[1.02,6],[1,2],[.9,-6],[.6,-11],[.001,-14]];
  let n=90;
  for(let i=0;i<rings.length;i++){
   const [r,z]=rings[i];
   for(let j=0;j<n;j++){
    let a=TAU*j/n,u=r*cos(a),v=r*sin(a);
    p.push(21+34*u,23*v*(1-u*.27),z+10);
    col.push(...metal(silver,i<6?(-.17-v*.84+u*.34):(v*.64-u*.38+.37),i===5||i===6?1.25:.96));
    const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n;
    if(i)connect(idx,k,l,k+n,l+n);
   }
  }
  if(pro){
   const ring=new T.TorusGeometry(29,5,14,70),colors=[];
   for(let i=0;i<ring.attributes.position.count;i++)colors.push(...palette(gold,ring.attributes.normal.getY(i)));
   const rim=coloredMesh(ring.attributes.position.array,Array.from(ring.index.array),colors);
   rim.position.set(14,0,3);rim.scale.x=1.22;g.add(rim);ring.dispose();
   lathe(g,[[70,8],[74,12],[87,12],[91,8]],gold);
  }else g.add(coloredMesh(p,idx,col));
  handle(g,213,25,pro?lilac:mint,647);
 }else{
  lathe(g,[[0,12],[1,15],[6,16],[14,16],[19,13],[67,14],[110,16],[119,20],[133,24],[144,25],[149,28],[155,30],[168,30]],milk);
  lathe(g,[[12,15],[14,17],[18,17],[20,15]],peach);
  lathe(g,[[112,19],[117,23],[121,24],[126,24],[130,23]],silver);
  lathe(g,[[160,28],[165,32],[174,37],[188,38],[202,36],[214,31]],milk);
  if(pro)lathe(g,[[-9,18],[-9,25],[-3,26],[16,20],[30,18],[34,14]],mint);
  handle(g,206,34,pro?mint:peach,602);
 }
 return g;
}
function seedRandom(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
// Closed 3-D surfaces. Noise is evaluated in object space to keep all seams welded.
function nugget(seed,type,detail=1){
 let rand=seedRandom(seed),p=[],idx=[],col=[],n=detail?86:32,m=detail?49:18;
 let phase=Array.from({length:20},()=>rand()*TAU), hue=type%3;
 const b=phase;
 function surface(u,v,w){
  let a=sin(u*4.8+b[2])*sin(v*5.2+b[4])*cos(w*4.8+b[8]);
  let r=1+.105*a+.12*sin(3.4*u-3.1*v+b[0])*cos(w*4.5+b[1])+.076*sin(6*u+2*v+b[9])*sin(3*w+v*5+b[6]);
  r+=.035*sin(u*9+v*6+b[1])*cos(v*7+w*8+b[3])+.014*cos(w*13+u*14+b[15])*sin(10*v+u*8);
  if(hue===1)r+=.07*a-.12*u*v;
  if(hue===2)r+=.09*sin(3*v+u*2)*w;
  return [u*r,v*r,w*r*(hue===1?.54:.78)];
 }
 for(let i=0;i<=m;i++)for(let j=0;j<n;j++){
  let a=TAU*j/n,lat=PI*i/m;
  let [x,y,z]=surface(cos(a)*sin(lat),sin(a)*sin(lat),cos(lat));
  p.push(x,y,z);
  const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n;
  if(i)connect(idx,k,k+n,l,l+n);
 }
 const shape=new T.BufferGeometry();shape.setAttribute('position',new T.Float32BufferAttribute(p,3));shape.setIndex(idx);shape.computeVertexNormals();
 const normals=shape.getAttribute('normal');
 const colors=[
 [[0,120,48,16],[.2,175,75,18],[.46,232,125,22],[.73,255,169,38],[1,255,216,95]],
 [[0,100,35,18],[.2,146,56,17],[.46,179,69,13],[.73,213,98,17],[1,255,160,33]],
 [[0,141,53,12],[.2,189,92,16],[.46,241,147,18],[.73,255,197,45],[1,255,231,118]]
 ][hue];
 for(let i=0;i<p.length;i+=3){
  let [x,y,z]=p.slice(i,i+3),nx=normals.getX(i/3),ny=normals.getY(i/3),nz=normals.getZ(i/3);
  if(i<n*3){nx=ny=0;nz=1}
  let key=clamp(-.44*nx+.57*ny+.63*nz);
  let lum=.07+.52*key+.15*nz+.13*y-.05*x+.15;
  lum+=.047*sin(19*x-6*y+z*5)*cos(22*y+x*7)+.035*sin(29*x+24*y+37*z);
  let c=palette(colors,lum);
  let spec=pow(clamp(-.36*nx+.49*ny+.793*nz),42)*.97+pow(clamp(.68*nx+.31*ny+.664*nz),50)*.28;
  let rim=pow(clamp(.76*nx-.52*ny+.39*nz),5)*.62;
  for(let j=0;j<3;j++){
   c[j]=c[j]*(1-rim)+[255,163,24][j]*rim;
   c[j]+=([255,248,183][j]-c[j])*spec;
  }
  col.push(...c);
 }
 shape.dispose();return coloredMesh(p,idx,col);
}
function surfaceMesh(image,depth,[x,y,w,h],slices=140){
 const cols=slices,rows=Math.round(h/w*slices);
 const sheet=new T.PlaneGeometry(w,h,cols,rows);
 const tex=new T.Texture(image);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 let pos=sheet.attributes.position;
 if(depth){
  const canvas=document.createElement('canvas');canvas.width=cols+1;canvas.height=rows+1;
  const ctx=canvas.getContext('2d');ctx.drawImage(depth,0,0,cols+1,rows+1);
  let pixels=ctx.getImageData(0,0,cols+1,rows+1).data;
  for(let i=0;i<pos.count;i++)pos.setZ(i,pixels[i*4]);
  sheet.computeVertexNormals();
 }
 const mesh=new T.Mesh(sheet,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
 mesh.position.set(x+w/2,-y-h/2,0);mesh.userData.rect=[w,h];return mesh;
}

// Tapered strand drawn between the pulled mass and its last contact point.
function buildStrand(){
 const g=new T.Group();
 const amber=[[-1,131,51,13],[-.62,175,73,6],[-.26,220,109,8],[.18,243,143,14],[.53,255,199,61],[.67,255,219,98],[1,239,155,17]];
 let rows=[];
 for(let i=0;i<=36;i++){
  let t=i/36;
  rows.push([t*100,(.75+8*pow(2*t-1,4)+3*pow(t,6))*clamp(1-(1-t)**114-t**114),-1.7*sin(t*PI)]);
 }
 lathe(g,rows,amber,16);
 return g;
}

return {buildStrand,buildTool,coloredMesh,nugget,palette,surfaceMesh};
})();
const __earModule3=(()=>{
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}

return {random};
})();
const __earModule4=(()=>{
const T=__earModule0;
const {axis,wall,limit:clamp,wallGap}=__earModule1;
const {coloredMesh,palette}=__earModule2;
const {random}=__earModule3;

const {sin,cos,PI,hypot,max,min,abs,sqrt,exp}=Math;
const V=T.Vector3,TAU=2*PI;
const CANAL=3;
const labels={plug:'硬块',amber:'黏块',flake:'薄片',grit:'碎屑'};
const swatch={
 plug:[[0,61,28,18],[.25,112,53,24],[.51,156,79,34],[.8,197,119,57],[1,238,174,95]],
 amber:[[0,116,49,12],[.3,175,81,13],[.62,229,123,18],[.84,250,177,50],[1,255,221,139]],
 flake:[[0,129,80,37],[.32,190,135,73],[.6,231,185,119],[.84,251,216,164],[1,255,240,198]]
};
// In the unwrapped wall coordinates a slope changes the footprint and an
// irregular lip curls up. Only altitude follows the inward ray of the canal.
function footprint(p,a,s){
 const x=(a-p.a)*p.r, y=s-p.s, c=cos(p.tilt),d=sin(p.tilt);
 const u=(x*c+y*d)/p.rx,v=(y*c-x*d)/p.ry;
 const k=p.phase,angle=Math.atan2(v,u),flake=p.kind==='flake';
 const margin=1+(flake?.115:.072)*sin(3*angle+k)+.062*cos(5*angle-k)+.044*sin(8*angle+k)+
  (flake?.047*cos(15*angle+k):.019*cos(13*angle));
 const t=hypot(u*(1+.13*v*sin(k)),v+.11*u*u*cos(k)+.065*sin(4*u+k))/margin;
 return {u,v,t};
}
function point(p,i,height=p.h[i]){
 const b=p.table[i];return b.base.clone().addScaledVector(b.dir,b.gap+height);
}
function deposit(id,kind,degrees,s,rx,ry,thickness,tilt,phase,prev){
 const a=degrees*PI/180,root=wall(CANAL,s,a),r=root.distanceTo(axis(CANAL,s));
 const center=root.clone().lerp(axis(CANAL,s),thickness*.53/r);
 const p={id,kind,a,s,rx,ry,root,r,tilt,phase,center,remaining:1,lift:0,loose:0,gone:false};
 const tangent=axis(CANAL,s).sub(root).normalize();
 const hard=kind==='plug',flake=kind==='flake',n=p.n=hard?101:flake?49:69;
 p.table=[];p.h=new Float32Array(n*n);p.mass=0;
 const extX=1.35*hypot(rx*cos(tilt),ry*sin(tilt)),extY=1.35*hypot(ry*cos(tilt),rx*sin(tilt));
 p.cell=4*extX*extY/(n-1)**2;
 const steps=[];
 for(let j=0;j<n;j++){
  const axial=s+extY*(j*2/(n-1)-1),mid=axis(CANAL,axial);
  for(let i=0;i<n;i++){
   const angle=a+extX*(i*2/(n-1)-1)/r;
   const base=wall(CANAL,axial,angle),dir=mid.clone().sub(base);
   const width=dir.length();dir.normalize();
   // A compact piece bulges over its narrow footprint, with near-parallel
   // strata. A liquid film follows the wall more closely.
   if(!flake){
    dir.lerp(tangent,hard?.83:.54).normalize();
    dir.z=hard?.27:.13;
    dir.normalize();
   }
   const {u,v,t}=footprint(p,angle,axial);
   const k=phase,b=sin(5*u+k)*cos(6*v-k),f=cos(10*u+7*v+k)*sin(8*v-5*u);
   const grain=sin(23*u+13*v+k)*sin(18*v+2*cos(5*u)+k)*.6+.4*cos(41*v+13*u+k);
   const curl=clamp((-v+.18-.16*u)*1.22);
   // A dry lip can lift at its shallow end, its rear stays attached.
   const rim=clamp((t-.39)/.61);
   const gap=flake?.36+curl**2*(9+9*(u+.3)**2)+1.6*(1+b)*curl:
     .24+thickness*(hard?.34:.29)*(1-sqrt(1-rim*rim));
   const index=p.table.length;
   p.table.push({base,dir,gap,u,v,t,grain,angle,axial});
   if(t>=1||!i||!j||i===n-1||j===n-1)continue;
   let edge=1-t;
   for(const q of prev){
    const dist=footprint(q,angle,axial).t;
    edge=min(edge,(dist-1.016)*min(q.rx,q.ry)/min(rx,ry));
   }
   if(edge<=0)continue;
   const dome=(hard?.33:.28)+.67*sqrt(max(0,1-t*t));
   const ribs=cos(10*v+2*sin(7*u)+k);
   const cracks=abs(sin(6*u-3*v+2*b+.25*f))**.38;
   const broad=hard?.91+.073*ribs+.12*b+.067*f+.022*grain+.14*(cracks-.65):
      .96+.097*b+.047*f+.012*grain;
   const h=flake?thickness*(.7+.18*b+.1*ribs+.06*grain)*sqrt(clamp(edge/.09)):
     (thickness*dome*broad-gap)*sqrt(clamp(edge/.06));
   p.h[index]=min(max(.35,h),width*.76-gap);
   p.mass+=p.h[index];steps.push(index);
  }
 }
 p.indices=steps;p.start=p.mass;p.original=p.h.slice();
 p.worth=hard?36:flake?10:17;
 return p;
}
// One deposit straddles the lower fold. Its curling edges, nearby scales and
// smaller deposit in the next bend share this slope. The top stays open.
function layout(round=0){
 const rand=random(71861+round*82619);
 const side=round%2?-1:1,offset=round?rand()*10-5:0;
 const list=[];
 const add=(kind,a,s,x,y,h,tilt)=>{
  const mult=round?.93+.135*rand():1;
  const angle=270+(a-270)*side+offset;
  const p=deposit(list.length,kind,angle,s+(round?rand()*10-5:0),x*mult,y*mult,h*mult,tilt*side,rand()*TAU,list);
  if(p.mass>1)list.push(p);
 };
 add('plug',230,216,53,53,58,-.36);
 add('amber',283,202,34,42,24,.32);
 add('flake',176,192,33,46,5.6,-.43);
 add('flake',310,259,27,49,4.5,.39);
 add('amber',253,332,40,39,31,-.32);
 add('flake',195,307,19,28,4,.64);
 const grains=[];
 // Loose granules collect in low grooves bordering the larger deposits.
 for(let j=0;j<950&&grains.length<46;j++){
  const a=(270+side*((rand()<.52?34:8)+16*(rand()+rand()-1))+offset)*PI/180;
  const s=178+rand()*109;
  const rad=1.45+rand()**1.45*3.65;
  if(list.some(p=>footprint(p,a,s).t<1+.77*rad/min(p.rx,p.ry)))continue;
  const site=wall(CANAL,s,a),base=site.clone().lerp(axis(CANAL,s),.82*rad/site.distanceTo(axis(CANAL,s)));
  if(grains.some(q=>q.pos.distanceTo(base)<(rad+q.rad)*.94))continue;
  grains.push({pos:base,rad,angle:rand()*TAU,tone:rand(),s,gone:false});
 }
 return {list,grains};
}
const white=new V(-.32,.52,.79).normalize(),half=new V(-.16,.28,.95).normalize();
// Join the exposed layer to its own underside. The same code forms the
// curved fragment carried out on the spoon from the difference in depths.
function body(p,upper=p.h,lower=null){
 const {n}=p,visible=new Uint8Array(n*n),idx=[],used=new Set();
 const H=i=>upper[i]-(lower?lower[i]:0);
 for(const i of p.indices)if(H(i)>.001)visible[i]=1;
 const N=n*n;
 function tri(a,b,c){
  if(!visible[a]&&!visible[b]&&!visible[c])return;
  idx.push(a,b,c,N+c,N+b,N+a);
  used.add(a);used.add(b);used.add(c);
 }
 for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){
  const a=y*n+x;tri(a,a+1,a+n);tri(a+n,a+1,a+n+1);
 }
 const ids=[...used],map=new Uint32Array(N);
 let xyz=[],rgb=[],data=[];
 for(let i=0;i<ids.length;i++)map[ids[i]]=i;
 const indices=idx.map(i=>i<N?map[i]:ids.length+map[i-N]);
 const vec=new V(),sum=new V();
 for(const i of ids){
  const b=p.table[i],a=point(p,i,upper[i]),back=point(p,i,lower?lower[i]:0);
  if(!visible[i]){
   // Interpolate the lip between adjacent samples to soften the outline.
   vec.set(0,0,0);let cnt=0;
   for(const j of [i-1,i+1,i+n,i-n])if(visible[j]){
    vec.add(point(p,j,lower?lower[j]:0));cnt++;
   }
   if(cnt)a.lerp(vec.multiplyScalar(1/cnt),.6);
   back.copy(a);
  }
  data.push({a,back,b,i});sum.add(a);
 }
 const mid=sum.multiplyScalar(1/max(1,ids.length));
 for(const rear of [false,true])for(const d of data){
  const q=rear?d.back:d.a;
  xyz.push(q.x-mid.x,q.y-mid.y,q.z-mid.z);
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geom.setIndex(indices);geom.computeVertexNormals();
 const normals=geom.attributes.normal,normal=new V();
 for(const rear of [false,true])for(let j=0;j<ids.length;j++){
  const {b,i}=data[j],{grain,v,u,t}=b;
  normal.fromBufferAttribute(normals,(rear?ids.length:0)+j);
  if(normal.dot(b.dir)<0)normal.negate();
  const lit=clamp(normal.dot(white)),spec=clamp(normal.dot(half));
  const exposed=clamp(1-upper[i]/max(.1,p.original[i]));
  const curl=clamp(-v+.2);
  const mottled=sin(18*u+11*v+.4*grain)*sin(10*u-13*v+p.phase);
  let val=.17+.5*lit+.16*(1-t)+.113*grain+.05*sin(15*v+5*u+p.phase)+.075*mottled;
  if(p.kind==='flake')val+=.20*curl+.08*cos(u*19+3*v)+.15*clamp((t-.79)*7);
  if(p.kind==='plug')val+=.092*cos(26*v+4*sin(7*u))+.22*exposed-.067+.058*sin(47*v+29*u);
  if(p.kind==='amber')val+=.07*sin(17*u+3*sin(9*v))-.065;
  if(!visible[i])val*=.69;
  if(rear)val=.24+.16*lit+.05*grain;
  const shine=rear?0:p.kind==='amber'?.85*spec**48+.25*spec**10:p.kind==='plug'?.33*spec**28:.16*spec**9;
  const tones=palette(swatch[p.kind],clamp(val));
  rgb.push(...tones.map((v,k)=>v+clamp(shine)*(255-k*7-v)));
 }
 geom.dispose();
 const mesh=coloredMesh(xyz,indices,rgb);
 mesh.position.copy(mid);mesh.userData.cells=ids;mesh.geometry.computeBoundingSphere();
 return mesh;
}
function pebble(q){
 const g=new T.IcosahedronGeometry(q.rad,0),pts=g.attributes.position.array,clr=[],index=[];
 for(let j=0;j<pts.length;j+=3){
  const x=pts[j],y=pts[j+1],z=pts[j+2];
  pts[j]=x*(1+.18*y/q.rad);pts[j+1]=y*(.56+q.tone*.38);pts[j+2]=z*.85;
  const v=clamp(.47+.11*q.tone+(.51*z+.24*y-.22*x)/q.rad);
  clr.push(...palette(swatch.amber,v));index.push(j/3);
 }
 const mesh=coloredMesh(pts,index,clr);g.dispose();
 mesh.position.copy(q.pos);mesh.rotation.z=q.angle;
 return mesh;
}
function discard(mesh){
 mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();
}
function gapRange(p){
 let smallest=Infinity,largest=-Infinity;
 for(const i of p.indices){
  const h=wallGap(CANAL,point(p,i));smallest=min(smallest,h);largest=max(largest,h);
 }
 return {smallest,largest};
}

return {CANAL,body,discard,gapRange,labels,layout,pebble,point};
})();
const __earModule5=(()=>{
const T=__earModule0;
const {limit:clamp,atScreen}=__earModule1;
const {body,discard,point}=__earModule4;
const {min,max,exp,sqrt,hypot,abs}=Math;
const v=new T.Vector3();
const sizeOf=m=>m.geometry.boundingSphere.radius;
const screen=(point,cam)=>{
 const q=point.clone().project(cam);return {x:q.x*200,y:-q.y*200};
};
// Raycast the actual curved meshes, keeping the first unobstructed contact.
// Touch padding uses nearby rays, never a bounding circle through a solid.
function pick(world,x,y,padding=10){
 const {camera,ray,targets,tunnel}=world;
 function at(xx,yy){
  ray.setFromCamera({x:xx/200,y:-yy/200},camera);
  const found=ray.intersectObjects(targets,false)[0];
  if(!found)return null;
  const limit=ray.intersectObject(tunnel.mesh,false)[0];
  if(limit&&limit.distance+1<found.distance)return null;
  const p=found.object.userData.body;
  return {p,hit:found.point,x:xx,y:yy,index:p.mesh.userData.cells[found.face.a%p.mesh.userData.cells.length]};
 }
 const hit=at(x,y);if(hit||!padding)return hit;
 for(const r of [padding*.54,padding])for(let i=0;i<8;i++){
  const h=at(x+r*Math.cos(i*.7854),y+r*Math.sin(i*.7854));
  if(h)return h;
 }
 return null;
}
function beginGrip(h,tool,cam){
 const {p,hit,index}=h;
 const {kind}=p,lip=clamp((p.table[index].t-.39)*1.7);
 const depth=-hit.clone().applyMatrix4(cam.matrixWorldInverse).z;
 const length=kind==='plug'?tool===1?61:45:kind==='amber'?49:32;
 const distance=length*(1-.24*lip)*(1-.25*p.loose)*clamp(1.12-.001*(depth-175),.82,1.15);
 const m=p.mesh,arr=m.geometry.attributes.position.array,source=arr.slice(),weight=[];
 const span=kind==='plug'?26:kind==='amber'?33:38;
 for(let j=0;j<arr.length;j+=3){
  v.fromArray(arr,j).add(m.position);
  weight.push(exp(-v.distanceToSquared(hit)/(span*span)));
 }
 return {...h,tool,depth,source,weight,distance,lip,len:0,dx:0,dy:0,speed:0,travel:0,work:0};
}
function motion(a,x,y,dt){
 const dx=x-a.x,dy=y-a.y,d=hypot(dx,dy);
 a.speed+=(max(0,d-a.len)/max(.008,dt)-a.speed)*(1-exp(-16*dt));
 a.travel+=hypot(dx-a.dx,dy-a.dy);
 a.dx=dx;a.dy=dy;a.len=d;
 a.work=clamp(d/a.distance);
 return a.work;
}
function relaxed(a){
 const attr=a.p.mesh.geometry.attributes.position;
 attr.array.set(a.source);attr.needsUpdate=true;
 a.p.lift=0;
}
function tension(a,cam){
 const {p,work:w}=a;
 const hard=p.kind==='plug',sheet=p.kind==='flake',pull=a.tool===1;
 const anchored=hard&&p.remaining>.56&&p.loose<.78;
 const fraction=anchored?.17:sheet?.91:pull?.74:.54;
 const x=a.x+a.dx*fraction,y=a.y+a.dy*fraction;
 const to=atScreen(cam,x,y,a.depth-(anchored?7:sheet?30:24)*w);
 const delta=to.clone().sub(a.hit);
 const attr=p.mesh.geometry.attributes.position,arr=attr.array;
 const f=anchored?.015:sheet?w*.48:w*.28;
 for(let j=0;j<arr.length;j+=3){
  const z=f+(1-f)*a.weight[j/3];
  arr[j]=a.source[j]+delta.x*z;arr[j+1]=a.source[j+1]+delta.y*z;arr[j+2]=a.source[j+2]+delta.z*z;
 }
 attr.needsUpdate=true;p.lift=(anchored?5:26)*w;
 return {x,y};
}
// Limit each bite by the cutting edge / jaw width, the path of the gesture
// across the local surface and the amount of solid below that surface.
function extract(a,cam){
 const {p,tool,speed,hit,depth}=a;
 const hard=p.kind==='plug',sheet=p.kind==='flake',pinch=tool===1;
 const was=p.mass,old=p.h.slice(),bound=hard&&p.remaining>.56&&p.loose<.78;
 const rip=pinch&&speed>(sheet?515:630)&&p.remaining>.52;
 const partial=bound||rip||(p.kind==='amber'&&!pinch&&p.remaining>.68&&a.lip<.46);
 const before=p.remaining;
 let amount=0;
 if(partial){
  const dir=atScreen(cam,a.x+a.dx,a.y+a.dy,depth).sub(hit).normalize();
  const width=(pinch?hard?19:16:hard?22:20)*(1+.18*p.loose);
  for(const i of p.indices){
   if(p.h[i]<=0)continue;
   const q=point(p,i).sub(hit);
   const t=clamp(q.dot(dir),0,pinch?6:30);
   const dist=q.addScaledVector(dir,-t).length();
   if(dist>=width*1.38)continue;
   const factor=clamp(1-(dist/(width*1.38))**2);
   const bite=(hard?(pinch?26:36):36)*factor**1.28;
   const h=max(0,p.h[i]-bite);p.h[i]=h<.8?0:h;
   amount+=old[i]-p.h[i];
  }
  // A deep cut near the base weakens the joint more than shaving the crown.
  let base=0;
  for(const i of p.indices)if(p.h[i]>0)base++;
  p.loose=clamp(p.loose+(pinch?.081:.132)+(.79+.58*a.lip)*amount/was+(.14*(1-base/p.indices.length)));
 }
 if(!partial||(was-amount)/p.start<.12||amount<.001){
  amount=was;p.h.fill(0);p.gone=true;
 }
 p.mass=max(0,was-amount);p.remaining=p.mass/p.start;
 const cut=body(p,old,p.h);
 discard(p.mesh);p.mesh=p.gone?null:body(p);
 const intact=p.gone&&before>.998;
 const forced=rip||(pinch&&bound&&speed>510);
 const bonus=forced?-4:intact?5:p.gone?3:2;
 return {mesh:cut,kind:p.kind,whole:p.gone,intact,ratio:amount/p.start,forced,bonus,
  loosened:bound&&!p.gone&&(p.loose>=.78||p.remaining<=.56)};
}
// Vacuum travel takes place in world space and terminates at the nozzle.
// While unsupported the particles rotate into the stream at finite speed.
function stream(q,dt,cam,tip,tool,blocked){
 if(q.gone)return false;
 if(!q.flight){
  if(!tip||blocked)return false;
  const s=screen(q.pos,cam),d=hypot(tip.x-s.x,tip.y-s.y);
  if(d>(tool===2?61:tool===0?28:15))return false;
  q.flight={t:0,src:q.pos.clone(),x:tip.x,y:tip.y,s,tool,d};
 }
 const f=q.flight;
 f.t+=dt/(.18+f.d*.0032);
 if(tip&&tool===f.tool){f.x=tip.x;f.y=tip.y}
 const u=clamp(f.t),l=u*u*(3-2*u),delta=f.tool===2?Math.sin(u*Math.PI)*.34:0;
 const x=f.s.x+(f.x-f.s.x)*l+(f.y-f.s.y)*delta;
 const y=f.s.y+(f.y-f.s.y)*l-(f.x-f.s.x)*delta;
 const z=-f.src.clone().applyMatrix4(cam.matrixWorldInverse).z;
 q.pos.copy(atScreen(cam,x,y,z-(z-105)*l));
 q.mesh.position.copy(q.pos);q.mesh.rotation.z+=dt*8;
 q.mesh.scale.setScalar(max(.03,1-.99*l*l*l));
 if(f.t>=1){q.gone=true;q.mesh.visible=false;return true}
 return false;
}

return {beginGrip,extract,motion,pick,relaxed,screen,sizeOf,stream,tension};
})();
const __earModule6=(()=>{
const T=__earModule0;
const {coloredMesh,palette}=__earModule2;
const {random}=__earModule3;
const {wall,axis,limit:clamp,atScreen}=__earModule1;
const {pick}=__earModule5;
const {CANAL,discard}=__earModule4;
const {sin,cos,sqrt,max,min,abs,hypot,floor,PI}=Math;
const honey=[[0,108,41,42],[.12,159,61,36],[.255,194,74,24],[.31,224,95,23],[.43,240,122,23],[.485,254,156,30],[.6,255,175,34],[.666,255,199,56],[.81,255,215,94],[.86,255,231,138],[1,255,247,186]];
const jade=[[0,45,49,79],[.18,52,85,107],[.32,72,129,146],[.49,109,173,170],[.61,153,206,183],[.73,194,226,202],[.94,236,248,218],[1,255,254,226]];
const pearl=[[0,108,64,83],[.3,187,129,128],[.42,223,177,152],[.61,247,221,190],[.69,255,242,214],[1,255,254,235]];
const surface=(b,h)=>b.base.clone().addScaledVector(b.dir,h);
function patches(opt){
 const rnd=random(19063+(opt.seed||0)*6361);
 return opt.beds.map(([angle,span,mid,width,height,bend,twist,style],id)=>{
  const phi=rnd()*PI*2,depth=opt.depth||0;
  angle+=opt.rot||0;span*=opt.variant||1;
  height*=.91+.2*rnd();
  const n=Math.ceil(20+span*16),rows=33,root=wall(CANAL,depth+mid,angle);
  const p={kind:'amber',id,n,rows,style,phase:phi,table:[],h:new Float32Array(n*rows),start:0,remaining:1,lift:0,
   root,center:root.clone().lerp(axis(CANAL,depth+mid),height/135),rx:min(55,span*28),ry:width*.72,worth:88/opt.beds.length};
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const u=i/(n-1),v=j/(rows-1),x=2*u-1,y=2*v-1;
   const a=angle+span*(u-.5)+twist*y*(.5+.24*sin(5*u+phi))+.017*sin(12*y+8*u+phi);
   const ridge=sin(7*u+phi)+.31*sin(18*u-phi)+.17*sin(31*u+phi);
   const w=width*(.95+.13*cos(13*u+phi)+.085*sin(22*u+phi)+.045*cos(42*u+5*y));
   const s=depth+mid+bend*ridge+w*y+2.2*sin(6*y-15*u);
   const base=wall(CANAL,s,a),dir=axis(CANAL,s).sub(base).normalize();
   const grain=sin(12*u+7*y+phi)*cos(15*y-8*u)+.5*cos(48*u+5*y+phi)+.23*sin(105*u+26*y);
   const edge=style===4?clamp(1-x*x-y*y+.13*grain+.07*sin(17*u+.6*phi)):clamp(1-abs(x)**(style===2?7:3)-y*y+.075*sin(24*u+5*y)*sin(PI*v));
   const stripes=sin(18*sqrt(x*x+y*y)+grain*1.27+2*ridge);
   const soft=.83+.16*sin(9*u+phi)+.08*grain+.09*cos(y*8-5*u)+.05*ridge;
   const form=style===3?.85+.105*stripes+.048*grain:style===4?.91+.1*grain+.085*stripes:style===1?soft+.16*cos(6*y+4*u):soft;
   const k=p.table.length,h=(i*j&&(i<n-1&&j<rows-1))?height*form*edge**(style===1?.52:.74):0;
   p.h[k]=max(0,h);p.start+=p.h[k];
   p.table.push({u,v,base,dir,grain,stripes});
  }
  p.mass=p.start;p.original=p.h.slice();
  return p;
 });
}
// One height field drives both the visible depression and the next stroke.
// A cut changes only the columns reached by the moving working end.
const lamp=new T.Vector3(-.22,.38,1).normalize();
function pillow(p){
 const {n,rows,h,table}=p,faces=[],pos=[],colors=[],points=table.map((b,i)=>surface(b,h[i]));
 const chalk=p.style===3,bloom=p.style===4;
 const dx=new T.Vector3(),dy=new T.Vector3();
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
  const k=j*n+i,b=table[k];
  points[k].toArray(pos,k*3);
  if(!h[k]&&!p.original[k]&&!h[k-1]&&!h[k-n]&&!h[k-n-1]){colors.push(122,54,40);continue}
  if(i&&j){
   if(h[k]||h[k-n]||h[k-1])faces.push(k,k-n,k-1);
   if(h[k-n-1]||h[k-n]||h[k-1])faces.push(k-n-1,k-1,k-n);
  }
  dx.subVectors(points[i<n-1?k+1:k],points[i?k-1:k]);
  dy.subVectors(points[j<rows-1?k+n:k],points[j?k-n:k]);
  // Broaden the light across ridges without changing the contact surface.
  if(!chalk){
   if(i>1&&i<n-2)dx.addScaledVector(points[k+2],.66).addScaledVector(points[k-2],-.66);
   if(j>1&&j<rows-2)dy.addScaledVector(points[k+2*n],.66).addScaledVector(points[k-2*n],-.66);
  }
  dx.cross(dy).normalize();if(dx.dot(b.dir)<0)dx.negate();
  const lit=clamp(dx.dot(lamp)),fresh=clamp((p.original[k]-h[k])/11);
  const bead=clamp(h[k]/(chalk?4:5)),bowl=cos(7*b.v+3*b.u+p.phase);
  const v=.075+.273*lit+.119*clamp(h[k]/16)+.011*b.grain+.104*fresh+.212*bead+
   (chalk?.148*b.stripes+.055:.082*bowl)-.19*(1-bead);
  const tint=palette(chalk?pearl:bloom?jade:honey,clamp(v+(bloom?.04*b.grain:0)-(p.sheet||0)*.043));
  const gloss=bead*((chalk||bloom?.1:.37)*clamp((lit-.929)*20)+.15*clamp((lit-.72)*14));
  colors.push(...tint.map((c,i)=>c+(255-i*13-c)*gloss));
 }
 const mesh=coloredMesh(pos,faces,colors);
 mesh.userData.cells=table.map((b,i)=>i);mesh.geometry.computeBoundingSphere();
 return mesh;
}
const q=new T.Vector3(),along=new T.Vector3(1,0,0);
// The spoon takes a single, contiguous bite from the bed it actually hit.
// All distances here are in 400-unit lens coordinates, shared by touch and mouse.
// A stroke is measured from its first contact, never as cumulative travel.
function seat(f,a,hit){
 const p=hit.p,ox=hit.x,oy=hit.y,r=hypot(ox,oy),pro=a.pro;
 const reach=clamp((199-r)*.75,17,55)*(pro?.84:1);
 const width=(pro?47:36)*(a.spray?1.12:1)*(f.opts.cover?1.42:1),depth=pro?31:24;
 const z=-q.copy(hit.hit).applyMatrix4(f.cam.matrixWorldInverse).z;
 const bite={p,ox,oy,r,reach,width,depth,z,dx:0,dy:0,t:0,amount:0,rows:[],start:{...a.at}};
 for(let i=0;i<p.h.length;i++){
  const h=p.h[i];if(!h)continue;
  const b=p.table[i];
  q.copy(b.base).addScaledVector(b.dir,h).applyMatrix4(f.cam.matrixWorldInverse);
  const dz=-q.z-z;
  if(abs(dz)>68)continue;
  q.applyMatrix4(f.cam.projectionMatrix);
  const u=q.x*200-ox,v=-q.y*200-oy;
  if(u*u+v*v>(width+52)**2)continue;
  bite.rows.push({i,h,u,v,dz,cut:0});
 }
 if(!bite.rows.length)return;
 a.bite=bite;f.focus=p;f.notify('touch',a);
}
function previewBite(f,a){
 const b=a.bite,p=b.p;
 // The edge is a shallow oval swept a short way towards the viewer. A
 // depth ceiling prevents cutting another fold behind the surface.
 const len=hypot(b.dx,b.dy)||1,ux=b.dx/len,uy=b.dy/len,t=b.t;
 const width=b.width*(.71+.29*Math.sqrt(t)),reach=min(44,len*.77),power=b.depth*(a.spray?1.46:1)*t;
 let amount=0;
 for(const r of b.rows){
  const k=r.u*ux+r.v*uy;
  const x=k-clamp(k,0,reach),y=r.v*ux-r.u*uy;
  const d=x*x/(width*width*.72)+y*y/(width*width)+r.dz*r.dz/4624;
  const cut=min(r.h,power*Math.pow(max(0,1-d),.78));
  r.cut=cut>0&&r.h-cut<min(2,t*2.4)?r.h:cut;
  amount+=r.cut;
 }
 // A level spoon cannot carry an entire patch, even on a tiny deposit.
 const cap=(a.pro?.425:.325)*(a.spray?1.18:1)*p.start*t;
 const scale=min(1,cap/(amount||1));
 amount=0;
 for(const r of b.rows){
  p.h[r.i]=r.h-r.cut*scale;amount+=r.h-p.h[r.i];
 }
 b.amount=amount;p.dirty=true;
}
function dragBite(f,a,pos){
 const b=a.bite;
 if(!b||b.released)return;
 const dx=pos.x-b.start.x,dy=pos.y-b.start.y,len=hypot(dx,dy);
 // Around the optical axis any heading towards the opening is valid.
 // Further out, the local outward normal guides the scoop. A sweep along
 // a circle or a push inward does no work, even after many reversals.
 const radial=b.r>1?(b.ox*dx+b.oy*dy)/b.r:len;
 const outward=len+(radial-len)*clamp((b.r-14)/24);
 const work=max(0,outward-.16*max(0,len-outward));
 const catchPoint=min(5,b.reach*.15);
 const t=clamp((work-catchPoint)/(b.reach-catchPoint));
 if(t===0&&!b.t)return;
 if(t!==1&&abs(t-b.t)<.002&&hypot(b.dx-dx,b.dy-dy)<.45)return;
 b.dx=dx;b.dy=dy;b.t=t;previewBite(f,a);
 if(t===1)finishBite(f,a,false);
}
function account(f,a,removed,done,pos){
 a.clock=0;a.amount+=removed;
 const total=f.list.reduce((n,p)=>n+p.mass,0);
 const ticks=floor((1-total/a.total)*6+.00001)-floor((1-(total+removed)/a.total)*6+.00001);
 if(done)f.focus=f.list.find(p=>!p.gone);
 f.notify('wax',{stroke:Math.round(100*a.amount/a.total),ticks,done,x:pos.x,y:pos.y,tool:a.tool,portion:removed/a.total,load:a.bite?.t||0});
}
function finishBite(f,a,abort){
 const b=a.bite;
 if(!b||b.released)return;
 const p=b.p;
 if(abort||b.t<.055||b.amount<=.005){
  for(const r of b.rows)p.h[r.i]=r.h;
  if(b.amount)p.dirty=true;
  b.amount=0;b.t=0;return;
 }
 b.released=true;a.taken=true;a.sweep=false;
 let removed=b.amount;
 p.mass=max(0,p.mass-removed);
 // A few wafer-thin flecks can be hidden between triangles after scooping.
 // Only let the very last residue come away with a meaningful stroke.
 if(p.mass<p.start*.066&&b.t>.24){
  removed+=p.mass;p.h.fill(0);p.mass=0;p.gone=true;
 }
 p.remaining=p.mass/p.start;p.dirty=true;
 account(f,a,removed,!!p.gone,a.at);
}

function beginWax(f,a,h){
 a.job='wax';a.sweep=a.tool===0;a.vac=a.tool===2;a.amount=0;a.total=f.list.reduce((n,p)=>n+p.start,0);
 a.travel=0;a.origin=h?.hit;a.last={x:a.x,y:a.y};a.clock=0;
 if(a.tool===1&&!h){a.pan=true;return}
 if(a.tool===0){if(h)seat(f,a,h);return}
 if(h)f.notify('touch',a);
}
function carve(f,a,to,dt=0){
 if(a.pan||a.taken)return;
 if(a.tool===0){
  if(!a.bite&&f.world.targets.length){
   // Let a stroke start just inside the free lip. Latch at the first hit.
   const d=hypot(to.x-a.last.x,to.y-a.last.y);
   if(d<3)return;
   const n=min(16,Math.ceil(d/8));
   for(let i=1;i<=n;i++){
    const x=a.last.x+(to.x-a.last.x)*i/n,y=a.last.y+(to.y-a.last.y)*i/n;
    const h=pick(f.world,x,y,0);
    if(h){seat(f,a,h);if(a.bite){a.bite.start={x,y};break}}
   }
   a.last={...to};
  }
  dragBite(f,a,to);return;
 }
 const x=a.last.x,y=a.last.y,dx=to.x-x,dy=to.y-y,dist=hypot(dx,dy);
 const jaw=a.tool===1,vac=a.tool===2;
 if(!vac&&dist<1)return;
 a.travel+=dist;a.last={...to};
 if(jaw&&a.travel<24)return;
 let removed=0,done=false,stuck=false;
 const radius=(jaw?35:26)*(a.pro?1.32:1);
 for(const p of f.list){
  if(p.gone)continue;
  let cut=0;
  for(let i=0;i<p.h.length;i++){
   const h=p.h[i];if(!h)continue;
   const b=p.table[i];
   q.copy(b.base).addScaledVector(b.dir,h).project(f.cam);
   const u=q.x*200-(jaw?a.x:x),v=-q.y*200-(jaw?a.y:y);
   const t=jaw?0:clamp((u*dx+v*dy)/(dist*dist||1));
   const rr=((u-t*dx)**2+(v-t*dy)**2)/(radius*radius);
   if(rr>=1)continue;
   if(vac&&h>(a.pro?13:7)){stuck=true;continue}
   const amount=(jaw?25:dt*30+dist*.18)*(1-rr)**.81*(a.spray?1.5:1);
   const v2=h-amount;
   p.h[i]=v2<1.25?0:v2;cut+=h-p.h[i];
  }
  if(!cut)continue;
  p.mass-=cut;
  if(p.mass<p.start*.062){cut+=p.mass;p.h.fill(0);p.mass=0;p.gone=done=true}
  p.remaining=p.mass/p.start;p.dirty=true;removed+=cut;
 }
 if(jaw){
  a.taken=true;f.world.strand.visible=false;
  if(dist/dt>(a.pro?840:590)&&dt>0)f.notify('strain',{gain:f.change(-4),yank:true});
 }
 if(!removed){
  if(stuck&&vac&&!a.warn&&(a.clock+=dt)>.86){a.warn=true;f.notify('strain',{gain:f.change(-3)})}
  return;
 }
 account(f,a,removed,done,to);
}
function updateWax(f){
 let change=false;
 for(const p of f.list)if(p.dirty){
  change=true;p.dirty=false;discard(p.mesh);p.mesh=null;
  if(!p.gone){p.mesh=pillow(p);f.mount(p)}
 }
 if(change){f.refresh();f.world.revision++}
 const a=f.action;
 if(a?.job==='wax'&&a.tool===1&&a.origin&&!a.taken&&a.travel>2){
  const s=f.world.strand,z=-q.copy(a.origin).applyMatrix4(f.cam.matrixWorldInverse).z;
  const d=atScreen(f.cam,a.at.x,a.at.y,z-8).sub(a.origin);
  s.visible=true;s.position.copy(a.origin);s.scale.set(d.length()/100,1.67-a.travel*.036,1);
  s.quaternion.setFromUnitVectors(along,d.normalize());
 }
}

return {beginWax,carve,finishBite,patches,pillow,updateWax};
})();
const __earModule7=(()=>{
// Special commissions use the same wall, depth buffer, ray hits, camera and tray
// as ordinary deposits. Only loose material belongs to the working surface.
const T=__earModule0;
const {limit:clamp,atScreen}=__earModule1;
const {screen,pick}=__earModule5;
const {pillow}=__earModule6;
const {random}=__earModule3;
const {hypot,sin,cos,PI,min,max,abs,round}=Math,TAU=2*PI;
const xyz=(p,i)=>p.table[i].base.clone().addScaledVector(p.table[i].dir,p.h[i]);
const radial=(u,v)=>hypot((u-.5)*2,(v-.5)*2);
const nRim=24;
// Lower leaves grow within the original outline but have their own centre,
 // free rim and footprint. The removed silhouette can never be hit again.
function leaf(k){
 return [[.5,.5,1,1],[.455,.52,.79,.84],[.53,.485,.54,.64]][k];
}
function resetRim(p){
 const [u,v,w,h]=leaf(p.sheet);
 p.rim=Array(nRim).fill(false);p.work=0;p.ready=false;p.sites=[];
 // Ring points belong to the current layer. They follow changes of viewpoint.
 for(let j=0;j<nRim;j++){
  const a=TAU*j/nRim;
  const i=round((p.n-1)*(u+w*.458*cos(a)))+p.n*round((p.rows-1)*(v+h*.448*sin(a)));
  p.sites.push({i,point:xyz(p,i),a});
 }
}
function prepareRelief(f){
 const rng=random(9103+f.opts.seed*37);
 f.motes=[];f.layers=0;
 for(const p of f.list){
  p.pearl=f.opts.special==='pearl';p.work=0;p.ready=false;
  if(p.pearl){
   p.sheet=0;p.levels=3;p.original.set(p.h);resetRim(p);
  }else{
   // Each rosette is fixed to an actual point on this patch. Sample with
   // separation in surface coordinates so that clusters never float off it.
   p.sites=[];
   for(let j=0;j<8+p.id;j++){
    const a=j*2.4+.21*rng(),r=j?.15+.225*Math.sqrt(j/(7+p.id)):0;
    const i=round((p.n-1)*(.5+r*cos(a)))+p.n*round((p.rows-1)*(.5+r*sin(a)));
    p.sites.push({i,point:xyz(p,i),a,size:6.2+rng()*4.9,load:0});
   }
  }
 }
}
function locate(f,p){
 for(const s of p.sites)Object.assign(s,screen(s.point,f.cam));
}
function note(f,p,x,y,ready){
 p.ready=ready;
 if(ready&&!p.pearl){
  const pos=p.mesh.geometry.attributes.position;
  for(let i=0;i<p.table.length;i++){
   if(!p.h[i])continue;
   const {u,v,dir}=p.table[i];
   const q=xyz(p,i).addScaledVector(dir,7*clamp((radial(u,v)-.46)*2.4)*clamp((v-.26)*2.3));
   pos.setXYZ(i,q.x,q.y,q.z);
  }
  pos.needsUpdate=true;p.mesh.geometry.computeBoundingSphere();f.world.revision++;f.refresh();
 }
 if(p.pearl)p.remaining=1-(p.sheet+.46*min(1,p.work/10))/p.levels;
 else p.remaining=1-.65*p.work/p.sites.length;
 p.mass=p.start*p.remaining;
 f.focus=p;
 f.notify('stage',{p,x,y,ready,gain:ready?f.change(3):0});
}
function trace(f,a,from,to){
 const p=a.sample;
 if(!p||p.ready||a.travel<5)return;
 locate(f,p);
 const dx=to.x-from.x,dy=to.y-from.y,len=dx*dx+dy*dy;
 if(len<.01)return;
 let count=0;
 const range=a.tool===0?(a.pro?20:16):10;
 for(let j=0;j<nRim;j++){
  if(p.rim[j])continue;
  const s=p.sites[j],t=clamp(((s.x-from.x)*dx+(s.y-from.y)*dy)/len);
  if(hypot(s.x-from.x-t*dx,s.y-from.y-t*dy)>range)continue;
  p.rim[j]=true;count++;
 }
 if(!count)return;
 p.work+=count;
 const ready=p.work>=10;
 if(ready)p.rim.fill(true);
 // Only the edge lifts. The inner mass stays put until the grab is released.
 const pos=p.mesh.geometry.attributes.position,[cu,cv,w,h]=leaf(p.sheet);
 for(let i=0;i<p.table.length;i++){
  const {u,v,dir}=p.table[i];
  const du=(u-cu)/w,dv=(v-cv)/h;
  if(!p.h[i])continue;
  const j=(round(Math.atan2(dv,du)*nRim/TAU)+nRim)%nRim;
  const lift=(+p.rim[j]*.6+.2*p.rim[(j+1)%nRim]+.2*p.rim[(j+nRim-1)%nRim])*clamp((hypot(2*du,2*dv)-.52)*2.9);
  const q=xyz(p,i).addScaledVector(dir,8*lift);
  pos.setXYZ(i,q.x,q.y,q.z);
 }
 pos.needsUpdate=true;p.mesh.geometry.computeBoundingSphere();
 f.world.revision++;f.refresh();
 note(f,p,to.x,to.y,ready);
}
function gather(f,a,point,dt){
 const range=[16,10,27][a.tool]*(a.pro?1.33:1);
 for(const p of f.list){
  if(p.gone||p.ready)continue;
  locate(f,p);
  for(const s of p.sites){
   if(s.load>=1)continue;
   const d=hypot(point.x-s.x,point.y-s.y);
   if(d>range+s.size)continue;
   if(a.tool!==2&&a.travel<6)continue;
   s.load=min(1,s.load+dt*[3.7,4,8.6][a.tool]*(1.24-.62*d/(range+s.size)));
   if(s.load<1)continue;
   p.work++;
   if(!f.lite)f.motes.push({x:s.x,y:s.y,age:0,tx:point.x,ty:point.y,r:s.size});
   note(f,p,s.x,s.y,p.work===p.sites.length);
  }
 }
}
function startRelief(f,a,hit){
 a.job='relief';a.travel=0;a.last={...a.at};
 const p=hit?.p;
 const pearl=f.opts.special==='pearl';
 if(!p&&a.tool!==2&&hypot(a.x,a.y)<38){a.pan=true;return}
 a.sample=p;a.before=p?.work;
 if(p){f.focus=p;f.notify('touch',a)}
 if(p?.ready&&a.tool!==2){
  a.pull=true;a.grab=hit.hit;
  a.depth=-a.grab.clone().applyMatrix4(f.cam.matrixWorldInverse).z;
  a.source=p.mesh.geometry.attributes.position.array.slice();
  const r=hypot(a.x,a.y);
  a.nx=r>10?-a.x/r:0;a.ny=r>10?-a.y/r:-1;
  a.need=min(50,max(29,r*.62))*(a.tool===0?1.32:1)*(a.pro?.85:1);
  p.mesh.userData.fixed=false;f.world.revision++;return;
 }
 if(pearl&&a.tool===2){
  a.wrong=true;
 }
}
function flexRelief(f,a){
 const p=a.sample,attr=p.mesh.geometry.attributes.position,source=a.source;
 const v=new T.Vector3(),shift=atScreen(f.cam,a.x+a.dx,a.y+a.dy,a.depth).sub(atScreen(f.cam,a.x,a.y,a.depth));
 const force=min(.95,57/(a.len||1));
 for(let i=0;i<attr.count;i++){
  v.fromArray(source,i*3);
  const ratio=Math.exp(-v.distanceToSquared(a.grab)/2220);
  v.addScaledVector(shift,force*(.23+.61*ratio)).addScaledVector(p.table[i].dir,9*ratio*clamp(a.len/a.need));
  attr.setXYZ(i,v.x,v.y,v.z);
 }
 attr.needsUpdate=true;p.mesh.geometry.computeBoundingSphere();f.version++;
}
function moveRelief(f,a,to,dt){
 const step=hypot(to.x-a.last.x,to.y-a.last.y);
 a.travel+=step;
 if(a.pull){
  a.dx=to.x-a.x;a.dy=to.y-a.y;a.len=hypot(a.dx,a.dy);
  const toward=a.nx*a.dx+a.ny*a.dy;
  a.risk=a.len>a.need*(a.pro?2.65:2.28);
  a.offAxis=toward<a.len*.48;
  a.valid=toward>=a.need&&!a.offAxis&&!a.risk;
  if(a.valid&&!a.felt){a.felt=true;f.notify('steady',a)}
  if(step>.02)flexRelief(f,a);
 }else if(f.opts.special==='pearl'&&!a.wrong){
  if(!a.sample)a.sample=pick(f.world,to.x,to.y,9)?.p;
  trace(f,a,a.last,to);
 }else if(f.opts.special==='bloom'&&!a.wrong&&step>0){
  // Resample the path so a quick sweep cannot skip a whole group of tufts.
  const m=min(32,Math.ceil(step/6));
  for(let j=1;j<=m;j++){
   const s=j/m;
   gather(f,a,{x:a.last.x+(to.x-a.last.x)*s,y:a.last.y+(to.y-a.last.y)*s},min(step,112)/(m*300));
  }
 }
 a.last={...to};
}
function tickRelief(f,dt){
 const a=f.action;
 if(a?.job==='relief'&&!a.pan&&!a.pull&&!a.wrong&&f.opts.special==='bloom'&&a.tool===2)gather(f,a,a.at,dt);
 if(f.motes.length){
  for(const s of f.motes){
   s.age+=dt;
   if(a?.tool===2){s.tx=a.at.x;s.ty=a.at.y}
  }
  f.motes=f.motes.filter(s=>s.age<.21);
 }
}
function take(f,a){
 const p=a.sample,mesh=p.mesh;
 const i=round((p.rows-1)*.5)*p.n+round((p.n-1)*.5);
 const center=new T.Vector3().fromBufferAttribute(mesh.geometry.attributes.position,i);
 mesh.geometry.translate(-center.x,-center.y,-center.z);mesh.position.copy(center);
 mesh.userData.fixed=false;mesh.userData.body=null;
 const start=screen(center,f.cam);
 p.mesh=null;f.layers++;
 if(p.pearl&&++p.sheet<p.levels){
  const k=p.sheet;
  p.mass=p.start*(p.remaining=1-k/p.levels);
  const [u,v,w,h]=leaf(k);
  for(let j=0;j<p.h.length;j++){
   const b=p.table[j];
   const ring=hypot(2*(b.u-u)/w,2*(b.v-v)/h);
   const edge=clamp((1-ring+.036*b.grain)*5.5);
   p.h[j]=p.original[j]*(1-k*.265)*edge*(.94+.06*cos(k*2+10*b.u-3*b.v));
  }
  resetRim(p);p.mesh=pillow(p);f.mount(p);
 }else{
  p.mass=p.remaining=0;p.gone=true;p.h.fill(0);
 }
 f.focus=f.list.find(v=>v.ready&&!v.gone)||f.list.find(v=>!v.gone);
 f.refresh();f.world.revision++;
 f.flight={mesh,start,offset:{x:clamp(start.x-a.x,-21,21),y:clamp(start.y-a.y,-21,21)},point:{...a.at},depth:a.depth,
  returning:true,age:0,leaving:0,tool:a.tool,kind:'flake',relief:f.opts.special,ratio:.92,bonus:a.tool===1?5:3,ideal:true,intact:true};
 f.notify('lift',f.flight);
}
function releaseRelief(f,a,abort){
 const p=a.sample;
 if(a.pull){
  if(!abort&&a.valid){take(f,a);return}
  const attr=p.mesh.geometry.attributes.position;
  attr.array.set(a.source);attr.needsUpdate=true;p.mesh.geometry.computeBoundingSphere();
  p.mesh.userData.fixed=true;f.refresh();f.world.revision++;
  if(!abort&&a.len>6)f.notify('slip',{line:a.risk?'拉得太远，滑脱了':a.offAxis?'拉偏了':'还差一点',gain:a.risk?f.change(-6):0});
 }else if(!abort&&!a.pan){
  if(a.wrong)f.notify('slip',{line:p?.ready?'薄层已翘起':'吸不动这一层',gain:a.age>.85?f.change(-4):0});
  else if(p&&!p.ready&&a.tool===1&&a.travel>45&&p.work===a.before)f.notify('slip',{line:'还牵着，先松开',gain:f.change(-3)});
 }
}
function reliefHint(f,tool,practice){
 const p=f.focus,a=f.action;
 if(f.clean||!p)return '表层清理完成 · 请到耳鼻喉科就诊';
 if(a?.pull){
  if(a.risk)return '拉得太远，回一点';
  if(a.valid)return '现在松手';
  if(a.offAxis&&a.len>10)return '拉偏了';
  if(a.len>6)return '轻轻带起…';
 }
 if(p.ready)return practice?(tool===1?'夹住翘边，向圆心拉，提示时松手':'换镊子夹住翘边，向圆心拉，提示时松手'):'边缘已经翘起';
 if(!practice)return '';
 if(p.pearl)return tool===2?'吸力带不动叠层':'用耳勺沿珍珠白的边缘划过，让它翘起';
 return tool===2?'按住吸管扫过深色小簇，逐片清理':'用吸管扫过蓝绿色薄片上的小簇';
}

// Brushwork is projected from the same surface samples as the gestures.
// Draw before masking the instrument so no speck can sit on the handle.
function paintRelief(g,f){
 g.save();g.translate(200,200);g.lineCap='round';g.lineJoin='round';
 const projected=new T.Vector3();
 for(const p of f.list){
  if(p.gone)continue;
  locate(f,p);
  const attr=p.mesh.geometry.attributes.position;
  if(p.pearl){
   const sites=p.sites.map(s=>screen(projected.fromBufferAttribute(attr,s.i),f.cam));
   for(let j=0;j<sites.length;j++){
    const a=sites[j],b=sites[(j+1)%sites.length],c=sites[(j+2)%sites.length];
    const on=p.rim[(j+1)%nRim],x=(a.x+b.x)/2,y=(a.y+b.y)/2;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(b.x,b.y,(b.x+c.x)/2,(b.y+c.y)/2);
    g.strokeStyle=on?'#90576d9c':'#b77e8d50';g.lineWidth=on?4:1.9;g.stroke();
    g.strokeStyle=on?'#fff9cd':'#fffbe8b5';g.lineWidth=on?2.55:1;g.stroke();
   }
  }else if(p.ready){
   // A short satin fold is visible even on the smallest touch layout.
   const gloss=new Path2D();
   for(let j=0;j<=16;j++){
    const u=(.15+.7*j/16),v=.45+.28*sin(PI*j/16);
    const i=round(u*(p.n-1))+p.n*round(v*(p.rows-1));
    const q=screen(projected.fromBufferAttribute(attr,i),f.cam);
    if(j===0)gloss.moveTo(q.x,q.y);else gloss.lineTo(q.x,q.y);
   }
   g.strokeStyle='#2d4c5a69';g.lineWidth=4.2;g.stroke(gloss);
   g.strokeStyle='#fff5bb';g.lineWidth=2.3;g.stroke(gloss);
  }else{
   for(const s of p.sites){
    if(s.load>=1)continue;
    const v=1-.67*s.load;
    g.save();g.translate(s.x,s.y);g.rotate(s.a+s.load*2);g.scale(s.size*v,s.size*v);
    // Tufts taper out from tiny raised flecks. Vary length, density and
    // orientation across the whole patch, leaving a clean fold underneath.
    const falloff=g.createRadialGradient(0,0,0,0,0,1.46);
    falloff.addColorStop(0,'#fffcebfa');falloff.addColorStop(.5,'#e5f9e7ba');falloff.addColorStop(1,'#f6fff000');
    g.fillStyle=falloff;g.beginPath();g.arc(0,0,1.5,0,TAU);g.fill();
    for(let i=0;i<13;i++){
     const a=i*2.4+s.a,d=.59+.56*(.5+.5*sin(i*6.8+s.a)),x=cos(a)*d,y=sin(a)*d;
     g.beginPath();g.moveTo(-.06,.1);g.quadraticCurveTo(.34*x-.24*y,.58*y+.15*x,x,y);
     g.lineWidth=.108;g.strokeStyle=i%5?'#fcffedce':'#87afa1';g.stroke();
     if(i>3)continue;
     const r=i===0?.32:.15+.07*cos(a);
     g.beginPath();g.arc(x*.73,y*.73,r,0,TAU);
     g.fillStyle=i%2?'#3b626d':'#32304a';g.fill();
     g.lineWidth=.061;g.strokeStyle='#def3d7';g.stroke();
    }
    g.beginPath();g.arc(0,0,.33,0,TAU);g.fillStyle='#2b324a';g.fill();
    g.beginPath();g.arc(-.08,-.1,.095,0,TAU);g.fillStyle='#a4ded6';g.fill();
    g.restore();
   }
  }
 }
 for(const s of f.motes){
  const t=s.age/.21;
  g.beginPath();g.arc(s.x+(s.tx-s.x)*t+5*sin(t*PI),s.y+(s.ty-s.y)*t-9*sin(t*PI),s.r*.58*(1-t),0,TAU);
  g.fillStyle='#34485b';g.fill();g.strokeStyle='#e0fff0';g.lineWidth=1;g.stroke();
 }
 g.restore();
}

return {moveRelief,paintRelief,prepareRelief,releaseRelief,reliefHint,startRelief,tickRelief};
})();
const __earModule8=(()=>{
const {paintRelief}=__earModule7;
const T=__earModule0;
// Burnish the exposed silhouette of the wax, including the contours of
// fresh scoop marks. The vector strokes follow the exact projected mesh.
// Cache one set of paths for all the frames in which only the tool moves.
const N=300,K=N/400;
const mask=new Uint8Array(N*N),vp=new T.Matrix4(),mvp=new T.Matrix4();
let coords=new Float32Array(0);
function print(mesh){
 const m=mvp.multiplyMatrices(vp,mesh.matrixWorld).elements;
 const g=mesh.geometry,p=g.attributes.position.array,I=g.index.array;
 if(coords.length<p.length)coords=new Float32Array(p.length);
 const buf=coords;
 for(let i=0;i<p.length;i+=3){
  const a=p[i],b=p[i+1],c=p[i+2],d=m[3]*a+m[7]*b+m[11]*c+m[15];
  const k=.5*N/Math.max(3,d);
  buf[i]=.5*N+k*(m[0]*a+m[4]*b+m[8]*c+m[12]);
  buf[i+1]=.5*N-k*(m[1]*a+m[5]*b+m[9]*c+m[13]);
 }
 for(let i=0;i<I.length;i+=3){
  let a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,z;
  if(buf[a+1]>buf[b+1]){z=a;a=b;b=z}
  if(buf[b+1]>buf[c+1]){z=b;b=c;c=z}
  if(buf[a+1]>buf[b+1]){z=a;a=b;b=z}
  const x=buf[a],y=buf[a+1],h=buf[b+1],end=buf[c+1];
  const p0=(buf[c]-x)/(end-y||1),p1=(buf[b]-x)/(h-y||1),p2=(buf[c]-buf[b])/(end-h||1);
  for(let j=Math.max(2,Math.ceil(y));j<end&&j<N-2;j++){
   const q=x+p0*(j-y),r=j<h?x+p1*(j-y):buf[b]+p2*(j-h);
   const lo=Math.max(2,Math.ceil(Math.min(q,r))),hi=Math.min(N-2,Math.floor(Math.max(q,r)));
   for(let k=lo;k<=hi;k++)mask[j*N+k]=1;
  }
 }
}
function trace(f){
 mask.fill(0);vp.multiplyMatrices(f.cam.projectionMatrix,f.cam.matrixWorldInverse);
 for(const p of f.list)if(!p.gone&&p.mesh)print(p.mesh);
 const edges=new Map();
 for(let i=N+1;i<mask.length-N;i++){
  if(!mask[i])continue;
  if(!mask[i-N])edges.set(i,i+1);
  if(!mask[i+1])edges.set(i+1,i+1+N);
  if(!mask[i+N])edges.set(i+1+N,i+N);
  if(!mask[i-1])edges.set(i+N,i);
 }
 const outline=new Path2D(),glow=new Path2D();
 for(const [start] of edges){
  let at=start;const pts=[];
  do{pts.push(at);const next=edges.get(at);edges.delete(at);at=next}while(at!==undefined&&at!==start);
  if(at!==start||pts.length<18)continue;
  const line=[];
  for(let j=0;j<pts.length;j+=3){
   let x=0,y=0;
   for(let i=-3;i<=3;i++){
    const v=pts[(j+i+pts.length)%pts.length];
    x+=v%N;y+=Math.floor(v/N);
   }
   line.push([x/(7*K)-.67,y/(7*K)-.67]);
  }
  const final=line[line.length-1],first=line[0];
  outline.moveTo((final[0]+first[0])/2,(final[1]+first[1])/2);
  for(let j=0;j<line.length;j++){
   const q=line[j],b=line[(j+1)%line.length],a=line[(j+line.length-1)%line.length];
   const x=(q[0]+b[0])/2,y=(q[1]+b[1])/2;
   outline.quadraticCurveTo(q[0],q[1],x,y);
   if(b[0]-a[0]-.65*(b[1]-a[1])>3.3){
    glow.moveTo((q[0]+a[0])/2+1.3,(q[1]+a[1])/2+1.9);
    glow.quadraticCurveTo(q[0]+1.3,q[1]+1.9,x+1.3,y+1.9);
   }
  }
  outline.closePath();
 }
 return {outline,glow,version:f.version};
}
function paintWax(g,f){
 if(!f.world.targets.length||f.mode!=='mix'||f.action?.pan||typeof Path2D==='undefined')return;
 if(!f.print||f.print.version!==f.version)f.print=trace(f);
 const {outline,glow}=f.print,h=f.handle;
 g.save();
 g.lineCap='round';g.lineJoin='round';g.lineWidth=3.6;g.strokeStyle='#64212e36';g.stroke(outline);
 g.lineWidth=1.84;g.strokeStyle=f.opts.special==='bloom'?'#23435ddf':f.opts.special?'#73394cbf':'#763127eb';g.stroke(outline);
 g.lineWidth=1.37;g.strokeStyle='#fff4bca8';g.stroke(glow);
 if(f.opts.special)paintRelief(g,f);
 // The handle projects away from the tip as the player approaches
 // the rim. Mask the real 3-D silhouette, including gaps in the prongs.
 if(h){
  mask.fill(0);vp.multiplyMatrices(f.cam.projectionMatrix,f.cam.matrixWorldInverse);
  for(const tool of f.world.tools)if(tool.visible)tool.traverseVisible(m=>{if(m.isMesh)print(m)});
  g.globalCompositeOperation='destination-out';g.fillStyle='#000';
  g.beginPath();
  for(let j=2;j<N-2;j++){
   let i=j*N+2,end=(j+1)*N-2;
   while(i<end){
    if(!mask[i]){i++;continue}
    let a=i++;
    while(i<end&&mask[i])i++;
    g.rect((a%N-1)/K,(j-1)/K,(i-a+1)/K,2/K);
   }
  }
  g.fill();
 }
 g.restore();
}

return {paintWax};
})();
const __earModule9=(()=>{
// Honey-coloured shavings in lens coordinates. The tray uses the same fold.
function shaving(g,x,y,r,angle=0,shadow=true){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(r,r);
 if(shadow){g.shadowColor='#551d2e69';g.shadowBlur=3;g.shadowOffsetY=2}
 g.lineWidth=.117;g.lineJoin='round';g.strokeStyle='#85381f';
 g.fillStyle='#e9791e';
 g.beginPath();g.moveTo(-1,.27);g.bezierCurveTo(-1.09,-.47,-.66,-.92,.02,-.78);
 g.bezierCurveTo(.58,-.68,.68,-.28,1.17,-.18);
 g.bezierCurveTo(.99,.05,.77,.12,.78,.34);g.bezierCurveTo(.55,1,-.78,.98,-1,.27);
 g.closePath();g.fill();g.stroke();
 g.shadowColor='transparent';g.fillStyle='#ffbf33';
 g.beginPath();g.moveTo(-.94,.19);g.bezierCurveTo(-1,-.32,-.65,-.83,.01,-.73);
 g.bezierCurveTo(.49,-.68,.64,-.26,1.06,-.17);
 g.bezierCurveTo(.7,-.19,.43,.18,.06,.24);g.bezierCurveTo(-.29,.3,-.53,.11,-.54,-.14);
 g.bezierCurveTo(-.74,-.03,-.63,.36,-.23,.51);g.bezierCurveTo(-.53,.55,-.78,.49,-.94,.19);g.fill();
 g.beginPath();g.moveTo(-.5,-.59);g.quadraticCurveTo(.04,-.97,.62,-.36);
 g.quadraticCurveTo(.08,-.13,-.5,-.59);g.fillStyle='#ffdf66';g.fill();
 g.lineCap='round';g.strokeStyle='#fff5c0';g.lineWidth=.15;g.beginPath();
 g.moveTo(-.74,-.2);g.quadraticCurveTo(-.66,-.48,-.37,-.54);g.stroke();
 g.beginPath();g.arc(-.13,-.56,.076,0,Math.PI*2);g.fillStyle='#fffad6';g.fill();
 g.restore();
}
function scoopArt(g,a,handle,lite){
 const b=a.bite;if(!b||!handle)return;
 const x=handle.x+200,y=handle.y+200,angle=handle.angle,t=b.t;
 const dx=b.ox-handle.x,dy=b.oy-handle.y,d=Math.hypot(dx,dy);
 if(!b.released&&d<96){
  const w=1+6*(1-t),h=3+6*t;
  g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx));
  // The little tongue has its own neck, thinning as the scoop fills.
  if(t>0&&b.amount>0){
   g.lineWidth=1.15;g.strokeStyle='#a7461c';g.fillStyle='#ffa021';
   g.beginPath();g.moveTo(0,-h);g.quadraticCurveTo(d*.56,2+4*t,d,-w);
   g.quadraticCurveTo(d+w*.6,0,d,w);g.quadraticCurveTo(d*.57,6+3*t,0,h);g.closePath();
   g.fill();g.stroke();g.beginPath();g.moveTo(0,-h*.64);
   g.quadraticCurveTo(d*.5,3+t*3,d,-.2*w);g.strokeStyle='#ffec8d';g.lineWidth=1.6;g.stroke();
  }
  g.restore();
 }
 if(b.amount>0)shaving(g,x-Math.cos(angle)*3,y-Math.sin(angle)*3,4+11*Math.sqrt(t),angle-.57,!lite);
 else{
  g.save();g.translate(x,y);g.rotate(angle);
  g.strokeStyle='#fff1a1';g.lineWidth=2;g.lineCap='round';g.beginPath();g.ellipse(1,0,12,9,0,2.52,4.36);g.stroke();g.restore();
 }
}

return {scoopArt,shaving};
})();
const __earModule10=(()=>{
const T=__earModule0;
const {random}=__earModule3;
const {coloredMesh,palette}=__earModule2;
const {wall,axis,limit,END}=__earModule1;
const {PI,sin,cos,min,max,exp}=Math;
const srgb=Float32Array.from({length:256},(_,v)=>T.ColorManagement.toWorkingColorSpace(new T.Color(v/255,0,0),T.SRGBColorSpace).r);
const linear=x=>srgb[max(0,min(255,x|0))];
const tau=2*PI;
function grain(){
 const n=384,r=random(7421),pixels=new Uint8Array(n*n*4);
 const fields=[6,17,41,97,186].map(n=>({n,rand:Float32Array.from({length:n*n},()=>r()-.5)}));
 function sample({n,rand},u,v){
  let i=u*n|0,j=v*n|0,dx=u*n-i,dy=v*n-j,x=(i+1)%n,y=(j+1)%n;
  return (rand[i+j*n]*(1-dx)+rand[x+j*n]*dx)*(1-dy)+(rand[i+y*n]*(1-dx)+rand[x+y*n]*dx)*dy;
 }
 for(let i=0;i<n*n;i++){
  const u=(i%n)/n,v=(i/n|0)/n;
  const f=sample(fields[0],u,v)*6+sample(fields[1],u,v)*4+sample(fields[2],u,v)*3+
    sample(fields[3],u,v)*3+sample(fields[4],u,v)*3+(r()-.5)*3;
  const t=249+f*.64;
  pixels[i*4]=t;pixels[i*4+1]=t+f*.76;pixels[i*4+2]=t+f*.8;pixels[i*4+3]=255;
 }
 const tex=new T.DataTexture(pixels,n,n,T.RGBAFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex;
}
// A handful of warm glazes over a plum underpainting. Depth and angle are
// sampled on the wall, so parallax and intersections are still physical.
const glazes=[[0,52,37,67],[.12,77,46,80],[.20,92,53,88],[.224,122,62,92],
 [.337,135,66,95],[.37,169,80,100],[.505,191,91,102],[.53,221,114,112],
 [.673,235,133,124],[.705,247,157,135],[.86,255,182,148],[1,255,207,157]];
const enamel=Array.from({length:512},(_,i)=>palette(glazes,i/511));
function lining(c,low=false,painted=false){
 const count=low?108:192,steps=low?137:226,span=count+1;
 let points=[],rgb=[],uv=[],index=[],mottled=[];
 const rng=random(300+c*97);
 for(let i=0;i<=steps;i++){
  const s=-26+(END+26)*i/steps;
  for(let j=0;j<=count;j++){
   const a=j*tau/count;
   const pos=wall(c,s,a);
   points.push(pos.x,pos.y,pos.z);
   uv.push(2*j/count,s/292);
   const ridge=.44*sin(14*a+sin(.095*s)*2+.076*s)+.3*cos(29*a-.14*s)+.28*sin(a*47+s*.51);
   const flush=sin(4*a+s*.071+1.8*cos(3*a-.045*s))*.52+.38*cos(a*7+s*.084)+.20*ridge;
   if(j===count)mottled.push(...mottled.slice(-count*2,-count*2+2));
   else mottled.push(flush,ridge*.5+rng()-.5);
   rgb.push(0,0,0);
   if(i&&j){
    const b=i*span+j;
    index.push(b-span-1,b-span,b,b-span-1,b,b-1);
   }
  }
 }
 const mesh=coloredMesh(points,index,rgb);
 const g=mesh.geometry;
 const normals=g.attributes.normal;
 for(let i=0;i<=steps;i++){
  const m=i*span,n=m+count;
  const avg=new T.Vector3().fromBufferAttribute(normals,m).add(new T.Vector3().fromBufferAttribute(normals,n)).normalize();
  for(const j of [m,n])normals.setXYZ(j,avg.x,avg.y,avg.z);
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 if(!low&&!painted)mesh.material.map=grain();
 mesh.material.side=T.DoubleSide;
 const soft=new Float32Array(mottled),v=g.attributes.position.array,n=normals.array;
 const paint=g.attributes.color,raw=g.userData.rgb;
 const shadows=new Float32Array(v.length/3);
 let records=[];
 const ranges=[];
 function contact(pieces){
  records=[];
  for(const p of pieces){
   let indices=[],strength=[];
   const patch=p.root.clone().lerp(p.center,.11);
   const thin=p.kind==='grit'||p.kind==='flake';
   patch.z+=thin?-10:7;patch.y-=thin?2:6;
   const rad=p.rx*(thin?.99:1.2);
   for(let i=0;i<v.length;i+=3){
    const x=(v[i]-patch.x)/rad,y=(v[i+1]-patch.y)/rad,z=(v[i+2]-patch.z)/(p.ry*1.96);
    const m=x*x+y*y+z*z;
    if(m<4){indices.push(i/3);strength.push((thin?.68:1.08)*exp(-m*1.74)+.19*exp(-m*.59))}
   }
   records.push({indices,strength,p});
  }
 }
 function illuminate(cam,depth){
  shadows.fill(0);
  for(const {indices,strength,p} of records){
   if(p.gone)continue;
   const f=(1-limit((p.lift||0)/55))*Math.sqrt(p.remaining??1);
   for(let i=0;i<indices.length;i++)shadows[indices[i]]+=strength[i]*f;
  }
  const eye=cam.position,moist=c===3?.87:.7,t=paint.array;
  const stripe=painted?new Float32Array(span*4):null;
  if(painted)for(let j=0;j<span;j++){
   const a=tau*j/count;
   stripe[j*4]=sin(a*2+.41)*.57+sin(5*a+.73)*.17+cos(3*a)*.38;
   stripe[j*4+1]=cos(a-2.22);
   stripe[j*4+2]=sin(a*3-1.1);
   stripe[j*4+3]=sin(a*5+.2);
  }
  for(let i=0,k=0;i<v.length;i+=3,k++){
   let s=-v[i+2]-depth;
   if(s<0)continue;
   const vx=eye.x-v[i],vy=eye.y-v[i+1],vz=eye.z-v[i+2];
   let x=vx-29,y=vy+43,z=vz-42;
   let len=1/Math.sqrt(x*x+y*y+z*z+1e-6);
   let facing=limit((x*n[i]+y*n[i+1]+z*n[i+2])*len);
   const fall=1/(1+(s/236)**2.65);
   const cap=limit((END+v[i+2])/34);
   const f=soft[k*2]*cap,grain=soft[k*2+1]*cap;
   facing=facing*cap+.43*(1-cap);
   if(painted){
    const j=k%span*4,scallop=stripe[j],key=stripe[j+1],flow=stripe[j+2],swoop=stripe[j+3];
    const depthFade=limit(1-(s-88)/595);
    const turn=.049*s+scallop+.45*flow+.52*sin(.023*s+flow);
    const fold=cos(turn), lip=limit((fold-.62)*3.2);
    const vignette=limit((s-105)/73);
    const d=limit(.89*Math.pow(depthFade,1.82)+(.078*fold+.036*flow+.045*key+.084*facing-.08)*depthFade
      +.09*fall-.218*min(1.16,shadows[k])-.072*(1-vignette));
    const col=enamel[(d*511)|0];
    // Narrow dashes of warm window light on the crowns of the folds.
    const gleam=lip*lip*limit((key+.44*swoop-.71)*2.5)*depthFade*limit((s-124)/48);
    const kiss=limit((fold+.99)*10);
    const line=(1-kiss)*limit(.6-.6*flow)*depthFade;
    const r=col[0]+gleam*19-line*27,green=col[1]+gleam*54-line*23,b=col[2]+gleam*49-line*13;
    raw[i]=r;raw[i+1]=green;raw[i+2]=b;t[i]=linear(r);t[i+1]=linear(green);t[i+2]=linear(b);
    continue;
   }
   const bright=.78+.52*facing+.027*f+.012*grain;
   const shadow=1-.65*min(.99,shadows[k]);
   let light=fall*bright*shadow;
   const w=limit(facing+.025*grain);
   const w4=w*w*w*w;
   const spec=moist*fall*shadow*(32*w4+64*w4**5+94*w4**15);
   const glow=light*(1.21-.23*light);
   const r=57+glow*(201+f*3)+spec;
   const green=30+light*((c===3?136:143)+f*4)+12*light*light+spec;
   const b=48+light*((c===3?110:102)+f*3)+15*light*light+spec;
   raw[i]=r;raw[i+1]=green;raw[i+2]=b;t[i]=linear(r);t[i+1]=linear(green);t[i+2]=linear(b);
  }
  if(painted){
   const palette=fuzz.geometry.attributes.color,attr=fuzz.geometry.userData.rgb;
   for(const group of ranges){
    const k=limit((group.depth-depth-103)/29)*limit((270-(group.depth-depth))/58);
    for(let i=group.base;i<group.base+38;i++){
     const j=i*3;
     for(let c=0;c<3;c++){
      const val=colors[j+c]*k+[80,48,80][c]*(1-k);
      attr[j+c]=val;palette.array[j+c]=linear(val);
      fuzz.geometry.attributes.position.array[j+c]=hair[j+c]*(c===2||k>.7?1:1.19);
     }
    }
   }
   palette.needsUpdate=true;fuzz.geometry.attributes.position.needsUpdate=true;
  }
  paint.needsUpdate=true;
 }
 // Sparse tapered outer hairs. The arc leaves the surface and follows
 // the canal so that its silhouette changes with the camera baseline.
 const hair=[],links=[],colors=[];
 for(let i=0;i<(painted?0:19);i++){
  const angle=rng()*tau,s=103+rng()*230;
  const sign=rng()>.5?1:-1;
  const len=rng()*15+10,turn=sign*(.09+.28*rng()),rise=1+rng()*6;
  const base=wall(c,s,angle),inward=axis(c,s).sub(base).normalize();
  const tint=rng()*.22+.81;
  const start=hair.length/3;
  for(let j=0;j<=10;j++){
   const p=j/10;
   const spot=wall(c,s-len*p,angle+turn*p*p).addScaledVector(inward,(rise+3)*sin(p*1.94)-1);
   const r=(.76-p*.54);
   for(const e of [-1,1]){
    hair.push(spot.x-r*e*sin(angle),spot.y+r*e*cos(angle),spot.z);
    colors.push(191*tint,120*tint,105*tint);
   }
   if(j){let n=start+2*j;links.push(n-2,n,n-1,n-1,n,n+1)}
  }
 }
 // Small tapered brushstrokes sit on the upper curve of the same wall,
 // never over a deposit. The depth buffer hides them behind the wax.
 if(painted)for(let k=0;k<4;k++){
  for(const [angle,dist,wide,height,col] of [
   [2.27,156,.32,2.65,[255,222,173]],[2.035,158,.065,1.85,[255,226,180]],
   [1.0,181,.25,1.5,[255,198,156]],[3.76,161,.17,1.45,[246,146,119]],
   [5.48,149,.18,1.67,[255,213,171]],[4.28,205,.27,1.44,[223,121,114]]
  ]){
   const base=hair.length/3;
   ranges.push({base,depth:dist+k*224});
   for(let i=0;i<=18;i++){
    const t=i/18,a=angle+wide*(t-.5)+.075*sin(k*3+angle);
    for(const side of [-1,1]){
     const s=dist+k*224+side*height*Math.sqrt(Math.max(0,4*t*(1-t)))+8*t+3*sin(4*t);
     const v=wall(c,s,a).lerp(axis(c,s),.011);
     hair.push(v.x,v.y,v.z);colors.push(...col);
    }
    if(i){const j=base+2*i;links.push(j-2,j,j-1,j-1,j,j+1)}
   }
  }
 }
 const fuzz=coloredMesh(hair,links,colors);
 mesh.add(fuzz);
 return {mesh,painted,contact,illuminate,dispose(){
  mesh.material.map?.dispose();
  for(const m of [fuzz,mesh]){m.geometry.dispose();m.material.dispose()}
 }};
}

return {lining};
})();
const __earModule11=(()=>{
// Same perspective camera and triangle meshes as WebGL, including depth
// testing. Used for browsers with disabled or very slow accelerated graphics.
const T=__earModule0;
class Software{
 constructor(canvas){
  this.ctx=canvas.getContext('2d',{alpha:false});
  this.pv=new T.Matrix4();this.mvp=new T.Matrix4();this.buf=new Float32Array(256);
 }
 resize(size){
  const n=this.n=Math.min(780,Math.ceil(size));
  this.ctx.canvas.width=this.ctx.canvas.height=n;
  this.image=this.ctx.createImageData(n,n);
  this.bytes=this.image.data;this.z=new Float32Array(n*n);
  this.cache=null;
 }
 render(scene,cam,revision){
  scene.updateMatrixWorld(true);
  this.pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  if(this.cache!==revision){
   new Uint32Array(this.bytes.buffer).fill(0xff1d1029);this.z.fill(-1);
   scene.traverseVisible(m=>{if(m.isMesh&&m.userData.fixed)this.paint(m)});
   if(!this.bg){this.bg=new Uint8ClampedArray(this.bytes.length);this.oldZ=new Float32Array(this.z.length)}
   if(this.bg.length!==this.bytes.length){this.bg=new Uint8ClampedArray(this.bytes.length);this.oldZ=new Float32Array(this.z.length)}
   this.cache=revision;this.bg.set(this.bytes);this.oldZ.set(this.z);
  }else{this.bytes.set(this.bg);this.z.set(this.oldZ)}
  scene.traverseVisible(m=>{if(m.isMesh&&!m.userData.fixed)this.paint(m)});
  this.ctx.putImageData(this.image,0,0);
 }
 paint(mesh){
  const matrix=this.mvp.multiplyMatrices(this.pv,mesh.matrixWorld).elements;
  const g=mesh.geometry,p=g.attributes.position.array,c=g.userData.rgb,idx=g.index.array;
  if(!c)return;
  if(this.buf.length<p.length)this.buf=new Float32Array(p.length+1024);
  const n=this.n,v=this.buf,z=this.z,out=this.bytes,dim=mesh.userData.dim??1;
  for(let i=0;i<p.length;i+=3){
   const a=p[i],b=p[i+1],d=p[i+2];
   const w=matrix[3]*a+matrix[7]*b+matrix[11]*d+matrix[15];
   const f=.5*n/w;
   v[i]=n*.5+f*(matrix[0]*a+matrix[4]*b+matrix[8]*d+matrix[12]);
   v[i+1]=n*.5-f*(matrix[1]*a+matrix[5]*b+matrix[9]*d+matrix[13]);
   v[i+2]=w>3?1/w:-1;
  }
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i]*3,b=idx[i+1]*3,d=idx[i+2]*3;
   const az=v[a+2],bz=v[b+2],dz=v[d+2];
   if(az<0||bz<0||dz<0)continue;
   const ax=v[a],ay=v[a+1],bx=v[b],by=v[b+1],cx=v[d],cy=v[d+1];
   if((ax<0&&bx<0&&cx<0)||(ax>=n&&bx>=n&&cx>=n)||(ay<0&&by<0&&cy<0)||(ay>=n&&by>=n&&cy>=n))continue;
   const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
   if(Math.abs(det)<1e-7)continue;
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(n-1,Math.floor(Math.max(ax,bx,cx)));
   const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(n-1,Math.floor(Math.max(ay,by,cy)));
   const ux=(by-cy)/det,uy=(cx-bx)/det,tx=(cy-ay)/det,ty=(ax-cx)/det;
   for(let y=y0;y<=y1;y++){
    let u=ux*(x0-cx)+uy*(y-cy),t=tx*(x0-cx)+ty*(y-cy);
    for(let x=x0,j=n*y+x0;x<=x1;x++,u+=ux,t+=tx,j++){
     if(u<-.00002||t<-.00002||u+t>1.00002)continue;
     const q=u*az,r=t*bz,l=(1-t-u)*dz,depth=q+r+l;
     if(z[j]>depth)continue;
     z[j]=depth;
     const w=dim/depth;
     for(let k=0;k<3;k++)out[j*4+k]=(q*c[a+k]+r*c[b+k]+l*c[d+k])*w;
     out[j*4+3]=255;
    }
   }
  }
 }
}

return {Software};
})();
const __earModule12=(()=>{
const T=__earModule0;
const {buildTool,buildStrand}=__earModule2;
const {lining}=__earModule10;
const {camera,atScreen,HALF}=__earModule1;
const {Software}=__earModule11;

const {sin,cos,min,max,hypot}=Math;
const X=new T.Vector3(1,0,0),Z=new T.Vector3(0,0,1);
const dimension=p=>max(p.px,p.py);

class World{
 constructor(canvas){
  this.canvas=canvas;
  this.scene=new T.Scene();this.scene.background=new T.Color(0x30111e);
  this.camera=camera();this.depth=0;this.revision=0;
  this.ray=new T.Raycaster();
  let gl=null;
  try{
   gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'});
   if(gl)this.renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true});
  }catch{}
  if(this.renderer)canvas.addEventListener('webglcontextlost',()=>{if(this.renderer&&this.view){this.optimize();this.draw()}});
  if(!this.renderer){
   if(gl){const c=canvas.cloneNode();canvas.replaceWith(c);this.canvas=c}
   this.fallback=new Software(this.canvas);
  }
  this.strand=buildStrand();this.scene.add(this.strand);this.strand.visible=false;
  this.tools=Array.from({length:6},(_,i)=>buildTool(i%3,i>=3));
  this.tools.forEach(t=>this.scene.add(t));
  this.pieces=[];this.dirtyLight=true;
 }
 resize(v){
  this.view=v;
  const {w,h,dpr}=v;
  if(this.renderer){this.renderer.setPixelRatio(dpr);this.renderer.setSize(w,h,false)}
  else this.fallback.resize(w*dpr);
 }
 optimize(){
  if(!this.renderer)return;
  const replacement=this.canvas.cloneNode();
  this.renderer.dispose();this.renderer=null;this.canvas.replaceWith(replacement);
  this.canvas=replacement;this.fallback=new Software(this.canvas);this.resize(this.view);
  // Match the reduced lining used on devices that start without WebGL.
  // Preserve every target, camera transform and gesture during the switch.
  const old=this.tunnel;
  if(old){
   this.scene.remove(old.mesh);old.dispose();
   this.tunnel=lining(this.canal,true,this.tunnel.painted);
   this.tunnel.mesh.traverse(m=>{m.userData.fixed=true});
   this.tunnel.contact(this.pieces);this.scene.add(this.tunnel.mesh);
   this.dirtyLight=true;
  }
 }
 setTool(id,x,y,angle,grip,visible=true,held=null,pro=false){
  const index=id+(pro?3:0);
  this.tools.forEach((m,i)=>m.visible=visible&&i===index);
  if(!visible)return;
  const t=this.tools[index],cam=this.camera;
  const point=held?.p.group.position;
  let z=point? -point.clone().applyMatrix4(cam.matrixWorldInverse).z:101;
  if(held&&!held.flying&&id!==1)z-=min(19,z*.18);
  if(held&&id===1)z+=8;
  if(held?.cut)z-=held.p.core?58:29;
  const d=max(22,z),q=d/(cam.projectionMatrix.elements[5]*HALF);
  const ofs=id===1?12:id===0?4:0;
  t.position.copy(atScreen(cam,x-ofs*cos(angle),y-ofs*sin(angle),d));
  t.quaternion.copy(cam.quaternion);
  t.rotateZ(-angle);t.rotateY(-.88);
  t.scale.set(q*1.1,q*.95,q*.95);t.userData.close?.(grip);
  if(id===0)t.children[0].position.z=held?-grip*40:0;
 }
 draw(){
  if(this.dirtyLight){
   this.tunnel.illuminate(this.camera,this.depth);
   this.revision++;this.dirtyLight=false;
  }
  if(this.renderer)this.renderer.render(this.scene,this.camera);
  else this.fallback.render(this.scene,this.camera,this.revision);
 }
}

return {World};
})();
const __earModule13=(()=>{
// Two different constructions in canal coordinates. A thin angular sleeve
// uses depth/azimuth, while the occlusive plug is sampled along the axis.
const {wall,axis,limit:clamp,easing,moveCamera,camera}=__earModule1;
const {random}=__earModule3;
const {patches}=__earModule6;
const {CANAL,discard,labels:baseLabels}=__earModule4;

const labels={...baseLabels,amber:'软耵聍'};
const {cos,sin,PI,hypot,atan2,min,max,abs,exp,sqrt}=Math,TAU=2*PI;
const arc=(x,y)=>atan2(sin(x-y),cos(x-y));
function record(kind,n,id,phase){
 return {kind,n,id,phase,table:[],indices:[],h:new Float32Array(n*n),remaining:1,loose:0,lift:0,gone:false,freed:0,ready:false,strokes:0,out:0,broken:false,steps:kind==='flake'?2:3};
}
function seal(p){
 p.mass=0;
 for(let i=0;i<p.h.length;i++)if(p.h[i]>0){p.indices.push(i);p.mass+=p.h[i]}
 p.start=p.mass;p.original=p.h.slice();
 return p;
}
function locus(a,s,r){
 const mid=axis(CANAL,s);
 return mid.lerp(wall(CANAL,s,a),r);
}
function point(p,i,height=p.h[i]){
 const b=p.table[i];
 if(p.kind==='flake'){
  // Lift the lip at the front, leaving the deep half and both sides of
  // a single-sheet tug in place. Adjacent borders use the same curl.
  const tug=p.out*b.compliance;
  const q=b.base.clone().addScaledVector(b.dir,b.gap+height+tug*(9+4*b.v));
  q.z+=tug*(14+6*b.v);
  return q.addScaledVector(b.rise,b.free);
 }
 // Narrow rounded front and back shoulders transition into a wedged middle.
 // A cut in the face uncovers material further *inside* the same bent tube.
 const peel=(b.free||0)*easing((b.r-.62)/.32);
 const s=b.back-height-peel*1.2-p.out*29;
 const lead=clamp((162-s)/48),tail=clamp((s-222)/44);
 const k=1-.054*lead**2-.081*tail**2;
 // A released contact only lifts the outer skin of a rigid plug. Its
 // entire face and every column thickness are unchanged during unlocking.
 return locus(b.a,s+(p.offset||0),b.r*k*(1-peel*.015));
}
function flank(a,t){
 return 169+10*sin(2*a+t)+6*cos(5*a-1.8*t)+4*sin(11*a+t)+2.6*sin(21*a)+1.65*cos(39*a-t);
}
function rear(a,t){
 return 286+23*sin(3*a-t)+11*cos(5*a+t)+8*sin(10*a-t)+4.2*cos(28*a+t);
}
// Angular boundaries are shared. At any axial fraction the next strip
// starts exactly on this one's moving seam, including the 2 PI seam.
function sleeve(round,opt={}){
 const depth=opt.depth||0;
 const rnd=random(74203+round*44159),phase=rnd()*TAU;
 const count=opt.slices||7+round%3,weights=Array.from({length:count},()=>.56+rnd()*.88);
 const sum=weights.reduce((a,b)=>a+b,0);
 const cuts=[phase];
 for(const w of weights)cuts.push(cuts.at(-1)+w*TAU/sum);
 const boundary=(a,v)=>a+(opt.spiral||0)*v+.176*sin(5*v+.6*phase)+.149*v+.068*sin(3*a+v*8+phase)+.024*cos(21*v+6*a)+.011*cos(43*v+7*a);
 const list=[];
 for(let j=0;j<count;j++){
  const n=51,p=record('flake',n,j,rnd()*TAU);
  const span=cuts[j+1]-cuts[j],worn=.6+.47*rnd();
  p.tone=opt.tone||0;p.sleevePhase=phase;p.s=depth+221;p.rx=span*43;p.ry=46;
  const mid=boundary((cuts[j]+cuts[j+1])/2,.46);
  p.root=wall(CANAL,p.s,mid);
  p.center=locus(mid,p.s,.965);p.worth=span*88/TAU;
  for(let y=0;y<n;y++){
   const v=clamp((y-1)/(n-3)),a0=boundary(cuts[j],v),a1=boundary(cuts[j+1],v);
   for(let x=0;x<n;x++){
    const u=clamp((x-1)/(n-3));
    // Adjacent sheets meet along the same curved border with one raised edge.
    const a=a0+(a1-a0)*u;
    const k=p.phase,offset=(opt.sweep||0)*cos(a+phase);
    const front=opt.width?max(151,flank(a,phase)+offset+(1-opt.width)*36):flank(a,phase);
    const end=opt.width?min(328,front+max(42,(rear(a,phase)-flank(a,phase))*opt.width*(1+.17*cos(2*a-phase)))):rear(a,phase);
    const s=depth+front+(end-front)*v;
    const base=wall(CANAL,s,a),dir=axis(CANAL,s).sub(base).normalize();
    const b=sin(8*a+3*v+phase)+.56*sin(19*a-4*v);
    const grain=sin(43*a+v*12)*cos(s*.47+3*b)+.43*cos(92*a+11*v+phase);
    const lip=1-easing(v/(.23+.08*sin(7*a+phase)));
    const side=(1-easing(u/.17))*(.48+.38*sin(10*v+k));
    // Each lamella tapers into the substrate then curls up into a torn lip.
    const fold=2.47*v-.68*u+.23*sin(6*a+k)+.1*sin(17*a-2*v)+.046*cos(32*a+k);
    const wave=fold-Math.floor(fold);
    const lobe=clamp(.8+.31*cos(9*a-3*v+k)+.17*sin(21*a+2*v)+.11*grain);
    const ridge=lobe*easing(wave/.092)*(1-easing((wave-.092)/.27));
    const crease=clamp(1-abs(wave-.018)/.075)*lobe;
    const margin=min(u,1-u),mix=easing(margin/.09);
    // Both end columns meet on one cross-section, even at the wrap seam.
    const toe=.19+(7.7+2.3*b+1.6*cos(11*a+phase))*lip;
    const raw=.19+(8+2.8*b+1.9*cos(11*a+k))*lip*worn+5.2*side;
    const gap=(toe+(raw-toe)*mix)*sqrt(opt.thickness||1);
    const thick=(2.1+.79*sin(12*a+3*v)+.46*grain+6*ridge+1.6*side)*worn;
    const shared=2.3+.41*sin(12*a+3*v)+.33*grain;
    const compliance=easing(margin/.22);
    const curl=1-easing(v/(.405+.055*sin(6*a+phase)));
    const rise=dir.clone().multiplyScalar(curl*(7.7+1.15*cos(7*a+phase)+.9*sin(12*a)));
    rise.z+=curl*(5.1+1.3*sin(8*a+phase)+1.8*lip);
    p.table.push({a,s,base,dir,gap,u,v,t:clamp(max(1-v,1-u,u)),grain,ridge,crease,side,lip,b,
     rise,curl,compliance});
    if(x&&x<n-1&&y&&y<n-1)p.h[p.table.length-1]=max(.6,shared+mix*(thick-shared))*(opt.thickness||1);
   }
  }
  // A continuous root runs along the outer lip. It can be freed from
  // any point on this strip, including in a sweep from a neighbouring one.
  const at=(u,v)=>(1+Math.round(v*(n-3)))*n+1+Math.round(u*(n-3));
  p.bonds=[{j:0,cell:at(.5,0),released:false,age:0,origin:.5}];
  p.middle=at(.5,.47);
  for(const b of p.table){b.seat=p.bonds[0];b.free=0}
  list.push(seal(p));
 }
 for(const p of list){
  const left=list[(p.id+count-1)%count],right=list[(p.id+1)%count];
  for(const b of p.table)b.near=(b.u<.5?left:right).bonds[0];
 }
 return list;
}
function channel(a,opening,phase,shape=.445,width=.481,notch=0){
 const w=arc(a,opening);
 const angle=w+.083*sin(6*w+.74*phase)+.044*cos(12*w+phase);
 const gap=exp(-((angle/width)**2));
 return .998-notch*exp(-((arc(w,2.67)/.49)**2))-gap*(shape+.048*cos(9*a+phase)+.033*sin(15*a-phase))-.011*(1+sin(5*a))*(.5+.5*sin(3*a+phase));
}
// Smooth seeded variation at several scales breaks up parallel ridges.
function mottling(rnd){
 const size=128,grid=Float32Array.from({length:size*size},()=>rnd()*2-1);
 return (x,y)=>{
  const i=Math.floor(x),j=Math.floor(y),sx=easing(x-i),sy=easing(y-j);
  const value=(u,v)=>grid[(u&127)+size*(v&127)];
  return (1-sy)*((1-sx)*value(i,j)+sx*value(i+1,j))+sy*((1-sx)*value(i,j+1)+sx*value(i+1,j+1));
 };
}
function stopper(round,opt={}){
 const rnd=random(4502+round*65099),phase=rnd()*TAU;
 const opening=opt.opening!==undefined?opt.opening+(opt.rot||0):(round?rnd()*2.34+.37:.82);
 const n=119,p=record('plug',n,0,phase),noise=mottling(rnd);
 p.offset=opt.depth||0;p.shape=opt.shape;p.width=opt.arc*(opt.variant||1)||.481;p.notch=opt.notch;p.fossil=opt.fossil;p.gold=opt.gold;p.opening=opening;p.s=p.offset+181;p.rx=68;p.ry=61;p.worth=88;
 p.center=axis(CANAL,p.s);p.root=wall(CANAL,p.s,opening+PI);
 p.seats=[];p.arcCount=96;p.load=new Float32Array(p.arcCount);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=(2*x/(n-1)-1)*1.04,v=(2*y/(n-1)-1)*1.04;
  const a=atan2(v,u),r=hypot(u,v),outer=channel(a,opening,phase,p.shape,p.width,p.notch),t=r/outer;
  const k=phase;
  const w=u+.085*cos(v*6+k)+.046*sin(9*u-3*v);
  const z=v+.12*sin(u*4+k)+.048*cos(v*8+u*3);
  const folds=sin(8*w+4*z+k)+.62*cos(10*z-7*w-k)+.32*sin(14*w+9*z);
  const swirl=9*z-4*w+3.1*sin(3*w+2*z+k)+.48*cos(10*z-k);
  const seam=exp(-10*abs(sin(swirl)));
  const fleck=noise(u*39,v*38);
  const grain=.56*noise(17*w,17*z)+.55*fleck+.28*noise(67*u,64*v);
  const lumps=noise(4*w,4*z);
  const broad=exp(-((u+.15)**2*4+(v+.12)**2*3.8));
  const rolled=1-sqrt(max(0,1-min(1,t)**3));
  const bed=clamp(.62-.94*v+.35*u);
  const relief=opt.relief||0;
  const front=143-relief*(22*broad+11*folds+14*lumps)+20*bed-29*broad+10*rolled+5.4*folds+3.3*sin(swirl)+5.7*seam+1.95*grain+10*lumps;
  const back=244+relief*20-21*rolled+6*cos(5*u+k)*sin(v*5)+3*folds;
  const i=p.table.length;
  p.table.push({a,r,u,v,t,back,grain,folds,seam,swirl,front,lumps,fleck});
  if(r>outer)continue;
  const edge=clamp((outer-r)/.026);
  p.h[i]=max(3,(back-front)*sqrt(edge));
  if(r>.94){
   const j=Math.floor((a+PI)/TAU*p.arcCount)%p.arcCount;
   p.load[j]+=p.h[i];p.seats.push({i,j});
  }
 }
 p.anchors=p.load.reduce((sum,w)=>sum+(w>0),0);
 // Split the supported circumference by its actual contact size, starting
 // at the natural opening. The gaps and local shape vary from visit to visit.
 const ordered=p.seats.slice().sort((a,b)=>angle(p.table[a.i].a)-angle(p.table[b.i].a));
 function angle(a){return (a-opening+TAU*2)%TAU}
 p.middle=(n*n-1)/2;
 const count=opt.contacts||6;
 p.bonds=Array.from({length:count},(_,j)=>{
  const edge=f=>angle(p.table[ordered[Math.floor(f*(ordered.length-1))].i].a);
  return {j,a:opening+edge((j+.5)/count),lo:edge(j/count),hi:edge((j+1)/count),released:false};
 });
 for(const cell of p.table){
  cell.angle=angle(cell.a);
  cell.seat=p.bonds.find(b=>cell.angle<=b.hi)||p.bonds.at(-1);
  cell.wall=cell.angle>=p.bonds[0].lo-.04&&cell.angle<=p.bonds.at(-1).hi+.04;
  cell.free=0;
 }
 seal(p);
 for(const bond of p.bonds){
  let score=Infinity;
  for(const i of p.indices){
   const b=p.table[i];if(b.seat!==bond)continue;
   const d=abs(arc(b.a,bond.a))+1.46*abs(b.r-.89);
   if(d<score){score=d;bond.cell=i}
  }
 }
 return p;
}
// Contact is local. Repeatedly scraping in a hole cannot weaken the
// opposite wall. Only the angular sectors actually touched lose their grip.
function attached(p){
 if(p.kind==='flake')return 1-p.freed/p.bonds.length;
 const now=new Float32Array(p.arcCount);
 for(const {i,j} of p.seats)if(!p.table[i].seat.released)now[j]+=p.h[i];
 let sum=0;
 for(let i=0;i<now.length;i++)if(p.load[i])sum+=clamp((now[i]/p.load[i]-.28)/.72);
 return sum/p.anchors;
}
function shadows(list){
 const result=[];
 for(const p of list){
  if(p.kind==='flake'){
   result.push({root:p.root,center:p.center,kind:'flake',rx:p.rx,ry:p.ry,
    get gone(){return p.gone},get lift(){return p.lift},get remaining(){return p.remaining*(p.ready?.24:1)}});
   for(const f of [.12,.38,.63,.87]){
    const b=p.table[p.n*2+Math.round(f*p.n)];
    result.push({root:b.base,center:b.base,rx:13,ry:12,kind:'flake',
     get gone(){return p.gone},get lift(){return p.lift},get remaining(){return p.remaining*(1-b.free)}});
   }
   continue;
  }
  for(let j=0;j<24;j++){
   const a=TAU*j/24;
   if(channel(a,p.opening,p.phase,p.shape,p.width,p.notch)<.932)continue;
   const root=wall(CANAL,p.offset+162+16*clamp(.62-sin(a)),a);
   const near=p.seats.filter(b=>abs(arc(p.table[b.i].a,a))<.215);
   const sum=near.reduce((n,b)=>n+p.original[b.i],0);
   if(!sum)continue;
   result.push({root,center:root,kind:'plug',rx:23,ry:21,
    get gone(){return p.gone},get lift(){return p.lift},
    get remaining(){return near.reduce((n,b)=>n+p.h[b.i]*(1-p.table[b.i].free),0)/sum}});
  }
 }
 return result;
}
function fallout(round,mode,phase,opt={}){
 const depth=opt.depth||0;
 const rng=random(74379+round*5723);
 const eye=camera();moveCamera(eye,CANAL,depth);
 const grains=[];
 // Crumbs rest on the floor just in front of the deposit. Do not seed the
 // middle of the tube, the wall behind the plug or outside the viewport.
 for(let i=0;i<1400&&grains.length<(opt.grain??(mode==='ring'?13:15));i++){
  const a=4.49+(rng()+rng()-1)*(opt.spread||(mode==='mix'?1.47:.82));
  const rad=(1.22+rng()**1.72*2.85)*(opt.fine?.73:1);
  const s=depth+(mode==='mix'?144+32*rng():mode==='ring'?Math.min(157,flank(a,phase)-rad-1.5)-14*rng():137+15*rng());
  const pos=wall(CANAL,s,a);
  const dir=axis(CANAL,s).sub(pos).normalize();
  pos.addScaledVector(dir,rad*.32);
  const q=pos.clone().project(eye);
  if(hypot(q.x,q.y)>.938||grains.some(g=>pos.distanceTo(g.pos)<.94*(rad+g.rad)))continue;
  grains.push({pos,rad,angle:a,tone:rng(),s,mode,gone:false});
 }
 return grains;
}
// A jacket and its substrate use the same sampled front vertices, camera
// origin and seed. Removing a column exposes the corresponding hard face.
function jacket(opt){
 const s=opt.support,plug=stopper(s.seed,s),n=plug.n;
 const p={kind:'amber',style:1,phase:plug.phase,n,rows:n,table:[],id:0,start:0,
  root:plug.root,center:plug.center,rx:47,ry:35,remaining:1,lift:0,worth:88,h:new Float32Array(n*n)};
 for(let i=0;i<plug.table.length;i++){
  const b=plug.table[i],{u:x,v:y,t,grain,folds,swirl,lumps}=b;
  const base=point(plug,i),dir=base.clone().set(0,0,1);
  const r=opt.cover===1?hypot((x-.2)*1.43,(y+.14+.2*sin(x*4))*.96):
   hypot((x+.15)*.98,(y-.14)*1.17);
  const edge=clamp(min((.975-t)*8,(.94-r+.09*folds+.044*grain)*4));
  const h=plug.h[i]?edge*(opt.cover===1?14:22)*(.86+.13*folds+.09*lumps+.08*cos(swirl)):0;
  p.h[i]=max(0,h);p.start+=p.h[i];
  p.table.push({base,dir,grain,u:(x+1)*.5,v:(y+1)*.5});
 }
 p.mass=p.start;p.original=p.h.slice();return [p];
}
function layout(round=0,mode='ring',opt={}){
 const list=opt.cover?jacket(opt):mode==='ring'?sleeve(round,opt):mode==='mix'?patches(opt):[stopper(round,opt)];
 return {list,grains:fallout(round,mode,list[0].sleevePhase,opt)};
}

return {CANAL,attached,discard,labels,layout,locus,point,shadows,sleeve,stopper};
})();
const __earModule14=(()=>{
const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
const mix=(a,b,u)=>a+(b-a)*u;
const {sin,cos,hypot,exp,abs,max,min,floor,sqrt,PI}=Math;
function random(seed){
 return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
}

return {clamp,mix,random};
})();
const __earModule15=(()=>{
const {random,clamp}=__earModule14;
const {sin,cos,PI}=Math;
// The skyline is rendered once at each viewport size.
function twilight(el){
 const g=el.getContext('2d'),w=el.clientWidth,h=el.clientHeight,ratio=Math.min(devicePixelRatio,2);
 el.width=w*ratio;el.height=h*ratio;g.scale(ratio,ratio);
 const rng=random(317),grad=g.createLinearGradient(0,0,0,h);
 ['#181d48','#353776','#7261ac','#e891ab','#512f6d'].forEach((c,i)=>grad.addColorStop([0,.35,.59,.81,1][i],c));
 g.fillStyle=grad;g.fillRect(0,0,w,h);
 const glow=(x,y,r,c)=>{
  const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');
  g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r);
 };
 glow(w*.78,h*.72,h*.56,'#ffb5a75e');
 for(let i=0;i<Math.min(310,w*h/4600);i++){
  const x=rng()*w,y=rng()*.68*h,r=.5+rng()**3*1.5;
  g.fillStyle=['#ffd694bf','#fff9e0','#dbcbffaf'][i%3];
  if(i%11){
   g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();continue;
  }
  glow(x,y,r*14,'#ffe8cb65');
  g.beginPath();
  for(let j=0;j<8;j++){
   const l=(j%2?.99:5)*r;
   g.lineTo(x+.7*cos(j*PI/4)*l,y+sin(j*PI/4)*l);
  }
  g.closePath();g.fillStyle='#ffe4a4eb';g.fill();
 }
 for(let i=0;i<15;i++){
  const x=w*rng(),y=h*(.53+rng()*.23),r=w*(.04+rng()*.19);
  g.fillStyle='#ffd6e114';g.beginPath();
  g.moveTo(x-r,y);g.bezierCurveTo(x-r*.6,y+2,x-r*.4,y-r*.12,x-r*.21,y-r*.05);
  g.bezierCurveTo(x+r*.12,y-r*.14,x+r*.1,y+r*.015,x+r,y);
  g.quadraticCurveTo(x,y+5,x-r,y);g.fill();
 }
 for(let i=0;i<2;i++){
  g.beginPath();g.moveTo(0,h);
  for(let x=0;x<w+36;x+=34){
   g.lineTo(x,h*(.725+i*.059+.029*sin(x*.019+i)+.032*sin(x*.0071-i)+.028*rng()));
  }
  g.lineTo(w,h);g.fillStyle=['#74619b','#574d89'][i];g.fill();
 }
 const u=Math.min(1.6,Math.max(.56,h/820));
 for(let d=0;d<3;d++){
  for(let x=-35;x<w;){
   const b=(22+48*rng())*u*(d+1)*.81,y=(.73+d*.095+rng()*.085)*h;
   const base=['#56447b','#373564','#21234d'][d];
   g.fillStyle=base;g.fillRect(x,y,b+1,h);
   g.fillRect(x+b*.18,y-b*.17,b*.11,b*.24);
   if(d||rng()<.5){
    g.beginPath();g.moveTo(x-5,y+1);g.lineTo(x+b*.5,y-b*(.14+rng()*.26));g.lineTo(x+b+4,y+1);g.fill();
   }
   if(rng()<.17){
    g.fillRect(x+b*.76,y-44*u,1.7*u,45*u);g.fillRect(x+b*.76-9*u,y-38*u,19*u,1.7*u);
   }
   const ww=Math.max(2,3.7*u*(d+1));
   for(let j=x+b*.14;j<x+b*.92-ww;j+=ww*2.15)for(let k=y+ww;k<h;k+=ww*2.9){
    if(rng()<.59)continue;
    g.fillStyle=rng()<.6?'#ffcb86be':'#f9a09d80';g.fillRect(j,k,ww,ww*1.37);
    if(rng()<.3)glow(j+ww*.5,k+ww*.6,ww*2.7,'#ffb57c4b');
   }
   x+=b;
  }
 }
 const mist=g.createLinearGradient(0,h*.78,0,h);mist.addColorStop(0,'#17123700');mist.addColorStop(1,'#161234ac');
 g.fillStyle=mist;g.fillRect(0,0,w,h);
}
function wave(el,t,clarity,playing){
 const g=el.getContext('2d');g.clearRect(0,0,400,132);
 const color=g.createLinearGradient(0,0,400,0);
 ['#ffc9a4','#fff6ca','#bcffe7'].forEach((c,i)=>color.addColorStop(i*.5,c));
 g.strokeStyle=color;g.lineWidth=6;g.lineCap='round';
 const v=(playing?.48+clarity*.52:0);
 g.beginPath();
 for(let j=0;j<39;j++){
  const x=10+10*j,k=sin(PI*j/38),y=1+v*(4+k*(22+15*sin(t*4+j*.37)+14*cos(t*2-j*1.37)+10*sin(t*2.5+j*.8)));
  g.moveTo(x,66-y);g.lineTo(x,66+y);
 }
 g.stroke();
}
const shades=['#de9548','#ed9b22','#ad5a22','#faca79'];
function chips(g,f,tip,fade,t){
 g.clearRect(0,0,400,400);
 if(fade>=1)return;
 if(tip){
  g.save();g.translate(tip.x,tip.y);g.rotate(-t*5);g.lineWidth=1.05;
  for(let i=0;i<6;i++){
   g.rotate(PI/3);
   g.beginPath();g.moveTo(8,1);g.quadraticCurveTo(20,14,42+6*(i%3),-5);
   g.strokeStyle=i%2?'#fff8da99':'#ffffef4a';g.stroke();
  }
  g.restore();
 }
 for(const p of f.grains){
  const z=p.z,r=p.r*(1-z*.55)*(1-fade);
  if(r<.35)continue;
  const x=p.x+fade*(200-p.x),y=p.y+fade*fade*200;
  if(z>.08){
   g.beginPath();g.moveTo(x,y);g.lineTo(x-p.vx*.025,y-p.vy*.025);
   g.strokeStyle='#fff0b09c';g.lineWidth=Math.min(r,2);g.stroke();
  }
  g.save();g.translate(x,y);g.rotate(p.spin);g.scale(r,r*p.tilt);
  g.beginPath();g.moveTo(-1,-.2);g.lineTo(-.58,-.93);g.lineTo(.58,-.87);g.lineTo(1,.02);g.lineTo(.51,1.12);g.lineTo(-.7,.73);g.closePath();
  g.fillStyle=shades[p.k];g.lineWidth=.42;g.strokeStyle='#743011b0';g.stroke();g.fill();
  g.fillStyle='#ffefae';g.beginPath();g.moveTo(-1,-.2);g.lineTo(-.58,-.93);g.lineTo(.58,-.87);g.lineTo(.27,-.3);g.fill();
  g.restore();
 }
}

return {chips,twilight,wave};
})();
const __earModule16=(()=>{
// All audio is local and procedurally generated. No microphone or sound downloads.
class Foley {
 enabled=true;
 volume=.56;
 asmr=false;
 unlock(){
  if(!this.enabled)return;
  try{
   if(!this.ctx){
    let c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
    this.main=c.createGain();this.main.gain.value=this.volume;this.main.connect(c.destination);
    this.noise=c.createBuffer(1,c.sampleRate,c.sampleRate);
    const a=this.noise.getChannelData(0);
    for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
   }
   if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
  }catch{}
 }
 set(value){
  this.enabled=value;
  if(value)this.unlock();
  if(this.ctx)this.main.gain.setTargetAtTime(value?this.volume:0,this.ctx.currentTime,.02);
 }
 env(node,level,len,delay=0,x=0,attack=.015){
  const c=this.ctx,t=c.currentTime+delay,g=c.createGain();
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(level,t+attack);
  g.gain.exponentialRampToValueAtTime(.0001,t+len);
  if(c.createStereoPanner){
   const pan=c.createStereoPanner();pan.pan.value=Math.max(-.7,Math.min(.7,x/360));node.connect(g).connect(pan).connect(this.main);
  }else node.connect(g).connect(this.main);
  return t;
 }
 tone(start,end,level,len,delay=0,x=0){
  if(!this.ctx||!this.enabled)return;
  let osc=this.ctx.createOscillator(),t=this.env(osc,level,len,delay,x,.006);
  osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+len*.65);
  osc.start(t);osc.stop(t+len);
 }
 brush(freq,q,level,len,delay=0,x=0){
  if(!this.ctx||!this.enabled)return;
  let c=this.ctx,src=c.createBufferSource(),f=c.createBiquadFilter();
  src.buffer=this.noise;src.loop=true;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;src.connect(f);
  let t=this.env(f,level,len,delay,x,Math.min(len*.12,.09));
  src.start(t,Math.random()*.7);src.stop(t+len);
 }
 touch(tool,x){
  if(tool===0){this.tone(1080,653,.04,.081,.04,x);this.brush(2360,2,.16,.093,.04,x)}
  else if(tool===1){this.brush(1010,.67,.17,.33,0,x);this.brush(2720,1.6,.10,.27,.025,x)}
  else {this.brush(610,1.25,.14,.75,.02,x);this.tone(186,270,.026,.61,0,x)}
 }
 rub(tool,x,kind,speed=.5){
  const v=Math.min(1.35,.45+speed);
  if(kind==='grit'){
   for(let i=0;i<4;i++)this.brush(910+Math.random()*3500,1.8,.13*v,.035,i*.016,x+i*4);
   return;
  }
  if(kind==='amber'){
   this.tone(215+speed*104,96,.068*v,.135,0,x);
   this.brush(840+speed*1240,2,.13*v,.091,.02,x);return;
  }
  if(kind==='flake'){
   this.brush(2460+speed*940,1.4,.14*v,.102,0,x);this.brush(1670,1,.124,.076,.038,x);return;
  }
  if(kind==='lint'){this.brush(1400,.72,.105,.28,0,x);return}
  if(kind==='plug'){this.brush(360+speed*230,.85,.19*v,.16,0,x);this.brush(1740+speed*460,1.8,.08*v,.06,.03,x);return}
  if(kind==='wet'){this.brush(500,1.72,.105,.32,0,x);this.tone(330+Math.random()*60,262,.031,.15,.05,x);return}
  if(tool===2)this.brush(820,1.2,.095,.28,0,x);
  else {
   this.brush(800+Math.random()*850,1.1,tool===1?.12:.085,.16,0,x);
   this.brush(2800,2,.041,.09,.025,x);
  }
 }
 pop(tool,x,kind){
  if(kind==='flake'){
   this.brush(2150,1,.24,.16,0,x);this.brush(3490,1,.14,.07,.042,x);return;
  }
  if(kind==='wet'){this.tone(325,133,.108,.17,0,x);this.tone(439,213,.059,.13,.09,x);return}
  if(kind==='lint'){this.brush(1234,.8,.14,.22,0,x);this.tone(542,730,.042,.18,.065,x);return}
  if(kind==='plug'){this.tone(194,95,.115,.219,0,x);this.brush(815,1,.18,.15,0,x);return}
  this.tone(tool===2?600:270,tool===2?115:586,.186,.13,0,x);
  this.brush(620,1.2,.165,.12,0,x);
  this.tone(946,827,.03,.15,.053,x);
 }
 peel(x){
  for(let i=0;i<6;i++)this.brush(1400-i*150,1.6,.165,.114,i*.043,x-i*7);
  this.tone(440,83,.19,.24,.23,x);this.brush(115,.75,.22,.29,.22,x);
 }
 click(){if(!this.asmr)this.tone(573,730,.084,.129)}
 win(){if(this.asmr)return;[523.25,659.26,783.99,1046.5].forEach((v,i)=>this.tone(v,v,.105,.81,.145*i))}
}

class Soundtrack{
 constructor(el,button,slider,fx){
  const $=s=>document.querySelector(s);
  const tracks=[['soda','弹珠汽水','木琴 · 112'],['porch','午后阳台','波萨诺瓦 · 98'],['metro','霓虹快线','电子律动 · 124'],['honey','蜂蜜拿铁','摇摆爵士 · 87'],['evening','晚风','轻钢琴 · 60']];
  this.index=0;this.shuffle=true;this.fx=fx;
  this.el=el;this.button=button;this.slider=slider;
  this.enabled=true;this.level=22;this.started=false;
  try{
   this.enabled=localStorage.getItem('ears.music')!=='off';
   this.shuffle=localStorage.getItem('ears.shuffle')!=='no';
   this.index=Number(localStorage.getItem('ears.song'))||0;
   if(!tracks[this.index])this.index=0;
   fx.volume=Math.max(0,Math.min(1,Number(localStorage.getItem('ears.fx')??.56)));
   const n=Number(localStorage.getItem('ears.level'));
   if(n>=1&&n<=100)this.level=n;
  }catch{}
  const choose=(i,play=true)=>{
   this.index=i;el.src='./'+tracks[i][0]+'.mp3';
   this.refresh();if(play)this.start();
  };
  const next=()=>choose((this.index+1+Math.floor(Math.random()*(tracks.length-1)))%tracks.length);
  tracks.forEach(([,title,genre],i)=>{
   const item=document.createElement('button');
   item.innerHTML='<b>0'+(i+1)+'</b><span>'+title+'</span><small>'+genre+' BPM</small>';
   item.onclick=()=>{this.enabled=true;choose(i)};
   $('#songs').append(item);
  });
  $('#mixMode').onclick=()=>{this.shuffle=!this.shuffle;this.refresh()};
  $('#skipSong').onclick=()=>{this.enabled=true;next()};
  $('#asmr').onclick=()=>{
   this.enabled=!this.enabled;
   if(this.enabled)this.start();else{el.pause();if(!fx.enabled)$('#audio').click()}
   this.refresh();
  };
  $('#fxLevel').oninput=e=>{
   fx.volume=Number(e.target.value)/100;
   if(!fx.enabled)$('#audio').click();else fx.set(true);
   fx.brush(1010,.8,.1,.16);this.refresh();
  };
  el.onended=()=>{if(this.shuffle&&this.enabled)next()};
  document.addEventListener('new-visit',e=>{if(e.detail.advance&&this.started&&this.enabled&&this.shuffle)next()});
  slider.oninput=()=>{this.level=Number(slider.value);this.enabled=true;this.start();this.refresh()};
  button.onclick=()=>{$('#soundDesk').showModal();this.start()};
  $('#soundDesk .cta').onclick=()=>$('#soundDesk').close();
  choose(this.index,false);
  el.onplaying=()=>button.classList.add('playing');
  el.onpause=()=>button.classList.remove('playing');
  el.onerror=()=>{this.enabled=false;this.refresh();button.title='音乐加载失败，点按重试'};
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)el.pause();
   else if(this.started&&this.enabled)this.start();
  });
 }
 refresh(){
  const text='音乐与音效';
  const $=s=>document.querySelector(s);
  this.fx.asmr=!this.enabled;
  this.el.loop=!this.shuffle;
  $('#mixMode').textContent=this.shuffle?'随机播放':'单曲循环';
  $('#asmr').setAttribute('aria-pressed',String(!this.enabled));
  $('#fxValue').textContent=Math.round(this.fx.volume*100)+'%';$('#fxLevel').value=Math.round(this.fx.volume*100);
  [...$('#songs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===this.index&&this.enabled)));
  try{
   localStorage.setItem('ears.song',this.index);localStorage.setItem('ears.shuffle',this.shuffle?'yes':'no');
   localStorage.setItem('ears.fx',this.fx.volume);
  }catch{}
  this.button.title=text;
  this.button.setAttribute('aria-label',text);this.button.setAttribute('aria-pressed',String(this.enabled));
  this.button.querySelector('use').setAttribute('href',this.enabled?'#note':'#silent');
  this.slider.value=this.level;
  document.querySelector('#musicValue').textContent=this.level+'%';
  if(this.gain)this.gain.gain.setTargetAtTime(this.level/100,this.ctx.currentTime,.055);
  else this.el.volume=this.level/100;
  try{localStorage.setItem('ears.music',this.enabled?'on':'off');localStorage.setItem('ears.level',this.level)}catch{}
 }
 start(){
  if(!this.enabled||document.hidden)return;
  const player=this.el;
  if(!this.started){
   this.started=true;
   try{
    this.ctx=new (window.AudioContext||window.webkitAudioContext)();
    const g=this.ctx.createGain();g.gain.value=this.level/100;g.connect(this.ctx.destination);
    this.ctx.createMediaElementSource(player).connect(g);this.gain=g;player.volume=1;
   }catch{player.volume=this.level/100}
  }
  if(this.ctx?.state==='suspended')this.ctx.resume().catch(()=>{});
  if(player.error)player.load();
  if(player.paused)player.play().catch(()=>{this.button.classList.remove('playing')});
 }
}

return {Foley,Soundtrack};
})();
const __earModule17=(()=>{
const {Foley}=__earModule16;
const {limit:clamp}=__earModule1;
const tracks=['雨夜钢琴','海边潮汐','林间鸟鸣','弹珠汽水','午后阳台','霓虹快线','蜂蜜拿铁','纯音效','月下弦'];
class Room{
 constructor(song){
  this.song=song;this.tracks=[song,null,null,...document.querySelectorAll('#artbox audio')];this.foley=new Foley();this.foley.volume=.78;this.track=0;this.on=true;
  this.amb=.37;this.tick=0;this.live=true;
 }
 unlock(){
  if(!this.on)return;
  this.foley.unlock();
  if(!this.foley.ctx)return;
  if(!this.ctx){
   const c=this.ctx=this.foley.ctx;
   this.level=c.createGain();this.level.connect(c.destination);
   this.ambience=Array.from({length:9},()=>{const g=c.createGain();g.gain.value=0;g.connect(this.level);return g});
   this.tracks.forEach((el,i)=>{
    if(!el)return;
    try{
     const music=c.createMediaElementSource(el),gain=c.createGain();
     gain.gain.value=i?.44:.55;music.connect(gain).connect(this.ambience[i]);
    }catch{el.volume=.16}
   });
   // Loop filtered noise at different periods. Each raindrop has its own
   // frequency and decay. The second wash follows the first as surf recedes.
   const noise=(out,cut,q,amp,rate)=>{
    const src=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*4,c.sampleRate);
    const samples=b.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    src.buffer=b;src.loop=true;
    const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.value=cut;
    const g=c.createGain();g.gain.value=amp;
    if(rate){
     const cycle=c.createOscillator(),amount=c.createGain();cycle.frequency.value=rate;amount.gain.value=amp*.81;
     cycle.connect(amount).connect(g.gain);cycle.start();
    }
    src.connect(f).connect(g).connect(out);src.start();
   };
   noise(this.ambience[0],1600,.51,.115,.091);noise(this.ambience[0],6000,1.1,.027,.23);
   noise(this.ambience[1],655,.48,.145,.1);noise(this.ambience[1],3550,.78,.093,.104);
   noise(this.ambience[2],1160,.94,.052,.15);
   this.change(this.track);this.mix();
   this.hand=c.createGain();this.hand.gain.value=0;this.hand.connect(this.foley.main);
   noise(this.hand,860,1.4,.45,.95);noise(this.hand,2300,.77,.14,1.32);
  }
  if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
  const el=this.tracks[this.track];if(el?.paused)el.play().catch(()=>{});
 }
 change(track){
  this.track=track;
  if(!this.ctx)return;
  this.ambience.forEach((g,i)=>g.gain.setTargetAtTime(i===track?1:0,this.ctx.currentTime,.09));
  this.tracks.forEach((el,i)=>{if(!el)return;if(i===track&&this.on)el.play().catch(()=>{});else el.pause()});
 }
 set(enabled){
  this.on=enabled;
  this.foley.set(enabled);
  if(enabled)this.unlock();else this.silence();
  this.mix();
 }
 silence(){this.tracks.forEach(el=>el?.pause())}
 mix(){
  if(this.ctx)this.level.gain.setTargetAtTime(this.on?this.amb:0,this.ctx.currentTime,.045);
 }
 suction(active){
  if(this.ctx)this.hand.gain.setTargetAtTime(active?.44:0,this.ctx.currentTime,.065);
 }
 ambienceTick(now){
  if(!this.on||!this.ctx||this.ctx.state!=='running'||now<this.tick)return;
  if(this.track===8){
   const c=this.ctx,bar=this.bar||0;
   const notes=[[0,7,12,14,16,19,14,12],[-3,4,9,12,16,14,9,7],[-5,2,7,11,14,19,16,14],[-7,0,7,11,14,12,7,4]][bar%4];
   const step=.285;
   notes.forEach((key,j)=>{
    const t=c.currentTime+j*step,base=261.63*2**(key/12);
    for(const harmonic of [1,2,3]){
     const o=c.createOscillator(),g=c.createGain();
     o.frequency.value=base*harmonic;
     g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime((j===0?.144:.091)/harmonic**2,t+.014);
     g.gain.exponentialRampToValueAtTime(.0001,t+1.75/harmonic);
     o.connect(g).connect(this.ambience[8]);o.start(t);o.stop(t+1.8);
    }
   });
   this.bar=bar+1;this.tick=now+step*8;return;
  }
  const bird=this.track===2;
  this.tick=now+(bird?1.4+Math.random()*3.3:.12+Math.random()*.53);
  if(this.track===1||this.track>=3)return;
  const c=this.ctx,hz=bird?1750+Math.random()*1050:400+Math.random()*1150;
  const length=bird?.18:.068;
  for(let i=0;i<(bird?3:1);i++){
   const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.24,f=hz*(1+i*.085);
   o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(bird?1.47:.51),t+length*.62);
   o.frequency.linearRampToValueAtTime(f*.8,t+length);
   g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(bird?.022:.013,t+.012);
   g.gain.exponentialRampToValueAtTime(.00001,t+length);
   o.connect(g).connect(this.ambience[this.track]);o.start(t);o.stop(t+length+.01);
  }
 }
 scrape(k,x,speed){
  const f=this.foley;
  f.rub(1,x-200,['flake','amber','plug','grit'][k],clamp(speed/220,.18,1.4));
  if(k===0||k===3)f.brush(2600+Math.random()*1300,.96,.12,.043,0,x-200);
 }
 peel(x,tear){
  if(tear){this.foley.brush(2620,1,.25,.11,0,x-200);this.foley.tone(430,134,.08,.125)}
  else this.foley.peel(x-200);
 }
 finish(){
  this.suction(false);
  
  this.foley.brush(660,.49,.18,1.06,.07);
  [493.88,739.99,987.77].forEach((f,j)=>this.foley.tone(f,f,.058,.94,j*.17+.1));
 }
}

return {Room,tracks};
})();
const __earModule18=(()=>{
// A conversation is indexed by visits, never by the anatomy or difficulty.
// Door | request | two replies | aside | chair question | two replies | goodbye.
// At the door, a slash separates callbacks to last time's two chair choices.
const script=[
['陈爷爷','陈守义','68 岁 · 退休公交司机',1,0,'一张末班车票','绿萝','他在七路车上坐了三十六年。退休后，照旧每天五点四十出门，在总站转一圈再回家。口袋里有张过期的月票，照片上是年轻的老伴。','上车前总要拍两下口袋。','店开了这么久，末班车的点儿我还是记得。',[
'嚯，这地方从前挨着七路总站的报亭！|右边闷闷的。慢些来，我不赶末班车了。|以前您也在这儿等车？/我开车。冬天第一个乘客上来，座位得是暖的。|您怎么找来的？/老伴看见灯亮，硬塞给我二十块钱，叫我过来试试。|你这椅子，比我那驾驶座软多了。|退休那天，大家把末班车票留给我了。放哪儿好呢？|夹进老相册吧。/那我把老伴那张月票也夹进去，凑一对。|给老伴写几句话吧。/车票背面还真有一截空白。我练练字。|哪天带她来认认门。她年轻时可不爱坐我的车。',
'相册翻到一半，她拿剪子把两张票裁齐了。/她把那张车票读了三遍，嫌我少写了个日期。|左边有点痒。待会儿我去隔壁接老伴，听见铃声叫我一声。|为什么她不坐您的车？/我老伴晕车。我绕了半条城，才找着一条没急弯的路。|您俩怎么认识的？/我老伴在终点站改裤脚。我把新裤子故意买长两寸。|几十年了，穿裤子还得她说了算。|她最近想学骑车，我总忍不住扶后座。|让她自己喊停吧。/那我把手背到身后，她一喊我再伸手。|换您在前面带路呢？/对啊，我先带她去河边那条平路。|这盆绿萝原先养在车队窗台，今天给你搬来了。',
'我松了手。她骑出去老远，才想起来回头看我。/河边那条路不错。骑到半道，她就把我超了。|两边都想清清。今天别急，反正回家也不用查时刻表。|她骑去哪儿了？/菜市场，转了一圈又骑回来，给我带了两个热包子。|您现在早上还去总站吗？/去，帮孩子们看着路口。老同事看见我，按两声喇叭。|以前我只认站名，现在知道谁家玉兰先开。|明天我也想给她个惊喜。|陪她坐趟七路吧。/好，头一回咱俩都坐靠窗的位置。|一起去吃早饭吧。/行。我知道有家豆浆，过了六点半就卖光。|往后我不用管别人几点回家了。我去等她。'
]],
['琴手阿弦','沈弦','27 岁 · 大提琴手',0,1,'空出来的两小节','月下弦','十七岁就离开长街进了乐团。父亲修钟，练琴时最讨厌满屋的滴答声。如今她在排自己的第一场小演出，节目单上有一首一直没写完的曲子。','紧张时，左手会在膝盖上按弦。','父亲又提前半小时去占第一排了。',[
'琴盒能靠墙放吗？我怕它挡着门。|耳边老有东西轻轻蹭。能把店里声音放轻些吗？|今晚演什么？/一首我自己写的曲子。还差两小节，节目单倒先印好了。|先歇会儿，曲子等得起。/谢谢。今天已经有六个人问我写到哪儿了。|小时候，我家一整面墙都是钟。|有两小节我怎么填都不对。你想听什么？|试试留白。/两小节的空白……也够台下的人换一口气。|把钟声写进去？/我爸会乐坏。他老说，家里有现成的节拍器。|我回去试一遍。要是成了，第一个给你听。',
'昨晚我停了两小节，排练室里有人跟着轻轻吸气。/我录了家里那只老挂钟，意外地很合拍。|刚排完一下午，右耳有点堵。让我把肩膀放下来。|曲子叫什么？/《月下弦》。其实是我爸给家里那只老钟取的名字。|有人听过了吗？/我把录音寄给爸爸，他回了一张钟摆的照片。|我爸打字很慢，发照片倒挺快。|这回头一次请爸爸来听我自己的演出，我有点怕。|把票塞进钟盒。/他每天给钟上发条，一定找得到。|当面给他留个位子。/那我就说，第一排得有人帮我数拍子。|答应你的录音带来了。以后这首曲子也在店里唱。',
'爸爸拿着钟盒里的票来了，西装口袋还别着上弦钥匙。/爸爸真坐在第一排，用拇指偷偷数拍子。|左边有些发紧，跟上次一样，轻一点就好。|他听完说了什么？/说我最后一个音长了半秒。他眼镜片上全是雾。|你还紧张吗？/上台前紧张。拉到那两小节，忽然就不怕了。|那两小节，现在成了我最喜欢的地方。|下次想把琴带到长街来。在哪儿拉好？|在修钟铺门口。/那就是二十几只钟和一把琴的合奏了。|来店里吧。/好啊。我给最后一位客人单独拉一段。|我爸也想学琴，我得先给他找把小些的。'
]],
['旅人小悠','许悠','25 岁 · 旅行插画师',0,0,'一张没有地址的明信片','贝壳','小时候寄宿在外婆的海边小屋。毕业后一路给旅馆画墙，箱子里常年压着一叠没寄出的明信片。她很会在陌生城市找路，唯独不敢回旧街。','用车票给每张画做书签。','兜里又攒了两张白白的明信片。',[
'能借个角落放行李吗？轮子有点不听话。|在夜车上戴了一宿耳机，里面有些闷，想清爽点。|下一站去哪儿？/海边。外婆那条街要改建了，我赶最后一趟去画它。|车轮卡住了，我帮你垫本书。/谢谢。箱子用了七年，动起来比我家那只猫还吵。|小时候我画海，总爱涂成绿色。|外婆搬走以后，我一直没敢寄这张明信片。|先寄给自己呢？/到家就能收到一片海，听起来不错。|写给现在的外婆吧。/她现在住七楼，阳台上正好缺一片海。|回程我给你带颗贝壳，挑一颗绿色的。',
'我到家那天，信箱里真有一片海。/外婆回信了，里面夹着一张她自己画的海。|左耳有点痒。慢慢来，我还要等一张画晾干。|那条街还在吗？/小屋拆了，墙角那棵老榕树还在。有人给它绑了秋千。|海这次是什么颜色？/灰蓝的。天阴，我把橘色雨衣的人都画进去了。|我在老榕树下待了整整一个下午。|想把这幅画送给谁呢？|送给树下的小孩。/好，留在秋千边，让他们认领自己的小雨衣。|给外婆看看吧。/她一定要问，为什么没画上她晒的鱼干。|答应你的绿贝壳。我沿着海滩找了三公里。',
'那群孩子认出自己，还把我的背影添在画角。/她真让我补上鱼干，连晾衣绳的结都教我画了。|今天不赶车。两边都帮我看看吧。|准备留下了？/嗯，租了楼上一间小屋。第一次买了个不用折的画架。|行李箱呢？/收在床底下，轮子拆下来变成了花盆架。|窗户刚好对着你这块招牌。|长街第一张画，想从哪儿画起？|从店门那盏灯。/等你今晚打烊，我把最后一点暖黄补上。|画那辆末班车。/陈爷爷能告诉我每一站该画什么。|我把新地址写在明信片上了，欢迎你来。'
]],
['朵朵','江朵朵','7 岁 · 小学生',2,1,'口袋里的小星星','手绘星','妈妈在街口的面包房上早班。她喜欢观察星星，还给每一颗取了名字。老师请她当一次天气播报员，她练习了好几晚，站到人前却发不出声。','害怕时先举左手，约好了就会安心。','妈妈在门口等，我今天自己讲。',[
'妈妈说她就在门口，我能坐靠近她那边吗？|耳朵好痒。我举左手的时候，你要停一下哦。|说定了，左手一举就停。/那我先练习一次。看！你真的停了。|要我先跟妈妈打个招呼吗？/好呀。她身上有烤面包的味道，特别好认。|我兜里藏了一颗纸星星。|明天轮到我报天气，可我一看同学就忘词。|先说给星星听。/星星不会笑我，我每天都跟它说晚安。|先只看一个朋友。/那我就看橙子。她坐第二排，会对我点头。|我回家再练一遍。明天，晴转多云！',
'我把星星攥在手里，竟然把整句说完啦。/橙子一直对我点头，我也一直跟着点头。|今天是另一边痒。左手的约定还算数吗？|当然算数。/嘿嘿，那我就放心躺下啦。|想让我猜今天的天气？/猜错啦，今天是面包味儿的风！|我报天气那天，妈妈偷偷站在教室后门听。|橙子明天也要上台，我能替她做什么？|送她一颗纸星星。/那我选紫色。她说紫色的星星最勇敢。|给她点头呀。/我坐第一排，她一定能看见。|这一颗是给你的，背后写着小小的谢谢。',
'橙子把紫色星星别在了衣服上。/我点头点得太使劲，差点把发夹甩出去。|老师要我带一年级的小朋友报天气了。今天有点紧张，还是慢慢的，好不好？|今天怎么了？/他们今天喊我姐姐，我一下子不知道该应哪一声了。|我们再练一次举手。/举！嘿，你还是记得。|原来姐姐也可以有点害怕。|要是小朋友也说不出话呢？|问问他想不想等一等。/那我就站在旁边，和他一起等。|一起说第一句。/好，第一句是，大家早上好。|今天的长街天气，晴，适合把星星送给朋友。'
]],
['夜班程序员','何野','31 岁 · 软件工程师',0,0,'地图上多了一条路','桌灯','在长街长大，搬去新城后经常加班到清晨。他正在给腿脚不便的父亲做一张地图，图上记的都是坡道、长椅和不用爬楼梯的店。','说着话会把手里的纸折成方块。','爸又给地图挑了个错，我来走一遍。',[
'这盏灯每天都亮到这么晚？我总在对面看见。|耳朵闷了一整天。手机我关了，今天想安静一会儿。|那就安静坐会儿。/谢谢。上回有半小时没人找我，还是停电那天。|你也常常这个点下班？/项目快交了。下班后我还偷偷做一个小地图。|原来从这儿能望见总车站。|给我爸画路线，最短的那条偏偏有四级台阶。|先问他想去哪儿。/我总想着怎么走，倒把这句忘了。|从能歇脚的地方画起。/你门口有条长凳，我先标一颗星。|今晚我走回去。沿路那些台阶，得亲自数数。',
'我爸想去老电影院。那儿早改成菜市场了。/我标了七条长凳，最舒服的还是你家门口那条。|右边有点痒。等会儿顺便借我张纸。|打印一份给他？/嗯，他说手机上字太小，放大了又看不清路。|老人家喜欢那张图吗？/他添了两个卖糖藕的摊子，还画了个红圈。|那红圈就是他心里的终点。|我想开个口，请街坊们也来画。|找陈爷爷聊聊。/老公交司机脑子里，一定藏着半座城。|把纸贴在门口吧。/好。我在边上挂支铅笔，谁路过都能写。|这盏小桌灯送你。别像我一样摸黑画图。',
'陈师傅一口气说出十三处平坡，外加两家好吃的。/纸上多了好多歪歪扭扭的字，还有人画了条狗。|今天有些堵，洗耳恭听你说店里的新鲜事。|你爸试过路线了？/他昨天自己绕了一圈，买了两盒糖藕回来。|接下来还要加什么？/我爸提议加公厕。比我想的那些功能实用多了。|我把下班后的两个小时留给自己了。|地图上已经挤不下了，怎么办？|折一本小册子。/刚好我最擅长折纸，连装订都省了。|沿街分成几张。/把第一张贴在你家门口，这儿是起点。|以后加班到半夜，记得催我回家。'
]],
['主播小禾','方禾','29 岁 · 深夜电台主播',0,2,'关掉红灯以后','签名照','她有一档读听众来信的深夜节目。三年前母亲打电话点了一首歌，她没听出那个声音。从那以后，每晚下播她都要听完最后一条留言。','话说得很快，喝水时会把杯子捧在手心。','今晚节目结束得早，终于轮到我听故事了。',[
'能不能别叫我小禾老师？喊我小禾就行。|戴了一晚上返听耳机，有点胀。让我歇会儿嗓子。|好，小禾。喝口温水吧。/哎，这么喊听着亲切。|我给你留点安静。/谢谢，我连等电梯都会不自觉地报时间。|刚刚差点说出欢迎收听。|有人一直给节目寄空白明信片，只有邮戳。|读出邮戳上的地方吧。/长街、海湾、桥北……像一首很短的诗。|给寄信的人留一点空白。/那我在片尾留十秒，让她知道我收到了。|今晚谢谢你，收音机就留在外面了。',
'念完邮戳，收到一张画着小绿船的卡片。/我停了十秒，热线那头有人轻轻说了声谢谢。|今天耳边有点痒，我想听听店里的风铃。|知道是谁寄的吗？/是个常年跑船的姑娘。她说海上能收到我们的节目。|你回信了吗？/写了三页，才发现没有回信地址。|我妈以前也偷偷打过一次热线。|想给妈妈做一期节目，可她一见话筒就躲。|带她逛一圈菜市场。/对，站在鱼摊前，谁也说不过她。|播她喜欢的唱片。/她那张唱片有道划痕，到副歌总会跳一下。|这张照片背面画了那艘小绿船，只有你有。',
'我妈在菜市场讲了半小时，最后问什么时候开始录。/唱片跳针那一下，她接着唱了整段副歌。|今天想把两边都收拾一下，明天要早起。|要换到早间档？/请了三天假，陪她去海边看看那艘小绿船。|听众会想你的。/我给大家留了三封信，每晚拆一封。|我也终于成了写信的人。|最后一封还缺一个落款。|就签自己的名字吧。/好。让他们也认识一下下班的我。|写长街的一个听众。/原来我也坐在收音机这一头。|晚安，这句只说给你听。'
]],
['陈奶奶','吴兰','66 岁 · 老裁缝',1,1,'留给自己的布','竹扇','在七路总站边摆了四十年缝纫机，给儿女做过校服，给街坊改过嫁衣。箱底有块蓝印花布，是结婚时给自己留的。最近学会了骑车。','每次进门先看看窗帘有多长。','我家老陈还惦记你那盆花呢。',[
'老陈说这家店的椅子坐下去就不想起来了。|我耳朵边好像有层纸在蹭，麻烦你轻着点。|您就是车站的吴师傅？/没错。那会儿一到冬天，缝裤脚的队排到车门口。|他提起过您。/他有没有说自己买裤子总买长两寸？我早就看出来了。|你这窗帘要再放长一寸就好了。|箱底翻出块蓝印花布，舍不得剪。|先做件给自己的衣裳。/我连自己的肩宽都得重新量啦。|先披在身上照照镜子。/我有面老穿衣镜，正好搬到窗边。|走前借你支铅笔，我把尺寸记下来。',
'量了半天，原来我的右肩比左肩低。/对着镜子一披呀，年轻那会儿的蓝色又回来了。|昨晚赶工，今天想舒舒服服眯一会儿。|动剪子了吗？/剪了，做件短外套。剩下的边角料够做两只口袋。|陈师傅夸您了吗？/他说这颜色像七路的旧车身。你说这人！|忙了半辈子，头一回没人催我交活。|口袋该缝在哪边？|靠心口，放张照片。/老陈那张车票大小正合适。|两边都缝，能揣手。/骑到河边风大，能捂捂手也好。|这把扇子是我用碎布裱的，挂在店里吧。',
'车票放进去了。老陈说，这下我得天天带着他。/我揣着手站在河边，风还真没钻进来。|今天想早点结束，晚些时候约了个学生。|有人跟您学裁缝了？/隔壁面包房的姑娘，想给女儿做一条围裙。|学费怎么收？/我教她锁边，她教我做面包，谁也不亏。|原来我的手艺，还有人要学。|第一堂课教什么好呢？|先让她选自己喜欢的布。/好，布得摸过，才知道喜不喜欢。|教她给自己量尺寸。/对，做衣服的人也得穿件像样的。|下回我替你带一卷软尺，这回可不许推辞。'
]],
['面包师阿梨','梁梨','34 岁 · 面包房店主',0,2,'第五只面包','吐司篮','一个人带着朵朵开面包房。凌晨四点揉面，下午放学前打烊。招牌是她和女儿一起画的，画了五只面包，店里却只卖四种。','围裙口袋里常有没抖干净的面粉。','朵朵说今天有风，适合放风筝。',[
'我先把围裙拍干净，别弄脏你的椅子。|烤箱响了一早上，耳朵里也闷着。想歇十分钟。|第五只面包什么时候出炉？/连你也数过？那是朵朵画的，她说要给我留一只。|朵朵今天谁来接？/吴师傅带她去挑布。我这才敢一个人坐一会儿。|凌晨四点，整条街只有猫跟我一起醒。|要真做第五种，做甜的还是咸的？|做你自己爱吃的咸面包。/那就葱油的。我小时候吃完，总要把纸袋也舔一遍。|做朵朵画的星星糖包。/她肯定要在上面撒七种颜色的糖。|等出炉那天，我敲两下你的窗。',
'葱油的试了一盘，没等开门我就吃掉两个。/朵朵亲手撒的糖，连我的头发都亮晶晶的。|左边有点痒。今天不着急，面团还得醒一会儿。|女儿喜欢吗？/第一口就点头，还要给我算成本。|橱窗里怎么没见卖？/我打算每天少做几个，先把早饭吃完。|吴师傅给我女儿朵朵缝了一条小围裙。|小家伙说也想四点起床帮我。|给她安排放学后的活。/让她写明天的小黑板，连粉笔都买好了。|周末一起做一次吧。/周日把闹钟拨晚点，一起和面。|门口的小篮子是你的，趁热吃。',
'她在黑板上写，今天妈妈吃过早饭了。/周日我们睡到八点，做了全城最迟的一炉面包。|今天想安静躺会儿。半个钟头后叫我吧。|外面挂着休息的牌子？/是啊，每周一歇一天。我写了三次才敢挂上去。|关门一天会担心吗？/有点。不过第一张预订单都排到星期三了。|以前总觉得烤箱一停，我就没用了。|第一个休息日，要怎么过？|和朵朵坐一趟七路。/坐到终点站，谁也不催谁。|睡到自然醒。/我今晚就把闹钟的电池拿掉。|下星期一，换你来我家吃早餐。'
]],
['守塔人阿澈','程澈','42 岁 · 灯塔巡护员',0,3,'雾里的小绿船','玻璃浮球','接了父亲的班，在离岸三公里的小岛上守灯。过去每隔十天才能坐补给船回城。灯塔准备改成自动值守，他开始学辨认海鸟，也开始学怎么当一个常在家的爸爸。','进门会顺手看一眼风向。','今天的海很平，连浮标都打起了盹。',[
'你门口的灯，从码头那边都看得见。|海风吹了一路，右边堵得慌。让我靠一会儿。|您从岛上来？/嗯。以前每十天才换一次班，如今船勤了，这趟正好赶上落日。|亮度够不够？/刚刚好。我在塔上也爱看岸上的灯，一盏一盏数。|雾大的晚上，海鸟也会在窗台歇脚。|下个月塔要自己亮灯了，我还能做点什么？|把海鸟画下来。/那我先画那只缺了根尾羽的老朋友。|给上岛的人写本手册。/第一条，关门要慢，门背后可能睡着一只猫。|下趟带你看我在岛上记的东西。',
'老朋友回来了，还带了两只灰扑扑的小鸟。/手册写了半本，光是猫就占了三页。|左耳有点痒。今天我带着女儿，她在外面等船。|她也喜欢海吗？/她喜欢小绿船。说船上的姐姐认识电台里的小禾。|最近在家还习惯吗？/总是半夜爬起来看灯。女儿给床头安了个小夜灯。|夜灯也亮一秒，停三秒。|她问我，塔上最孤单的时候想谁。|照实告诉她。/想她。就这两个字，怎么这么难说。|画一张寄回家的明信片。/我把她的小夜灯也画上去，和灯塔隔海相望。|这只玻璃浮球洗干净了，给你挂窗边。',
'我开口说了。她笑我，怎么今天才想起来告诉她。/她把明信片贴在灯旁边，每晚冲它挥挥手。|这次想慢一点，下班以后终于不用赶船。|交班顺利吗？/最后一晚我坐在塔下，看那盏灯自己亮了起来。|接下来去哪？/周末带小朋友看海鸟。报名表上第一个就是我女儿。|总算不用把每件事都写进值班簿了。|第一趟带他们看什么？|从窗台上的老朋友讲起。/我已经认得它的叫声了。|去找那只守塔猫。/好，先教他们怎么敲门。|明晚我从岸上看灯，你要不要一块儿？'
]],
['照相馆邱姨','邱远秋','58 岁 · 胶片摄影师',1,3,'没有她的合影','老相机','她给长街几乎每户人家都拍过全家福。照相馆搬迁时，翻出三十年前的一卷胶片。照片里的孩子都长大了，大家却找不到一张她自己的正脸。','拍照前会先让所有人把肩膀松开。','今天没带相机，特意来偷个闲。',[
'你这扇窗的光太好了，傍晚拍人最合适。|耳边像粘了层东西，轻轻帮我看看。|您又找到老底片了？/嗯，街口一整排小孩，个个都缺门牙。|给您自己拍过吗？/我在玻璃门里露过半只手，也算吧。|那张旧照片最左边那个，长得跟小悠一模一样。|我想找齐照片里的人，先上哪儿找？|问问总站的陈师傅。/对，那些孩子都坐过他的车。|把照片挂到橱窗里。/好，我在旁边留支笔，叫路过的人签名。|要是有人认出来，记得喊我。',
'陈师傅按下车的顺序报出了七个名字。/橱窗上有七个签名，最矮的一个踮脚才够着。|今天耳朵有点闷，我闭会儿眼，等光线柔下来。|人都找齐了？/差一个。后来才发现，他那时就站在镜头背后，帮我举灯。|再拍一张怎么样？/人倒都答应了，偏要把我也拉进去。|站在相机前面，我反倒不知道手往哪放。|拍照那天，你说我站哪儿？|站正中间。/好，头一回占长街最好的位子。|站在小悠身边。/她小时候可黏我了，拉着我袖子不放。|这台小相机退役了。搁在你这儿，能看见街坊。',
'我站在中间，旁边两个小子一起给我比了兔耳朵。/小悠还跟小时候一样，一伸手就抓住了我的袖子。|右边想再清一清，今晚我要进暗房。|成片喜欢吗？/我的眼睛闭着，可我头一回知道自己笑起来像我妈。|还会搬走吗？/搬去楼上，小一些，正好腾出楼下给孩子们上课。|关上暗房的门，时间就慢下来。|第一堂课，想让他们拍身边的人。|先给自己拍一张。/嗯，别再像我一样，等上三十年。|请他们拍彼此。/那每个孩子都会有一张朋友眼里的自己。|给你的照片洗好了，背面写着拍摄那天的天气。'
]],
['夜车长阿远','顾远','39 岁 · 列车长',0,4,'一站的假期','小火车','跑夜车十一年，熟悉沿途每座站台，却从没在中途下过车。女儿寄来一本空白的旅行册，希望他有一天能讲讲车窗外面的事。','报出时间时，连分钟也不会省。','我又多盖了一个车站的戳。',[
'我来之前把回程算了两遍，路上要走十三分钟。|耳边一直有点痒，帮我收拾一下。时间到了提醒我。|每一站您都去过吗？/站台去过，站外头，一站也没去过。|把表放我这儿吧。/那就拜托你替我看一回时间。难得啊。|女儿寄的旅行册还空着呢。|下周轮休，我想挑一站下车。|去海边看灯塔。/那站总是起雾，得挑个晴天。|去山里吃碗面。/我知道那家店，香味能飘进三号车厢。|下一趟，我也当一次乘客。',
'那天雾大，看不见塔，倒碰见个带孩子看鸟的人。/面里卧了两个蛋，老板说他记得我每次都朝外看。|今天左边闷。时间宽裕，车晚点了一刻钟。|旅行册写满了吗？/写了第一页，夹着一张从站外买的车票。|女儿怎么说？/她问，为什么这页只有景，没有爸爸。|这孩子比检票员还仔细。|下次想拉她一起去，可她怕坐夜车。|先坐一站白天的车。/就去邻镇吧，下车再走路回来。|去站台等一趟日出。/那班车五点进站，刚好有一车的朝霞。|小时候的铁皮火车，帮我找个窗边的位置。',
'邻镇走回来用了两个小时。她捡了一口袋石头。/她说日出像车厢里慢慢打开的阅读灯。|耳朵还是老样子，今天不赶时间。|怎么没戴表？/给女儿了。她说今天的行程由她来安排。|旅行册带来了吗？/这回有我了，照片拍糊了半边脸，笑得特别傻。|原来迟一点到，也能赶上好风景。|她说下一页要画张地图。|从家门口开始。/那第一站就是巷口卖葱油面包的铺子。|把没去过的地方留白。/刚好，两个人慢慢填。|嗯，今天不用看表了。还能坐一会儿。'
]],
['修伞人青姐','唐青','46 岁 · 修伞匠',0,4,'撑开一小片晴天','花纸伞','雨季在长街修伞，晴天给戏班糊道具。十二年前做过舞台美术，一度认定只有聚光灯下的东西才值得认真画，直到收到一把写满名字的旧伞。','总把湿伞在门外甩三下。','今天的风正好，刷过的桐油能干透。',[
'门外那把花伞先别收，颜料还没干透。|我低头坐了一整天，耳朵边痒，想躺一会儿。|伞上的名字是谁写的？/二十多个毕业生。轮流撑着它走过最后一场雨。|这伞还能补好吗？/骨架能换，伞面上那几笔歪歪扭扭的字可得留着。|以前画布景，观众离我有十几排座位。|有条裂口正好从两个名字中间穿过去。|把它绣成一条河。/再给河两岸搭一座小桥。|贴一片透明的窗。/下雨的时候，就能看见头顶的雨点了。|我试试看。明天他们要来取。',
'那座桥上，他们又添了两个人影。/孩子们抢着从那扇小窗往天上看，伞差点又挤破了。|右边有些闷，今天这儿真暖和。|收了多少修伞钱？/一张毕业照，外加二十几声谢谢。|还想回戏班吗？/他们正好来问我，愿不愿意带几个孩子画布景。|我的画笔洗干净，还是认得我的手。|要画一场长街的雨，你觉得少不了什么？|店门口等雨停的人。/每个人都站得很近，谁也不认识谁。|地上的一条条灯影。/把招牌画倒过来，让雨点把字打散。|多做了把小纸伞，留在你这里躲雨吧。',
'等雨的那群人，最后共撑一把伞走了。/孩子们把亮片洒在地上，真像被雨打碎的灯。|今天两边都看一看。演出散场，我终于能躺下了。|又站在聚光灯下了？/谢幕时被孩子们推上去了，台下全是他们的爸妈。|修伞摊还留着吧？/留着。剧场里也给我留了一张工作台。|画给一个人看的伞，也能撑好多年。|下一场戏想叫个什么名字？|《长街借把伞》。/就叫这个。第一排我给你留张票。|《等雨停的人》。/这名字好。最后一幕，我要让天放晴。|哪天你的店漏雨，记得第一个喊我。'
]],
['采耳师林叔','林照','73 岁 · 老店东',1,5,'把灯交给你','铜铃','长街第一间采耳屋的主人。年轻时带着一把折椅四处走，后来盘下报亭旁的门面。退休时悄悄摘走了门铃，想等遇见愿意听人慢慢说话的后辈再送回来。','喜欢先站在门槛外，听一会儿屋里的声音。','我路过看见灯亮，就又进来坐坐。',[
'这块门槛上的缺口，怎么还在啊。|我今天也想当回客人。耳朵有些发闷，劳你费心。|您来过这间店？/这儿第一把折椅是我从家里扛来的。那时还没有门。|这缺口是怎么来的？/年轻时候抬柜子，一脚踩空，磕掉这么一块。|第一次躺在自己做过活的地方，怪新鲜的。|开店到现在，最记得哪一刻？|头一回有人回来。/是啊，第二回推门，才知道人家还记着你。|客人安心睡着的时候。/我也喜欢那一刻。话停了，屋子里还是满的。|下回给你带个东西，原本就该在这儿。',
'我特意来第二回。这样，你也能记住我了吧？/今天我可打算好好睡上一觉。|还是那一边，慢慢来。包里的东西怕磕，我放桌上。|是以前的门铃？/听出来了？铜舌换过三回，声音还跟以前一样。|为什么一直留着？/店关了以后，我老怕没人再听见它。|当年老陈开末班车，隔老远就能听见这声铃。|你想把它挂在哪儿？|进门就够得着的地方。/好，最小的客人也能自己开门。|挂在窗边让风来摇。/那风也算咱们的熟客了。|这枚铜铃，今天算是回家了。',
'刚刚有个小姑娘，跳起来把铜铃摇了三下。/还没进门，就听见风替我打了招呼。|左边有点痒。这一回让我好好坐到打烊。|您还会想起开店的日子吗？/会。最想的是每天擦完椅子，等头一个脚步声。|我也能把店开这么久吗？/你看架子上的东西。早有人替你把日子记下来了。|这条街的故事，一盏灯可照不完。|打烊以后，你给自己留了什么？|留一盏小灯。/好，给自己也留个暖和地方。|留一把空椅子。/你坐，我来扫地。这个我还干得动。|钥匙收好。往后你开门，我来给你打打下手。'
]],
['邮差小满','高满','23 岁 · 邮递员',0,0,'没有门牌的信','邮筒','她接下师父退休前最后一条邮路，包底一直压着一封退回来的信。长街换过两次门牌，她想把这封寄到旧报亭的信送到收信人手里。','口袋里备着一卷缠手指的胶布。','这一路的门牌，我闭着眼都能背了。',[
'门口那只猫，刚才把我的自行车座占了。|风吹了一路，左耳痒痒的。邮包放脚边就好。|我替你看着包。/谢谢，制服还没焐热，包倒像在身上长了好多年。|猫给你让座了吗？/没有。我最后一条街是推着车走的。|师父管投信叫送人回家。|这封信只写了“报亭，给替我等车的人”。|问问七路的司机吧。/对呀，末班车总得有人收班。|翻翻旧门牌簿。/师父那本还在，夹了好多铅笔头。|信我先留着。车座那只猫，借我一块饼干哄哄它。',
'陈师傅说，那时候下雨，报亭会给孩子留盏灯。/旧簿子上，报亭旁边有个手写的“灯”字。|右边有点闷。今天信不多，想歇一站。|信送到了吗？/找着了！老店东林师傅。他把信揣在怀里，到现在没拆。|写信的人呢？/当年等车的小孩，现在也开上了七路。|师父说，信一交到手就别回头。|可我好想知道他看完信什么表情。|等他给你回信吧。/也对，下回他要寄什么，我还得来。|不如请他一起喝茶。/我多带个茶杯。坐一起总可以看他了吧。|师父替我焊了个小邮筒，正好给你收信。',
'他回了一整页，末尾还给我画了张旧地图。/茶凉了两遍，他才讲到第一个来等车的孩子。|两边帮我看看。现在骑车有挡风的帽子了。|这条街还会换门牌吗？/会吧。没关系，我记住的是门口的猫和人。|师父呢？/在家写信给我，隔三天一封，考我认不认得字。|原来被人写进信里，是这个感觉。|我也想寄一封，第一封寄给谁好呢？|给你师父。/好，我还要用他教的那个八角折法。|给未来的小满。/那就写给十年后的这个地址。|信到了记得喊我。这回，收信的人是我。'
]],
['花店晚晚','孟晚','36 岁 · 花店店主',0,0,'一束留到打烊的花','小雏菊','她从婚礼布置转来长街卖散花。每天留一束放在店门口，纸条上写着“今天也辛苦了”。过了一个月，还没有人敢拿。','挑花时喜欢先把眼睛闭起来闻一闻。','窗前那盆绿萝长了新叶，我进来看看。',[
'这里能看见对面花店吧？那是我的小店。|刚打完一整天的丝带结，肩酸，耳边也有点痒。|你送过自己花吗？/替别人写了几千张卡片，一张写给自己的都没有。|要不要帮你把围巾解下来？/劳驾。手指还保持着系蝴蝶结的样子。|橱窗里有束花，我每天都会换。|明明是想送给路过的人，可谁都不敢拿。|纸条上写“请带我回家”。/让花自己开口，比我站门口招呼好多了。|把它拆成一枝枝吧。/也是，一束抱回去还得找花瓶。|今天这束我先抱回家，给自己写张卡片。',
'有人给花留了回信，说“好，咱们回家”。/最后那一枝让小姑娘别在书包带上了。|左耳有点闷，今天花店打烊得早。|送出去心疼吗？/我看见窗户一扇一扇亮起来，每家窗台上都是春天。|给自己写了什么？/写了名字，写到一半，才发现好久没人喊我晚晚了。|有位客人把一枝雏菊养出了根。|她说花想回来看看我，你说我拿什么招待它？|给它换个大盆。/门口那只陶盆，空了好久了。|让它和别的花坐坐。/我给它留橱窗正中间。|这枝小雏菊是特意扎给你的，记得给它晒太阳。',
'新盆里长了三个小花苞。/它站在橱窗中间，连路过的猫都停步了。|想在这儿躺一会儿，还是轻一些。|新花叫什么？/叫下班。每天快关门的时候，它最精神。|卡片现在谁来写？/街坊轮着写。昨晚有人画了一大碗面。|原来送花的人也能收到花。|店门口还空了一小块，放什么好？|放把椅子。/那我第一个坐。|留一盏灯。/让回来晚的人，也能看清卡片。|今晚有一张卡片写着你的名字，记得来拿。'
]],
['豆花伯','钟有福','62 岁 · 早点摊主',1,0,'两只空碗','青花碗','在长街摆了二十七年早点摊。儿子去了外地学做菜，他嘴上说好，收摊时却还是把两副碗筷摆在桌上。','出门总会摸摸围裙里那把旧勺。','今天头一锅豆花，嫩得能照出月亮。',[
'门口能停手推车吗？锅洗干净了，不冒气。|最近右边有点堵。你慢慢来，我收摊了。|今天怎么卖到这么晚？/绕去车站送儿子了。最后那碗，他在车上吃的。|您闻着像桂花。/新熬的糖浆，儿子教的。他今天去南边学厨了。|天刚亮的时候，有个人搭把手真好。|多出来那只碗，我总舍不得收。|给第一个来的客人留着。/那个开早班车的小伙子，倒是天天第一个。|把碗给他寄过去吧。/拿旧报纸裹厚一点。他一眼就认得出。|我想起来了，明天的豆子得少泡一把。',
'早班车那小伙子说，从小就羡慕这只大碗。/他拍了张照片，碗里装的竟是海鲜面。|今天左耳有点痒，躺下总想打个盹。|豆子少泡了吗？/忘了。多出来的都让隔壁烤面包的姑娘拿走了。|想他了吧？/那小子天天发做菜的视频，光拍锅，不拍脸。|儿子寄了张新菜单，甜咸放一块儿。|豆花上搁辣椒油，你敢尝吗？|敢，给我来半碗。/那我给你找只小勺，先从一滴尝起。|给桂花糖也留个位子。/一张桌两罐料，让大家自己看着办。|这只小碗送你，盛一勺糖刚刚好。',
'你那半碗我尝过了，哎，辣得真过瘾。/桂花糖和辣油每天都见底，不分输赢。|两边清爽点就好。明早有人帮忙，今天不赶。|儿子回来了？/带着师兄来摆两天摊，说得来我这儿补一课。|您教什么？/教他们看人。有人赶车，有人就想坐着喝口热的。|过几天，我想去儿子那家新店转一转。|头一回坐在儿子的店里，该点什么？|就点他最拿手的。/要是端上来一碗豆花，我可得好好笑他。|说一声，随便做。/这话好，我也当个让人费心的客人。|我去买车票。下回你来，先尝一口再放糖。'
]]
];
const pair=s=>{const [label,reply]=s.split('/');return {label,reply}};
const cast=script.map(([name,full,job,patient,stage,title,gift,bio,habit,after,parts],id)=>({
 id,name,full,job,patient,stage,title,gift,bio,habit,after,
 parts:parts.map(row=>{
  const [entry,request,a,b,aside,ask,c,d,bye]=row.split('|');
  return {entry:entry.split('/'),request,answers:[pair(a),pair(b)],aside,ask,choices:[pair(c),pair(d)],bye};
 })
}));
// After the three keepsake chapters, people settle into their own routines.
const routines=[
 '车队的孩子管我叫师父，可我现在是骑车班的学生。/自行车又练得怎么样了？/会转弯了。她非让我也跟着学，怕我追不上。/今天也去了总站？/去替徒弟看着保温杯，他老忘在站台上。',
 '琴弓该换毛了。我爸说可以拿钟表油试试，差点吓死我。/今天还练琴吗？/不练，我爸让我听他拉第一首曲子。/你们家还满墙是钟吗？/多添了一只电子的，爸爸偏给它配上了报时声。',
 '我已经学会顺着楼上脚步声，猜谁刚进你家门了。/楼上的画完成了吗？/画大半了，还得等一场长街的雪。/最近还出远门吗？/去。但我现在爱买往返票了。',
 '今天我没藏纸星星，藏了一小团云。/云是什么做的？/妈妈的面团，捏成扁的就下雨了。/今天的天气呢？/长街局部有猫，注意脚下！',
 '我爸现在走的路，比我画的还多。/地图又改版了？/加了一条遛狗线，狗有自己的想法，不肯走。/台阶数清了吗？/数清了。不过那边修了坡道，白数了最开心。',
 '下播的时候，妈妈在电话那头哼了一声台歌。/给我留首歌吧。/今晚第一首，只报店名，不报人名。/你也会点歌吗？/会啊，点给隔壁早点摊的第一锅热气。',
 '我这件短外套，出门总有人问在哪里买的。/能借我穿穿吗？/你得先帮我举着衣架，我给你比个样子。/学生又来啦？/来了，拿面包袋练打结呢。',
 '第五只面包今天有点歪，朵朵管它叫月亮。/给我留一只。/早留了，最弯的那只就是你的。/现在能准时吃早饭吗？/有个小闹钟每天喊我，喊完还要收一口面包。',
 '我在岸上也看得见那只缺尾羽的海鸟。/小鸟长大了吗？/两只都学会飞了，降落还差点。/女儿也去守灯吗？/她现在管着床头那盏，睡着也不肯关。',
 '最近我倒是常常被人拍进去了。/最喜欢哪一张？/孩子偷偷拍的，我在暗房门口打哈欠。/要我也拍一张吗？/行，你等等，我得先把肩膀放松。',
 '我最近学会了一个新词，闲逛。/今天去哪儿逛？/哪趟车先来就坐哪趟，我闺女说的。/让我看看旅行册。/这一页全是车窗里的倒影，你能找出我吗？',
 '今天有个孩子，专门送来一把没坏的伞。/他想画什么？/想把伞底画成晴天。/也来学修伞？/他说先看我修一回，再决定长大当什么。',
 '我从这扇窗里看见以前的自己了。/以前的你在做什么？/靠着门框，猜第一个进来的是谁。/想再当一次店主吗？/你去歇会儿，我还会招呼客人。',
 '有了那本门牌簿，我现在也能带徒弟了。/第一课教什么？/先认猫。猫在哪儿晒太阳，哪家就有人。/师父还常来信吗？/这回就寄了一张空信封，叫我多写几句。',
 '下午有人拿一朵花，换了一整篇日记。/日记写着什么？/没看，折好送给花的主人了。/我也能拿东西换吗？/你讲一件今天遇见的好事就行。',
 '你猜怎么着，今天来了三个人，都说自己是头一个。/那只大碗给了谁？/给最后一个来的，他全程替别人扶着车。/今天是甜还是咸？/桂花糖先卖光了。明天我再熬一锅。'
];
function lines(who,visit,last=0){
 const person=cast[who],node=person.parts[visit];
 if(node)return {...node,hello:node.entry[last]||node.entry[0]};
 const [aside,q,a,s,b]=routines[who].split('/');
 const request=['还是老样子，想在这儿歇一会儿。','今天不赶时间，还是轻一点。','想清爽一点，手头的事都办妥了。'][(visit+who)%3];
 return {hello:person.after,request:request+aside,answers:[{label:q,reply:a},{label:s,reply:b}],aside:'老位置真好，连外头的灯都看得清。',bye:'下回从街口过，一准进来跟你打声招呼。'};
}

return {cast,lines};
})();
const __earModule19=(()=>{
const {random}=__earModule3;
// In canal coordinates a bed is [azimuth, span, depth, half-width, height,
// axial bend, twist, body]. Different profiles grow out of a common wall.
const soft=(name,grain,beds,extra={})=>({name,mode:'mix',grain,beds,...extra});
const film=(name,slices,sweep,width,thickness,spiral,tone,grain,extra={})=>({name,mode:'ring',slices,sweep,width,thickness,spiral,tone,grain,...extra});
const stone=(name,contacts,shape,arc,opening,relief,grain,extra={})=>({name,mode:'plug',contacts,shape,arc,opening,relief,grain,...extra});
const atlas={
 butter:soft('麦芽软蜡',4,[[4.6,1.8,204,34,13,8,.11,0]]),
 cove:soft('半月软耵聍',0,[[4.19,3.26,220,59,34,14,.26,1]]),
 strand:soft('细长蜡带',0,[[.4,4.38,212,22,15,24,.45,2]]),
 twins:soft('对生蜡丘',9,[[.54,1.46,219,62,29,16,-.12,1],[3.67,2.18,210,44,19,17,.36,2]]),
 pool:soft('低洼蜡床',0,[[4.93,2.1,233,67,49,16,.16,1]]),
 delta:soft('三岔蜡脊',12,[[1.61,1.44,227,56,38,13,.27,0],[3.6,1.17,219,32,14,28,.36,2],[5.82,1.61,216,44,23,9,-.18,1]]),
 wrap:soft('旋涡软蜡',0,[[3.13,5.34,218,46,25,31,.54,2]]),
 dunes:soft('干屑沙洲',72,[[5.15,1.23,223,43,12,12,.13,0]],{spread:1.9,fine:true}),
 lock:soft('封口黏蜡',7,[[2.65,2.63,218,59,40,21,.22,1],[5.9,1.65,215,52,34,13,-.33,0]]),
 glaze:soft('挂壁蜜蜡',0,[],{cover:1}),
 cap:soft('琥珀包衣',0,[],{cover:2}),
 pearl:soft('外耳道胆脂瘤',0,[[4.17,1.94,222,61,53,10,-.1,3]],{special:'pearl'}),
 bloom:soft('外耳道真菌感染',0,[[4.06,1.58,220,52,21,16,.16,4],[5.83,1.08,233,44,30,11,-.13,4],[2.16,1.68,223,45,19,10,.11,4]],{special:'bloom'}),
 ring:film('原色环壁',7,0,1,1,0,0,13),
 down:film('纸边薄片',5,4,.75,.84,.03,.05,6),
 lace:film('斜口干片',7,22,.69,.72,.38,.14,4),
 curl:film('螺旋厚片',9,13,1.13,1.48,.88,-.09,0),
 frost:film('霜花脆片',10,17,.54,.79,-.53,.21,22,{fragile:true}),
 shell:film('层叠金片',6,18,1.06,1.71,-.4,-.16,8),
 veil:film('窄缘蝉翼',11,23,.59,.68,.51,.12,0,{fragile:true,precision:1.35}),
 tide:film('波浪裙边',8,24,.9,1.27,-.67,.04,0),
 plug:stone('棕色硬栓',6,.445,.48,.82,0,15),
 seed:stone('缺月小栓',4,.62,.9,1.3,-.4,3),
 arch:stone('偏心硬壳',5,.72,1.08,2.8,-.17,0),
 amber:stone('巨型琥珀',7,.19,.34,1.05,.59,7,{gold:true}),
 snow:stone('风化脆芯',6,.39,.59,.45,.27,39,{brittle:true,fragile:true,spread:1.36}),
 fossil:stone('化石硬芯',8,.25,.45,2.62,.86,3,{fossil:true,precision:1.21}),
 outer:stone('双凹外壳',6,.52,.62,.13,-.26,0,{notch:.31}),
 inner:stone('深埋赤芯',8,.33,.74,3.36,.41,0,{gold:true,precision:1.18}),
 tower:stone('封闭巨栓',9,.12,.33,1.87,.73,17,{fragile:true,precision:1.36}),
 shard:stone('碎岩硬壳',7,.47,.61,2.5,.48,25,{brittle:true,fossil:true,fragile:true,notch:.22})
};
const chapters=[['初次开灯'],['各有脾气'],['深处的秘密'],['深夜限定']];
const cases=[
 ['第一位客人','butter down seed',1,45,0,0,'第一天开张？老头子给你捧场。','熟悉三种工具'],
 ['半月湾','cove',0,76,3,0,'一边轻，一边沉。','下壁堆起半圈厚软蜡'],
 ['一网打尽','lace',0,78,4,1,'总听见窸窸窣窣的响声。','斜口薄片，整圈算一件'],
 ['沙尘暴','dunes',1,80,7,0,'我刚从沙漠骑行回来。','一大片细屑堆在蜡床前方'],
 ['巨型琥珀','amber',0,83,7,1,'一边堵了好久，今天想试试看。','近乎封死的金色硬芯'],
 ['一根到底','strand',0,78,4,0,'拉琴前，想安静一会儿。','一整条窄蜡带蜿蜒向里'],
 ['坐不住','twins',2,79,5,0,'能让我看看窗外吗？','两壁软蜡厚薄不同，客人易动'],
 ['雪崩','snow',1,81,7,0,'每次一碰，就掉好多小渣。','硬壳脱落会带下新的碎屑'],
 ['白色暗角','pearl',0,70,0,0,'这边不太舒服，帮我看看好吗？','珍珠白的角质叠成三层'],
 ['千层蛋糕','shell pool frost',1,84,9,1,'你说这里面有几层？','两圈干片之间夹着厚蜡床'],
 ['化石','fossil',0,84,7,1,'这颗硬得像石头。','厚重的矿色硬芯，偏心缺口'],
 ['藏在背面','glaze arch delta',0,85,9,0,'怎么感觉里面还有？','蜡层下面露出缺口，背后还有三道蜡脊'],
 ['风铃','curl twins',2,82,10,1,'连我头上的发卡也会痒！','扭转的厚片与左右蜡丘，客人易动'],
 ['漩涡','wrap shard',0,86,10,0,'怎么绕了一圈又一圈。','绕壁软蜡与会掉渣的薄壳'],
 ['套娃','outer inner',1,87,11,2,'我猜这次不止一颗。','两重硬芯的开口方向相反'],
 ['细雨无声','frost lock',2,87,12,1,'想在这儿睡个午觉。','脆薄片下压着两块厚黏蜡'],
 ['极限完整剥离','veil tide',0,90,13,2,'希望这一次，两圈都能留下。','两层相反方向的薄片，全程整取'],
 ['大丰收','cap amber dunes',1,90,15,1,'今天你的盘子怕是装不下。','软蜡包着巨型琥珀，背后全是细屑'],
 ['零失误','shard strand curl',0,91,15,2,'开场前，我想把一切准备好。','脆壳、长蜡带、螺旋片，全程零失误'],
 ['十年之约','lock veil tower',2,93,17,2,'我准备好啦！今天也拜托你了。','三层堵塞，最后的缝隙最窄'],
 ['薄荷星屑','bloom',0,76,4,0,'最近总有些痒，已经约好耳鼻喉科了。','三片青绿色绒簇，疏密各异']
];
const book=cases.map(([name,path,patient,min,combo,require,line,blurb],id)=>{
 const chapter=Math.min(3,Math.floor(id/5)),boss=id%5===4,bands=path.split(' ');
 const sweep=id===5?14:id===13?8:0,flawless=id===18,special=atlas[bands[0]].special;
 const goal=special?'清完表层并转诊':flawless?'零失误 · 整取 2 件':sweep?'单笔清除 '+sweep+'%':require?'整取 '+require+' 件':'';
 return {name,id,bands,patient,min,combo,require,line,blurb,chapter,boss,goal,special,sweep,flawless,
  restless:patient===2||id===13,fatigue:id?.64+.032*id:.22,penalty:id?.76+.026*id:.3,
  bonus:25+chapter*15+(boss?50:0)};
});
const {cast}=__earModule18;
const regulars=cast.map(c=>[c.name,c.patient]);
const gifts=cast.map(c=>c.gift);
function friendFor(id){return [0,2,5,0,4,1,3,6,2,0,4,2,3,5,0,3,5,6,1,3,4][id]}
function dailyKey(time=Date.now()){return Math.floor((time+28800000)/86400000)}
// Valid stacks go from the lip toward the centre. A coating borrows
// the surface and depth of the matching plug immediately beneath it.
function rollCase(rng,first,previous){
 if(first)return {id:0,tier:0,bands:book[0].bands.slice(),label:'教学'};
 const t=rng();
 if(t<.10&&previous!=='pearl'&&previous!=='bloom'){
  const key=t<.05?'pearl':'bloom';
  return {id:key==='pearl'?8:20,tier:1,bands:[key],label:'特别委托'};
 }
 const tier=t<.26?1:t<.73?2:3;
 const choose=a=>a[Math.floor(rng()*a.length)];
 const pools=[
  ['cove strand twins pool delta wrap dunes','lace ring shell tide curl','plug outer arch amber snow'],
  ['delta wrap pool lock dunes twins','tide curl frost shell veil','fossil snow shard inner amber'],
  ['lock delta wrap twins dunes','veil frost curl','tower fossil shard inner']
 ][tier-1].map(group=>group.split(' '));
 const routes=[['01','02','12','10','20','21'],['012','102','021','120','201','212','121','202','101'],['012','102','021','201','212','121','202']];
 let bands;
 for(let k=0;k<6;k++){
  const order=choose(routes[tier-1]);
  bands=[];
  const coat=tier>=2&&order.includes('2')&&rng()<(tier===3?.61:.22);
  for(const n of order){
   if(n==='2'&&coat&&!bands.some(b=>atlas[b].cover)){bands.push(...choose([['glaze','arch'],['cap','amber']]));continue}
   bands.push(choose(pools[n].filter(b=>!bands.includes(b))));
  }
  if(bands.join(' ')!==previous)break;
 }
 return {id:[0,9,14,19][tier],tier,bands,label:['','进阶','高难','极难'][tier]};
}
function levelFor(r){
 if(r.extra){
  const {who,day,slot,bonus}=r.extra,origin=book[r.id],patient=cast[who].patient;
  const plan=r.extra.walk;
  if(plan){
   const {tier,bands,label}=plan,big=bands.filter(k=>atlas[k].mode!=='mix').length;
   if(origin.special)return {...origin,patient,who,day,slot,tier:1,label:'特别委托',bands,
    fatigue:.88,penalty:.92,restless:patient===2,bonus:9,combo:origin.special==='pearl'?3:4};
   const require=tier?big:0;
   return {...origin,who,day,slot,patient,tier,label,bands,boss:tier===3,
    restless:tier>0&&(tier===3||patient===2||tier===2&&r.seed%3!==0),
    fatigue:[.22,1.02,1.16,1.32][tier],penalty:[.3,.97,1.12,1.26][tier],
    combo:[0,6,10,14][tier],min:tier?74+tier*5:origin.min,
    require,goal:require?'整取 '+require+' 件':origin.goal,
    bonus:tier?6+tier*3:6};
  }
  const rng=random(r.seed),choose=a=>a[Math.floor(rng()*a.length)];
  let bands=origin.bands;
  if(day===1&&!bonus)bands=[['butter'],['down'],['seed']][slot];
  if(bonus){
   const pools=[['twins','lock','wrap','delta','pool','dunes'],['arch','snow','outer','amber','fossil','shard','plug'],['curl','tide','veil','frost','shell','ring']];
   const first=Math.floor(rng()*3);
   bands=Array.from({length:r.extra.served<6?2:3},(_,i)=>choose(pools[(first+i)%3]));
   if(rng()>.72)bands.splice(0,2,...(rng()>.5?['glaze','arch']:['cap','amber']));
  }
  const young=patient===2;
  return {...origin,bands,who,patient,restless:young||origin.restless,day,slot,
   ...(bonus?{name:'夜访',combo:5,min:75,require:0,goal:'',flawless:false,sweep:0,boss:true}:{}),
   ...(day===1&&!bonus?{name:['初次开张','窗边的客人','末班夜话'][slot],combo:0,min:45}:{}),
   fatigue:origin.fatigue*(young?1.06:1),penalty:origin.penalty*(r.extra.served>=27?1.08:1)};
 }
 if(r.id>=0)return book[r.id];
 if(typeof r.practice==='number')return book[r.practice];
 const s=atlas[r.practice];
 return {...book[0],id:-1,name:s.name,bands:[r.practice],line:'慢慢来，时间还早。',special:s.special,goal:'',patient:0};
}
function setup(id,seed,zone,practice='',extra=''){
 const l=levelFor({id,seed,practice,extra});
 const band=l.bands[zone],data=atlas[band],rng=random(19457+seed*37+zone*593);
 const rot=seed?(rng()-.5)*(extra?2.7:.72):0;
 const variant=seed?.9+.2*rng():1;
 const depth=l.bands.slice(0,zone).reduce((z,k)=>z+(atlas[k].cover?0:224),0);
 const support=data.cover?setup(id,seed,zone+1,practice,extra):null;
 const tier=extra?.walk?.tier||0;
 const changes={};
 if(tier){
  if(data.mode==='plug')changes.contacts=Math.min(10,data.contacts+Math.floor(rng()*(tier+1)));
  if(data.mode==='ring'){
   changes.slices=Math.min(12,data.slices+Math.floor(rng()*(tier+1)));
   changes.width=data.width*(.91+rng()*.19);
   changes.thickness=data.thickness*(.96+.06*tier+.08*rng());
  }
  if(data.mode==='mix'&&!data.cover)changes.beds=data.beds.map(row=>{
   const b=row.slice();b[4]*=.98+.06*tier+.08*rng();return b;
  });
 }
 return {...data,...changes,band,id,zone,depth,seed:seed+zone*73,rot,variant,support,
  precision:Math.max(data.precision||1,1+.065*tier),fragile:data.fragile||l.id===18||tier===3&&data.mode!=='mix'&&seed%3===0,drift:false};
}
const stages=['暖木初灯','巷口夕照','花间小院','海风入窗','夜雨映灯','朱红听风'];
const costs=[0,360,700,980,1390,1850];
const starsNeeded=[0,8,24,48,80,120];
function expand(p){
 const i=p.stage+1;
 if(i>=stages.length||p.balance<costs[i]||p.rep<starsNeeded[i])return false;
 p.balance-=costs[i];p.stage=i;p.style=i;return true;
}

return {atlas,book,chapters,costs,dailyKey,expand,friendFor,gifts,levelFor,regulars,rollCase,setup,stages,starsNeeded};
})();
const __earModule20=(()=>{
// Short notes, in order of the three chair conversations. A slash separates replies.
const notes=[
 ['我把相册从顶柜上搬下来了。第一页那张合影里，我还比她矮半个头。/练字那张草纸让她捡去了。她问我，怎么把她名字写了二十六遍。','今早把自行车后座擦干净了。她说，扶可以，可别偷偷使劲。/沿河那条路我走了一遍。第二棵柳树下有个小坑，我拿粉笔圈上了。','今天我坐七路头一回坐过了站。/赶上最后两碗豆浆。她那碗多一勺糖。'],
 ['我给谱子上的空白画了一个小窗户。/爸爸寄来老钟上弦的录音，末尾还有一句“录上没有”。','上弦钥匙放回盒里了。那张票只露出小小一个角。/第一排留了个座。演出前，那里一直放着我的琴盒。','钟铺门口的合奏，有个走快两分钟的家伙。/我在找一首适合打烊时拉的曲子。'],
 ['写收信人时，我把自己的名字工工整整写了一遍。/地址写好了。楼层后面我忍不住添了句，有牵牛花的那户。','我把画压在秋千旁一块扁石头底下了。/外婆正在翻相册给我找当年的海滩。','画好了灯，窗里还缺个你。/我从第一站坐到最后，正好用完一盒彩铅。'],
 ['这是一颗纸星星。天气播报那天，我把它装在左边口袋里。/我画了一张座位表。橙子的座位，被我涂成了太阳。','紫色纸快用完了。我用最后一点给橙子做了小皇冠。/前排看得好清楚，连橙子的新门牙都看得见。','我们等了好久，他开口的时候下课铃也响了。/现在有两个人和我一起报天气啦！'],
 ['我给爸打了个电话。他先问我怎么下班这么早。/我拿卷尺量你门口的长凳，猫不让，光量了半条。','我跟陈师傅约在了总站。他说得带支粗一点的笔。/门口的铅笔一晚上削了三次，明天换一支长的。','小册子做出来刚好能装进你围裙里。/第一张图贴好了，我爸在旁边画了一盏灯。'],
 ['片尾念完最后一个地名，导播给我竖了个大拇指。/导播以为机器坏了。我给他看了桌上的明信片。','我妈说去菜场录音也行，先替她把菜篮拎好。/擦唱片的时候，我才知道我妈把歌词都抄在了封套里。','有听众寄来一封信，开头写着，给下了班的你。/今天有人问我，长街的听众还会来信吗？'],
 ['我在纸样上写了四个字，留给自己。/镜面擦干净以后，发现我穿蓝的还是那么好看。','老陈把月票找出来了，非要我照着它的大小做。/我用两只手比过了，口袋得做得深一点。','第一课布摊老板就来抗议了，我们摸遍了他家的布。/她把自己的名字绣在了软尺背面。'],
 ['后窗飘进来一把葱香，是我在试面团。/糖罐被朵朵排成一道小彩虹。','朵朵跟我借了块小黑板擦，说明天要写个秘密。/周日的闹钟关上了。头一回，竟然有点怕睡不着。','七路终点有片草地，正好摊开我们的野餐布。/我一直睡到猫过来推我的脸。'],
 ['信角画的那根羽毛是我从窗边捡的。/手册第二条，开窗前先把信纸收好。','想说的话我在塔顶练了三遍。海鸥学会了两遍。/女儿给我的彩笔只剩下两支，画两盏灯正合适。','今天来了个小朋友，比我先认出了老朋友。/猫比孩子到得早，已经在门口等了。'],
 ['陈师傅戴了两副眼镜趴在那张底片上，看得特别认真。/橱窗那张旧照片前头，这几天总有大人蹲下去看。','我去试站了一次中间，怪不习惯的。/小悠借了我一件跟她一样颜色的外套。','孩子们抢着替我按快门，洗出来一串大笑的我。/洗印第一天，每个人手里都有了一张照片。'],
 ['我买了到海边的票。破例，选了个靠窗的位子。/三号车厢那边又飘来面香。这回我带了零钱。','闺女自己买好了两张票。邻镇竟然只有十一分钟。/闺女把两个闹钟都借走了，说要负责叫我起床。','地图的第一个路标是一只面包。/空白那一块，她用铅笔写着“和爸爸一起去”。'],
 ['绣最后一针的时候，雨恰好停了。/窗布选了三回，挑了最透亮的那片。','孩子们来量了你家门檐的宽度。/我借了两块镜子，给孩子们看招牌在水里的样子。','票留在售票口了，报店名就行。/谢幕的时候，他们给每个人发了一小片纸太阳。'],
 ['我给那把老椅子换了块新帆布。还真有点舍不得坐。/我试了试枕头，才坐下就打了个哈欠。','铜铃的绳子我接长了三寸。/铃绳里多打了个结，风小的时候也能响。','昨晚过桥看见你那点灯光，脚步就慢下来了。/空椅子替我留着，改天我去陪你收摊。'],
 ['找着七路那位老师傅了。他说容他想想，上车的孩子实在太多。/旧门牌簿里掉出了一张车票。我夹回原来的那一页了。','我给老先生留了个贴好邮票的信封。/我泡了两杯茶。这次邮包就搁在脚边。','师父回信了，嫌我折得太齐，拆了半天。/信存好了。到时候我要亲手投给自己。'],
 ['花旁边摆上小纸条以后，好多人站下来念给花听。/拆散的第一束花，一下就少了三枝。','我把陶盆放到了阳光最好的地方。/橱窗的灯泡换成了暖黄，等那位小客人来。','搬来一把藤椅。午后的影子像一块蕾丝布。/有个赶末班车的人，借着灯写了半张卡片。'],
 ['我给早班车师傅留了个座，他竟然还跟我鞠了个躬。/旧报纸不够，我把那条洗软的围裙也包了进去。','辣油试了两锅。第一锅把自己呛出门了。/桌上画了两朵花，一朵红，一朵桂花黄。','他给我端来了两只空碗。说爸，今天咱俩一块儿做。/点菜的时候轮到他着急了。那样子，跟我年轻时一个样。']
];
// A personal signature belongs to one physical letter. Do not change the
// signatures of earlier letters when the player learns a neighbour's name.
const {cast}=__earModule18;
const familiarAt=3;
const introductions=[
 '从前开七路，工牌上印着我的名字。退休后，除了老伴喊我吃饭，好久没人这么叫我了。',
 '这次在信末签了全名。等你在节目单上看见这两个字，就知道哪一首是我写的。',
 '我把名字写在了画的右下角。以后在别的城市碰见那行字，就当咱俩又见了一面。',
 '老师说，写信最后要签名。我特意拿了一张新纸，这回连姓也没写出格！',
 '我爸在地图上添了一行，说画图的也该有个名字。那就从这封信开始吧。',
 '在电台我叫小禾。今天红灯熄了，想用自己的名字，跟你说声晚安。',
 '嫁过来几十年，大家都喊我陈奶奶。今天把自己的名字写在信尾，那个兰字还跟当年绣的一样。',
 '面包袋上盖的都是店章。这一封是我自己写给你的，落款也得自己来。',
 '以前这两个字只往值班簿上写。今天写在明信片上，头一回觉得它们也带着海风。',
 '底片袋上总写着别人的名字。这回我给自己留了一格，也把名字写给你。',
 '车票上有乘客的名字，车长的名字你大概还没见过吧？下回在站台上可以这么喊我。',
 '以前画完布景，总把名字藏在幕布折角里。这回我把它写在了最亮的地方。',
 '挂招牌那年，只顾着给铺子起名。咱们认识这么久，我也该好好报个名字了。',
 '写惯了别人的收件人，这是我头一回这么认真地填寄信人那一栏。',
 '别人总问晚晚是哪一个晚。我把姓也写上了，你看，跟傍晚的晚一样。',
 '摆摊这些年，大家开口都喊豆花伯。信上这三个字，是我爹盼我一辈子有福气。'
];
function signedNote(p,i){
 return p.mail.find(m=>m.who===i&&m.signed);
}
function knownName(p,i){
 const m=signedNote(p,i);
 return m?.read&&m.day<=p.day?cast[i].full:'';
}
function queueSignature(p,i,storyLetter=null){
 if((p.friends[i]||0)<familiarAt||signedNote(p,i))return;
 if(storyLetter){storyLetter.signed=true;return}
 p.mail.push({who:i,day:p.day+1,read:false,signed:true});
}
function letter(m){
 const body=m.episode!=null?notes[m.who][m.episode].split('/')[m.choice]:'';
 return [body,m.signed?introductions[m.who]:''].filter(Boolean).join('\n');
}
function readLetter(p,m){
 if(!p.mail.includes(m)||m.day>p.day)return null;
 const g=cast[m.who],first=!!m.signed&&!m.read;
 m.read=true;
 return {text:letter(m),signature:m.signed?g.full:g.name,first};
}

return {familiarAt,knownName,letter,queueSignature,readLetter,signedNote};
})();
const __earModule21=(()=>{
// Each scene has two handwritten exchanges. The closing question is in cast.js.
const moments=[
 [
  ["我开了三十六年七路车。退休了，五点四十还会醒，手往床边一摸就找车钥匙。|后来还去总站吗？/去。老伙计在我杯子里泡了茶，就等我说一句，今天我可不上班。|谁叫您起床呀？/以前是闹钟。现在老伴醒得比我早，她一翻身我就醒。","头一回载我老伴，她在最后一排晕得不行。你看，这张旧月票上就是她。|照片怎么缺了角？/她自己剪的，说那边的辫子扎歪了。|还随身带着呀？/嗯。每回把车交回站里，我都得摸摸这张票才踏实。"],
  ["我老伴以前在总站替人改衣裳。最近她把裤管收得特窄，怕卷进自行车链条。|新车挑好了？/她挑了辆湖绿的。我问能不能装个车筐，她说先学会拐弯。|谁陪她练车？/我。她坐车上，我在后面跑。比开一天车还出汗。","昨儿我鞋带散了，蹲下系，她居然自己蹬出两米。|她知道吗？/不知道。她回头问我，你怎么喘得跟风箱似的。|您吓着了吧？/我喊了一声刹车，她倒先扭头看我摔没摔。"],
  ["老伴骑车带我去看花，我才知道那棵玉兰就在七路的拐弯处。|开车看不见吗？/那儿要并线，我眼里就剩两面后视镜。三十六个春天啊。|她一直知道？/她说每年都要从树底下过，捡一片花瓣夹进账本。","我翻了下她的账本。每天的菜钱下面还有一行小字，写我几点到家。|有哪天特别早吗？/有一天我提前两小时，她在旁边画了个笑脸。|今天会写几点？/她今天先出门了。临走还喊我，别光顾着等，自己找点乐子。"]
 ],
 [
  ["我爸修钟。十七岁我进乐团，租的房间终于静了，第一晚却没睡着。|太安静了？/嗯，听不到他关店前给那一排钟挨个上弦了。|后来怎么睡的？/枕头底下塞了只旅行闹钟，拨快五分钟，跟家里一样。","我在写第一场小演出的曲子。写到我爸拉下卷帘门，笔尖就停了。|门落下来是什么声？/先哗啦啦一串，最后他会用手托一下，怕吵醒楼上的我。|先拉给自己听过吗？/拉过。每次到这里，右手自己把弓提起来，像在等谁接。"],
  ["照片是爸爸拍的。他把演出海报贴满钟表铺，连玻璃上的营业时间都盖住了。|他以前听你拉吗？/他在隔壁修表。我一停，他就敲两下墙，意思是接着来。|有给他留票吗？/留了两张。他说一张就够，另一张放橱窗里，得摆正。","我给他打了三回电话，开口都在问店里的钟快了没有。|你最想说什么？/想说有一段专门写给你的，听见没声音的地方别着急。|他没听出来吗？/他问我要不要帮忙调音。我说爸，这个你可修不了。"],
  ["演出那晚，我爸站在过道边。到我停弓的地方，全场就他轻轻敲了两下椅背。|你听见了？/嗯，小时候练琴他就这么催我。我那一下差点笑出声。|后来问他了吗？/他说手痒。回家才承认，怕我一个人站在台上觉得冷清。","散场以后，一个没买到票的孩子扒着门问，明天还是这个点吗？|你怎么回的？/我说等我找个不用买票的地方。他伸出小指头，要我说话算话。|他听到多少？/最后一句。他能把尾音哼得准准的，我想让他听听开头。"]
 ],
 [
  ["外婆带我住过海边。她做饭时，我就趴在绿玻璃窗后画画。|所以海是绿的？/对呀。等我长高能推开窗，蓝色的海反而看着不对。|画还在吗？/有一张抄在明信片上。跟着我跑了十几座城，四角都起毛了。","这些年我给旅馆画墙。每换一间房，就把那张片子摆在床头。|背面写了什么？/只写了外婆两个字。写到地址，就想起小屋的门牌已经摘了。|想回去看看吗？/想。可我怕碰见新房主，问我站在他家窗下干什么。"],
  ["那棵树就在外婆从前的小屋边。我摊开纸，刚起稿，几个孩子就围过来了。|他们也想画？/一个按纸角，一个管颜料。最小的那个一直问，为什么不画我。|这次海是什么颜色？/小屋虽然拆了，可画到水浅的地方，我偷偷添了一笔绿。","等颜料干的时候，外婆打来电话，一口气问了三样东西还在不在。|问了什么？/树、井盖，还有窗下那根晒鱼干的绳。偏偏最后一样我没画。|你给她看画了吗？/给她拍了一角。她说纸上的孩子光着脚，跟我小时候一个样。"],
  ["我租下你楼上的小房间了。箱子轮都用来垫花盆了，这回是真的走不了啦。|要帮你修吗？/先不用。先让那几盆花过个冬，我可不急着把箱子推走。|这次住多久？/房东让我试住一晚，我问他能不能把四季都试一遍。","这几年我画的都是别人想看的风景。今天把空白画布立起来，还有点不习惯。|有多大一张？/刚好一扇窗那么大。我想挂在楼梯口，进来的人都能看见。|有人催你交画吗？/楼下的猫算吗？它已经踩了一朵梅花上去啦。"]
 ],
 [
  ["妈妈四点就起来做面包。这颗星星是她拿面粉袋的边边给我折的。|它有名字吗？/叫小晴。妈妈说，她上早班的时候小晴替她陪我。|我能看看吗？/只能看一下哦。尖尖有点扁了，是我练习的时候捏的。","昨天我对着烤箱报了三遍天气。玻璃里面的小朋友跟我说得一样好。|也有人听吗？/橙子听了，她是我同桌。她说要是忘了就看她。|最难说哪一句？/大家早上好。说完这句，后面的云呀风呀自己就会跑出来。"],
  ["我报完天气，听见后门咔嚓一声。妈妈太高兴，把手里的面包捏扁了。|那个面包呢？/分给我和橙子了。一人一半，像两片小小的云。|你有跟妈妈说话吗？/没有。她比了两个大拇指，围裙上还沾着白白的粉。","橙子说她也会紧张。她把稿子卷成一根小棍，又慢慢展开。|她要说什么？/明天有大风。她连风刮几级都记得，可就是怕站起来。|她最喜欢什么？/紫色，还有人听她说话的时候使劲点头，我都记住了。"],
  ["老师叫我去一年级带弟弟妹妹报天气。他们喊我姐姐，我一高兴就答应啦。|后来呢？/一个小弟弟把脸埋进袖子里，我一下子就想起我第一天。|姐姐准备了什么？/一盒纸星星。最小的一颗我想留给最晚开口的人。","排练时他一直牵着我，手心都潮啦。可在院子里他会指着云告诉我那是鲸鱼。|他喜欢鲸鱼呀？/他还会学鲸鱼喷水呢，一喷水我们就全笑了。|他想上台吗？/想呀。他给自己画了个小话筒，用纸卷的，还偷偷试过声音。"]
 ],
 [
  ["我爸在总站接了我六年。现在他腿脚不便，我却连陪他走到车站都得看工作消息。|以前在哪儿碰头？/报亭边。他举着晚报，我在人群里找那张特别大的报纸。|今天怎么有空？/我把通知关了，出来替他试走一条路，想画成地图。","手机说从家到总站只要八分钟。我扶着他走了一回，走了半小时。|中途歇了几次？/三次。最后一回他坐在花坛边上，站起来还装作在拍裤子上的土。|他怎么说？/他说不急，先让我回去上班。我听了比加通宵还难受。"],
  ["我爸用红笔圈的是老电影院门口，从前他跟我妈第一次见面的地方。|现在还认得路？/比我认得准。他说卖菜的那排摊位，以前就是售票窗口。|你陪他去了？/去了。他在卖葱的摊前站了半天，跟摊主讲起第一排的票价。","我把坡度标得可细了，结果他拿铅笔添了一行，下午三点这儿有树荫。|这个真得记下来。/对，我的数据里可没这项。还有哪家愿意借凳子，我一个人试不完。|问过街坊吗？/还没。代码写了一屏，打招呼那句话改了十来回。"],
  ["这两个小时，我跟我爸背着卷尺出门。测了两条坡道，顺便吃完了一整条街。|哪家最好吃？/豆花伯的摊。他把门槛磨平了，我爸坚持给他画颗星。|你爸也肯出门了？/比我还积极。昨天我下楼，他已经把邻居都叫齐了。","桌上那张地图翻来翻去，正面写满路名，背面写满各家的开门时间。|还有人往上添吗？/昨天有人加了一整条遛狗路线。用的还是荧光笔。|你爸看得清吗？/他拿放大镜看，嫌我字小。我想，做地图总得让用的人看得清。"]
 ],
 [
  ["我在电台读了七年夜信。下播买碗馄饨，跟老板说的居然是感谢您的来电。|老板怎么接的？/他说本台还有香菜，您要点一首吗？我当时就笑醒了。|下播还要工作吗？/我会把留言从头听一遍。有个声音错过一次，我就怕再错过。","最近每周四，导播都会在我桌上放一张卡片。正面是张小小的码头。|同一个地方寄来的吗？/邮戳一个比一个远，正好沿着江往下游走。|有署名吗？/没有。连写坏的字都没有，就好像等我替它开口。"],
  ["三年前有位听众点歌，我客客气气喊她阿姨。后来才知道，电话里是我妈。|没认出声音吗？/她特地捏着嗓子，说这样才不耽误我上班。|她点了什么歌？/我小时候总听的那张老唱片。副歌前面会跳一下，我还以为是录音坏了。","我回家摆好设备，她把话筒挪到一边，问我菜价涨了知不知道。|平常在家爱说什么？/从鱼摊的小猫聊到我六岁那年走丢，谁来都拦不住。|给她放点熟悉的声音？/她最爱边择菜边哼那首老歌。我们家还有台能转的唱机。"],
  ["妈妈那期播出去，好多人写信说，我也好久没好好听家里人说话了。|你回信了吗？/回了十二封。写字比念稿子慢多了，一晚上只写完三封。|妈妈听了吗？/听了两遍。她在我换气的地方插嘴，收音机又不会答她。","最后这封写给妈妈。开头挺顺，写到结尾，我又习惯性说了句感谢您收听。|她平时怎么叫你？/高兴的时候叫小禾苗，生气了就连名带姓地喊，两个字都特别响。|想让她听到什么？/想告诉她，下次打来我肯定认得。她不用再当那位阿姨了。"]
 ],
 [
  ["我在七路总站踩了四十年缝纫机。老陈车一到，我就知道该收摊了。|是听喇叭吗？/听他咳嗽。他总拿条长得不像话的裤子过来，站在旁边干咳。|这双手做过多少衣裳？/没数过。街上办喜事，我一眼就能从背后认出哪件嫁衣是我改的。","偏偏我自己的嫁衣，只赶上在领口绣了两朵花。那块陪嫁布就一直压在箱底。|还记得花样吗？/白底蓝枝，整匹布上就一只小鸟。得把它留在一眼看得见的地方。|留着想做什么？/以前想着做件长衫。如今我骑车，短外套倒是正合适。"],
  ["这件蓝外套我拆了三回。老陈说，你给别人做衣裳可没这么磨蹭。|哪里不合心意？/一抬胳膊，袖口就往上跑。骑车得把胳膊往前伸呀。|他肯帮你试吗？/给他穿了一下，他把肚子吸得紧紧的，生怕撑坏我的布。","袖子缝完还剩两块料子。小鸟那块正好可以缝个兜。|平时兜里装啥？/老陈给的旧车票，压得平平的，舍不得折。|手冷的时候呢？/河边骑车风大，停车时总想把手揣起来，暖一暖。"],
  ["面包师来学做围裙，还带着她女儿。小家伙一眼看上了我衣裳上的鸟，也嚷着要跟我学。|交学费了吗？/交了一只热面包。等我吃完，她已经自己穿好线了。|多大的孩子？/站直了刚到我桌面。她说想给妈妈的围裙添个装铅笔的兜。","我替那孩子也备了一只软尺，她把它往脖子上一挂，抬头问我，做错了能不能拆。|你怎么说？/我把自己那道拆了三回的袖口翻给她看，她马上就坐下了。|怕她扎手吗？/先用钝头针在打好洞的纸板上试，连纸样我都裁好了。"]
 ],
 [
  ["我一个人带朵朵开面包房。揉第一盆面的时候，得把闹钟塞在枕头底下，怕吵醒她。|那只猫几点来？/比闹钟还准。它在窗外看着我，等烤箱亮了就走。|朵朵能睡到几点？/七点。起来第一件事是搬凳子，去数招牌上的面包。","招牌是我俩一起画的。我画了店里卖的四种，朵朵又在角落画了一只。|她画的是什么？/一只歪歪的月亮。她说那只是给妈妈当早饭的。|怎么没摆出来卖？/我试着捏过几回，一烤就鼓成圆的。昨晚总算留住了那弯小尖。"],
  ["吴师傅就是总站改衣裳的陈奶奶。朵朵穿着她缝的小围裙，往镜子前面一站，问我几点交班。|像个小店长？/嗯，拿着一支粉笔，在黑板上写了好大一个早字。|她想接什么班？/她说她管早饭。我问是管卖还是管吃，她说管我吃。","有天早上忙完，我才看见她留在桌上的半只面包，下面压着一张画。|画的什么？/两张椅子，一个盘子。她连我坐哪边都画好了。|你坐下来了吗？/坐了。面包早凉了，我还是一小口一小口吃完了。"],
  ["前几天停电，炉子没法开。我抱着朵朵坐在门槛上，看见云从街头飘到街尾。|她急吗？/急呀，催我看快点。她说那朵兔子马上就要变成萝卜了。|生意怎么办？/邻居把没烤的面团分了，晚上给我端回来两笼馒头。","来电以后，我在黑板上写下周一休息。朵朵赶紧拿走板擦。|怕你反悔？/她把板擦藏进书包，说等星期二再还给我。|你想睡个懒觉吗？/想。也想知道，早晨九点钟的长街闻起来是什么味儿。"]
 ],
 [
  ["我接我爸的班，在离岸三公里的岛上守灯。有只海鸟少一根尾羽，我一眼就认得。|它常来吗？/北风一刮就来。它在外头啄玻璃，我在里头记风向，像搭夜班。|你怎么认出来的？/我给它画过像。画了二十多张，张张都缺同一笔。","以前十天才有一班补给船带我回家。现在船上运来的新设备，能自己看天气了。|这回能常回家了。/嗯，我女儿已经腾出书桌的一半，给我放望远镜。|还留着值班簿吗？/留着。除了潮汐，还记了猫什么时候来，候鸟什么时候走。"],
  ["女儿把床头灯调成了塔上的信号。她拿被子蒙住脑袋，等第三秒过去。|她数得准吗？/比我准。她说等我回家的时候，趴在窗台数过好多遍。|为什么躲进被子里？/她说那里是船舱，灯一闪，她就知道船该往哪儿开。","以前她睡着了，船才靠岸。现在我坐在她床边，她反而有问不完的话。|都问些什么？/问我海鸟睡不睡觉，问岛上有没有卖冰棍的，最后那句最难答。|你也问她了吗？/问了。她说最想我的时候，就把我画在作业本的角上。"],
  ["我把海鸟速写订了本小册子。女儿拿去班里，回来捎了二十张涂得花花绿绿的纸。|都是画给你的？/是他们想看的鸟。还有个孩子画了只戴着帽子的企鹅。|小册子还你了吗？/她说先借几天，图书角借阅的名单都排到下个月了。","老师请我带孩子们去岸边走一趟。我当了一辈子守塔人，头回当向导。|女儿也去吗？/她已经给自己别了个小牌子，写着副队长。|准备好了吗？/我把望远镜擦得透亮，连安全的步道也和老师走了两遍。"]
 ],
 [
  ["搬照相馆时，我从柜子缝里翻出一卷三十年前的底片。是长街那群放学一起等车的孩子。|小悠还是小不点吧？/她最矮，抱着外婆的菜篮，篮子都快到下巴了。|怎么没送出去？/那年店里进水，我以为底片全坏了。现在洗出来，七张脸都清清楚楚。","我给每人洗了一张。写到信封上的名字，才发现我只记得小名。|有线索吗？/照片后面是七路车，司机正探出头来，连帽徽都看得清。|街上有人见过吗？/还没给人看呢。倒是我那扇大橱窗，正好空出来一块。"],
  ["那七个孩子想照原来的样子再拍一回。他们说这次得把拍照的人也算进去。|以前没人给你拍？/我翻了几大本，只找到一张玻璃上的影子，脸还让相机挡住了。|这回谁按快门？/我把自拍线藏在袖口。越试越别扭，像变戏法。","小悠带回来一个跟当年差不多大的菜篮子，说这回让我拎。|你愿意吗？/拎着东西心里踏实些。可他们还想让我挑个最显眼的位置。|旧照片带去吗？/当然，我拿它对位置。现在画面里要多塞一个大人，得往后退两步。"],
  ["合影洗出来，我盯着里面的自己看了半宿。那个笑得眼睛都没了的人，真是我啊。|谁逗你笑的？/孩子们一起喊，邱姨别动！这句话我冲他们说了三十年。|挂起来了吗？/两张并排挂在橱窗。每天都有人停下来找不同。","有人带着自己的孩子来问，能不能跟我学拍照。我把旧相机都翻出来了。|先教他们调光吗？/先教他们开口问，能让我给你拍张照片吗？我自己都忘了问过多少人。|要留作业吗？/想让他们拿回去洗，一人带两张。这样就有一张可以送出去。"]
 ],
 [
  ["我跑夜车十一年，沿途每一站都能背。女儿问我窗外那座塔是什么颜色，我没答上来。|车上看不清？/到那儿是凌晨，窗子里只看得见一闪一闪的光。|她怎么想起问这个？/她画作业，题目叫爸爸去过的地方。我只能给她画一节车厢。","旅行册扉页，她替我画好两枚小图章。一枚是灯塔，另一枚是站台边的面馆。|哪家面馆？/有盏红灯那家。每回经过我都闻到葱油味，车停两分钟，来不及吃。|扉页还有字吗？/有，写着请爸爸下车后再盖章。你看，连印泥都给我备好了。"],
  ["我把第一张车票贴进旅行册。女儿指着旁边空白问，爸爸，谁跟你一起去的呀？|你说了什么？/我说一个人。她拿铅笔在旁边添了个小辫子，说这下有伴儿了。|她也想去吧？/嗯。她把小书包塞满了，里面居然有两套牙刷。","她小时候跟我坐过一回夜车，半夜醒了，摸到旁边的铺位是空的。|你去查票了？/是啊。等我回来，她抓着我的帽子，怎么都不肯撒手。|这次能一直陪她吗？/这趟我休班。我跟她说，咱们找一段天亮着也能走的路。"],
  ["这回女儿管出发时间，我管背包。她蹲下看一队蚂蚁过路，我居然一次也没催。|没错过车吧？/错过一趟。她说那就等下一趟，我一下想起来，自己已经下班了。|背包装满了吗？/满了。她一路捡东西，还给每一件都起了站名。","晚上翻开旅行册，纸缝里掉出一片小叶子。她说这是我们俩才知道的车站。|这站叫什么？/慢慢来站。她还用红笔在边上加了个小小的停字。|还有别的站吗？/有，蹲下来站、分半块饼站。都得画下来，不然我怕忘。"]
 ],
 [
  ["十二年前我在戏班画山，笔刷得有你手掌宽。如今修伞，笔尖细得只剩几根毛。|不画大景了？/晴天还回去帮忙。可一把伞撑开，画离人的眼睛就两拳远，糊弄不得。|今天画的是哪把伞？/门外那把。一个毕业班的孩子送来的，伞底密密麻麻签满了名字。","他们说拍毕业照那天下了雨，全班轮着撑过这把伞。明天要带它去看老师。|能换块伞面吗？/我也问过。领头那个摇摇头，说换了，大家就站不到一起了。|最难补的是哪儿？/伞骨边上。缝得密了挡住字，疏了雨水又会漏下来。"],
  ["伞送走没多久，戏班的老搭档来找我，说要把孩子们取伞那一幕搬上台。|你又要画布景了？/嗯，这回画咱们这条街。他把旧画架也扛来了，腿还一长一短的。|孩子们知道吗？/知道。已经争起来了，谁来演那把伞，谁来演落在伞上的雨。","我撑着伞站在街口画草图。雨停了，纸上还空着最中间那一块。|原来想画什么？/原来想画雨丝，后来发现人一走动，雨才有了形状。|地上也要画吗？/要。长街的灯掉在水坑里，一踩就是一朵花。"],
  ["戏散了，有个孩子留下来，拿着一把素白的小伞，想请我给他画片晴天。|你画了吗？/画在伞里边。他一抬头，就能看见自己家阳台上晒的被子。|画完还会演吗？/他问我，下回能不能演一出雨已经停了，大家还舍不得回家的戏。","班主说场地找好了，就在街口。节目单上印着所有人的名字，最上面一行却空着。|等你题字啊？/是啊。我挑了支最粗的笔，蘸饱了墨，站了半天没落下去。|想起什么了？/想起那些孩子挤在一把伞下的样子。戏散了，伞还在街上走呢。"]
 ],
 [
  ["年轻时我背一把折椅沿街走。攒够了钱，才在报亭边开了长街第一间采耳屋。|门槛怎么磕的？/搬柜子时我踩空了一脚。我舍不得花钱修，拿黄铜皮包了边。|还记得头一位客人吗？/记得。他坐下说，师傅，我就想找个地方眯一会儿。","那人后来又来，进门先问我，今天这张椅子能不能借他睡一刻钟。|您答应了？/答应了。我连门铃都拿布包起来，怕有人进来吵醒他。|怎么认出他的？/鞋底沾着面粉。他在巷口上夜班，每回都把脚缩在椅子外面。"],
  ["我退休那年，把这枚铜铃摘下来带回了家。老陈经过店门口，愣是倒回来瞧了两眼。|为什么带走了？/怕接手的人嫌它吵，顺手扔进抽屉。我想等个愿意听它响的人。|它还响吗？/你听。里面那颗小铜珠是我自己敲的，响到最后会抖一下。","上回坐你这儿，我话讲到一半停了好久。你手没停，也没催我。|您那会儿在想什么？/想这枚铃该搬回来了。它装在我口袋里，走一步就响一下。|还要包块布吗？/留一小块吧。碰上来补觉的人，用得着。"],
  ["以前打烊，我常常坐在门槛上。街坊跟我说了一晚上的话，轮到自己，倒没处说了。|后来跟谁说？/跟最后一班车的老陈。他把车停好，拎两碗馄饨来找我。|您也有烦心事？/有啊。头一年最怕没人进门，后来最怕门响了，自己没力气再笑。","今天路过，看你把椅背擦得发亮，我突然想问件跟店里生意无关的事。|我在听呢。/从我进门到现在，你那杯茶就没动过。忙起来也会忘记口渴吧？|您说，别客气。/这盏灯照得到街上每个人，可坐在灯底下的人，容易忘了自己。"]
 ],
 [
  ["师父退休，交给我最后一条邮路。包底还压着一封退了两次的信，信封都快磨透了。|地址写错了？/长街换过两回门牌。信上那地方，如今亮着你家的灯。|寄信人能找到吗？/邮戳是海边的小镇。没留回信地址，我连问路都没处问。","我从旧地图上找到报亭的位置，沿着街问了一圈，人人都说在那儿等过车。|没写收信人的名字？/没写。信封右下角画了把小伞，雨点是蓝墨水点出来的。|师父认得吗？/他说要是我找着那个人，也替他道一声谢。问他为什么，他又不说了。"],
  ["我顺着那盏灯找到了林叔。报亭收摊以后，只有他还肯陪孩子们等末班车。|核对过了吗？/核过了。寄信人托街道捎了话，林叔连小伞的颜色都说对了。|信交给他了？/交了。老爷子先把手上的茶水擦干，才用两只手把信接过去。","我把自行车推出巷子，才发现车锁还没开。脚在往前走，心还在那把椅子边。|他喊住你了吗？/他喊我小满，问我想不想喝杯茶。我隔着半条街听得清清楚楚。|师父为什么不让回头？/他说信送到了，接着就是人家自己的故事了。可这次他也托我带了句谢。"],
  ["林叔把旧门牌一户户抄下来，装进信封，写上邮差小满亲启。收件栏第一次是我的名字。|信送到了哪儿？/送到邮局。我照常把它分到自己的格子里，分完才反应过来。|里面还写了什么？/他说以前有个小孩，等车时最爱帮人认门牌，后来成了我师父。","我把旧门牌订成小册子，第一页留了白，想夹一封自己写的信。|信纸挑好了吗？/挑好了，印着一条细细的蓝线，弯到最下面，刚好是长街的样子。|打算写什么？/想写我终于知道，为什么有人愿意多等一班车。"]
 ],
 [
  ["我以前替人布置婚礼。满厅的花，散场时常常一朵都没人带走。|那些花后来呢？/我抱去赶末班车。有个姑娘问能不能给她一枝，我干脆把整束塞给她。|所以来街上开店？/嗯。我想看看一枝花离开花店以后，究竟会去谁家。","开店一个月，我每天都留一束在门边，纸条上写着今天也辛苦了。|有人停下来看吗？/有个穿工服的姑娘，读完还把卷起来的纸角抚平了。|标了多少钱？/没标价。昨天我躲在帘子后面，听见有人说这么好看，一定很贵。"],
  ["那位客人发来照片。她拿空果酱瓶当花瓶，贴纸都没撕，根就从草莓旁边钻出来了。|她怎么发现的？/换水时瓶子举到窗前，白白一根，她以为是没洗干净的糖丝。|你还认得这枝花？/认得。花瓣缺了一个小角，像谁偷偷咬过一口。","她说这枝花坐过两趟公交，陪她搬了一次家。明天想装进篮子里，带它回长街。|像走亲戚一样。/可不是嘛。我连店里的空位置都量了一遍，怕它来了没地方坐。|它喜欢什么地方？/喜欢光。每天早上都朝窗户那边歪一点，跟我赖床时正相反。"],
  ["那天打烊，我在门把手上发现一束野花。包花的纸背面写着，卖花的你也辛苦了。|认出谁的字了吗？/好几种笔迹呢。有人负责写字，有人只在旁边画了个歪歪的笑脸。|这束留给自己了？/放在吃早饭的桌上。我第一次知道，醒来有人送花是什么滋味。","后来有人留下一封信，有人留下一小把种子。门口那张小桌子渐渐放不下了。|想让大家坐坐？/是。有人在那儿站着写了半个钟头，我都替他手酸。|种子准备怎么办？/装进一只只小纸袋，写上花期。谁知道来年哪扇窗会先开花呢。"]
 ],
 [
  ["我在长街摆了二十七年豆花摊。儿子从够不着锅沿，到一只手就能把整桶豆子拎起来。|他今天没来？/去外地学做菜了。我送他上车，嘴上说快走，手还拽着他的包。|以前谁先起床？/他。水一开，他拿勺子敲两下锅边，我在里屋就听见了。","收摊我照旧盛两碗，一碗小的归我，一碗大的摆对面。等凉了才想起来。|大碗是他挑的？/小时候跟我去赶集，他抱着那只碗不撒手，说要快点长大。|他来电话了吗？/来了。问我早上吃了没，我把镜头往旁边挪了挪，没敢拍桌子。"],
  ["儿子在外头跟师傅学了几道菜，寄来的菜单第一行就是长街豆花，后头画了个红圈。|红圈什么意思？/他说是招牌菜。我戴上眼镜一看，配料跟我的方子差老远。|他学会做豆花了？/以前叫他看火，他说热。哪想到我每次点浆，他都躲在门帘后面看。","昨晚我照他写的熬了一小罐红油，刚揭开盖子，隔壁卖馄饨的就探头了。|闻起来香吗？/香，芝麻烘得正好。可我这双手撒了二十几年桂花糖，有点不敢下勺。|问过老客人吗？/他们都说让我先尝。你说说，怎么一个比一个精。"],
  ["儿子把小店的门脸拍给我看。招牌上那个豆字，怎么瞧都像我写的。|还真是您的字？/他把我以前写的价目表拍下来，请人照着描的。连墨点都在。|他请您去的吗？/他说爸，头一桌给你留着。讲完就挂了，大概怕我听见他哭。","我在车站边挑了双新鞋，路过厨具店，又差点买一把大勺。|打算去帮厨？/惯了。刚想掏钱，记起儿子说这趟不许我进后厨。|那带点什么去？/带只小碗吧。往后他掌勺，我就在桌子这头等着吃。"]
 ]
];
const street=[
 ["拐角新摆了一个旧书箱，规矩是拿一本，留一本。|今天翻到了什么？/一本食谱。红烧肉那一页满是油指头印，看来值得试试。|想留哪本？/一本旧地图，能在上头找到还没搬家的七路总站。","书里掉出张纸条，写着读到这儿，抬头。|你抬头了吗？/抬了。正赶上一群鸽子从屋檐上飞过去。|也留一张吧。/我就写，坐一会儿，下一班车还有的是。"],
 ["你门口那只猫，刚才跟了我半条街。|它饿了吧？/嘴角还沾着饭粒呢。我一蹲下，它就把尾巴绕在我鞋上。|它想去哪儿？/快到路口时它反倒跑到前面，一步一回头，像给我带路。","等我进了店，它才慢悠悠地回到门垫上。|该给它起个名字了。/叫掌柜怎么样？看它眯着眼的样子，像极了在算账。|你也被它带来过？/带过三次了。要是哪天它没来，我倒会去找它。"],
 ["路口有个摊位，拿一段声音就能换一张贴纸。|你录了什么？/把手伸进衣兜里晃了晃，钥匙碰到硬币，有点像下雨。|能录店里的声音吗？/我刚想问你呢。就录门开那一下，别把你我的话录进去。","收声音的人说，想做一张闭着眼也能认出来的长街地图。|第一站是哪儿？/车站，先听报站名，再听人群散开，最后是扫帚扫地。|你想往哪儿走？/想听听早上还没开门的店，一家一家把灯打开。"],
 ["我刚看见花店门口有张长凳，坐上去才发现，凳子底下藏了一排粉笔。|有人画过吗？/画了个大圆圈，里面有一只比房子还大的猫。|你挑了哪一根？/白的。就剩一个小头，写完一个字刚好用完。","我在石板上留了个家字。风一吹，白色的粉末落了我一鞋。|那可得慢点走。/我刚才试了几步，回头看，有半条街的小白脚印。|下回我也去添一笔。/给它添扇小窗吧。从街对面回头，窗户里有光才好找。"],
 ["豆花伯在摊上放了两只空罐，甜的投左边，咸的投右边。|你投哪边了？/我掏出两枚硬币，左右各投一枚。两边都舍不得输。|有奖品吗？/赢的那边明天多一勺料。你看，那两只罐子都快满了。","有个小孩把自己的玻璃弹珠放在两只罐子中间。|他想吃什么？/他说得等妈妈来，妈妈点哪碗，他就吃另一碗，好分着尝。|豆花伯看见了吗？/看见了，特意给他留了两把小勺，还拿开水烫了烫。"],
 ["楼上的人晒了张雪白的床单，晚风一吹，墙上就像在放电影。|今天演什么？/一盆花追着一只鸟跑。后来花盆歪了，鸟飞走了。|谁在看呀？/等车的几个人。车来了，大家说说笑笑地一起往前走。","刚才窗子里伸出两只手，比了个兔子，底下有人鼓起掌来。|你也拍手了？/拍得最响那个就是我。楼上那双手还朝我鞠了个躬。|下回带个小板凳去。/你坐头一排，我帮你看着店门。散场了一起回来。"],
 ["刚才有人在车站捡了一只手套，仔细套在站牌最矮的角上。|什么颜色的？/明黄的。远远瞧着，像有人站在那里招手。|丢东西的人来了吗？/我等了一会儿，只等来一个提着菜篮子的奶奶。","奶奶从篮子里找出一截红线，把手套轻轻系住了。|怕被风吹走？/嗯。她打了个活结，说那个人腾出一只手也能解开。|好细心啊。/是呀。我一整天忙得团团转，看到那个结才慢了下来。"],
 ["桥头新装了一面大镜子，原本给拐弯的车看路，大家经过都停下来照照自己。|你也照了？/照了。那面镜子把我的头照得好圆，远处的人都只有拇指那么大。|能照到店吗？/能，像一盏搁在口袋里的小灯。招牌上的字刚好倒过来。","刚好有个小朋友从对面走来，跟镜子里的我打招呼。|你挥手了吗？/挥了半天才发现他站在身后，我俩一起笑得直不起腰。|明天我也去看看。/站在桥头第三块石板上，能同时看见街头和街尾。"]
];
const followUps=[
"车队有个新司机，停车前也会小声跟车子说声辛苦了。|谁教他的？/我没教过。问他才知道，他小时候每天就坐我驾驶座后面。|您跟车子说什么呀？/明天老时间见。后来退休的那天，我又多说了一声谢谢。",
"我爸第一次把弓摆在弦上，那屋子里的钟好像齐齐慢了一拍。|他拉了什么？/一段报时的旋律。自己天天听，还是找错了头一个音。|你忍得住不纠正吗？/我坐在隔壁，隔着墙轻轻敲了两下。",
"我收到一张寄给楼上画室的明信片，收件人写着窗边穿黄毛衣的姑娘。|这么写也能寄到？/小满站在街对面等了我好久。那天偏偏换了白毛衣。|背面画了什么？/咱们这两扇窗。原来我画街景的时候，也有人在画我。",
"今天有个小朋友说，他不喜欢晴天，能不能给他报一次雨。|他喜欢踩水吗？/他爸爸给他买了双红雨鞋，已经在屋里穿了好几天啦。|你怎么报的？/我说今天屋里局部有雨，然后借了老师的小喷壶。",
"我爸把我画的地图叠成巴掌大，逢人就说，这个做地图的人我认识。|没说是你呀？/他等人问呢。人家一问，就从我四岁画小人说起。|手机上也能看吗？/能。但我保留了他手写的几处备注，连错别字都没舍得改。",
"有人打热线想点首无声的歌，说家里的小宝宝刚睡着。|这怎么播呀？/我播了一段轻轻翻书的声音。后来他留言说自己也睡着了。|你也困了吧？/差一点。导播隔着玻璃给我举了一张画着咖啡的纸。",
"我把年轻时画的纸样摊开，发现背面全是老陈写的班次。|还留着做什么？/照原样做件小背心给他。他一高兴，保准又把肚子收进去。|能看出是哪年的吗？/票价还是两毛呢。那一年我们新买了缝纫机。",
"朵朵说小朋友也想买面包，可柜台太高，看来看去只能看见我的围裙。|柜台能挪吗？/不动大柜台了。我添了个矮架子，正好放小月亮面包。|让朵朵帮着画张图？/画好了。图上每只面包都长了两条腿，专门跑来找小朋友。",
"女儿给我发了一张模模糊糊的鸟照片，问我能不能认出来。|难住你了？/看了半天才发现是她用手比的小鸟，尾巴故意少了一根。|她天天都拍吗？/我们各拍一张，到晚上才交换。有回两张竟是同一群鸟。",
"有对夫妻拍了四十年结婚照，今天特地把第一年的木板凳也扛来了。|凳子还结实吗？/一坐就咯吱响。两个人同时伸手去扶对方，我就按了快门。|衣服也一样吗？/老先生的领子扣不上，老太太索性把自己的扣子也解了一颗。",
"车上有个孩子问我，火车晚上跑那么远，打哈欠的时候谁看路。|你怎么回答的？/我让他猜猜为什么车头有两盏灯。他说，哦，轮流眨眼睛。|让你想起女儿了吗？/她以前问的是，火车没有枕头，白天停在哪儿睡觉。",
"晴天也有人带着伞上门，指名要补一颗星星。|星星哪儿去了？/伞底画的星空，偏偏漏了一颗。他拿着本星图，找给我看。|收了多少工钱？/他教我在晚上认北斗，算是两清。",
"我在旧折椅底下摸到一行小字，像是很久以前谁拿钥匙刻上去的。|刻了什么？/明天还来。三个字挤在一起，最后一笔拐了两个弯。|知道是谁吗？/猜不到。我寻思等下回见着老熟客，挨个问问他们。",
"师父把我小时候写过的地址寄还给我了。门牌号下面，工工整整写着二楼有猫。|那只猫还在吗？/现在是它的孙子守在二楼。还是那个晒太阳的地方。|有猫能算地址？/师父说，那条街当年就这一家养猫，比门牌还准。",
"今天有人只要一截丝带，想把自己的第一把香菜扎成花束。|自己种的呀？/窗台上种了两个月，一共活了七棵。每一棵都要露脸。|送给谁呢？/送给他妈妈。人家最爱吃香菜，还嫌他买的花不能下锅。",
"儿子寄来一张他新店的合照，人人都围着我那口旧锅。|锅也去南边了？/去了。他临走把锅擦了三遍，怕路上碰掉那两只铜耳朵。|那您用哪口？/他给我买了口轻的。推车上坡的时候，还真省了不少力。"
];

return {followUps,moments,street};
})();
const __earModule22=(()=>{
const {moments,street,followUps}=__earModule21;
function exchange(line){
 const [ask,...options]=line.split('|');
 const choices=options.map(t=>{const [label,reply]=t.split('/');return {label,reply}});
 return {ask,choices};
}
// The two sides of the chair, in the order the player actually saw them.
function scriptFor(s,id,j,n,special){
 let request=s.request;
 const main=j<3;
 let topic=(id*5+n)%street.length;
 if(id===15&&topic===4)topic=1;
 const rows=main?moments[id][j]:street[topic];
 const rounds=rows.map(exchange);
 if(main)rounds.push({ask:s.ask,choices:s.choices});
 else{
  const epilogue=exchange(followUps[id]),season=(n+1)%4;
  // Personal epilogues alternate with short street encounters. Reuse the
  // actual dialogue structure so the door and the journal still agree.
  if(season===1){
   const door=rounds.shift();
   s={...s,hello:door.ask,answers:door.choices,aside:'说到刚才那件事，我还没说完呢。'};
   request='今天耳朵有些闷，还是老位置吧。';
   rounds.push(epilogue);
  }else if(season===2){
   request='这边有点闷，今天想安静坐一会儿。你平时什么时候歇一歇？';
   s={...s,hello:'灯还亮着，正好顺路进来坐坐。',answers:[
    {label:'等最后一位客人出门。',reply:'那我走的时候帮你把门口的椅子收进来。'},
    {label:'现在就挺放松的。',reply:'那咱们都放松点，我也把肩膀松一松。'}]};
  }else if(season===3){
   const door=rounds.shift();
   request='今天想清爽一点。'+door.ask;
   s={...s,hello:'刚从街口过来，碰见件有趣的事。',answers:door.choices,aside:'等我缓口气，接着给你讲。'};
   const second=id===15&&topic===1?0:(topic+3)%street.length;
   rounds.push(...street[second].map(exchange));
  }
 }
 if(special)request+=special==='pearl'?' 医生那边约好了，只清表层就行。':' 还有些痒，只清表层，等会儿我去看医生。';
 return {...s,request,rounds};
}
function transcript(part,r,bye=''){
 const a=part.answers[r.opening??0];
 const rows=[[0,part.hello],[0,part.request],[1,a.label],[0,a.reply],[0,part.aside]];
 for(const [k,round] of part.rounds.entries()){
  rows.push([0,round.ask]);
  const selected=round.choices[r.chat?.[k]];
  if(!selected)break;
  rows.push([1,selected.label],[0,selected.reply]);
 }
 if(bye)rows.push([0,bye]);
 return rows;
}
function oldLog(part,e){
 const a=part.answers[e.opening??0],c=part.choices[e.choice];
 return [[0,e.hello],[0,part.request],[1,a.label],[0,a.reply],[0,part.aside],[0,part.ask],[1,c.label],[0,c.reply],[0,part.bye]];
}
function escapeWords(s){
 return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function logHTML(rows){
 return rows.map(([mine,v])=>'<p'+(mine?' class="mine">我　':'>')+escapeWords(v)+'</p>').join('');
}

return {escapeWords,logHTML,oldLog,scriptFor,transcript};
})();
const __earModule23=(()=>{
const {random}=__earModule3;
const {scriptFor,transcript}=__earModule22;
const {dailyKey,levelFor,rollCase}=__earModule19;
const {queueSignature}=__earModule20;
const {cast,lines}=__earModule18;
const decor=[
 ['躺椅',['湖绿','暮紫','蜜桃','墨蓝'],[0,290,450,680]],
 ['地毯',['月桂','赤陶','海盐','金秋'],[0,220,360,520]],
 ['灯笼',['杏黄','胭脂','玉白','晚霞'],[0,170,300,460]],
 ['窗边',['常春藤','玻璃花瓶','两盆绿植','柑橘树'],[0,255,465,710]]
];
function freshDays(){
 return {day:1,rep:0,receipts:[],services:0,mail:[],memory:{},recent:{},retry:{},last:{},returnOn:{},townSeed:Math.floor(Math.random()*4294967296),crowd:null,
  furnishings:[0,0,0,0],paid:[1,1,1,1],shelf:[],expenses:0,finished:0,delighted:0,diary:[],stage:0,style:0};
}
function furnish(p,index,k){
 const item=decor[index];if(!item||!Number.isInteger(k)||!item[1][k])return false;
 const cost=p.paid[index]&(1<<k)?0:item[2][k];if(p.balance<cost)return false;
 p.balance-=cost;p.expenses+=cost;p.paid[index]|=1<<k;p.furnishings[index]=k;return true;
}
function available(p){return cast.filter(c=>c.stage<=p.stage)}
const answered=n=>n===0||n===1;
const heardCount=(p,i)=>(p.memory[i]||[]).filter(m=>answered(m?.choice)).length;
const episode=(p,i)=>p.memory[i]?.length||0;
const readCount=(p,i)=>p.friends[i]||0;
// Mix day and ordinal with the save's own random seed. Reopening a door or
// reloading a checkpoint cannot reroll the person, their ear or the difficulty.
function dice(p,n){
 let v=(p.townSeed^Math.imul(p.day,0x9e3779b1)^Math.imul(n,0x45d9f3b))>>>0;
 v=Math.imul(v^(v>>>16),0x7feb352d);
 v=Math.imul(v^(v>>>15),0x846ca68b);
 return random(v^(v>>>16));
}
function pull(a,rng){return a.splice(Math.floor(rng()*a.length),1)[0]}
function planReturn(p,id){
 const dates=[2,3,4,5].map(k=>p.day+k).filter(day=>Object.values(p.returnOn).filter(v=>v===day).length<5);
 // Four dates give twenty spaces for at most sixteen active neighbours.
 p.returnOn[id]=pull(dates,dice(p,33+id));
}
function migrateTown(p,cp){
 if(p.crowd?.day===p.day)return;
 delete p.invited;p.returnOn={};
 const done=p.receipts.map(r=>r.who);
 if(cp?.extra&&cp.extra.day===p.day&&cp.extra.slot===done.length)done.push(cp.who);
 if(done.length)p.crowd={day:p.day,ids:done};
 for(const i of Object.keys(p.last))planReturn(p,+i);
}
function crowd(p){
 if(p.crowd?.day===p.day)return p.crowd.ids;
 const rng=dice(p,0),all=available(p).map(g=>g.id);
 const waiting=all.filter(i=>!p.last[i]);
 const guests=all.filter(i=>p.returnOn[i]<=p.day);
 const wanted=1+Math.floor(rng()*(p.day===1?3:4));
 while(waiting.length&&guests.length<wanted)guests.push(pull(waiting,rng));
 if(!guests.length)guests.push(pull(all.filter(i=>p.day-p.last[i]>=2),rng));
 const ids=[];while(guests.length)ids.push(pull(guests,rng));
 p.crowd={day:p.day,ids};return ids;
}
const ready=(p,i)=>crowd(p)[p.receipts.length]===i;
const tonight=p=>crowd(p).length;
function draw(p,bonus=false,now=Date.now()){
 const day=p.day,slot=p.receipts.length,who=crowd(p)[slot];
 if(bonus||who==null)return null;
 const rng=dice(p,slot+1),seed=1+Math.floor(rng()*1907346);
 const plan=rollCase(rng,!p.services,p.lastLayout);
 return {id:plan.id,seed,extra:{day,slot,who,served:p.services,walk:plan},date:dailyKey(now)};
}
// No callback should imply the player chose either answer if the chair talk slipped by.
const greetings=[
 '下车走了一小段，还是你门口这块招牌最亮。',
 '今天还是老位置，琴盒我自己放好。',
 '行李轻多了，这趟我想在长街多待一会儿。',
 '我带了一颗纸星星，给你看一眼哦。',
 '刚好路过。我把手机调静音了。',
 '店里这么静，今天可以小点声说话。',
 '窗帘这个颜色，越看越耐看。','刚把面包店的灯关了，过来歇一歇。',
 '好久不见。今儿船准点靠岸。','有个空档，来你这儿坐坐。',
 '今天时间宽裕，走到街口才想起看表。','伞我挂在门外了，水还没滴干。',
 '一听见这门响，我就想进来。','信都投完了，我来歇一会儿。',
 '今天手上还有花香，你闻到了吗？','锅洗干净了，今天轮到我坐下啦。'
];
// A later scene must still stand on its own if the player left early.
const catchUp=[
 ['待会儿我得接老伴回家。她一早就把自行车推出来了。','我老伴这几天在河边练车，今天头一回独自骑出去了。'],
 ['我给爸爸写的曲子总算排好了。还差件更难办的事。','爸爸来看我演出了。那把上弦的钥匙还别在胸口呢。'],
 ['刚从外婆住过的海边回来，包里多了张画。','海边那张画收好啦。这次想在长街租个房间。'],
 ['今天全班都听到我报天气了！我同桌橙子明天也要上台。','我和同桌橙子都报过天气啦，明天轮到弟弟妹妹了。'],
 ['上回说起的地图，我爸总算肯看了。','我爸那张地图，街坊们也开始帮忙画了。'],
 ['电台收到了好几张空白卡片，只有江边码头的邮戳。','我和妈妈录了期节目。下播后，想给几个人写信。'],
 ['我终于剪了那块陪嫁的蓝印花布，打算做件外套。','你瞧，我穿着自己做的蓝外套来啦。'],
 ['招牌上朵朵画的第五种面包，今天试着烤了一炉。','今天女儿和我一起吃了早饭，店门晚开了一会儿。'],
 ['岛上的灯塔快要自动值守了，我也有空陪女儿了。','最后一个夜班结束了。女儿让我去学校讲讲岛上的鸟。'],
 ['那张三十年前的合影，我正在挨个找里面的孩子。','长街的孩子们都回来了，这回我也跟他们照了张相。'],
 ['我趁轮休下了趟车，总算能给女儿的旅行册添点东西。','这趟出门，我和女儿一起在旅行册上记了一站。'],
 ['写满名字的毕业伞补好了，还来了几个戏班的老朋友。','那场讲长街下雨的戏，今天头一回演给街坊们看。'],
 ['当年我从店里摘走的门铃，今天带过来了。','这间铺子陪了我半辈子，进来还有点舍不得走。'],
 ['那封信要找的是老报亭前替人等车的人，我有眉目了。','旧报亭那封信交给林叔了。他又给我写了一封。'],
 ['门口留给街坊的花，这回有人带回家了。','有人把长了根的小雏菊带回花店，今天我也收到了花。'],
 ['儿子在外地学厨，今天寄了东西回来。','儿子在外面开店，这两天回来跟我摆摊了。']
];
function visitScript(p,r){
 const i=r.who,n=episode(p,i),prior=p.memory[i]?.at(-1);
 const visits=readCount(p,i);
 let part=lines(i,n<3?n:Math.max(n,visits),prior?.choice);
 if(prior&&!answered(prior.choice))part={...part,hello:catchUp[i][n-2]||greetings[i]};
 if(p.retry[i]&&n<3)part={...part,hello:'上回没聊完。'+(n?catchUp[i][n-2]:part.hello)};
 return scriptFor(part,i,n,visits,levelFor(r).special);
}
function archive(p,r,b){
 const id=r.who,n=readCount(p,id),j=episode(p,id),story=visitScript(p,r),person=cast[id];
 const positive=!b.bad&&r.value>=50;
 b.who=id;b.episode=j;b.opening=r.opening??0;b.choice=r.choice;b.chat=r.chat?.slice();b.chatStarted=r.chatStarted;
 b.missed=j<3&&!answered(r.choice)&&(positive||r.choice===-1);
 b.note=b.bad?'我想先歇一会儿。我们改天再聊，好吗？':!positive?'今天有点累了，先回去休息了。':
  b.missed?'今天辛苦你啦。我先走了，回头见。':story.bye;
 b.points=positive?b.stars:0;
 const log=!r.chat&&j<3&&answered(r.choice)?undefined:transcript(story,r,b.note);
 if(positive&&j>=3&&answered(r.choice))p.recent[id]={day:p.day,log};
 let storyLetter;
 if(b.missed){
  // Consume only this episode. No script, default answer, letter or achievement.
  b.choice=-1;
  (p.memory[id]??=[]).push({day:p.day,missed:true});
 }else if(positive&&j<3){
  (p.memory[id]??=[]).push({day:p.day,opening:b.opening,choice:b.choice,hello:story.hello,log});
  storyLetter={who:id,episode:j,choice:b.choice,day:p.day+1+(id+j)%2,read:false};
  p.mail.push(storyLetter);
 }
 if(positive){
  p.friends[id]=n+1;
  queueSignature(p,id,storyLetter);
  if(n===1){
   b.gift=person.gift;
   p.shelf=[id,...p.shelf.filter(j=>j!==id)].slice(0,3);
  }
  p.rep+=b.points;p.finished++;if(r.value>=90)p.delighted++;
 }
 p.last[id]=p.day;p.retry[id]=!positive;
 planReturn(p,id);p.lastLayout=levelFor(r).bands.join(' ');p.services++;
 p.receipts.push({who:id,episode:n,net:b.net,points:b.points,pass:positive,bad:b.bad,whole:r.whole,comfort:r.value});
}
function summary(p){
 const rows=p.receipts;
 return {day:p.day,count:rows.length,earn:rows.reduce((s,b)=>s+b.net,0),
  expense:p.expenses,rep:rows.reduce((s,b)=>s+b.points,0),whole:rows.reduce((s,b)=>s+b.whole,0),
  names:rows.map(b=>b.who),stage:p.stage};
}
function closeDay(p){
 if(!p.receipts.length||p.receipts.length<tonight(p))return false;
 const report=summary(p);
 p.diary=[report,...p.diary].slice(0,30);p.day++;p.receipts=[];p.expenses=0;p.crowd=null;
 return true;
}

return {answered,archive,available,closeDay,decor,draw,episode,freshDays,furnish,heardCount,migrateTown,readCount,ready,summary,tonight,visitScript};
})();
const __earModule24=(()=>{
// Game balance only. No real payments or medical claims.
const people=[
 {name:'小悠',age:'成人',note:'耐受适中',start:72,goal:86,sense:1,fee:100,shake:42,desc:'喜欢流畅的动作，适合练习连击。'},
 {name:'陈爷爷',age:'长者',note:'耐受较高',start:78,goal:82,sense:.65,fee:85,shake:30,desc:'不太怕痒，操作失误时扣分较少。'},
 {name:'朵朵',age:'儿童',note:'比较敏感',start:69,goal:90,sense:1.5,fee:135,shake:62,desc:'紧张时会哭闹、晃头，记得及时安抚。'}
];
const stock=[
 {name:'三爪镊',cost:190},
 {name:'环形勺',cost:245},
 {name:'旋风吸管',cost:290},
 {name:'云朵糖',cost:38},
 {name:'时光沙漏',cost:95},
 {name:'软化喷雾',cost:55},
 {name:'静心铃',cost:46}
];
const limit=(v,a=0,b=100)=>Math.min(b,Math.max(a,v));
const fresh=()=>({version:7,balance:120,owned:[false,false,false],equipped:[false,false,false],bag:{3:1,5:0,6:0},tokens:1,visits:0,best:0,stars:0,closed:0,patient:0,seq:0});
function migrate(p){
 if(p.version>=7)return false;
 let refund=0;
 [110,120,145,170].forEach((base,i)=>{
  for(let n=0;n<Math.min(3,p.levels?.[i]||0);n++)refund+=Math.round(base*(1+n*.65));
 });
 Object.assign(p,{...fresh(),...p,version:7,refund,balance:p.balance+refund});
 delete p.levels;
 return true;
}
const price=(p,i)=>!stock[i]||i<3&&p.owned[i]?Infinity:stock[i].cost;
function buy(p,i){
 const cost=price(p,i);
 if(p.balance<cost)return false;
 p.balance-=cost;
 if(i===4)p.tokens++;
 else if(i<3)p.equipped[i]=p.owned[i]=true;
 else p.bag[i]++;
 return true;
}
function snapshot(p){
 return {...p,owned:p.owned.slice(),equipped:p.equipped.slice(),bag:{...p.bag},medals:p.medals?.slice()};
}
function startVisit(p){
 const guest=people[p.patient];
 return {value:guest.start,intact:0,perfect:0,combo:0,best:0,misses:0,actions:0,manual:0,automated:0,tools:0,soothed:0,bumps:0,injuries:0,packed:false};
}
function relax(v,zone){
 if(v.soothed&(1<<zone)||v.value>=100)return 0;
 v.soothed|=1<<zone;
 const old=v.value;v.value=limit(old+8);
 return v.value-old;
}
function judge(a,level){
 const s=a.gesture;
 if(a.bot)return 'auto';
 if(a.tapped)return 'assist';
 if(a.r.action==='pressure'&&a.r.optimal)return a.precise?'perfect':'normal';
 if(a.r.loss>=2)return 'rough';
 if(a.hit>.66+level*.075)return 'normal';
 let accurate=false;
 switch(s.action){
  case 'hold':accurate=s.travel<=14+level*5;break;
  case 'lift':accurate=Math.abs(s.dx)<18+level*5;break;
  case 'comb':case 'sweep':case 'rock':accurate=Math.abs(s.dy)<19+level*5;break;
  case 'pull':accurate=s.path<=s.travel*1.2+level*5;break;
 }
 return accurate?'perfect':'normal';
}
function rate(v,guest,result,loss=0){
 const old=v.value;
 v.actions++;
 if(result==='auto'){v.automated++;v.combo=0;return 0}
 const costs={miss:10,blocked:9,overload:15,slip:13,late:15,early:10,bump:8,injury:19};
 const fail=result in costs,perfect=result==='perfect';
 if(result==='injury')v.injuries=(v.injuries||0)+1;
 if(result==='bump')v.bumps=(v.bumps||0)+1;
 if(perfect){
  v.perfect++;v.combo++;v.best=Math.max(v.best,v.combo);
 }else v.combo=0;
 if(fail)v.misses++;
 const gain=perfect?3+(v.combo>=3?1:0):result==='normal'?1:0;
 const penalty=fail?costs[result]:loss;
 v.value=limit(v.value+gain-Math.round(penalty*guest.sense));
 return v.value-old;
}
const failed=v=>v.value<=20||v.injuries>=2;
function invoice(p,v){
 const g=people[p.patient],bad=failed(v);
 const total=v.value,over=total>g.goal;
 const title=bad?'暂停接诊':over?'超出期待':total===g.goal?'正合心意':total>=65?'还算满意':total>=40?'有些不适':'体验不佳';
 const stars=bad?0:over?5:total===g.goal?4:total>=65?3:total>=40?2:1;
 // Award only the share cleaned by hand. Watching can never mint money.
 const share=v.manual?Math.min(1,v.manual):0;
 const base=bad?0:Math.round(g.fee*share*(v.packed?1.6:1));
 const service=bad?0:Math.round(base*(over?.25+.02*(total-g.goal):Math.max(-.9,(total-g.goal)*.02)));
 const bonus=!bad&&total>=65?Math.round(share*(Math.max(0,v.best-1)*3+(v.tools===7?15:0))):0;
 const cost=bad?Math.min(p.balance,180):v.injuries?Math.min(45,base+service+bonus+p.balance):0;
 const peel=bad?0:(v.intact||0)*55;
 return {bad,title,stars,base,bonus,peel,service,cost,net:base+service+bonus+peel-cost,share};
}
function settle(p,v,now){
 const bill=invoice(p,v);
 p.balance+=bill.net;
 if(bill.bad)p.closed=now+30000;
 else if(bill.share){p.visits++;p.stars+=bill.stars;p.best=Math.max(p.best,v.best)}
 return bill;
}
function rewind(profile,prior){
 // 'prior' is captured immediately before settlement, including purchases.
 if(!prior.tokens&&prior.balance<stock[4].cost)return false;
 Object.assign(profile,snapshot(prior));
 if(!profile.tokens)buy(profile,4);
 profile.tokens--;
 return true;
}

return {buy,failed,fresh,invoice,judge,limit,migrate,people,price,rate,relax,rewind,settle,snapshot,startVisit,stock};
})();
const __earModule25=(()=>{
const {stock:originals,people}=__earModule24;
// Flat opening fee, bounded skill rewards. Grinding the same surface
// or dividing a job into extra strokes cannot create unlimited money.
const stock=originals.map((s,i)=>({...s,cost:[720,620,890,44,155,62,59][i]}));
function buy(p,i){
 const item=stock[i];
 if(!item||p.balance<item.cost||i<3&&p.owned[i])return false;
 p.balance-=item.cost;
 if(i===4)p.tokens++;
 else if(i<3)p.equipped[i]=p.owned[i]=true;
 else p.bag[i]++;
 return true;
}
function rewind(p,prior){
 if(!prior.tokens&&prior.balance<stock[4].cost)return false;
 Object.assign(p,structuredClone(prior));
 if(!p.tokens)buy(p,4);
 p.tokens--;return true;
}
function invoice(p,r,l,bad){
 const g=people[l.patient],delta=r.value-g.goal;
 const title=bad?'暂停接诊':delta>0?'超出期待':delta===0?'正合心意':r.value>=65?'还算满意':r.value>=50?'有些不适':'体验不佳';
 const tier=l.tier??Math.min(3,Math.max(1,l.bands.length-1));
 const base=bad?0:l.special?42:[36,40,48,55][tier]+[0,-2,5][l.patient];
 const service=bad?0:Math.round(base*(delta>=0?Math.min(.3,.12+delta*.012):Math.max(-.87,delta*.02)));
 const bonus=bad||r.value<65?0:Math.min(9,Math.floor(r.best/3))+(r.tools===7?3:0);
 const peel=bad||r.value<50?0:Math.min(3,r.whole)*8;
 const cost=bad?Math.min(180,p.balance):r.injuries?Math.min(45,base+service+bonus+peel+p.balance):0;
 return {bad,title,base,service,bonus,peel,cost,net:base+service+bonus+peel-cost};
}

return {buy,invoice,rewind,stock};
})();
const __earModule26=(()=>{
const {queueSignature}=__earModule20;
const {freshDays,archive,draw,ready,migrateTown}=__earModule23;
const {fresh,people}=__earModule24;
const {stock,buy,invoice,rewind}=__earModule25;
const {atlas,book,setup,friendFor,levelFor,dailyKey}=__earModule19;

const inventory=[
 '夹口更稳，拉取容错更大。单次带走更多黏蜡。','贴壁范围扩大，一勺能带走更多软蜡。','吸取范围扩大，能处理略厚的软蜡。',
 '舒适度 +12，客人平静 10 秒。','结算后撤销本次收支与停业，重试原布局。','本段硬块更容易分挖，软蜡更易舀起。','清空工具负荷，客人静止 15 秒。'
];
const kits=[1,0,2];
function profile(input){
 if([17,18,19,20].includes(input?.edition)){
  const old=input.edition<19;
  for(const [k,initial] of Object.entries(freshDays()))input[k]??=initial;
  if(old)migrateTown(input);
  if(input.edition<20){
   for(const key of Object.keys(input.friends))queueSignature(input,Number(key));
   for(const row of [...Object.values(input.memory).flat(),...Object.values(input.recent)]){
    if(row?.hello)row.hello=row.hello.replaceAll('方禾','小禾');
    if(row?.log)row.log=row.log.map(([me,line])=>[me,line.replaceAll('方禾','小禾')]);
   }
  }
  delete input.gentle;input.edition=20;return input;
 }
 const p={...fresh(),...freshDays(),edition:20,friends:{},album:{},daily:-1,attempts:0,whole:0,music:0,rotate:true};
 if(input?.edition===16){
  for(const k of ['balance','bag','tokens','owned','equipped','best','whole','album','muted','amb','fx','rotate','stage','style','daily','music'])
   if(input[k]!=null)p[k]=structuredClone(input[k]);
  p.imported=true;p.legacy=input.friends||{};p.rep=(input.medals||[]).reduce((a,b)=>a+b,0);
  if(input.decoration>=0)p.shelf=[input.decoration];
 }
 return p;
}
function openRun(id,seed,practice='',extra='',date=dailyKey()){
 const l=levelFor({id,seed,practice,extra});
 return {id,seed,practice,extra,date,who:l.who??friendFor(l.id),sweep:0,marked:false,images:[],zone:0,value:id>=0?people[l.patient].start:76,misses:0,injuries:0,
  hits:0,chain:0,best:0,tools:0,whole:0,perfect:0,intact:0,steps:0,settled:false,
  dust:0,soothed:0,elapsed:0,spray:false,still:0,quiet:0,finished:[],collected:0};
}
function nextGuest(p,bonus=false,now=Date.now()){
 const task=draw(p,bonus,now);
 return task&&openRun(task.id,task.seed,'',task.extra,task.date);
}
function trialRun(id,seed=id*17){return {...openRun(id,seed),trial:true}}
function restart(r){return r.trial?trialRun(r.id,r.seed):{...openRun(r.id,r.seed,r.practice,r.extra,r.date),opening:r.opening,choice:r.choice,chat:r.chat?.slice(),chatStarted:r.chatStarted}}
function good(run){
 run.best=Math.max(run.best,++run.chain);run.perfect++;
}
function penalty(run,amount,injury=false){
 if(run.id<0)return 0;
 const level=levelFor(run),g=people[level.patient];
 const loss=Math.max(1,Math.round(g.sense*level.penalty*amount*(level.id===12?1.13:1)));
 run.misses++;run.chain=0;
 if(injury&&run.id!==0)run.injuries++;
 const old=run.value;
 run.value=Math.max(!run.id?45:0,old-loss);
 return run.value-old;
}
const failed=r=>r.id>=0&&(r.value<=20||r.injuries>=2);
function useItem(p,r,i){
 if(![3,5,6].includes(i)||!p.bag[i]||r.trial||r.id<0||r.settled||failed(r))return false;
 if(i===3){
  if(r.value>=100&&r.still>0)return false;
  r.value=Math.min(100,r.value+12);r.still=Math.max(r.still,10);
 }else if(i===5){if(r.spray||levelFor(r).special)return false;r.spray=true}
 else {r.quiet=r.still=15}
 p.bag[i]--;return true;
}
function completeBand(r,f){
 if(!f.clean||f.flight||r.finished.length!==r.zone)return false;
 if(f.opts.special)r.marked=true;
 r.finished.push({mode:f.mode,whole:f.ringWhole||f.perfect,intact:f.intact});
 return true;
}
function criteria(l){
 return [l.goal,'舒适度 '+l.min+' 以上',l.combo?'最高连击 '+l.combo+' 次':l.special?'':'完成三段'].filter(Boolean).join(' · ');
}
function grade(r){
 const l=levelFor(r),bad=failed(r),needs=[];
 if(bad)needs.push(r.injuries>=2?'两次擦伤':'舒适度过低');
 else{
  if(r.finished.length!==l.bands.length)needs.push('未清空');
  if(r.value<l.min)needs.push('舒适度差 '+(l.min-r.value)+' 点');
  if(r.best<l.combo)needs.push('最高连击差 '+(l.combo-r.best)+' 次');
  if(l.special&&!r.marked)needs.push('未转诊');
  if(l.sweep&&r.sweep<l.sweep)needs.push('单笔还差 '+(l.sweep-r.sweep)+'%');
  if(l.flawless&&r.misses)needs.push('出现失误');
  if(r.whole<l.require)needs.push('还需整取 '+(l.require-r.whole)+' 次');
 }
 const delighted=r.value>=people[l.patient].goal;
 const big=l.bands.filter(x=>atlas[x].mode!=='mix').length;
 const flawless=!r.misses&&r.whole>=big;
 const stars=r.extra?
  (bad||r.value<50||r.finished.length!==l.bands.length?0:delighted?(flawless&&!needs.length?3:2):1)
  :needs.length?0:delighted?(flawless?3:2):1;
 return {bad,needs,stars};
}
function billFor(p,r,now=Date.now()){
 const l=levelFor(r);
 if(!l||r.trial||r.id<0||!r.extra||r.settled||p.closed>now||!ready(p,r.who)||r.who!==r.extra.who||p.day!==r.extra.day||p.receipts.length!==r.extra.slot)return null;
 const {bad,needs,stars}=grade(r);
 if(!bad&&r.finished.length!==l.bands.length)return null;
 const before=structuredClone(p);
 const base=invoice(p,r,l,bad);
 const bonus=stars===3?Math.min(15,l.bonus):0;
 const daily=0,houseBonus=stars?Math.round(base.base*.03*p.stage):0;
 const bill={...base,stars,needs,bonusFirst:bonus,id:l.id,seed:r.seed,before,extra:r.extra,date:r.date,daily,houseBonus,
  net:base.net+bonus+daily+houseBonus,value:r.value,best:r.best,misses:r.misses,whole:r.whole,elapsed:r.elapsed};
 p.balance+=bill.net;p.attempts++;p.whole+=r.whole;
 if(bad)p.closed=now+30000;
 else{
  p.best=Math.max(p.best,r.best);p.visits++;
  if(stars){
   let added=0;
   l.bands.forEach((key,j)=>{
    const prev=p.album[key];
    if(!prev)added++;
    const whole=r.finished[j]?.whole;
    p.album[key]={count:(prev?.count||0)+1,whole:!!(whole||prev?.whole),
     image:(!prev?.image||whole&&!prev.whole)?r.images[j]:prev.image};
   });
   bill.added=added;
  }
 }
 archive(p,r,bill);
 r.settled=true;return bill;
}
function undo(p,b){
 if(!b?.before||b.used||!rewind(p,b.before))return false;
 if(!b.before.tokens)p.expenses+=stock[4].cost;
 b.used=true;return restart(b);
}
function saveState(storage,p,bill,checkpoint){
 storage.setItem('ears.night.v20',JSON.stringify({p,bill,checkpoint}));
}
function loadState(storage){
 const data=JSON.parse(storage.getItem('ears.night.v20')||storage.getItem('ears.night.v19')||storage.getItem('ears.night.v18')||storage.getItem('ears.night.v17')||'null');
 if(!data)return {p:profile(JSON.parse(storage.getItem('ears.night.v16')||'null')?.p)};
 const prior=data.p?.edition<19,p=profile(data.p),bill=data.bill,cp=data.checkpoint;
 if(prior&&cp?.extra&&cp.extra.slot===p.receipts.length&&cp.extra.day===p.day)p.crowd={day:p.day,ids:[...p.receipts.map(x=>x.who),cp.who]};
 if(bill&&bill.before&&bill.extra&&book[bill.id]){profile(bill.before);if(bill.note)bill.note=bill.note.replaceAll('方禾','小禾');if(prior)bill.before.crowd={day:p.day,ids:p.receipts.map(x=>x.who)};return {p,bill}}
 if(cp?.extra&&cp.extra.day===p.day&&cp.extra.slot===p.receipts.length&&levelFor(cp)?.bands[cp.zone]&&!cp.settled){
  delete cp.chatUntil;
  if(cp.finished.length===levelFor(cp).bands.length&&cp.choice!=null)return {p,bill:billFor(p,cp)};
  return {p,checkpoint:cp};
 }
 return {p};
}

return {atlas,billFor,book,buy,completeBand,criteria,failed,good,grade,inventory,kits,levelFor,loadState,nextGuest,openRun,penalty,people,profile,restart,saveState,setup,stock,trialRun,undo,useItem};
})();
const __earModule27=(()=>{
let serial=0;
function face(id,mode='guest'){
 const [hair,shine,coat,accent,style,hat,glasses]=[
  ['#a49088','#f4e0bd','#27606a','#ffe7a1','old','driver',1],
  ['#34223b','#72475c','#875175','#ffcc75','long','note',0],
  ['#8e432b','#d57a49','#208985','#fff0c9','bob','beret',0],
  ['#63302b','#b75b38','#eb7a67','#ffef86','tails','star',0],
  ['#282237','#544663','#465982','#74e1d7','short','',2],
  ['#632441','#b74b5f','#c74e71','#ffe1c0','long','band',0],
  ['#76636b','#d9c5bb','#94405b','#ffc890','bun','flower',1],
  ['#76372f','#c46e44','#ba5041','#ffdd8c','bun','baker',0],
  ['#443037','#855243','#315b75','#ffba55','beard','beanie',0],
  ['#47313d','#92604f','#54735d','#fff0bf','bob','scarf',2],
  ['#282133','#635056','#2d4367','#fac26d','short','rail',0],
  ['#37203b','#78375c','#376a66','#ffa881','bun','flower',0],
  ['#ddd0aa','#fff3cf','#765046','#fbdf93','wise','',0],
  ['#463144','#91565d','#317657','#faca5e','tails','post',0],
  ['#874243','#d8856a','#803e68','#ffe49d','long','flower',1],
  ['#918379','#ffe2bf','#435563','#c3e1e0','old','baker',0]
 ][id]||['#63302b','#b75b38','#eb7a67','#ffef86','tails','star',0];
 const n='av'+(++serial),nap=mode==='nap',old=style==='old'||style==='wise',kid=id===3,beard=style==='beard';
 const dark='#432737',skin=id===8?'#da8859':id===0||id===10?'#f6b27c':'#ffc690';
 const path=(d,color='none',stroke=dark,w=4)=>`<path d="${d}" fill="${color}" stroke="${stroke}" stroke-width="${w}"/>`;
 const dot=(x,y,rx,ry,f,stroke='none',w=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${stroke}" stroke-width="${w}"/>`;
 const cap=hat==='driver'||hat==='rail',tuft=['tails','bun','long','bob'].includes(style);
 const head=`${style==='bun'?dot(216,71,52,48,hair,dark,5)+path('M193 48Q232 21 251 69','none',shine,9):''}
 ${style==='tails'?[47,273].map(x=>dot(x,124,39,49,hair,dark,5)+dot(x,99,28,13,shine)+dot(x,140,13,12,accent,dark,3)).join(''):''}
 ${style==='long'?path('M48 140Q5 218 33 338Q55 323 102 345L240 315L289 332Q306 228 269 117Z',hair):''}
 ${style==='bob'?path('M52 124Q33 227 25 245Q64 280 158 275Q248 279 297 242L272 120Z',hair):''}
 ${dot(160,160,117,kid?112:115,hair,dark,5)}
 ${[57,263].map(x=>dot(x,188,23,26,skin,dark,4)+dot(x,188,12,14,'#d77959')).join('')}
 ${path('M60 151Q60 77 158 75Q258 75 261 161L258 205C254 251 211 270 160 270C108 270 61 249 60 204Z','url(#'+n+'sk)')}
 ${beard?path('M61 188Q83 236 124 222Q161 211 192 224Q231 239 258 186Q269 270 161 282Q54 271 61 188Z',hair):''}
 ${old?path('M46 150Q28 90 105 64Q103 112 69 136L63 174ZM275 149Q282 91 219 67Q213 106 253 136L258 173Z',hair):
 path(style==='short'||beard?'M43 157Q29 120 49 86L38 69L73 76Q105 25 157 50Q206 18 231 69Q285 82 277 152L255 176L235 123L198 144L205 111L145 146L151 111Q128 133 78 137L65 175Z':
 'M51 164C19 83 104 25 164 48Q273 29 277 141L257 190L239 129Q202 126 171 91Q144 134 94 144L102 124Q88 136 74 143L64 184Z',hair)}
 ${!old?path('M75 103Q91 75 134 72M148 71L158 68M224 89L235 98','none',shine,10):''}
 ${[109,211].map((x,j)=>'<g transform="translate('+x+' 0) scale('+(j?-1:1)+' 1)">'+
 path('M-20 161Q-4 '+(old?148:151)+' 17 159','none',old?hair:dark,old?8:5)+
 (nap?path('M-15 183Q0 199 16 182','none',dark,5):
 `<g class="eyes17">${dot(0,185,kid?13:11,kid?19:16,dark)}${dot(0,193,7,5,'#99564a')}${dot(-3,178,4.5,5,'#fff8e2')}${dot(4,188,1.8,1.8,'white')}${tuft?path('M-17 173L-9 177','none',dark,4):''}</g>`)+
 dot(-14,211,19,9,'#ed776c77')+path('M-20 213l3 -6m4 6l3 -6','#ffefc3','#f89877',2.5)+
 (old?path('M-26 186l-8 4M-24 193l-5 5','none','#bb734e',2.3):'')+'</g>').join('')}
 ${glasses&&!nap?path('M56 173L76 182M141 182Q160 173 179 182M245 182L262 173','none',dark,5)+[108,212].map(x=>glasses===1?dot(x,185,33,29,'#fff8da19',dark,4):`<rect x="${x-36}" y="165" width="72" height="46" rx="13" fill="#c4fcff16" stroke="${dark}" stroke-width="6"/>`).join(''):''}
 ${dot(160,208,old?12:6,old?8:3,'#e89065')}
 ${old?path('M160 218Q144 204 114 229Q139 243 160 226Q184 243 207 229Q179 204 160 218Z',hair,'#774939',3):''}
 ${nap?path('M149 232q11 7 22 0','none',dark,4):path(old?'M145 238q15 13 30 0':beard?'M142 234q18 17 36 0':'M143 227Q160 234 177 227Q161 254 143 227Z',beard?'#ffe6c8':'#ef867a',dark,3.5)}
 ${style==='wise'?path('M82 232Q109 271 133 253Q160 268 187 253Q212 267 237 234Q222 295 160 303Q97 294 82 232',hair):''}
 ${cap?path('M62 111L35 84Q27 67 65 54Q166 9 262 52Q313 71 259 110Z',coat)+path('M63 89Q161 64 258 89L261 106Q160 89 61 106Z',accent)+path('M59 105Q155 88 261 105Q257 125 175 125Q75 123 59 105Z','#342437')+dot(161,71,18,18,accent,dark,3)+path('M154 72l6 6l10 -14','none','#a54e36',4):''}
 ${hat==='post'?path('M43 109Q59 21 145 22Q247 13 271 91L258 116Q160 91 43 109Z',coat)+path('M48 94C129 66 245 76 273 96Q276 111 218 117L64 107Z','#265643')+'<use href="#pin13" x="138" y="28" width="53" height="53"/>':''}
 ${hat==='beanie'?path('M49 106Q40 39 149 32Q251 16 275 92Z','#d56637')+path('M40 92Q151 58 275 80L280 105Q167 85 43 119Z',accent):''}
 ${hat==='beret'?path('M61 101Q11 111 26 73Q74 -3 189 32Q251 37 266 89Q153 38 61 101Z','#de5e42')+path('M133 25l-2 -11','none',dark,9)+dot(76,62,15,10,'#ffb572'):''}
 ${hat==='baker'?path('M42 117Q87 0 221 51L271 104Q159 43 42 117Z','#fff3ce')+path('M215 75L257 25Q271 65 232 89Q282 58 295 87L244 108Z',accent):''}
 ${hat==='band'?path('M46 131Q55 37 157 42Q261 29 272 154','none',accent,13)+dot(268,157,21,37,'#e86775',dark,5):''}
 ${hat==='flower'||hat==='star'||hat==='note'?`<g transform="translate(248 113) rotate(13)">${hat==='flower'?[0,1,2,3,4].map(k=>dot(13*Math.sin(1.256*k),13*Math.cos(1.256*k),10,10,accent,'#a95857',2)).join('')+dot(0,0,9,9,'#ffda70'):`<use href="#pin${id}" x="-24" y="-24" width="48" height="48"/>`}</g>`:''}`;
 const outfit=`${path('M20 486L33 353Q38 287 125 274L195 274Q284 287 288 353L301 486Z','url(#'+n+'coat)')}
 ${path('M133 242L128 282Q155 337 192 282L186 241Z',skin)}
 ${path('M125 265L159 303L193 265L227 282L202 334L161 307L121 334L93 282Z',accent)}
 ${kid||hat==='baker'?path('M91 301L102 351L218 351L228 301L247 313L242 492H74L76 314Z','#fff0c8'):''}
 ${cap?path('M160 307L143 328L150 339L137 421L160 447L181 421L170 339L177 328Z','#b4453a'):''}
 ${hat==='scarf'?path('M70 282Q97 344 254 280L259 325L201 344L218 415L180 428L162 354L82 338Z','#d86f35'):''}
 ${path('M77 479L71 367M244 479L249 367','none','#46293d77',5)}
 ${!cap?dot(161,358,6,6,accent,dark,2)+dot(161,393,6,6,accent,dark,2):''}
 <use href="#pin${id}" x="182" y="346" width="52" height="52"/>`;
 return `<svg viewBox="0 0 320 ${mode==='guest'?469:304}" class="face17 ${mode}" aria-hidden="true">
 <defs><linearGradient id="${n}sk" x2="0" y2="1"><stop stop-color="${skin}"/><stop offset=".7" stop-color="${id===8?'#ffbf86':'#ffe2b7'}"/><stop offset="1" stop-color="${skin}"/></linearGradient><linearGradient id="${n}coat" x2=".7" y2="1"><stop stop-color="${coat}"/><stop stop-color="${coat}" offset=".6"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
 ${mode==='guest'?outfit:''}<g class="head17">${head}</g></svg>`;
}

return {face};
})();
const __earModule28=(()=>{
const {random}=__earModule3;
function room(p,night=p.receipts.length){
 const [seat,rug,lamp,plant]=p.furnishings,s=p.style;
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const rng=random(1829),rain=[3,6].includes(p.day%7)||s===4;
 const c=(x,y,r,color,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${op}"/>`;
 const r=(x,y,w,h,z,color,stroke='none',weight=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${z}" fill="${color}" stroke="${stroke}" stroke-width="${weight}"/>`;
 const e=(x,y,w,h,color)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${color}"/>`;
 const line=(d,color,stroke='none',width=3)=>`<path d="${d}" fill="${color}" stroke="${stroke}" stroke-width="${width}"/>`;
 const group=(x,y,sc,content,k=0)=>`<g transform="translate(${x} ${y}) scale(${sc}) rotate(${k})">${content}</g>`;
 const pen=(d,color,w=3)=>line(d,'none',color,w);
 const grad=(id,a,horizontal=false)=>`<linearGradient id="${id}" x2="${horizontal?1:0}" y2="${horizontal?0:1}">${a.map((x,i)=>`<stop offset="${i/(a.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
 const bloom=(x,y,n)=>c(x,y,n,'url(#glow)');
 const walnut='#472534',edge='#452438',ink='#2e2031',gold='#f9ba60';
 const seats=[['#c4f0cb','#71c5af','#388d88','#225461'],['#ffe0ec','#c69dd8','#8c699e','#513961'],['#ffe4b5','#f59c80','#d76b66','#92405c'],['#9ddbe6','#5995bc','#3d6193','#282e58']][seat];
 const mats=[['#924238','#dc8943','#f9c677'],['#922d40','#eb6950','#ffc281'],['#315666','#5eaea3','#e3dda1'],['#b25628','#eda341','#fff0ab']][rug];
 const glow=[['#ffb44f','#ffed91','#ea642d'],['#e04c36','#ff9760','#b42638'],['#88cfb8','#fffcd0','#318486'],['#e87573','#ffcc9f','#c04365']][lamp];
 const timber=[['#834031','#b66239','#63302c'],['#84482e','#c17845','#693429'],['#4b5940','#879956','#38493b'],['#34616d','#619595','#29354d'],['#432e50','#85536b','#30213e'],['#662133','#9f4546','#3c1426']][s];
 const sky=night>=3?['#0e1339','#192454','#3b4178','#8a6192']:rain?['#1a294d','#455782','#9a91b5','#eca693']:night>1?['#111d49','#33346b','#7a5688','#eb8c79']:night===1?['#191e4d','#49487f','#b87296','#fdac7c']:s===3?['#21588f','#568bb4','#f8a78a','#ffd080']:['#25244e','#5a4c92','#eb8588','#ffcb78'];
 const defs=`<defs>
 ${grad('beam',timber,true)}${grad('wall',timber)}${grad('ceiling',['#28182b','#542439','#a45b37'])}${grad('oak',['#f5a459','#ae5931','#82342a','#572431'])}
 ${grad('sky17',sky)}${grad('walnut',['#b66434','#7f3623','#4b2030'])}${grad('floor',['#8e402e','#c36c3d','#b65b34','#5e2831'])}
 ${grad('golden',['#fff1a6','#ffba5d','#ab562c','#70302c'],true)}
 ${grad('mint17',seats)}${grad('mintSide',[seats[1],seats[2],seats[3]],true)}${grad('towel',['#fff8cf','#ffe5ac','#ce8a67'])}
 ${grad('silk',glow,true)}${grad('haze',['#fff6be80','#ffe69000'])}${grad('nightglass',['#573646','#89504a','#e69757'])}
 ${grad('leaves',['#aec45e','#579454','#21595a'],true)}
 <radialGradient id="glow"><stop stop-color="#fff2ac" stop-opacity=".9"/><stop offset=".3" stop-color="#ffbd52" stop-opacity=".43"/><stop offset="1" stop-color="#ff9133" stop-opacity="0"/></radialGradient>
 <radialGradient id="softshade"><stop offset="52%" stop-color="#43172b" stop-opacity="0"/><stop offset="100%" stop-color="#210e24" stop-opacity=".45"/></radialGradient>
 <pattern id="grain17" width="141" height="38" patternUnits="userSpaceOnUse">${repeat(8,i=>pen('M'+rng()*70+' '+i*5+'q23 -2 71 0','#581b211f',1.5))}</pattern>
 <pattern id="print17" width="28" height="19" patternUnits="userSpaceOnUse">${pen('M0 9L14 1L28 9L14 17Z','#ffeba966',1.8)}${c(14,9,3,'#ffcf9066')}</pattern></defs>`;
 const leaves=(x,y,size,fruit=false)=>group(x,y,size,repeat(13,i=>{
  const a=-(i%2?1:-1)*(20+49*rng()),v=50+rng()*60;
  return group(0,0,1,pen('M0 0Q0 -38 0 -'+v,'#344431',3)+line('M0 -12Q-32 -45 0 -'+v+' Q29 -43 0 -12',i%4===1?'#669342':'url(#leaves)','#334735',2)+pen('M0 -18L0 -'+(v-10),'#d6de6e9e',1.5)+(fruit&&i%3===0?c(0,-v+17,10,'#f7a53c')+c(-3,-v+14,3,'#ffdc8c'):''),a);
 }));
 const pot=(x,y,k,fruit=false)=>group(x,y,k,leaves(0,-45,1,fruit)+line('M-36 -48H36L29 -4Q0 4 -29 -4Z','url(#oak)',edge,4)+r(-40,-61,80,19,6,'#e39054',edge,4)+pen('M-26 -30Q0 -20 25 -30','#ffcf7e',4));
 const ivy=(x,y,k)=>group(x,y,k,repeat(5,i=>{
  const n=4+Math.floor(rng()*6);
  return group(i*19-33,0,.81+rng()*.36,pen('M0 0v'+n*17,'#376042',4)+repeat(n,j=>group(0,j*17,1,line('M0 0Q-21 -7 -15 26Q5 22 0 0',j%3?'#51844b':'#93a451','#304535',2)+pen('M-2 3L-11 20','#c9ce75',1),j%2?-81:8)),(i-2)*6);
 }));
 const city=(y,k,color)=>repeat(Math.ceil(1500/(59*k)),i=>{
  const x=i*59*k,h=48+144*rng(),roof=h>130;
  return group(x,y,k,r(0,-h,68,h+4,2,color)+
   (roof?pen(`M31 ${-h}v-32m-9 14h22`,color,3)+r(7,-h-9,25,9,1,color):line(`M-9 ${-h+3}l40 -23 46 23Z`,color))+
   repeat(Math.floor(h/22),j=>repeat(3,t=>rng()>.6?r(t*17+9,11-h+j*22,9,12,1,rng()>.7?'#ffdb8e':'#ea9a73a8'):'')));
 });
 const outside=r(0,0,1440,660,0,'url(#sky17)')+repeat(96,()=>c(100+rng()*1300,40+rng()*280,1.8*rng(),'#fff9d1',rng()))+
  bloom(845+night*14,266-night*20,125)+c(845+night*14,266-night*20,38,night<1?'#ffe598':'#fff2cb')+repeat(14,i=>e(300+1000*rng(),233+rng()*118,10+rng()*130,2+rng()*6,'#ffe6b431'))+
  city(501,.94,'#725376')+city(546,1.2,'#473958')+
  (s===3?r(300,360,1080,200,0,'#447295')+repeat(60,i=>r(330+rng()*1010,360+rng()*130,16+rng()*130,3,1,'#ffdd9366'))+line('M813 366L859 366L831 306V366L812 328Z','#fff0ce')+pen('M799 367h70','#4b3b58',8):'')+
  pen('M240 217Q540 368 836 296T1370 243M224 246Q612 389 898 303T1375 257','#362443',3)+
  (rain?`<g class="rain17">${repeat(155,()=>pen('M'+(280+1120*rng())+' '+rng()*590+'l-4 22','#fff4d95c',1.5))}</g>`:'');
 const floor=r(0,556,1440,344,0,'url(#floor)')+
  repeat(19,i=>pen(`M${(i-5)*180} 920L${350+(i-5)*92} 557`,'#762d2f80',4))+
  [601,656,728,822].map(y=>pen(`M0 ${y}h1440`,'#6427339c',4)+pen(`M0 ${y+4}h1440`,'#ffc66a77',3)).join('')+
  r(0,556,1440,344,0,'url(#grain17)')+line('M1049 552L1311 552L1100 853L481 853Z','url(#haze)')+
  e(700,731,412,110,'#59232b95')+e(700,720,410,111,mats[0])+e(700,720,397,105,mats[2])+e(700,720,386,102,mats[0])+
  repeat(92,i=>{const a=i*Math.PI/46;return group(700+365*Math.cos(a),720+96*Math.sin(a),1,line('M-14 0L0 -5L14 0L0 5Z',mats[2]),Math.sin(2*a)*12)})+
  e(700,720,336,87,mats[1])+e(700,720,321,84,mats[0])+e(700,720,290,78,mats[1])+e(695,707,295,56,'#541c30a0');
 const pillar=(x,y,w,h)=>r(x,y,w,h,3,'url(#beam)',walnut,5)+r(x+6,y+3,4,h-6,2,'#f6984c77')+r(x-3,y+h-38,w+6,36,3,walnut)+r(x-2,y+h-37,w+4,6,1,'#d5874f');
 const back=r(0,68,369,532,0,'url(#wall)')+r(1287,88,176,512,0,'url(#wall)')+
  r(326,460,714,142,5,'url(#wall)',walnut,6)+repeat(20,i=>r(341+i*34,476,7,122,1,'#53212d77'))+
  r(325,440,709,23,5,'url(#oak)',walnut,4)+r(321,447,720,5,3,'#ffc571')+
  [365,686,997].map(x=>pillar(x,90,26,359)).join('')+
  r(355,166,662,14,3,'#703328',walnut,4)+
  (s>=1?repeat(8,i=>r(385+76*i,174,6,87,1,walnut))+r(358,260,672,12,0,'#a45336',edge,3):'')+
  (s>=2?ivy(417,150,1.27)+ivy(950,150,1.1):'')+
  (s>=4?r(685,185,306,254,4,'#53518d4d')+repeat(4,i=>r(737+67*i,180,8,260,2,walnut)):'')+
  [318,1001,1319].map(x=>pillar(x,50,53,564)).join('')+
  r(1052,559,267,47,6,'url(#oak)',edge,5)+r(1036,590,302,31,8,'url(#oak)',edge,4)+
  r(1056,476,262,83,2,'#4f375077')+r(1060,488,267,6,2,'#ffcd8277')+
  `<g class="shoji">${r(1057,118,256,445,3,'url(#nightglass)',walnut,7)}
  ${repeat(5,i=>r(1094+44*i,131,7,413,1,'#532630a6'))}
  ${repeat(7,i=>r(1062,149+i*50,248,7,0,'#632c2fc7'))}
  ${r(1057,450,253,110,4,'url(#wall)',walnut,6)}${r(1072,464,219,76,3,'none','#f4ad5d7d',3)}
  ${r(1081,371,12,46,6,walnut)}${r(1084,372,4,36,2,gold)}</g>`;

 const lantern=(x,y,k)=>group(x,y,k,pen('M0 -223V-51',edge,6)+bloom(0,0,143)+
  `<g class="float17">${r(-24,-68,48,18,5,ink)}${r(-53,-58,106,113,42,'url(#silk)','#713239',4)}
  ${repeat(9,j=>{const a=(j-4)*12,b=53-Math.pow(Math.abs(a)/48,4)*21;return pen('M-'+b+' '+a+'q'+b+' 8 '+2*b+' 0','#b14f3948',2)})}
  ${r(-24,54,48,15,4,walnut)}${r(-20,57,40,3,1,gold)}${pen('M0 69v23','#f1b04b',4)}${c(0,91,6,'#f9ae43')}${line('M0 98L9 130L-9 130Z','#d74c38')}
  ${line('M-4 -26Q-13 -4 -31 0Q-13 4 -4 26Q2 5 23 0Q0 -6 -4 -26','#fff5c2')}${c(14,-17,4,'#fff7cd')}</g>`);
 const plaque=group(720,97,1,r(-181,-60,362,118,27,'#371d2a',edge,7)+r(-179,-64,358,113,25,'url(#oak)',edge,5)+
  r(-163,-49,326,85,14,'#593136','#ffcd7b',3)+r(-155,-40,310,67,11,'none','#eeb87388',1.8)+
  `<use href="#brand" x="-102" y="-32" width="50" height="50"/>
   <text x="34" y="14" text-anchor="middle" letter-spacing="11" font-size="53" fill="#ffe5a5">耳语</text>
   <path d="M115 -18 Q116 -7 125 -6 Q116 -5 115 6 Q114 -5 105 -6 Q114 -7 115 -18" fill="#ffd981"/>
   <circle cx="-126" cy="-6" r="3.6" fill="#ffd981"/>`+
  [-170,170].map(a=>c(a,-6,5,gold)).join(''));
 const canopy=r(0,0,1440,99,0,'url(#ceiling)')+r(0,88,1440,54,0,'url(#beam)',edge,6)+r(0,131,1440,9,1,'#ffb354')+
  repeat(14,i=>group(i*106-19,81,1,line('M0 0h106v55q-7 22 -53 23q-43 -1 -53 -23Z',i%2?[ '#bb533b','#a64d36','#377562','#396a85','#634374','#a7333b'][s]:s===4?'#81435d':'#f2b56f','#753039',3)+pen('M1 45Q49 76 105 45','#fff2b8a3',5)))+
  pen('M0 100Q177 291 366 131Q520 250 707 129Q883 235 1056 127Q1266 271 1440 112','#4a222c',4)+
  repeat(32,i=>{const x=22+45*i,b=i%8/8+.0625,y=129+(i<8?312:i<24?216:255)*b*(1-b);return group(x,y,1,bloom(0,6,22)+r(-3,0,6,9,2,edge)+c(0,12,6,'#ffe8a2'))})+
  (s>=2?ivy(23,111,1.8)+ivy(1395,112,2.1):'')+lantern(349,213,.81)+lantern(1031,211,.92)+
  (s>=1?lantern(1359,243,.68)+lantern(79,235,.6):'')+plaque;
 const bottle=(x,y,k,color)=>group(x,y,k,r(-9,-67,18,25,5,'url(#golden)',walnut,3)+r(-21,-52,42,52,12,color,edge,3)+r(-20,-38,40,23,3,'#f8dca7')+c(0,-26,6,'#ba5942')+r(-14,-48,6,15,3,'#ffffff8c'));
 const cabinet=group(17,199,1,r(-12,-4,312,428,12,'url(#wall)',edge,7)+r(3,15,279,308,5,'#572b30',edge,6)+
   repeat(3,i=>r(5,20+i*102,276,93,2,'url(#walnut)')+r(-9,106+i*102,304,17,5,'url(#oak)',edge,4)+pen('M3 '+(107+i*102)+'h277','#f7b65d',3))+
   repeat(6,i=>{const x=i%3*90+10,y=330+Math.floor(i/3)*47;return r(x,y,86,45,5,'url(#wall)',edge)+r(x+33,y+11,19,19,5,'url(#golden)',edge)})+
   repeat(7,i=>bottle(30+i*37,207,.7+.36*rng(),['#b8aa78','#d88951','#57978d'][i%3]))+
   repeat(4,i=>group(15,251+i*14,1,r(0,0,141,15,7,'url(#towel)',walnut,1.7)+pen('M11 6h96','#fff7cd',1.7)))+
   pot(217,307,.68,true)+
   repeat(3,i=>p.shelf[i]!=null?`<use href="#pin${p.shelf[i]}" x="${16+83*i}" y="31" height="73" width="73"/>`:
   i===0?pot(54,104,.65):bottle(60+76*i,103,1,'#588988')));
 const sill=plant===3?pot(911,444,1.27,true):plant===2?pot(900,443,.72)+pot(970,443,.49,true):plant===1?
   group(924,439,1,repeat(6,i=>group(0,-28,1,pen('M0 0V-91','#68855a',4)+repeat(6,j=>c(10*Math.sin(j*1.047),10*Math.cos(j*1.047)-90,8,i%2?'#fba796':'#ffdf8d'))+c(0,-91,6,'#ffb23e'),(i-2.5)*15))+r(-24,-51,48,53,15,'#7ac4cb',edge,4)):
   pot(933,444,.79)+ivy(936,449,.67);
 const lightStand=e(434,688,83,25,'#55233388')+r(379,648,108,28,14,'url(#golden)',edge,4)+
  pen('M432 655V462L396 317L505 254',ink,21)+pen('M429 650V461L393 315L503 253','#de9952',11)+
  [[432,460],[396,317],[506,254]].map(([x,y])=>c(x,y,19,edge)+c(x,y,14,'url(#golden)')+c(x,y,5,walnut)).join('')+
  group(530,278,1,line('M-48 1H48L120 230H-120Z','url(#haze)')+c(0,9,21,'#fff2a0')+
  line('M-55 8Q-46 -42 -5 -44Q38 -47 55 8Z','url(#mint17)',edge,6)+r(-57,4,114,13,6,'url(#towel)',edge,3)+bloom(0,21,111),-28);
 const chair=e(673,699,143,38,edge)+e(674,692,142,32,'url(#oak)')+e(674,685,113,24,'url(#golden)')+r(623,591,99,97,13,'url(#golden)',walnut,6)+
  r(626,609,94,55,6,walnut)+
  line('M582 513L785 479Q824 475 833 512L844 534L598 590Z','url(#mint17)',edge,7)+
  line('M460 402Q446 358 501 346L637 327Q685 320 704 363L772 510L726 587L539 607Z','url(#mintSide)',edge,8)+
  line('M491 393Q468 351 521 342L645 333Q687 329 702 367L767 514Q783 553 741 564L610 583Q567 591 553 548Z','url(#mint17)',edge,5)+
  pen('M510 414L566 546Q572 570 613 563L721 556',seats[0],4)+
  [0,1,2].map(i=>[0,1].map(j=>group(558+54*i+21*j,454+j*46-i*4,1,pen('M-23 -20L25 21M18 -18L-18 20','#16344840',2)+c(0,0,8,'#3349516b')+c(1,2,5,seats[1])+c(-1,-1,2,seats[0]))).join('')).join('')+
  group(588,377,1,line('M-98 -15Q-106 -42 -72 -34L69 -34Q106 -40 96 -8L104 24Q108 51 73 42L-72 40Q-100 52 -93 16Z','url(#towel)','#734233',5)+
   pen('M-80 -11Q0 -24 86 -11M-68 23L-92 27M65 23L100 28','#e0a273',4)+pen('M-62 -25H42','#fffbe3',6),-5)+
  line('M548 571L751 538L887 582L887 621Q890 648 867 651L645 671Q600 674 577 644Z','url(#mintSide)',edge,7)+
  line('M566 564Q626 542 762 527L871 552Q900 577 869 605L654 634Q579 630 566 564','url(#mint17)',edge,5)+
  pen('M660 628L859 602','#ffe4a2',4)+
  line('M635 585L555 516Q504 507 525 568L565 635Q584 666 640 652Z','url(#mintSide)',edge,6)+
  line('M515 535Q491 504 535 494L636 543Q678 556 644 587L605 592Z','url(#mint17)',edge,5)+pen('M522 504L631 555',seats[0],5)+
  line('M705 587L863 566Q890 568 894 589L950 686Q965 723 928 728L769 752Q735 756 726 726L687 628Q674 590 705 587Z','url(#mintSide)',edge,7)+
  line('M715 607Q705 585 736 581L862 567Q884 564 897 594L947 672Q959 697 928 704L787 728Q761 732 758 706Z','url(#mint17)',edge,4)+
  group(835,638,1,r(-85,-34,170,86,9,'url(#towel)','#974d35',4)+r(-81,12,162,18,0,'url(#print17)')+pen('M-83 6H81M-82 35H80','#d7864c',3)+repeat(18,i=>pen('M'+(i*9-76)+' 50v6','#efd5a5',3)),-8);
 const kitty=group(173,669,1,`<g class="sleeper">${e(-7,-32,93,56,'#f39a48')}${pen('M-59 -73q19 2 26 22m3 -31q18 7 19 24m13 -23q12 7 16 22','#c76132',10)}
 ${line('M-59 0Q-102 -30 -67 -62L-61 -99Q-40 -95 -28 -80Q8 -92 32 -72L63 -90L60 -53Q89 14 7 13Z','#ffbd68','#68302a',5)}
 ${line('M-53 -86L-57 -65L-34 -75ZM40 -64L53 -76L51 -54Z','#eb8064')}
 ${e(1,-15,49,25,'#ffefd0')}${pen('M-11 -78L-8 -63M4 -77L4 -66M17 -76L14 -61','#d86931',7)}
 ${pen('M-37 -34q10 11 22 1M18 -33q10 9 19 0M-10 -16q5 7 11 -1q5 7 12 0','#59303b',4)}
 ${line('M-6 -25H8L1 -18Z','#b45645')}${pen('M43 -20l22 -3M44 -13l20 3M-43 -20l-21 -5M-43 -13l-20 3','#fff1c1',2)}
 ${e(48,6,20,9,'#ffe0af')}${e(-42,6,18,9,'#ffe0af')}</g>`);
 const counter=r(-81,649,441,317,9,'url(#wall)',edge,6)+r(-77,714,432,243,5,'url(#grain17)')+r(-10,642,396,65,11,'url(#oak)',edge,5)+
  r(-20,642,403,41,13,'#e9954b',edge,5)+pen('M0 677H374','#ffcc79',4)+
  e(159,671,112,14,'#8a362ca8')+kitty+
  group(302,614,1,`<g class="steam17">${pen('M-10 0Q-22 -14 -9 -27T-8 -54M4 -6Q-4 -16 5 -31','#fff5ccaa',4)}</g>`+
    line('M-33 0H33L26 40Q0 57 -26 40Z','url(#mint17)',edge,4)+e(0,1,32,10,'#f5d1a1')+e(0,2,27,7,'#a45428')+pen('M-22 15V29','#fff6cbaf',4))+
  r(919,521,150,162,20,'url(#beam)',walnut,6)+r(904,509,177,35,11,'url(#oak)',walnut,5)+r(936,557,115,46,7,'url(#walnut)',walnut,3)+c(991,578,10,'url(#golden)')+
  bottle(949,513,.78,'#9e5949')+
  group(1021,512,.92,repeat(6,i=>group(0,-30,1,pen('M0 0v-70','#472739',7)+pen('M0 0v-70','#fff5c4',4)+c(0,-72,5,'#edf6ed'),(i-3)*7))+r(-26,-60,52,57,10,'url(#towel)',walnut,5)+r(-24,-43,48,13,2,'#4c9085'))+
  pot(1348,693,1.68,true)+leaves(1436,874,2.35)+leaves(2,823,1.6);
 const trim=(s===5||s===3)?[362,990].map(x=>group(x,147,1,line('M-18 0L41 0Q81 171 -1 207L52 377L-30 377Z',s===3?'#78b9bf':'#b63e42',edge,6)+pen('M-18 202L24 205',gold,12))).join(''):'';
 const letters=p.mail.some(m=>m.day<=p.day&&!m.read)?group(987,603,1,
  ['-9','4'].map(a=>'<g transform="rotate('+a+')"><use href="#envelope" x="-51" y="-35" width="102" height="84"/></g>').join('')):'';
 const motes=repeat(32,i=>`<circle class="mote17" style="animation-delay:-${rng()*8}s" cx="${rng()*1440}" cy="${150+rng()*540}" r="${1+rng()*2}" fill="#fff4ac"/>`);
 return `<svg viewBox="0 0 1440 900" preserveAspectRatio="none" class="paint17" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${outside}${floor}${back}${trim}${cabinet}${sill}${lightStand}${chair}${counter}${letters}${canopy}${r(0,0,1440,900,0,'url(#softshade)')}${motes}</svg>`;
}

return {room};
})();
const __earModule29=(()=>{
const {stages,starsNeeded,costs,expand,dailyKey}=__earModule19;
const {atlas,levelFor,trialRun,nextGuest,restart,book,profile,loadState,saveState,people,stock,buy,kits,inventory,openRun,billFor,useItem,undo}=__earModule26;
const {knownName,signedNote,readLetter,familiarAt}=__earModule20;
const {logHTML,oldLog}=__earModule22;
const {cast}=__earModule18;
const {face}=__earModule27;
const {room}=__earModule28;
const {heardCount,answered,summary,tonight,decor,readCount,visitScript,closeDay,furnish}=__earModule23;
const $=s=>document.querySelector(s);
const icon=(name,cls='')=>'<svg class="'+cls+'" aria-hidden="true"><use href="#'+name+'"/></svg>';
const money=n=>'<span class="money">'+icon('coin')+n+'</span>';
const gems=n=>'<span class="gems">'+[0,1,2].map(i=>icon('star',i<n?'':'dim')).join('')+'</span>';
const small=(n)=>String(n).padStart(2,'0');
const btn=(key,label,cls='gold',off=false)=>'<button class="'+cls+'" data-go="'+key+'" '+(off?'disabled':'')+'>'+label+'</button>';
const art=i=>i<3?'<img alt="" src="'+$('#p'+i).src+'">':icon(['candy','sandglass','spray','bell'][i-3]);
const close=btn('close',icon('cross'),'round');

const achievements=p=>[['第一盏灯','让第一位客人满意离店',p.finished>0],['完好如初','完整取出一件硬栓或整圈薄片',p.whole>0],['指尖旋律','连续完美操作 10 次',p.best>=10],['小小收藏家','收齐三件永久工具',p.owned.every(Boolean)],['老朋友','听完一位街坊的故事',cast.some(a=>heardCount(p,a.id)>=3)],['长街夜话','认识全部街坊',cast.every(a=>p.friends[a.id])],['为你留灯','听完所有街坊的故事',cast.every(a=>heardCount(p,a.id)>=3)]];
const item=(i,right,details=inventory[i])=>'<div class="purchase">'+art(i)+'<span class="desc"><b>'+stock[i].name+'</b>'+details+'</span>'+right+'</div>';

function createHouse(game){
 const sheet=$('#sheet'),content=$('#content');
 let p,bill,checkpoint,run,actions={},timer,closing=false;
 try{({p,bill,checkpoint}=loadState(localStorage))}catch{p=profile()}
 function store(){
  try{saveState(localStorage,p,bill,checkpoint)}catch{$('#saveInfo').hidden=false;$('#saveInfo').textContent='浏览器不允许存档，本次进度仅在页面打开时保留。'}
 }
 function saveBand(r){
  if(r.id<0||r.trial)return;
  checkpoint=structuredClone(r);store();
 }
 function stopTimer(){clearInterval(timer)}
 function dismiss(){
  stopTimer();
  if(sheet.open)sheet.close();
  game.pause(false);
 }
 function show(html,buttons={},wide=false,locked=false){
  stopTimer();game.pause(true);actions=buttons;closing=locked;
  sheet.classList.toggle('wide',wide);
  content.innerHTML=(locked?'':close)+html;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  const x=sheet.querySelector('.round');if(x)x.setAttribute('aria-label','关闭');
 }
 sheet.oncancel=e=>{e.preventDefault();if(!closing)dismiss()};
 sheet.onclick=e=>{
  const b=e.target.closest('button');
  if(!b){
   if(e.target===sheet&&!closing){
    const r=sheet.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
   }
   return;
  }
  if(b.disabled)return;
  game.click();
  const key=b.dataset.go;
  if(key==='close')dismiss();else actions[key]?.();
 };

 let view=null,guest=null,launching=false;
 const wall=$('#space17'),artwork= $('#art17');
 let pan=0,drag=null;
 function look(x){
  const limit=Math.max(0,(artwork.clientWidth-$('#house').clientWidth)/2);
  pan=Math.max(-limit,Math.min(limit,x));
  artwork.style.setProperty('--pan',pan+'px');
 }
 wall.onpointerdown=e=>{
  if(!['lobby','decor'].includes($('#house').dataset.view)||artwork.clientWidth<=$('#house').clientWidth)return;
  drag={x:e.clientX-pan,id:e.pointerId};wall.setPointerCapture(e.pointerId);
 };
 wall.onpointermove=e=>{if(drag?.id===e.pointerId)look(e.clientX-drag.x)};
 wall.onlostpointercapture=()=>{drag=null};
 window.addEventListener('resize',()=>look(pan));
 const button=(id,fn)=>{$('#'+id).onclick=()=>{game.click();fn()}};
 const nameOf=i=>cast[i].name;
 const speaker=()=>cast[guest.who];
 const slot=()=>p.receipts.length;
 const over=()=>!checkpoint&&slot()>=tonight(p);
 const letters=()=>p.mail.filter(m=>m.day<=p.day).sort((a,b)=>b.day-a.day);
 function mailbox(){
  const unread=letters().filter(m=>!m.read).length;
  $('#post17').hidden=!letters().length;
  $('#pocket17').hidden=!unread;
  $('#post17 span').textContent=unread?'新来信 '+unread:'信箱';
  $('#post17').classList.toggle('unread',!!unread);
 }
 function readNote(m){
  const opened=readLetter(p,m);
  if(!opened)return;
  mailbox();scene();store();
  const g=cast[m.who];
  const signed=m.signed?'<p class="recognition20">'+icon('pin'+m.who)+(opened.first?'街坊簿记下了这个名字':'已记入街坊簿')+'</p>':'';
  show('<div class="talk17">'+face(m.who,'mini')+'<div><h2>'+g.name+'的来信</h2><small>第 '+m.day+' 天　·　'+(m.signed?'亲笔署名':g.title)+'</small></div></div>'+
   '<div class="paper17"><p>'+opened.text.replaceAll('\n','<br>')+'</p><p class="signature20">—— '+opened.signature+'</p></div>'+signed+
   (m.signed?btn('entry','在街坊簿里看看','gold big'):'')+'<div class="billButtons">'+btn('back','其他信件','soft')+btn('close','收好信笺',m.signed?'soft':'gold')+'</div>',
   {back:inbox,entry:()=>pageFor(m.who)});
 }
 function inbox(){
  const available=letters(),ops={};
  const list=available.map((m,j)=>{
   ops['letter'+j]=()=>readNote(m);
   const caption=m.signed?'亲笔署名':cast[m.who].title;
   return btn('letter'+j,face(m.who,'mini')+'<span><b>'+nameOf(m.who)+'</b><small>第 '+m.day+' 天 · '+caption+'</small></span>'+(m.read?icon('arrow'):icon('envelope')),'letter17');
  }).join('');
  show('<h2>耳语信箱</h2><p class="lead">不来采耳的日子，街坊也有话捎给你。</p>'+list,ops);
 }
 button('post17',inbox);
 button('pocket17',inbox);
 const timeIndex=()=>!checkpoint&&slot()>=tonight(p)?5:slot();
 const clock=['17:30','18:30','19:40','20:50','21:50','23:00'];
 function scene(state=p){
  const key=[state.style,...state.furnishings,'-',...state.shelf,'-',state.day,timeIndex(),letters().some(m=>!m.read)].join('.');
  if(view!==key){view=key;$('#space17').innerHTML=room(state,timeIndex())}
 }
 function balance(){
  $('#night').dataset.style=p.style;
  $('#cash').textContent=p.balance;$('#totalStars').textContent=p.rep;
  $('#date17').textContent='第 '+p.day+' 天　'+clock[timeIndex()];
  $('#shift17').textContent='耳语'+' · '+(over()?'准备打烊':'已接待 '+slot()+' 位');
  $('#studio').classList.toggle('upgrade17',p.balance>=costs[p.stage+1]&&p.rep>=starsNeeded[p.stage+1]);
 }
 function waiting(){return Math.max(0,Math.ceil((p.closed-Date.now())/1000))}
 function lobby(){
  balance();scene();mailbox();
  const time=waiting(),last=over();
  const label=last?'打烊结账':checkpoint?'继续接待':'开门迎客';
  $('#enter').disabled=!!time&&!last;
  $('#enter').innerHTML=(time&&!last?'休整 '+time+' 秒':label)+icon('arrow');
  $('#knock').hidden=last||!!time;
  $('#knock span').textContent=checkpoint?'客人在等你':'有人敲门';
  $('#ledger17').textContent=last?'今日收入　'+summary(p).earn+' 星币':checkpoint?nameOf(checkpoint.who)+' · 第 '+(checkpoint.zone+1)+' 段':['门外传来脚步声','风铃又响了','门帘动了动','门口有人收了伞','有人探头往里看'][(slot()+p.day)%5];


  $('#decor17').hidden=true;$('#arrival17').hidden=true;$('#lobby17').hidden=false;
  $('#house').dataset.view='lobby';$('.hud17').inert=false;look(pan);
 }
 function home(){
  dismiss();run=null;bill=null;guest=null;game.home();
  $('#playroom').hidden=true;$('#house').hidden=false;
  lobby();store();
 }
 function launch(r){
  if(!r||!r.trial&&r.id>=0&&waiting()||launching)return;
  launching=true;
  dismiss();bill=null;run=r;saveBand(run);
  $('#playroom').hidden=false;$('#house').hidden=true;
  game.start(run,p);launching=false;
 }
 function arrival(){
  if(waiting())return;
  if(checkpoint){launch(structuredClone(checkpoint));return}
  guest=nextGuest(p);if(!guest)return;
  const i=guest.who,part=visitScript(p,guest),g=speaker();
  const arrival=$('#arrival17'),speech=$('#speech17');
  look(0);$('#house').dataset.view='visitor';$('#lobby17').hidden=true;arrival.hidden=false;
  $('#actor17').innerHTML=face(i);
  game.door();
  function step(text,buttons,hint,cb){
   speech.innerHTML='<div class="whotag">'+g.name+'<small>'+g.job+'</small></div><p>'+text+'</p><div class="answer17">'+buttons.map((v,j)=>btn(j,v,j?'soft':'gold')).join('')+'</div><div class="meta17"><span>'+hint+'</span>'+btn('leave','稍后接待','')+'</div>';
   speech.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    game.click();if(b.dataset.go==='leave'){guest=null;lobby();return}
    cb(+b.dataset.go);
   };
  }
  const note=p.last[i]?'一别 '+(p.day-p.last[i])+' 天':'初次见面';
  step(part.hello,['请进，坐这边'],note+'　·　'+g.title,()=>{
   const spec=levelFor(guest);
   const need=part.request;
   step(need,part.answers.map(a=>a.label),'你的回应　·　'+people[g.patient].note,n=>{
    guest.opening=n;
    step(part.answers[n].reply,[spec.special?'处理表层':'开始接待'],(spec.label?spec.label+'　·　':'')+spec.bands.length+' 段　·　期待舒适度 '+people[g.patient].goal,()=>launch(guest));
   });
  });
 }
 // Persist just the conversation, never a mid-gesture physics snapshot.
 function remember(r){
  if(!checkpoint||r!==run||!r.extra)return;
  checkpoint.choice=r.choice;checkpoint.chat=r.chat?.slice();checkpoint.chatStarted=r.chatStarted;store();
 }
 button('enter',()=>over()?ledger(true):arrival());
 button('knock',()=>arrival());

 button('daybook',()=>ledger(false));
 function ledger(end){
  const d=summary(p),net=d.earn-d.expense,date=p.day+1;
  const outlook=['灯笼熄了，猫还在等你一起回家。','最后一班七路车驶过，屋里还留着茶香。','风铃轻轻响了一声。明天又会是谁来呢？'][p.day%3];
  const rows=p.receipts.map(q=>'<div class="receipt">'+face(q.who,'mini')+'<span>'+nameOf(q.who)+'　'+(q.pass?'口碑 +'+q.points:q.bad?'提前结束':'需要歇歇')+'</span>'+money(q.net)+'</div>').join('');
  const log=p.diary.slice(0,6).map(q=>'<div class="receipt"><span>第 '+q.day+' 天　'+stages[q.stage]+'　'+q.count+' 人</span>'+money(q.earn-q.expense)+'</div>').join('');
  show('<h2>第 '+p.day+' 天 · '+(end?'打烊小结':'营业手账')+'</h2><div class="banner">'+[['接待',d.count],['口碑','+'+d.rep],['整取',d.whole],['净收入',net]].map(([a,b])=>'<div class="metric"><b>'+b+'</b>'+a+'</div>').join('')+'</div><div class="bills log17">'+(rows||'<p>柜台已擦干净，等第一声门铃。</p>')+
   '<div class="receipt">经营支出 '+money(-d.expense)+'</div></div>'+
   (end?'<p>'+outlook+'</p>'+btn('nextday','关灯，迎接明天'+' · 第 '+date+' 天','gold big'):btn('close','回到店里','gold big'))+
   (log?'<h3>往日账本</h3>'+log:''),{nextday:()=>{if(!checkpoint&&closeDay(p)){game.door();home()}}});
 }
 function listShop(tab=0,feedback=''){
  const ops={tools:()=>listShop(),items:()=>listShop(1)};
  const goods=(tab?[3,5,6,4]:kits).map(i=>{
   const label=p.equipped[i]?'换回基础款':'装备';
   const owned=i<3&&p.owned[i];
   const count=i<3?'':('　余 '+(i===4?p.tokens:p.bag[i])+' 件');
   ops['tool'+i]=()=>{
    if(owned)p.equipped[i]=!p.equipped[i];else if(!buy(p,i))return;else p.expenses+=stock[i].cost;
    balance();store();listShop(tab,(owned?label+' · ':'已购入 · ')+stock[i].name);
   };
   return item(i,btn('tool'+i,owned?label:money(stock[i].cost),owned?'active':'',!owned&&p.balance<stock[i].cost),inventory[i]+count);
  }).join('');
  show('<h2>道具商店</h2><p class="lead">余额 '+money(p.balance)+'　'+(feedback||'接诊赚取星币')+'</p>'+
   '<div class="tabset">'+btn('tools','永久工具',tab?'':'active')+btn('items','消耗品',tab?'active':'')+'</div><div class="rows">'+goods+'</div>'+
   '<p class="tip">'+(tab?'在局内背包使用。时光沙漏在账单上使用。':'购入自动装备，可切回原工具。首次教学和自由练习使用基础工具。')+'</p>'+btn('close','回到店里','gold big'),ops,true);
 }
 $('#wallet').onclick=$('#shop').onclick=()=>{game.click();listShop()};
 $('#badges').onclick=badgesView;
 function badgesView(){
  game.click();
  const badges=achievements(p);
  show('<h2>收藏手册</h2><div class="tabset">'+btn('album','图鉴','')+btn('badges','成就','active')+'</div><div class="banner">'+[['天数',p.day],['口碑',p.rep],['整取',p.whole],['最高连击',p.best]].map(([k,v])=>'<div class="metric"><b>'+v+'</b>'+k+'</div>').join('')+'</div>'+
   '<div class="rows">'+badges.map(([title,note,on])=>'<div class="purchase">'+icon(on?'crown':'lock','tiny')+'<span class="desc"><b>'+title+'</b>'+note+'</span>'+(on?'已达成':'未达成')+'</div>').join('')+'</div>'+btn('close','回到店里','gold big'),{album,badges:badgesView},true);
 }

 function decorate(tab=0,choice=-1){
  $('#house').dataset.view='decor';$('.hud17').inert=true;$('#lobby17').hidden=true;
  const node=$('#decor17');node.hidden=false;balance();
  const stage=tab===0,i=tab-1;
  const current=stage?p.style:p.furnishings[i];
  const k=choice<0?current:choice,owned=stage?k<=p.stage:!!(p.paid[i]&(1<<k));
  const state={...p,furnishings:p.furnishings.slice()};
  if(stage)state.style=k;else state.furnishings[i]=k;
  scene(state);look(0);
  const rows=stage?stages:decor[i][1],cost=owned?0:stage?costs[k]:decor[i][2][k];
  const eligible=owned||p.balance>=cost&&(!stage||k===p.stage+1&&p.rep>=starsNeeded[k]);
  const tabs=['扩店',...decor.map(a=>a[0])].map((v,t)=>btn('t'+t,v,tab===t?'on':'')).join('');
  const menu=rows.map((v,j)=>btn('c'+j,v,j===k?'on':'')).join('');
  const lbl=stage&&!owned?'需要 '+starsNeeded[k]+' 口碑 · 新街坊 '+cast.filter(g=>g.stage===k).map(g=>g.name).join('、'):stage?'每次扩店多得 3% 基础诊费，旧店可以随时换回。':owned?'已拥有，随时更换。':'预览中，购买后永久保留。';
  const action=k===current?'已使用':!owned?(stage&&k!==p.stage+1?'先解锁'+stages[p.stage+1]:(stage?'扩店 ':'购入 ')+money(cost)):stage?'切换店景':'放在店里';
  node.innerHTML='<div class="tabs17">'+tabs+btn('close',icon('cross'),'quit')+'</div><div class="modes17">'+menu+'</div><div class="buy17"><span>'+lbl+'</span>'+btn('apply',action,'gold',k===current||!eligible)+'</div>';
  node.querySelector('.quit').setAttribute('aria-label','结束装修');
  node.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   const key=b.dataset.go;game.click();
   if(key==='close'){lobby();return}
   if(key.startsWith('t'))return decorate(+key.slice(1));
   if(key.startsWith('c'))return decorate(tab,+key.slice(1));
   if(key==='apply'&&eligible){
    if(!stage)furnish(p,i,k);
    else if(owned)p.style=k;
    else if(k===p.stage+1&&expand(p)){p.expenses+=cost;game.door()}
    store();decorate(tab);
   }
  };
 }
 button('studio',()=>decorate());
 function bookView(){
  const ops={};
  const cards=cast.slice().sort((a,b)=>a.stage-b.stage).map(a=>{
   const i=a.id,open=a.stage<=p.stage,seen=!!p.friends[i];
   ops['g'+i]=()=>pageFor(i);
   const name=open?knownName(p,i):'',note=open&&signedNote(p,i);
   const badge=name?'<span class="known20">'+name+'</span>':note&&note.day<=p.day?'<span class="sealed20">署名信已到</span>':'';
   return btn('g'+i,(open?face(i,'mini'):icon('lock'))+'<b>'+(open?a.name:'未相识')+'</b>'+badge+'<small>'+(open?(seen?'故事 '+heardCount(p,i)+' / 3':'初次见面'):'扩店至 '+(a.stage+1)+' 级')+'</small>','tile',!open);
  }).join('');
  show('<h2>街坊簿</h2><p class="lead castLead">已相识 '+cast.filter(g=>p.friends[g.id]).length+' / '+cast.length+' 人　·　'+'已知姓名 '+cast.filter(g=>knownName(p,g.id)).length+' 人'+'</p><div class="folio cast17">'+cards+'</div>',ops,true);
 }
 button('roster',bookView);
 function pageFor(i){
  const g=cast[i],n=readCount(p,i),gift=n>=2||p.legacy?.[i]>=2,placed=p.shelf.includes(i);
  const known=knownName(p,i),note=signedNote(p,i);
  const detail=known?'相识于长街':note?(note.day<=p.day?'有一封亲笔信等你拆开':'一封署名信正在路上'):n?'再熟悉一些，也许会在信里读到名字。':'还没聊过天。';
  const progress=known?'':('<div class="closeness20" aria-label="熟悉度 '+Math.min(n,familiarAt)+' / '+familiarAt+'">熟悉度 '+Array.from({length:familiarAt},(_,k)=>'<i class="'+(k<n?'lit':'')+'"></i>').join('')+'</div>');
  const ops={back:bookView,note:()=>readNote(note),
   display:()=>{if(!gift)return;p.shelf=placed?p.shelf.filter(a=>a!==i):[i,...p.shelf].slice(0,3);scene();store();pageFor(i)},
   listen:()=>{game.song();pageFor(i)}};
  const memories=g.parts.map((part,j)=>{
   const entry=p.memory[i]?.[j];
   if(!entry)return '<div class="locked17">'+icon('lock')+' 第 '+(j+1)+' 次来店</div>';
   if(!answered(entry.choice))return '<div class="locked17 skipped18">'+icon('note')+' 第 '+entry.day+' 天　·　错过了这段闲谈</div>';
   return '<details class="memory17"><summary>第 '+entry.day+' 天　·　'+part.ask+'</summary>'+
    logHTML(entry.log||oldLog(part,entry))+'</details>';
  }).join('');
  show('<div class="talk17">'+face(i,'mini')+'<div><h2>'+g.name+(known?'<span class="name20">'+known+'</span>':'')+'</h2><small>'+g.job+' · 来店 '+n+' 次　·　故事 '+heardCount(p,i)+' / 3</small></div></div><div class="relation20">'+progress+'<span>'+detail+'</span>'+(note&&note.day<=p.day?btn('note',known?'重读署名信':'拆开信笺',known?'soft':'gold'):'')+'</div><div class="bio17"><b>'+g.title+'</b><p>'+(n?g.bio:g.habit)+'</p>'+(p.last[i]?'<small>上次见面在第 '+p.last[i]+' 天</small>':'')+'</div>'+
   (gift?'<div class="purchase">'+icon('pin'+i)+'<span class="desc"><b>'+g.gift+'</b>礼物架可放三件，满时替换最早摆放的礼物。</span>'+btn('display',placed?'收起':'摆上礼架','')+(i===1?btn('listen',p.music===8?'已选择':'选作配乐',''):'')+'</div>':'<p class="tip">第二次满意离店，会有一份小礼物。</p>')+
   '<div class="memories">'+memories+(p.recent[i]?'<details class="memory17"><summary>第 '+p.recent[i].day+' 天　·　最近的闲聊</summary>'+logHTML(p.recent[i].log)+'</details>':'')+'</div><div class="billButtons">'+btn('back','街坊簿','soft')+
   btn('close','回到店里')+'</div>',ops,true);
 }
 function album(){
  const total=Object.keys(atlas).length,found=Object.keys(p.album).length;
  const cards=Object.entries(atlas).map(([key,a])=>{
   const q=p.album[key],image=q?.image;
   const photo=/^data:image\/(?:webp|png|jpeg);base64,[\w/+]+=*$/.test(image)?'<img src="'+image+'" alt="">':icon(q?'spark':'lock');
   return '<div class="tile">'+photo+'<b>'+(q?a.name:'未发现')+'</b><small>'+(q?(a.special?'特别委托 · '+q.count+' 次':(q.whole?'整取 · ':'')+q.count+' 次'):({mix:a.special?'特别委托':'软耵聍',plug:'硬栓',ring:'环壁薄片'})[a.mode])+'</small></div>';
  }).join('');
  show('<h2>收藏手册</h2><p class="lead">已记录 '+found+' / '+total+' 种形态 · 来自成功委托的耳镜快照</p><div class="tabset">'+btn('album','图鉴','active')+btn('badges','成就','')+'</div><div class="folio">'+cards+'</div><p class="tip">每次进店，耳镜下都有不同的组合。</p>',{album,badges:badgesView},true);
 }
 $('#awards').onclick=()=>{game.click();album()};

 $('#free').onclick=()=>{
  game.click();
  const ops={};
  const quick=[['ring','环壁薄片'],['plug','整块硬栓'],['pool','软耵聍'],['pearl','外耳道胆脂瘤'],['bloom','外耳道真菌感染']];
  const tools=quick.map(([key,name])=>{
   ops[key]=()=>launch(openRun(-1,0,key));return btn(key,name,'');
  }).join('');
  const tiles=book.map(l=>{
   ops['try'+l.id]=()=>launch(trialRun(l.id));
   return btn('try'+l.id,'<b>'+small(l.id+1)+'　'+l.name+'</b><small>'+l.blurb+'</small>','study');
  }).join('');
  show('<h2>自由练习</h2><p class="lead">单项练习关闭晃动和过载。下方 21 种委托保留原挑战难度，均不影响存档。特别委托只模拟表层清理，完成后转诊。</p><div class="tabset drills">'+tools+'</div><div class="studies">'+tiles+'</div>',ops,true);
 };
 function pack(){
  if(!run||bill||run.trial ||run.id<0)return;
  const ops={};
  const rows=(levelFor(run).special?[3,6]:[3,5,6]).map(i=>{
   ops['use'+i]=()=>{
    if(!useItem(p,run,i))return;
    game.use(i);store();dismiss();
   };
   return item(i,btn('use'+i,'使用 ×'+p.bag[i],'',!p.bag[i]||i===5&&run.spray||i===3&&run.value>=100&&run.still>0));
  });
  const eligible=!(run.soothed&(1<<run.zone))&&run.value<100;
  ops.relax=()=>{
   run.soothed|=1<<run.zone;run.value=Math.min(100,run.value+8);
   run.still=Math.max(5,run.still);dismiss();game.use(0);
  };
  show('<h2>随身背包</h2><p class="lead">时光沙漏 × '+p.tokens+' · 结算时使用</p><div class="rows">'+rows.join('')+
   '<div class="purchase">'+icon('leaf')+'<span class="desc"><b>轻声安抚</b>每段免费一次，舒适度 +8。</span>'+btn('relax','安抚','active',!eligible)+'</div></div>'+btn('close','继续接诊','gold big'),ops,true);
 }
 $('#pack').onclick=pack;

 function ask(leave){
  if(!run)return;
  if(bill||run.extra&&run.finished.length===levelFor(run).bands.length){checkout();return}
  if(run.trial||run.id<0){if(leave)home();else launch(run.trial?restart(run):openRun(-1,run.seed+1,run.practice));return}
  show('<h2>'+(leave?'回到店里？':'重新接待这位客人？')+'</h2><p>'+(leave?'下次从本段开头继续，之前清空的部分和聊过的话会保留。':'将从第一段重新开始，布局不变。')+'用过的道具不会退还。</p><div class="duo">'+btn('close','继续接待','soft')+btn('sure',leave?'回到店里':'重新开始')+'</div>',{sure:()=>leave?home():launch(restart(run))});
 }
 $('#exit').onclick=()=>ask(true);$('#reset').onclick=()=>ask(false);
 function settle(r){
  if(r.trial||r.id<0)return null;
  if(bill)return bill;
  bill=billFor(p,r);
  if(bill){checkpoint=null;store()}
  return bill;
 }
 function checkout(){
  game.endChat();
  if(!bill&&run?.extra)settle(run);
  if(bill)receipt();
 }
 function receipt(){
  if(!bill)return;
  const b=bill,l=levelFor(b),who=cast[b.who];
  const title=b.bad?'先歇一会儿':l.special?'表层已清理 · 已转诊':!b.points?'有些不适':b.stars===3?'心满意足':b.stars===2?'很舒服':'谢谢招待';
  const parts=[['基础诊费',b.base],['满意度 · '+b.title,b.service],['连击与工具',b.bonus],['整取 × '+b.whole+(b.whole>3?' · 封顶':''),b.peel],['完美奖励',b.bonusFirst],['夜访奖励',b.daily],['店铺加成',b.houseBonus],['赔付',-b.cost]].filter(([k,v])=>!!v);
  const data=parts.map(([k,v])=>'<div class="receipt"><span>'+k+'</span><strong>'+(v>0?'+':'')+v+'</strong></div>').join('');
  const rewindable=b.before.tokens||b.before.balance>=stock[4].cost;
  const smallNote=[b.points?'口碑 +'+b.points:'',b.missed?'错过了一段闲谈':b.points&&b.episode<3?'故事 '+heardCount(p,b.who)+' / 3':''].filter(Boolean).join(' · ');
  show('<div class="talk17">'+face(b.who,'mini')+'<div><b>'+who.name+'　·　'+title+'</b><p>'+b.note+'</p></div></div>'+
   '<p class="resultNote">'+smallNote+(b.added?'　·　新图鉴 '+b.added:'')+'</p>'+
   (b.gift?'<div class="achievement">'+icon('pin'+b.who)+'收到「'+b.gift+'」，已摆到礼物架上</div>':'')+
   '<div class="banner">'+[['舒适度',b.value],['最高连击',b.best],['失误',b.misses],['整取',b.whole]].map(([k,v])=>'<div class="metric"><b>'+v+'</b>'+k+'</div>').join('')+'</div>'+
   '<details class="bills"><summary>本次收入　'+money((b.net>0?'+':'')+b.net)+'　⌄</summary>'+data+'</details>'+
   btn('home','送客出门','gold big')+btn('undo',icon('again')+(b.before.tokens?'使用沙漏重试 ×'+b.before.tokens:'回溯重试 · '+stock[4].cost+' 星币'),'textButton',!rewindable)+
   (run&&game.film()?btn('replay','回看过程','textButton'):'')+
   '<p class="tip">'+(b.bad?'休整 30 秒，沙漏可撤销赔付和休整。':b.needs.length?'额外目标 · '+b.needs.join(' · '):'沙漏会撤回这次接待的收支和回礼。')+'</p>',{
    home:()=>{
     home();game.door();
     const actor=$('#actor17');actor.innerHTML=face(b.who);$('#arrival17').hidden=false;$('#house').dataset.view='farewell';
     actor.onanimationend=e=>{if(e.target===actor&&$('#house').dataset.view==='farewell'){actor.onanimationend=null;lobby()}};
     setTimeout(()=>{if($('#house').dataset.view==='farewell')lobby()},1200);
    },undo:()=>{const r=undo(p,b);if(r)launch(r)},replay:()=>{dismiss();game.replay()}
   },false,true);
 }
 $('#next').onclick=()=>{if(run?.extra||bill)checkout();else if(run?.trial)launch(restart(run));else if(run?.id===-1)launch(openRun(-1,run.seed+1,run.practice))};
 let left=waiting(),day=dailyKey();
 setInterval(()=>{const n=waiting();if((n!==left||day!==dailyKey())&&!$('#house').hidden&&$('#house').dataset.view==='lobby'){lobby();day=dailyKey()}left=n},500);
 function boot(){
  lobby();
  if(bill){receipt();return}
  store();
  if(location.hash==='#wax')launch(openRun(-1,0,'pool'));
  if(location.hash==='#special')launch(openRun(-1,0,'pearl'));
 }
 function switchSpecial(){
  if(run?.id!==-1||!levelFor(run).special||bill)return;
  game.click();launch(openRun(-1,0,run.practice==='pearl'?'bloom':'pearl'));
 }
 return {p,store,saveBand,settle,receipt,boot,remember,switchSpecial};
}

return {createHouse};
})();
const __earModule30=(()=>{
const {transcript,logHTML}=__earModule22;
// No automatic answer, expiry or pause of the cleaning surface.
const pending=r=>!!r?.chatStarted&&r.choice==null;
function answer(r,part,i){
 if(!pending(r)||r.settled||!part.rounds[r.chat.length]?.choices[i])return false;
 r.chat.push(i);
 if(r.chat.length===part.rounds.length)r.choice=i;
 return true;
}
function createWhisper({root,answered,remember}){
 const $=s=>root.querySelector(s),by=$('#by19'),words=$('#words19'),history=$('#past19'),fold=$('#fold19');
 const buttons=[$('#chatA'),$('#chatB')],choices=$('.choices19'),more=$('#more19');
 let visit,part,frozen=false;
 function overflow(){
  more.hidden=root.hidden||words.scrollTop+words.clientHeight>=words.scrollHeight-2;
 }
 words.onscroll=overflow;
 if(window.ResizeObserver)new ResizeObserver(overflow).observe(words);
 more.onclick=()=>words.scrollBy({top:Math.max(30,words.clientHeight-24),behavior:'smooth'});
 function reset(){
  root.hidden=true;visit=part=null;frozen=false;
  words.textContent='';choices.hidden=true;history.hidden=false;
 }
 function display(past=false){
  const rows=transcript(part,visit);
  const round=part.rounds[visit.chat.length];
  const lines=round?rows.slice(-2):rows.slice(-1);
  words.innerHTML=logHTML(past?rows:lines);
  root.classList.toggle('history',past);
  history.textContent=past?'回到现在':'看前文';
  history.setAttribute('aria-pressed',String(past));
  fold.hidden=!!round;choices.hidden=!round;
  if(round)buttons.forEach((b,i)=>b.querySelector('span').textContent=round.choices[i].label);
  root.hidden=false;
  words.scrollTop=0;overflow();
  if(!past&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)words.animate?.([{opacity:.52,transform:'translateX(-4px)'},{opacity:1,transform:'none'}],{duration:190});
 }
 function tick(){
  if(!visit||visit.chatStarted||frozen||visit.choice!=null)return;
  visit.chatStarted=true;visit.chat=[];
  remember(visit);display();
 }
 function link(r,script,name){
  reset();
  if(!r.extra||!script||r.choice===-1||r.choice!=null&&!r.chat)return;
  visit=r;part=script;by.textContent=name;
  if(r.chatStarted)display();else tick();
 }
 function choose(i){
  if(frozen||root.hidden||!answer(visit,part,i))return false;
  display();remember(visit);
  if(!pending(visit))answered(visit);
  return true;
 }
 function leave(){
  if(pending(visit)){visit.choice=-1;remember(visit);answered(visit)}
  reset();
 }
 history.onclick=()=>display(!root.classList.contains('history'));
 fold.onclick=()=>{root.hidden=true};
 buttons.forEach((b,i)=>{
  b.onmousedown=e=>e.preventDefault();
  b.onclick=e=>{if(e.detail<=1)choose(i)};
 });
 return {link,tick,choose,pause:on=>{frozen=on},leave,reset};
}

return {answer,createWhisper,pending};
})();
const __earModule31=(()=>{
const motionState=()=>({loads:[0,0,0],threat:0,wait:0,phase:'still',left:0,angle:0,power:0});
function cool(state,dt,inUse=-1){
 for(let i=0;i<3;i++){
  if(inUse===i)continue;
  state.loads[i]=Math.max(0,state.loads[i]-dt*(inUse<0?10:21));
 }
}
function exert(state,id,seconds,force,level=0,factor=1){
 const old=state.loads[id];
 const gain=([18,17,19][id]*seconds+force)*(1-.06*level)*factor;
 state.loads[id]=Math.min(100,old+gain);
 if(state.loads[id]>=100){state.loads[id]=72;return 'limit'}
 if(old<70&&state.loads[id]>=70)return 'warn';
 return '';
}
const waveDuration=.85;
function startle(m,guest,value,severity,rng=Math.random){
 // The next movement has a random delay, even after identical mistakes.
 const distress=value<guest.shake?1:.5;
 m.threat=Math.max(m.threat,Math.min(1,distress+severity*.022));
 if(m.phase==='still'){
  const next=(.48+rng()*1.3)/Math.sqrt(guest.sense);
  m.wait=m.wait>0?Math.min(m.wait,next):next;
 }
}
function calmMotion(m,delay=0){
 Object.assign(m,{phase:'still',threat:0,left:0,wait:delay,power:0});
}
// Switching tools does not cancel an announced movement. A quiet interval
// follows each pulse so a player can always finish a difficult action.
function motionTick(m,dt,guest,value,contact,angle,level,rng=Math.random){
 if(m.phase==='still'){
  m.wait=Math.max(0,m.wait-dt);
  if(m.wait>0)return;
  if(!m.threat&&value>=guest.shake)return;
  if(!m.threat)m.threat=.82;
  m.phase='warn';m.duration=1.08+(guest.sense<1?.22:0);m.left=m.duration;
  // Bias towards the occupied side, but use different directions each time.
  m.angle=angle+(rng()-.5)*(contact?2.22:3.8);
  m.power=(.91+rng()*.44)*(.72+.28*m.threat)*(1-level*.11);
  return 'warn';
 }
 m.left=Math.max(0,m.left-dt);
 if(m.left>0)return;
 if(m.phase==='warn'){
  m.phase='moving';m.duration=waveDuration;m.left=m.duration;
  return 'moving';
 }
 const tense=value<guest.shake;
 calmMotion(m,(tense?3.2:5.3)+rng()*3.2);
 return 'still';
}
function pulse(m){
 if(m.phase!=='moving')return {x:0,y:0};
 const f=1-m.left/waveDuration;
 const amplitude=m.power*Math.sin(Math.PI*f)*Math.sin(Math.PI*f*1.85);
 return {x:amplitude*Math.cos(m.angle),y:amplitude*Math.sin(m.angle)};
}
// Whole head translation plus a small pivot. A side look alone has a
// stationary plane near the lens where a tip would never risk contact.
function cameraMotion(m,x,y,reduced=false){
 const wave=pulse(m),scale=reduced?.65:1;
 const dx=wave.x*scale,dy=wave.y*scale;
 return [x-.25*dx,y-.25*dy,0,27*dx,27*dy];
}
const impact=(gap,tool)=>gap<-[9,12,14][tool]?'injury':gap<[2.8,3.8,3.1][tool]?'bump':null;

return {calmMotion,cameraMotion,cool,exert,impact,motionState,motionTick,pulse,startle,waveDuration};
})();
const __earModule32=(()=>{
const {motionState,cool,exert,startle,calmMotion,motionTick,pulse}=__earModule31;
const {good,levelFor,people,penalty,failed}=__earModule26;
const {limit}=__earModule1;
const {hypot,atan2,max}=Math;
class Care{
 constructor(run,feedback){
  this.run=run;this.l=run.id<0?null:levelFor(run);this.person=people[this.l?.patient??0];this.feedback=feedback;
  this.m=motionState();this.m.wait=5;this.interval=this.randomInterval();
  this.pulse={x:0,y:0};
 }
 randomInterval(){return 6+Math.random()*6}
 change(delta){
  const r=this.run,old=r.value;
  if(delta<0&&this.l){
   const loss=penalty(r,-delta);
   if(r.id&&r.still<=0)startle(this.m,this.person,r.value,-loss);
  }else r.value=limit(old+delta,0,100);
  this.f.comfort=r.value;
  return r.value-old;
 }
 connect(f,profile){
  const r=this.run;
  this.f=f;f.comfort=r.value;
  f.change=d=>this.change(d);f.spray=r.spray;f.quiet=r.quiet;
  if(!r.trial&&r.id>0)f.boost=[profile.equipped[1],profile.equipped[0],profile.equipped[2]];
 }
 use(i){
  const r=this.run;
  this.f.comfort=r.value;this.f.spray=r.spray;this.f.quiet=r.quiet;
  if(i===6)this.m.loads.fill(0);
  if(r.still>0)this.still();
 }
 still(){
  calmMotion(this.m,3);this.interval=this.randomInterval();this.pulse={x:0,y:0};
  if(this.f.shift.x||this.f.shift.y){this.f.shift={x:0,y:0};this.f.camera()}
 }
 record(type,a){
  const r=this.run;
  if(type==='free'||type==='step'||type==='collect'&&!a.forced&&(a.perfect||a.ideal||!a.soft&&a.intact)){
   good(r);
   if(type==='step')r.steps++;
  }
  if(type==='collect'){
   r.collected++;if(a.perfect)r.whole++;
   if(a.intact)r.intact++;
   if(!a.perfect&&!a.ideal&&!a.intact)r.chain=0;
  }
  if(type==='wax'){
   r.sweep=max(r.sweep,a.stroke);
   for(let i=0;i<a.ticks;i++){good(r);this.change(3)}
   if(a.done)r.collected++;
  }
  if(type==='stage'&&a.ready)good(r);
  if(type==='suck'){
   const old=r.dust;r.dust+=a.n;
   if(Math.floor(old/6)!==Math.floor(r.dust/6)){good(r);this.change(1)}
  }
  if(type==='resist'&&this.l&&a.len>11){
   // A gentle probe is information, never a mistake.
   if(a.job==='locked'&&a.length>1.07||a.job==='pull'&&a.length>=1&&a.reason!=='steady'){
    this.feedback('tug',this.change(-5));
   }
  }
 }
 tick(dt,tip,lite){
  const r=this.run,m=this.m,f=this.f,a=f.action,g=this.person;
  if(!this.l||failed(r))return false;
  r.still=max(0,r.still-dt);r.quiet=max(0,r.quiet-dt);f.quiet=r.quiet;
  const touching=a&&!a.taken&&!a.pan;
  if(touching){
   r.elapsed+=dt;
   const t=a.tool;r.tools|=1<<t;
   if(!a.used){a.used=true;r.hits++}
   if(m.phase==='still'&&this.l.restless&&r.still<=0){
    this.interval-=dt;if(this.interval<=0){startle(m,g,r.value,4);this.interval=this.randomInterval()}
   }
   const result=exert(m,t,dt,0,+f.boost[t],this.l.fatigue*(a.job==='edge'?.71:1));
   if(result==='warn')this.feedback('warm',0);
   if(result==='limit')this.feedback('hot',this.change(-15));
  }
  cool(m,dt,touching?a.tool:-1);
  if(!r.id||r.still>0)return false;
  const next=motionTick(m,dt,g,r.value,!!touching,atan2(tip.y,tip.x),0);
  if(next==='warn')this.feedback('warn',0);
  if(m.phase==='moving'||next==='still'){
   const v=this.pulse=pulse(m),u=lite?10:22;
   f.shift={x:v.x*u,y:-v.y*u};f.camera();
   if(touching&&a.bumped!==2&&m.phase==='moving'){
    const projection=(tip.x*v.x+tip.y*v.y)/max(1,hypot(tip.x,tip.y));
    const offset=hypot(tip.x+42*v.x,tip.y+42*v.y);
    if(projection>.11&&offset>163){
     // A single sweep can turn a graze into an injury. Charge only
     // the difference and count the entire motion as one mistake.
     const hurt=offset>201,graze=a.bumped===1;
     if(hurt||!graze){
      a.bumped=hurt?2:1;
      if(hurt)r.injuries++;
      if(graze)r.misses--;
      this.feedback(hurt?'hurt':'bump',this.change(hurt?(graze?-11:-19):-8));
     }
    }
   }
   return true;
  }
  return false;
 }
}
function lesson(f,tool){
 const p=f.focus;
 if(f.clean)return '';
 if(!p)return tool===2?'按住扫过底部的细屑':'选吸管，按住扫过底部的细屑';
 if(f.mode==='mix'){
  if(tool===2)return '吸管能收薄层和细屑，厚蜡用耳勺';
  if(tool===1)return '镊子能夹起一小块，试试用耳勺向外扒';
  if(f.action?.bite?.released)return '松手收下这一勺，再换个落点';
  if(f.action?.bite?.t>.06)return '松手取出，或再往外带一点';
  return '耳勺按住金色软蜡，往圆边扒，松手取出';
 }
 if(p.broken)return '沿残片拖动，用耳勺分次清理';
 if(f.mode==='ring'){
  if(!f.readyWhole)return f.list.some(q=>q.gone)?'挑起剩下的薄边，逐片向中心慢拉':'用耳勺贴着薄片外沿，沿耳壁划一圈';
  return tool===1?'夹住薄片，朝洞口中心慢拉，提示时松手':'换镊子，准备整圈取出';
 }
 if(!f.readyWhole)return '用耳勺绕硬栓外沿轻划，保住中间';
 return tool===1?'夹住中央向下慢拉，提示时松手　'+p.strokes+' / 3':'换镊子，准备整块拔出';
}

return {Care,lesson};
})();
const __earModule33=(()=>{
const {limit:clamp}=__earModule1;
// Keep snapshots only in RAM. Thin the closest adjacent samples first so
// spending a long time holding an empty patch cannot erase the opening.
class Film{
 constructor(screen,tag,button){
  this.screen=screen;this.tag=tag;this.button=button;
  this.ctx=screen.getContext('2d',{alpha:false});screen.width=screen.height=400;
  this.reset();
 }
 reset(){
  this.stop();this.frames=[];this.nextTime=0;
 }
 capture(scene,overlay,field,time,force=false){
  if(!force&&time<this.nextTime)return;
  const frames=this.frames,prev=frames[frames.length-1];
  const p=field.fraction;
  if(!force&&prev&&prev.version===field.version&&time-prev.time<.145)return;
  this.nextTime=time+.064;
  let canvas;
  if(frames.length>=64){
   let best=Infinity,drop=1;
   for(let j=1;j<frames.length-1;j++){
    const left=frames[j-1],right=frames[j+1];
    const weight=right.p-left.p+Math.min(1,right.time-left.time)*.009;
    if(weight<best){drop=j;best=weight}
   }
   canvas=frames.splice(drop,1)[0].canvas;
  }else{
   canvas=document.createElement('canvas');canvas.width=canvas.height=this.screen.width;
  }
  const g=canvas.getContext('2d',{alpha:false});
  g.drawImage(scene,0,0,canvas.width,canvas.height);
  g.drawImage(overlay,0,0,canvas.width,canvas.height);
  frames.push({canvas,p,time,version:field.version});
 }
 stop(){
  this.playing=false;this.screen.hidden=this.tag.hidden=true;this.index=-1;
  this.button.lastChild.textContent='看回放';
 }
 rest(){
  this.stop();
  if(this.frames.length){
   this.show(this.frames.length-1);this.tag.hidden=true;
   this.screen.setAttribute('aria-label','清洁后');
  }
 }
 compare(){
  this.stop();this.screen.setAttribute('aria-label','清洁前');this.show(0);this.tag.lastChild.textContent='清洁前';
 }
 play(){
  this.stop();this.screen.setAttribute('aria-label','本次清洁过程回放');this.playing=true;this.elapsed=0;this.show(0);
  this.tag.lastChild.textContent='清洁回放';this.button.lastChild.textContent='结束回放';
 }
 show(i){
  this.screen.hidden=this.tag.hidden=false;
  this.ctx.drawImage(this.frames[i].canvas,0,0);this.index=i;
 }
 update(dt){
  if(!this.playing)return;
  this.elapsed+=dt;
  const i=Math.round(clamp((this.elapsed-.52)/3.34)*(this.frames.length-1));
  if(i!==this.index){this.show(i);}
  if(this.elapsed>=4.52){this.rest();}
 }
}

return {Film};
})();
const __earModule34=(()=>{
const T=__earModule0;
const {coloredMesh,palette}=__earModule2;
const {limit:clamp}=__earModule1;
const {point}=__earModule13;
const {cos,sin,max,abs}=Math;
// Warm ink outlines, broad shadows and small opaque flecks of lamplight.
const rind=[[0,92,48,55],[.18,158,84,60],[.34,207,130,75],[.38,235,171,95],[.52,249,200,128],[.57,255,222,162],[.76,255,236,193],[.82,255,248,216],[1,255,252,226]];
const wax=[[0,57,30,47],[.22,79,36,49],[.31,101,44,46],[.35,132,54,45],[.53,151,63,44],[.57,189,87,47],[.71,206,111,56],[.76,232,145,73],[.93,247,176,90],[1,255,211,137]];
const fossil=[[0,49,31,55],[.27,74,49,70],[.33,110,69,77],[.50,131,83,85],[.55,162,108,94],[.72,192,138,105],[.77,221,177,133],[1,251,219,168]];
const honey=[[0,74,29,48],[.23,118,43,44],[.31,156,57,33],[.49,188,72,33],[.54,218,96,32],[.69,231,122,38],[.73,252,157,50],[1,255,212,106]];
const light=new T.Vector3(-.41,.55,.83).normalize(),lamp=new T.Vector3(-.2,.26,1).normalize();
function body(p,upper=p.h,lower=null){
 const n=p.n,N=n*n,film=p.kind==='flake';
 const active=new Uint8Array(N),ids=[],map=new Int32Array(N).fill(-1),faces=[];
 for(const i of p.indices)active[i]=upper[i]-(lower?lower[i]:0)>.001;
 function vertex(i){
  if(map[i]===-1){map[i]=ids.length;ids.push(i)}
  return map[i];
 }
 function tri(a,b,c){
  if(active[a]||active[b]||active[c])faces.push(vertex(a),vertex(b),vertex(c));
 }
 for(let j=0;j<n-1;j++)for(let k=0;k<n-1;k++){
  const a=j*n+k;
  tri(a,a+1,a+n);tri(a+n,a+1,a+n+1);
 }
 const count=ids.length,backFaces=faces.length;
 for(let j=0;j<backFaces;j+=3)faces.push(faces[j+2]+count,faces[j+1]+count,faces[j]+count);
 const pts=new Float32Array(count*6),colors=new Uint8ClampedArray(count*6);
 const mid=new T.Vector3(),avg=new T.Vector3();
 for(let j=0;j<count;j++){
  const i=ids[j];
  let q=point(p,i,upper[i]),b=point(p,i,lower?lower[i]:0);
  if(!active[i]){
   avg.set(0,0,0);let weight=0;
   for(const k of [i-1,i+1,i-n,i+n,i+n-1,i-n+1]){
    if(!active[k])continue;
    const lo=lower?lower[k]:0;
    avg.add(point(p,k,lo+(upper[k]-lo)*.32));weight++;
   }
   if(weight&&(!film||p.broken||lower&&upper[i]>0))q.lerp(avg.multiplyScalar(1/weight),film?.41:.95);
   b=q;
  }
  q.toArray(pts,j*3);b.toArray(pts,(j+count)*3);
  mid.add(q).add(b);
 }
 mid.multiplyScalar(.5/max(1,count));
 for(let j=0;j<pts.length;j+=3){pts[j]-=mid.x;pts[j+1]-=mid.y;pts[j+2]-=mid.z}
 // Round the exposed perimeter of a steep excavation. Apply the same
 // relaxation to the collision triangles and to the mesh in the dish.
 if(!film){
  const src=pts.slice();
  for(let j=0;j<count;j++){
   const i=ids[j],rim=!active[i];
   if(!rim&&p.original[i]===upper[i]&&!lower)continue;
   const around=[i-1,i+1,i-n,i+n,i+n-1,i-n+1].map(k=>map[k]).filter(k=>k>=0);
   if(!around.length)continue;
   for(let k=0;k<3;k++){
    const shift=around.reduce((sum,z)=>sum+src[3*z+k],0)/around.length-src[3*j+k];
    pts[3*j+k]+=shift*(rim?.61:.41);
    if(rim)pts[3*(j+count)+k]=pts[3*j+k];
   }
  }
 }
 const temp=new T.BufferGeometry();
 temp.setAttribute('position',new T.BufferAttribute(pts,3));temp.setIndex(faces);temp.computeVertexNormals();
 // Average the *lighting* over neighbouring cells, leaving the exact mesh,
 // bond locations, and dimensions of every excavated bite untouched.
 const normals=temp.attributes.normal,normal=new T.Vector3();
 const smooth=new Float32Array(normals.array.length);
 let field=normals.array,out=smooth;
 for(let step=0;step<(film?2:6);step++){
  out.fill(0,0,count*3);
  for(let j=0;j<count;j++){
   const i=ids[j],k=3*j;
   for(let c=0;c<3;c++)out[k+c]=field[k+c]*2;
   for(const z of [map[i-1],map[i+1],map[i-n],map[i+n]]){
    if(z==null||z<0)continue;
    for(let c=0;c<3;c++)out[k+c]+=field[z*3+c];
   }
   const l=Math.hypot(out[k],out[k+1],out[k+2])||1;
   for(let c=0;c<3;c++)out[k+c]/=l;
  }
  const swap=out;out=field;field=swap;
 }

 for(let j=0;j<2*count;j++){
  const i=ids[j%count],d=p.table[i],rear=j>=count;
  normal.fromBufferAttribute(normals,j);
  if(film?normal.dot(d.dir)<0:normal.z<0)normal.negate();
  const lit=clamp(normal.dot(light)),spec=clamp(normal.dot(lamp));
  let value,gloss;
  if(film){
   const {u,v,grain,side,ridge,crease,lip,b}=d;
   const depth=.16*(1-v);
   const seam=clamp(1-(1-u)*10);
   value=.35+.14*lit+.013*grain+.21*ridge-.235*crease+.052*b+depth+.11*lip+.21*side+
     .061*cos(11*u+7*v+p.phase)-.34*seam;
   if(!active[i])value-=.075;
   value+=d.free*d.curl*(.06+.08*lip)-.095*(1-d.free)*lip;
   if(rear)value=.31+.038*grain+.16*lip+.095*lit;
   gloss=.13*clamp((spec-.89)*13)+.26*clamp((ridge-.58)*3)*lit;
  }else{
   const {u,v,t,grain,seam,swirl,folds,fleck,lumps}=d;
   const cut=clamp((p.original[i]-upper[i])/16),ridge=.5+.5*sin(3*swirl+1.84*folds);
   const depth=clamp((d.back-upper[i]-160)/75);
   value=.227+.32*lit+.028*folds+.014*grain-.157*seam+.063*ridge-.116*lumps+
    .134*cos(5*u+2*v+p.phase)+.074*sin(8*v+folds)+.218*cut-.17*depth-.224*clamp((t-.62)*3);
   value+=clamp((fleck-.82)*7)*.24;
   if(d.wall)value+=(d.free*.19-.06)*clamp((d.r-.785)*6);
   if(rear)value=.2+.03*grain+.105*lit;
   gloss=(p.fossil?.13:.26)*clamp((spec-.971)*58)*clamp((lit-.68)*7)+.053*ridge**5*(1-seam);
  }
  const base=palette(film?rind:p.fossil?fossil:p.gold?honey:wax,clamp(value+(p.tone||0)));
  for(let c=0;c<3;c++)colors[3*j+c]=base[c]+(255-25*c-base[c])*clamp(gloss*(rear?.34:1));
 }
 temp.dispose();
 const mesh=coloredMesh(pts,faces,colors);
 mesh.position.copy(mid);mesh.userData.cells=ids;mesh.geometry.computeBoundingSphere();
 if(film&&!lower){
  mesh.userData.baseRGB=mesh.geometry.userData.rgb.slice();
  mesh.userData.baseLight=mesh.geometry.attributes.color.array.slice();
  mesh.userData.initialLift=Float32Array.from(ids,i=>p.table[i].free);
 }
 return mesh;
}

// Small slivers lie along the tangent of the lower wall. Their angular
// outline, thickness and colour inherit the material of the main deposit.
function pebble(q){
 const pts=[],faces=[],colors=[],film=q.mode==='ring',s=q.tone*5;
 const tone=film?rind:wax;
 const t=film?.52+.29*q.tone:.32+.26*q.tone;
 pts.push(0,0,q.rad*.75);colors.push(...palette(tone,t+.16));
 for(let j=0;j<8;j++){
  const a=j*Math.PI*.25,r=q.rad*(1+.27*cos(3*a+s)+.16*sin(5*a-s));
  const x=r*cos(a),y=r*sin(a);
  pts.push(x*1.31,y*(film?.31:.45),.3*y+.36*x*sin(s));
  colors.push(...palette(tone,clamp(t-.17*cos(a)-.12*sin(a+s))));
  faces.push(0,j+1,(j+1)%8+1);
 }
 const m=coloredMesh(pts,faces,colors);
 m.position.copy(q.pos);m.rotation.z=q.angle+1.57+.4*sin(s*2);
 return m;
}

return {body,pebble};
})();
const __earModule35=(()=>{
const {atScreen,limit:clamp,easing}=__earModule1;
const {beginGrip:take,screen:projectPoint}=__earModule5;
const {point,discard}=__earModule13;
const {body}=__earModule34;
const {screen,pick,motion,relaxed}=__earModule5;
const {max,hypot,sin,cos,PI}=Math;
const beginGrip=take;
// Support is a path to a surviving root. An island severed by a through-cut
// comes out with the bite. Other rooted pieces must be picked up separately.
function sweepLoose(p){
 const n=p.n,marks=new Uint8Array(n*n),groups=[];
 for(const i of p.indices){
  if(marks[i]||!p.h[i])continue;
  const ids=[i];marks[i]=1;let fixed=false,weight=0;
  for(let k=0;k<ids.length;k++){
   const j=ids[k],b=p.table[j];
   if(p.kind==='flake'?b.gap<1.7:b.r>.927)fixed=true;
   weight+=p.h[j];
   for(const adj of [j-1,j+1,j+n,j-n]){
    if(p.h[adj]&&!marks[adj]){marks[adj]=1;ids.push(adj)}
   }
  }
  groups.push({ids,fixed,weight});
 }
 groups.sort((a,b)=>b.weight-a.weight);
 p.groups=[];
 for(const g of groups){
  if(groups.length>1&&(!g.fixed||g.weight<p.start*.024)){
   for(const i of g.ids)p.h[i]=0;
  }else p.groups.push(g.ids);
 }
}
function nearest(p,hit,cells=p.indices){
 let best=-1,d=Infinity;
 for(const i of cells)if(p.h[i]){
  const r=point(p,i).distanceToSquared(hit);
  if(r<d){d=r;best=i}
 }
 return best;
}
function fracture(p,a,cam){
 const dir=atScreen(cam,a.x+a.dx,a.y+a.dy,a.depth).sub(a.hit);
 dir.z=0;dir.normalize();
 const radius=(a.tool===1?22:a.pro?40:28)*(a.spray?1.24:1);
 const reach=a.tool===1?6:28;
 const power=(a.tool===1?42:a.pro?73:59)*(a.spray?1.3:1);
 const before=p.h.slice();
 for(const i of p.indices){
  if(!p.h[i])continue;
  const d=point(p,i).sub(a.hit),along=clamp(d.dot(dir),0,reach);
  d.addScaledVector(dir,-along);
  // The direction of the tool and clearance of the cutting edge determine
  // which columns recede. Nearby points on the far surface remain protected.
  const r=hypot(d.x,d.y,d.z*.42);
  const edge=clamp(1-(r/radius)**2);
  if(edge>0){
   const slice=power*edge**.86*(1+.12*p.table[i].grain);
   p.h[i]=max(0,p.h[i]-slice);
   if(p.h[i]<4)p.h[i]=0;
  }
 }
 // Round the cutter imprint across its boundary. Smoothing the removal
 // fraction keeps thin rims from sticking out as long axial spikes.
 const n=p.n,delta=new Float32Array(n*n),next=new Float32Array(n*n);
 for(const i of p.indices)if(before[i])delta[i]=1-p.h[i]/before[i];
 const offsets=[-1,1,-n,n,n-1,1-n,n+1,-n-1];
 for(let k=0;k<4;k++){
  for(const i of p.indices){
   if(!before[i])continue;
   let sum=0,w=0;
   for(const offset of offsets){
    const j=i+offset;
    if(before[j]){sum+=delta[j];w++}
   }
   next[i]=w?.2*delta[i]+.8*sum/w:delta[i];
  }
  delta.set(next);
 }
 for(const i of p.indices){
  if(!before[i]||delta[i]<.003)continue;
  p.h[i]=before[i]*(1-clamp(delta[i]));
  if(p.h[i]<5)p.h[i]=0;
 }
}
// A torn core leaves the original outer rim in place, with two unequal
// remaining portions. A later grip can only take the contacted portion.
function tearCore(p){
 const sheet=p.kind==='flake';
 for(const i of p.indices){
  const b=p.table[i];
  const x=sheet?(b.u-.50)*1.93:b.u,y=sheet?(b.v-.45)*2.28:b.v;
  const angle=Math.atan2(y,x);
  const edge=(sheet?.445:.37)+.042*sin(5*angle+p.phase)+.023*cos(13*angle)+.017*b.grain;
  if(hypot(x,y)<edge)p.h[i]=0;
 }
 p.torn=true;p.fragments=2;
}
function remnant(p,a){
 const i=nearest(p,a.hit);
 if(i<0)return;
 const side=b=>b.u+.063*sin(b.v*8+p.phase)>(p.kind==='flake'?.5:0);
 const selected=side(p.table[i]);
 for(const j of p.indices)if(side(p.table[j])===selected)p.h[j]=0;
 if(p.torn)p.fragments--;
}
function extract(a,cam){
 const {p}=a,film=p.kind==='flake';
 const old=p.h.slice(),mass=p.mass;
 const intact=a.job==='pull'&&!a.snap&&p.ready&&p.strokes===p.steps&&!p.broken;
 if(intact)p.h.fill(0);
 else if(a.snap)tearCore(p);
 else if(a.job==='cleanup'&&(p.torn||p.loose>=.999||film))remnant(p,a);
 else{
  fracture(p,a,cam);sweepLoose(p);
  if(!p.indices.some(i=>old[i]!==p.h[i])){
   const j=nearest(p,a.hit);
   if(j>=0){
    const hit=point(p,j);
    for(const i of p.indices)if(p.h[i]&&point(p,i).distanceToSquared(hit)<17*17)p.h[i]=max(0,p.h[i]-29);
   }
  }
 }
 p.mass=p.h.reduce((s,h)=>s+h,0);
 if(p.mass<p.start*.042){p.mass=0;p.h.fill(0)}
 p.remaining=p.mass/p.start;p.gone=p.mass===0;
 const taken=body(p,old,p.h);
 if(!intact){
  p.broken=true;p.ready=false;
  // A failed extraction falls back, keeping loosened seams but losing the pull.
  p.out=0;p.strokes=0;
  p.loose=p.torn?1:clamp((1-p.remaining)/.54);
 }
 discard(p.mesh);p.mesh=p.gone?null:body(p);
 const forced=!!a.snap;
 return {mesh:taken,kind:p.kind,whole:p.gone,intact:intact&&film,perfect:intact&&!film,
  ratio:(mass-p.mass)/p.start,forced,bonus:forced?-9:intact?(film?4:9):p.gone?2:1};
}
function stream(q,dt,cam,tip,tool,blocked,pro=false){
 if(q.gone)return false;
 if(!q.flight){
  if(!tip||blocked)return false;
  const s=projectPoint(q.pos,cam),d=hypot(tip.x-s.x,tip.y-s.y);
  if(d>(tool===2?(pro?93:61):tool===0?28:15))return false;
  q.flight={t:0,src:q.pos.clone(),x:tip.x,y:tip.y,s,tool,d};
 }
 const f=q.flight;
 f.t+=dt*(pro?1.4:1)/(.18+f.d*.0032);
 if(tip&&tool===f.tool){f.x=tip.x;f.y=tip.y}
 const u=clamp(f.t),l=u*u*(3-2*u),delta=f.tool===2?Math.sin(u*Math.PI)*.34:0;
 const x=f.s.x+(f.x-f.s.x)*l+(f.y-f.s.y)*delta;
 const y=f.s.y+(f.y-f.s.y)*l-(f.x-f.s.x)*delta;
 const z=-f.src.clone().applyMatrix4(cam.matrixWorldInverse).z;
 q.pos.copy(atScreen(cam,x,y,z-(z-105)*l));
 q.mesh.position.copy(q.pos);q.mesh.rotation.z+=dt*8;
 q.mesh.scale.setScalar(max(.03,1-.99*l*l*l));
 if(f.t>=1){q.gone=true;q.mesh.visible=false;return true}
 return false;
}

return {beginGrip,extract,motion,pick,relaxed,screen,stream};
})();
const __earModule36=(()=>{
const T=__earModule0;
const {axis,limit:clamp,easing}=__earModule1;
const {CANAL}=__earModule13;
const {screen}=__earModule5;

const {hypot,sin,cos,abs,max,min,PI,atan2}=Math;
const tau=2*PI,bins=256;
// Project the actual near rim. Both the shadow and picking use this same
// silhouette, including irregular folds and the pre-existing natural gap.
function outline(f){
 if(f.outline)return f.outline;
 const cam=f.cam,slots=Array(bins).fill(null),v=new T.Vector3();
 const origin=screen(axis(CANAL,(f.depth||0)+(f.mode==='ring'?206:155)),cam),pr=new T.Vector3();
 for(const p of f.list){
  if(p.gone||p.broken)continue;
  const m=p.mesh,ids=m.userData.cells,attr=m.geometry.attributes.position;
  for(let j=0;j<attr.count;j++){
   const index=ids[j%ids.length],b=p.table[index];
   if(p.kind==='plug'?b.r<.57:b.v>.57)continue;
   v.fromBufferAttribute(attr,j).add(m.position);
   pr.copy(v).project(cam);
   const x=pr.x*200-origin.x,y=-pr.y*200-origin.y;
   const k=Math.round(atan2(y,x)*bins/tau+bins)%bins;
   const radius=hypot(x,y);
   if(!radius||slots[k]&&radius<=slots[k].radius)continue;
   slots[k]={x:x+origin.x,y:y+origin.y,p,index,bond:b.seat,wall:b.wall!==false,radius,hit:v.clone(),nx:x/radius,ny:y/radius,k};
  }
 }
 const samples=slots.filter(q=>q&&q.wall);
 return f.outline={samples,slots};
}
function seamHit(f,pos,tool){
 let best,limit=f.mode==='ring'?(tool===0?26:15):(tool===0?32:25);
 if(f.boost?.[tool])limit+=tool===0?10:4;
 for(const h of outline(f).samples){
  const d=hypot(h.x-pos.x,h.y-pos.y);
  if(d<limit){limit=d;best=h}
 }
 return best;
}
function alongPath(h,a,b,reach){
 const x=b.x-a.x,y=b.y-a.y,u=h.x-a.x,v=h.y-a.y;
 const t=clamp((u*x+v*y)/(x*x+y*y||1));
 return (u-x*t)**2+(v-y*t)**2<reach*reach;
}
// Render narrow occlusion and reflected light along the actual contact,
// without buttons, periodic markers, target arrows or a completion ring.
function seams(g,f,time,lite){
 if(f.mode==='mix'||f.flight||f.action?.pan||!f.world.targets.length)return;
 const a=f.action,film=f.mode==='ring',outlineNow=outline(f);
 const load=f.recoil?f.recoil.strain*(1-easing(f.recoil.t/.34)):
  a&&a.p&&!a.taken&&(a.job==='locked'||a.local)&&a.len>3?clamp(a.length*.9):0;
 const t=lite?0:time;
 const slots=outlineNow.slots;
 g.save();g.translate(200,200);
 g.lineCap='round';g.lineJoin='round';
 // Build continuous paths, taper broken ends, and skip the open side.
 const paths=[[],[]];
 const tool=f.handle,dx=tool?cos(tool.angle):0,dy=tool?sin(tool.angle):0;
 // Occlude the seam under the instrument instead of tracing a line
 // through its polished shank when the tool crosses the rim.
 function hidden(q){
  if(!tool)return false;
  const x=q.x-tool.x,y=q.y-tool.y,along=x*dx+y*dy,side=abs(x*dy-y*dx);
  if(along< -5)return false;
  if(tool.tool===1)return side<min(53,(a?.p?6:17)+max(0,along)*.31);
  return side<min(42,14+max(0,along-36)*.32);
 }
 let prev=null,path;
 for(let j=0;j<=bins;j++){
  const q=slots[j%bins];
  if(!q)continue;
  if(!q.wall||q.p.broken||q.p.gone||hidden(q)){prev=null;continue}
  const free=q.bond.released&&(!film||q.p.table[q.index].free>.23);
  if(!prev||prev.free!==free||j-prev.j>3||hypot(q.x-prev.x,q.y-prev.y)>10){
   path=[];paths[+free].push(path);
  }
  path.push(q);prev={...q,j,free};
 }
 function edge(line,d,w,color,wobble=0){
  if(line.length<2)return;
  g.beginPath();
  for(const q of line){
   const b=d+.28*sin(q.k*.62)+wobble*sin(t*28+q.k*.18);
   g.lineTo(q.x+q.nx*b,q.y+q.ny*b);
  }
  g.strokeStyle=color;g.lineWidth=w;g.stroke();
 }
 for(const line of paths[0]){
  // A flush translucent meniscus stretches only where the wall still holds.
  edge(line,.42,film?3.1:3.6,film?'#7736336b':'#4f1f3270');
  edge(line,.04,1.22,film?'#833b32a3':'#461c32ae');
  edge(line,.5,.88,film?'#fff2c341':'#e79d6955');
  if(load){
   g.globalAlpha=.84*load;
   edge(line,1+1.35*load,1.1,'#ffe5b4db',.4*load);
   for(const q of line){
    const r=.51+.3*sin(q.k*.67)+.17*cos(q.k*.35);
    if(r<.49)continue;
    const len=load*(2.3+4*r);
    g.beginPath();
    g.moveTo(q.x-q.nx,q.y-q.ny);
    g.quadraticCurveTo(q.x+.48*len*q.nx+q.ny*.7,q.y+.48*len*q.ny-q.nx*.7,
     q.x+q.nx*len,q.y+q.ny*len);
    g.strokeStyle=film?'#fff4ccbb':'#ffd4aa9e';g.lineWidth=.7*r;g.stroke();
   }
   g.globalAlpha=1;
  }
 }
 if(!a||a.job!=='pull')for(const line of paths[1]){
  if(film){
   edge(line,2.1,5.3,'#59273b1c');
   edge(line,1.1,2.3,'#66364552');
   edge(line,-.74,1.18,'#fff9e0bf');
  }else{
   edge(line,1.2,3.7,'#48172535');
   edge(line,.52,1.85,'#3113269c');
   edge(line,-1.15,1.12,'#ffdaa282');
  }
 }
 if(a&&!a.taken&&a.p&&(a.job==='locked'||a.job==='pull')){
  // Fine creases emanate from the jaw under excess stress. They fade
  // on release, as distinct from a through-tear which changes the mesh.
  const risk=clamp((max(a.force,a.length/(a.job==='locked'?1.25:2.1))-.66)*2.7);
  const x=a.jaw?.x??a.x,y=a.jaw?.y??a.y;
  if(risk>0){
   g.translate(x,y);g.rotate(atan2(a.ny,a.nx));
   g.globalAlpha=risk*.83;
   for(const side of [1,-1]){
    g.beginPath();g.moveTo(0,side*2);
    g.lineTo(-1,side*(3+3*risk));g.lineTo(1.6,side*(4+4*risk));
    g.lineTo(-3,side*(6+(film?6:12)*risk));
    g.strokeStyle='#461c29';g.lineWidth=1.6;g.stroke();
    g.strokeStyle='#ffe6b790';g.lineWidth=.5;g.stroke();
   }
  }
 }
 g.restore();
}

return {alongPath,outline,seamHit,seams};
})();
const __earModule37=(()=>{
const {limit:clamp,easing,atScreen}=__earModule1;
const {point,discard,attached}=__earModule13;
const {body}=__earModule34;
const {screen,pick}=__earModule5;
const {outline,seamHit,alongPath}=__earModule36;
const {min,max,abs,hypot,exp,PI}=Math;
const tau=PI*2;
const dist=(a,b)=>hypot(a.x-b.x,a.y-b.y);
const dot=(a,x,y)=>a.nx*x+a.ny*y;
function anchor(p,cam,index){
 const hit=point(p,index);
 return {...screen(hit,cam),index,p,hit};
}
function middle(p,cam){
 const m=anchor(p,cam,p.middle);
 const length=hypot(m.x,m.y)||1;
 const sheet=p.kind==='flake';
 // The pull is into the clear lumen for a thin sheet, towards the operator
 // (down the screen) for a plug. Its direction is fixed on each new grip.
 return {...m,nx:sheet?-m.x/length:0,ny:sheet?-m.y/length:1};
}
function gripAt(f,pos,tool){
 if(tool===2)return;
 const at=seamHit(f,pos,tool);
 // A freed film can be grasped anywhere. Spooning the contour of a
 // released plug is harmless, even if the player traces a second lap.
 if(at&&!(at.p.kind==='flake'&&at.p.ready&&tool===1))return {...at,seam:true};
 const h=pick(f.world,pos.x,pos.y,10);
 if(h)return h;
 if(at)return at;
}
function startEdge(a,f){
 a.job='edge';a.bond=a.bond||a.p.table[a.index].seat;
 a.handles=outline(f).samples;a.path=a.from;
 a.distance=(a.tool===0?12:15)*(a.p.kind==='flake'?.79:1);
}
function prepare(a,f){
 const p=a.p,m=middle(p,f.cam),film=p.kind==='flake';
 if(p.broken){a.job='cleanup';a.distance=film?29:37;return}
 const center=dist(m,a),cell=p.table[a.index];
 const onRim=film?(a.tool===0||cell.v<.195):cell.r>.65&&cell.wall;
 if(a.seam||onRim&&(!film||!p.ready||a.tool===0)){
  startEdge(a,f);return;
 }
 if(a.tool===0){
  a.job=film||cell.r>.59?'off':'scoop';a.distance=44;return;
 }
 if(!film&&center>(a.pro?73:58)){a.job='off';return}
 a.job=p.ready?'pull':'locked';
 a.sleeve=film&&f.readyWhole;
 a.local=film&&p.ready&&!a.sleeve&&f.list.every(q=>!q.broken&&!q.gone);
 if(film){
  const len=hypot(a.x,a.y)||1;
  a.nx=-a.x/len;a.ny=-a.y/len;
  a.balance=.1;
  if(a.local){a.handles=outline(f).samples;a.path=a.from}
 }else{
  a.nx=m.nx;a.ny=m.ny;a.balance=clamp(dist(m,a.from)/60);
 }
 a.resistance=a.job==='locked'?(film?1:.36+.64*(1-p.loose)):a.local?.33:0;
 a.distance=(film?(a.sleeve?40:33):43)*(a.spray?.8:1);
 a.trail=[{t:0,x:0,y:0}];a.elapsed=0;a.length=0;
 a.force=0;a.risk=0;a.valid=false;a.reason=p.ready?'slow':'locked';
 a.prevRate=0;a.high=0;a.reverse=0;a.skew=0;
}
function edgeStroke(a,pos){
 const film=a.p.kind==='flake',reach=(film?(a.tool===0?24:19):(a.tool===0?29:23))+(a.pro&&a.tool===0?12:0);
 if(a.travel<a.distance*(a.precision||1))return [];
 const changed=new Set();
 function free(p,b,index){
  if(!b||b.released||p.gone||p.broken)return;
  if(film)b.origin=p.table[index].u;
  b.released=true;changed.add(p);
 }
 if(!a.started){
  a.started=true;
  free(a.p,a.bond,a.index);
 }
 for(const h of a.handles){
  if(h.bond.released)continue;
  if(alongPath(h,a.path,pos,reach/(a.precision||1)))free(h.p,h.bond,h.index);
 }
 a.path=pos;
 for(const p of changed){
  p.freed=p.bonds.filter(b=>b.released).length;
  p.ready=p.freed===p.bonds.length;
  if(!film)for(const b of p.table){
   for(const k of p.bonds){
    if(!k.released)continue;
    const delta=b.angle<k.lo?k.lo-b.angle:b.angle>k.hi?b.angle-k.hi:0;
    b.free=max(b.free,1-easing(delta/.19));
   }
  }
  p.contact=attached(p);p.loose=1-p.contact;
 }
 return [...changed];
}
function rebuild(p,animate=false){
 const old=p.mesh;
 p.lift=0;p.mesh=body(p);
 if(animate){
  const pos=p.mesh.geometry.attributes.position,prev=old.geometry.attributes.position;
  const from=prev.array.slice(),end=pos.array.slice(),s=old.position.clone().sub(p.mesh.position);
  for(let i=0;i<from.length;i+=3){from[i]+=s.x;from[i+1]+=s.y;from[i+2]+=s.z}
  p.curl={from,end,t:0};pos.array.set(from);pos.needsUpdate=true;
 }
 discard(old);
}
function curl(p,dt){
 if(!p.curl)return;
 const {from,end}=p.curl,attr=p.mesh.geometry.attributes.position;
 const t=clamp((p.curl.t+=dt)/.22);
 const u=easing(t)+.105*Math.sin(t*PI*1.6)*Math.sin(t*PI);
 for(let i=0;i<end.length;i++)attr.array[i]=from[i]+u*(end[i]-from[i]);
 attr.needsUpdate=true;
 if(t>=1){p.curl=null;p.mesh.userData.fixed=true;return true}
}
// Evaluate a short history in lens units per second. Coalesced events
// and tiny hand tremors should not turn a slow pull into a sudden jerk.
function traction(a,dt){
 const x=a.dx,y=a.dy,film=a.p.kind==='flake';
 const along=dot(a,x,y),side=abs(a.ny*x-a.nx*y);
 const last=a.trail.at(-1);
 const step=hypot(x-last.x,y-last.y);
 if(step<.001)return;
 a.elapsed+=dt;
 a.trail.push({t:a.elapsed,x,y});
 while(a.trail.length>2&&a.trail[1].t<a.elapsed-.12)a.trail.shift();
 const start=a.trail[0],span=a.elapsed-start.t;
 const rate=hypot(x-start.x,y-start.y)/max(.052,span);
 const pace=rate/(film?365:420);
 const spike=max(0,rate-a.prevRate-98)/(film?430:490);
 a.prevRate+=(rate-a.prevRate)*(1-exp(-dt*17));
 a.high=max(a.high,along);a.reverse=max(a.reverse,a.high-along);
 a.length=along/a.distance;
 const cross=side/a.distance;
 const uneven=clamp((a.travel-hypot(x,y)-6)/(a.distance*.8))*.18;
 a.staticForce=.11*a.balance+max(0,a.length)*.29+cross*.29+uneven;
 const force=a.staticForce+(pace*.72+spike*.21)*(a.pro?.72:a.spray?.83:a.fragile?1.16:1)*(a.precision||1)+
  a.resistance*(.46*clamp(a.length*1.8)+.29*max(0,a.length));
 a.force=force;
 const high=force>1?max(0,force-1):0;
 a.risk=max(0,a.risk+high*step-(high?0:.27*step));
 // Overtravel, a sufficiently large impulse, or loading against closed
 // attachments tears out a real core. Time spent holding still adds no load.
 a.snap=(a.len>=a.distance*.52&&(a.risk>4.8||force>1.56))||
  a.length>2.16||(a.job==='locked'&&a.length>1.65-.38*a.resistance);
 a.skew=max(a.skew,side-max(0,along)*(film?.6:.48));
 const tolerance=a.pro?19:12/(a.precision||1);
 const even=a.skew<tolerance&&a.reverse<tolerance&&a.travel<=max(0,along)*1.45+7;
 const centered=side<=max(11,along*(film?.61:.53))+(a.pro?9:0)&&even;
 const duration=film&&!a.sleeve?.165:.205;
 const paced=a.elapsed>=duration&&along/a.elapsed<=(a.pro?307:245);
 const zone=a.job==='pull'&&centered&&a.length>=1&&a.length<=1.84&&!a.snap;
 // A slightly brisk stroke can be steadied inside the release band.
 // A jerk, crooked stroke or overextension cannot be rescued by waiting.
 a.valid=zone&&force<.95&&paced;
 const steady=zone&&!a.valid&&a.elapsed>=duration*.7&&along/a.elapsed<=320&&force<1.12;
 a.reason=a.job==='locked'?'locked':!centered?'angle':a.valid?'release':steady?'steady':
  a.length>1.84||force>=.95?'strain':a.length>=1&&!paced?'pace':'slow';
 a.rest=0;
 a.work=clamp(a.length);
}
function settle(a,dt){
 if(a.reason!=='steady')return;
 a.rest+=dt;
 a.force=a.staticForce+(a.force-a.staticForce)*exp(-dt*12);
 if(a.rest>=.13&&a.force<.95){
  a.valid=true;a.reason='release';
 }
}
function flex(a,cam){
 if(a.job==='edge'&&a.started)return a.at;
 const p=a.p,pull=a.job==='pull',edge=a.job==='edge',film=p.kind==='flake';
 const held=a.job==='locked';
 const k=pull?(a.local?.32:.51):held?.22-.17*a.resistance:edge?(film?.28:.075):.09;
 const slip=held?clamp(a.len/26)*.64*Math.sin(a.age*31):0;
 const x=a.x+clamp(a.dx,-75,75)*k+slip,y=a.y+clamp(a.dy,-75,75)*k;
 const delta=atScreen(cam,x,y,a.depth-a.work*(pull?10:edge?1.2:2)).sub(a.hit);
 const attr=p.mesh.geometry.attributes.position,raw=attr.array;
 for(let j=0;j<attr.count;j++){
  const ids=p.mesh.userData.cells;
  const stiffness=film&&!p.broken?p.table[ids[j%ids.length]].compliance:1;
  const weight=(pull?.79+.21*a.weight[j]:a.weight[j])*stiffness;
  raw[3*j]=a.source[3*j]+delta.x*weight;
  raw[3*j+1]=a.source[3*j+1]+delta.y*weight;
  raw[3*j+2]=a.source[3*j+2]+delta.z*weight;
 }
 attr.needsUpdate=true;p.lift=a.work*(pull?20:3);
 return a.jaw={x,y};
}

return {curl,edgeStroke,flex,gripAt,middle,prepare,rebuild,settle,traction};
})();
const __earModule38=(()=>{
const {easing,limit:clamp}=__earModule1;

// The drive starts at the point contacted by the player. Each vertex
// responds in order along the lip, with a small delay at the hinge.
function drive(bond,u,v){
 if(!bond.released)return 0;
 if(bond.age>=.30)return 1;
 const t=clamp((bond.age-.104*Math.abs(bond.origin-u)-.035*v)/.17);
 return easing(t)+.085*Math.sin(t*Math.PI)*easing(t/.54);
}
function rollLips(list,dt){
 let moving=false;
 for(const p of list){
  const root=p.bonds[0];
  if(!root.released||p.gone||p.broken)continue;
  root.age=Math.min(.3,root.age+dt);
  if(root.age<.3)moving=true;
 }
 for(const p of list){
  if(p.gone||p.broken)continue;
  const m=p.mesh,{cells,baseRGB,baseLight,initialLift}=m.userData;
  const attr=m.geometry.attributes.position,col=m.geometry.attributes.color;
  const raw=attr.array,rgb=m.geometry.userData.rgb,light=col.array;
  let changed=false;
  for(let j=0;j<cells.length;j++){
   const b=p.table[cells[j]];
   if(!b.curl)continue;
   const own=drive(b.seat,b.u,b.v);
   // Each side evaluates the same hinge at the boundary. Independent
   // sweeps, opposite directions and the join across 0° all stay closed.
   const other=b.u<.5?1:0;
   const hinge=(drive(b.seat,1-other,b.v)+drive(b.near,other,b.v))*.5;
   const next=hinge+(own-hinge)*b.compliance;
   const delta=next-b.free;
   if(delta===0)continue;
   b.free=next;changed=true;
   const highlight=(next-initialLift[j])*b.curl*(.105+.075*b.lip);
   for(let k=j;k<attr.count;k+=cells.length){
    const n=k*3;
    raw[n]+=delta*b.rise.x;raw[n+1]+=delta*b.rise.y;raw[n+2]+=delta*b.rise.z;
    for(let c=n;c<n+3;c++){
     rgb[c]=baseRGB[c]+(255-baseRGB[c])*highlight;
     light[c]=clamp(baseLight[c]+(1-baseLight[c])*highlight);
    }
   }
  }
  if(changed){attr.needsUpdate=col.needsUpdate=true;p.lift=0}
  m.userData.fixed=!moving;
 }
 return moving;
}

return {rollLips};
})();
const __earModule39=(()=>{
const T=__earModule0;
const {axis,atScreen,easing,limit:clamp}=__earModule1;
const {coloredMesh}=__earModule2;
const {CANAL,discard}=__earModule13;
const {screen}=__earModule5;
const {min,max,cos,sin,PI}=Math;

// One jaw loads all of the released sleeve. Vertices at the same angle
// move together across strip boundaries, with the far side following last.
function holdSleeve(a,list){
 const angle=a.p.table[a.index].a;
 a.rig=list.map(p=>{
  const m=p.mesh,attr=m.geometry.attributes.position,base=attr.array.slice();
  const delta=new Float32Array(base.length),lag=new Float32Array(attr.count);
  const ids=m.userData.cells,centres=new Map();
  m.userData.fixed=false;
  for(let j=0;j<attr.count;j++){
   const b=p.table[ids[j%ids.length]],w=.5+.5*cos(b.a-angle);
   const s=Math.round(b.s);
   if(!centres.has(s))centres.set(s,axis(CANAL,s));
   const origin=centres.get(s),t=3*j;
   const k=.095+.27*w**3;
   delta[t]=(origin.x-m.position.x-base[t])*k;
   delta[t+1]=(origin.y-m.position.y-base[t+1])*k;
   delta[t+2]=10+16*w+4*b.v;
   lag[j]=.29*(1-w);
  }
  return {p,base,delta,lag,attr};
 });
}
function bendSleeve(a,cam,reset=false){
 const u=reset?0:clamp(a.length/1.57);
 for(const {p,base,delta,lag,attr} of a.rig){
  const v=attr.array;
  if(reset){v.set(base);p.mesh.userData.fixed=true;p.lift=0}
  else{
   for(let j=0;j<attr.count;j++){
    const t=3*j,d=easing((u-lag[j])/(1-lag[j]));
    v[t]=base[t]+d*delta[t];v[t+1]=base[t+1]+d*delta[t+1];v[t+2]=base[t+2]+d*delta[t+2];
   }
   p.lift=24*u;
  }
  attr.needsUpdate=true;
 }
 const j=a.p.mesh.userData.cells.indexOf(a.index);
 if(j<0)return a.at;
 const vertex=new T.Vector3().fromBufferAttribute(a.p.mesh.geometry.attributes.position,j);
 return a.jaw=screen(vertex.add(a.p.mesh.position),cam);
}
function takeSleeve(a,list,cam){
 bendSleeve(a,cam);
 const xyz=[],colors=[],faces=[],edges=[],delay=[],center=axis(CANAL,202+(list[0].s-221));
 let jaw=0;
 const angle=a.p.table[a.index].a;
 for(const p of list){
  const m=p.mesh,geo=m.geometry,attr=geo.attributes.position;
  const ids=m.userData.cells,offset=xyz.length/3,pos=m.position.clone().sub(center);
  const seams=[[],[]];
  for(let j=0;j<attr.count;j++){
   const b=p.table[ids[j%ids.length]];
   xyz.push(attr.getX(j)+pos.x,attr.getY(j)+pos.y,attr.getZ(j)+pos.z);
   const h=j*3,rgb=geo.userData.rgb;
   colors.push(rgb[h],rgb[h+1],rgb[h+2]);
   delay.push(.5-.5*cos(b.a-angle));
   if(j>=ids.length)continue;
   if(a.p===p&&ids[j]===a.index)jaw=offset+j;
   const y=Math.floor(ids[j]/p.n),x=ids[j]%p.n;
   if(x===1||x===p.n-2)seams[+(x!==1)][y]=offset+j;
  }
  for(const i of geo.index.array)faces.push(i+offset);
  edges.push(seams);
 }
 // Stitch the matching depth rows on neighbouring overlapping lips.
 for(let i=0;i<edges.length;i++){
  const left=edges[i][1],right=edges[(i+1)%edges.length][0];
  for(let r=1;r<left.length-1;r++)faces.push(left[r],left[r+1],right[r],right[r],left[r+1],right[r+1]);
 }
 const mesh=coloredMesh(xyz,faces,colors);mesh.position.copy(center);
 mesh.geometry.computeBoundingSphere();
 for(const p of list){
  p.h.fill(0);p.mass=p.remaining=0;p.gone=true;p.lift=0;
  discard(p.mesh);p.mesh=null;
 }
 return {mesh,kind:'flake',sleeve:true,whole:true,intact:true,perfect:true,
  ratio:1,forced:false,bonus:14,count:list.length,delay,jaw,rest:Float32Array.from(xyz),origin:center};
}
function flySleeve(b,cam,lite){
 const m=b.mesh,attr=m.geometry.attributes.position,v=attr.array;
 const t=b.age,peel=easing(t/.39),turn=easing((t-.22)/.52),tray=easing((t-.88)/.59);
 if(lite&&t>.24||tray>=1){v.set(b.rest);attr.needsUpdate=true;return null}
 if(!lite){
  // A wave travels from the jaw around both sides of the sleeve.
  // Fold the long rear edge forward while the whole ring rolls free.
  for(let j=0;j<attr.count;j++){
   const h=j*3,lead=easing((t-.19*b.delay[j])/.29),bend=sin(lead*PI);
   const x=b.rest[h],y=b.rest[h+1],z=b.rest[h+2];
   v[h]=x*(1-.13*bend);v[h+1]=y*(1-.12*bend);
   v[h+2]=z*(1-.32*lead)+17*bend;
  }
  attr.needsUpdate=true;
  const d=201-79*peel-28*tray;
  const pos=atScreen(cam,7*turn+270*tray,-4*turn+80*tray-55*sin(PI*tray),d);
  m.position.copy(b.origin).lerp(pos,peel);
  m.scale.setScalar((1-.38*peel)*(1-.20*turn-.37*tray));
  m.rotation.set(.32*turn+.28*tray,-.28*turn+.19*tray,.32*turn+.24*tray);
 }
 const tip=new T.Vector3().fromBufferAttribute(attr,b.jaw).applyQuaternion(m.quaternion);
 return screen(tip.multiplyScalar(m.scale.x).add(m.position),cam);
}

return {bendSleeve,flySleeve,holdSleeve,takeSleeve};
})();
const __earModule40=(()=>{
const {prepareRelief,startRelief,moveRelief,tickRelief,releaseRelief}=__earModule7;
const {moveCamera,atScreen,limit:clamp,easing}=__earModule1;
const {layout,discard,CANAL,shadows}=__earModule13;
const {body,pebble}=__earModule34;
const {pick,beginGrip,motion,relaxed,extract,stream,screen}=__earModule35;
const {prepare,traction,settle,flex,gripAt,rebuild,edgeStroke,curl}=__earModule37;
const {pillow,beginWax,carve,finishBite,updateWax}=__earModule6;
const {rollLips}=__earModule38;
const {holdSleeve,bendSleeve,takeSleeve,flySleeve}=__earModule39;
const {max,min,hypot,abs,sin,PI,exp}=Math;
const ids=[1,0,2];
const stars=(done,comfort,whole)=>Number(done)*(1+Number(comfort>=90)+Number(whole>=2));
class Visit{
 constructor(world,round,notify,lite=false,mode='ring',opts={}){
  this.opts=opts;this.depth=opts.depth||0;this.shift={x:0,y:0};this.clock=0;this.boost=[false,false,false];
  this.world=world;this.cam=world.camera;this.round=round;this.notify=notify;this.lite=lite;
  this.comfort=76;this.intact=0;this.collected=0;this.specks=0;this.version=0;
  this.tool=0;this.flight=null;this.action=null;this.view={x:0,y:0,z:0};this.zoom=0;
  this.mode=mode;this.savedCore=0;this.perfect=false;
  const {list,grains}=layout(round,mode,opts);this.list=list;this.grains=grains;
  this.focus=list[0];this.breaks=0;this.ringWhole=false;this.curling=false;this.announced=false;
  this.total=list.reduce((sum,p)=>sum+p.worth,grains.length?12:0);
  for(const p of list){p.mesh=mode==='mix'?pillow(p):body(p);this.mount(p)}
  for(const q of grains){q.mesh=pebble(q);world.scene.add(q.mesh);q.mesh.userData.fixed=true}
  this.stash=opts.brittle?Math.min(grains.length,Math.ceil(grains.length*.65)):0;
  if(opts.brittle)for(const q of grains.slice(-this.stash)){q.held=true;q.mesh.visible=false}
  this.shadowList=mode==='mix'?list:shadows(list);
  if(opts.special)prepareRelief(this);
  this.activate();
 }
 activate(){
  const w=this.world;
  w.pieces=this.shadowList;w.tunnel.contact(w.pieces);this.refresh();this.camera();
 }
 dim(k){
  for(const p of [...this.list,...this.grains]){
   if(!p.mesh)continue;
   p.mesh.userData.dim=k;p.mesh.material.color.setScalar(k**2.13);
  }
  this.world.revision++;
 }
 mount(p){p.mesh.userData.fixed=!p.curl;p.mesh.userData.body=p;this.world.scene.add(p.mesh)}
 refresh(){
  this.outline=null;
  this.world.targets=this.list.filter(p=>!p.gone).map(p=>p.mesh);
  this.world.dirtyLight=true;this.version++;
  this.world.scene.updateMatrixWorld(true);
 }
 camera(){
  this.outline=null;
  const {x,y,z}=this.view;
  moveCamera(this.cam,CANAL,this.depth+z,x,y,0,this.shift.x,this.shift.y);
  this.version++;this.world.depth=this.depth+z;this.world.dirtyLight=true;
 }
 get fraction(){
  const left=this.list.reduce((n,p)=>n+p.worth*p.remaining,0)+(this.grains.length?12*(1-this.specks/this.grains.length):0);
  return clamp(1-left/this.total);
 }
 get clean(){return !this.world.targets.length&&this.specks===this.grains.length}
 get score(){return stars(this.clean,this.comfort,this.mode==='ring'?(this.intact===this.list.length?2:0):this.perfect?2:0)}
 get readyWhole(){
  return this.mode!=='mix'&&this.list.every(p=>p.ready&&!p.broken&&!p.gone);
 }
 get busy(){return this.motes?.length||this.cascade||this.recoil||this.curling||this.flight||this.action||this.particles||this.stabilize}
 press(pos,tool){
  this.resolve();this.tool=tool;
  if(this.curling)this.animateEdges(1);
  if(this.recoil)this.springBack(1);
  const {x,y}=pos,hit=this.mode==='mix'?(tool===2?null:pick(this.world,x,y,tool===0?(this.boost[0]?16:12):this.boost[1]?18:10)):gripAt(this,pos,tool);
  const near=this.grains.some(q=>{
   if(q.gone||q.held||q.fall!==undefined)return false;
   const c=screen(q.pos,this.cam);return hypot(c.x-x,c.y-y)<(tool===0?24:15);
  });
  const a=this.action={x,y,tool,age:0,at:pos,dist:0,look:{...this.view},pro:this.boost[tool],fragile:this.opts.fragile,spray:this.spray};
  a.precision=this.opts.precision||1;
  if(this.opts.special){startRelief(this,a,hit);return}
  if(this.mode==='mix'){
   if(!hit&&!near&&tool===0&&hypot(x,y)<49){a.pan=true;return}
   beginWax(this,a,hit);return;
  }
  if(tool===2){a.vac=true;return}
  if(hit){
   this.focus=hit.p;
   Object.assign(a,beginGrip(hit,tool,this.cam));
   // Snap the jaw to the ridge, but measure travel from the user's finger.
   a.from={x,y};prepare(a,this);
   if(a.sleeve)holdSleeve(a,this.list);
   hit.p.mesh.userData.fixed=false;this.world.revision++;
   this.notify('touch',a);
  }else if(near)a.sweep=true;
  else a.pan=true;
 }
 move(pos,dt){
  const a=this.action;if(!a)return;
  a.at=pos;
  if(a.pan){
   this.view.x=clamp(a.look.x+(pos.x-a.x)/118,-.82,.82);
   this.view.y=clamp(a.look.y+(pos.y-a.y)/126,-.68,.68);
   this.stabilize=false;this.camera();return;
  }
  if(a.job==='relief'){moveRelief(this,a,pos,dt);return}
  if(a.job==='wax'){carve(this,a,pos,dt);return}
  if(!a.p||a.taken||a.vac)return;
  motion(a,a.x+pos.x-a.from.x,a.y+pos.y-a.from.y,dt);
  if(a.travel-a.dist>7){this.notify('rub',a);a.dist=a.travel}
  if(a.local&&a.job==='pull'&&a.len<30&&a.len>7&&Math.abs(a.dx*a.nx+a.dy*a.ny)<a.len*.48){
   a.job='edge';a.bond=a.p.bonds[0];a.distance=12;
  }
  if(a.job==='edge'){
   const changes=edgeStroke(a,pos);
   if(changes.length&&this.mode==='ring'){
    if(!a.rolling){relaxed(a);a.rolling=true}
    this.curling=rollLips(this.list,this.lite?1:0);
   }
   for(const p of changes){
    if(p.kind==='plug'){
     rebuild(p,!this.lite);this.mount(p);
     if(p===a.p)a.source=p.mesh.geometry.attributes.position.array.slice();
     if(p.curl)this.curling=true;
    }
    const gain=p.ready?this.change(p.kind==='flake'?1:3):0;
    this.notify('free',{x:pos.x,y:pos.y,p,gain});
   }
   if(changes.length){
    this.refresh();
    if(!this.announced&&this.readyWhole){
     this.announced=true;
     this.notify('unsealed',{mode:this.mode,tool:a.tool});
    }
   }
  }else if(a.job==='pull'||a.job==='locked'){
   traction(a,dt);
   if(!a.creak&&(a.force>.78||a.length>1.7)&&a.len>8){
    a.creak=true;this.notify('creak',a);
   }
   if(a.snap)this.lift(a);
  }else if((a.job==='scoop'||a.job==='cleanup')&&a.work>=1)this.lift(a);
 }
 animateEdges(dt){
  if(this.mode==='ring'){
   this.curling=rollLips(this.list,dt);this.outline=null;
   if(!this.curling)this.world.revision++;
   return;
  }
  this.curling=false;
  for(const p of this.list)if(p.curl){
   if(curl(p,dt)){this.outline=null;this.world.revision++}
   else this.curling=true;
  }
 }
 lift(a){
  a.taken=true;this.world.strand.visible=false;
  if(a.sleeve&&a.snap)bendSleeve(a,this.cam,true);
  const p=a.p,frag=a.sleeve&&!a.snap?takeSleeve(a,this.list,this.cam):extract(a,this.cam);
  if(frag.forced)this.breaks++;
  if(p.gone)this.focus=this.list.find(q=>!q.gone);
  if(this.opts.brittle){
   const n=p.gone?this.stash:Math.floor(this.stash*(1-p.remaining));
   for(const q of this.grains.slice(this.grains.length-n)){
    if(!q.held)continue;
    q.held=false;q.mesh.visible=true;
    if(!this.lite){
     q.fall=-q.tone*.22;q.mesh.userData.fixed=false;
     q.start=p.center.clone().lerp(q.pos,.2+q.tone*.28);
     q.mesh.position.copy(q.start);this.cascade=true;
    }
   }
  }
  if(p.mesh){p.lift=0;this.mount(p)}
  this.world.scene.add(frag.mesh);this.refresh();
  const start=screen(frag.mesh.position,this.cam);
  const offset={x:clamp(start.x-a.x,-26,26),y:clamp(start.y-a.y,-26,26)};
  this.flight={...frag,start,offset,depth:a.depth,tool:a.tool,age:0,leaving:0,
   point:{...a.at},returning:false};
  this.notify('lift',this.flight);
 }
 release(abort=false){
  const a=this.action;
  if(!a)return;
  if(a.job==='relief')releaseRelief(this,a,abort);
  if(a.job==='wax'){finishBite(this,a,abort);updateWax(this)}
  if(a.p&&!a.taken){
   const p=a.p;
   if(a.vac){p.mesh.scale.setScalar(Math.cbrt(p.remaining));p.mesh.userData.fixed=true;this.refresh()}
   else if(!abort&&a.job==='pull'&&a.valid){
    // Only a fresh, balanced stroke followed by a release advances the pull.
    // Keeping the pointer down cannot count twice.
    p.strokes++;
    if(a.sleeve||p.strokes===p.steps)this.lift(a);
    else{
     p.out=p.strokes/p.steps;rebuild(p);this.mount(p);this.refresh();
     this.notify('step',{p,gain:this.change(2),x:a.x});
    }
   }else if(!abort&&a.work>.68&&(a.job==='cleanup'||a.job==='scoop'||a.job==='soft'))this.lift(a);
   else{
    if(a.sleeve)bendSleeve(a,this.cam,true);
    if(a.job==='locked'&&!abort&&!this.lite&&a.len>6){
     // Let the attached rim visibly catch a test tug before easing back.
     this.recoil={a,t:0,offset:p.mesh.geometry.attributes.position.array.slice(),
      strain:clamp(a.length*.88)};
    }else if(!a.rolling&&!p.curl){relaxed(a);p.mesh.userData.fixed=true}
    this.refresh();
    if(!abort&&!(a.job==='edge'&&a.started))this.notify('resist',a);
   }
  }
  if(this.flight){this.flight.returning=true;this.flight.point={...a.at}}
  this.action=null;
  this.world.strand.visible=false;
  if(a.pan&&hypot(a.at.x-a.x,a.at.y-a.y)<4)this.stabilize=true;
 }
 springBack(dt){
  const r=this.recoil,{a,offset}=r,p=a.p;
  r.t+=dt;
  const attr=p.mesh.geometry.attributes.position;
  const t=clamp(r.t/.34),amount=(1-t)**2*Math.cos(t*PI*2.3);
  if(t>=1){
   relaxed(a);p.mesh.userData.fixed=true;this.world.revision++;
   this.outline=null;this.recoil=null;return;
  }
  for(let i=0;i<offset.length;i++)attr.array[i]=a.source[i]+amount*(offset[i]-a.source[i]);
  attr.needsUpdate=true;
 }
 change(delta){
  const was=this.comfort;this.comfort=clamp(was+delta,0,100);return this.comfort-was;
 }
 resolve(){
  const b=this.flight;if(!b)return;
  this.flight=null;
  this.collected++;
  if(b.sleeve){this.ringWhole=true;this.intact=b.count}
  else if(b.intact)this.intact++;
  b.gain=this.change(b.bonus);
  if(b.kind==='plug'&&b.whole){this.savedCore=b.ratio;this.perfect=b.perfect}
  this.notify('collect',b);discard(b.mesh);
  if(b.whole)this.stabilize=true;
 }
 fly(dt){
  const b=this.flight,cam=this.cam;
  b.age+=dt;
  if(b.returning)b.leaving+=dt;
  else if(this.action)b.point={...this.action.at};
  if(b.tool===2&&b.soft){
   const u=easing(b.age/.18);
   const pos={x:b.point.x,y:b.point.y};
   const d=b.depth-(b.depth-100)*u;
   b.mesh.position.copy(atScreen(cam,b.start.x+(pos.x-b.start.x)*u,b.start.y+(pos.y-b.start.y)*u,d));
   b.mesh.scale.setScalar((.27-.26*u)*d/b.depth);
   if(u>=1){
    this.resolve();
    if(this.action?.vac){
     Object.assign(this.action,{p:null,job:null,taken:false,wait:0,warn:false,lastRay:null});
    }
   }
   return pos;
  }
  if(b.sleeve){
   const tip=flySleeve(b,cam,this.lite);
   if(!tip)this.resolve();
   return tip;
  }
  if(b.perfect&&!this.lite){
   // First break the seal, then let the intact model turn in front of the
   // lens and place it on the tray.
   const snap=easing(b.age/.23),show=easing((b.age-.12)/.36);
   const k=easing(min(b.leaving,b.age-.69)/.61);
   const x=clamp(b.point.x,-74,74)*.52+33*show+246*k;
   const y=clamp(b.point.y,48,110)*.78+103*k-39*sin(PI*k);
   const pos={x:b.start.x+(x-b.start.x)*snap,y:b.start.y+(y-b.start.y)*snap};
   const d=170-55*snap-24*k,m=b.mesh;
   m.position.copy(atScreen(cam,pos.x,pos.y,d));
   m.scale.setScalar(d/176*(1+.075*sin(PI*snap)-.37*show-.32*k));
   m.rotation.set(.26*snap+.21*k,-.54*show-.32*k,.12*snap-.18*k);
   if(k>=1){this.resolve();return null}
   return pos;
  }
  const u=easing(b.age/(this.lite?.05:.19)),k=easing(b.leaving/(this.lite?.16:.53));
  const pos={
   x:b.point.x+(295-b.point.x)*k,
   y:b.point.y+(184-b.point.y)*k-28*sin(k*PI)
  };
  const x=b.start.x+(pos.x+b.offset.x-b.start.x)*u;
  const y=b.start.y+(pos.y+b.offset.y-b.start.y)*u;
  const d=max(83,b.depth-(b.depth-145)*u-46*k);
  const m=b.mesh;
  m.position.copy(atScreen(cam,x,y,d));
  // Let a shaving curl into the spoon rather than filling the view.
  const roll=clamp(1-b.ratio)*u;
  m.scale.setScalar((d/b.depth)**.92*(1-.21*roll)*(1-.28*u)*(b.soft?Math.cbrt(b.ratio)*(b.tool===2?1-.94*u:1):1));
  m.rotation.set(.22*u+.23*k,-.19*u-.3*k,.08*u+.13*k);
  if(k>=1){this.resolve();return null}
  return pos;
 }
 advance(dt,tip){
  const a=this.action;
  if(this.opts.special)tickRelief(this,dt);
  else if(this.mode==='mix'){
   if(a?.job==='wax'&&a.vac)carve(this,a,tip,dt);
   updateWax(this);
  }
  if(a)a.age+=dt;
  let pos=tip;
  if(this.curling)this.animateEdges(dt);
  if(this.recoil)this.springBack(dt);
  if(!a&&!this.flight&&this.stabilize){
   const v=this.view,t=this.lite?1:1-exp(-6*dt);
   v.x*=1-t;v.y*=1-t;v.z+=(this.zoom-v.z)*t;
   if(abs(v.x)+abs(v.y)+abs(this.zoom-v.z)<.004){
    v.x=v.y=0;v.z=this.zoom;this.stabilize=false;
   }
   this.camera();
  }
  if(a?.p&&!a.taken&&!a.vac){
   if(a.job==='pull')settle(a,dt);
   pos=a.sleeve?bendSleeve(a,this.cam):flex(a,this.cam);
   if(a.valid&&!a.felt){a.felt=true;this.notify('steady',a)}
  }
  if(a?.bite&&!a.taken&&a.bite.t){
   const b=a.bite,k=5.6*sin(PI*b.t)/max(1,hypot(b.dx,b.dy));
   pos={x:tip.x-b.dx*k,y:tip.y-b.dy*k};
  }
  if(this.flight)pos=this.fly(dt)||tip;
  if(this.cascade){
   this.cascade=false;
   for(const q of this.grains)if(q.fall!==undefined){
    q.fall+=dt;
    const k=clamp(q.fall/.55);
    q.mesh.position.lerpVectors(q.start,q.pos,k*k);
    q.mesh.rotation.z+=dt*(3+q.tone*7);
    if(k===1){delete q.fall;q.mesh.userData.fixed=true;this.world.revision++}
    else this.cascade=true;
   }
  }
  let moving=false,n=0,able=a&&(a.vac||a.sweep);
  if(able||this.particles){
   let blocked=null;
   if(a?.vac&&this.mode!=='mix'&&!a.warn&&!a.p){
    if(!a.lastRay||hypot(tip.x-a.lastRay.x,tip.y-a.lastRay.y)>1){
     a.lastRay={...tip};a.blocked=!!pick(this.world,tip.x,tip.y,0);
    }
    blocked=a.blocked;
   }
   let seen=false;
   for(const q of this.grains){
    if(q.gone||q.held||q.fall!==undefined)continue;
    if(!q.flight&&able){
     const s=screen(q.pos,this.cam);
     if(hypot(s.x-tip.x,s.y-tip.y)>(a.vac?(a.pro?94:62):a.sweep?32:18))continue;
     // Occlusion is tested once as a grain enters the stream.
     if(this.world.targets.length){
      if(q.occlusion!==this.version){
       const obstacle=pick(this.world,s.x,s.y,0);
       q.blocked=obstacle&&obstacle.hit.distanceTo(this.cam.position)+q.rad<q.pos.distanceTo(this.cam.position);
       q.occlusion=this.version;
      }
      if(q.blocked)continue;
     }
    }else if(!q.flight)continue;
    if(stream(q,dt,this.cam,able?tip:null,this.tool,false,!!a?.pro)){
     n++;this.specks++;this.version++;
    }else if(q.flight) {moving=true;seen=true}
    if(q.flight&&q.mesh.userData.fixed){q.mesh.userData.fixed=false;this.world.revision++}
   }
   if(n){this.notify('suck',{n,tip});this.world.revision++}
   if(a?.vac){
    if(n||seen||a.p)a.wait=0;
    else if(blocked&&!a.warn&&(a.wait=(a.wait||0)+dt)>1.1){
     a.warn=true;this.notify('strain',{gain:this.change(-3)});
    }else if(!blocked)a.wait=0;
   }
  }
  this.particles=moving;
  return pos;
 }
 draw(pos,hide=false){
  const w=this.world,a=this.action,b=this.flight;
  const scoop=a?.bite;
  const angle=clamp(.53-pos.y*.00135,.29,.91)+(scoop?.t||0)*.18;
  const beneath=b&&this.tool===0?{p:{group:b.mesh},flying:true}:null;
  this.handle=hide||a?.pan?null:{x:pos.x,y:pos.y,angle,tool:this.tool};
  w.setTool(ids[this.tool],pos.x,pos.y,angle,(a?.p||a?.pull||b?.tool===1)?.97:0,!hide&&!a?.pan,beneath,this.boost[this.tool]);
  const t=w.tools[ids[this.tool]+(this.boost[this.tool]?3:0)];
  t.scale.multiplyScalar((a||b?.tool!=null)?.71:.83);
  if(((a?.p||a?.pull)&&this.tool===1)||b?.tool===1)t.children[0].position.z=-36;
  w.draw();
 }
 dispose(){
  this.world.strand.visible=false;
  if(this.flight)discard(this.flight.mesh);
  for(const q of this.grains)discard(q.mesh);
  for(const p of this.list)if(p.mesh)discard(p.mesh);
 }
}

return {Visit,stars};
})();
const __earModule41=(()=>{
// Orthographic triangle scan conversion for tool thumbnails and the WebGL-less renderer.
// Both use the same Three.js scene, geometry, rig transforms, vertex colors and bounds.
const T=__earModule0;
function raster(object,s=1){
 object.updateWorldMatrix(true,true);
 const box=new T.Box3().setFromObject(object,true);
 const x=Math.floor(box.min.x*s)-2,y=Math.ceil(box.max.y*s)+2;
 const w=Math.ceil(box.max.x*s)-x+3,h=y-Math.floor(box.min.y*s)+3;
 const z=new Float32Array(w*h).fill(-1e7),rgb=new Uint8ClampedArray(w*h*4);
 object.traverse(m=>{
  if(!m.geometry||!m.geometry.userData.rgb)return;
  const geom=m.geometry,c=geom.userData.rgb,idx=geom.index.array,v=geom.attributes.position.clone();
  v.applyMatrix4(m.matrixWorld);
  for(let i=0;i<v.count;i++){v.setX(i,v.getX(i)*s-x);v.setY(i,y-v.getY(i)*s)}
  let p=v.array;
  for(let i=0;i<idx.length;i+=3){
   const a=3*idx[i],b=3*idx[i+1],d=3*idx[i+2];
   const ax=p[a],ay=p[a+1],bx=p[b],by=p[b+1],cx=p[d],cy=p[d+1];
   let den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
   if(Math.abs(den)<.0000001)continue;
   const minX=Math.floor(Math.min(ax,bx,cx)),maxX=Math.ceil(Math.max(ax,bx,cx));
   const minY=Math.floor(Math.min(ay,by,cy)),maxY=Math.ceil(Math.max(ay,by,cy));
   for(let j=minY;j<=maxY;j++)for(let k=minX;k<=maxX;k++){
    const u=((by-cy)*(k-cx)+(cx-bx)*(j-cy))/den;
    const f=((cy-ay)*(k-cx)+(ax-cx)*(j-cy))/den;
    const l=1-u-f;
    if(u<-.00001||f<-.00001||l<-.00001)continue;
    const zz=p[a+2]*u+p[b+2]*f+p[d+2]*l,o=j*w+k;
    if(zz<z[o])continue;z[o]=zz;
    for(let e=0;e<3;e++)rgb[o*4+e]=c[a+e]*u+c[b+e]*f+c[d+e]*l;
    rgb[o*4+3]=255;
   }
  }
 });
 return {w,h,x:x/s,y:-y/s,rgb,s};
}
function makeCanvas(result){
 let {w,h,rgb}=result;
 let c=document.createElement('canvas');c.width=w;c.height=h;
 c.getContext('2d').putImageData(new ImageData(rgb,w,h),0,0);return c;
}

return {makeCanvas,raster};
})();
const __earModule42=(()=>{
const {shaving}=__earModule9;
const {raster,makeCanvas}=__earModule41;
const {random}=__earModule3;
// Draw a small orthographic impression of the extracted mesh. Placement
// and size stay stable for the current visit, even when the camera moves.
class Tray{
 constructor(canvas){this.canvas=canvas;this.g=canvas.getContext('2d');this.reset()}
 reset(many=1){
  this.many=many;this.wins=0;
  this.g.clearRect(0,0,520,320);this.placed=0;
  this.rng=random(238813);
 }
 deposit(b){
  const o=b.mesh;
  o.rotation.set(.65*(this.rng()-.5),.6*(this.rng()-.5),this.rng()*1.9-.95);
  o.position.set(0,0,0);o.scale.setScalar(1);
  if(b.sleeve){o.rotation.set(.29,-.17,.21);o.scale.set(1,1,.61)}
  const image=makeCanvas(raster(o,2.2));
  const i=this.placed++,g=this.g;
  const side=b.perfect&&this.many>1;
  const size=side?Math.min(195,477/this.many):b.sleeve?278:b.perfect?264:(b.kind==='plug'?205:b.kind==='amber'?141:115)*Math.pow(b.ratio,.34);
  const k=size/Math.max(image.width,image.height);
  const x=side?260+((this.wins+++.5)/this.many-.5)*437:b.perfect?260:[164,319,239,109,369,247,165,344,399,135][i%10]+(this.rng()-.5)*40;
  const y=b.perfect?148:[122,160,224,188,110,88,219,209,181,97][i%10]+(this.rng()-.5)*31;
  g.save();g.translate(x,y);g.scale(k,k);
  g.shadowColor='#4a2a3b77';g.shadowBlur=7;g.shadowOffsetY=6;
  g.drawImage(image,-image.width/2,-image.height/2);g.restore();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   this.canvas.animate?.([{transform:'translateY(0)'},{transform:'translateY(3px)'},{transform:'translateY(0)'}],{duration:220});
 }
 wax(n,amount=.12){
  for(let i=0;i<n;i++){
   const x=85+this.rng()*350,y=84+this.rng()*158;
   const r=8+Math.min(27,55*Math.sqrt(amount));
   shaving(this.g,x,y,r,this.rng()*4-2);
  }
 }
 dust(n){
  const g=this.g;
  while(n--){
   const x=256+(this.rng()-.5)*362,y=207+this.rng()*49;
   const r=2+this.rng()*4.6;
   g.save();g.translate(x,y);g.rotate(this.rng()*3);
   g.beginPath();g.ellipse(0,0,r,.62*r,0,0,2*Math.PI);
   g.fillStyle='#d58729';g.strokeStyle='#894114';g.lineWidth=1;g.fill();g.stroke();g.restore();
  }
 }
}

return {Tray};
})();
const __earModule43=(()=>{
const {reliefHint}=__earModule7;
const {paintWax}=__earModule8;
const {shaving,scoopArt}=__earModule9;
const {lining}=__earModule10;
const {World}=__earModule12;
const {limit:clamp}=__earModule1;
const {CANAL,labels}=__earModule13;
const {twilight}=__earModule15;
const {Room,tracks}=__earModule17;
const {createHouse}=__earModule29;
const {face}=__earModule27;
const {visitScript}=__earModule23;
const {createWhisper,pending}=__earModule30;
const {regulars}=__earModule19;
const {levelFor,atlas,setup,kits,people,stock,grade,completeBand,failed}=__earModule26;
const {Care,lesson}=__earModule32;
const {Film}=__earModule33;
const {Visit}=__earModule40;
const {Tray}=__earModule42;
const {seams}=__earModule36;

const $=s=>document.querySelector(s),pad=$('#pad'),overlay=$('#details');
const buttons=Array.from(document.querySelectorAll('.tool')),g=overlay.getContext('2d');
const lite=matchMedia('(prefers-reduced-motion: reduce)').matches;
const world=new World($('#scene')),sound=new Room($('#piano'));
const film=new Film($('#film'),$('#replaying'),$('#watch')),tray=new Tray($('#tray'));
const icons=['rain','wave','leaf'];
const home=()=>({x:142,y:15});
const keys=new Set();
let mode='ring',f,preview=null,tip=home(),hand=null,lastMove,dirty=true,finishing=false,done=false,age=0,paused=false;
let tool=0,idleHint='',run=null,level=null,care=null,arriving=false,jump=0,warning=0,loading=false;
let now=0,last=0,slow=0,toastAt=0,scrapeAt=0,dustAt=0,quoteAt=0;
const sparkles=[];
let curlDrop=null;
const house=createHouse({
 click(){sound.unlock();sound.foley.click()},
 pause(b){pauseScene(b)},
 endChat(){chat.leave()},
 door(){sound.unlock();[880,1318,1046].forEach((hz,i)=>sound.foley.tone(hz,hz*.99,.058,.56,.09*i))},
 song:()=>pickTrack(8),start:again,home:leave,use,film:()=>done&&film.frames.length>1,replay:()=>film.play()
});
const profile=house.p;
const chat=createWhisper({
 root:$('#whisper'),
 remember:r=>house.remember(r),
 answered(r){
  if(r!==run)return;
  // Do not reveal the stale pre-question subtitle when the new bubble closes.
  if(!finishing){$('.saying').hidden=true;quoteAt=0}
  if(r.choice>=0)sound.foley.click();
  if(finishing){
   house.settle(r);
   nextLabel();
  }
 }
});
function pauseScene(b){
 if(b)cancel();
 paused=b;chat.pause(paused||document.hidden);last=performance.now();
}
function nextLabel(){
 const label=run.trial||run.id<0?'再来一次':pending(run)?'结束闲聊并结账':'查看账单';
 $('#next').innerHTML=label+'<svg><use href="#arrow"/></svg>';
}
const bigCount=()=>level?.bands.filter(b=>atlas[b].mode!=='mix').length||1;
const off=()=>!run||loading||paused||arriving;
const heat=buttons.map(b=>{
 const i=document.createElement('i');i.className='heat';b.append(i);return i;
});
function meters(){
 care.m.loads.forEach((v,i)=>{
  const e=heat[i],n=Math.round(v);
  if(e.value===n)return;
  e.value=n;
  e.style.setProperty('--load',n+'%');
  e.style.setProperty('--color',n>=70?'#fe7165':n>=48?'#e99c4d':'#49aeaa');
 });
}
function feedback(type,n){
 const message={tug:'拉得有点急',warm:'工具负荷偏高',hot:'工具过载',warn:'客人要动了…',hurt:'擦伤了',bump:'碰到耳壁'};
 const e=$('#alert');
 e.textContent=message[type]+(n?'  '+n+' ♥':'');e.hidden=false;
 warning=now+(type==='warn'?1.66:1.31);
 sound.foley.tone(type==='warn'?520:315,183,.07,.21);
 if(type==='warn')say(run.id>=0&&level.patient===2?'我有点痒…':'等一下…');
 else if(n)say('轻一点…');
 status();dirty=true;
}
function use(i){
 const prev=f.comfort;care.use(i);meters();
 $('#alert').hidden=true;$('#guest').style.transform='';
 sound.foley.tone(583,782,.083,.23);sound.foley.tone(780,1046,.06,.35,.08);
 toast(['放松下来了','','','云朵糖','','本段已软化','静心铃 · 15 秒'][i],f.comfort-prev);
 status();dirty=true;
}
function effects(){
 const r=run,e=$('#effects');
 const seconds=Math.ceil(r.quiet||r.still);
 const val=[r.spray?'已软化':'',seconds?(r.quiet?'静心 ':'安抚 ')+seconds+' 秒':''].filter(Boolean).join(' · ');
 if(e.textContent!==val)e.textContent=val;
 e.hidden=!val||finishing;
}
function goals(){
 const p=$('#target'),c=$('#combo');
 $('#objectives').hidden=!level||finishing;
 if(!level)return;
 if(level.special){
  p.textContent=level.special==='pearl'?'角质叠层':'绒簇斑片';
  c.textContent='已取 '+f.layers+' / 3 · 连击 '+run.chain;
  return;
 }
 p.textContent=level.id>0?(run.extra?'舒适 ≥ '+Math.max(level.min,people[level.patient].goal):'舒适度 ≥ '+level.min)+(level.flawless?' · 失误 '+run.misses+'/0':level.sweep?' · 单笔 '+run.sweep+'% / '+level.sweep+'%':level.require?' · 整取 '+run.whole+'/'+level.require:''):run.id<0?'自由练习':'初次营业';
 const line='连击 × ' +run.chain+(level.combo?'　最佳 '+run.best+(run.best>=level.combo?' ✓':'/'+level.combo):'');
 if(c.textContent!==line){
  c.textContent=line;
  if(!lite&&run.chain>1)c.animate?.([{transform:'scale(1.13)',color:'#fff'},{transform:'scale(1)'}],{duration:320});
 }
}
function resize(){
 twilight($('#sky'));
 const w=pad.clientWidth;if(w<1)return;
 const dpr=Math.min(devicePixelRatio,1080/w,2);
 if(world.view?.w===w&&world.view.dpr===dpr)return;
 world.resize({w,h:w,dpr});world.revision++;
 overlay.width=overlay.height=Math.ceil(w*dpr);
 g.setTransform(overlay.width/400,0,0,overlay.width/400,0,0);
 dirty=true;
}
function status(){
 const v=Math.min(f.clean?100:99,Math.round((run.zone+f.fraction)*100/(level?.bands.length||1)));
 goals();
 $('.meter i').style.width=v+'%';$('.meter b').textContent=v+'%';
 $('.meter').setAttribute('aria-valuenow',v);
 $('#comfort').textContent=f.comfort;
 const p=f.focus,grit=f.grains.length-f.specks;
 const whole=f.perfect||f.ringWhole||f.flight?.perfect;
 let count=mode==='ring'?(whole?'整圈取出':f.intact?'完整取出 '+f.intact+' 片':'环壁薄片'):'完整度 100%';
 if(!p&&mode==='plug')count=whole?'完整拔出 100%':'分块取出';
 if(mode==='mix'&&!f.opts.special){
  const parts=f.list.filter(q=>!q.gone);
  const waxTotal=f.list.reduce((n,q)=>n+q.start,0);
  const waxTaken=f.list.reduce((n,q)=>n+q.start-q.mass,0);
  const remaining=Math.max(1,100-Math.round(100*waxTaken/(waxTotal||1)));
  count=parts.length?'软耵聍 · 剩余 '+remaining+'%':'软耵聍已清空';
 }
 if(p?.broken)count='剩余 '+Math.round(p.remaining*100)+'%';
 idleHint=finishing?'清洁完成':!p?(grit?'还剩 '+grit+' 粒细屑':'清洁完成'):
  p.broken?(p.torn?'中间已断':'硬栓已破损'):
  f.readyWhole&&(mode==='ring'||!p.strokes)?
   (mode==='ring'?'可以试试整圈取出':'可以试试整块拔出'):'';
 if(f.opts.special){
  const q=f.focus;
  count=!q?'表层已清理':q.pearl?'第 '+(q.sheet+1)+' 层 · '+(q.ready?'已松动':'松动 '+(10*q.work)+'%'):
   '余 '+f.list.reduce((n,m)=>n+m.sites.length-m.work,0)+' 簇 · '+(f.list.length-f.layers)+' 片';
  idleHint=reliefHint(f,tool,run.id<0);
 }else if((run.id===0||run.id===-1&&mode==='mix')&&!finishing)idleHint=lesson(f,tool);
 if(finishing&&f.opts.special)idleHint=failed(run)?'暂停接诊':'表层已清理 · 已转诊';
 pad.setAttribute('aria-label',(idleHint||'自由清洁，观察贴壁处的变化')+'。方向键移动，空格操作，数字键选工具');
 $('#count').textContent=count;$('#count').classList.toggle('perfect',!!whole);
 gauge();dirty=true;
}
function gauge(){
 const a=f.action,label=$('#hint');
 let line=idleHint,state=f.readyWhole&&idleHint?'ready':'';
 if(a&&!a.taken&&a.len>4&&(a.job==='pull'||a.job==='locked')){
  state='';
  const risk=a.force>.91||a.length>1.79||a.job==='locked'&&a.length>1;
  if(a.valid){line='现在松手';state='ok'}
  else if(risk){line='快裂开了…';state='warn'}
  else if(a.job==='locked')line='绷得很紧…';
  else if(a.reason==='angle')line='拉偏了';
  else if(a.reason==='steady')line='稳住…';
  else if(a.reason==='pace')line='太快了';
  else line=a.local?'另一侧还牵着…':'';
 }
 if(run.id<=0&&a?.bite&&!finishing){line=lesson(f,tool);if(a.bite.t>.06)state='ok'}
 if(f.opts.special&&!finishing){
  line=reliefHint(f,tool,run.id<0);
  state=a?.risk?'warn':a?.valid?'ok':f.focus?.ready?'ready':'';
 }
 if(label.textContent!==line)label.textContent=line;
 if(label.dataset.state!==state)label.dataset.state=state;
}
function say(line){
 $('.saying').hidden=false;$('#quote').textContent=line;quoteAt=now+2.5;
}
function toast(line,gain=0,win=false){
 const e=$('#toast');e.classList.remove('ready');e.textContent=line;e.classList.toggle('win',win);
 if(gain){
  const i=document.createElement('i');i.className=gain<0?'low':'';
  i.textContent='  '+(gain<0?'':'+' )+gain+' ♥';e.append(i);
 }
 e.hidden=false;toastAt=now+(win?1.76:1.08);
}
function event(type,a){
 const fx=sound.foley;
 care.record(type,a);
 if(type==='touch'){$('#toast').hidden=true;status();fx.touch(a.tool===0?1:0,a.x)}
 if(type==='rub'&&now>scrapeAt){
  fx.rub(a.tool===0?1:0,a.x,a.p.kind,clamp(a.speed/260,.22,1.3));scrapeAt=now+.082;
 }
 if(type==='wax'){ 
  if(now>scrapeAt){
   fx.rub(1,a.x,'amber',.8);fx.brush(480,.56,.105,.092,0,a.x);scrapeAt=now+.079;
  }
  if(a.tool===0){
   tray.wax(1,a.portion);
   fx.tone(245+88*a.load,127,.074,.1,0,a.x);
   if(a.load>.9)fx.brush(740,.43,.056,.054,0,a.x);
  }
  if(a.ticks||a.done){
   if(a.tool!==0)tray.wax(a.ticks||1,a.portion);
   fx.tone(a.done?630:380,150,.1,.13,0,a.x);
   if(a.done||level.sweep&&a.stroke>=level.sweep)toast(a.done?(f.focus?'这一处已清好':'软蜡已取净'):'单笔 '+a.stroke+'%',0,a.done);
   if(!lite)for(let i=0;i<6;i++){
    const k=Math.random()*6.28;
    sparkles.push({x:a.x+200,y:a.y+200,dx:Math.cos(k),dy:Math.sin(k),age:0,wax:true});
   }
  }
  status();
 }
 if(type==='stage'){
  if(a.ready){
   [523,659,880].forEach((h,i)=>fx.tone(h*.97,h,.067,.32,i*.081,a.x));
   toast(a.p.pearl?'这一层松开了':'绒簇已净 · 薄片翘起',a.gain,true);
  }else if(now>scrapeAt){
   const hz=380+33*a.p.work;
   fx.tone(hz,hz*1.32,.048,.095,0,a.x);
   if(a.p.pearl)fx.brush(990,.55,.055,.12,0,a.x);
   scrapeAt=now+.061;
  }
  status();
 }
 if(type==='slip'){toast(a.line,a.gain);fx.tone(292,143,.074,.15,0,a.x);status()}
 if(type==='resist'&&a.len>6){
  const feel={angle:'拉偏了',pace:'太快了',strain:'差点扯断了',steady:'手松早了'};
  if(a.job==='pull'&&feel[a.reason])toast(feel[a.reason]);
  if(a.job==='locked')fx.tone(214,117,.055,.17,0,a.x);
  fx.brush(440,.81,.085,.15,0,a.x);
 }
 if(type==='creak'){
  fx.brush(2350,1.25,.15,.18,0,a.x);fx.tone(319,472,.044,.135,.008,a.x);
 }
 if(type==='steady')fx.tone(642,712,.055,.1,0,a.x);
 if(type==='free'){
  const hz=440+43*(a.p.kind==='flake'?f.list.filter(q=>q.ready).length:a.p.freed);
  fx.brush(a.p.kind==='flake'?1450:940,1.22,.17,.12,0,a.x);
  fx.tone(340,129,.09,.13,.01,a.x);fx.tone(hz,hz,.034,.21,.04,a.x);
  status();
 }
 if(type==='unsealed'){
  // A single soft rising phrase leaves the final resolution for extraction.
  const ring=a.mode==='ring';
  fx.brush(1460,.72,.065,.38,.018,0);
  [523.25,659.25,880].forEach((hz,j)=>{
   const delay=.064+.117*j;
   fx.tone(hz*.99,hz,.062,.54,delay,(j-1)*54);
   fx.tone(2*hz,2*hz,.012,.28,delay+.012,0);
  });
  toast(ring?'整圈已松动':'四周已松动');
  const e=$('#toast');e.classList.add('ready');
  const star=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const use=document.createElementNS(star.namespaceURI,'use');
  use.setAttribute('href','#spark');star.setAttribute('aria-hidden','true');
  star.append(use);e.prepend(star);e.append(star.cloneNode(true));
  toastAt=now+2.25;
  status();
 }
 if(type==='step'){
  fx.brush(720,.86,.16,.18,0,a.x);fx.tone(240,120,.075,.18,.01,a.x);
  const hz=523*Math.pow(1.26,a.p.strokes);
  fx.tone(hz,hz,.084,.37,.04,a.x);
  toast(a.p.kind==='flake'?'薄片翘起了':'已拉出 '+Math.round(100*a.p.out)+'%',a.gain);
  status();
 }
 if(type==='strain'){toast(mode==='ring'?'薄片还粘在壁上':mode==='mix'?(a.yank?'拉得太急了':'这层太厚了'):'硬栓吸不动',a.gain);say('有点痒…');status()}
 if(type==='lift'){
  if(a.forced){
   fx.brush(2650,1.6,.29,.14);fx.brush(940,.6,.28,.18,.066);fx.tone(280,64,.15,.24);
   toast(a.soft?'拉得太快，散开了':'用力过猛，中间断了');
  }else if(a.sleeve){
   sound.peel(a.start.x+200,false);
   for(let j=0;j<5;j++){
    fx.brush(1370+j*153,1.05,.107,.16,j*.066,(j-2)*58);
    fx.tone(338+j*60,166,.043,.13,j*.068,(j-2)*58);
   }
   fx.tone(233,68,.154,.23,.29);
   [523,784,1047,1319].forEach((hz,j)=>fx.tone(hz,hz,.053,.61,.34+j*.087));
   toast('整圈剥离',0,true);
  }else if(a.perfect){
   fx.brush(550,.7,.28,.18);fx.tone(271,71,.2,.29);
   fx.tone(131,53,.116,.31,.055);fx.brush(1560,.88,.094,.105,.12);
   [660,988,1319].forEach((hz,j)=>fx.tone(hz,hz,.052,.68,.16+j*.084));
   toast('整颗拔出　100%',0,true);
  }
  else if(a.kind==='flake'&&!a.forced)sound.peel(a.start.x+200,false);
  else fx.pop(a.tool,a.start.x,a.kind);
  if(!lite&&!a.forced)for(let j=0;j<(a.perfect?15:a.whole?7:3);j++){
   const r=Math.random()*6.28;
   const spread=a.perfect?82+Math.random()*32:0;
   sparkles.push({x:a.start.x+200+Math.cos(r)*spread,y:a.start.y+200+Math.sin(r)*spread,dx:Math.cos(r),dy:Math.sin(r),age:0});
  }
  status();
 }
 if(type==='collect'){
  tray.deposit(a);
  fx.tone(1120,612,.052,.078);fx.tone(1610,1270,.026,.17,.03);
  if(a.relief){
   toast(a.relief==='pearl'?'叠层完整入盘':'斑片完整入盘',a.gain,true);
   if(f.layers===3)say('谢谢，我会去耳鼻喉科复诊。');
  }else if(a.perfect){
   say('一下就轻松了！');toast(a.sleeve?'整圈完整入盘':'完整入盘',a.gain,true);
  }
  else if(a.forced){toast(a.soft?'扯断了黏连':'中间已断，留下了残片',a.gain);say('轻一点…')}
  else{
   const word=a.intact?'完整取出':a.whole?'取出':'取下一块';
   toast(word+(a.whole?labels[a.kind]:''),a.gain);
   if(a.whole)say(a.kind==='plug'?'这下轻松多了！':'嗯，很舒服。');
  }
  status();
 }
 if(type==='suck'){
  tray.dust(a.n);
  if(now>dustAt){fx.tone(570+Math.random()*370,221,.05,.08,0,a.tip.x);dustAt=now+.044}
  if(f.specks===f.grains.length){const gain=f.change(3);toast('碎屑已清空',gain)}
  status();
 }
}
function leave(){
 chat.reset();cancel();f?.dispose();preview?.dispose();f=preview=null;run=null;level=null;care=null;
 film.reset();sound.suction(false);done=finishing=arriving=false;
 $('#guest').style.transform='';$('#night').classList.remove('done');
}
function build(i){
 const opt=setup(run.id,run.seed,i,run.practice,run.extra);
 return new Visit(world,opt.seed,event,lite,opt.mode,opt);
}
function ahead(){
 if(level&&run.zone+1<level.bands.length){
  preview=build(run.zone+1);preview.dim(f.opts.cover?.88:.44);f.activate();
 }
}
function nameForVisit(){return regulars[run.who]?.[0]||people[level.patient].name}
function title(){
 const g=people[level.patient],practice=run.id<0||run.trial,special=level.special;
 const name=nameForVisit();
 $('#person').textContent=run.trial?name+' · 试关':practice?'自由练习':name+' · 期待 '+g.goal;
 $('#playroom').dataset.patient=level.patient;
 $('#playroom').dataset.who=run.who??2;
 $('#sleep17').innerHTML=face(run.who??2,'nap');
 $('#guest .badge use').setAttribute('href','#pin'+(run.who??2));
 const head=run.trial?'试关 '+(level.id+1):practice?'练习':run.extra?'第 '+run.extra.day+' 天'+(level.label?' · '+level.label:''):'第 '+(level.id+1)+' 关';
 $('#levelTitle').innerHTML='<i>'+head+'</i>'+(run.extra?name:level.name)+'<i>'+(level.bands.length===4?['外层','内层','中段','深处']:['入口','中段','深处'])[run.zone]+' '+(run.zone+1)+'/'+level.bands.length+'</i>';
 if(special){
  $('#levelTitle').innerHTML='<i>特别委托</i>'+atlas[special].name+(run.id===-1?'<button type="button" id="switch22">'+(special==='pearl'?'换真菌':'换叠层')+' ↗</button>':'');
  if(run.id===-1)$('#switch22').onclick=()=>{if(!loading)house.switchSpecial()};
 }
 $('.meter span').textContent=special?'表层进度':'清洁度';
 $('.meter').setAttribute('aria-label',special?'表层进度':'清洁度');
 $('#pack').hidden=practice;$('#reset').hidden=false;
 pad.style.cursor='none';
 nextLabel();
}
function portrait(){
 if(run.trial||run.id<0)return;
 try{
  const c=document.createElement('canvas');c.width=c.height=148;
  c.getContext('2d').drawImage(world.canvas,0,0,148,148);
  if(f.opts.special)c.getContext('2d').drawImage(overlay,0,0,148,148);
  run.images[run.zone]=c.toDataURL('image/webp',.72);
 }catch{}
}
function again(r){
 leave();if(profile.music!==sound.track)music(profile.music);run=r;level=levelFor(run);care=new Care(run,feedback);
 loading=true;$('#playroom').classList.toggle('hasTalk',!!r.extra);$('#night').dataset.chapter=level?.chapter??0;resize();
 $('#loading').hidden=false;$('#loading').textContent='正在点亮耳镜…';
 $('#actions').hidden=true;$('#finish').hidden=true;
 $('#alert').hidden=$('#toast').hidden=true;
 curlDrop=null;sparkles.length=0;age=0;dirty=true;tip=home();toastAt=quoteAt=warning=0;
 if(profile.rotate&&!run.trial&&run.id>=0&&run.zone===0)music([0,3,6,4,1,5,2][(run.extra?.served??run.id)%7]);
 sound.unlock();
 requestAnimationFrame(()=>{
  try{
   if(run!==r)return;
   f=build(run.zone);mode=f.mode;care.connect(f,profile);ahead();
   title();meters();tray.reset(bigCount());
   if(run.tray?.startsWith('data:image/webp;base64,')){
    const saved=new Image(),r0=run;
    saved.onload=()=>{
     if(run!==r0)return;
     tray.g.save();tray.g.globalCompositeOperation='destination-over';
     tray.g.drawImage(saved,0,0,520,320);tray.g.restore();
    };
    saved.src=run.tray;tray.wins=run.whole;tray.placed=run.collected;
   }
   const script=run.extra?visitScript(profile,run):null;
   $('.saying').hidden=run.choice!=null;
   $('#quote').textContent=run.choice!=null?'':script?.aside||level.line;
   chat.link(run,script,nameForVisit());
   if(run.extra&&run.zone>0)toast('继续上次的接待');
   buttons.forEach((el,i)=>{
    const pro=f.boost[i],j=kits[i];
    el.classList.toggle('pro',pro);el.querySelector('img').src=$('#'+(pro?'p':'b')+j).src;
    el.querySelector('b').textContent=pro?stock[j].name:['耳勺','镊子','吸管'][i];
   });
   choose(run.id<0&&level.special==='bloom'?2:0);$('#actions').hidden=false;
   if(run.extra&&run.finished.length===level.bands.length){
    run.resumingDone=true;
    f.list.forEach(q=>{q.gone=true;q.remaining=q.mass=0;q.h.fill(0);q.mesh.visible=false});
    f.specks=f.grains.length;f.grains.forEach(q=>{q.gone=true;if(q.mesh)q.mesh.visible=false});
    f.focus=null;if(level.special)f.layers=3;f.activate();meters();end();
   }
   g.clearRect(0,0,400,400);f.draw(tip,true);paintWax(g,f);portrait();film.capture(world.canvas,overlay,f,now,true);
   $('#loading').hidden=true;loading=false;last=performance.now();
   pad.focus({preventScroll:true});
  }catch(e){$('#loading').textContent='加载失败，请刷新重试';console.error(e);loading=false}
 });
}
function nextBand(){
 cancel();arriving=true;jump=0;dirty=true;care.still();
 film.capture(world.canvas,overlay,f,now,true);
 const distance=preview.depth-f.depth;
 g.clearRect(0,0,400,400);f.dispose();f=preview;preview=null;
 f.approach=distance;
 run.zone++;run.spray=false;care.connect(f,profile);mode=f.mode;
 f.activate();f.view.z=-distance;f.camera();
 try{run.tray=tray.canvas.toDataURL('image/webp',.82)}catch{}
 house.saveBand(run);
 $('#hint').textContent='';$('#toast').hidden=true;$('#alert').hidden=true;
 $('#guest').style.transform='';
 sound.foley.brush(640,.77,.13,.62);sound.foley.tone(472,733,.045,.48);
}
function arrive(dt){
 jump=Math.min(1,jump+dt/(lite||!f.approach?.12:1.12));
 const t=jump*jump*(3-2*jump);
 f.view.z=-f.approach*(1-t);f.camera();f.dim(f.approach?.44+.56*t:.88+.12*t);
 g.clearRect(0,0,400,400);f.draw(tip,true);paintWax(g,f);
 film.capture(world.canvas,overlay,f,now);
 if(jump<1)return;
 arriving=false;portrait();tip=home();ahead();title();choose(run.id===0?0:tool);dirty=true;
 if(level.id&&run.choice==null)say(f.approach?'还有一点点。':'原来底下还藏着一层！');
}
function end(bad=false){
 cancel();finishing=true;age=0;dirty=true;
 if(bad){sound.foley.tone(330,147,.106,.48);sound.suction(false)}
 else sound.finish();
 $('#night').classList.add('done');$('#toast').hidden=true;$('#alert').hidden=true;
 $('#guest').style.transform='';
 say(bad?'我们先休息吧。':level.special?'谢谢，接下来我会去耳鼻喉科。':f.comfort>=90?'舒服！下次还来。':'清爽多了，谢谢！');status();
 $('#pack').hidden=$('#reset').hidden=true;
 if(bad){chat.reset();delete run.chatStarted}
 if(pending(run)&&!bad){
  if(!run.tray||!run.resumingDone)try{run.tray=tray.canvas.toDataURL('image/webp',.82)}catch{}
  house.saveBand(run);
 }
 else house.settle(run);
}
function result(){
 done=true;dirty=false;film.capture(world.canvas,overlay,f,now,true);
 $('#actions').hidden=true;$('#finish').hidden=false;
 const s=run.id>=0?grade(run).stars:1+Number(f.comfort>=86)+Number(run.whole===level.bands.filter(b=>atlas[b].mode!=='mix').length);
 $('#story').textContent='★'.repeat(s)+'☆'.repeat(3-s)+'　'+(failed(run)?'暂停接诊':level.special?'表层已清理 · 已转诊':run.whole?'完整取出 '+run.whole+' 件':'清洁完成')+' · 按住对比';
 film.rest();
 if(run.trial&&!s)$('#story').textContent='试关 · '+grade(run).needs.join(' · ');
 nextLabel();
 if(run.extra&&failed(run))house.receipt();
}
function watch(){if(film.playing)film.rest();else film.play()}
function cancel(){
 keys.clear();if(hand!==null)release(true);
}
function release(abort=false){
 const id=hand;hand=null;
 if(typeof id==='number'&&pad.hasPointerCapture(id))pad.releasePointerCapture(id);
 if(done){if(!film.playing)film.rest();return}
 const a=f?.action;
 f?.release(abort);
 if(!abort&&a?.job==='wax'&&a.amount>0&&!a.vac){
  const x=a.at.x,y=a.at.y,m=Math.hypot(x,y);
  const k=a.bite?.t??clamp(a.amount/a.total*6);
  if(!lite)curlDrop={x,y,k,age:0,ux:m>16?x/m:0,uy:m>16?y/m:1};
  if(a.tool===1)sound.foley.tone(285,120,.078,.095,0,x);
 }
 if(a?.bite)status();
 sound.suction(false);dirty=true;
}
function choose(n){
 if(finishing||arriving||!f)return;
 cancel();tool=n;f.tool=n;status();
 buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)));
 dirty=true;
}
function begin(id,pos,stamp){
 if(off()||hand!==null||finishing&&!done)return;
 sound.unlock();hand=id;lastMove=stamp;
 if(typeof id==='number')pad.setPointerCapture(id);
 if(done){film.compare();return}
 tip=pos;dirty=true;f.press(tip,tool);
 if(tool===2)sound.suction(true);
}
function moveTo(pos,stamp){
 if(finishing||off())return;
 tip=pos;dirty=true;
 if(hand===null)return;
 const dt=clamp((stamp-lastMove)/1000,.001,.33);lastMove=stamp;
 f.move(pos,dt);
}
function local(e){
 const r=pad.getBoundingClientRect();
 return {x:clamp(400*(e.clientX-r.left)/r.width-200,-222,222),y:clamp(400*(e.clientY-r.top)/r.height-200,-222,222)};
}
pad.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 e.preventDefault();pad.focus({preventScroll:true});begin(e.pointerId,local(e),e.timeStamp);
};
pad.onpointermove=e=>{
 if(!e.isPrimary||hand!==null&&e.pointerId!==hand)return;
 if(hand===null&&e.pointerType!=='mouse')return;
 const path=e.getCoalescedEvents?.();
 for(const p of path?.length?path:[e])moveTo(local(p),p.timeStamp);
};
pad.onpointerup=e=>{
 if(hand!==e.pointerId)return;
 moveTo(local(e),e.timeStamp);release();
};
pad.onlostpointercapture=pad.onpointercancel=e=>{if(hand===e.pointerId)release(true)};
pad.oncontextmenu=e=>e.preventDefault();
pad.onpointerleave=()=>{if(hand===null&&!finishing){tip=home();dirty=true}};
buttons.forEach((el,i)=>el.onclick=()=>{sound.unlock();choose(i);sound.foley.click();pad.focus({preventScroll:true})});
window.addEventListener('keydown',e=>{
 if(!run||paused||loading||e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
 if((e.code==='KeyQ'||e.code==='KeyE')&&!e.repeat&&chat.choose(e.code==='KeyQ'?0:1)){
  e.preventDefault();return;
 }
 if(arriving)return;
 if(['1','2','3'].includes(e.key)&&!finishing){
  if(!e.repeat)buttons[Number(e.key)-1].click();
  return;
 }
 if(e.code==='Escape'){cancel();if(film.playing)watch();return}
 if(!['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))return;
 if(e.target!==pad&&e.target!==document.body)return;
 e.preventDefault();
 if(e.code==='Space'){if(!e.repeat)begin('keyboard',tip,performance.now())}
 else keys.add(e.code);
});
window.addEventListener('keyup',e=>{
 keys.delete(e.code);
 if(e.code==='Space'&&hand==='keyboard')release();
});
function keyboard(dt,stamp){
 if(!keys.size||finishing||typeof hand==='number')return;
 const x=+keys.has('ArrowRight')-keys.has('ArrowLeft'),y=+keys.has('ArrowDown')-keys.has('ArrowUp');
 const k=dt*(tool===1?113:179)/Math.max(1,Math.hypot(x,y));
 moveTo({x:clamp(tip.x+x*k,-183,183),y:clamp(tip.y+y*k,-183,183)},stamp);
}
$('#watch').onclick=()=>{sound.unlock();watch()};
function music(n){
 if(!tracks[n]||n===8&&!musicGift())n=0;
 profile.music=n;sound.change(n);sound.foley.asmr=n===7;
 $('#track b').textContent=tracks[n];$('.weather use').setAttribute('href','#'+(icons[n]||'note'));
 $('#track').setAttribute('aria-label','切换声景，当前是'+tracks[n]);
 $('#music').value=n;
}
$('#music').innerHTML=tracks.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join('');
function pickTrack(n){
 profile.rotate=false;$('#rotate').checked=false;music(n);sound.unlock();house.store();
}
function musicGift(){return profile.friends[1]>=2||profile.legacy?.[1]>=2}
function giftTrack(){
 $('#music').options[8].disabled=$('#music').options[8].hidden=!musicGift();
}
giftTrack();
$('#track').onclick=()=>pickTrack((sound.track+1)%(musicGift()?9:8));
$('#music').onchange=e=>pickTrack(+e.target.value);
$('#rotate').checked=profile.rotate;
$('#rotate').onchange=e=>{profile.rotate=e.target.checked;house.store()};
sound.tracks.forEach((el,i)=>{
 if(!el)return;
 el.loop=false;
 el.onended=()=>{
  if(profile.rotate)music([3,4,5,6,0][Math.floor(Math.random()*5)]);
  else if(sound.on)el.play().catch(()=>{});
 };
});
function audio(enabled){
 profile.muted=!enabled;sound.set(enabled);
 const btn=$('#speaker');btn.title=sound.on?'静音':'开启声音';
 btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',String(sound.on));
 $('#speaker use').setAttribute('href',sound.on?'#sound':'#mute');
}
$('#speaker').onclick=()=>{audio(!sound.on);house.store()};
$('#bed').value=profile.amb??37;$('#fx').value=profile.fx??78;
sound.amb=Number($('#bed').value)/100;sound.foley.volume=Number($('#fx').value)/100;
if(profile.muted)audio(false);
music(profile.music);
$('#bed').oninput=e=>{profile.amb=+e.target.value;sound.amb=profile.amb/100;sound.mix();house.store()};
$('#fx').oninput=e=>{profile.fx=+e.target.value;sound.foley.volume=profile.fx/100;sound.foley.set(sound.on);house.store()};
$('#help').onclick=$('#houseHelp').onclick=()=>{giftTrack();pauseScene(true);$('#options').showModal()};
for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close();
$('#options').onclose=()=>pauseScene(false);
window.addEventListener('blur',cancel);
document.addEventListener('visibilitychange',()=>{
 last=performance.now();cancel();chat.pause(paused||document.hidden);
 if(document.hidden){sound.ctx?.suspend().catch(()=>{});sound.silence()}
 else if(sound.ctx&&sound.on)sound.unlock();
});

function details(dt){
 gauge();
 g.clearRect(0,0,400,400);
 if(!finishing){paintWax(g,f);seams(g,f,now,lite)}
 const held=f.action;
 if(held?.bite)scoopArt(g,held,f.handle,lite);
 else if(held?.job==='wax'&&!held.vac&&held.amount>0&&!held.taken)
  shaving(g,200+tip.x,200+tip.y,5+10*clamp(held.amount/held.total*6));
 if(curlDrop){
  const v=curlDrop,u=clamp((v.age+=dt)/.31),travel=(236-Math.min(222,Math.hypot(v.x,v.y)))*u*u;
  const lift=Math.sin(u*Math.PI);
  shaving(g,200+v.x+travel*v.ux-10*v.uy*lift,200+v.y+travel*v.uy+10*v.ux*lift,
   (4+11*Math.sqrt(v.k))*(1+.42*lift),u*.96);
  if(u>=1)curlDrop=null;
 }
 if(!finishing&&f.action?.vac&&f.action.p&&!f.action.taken){
  g.save();g.beginPath();g.arc(tip.x+200,tip.y+200,18,-Math.PI/2,Math.PI*2*f.action.work-Math.PI/2);
  g.lineWidth=2;g.strokeStyle='#f9f9ce';g.stroke();g.restore();
 }
 if(!lite&&f.action?.vac){
  g.save();g.translate(200+tip.x,200+tip.y);g.rotate(now*4);
  g.lineWidth=.8;g.strokeStyle='#fffbddac';
  for(let j=0;j<4;j++){
   g.rotate(Math.PI/2);g.beginPath();g.moveTo(9,3);g.quadraticCurveTo(22,12,31,-2);g.stroke();
  }
  g.restore();
 }
 for(let j=sparkles.length-1;j>=0;j--){
  const s=sparkles[j],u=(s.age+=dt)/.45;
  if(u>=1){sparkles.splice(j,1);continue}
  const d=26+u*28,r=4.2*Math.sin(u*Math.PI);
  g.save();g.translate(s.x+d*s.dx,s.y+d*s.dy);g.fillStyle=s.wax?'#ffbc49':'#fff7cd';g.beginPath();
  for(let i=0;i<8;i++){const k=i%2?.28:1;g.lineTo(Math.cos(i*Math.PI/4)*k*r,Math.sin(i*Math.PI/4)*k*r*1.3)}
  g.fill();g.restore();
 }
}
function loop(stamp){
 const elapsed=(stamp-last)/1000;last=stamp;
 const dt=clamp(elapsed,.001,.064);
 requestAnimationFrame(loop);
 if(paused||document.hidden||!run||loading||!f)return;
 now+=dt;sound.ambienceTick(now);
 // The side conversation never captures a tool gesture or stops the world.
 chat.tick();
 if(arriving){arrive(dt);return}
 if(now>=warning&&!$('#alert').hidden)$('#alert').hidden=true;
 if(now>=toastAt&&!$('#toast').hidden)$('#toast').hidden=true;
 if(!finishing&&quoteAt&&now>=quoteAt){
  if(run.choice!=null)$('.saying').hidden=true;
  else $('#quote').textContent=f.comfort>=92?'好放松啊…':'嗯，就这样。';
  quoteAt=0;
 }
 if(done){film.update(Math.min(.2,elapsed));return}
 keyboard(dt,stamp);
 if(!finishing){
  if(care.tick(dt,tip,lite)){
   dirty=true;
   const k=lite?0:14;$('#guest').style.transform='translate('+k*care.pulse.x+'px,'+k*care.pulse.y+'px)';
  }
  meters();effects();
  if(failed(run))end(true);
 }
 if(!dirty&&!f.clean&&!curlDrop&&!f.opts.drift&&!f.busy&&!sparkles.length&&!finishing){
  // Static contact shadows need no idle animation.
  return;
 }
 if(world.renderer&&(f.busy||f.opts.drift)){
  slow=elapsed>.081?slow+1:Math.max(0,slow-1);
  if(slow>6){world.optimize()}
 }
 const record=!!f.busy;
 const pos=f.advance(dt,tip);
 if(!finishing){
  if(failed(run))end(true);
  else if(f.clean&&!f.flight&&!curlDrop&&!(f.action?.bite?.released)){
   chat.tick(true);
   completeBand(run,f);
   if(preview){nextBand();return}
   end();
  }
 }
 if(finishing)age+=Math.min(.36,elapsed);
 f.draw(pos,finishing);details(dt);
 if(record&&!finishing)film.capture(world.canvas,overlay,{version:f.version,fraction:(run.zone+f.fraction)/(level?.bands.length||1)},now);
 dirty=false;
 if(finishing&&age>.72&&!f.stabilize)result();
}
async function start(){
 world.canal=CANAL;world.tunnel=lining(CANAL,!world.renderer,true);
 world.tunnel.mesh.traverse(m=>m.userData.fixed=true);
 world.scene.add(world.tunnel.mesh);resize();house.boot();
 window.addEventListener('resize',resize);
 if(window.ResizeObserver)new ResizeObserver(resize).observe(pad);
 requestAnimationFrame(loop);
}
start().catch(e=>{$('#loading').textContent='耳镜未能加载，请刷新';console.error(e)});

return {};
})();
})();