(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.pn(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.h(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.k_(b)
return new s(c,this)}:function(){if(s===null)s=A.k_(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.k_(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
k3(a,b,c,d){return{i:a,p:b,e:c,x:d}},
iH(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.k1==null){A.p4()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.kN("Return interceptor for "+A.y(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.hN
if(o==null)o=$.hN=A.iG(n)
p=q[o]}if(p!=null)return p
p=A.p9(a)
if(p!=null)return p
if(typeof a=="function")return B.a5
s=Object.getPrototypeOf(a)
if(s==null)return B.E
if(s===Object.prototype)return B.E
if(typeof q=="function"){o=$.hN
if(o==null)o=$.hN=A.iG(n)
Object.defineProperty(q,o,{value:B.v,enumerable:false,writable:true,configurable:true})
return B.v}return B.v},
mE(a,b){if(a<0||a>4294967295)throw A.f(A.ar(a,0,4294967295,"length",null))
return J.mG(new Array(a),b)},
mF(a,b){if(a<0)throw A.f(A.ax("Length must be a non-negative integer: "+a,null))
return A.h(new Array(a),b.i("w<0>"))},
mG(a,b){var s=A.h(a,b.i("w<0>"))
s.$flags=1
return s},
mH(a,b){var s=t.e8
return J.me(s.a(a),s.a(b))},
kr(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
mI(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.kr(r))break;++b}return b},
mJ(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.kr(q))break}return b},
aH(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cQ.prototype
return J.dZ.prototype}if(typeof a=="string")return J.bQ.prototype
if(a==null)return J.cR.prototype
if(typeof a=="boolean")return J.cP.prototype
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bS.prototype
if(typeof a=="bigint")return J.bR.prototype
return a}if(a instanceof A.e)return a
return J.iH(a)},
U(a){if(typeof a=="string")return J.bQ.prototype
if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bS.prototype
if(typeof a=="bigint")return J.bR.prototype
return a}if(a instanceof A.e)return a
return J.iH(a)},
ca(a){if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bS.prototype
if(typeof a=="bigint")return J.bR.prototype
return a}if(a instanceof A.e)return a
return J.iH(a)},
p1(a){if(typeof a=="number")return J.ch.prototype
if(typeof a=="string")return J.bQ.prototype
if(a==null)return a
if(!(a instanceof A.e))return J.co.prototype
return a},
eT(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bS.prototype
if(typeof a=="bigint")return J.bR.prototype
return a}if(a instanceof A.e)return a
return J.iH(a)},
l(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aH(a).F(a,b)},
ap(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.p8(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.U(a).h(a,b)},
mc(a,b){return J.ca(a).ak(a,b)},
kf(a,b,c){return J.eT(a).dN(a,b,c)},
md(a,b,c){return J.eT(a).dO(a,b,c)},
cd(a,b,c){return J.eT(a).dP(a,b,c)},
me(a,b){return J.p1(a).a3(a,b)},
mf(a,b){return J.ca(a).aH(a,b)},
mg(a){return J.eT(a).gal(a)},
mh(a){return J.ca(a).ga7(a)},
aw(a){return J.aH(a).gX(a)},
eV(a){return J.U(a).gL(a)},
ce(a){return J.ca(a).gG(a)},
aI(a){return J.U(a).gm(a)},
mi(a){return J.aH(a).gY(a)},
kg(a){return J.ca(a).gad(a)},
mj(a,b,c,d,e){return J.eT(a).N(a,b,c,d,e)},
bN(a){return J.aH(a).u(a)},
B:function B(){},
cP:function cP(){},
cR:function cR(){},
T:function T(){},
bx:function bx(){},
ea:function ea(){},
co:function co(){},
aA:function aA(){},
bR:function bR(){},
bS:function bS(){},
w:function w(a){this.$ti=a},
dY:function dY(){},
f6:function f6(a){this.$ti=a},
bO:function bO(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ch:function ch(){},
cQ:function cQ(){},
dZ:function dZ(){},
bQ:function bQ(){}},A={jn:function jn(){},
kt(a){return new A.bb("Field '"+a+"' has been assigned during initialization.")},
mK(a){return new A.bb("Field '"+a+"' has not been initialized.")},
aq(a){return new A.bb("Local '"+a+"' has not been initialized.")},
fb(a){return new A.bb("Local '"+a+"' has already been initialized.")},
bg(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fI(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
jZ(a,b,c){return a},
k2(a){var s,r
for(s=$.aG.length,r=0;r<s;++r)if(a===$.aG[r])return!0
return!1},
mQ(a,b,c,d){if(t.gw.b(a))return new A.cM(a,b,c.i("@<0>").T(d).i("cM<1,2>"))
return new A.bU(a,b,c.i("@<0>").T(d).i("bU<1,2>"))},
aJ(){return new A.bC("No element")},
jl(){return new A.bC("Too many elements")},
bb:function bb(a){this.a=a},
iR:function iR(){},
fz:function fz(){},
r:function r(){},
ab:function ab(){},
bT:function bT(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bU:function bU(a,b,c){this.a=a
this.b=b
this.$ti=c},
cM:function cM(a,b,c){this.a=a
this.b=b
this.$ti=c},
cU:function cU(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
Y:function Y(a,b,c){this.a=a
this.b=b
this.$ti=c},
de:function de(a,b,c){this.a=a
this.b=b
this.$ti=c},
df:function df(a,b,c){this.a=a
this.b=b
this.$ti=c},
am:function am(){},
mx(){throw A.f(A.bX("Cannot modify constant Set"))},
lJ(a){var s=A.lI(a)
if(s!=null)return s
return"minified:"+a},
p8(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
y(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bN(a)
return s},
d5(a){var s,r=$.kA
if(r==null)r=$.kA=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
kB(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.f(A.ar(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
jw(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.p.hP(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
eb(a){var s,r,q,p
if(a instanceof A.e)return A.ao(A.cb(a),null)
s=J.aH(a)
if(s===B.a4||s===B.a6||t.ak.b(a)){r=B.w(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ao(A.cb(a),null)},
kC(a){var s,r,q
if(a==null||typeof a=="number"||A.b_(a))return J.bN(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bu)return a.u(0)
if(a instanceof A.I)return a.dD(!0)
s=$.ma()
for(r=0;r<1;++r){q=s[r].hS(a)
if(q!=null)return q}return"Instance of '"+A.eb(a)+"'"},
mV(){return Date.now()},
mX(){var s,r
if($.fs!==0)return
$.fs=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.fs=1e6
$.jx=new A.fr(r)},
mY(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
d6(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.I(s,10)|55296)>>>0,s&1023|56320)}throw A.f(A.ar(a,0,1114111,null,null))},
mW(a){var s=a.$thrownJsError
if(s==null)return null
return A.bs(s)},
mZ(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a0(a,s)
a.$thrownJsError=s
s.stack=""}},
au(a){throw A.f(A.iE(a))},
a(a,b){if(a==null)J.aI(a)
throw A.f(A.eR(a,b))},
eR(a,b){var s,r="index"
if(!A.n(b))return new A.b1(!0,b,r,null)
s=A.j(J.aI(a))
if(b<0||b>=s)return A.kq(b,s,a,r)
return A.n0(b,r)},
iE(a){return new A.b1(!0,a,null,null)},
lz(a){return a},
f(a){return A.a0(a,new Error())},
a0(a,b){var s
if(a==null)a=new A.bh()
b.dartException=a
s=A.po
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
po(){return J.bN(this.dartException)},
z(a,b){throw A.a0(a,b==null?new Error():b)},
d(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.z(A.o2(a,b,c),s)},
o2(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.dd("'"+s+"': Cannot "+o+" "+l+k+n)},
a4(a){throw A.f(A.aR(a))},
bi(a){var s,r,q,p,o,n
a=A.ph(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.h([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fK(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fL(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
kM(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
jo(a,b){var s=b==null,r=s?null:b.method
return new A.e0(a,r,s?null:b.receiver)},
al(a){var s
if(a==null)return new A.fo(a)
if(a instanceof A.cN){s=a.a
return A.bL(a,s==null?A.aY(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bL(a,a.dartException)
return A.oL(a)},
bL(a,b){if(t.U.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
oL(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.I(r,16)&8191)===10)switch(q){case 438:return A.bL(a,A.jo(A.y(s)+" (Error "+q+")",null))
case 445:case 5007:A.y(s)
return A.bL(a,new A.d4())}}if(a instanceof TypeError){p=$.lU()
o=$.lV()
n=$.lW()
m=$.lX()
l=$.m_()
k=$.m0()
j=$.lZ()
$.lY()
i=$.m2()
h=$.m1()
g=p.an(s)
if(g!=null)return A.bL(a,A.jo(A.C(s),g))
else{g=o.an(s)
if(g!=null){g.method="call"
return A.bL(a,A.jo(A.C(s),g))}else if(n.an(s)!=null||m.an(s)!=null||l.an(s)!=null||k.an(s)!=null||j.an(s)!=null||m.an(s)!=null||i.an(s)!=null||h.an(s)!=null){A.C(s)
return A.bL(a,new A.d4())}}return A.bL(a,new A.en(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.d9()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bL(a,new A.b1(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.d9()
return a},
bs(a){var s
if(a instanceof A.cN)return a.b
if(a==null)return new A.dA(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dA(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
iS(a){if(a==null)return J.aw(a)
if(typeof a=="object")return A.d5(a)
return J.aw(a)},
p_(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.p(0,a[s],a[r])}return b},
oh(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.hd("Unsupported number of arguments for wrapped closure"))},
cG(a,b){var s=a.$identity
if(!!s)return s
s=A.oU(a,b)
a.$identity=s
return s},
oU(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.oh)},
mw(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.eg().constructor.prototype):Object.create(new A.cg(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ko(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.ms(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ko(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
ms(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.mp)}throw A.f("Error in functionType of tearoff")},
mt(a,b,c,d){var s=A.kn
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ko(a,b,c,d){if(c)return A.mv(a,b,d)
return A.mt(b.length,d,a,b)},
mu(a,b,c,d){var s=A.kn,r=A.mq
switch(b?-1:a){case 0:throw A.f(new A.ee("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
mv(a,b,c){var s,r
if($.kl==null)$.kl=A.kk("interceptor")
if($.km==null)$.km=A.kk("receiver")
s=b.length
r=A.mu(s,c,a,b)
return r},
k_(a){return A.mw(a)},
mp(a,b){return A.dH(v.typeUniverse,A.cb(a.a),b)},
kn(a){return a.a},
mq(a){return a.b},
kk(a){var s,r,q,p=new A.cg("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.ax("Field name "+a+" not found.",null))},
iG(a){return v.getIsolateTag(a)},
O(){throw A.f(new A.eI(null))},
qd(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
p9(a){var s,r,q,p,o,n=A.C($.lD.$1(a)),m=$.iF[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iN[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.id($.lx.$2(a,n))
if(q!=null){m=$.iF[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iN[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.iQ(s)
$.iF[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.iN[n]=s
return s}if(p==="-"){o=A.iQ(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.lG(a,s)
if(p==="*")throw A.f(A.kN(n))
if(v.leafTags[n]===true){o=A.iQ(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.lG(a,s)},
lG(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.k3(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
iQ(a){return J.k3(a,!1,null,!!a.$iaB)},
pb(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.iQ(s)
else return J.k3(s,c,null,null)},
p4(){if(!0===$.k1)return
$.k1=!0
A.p5()},
p5(){var s,r,q,p,o,n,m,l
$.iF=Object.create(null)
$.iN=Object.create(null)
A.p3()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.lH.$1(o)
if(n!=null){m=A.pb(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
p3(){var s,r,q,p,o,n,m=B.I()
m=A.cF(B.J,A.cF(B.K,A.cF(B.x,A.cF(B.x,A.cF(B.L,A.cF(B.M,A.cF(B.N(B.w),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.lD=new A.iJ(p)
$.lx=new A.iK(o)
$.lH=new A.iL(n)},
cF(a,b){return a(b)||b},
nw(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.l(r,b[s]))return!1}return!0},
oV(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ks(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.H("Illegal RegExp pattern ("+String(o)+")",a,null))},
ph(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dp:function dp(a){this.a=a},
cv:function cv(a){this.a=a},
dq:function dq(a){this.a=a},
dr:function dr(a){this.a=a},
cw:function cw(a){this.a=a},
ds:function ds(a){this.a=a},
N:function N(a,b){this.a=a
this.b=b},
cx:function cx(a,b){this.a=a
this.b=b},
dt:function dt(a,b){this.a=a
this.b=b},
aN:function aN(a,b,c){this.a=a
this.b=b
this.c=c},
du:function du(a,b,c){this.a=a
this.b=b
this.c=c},
cy:function cy(a,b,c){this.a=a
this.b=b
this.c=c},
c3:function c3(a,b,c){this.a=a
this.b=b
this.c=c},
cz:function cz(a,b,c){this.a=a
this.b=b
this.c=c},
aO:function aO(a){this.a=a},
dv:function dv(a){this.a=a},
dw:function dw(a){this.a=a},
cA:function cA(a){this.a=a},
dx:function dx(a){this.a=a},
bI:function bI(a){this.a=a},
di:function di(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cL:function cL(){},
S:function S(a,b,c){this.a=a
this.b=b
this.$ti=c},
fr:function fr(a){this.a=a},
d8:function d8(){},
fK:function fK(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
d4:function d4(){},
e0:function e0(a,b,c){this.a=a
this.b=b
this.c=c},
en:function en(a){this.a=a},
fo:function fo(a){this.a=a},
cN:function cN(a,b){this.a=a
this.b=b},
dA:function dA(a){this.a=a
this.b=null},
bu:function bu(){},
dO:function dO(){},
dP:function dP(){},
ek:function ek(){},
eg:function eg(){},
cg:function cg(a,b){this.a=a
this.b=b},
ee:function ee(a){this.a=a},
eI:function eI(a){this.a=a},
ba:function ba(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f7:function f7(a){this.a=a},
fc:function fc(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
X:function X(a,b){this.a=a
this.$ti=b},
cT:function cT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
fd:function fd(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bc:function bc(a,b){this.a=a
this.$ti=b},
cS:function cS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
an:function an(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iJ:function iJ(a){this.a=a},
iK:function iK(a){this.a=a},
iL:function iL(a){this.a=a},
I:function I(){},
bH:function bH(){},
cu:function cu(){},
b6:function b6(){},
ak:function ak(){},
e_:function e_(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
dj:function dj(a){this.b=a},
ep:function ep(a,b,c){this.a=a
this.b=b
this.c=c},
cp:function cp(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
pn(a){throw A.a0(A.kt(a),new Error())},
Q(){throw A.a0(A.mK(""),new Error())},
P(){throw A.a0(A.kt(""),new Error())},
et(){var s=new A.fW()
return s.b=s},
fW:function fW(){this.b=null},
c5(a,b,c){},
ae(a){return a},
mR(a,b,c){A.c5(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
jr(a){return new Float32Array(a)},
e4(a){return new Float32Array(A.ae(a))},
kx(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,8)
return new Float64Array(a,b,c)},
js(a){return new Int32Array(a)},
cY(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Int32Array(a,b,c)},
ky(a){return new Uint32Array(a)},
jt(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
kz(a){return new Uint8Array(a)},
ju(a,b,c){A.c5(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bq(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.eR(b,a))},
bz:function bz(){},
ci:function ci(){},
d1:function d1(){},
i7:function i7(a){this.a=a},
e3:function e3(){},
af:function af(){},
d_:function d_(){},
d0:function d0(){},
cj:function cj(){},
cW:function cW(){},
e5:function e5(){},
cX:function cX(){},
cZ:function cZ(){},
e7:function e7(){},
d2:function d2(){},
d3:function d3(){},
bV:function bV(){},
e6:function e6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dk:function dk(){},
dl:function dl(){},
dm:function dm(){},
dn:function dn(){},
jz(a,b){var s=b.c
return s==null?b.c=A.dF(a,"az",[b.x]):s},
kD(a){var s=a.w
if(s===6||s===7)return A.kD(a.x)
return s===11||s===12},
n2(a){return a.as},
b8(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
eS(a){return A.i6(v.typeUniverse,a,!1)},
c7(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.c7(a1,s,a3,a4)
if(r===s)return a2
return A.kZ(a1,r,!0)
case 7:s=a2.x
r=A.c7(a1,s,a3,a4)
if(r===s)return a2
return A.kY(a1,r,!0)
case 8:q=a2.y
p=A.cD(a1,q,a3,a4)
if(p===q)return a2
return A.dF(a1,a2.x,p)
case 9:o=a2.x
n=A.c7(a1,o,a3,a4)
m=a2.y
l=A.cD(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.jL(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cD(a1,j,a3,a4)
if(i===j)return a2
return A.l_(a1,k,i)
case 11:h=a2.x
g=A.c7(a1,h,a3,a4)
f=a2.y
e=A.oI(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.kX(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cD(a1,d,a3,a4)
o=a2.x
n=A.c7(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.jM(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.dN("Attempted to substitute unexpected RTI kind "+a0))}},
cD(a,b,c,d){var s,r,q,p,o=b.length,n=A.ia(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.c7(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
oJ(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.ia(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.c7(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
oI(a,b,c,d){var s,r=b.a,q=A.cD(a,r,c,d),p=b.b,o=A.cD(a,p,c,d),n=b.c,m=A.oJ(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.ez()
s.a=q
s.b=o
s.c=m
return s},
h(a,b){a[v.arrayRti]=b
return a},
lA(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.p2(s)
return a.$S()}return null},
p6(a,b){var s
if(A.kD(b))if(a instanceof A.bu){s=A.lA(a)
if(s!=null)return s}return A.cb(a)},
cb(a){if(a instanceof A.e)return A.o(a)
if(Array.isArray(a))return A.a3(a)
return A.jP(J.aH(a))},
a3(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
o(a){var s=a.$ti
return s!=null?s:A.jP(a)},
jP(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.oe(a,s)},
oe(a,b){var s=a instanceof A.bu?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.nH(v.typeUniverse,s.name)
b.$ccache=r
return r},
p2(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.i6(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iI(a){return A.c9(A.o(a))},
jX(a){var s
if(a instanceof A.I)return A.oZ(a.$r,a.aX())
s=a instanceof A.bu?A.lA(a):null
if(s!=null)return s
if(t.dm.b(a))return J.mi(a).a
if(Array.isArray(a))return A.a3(a)
return A.cb(a)},
c9(a){var s=a.r
return s==null?a.r=new A.i5(a):s},
oZ(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.dH(v.typeUniverse,A.jX(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.l1(v.typeUniverse,s,A.jX(q[r]))}return A.dH(v.typeUniverse,s,a)},
b0(a){return A.c9(A.i6(v.typeUniverse,a,!1))},
od(a){var s=this
s.b=A.oG(s)
return s.b(a)},
oG(a){var s,r,q,p,o
if(a===t.K)return A.on
if(A.cc(a))return A.or
s=a.w
if(s===6)return A.ob
if(s===1)return A.lm
if(s===7)return A.oi
r=A.oF(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cc)){a.f="$i"+q
if(q==="v")return A.ol
if(a===t.m)return A.ok
return A.oq}}else if(s===10){p=A.oV(a.x,a.y)
o=p==null?A.lm:p
return o==null?A.aY(o):o}return A.o9},
oF(a){if(a.w===8){if(a===t.S)return A.n
if(a===t.i||a===t.q)return A.om
if(a===t.N)return A.op
if(a===t.y)return A.b_}return null},
oc(a){var s=this,r=A.o8
if(A.cc(s))r=A.nS
else if(s===t.K)r=A.aY
else if(A.cH(s)){r=A.oa
if(s===t.h6)r=A.nQ
else if(s===t.dk)r=A.id
else if(s===t.fQ)r=A.nO
else if(s===t.cg)r=A.l7
else if(s===t.cD)r=A.nP
else if(s===t.an)r=A.nR}else if(s===t.S)r=A.j
else if(s===t.N)r=A.C
else if(s===t.y)r=A.aQ
else if(s===t.q)r=A.dI
else if(s===t.i)r=A.Z
else if(s===t.m)r=A.u
s.a=r
return s.a(a)},
o9(a){var s=this
if(a==null)return A.cH(s)
return A.lF(v.typeUniverse,A.p6(a,s),s)},
ob(a){if(a==null)return!0
return this.x.b(a)},
oq(a){var s,r=this
if(a==null)return A.cH(r)
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aH(a)[s]},
ol(a){var s,r=this
if(a==null)return A.cH(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aH(a)[s]},
ok(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.e)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ll(a){if(typeof a=="object"){if(a instanceof A.e)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
o8(a){var s=this
if(a==null){if(A.cH(s))return a}else if(s.b(a))return a
throw A.a0(A.lc(a,s),new Error())},
oa(a){var s=this
if(a==null||s.b(a))return a
throw A.a0(A.lc(a,s),new Error())},
lc(a,b){return new A.cB("TypeError: "+A.kP(a,A.ao(b,null)))},
oT(a,b,c,d){if(A.lF(v.typeUniverse,a,b))return a
throw A.a0(A.nz("The type argument '"+A.ao(a,null)+"' is not a subtype of the type variable bound '"+A.ao(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
kP(a,b){return A.eY(a)+": type '"+A.ao(A.jX(a),null)+"' is not a subtype of type '"+b+"'"},
nz(a){return new A.cB("TypeError: "+a)},
aP(a,b){return new A.cB("TypeError: "+A.kP(a,b))},
oi(a){var s=this
return s.x.b(a)||A.jz(v.typeUniverse,s).b(a)},
on(a){return a!=null},
aY(a){if(a!=null)return a
throw A.a0(A.aP(a,"Object"),new Error())},
or(a){return!0},
nS(a){return a},
lm(a){return!1},
b_(a){return!0===a||!1===a},
aQ(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a0(A.aP(a,"bool"),new Error())},
nO(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a0(A.aP(a,"bool?"),new Error())},
Z(a){if(typeof a=="number")return a
throw A.a0(A.aP(a,"double"),new Error())},
nP(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aP(a,"double?"),new Error())},
n(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a0(A.aP(a,"int"),new Error())},
nQ(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a0(A.aP(a,"int?"),new Error())},
om(a){return typeof a=="number"},
dI(a){if(typeof a=="number")return a
throw A.a0(A.aP(a,"num"),new Error())},
l7(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aP(a,"num?"),new Error())},
op(a){return typeof a=="string"},
C(a){if(typeof a=="string")return a
throw A.a0(A.aP(a,"String"),new Error())},
id(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a0(A.aP(a,"String?"),new Error())},
u(a){if(A.ll(a))return a
throw A.a0(A.aP(a,"JSObject"),new Error())},
nR(a){if(a==null)return a
if(A.ll(a))return a
throw A.a0(A.aP(a,"JSObject?"),new Error())},
lt(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ao(a[q],b)
return s},
oA(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.lt(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ao(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
li(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.h([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.l(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.ao(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.ao(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.ao(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.ao(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.ao(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
ao(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.ao(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.ao(a.x,b)+">"
if(l===8){p=A.oK(a.x)
o=a.y
return o.length>0?p+("<"+A.lt(o,b)+">"):p}if(l===10)return A.oA(a,b)
if(l===11)return A.li(a,b,null)
if(l===12)return A.li(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
oK(a){var s=A.lI(a)
if(s!=null)return s
return"minified:"+a},
nI(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
nH(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.i6(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dG(a,5,"#")
q=A.ia(s)
for(p=0;p<s;++p)q[p]=r
o=A.dF(a,b,q)
n[b]=o
return o}else return m},
nG(a,b){return A.l3(a.tR,b)},
nF(a,b){return A.l3(a.eT,b)},
i6(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.l0(a,null,b,!1)
r.set(b,s)
return s},
dH(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.l0(a,b,c,!0)
q.set(c,r)
return r},
l1(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.jL(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
l0(a,b,c,d){return A.nu(A.no(a,b,c,d))},
bK(a,b){b.a=A.oc
b.b=A.od
return b},
dG(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aS(null,null)
s.w=b
s.as=c
r=A.bK(a,s)
a.eC.set(c,r)
return r},
kZ(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.nD(a,b,r,c)
a.eC.set(r,s)
return s},
nD(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cc(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.cH(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.aS(null,null)
q.w=6
q.x=b
q.as=c
return A.bK(a,q)},
kY(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.nB(a,b,r,c)
a.eC.set(r,s)
return s},
nB(a,b,c,d){var s,r
if(d){s=b.w
if(A.cc(b)||b===t.K)return b
else if(s===1)return A.dF(a,"az",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.aS(null,null)
r.w=7
r.x=b
r.as=c
return A.bK(a,r)},
nE(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aS(null,null)
s.w=13
s.x=b
s.as=q
r=A.bK(a,s)
a.eC.set(q,r)
return r},
dE(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
nA(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dF(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dE(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aS(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bK(a,r)
a.eC.set(p,q)
return q},
jL(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dE(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aS(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bK(a,o)
a.eC.set(q,n)
return n},
l_(a,b,c){var s,r,q="+"+(b+"("+A.dE(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aS(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bK(a,s)
a.eC.set(q,r)
return r},
kX(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dE(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dE(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.nA(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aS(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bK(a,p)
a.eC.set(r,o)
return o},
jM(a,b,c,d){var s,r=b.as+("<"+A.dE(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.nC(a,b,c,r,d)
a.eC.set(r,s)
return s},
nC(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.ia(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.c7(a,b,r,0)
m=A.cD(a,c,r,0)
return A.jM(a,n,m,c!==m)}}l=new A.aS(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bK(a,l)},
no(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
nu(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.nq(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.kU(a,r,l,k,!1)
else if(q===46)r=A.kU(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.c2(a.u,a.e,k.pop()))
break
case 94:k.push(A.nE(a.u,k.pop()))
break
case 35:k.push(A.dG(a.u,5,"#"))
break
case 64:k.push(A.dG(a.u,2,"@"))
break
case 126:k.push(A.dG(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.ns(a,k)
break
case 38:A.nr(a,k)
break
case 63:p=a.u
k.push(A.kZ(p,A.c2(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.kY(p,A.c2(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.np(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.kV(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.nv(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.c2(a.u,a.e,m)},
nq(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
kU(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.nI(s,o.x)[p]
if(n==null)A.z('No "'+p+'" in "'+A.n2(o)+'"')
d.push(A.dH(s,o,n))}else d.push(p)
return m},
ns(a,b){var s,r=a.u,q=A.kT(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dF(r,p,q))
else{s=A.c2(r,a.e,p)
switch(s.w){case 11:b.push(A.jM(r,s,q,a.n))
break
default:b.push(A.jL(r,s,q))
break}}},
np(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.kT(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.c2(p,a.e,o)
q=new A.ez()
q.a=s
q.b=n
q.c=m
b.push(A.kX(p,r,q))
return
case-4:b.push(A.l_(p,b.pop(),s))
return
default:throw A.f(A.dN("Unexpected state under `()`: "+A.y(o)))}},
nr(a,b){var s=b.pop()
if(0===s){b.push(A.dG(a.u,1,"0&"))
return}if(1===s){b.push(A.dG(a.u,4,"1&"))
return}throw A.f(A.dN("Unexpected extended operation "+A.y(s)))},
kT(a,b){var s=b.splice(a.p)
A.kV(a.u,a.e,s)
a.p=b.pop()
return s},
c2(a,b,c){if(typeof c=="string")return A.dF(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.nt(a,b,c)}else return c},
kV(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.c2(a,b,c[s])},
nv(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.c2(a,b,c[s])},
nt(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.dN("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.dN("Bad index "+c+" for "+b.u(0)))},
lF(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a5(a,b,null,c,null)
r.set(c,s)}return s},
a5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cc(d))return!0
s=b.w
if(s===4)return!0
if(A.cc(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a5(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.a5(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a5(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a5(a,b.x,c,d,e))return!1
return A.a5(a,A.jz(a,b),c,d,e)}if(s===6)return A.a5(a,p,c,d,e)&&A.a5(a,b.x,c,d,e)
if(q===7){if(A.a5(a,b,c,d.x,e))return!0
return A.a5(a,b,c,A.jz(a,d),e)}if(q===6)return A.a5(a,b,c,p,e)||A.a5(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.a5(a,j,c,i,e)||!A.a5(a,i,e,j,c))return!1}return A.lk(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.lk(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.oj(a,b,c,d,e)}if(o&&q===10)return A.oo(a,b,c,d,e)
return!1},
lk(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a5(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.a5(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a5(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a5(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.a5(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
oj(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.dH(a,b,r[o])
return A.l6(a,p,null,c,d.y,e)}return A.l6(a,b.y,null,c,d.y,e)},
l6(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a5(a,b[s],d,e[s],f))return!1
return!0},
oo(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a5(a,r[s],c,q[s],e))return!1
return!0},
cH(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.cc(a))if(s!==6)r=s===7&&A.cH(a.x)
return r},
cc(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
l3(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
ia(a){return a>0?new Array(a):v.typeUniverse.sEA},
aS:function aS(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ez:function ez(){this.c=this.b=this.a=null},
i5:function i5(a){this.a=a},
ew:function ew(){},
cB:function cB(a){this.a=a},
ng(){var s,r,q
if(self.scheduleImmediate!=null)return A.oM()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cG(new A.fS(s),1)).observe(r,{childList:true})
return new A.fR(s,r,q)}else if(self.setImmediate!=null)return A.oN()
return A.oO()},
nh(a){self.scheduleImmediate(A.cG(new A.fT(t.O.a(a)),0))},
ni(a){self.setImmediate(A.cG(new A.fU(t.O.a(a)),0))},
nj(a){t.O.a(a)
A.nx(0,a)},
nx(a,b){var s=new A.i2()
s.eE(a,b)
return s},
ln(a){return new A.eq(new A.M($.F,a.i("M<0>")),a.i("eq<0>"))},
la(a,b){a.$2(0,null)
b.b=!0
return b.a},
ie(a,b){A.nT(a,b)},
l9(a,b){var s,r=b.$ti
r.i("1/").a(a)
s=b.a
if(r.i("az<1>").b(a))s.cS(a)
else s.cV(a)},
l8(a,b){var s=A.al(a),r=A.bs(a),q=A.lj(s,r)
s=new A.ay(s,r)
r=b.b
q=b.a
if(r)q.bl(s)
else q.bj(s)},
nT(a,b){var s,r,q=new A.ig(b),p=new A.ih(b)
if(a instanceof A.M)a.dC(q,p,t.z)
else{s=t.z
if(a instanceof A.M)a.cz(q,p,s)
else{r=new A.M($.F,t._)
r.a=8
r.c=a
r.dC(q,p,s)}}},
lw(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.F
return r.c5(r,t.as.a(new A.iD(s)),t.H,t.S,t.z)},
je(a){var s
if(t.U.b(a)){s=a.gaW()
if(s!=null)return s}return B.q},
lj(a,b){var s=$.F
if(s===B.i)return null
s.f7(s,a,b)
return null},
of(a,b){if($.F!==B.i)A.lj(a,b)
if(t.U.b(a)){b=a.gaW()
if(b==null){A.mZ(a,B.q)
b=B.q}}else b=B.q
return new A.ay(a,b)},
jF(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.n3()
b.bj(new A.ay(new A.b1(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.di(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b_()
b.bk(n.a)
A.c0(b,p)
return}b.a^=2
o=b.b
o.b1(o,new A.hy(n,b))},
c0(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aY(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.c0(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.F
if(h!==i)$.F=i
else h=null
d=d.c
if((d&15)===8)new A.hC(q,e,n).$0()
else if(o){if((d&1)!==0)new A.hB(q,j).$0()}else if((d&2)!==0)new A.hA(e,q).$0()
if(h!=null)$.F=h
d=q.c
if(d instanceof A.M){p=q.a.$ti
p=p.i("az<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bw(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.jF(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bw(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
oB(a,b){var s=t.Q
if(s.b(a))return b.c5(b,s.a(a),t.z,t.K,t.l)
s=t.w
if(s.b(a))return b.bv(b,s.a(a),t.z,t.K)
throw A.f(A.kh(a,"onError",u.c))},
ou(){var s,r
for(s=$.cC;s!=null;s=$.cC){$.dL=null
r=s.b
$.cC=r
if(r==null)$.dK=null
s.a.$0()}},
oH(){$.jQ=!0
try{A.ou()}finally{$.dL=null
$.jQ=!1
if($.cC!=null)$.kb().$1(A.ly())}},
lu(a){var s=new A.er(a),r=$.dK
if(r==null){$.cC=$.dK=s
if(!$.jQ)$.kb().$1(A.ly())}else $.dK=r.b=s},
oE(a){var s,r,q,p=$.cC
if(p==null){A.lu(a)
$.dL=$.dK
return}s=new A.er(a)
r=$.dL
if(r==null){s.b=p
$.cC=$.dL=s}else{q=r.b
s.b=q
$.dL=r.b=s
if(q==null)$.dK=s}},
pj(a){var s=$.F
if(B.i===s){A.jT(B.i,a)
return}A.jT(s,s.bu(s,a,t.H))
return},
pG(a,b){A.jZ(a,"stream",t.K)
return new A.eF(b.i("eF<0>"))},
jU(a){return},
nk(a,b){if(b==null)b=A.oQ()
if(t.da.b(b))return a.c5(a,t.Q.a(b),t.z,t.K,t.l)
if(t.d5.b(b))return a.bv(a,t.w.a(b),t.z,t.K)
throw A.f(A.ax("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
ow(a,b){var s=$.F
s.aY(s,a,b)},
ov(){},
oD(a,b){A.oE(new A.is(a,b))},
jT(a,b){if(B.i!==a)b=a.h1(b,t.H)
A.lu(b)},
fS:function fS(a){this.a=a},
fR:function fR(a,b,c){this.a=a
this.b=b
this.c=c},
fT:function fT(a){this.a=a},
fU:function fU(a){this.a=a},
i2:function i2(){},
i3:function i3(a,b){this.a=a
this.b=b},
eq:function eq(a,b){this.a=a
this.b=!1
this.$ti=b},
ig:function ig(a){this.a=a},
ih:function ih(a){this.a=a},
iD:function iD(a){this.a=a},
ay:function ay(a,b){this.a=a
this.b=b},
eu:function eu(){},
dg:function dg(a,b){this.a=a
this.$ti=b},
bj:function bj(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
M:function M(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
hv:function hv(a,b){this.a=a
this.b=b},
hz:function hz(a,b){this.a=a
this.b=b},
hy:function hy(a,b){this.a=a
this.b=b},
hx:function hx(a,b){this.a=a
this.b=b},
hw:function hw(a,b){this.a=a
this.b=b},
hC:function hC(a,b,c){this.a=a
this.b=b
this.c=c},
hD:function hD(a,b){this.a=a
this.b=b},
hE:function hE(a){this.a=a},
hB:function hB(a,b){this.a=a
this.b=b},
hA:function hA(a,b){this.a=a
this.b=b},
er:function er(a){this.a=a
this.b=null},
da:function da(){},
fC:function fC(a,b){this.a=a
this.b=b},
fD:function fD(a,b){this.a=a
this.b=b},
dB:function dB(){},
i_:function i_(a){this.a=a},
hZ:function hZ(a){this.a=a},
es:function es(){},
cq:function cq(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
cr:function cr(a,b){this.a=a
this.$ti=b},
cs:function cs(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
dh:function dh(){},
fV:function fV(a){this.a=a},
dD:function dD(){},
bG:function bG(){},
bZ:function bZ(a,b){this.b=a
this.a=null
this.$ti=b},
ev:function ev(){},
aV:function aV(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
hW:function hW(a,b){this.a=a
this.b=b},
eF:function eF(a){this.$ti=a},
fP:function fP(){},
fQ:function fQ(a,b,c){this.a=a
this.b=b
this.c=c},
is:function is(a,b){this.a=a
this.b=b},
mL(a,b,c){return b.i("@<0>").T(c).i("jp<1,2>").a(A.p_(a,new A.ba(b.i("@<0>").T(c).i("ba<1,2>"))))},
a_(a,b){return new A.ba(a.i("@<0>").T(b).i("ba<1,2>"))},
mM(a){return new A.bl(a.i("bl<0>"))},
jq(a){return new A.bl(a.i("bl<0>"))},
jH(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
kw(a){var s,r
if(A.k2(a))return"{...}"
s=new A.cn("")
try{r={}
B.a.l($.aG,a)
s.a+="{"
r.a=!0
a.aJ(0,new A.fh(r,s))
s.a+="}"}finally{if(0>=$.aG.length)return A.a($.aG,-1)
$.aG.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bl:function bl(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
c1:function c1(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eD:function eD(a){this.a=a
this.c=this.b=null},
bm:function bm(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
L:function L(){},
x:function x(){},
ff:function ff(a){this.a=a},
fg:function fg(a){this.a=a},
fh:function fh(a,b){this.a=a
this.b=b},
bf:function bf(){},
dy:function dy(){},
ox(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.al(r)
q=A.H(String(s),null,null)
throw A.f(q)}q=A.ij(p)
return q},
ij(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.eB(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.ij(a[s])
return a},
nK(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.m8()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
nJ(a,b,c,d){var s=a?$.m7():$.m6()
if(s==null)return null
if(0===c&&d===b.length)return A.l2(s,b)
return A.l2(s,b.subarray(c,d))},
l2(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
nL(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
eB:function eB(a,b){this.a=a
this.b=b
this.c=null},
hO:function hO(a){this.a=a},
eC:function eC(a){this.a=a},
i9:function i9(){},
i8:function i8(){},
dQ:function dQ(){},
dS:function dS(){},
e1:function e1(){},
f8:function f8(a){this.a=a},
eJ:function eJ(a){this.a=a
this.b=16
this.c=0},
p7(a,b){var s=A.kB(a,b)
if(s!=null)return s
throw A.f(A.H(a,null,null))},
lB(a){var s=A.jw(a)
if(s!=null)return s
throw A.f(A.H("Invalid double",a,null))},
my(a,b){a=A.a0(a,new Error())
if(a==null)a=A.aY(a)
a.stack=b.u(0)
throw a},
ku(a,b,c,d){var s,r=c?J.mF(a,d):J.mE(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
mN(a,b,c){var s,r,q=A.h([],c.i("w<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a4)(a),++r)B.a.l(q,c.a(a[r]))
q.$flags=1
return q},
by(a,b){var s,r
if(Array.isArray(a))return A.h(a.slice(0),b.i("w<0>"))
s=A.h([],b.i("w<0>"))
for(r=J.ce(a);r.v();)B.a.l(s,r.gC())
return s},
ei(a,b,c){var s,r
A.jy(b,"start")
s=c-b
if(s<0)throw A.f(A.ar(c,b,null,"end",null))
if(s===0)return""
r=A.n4(a,b,c)
return r},
n4(a,b,c){var s=a.length
if(b>=s)return""
return A.mY(a,b,c==null||c>s?s:c)},
ed(a){return new A.e_(a,A.ks(a,!1,!0,!1,!1,""))},
kF(a,b,c){var s=J.ce(b)
if(!s.v())return a
if(c.length===0){do a+=A.y(s.gC())
while(s.v())}else{a+=A.y(s.gC())
while(s.v())a=a+c+A.y(s.gC())}return a},
n3(){return A.bs(new Error())},
eY(a){if(typeof a=="number"||A.b_(a)||a==null)return J.bN(a)
if(typeof a=="string")return JSON.stringify(a)
return A.kC(a)},
mz(a,b){A.jZ(a,"error",t.K)
A.jZ(b,"stackTrace",t.l)
A.my(a,b)},
dN(a){return new A.cJ(a)},
ax(a,b){return new A.b1(!1,null,b,a)},
kh(a,b,c){return new A.b1(!0,a,b,c)},
n_(a){var s=null
return new A.be(s,s,!1,s,s,a)},
n0(a,b){return new A.be(null,null,!0,a,b,"Value not in range")},
ar(a,b,c,d,e){return new A.be(b,c,!0,a,d,"Invalid value")},
bB(a,b,c){if(0>a||a>c)throw A.f(A.ar(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.ar(b,a,c,"end",null))
return b}return c},
jy(a,b){if(a<0)throw A.f(A.ar(a,0,null,b,null))
return a},
kq(a,b,c,d){return new A.dU(b,!0,a,d,"Index out of range")},
bX(a){return new A.dd(a)},
kN(a){return new A.em(a)},
aF(a){return new A.bC(a)},
aR(a){return new A.dR(a)},
H(a,b,c){return new A.a1(a,b,c)},
mD(a,b,c){var s,r
if(A.k2(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.h([],t.s)
B.a.l($.aG,a)
try{A.os(a,s)}finally{if(0>=$.aG.length)return A.a($.aG,-1)
$.aG.pop()}r=A.kF(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
jm(a,b,c){var s,r
if(A.k2(a))return b+"..."+c
s=new A.cn(b)
B.a.l($.aG,a)
try{r=s
r.a=A.kF(r.a,a,", ")}finally{if(0>=$.aG.length)return A.a($.aG,-1)
$.aG.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
os(a,b){var s,r,q,p,o,n,m,l=a.gG(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.v())return
s=A.y(l.gC())
B.a.l(b,s)
k+=s.length+2;++j}if(!l.v()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gC();++j
if(!l.v()){if(j<=4){B.a.l(b,A.y(p))
return}r=A.y(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gC();++j
for(;l.v();p=o,o=n){n=l.gC();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.l(b,"...")
return}}q=A.y(p)
r=A.y(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.l(b,m)
B.a.l(b,q)
B.a.l(b,r)},
e8(a,b,c,d){var s
if(B.l===c){s=J.aw(a)
b=J.aw(b)
return A.fI(A.bg(A.bg($.eU(),s),b))}if(B.l===d){s=J.aw(a)
b=J.aw(b)
c=J.aw(c)
return A.fI(A.bg(A.bg(A.bg($.eU(),s),b),c))}s=J.aw(a)
b=J.aw(b)
c=J.aw(c)
d=J.aw(d)
d=A.fI(A.bg(A.bg(A.bg(A.bg($.eU(),s),b),c),d))
return d},
mU(a){var s,r,q=$.eU()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a4)(a),++r)q=A.bg(q,J.aw(a[r]))
return A.fI(q)},
hc:function hc(){},
R:function R(){},
cJ:function cJ(a){this.a=a},
bh:function bh(){},
b1:function b1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
be:function be(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dU:function dU(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dd:function dd(a){this.a=a},
em:function em(a){this.a=a},
bC:function bC(a){this.a=a},
dR:function dR(a){this.a=a},
e9:function e9(){},
d9:function d9(){},
hd:function hd(a){this.a=a},
a1:function a1(a,b,c){this.a=a
this.b=b
this.c=c},
m:function m(){},
aK:function aK(a,b,c){this.a=a
this.b=b
this.$ti=c},
a2:function a2(){},
e:function e(){},
eG:function eG(){},
fB:function fB(){this.b=this.a=0},
cn:function cn(a){this.a=a},
o0(a,b){var s,r,q
if(t.gd.b(a))return a
s=t.g.a(v.G.Error)
r=A.y(a)
r=A.oS(s,["Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+r],t.m)
if(t.aX.b(a))A.z("Attempting to box non-Dart object.")
q={}
q[$.m9()]=a
r.error=q
r.stack=b.u(0)
return r},
mA(a,b){var s,r=v.G.Promise,q=new A.f2(a)
if(typeof q=="function")A.z(A.ax("Attempting to rewrap a JS function.",null))
s=function(c,d){return function(e,f){return c(d,e,f,arguments.length)}}(A.nW,q)
s[$.j6()]=q
return A.u(new r(s))},
fn:function fn(a){this.a=a},
f2:function f2(a){this.a=a},
f0:function f0(a){this.a=a},
f1:function f1(a){this.a=a},
nV(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
nW(a,b,c,d){t.Z.a(a)
A.j(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
c8(a,b,c,d){return d.a(a[b].apply(a,c))},
oS(a,b,c){var s,r
if(b==null)return c.a(new a())
if(b instanceof Array)switch(b.length){case 0:return c.a(new a())
case 1:return c.a(new a(b[0]))
case 2:return c.a(new a(b[0],b[1]))
case 3:return c.a(new a(b[0],b[1],b[2]))
case 4:return c.a(new a(b[0],b[1],b[2],b[3]))}s=[null]
B.a.ae(s,b)
r=a.bind.apply(a,s)
String(r)
return c.a(new r())},
k4(a,b){var s=new A.M($.F,b.i("M<0>")),r=new A.dg(s,b.i("dg<0>"))
a.then(A.cG(new A.iT(r,b),1),A.cG(new A.iU(r),1))
return s},
iT:function iT(a,b){this.a=a
this.b=b},
iU:function iU(a){this.a=a},
f3:function f3(){},
f4:function f4(a,b,c){this.a=a
this.b=b
this.c=c},
hF:function hF(){},
hH:function hH(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hG:function hG(a){this.a=a},
jh(a,b){var s=new A.f5()
s.eC(a,b)
return s},
f5:function f5(){this.a=$
this.b=0
this.c=2147483647},
fO:function fO(){},
ib:function ib(){},
ic:function ic(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eo:function eo(a){this.a=a
this.c=this.b=0},
dV:function dV(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.w=_.r=0},
oW(a,b,c){var s,r="The decoded data is larger than the ",q=new A.e2(a,b,a.a),p=null
try{p=c.$1(q)}catch(s){if(q.e)throw A.f(A.jd(r+b+" bytes allowed"))
throw s}if(q.e)throw A.f(A.jd(r+b+" bytes allowed"))
return p},
e2:function e2(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
jc(a){return new A.cf(a,null,null)},
jb(a){return new A.cI(a,null,null)},
jd(a){return new A.dM(a,null,null)},
cf:function cf(a,b,c){this.a=a
this.b=b
this.c=c},
cI:function cI(a,b,c){this.a=a
this.b=b
this.c=c},
dM:function dM(a,b,c){this.a=a
this.b=b
this.c=c},
cK:function cK(a,b){this.a=a
this.b=b},
ef:function ef(a,b,c){var _=this
_.b=a
_.c=0
_.e=b
_.f=0
_.r=null
_.a=c},
lE(a,b,c,d){var s,r,q,p=c,o=new A.ha($.jN)
$.jN=o
try{if(d.$0())return!0
if(p){r=A.jc("Invalid "+a+" data")
throw A.f(r)}return!1}catch(q){s=A.al(q)
r=s
if(!(r instanceof A.cf||r instanceof A.cI||r instanceof A.a1||t.b8.b(r)||t.k.b(r)))throw q
r=s instanceof A.dM
if(r)throw q
if(s instanceof A.cI){if(b&&c)throw q
if(c){r=A.jc(s.a)
throw A.f(r)}return!1}if(s instanceof A.cf){if(p)throw q
return!1}if(p){r=A.jc("Invalid "+a+" data: "+A.y(s))
throw A.f(r)}return!1}finally{$.jN=o.a}},
ha:function ha(a){this.a=a},
ji(a,b,c,d){var s,r,q,p,o=new A.dW(b)
if(d==null)d=0
A.jy(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.ae(a))
p=J.cd(B.d.gal(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
dW:function dW(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
dX:function dX(){},
jv(a){var s=a==null?32768:a
return new A.bW(new Uint8Array(s),B.o)},
bW:function bW(a,b){this.b=0
this.c=a
this.a=b},
bA:function bA(){},
ml(){var s,r,q,p,o=new Uint32Array(256)
for(s=0;s<256;++s){for(r=s,q=0;q<8;++q){p=r>>>1
r=(r&1)!==0?(3988292384^p)>>>0:p}o[s]=r}return o},
mk(a){var s,r,q,p,o=new Uint32Array(2048)
B.m.A(o,0,256,a)
for(s=0;s<256;++s){r=a[s]
for(q=1;q<8;++q){r=(a[r&255]^r>>>8)>>>0
p=(q<<8|s)>>>0
if(!(p<2048))return A.a(o,p)
o[p]=r}}return o},
ki(a,b,c){var s,r,q,p,o,n,m,l,k=$.k6(),j=b+c,i=4294967295
if(c>=16){s=A.eX(a,b,j)
r=(c&4294967288)>>>0
for(q=0;q<r;){p=s.getUint32(q,!0)^i
o=s.getUint32(q+4,!0)
i=k[1792+(p&255)]^k[1536+(p>>>8&255)]^k[1280+(p>>>16&255)]^k[1024+(p>>>24&255)]^k[768+(o&255)]^k[512+(o>>>8&255)]^k[256+(o>>>16&255)]^k[o>>>24&255]
q+=8}n=b+q}else n=b
for(m=a.length;n<j;n=l){l=n+1
if(!(n<m))return A.a(a,n)
i=k[(i^a[n])&255]^i>>>8}return(i^4294967295)&2147483647},
J(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jf(a,b){return(B.b.dr(a,b)|B.b.eu(a,32-b))>>>0},
mn(a,b,c,d){var s,r,q,p,o,n,m,l=3266489917,k=d?1367130551:0,j=(2654435761^c^k)>>>0,i=b+c,h=(c&4294967292)>>>0
if(c>=16){s=A.eX(a,b,i)
for(r=0;r<h;){k=j+A.J(s.getUint32(r,!0),l)>>>0
j=A.J((k<<17|k>>>15)>>>0,668265263)
r+=4}q=b+r}else{h=b+h
for(k=a.length,q=b;q<h;){if(!(q<k))return A.a(a,q)
p=a[q]
o=q+1
if(!(o<k))return A.a(a,o)
o=a[o]
n=q+2
if(!(n<k))return A.a(a,n)
n=a[n]
m=q+3
if(!(m<k))return A.a(a,m)
m=j+A.J((p|o<<8|n<<16|a[m]<<24)>>>0,l)>>>0
j=A.J((m<<17|m>>>15)>>>0,668265263)
q+=4}}for(k=a.length;q<i;){if(!(q<k))return A.a(a,q)
p=j+A.J(a[q],374761393)>>>0
j=A.J((p<<11|p>>>21)>>>0,2654435761);++q}j=A.J((j^j>>>15)>>>0,2246822519)
j=A.J((j^j>>>13)>>>0,l)
return(j^j>>>16)>>>0},
mm(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=2654435761,b=3266489917,a=668265263,a0=a7?1367130551:0,a1=(2654435761^a6^a0)>>>0,a2=$.k6(),a3=(a6&4294967288)>>>0,a4=4294967295
if(a6>=16){s=A.eX(a5,0,a6)
for(r=0;r<a3;){q=s.getUint32(r,!0)
p=s.getUint32(r+4,!0)
o=q^a4
a4=a2[1792+(o&255)]^a2[1536+(o>>>8&255)]^a2[1280+(o>>>16&255)]^a2[1024+(o>>>24&255)]^a2[768+(p&255)]^a2[512+(p>>>8&255)]^a2[256+(p>>>16&255)]^a2[p>>>24&255]
a0=a1+A.J(q,b)>>>0
a0=A.J((a0<<17|a0>>>15)>>>0,a)+A.J(p,b)>>>0
a1=A.J((a0<<17|a0>>>15)>>>0,a)
r+=8}n=r+4
if(n<=a6){m=s.getUint32(r,!0)
a4=a2[(a4^m&255)&255]^a4>>>8
a4=a2[(a4^m>>>8&255)&255]^a4>>>8
a4=a2[(a4^m>>>16&255)&255]^a4>>>8
a4=a2[(a4^m>>>24&255)&255]^a4>>>8
a1=A.J(A.jf(a1+A.J(m,b)>>>0,17),a)
r=n}for(a0=a5.length;r<a6;r=n){n=r+1
if(!(r<a0))return A.a(a5,r)
l=a5[r]
a4=a2[(a4^l)&255]^a4>>>8
k=a1+A.J(l,374761393)>>>0
a1=A.J((k<<11|k>>>21)>>>0,c)}}else{j=(a6&4294967292)>>>0
for(a0=a5.length,r=0;r<j;){if(!(r<a0))return A.a(a5,r)
i=a5[r]
k=r+1
if(!(k<a0))return A.a(a5,k)
h=a5[k]
k=r+2
if(!(k<a0))return A.a(a5,k)
g=a5[k]
k=r+3
if(!(k<a0))return A.a(a5,k)
f=a5[k]
a4=a2[(a4^i)&255]^a4>>>8
a4=a2[(a4^h)&255]^a4>>>8
a4=a2[(a4^g)&255]^a4>>>8
a4=a2[(a4^f)&255]^a4>>>8
k=a1+A.J((i|h<<8|g<<16|f<<24)>>>0,b)>>>0
a1=A.J((k<<17|k>>>15)>>>0,a)
r+=4}for(;r<a6;r=n){n=r+1
if(!(r<a0))return A.a(a5,r)
l=a5[r]
a4=a2[(a4^l)&255]^a4>>>8
k=a1+A.J(l,374761393)>>>0
a1=A.J((k<<11|k>>>21)>>>0,c)}}e=(a4^4294967295)&2147483647
a1=A.J((a1^a1>>>15)>>>0,2246822519)
a1=A.J((a1^a1>>>13)>>>0,b)
a1=(a1^a1>>>16)>>>0
a0=a7?2147483648:0
d=(e&2147483647|a0)>>>0
return new A.aN(e,d,d===0&&a1===0?1:a1)},
mo(a,b,c,d,e){var s=e?2147483648:0,r=(a&2147483647|s)>>>0,q=A.mn(b,c,d,e)
return new A.N(r,r===0&&q===0?1:q)},
kj(a,b,c,d){var s=A.jf(A.J((a^c)>>>0,2246822519),13),r=A.jf(A.J((b^d)>>>0,3266489917),17)
s=A.J(s+r>>>0,668265263)
return new A.N(s,A.J((r^s>>>16)>>>0,374761393))},
eE:function eE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eW:function eW(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=4194304
_.d=134217728
_.e=b
_.w=!0
_.y=c
_.z=d
_.Q=e
_.as=f
_.at=g
_.CW=_.ch=_.ay=_.ax=0
_.cx=h
_.cy=i
_.db=j
_.dx=k
_.fr=_.dy=0},
kv(a,b,c){var s,r,q
for(s=b;s<c;s=r){r=s+65536
q=r<c?r:c
B.d.A(a,s,q,$.lP())}},
mO(b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
if(b6<0||b6>b5.length)throw A.f(A.ar(b6,0,b5.length,"srcLength",null))
if(b6===0)return 0
s=b9>=0?b9:b7.length
r=0
q=0
if(b6>=13){B.f.A(b8,0,16384,$.lO())
p=A.eX(b5,0,b6)
o=b6-12
n=b6-5
m=n-4
l=p.getUint32(0,!0)*2654435761>>>0>>>18
b8.$flags&2&&A.d(b8)
if(!(l<16384))return A.a(b8,l)
b8[l]=0
k=p.getUint32(1,!0)
j=k*2654435761>>>0>>>18
A:for(l=b5.length,i=b7.$flags|0,h=1;;){g=h
f=1
e=64
do{d=g+f
f=e>>>6;++e
if(d>o)break A
c=p.getUint32(d,!0)
b=c*2654435761>>>0>>>18
if(!(j>=0&&j<16384))return A.a(b8,j)
a=b8[j]
b8[j]=g
if(a<0||g-a>65535||p.getUint32(a,!0)!==k){g=d
j=b
k=c
continue}else break}while(!0)
h=g
for(;;){a0=!1
if(h>q)if(a>0){a0=h-1
if(!(a0>=0&&a0<l))return A.a(b5,a0)
a0=b5[a0]
a1=a-1
if(!(a1<l))return A.a(b5,a1)
a1=a0===b5[a1]
a0=a1}if(!a0)break;--h;--a}for(;;){if(!!0){j=b
k=c
break}a2=h-q
a3=r+1
if(a3+B.b.O(a2,255)+1+a2+2>s)return-1
a0=a2>=15
a4=(a0?15:a2)<<4
if(a0){a5=a2-15
for(;a5>=255;a3=a6){a6=a3+1
i&2&&A.d(b7)
if(!(a3>=0&&a3<b7.length))return A.a(b7,a3)
b7[a3]=255
a5-=255}a6=a3+1
i&2&&A.d(b7)
if(!(a3>=0&&a3<b7.length))return A.a(b7,a3)
b7[a3]=a5
a3=a6}if(a2>=8){a6=a3+a2
B.d.N(b7,a3,a6,b5,q)
a3=a6}else for(a7=0;a7<a2;++a7,a3=a6){a6=a3+1
a0=q+a7
if(!(a0>=0&&a0<l))return A.a(b5,a0)
a0=b5[a0]
i&2&&A.d(b7)
if(!(a3>=0&&a3<b7.length))return A.a(b7,a3)
b7[a3]=a0}a8=h-a
a6=a3+1
i&2&&A.d(b7)
a0=b7.length
if(!(a3>=0&&a3<a0))return A.a(b7,a3)
b7[a3]=a8&255
a3=a6+1
a1=B.b.I(a8,8)
if(!(a6>=0&&a6<a0))return A.a(b7,a6)
b7[a6]=a1&255
a9=a+4
b0=h+4
for(;;){if(!(b0<=m&&p.getUint32(b0,!0)===p.getUint32(a9,!0)))break
b0+=4
a9+=4}for(;;){if(b0<n){if(!(b0>=0&&b0<l))return A.a(b5,b0)
a1=b5[b0]
if(!(a9>=0&&a9<l))return A.a(b5,a9)
a1=a1===b5[a9]}else a1=!1
if(!a1)break;++b0;++a9}b1=b0-h-4
if(b1>=15){a4=(a4|15)>>>0
a5=b1-15
if(a3+(B.b.O(a5,255)+1)>=s)return-1
for(;a5>=255;a3=a6){a6=a3+1
if(!(a3>=0&&a3<a0))return A.a(b7,a3)
b7[a3]=255
a5-=255}a6=a3+1
if(!(a3>=0&&a3<a0))return A.a(b7,a3)
b7[a3]=a5
a3=a6}else a4=(a4|b1)>>>0
if(!(r>=0&&r<a0))return A.a(b7,r)
b7[r]=a4
if(b0>o){q=b0
r=a3
break A}a0=b0-2
a1=p.getUint32(a0,!0)*2654435761>>>0>>>18
if(!(a1<16384))return A.a(b8,a1)
b8[a1]=a0
b2=p.getUint32(b0,!0)
b3=b2*2654435761>>>0>>>18
if(!(b3<16384))return A.a(b8,b3)
a=b8[b3]
b8[b3]=b0
if(a<0||b0-a>65535||p.getUint32(a,!0)!==b2){h=b0+1
k=p.getUint32(h,!0)
j=k*2654435761>>>0>>>18
q=b0
r=a3
break}h=b0
q=h
r=a3}}}b4=b6-q
l=b4>=15
i=r+(1+(l?B.b.O(b4-15,255)+1:0)+b4)
if(i>s||i>b7.length)return-1
a3=r+1
i=b7.$flags|0
if(l){i&2&&A.d(b7)
l=b7.length
if(!(r>=0&&r<l))return A.a(b7,r)
b7[r]=240
a5=b4-15
for(r=a3;a5>=255;r=a3){a3=r+1
if(!(r>=0&&r<l))return A.a(b7,r)
b7[r]=255
a5-=255}a3=r+1
if(!(r>=0&&r<l))return A.a(b7,r)
b7[r]=a5
r=a3}else{i&2&&A.d(b7)
if(!(r>=0&&r<b7.length))return A.a(b7,r)
b7[r]=b4<<4>>>0
r=a3}l=r+b4
B.d.N(b7,r,l,b5,q)
return l},
mP(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
if(b3<0||b2+b3>b1.length||b5<0||b5>b4.length)throw A.f(A.n_("Invalid LZ4 slice bounds"))
if(b3===0){if(b5!==0)throw A.f(B.W)
return 0}s=b2+b3
for(r=b4.length,q=b4.$flags|0,p=b1.length,o=b2,n=0;o<s;){m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
l=b1[o]
k=l>>>4
if(k===15)for(o=m;;o=m){if(o>=s)throw A.f(B.X)
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
j=b1[o]
k+=j
if(j!==255){o=m
break}}else o=m
m=o+k
if(m>s||n+k>b5)throw A.f(B.V)
i=n+k
if(k>=8){B.d.N(b4,n,i,b1,o)
n=i
o=m}else for(;n<i;n=h,o=m){h=n+1
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
g=b1[o]
q&2&&A.d(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}if(o>=s)break
m=o+2
if(m>s)throw A.f(B.R)
if(!(o>=0&&o<p))return A.a(b1,o)
g=b1[o]
f=o+1
if(!(f<p))return A.a(b1,f)
e=(g|b1[f]<<8)>>>0
if(e<=0||e>n)throw A.f(B.T)
g=l&15
d=g+4
if(g===15)for(o=m;;o=m){if(o>=s)throw A.f(B.Y)
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
j=b1[o]
d+=j
if(j!==255){o=m
break}}else o=m
i=n+d
if(i>b5)throw A.f(B.a_)
c=n-e
if(e>=d){if(d>=8)B.d.N(b4,n,i,b4,c)
else for(b=0;b<d;++b){g=n+b
f=c+b
if(!(f>=0&&f<r))return A.a(b4,f)
f=b4[f]
q&2&&A.d(b4)
if(!(g>=0&&g<r))return A.a(b4,g)
b4[g]=f}n=i}else if(e===4){if(!(c>=0&&c<r))return A.a(b4,c)
a=b4[c]
g=c+1
if(!(g<r))return A.a(b4,g)
a0=b4[g]
g=c+2
if(!(g<r))return A.a(b4,g)
a1=b4[g]
g=c+3
if(!(g<r))return A.a(b4,g)
a2=b4[g]
if((a|a0|a1|a2)===0){A.kv(b4,n,i)
n=i}else if(d<=32){a3=n+((d&4294967292)>>>0)
while(n<a3){q&2&&A.d(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=a
g=n+1
if(!(g<r))return A.a(b4,g)
b4[g]=a0
g=n+2
if(!(g<r))return A.a(b4,g)
b4[g]=a1
g=n+3
if(!(g<r))return A.a(b4,g)
b4[g]=a2
n+=4}for(;n<i;c=a4,n=h){h=n+1
a4=c+1
if(!(c<r))return A.a(b4,c)
g=b4[c]
q&2&&A.d(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}}else{for(b=0;b<16;b+=4){g=n+b
q&2&&A.d(b4)
if(!(g>=0&&g<r))return A.a(b4,g)
b4[g]=a
f=g+1
if(!(f<r))return A.a(b4,f)
b4[f]=a0
f=g+2
if(!(f<r))return A.a(b4,f)
b4[f]=a1
g+=3
if(!(g<r))return A.a(b4,g)
b4[g]=a2}for(a5=16;a5<d;){a6=d-a5
a7=a5<a6?a5:a6
g=n+a5
B.d.N(b4,g,g+a7,b4,n)
a5+=a7}n=i}}else if(e===1){if(!(c>=0&&c<r))return A.a(b4,c)
a8=b4[c]
if(a8===0){A.kv(b4,n,i)
n=i}else if(d<=32)for(;n<i;n=h){h=n+1
q&2&&A.d(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=a8}else{for(b=0;b<16;++b){g=n+b
q&2&&A.d(b4)
if(!(g>=0&&g<r))return A.a(b4,g)
b4[g]=a8}for(a5=16;a5<d;){a6=d-a5
a7=a5<a6?a5:a6
g=n+a5
B.d.N(b4,g,g+a7,b4,n)
a5+=a7}n=i}}else if(d>32){a9=e>=16?e:B.b.a1(16+e-1,e)*e
b0=a9<d?a9:d
for(a5=0;a5<b0;){g=n+a5
f=c+a5
if(!(f>=0&&f<r))return A.a(b4,f)
f=b4[f]
q&2&&A.d(b4)
if(!(g>=0&&g<r))return A.a(b4,g)
b4[g]=f;++a5}while(a5<d){a6=d-a5
a7=a5<a6?a5:a6
g=n+a5
B.d.N(b4,g,g+a7,b4,n)
a5+=a7}n=i}else for(;n<i;c=a4,n=h){h=n+1
a4=c+1
if(!(c>=0&&c<r))return A.a(b4,c)
g=b4[c]
q&2&&A.d(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}}if(n!==b5)throw A.f(A.H("LZ4 decoded "+n+" bytes, expected "+b5,null,null))
return n},
fe:function fe(a,b){this.a=a
this.b=b
this.c=0},
aD:function aD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nX(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.m.A(a,0,b,$.ke())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.m.A(a,s,q,$.ke())}},
iM(a){var s=0,r=A.ln(t.H),q,p,o,n,m
var $async$iM=A.lw(function(b,c){if(b===1)return A.l8(c,r)
for(;;)switch(s){case 0:n=A
m=A
s=2
return A.ie(A.k4(A.u(v.G.WebAssembly.instantiate(a)),t.m),$async$iM)
case 2:o=n.u(m.u(c.instance).exports)
for(q=0;q<15;++q){p=B.ad[q]
if(!(typeof o[p]==="function"))throw A.f(A.aF("Missing FastLottie Wasm function: "+p))}o._initialize()
if(t.a.a(A.u(o.memory).buffer).byteLength===0)throw A.f(A.aF("FastLottie Wasm memory is empty"))
$.k=o
return A.l9(null,r)}})
return A.la($async$iM,r)},
aX(a){var s,r,q=$.k
q.toString
s=a===0?1:a
r=A.j(q.malloc(s))>>>0
if(r===0)throw A.f(A.aF("Could not allocate "+a+" Wasm bytes"))
B.d.am(A.ju(t.a.a(A.u($.k.memory).buffer),r,a),0,a,0)
return r},
fm(a){var s=new A.b2(!0,a,null,null),r=$.k!=null
if(r)s.c=A.aX(a*4)
else s.d=new Uint32Array(a)
return s},
bM(a,b){var s
if(b<=0)return
s=a.b
if(b>s)throw A.f(A.ar(b,0,s,"count",null))
s=a.c
if(s!=null){$.a6=$.a6+1
$.k.fastlottie_clear_pixels(s,b)}else A.nX(a.gt(),b)},
pk(a,b,c,d,e,f,g){var s,r,q,p=a.c
if(p!=null&&e.b!=null&&d>0&&f>=0&&f*2<=e.a){if(f===0)return!0
$.a6=$.a6+1
s=$.k
s.toString
r=a.b
q=e.b
q.toString
A.c8(s,"fastlottie_fill_solid_spans_v2",[p,r,b,c,d,q,f,g],t.H)
return!0}return!1},
pc(a,b,c,d,e,f,g){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||c<=0||b<0||d.b<e*f||b+(f-1)*c+e>a.b)return!1
$.a6=$.a6+1
s=$.k
s.toString
A.c8(s,"fastlottie_blend_rect",[r,b,c,q,e,f,g],t.H)
return!0},
pd(a,b,c,d,e,f,g,h){var s,r=a.c,q=e.b
if(r==null||q==null||d<=0||f<0||f*2>e.a)return!1
if(f===0)return!0
$.a6=$.a6+1
s=$.k
s.toString
A.c8(s,"fastlottie_blend_solid_v2",[r,a.b,b,c,d,q,f,g,h],t.H)
return!0},
pg(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||i<=0||j<=0||c<=0||b<0||g<0||h<0||g+i>e||h+j>f||d.b<e*f||b+(j-1)*c+i>a.b)return!1
$.a6=$.a6+1
s=$.k
s.toString
A.c8(s,"fastlottie_inner_shadow",[r,b,c,q,e,f,g,h,i,j,k,l,m,n,o,p],t.H)
return!0},
pf(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2,a3,a4,a5){var s,r,q,p,o=a.c
if(o==null||e.b==null||g.c==null||d<=0||f<0||f*2>e.a||g.b<1024)return!1
if(f===0)return!0
$.a6=$.a6+1
s=$.k
s.toString
r=a.b
q=e.b
q.toString
p=g.c
p.toString
A.c8(s,"fastlottie_gradient_spans_v2",[o,r,b,c,d,q,f,p,h,i,j?1:0,k,l,m,n,a0,a1,a2,a3,a4,a5],t.H)
return!0},
pe(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q=a.c,p=e.c,o=f.c,n=!0
if(q!=null)if(p!=null)if(o!=null)if(g>0)if(h>0)if(d>0)if(i>=b)if(j>=c){n=g*h
n=e.b<n||f.b<n}if(n)return!1
n=i-b
if((j-c)*d+n<0||(j+h-1-c)*d+n+g>a.b)return!1
$.a6=$.a6+1
n=$.k
n.toString
s=a.b
r=k?1:0
A.c8(n,"fastlottie_composite_matte",[q,s,b,c,d,p,o,g,h,i,j,r,l?1:0],t.H)
return!0},
mT(){var s,r=$.k==null
if(r)return null
s=A.j($.k.fl_dense_new())
return s!==0?new A.fi(s,A.aX(16)):null},
mS(){var s,r=$.fj
if(r!=null){$.cV=$.cV+1
return r}s=A.mT()
if(s==null)return null
$.fj=s
$.cV=1
return s},
bd:function bd(a){this.a=a
this.c=this.b=null},
b2:function b2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fi:function fi(a,b){var _=this
_.a=a
_.b=b
_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
fl:function fl(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fk:function fk(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m},
bp(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
while(a instanceof A.W)a=a.a
if(a instanceof A.a8){s=a.c
if(!s.gaB()){r=a5.d3(a7)
A.eK(s,b,c,d,e,a0,a1,a2,r)
q=r[0]
p=r[1]
o=r[2]
n=r[3]
m=r[4]
l=r[5]}else{l=a2
m=a1
n=a0
o=e
p=d
q=c}for(s=a.a,k=s.length-1,j=a7+1;k>=0;--k){if(!(k<s.length))return A.a(s,k)
A.bp(s[k],b,q,p,o,n,m,l,a3,a4,a5,a6,j)}return}if(a instanceof A.bo){i=A.o5(a.a,a.b,b,A.jR(c,d,e,a0,a3),a5,a6,a7)
if(i!=null&&i.r>0)a4.aa(i,c,d,e,a0,a1,a2)
return}if(a instanceof A.aU){s=a.a
j=s.length
if(j===0)return
h=a.b
if(h===1){for(k=0;k<s.length;++k)A.bp(s[k],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(j===1){if(h===3||h===4)return
if(0>=j)return A.a(s,0)
A.bp(s[0],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(a.ga4())g=a5.fU(a,b,a6,a7)
else{g=a5.eK(a7)
A.l5(a,b,A.jR(c,d,e,a0,a3),g,a5,a6,a7)}if(g.r>0)a4.aa(g,c,d,e,a0,a1,a2)
return}if(a.ga4()){a4.aa(a5.du(a,b),c,d,e,a0,a1,a2)
return}if(c===1&&d===0&&e===0&&a0===1&&a1===0&&a2===0)A.il(a,b,a3,a4)
else{f=a5.fr
f.j(0)
A.il(a,b,A.jR(c,d,e,a0,a3),f)
a4.aa(f,c,d,e,a0,a1,a2)}},
jR(a,b,c,d,e){var s=Math.max(a*a+b*b,c*c+d*d)
return s<=1e-12?e:e/s},
lh(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b7.e,b4=b3.q(b8),b5=b4.length,b6=b5/6|0
if(b6===0)return
s=b7.f
r=b7.r
if(r.length!==0){q=b3.b.a
if(b8<=B.e.ga7(q)){p=B.a.ga7(r).a
s=p}else if(b8>=B.e.gar(q)){p=B.a.gar(r).a
s=p}else{b3=b3.r
if(!(b3<r.length))return A.a(r,b3)
o=r[b3]
n=o.a
m=o.b
p=n&&m
s=n}}else p=s
c0.a2(s)
l=p?b6:b6-1
if(!b7.w)if(c1!=null){b3=c1.a
k=b3[0]
j=b3[1]
i=b3[2]
h=b3[3]
g=b3[4]
f=b3[5]
if(0>=b5)return A.a(b4,0)
e=b4[0]
if(1>=b5)return A.a(b4,1)
d=b4[1]
c0.n(k*e+i*d+g,j*e+h*d+f)
for(c=1;c<=l;++c,d=a5,e=a4){b=(c-1)*6
a=(c===b6?0:c)*6
b3=b+4
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a0=b4[b3]
b3=b+5
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a1=b4[b3]
b3=a+2
if(!(b3<b5))return A.a(b4,b3)
a2=b4[b3]
b3=a+3
if(!(b3<b5))return A.a(b4,b3)
a3=b4[b3]
if(!(a<b5))return A.a(b4,a)
a4=b4[a]
b3=a+1
if(!(b3<b5))return A.a(b4,b3)
a5=b4[b3]
b3=Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001
r=k*a4+i*a5
q=j*a4+h*a5
if(b3)c0.n(r+g,q+f)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
a6=b4[b]+a0
b3=b+1
if(!(b3<b5))return A.a(b4,b3)
a7=b4[b3]+a1
a8=a4+a2
a9=a5+a3
c0.V(k*e+i*d+g,j*e+h*d+f,k*a6+i*a7+g,j*a6+h*a7+f,k*a8+i*a9+g,j*a8+h*a9+f,r+g,q+f,b9)}}}else{if(0>=b5)return A.a(b4,0)
e=b4[0]
if(1>=b5)return A.a(b4,1)
d=b4[1]
c0.n(e,d)
for(c=1;c<=l;++c,d=a5,e=a4){b=(c-1)*6
a=(c===b6?0:c)*6
b3=b+4
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a0=b4[b3]
b3=b+5
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a1=b4[b3]
b3=a+2
if(!(b3<b5))return A.a(b4,b3)
a2=b4[b3]
b3=a+3
if(!(b3<b5))return A.a(b4,b3)
a3=b4[b3]
if(!(a<b5))return A.a(b4,a)
a4=b4[a]
b3=a+1
if(!(b3<b5))return A.a(b4,b3)
a5=b4[b3]
if(Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001)c0.n(a4,a5)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
b3=b4[b]
r=b+1
if(!(r<b5))return A.a(b4,r)
c0.V(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}else{b3=(p?0:b6-1)*6
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
e=b4[b3];++b3
if(!(b3<b5))return A.a(b4,b3)
d=b4[b3]
c0.n(e,d)
for(c=1;c<=l;++c,d=a5,e=a4){b0=b6-c
if(p){b1=B.b.S(b0+1,b6)
b2=B.b.S(b0,b6)
b0=b1}else b2=b0-1
b=b0*6
a=b2*6
b3=b+2
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a0=b4[b3]
b3=b+3
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a1=b4[b3]
b3=a+4
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a2=b4[b3]
b3=a+5
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
a3=b4[b3]
if(!(a>=0&&a<b5))return A.a(b4,a)
a4=b4[a]
b3=a+1
if(!(b3<b5))return A.a(b4,b3)
a5=b4[b3]
if(Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001)c0.n(a4,a5)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
b3=b4[b]
r=b+1
if(!(r<b5))return A.a(b4,r)
c0.V(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}c0.a0()},
l5(a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a3.j(0)
s=a0.a
r=s.length
if(r===0)return
if(0>=r)return A.a(s,0)
r=a6+1
A.bp(s[0],a1,1,0,0,1,0,0,a2,a3,a4,a5,r)
if(s.length===1){s=a0.b
if(s===3||s===4)a3.j(0)
return}q=a4.eL(a6)
p=a4.eM(a6)
o=a4.k2
if(o==null){n=new Float64Array(256)
m=new Float64Array(256)
l=new Float64Array(256)
k=new Float64Array(256)
j=new Float64Array(256)
i=new Float64Array(256)
h=new Float64Array(256)
g=new Float64Array(256)
f=new Int8Array(256)
e=t.t
d=t.n
c=t.S
b=t.L
o=a4.k2=new A.fq(n,m,l,k,j,i,h,g,f,new Uint8Array(256),A.h([],e),A.h([],e),A.h([],t.gy),A.h([],d),A.h([],d),A.h([],d),A.a_(c,b),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.a_(c,b),A.h([],e),A.h([],e),A.h([],t.f7),A.h([],t.gL),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],d),A.h([],d),A.h([],d),A.h([],e))}for(n=a0.b,m=n!==3,l=n===4,k=n!==2,j=n===5,a=1;a<s.length;++a){if(a3.r===0)i=!m||l
else i=!1
if(i)break
q.w=q.r=q.f=0
q.x=!1
A.bp(s[a],a1,1,0,0,1,0,0,a2,q,a4,a5,r)
p.w=p.r=p.f=0
p.x=!1
if(!A.oR(a3,q,n,p,o)){if(!k||j)a3.aa(q,1,0,0,1,0,0)
continue}a3.w=a3.r=a3.f=0
a3.x=!1
a3.aa(p,1,0,0,1,0,0)}},
il(a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(a3 instanceof A.at){A.lh(a3,a4,a5,a6,null)
return}if(a3 instanceof A.b5){a6.a2(!0)
s=a6.gh0()
a3.fd(a4,s,s,new A.im(a6,a5),a6.ghg())
return}if(a3 instanceof A.aW){r=a3.r.q(a4)
q=a3.w.q(a4)
s=r.length
if(0>=s)return A.a(r,0)
p=r[0]
if(1>=s)return A.a(r,1)
o=r[1]
s=q.length
if(0>=s)return A.a(q,0)
n=q[0]*0.5
if(1>=s)return A.a(q,1)
m=q[1]*0.5
if(a3.e){l=n*0.5522847498307936
k=m*0.5522847498307936
a6.a2(!0)
s=o-m
a6.n(p,s)
j=p+l
i=p+n
h=o-k
g=o+k
f=o+m
e=p-l
d=p-n
if(!a3.f){a6.V(p,s,j,s,i,h,i,o,a5)
a6.V(i,o,i,g,j,f,p,f,a5)
a6.V(p,f,e,f,d,g,d,o,a5)
a6.V(d,o,d,h,e,s,p,s,a5)}else{a6.V(p,s,e,s,d,h,d,o,a5)
a6.V(d,o,d,g,e,f,p,f,a5)
a6.V(p,f,j,f,i,g,i,o,a5)
a6.V(i,o,i,h,j,s,p,s,a5)}a6.a0()
return}s=a3.x.q(a4)
if(0>=s.length)return A.a(s,0)
c=B.c.E(s[0],0,Math.min(Math.abs(n),Math.abs(m)))
if(c<=0.0001){a6.a2(!0)
s=p+n
j=o-m
a6.n(s,j)
i=o+m
h=p-n
if(!a3.f){a6.n(s,i)
a6.n(h,i)
a6.n(h,j)}else{a6.n(h,j)
a6.n(h,i)
a6.n(s,i)}a6.a0()
return}b=c*0.5522847498307936
a6.a2(!0)
s=p+n
j=o-m
i=j+c
a6.n(s,i)
h=o+m
g=s-c
f=p-n
e=i-b
d=h-c
a=g+b
a0=f+c
if(!a3.f){a6.n(s,d)
a1=d+b
a6.V(s,d,s,a1,a,h,g,h,a5)
a6.n(a0,h)
a2=a0-b
a6.V(a0,h,a2,h,f,a1,f,d,a5)
a6.n(f,i)
a6.V(f,i,f,e,a2,j,a0,j,a5)
a6.n(g,j)
a6.V(g,j,a,j,s,e,s,i,a5)}else{a6.V(s,i,s,e,a,j,g,j,a5)
a6.n(a0,j)
a1=a0-b
a6.V(a0,j,a1,j,f,e,f,i,a5)
a6.n(f,d)
i=d+b
a6.V(f,d,f,i,a1,h,a0,h,a5)
a6.n(g,h)
a6.V(g,h,a,h,s,i,s,d,a5)}a6.a0()}},
o5(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=c.length
if(a0>=b)return null
s=a.b.q(a1)
if(0>=s.length)return A.a(s,0)
r=B.c.E(s[0],0,100)/100
s=a.c.q(a1)
if(0>=s.length)return A.a(s,0)
q=B.c.E(s[0],0,100)/100
p=Math.abs(q-r)
if(p<0.000001)return null
if(!(a0<c.length))return A.a(c,a0)
o=c[a0]
n=a3.eP(a4)
s=a4+1
A.bp(o,a1,1,0,0,1,0,0,a2,n,a3,s,a5)
if(p>=0.999999)return n
m=Math.min(r,q)
l=a.d.q(a1)
if(0>=l.length)return A.a(l,0)
k=B.c.S(m+l[0]/360,1)
j=k+p
if(!a.e){i=A.lo(o,a1,a2,a3,n,s,a5)
h=0}else{g=a3.fe(a4,a,a1,a2)
if(g==null){g=a3.eN(a4,b+1)
g.$flags&2&&A.d(g)
m=g.length
if(0>=m)return A.a(g,0)
g[0]=0
for(f=0,e=0;e<b;){if(!(e<c.length))return A.a(c,e)
l=c[e]
f+=A.lo(l,a1,a2,a3,e===a0?n:null,s,a5);++e
if(!(e<m))return A.a(g,e)
g[e]=f}a3.fF(a4,a,a1,a2)}c=g.length
if(!(b<c))return A.a(g,b)
i=g[b]
if(!(a0<c))return A.a(g,a0)
h=g[a0]}d=a3.eO(a4)
c=a3.R8
A.lf(n,k*i-h,Math.min(j,1)*i-h,d,c)
if(j>1)A.lf(n,-h,(j-1)*i-h,d,c)
return d},
lo(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i,h
if(a.ga4()){s=d.ff(a)
if(s!=null)return s}r=A.et()
if(e!=null)r.se3(e)
else{r.se3(d.eJ(f))
A.bp(a,b,1,0,0,1,0,0,c,r.aZ(),d,f,g)}q=0
p=0
for(;;){o=r.b
if(o===r)A.z(A.aq(""))
if(!(p<o.r))break
A:{n=o.c
if(!(p<n.length))return A.a(n,p)
m=n[p]
o=o.d
if(!(p<o.length))return A.a(o,p)
l=o[p]
if(l-m<2)break A
for(k=m+1;k<l;++k){o=r.b
if(o===r)A.z(A.aq(""))
n=o.a
j=n.length
if(!(k>=0&&k<j))return A.a(n,k)
i=n[k]
h=k-1
if(!(h>=0&&h<j))return A.a(n,h)
n=i-n[h]
o=o.b
j=o.length
if(!(k<j))return A.a(o,k)
i=o[k]
if(!(h<j))return A.a(o,h)
o=i-o[h]
q+=Math.sqrt(n*n+o*o)}o=r.b
if(o===r)A.z(A.aq(""))
n=o.e
if(!(p<n.length))return A.a(n,p)
if(n[p]===1){n=o.a
j=n.length
if(!(m>=0&&m<j))return A.a(n,m)
i=n[m]
h=l-1
if(!(h>=0&&h<j))return A.a(n,h)
n=i-n[h]
o=o.b
j=o.length
if(!(m<j))return A.a(o,m)
i=o[m]
if(!(h<j))return A.a(o,h)
o=i-o[h]
q+=Math.sqrt(n*n+o*o)}}++p}if(a.ga4()){o=d.bD
o.B(0,a)
if(o.a>=256)o.B(0,new A.X(o,o.$ti.i("X<1>")).ga7(0))
n=d.ax
n.toString
o.p(0,a,new A.ad(n,q,t.b_))}return q},
lf(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
for(s=0,r=0;r<a3.r;++r){q=a3.c
if(!(r<q.length))return A.a(q,r)
p=q[r]
q=a3.d
if(!(r<q.length))return A.a(q,r)
o=q[r]
n=o-p
if(n<2)continue
q=a3.e
if(!(r<q.length))return A.a(q,r)
m=q[r]===1
l=m?n:n-1
k=a7.aI(l+1)
k.$flags&2&&A.d(k)
q=k.length
if(0>=q)return A.a(k,0)
k[0]=0
for(j=0;j<l;j=h){i=p+j
h=j+1
g=p+B.b.S(h,n)
if(!(j<q))return A.a(k,j)
f=k[j]
e=a3.a
d=e.length
if(!(g>=0&&g<d))return A.a(e,g)
c=e[g]
if(!(i>=0&&i<d))return A.a(e,i)
e=c-e[i]
c=a3.b
d=c.length
if(!(g<d))return A.a(c,g)
b=c[g]
if(!(i<d))return A.a(c,i)
c=b-c[i]
c=Math.sqrt(e*e+c*c)
k.$flags&2&&A.d(k)
if(!(h<q))return A.a(k,h)
k[h]=f+c}if(!(l<q))return A.a(k,l)
a=k[l]
a0=Math.max(0,a4-s)
a1=Math.min(a,a5-s)
if(a1>a0+1e-7)if(m&&a0<=1e-7&&a1>=a-1e-7){a6.a2(!0)
for(a2=p;a2<o;++a2){q=a3.a
if(!(a2>=0&&a2<q.length))return A.a(q,a2)
q=q[a2]
f=a3.b
if(!(a2<f.length))return A.a(f,a2)
a6.n(q,f[a2])}a6.a0()}else A.le(a3,p,n,m,k,l,a0,a1,a6)
s+=a
if(s>=a5)break}},
le(a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5-1
for(s=a4.length,r=0;r<a;){q=B.b.I(r+a,1)
p=q+1
if(!(p<s))return A.a(a4,p)
if(a4[p]<=a6)r=p
else a=q}a8.a2(!1)
o=a1+r
p=r+1
n=a1+B.b.S(p,a2)
if(!(p>=0&&p<s))return A.a(a4,p)
p=a4[p]
if(!(r>=0&&r<s))return A.a(a4,r)
m=a4[r]
l=p-m
k=l<=1e-12?0:(a6-m)/l
p=a0.a
m=p.length
if(!(o>=0&&o<m))return A.a(p,o)
j=p[o]
if(!(n>=0&&n<m))return A.a(p,n)
p=p[n]
m=a0.b
i=m.length
if(!(o<i))return A.a(m,o)
h=m[o]
if(!(n<i))return A.a(m,n)
a8.n(j+(p-j)*k,h+(m[n]-h)*k)
for(g=r;g<a5;g=f){f=g+1
if(!(f<s))return A.a(a4,f)
e=a4[f]
d=a1+g
c=a1+B.b.S(f,a2)
if(a7<=e+1e-9){if(!(g<s))return A.a(a4,g)
p=a4[g]
b=e-p
s=b<=1e-12?0:B.c.E((a7-p)/b,0,1)
p=a0.a
m=p.length
if(!(d>=0&&d<m))return A.a(p,d)
j=p[d]
if(!(c>=0&&c<m))return A.a(p,c)
p=p[c]
m=a0.b
i=m.length
if(!(d<i))return A.a(m,d)
h=m[d]
if(!(c<i))return A.a(m,c)
a8.n(j+(p-j)*s,h+(m[c]-h)*s)
break}p=a0.a
if(!(c>=0&&c<p.length))return A.a(p,c)
p=p[c]
m=a0.b
if(!(c<m.length))return A.a(m,c)
a8.n(p,m[c])}a8.a0()},
nN(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=b2.a,a9=a8.length,b0=b2.c
for(s=0,r=0;r<a9;++r){q=(r&1)===0?0.01:0.1
if(!(r<a8.length))return A.a(a8,r)
p=a8[r].q(b3)
if(0>=p.length)return A.a(p,0)
o=Math.max(q,p[0])
b0.$flags&2&&A.d(b0)
if(!(r<b0.length))return A.a(b0,r)
b0[r]=o
s+=o}if(s<=0)return
a8=b2.b.q(b3)
if(0>=a8.length)return A.a(a8,0)
n=B.c.S(a8[0],s)
a8=b0.length
q=a9-1
m=n
l=0
for(;;){if(!(l<a8))return A.a(b0,l)
p=b0[l]
if(!(m>=p&&l<q))break;++l
m-=p}for(k=0;k<b1.r;++k){q=b1.c
if(!(k<q.length))return A.a(q,k)
j=q[k]
q=b1.d
if(!(k<q.length))return A.a(q,k)
i=q[k]-j
if(i<2)continue
q=b1.e
if(!(k<q.length))return A.a(q,k)
h=q[k]===1
g=h?i:i-1
f=b5.aI(g+1)
f.$flags&2&&A.d(f)
q=f.length
if(0>=q)return A.a(f,0)
f[0]=0
for(e=0;e<g;e=c){d=j+e
c=e+1
b=j+B.b.S(c,i)
if(!(e<q))return A.a(f,e)
p=f[e]
a=b1.a
a0=a.length
if(!(b>=0&&b<a0))return A.a(a,b)
a1=a[b]
if(!(d>=0&&d<a0))return A.a(a,d)
a=a1-a[d]
a1=b1.b
a0=a1.length
if(!(b<a0))return A.a(a1,b)
a2=a1[b]
if(!(d<a0))return A.a(a1,d)
a1=a2-a1[d]
a1=Math.sqrt(a*a+a1*a1)
f.$flags&2&&A.d(f)
if(!(c<q))return A.a(f,c)
f[c]=p+a1}if(!(g<q))return A.a(f,g)
a3=f[g]
if(a3<=1e-7)continue
a4=b0[l]-m
for(q=a3-1e-7,a5=l,a6=0;a6<q;a6=a7){a7=Math.min(a3,a6+a4)
if((a5&1)===0&&a7>a6+1e-7)A.le(b1,j,i,h,f,g,a6,a7,b4)
a5=(a5+1)%a9
if(!(a5<a8))return A.a(b0,a5)
a4=b0[a5]}}},
b7(a,b,c,d,e,f,g,h,i,j){var s,r,q=f+h,p=g+i,o=q*q+p*p
if(o>1e-12&&j<5){s=1/Math.sqrt(o)
q*=s
p*=s
if(j<2||b*(1-(f*q+g*p))>c){r=j+1
A.b7(a,b,c,d,e,f,g,q,p,r)
a.n(d+b*q,e+b*p)
A.b7(a,b,c,d,e,q,p,h,i,r)
return}}if(j===0)a.n(d+b*h,e+b*i)},
jW(a,b,c,d,e,f,g,h,i){A.b7(a,b,c,d,e,f,g,h,i,0)
a.n(d+b*h,e+b*i)},
iC(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a8?-1:1,d=b.length
if(!(a4>=0&&a4<d))return A.a(b,a4)
s=b[a4]*e
r=c.length
if(!(a4<r))return A.a(c,a4)
q=c[a4]*e
if(!(a5>=0&&a5<d))return A.a(b,a5)
p=b[a5]*e
if(!(a5<r))return A.a(c,a5)
o=c[a5]*e
n=-q
m=-o
l=s*p+q*o
k=s*o-q*p
j=a6+a0*n
i=a7+a0*s
h=a6+a0*m
g=a7+a0*p
if(Math.abs(k)<0.0001&&l>0){a.n((j+h)*0.5,(i+g)*0.5)
return}if(k>=0)d=!(k<0.0001&&l<-0.999)
else d=!1
if(d){a.n(j,i)
a.n(a6,a7)
a.n(h,g)
return}if(a3===1){d=1+l
d=d>0.000001&&2<=a1*d}else d=!1
if(d){f=a0/(1+l)
a.n(a6+(n+m)*f,a7+(s+p)*f)}else if(a3===2){a.n(j,i)
if(l<-0.999){A.jW(a,a0,a2,a6,a7,n,s,s,q)
A.jW(a,a0,a2,a6,a7,s,q,m,p)}else A.jW(a,a0,a2,a6,a7,n,s,m,p)}else{a.n(j,i)
a.n(h,g)}},
ld(e6,e7,e8,e9,f0,f1,f2,f3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5
if(e7<=0)return
if(f3.a&&f3.hk(e6,e7,e8,e9,f0,f1,f2))return
s=f0*f0
r=Math.max(0.12,f1*0.5)
for(q=e8===2,p=e8===3,o=f3.d,n=f3.e,m=f3.b,l=f3.c,k=e7*0,j=e7*-1,i=0;i<e6.r;++i){h=e6.c
if(!(i<h.length))return A.a(h,i)
g=h[i]
h=e6.d
if(!(i<h.length))return A.a(h,i)
f=h[i]
e=f-g
if(e<=0)continue
h=e6.e
if(!(i<h.length))return A.a(h,i)
d=h[i]===1
c=m.aI(e)
b=l.aI(e)
for(h=e6.a,a=h.length,a0=e6.b,a1=a0.length,a2=c.length,a3=b.length,a4=c.$flags|0,a5=b.$flags|0,a6=g,a7=0;a6<f;++a6){if(!(a6>=0&&a6<a))return A.a(h,a6)
a8=h[a6]
if(!(a6<a1))return A.a(a0,a6)
a9=a0[a6]
if(a7!==0){b0=a7-1
if(!(b0>=0&&b0<a2))return A.a(c,b0)
b1=c[b0]
if(!(b0<a3))return A.a(b,b0)
b0=Math.abs(a8-b1)+Math.abs(a9-b[b0])>=0.000001}else b0=!0
if(b0){a4&2&&A.d(c)
if(!(a7<a2))return A.a(c,a7)
c[a7]=a8
b2=a7+1
a5&2&&A.d(b)
if(!(a7<a3))return A.a(b,a7)
b[a7]=a9
a7=b2}}h=!1
if(d)if(a7>1){if(0>=a2)return A.a(c,0)
h=c[0]
a=a7-1
if(!(a<a2))return A.a(c,a)
a0=c[a]
if(0>=a3)return A.a(b,0)
a1=b[0]
if(!(a<a3))return A.a(b,a)
a=Math.abs(h-a0)+Math.abs(a1-b[a])<0.000001
h=a}if(h)--a7
if(a7===0)continue
if(a7===1){if(0>=a2)return A.a(c,0)
b3=c[0]
if(0>=a3)return A.a(b,0)
b4=b[0]
if(q){f2.a2(!0)
h=b3+e7
f2.n(h,b4)
A.b7(f2,e7,r,b3,b4,1,0,0,1,0)
a=b3+k
f2.n(a,b4+e7)
A.b7(f2,e7,r,b3,b4,0,1,-1,0,0)
a0=b4+k
f2.n(b3+j,a0)
A.b7(f2,e7,r,b3,b4,-1,0,0,-1,0)
f2.n(a,b4+j)
A.b7(f2,e7,r,b3,b4,0,-1,1,0,0)
f2.n(h,a0)
f2.a0()}else if(p){f2.a2(!0)
h=b3-e7
a=b4-e7
f2.n(h,a)
a0=b3+e7
f2.n(a0,a)
a=b4+e7
f2.n(a0,a)
f2.n(h,a)
f2.a0()}continue}b5=d?a7:a7-1
b6=o.aI(b5)
b7=n.aI(b5)
for(h=b6.$flags|0,a=b7.$flags|0,b8=0;b8<b5;b8=b9){b9=b8+1
c0=b9===a7?0:b9
if(!(c0<a2))return A.a(c,c0)
a0=c[c0]
if(!(b8<a2))return A.a(c,b8)
c1=a0-c[b8]
if(!(c0<a3))return A.a(b,c0)
a0=b[c0]
if(!(b8<a3))return A.a(b,b8)
c2=a0-b[b8]
c3=Math.sqrt(c1*c1+c2*c2)
if(c3>1e-9){h&2&&A.d(b6)
if(!(b8<b6.length))return A.a(b6,b8)
b6[b8]=c1/c3
a&2&&A.d(b7)
if(!(b8<b7.length))return A.a(b7,b8)
b7[b8]=c2/c3}else{h&2&&A.d(b6)
if(!(b8<b6.length))return A.a(b6,b8)
b6[b8]=0
a&2&&A.d(b7)
if(!(b8<b7.length))return A.a(b7,b8)
b7[b8]=0}}if(d){f2.a2(!0)
for(c4=b5-1,c5=0;c5<a7;++c5){c6=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iC(f2,b6,b7,e7,s,r,e9,c6,c5,h,b[c5],!1)}f2.a0()
f2.a2(!0)
for(c5=a7-1;c5>=0;--c5){c7=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iC(f2,b6,b7,e7,s,r,e9,c5,c7,h,b[c5],!0)}f2.a0()}else{f2.a2(!0)
if(0>=a2)return A.a(c,0)
h=c[0]
a=b7.length
if(0>=a)return A.a(b7,0)
a0=b7[0]
c8=h+e7*-a0
if(0>=a3)return A.a(b,0)
h=b[0]
a1=b6.length
if(0>=a1)return A.a(b6,0)
a4=e7*b6[0]
c9=h+a4
if(p)f2.n(c8-a4,c9-e7*a0)
else f2.n(c8,c9)
for(h=a7-1,c5=1;c5<h;++c5){if(!(c5<a2))return A.a(c,c5)
a0=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iC(f2,b6,b7,e7,s,r,e9,c5-1,c5,a0,b[c5],!1)}d0=b5-1
if(!(h>=0&&h<a2))return A.a(c,h)
d1=c[h]
if(!(h<a3))return A.a(b,h)
d2=b[h]
if(!(d0>=0&&d0<a1))return A.a(b6,d0)
d3=b6[d0]
if(!(d0<a))return A.a(b7,d0)
d4=b7[d0]
h=-d4
a=e7*h
d5=d1+a
a0=e7*d3
d6=d2+a0
d7=d1-a
d8=d2-a0
if(p){h=e7*d4
f2.n(d5+a0,d6+h)
f2.n(d7+a0,d8+h)}else if(q){f2.n(d5,d6)
A.b7(f2,e7,r,d1,d2,h,d3,d3,d4,0)
h=e7*d4
f2.n(d1+a0,d2+h)
a0=-d3
A.b7(f2,e7,r,d1,d2,d3,d4,d4,a0,0)
f2.n(d1+h,d2+e7*a0)}else{f2.n(d5,d6)
f2.n(d7,d8)}for(c5=a7-2;c5>=1;c5=d9){d9=c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iC(f2,b6,b7,e7,s,r,e9,c5,d9,h,b[c5],!0)}e0=c[0]
e1=b[0]
e2=b6[0]
e3=b7[0]
h=-e3
a=e7*h
e4=e0-a
a0=e7*e2
e5=e1-a0
if(p)f2.n(e4-a0,e5-e7*e3)
else if(q){f2.n(e4,e5)
a1=-e2
A.b7(f2,e7,r,e0,e1,e3,a1,a1,h,0)
f2.n(e0+e7*a1,e1+a)
A.b7(f2,e7,r,e0,e1,a1,h,h,e2,0)
f2.n(e0+a,e1+a0)}else f2.n(e4,e5)
f2.a0()}}},
oR(a,b,c,d,e){var s,r,q,p,o
d.j(0)
if(c===1){d.aa(a,1,0,0,1,0,0)
d.aa(b,1,0,0,1,0,0)
return!0}s=A.lq(a)
r=s==null
if(!r&&!isFinite(s.a[0]))return!1
q=A.lq(b)
p=q==null
if(!p&&!isFinite(q.a[0]))return!1
if(r){if(c===3||c===4||p)return!0
return A.jV(a,b,c,d,e)}if(p){if(c===4)return!0
return A.jV(a,b,c,d,e)}r=s.a
p=r[2]
o=q.a
if((p<o[0]-0.000006||o[2]<r[0]-0.000006||r[3]<o[1]-0.000006||o[3]<r[1]-0.000006)&&c===4)return!0
return A.jV(a,b,c,d,e)},
lq(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
for(s=a1.r,r=a1.a,q=r.length,p=a1.b,o=p.length,n=a1.c,m=n.length,l=a1.d,k=l.length,j=1/0,i=1/0,h=-1/0,g=-1/0,f=0,e=0;e<s;++e){if(!(e<m))return A.a(n,e)
d=n[e]
if(!(e<k))return A.a(l,e)
c=l[e]
if(c-d<3)continue;++f
for(b=d;b<c;++b){if(!(b>=0&&b<q))return A.a(r,b)
a=r[b]
if(!(b<o))return A.a(p,b)
a0=p[b]
if(!isFinite(a)||!isFinite(a0)||Math.abs(a)>1e7||Math.abs(a0)>1e7)return B.aL
if(a<j)j=a
if(a0<i)i=a0
if(a>h)h=a
if(a0>g)g=a0}}if(f===0||!isFinite(j))return null
return new A.aO([j,i,h,g])},
jV(p2,p3,p4,p5,p6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1={}
p1.a=p1.b=0
s=p6.z
B.a.j(s)
r=new A.iu(p1,p6)
if(!r.$2(p2,1)||!r.$2(p3,0))return!1
if(p1.b===0)return!0
B.a.aD(s,new A.iv(p6))
q=p6.Q
B.a.j(q)
for(p=p6.as,o=0,n=0;n<p1.b;++n){if(!(n<s.length))return A.a(s,n)
m=s[n]
l=p6.a
if(!(m<l.length))return A.a(l,m)
k=l[m]
l=p6.b
if(!(m<l.length))return A.a(l,m)
j=l[m]
l=p6.c
if(!(m<l.length))return A.a(l,m)
i=l[m]
l=p6.d
if(!(m<l.length))return A.a(l,m)
h=l[m]
l=p6.e
if(!(m<l.length))return A.a(l,m)
g=l[m]
l=p6.f
if(!(m<l.length))return A.a(l,m)
f=l[m]
e=i-k
d=h-j
c=e*e+d*d
b=1/Math.sqrt(c)
a=B.c.E(0.0000025*b,1e-12,0.49)
for(a0=0.000006*b,l=g-0.000006,a1=k-0.000006,a2=1/c,a3=1-a,a4=1+a0,a5=0,a6=0;a7=q.length,a6<a7;++a6){a8=q[a6]
a9=p6.c
if(a8>>>0!==a8||a8>=a9.length)return A.a(a9,a8)
b0=a9[a8]
if(b0<a1)continue
b1=a5+1
if(!(a5<a7))return A.a(q,a5)
q[a5]=a8
a7=p6.f
if(a8>>>0!==a8||a8>=a7.length)return A.a(a7,a8)
b2=a7[a8]
a7=p6.e
if(a8>>>0!==a8||a8>=a7.length)return A.a(a7,a8)
b3=a7[a8]
if(b2<l||f<b3-0.000006){a5=b1
continue}a7=p6.a
if(a8>>>0!==a8||a8>=a7.length)return A.a(a7,a8)
b4=a7[a8]
a7=p6.b
if(a8>>>0!==a8||a8>=a7.length)return A.a(a7,a8)
b5=a7[a8]
a7=p6.d
if(a8>>>0!==a8||a8>=a7.length)return A.a(a7,a8)
b6=a7[a8]
b7=b0-b4
b8=b6-b5
b9=b7*b7+b8*b8
c0=1/Math.sqrt(b9)
c1=B.c.E(0.0000025*c0,1e-12,0.49)
c2=e*b8-d*b7
a7=Math.abs(c2*b*c0)
if(a7<=0.000001){a9=b4-k
c3=b5-j
c4=b0-k
c5=b6-j
c6=Math.abs(c4*d-c5*e)*b
c7=k-b4
c8=j-b5
c9=Math.abs(c7*b8-c8*b7)*c0
d0=i-b4
d1=h-b5
d2=Math.abs(d0*b8-d1*b7)*c0
d3=Math.abs(a9*d-c3*e)*b<=0.000006
if(d3||c6<=0.000006||c9<=0.000006||d2<=0.000006){d4=1/b9
if(d3){d5=(a9*e+c3*d)*a2
if(d5>a&&d5<a3){++o
if(o>32768)return!1
if(!(m<p.length))return A.a(p,m)
B.a.l(p[m],d5)}}if(c6<=0.000006){d5=(c4*e+c5*d)*a2
if(d5>a&&d5<a3){++o
if(o>32768)return!1
if(!(m<p.length))return A.a(p,m)
B.a.l(p[m],d5)}}if(c9<=0.000006){d6=(c7*b7+c8*b8)*d4
if(d6>c1&&d6<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.l(p[a8],d6)}}if(d2<=0.000006){d6=(d0*b7+d1*b8)*d4
if(d6>c1&&d6<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.l(p[a8],d6)}}}if(!(d3&&c6<=0.000006))d7=c9<=0.000006&&d2<=0.000006
else d7=!0
if(d7||a7<=1e-13){a5=b1
continue}}d8=b4-k
d9=b5-j
e0=1/c2
d5=(d8*b8-d9*b7)*e0
d6=(d8*d-d9*e)*e0
e1=0.000006*c0
if(d5>=-a0&&d5<=a4&&d6>=-e1&&d6<=1+e1){e2=B.c.E(d5,0,1)
e3=B.c.E(d6,0,1)
a7=k+e2*e-(b4+e3*b7)
a9=j+e2*d-(b5+e3*b8)
if(a7*a7+a9*a9<=14400000000000002e-26){if(e2>a&&e2<a3){++o
if(o>32768)return!1
if(!(m<p.length))return A.a(p,m)
B.a.l(p[m],e2)}if(e3>c1&&e3<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.l(p[a8],e3)}}}a5=b1}B.a.sm(q,a5)
B.a.l(q,m)}e4=p6.at
B.a.j(e4)
e5=p6.ax
B.a.j(e5)
e6=p6.ay
B.a.j(e6)
e7=p6.ch
e7.j(0)
e8=new A.iB(e7,e4,e5,e6)
e9=p6.CW
B.a.j(e9)
f0=p6.cx
B.a.j(f0)
f1=p6.cy
B.a.j(f1)
f2=p6.db
B.a.j(f2)
f3=p6.id
f3.j(0)
for(m=0;m<p1.b;++m){s=p6.a
if(!(m<s.length))return A.a(s,m)
f4=s[m]
s=p6.b
if(!(m<s.length))return A.a(s,m)
f5=s[m]
s=p6.c
if(!(m<s.length))return A.a(s,m)
f6=s[m]
s=p6.d
if(!(m<s.length))return A.a(s,m)
f7=s[m]
s=p6.x
if(!(m<s.length))return A.a(s,m)
f8=s[m]
s=p6.r
if(!(m<s.length))return A.a(s,m)
f9=s[m]
s=p6.w
if(!(m<s.length))return A.a(s,m)
g0=s[m]
s=f8===1
g1=s?f9:g0
g2=s?g0:f9
l=p6.y
if(!(m<l.length))return A.a(l,m)
g3=l[m]!==0
if(!(m<p.length))return A.a(p,m)
g4=p[m]
g5=e8.$3(f4,f5,g1)
if(g4.length!==0){B.a.ew(g4)
for(l=f6-f4,a1=f7-f5,g6=0,g7=0;g7<g4.length;++g7){d5=g4[g7]
if(d5-g6<=1e-9||1-d5<=1e-9)continue
g8=s?d5:1-d5
g9=e8.$3(f4+l*d5,f5+a1*d5,f9+g8)
if(g9!==g5){a3=g3?f8:0
if(!A.l4(g5,g9,a3,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1
g6=d5
g5=g9}}}h0=e8.$3(f6,f7,g2)
if(h0!==g5){s=g3?f8:0
if(!A.l4(g5,h0,s,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1}}h1=e9.length
if(h1===0)return!0
h2=p6.dx
B.a.j(h2)
h3=p6.dy
B.a.j(h3)
h4=p6.fr
B.a.j(h4)
h5=p6.fx
B.a.j(h5)
for(h6=0;h6<h1;++h6){if(!(h6<f1.length))return A.a(f1,h6)
if(f1[h6]===0){if(!(h6<f2.length))return A.a(f2,h6)
s=f2[h6]===0}else s=!1
if(s)continue
if(!(h6<e9.length))return A.a(e9,h6)
d6=e9[h6]
if(!(h6<f0.length))return A.a(f0,h6)
h7=f0[h6]
s=e4.length
if(!(h7>=0&&h7<s))return A.a(e4,h7)
p=e4[h7]
if(!(d6>=0&&d6<s))return A.a(e4,d6)
h8=p-e4[d6]
p=e5.length
if(!(h7<p))return A.a(e5,h7)
s=e5[h7]
if(!(d6<p))return A.a(e5,d6)
if(h8>=Math.abs(s-e5[d6]))B.a.l(h4,h6)
else B.a.l(h5,h6)
if(h8>0)B.a.l(h2,h6)
s=e5.length
if(!(d6<s))return A.a(e5,d6)
p=e5[d6]
if(!(h7<s))return A.a(e5,h7)
if(p!==e5[h7])B.a.l(h3,h6)}if(h4.length===0&&h5.length===0)return!0
B.a.aD(h2,new A.iw(e4,e9))
B.a.aD(h4,new A.ix(e4,e9,f0))
B.a.aD(h3,new A.iy(e5,e9,f0))
B.a.aD(h5,new A.iz(e5,e9,f0))
h9=p6.k1
B.a.j(h9)
i0=p6.k2
B.a.j(i0)
i1=p6.k3
B.a.j(i1)
i2=p6.k4
for(s=t.t;i2.length<e4.length;)B.a.l(i2,A.h([],s))
for(m=0;m<e4.length;++m){if(!(m<i2.length))return A.a(i2,m)
B.a.j(i2[m])}i3=new A.it(h9,i0,i1,i2)
i4=p6.fy
B.a.j(i4)
i5=h2.length
for(i6=0,n=0;n<h4.length;++n){h6=h4[n]
if(!(h6<e9.length))return A.a(e9,h6)
d6=e9[h6]
if(!(h6<f0.length))return A.a(f0,h6)
h7=f0[h6]
s=e4.length
if(!(d6>=0&&d6<s))return A.a(e4,d6)
i7=e4[d6]
if(!(h7>=0&&h7<s))return A.a(e4,h7)
d8=e4[h7]
s=e5.length
if(!(d6<s))return A.a(e5,d6)
i8=e5[d6]
if(!(h7<s))return A.a(e5,h7)
i9=0.5*(i7+d8)
j0=0.5*(i8+e5[h7])
while(i6<i5){if(!(i6>=0&&i6<h2.length))return A.a(h2,i6)
j1=h2[i6]
if(!(j1<e9.length))return A.a(e9,j1)
s=e9[j1]
if(!(s>=0&&s<e4.length))return A.a(e4,s)
if(e4[s]>i9)break
B.a.l(i4,j1);++i6}for(j2=0,j3=0,a5=0,a6=0;a6<i4.length;++a6){j4=i4[a6]
s=B.a.h(e9,j4)
if(!(s>=0&&s<e4.length))return A.a(e4,s)
j5=e4[s]
s=B.a.h(f0,j4)
if(!(s>=0&&s<e4.length))return A.a(e4,s)
j6=e4[s]
if(j6<=i9)continue
b1=a5+1
if(!(a5<i4.length))return A.a(i4,a5)
i4[a5]=j4
if(j4===h6){a5=b1
continue}s=B.a.h(e9,j4)
if(!(s>=0&&s<e5.length))return A.a(e5,s)
j7=e5[s]
s=B.a.h(f0,j4)
if(!(s>=0&&s<e5.length))return A.a(e5,s)
if((i9-j5)*(e5[s]-j7)<(j0-j7)*(j6-j5)){j2+=B.a.h(f1,j4)
j3+=B.a.h(f2,j4)}a5=b1}B.a.sm(i4,a5)
if(!(h6<f1.length))return A.a(f1,h6)
s=f1[h6]
if(!(h6<f2.length))return A.a(f2,h6)
p=f2[h6]
j8=A.ik(j2!==0,j3!==0,p4)
j9=A.ik(j2+s!==0,j3+p!==0,p4)
if(j8===j9)continue
if(j9)i3.$2(d6,h7)
else i3.$2(h7,d6)}k0=p6.go
B.a.j(k0)
k1=h3.length
for(k2=0,n=0;n<h5.length;++n){h6=h5[n]
if(!(h6<e9.length))return A.a(e9,h6)
d6=e9[h6]
if(!(h6<f0.length))return A.a(f0,h6)
h7=f0[h6]
s=e4.length
if(!(d6>=0&&d6<s))return A.a(e4,d6)
i7=e4[d6]
if(!(h7>=0&&h7<s))return A.a(e4,h7)
d8=e4[h7]
s=e5.length
if(!(d6<s))return A.a(e5,d6)
i8=e5[d6]
if(!(h7<s))return A.a(e5,h7)
d9=e5[h7]
i9=0.5*(i7+d8)
j0=0.5*(i8+d9)
while(k2<k1){if(!(k2>=0&&k2<h3.length))return A.a(h3,k2)
j1=h3[k2]
if(!(j1<e9.length))return A.a(e9,j1)
k3=e9[j1]
if(!(j1<f0.length))return A.a(f0,j1)
k4=f0[j1]
s=e5.length
if(!(k3>=0&&k3<s))return A.a(e5,k3)
p=e5[k3]
if(!(k4>=0&&k4<s))return A.a(e5,k4)
if(Math.min(p,e5[k4])>j0)break
B.a.l(k0,j1);++k2}for(k5=0,k6=0,a5=0,a6=0;a6<k0.length;++a6){j4=k0[a6]
k7=B.a.h(e9,j4)
k8=B.a.h(f0,j4)
s=e5.length
if(!(k7>=0&&k7<s))return A.a(e5,k7)
j7=e5[k7]
if(!(k8>=0&&k8<s))return A.a(e5,k8)
k9=e5[k8]
if((j7>k9?j7:k9)<=j0)continue
b1=a5+1
if(!(a5<k0.length))return A.a(k0,a5)
k0[a5]=j4
if(j4===h6){a5=b1
continue}s=e4.length
if(!(k7<s))return A.a(e4,k7)
j5=e4[k7]
if(!(k8<s))return A.a(e4,k8)
j6=e4[k8]
l0=j7<k9?1:-1
l1=(j0-j7)*(j6-j5)
l2=(i9-j5)*(k9-j7)
if(l0===1?l1<l2:l1>l2){k5-=B.a.h(f1,j4)*l0
k6-=B.a.h(f2,j4)*l0}a5=b1}B.a.sm(k0,a5)
l3=i8<d9?1:-1
if(!(h6<f1.length))return A.a(f1,h6)
s=f1[h6]
if(!(h6<f2.length))return A.a(f2,h6)
p=f2[h6]
l4=A.ik(k5!==0,k6!==0,p4)
if(l4===A.ik(k5-s*l3!==0,k6-p*l3!==0,p4))continue
if(l4===(l3===1))i3.$2(d6,h7)
else i3.$2(h7,d6)}l5=h9.length
l6=p6.ok
l7=p6.p1
B.a.j(l7)
l8=p6.p2
B.a.j(l8)
l9=p6.p3
B.a.j(l9)
m0=p6.p4
B.a.j(m0)
m1=p6.R8
B.a.j(m1)
m2=p6.RG
B.a.j(m2)
m3=p6.rx
B.a.j(m3)
m4=p6.ry
B.a.j(m4)
for(m5=l5+1,m6=0;m6<l5;++m6){if(!(m6<i1.length))return A.a(i1,m6)
if(i1[m6])continue
B.a.j(l6)
if(!(m6<h9.length))return A.a(h9,m6)
m7=h9[m6]
for(m8=m5,m9=m6;n0=m8-1,n1=!1,m8>0;m8=n0,m9=n3){B.a.p(i1,m9,!0)
if(!(m9>=0&&m9<h9.length))return A.a(h9,m9)
d6=h9[m9]
if(!(m9<i0.length))return A.a(i0,m9)
h7=i0[m9]
B.a.l(l6,d6)
if(h7===m7){n1=!0
break}if(!(h7>=0&&h7<i2.length))return A.a(i2,h7)
n2=i2[h7]
for(s=n2.length,p=i1.length,n3=-1,n4=0,n5=0;n5<s;++n5){j1=n2[n5]
if(!(j1>=0&&j1<p))return A.a(i1,j1)
if(!i1[j1]){++n4
n3=j1}}if(n4===0)break
if(n4>1){s=e5.length
if(!(d6>=0&&d6<s))return A.a(e5,d6)
p=e5[d6]
if(!(h7<s))return A.a(e5,h7)
s=e5[h7]
l=e4.length
if(!(d6<l))return A.a(e4,d6)
a1=e4[d6]
if(!(h7<l))return A.a(e4,h7)
n6=Math.atan2(p-s,a1-e4[h7])
for(n7=1/0,n5=0;n5<n2.length;++n5){j1=n2[n5]
if(!(j1>=0&&j1<i1.length))return A.a(i1,j1)
if(i1[j1])continue
if(!(j1<i0.length))return A.a(i0,j1)
n8=i0[j1]
s=e5.length
if(!(n8>=0&&n8<s))return A.a(e5,n8)
p=e5[n8]
if(!(h7<s))return A.a(e5,h7)
s=e5[h7]
l=e4.length
if(!(n8<l))return A.a(e4,n8)
a1=e4[n8]
if(!(h7<l))return A.a(e4,h7)
n9=n6-Math.atan2(p-s,a1-e4[h7])
while(n9<=0)n9+=6.283185307179586
if(n9<n7){n7=n9
n3=j1}}}}if(!n1||l6.length<3){p5.w=p5.r=p5.f=0
return p5.x=!1}o0=l6.length
if(0>=o0)return A.a(l6,0)
s=l6[0]
p=e6.length
if(!(s>=0&&s<p))return A.a(e6,s)
o1=e6[s]
l=e4.length
if(!(s<l))return A.a(e4,s)
o2=e4[s]
a1=e5.length
if(!(s<a1))return A.a(e5,s)
o3=e5[s]
for(o4=0,m=1;m<o0;++m){o5=l6[m]
if(!(o5>=0&&o5<p))return A.a(e6,o5)
o6=e6[o5]
if(!(o5<l))return A.a(e4,o5)
o7=e4[o5]
if(!(o5<a1))return A.a(e5,o5)
o8=e5[o5]
s=!0
if(!(o6<o1))if(o6===o1){if(!(o8<o3))s=o8===o3&&o7<o2}else s=!1
if(s){o3=o8
o2=o7
o1=o6
o4=m}}B.a.l(m4,m4.length)
B.a.l(l8,l7.length)
B.a.ae(l7,l6)
B.a.l(l9,l7.length)
B.a.l(m0,o4)
B.a.l(m1,o1)
B.a.l(m2,o2)
B.a.l(m3,o3)}B.a.aD(m4,new A.iA(m1,m3,m2))
for(o9=0;o9<m4.length;++o9){p0=m4[o9]
if(!(p0<l8.length))return A.a(l8,p0)
s=l8[p0]
if(!(p0<l9.length))return A.a(l9,p0)
p=l9[p0]
if(!(p0<m0.length))return A.a(m0,p0)
A.o3(l7,s,p,m0[p0],e4,e5,p5)}return!0},
ik(a,b,c){var s
switch(c){case 2:s=a||b
break
case 3:s=a&&!b
break
case 4:s=a&&b
break
case 5:s=a!==b
break
default:s=a||b
break}return s},
lp(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jO(a,b){var s=4294967296,r=B.b.O(a,s),q=B.b.O(b,s)
return(A.lp((a>>>0^r>>>0)>>>0,73856093)^A.lp((b>>>0^q>>>0)>>>0,19349663))&2147483647},
l4(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.length
if(!(a>=0&&a<d))return A.a(a1,a)
s=a1[a]
r=a2.length
if(!(a<r))return A.a(a2,a)
q=a2[a]
if(!(b>=0&&b<d))return A.a(a1,b)
p=a1[b]
if(!(b<r))return A.a(a2,b)
o=a2[b]
if(!(s<p))d=s===p&&q<o
else d=!0
if(d){n=a0
m=c
l=b
k=a}else{m=-c
n=-a0
l=a
k=b}j=A.jO(k,l)
i=a7.h(0,j)
if(i!=null)for(d=i.length,r=a3.length,h=a4.length,g=0;g<d;++g){f=i[g]
if(!(f>=0&&f<r))return A.a(a3,f)
if(a3[f]===k){if(!(f<h))return A.a(a4,f)
e=a4[f]===l}else e=!1
if(e){if(!(f<a5.length))return A.a(a5,f)
B.a.p(a5,f,a5[f]+m)
if(!(f<a6.length))return A.a(a6,f)
B.a.p(a6,f,a6[f]+n)
return!0}}d=a3.length
if(d>=32768)return!1
B.a.l(a3,k)
B.a.l(a4,l)
B.a.l(a5,m)
B.a.l(a6,n)
r=a7.h(0,j)
if(r==null){r=A.h([],t.t)
a7.p(0,j,r)}B.a.l(r,d)
return!0},
o3(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4-a3
a8.a2(!0)
for(s=0,r=0,q=0,p=0;p<a1;++p){o=a5+p
n=a3+B.b.S(o,a1)
m=a2.length
if(!(n<m))return A.a(a2,n)
l=a2[n]
n=a6.length
if(!(l>=0&&l<n))return A.a(a6,l)
k=a6[l]
j=a7.length
if(!(l<j))return A.a(a7,l)
i=a7[l]
o=a3+B.b.S(o+1,a1)
if(!(o<m))return A.a(a2,o)
h=a2[o]
if(!(h>=0&&h<n))return A.a(a6,h)
g=a6[h]
if(!(h<j))return A.a(a7,h)
f=a7[h]
if(q>0){e=k-s
d=i-r
c=g-k
b=f-i
a=Math.sqrt(e*e+d*d)
a0=Math.sqrt(c*c+b*b)
if(a>0&&a0>0){o=a*a0
if((e*c+d*b)/o>0.999999&&Math.abs(e*b-d*c)/o<=0.000001)continue}}a8.n(k,i);++q
r=i
s=k}a8.a0()},
ls(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Raster output is too small"
if(d<0||e<0||d>65535||e>65535)throw A.f(A.ax("Raster dimensions "+d+"x"+e+" must be in 0..65535",h))
s=d
r=d*e
n=s
if(typeof n!=="number")return n.cF()
if(!(n<d))if(e>0){n=s
m=B.b.a1(c.gt().length,e)
if(typeof n!=="number")return n.cE()
m=n>m
n=m}else n=!1
else n=!0
if(n)throw A.f(A.ax(g,h))
n=s
if(typeof n!=="number")return n.a8()
l=n*e
if(l>c.gt().length)throw A.f(A.ax(g,h))
n=f.b
if(n)A.bM(c,l)
else A.bD(c.gt(),l)
m=!0
if(d>0)if(e>0){k=a.b
k===$&&A.Q()
if(!(k<=0)){m=a.c
m===$&&A.Q()
m=m<=0}}if(m)return
m=a.b
m===$&&A.Q()
q=d/m
m=a.c
m===$&&A.Q()
p=e/m
o=f.ax
f.ax=a
try{A.ir(a,b,255,c,0,0,s,0,0,d,e,q,0,0,p,0,0,h,f,0,!0,n)
j=Math.max(A.j(r),f.y2)
f.y2=0
i=j<=65536&&!f.Q
f.Q=!1
if(i){if(++f.bB>=16){f.bB=0
f.hR()}}else f.bB=0}finally{f.sfM(o)}},
ir(c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null
if(d6>=d8||d7>=d9||d1<=0)return
s=f0?d2:c8
r=c9.w
for(q=r.length-1,p=e8+1,o=e8*3,n=o+1,m=e3>=0,l=e1>=0,k=e2>=0,j=e0>=0,i=t.a,h=s!=null,g=o+2;q>=0;--q){if(!(q<r.length))return A.a(r,q)
f=r[q]
if(!f.ch){if(!f.e)e=(f.b!=null||f.f!=null)&&d0>=f.c&&d0<f.d
else e=!1
e=!e}else e=!0
if(e)continue
e=f.a.e.q(d0)
if(0>=e.length)return A.a(e,0)
if(B.c.R(B.b.E(B.c.K(d1*A.br(e[0])/100),0,255)*f.aV(d0)/255)===0)continue
d=f.ay
c=f.Q
e=f.y
b=e===2||e===4
a=f.ax?255:d1
a0=d!=null
a1=!1
if(a0){if(!d.e)a2=(d.b!=null||d.f!=null)&&d0>=d.c&&d0<d.d
else a2=!1
if(a2){a2=d.a.e.q(d0)
if(0>=a2.length)return A.a(a2,0)
a2=B.c.R(B.b.E(B.c.K(a*A.br(a2[0])/100),0,255)*d.aV(d0)/255)>0
a1=a2}}if(a0&&!a1&&!b)continue
if(!a1){if(c===0)A.c6(f,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,0,!0,!1,!1,!1,!0)
else{a3=f.av(d0)
if(a3!=null){e=j?a3.a:a3.c
a0=k?a3.b:a3.d
a4=A.ai(e0*e+e2*a0+e4,d6,d8,-1)
e=l?a3.a:a3.c
a0=m?a3.b:a3.d
a5=A.ai(e1*e+e3*a0+e5,d7,d9,-1)
e=j?a3.c:a3.a
a0=k?a3.d:a3.b
a6=A.ah(e0*e+e2*a0+e4,d6,d8,1)
e=l?a3.c:a3.a
a0=m?a3.d:a3.b
a7=A.ah(e1*e+e3*a0+e5,d7,d9,1)
a8=a6-a4
a9=a7-a5
if(a8>0&&a9>0){if(f.f==null){e=f.b
b0=e==null?c8:e.gcI()}else b0=c8
e=!1
if(b0!=null){a0=b0.y
if(a0!=null){if(h){a2=$.k
if(a2!=null){e=!1
if(a0.w){a0=a0.f
if(a0!=null)if(a0.a!=null){e=a0.q(0)
if(0>=e.length)return A.a(e,0)
e=e[0]!==0}else e=!0}e=!e}}}else e=!0}if(e){A.c6(f,d0,d1,d2,d3,d4,d5,a4,a5,a6,a7,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,c,!0,!1,!1,!1,!0)
continue}e=a8*a9
b1=e7.az(g,e)
if(f0)A.bM(b1,e)
else{a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}A.bD(a0,e)}A.c6(f,d0,d1,b1,a4,a5,a8,a4,a5,a6,a7,e0,e1,e2,e3,e4,e5,e6,e7,p,e9,f0,0,!0,!0,!1,!1,!0)
if(!(h&&A.pc(s,(a5-d4)*d5+a4-d3,d5,b1,a8,a9,c))){e=d2.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=d2.b
e=new Uint32Array(a0,e,b2)}else{e=d2.d
e.toString}a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}A.n8(e,a4-d3,a5-d4,d5,a0,0,0,a8,a8,a9,c)}}}}continue}b3=e===3||e===4
b4=f.av(d0)
if(b4==null)continue
e=j?b4.a:b4.c
a0=k?b4.b:b4.d
b5=A.ai(e0*e+e2*a0+e4,d6,d8,-1)
e=l?b4.a:b4.c
a0=m?b4.b:b4.d
b6=A.ai(e1*e+e3*a0+e5,d7,d9,-1)
e=j?b4.c:b4.a
a0=k?b4.d:b4.b
b7=A.ah(e0*e+e2*a0+e4,d6,d8,1)
e=l?b4.c:b4.a
a0=m?b4.d:b4.b
b8=A.ah(e1*e+e3*a0+e5,d7,d9,1)
if(b5>=b7||b6>=b8)continue
b9=d.av(d0)
if(b9!=null){e=j?b9.a:b9.c
a0=k?b9.b:b9.d
c0=A.ai(e0*e+e2*a0+e4,b5,b7,-1)
e=l?b9.a:b9.c
a0=m?b9.b:b9.d
c1=A.ai(e1*e+e3*a0+e5,b6,b8,-1)
e=j?b9.c:b9.a
a0=k?b9.d:b9.b
c2=A.ah(e0*e+e2*a0+e4,b5,b7,1)
e=l?b9.c:b9.a
a0=m?b9.d:b9.b
c3=A.ah(e1*e+e3*a0+e5,b6,b8,1)}else{c3=d7
c2=d6
c1=c3
c0=c2}c4=c0<c2&&c1<c3
if(!b&&!c4)continue
if(b&&!c4&&c===0&&e6==null){A.c6(f,d0,d1,d2,d3,d4,d5,b5,b6,b7,b8,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,0,!0,!1,!1,!1,!0)
continue}a4=b?b5:c0
a5=b?b6:c1
a6=b?b7:c2
a7=b?b8:c3
a8=a6-a4
a9=a7-a5
c5=a8*a9
b1=e7.az(o,c5)
if(f0)A.bM(b1,c5)
else{e=b1.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=b1.b
e=new Uint32Array(a0,e,b2)}else{e=b1.d
e.toString}A.bD(e,c5)}A.c6(f,d0,d1,b1,a4,a5,a8,a4,a5,a6,a7,e0,e1,e2,e3,e4,e5,c8,e7,p,e9,f0,0,!0,!0,!1,!1,!0)
c6=e7.az(n,c5)
if(f0)A.bM(c6,c5)
else{e=c6.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=c6.b
e=new Uint32Array(a0,e,b2)}else{e=c6.d
e.toString}A.bD(e,c5)}if(c4)A.c6(d,d0,a,c6,a4,a5,a8,c0,c1,c2,c3,e0,e1,e2,e3,e4,e5,c8,e7,p,e9,f0,0,!0,!0,!b3,!1,!0)
if(e6!=null){e=d2.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=d2.b
e=new Uint32Array(a0,e,b2)}else{e=d2.d
e.toString}a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}a2=c6.c
if(a2!=null){c7=i.a(A.u($.k.memory).buffer)
b2=c6.b
a2=new Uint32Array(c7,a2,b2)}else{a2=c6.d
a2.toString}A.o_(e,d3,d4,d5,a0,a2,a8,a9,a4,a5,b,b3,c,e6)
continue}if(c===0&&f0&&A.pe(d2,d3,d4,d5,b1,c6,a8,a9,a4,a5,b,b3)){++e7.x
continue}e=d2.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=d2.b
e=new Uint32Array(a0,e,b2)}else{e=d2.d
e.toString}a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}a2=c6.c
if(a2!=null){c7=i.a(A.u($.k.memory).buffer)
b2=c6.b
a2=new Uint32Array(c7,a2,b2)}else{a2=c6.d
a2.toString}A.nZ(e,d3,d4,d5,a0,a2,a8,a9,a4,a5,b,b3,c)}},
o_(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=c0+b8,a9=c1+b9,b0=c5.a.gt(),b1=c5.b*2
for(s=b2.length,r=c4===0,q=!c3,p=b7.length,o=b6.length,n=b0.length,m=0;m<b1;m+=2){if(!(m<n))return A.a(b0,m)
l=b0[m]
k=l>>>16
if(k<c1)continue
if(k>=a9)break
j=m+1
if(!(j<n))return A.a(b0,j)
i=b0[j]
h=l&65535
g=h<c0?c0:h
f=h+(i>>>8)
if(f>a8)f=a8
if(g>=f)continue
e=(i&255)+1
d=(k-c1)*b8-c0
c=(k-b4)*b5-b3
for(j=e!==256,b=g;b<f;++b){a=d+b
if(!(a>=0&&a<o))return A.a(b6,a)
a0=b6[a]
if(a0===0)continue
if(!(a<p))return A.a(b7,a)
a1=b7[a]
if(q){a2=a1>>>24
a3=c2?255-a2:a2}else{a4=19595*(a1>>>16&255)+38470*(a1>>>8&255)+7471*(a1&255)+32768>>>16
a5=a4>255?255:a4
a3=c2?255-a5:a5}if(a3===0)continue
a6=a3===255?a0:A.G(a0,a3)
if(j)a6=A.ag(a6,e)
if(a6===0)continue
a7=c+b
if(r){if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.q(a6,b2[a7])}else{if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.aT(a6,b2[a7],c4)}b2.$flags&2&&A.d(b2)
if(!(a7>=0&&a7<s))return A.a(b2,a7)
b2[a7]=a}}},
nZ(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=c7-c0,b8=!d0
if(b8&&d1===0){if(!c9){for(b8=c3.length,s=c4.length,r=b9.length,q=c5-3,p=0;p<c6;++p){o=p*c5
n=(c8+p-c1)*c2+b7
for(m=0;m<q;){l=o+m
if(!(l>=0&&l<b8))return A.a(c3,l)
k=c3[l]
j=l+1
if(!(j<b8))return A.a(c3,j)
i=c3[j]
h=l+2
if(!(h<b8))return A.a(c3,h)
g=c3[h]
f=l+3
if(!(f<b8))return A.a(c3,f)
e=c3[f]
if((k|i|g|e)>>>0===0){m+=4
continue}if(!(l<s))return A.a(c4,l)
d=c4[l]
if(!(j<s))return A.a(c4,j)
c=c4[j]
if(!(h<s))return A.a(c4,h)
b=c4[h]
if(!(f<s))return A.a(c4,f)
a=c4[f]
if(((d|c|b|a)&4278190080)>>>0===0){m+=4
continue}a0=n+m
if((d&c&b&a)>>>0>=4278190080){if((k&i&g&e)>>>0>=4278190080){b9.$flags&2&&A.d(b9)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
b9[a0]=k
j=a0+1
if(!(j<r))return A.a(b9,j)
b9[j]=i
i=a0+2
if(!(i<r))return A.a(b9,i)
b9[i]=g
g=a0+3
if(!(g<r))return A.a(b9,g)
b9[g]=e}else{if(k!==0){if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.q(k,b9[a0])
b9.$flags&2&&A.d(b9)
b9[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
i=A.q(i,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
g=A.q(g,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
e=A.q(e,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=e}}m+=4
continue}a1=d>>>24
if(k!==0&&a1!==0){a2=a1===255?k:A.G(k,a1)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.q(a2,b9[a0])
b9.$flags&2&&A.d(b9)
b9[a0]=j}a3=c>>>24
if(i!==0&&a3!==0){a2=a3===255?i:A.G(i,a3)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.q(a2,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=h}a4=b>>>24
if(g!==0&&a4!==0){a2=a4===255?g:A.G(g,a4)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.q(a2,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=h}a5=a>>>24
if(e!==0&&a5!==0){a2=a5===255?e:A.G(e,a5)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.q(a2,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
a7=c4[j]>>>24
if(a7!==0){a2=a7===255?a6:A.G(a6,a7)
a8=n+m
if(!(a8>=0&&a8<r))return A.a(b9,a8)
j=A.q(a2,b9[a8])
b9.$flags&2&&A.d(b9)
b9[a8]=j}}++m}}return}for(b8=c3.length,s=c4.length,r=b9.length,q=c5-3,p=0;p<c6;++p){o=p*c5
n=(c8+p-c1)*c2+b7
for(m=0;m<q;){l=o+m
if(!(l>=0&&l<b8))return A.a(c3,l)
k=c3[l]
j=l+1
if(!(j<b8))return A.a(c3,j)
i=c3[j]
h=l+2
if(!(h<b8))return A.a(c3,h)
g=c3[h]
f=l+3
if(!(f<b8))return A.a(c3,f)
e=c3[f]
if((k|i|g|e)>>>0===0){m+=4
continue}if(!(l<s))return A.a(c4,l)
d=c4[l]
if(!(j<s))return A.a(c4,j)
c=c4[j]
if(!(h<s))return A.a(c4,h)
b=c4[h]
if(!(f<s))return A.a(c4,f)
a=c4[f]
if((d&c&b&a)>>>0>=4278190080){m+=4
continue}a0=n+m
if(((d|c|b|a)&4278190080)>>>0===0){if((k&i&g&e)>>>0>=4278190080){b9.$flags&2&&A.d(b9)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
b9[a0]=k
j=a0+1
if(!(j<r))return A.a(b9,j)
b9[j]=i
i=a0+2
if(!(i<r))return A.a(b9,i)
b9[i]=g
g=a0+3
if(!(g<r))return A.a(b9,g)
b9[g]=e}else{if(k!==0){if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.q(k,b9[a0])
b9.$flags&2&&A.d(b9)
b9[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
i=A.q(i,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
g=A.q(g,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
e=A.q(e,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=e}}m+=4
continue}a9=255-(d>>>24)
if(k!==0&&a9!==0){a2=a9===255?k:A.G(k,a9)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.q(a2,b9[a0])
b9.$flags&2&&A.d(b9)
b9[a0]=j}b0=255-(c>>>24)
if(i!==0&&b0!==0){a2=b0===255?i:A.G(i,b0)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.q(a2,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=h}b1=255-(b>>>24)
if(g!==0&&b1!==0){a2=b1===255?g:A.G(g,b1)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.q(a2,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=h}b2=255-(a>>>24)
if(e!==0&&b2!==0){a2=b2===255?e:A.G(e,b2)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.q(a2,b9[j])
b9.$flags&2&&A.d(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
b3=255-(c4[j]>>>24)
if(b3!==0){a2=b3===255?a6:A.G(a6,b3)
a8=n+m
if(!(a8>=0&&a8<r))return A.a(b9,a8)
j=A.q(a2,b9[a8])
b9.$flags&2&&A.d(b9)
b9[a8]=j}}++m}}return}for(s=b9.length,r=d1===0,j=c4.length,h=c3.length,p=0;p<c6;++p){o=p*c5
n=(c8+p-c1)*c2+b7
for(m=0;m<c5;++m){f=o+m
if(!(f>=0&&f<h))return A.a(c3,f)
a6=c3[f]
if(a6===0)continue
if(!(f<j))return A.a(c4,f)
b4=c4[f]
if(b8){a7=b4>>>24
b3=c9?255-a7:a7}else{b5=19595*(b4>>>16&255)+38470*(b4>>>8&255)+7471*(b4&255)+32768>>>16
b6=b5>255?255:b5
b3=c9?255-b6:b6}if(b3===0)continue
a2=b3===255?a6:A.G(a6,b3)
a8=n+m
if(r){if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.q(a2,b9[a8])}else{if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.aT(a2,b9[a8],d1)}b9.$flags&2&&A.d(b9)
if(!(a8>=0&&a8<s))return A.a(b9,a8)
b9[a8]=f}}},
eO(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
eM(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
eP(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
eN(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
ai(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.b5(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
ah(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.dS(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
eK(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k
if(a.gaB()){i.$flags&2&&A.d(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g
i[5]=h
return}if(a.gct()){a.d_(b)
s=a.z
r=a.Q
i.$flags&2&&A.d(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g+c*s+e*r
i[5]=h+d*s+f*r
return}q=a.ee(b)
p=q[0]
o=q[1]
n=q[4]
m=q[5]
l=q[12]
k=q[13]
i.$flags&2&&A.d(i)
i[0]=c*p+e*o
i[1]=d*p+f*o
i[2]=c*n+e*m
i[3]=d*n+f*m
i[4]=c*l+e*k+g
i[5]=d*l+f*k+h},
c6(l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3=null
if(!l4.em(l5))return
s=n5?l7:l3
r=o0?255:l4.hw(l5,l6)
q=n7?l4.aV(l5):255
if(r===0||q===0)return
if(!o0)p=n9&&r===255&&q===255
else p=!0
o=p?l3:l4.as
if(o!=null){n=l4.av(l5)
if(n==null)return
p=m1-65537
m=m3+65537
l=A.ai(A.eO(n,m5,m7,m9),p,m,-1)
k=m2-65537
j=m4+65537
i=A.ai(A.eP(n,m6,m8,n0),k,j,-1)
h=A.ah(A.eM(n,m5,m7,m9),p,m,1)
g=A.ah(A.eN(n,m6,m8,n0),k,j,1)
f=Math.max(l,m1)
e=Math.max(i,m2)
d=Math.min(h,m3)
c=Math.min(g,m4)
if(f>=d||e>=c)return
p=o.a
m=o.b
b=m5*p+m7*m
a=m6*p+m8*m
a0=isFinite(b)?B.c.E(b,-65537,65537):0
a1=isFinite(a)?B.c.E(a,-65537,65537):0
a2=B.c.R(a0*256)
a3=B.c.R(a1*256)
p=-a2
a4=B.b.aM(B.b.I(p,8),32)
m=-a3
a5=B.b.aM(B.b.I(m,8),32)
a6=p&255
a7=m&255
a8=Math.min(f,f+a4)
a9=Math.min(e,e+a5)
p=a6===0?0:1
b0=Math.max(d,d+a4+p)
p=a7===0?0:1
b1=Math.max(c,c+a5+p)
b2=Math.min(f,Math.max(l,a8))
b3=Math.min(e,Math.max(i,a9))
b4=Math.max(d,Math.min(h,b0))
b5=Math.max(c,Math.min(g,b1))
if(b4-b2>65535){b2=Math.max(b2,d-65535)
b4=Math.min(b4,b2+65535)}if(b5-b3>65535){b3=Math.max(b3,c-65535)
b5=Math.min(b5,b3+65535)}if(b2>=0&&b4>65535)b4=65535
if(b3>=0&&b5>65535)b5=65535
if((b4-b2)*(b5-b3)>16777216){b5=c
b4=d
b3=e
b2=f}b6=b2<0?-b2:0
b7=b3<0?-b3:0
b8=b2+b6
b9=b3+b7
c0=b4+b6
c1=b5+b7
c2=n8&&n1==null&&b6===0&&b7===0&&b2===f&&b3===e&&b4===d&&b5===c
c3=c0-b8
c4=c1-b9
c5=c2?l7:n2.az(n3*3+2,c3*c4)
c6=c2?l8:b8
c7=c2?l9:b9
c8=c2?l8:b2
c9=c2?l9:b3
d0=c2?m0:c3
if(!c2){p=c3*c4
if(n2.b)A.bM(c5,p)
else A.bD(c5.gt(),p)}p=c2?n3:n3+1
m=c2?n5:n2.b
A.c6(l4,l5,255,c5,c6,c7,d0,b8,b9,c0,c1,m5,m6,m7,m8,m9+b6,n0+b7,l3,n2,p,n4,m,0,!1,!1,!1,!0,!0)
d1=A.aL(r*q)
if(!n9)d2=a2===0&&a3===0
else d2=!0
p=!1
if(!d2)if(n1==null)if(n6===0)if(s!=null)if(d0===c3)if(c8===b2)if(c9===b3)p=(!c2||d1===255)&&A.pg(s,(e-l9)*m0+f-l8,m0,c5,c3,c4,f-b2,e-b3,d-f,c-e,a4,a5,a6,a7,(255-o.aR(16)<<16|255-o.aR(8)<<8|255-o.aR(0))>>>0,d1)
if(p)return
A.nY(o,d1,n6,c5.gt(),c8,c9,d0,new A.aO([b2,b3,b4,b5]),l7.gt(),l8,l9,m0,new A.aO([f,e,d,c]),a4,a5,a6,a7,c2,d2,n1)
return}d3=o1?l4.at:l3
if(d3==null)d4=l3
else{d5=d3.a.q(l5)
p=d3.b.q(l5)
if(0>=p.length)return A.a(p,0)
p=A.aZ(p[0])
m=d5.length
if(0>=m)return A.a(d5,0)
k=A.aZ(d5[0])
if(1>=m)return A.a(d5,1)
j=A.aZ(d5[1])
if(2>=m)return A.a(d5,2)
d4=(p<<24|k<<16|j<<8|A.aZ(d5[2]))>>>0}d6=n9&&d4!=null&&d4>>>24===255?l3:d4
if(q!==255||d6!=null){p=d6==null
d1=p?q:A.aL((d6>>>24)*q)
if(d1===0)return
n=l4.av(l5)
if(n==null)return
f=A.ai(A.eO(n,m5,m7,m9),m1,m3,-1)
e=A.ai(A.eP(n,m6,m8,n0),m2,m4,-1)
d=A.ah(A.eM(n,m5,m7,m9),m1,m3,1)
c=A.ah(A.eN(n,m6,m8,n0),m2,m4,1)
c3=d-f
c4=c-e
if(c3<=0||c4<=0)return
m=c3*c4
c5=n2.az(n3*3+2,m)
if(n5)A.bM(c5,m)
else A.bD(c5.gt(),m)
A.c6(l4,l5,l6,c5,f,e,c3,f,e,d,c,m5,m6,m7,m8,m9,n0,n1,n2,n3+1,n4,n5,0,!1,!1,n9,!1,!1)
d7=c5.gt()
d8=l7.gt()
d9=(e-l9)*m0+f-l8
for(m=d8.length,k=n6===0,j=d7.length,e0=d8.$flags|0,e1=0;e1<c4;++e1,d9+=m0)for(e2=e1*c3,e3=0;e3<c3;++e3){e4=e2+e3
if(!(e4>=0&&e4<j))return A.a(d7,e4)
e5=d7[e4]
if(e5===0)continue
if(p)e6=A.G(e5,d1)
else{e7=(e5>>>24)*d1+128
e6=A.G((d6&16777215|4278190080)>>>0,B.b.I(e7+B.b.I(e7,8),8))}e8=d9+e3
if(k){if(!(e8>=0&&e8<m))return A.a(d8,e8)
e4=A.q(e6,d8[e8])}else{if(!(e8>=0&&e8<m))return A.a(d8,e8)
e4=A.aT(e6,d8[e8],n6)}e0&2&&A.d(d8)
if(!(e8>=0&&e8<m))return A.a(d8,e8)
d8[e8]=e4}return}if(l4.ge8()){for(e5=l4,e9=0;e5!=null;e5=e5.db)++e9
if(e9===1){f0=n2.ca(n3)
A.eK(l4.a,l5,m5,m6,m7,m8,m9,n0,f0)
f1=f0[0]
f2=f0[1]
f3=f0[2]
f4=f0[3]
f5=f0[4]
f6=f0[5]}else{f7=n2.ok
while(f7.length<e9)B.a.l(f7,l3)
f8=e9-1
for(e5=l4;e5!=null;e5=e5.db,f8=f9){f9=f8-1
B.a.p(f7,f8,e5)}f0=n2.ca(n3)
for(f6=n0,f5=m9,f4=m8,f3=m7,f2=m6,f1=m5,e8=0;e8<e9;++e8){if(!(e8<f7.length))return A.a(f7,e8)
A.eK(f7[e8].a,l5,f1,f2,f3,f4,f5,f6,f0)
B.a.p(f7,e8,l3)
f1=f0[0]
f2=f0[1]
f3=f0[2]
f4=f0[3]
f5=f0[4]
f6=f0[5]}}}else{f6=n0
f5=m9
f4=m8
f3=m7
f2=m6
f1=m5}g0=n4&&l4.geb()
g1=l4.z
p=g1!=null
if(p&&l4.ge6()){g2=g0&&l4.ghp()?new A.cv([f1,f2,f3,f4,f5,f6,m1,m2,m3,m4]):l3
m=g2==null
g3=m?l3:n2.dm(l4,g2)
if(g3==null){g4=n2.cO(n3)
g4.j(0)
A.oz(g1,l5,f1,f2,f3,f4,f5,f6,m1,m2,m3,m4,g4,n2,n3)
if(!m)n2.c6(l4,g2,g4)}else if(n1==null&&g3.b!==0){g4=n2.cO(n3)
g4.dY(g3)}else g4=g3
if(g4.b===0)return
if(n1!=null){g5=n2.eG(n3)
A.fy(g4,n1,g5)
if(g5.b===0)return
g6=g5}else g6=g4
g7=Math.max(m1,g6.c)
g8=Math.max(m2,g6.d)
g9=Math.min(m3,g6.e)
h0=Math.min(m4,g6.f)
if(g7>=g9||g8>=h0)return}else{h0=m4
g9=m3
g8=m2
g7=m1
g6=n1}h1=l4.b
h2=l4.f
m=h1==null
h3=!1
if(m)if(h2!=null){k=!(Math.abs(f2)<1e-9&&Math.abs(f3)<1e-9)
h3=k}h4=!h3&&g6!=null&&p&&l4.ge6()&&l4.fi(l5)
if(h4){c3=g9-g7
p=c3*(h0-g8)
h5=n2.az(n3*3+2,p)
if(n5)A.bM(h5,p)
else A.bD(h5.gt(),p)
h6=l3
h7=c3
c7=g8
c6=g7
h8=0}else{h6=g6
h8=n6
h7=m0
c7=l9
c6=l8
h5=l7}if(!m)A.lr(h1,l5,r,h5,c6,c7,h7,g7,g8,g9,h0,f1,f2,f3,f4,f5,f6,h6,n2,n3+1,g0,n5,h8)
if(h2!=null){h9=l4.dT(l5)
p=h2.b
p===$&&A.Q()
m=h2.c
m===$&&A.Q()
i0=h2.ge9()
if(Math.abs(f2)<1e-9&&Math.abs(f3)<1e-9){k=f1>=0
i1=A.ai(f5+(k?0:f1*p),g7,g9,0)
i2=A.ah(f5+(k?f1*p:0),g7,g9,0)
p=f4>=0
i3=A.ai(f6+(p?0:f4*m),g8,h0,0)
i4=A.ah(f6+(p?f4*m:0),g8,h0,0)
if(i1<i2&&i3<i4)if(!i0)A.ir(h2,h9,r,h5,c6,c7,h7,i1,i3,i2,i4,f1,f2,f3,f4,f5,f6,h6,n2,n3+1,g0,n5)
else{i5=i2-i1
i6=i4-i3
i7=h4?n3+1:n3
p=i5*i6
i8=n2.az(i7*3+2,p)
if(n5)A.bM(i8,p)
else A.bD(i8.gt(),p)
A.ir(h2,h9,255,i8,i1,i3,i5,i1,i3,i2,i4,f1,f2,f3,f4,f5,f6,l3,n2,i7+1,g0,n5)
i9=i8.gt()
d8=h5.gt()
if(h6!=null){j0=h6.b*2
j1=h6.a.gt()
for(p=d8.length,m=h8===0,k=r!==255,j=i9.length,e0=j1.length,e2=d8.$flags|0,f8=0;f8<j0;f8+=2){if(!(f8<e0))return A.a(j1,f8)
j2=j1[f8]
e4=f8+1
if(!(e4<e0))return A.a(j1,e4)
j3=j1[e4]
e1=j2>>>16
if(e1<i3||e1>=i4)continue
e3=j2&65535
j4=e3<i1?i1:e3
j5=e3+(j3>>>8)
if(j5>i2)j5=i2
if(j4>=j5)continue
j6=(j3&255)+1
j7=(e1-i3)*i5-i1
j8=(e1-c7)*h7-c6
for(e4=j6===256,j9=j4;j9<j5;++j9){k0=j7+j9
if(!(k0>=0&&k0<j))return A.a(i9,k0)
e5=i9[k0]
if(e5===0)continue
k1=e4?e5:A.ag(e5,j6)
if(k)k1=A.G(k1,r)
if(k1===0)continue
e8=j8+j9
if(m){if(!(e8>=0&&e8<p))return A.a(d8,e8)
k0=A.q(k1,d8[e8])}else{if(!(e8>=0&&e8<p))return A.a(d8,e8)
k0=A.aT(k1,d8[e8],h8)}e2&2&&A.d(d8)
if(!(e8>=0&&e8<p))return A.a(d8,e8)
d8[e8]=k0}}}else for(p=d8.length,m=h8===0,k=r===255,j=i9.length,e0=i1-c6,e2=d8.$flags|0,e1=0;e1<i6;++e1){j7=e1*i5
j8=(i3+e1-c7)*h7+e0
for(e3=0;e3<i5;++e3){e4=j7+e3
if(!(e4>=0&&e4<j))return A.a(i9,e4)
e5=i9[e4]
if(e5===0)continue
k1=k?e5:A.G(e5,r)
if(k1===0)continue
e8=j8+e3
if(m){if(!(e8>=0&&e8<p))return A.a(d8,e8)
e4=A.q(k1,d8[e8])}else{if(!(e8>=0&&e8<p))return A.a(d8,e8)
e4=A.aT(k1,d8[e8],h8)}e2&2&&A.d(d8)
if(!(e8>=0&&e8<p))return A.a(d8,e8)
d8[e8]=e4}}}}else{k2=h2.gdQ()
k3=A.ai(A.eO(k2,f1,f3,f5),g7,g9,-1)
k4=A.ai(A.eP(k2,f2,f4,f6),g8,h0,-1)
k5=A.ah(A.eM(k2,f1,f3,f5),g7,g9,1)
k6=A.ah(A.eN(k2,f2,f4,f6),g8,h0,1)
if(k3<k5&&k4<k6){i5=k5-k3
i7=h4?n3+1:n3
k=i5*(k6-k4)
i8=n2.az(i7*3+2,k)
if(n5)A.bM(i8,k)
else A.bD(i8.gt(),k)
k7=i0?255:r
k8=i0?r:255
A.ir(h2,h9,k7,i8,k3,k4,i5,k3,k4,k5,k6,f1,f2,f3,f4,f5,f6,l3,n2,i7+1,g0,n5)
k=n2.cy
k.j(0)
k.a2(!0)
k.n(f5,f6)
j=f1*p
p=f2*p
k.n(j+f5,p+f6)
e0=f3*m
m=f4*m
k.n(j+e0+f5,p+m+f6)
k.n(e0+f5,m+f6)
k.a0()
n2.aP(k,!1,n2.gbU(),k3,k4,k5,k6)
k9=n2.gbU()
if(h6!=null){A.fy(n2.gbU(),h6,n2.gbt())
k9=n2.gbt()}j0=k9.b*2
j1=k9.a.gt()
i9=i8.gt()
d8=h5.gt()
for(p=i9.length,m=d8.length,k=h8===0,j=k8!==255,e0=j1.length,e2=d8.$flags|0,f8=0;f8<j0;f8+=2){if(!(f8<e0))return A.a(j1,f8)
j2=j1[f8]
e4=f8+1
if(!(e4<e0))return A.a(j1,e4)
j3=j1[e4]
e1=j2>>>16
e3=j2&65535
l0=j3>>>8
j6=(j3&255)+1
j7=(e1-k4)*i5+(e3-k3)
j8=(e1-c7)*h7+(e3-c6)
for(e4=j6===256,l1=0;l1<l0;++l1){k0=j7+l1
if(!(k0>=0&&k0<p))return A.a(i9,k0)
e5=i9[k0]
if(e5!==0){k1=e4?e5:A.ag(e5,j6)
if(j)k1=A.G(k1,k8)
if(k1===0)continue
e8=j8+l1
if(k){if(!(e8>=0&&e8<m))return A.a(d8,e8)
k0=A.q(k1,d8[e8])}else{if(!(e8>=0&&e8<m))return A.a(d8,e8)
k0=A.aT(k1,d8[e8],h8)}e2&2&&A.d(d8)
if(!(e8>=0&&e8<m))return A.a(d8,e8)
d8[e8]=k0}}}}}}if(h4){j1=g6.a.gt()
j0=g6.b*2
l2=h5.gt()
d8=l7.gt()
for(p=d8.length,m=n6===0,k=l2.length,j=j1.length,e0=d8.$flags|0,f8=0;f8<j0;f8+=2){if(!(f8<j))return A.a(j1,f8)
j2=j1[f8]
e2=f8+1
if(!(e2<j))return A.a(j1,e2)
j3=j1[e2]
e1=j2>>>16
e3=j2&65535
l0=j3>>>8
j6=(j3&255)+1
j7=(e1-c7)*h7+(e3-c6)
j8=(e1-l9)*m0+(e3-l8)
for(e2=j6===256,l1=0;l1<l0;++l1){e4=j7+l1
if(!(e4>=0&&e4<k))return A.a(l2,e4)
e5=l2[e4]
if(e5===0)continue
k1=e2?e5:A.ag(e5,j6)
e8=j8+l1
if(m){if(!(e8>=0&&e8<p))return A.a(d8,e8)
e4=A.q(k1,d8[e8])}else{if(!(e8>=0&&e8<p))return A.a(d8,e8)
e4=A.aT(k1,d8[e8],n6)}e0&2&&A.d(d8)
if(!(e8>=0&&e8<p))return A.a(d8,e8)
d8[e8]=e4}}}},
nY(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6={}
b6.a=b6.b=null
s=c4.a
b6.b=s[0]
r=s[1]
b6.a=s[2]
q=s[3]
s=c9.a
p=s[0]
o=s[1]
n=s[2]
m=s[3]
l=new A.ii(b6,d5,d0,c0,d2,d3,A.pm(),255-b7.aR(16),255-b7.aR(8),255-b7.aR(0))
if(d6!=null){k=d6.a.gt()
j=d6.b*2
for(s=c5.length,i=b9===0,h=b8!==255,g=c0.length,f=k.length,e=0;e<j;e+=2){if(!(e<f))return A.a(k,e)
d=k[e]
c=d>>>16
if(c<o)continue
if(c>=m)break
b=e+1
if(!(b<f))return A.a(k,b)
a=k[b]
a0=d&65535
a1=a0<p?p:a0
a2=a0+(a>>>8)
if(a2>n)a2=n
if(a1>=a2)continue
a3=(a&255)+1
a4=c+d1
a5=a4+1
a6=a4>=r&&a4<q?(a4-c2)*c3-c1:b5
a7=a5>=r&&a5<q?(a5-c2)*c3-c1:b5
a8=(c-c2)*c3-c1
a9=(c-c7)*c8-c6
for(b=a3!==256,b0=a1;b0<a2;++b0){b1=a8+b0
if(!(b1>=0&&b1<g))return A.a(c0,b1)
b2=c0[b1]
if(b2===0)continue
b2=l.$4(b2,b0,a6,a7)
if(h)b2=A.G(b2,b8)
if(b)b2=A.ag(b2,a3)
if(b2===0)continue
b3=a9+b0
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.q(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.aT(b2,c5[b3],b9)}c5.$flags&2&&A.d(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=b1}}return}for(s=c5.length,i=b9===0,h=b8!==255,g=c0.length,c=o;c<m;++c){a4=c+d1
a5=a4+1
a6=a4>=r&&a4<q?(a4-c2)*c3-c1:b5
a7=a5>=r&&a5<q?(a5-c2)*c3-c1:b5
a8=(c-c2)*c3-c1
a9=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){f=a8+b0
if(!(f>=0&&f<g))return A.a(c0,f)
b2=c0[f]
if(b2===0)continue
b2=l.$4(b2,b0,a6,a7)
b3=a9+b0
if(d4){c5.$flags&2&&A.d(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=b2}else{if(h)b2=A.G(b2,b8)
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.q(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.aT(b2,c5[b3],b9)}c5.$flags&2&&A.d(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=f}}}if(d4&&h)for(c=o;c<m;++c){b4=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){i=b4+b0
if(!(i>=0&&i<s))return A.a(c5,i)
h=A.G(c5[i],b8)
c5.$flags&2&&A.d(c5)
c5[i]=h}}},
oz(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b1.eI(b2),e=Math.max(Math.sqrt(a0*a0+a1*a1),Math.sqrt(a2*a2+a3*a3)),d=e<=0.000001?0.25:B.c.E(0.25/e,0.005,1.5),c=new A.iq(b1.eH(b2),f,b,d*d,a0,a1,a2,a3,a4,a5,b1,a6,a7,a8,a9,d)
if(a.length===1&&B.a.gad(a).gbA())c.$2(B.a.gad(a),b0)
else{s=b1.aq(0)
r=b1.aq(1)
q=b1.aq(2)
for(p=a.length,o=a8-a6,n=!1,m=0;m<a.length;a.length===p||(0,A.a4)(a),++m){l=a[m]
k=l.b
if(k==="n")continue
switch(k){case"s":k=3
break
case"i":k=4
break
case"f":k=5
break
default:k=2
break}c.$2(l,s)
j=l.c.q(b)
if(0>=j.length)return A.a(j,0)
i=B.b.E(B.c.R(A.lb(j[0])*2.56),0,256)
if(i!==256)s.er(i)
j=l.d
if(!j)h=!n&&k===3
else h=!0
if(h){if(q.b===0)for(g=a7;g<a9;++g)q.aQ(g,a6,o,256)
if(j){s.aN(r)
A.d7(q,r,s,3)}}j=!n
if(j&&k!==3)b0.aN(s)
else if(j)A.d7(q,s,b0,k)
else{b0.aN(r)
A.d7(r,s,b0,k)}n=!0}}},
o6(a,b,c,d,e){var s,r,q,p
for(s=a.r,r=a.e,q=r.$flags|0,p=0;p<s;++p){q&2&&A.d(r)
if(!(p<r.length))return A.a(r,p)
r[p]=1}A.ld(a,Math.abs(b),2,2,4,c,d,e)},
lr(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.c
if(f.gcq())s=c
else{r=f.e.q(b)
if(0>=r.length)return A.a(r,0)
s=B.b.E(B.c.R(c*A.br(r[0])/100),0,255)}if(s===0)return
if(!f.gaB()){q=b3.ca(b4)
A.eK(f,b,a6,a7,a8,a9,b0,b1,q)
p=q[0]
o=q[1]
n=q[2]
m=q[3]
l=q[4]
k=q[5]}else{k=b1
l=b0
m=a9
n=a8
o=a7
p=a6}j=b5&&f.gaT()
i=a.gbd()
for(h=i.length-1,r=b4+1;h>=0;--h){if(!(h<i.length))return A.a(i,h)
g=i[h]
if(g instanceof A.a8)A.lr(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,r,j,b6,b7)
else if(g instanceof A.bn)A.oC(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,j,b6,b7)}},
oC(b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=b8.c.q(b9)
if(0>=b7.length)return A.a(b7,0)
s=B.b.E(B.c.R(c0*A.br(b7[0])/100),0,255)
if(s===0)return
r=!1
if(d7){q=b8.id
if(q===$){if(b8.gcb())if(!b8.e||b8.d.a!=null){b7=b8.z
b7=b7==null?b6:b7.gH()
b7=b7!==!1
r=b7}b8.id!==$&&A.P()
b8.id=r
q=r}b7=q}else b7=r
p=b7?new A.cv([c9,d0,d1,d2,d3,d4,c5,c6,c7,c8]):b6
b7=p==null
o=b7?b6:d6.dm(b8,p)
if(o==null){n=!b8.e
if(n){q=b8.fx
if(q===$){r=B.a.ak(b8.a,A.k5())
b8.fx!==$&&A.P()
b8.fx=r
q=r}m=q}else m=!1
if(m){l=b8.b4(b9)
if(l==null)return
n=[A.ai(A.eO(l,c9,d1,d3),c5,c7,-2),A.ai(A.eP(l,d0,d2,d4),c6,c8,-2),A.ah(A.eM(l,c9,d1,d3),c5,c7,2),A.ah(A.eN(l,d0,d2,d4),c6,c8,2)]
if(n[0]>=n[2]||n[1]>=n[3])return
o=d6.gb2()
m=b8.a
A.jS(m,0,m.length,b9,new A.bI([c9,d0,d1,d2,d3,d4]),new A.aO(n),b8.f,o,d6,0)}else{l=A.oy(b8,b9,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d6)
if(l==null)return
m=l.a
k=m[0]
j=m[1]
i=m[2]
h=m[3]
g=n&&b8.f
f=d5==null&&b8.y==null&&d9===0
if(f&&d8){e=A.jY(b8,b9,s)
if(d6.fH(d6.dx,g,d6.gb2(),k,j,i,h,c1,c2,c3,c4,e)){o=d6.gb2()
if(!b7&&o.b>0)d6.c6(b8,p,o)
return}}else if(f&&!d8&&b7){e=A.jY(b8,b9,s)
n=c1.gt()
m=d6.ay
if(m==null)m=d6.ay=A.kp(256)
if(m.hG(d6.dx,g,k,j,i,h,n,c2,c3,c4,e))return}d6.aP(d6.dx,g,d6.gb2(),k,j,i,h)
o=d6.gb2()}if(!b7&&o.b>0)d6.c6(b8,p,o)}if(d5!=null){A.fy(o,d5,d6.gbt())
o=d6.gbt()}if(o.b===0)return
d=d8?c1:b6
c=b8.y
if(c==null){e=A.jY(b8,b9,s)
if(d9===0)A.kJ(c1.gt(),c2,c3,c4,o,e,d)
else A.n7(c1.gt(),c2,c3,c4,o,e,d9,d)}else{b=c9*d2-d0*d1
if(Math.abs(b)<=1e-12)return
a=1/b
a0=d2*a
a1=-d0*a
a2=-d1*a
a3=c9*a
a4=(d1*d4-d2*d3)*a
a5=(d0*d3-c9*d4)*a
a6=A.o4(c,b9,d6)
a7=c.d.q(b9)
a8=c.e.q(b9)
if(c.gho()){b7=a8.length
if(0>=b7)return A.a(a8,0)
n=a8[0]
m=a7.length
if(0>=m)return A.a(a7,0)
a9=n-a7[0]
if(1>=b7)return A.a(a8,1)
b7=a8[1]
if(1>=m)return A.a(a7,1)
b0=b7-a7[1]
b1=c.hl(b9,a9,b0)
if(b1!=null){A.o7(c1.gt(),c2,c3,c4,o,a6.gt(),s,d9,new A.bI([a0,a1,a2,a3,a4,a5]),a7[0],a7[1],Math.max(0.001,Math.sqrt(a9*a9+b0*b0)),b1)
return}}b7=!1
if(d!=null){n=$.k
if(n!=null){b7=o.a
n=o.b
m=c.w
b2=a7.length
if(0>=b2)return A.a(a7,0)
b3=a7[0]
if(1>=b2)return A.a(a7,1)
b2=a7[1]
b4=a8.length
if(0>=b4)return A.a(a8,0)
b5=a8[0]
if(1>=b4)return A.a(a8,1)
b5=A.pf(d,c2,c3,c4,b7,n,a6,s,d9,m,a0,a1,a2,a3,a4,a5,b3,b2,b5,a8[1])
b7=b5}}if(b7)return
b7=a7.length
n=a8.length
if(c.w){m=c1.gt()
b2=a6.gt()
if(0>=b7)return A.a(a7,0)
b3=a7[0]
if(1>=b7)return A.a(a7,1)
b7=a7[1]
if(0>=n)return A.a(a8,0)
b4=a8[0]
if(1>=n)return A.a(a8,1)
A.na(m,c2,c3,c4,o,b2,s,a0,a1,a2,a3,a4,a5,b3,b7,b4,a8[1])}else{m=c1.gt()
b2=a6.gt()
if(0>=b7)return A.a(a7,0)
b3=a7[0]
if(1>=b7)return A.a(a7,1)
b7=a7[1]
if(0>=n)return A.a(a8,0)
b4=a8[0]
if(1>=n)return A.a(a8,1)
A.n9(m,c2,c3,c4,o,b2,s,a0,a1,a2,a3,a4,a5,b3,b7,b4,a8[1])}}},
o7(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=c4.a,a7=a6[0],a8=a6[1],a9=a6[2],b0=a6[3],b1=a6[4],b2=a6[5],b3=c8.a,b4=c8.b,b5=1-b3*b3-b4*b4
if(!(b5>1e-12)||!(c7>0)||!isFinite(c7))return
s=a7/c7
r=a8/c7
q=c0.a.gt()
for(a6=b6.length,p=c3===0,o=c2!==255,n=c1.length,m=q.length,l=0;l<c0.b*2;l+=2){if(!(l<m))return A.a(q,l)
k=q[l]
j=l+1
if(!(j<m))return A.a(q,j)
i=q[j]
h=k&65535
g=k>>>16
f=(i&255)+1
j=h+0.5
e=g+0.5
d=(a7*j+a9*e+b1-c5)/c7-b3
c=(a8*j+b0*e+b2-c6)/c7-b4
b=(g-b8)*b9+h-b7
a=b+(i>>>8)
for(j=f!==256,a0=b;a0<a;++a0,d+=s,c+=r){a1=d*b3+c*b4
a2=a1*a1+b5*(d*d+c*c)
a3=(a1+(a2>0?Math.sqrt(a2):0))/b5
if(!(a3>0))a4=0
else a4=a3>=1?1023:B.c.K(a3*1023+0.5)
if(!(a4>=0&&a4<n))return A.a(c1,a4)
a5=c1[a4]
if(o)a5=A.G(a5,c2)
if(j)a5=A.ag(a5,f)
if(p){if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.q(a5,b6[a0])}else{if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.aT(a5,b6[a0],c3)}b6.$flags&2&&A.d(b6)
if(!(a0>=0&&a0<a6))return A.a(b6,a0)
b6[a0]=e}}},
dJ(a){var s,r,q
t.u.a(a)
A:{if(a instanceof A.aU){s=a.c
if(s===$){r=a.b!==1||B.a.ak(a.a,A.k5())
a.c!==$&&A.P()
a.c=r
s=r}q=s
break A}if(a instanceof A.a8){s=a.r
if(s===$){r=B.a.ak(a.a,A.k5())
a.r!==$&&A.P()
a.r=r
s=r}q=s
break A}if(a instanceof A.W){q=A.dJ(a.a)
break A}q=!1
break A}return q},
jS(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(c-b===1){if(!(b<a.length))return A.a(a,b)
s=A.dJ(a[b])}else s=!1
if(s){if(!(b<a.length))return A.a(a,b)
A.eL(a[b],d,e,a0,a1,a2,a3,a4)
return}s=e.a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
n=s[4]
m=s[5]
l=a3.dx
l.j(0)
for(k=b;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.dJ(j))A.bp(j,d,r,q,p,o,n,m,0.0625,l,a3,0,0)}if(l.r===0)a2.j(0)
else{s=a0.a
a3.aP(l,a1,a2,s[0],s[1],s[2],s[3])}i=a4*2
for(s=a4+1,h=i+1,k=b,g=null,f=null;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.dJ(j))continue
if(a2.b===0)A.eL(j,d,e,a0,a1,a2,a3,s)
else{if(g==null)g=a3.aq(i)
A.eL(j,d,e,a0,a1,g,a3,s)
if(f==null)f=a3.aq(h)
f.aN(a2)
A.d7(f,g,a2,a1?5:2)}}},
eL(a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
a1.a=a4
A:{s=a2 instanceof A.a8
r=s?a2:null
if(s){s=a4.a
q=s[0]
p=s[1]
o=s[2]
n=s[3]
m=s[4]
l=s[5]
s=r.c
if(!s.gaB()){k=a8.d3(a9)
A.eK(s,a3,q,p,o,n,m,l,k)
s=a1.a=new A.bI([k[0],k[1],k[2],k[3],k[4],k[5]])}else s=a4
j=r.a
A.jS(j,0,j.length,a3,s,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.W
i=s?a2:null
if(s){A.eL(i.a,a3,a4,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.aU
h=s?a2:null
if(s){g=h.a
s=h.b
if(s===1){A.jS(g,0,g.length,a3,a4,a5,a6,a7,a8,a9+1)
return}j=g.length
if(j===0){a7.j(0)
return}f=new A.ip(a1,a3,a5,a8,a9)
if(0>=j)return A.a(g,0)
f.$2(g[0],a7)
if(g.length===1){if(s===3||s===4)a7.j(0)
return}e=a9*2
d=a8.aq(e)
c=a8.aq(e+1)
for(j=s!==3,b=s===4,a=1;a<g.length;++a){if(a7.b===0)a0=!j||b
else a0=!1
if(a0)return
f.$2(g[a],c)
d.aN(a7)
A.d7(d,c,a7,s)}break A}throw A.f(A.aF("Expected a boolean path"))}},
oy(a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null,a5=a6.e
if(a5){s=a6.d.q(a7)
if(0>=s.length)return A.a(s,0)
r=s[0]
if(r<=0)return a4}else r=0
q=a6.b4(a7)
if(q==null)return a4
p=A.ai(A.eO(q,b2,b4,b6),a8,b0,-2)
o=A.ai(A.eP(q,b3,b5,b7),a9,b1,-2)
n=A.ah(A.eM(q,b2,b4,b6),a8,b0,2)
m=A.ah(A.eN(q,b3,b5,b7),a9,b1,2)
if(p>=n||o>=m)return a4
l=a6.go
if(l===$){k=a6.fP()
a6.go!==$&&A.P()
a6.go=k
l=k}if(l!=null){j=b8.du(l,a7)
if(j.r===0)return a4
a5=b8.dx
a5.j(0)
a5.aa(j,b2,b3,b4,b5,b6,b7)
return new A.aO([p,o,n,m])}if(!a5&&a6.z==null&&a6.a.length===1){i=B.a.gad(a6.a)
while(i instanceof A.W)i=i.a
if(i instanceof A.at&&!i.gH()){h=b8.dx
h.j(0)
A.lh(i,a7,0.0625,h,new A.bI([b2,b3,b4,b5,b6,b7]));++b8.r
return h.r===0?a4:new A.aO([p,o,n,m])}}g=Math.max(Math.sqrt(b2*b2+b3*b3),Math.sqrt(b4*b4+b5*b5))
f=g<=0.000001?0.25:B.c.E(0.25/g,0.005,1.5)
e=f*f
d=b8.cy
d.j(0)
c=a6.a
for(b=c.length-1;b>=0;--b){if(!(b<c.length))return A.a(c,b)
A.bp(c[b],a7,1,0,0,1,0,0,e,d,b8,0,0)}if(d.r===0)return a4
a=a6.z
if(a!=null){a0=b8.db
a0.j(0)
A.nN(d,a,a7,a0,b8.R8)
if(a0.r===0)return a4
a1=a0}else a1=d
if(a5){a2=b8.dy
a2.j(0)
A.ld(a1,r*0.5,a6.r,a6.w,a6.x,f,a2,b8.gdv())
if(a2.r===0)return a4
a1=a2}a3=b8.dx
a3.j(0)
a3.aa(a1,b2,b3,b4,b5,b6,b7)
return new A.aO([p,o,n,m])},
jY(a,b,c){var s,r,q=a.b.q(b),p=q.length
if(0>=p)return A.a(q,0)
s=A.aZ(q[0])
if(1>=p)return A.a(q,1)
r=A.aZ(q[1])
if(2>=p)return A.a(q,2)
return A.kK(c,s,r,A.aZ(q[2]))},
o4(a,b,c){var s,r,q,p
if(a.c.a!=null){s=c.co
r=s.h(0,a)
if(r!=null)return r.b
if(s.a>=256)s.B(0,new A.X(s,s.$ti.i("X<1>")).ga7(0)).b.Z()
q=A.fm(1024)
p=c.ax
p.toString
s.p(0,a,new A.ad(p,q,t.dL))
A.lg(a,b,q.gt())
return q}q=c.aS
if(q==null)q=c.aS=A.fm(1024)
A.lg(a,b,q.gt())
return q},
lg(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a8.c.q(a9),a5=a8.a,a6=a8.x,a7=a8.y
for(s=a4.length,r=a7.length,q=0;q<a5;++q){p=4*q
o=3*q
n=p+1
if(!(n<s))return A.a(a4,n)
n=A.fJ(a4[n])
a6.$flags&2&&A.d(a6)
m=a6.length
if(!(o<m))return A.a(a6,o)
a6[o]=n
n=o+1
l=p+2
if(!(l<s))return A.a(a4,l)
l=A.fJ(a4[l])
a6.$flags&2&&A.d(a6)
if(!(n<m))return A.a(a6,n)
a6[n]=l
l=o+2
n=p+3
if(!(n<s))return A.a(a4,n)
n=A.fJ(a4[n])
a6.$flags&2&&A.d(a6)
if(!(l<m))return A.a(a6,l)
a6[l]=n
if(!(p<s))return A.a(a4,p)
k=B.c.E(a4[p],0,1)
if(q>0){n=q-1
if(!(n<r))return A.a(a7,n)
n=k<a7[n]}else n=!1
if(n){n=q-1
if(!(n>=0&&n<r))return A.a(a7,n)
n=a7[n]}else n=k
a7.$flags&2&&A.d(a7)
if(!(q<r))return A.a(a7,q)
a7[q]=n}for(s=a6.length,n=a5-1,j=0,i=0;i<1024;++i){h=i/1023
for(;;){if(j<n){m=j+1
if(!(m>=0&&m<r))return A.a(a7,m)
m=a7[m]<=h}else m=!1
if(!m)break;++j}if(!(j>=0&&j<r))return A.a(a7,j)
g=Math.max(0,j-(h<a7[j]?1:0))
f=Math.min(n,g+1)
if(g>>>0!==g||g>=r)return A.a(a7,g)
e=a7[g]
if(f>>>0!==f||f>=r)return A.a(a7,f)
d=a7[f]-e
c=d<=1e-12?0:B.c.E((h-e)/d,0,1)
b=g*3
a=f*3
if(!(b>=0&&b<s))return A.a(a6,b)
m=a6[b]
if(!(a>=0&&a<s))return A.a(a6,a)
l=a6[a]
a0=b+1
if(!(a0<s))return A.a(a6,a0)
a0=a6[a0]
a1=a+1
if(!(a1<s))return A.a(a6,a1)
a1=a6[a1]
a2=b+2
if(!(a2<s))return A.a(a6,a2)
a2=a6[a2]
a3=a+2
if(!(a3<s))return A.a(a6,a3)
a3=a6[a3]
a2=A.kK(A.aZ(a8.eS(a4,h)),A.aZ(m+(l-m)*c),A.aZ(a0+(a1-a0)*c),A.aZ(a2+(a3-a2)*c))
b0.$flags&2&&A.d(b0)
if(!(i<b0.length))return A.a(b0,i)
b0[i]=a2}},
jE(a){return new A.bF(a,A.h([],t.ch))},
kQ(a,b,c,d,e,f,g){var s=a*4,r=Math.max(0,B.b.O(b.gbb()-s,2)),q=new Float32Array(a*3),p=new Float64Array(a),o=Math.max(0,B.b.O(b.gbb()-s,2))
new Float64Array(o)
o=Math.max(2,a+Math.max(0,B.b.O(b.gbb()-s,2)))
new Float64Array(o)
s=Math.max(2,a+Math.max(0,B.b.O(b.gbb()-s,2)))
new Uint32Array(s)
return new A.bk(a,r,b,c,d,f,g,e,q,p)},
ny(a,b,c,d,e){return new A.bJ(a,b,c,d,e,A.a_(t.S,t.W))},
kO(a,b){var s=a.length
return new A.ct(a,b,new Float64Array(s))},
cE(a,b){var s,r,q,p,o
if(a==null)return b
if(b==null)return a
s=a.a
r=b.a
s=s<r?s:r
r=a.b
q=b.b
r=r<q?r:q
q=a.c
p=b.c
q=q>p?q:p
p=a.d
o=b.d
return new A.aD(s,r,q,p>o?p:o)},
lb(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return a},
br(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return B.c.R(a)},
aZ(a){if(isNaN(a)||a<=0)return 0
if(a>=1)return 255
return B.c.R(a*255)},
jJ(a,b,c,d,e,f,g,h,i){return new A.c4(a,b,c,d,e,f,g,h,i)},
jK(a,b,c){var s,r=a.a,q=!1
if(r!=null){s=r.length
if(0>=s)return A.a(r,0)
if(r[0]===b){if(1>=s)return A.a(r,1)
r=r[1]===c}else r=q}else r=q
return r},
eH(a,b){var s
if(a!=null){s=a.a
if(s!=null){if(0>=s.length)return A.a(s,0)
s=s[0]===b}else s=!1}else s=!0
return s},
nm(a,b,c,d,e){return new A.ac(a,b,c,d,e)},
kR(a,b,c){return new A.hM(a,b,c)},
kS(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){return new A.a9(a,b,c,d,e,g,l,m,n,k,j,f,i,h,o)},
jG(a,b,c){return new A.a8(a,b,c)},
nn(a,b){return new A.aU(a,b)},
io(a,b,c){if(c>0)return new A.N(a,-b)
if(c<0)return new A.N(-a,b)
return B.aD},
jI(a,b,c,d,e,f,g,h,i,j,k){return new A.bn(a,b,c,d,e,f,g,h,i,k,j)},
im:function im(a,b){this.a=a
this.b=b},
i0:function i0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
fq:function fq(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=s
_.cy=a0
_.db=a1
_.dx=a2
_.dy=a3
_.fr=a4
_.fx=a5
_.fy=a6
_.go=a7
_.id=a8
_.k1=a9
_.k2=b0
_.k3=b1
_.k4=b2
_.ok=b3
_.p1=b4
_.p2=b5
_.p3=b6
_.p4=b7
_.R8=b8
_.RG=b9
_.rx=c0
_.ry=c1},
iu:function iu(a,b){this.a=a
this.b=b},
iv:function iv(a){this.a=a},
iB:function iB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iw:function iw(a,b){this.a=a
this.b=b},
ix:function ix(a,b,c){this.a=a
this.b=b
this.c=c},
iy:function iy(a,b,c){this.a=a
this.b=b
this.c=c},
iz:function iz(a,b,c){this.a=a
this.b=b
this.c=c},
it:function it(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iA:function iA(a,b,c){this.a=a
this.b=b
this.c=c},
cm:function cm(a){this.a=a},
ft:function ft(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1){var _=this
_.b=a
_.x=_.w=_.r=_.f=_.e=0
_.y=null
_.Q=_.z=!1
_.as=b
_.at=0
_.cx=_.CW=_.ch=_.ay=_.ax=null
_.cy=c
_.db=d
_.dx=e
_.dy=f
_.fr=g
_.fx=h
_.fy=i
_.go=j
_.id=k
_.k1=l
_.k2=null
_.k3=m
_.k4=n
_.ok=o
_.p1=p
_.p2=q
_.p3=r
_.p4=s
_.R8=a0
_.RG=a1
_.rx=null
_.ry=a2
_.to=a3
_.x1=a4
_.x2=a5
_.xr=a6
_.y1=a7
_.bB=_.y2=0
_.bC=a8
_.bD=a9
_.co=b0
_.aS=null
_.e2=b1},
fu:function fu(a,b){this.a=a
this.b=b},
fv:function fv(a){this.a=a},
fw:function fw(a){this.a=a},
fx:function fx(a){this.a=a},
ad:function ad(a,b,c){this.a=a
this.b=b
this.$ti=c},
bY:function bY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ii:function ii(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
iq:function iq(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p},
ip:function ip(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
c:function c(a,b){this.a=a
this.b=b},
bF:function bF(a,b){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$
_.w=b
_.x=1
_.y=!1
_.Q=_.z=$
_.as=null},
h7:function h7(){},
h8:function h8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fY:function fY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fZ:function fZ(a,b,c){this.a=a
this.b=b
this.c=c},
fX:function fX(a){this.a=a},
h3:function h3(a,b,c){this.a=a
this.b=b
this.c=c},
h4:function h4(a,b,c){this.a=a
this.b=b
this.c=c},
h5:function h5(a,b,c){this.a=a
this.b=b
this.c=c},
h2:function h2(a,b,c){this.a=a
this.b=b
this.c=c},
h0:function h0(){},
h1:function h1(){},
h_:function h_(a,b){this.a=a
this.b=b},
h6:function h6(){},
he:function he(a,b){this.a=a
this.b=b},
hY:function hY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ey:function ey(a){this.b=a},
hs:function hs(a){this.a=a},
ht:function ht(a,b){this.a=a
this.b=b},
hm:function hm(a,b){this.a=a
this.b=b},
hn:function hn(a,b){this.a=a
this.b=b},
ho:function ho(a,b){this.a=a
this.b=b},
hp:function hp(a,b){this.a=a
this.b=b},
hq:function hq(a,b){this.a=a
this.b=b},
hr:function hr(a,b){this.a=a
this.b=b},
hg:function hg(a,b){this.a=a
this.b=b},
hi:function hi(a,b){this.a=a
this.b=b},
hh:function hh(a,b){this.a=a
this.b=b},
hu:function hu(a,b){this.a=a
this.b=b},
hf:function hf(a,b){this.a=a
this.b=b},
hk:function hk(a,b){this.a=a
this.b=b},
hj:function hj(a,b){this.a=a
this.b=b},
hl:function hl(a,b){this.a=a
this.b=b},
bk:function bk(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
W:function W(a){this.a=a},
bo:function bo(a,b){this.a=a
this.b=b},
bJ:function bJ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.as=f},
i4:function i4(){},
ct:function ct(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=$},
h9:function h9(){},
c4:function c4(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=null
_.Q=_.z=0
_.as=0/0
_.CW=_.ch=_.ay=_.ax=_.at=$},
ac:function ac(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
hM:function hM(a,b,c){this.a=a
this.b=b
this.c=c},
ex:function ex(a,b){this.a=a
this.b=b},
a9:function a9(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=null
_.ch=!1
_.db=null
_.k1=_.id=_.go=_.fx=_.fr=_.dy=_.dx=$
_.k2=null
_.k3=0/0},
hR:function hR(){},
hP:function hP(){},
hQ:function hQ(){},
hS:function hS(){},
a8:function a8(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=$
_.Q=_.z=null
_.at=_.as=0/0
_.ay=_.ax=$},
hI:function hI(){},
hK:function hK(){},
hL:function hL(){},
hJ:function hJ(){},
aU:function aU(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$
_.w=null
_.x=0/0},
hV:function hV(){},
hU:function hU(){},
eA:function eA(){},
at:function at(a,b,c,d){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.c=null
_.d=0/0},
aW:function aW(a,b,c,d,e){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.c=null
_.d=0/0},
b5:function b5(a,b,c,d,e,f,g,h,i){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.y=f
_.z=g
_.Q=h
_.as=i
_.c=null
_.d=0/0},
bn:function bn(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.id=_.go=_.fy=_.fx=_.fr=$},
i1:function i1(){},
cl(a,b){var s=new Float64Array(b),r=new Float64Array(b),q=new Int32Array(a),p=new Int32Array(a)
return new A.a7(s,r,q,p,new Uint8Array(a))},
bw:function bw(a){this.a=a},
a7:function a7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=_.f=0
_.x=!1},
d7(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=65536
if(a9===4){A.fy(a6,a7,a8)
return}a8.j(0)
s=a6.a.gt()
r=a7.a.gt()
q=a6.b*2
p=a7.b*2
o=t.a
n=0
m=0
for(;;){l=n<q
if(!(l||m<p))break
if(l){if(!(n>=0&&n<s.length))return A.a(s,n)
k=s[n]}else k=0
j=m<p
if(j){if(!(m>=0&&m<r.length))return A.a(r,m)
i=r[m]}else i=0
h=l?k>>>16:a5
g=j?i>>>16:a5
f=Math.min(h,g)
e=h===f?k&65535:a5
d=g===f?i&65535:a5
c=Math.min(e,d)
while(c<65536){if(e<=c){l=n+1
if(!(l>=0&&l<s.length))return A.a(s,l)
b=s[l]
a=(b&255)+1
a0=e+(b>>>8)}else{a0=e
a=0}if(d<=c){l=m+1
if(!(l>=0&&l<r.length))return A.a(r,l)
b=r[l]
a1=(b&255)+1
a0=Math.min(a0,d+(b>>>8))}else{a0=Math.min(a0,d)
a1=0}a2=a*a1+128>>>8
switch(a9){case 2:l=a+a1-a2
break
case 3:l=a-a2
break
default:l=a+a1-2*a2
break}if(a8.aQ(f,c,a0-c,l)){l=a6.a
j=l.b
if(j!=null){a3=o.a(A.u($.k.memory).buffer)
a4=l.a
s=new Int32Array(a3,j,a4)}else{l=l.c
l.toString
s=l}l=a7.a
j=l.b
if(j!=null){a3=o.a(A.u($.k.memory).buffer)
a4=l.a
r=new Int32Array(a3,j,a4)}else{l=l.c
l.toString
r=l}}l=a===0
if(!l){j=n+1
if(!(j>=0&&j<s.length))return A.a(s,j)
j=e+(s[j]>>>8)===a0}else j=!1
if(j){n+=2
j=n<q
if(j){if(!(n>=0&&n<s.length))return A.a(s,n)
b=s[n]}else b=0
e=j&&b>>>16===f?b&65535:a5}j=a1!==0
if(j){a3=m+1
if(!(a3>=0&&a3<r.length))return A.a(r,a3)
a3=d+(r[a3]>>>8)===a0}else a3=!1
if(a3){m+=2
a3=m<p
if(a3){if(!(m>=0&&m<r.length))return A.a(r,m)
b=r[m]}else b=0
d=a3&&b>>>16===f?b&65535:a5}c=!l||j?a0:Math.min(e,d)
if(e===65536&&d===65536)break}}},
fy(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
a7.j(0)
s=a5.b
if(s===0||a6.b===0)return
if(!(a5.c<a6.e&&a6.c<a5.e&&a5.d<a6.f&&a6.d<a5.f))return
r=s*2
q=a6.b*2
p=a5.a.gt()
o=a6.a.gt()
s=t.a
n=0
m=0
for(;;){if(!(n<r&&m<q))break
A:{l=p.length
if(!(n<l))return A.a(p,n)
k=p[n]
j=o.length
if(!(m<j))return A.a(o,m)
i=o[m]
h=k>>>16
g=i>>>16
if(h<g){n+=2
break A}if(g<h){m+=2
break A}f=k&65535
e=i&65535
d=n+1
if(!(d<l))return A.a(p,d)
c=p[d]
d=m+1
if(!(d<j))return A.a(o,d)
b=o[d]
a=f+(c>>>8)
a0=e+(b>>>8)
a1=f>e?f:e
a2=a<a0?a:a0
if(a2>a1){a3=((c&255)+1)*((b&255)+1)+128>>>8
if(a3>0&&a7.aQ(h,a1,a2-a1,a3)){l=a5.a
j=l.b
if(j!=null){d=s.a(A.u($.k.memory).buffer)
a4=l.a
p=new Int32Array(d,j,a4)}else{l=l.c
l.toString
p=l}l=a6.a
j=l.b
if(j!=null){d=s.a(A.u($.k.memory).buffer)
a4=l.a
o=new Int32Array(d,j,a4)}else{l=l.c
l.toString
o=l}}}if(a<=a0)n+=2
if(a0<=a)m+=2}}},
kp(a){var s=$.lL(),r=new Int32Array(0)
return new A.f_(Math.max(64,a),s,s,s,s,s,r)},
cO(a){if(a>=-1048576&&a<=1048576)return B.c.R(a*256)
if(!isFinite(a))return 0
return a>0?268435456:-268435456},
jg(a,b){var s=B.b.aM(B.b.I(a,9),32)
if(s<0)s=-s
if(!b)return s>=256?256:s
s&=511
return s>256?512-s:s},
as:function as(a){var _=this
_.a=a
_.b=0
_.d=_.c=2147483647
_.f=_.e=0},
f_:function f_(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=0
_.w=g
_.x=null
_.Q=_.z=_.y=0
_.as=!1
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=0
_.fy=-1
_.k4=_.k3=_.k2=_.k1=_.id=_.go=0
_.ok=!1},
bD(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.m.A(a,0,b,$.ka())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.m.A(a,s,q,$.ka())}},
kK(a,b,c,d){if(a===0)return 0
if(a===255)return(b<<16|c<<8|d|4278190080)>>>0
return(a<<24|B.b.O(b*a+127,255)<<16|B.b.O(c*a+127,255)<<8|B.b.O(d*a+127,255))>>>0},
ag(a,b){if(b>=256)return a
if(b<=0||a===0)return 0
return((a&16711935)*b+8388736>>>8&16711935|(a>>>8&16711935)*b+8388736&4278255360)>>>0},
q(a,b){var s,r,q,p
if(a===0)return b
s=a>>>24
if(s===255||b===0)return a
r=255-s
q=(b&16711935)*r+8388736
p=(b>>>8&16711935)*r+8388736
return a+((B.b.I(q+(B.b.I(q,8)&16711935),8)&16711935|p+(B.b.I(p,8)&16711935)&4278255360)>>>0)},
G(a,b){var s,r
if(b>=255)return a
if(b<=0||a===0)return 0
s=(a&16711935)*b+8388736
r=(a>>>8&16711935)*b+8388736
return(B.b.I(s+(B.b.I(s,8)&16711935),8)&16711935|r+(B.b.I(r,8)&16711935)&4278255360)>>>0},
kJ(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(f===0||e.b===0)return
if(a0!=null&&A.pk(a0,b,c,d,e.a,e.b,f))return
s=e.b*2
r=e.a.gt()
for(q=r.length,p=a.length,o=p>>>1,p=p>>>2,n=null,m=null,l=0;l<s;l+=2){if(!(l<q))return A.a(r,l)
k=r[l]
j=l+1
if(!(j<q))return A.a(r,j)
i=r[j]
h=(i&255)+1
g=h===256?f:A.ag(f,h)
if(g===0)continue
j=g>>>24===255
j
!j
A.kH(a,n,m,((k>>>16)-c)*d+((k&65535)-b),i>>>8,g)}},
kH(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
if(a3===0||a2<=0)return
s=a1+a2
r=a3>>>24
if(r===255)if(b!=null&&a2>=8){q=(a1+3&4294967292)>>>0
for(p=a.$flags|0,o=a1;o<q;o=n){n=o+1
p&2&&A.d(a)
if(!(o>=0&&o<a.length))return A.a(a,o)
a[o]=a3}m=o>>>2
l=s>>>2
k=$.lQ()
k.$flags&2&&A.d(k)
k[0]=a3
j=k[0]
k[0]=a3
i=k[0]
k[0]=a3
h=k[0]
k[0]=a3
g=new A.e6(j,i,h,k[0])
for(;m<l;m=f){f=m+1
b.p(0,m,g)}o=m<<2>>>0
for(;o<s;o=n){n=o+1
p&2&&A.d(a)
if(!(o<a.length))return A.a(a,o)
a[o]=a3}}else{e=s-3
for(p=a.$flags|0,o=a1;o<e;){p&2&&A.d(a)
k=a.length
if(!(o>=0&&o<k))return A.a(a,o)
a[o]=a3
j=o+1
if(!(j<k))return A.a(a,j)
a[j]=a3
j=o+2
if(!(j<k))return A.a(a,j)
a[j]=a3
j=o+3
if(!(j<k))return A.a(a,j)
a[j]=a3
o+=4}for(;o<s;o=n){n=o+1
p&2&&A.d(a)
if(!(o>=0&&o<a.length))return A.a(a,o)
a[o]=a3}}else{d=255-r
for(p=a.length,k=a.$flags|0,o=a1;o<s;++o){if(!(o>=0&&o<p))return A.a(a,o)
c=a[o]
j=c===0?a3:A.n6(a3,c,d)
k&2&&A.d(a)
a[o]=j}}},
n6(a,b,c){var s=(b&16711935)*c+8388736,r=(b>>>8&16711935)*c+8388736
return a+((B.b.I(s+(B.b.I(s,8)&16711935),8)&16711935|r+(B.b.I(r,8)&16711935)&4278255360)>>>0)},
n9(d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=1023
if(d6===0||d4.b===0)return
s=e5-e3
r=e6-e4
q=s*s+r*r
if(q<=1e-12){if(0>=d5.length)return A.a(d5,0)
p=d5[0]
A.kJ(d0,d1,d2,d3,d4,d6<255?A.G(p,d6):p,null)
return}o=1/q
n=(d7*s+d8*r)*o
m=d4.b*2
l=d4.a.gt()
k=d6>=255
j=d5.length
if(k){if(0>=j)return A.a(d5,0)
i=d5[0]}else{if(0>=j)return A.a(d5,0)
i=A.G(d5[0],d6)}if(k){if(1023>=j)return A.a(d5,1023)
h=d5[1023]}else{if(1023>=j)return A.a(d5,1023)
h=A.G(d5[1023],d6)}g=new A.fH(d0,null,null)
for(f=d0.length,e=l.length,d=n<=0,c=n>=0,b=d0.$flags|0,a=0;a<m;a+=2){if(!(a<e))return A.a(l,a)
a0=l[a]
a1=a+1
if(!(a1<e))return A.a(l,a1)
a2=l[a1]
a3=a0>>>16
a4=a0&65535
a5=a2>>>8
a6=(a2&255)+1
a7=a3+0.5
a8=a4+0.5
a9=((d7*a8+d9*a7+e1-e3)*s+(d8*a8+e0*a7+e2-e4)*r)*o
b0=(a3-d2)*d3+(a4-d1)
if(a9<=0&&d){g.$3(a6===256?i:A.ag(i,a6),b0,a5)
continue}if(a9>=1&&c){g.$3(a6===256?h:A.ag(h,a6),b0,a5)
continue}b1=b0+a5
a1=a6===256
if(a1&&k){b2=b1-3
for(b3=b0;b3<b2;a9=a1){b4=a9+n
b5=b4+n
b6=b5+n
a1=b6+n
b7=a9>0
if(b7&&a9<1&&b6>0&&b6<1){b8=B.c.K(a9*1023+0.5)
b9=B.c.K(b4*1023+0.5)
c0=B.c.K(b5*1023+0.5)
c1=B.c.K(b6*1023+0.5)}else{if(!b7)b8=0
else b8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(b4>0))b9=0
else b9=b4>=1?c9:B.c.K(b4*1023+0.5)
if(!(b5>0))c0=0
else c0=b5>=1?c9:B.c.K(b5*1023+0.5)
if(!(b6>0))c1=0
else c1=b6>=1?c9:B.c.K(b6*1023+0.5)}if(!(b8>=0&&b8<j))return A.a(d5,b8)
c2=d5[b8]
if(!(b9>=0&&b9<j))return A.a(d5,b9)
c3=d5[b9]
if(!(c0>=0&&c0<j))return A.a(d5,c0)
c4=d5[c0]
if(!(c1>=0&&c1<j))return A.a(d5,c1)
c5=d5[c1]
b7=b3+1
c6=b3+2
b4=b3+3
if((c2&c3&c4&c5)>>>0>=4278190080){b&2&&A.d(d0)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
d0[b3]=c2
if(!(b7>=0&&b7<f))return A.a(d0,b7)
d0[b7]=c3
if(!(c6>=0&&c6<f))return A.a(d0,c6)
d0[c6]=c4
if(!(b4>=0&&b4<f))return A.a(d0,b4)
d0[b4]=c5}else{if(!(b3>=0&&b3<f))return A.a(d0,b3)
c7=A.q(c2,d0[b3])
b&2&&A.d(d0)
d0[b3]=c7
if(!(b7>=0&&b7<f))return A.a(d0,b7)
d0[b7]=A.q(c3,d0[b7])
if(!(c6>=0&&c6<f))return A.a(d0,c6)
d0[c6]=A.q(c4,d0[c6])
if(!(b4>=0&&b4<f))return A.a(d0,b4)
d0[b4]=A.q(c5,d0[b4])}b3+=4}while(b3<b1){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=d5[c8]
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.q(a1,d0[b3])
b&2&&A.d(d0)
d0[b3]=a1
a9+=n;++b3}}else if(k)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.ag(d5[c8],a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.q(a1,d0[b3])
b&2&&A.d(d0)
d0[b3]=a1
a9+=n;++b3}else if(a1)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.G(d5[c8],d6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.q(a1,d0[b3])
b&2&&A.d(d0)
d0[b3]=a1
a9+=n;++b3}else for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
p=A.ag(A.G(d5[c8],d6),a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.q(p,d0[b3])
b&2&&A.d(d0)
d0[b3]=a1
a9+=n;++b3}}},
na(d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=1023
if(e0===0||d8.b===0)return
s=e9-e7
r=f0-e8
q=1/Math.max(0.001,Math.sqrt(s*s+r*r))
p=e1*q
o=e2*q
n=e3*q
m=e4*q
l=(e5-e7)*q
k=(e6-e8)*q
j=d8.b*2
i=d8.a.gt()
h=e0<255
g=d9.length
if(1023>=g)return A.a(d9,1023)
f=d9[1023]
e=f>=4278190080
for(d=d4.length,c=i.length,b=!h,a=f!==0,a0=d4.$flags|0,a1=0;a1<j;a1+=2){if(!(a1<c))return A.a(i,a1)
a2=i[a1]
a3=a1+1
if(!(a3<c))return A.a(i,a3)
a4=i[a3]
a5=a2>>>16
a6=a2&65535
a7=(a4&255)+1
a8=a5+0.5
a9=a6+0.5
b0=p*a9+n*a8+l
b1=o*a9+m*a8+k
b2=(a5-d6)*d7+(a6-d5)
b3=b2+(a4>>>8)
a3=a7===256&&b
b4=b3-3
if(a3){for(b5=b2;b5<b4;){b6=b0*b0+b1*b1
b0+=p
b1+=o
b7=b0*b0+b1*b1
b0+=p
b1+=o
b8=b0*b0+b1*b1
b0+=p
b1+=o
b9=b0*b0+b1*b1
b0+=p
b1+=o
if(b6>=1&&b7>=1&&b8>=1&&b9>=1){if(e){a0&2&&A.d(d4)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
d4[b5]=f
a3=b5+1
if(!(a3<d))return A.a(d4,a3)
d4[a3]=f
a3=b5+2
if(!(a3<d))return A.a(d4,a3)
d4[a3]=f
a3=b5+3
if(!(a3<d))return A.a(d4,a3)
d4[a3]=f}else if(a){if(!(b5>=0&&b5<d))return A.a(d4,b5)
a3=A.q(f,d4[b5])
a0&2&&A.d(d4)
d4[b5]=a3
a3=b5+1
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.q(f,d4[a3])
a3=b5+2
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.q(f,d4[a3])
a3=b5+3
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.q(f,d4[a3])}b5+=4
continue}c0=Math.sqrt(b6)
c1=Math.sqrt(b7)
c2=Math.sqrt(b8)
c3=Math.sqrt(b9)
a3=!(c0<1)?d3:B.c.K(c0*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c4=d9[a3]
a3=!(c1<1)?d3:B.c.K(c1*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c5=d9[a3]
a3=!(c2<1)?d3:B.c.K(c2*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c6=d9[a3]
a3=!(c3<1)?d3:B.c.K(c3*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c7=d9[a3]
a3=b5+1
c8=b5+2
c9=b5+3
if((c4&c5&c6&c7)>>>0>=4278190080){a0&2&&A.d(d4)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
d4[b5]=c4
if(!(a3>=0&&a3<d))return A.a(d4,a3)
d4[a3]=c5
if(!(c8>=0&&c8<d))return A.a(d4,c8)
d4[c8]=c6
if(!(c9>=0&&c9<d))return A.a(d4,c9)
d4[c9]=c7}else{if(!(b5>=0&&b5<d))return A.a(d4,b5)
c1=A.q(c4,d4[b5])
a0&2&&A.d(d4)
d4[b5]=c1
if(!(a3>=0&&a3<d))return A.a(d4,a3)
d4[a3]=A.q(c5,d4[a3])
if(!(c8>=0&&c8<d))return A.a(d4,c8)
d4[c8]=A.q(c6,d4[c8])
if(!(c9>=0&&c9<d))return A.a(d4,c9)
d4[c9]=A.q(c7,d4[c9])}b5+=4}while(b5<b3){d0=b0*b0+b1*b1
d1=!(d0<1)?d3:B.c.K(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
a3=d9[d1]
if(!(b5>=0&&b5<d))return A.a(d4,b5)
a3=A.q(a3,d4[b5])
a0&2&&A.d(d4)
d4[b5]=a3
b0+=p
b1+=o;++b5}}else{for(a3=a7<256,b5=b2;b5<b4;){b6=b0*b0+b1*b1
b0+=p
b1+=o
b7=b0*b0+b1*b1
b0+=p
b1+=o
b8=b0*b0+b1*b1
b0+=p
b1+=o
b9=b0*b0+b1*b1
b0+=p
b1+=o
if(b6>=1&&b7>=1&&b8>=1&&b9>=1){c7=f
c6=c7
c5=c6
c4=c5}else{c0=Math.sqrt(b6)
c1=Math.sqrt(b7)
c2=Math.sqrt(b8)
c3=Math.sqrt(b9)
c8=!(c0<1)?d3:B.c.K(c0*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c4=d9[c8]
c8=!(c1<1)?d3:B.c.K(c1*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c5=d9[c8]
c8=!(c2<1)?d3:B.c.K(c2*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c6=d9[c8]
c8=!(c3<1)?d3:B.c.K(c3*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c7=d9[c8]}if(h){c4=A.G(c4,e0)
c5=A.G(c5,e0)
c6=A.G(c6,e0)
c7=A.G(c7,e0)}if(a3){c4=A.ag(c4,a7)
c5=A.ag(c5,a7)
c6=A.ag(c6,a7)
c7=A.ag(c7,a7)}if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.q(c4,d4[b5])
a0&2&&A.d(d4)
d4[b5]=c8
c8=b5+1
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.q(c5,d4[c8])
c8=b5+2
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.q(c6,d4[c8])
c8=b5+3
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.q(c7,d4[c8])
b5+=4}while(b5<b3){d0=b0*b0+b1*b1
d1=!(d0<1)?d3:B.c.K(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
d2=d9[d1]
if(h)d2=A.G(d2,e0)
if(a3)d2=A.ag(d2,a7)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.q(d2,d4[b5])
a0&2&&A.d(d4)
d4[b5]=c8
b0+=p
b1+=o;++b5}}}},
aL(a){var s=A.j(a)+128
return B.b.I(s+B.b.I(s,8),8)},
jB(a,b,c,d,e){var s
switch(e){case 1:s=a*b
break
case 3:s=2*b<=d?2*a*b:c*d-2*(c-a)*(d-b)
break
case 4:s=Math.min(a*d,b*c)
break
case 5:s=Math.max(a*d,b*c)
break
case 8:s=2*a
s=s<=c?s*b:c*d-2*(c-a)*(d-b)
break
case 10:s=Math.abs(a*d-b*c)
break
case 11:s=a*d+b*c-2*a*b
break
default:s=a*d
break}return A.aL(a*(255-d)+b*(255-c)+s)},
aT(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(a===0)return b
if(b===0)return a
s=a>>>24
r=b>>>24
q=a>>>16&255
p=b>>>16&255
o=a>>>8&255
n=b>>>8&255
m=a&255
l=b&255
if(c===16)return(Math.min(255,s+r)<<24|Math.min(255,q+p)<<16|Math.min(255,o+n)<<8|Math.min(255,m+l))>>>0
k=s+r-A.aL(s*r)
j=!0
if(c!==6)if(c!==7)if(c!==9)j=c>=12&&c<=15
if(j)return A.n5(q,o,m,p,n,l,s,r,k,c)
if(c===2)return(k<<24|q+p-A.aL(q*p)<<16|o+n-A.aL(o*n)<<8|m+l-A.aL(m*l))>>>0
return(k<<24|A.jB(q,p,s,r,c)<<16|A.jB(o,n,s,r,c)<<8|A.jB(m,l,s,r,c))>>>0},
n5(a,b,c,d,e,f,g,h,i,j){var s=a/g,r=b/g,q=c/g,p=new A.aN(s,r,q),o=d/h,n=e/h,m=f/h,l=new A.aN(o,n,m)
switch(j){case 12:s=A.fF(A.kI(p,A.jC(l)),A.ej(l))
break
case 13:s=A.fF(A.kI(l,A.jC(p)),A.ej(l))
break
case 14:s=A.fF(p,A.ej(l))
break
case 15:s=A.fF(l,A.ej(p))
break
default:s=new A.aN(A.jA(o,s,j),A.jA(n,r,j),A.jA(m,q,j))
break}r=new A.fE(h,g,i)
q=r.$3(a,d,s.a)
if(typeof q!=="number")return q.ai()
o=r.$3(b,e,s.b)
if(typeof o!=="number")return o.ai()
s=r.$3(c,f,s.c)
if(typeof s!=="number")return A.au(s)
return(i<<24|q<<16|o<<8|s)>>>0},
jA(a,b,c){var s,r
if(c===6){if(a===0)s=0
else s=b===1?1:Math.min(1,a/(1-b))
return s}if(c===7){if(a===1)s=1
else s=b===0?0:1-Math.min(1,(1-a)/b)
return s}if(b<=0.5)return a-(1-2*b)*a*(1-a)
r=a<=0.25?((16*a-12)*a+4)*a:Math.sqrt(a)
return a+(2*b-1)*(r-a)},
ej(a){return 0.3*a.a+0.59*a.b+0.11*a.c},
jC(a){var s=a.a,r=a.b,q=a.c
return Math.max(s,Math.max(r,q))-Math.min(s,Math.min(r,q))},
kI(a,b){var s=a.a,r=a.b,q=a.c,p=Math.min(s,Math.min(r,q)),o=A.jC(a)
if(o===0)return B.aK
return new A.aN((s-p)*b/o,(r-p)*b/o,(q-p)*b/o)},
fF(a,b){var s=b-A.ej(a),r=a.a,q=a.b,p=a.c,o=new A.fG(s,Math.min(r,Math.min(q,p))+s,b,Math.max(r,Math.max(q,p))+s)
return new A.aN(o.$1(r),o.$1(q),o.$1(p))},
kG(a,b){var s,r,q,p,o,n,m,l,k,j
if(a===0)return b
if(b===0)return a
s=a>>>24
r=b>>>24
q=255-s
p=255-r
o=a>>>16&255
n=b>>>16&255
m=a>>>8&255
l=b>>>8&255
k=a&255
j=b&255
return(s+r-A.aL(s*r)<<24|A.aL(o*p+n*q+o*n)<<16|A.aL(m*p+l*q+m*l)<<8|A.aL(k*p+j*q+k*j))>>>0},
n7(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2===0)return
if(a4!=null&&A.pd(a4,b,c,a0,a1.a,a1.b,a2,a3))return
s=a1.a.gt()
r=a1.b*2
if(a3===1){for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ag(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.kG(h,d)
n=d
o=h}a.$flags&2&&A.d(a)
a[e]=m}}return}for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ag(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.aT(h,d,a3)
n=d
o=h}a.$flags&2&&A.d(a)
a[e]=m}}},
n8(a,b,c,d,e,f,g,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i=c*d+b,h=g*a0+f
if(a3===1){for(s=a.length,r=e.length,q=0,p=0,o=0,n=0;n<a2;++n,i+=d,h+=a0)for(m=0;m<a1;++m){l=h+m
if(!(l>=0&&l<r))return A.a(e,l)
k=e[l]
if(k===0)continue
l=i+m
if(!(l>=0&&l<s))return A.a(a,l)
j=a[l]
if(j===0){a.$flags&2&&A.d(a)
a[l]=k
continue}if(k!==q||j!==p){o=A.kG(k,j)
p=j
q=k}a.$flags&2&&A.d(a)
a[l]=o}return}for(s=a.length,r=e.length,q=0,p=0,o=0,n=0;n<a2;++n,i+=d,h+=a0)for(m=0;m<a1;++m){l=h+m
if(!(l>=0&&l<r))return A.a(e,l)
k=e[l]
if(k===0)continue
l=i+m
if(!(l>=0&&l<s))return A.a(a,l)
j=a[l]
if(j===0){a.$flags&2&&A.d(a)
a[l]=k
continue}if(k!==q||j!==p){o=A.aT(k,j,a3)
p=j
q=k}a.$flags&2&&A.d(a)
a[l]=o}},
fH:function fH(a,b,c){this.a=a
this.b=b
this.c=c},
fE:function fE(a,b,c){this.a=a
this.b=b
this.c=c},
fG:function fG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nl(a,b,c){var s,r,q,p,o=null
if(c===1){if(!(b>=0&&b<a.length))return A.a(a,b)
switch(a[b]){case 118:s="v"
break
case 105:s="i"
break
case 111:s="o"
break
case 99:s="c"
break
case 116:s="t"
break
case 115:s="s"
break
case 101:s="e"
break
case 97:s="a"
break
case 107:s="k"
break
case 120:s="x"
break
case 121:s="y"
break
case 112:s="p"
break
case 114:s="r"
break
case 119:s="w"
break
case 104:s="h"
break
case 100:s="d"
break
case 103:s="g"
break
case 108:s="l"
break
case 110:s="n"
break
case 109:s="m"
break
default:s=o
break}return s}if(c===2){s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
switch((r<<8|a[q])>>>0){case 29817:s="ty"
break
case 28269:s="nm"
break
case 28014:s="mn"
break
case 27e3:s="ix"
break
case 27507:s="ks"
break
case 26996:s="it"
break
case 29807:s="to"
break
case 29801:s="ti"
break
case 26724:s="hd"
break
case 25197:s="bm"
break
case 29812:s="tt"
break
case 29796:s="td"
break
case 29808:s="tp"
break
case 26992:s="ip"
break
case 28528:s="op"
break
case 26226:s="fr"
break
case 29556:s="st"
break
case 29554:s="sr"
break
case 29805:s="tm"
break
case 25958:s="ef"
break
case 29561:s="sy"
break
case 28788:s="pt"
break
case 27747:s="lc"
break
case 27754:s="lj"
break
case 28012:s="ml"
break
case 28013:s="mm"
break
case 26994:s="ir"
break
case 26995:s="is"
break
case 28530:s="or"
break
case 28531:s="os"
break
case 29559:s="sw"
break
case 29544:s="sh"
break
case 29539:s="sc"
break
case 24943:s="ao"
break
case 25452:s="cl"
break
case 27758:s="ln"
break
case 28272:s="np"
break
case 25966:s="en"
break
case 26980:s="id"
break
case 29547:s="sk"
break
case 29537:s="sa"
break
case 25448:s="ch"
break
case 28271:s="no"
break
default:s=o
break}return s}if(c===3){s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
q=a[q]
p=b+2
if(!(p<s))return A.a(a,p)
switch((r<<16|q<<8|a[p])>>>0){case 6579300:s="ddd"
break
case 6909540:s="ind"
break
case 6515064:s="cix"
break
case 6909558:s="inv"
break
case 7171122:s="ml2"
break
case 7628659:s="tgs"
break
default:s=o
break}return s}s=c===6
r=!1
if(s){q=a.length
if(!(b>=0&&b<q))return A.a(a,b)
if(a[b]===108){p=b+1
if(!(p<q))return A.a(a,p)
if(a[p]===97){r=b+5
if(!(r<q))return A.a(a,r)
r=a[r]===115}}}if(r){r=b+2
q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
p=!1
if(a[r]===121){r=b+3
if(!(r>=0&&r<q))return A.a(a,r)
if(a[r]===101){r=b+4
if(!(r>=0&&r<q))return A.a(a,r)
r=a[r]===114}else r=p}else r=p
if(r)return"layers"}r=!1
if(s){q=a.length
if(!(b>=0&&b<q))return A.a(a,b)
if(a[b]===115){p=b+1
if(!(p<q))return A.a(a,p)
if(a[p]===104){r=b+5
if(!(r<q))return A.a(a,r)
r=a[r]===115}}}if(r){r=b+2
q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
p=!1
if(a[r]===97){r=b+3
if(!(r>=0&&r<q))return A.a(a,r)
if(a[r]===112){r=b+4
if(!(r>=0&&r<q))return A.a(a,r)
r=a[r]===101}else r=p}else r=p
if(r)return"shapes"}r=!1
if(s){q=a.length
if(!(b>=0&&b<q))return A.a(a,b)
if(a[b]===97){p=b+1
if(!(p<q))return A.a(a,p)
if(a[p]===115){r=b+5
if(!(r<q))return A.a(a,r)
r=a[r]===115}}}if(r){r=b+2
q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
p=!1
if(a[r]===115){r=b+3
if(!(r>=0&&r<q))return A.a(a,r)
if(a[r]===101){r=b+4
if(!(r>=0&&r<q))return A.a(a,r)
r=a[r]===116}else r=p}else r=p
if(r)return"assets"}r=!1
if(s){s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
if(a[b]===112){q=b+1
if(!(q<s))return A.a(a,q)
if(a[q]===97){r=b+5
if(!(r<s))return A.a(a,r)
r=a[r]===116
s=r}else s=r}else s=r}else s=r
if(s){s=b+2
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=!1
if(a[s]===114){s=b+3
if(!(s>=0&&s<r))return A.a(a,s)
if(a[s]===101){s=b+4
if(!(s>=0&&s<r))return A.a(a,s)
s=a[s]===110}else s=q}else s=q
if(s)return"parent"}s=!1
if(c===5){r=a.length
if(!(b>=0&&b<r))return A.a(a,b)
if(a[b]===114){q=b+1
if(!(q<r))return A.a(a,q)
if(a[q]===101){s=b+4
if(!(s<r))return A.a(a,s)
s=a[s]===100}}}if(s){s=b+2
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
if(a[s]===102){s=b+3
if(!(s>=0&&s<r))return A.a(a,s)
s=a[s]===73}else s=!1
if(s)return"refId"}s=!1
if(c===4){r=a.length
if(!(b>=0&&b<r))return A.a(a,b)
if(a[b]===109){q=b+1
if(!(q<r))return A.a(a,q)
if(a[q]===111){q=b+2
if(!(q<r))return A.a(a,q)
if(a[q]===100){s=b+3
if(!(s<r))return A.a(a,s)
s=a[s]===101}}}}if(s)return"mode"
return o},
ck:function ck(a,b){this.a=a
this.b=b},
hT:function hT(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=_.c=0
_.e=c
_.f=d},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
dT:function dT(a){this.a=a},
db(a){if(a>34028234663852886e22)return 34028234663852886e22
if(a<-34028234663852886e22)return-34028234663852886e22
return isNaN(a)?0:a},
dc(a,b,c){var s
if(a===b)return a
s=a+(b-a)*c
if(s>34028234663852886e22)return 34028234663852886e22
if(s<-34028234663852886e22)return-34028234663852886e22
return isNaN(s)?a:s},
nd(a){var s,r,q,p=a.length
if(p===1){if(0>=p)return A.a(a,0)
s=a[0]
if(s===0)return $.j9()
if(s===100)return $.j7()
if(s===1)return $.lT()}else if(p===2){if(0>=p)return A.a(a,0)
r=a[0]
if(1>=p)return A.a(a,1)
q=a[1]
if(r===0&&q===0)return $.ja()
if(r===100&&q===100)return $.j8()}return A.kL(a)},
kL(a){return new A.E(new Float32Array(A.ae(a)),null,!1,$.bt(),!1)},
el(a){return new A.E(a,null,!1,$.bt(),!1)},
nc(){var s,r,q,p=new Float32Array(256)
for(s=0;s<256;++s){r=s/255
q=r<=0.04045?r/12.92:Math.pow((r+0.055)/1.055,2.4)
if(!(s<256))return A.a(p,s)
p[s]=q}return p},
nb(){var s,r,q,p=new Float32Array(4097)
for(s=0;s<=4096;++s){r=s/4096
q=r<=0.0031308?r*12.92:Math.pow(r,0.4166666666666667)*1.055-0.055
if(!(s<4097))return A.a(p,s)
p[s]=q}return p},
fJ(a){var s,r,q,p
if(a<=0)return 0
if(a>=1)return 1
if(a<=0.0031308)return a*12.92
s=a*4096
r=B.c.b5(s)
if(r>=4096)return 1
q=$.lR()
if(!(r>=0))return A.a(q,r)
p=q[r]
return p+(q[r+1]-p)*(s-r)},
f9:function f9(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
fa:function fa(){},
E:function E(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e
_.r=0
_.w=0/0},
dz:function dz(a,b){this.a=a
this.b=b},
k0(a){var s,r,q,p,o,n,m=[],l=[]
for(s=a.length,r=t.p,q=t.a,p=0;p<a.length;a.length===s||(0,A.a4)(a),++p){o=a[p]
A:{if(r.b(o)){m.push(q.a(o.buffer))
n=o
break A}if(A.n(o)){n=o
break A}if(typeof o=="number"){n=o
break A}if(typeof o=="string"){n=o
break A}if(A.b_(o)){n=o
break A}n=A.z(A.ax("Unsupported raster worker field",null))}l.push(n)}return new A.N(l,m)},
oY(e2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1=null
A:{s=t.e6.b(e2)
r=e1
q=e1
p=!1
o=e1
n=!1
m=e1
l=!1
k=e1
j=!1
i=e1
h=!1
g=e1
f=!1
e=e1
d=!1
c=e1
b=!1
a=e1
a0=!1
a1=e1
a2=!1
a3=e1
a4=e1
a5=e1
a6=e1
a7=e1
a8=e1
a9=e1
b0=e1
b1=e1
b2=e1
b3=e1
b4=!1
if(s){b5=e2.a
b6=b5[0]
b7=0===b6
if(b7){r=b5[9]
p=A.n(r)
if(p){A.j(r)
q=b5[2]
n=typeof q=="string"
if(n){A.C(q)
o=b5[7]
b8=t.p
if(b8.b(o)){b8.a(o)
b9=b5[11]
l=A.b_(b9)
if(l){A.aQ(b9)
m=b5[1]
j=A.n(m)
if(j){A.j(m)
k=b5[12]
h=A.n(k)
if(h){A.j(k)
i=b5[8]
f=A.n(i)
if(f){A.j(i)
g=b5[6]
d=A.n(g)
if(d){A.j(g)
e=b5[5]
b=A.n(e)
if(b){A.j(e)
c=b5[10]
a0=A.n(c)
if(a0){A.j(c)
a=b5[3]
a2=A.n(a)
if(a2){A.j(a)
a1=b5[4]
b4=A.n(a1)
b3=a}b2=c}b1=e}b0=g}a9=i}a8=k}a7=m}a6=b9}a5=o}a4=q}a3=r}}}else{b6=e1
b7=!1}if(b4){b4=[0,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,A.j(a2?a1:e2.a[4])]
break A}a3=e1
a4=e1
c0=e1
c1=e1
a5=e1
a6=e1
c2=e1
a7=e1
a8=e1
c3=e1
c4=e1
a9=e1
b0=e1
b1=e1
b2=e1
b3=e1
b4=!1
if(t.f2.b(e2)){c5=!0
c6=!0
c7=!0
if(s)b5=b6
else{b6=e2.a[0]
b5=b6
s=!0}if(4===b5){if(b7)b5=r
else{r=e2.a[10]
b5=r
b7=c5}if(A.n(b5)){if(b7)b5=r
else{r=e2.a[10]
b5=r
b7=c5}A.j(b5)
if(p)b8=q
else{q=e2.a[3]
b8=q
p=c6}if(typeof b8=="string"){if(p)b8=q
else{q=e2.a[3]
b8=q
p=c6}A.C(b8)
c8=e2.a
c9=c8[13]
if(A.n(c9)){A.j(c9)
d0=c8[11]
if(A.n(d0)){A.j(d0)
if(n)d1=o
else{o=c8[8]
d1=o
n=!0}d2=t.p
if(d2.b(d1)){a5=d2.a(n?o:c8[8])
d3=c8[16]
if(A.n(d3)){A.j(d3)
d4=c8[1]
if(A.n(d4)){A.j(d4)
if(l)d1=m
else{m=c8[2]
d1=m
l=!0}if(A.n(d1)){a7=A.j(l?m:c8[2])
if(j)d1=k
else{k=c8[17]
d1=k
j=c7}if(A.n(d1)){if(j)d1=k
else{k=c8[17]
d1=k
j=c7}A.j(d1)
d5=c8[14]
if(A.n(d5)){A.j(d5)
d6=c8[12]
if(A.n(d6)){A.j(d6)
if(h)d2=i
else{i=c8[9]
d2=i
h=!0}if(A.n(d2)){a9=A.j(h?i:c8[9])
if(f)d2=g
else{g=c8[7]
d2=g
f=!0}if(A.n(d2)){b0=A.j(f?g:c8[7])
if(d)d2=e
else{e=c8[6]
d2=e
d=!0}if(A.n(d2)){b1=A.j(d?e:c8[6])
if(b)d2=c
else{c=c8[15]
d2=c
b=!0}if(A.n(d2)){b2=A.j(b?c:c8[15])
if(a0)d2=a
else{a=c8[4]
d2=a
a0=!0}if(A.n(d2)){b3=A.j(a0?a:c8[4])
if(a2)b4=a1
else{a1=c8[5]
b4=a1
a2=!0}b4=A.n(b4)}}}}}c4=d6}c3=d5}a8=d1}}c2=d4}a6=d3}}c1=d0}c0=c9}a4=b8}a3=b5}}}if(b4){b4=[4,a3,a4,c0,c1,a5,a6,c2,a7,a8,c3,c4,a9,b0,b1,b2,b3,A.j(a2?a1:e2.a[5])]
break A}d7=e1
d8=!1
a3=e1
b4=!1
if(t.bA.b(e2)){c5=!0
if(s)b5=b6
else{b6=e2.a
b5=b6
s=!0}if(1===b5){if(b7)b5=r
else{r=e2.c
b5=r
b7=c5}d8=A.n(b5)
if(d8){if(b7)b5=r
else{r=e2.c
b5=r
b7=c5}A.j(b5)
d7=e2.b
b4=typeof d7=="string"
a3=b5}}}if(b4){b4=[1,a3,A.C(d8?d7:e2.b)]
break A}d9=e1
e0=!1
a3=e1
b4=!1
if(t.ca.b(e2)){if(s)b5=b6
else{b6=e2.a
b5=b6
s=!0}if(3===b5){if(b7)b5=r
else{r=e2.c
b5=r
b7=!0}e0=A.n(b5)
if(e0){a3=A.j(b7?r:e2.c)
d9=e2.b
b4=typeof d9=="string"}}}if(b4){b4=[3,a3,A.C(e0?d9:e2.b)]
break A}a4=e1
b4=!1
if(t.dH.b(e2))if(2===(s?b6:e2.a)){if(p)b5=q
else{q=e2.b
b5=q
p=!0}if(typeof b5=="string"){a4=A.C(p?q:e2.b)
if(j)b4=k
else{k=e2.c
b4=k
j=!0}b4=A.n(b4)}}if(b4){b4=[2,a4,A.j(j?k:e2.c)]
break A}b4=A.z(A.ax("Unsupported raster worker reply",e1))}return A.k0(b4)},
fN:function fN(a){this.a=a},
pi(a,b,c){var s
if(c<=0||b<=1)return 0
s=b-1
return B.b.E(B.c.b5(Math.min(a*c,s)),0,s)},
pl(b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={},b=A.cl(32,512),a=A.cl(32,512),a0=A.cl(32,512),a1=A.cl(32,512),a2=A.cl(32,512),a3=t.fM,a4=A.h([],a3),a5=A.h([],a3),a6=A.h([],a3),a7=A.h([],a3),a8=A.h([],a3),a9=A.h([],a3),b0=t.dh,b1=A.h([],b0),b2=A.h([],t.cU),b3=A.h([],b0),b4=A.h([],t.by),b5=t.n,b6=A.h([],b5)
b5=A.h([],b5)
s=new Float64Array(256)
r=t.bU
q=A.h([],r)
p=A.h([],a3)
a3=A.h([],a3)
o=A.h([],r)
r=A.h([],r)
n=A.h([],t.a2)
b0=A.h([],b0)
m=$.k!=null
l=new A.ft(m,new A.an(t.el),b,a,a0,a1,a2,a4,a5,a6,a7,a8,a9,b1,b2,b3,b4,b6,b5,new A.bw(s),!1,q,p,a3,o,r,n,new A.an(t.gS),new A.an(t.fk),new A.an(t.gj),b0)
b=t.N
k=A.a_(b,b)
a=t.S
a0=new Uint8Array(36)
a1=new Uint8Array(16)
a2=new Uint8Array(65536)
j=new A.eW(null,2,A.a_(t.fr,t.g2),A.a_(b,t.cJ),A.a_(b,a),A.a_(b,a),A.jq(b),A.a_(b,t.eY),a0,a1,a2)
a0=new Int32Array(16384)
i=new A.fe(a0,new Uint8Array(131072))
h=A.a_(b,t.fW)
g=A.a_(b,t.ae)
f=A.a_(b,a)
e=new A.fB()
$.k9()
b=$.jx.$0()
e.a=b
e.b=null
d=A.fm(65536)
c.a=0
c.b=new Uint8Array(0)
c.c=new Uint8Array(0)
c.d=null
b=new A.iX(e)
a=new A.iW(c,d)
a0=new A.iY(d)
a1=new A.iZ(c,d)
a2=new A.j3(h,f,g)
a3=new A.j0(h,g,j,f,l)
a4=new A.j2(k,b7)
a5=b7.a
new A.cr(a5,A.o(a5).i("cr<1>")).hx(new A.iV(c,j,h,g,f,l,d,b7,new A.j_(h,l,g,f,k),k,a2,a,a0,a3,a1,a4,e,b,i,new A.j1(b7,j,a,d,a2,a1,h,a4,e,l,b,i,a0,a3)))},
iX:function iX(a){this.a=a},
iW:function iW(a,b){this.a=a
this.b=b},
iY:function iY(a){this.a=a},
iZ:function iZ(a,b){this.a=a
this.b=b},
j3:function j3(a,b,c){this.a=a
this.b=b
this.c=c},
j4:function j4(a,b){this.a=a
this.b=b},
j0:function j0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
j_:function j_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
j2:function j2(a,b){this.a=a
this.b=b},
j1:function j1(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n},
iV:function iV(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=s
_.cy=a0},
pa(){var s,r,q=null,p={}
p.a=!1
s=A.u(v.G.self)
p=new A.iP(p,new A.hb(new A.cq(q,q,q,q,t.co)))
if(typeof p=="function")A.z(A.ax("Attempting to rewrap a JS function.",q))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.nV,p)
r[$.j6()]=p
s.onmessage=r},
iO:function iO(a,b){this.a=a
this.b=b},
iP:function iP(a,b){this.a=a
this.b=b},
hb:function hb(a){this.a=a},
eX(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bB(b,c,B.b.a1(a.byteLength,s))
return J.kf(B.d.gal(a),a.byteOffset+b*s,(c-b)*s)},
b4(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bB(b,c,B.b.a1(a.byteLength,s))
return J.cd(J.mg(a),a.byteOffset+b*s,(c-b)*s)},
lI(a){return v.mangledGlobalNames[a]},
p0(a){var s=A.nM(a,1)
return s},
nM(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
for(s=d,r=0;s>0;){q=s<3800?s:3800
s-=q
p=r+q
o=p-8
for(;r<=o;f=g){if(!(r>=0&&r<d))return A.a(a,r)
f+=a[r]
n=r+1
if(!(n<d))return A.a(a,n)
m=f+a[n]
n=r+2
if(!(n<d))return A.a(a,n)
l=m+a[n]
n=r+3
if(!(n<d))return A.a(a,n)
k=l+a[n]
n=r+4
if(!(n<d))return A.a(a,n)
j=k+a[n]
n=r+5
if(!(n<d))return A.a(a,n)
i=j+a[n]
n=r+6
if(!(n<d))return A.a(a,n)
h=i+a[n]
n=r+7
if(!(n<d))return A.a(a,n)
g=h+a[n]
e=e+f+m+l+k+j+i+h+g
r+=8}for(;r<p;++r){if(!(r>=0&&r<d))return A.a(a,r)
f+=a[r]
e+=f}f=B.b.S(f,65521)
e=B.b.S(e,65521)}return(e<<16|f)>>>0},
lC(a,b){var s,r,q,p=a.length
if(p>=32)return A.o1(a,b)
b^=4294967295
for(s=p,r=0;s>=8;){q=r+1
if(!(r<p))return A.a(a,r)
b=B.j[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.j[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.j[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.j[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.j[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.j[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.j[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.j[(b^a[q])&255]^b>>>8
s-=8}if(s>0)do{q=r+1
if(!(r<p))return A.a(a,r)
b=B.j[(b^a[r])&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
nU(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
o1(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.lv
if(c7==null)c7=$.lv=A.nU(B.j)
s=c8.length
r=J.kf(B.d.gal(c8),c8.byteOffset,s)
q=c9^4294967295
p=s-32
for(o=0;o<=p;){n=q^r.getUint32(o,!0)
m=r.getUint32(o+4,!0)
l=r.getUint32(o+8,!0)
k=r.getUint32(o+12,!0)
j=r.getUint32(o+16,!0)
i=r.getUint32(o+20,!0)
h=r.getUint32(o+24,!0)
g=r.getUint32(o+28,!0)
f=c7[7936+(n&255)]
e=c7[7680+(n>>>8&255)]
d=c7[7424+(n>>>16&255)]
c=7168+(n>>>24)
if(!(c<8192))return A.a(c7,c)
c=c7[c]
b=c7[6912+(m&255)]
a=c7[6656+(m>>>8&255)]
a0=c7[6400+(m>>>16&255)]
a1=6144+(m>>>24)
if(!(a1<8192))return A.a(c7,a1)
a1=c7[a1]
a2=c7[5888+(l&255)]
a3=c7[5632+(l>>>8&255)]
a4=c7[5376+(l>>>16&255)]
a5=5120+(l>>>24)
if(!(a5<8192))return A.a(c7,a5)
a5=c7[a5]
a6=c7[4864+(k&255)]
a7=c7[4608+(k>>>8&255)]
a8=c7[4352+(k>>>16&255)]
a9=4096+(k>>>24)
if(!(a9<8192))return A.a(c7,a9)
a9=c7[a9]
b0=c7[3840+(j&255)]
b1=c7[3584+(j>>>8&255)]
b2=c7[3328+(j>>>16&255)]
b3=3072+(j>>>24)
if(!(b3<8192))return A.a(c7,b3)
b3=c7[b3]
b4=c7[2816+(i&255)]
b5=c7[2560+(i>>>8&255)]
b6=c7[2304+(i>>>16&255)]
b7=2048+(i>>>24)
if(!(b7<8192))return A.a(c7,b7)
b7=c7[b7]
b8=c7[1792+(h&255)]
b9=c7[1536+(h>>>8&255)]
c0=c7[1280+(h>>>16&255)]
c1=1024+(h>>>24)
if(!(c1<8192))return A.a(c7,c1)
c1=c7[c1]
c2=c7[768+(g&255)]
c3=c7[512+(g>>>8&255)]
c4=c7[256+(g>>>16&255)]
c5=g>>>24
if(!(c5<8192))return A.a(c7,c5)
q=f^e^d^c^b^a^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c7[c5]
o+=32}for(;o<s;o=c6){c6=o+1
q=c7[(q^c8[o])&255]^q>>>8}return(q^4294967295)>>>0},
oX(a){var s=a.length
if(s>=2&&a[0]===31&&a[1]===139)return B.H.h5(a,16777216,!0,!0)
if(s>16777216)throw A.f(B.Z)
return a}},B={}
var w=[A,J,B]
var $={}
A.jn.prototype={}
J.B.prototype={
F(a,b){return a===b},
gX(a){return A.d5(a)},
u(a){return"Instance of '"+A.eb(a)+"'"},
gY(a){return A.c9(A.jP(this))}}
J.cP.prototype={
u(a){return String(a)},
bN(a,b){return b||a},
gX(a){return a?519018:218159},
gY(a){return A.c9(t.y)},
$iD:1,
$it:1}
J.cR.prototype={
F(a,b){return null==b},
u(a){return"null"},
gX(a){return 0},
$iD:1,
$ia2:1}
J.T.prototype={$iK:1}
J.bx.prototype={
gX(a){return 0},
u(a){return String(a)}}
J.ea.prototype={}
J.co.prototype={}
J.aA.prototype={
u(a){var s=a[$.lK()]
if(s==null)s=a[$.j6()]
if(s==null)return this.eA(a)
return"JavaScript function for "+J.bN(s)},
$ibP:1}
J.bR.prototype={
gX(a){return 0},
u(a){return String(a)}}
J.bS.prototype={
gX(a){return 0},
u(a){return String(a)}}
J.w.prototype={
l(a,b){A.a3(a).c.a(b)
a.$flags&1&&A.d(a,29)
a.push(b)},
ae(a,b){var s
A.a3(a).i("m<1>").a(b)
a.$flags&1&&A.d(a,"addAll",2)
if(Array.isArray(b)){this.eR(a,b)
return}for(s=J.ce(b);s.v();)a.push(s.gC())},
eR(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.aR(a))
for(r=0;r<s;++r)a.push(b[r])},
j(a){a.$flags&1&&A.d(a,"clear","clear")
a.length=0},
aH(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ey(a,b,c){var s=a.length
if(b>s)throw A.f(A.ar(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.f(A.ar(c,b,s,"end",null))
if(b===c)return A.h([],A.a3(a))
return A.h(a.slice(b,c),A.a3(a))},
ga7(a){if(a.length>0)return a[0]
throw A.f(A.aJ())},
gar(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.aJ())},
gad(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.aJ())
throw A.f(A.jl())},
aL(a,b,c){a.$flags&1&&A.d(a,18)
A.bB(b,c,a.length)
a.splice(b,c-b)},
am(a,b,c,d){var s
a.$flags&2&&A.d(a,"fillRange")
A.bB(b,c,a.length)
A.a3(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
ak(a,b){var s,r
A.a3(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.aR(a))}return!1},
ab(a,b){var s,r
A.a3(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.aR(a))}return!0},
aD(a,b){var s,r,q,p,o,n=A.a3(a)
n.i("b(1,1)?").a(b)
a.$flags&2&&A.d(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.og()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cE()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cG(b,2))
if(p>0)this.fN(a,p)},
ew(a){return this.aD(a,null)},
fN(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
gL(a){return a.length===0},
gaK(a){return a.length!==0},
u(a){return A.jm(a,"[","]")},
gG(a){return new J.bO(a,a.length,A.a3(a).i("bO<1>"))},
gX(a){return A.d5(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.d(a,"set length","change the length of")
if(b<0)throw A.f(A.ar(b,0,null,"newLength",null))
if(b>a.length)A.a3(a).c.a(null)
a.length=b},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.f(A.eR(a,b))
return a[b]},
p(a,b,c){A.a3(a).c.a(c)
a.$flags&2&&A.d(a)
if(!(b>=0&&b<a.length))throw A.f(A.eR(a,b))
a[b]=c},
$ir:1,
$im:1,
$iv:1}
J.dY.prototype={
hS(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.eb(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.f6.prototype={}
J.bO.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a4(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iaa:1}
J.ch.prototype={
a3(a,b){var s
A.dI(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcs(b)
if(this.gcs(a)===s)return 0
if(this.gcs(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcs(a){return a===0?1/a<0:a<0},
K(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.bX(""+a+".toInt()"))},
dS(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.bX(""+a+".ceil()"))},
b5(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.bX(""+a+".floor()"))},
R(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.bX(""+a+".round()"))},
ei(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
E(a,b,c){if(this.a3(b,c)>0)throw A.f(A.iE(b))
if(this.a3(a,b)<0)return b
if(this.a3(a,c)>0)return c
return a},
u(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gX(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
S(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a1(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dB(a,b)},
O(a,b){return(a|0)===a?a/b|0:this.dB(a,b)},
dB(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.bX("Result of truncating division is "+A.y(s)+": "+A.y(a)+" ~/ "+b))},
ai(a,b){if(b<0)throw A.f(A.iE(b))
return b>31?0:a<<b>>>0},
dr(a,b){return b>31?0:a<<b>>>0},
I(a,b){var s
if(a>0)s=this.c9(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
c9(a,b){return b>31?0:a>>>b},
eu(a,b){if(b<0)throw A.f(A.iE(b))
return this.ds(a,b)},
ds(a,b){if(b>31)return 0
return a>>>b},
gY(a){return A.c9(t.q)},
$ib9:1,
$ii:1,
$iav:1}
J.cQ.prototype={
aM(a,b){var s=this.ai(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
gY(a){return A.c9(t.S)},
$iD:1,
$ib:1}
J.dZ.prototype={
gY(a){return A.c9(t.i)},
$iD:1}
J.bQ.prototype={
ex(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bQ(a,b,c){return a.substring(b,A.bB(b,c,a.length))},
ez(a,b){return this.bQ(a,b,null)},
hP(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.mI(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.mJ(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
a8(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.O)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
a3(a,b){var s
A.C(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
u(a){return a},
gX(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gY(a){return A.c9(t.N)},
gm(a){return a.length},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.f(A.eR(a,b))
return a[b]},
$iD:1,
$ib9:1,
$ifp:1,
$ip:1}
A.bb.prototype={
u(a){return"LateInitializationError: "+this.a}}
A.iR.prototype={
$0(){var s=new A.M($.F,t.D)
s.bT(null)
return s},
$S:29}
A.fz.prototype={}
A.r.prototype={}
A.ab.prototype={
gG(a){var s=this
return new A.bT(s,s.gm(s),A.o(s).i("bT<ab.E>"))},
gL(a){return this.gm(this)===0},
ed(a,b,c){var s=A.o(this)
return new A.Y(this,s.T(c).i("1(ab.E)").a(b),s.i("@<ab.E>").T(c).i("Y<1,2>"))}}
A.bT.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s,r=this,q=r.a,p=J.U(q),o=p.gm(q)
if(r.b!==o)throw A.f(A.aR(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.aH(q,s);++r.c
return!0},
$iaa:1}
A.bU.prototype={
gG(a){return new A.cU(J.ce(this.a),this.b,A.o(this).i("cU<1,2>"))},
gm(a){return J.aI(this.a)},
gL(a){return J.eV(this.a)}}
A.cM.prototype={$ir:1}
A.cU.prototype={
v(){var s=this,r=s.b
if(r.v()){s.a=s.c.$1(r.gC())
return!0}s.a=null
return!1},
gC(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iaa:1}
A.Y.prototype={
gm(a){return J.aI(this.a)},
aH(a,b){return this.b.$1(J.mf(this.a,b))}}
A.de.prototype={
gG(a){return new A.df(J.ce(this.a),this.b,this.$ti.i("df<1>"))}}
A.df.prototype={
v(){var s,r
for(s=this.a,r=this.b;s.v();)if(r.$1(s.gC()))return!0
return!1},
gC(){return this.a.gC()},
$iaa:1}
A.am.prototype={}
A.dp.prototype={$r:"+(1)",$s:1}
A.cv.prototype={$r:"+(1,2,3,4,5,6,7,8,9,10)",$s:16}
A.dq.prototype={$r:"+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(1,2,3,4,5,6,7,8,9,10)",$s:17}
A.dr.prototype={$r:"+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(1,2,3,4,5,6,7,8,9,10,11,12)",$s:18}
A.cw.prototype={$r:"+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13)",$s:19}
A.ds.prototype={$r:"+compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18)",$s:20}
A.N.prototype={$r:"+(1,2)",$s:2}
A.cx.prototype={$r:"+calls,copiedBytes(1,2)",$s:3}
A.dt.prototype={$r:"+lastTouch,requiredFrames(1,2)",$s:4}
A.aN.prototype={$r:"+(1,2,3)",$s:5}
A.du.prototype={$r:"+contentKey,requestId(1,2,3)",$s:6}
A.cy.prototype={$r:"+entryKey,workerRamBytes(1,2,3)",$s:7}
A.c3.prototype={$r:"+message,requestId(1,2,3)",$s:8}
A.cz.prototype={$r:"+requestId,workerRamBytes(1,2,3)",$s:9}
A.aO.prototype={$r:"+(1,2,3,4)",$s:10}
A.dv.prototype={$r:"+bytes,contentKey,useSimd(1,2,3,4)",$s:11}
A.dw.prototype={$r:"+(1,2,3,4,5)",$s:12}
A.cA.prototype={$r:"+compressedBytes,crc31,entryDiskBytes,fpHi,fpLo(1,2,3,4,5)",$s:14}
A.dx.prototype={$r:"+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(1,2,3,4,5)",$s:13}
A.bI.prototype={$r:"+(1,2,3,4,5,6)",$s:15}
A.di.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iaa:1}
A.cL.prototype={
l(a,b){A.o(this).c.a(b)
A.mx()}}
A.S.prototype={
gm(a){return this.b},
gL(a){return this.b===0},
gG(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.di(s,s.length,r.$ti.i("di<1>"))},
b3(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.fr.prototype={
$0(){return B.c.b5(1000*this.a.now())},
$S:3}
A.d8.prototype={}
A.fK.prototype={
an(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.d4.prototype={
u(a){return"Null check operator used on a null value"}}
A.e0.prototype={
u(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.en.prototype={
u(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fo.prototype={
u(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cN.prototype={}
A.dA.prototype={
u(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaE:1}
A.bu.prototype={
u(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.lJ(r==null?"unknown":r)+"'"},
$ibP:1,
ghU(){return this},
$C:"$1",
$R:1,
$D:null}
A.dO.prototype={$C:"$0",$R:0}
A.dP.prototype={$C:"$2",$R:2}
A.ek.prototype={}
A.eg.prototype={
u(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.lJ(s)+"'"}}
A.cg.prototype={
F(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cg))return!1
return this.$_target===b.$_target&&this.a===b.a},
gX(a){return(A.iS(this.a)^A.d5(this.$_target))>>>0},
u(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.eb(this.a)+"'")}}
A.ee.prototype={
u(a){return"RuntimeError: "+this.a}}
A.eI.prototype={
u(a){return"Assertion failed: Reached dead code"}}
A.ba.prototype={
gm(a){return this.a},
gL(a){return this.a===0},
gaK(a){return this.a!==0},
gaf(){return new A.X(this,A.o(this).i("X<1>"))},
ge1(){return new A.bc(this,A.o(this).i("bc<1,2>"))},
aG(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.hr(a)},
hr(a){var s=this.d
if(s==null)return!1
return this.b6(this.d1(s,a),a)>=0},
ae(a,b){A.o(this).i("aj<1,2>").a(b).aJ(0,new A.f7(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.hs(b)},
hs(a){var s,r,q=this.d
if(q==null)return null
s=this.d1(q,a)
r=this.b6(s,a)
if(r<0)return null
return s[r].b},
p(a,b,c){var s,r,q,p,o,n,m=this,l=A.o(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.cL(s==null?m.b=m.c0():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.cL(r==null?m.c=m.c0():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.c0()
p=m.bG(b)
o=q[p]
if(o==null)q[p]=[m.bS(b,c)]
else{n=m.b6(o,b)
if(n>=0)o[n].b=c
else o.push(m.bS(b,c))}}},
hC(a,b){var s,r,q=this,p=A.o(q)
p.c.a(a)
p.i("2()").a(b)
if(q.aG(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.p(0,a,r)
return r},
B(a,b){var s=this
if(typeof b=="string")return s.cM(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.cM(s.c,b)
else return s.ht(b)},
ht(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bG(a)
r=n[s]
q=o.b6(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.cN(p)
if(r.length===0)delete n[s]
return p.b},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.bR()}},
aJ(a,b){var s,r,q=this
A.o(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.aR(q))
s=s.c}},
cL(a,b,c){var s,r=A.o(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bS(b,c)
else s.b=c},
cM(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cN(s)
delete a[b]
return s.b},
bR(){this.r=this.r+1&1073741823},
bS(a,b){var s=this,r=A.o(s),q=new A.fc(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bR()
return q},
cN(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bR()},
bG(a){return J.aw(a)&1073741823},
d1(a,b){return a[this.bG(b)]},
b6(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1},
u(a){return A.kw(this)},
c0(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ijp:1}
A.f7.prototype={
$2(a,b){var s=this.a,r=A.o(s)
s.p(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.o(this.a).i("~(1,2)")}}
A.fc.prototype={}
A.X.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.cT(s,s.r,s.e,this.$ti.i("cT<1>"))}}
A.cT.prototype={
gC(){return this.d},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aR(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iaa:1}
A.fd.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.aC(s,s.r,s.e,this.$ti.i("aC<1>"))}}
A.aC.prototype={
gC(){return this.d},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aR(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iaa:1}
A.bc.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.cS(s,s.r,s.e,this.$ti.i("cS<1,2>"))}}
A.cS.prototype={
gC(){var s=this.d
s.toString
return s},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aR(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aK(s.a,s.b,r.$ti.i("aK<1,2>"))
r.c=s.c
return!0}},
$iaa:1}
A.an.prototype={
bG(a){return A.iS(a)&1073741823},
b6(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.iJ.prototype={
$1(a){return this.a(a)},
$S:21}
A.iK.prototype={
$2(a,b){return this.a(a,b)},
$S:39}
A.iL.prototype={
$1(a){return this.a(A.C(a))},
$S:74}
A.I.prototype={
u(a){return this.dD(!1)},
dD(a){var s,r,q,p,o,n=this.fb(),m=this.aX(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.kC(o):l+A.y(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fb(){var s,r=this.$s
while($.hX.length<=r)B.a.l($.hX,null)
s=$.hX[r]
if(s==null){s=this.eZ()
B.a.p($.hX,r,s)}return s},
eZ(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.h(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.p(k,q,r[s])}}k=A.mN(k,!1,t.K)
k.$flags=3
return k}}
A.bH.prototype={
aX(){return[this.a,this.b]},
F(a,b){if(b==null)return!1
return b instanceof A.bH&&this.$s===b.$s&&J.l(this.a,b.a)&&J.l(this.b,b.b)},
gX(a){return A.e8(this.$s,this.a,this.b,B.l)}}
A.cu.prototype={
aX(){return[this.a]},
F(a,b){if(b==null)return!1
return b instanceof A.cu&&this.$s===b.$s&&J.l(this.a,b.a)},
gX(a){return A.e8(this.$s,this.a,B.l,B.l)}}
A.b6.prototype={
aX(){return[this.a,this.b,this.c]},
F(a,b){var s=this
if(b==null)return!1
return b instanceof A.b6&&s.$s===b.$s&&J.l(s.a,b.a)&&J.l(s.b,b.b)&&J.l(s.c,b.c)},
gX(a){var s=this
return A.e8(s.$s,s.a,s.b,s.c)}}
A.ak.prototype={
aX(){return this.a},
F(a,b){if(b==null)return!1
return b instanceof A.ak&&this.$s===b.$s&&A.nw(this.a,b.a)},
gX(a){return A.e8(this.$s,A.mU(this.a),B.l,B.l)}}
A.e_.prototype={
u(a){return"RegExp/"+this.a+"/"+this.b.flags},
gfp(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.ks(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
e4(a){var s=this.b.exec(a)
if(s==null)return null
return new A.dj(s)},
dM(a,b){return new A.ep(this,b,0)},
f9(a,b){var s,r=this.gfp()
if(r==null)r=A.aY(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.dj(s)},
$ifp:1,
$in1:1}
A.dj.prototype={
h(a,b){var s
A.j(b)
s=this.b
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
$iec:1}
A.ep.prototype={
gG(a){return new A.cp(this.a,this.b,this.c)}}
A.cp.prototype={
gC(){var s=this.d
return s==null?t.d.a(s):s},
v(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.f9(l,s)
if(p!=null){m.d=p
s=p.b
o=s.index
n=o+s[0].length
if(o===n){s=!1
if(q.b.unicode){q=m.c
o=q+1
if(o<r){if(!(q>=0&&q<r))return A.a(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(o>=0))return A.a(l,o)
s=l.charCodeAt(o)
s=s>=56320&&s<=57343}}}n=(s?n+1:n)+1}m.c=n
return!0}}m.b=m.d=null
return!1},
$iaa:1}
A.fW.prototype={
aZ(){var s=this.b
if(s===this)throw A.f(new A.bb("Local '' has not been initialized."))
return s},
se3(a){if(this.b!==this)throw A.f(new A.bb("Local '' has already been initialized."))
this.b=a}}
A.bz.prototype={
gY(a){return B.b6},
dP(a,b,c){A.c5(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dO(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dN(a,b,c){A.c5(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iD:1,
$ibz:1}
A.ci.prototype={$ici:1}
A.d1.prototype={
gal(a){if(((a.$flags|0)&2)!==0)return new A.i7(a.buffer)
else return a.buffer},
fl(a,b,c,d){var s=A.ar(b,0,c,d,null)
throw A.f(s)},
cT(a,b,c,d){if(b>>>0!==b||b>c)this.fl(a,b,c,d)},
$iV:1}
A.i7.prototype={
dP(a,b,c){var s=A.ju(this.a,b,c)
s.$flags=3
return s},
dO(a,b,c){var s=A.jt(this.a,b,c)
s.$flags=3
return s},
dN(a,b,c){var s=A.mR(this.a,b,c)
s.$flags=3
return s}}
A.e3.prototype={
gY(a){return B.b7},
$iD:1}
A.af.prototype={
gm(a){return a.length},
dq(a,b,c,d,e){var s,r,q=a.length
this.cT(a,b,q,"start")
this.cT(a,c,q,"end")
if(b>c)throw A.f(A.ar(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.ax(e,null))
r=d.length
if(r-e<s)throw A.f(A.aF("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaB:1}
A.d_.prototype={
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
p(a,b,c){A.Z(c)
a.$flags&2&&A.d(a)
A.bq(b,a,a.length)
a[b]=c},
N(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.d(a,5)
this.dq(a,b,c,d,e)
return},
A(a,b,c,d){return this.N(a,b,c,d,0)},
$ir:1,
$im:1,
$iv:1}
A.d0.prototype={
p(a,b,c){A.j(c)
a.$flags&2&&A.d(a)
A.bq(b,a,a.length)
a[b]=c},
N(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.d(a,5)
this.dq(a,b,c,d,e)
return},
A(a,b,c,d){return this.N(a,b,c,d,0)},
$ir:1,
$im:1,
$iv:1}
A.cj.prototype={
gY(a){return B.b8},
$iD:1,
$icj:1,
$ibv:1}
A.cW.prototype={
gY(a){return B.b9},
$iD:1,
$ieZ:1}
A.e5.prototype={
gY(a){return B.ba},
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
$iD:1}
A.cX.prototype={
gY(a){return B.bb},
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
$iD:1,
$ijj:1}
A.cZ.prototype={
gY(a){return B.bc},
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
$iD:1,
$ijk:1}
A.e7.prototype={
gY(a){return B.be},
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
$iD:1}
A.d2.prototype={
gY(a){return B.bf},
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
$iD:1,
$ijD:1}
A.d3.prototype={
gY(a){return B.bg},
gm(a){return a.length},
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
$iD:1}
A.bV.prototype={
gY(a){return B.bh},
gm(a){return a.length},
h(a,b){A.j(b)
A.bq(b,a,a.length)
return a[b]},
$iD:1,
$ibV:1,
$ibE:1}
A.e6.prototype={
u(a){return"V128"},
$imC:1}
A.dk.prototype={}
A.dl.prototype={}
A.dm.prototype={}
A.dn.prototype={}
A.aS.prototype={
i(a){return A.dH(v.typeUniverse,this,a)},
T(a){return A.l1(v.typeUniverse,this,a)}}
A.ez.prototype={}
A.i5.prototype={
u(a){return A.ao(this.a,null)}}
A.ew.prototype={
u(a){return this.a}}
A.cB.prototype={$ibh:1}
A.fS.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:7}
A.fR.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:35}
A.fT.prototype={
$0(){this.a.$0()},
$S:8}
A.fU.prototype={
$0(){this.a.$0()},
$S:8}
A.i2.prototype={
eE(a,b){if(self.setTimeout!=null)self.setTimeout(A.cG(new A.i3(this,b),0),a)
else throw A.f(A.bX("`setTimeout()` not found."))}}
A.i3.prototype={
$0(){this.b.$0()},
$S:0}
A.eq.prototype={}
A.ig.prototype={
$1(a){return this.a.$2(0,a)},
$S:6}
A.ih.prototype={
$2(a,b){this.a.$2(1,new A.cN(a,t.l.a(b)))},
$S:25}
A.iD.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:27}
A.ay.prototype={
u(a){return A.y(this.a)},
$iR:1,
gaW(){return this.b}}
A.eu.prototype={
dX(a){var s=this.a
if((s.a&30)!==0)throw A.f(A.aF("Future already completed"))
s.bj(A.of(a,null))}}
A.dg.prototype={}
A.bj.prototype={
hA(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.bx(s,t.al.a(this.d),a.a,t.y,t.K)},
hn(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.fQ(l,q,m,a.b,o,n,t.l)
else p=l.bx(l,t.w.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.k.b(A.al(s))){if((r.c&1)!==0)throw A.f(A.ax("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.ax("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.M.prototype={
cz(a,b,c){var s,r,q,p=this.$ti
p.T(c).i("1/(2)").a(a)
s=$.F
if(s===B.i){if(b!=null&&!t.Q.b(b)&&!t.w.b(b))throw A.f(A.kh(b,"onError",u.c))}else{r=p.c
a=s.bv(s,c.i("@<0/>").T(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.oB(b,s)}q=new A.M(s,c.i("M<0>"))
r=b==null?1:3
this.bi(new A.bj(q,r,a,b,p.i("@<1>").T(c).i("bj<1,2>")))
return q},
dC(a,b,c){var s,r=this.$ti
r.T(c).i("1/(2)").a(a)
s=new A.M($.F,c.i("M<0>"))
this.bi(new A.bj(s,19,a,b,r.i("@<1>").T(c).i("bj<1,2>")))
return s},
cB(a){var s,r,q
t.fO.a(a)
s=this.$ti
r=$.F
q=new A.M(r,s)
if(r!==B.i)a=r.bu(r,a,t.z)
this.bi(new A.bj(q,8,a,null,s.i("bj<1,1>")))
return q},
fR(a){this.a=this.a&1|16
this.c=a},
bk(a){this.a=a.a&30|this.a&1
this.c=a.c},
bi(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bi(a)
return}r.bk(s)}q=r.b
q.b1(q,new A.hv(r,a))}},
di(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.di(a)
return}m.bk(n)}l.a=m.bw(a)
s=m.b
s.b1(s,new A.hz(l,m))}},
b_(){var s=t.F.a(this.c)
this.c=null
return this.bw(s)},
bw(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
cV(a){var s,r=this
r.$ti.c.a(a)
s=r.b_()
r.a=8
r.c=a
A.c0(r,s)},
eY(a){var s=this.b_()
this.bk(a)
A.c0(this,s)},
bl(a){var s=this.b_()
this.fR(a)
A.c0(this,s)},
eX(a,b){A.aY(a)
t.l.a(b)
this.bl(new A.ay(a,b))},
bT(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("az<1>").b(a)){this.cS(a)
return}this.eU(a)},
eU(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.b1(s,new A.hx(r,a))},
cS(a){A.jF(this.$ti.i("az<1>").a(a),this,!1)
return},
bj(a){var s
this.a^=2
s=this.b
s.b1(s,new A.hw(this,a))},
$iaz:1}
A.hv.prototype={
$0(){A.c0(this.a,this.b)},
$S:0}
A.hz.prototype={
$0(){A.c0(this.b,this.a.a)},
$S:0}
A.hy.prototype={
$0(){A.jF(this.a.a,this.b,!0)},
$S:0}
A.hx.prototype={
$0(){this.a.cV(this.b)},
$S:0}
A.hw.prototype={
$0(){this.a.bl(this.b)},
$S:0}
A.hC.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.by(p,t.fO.a(q.d),t.z)}catch(o){s=A.al(o)
r=A.bs(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.je(q)
n=k.a
n.c=new A.ay(q,p)
q=n}q.b=!0
return}if(j instanceof A.M&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.M){m=k.b.a
l=new A.M(m.b,m.$ti)
j.cz(new A.hD(l,m),new A.hE(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.hD.prototype={
$1(a){this.a.eY(this.b)},
$S:7}
A.hE.prototype={
$2(a,b){A.aY(a)
t.l.a(b)
this.a.bl(new A.ay(a,b))},
$S:37}
A.hB.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.bx(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.al(k)
r=A.bs(k)
q=s
p=r
if(p==null)p=A.je(q)
o=this.a
o.c=new A.ay(q,p)
o.b=!0}},
$S:0}
A.hA.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.hA(s)&&p.a.e!=null){p.c=p.a.hn(s)
p.b=!1}}catch(o){r=A.al(o)
q=A.bs(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.je(p)
m=l.b
m.c=new A.ay(p,n)
p=m}p.b=!0}},
$S:0}
A.er.prototype={}
A.da.prototype={
gm(a){var s={},r=new A.M($.F,t.fJ)
s.a=0
this.ec(new A.fC(s,this),!0,new A.fD(s,r),r.geW())
return r}}
A.fC.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.i("~(1)")}}
A.fD.prototype={
$0(){var s=this.b,r=s.$ti,q=r.i("1/").a(this.a.a),p=s.b_()
r.c.a(q)
s.a=8
s.c=q
A.c0(s,p)},
$S:0}
A.dB.prototype={
gfD(){var s,r=this
if((r.b&8)===0)return A.o(r).i("aV<1>?").a(r.a)
s=A.o(r)
return s.i("aV<1>?").a(s.i("dC<1>").a(r.a).gcg())},
cZ(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.aV(A.o(q).i("aV<1>"))
return A.o(q).i("aV<1>").a(s)}r=A.o(q)
s=r.i("dC<1>").a(q.a).gcg()
return r.i("aV<1>").a(s)},
gdw(){var s=this.a
if((this.b&8)!==0)s=t.fv.a(s).gcg()
return A.o(this).i("cs<1>").a(s)},
cR(){if((this.b&4)!==0)return new A.bC("Cannot add event after closing")
return new A.bC("Cannot add event while adding a stream")},
cY(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.k7():new A.M($.F,t.D)
return s},
ck(){var s=this,r=s.b
if((r&4)!==0)return s.cY()
if(r>=4)throw A.f(s.cR())
r=s.b=r|4
if((r&1)!==0)s.c8()
else if((r&3)===0)s.cZ().l(0,B.z)
return s.cY()},
fV(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.o(i)
h.i("~(1)?").a(a)
t.g5.a(c)
if((i.b&3)!==0)throw A.f(A.aF("Stream has already been listened to."))
s=h.c
r=$.F
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.bv(r,t.a7.T(s).i("1(2)").a(a),o,s)
A.nk(r,b)
n=c==null?A.oP():c
m=t.O
l=new A.cs(i,s,r.bu(r,m.a(n),o),r,q|p,h.i("cs<1>"))
k=i.gfD()
if(((i.b|=1)&8)!==0){j=h.i("dC<1>").a(i.a)
j.scg(l)
j.hK()}else i.a=l
l.fS(k)
h=m.a(new A.i_(i))
s=l.e
l.e=s|64
h.$0()
l.e&=4294967231
l.cU((s&4)!==0)
return l},
fJ(a){var s,r,q,p,o,n,m,l,k=this,j=A.o(k)
j.i("eh<1>").a(a)
s=null
if((k.b&8)!==0)s=j.i("dC<1>").a(k.a).hY()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.M)s=q}catch(n){p=A.al(n)
o=A.bs(n)
m=new A.M($.F,t.D)
j=A.aY(p)
l=t.l.a(o)
m.bj(new A.ay(j,l))
s=m}else s=s.cB(r)
j=new A.hZ(k)
if(s!=null)s=s.cB(j)
else j.$0()
return s},
$ikE:1,
$ikW:1,
$ic_:1,
$ifA:1}
A.i_.prototype={
$0(){A.jU(this.a.d)},
$S:0}
A.hZ.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.bT(null)},
$S:0}
A.es.prototype={
c7(a){var s=this.$ti
s.c.a(a)
this.gdw().cQ(new A.bZ(a,s.i("bZ<1>")))},
c8(){this.gdw().cQ(B.z)}}
A.cq.prototype={}
A.cr.prototype={
gX(a){return(A.d5(this.a)^892482866)>>>0},
F(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.cr&&b.a===this.a}}
A.cs.prototype={
dd(){return this.w.fJ(this)},
de(){var s=this.w,r=A.o(s)
r.i("eh<1>").a(this)
if((s.b&8)!==0)r.i("dC<1>").a(s.a).i1()
A.jU(s.e)},
df(){var s=this.w,r=A.o(s)
r.i("eh<1>").a(this)
if((s.b&8)!==0)r.i("dC<1>").a(s.a).hK()
A.jU(s.f)}}
A.dh.prototype={
fS(a){var s=this
A.o(s).i("aV<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e|=128
a.bO(s)}},
de(){},
df(){},
dd(){return null},
cQ(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.aV(A.o(r).i("aV<1>"))
q.l(0,a)
s=r.e
if((s&128)===0){s|=128
r.e=s
if(s<256)q.bO(r)}},
c7(a){var s,r=this,q=A.o(r).c
q.a(a)
s=r.e
r.e=s|64
r.d.hM(r.a,a,q)
r.e&=4294967231
r.cU((s&4)!==0)},
c8(){var s,r=this,q=new A.fV(r),p=r.e|=8
if((p&128)!==0){s=r.r
if(s.a===1)s.a=3}if((p&64)===0)r.r=null
p=r.f=r.dd()
r.e|=16
if(p!=null&&p!==$.k7())p.cB(q)
else q.$0()},
cU(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=p&4294967167
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p&=4294967291
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=p^64
if(r)q.de()
else q.df()
p=q.e&=4294967231}if((p&128)!==0&&p<256)q.r.bO(q)},
$ieh:1,
$ic_:1}
A.fV.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=r|74
s.d.hL(s.c)
s.e&=4294967231},
$S:0}
A.dD.prototype={
ec(a,b,c,d){var s=this.$ti
s.i("~(1)?").a(a)
t.g5.a(c)
return this.a.fV(s.i("~(1)?").a(a),d,c,b===!0)},
hx(a){return this.ec(a,null,null,null)}}
A.bG.prototype={
sb8(a){this.a=t.ev.a(a)},
gb8(){return this.a}}
A.bZ.prototype={
ef(a){this.$ti.i("c_<1>").a(a).c7(this.b)}}
A.ev.prototype={
ef(a){a.c8()},
gb8(){return null},
sb8(a){throw A.f(A.aF("No events after a done."))},
$ibG:1}
A.aV.prototype={
bO(a){var s,r=this
r.$ti.i("c_<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.pj(new A.hW(r,a))
r.a=1},
l(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sb8(b)
s.c=b}}}
A.hW.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.i("c_<1>").a(this.b)
r=p.b
q=r.gb8()
p.b=q
if(q==null)p.c=null
r.ef(s)},
$S:0}
A.eF.prototype={}
A.fP.prototype={
hL(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.by(o,a,t.H)
return q}catch(p){s=A.al(p)
r=A.bs(p)
o.aY(o,s,r)}},
hM(a,b,c){var s,r,q,p,o=this
c.i("~(0)").a(a)
c.a(b)
try{q=o.bx(o,a,b,t.H,c)
return q}catch(p){s=A.al(p)
r=A.bs(p)
o.aY(o,s,r)}},
h1(a,b){return new A.fQ(this,this.bu(this,b.i("0()").a(a),b),b)},
h(a,b){var s
while(!1){s=null.gi0(null).h(0,b)
return s}return null},
aY(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.oD(b,c)
return}r=s.gcC()
q=r.ghX()
p=$.F
try{$.F=q
s.hm(r,r.gc2(),a,b,c)
$.F=p}catch(m){o=A.al(m)
n=A.bs(m)
$.F=p
l=b===o?c:n
q.aY(r,o,l)}},
by(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.F
if(r===a)return b.$0()
s=r
$.F=a
try{r=b.$0()
return r}finally{$.F=s}q=null.gcC()
return null.hZ(q,q.gc2(),a,b)},
bx(a,b,c,d,e){var s,r,q
d.i("@<0>").T(e).i("1(2)").a(b)
e.a(c)
r=$.F
if(r===a)return b.$1(c)
s=r
$.F=a
try{r=b.$1(c)
return r}finally{$.F=s}q=null.gcC()
return null.hm(q,q.gc2(),a,b,c)},
fQ(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").T(f).T(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.F
if(r===a)return b.$2(c,d)
s=r
$.F=a
try{r=b.$2(c,d)
return r}finally{$.F=s}q=null.gcC()
return null.i_(q,q.gc2(),a,b,c,d)},
bu(a,b,c){c.i("0()").a(b)
return b},
bv(a,b,c,d){c.i("@<0>").T(d).i("1(2)").a(b)
return b},
c5(a,b,c,d,e){c.i("@<0>").T(d).T(e).i("1(2,3)").a(b)
return b},
f7(a,b,c){return null},
b1(a,b){A.jT(a,t.O.a(b))
return}}
A.fQ.prototype={
$0(){var s=this.a
return s.by(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.is.prototype={
$0(){A.mz(this.a,this.b)},
$S:0}
A.bl.prototype={
gG(a){var s=this,r=new A.bm(s,s.r,A.o(s).i("bm<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gL(a){return this.a===0},
b3(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.R.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.R.a(r[b])!=null}else return this.f_(b)},
f_(a){var s=this.d
if(s==null)return!1
return this.bs(s[this.bm(a)],a)>=0},
l(a,b){var s,r,q=this
A.o(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cP(s==null?q.b=A.jH():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cP(r==null?q.c=A.jH():r,b)}else return q.eQ(b)},
eQ(a){var s,r,q,p=this
A.o(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.jH()
r=p.bm(a)
q=s[r]
if(q==null)s[r]=[p.c1(a)]
else{if(p.bs(q,a)>=0)return!1
q.push(p.c1(a))}return!0},
B(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.dk(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.dk(s.c,b)
else return s.fL(b)},
fL(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.bm(a)
r=n[s]
q=o.bs(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.dG(p)
return!0},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.c_()}},
cP(a,b){A.o(this).c.a(b)
if(t.R.a(a[b])!=null)return!1
a[b]=this.c1(b)
return!0},
dk(a,b){var s
if(a==null)return!1
s=t.R.a(a[b])
if(s==null)return!1
this.dG(s)
delete a[b]
return!0},
c_(){this.r=this.r+1&1073741823},
c1(a){var s,r=this,q=new A.eD(A.o(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.c_()
return q},
dG(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.c_()},
bm(a){return J.aw(a)&1073741823},
bs(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1}}
A.c1.prototype={
bm(a){return A.iS(a)&1073741823},
bs(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.eD.prototype={}
A.bm.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.aR(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iaa:1}
A.L.prototype={
gG(a){return new A.bT(a,this.gm(a),A.cb(a).i("bT<L.E>"))},
aH(a,b){return this.h(a,b)},
gL(a){return this.gm(a)===0},
gaK(a){return!this.gL(a)},
ga7(a){if(this.gm(a)===0)throw A.f(A.aJ())
return this.h(a,0)},
gar(a){if(this.gm(a)===0)throw A.f(A.aJ())
return this.h(a,this.gm(a)-1)},
gad(a){if(this.gm(a)===0)throw A.f(A.aJ())
if(this.gm(a)>1)throw A.f(A.jl())
return this.h(a,0)},
ak(a,b){var s,r
A.cb(a).i("t(L.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gm(a))throw A.f(A.aR(a))}return!1},
am(a,b,c,d){var s,r,q=A.cb(a)
q.i("L.E?").a(d)
s=d==null?q.i("L.E").a(d):d
A.bB(b,c,this.gm(a))
for(r=b;r<c;++r)this.p(a,r,s)},
u(a){return A.jm(a,"[","]")}}
A.x.prototype={
aJ(a,b){var s,r,q,p=A.o(this)
p.i("~(x.K,x.V)").a(b)
for(s=this.gaf(),s=s.gG(s),p=p.i("x.V");s.v();){r=s.gC()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
ae(a,b){A.o(this).i("aj<x.K,x.V>").a(b).aJ(0,new A.ff(this))},
ge1(){return this.gaf().ed(0,new A.fg(this),A.o(this).i("aK<x.K,x.V>"))},
ba(a,b){var s,r,q,p,o,n=this,m=A.o(n)
m.i("t(x.K,x.V)").a(b)
s=A.h([],m.i("w<x.K>"))
for(r=n.gaf(),r=r.gG(r),m=m.i("x.V");r.v();){q=r.gC()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.l(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.a4)(s),++o)n.B(0,s[o])},
gm(a){var s=this.gaf()
return s.gm(s)},
gL(a){var s=this.gaf()
return s.gL(s)},
gaK(a){var s=this.gaf()
return!s.gL(s)},
u(a){return A.kw(this)},
$iaj:1}
A.ff.prototype={
$2(a,b){var s=this.a,r=A.o(s)
s.p(0,r.i("x.K").a(a),r.i("x.V").a(b))},
$S(){return A.o(this.a).i("~(x.K,x.V)")}}
A.fg.prototype={
$1(a){var s=this.a,r=A.o(s)
r.i("x.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("x.V").a(s)
return new A.aK(a,s,r.i("aK<x.K,x.V>"))},
$S(){return A.o(this.a).i("aK<x.K,x.V>(x.K)")}}
A.fh.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.y(a)
r.a=(r.a+=s)+": "
s=A.y(b)
r.a+=s},
$S:43}
A.bf.prototype={
gL(a){return this.gm(this)===0},
ae(a,b){var s
A.o(this).i("m<1>").a(b)
for(s=b.gG(b);s.v();)this.l(0,s.gC())},
u(a){return A.jm(this,"{","}")},
$ir:1,
$im:1,
$ib3:1}
A.dy.prototype={}
A.eB.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.fE(b):s}},
gm(a){return this.b==null?this.c.a:this.aO().length},
gL(a){return this.gm(0)===0},
gaK(a){return this.gm(0)>0},
gaf(){if(this.b==null){var s=this.c
return new A.X(s,A.o(s).i("X<1>"))}return new A.eC(this)},
p(a,b,c){var s,r,q=this
A.C(b)
if(q.b==null)q.c.p(0,b,c)
else if(q.aG(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.dH().p(0,b,c)},
ae(a,b){t.P.a(b).aJ(0,new A.hO(this))},
aG(a){if(this.b==null)return this.c.aG(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
B(a,b){if(this.b!=null&&!this.aG(b))return null
return this.dH().B(0,b)},
j(a){var s,r=this
if(r.b==null)r.c.j(0)
else{if(r.c!=null)B.a.j(r.aO())
r.a=r.b=null
s=t.z
r.c=A.a_(s,s)}},
aJ(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.aJ(0,b)
s=o.aO()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.ij(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.f(A.aR(o))}},
aO(){var s=t.bF.a(this.c)
if(s==null)s=this.c=A.h(Object.keys(this.a),t.s)
return s},
dH(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a_(t.N,t.z)
r=n.aO()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.p(0,o,n.h(0,o))}if(p===0)B.a.l(r,"")
else B.a.j(r)
n.a=n.b=null
return n.c=s},
fE(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.ij(this.a[a])
return this.b[a]=s}}
A.hO.prototype={
$2(a,b){this.a.p(0,A.C(a),b)},
$S:66}
A.eC.prototype={
gm(a){return this.a.gm(0)},
aH(a,b){var s=this.a
if(s.b==null)s=s.gaf().aH(0,b)
else{s=s.aO()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gG(a){var s=this.a
if(s.b==null){s=s.gaf()
s=s.gG(s)}else{s=s.aO()
s=new J.bO(s,s.length,A.a3(s).i("bO<1>"))}return s}}
A.i9.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:10}
A.i8.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:10}
A.dQ.prototype={}
A.dS.prototype={}
A.e1.prototype={
dZ(a,b){var s=A.ox(a,this.ghc().a)
return s},
ghc(){return B.a7}}
A.f8.prototype={}
A.eJ.prototype={
cW(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bB(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.nK(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.nJ(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.bV(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.nL(o)
l.b=0
throw A.f(A.H(m,a,p+l.c))}return n},
bV(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.b.O(b+c,2)
r=q.bV(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.bV(a,s,c,d)}return q.h6(a,b,c,d)},
h6(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.cn(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.d6(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.d6(h)
e.a+=p
break
case 65:p=A.d6(h)
e.a+=p;--d
break
default:p=A.d6(h)
e.a=(e.a+=p)+p
break}else{k.b=g
k.c=d-1
return""}g=0}if(d===a0)break A
o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]}o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]
if(s<128){for(;;){if(!(o<a0)){n=a0
break}m=o+1
if(!(o>=0&&o<c))return A.a(a,o)
s=a[o]
if(s>=128){n=m-1
o=m
break}o=m}if(n-d<20)for(l=d;l<n;++l){if(!(l<c))return A.a(a,l)
p=A.d6(a[l])
e.a+=p}else{p=A.ei(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.d6(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.hc.prototype={
u(a){return this.f6()}}
A.R.prototype={
gaW(){return A.mW(this)}}
A.cJ.prototype={
u(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.eY(s)
return"Assertion failed"}}
A.bh.prototype={}
A.b1.prototype={
gbY(){return"Invalid argument"+(!this.a?"(s)":"")},
gbX(){return""},
u(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.y(p),n=s.gbY()+q+o
if(!s.a)return n
return n+s.gbX()+": "+A.eY(s.gcp())},
gcp(){return this.b}}
A.be.prototype={
gcp(){return A.l7(this.b)},
gbY(){return"RangeError"},
gbX(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.y(q):""
else if(q==null)s=": Not greater than or equal to "+A.y(r)
else if(q>r)s=": Not in inclusive range "+A.y(r)+".."+A.y(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.y(r)
return s}}
A.dU.prototype={
gcp(){return A.j(this.b)},
gbY(){return"RangeError"},
gbX(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibe:1,
gm(a){return this.f}}
A.dd.prototype={
u(a){return"Unsupported operation: "+this.a}}
A.em.prototype={
u(a){return"UnimplementedError: "+this.a}}
A.bC.prototype={
u(a){return"Bad state: "+this.a}}
A.dR.prototype={
u(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.eY(s)+"."}}
A.e9.prototype={
u(a){return"Out of Memory"},
gaW(){return null},
$iR:1}
A.d9.prototype={
u(a){return"Stack Overflow"},
gaW(){return null},
$iR:1}
A.hd.prototype={
u(a){return"Exception: "+this.a}}
A.a1.prototype={
u(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.p.bQ(e,0,75)+"..."
return g+"\n"+e}for(r=e.length,q=1,p=0,o=!1,n=0;n<f;++n){if(!(n<r))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10){if(p!==n||!o)++q
p=n+1
o=!1}else if(m===13){++q
p=n+1
o=!0}}g=q>1?g+(" (at line "+q+", character "+(f-p+1)+")\n"):g+(" (at character "+(f+1)+")\n")
for(n=f;n<r;++n){if(!(n>=0))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10||m===13){r=n
break}}l=""
if(r-p>78){k="..."
if(f-p<75){j=p+75
i=p}else{if(r-f<75){i=r-75
j=r
k=""}else{i=f-36
j=f+36}l="..."}}else{j=r
i=p
k=""}return g+l+B.p.bQ(e,i,j)+k+"\n"+B.p.a8(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.y(f)+")"):g}}
A.m.prototype={
ed(a,b,c){var s=A.o(this)
return A.mQ(this,s.T(c).i("1(m.E)").a(b),s.i("m.E"),c)},
ak(a,b){var s
A.o(this).i("t(m.E)").a(b)
for(s=this.gG(this);s.v();)if(b.$1(s.gC()))return!0
return!1},
gm(a){var s,r=this.gG(this)
for(s=0;r.v();)++s
return s},
gL(a){return!this.gG(this).v()},
gaK(a){return!this.gL(this)},
ga7(a){var s=this.gG(this)
if(!s.v())throw A.f(A.aJ())
return s.gC()},
gar(a){var s,r=this.gG(this)
if(!r.v())throw A.f(A.aJ())
do s=r.gC()
while(r.v())
return s},
gad(a){var s,r=this.gG(this)
if(!r.v())throw A.f(A.aJ())
s=r.gC()
if(r.v())throw A.f(A.jl())
return s},
aH(a,b){var s,r
A.jy(b,"index")
s=this.gG(this)
for(r=b;s.v();){if(r===0)return s.gC();--r}throw A.f(A.kq(b,b-r,this,"index"))},
u(a){return A.mD(this,"(",")")}}
A.aK.prototype={
u(a){return"MapEntry("+A.y(this.a)+": "+A.y(this.b)+")"}}
A.a2.prototype={
gX(a){return A.e.prototype.gX.call(this,0)},
u(a){return"null"}}
A.e.prototype={$ie:1,
F(a,b){return this===b},
gX(a){return A.d5(this)},
u(a){return"Instance of '"+A.eb(this)+"'"},
gY(a){return A.iI(this)},
toString(){return this.u(this)}}
A.eG.prototype={
u(a){return""},
$iaE:1}
A.fB.prototype={
gcn(){var s,r=this.b
if(r==null)r=$.jx.$0()
s=r-this.a
if($.k9()===1e6)return s
return s*1000}}
A.cn.prototype={
gm(a){return this.a.length},
u(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.fn.prototype={
u(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.f2.prototype={
$2(a,b){var s=t.g
this.a.cz(new A.f0(s.a(a)),new A.f1(s.a(b)),t.X)},
$S:76}
A.f0.prototype={
$1(a){var s=this.a
s.call(s,a)
return a},
$S:85}
A.f1.prototype={
$2(a,b){var s=A.o0(A.aY(a),t.l.a(b)),r=this.a
r.call(r,s)
return s},
$S:19}
A.iT.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.i("1/?").a(this.b.i("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.z(A.aF("Future already completed"))
s.bT(r.i("1/").a(a))
return null},
$S:6}
A.iU.prototype={
$1(a){if(a==null)return this.a.dX(new A.fn(a===undefined))
return this.a.dX(a)},
$S:6}
A.f3.prototype={
h5(a,b,c,d){var s
t.L.a(a)
s=A.jv(32768)
this.ha(A.ji(a,B.o,null,null),s,b,!0,!0)
return s.bc()},
ha(a,b,c,d,e){return A.oW(b,c,new A.f4(a,!0,!0))}}
A.f4.prototype={
$1(a){return B.P.h9(this.a,a,this.c,this.b)},
$S:20}
A.hF.prototype={
hb(a,b,c,d,e){var s,r,q=d==null?e:d,p=a.a
a.a=B.o
s=e||q
try{r=A.lE("gzip",e,q,new A.hH(this,a,b,e,!1,s))
return r}finally{a.sdR(p)}},
h9(a,b,c,d){return this.hb(a,b,!1,c,d)},
f1(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=0
for(;;){s=a.c
r=a.d
r===$&&A.Q()
if(!(s<r))break
r={}
if(!this.fI(a,e)){if(j!==0)return!1
a.c=s
return B.Q.h8(a,b,!1,c)}q=b.gm(b)
s=r.a=0
if(c){p=new A.ef(new A.eo(b),new Uint8Array(65536),B.o)
p.shT(new A.hG(r))}else p=null
o=p==null
n=o?b:p
m=new A.dV(a,n,!0)
m.d6()
if(!o)p.bp()
if(!m.f)return!1
o=a.b
if((o==null?s:o.length-a.c)<8)return!1
l=a.b9()
k=a.b9()
b.e5()
if(B.b.S(b.gm(b)-q,4294967296)!==k)return!1
if(c&&r.a!==l)throw A.f(A.jb("Invalid gzip checksum"));++j}return j!==0},
fI(a,b){var s,r,q,p,o,n,m,l,k,j,i
if(a.gm(0)<10)return!1
s=a.c
if(a.bI()!==35615)return!1
if(a.ao()!==8)return!1
r=a.ao()
if(b&&(r&224)!==0)return!1
a.b9()
a.ao()
a.ao()
if((r&4)!==0){if(a.gm(0)<2)return!1
q=a.bI()
if(a.gm(0)<q)return!1
a.eg(q)}if((r&8)!==0)if(!this.dt(a))return!1
if((r&16)!==0)if(!this.dt(a))return!1
if((r&2)!==0){if(a.gm(0)<2)return!1
if(b){p=a.bI()
o=a.bP(a.c-s-2,s)
n=0
for(;;){m=o.c
l=o.d
l===$&&A.Q()
if(!(m<l))break
l=o.b
k=l==null
if((k?0:l.length-m)<8192)j=k?0:l.length-m
else j=8192
i=o.bP(j,m)
m=o.c
l=i.b
o.c=m+(l==null?0:l.length-i.c)
n=A.lC(i.hN(),n)}if((n&65535)!==p)throw A.f(A.jb("Invalid gzip header checksum"))}else a.bI()}return!0},
dt(a){var s,r
for(;;){s=a.c
r=a.d
r===$&&A.Q()
if(!(s<r))break
r=a.b
r.toString
a.c=s+1
if(!(s>=0&&s<r.length))return A.a(r,s)
if(r[s]===0)return!0}return!1}}
A.hH.prototype={
$0(){var s=this
return s.a.f1(s.b,s.c,s.d,s.e,s.f)},
$S:11}
A.hG.prototype={
$1(a){var s=this.a
return s.a=A.lC(a,s.a)},
$S:22}
A.f5.prototype={
eC(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.f(B.S)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.f(B.a3)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.f(B.a1)
j=B.b.ai(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.fO.prototype={}
A.ib.prototype={
h8(a,b,c,d){var s,r=d,q=a.a
a.a=B.t
try{s=A.lE("zlib",d,r,new A.ic(this,a,b,d,!1))
return s}finally{a.sdR(q)}},
eF(a,b,c,d){var s,r,q,p,o,n,m,l=a.c,k=a.d
k===$&&A.Q()
if(l>=k)return!1
A:{k=a.b
if((k==null?0:k.length-l)<2)return!1
k.toString
s=a.c=l+1
r=k.length
if(!(l>=0&&l<r))return A.a(k,l)
q=k[l]
a.c=s+1
if(!(s>=0&&s<r))return A.a(k,s)
p=k[s]
if((q&15)!==8)return!1
if(q>>>4>7)return!1
if(B.b.S(q*256+p,31)!==0)return!1
if((p>>>5&1)!==0){a.b9()
return!1}l=new A.bW(new Uint8Array(32768),B.o)
o=new A.dV(a,l,!0)
o.d6()
n=o.c.bc()
if(!o.f){b.ac(n)
return!1}l=a.b
if((l==null?0:l.length-a.c)<4){b.ac(n)
return!1}m=a.b9()
if(c)if(m!==A.p0(n)){b.ac(n)
throw A.f(A.jb("Invalid zlib checksum"))}break A}if(n!=null)b.ac(n)
return!0}}
A.ic.prototype={
$0(){var s=this
return s.a.eF(s.b,s.c,s.d,s.e)},
$S:11}
A.eo.prototype={
l(a,b){t.L.a(b)
this.a.ac(b)
this.b=this.b+b.length},
$ifA:1}
A.dV.prototype={
gaj(){var s=this.a
if(s==null)return s
s.d===$&&A.Q()
return s},
d6(){var s,r,q,p=this
p.w=p.r=0
if(p.gaj()==null)return
s=p.c
if(!(s instanceof A.bW)){p.d=s
p.c=A.jv(32768)}try{for(;;){r=p.gaj()
q=r.c
r=r.d
r===$&&A.Q()
if(!(q<r))break
if(!p.fs())return
p.d7(32768)}}finally{p.d7(0)
p.c=s
p.d=null}},
d7(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.bl.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bc()
o.ac(A.b4(q,0,r))
p=A.jv(2097152)
p.ac(A.b4(q,r,null))
this.c=p},
fs(){var s,r,q,p=this,o=p.gaj()
if(o!=null){s=o.c
r=o.d
r===$&&A.Q()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.a9(3)
s=(q&1)===0
switch(B.b.I(q,1)){case 0:if(p.fC()===-1)return!1
break
case 1:if(p.cX($.lN(),$.lM())===-1)return!1
break
case 2:if(p.ft()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
a9(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.w,s<a){s=o.gaj()
r=s.c
s=s.d
s===$&&A.Q()
if(r>=s)return-1
s=o.gaj()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.r
r=o.w
o.r=(s|B.b.ai(q,r))>>>0
o.w=r+8}r=o.r
p=B.b.dr(1,a)
o.r=B.b.c9(r,a)
o.w=s-a
return(r&p-1)>>>0},
c4(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.Q()
s=a.b
while(m.w<s){r=m.gaj()
q=r.c
r=r.d
r===$&&A.Q()
if(q>=r)break
r=m.gaj()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.r
q=m.w
m.r=(r|B.b.ai(p,q))>>>0
m.w=q+8}r=m.r
q=(r&B.b.ai(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.w)return-1
m.r=B.b.c9(r,n)
m.w-=n
return o&65535},
fC(){var s,r,q=this
q.w=q.r=0
s=q.a9(16)
if(s!==(q.a9(16)^65535)>>>0)return-1
if(s>q.gaj().gm(0))return-1
r=q.gaj().eg(s)
q.c.bL(r)
return 0},
ft(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a9(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.a9(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.a9(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.a9(3)
if(o===-1)return-1
n=B.aa[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.dA(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.cd(B.d.gal(l),0,f)
j=J.cd(B.d.gal(l),f,s)
if(g.fj(n,m,l)===-1)return-1
i=g.dz(k)
n=i==null
h=n?null:g.dz(j)
if(n||h==null)return-1
return g.cX(i,h)},
dA(a,b){var s,r
t.L.a(a)
try{s=A.jh(a,b)
return s}catch(r){if(A.al(r) instanceof A.a1)throw r
else throw r}},
dz(a){return this.dA(a,!1)},
cX(a,b){var s,r,q,p,o,n,m,l,k,j=this
for(;;){s=j.c4(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){j.c.bK(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.D,r)
q=j.a9(B.D[r])
if(q<0)return-1
if(!(r<29))return A.a(B.C,r)
p=B.C[r]
o=j.c4(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.A,o)
n=j.a9(B.A[o])
if(n<0)return-1
m=B.ac[o]+n
if(m>=1){l=j.c
l=m>l.gm(l)}else l=!0
if(l)return-1
j.c.bJ(m,p+q)}while(p=j.w,p>=8){j.w=p-8
p=j.gaj()
l=p.c
if(1>=l)p.c=0
else{k=p.d
k===$&&A.Q()
if(1<=l-k)p.c=k
else p.c=l-1}}return 0},
fj(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.c4(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.a9(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.d(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.a9(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.d(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.a9(7)
if(o===-1)return-1
o+=11
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.d(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
default:if(q<0||q>15)return-1
l=r+1
c.$flags&2&&A.d(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=q
r=l
s=q
break}}return 0}}
A.e2.prototype={
bh(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.f(A.jd("The decoded data is larger than the "+s+" bytes allowed"))}},
gm(a){return this.b.b},
e5(){return null},
bK(a){this.bh(1)
this.b.bK(a)},
aU(a,b){t.L.a(a)
this.bh(a.length)
this.b.aU(a,b)},
ac(a){return this.aU(a,null)},
bL(a){this.bh(a.gm(0))
this.b.bL(a)},
bJ(a,b){this.bh(b)
this.b.bJ(a,b)},
aw(a,b){return this.b.aw(a,b)},
bf(a){return this.aw(a,null)}}
A.cf.prototype={}
A.cI.prototype={}
A.dM.prototype={}
A.cK.prototype={
f6(){return"ByteOrder."+this.b}}
A.ef.prototype={
gm(a){return this.c},
aU(a,b){var s
t.L.a(a)
s=A.b4(a,0,a.length)
this.bW(s)},
ac(a){return this.aU(a,null)},
bK(a){var s,r,q,p=this
if(p.r!=null)p.bW(new Uint8Array(A.ae(A.h([a],t.t))))
else{++p.c
s=p.e
r=p.f
q=r+1
p.f=q
s.$flags&2&&A.d(s)
if(!(r>=0&&r<65536))return A.a(s,r)
s[r]=a
if(q===65536)p.bp()}},
bL(a){var s,r,q,p=a.c,o=new Uint8Array(65536)
try{for(;;){r=a.c
q=a.d
q===$&&A.Q()
if(!(r<q))break
s=a.hH(o,0,J.aI(o))
r=s
if(typeof r!=="number")return r.hV()
if(r<=0)break
this.bW(A.b4(o,0,s))}}finally{a.c=A.j(p)}},
bW(a){var s,r,q,p,o,n,m=this,l=a.length
if(l===0)return
m.c+=l
s=m.r
if(s!=null)s.$1(a)
if(l>=65536){m.bp()
for(s=m.b,r=0;r<l;r=q){q=r+65536
s.l(0,new Uint8Array(A.ae(A.b4(a,r,q<l?q:l))))}return}for(s=m.e,r=0;r<l;){p=m.f
o=65536-p
n=l-r
if(o>n)o=n
B.d.N(s,p,p+o,a,r)
r+=o
if((m.f+=o)===65536)m.bp()}},
bp(){var s=this,r=s.f
if(r===0)return
s.b.l(0,new Uint8Array(A.ae(A.b4(s.e,0,r))))
s.f=0},
aw(a,b){return A.z(A.bX("a streamed result cannot be read back"))},
bf(a){return this.aw(a,null)},
shT(a){this.r=t.cy.a(a)}}
A.ha.prototype={}
A.dW.prototype={
gm(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s,r
A.j(b)
s=this.b
r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bP(a,b){var s,r=this,q=r.b
if(q==null)return A.ji(A.h([],t.t),B.o,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.Q()
a=s-b}return A.ji(q,r.a,a,b)},
ao(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
hH(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.d.N(a,b,b+q,p,r)
this.c+=q
return q},
hN(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gm(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.f(A.ar(q,0,r,"position",null))
return J.cd(B.d.gal(n),o.b.byteOffset+o.c,s)}}
A.dX.prototype={
bI(){var s=this.ao(),r=this.ao()
if(this.a===B.t)return(s<<8|r)>>>0
return(r<<8|s)>>>0},
b9(){var s=this,r=s.ao(),q=s.ao(),p=s.ao(),o=s.ao()
if(s.a===B.t)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
eg(a){var s=this,r=s.bP(a,s.c)
s.c=s.c+r.gm(0)
return r},
sdR(a){this.a=t.fA.a(a)}}
A.bW.prototype={
e5(){},
bc(){return J.cd(B.d.gal(this.c),this.c.byteOffset,this.b)},
bK(a){var s,r,q=this
if(q.b===q.c.length)q.fa()
s=q.c
r=q.b++
s.$flags&2&&A.d(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
aU(a,b){var s,r,q,p,o=this
t.L.a(a)
b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.br(r-p)
B.d.A(q,s,r,a)
o.b+=b},
ac(a){return this.aU(a,null)},
bL(a){var s,r,q,p,o,n,m=this
for(;;){s=m.b
r=a.b
q=r==null
p=q?0:r.length-a.c
o=m.c
n=o.length
if(!(s+p>n))break
m.br(s+(q?0:r.length-a.c)-n)}if(!q)B.d.N(o,s,s+a.gm(0),r,a.c)
m.b=m.b+a.gm(0)},
bJ(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.br(r-p)
o=s-a
if(a>=b)B.d.N(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.d(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
aw(a,b){var s=this
if(a<0)a=s.b+a
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.cd(B.d.gal(s.c),s.c.byteOffset+a,b-a)},
bf(a){return this.aw(a,null)},
br(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.d.A(s,0,q,r)
this.c=s},
fa(){return this.br(null)},
gm(a){return this.b}}
A.bA.prototype={
bJ(a,b){var s,r=this
for(s=-a;b>a;){r.ac(r.bf(s))
b-=a}if(b===a)r.ac(r.bf(s))
else r.ac(r.aw(s,b-a))},
bc(){return this.aw(0,this.gm(this))}}
A.eE.prototype={}
A.eW.prototype={
e7(a,b){var s,r,q
if(b<=0)return!1
s=this.z.h(0,a)
if(s!=null&&s.a>=b)return!0
r=this.cx.h(0,a)
if(r!=null)if(!(r.w&&b===1&&r.y>=1))q=r.x&&r.f===b&&r.y>=b
else q=!0
else q=!1
return q},
es(a){var s=a==null||a.length===0?null:a
if(s==this.a)return
this.cl()
this.a=s},
cH(){this.dy=0
if(this.dx.length>65536)this.dx=new Uint8Array(65536)},
el(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=this
k.CW=k.ch=0
s=g*d*4
if(c<0||c>=f||a.length<s)return!1
r=new A.N(b,c)
q=k.y
p=q.B(0,r)
if(p!=null){++k.ay
q.p(0,r,p)
q=p.a
o=q.length
n=p.b
if(k.f2(q,0,o,n,a,s)){if(k.w){m=p.d
if(m===0&&p.e===0){l=A.mo(p.c,q,0,o,n)
q=p.d=l.a
p.e=l.b}else q=m
k.ch=q
k.CW=p.e}return!0}k.b0(r)}return!1},
cK(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m,l,k,j,i=this,h=a0*c*4
if(b<0||b>=g||f.length<h)return new A.cA([0,0,0,0,0])
s=h+B.b.O(h,255)+16
r=e.hh(s)
if(h>0)$.j5()
q=A.mO(f,h,r,e.a,h)
p=q<0||q>=h
if(p){o=h
n=f}else{o=q
n=r}if(i.w){m=A.mm(n,o,p)
l=m.a
k=m.b
j=m.c}else{l=A.ki(n,0,o)
k=0
j=0}i.ch=k
i.CW=j
i.fG(n,l,k,j,p,o,new A.N(a,b),0,g)
e.hI(s)
return new A.cA([o,l,0,k,j])},
hd(a){var s,r=this.cx.B(0,a)
if(r!=null)try{r.c.ck()}catch(s){}return!1},
hj(a){var s,r,q,p,o=this
o.at.B(0,a)
o.as.B(0,a)
o.Q.B(0,a)
s=o.z.B(0,a)
if(s==null)return
for(r=s.gG(s),q=o.y;r.v();){p=q.B(0,new A.N(a,r.gC()))
if(p!=null)o.ax=o.ax-p.a.length}},
cl(){var s,r,q,p
for(r=this.cx,q=new A.aC(r,r.r,r.e,A.o(r).i("aC<2>"));q.v();){s=q.d
try{s.c.ck()}catch(p){}}r.j(0)},
dU(){var s=this
s.y.j(0)
s.z.j(0)
s.Q.j(0)
s.as.j(0)
s.at.j(0)
s.ax=0
s.cH()},
f3(a,b,c,d,e,f,g){var s
$.j5()
if(g!=null&&A.ki(a,b,c)!==g)return!1
if(d){if(c!==f)return!1
B.d.N(e,0,f,a,b)
return!0}try{A.mP(a,b,c,e,f)
return!0}catch(s){if(A.al(s) instanceof A.a1)return!1
else throw s}},
f2(a,b,c,d,e,f){return this.f3(a,b,c,d,e,f,null)},
fG(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k=this,j=k.b
if(j<=0||f>j)return
s=g.a
if(i>0)k.as.p(0,s,i)
k.b0(g)
j=k.z
r=j.h(0,s)
q=r==null?null:r.a
if(q==null)q=0
p=k.Q
o=p.h(0,s)
if(o==null)o=0
k.cf(s,q+1,o+f)
if(k.at.b3(0,s)){k.f8(f)
if(k.ax+f>k.b)return}else k.d8(f,s)
n=new Uint8Array(f)
B.d.N(n,0,f,a,h);++k.ay
k.y.p(0,g,new A.eE(n,e,b,c,d))
m=j.h(0,s)
if(m==null){m=A.jq(t.S)
j.p(0,s,m)}m.l(0,g.b)
k.ax+=f
j=p.h(0,s)
l=(j==null?0:j)+f
p.p(0,s,l)
k.cf(s,m.a,l)},
cf(a,b,c){var s,r,q=this,p=q.as.h(0,a)
if(p==null)p=0
if(p>0&&b>=1&&b<p){s=B.b.a1(c*p,b)
r=q.b
if(s>(b===1?B.b.O(r*5,4):r)){q.at.l(0,a)
return}}q.at.B(0,a)},
f8(a){var s,r,q,p,o,n=this,m=n.z,l=n.at,k=A.o(l),j=k.i("bm<1>")
k=k.c
for(;;){if(!(n.ax+a>n.b&&l.a!==0))break
r=new A.bm(l,l.r,j)
r.c=l.e
for(;;){if(!r.v()){s=null
break}q=r.d
s=q==null?k.a(q):q
p=m.h(0,s)
if(p!=null&&p.a!==0)break}if(s==null){l.j(0)
break}r=m.h(0,s)
o=r.e
if(o==null)A.z(A.aF("No elements"))
n.b0(new A.N(s,A.o(r).c.a(o.a)))}},
d8(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.y,r=A.o(s).i("X<1>"),q=e.at,p=A.o(q),o=p.i("bm<1>"),n=e.z,p=p.c;e.ax+a>e.b;){m=!1
if(q.a!==0){for(l=new A.bm(q,q.r,o),l.c=q.e,k=null;l.v();){j=l.d
i=j==null?p.a(j):j
h=n.h(0,i)
if(h==null||h.a===0)continue
if(i!==b){k=i
break}if(k==null)k=i}if(k!=null){h=n.h(0,k)
m=h!=null&&h.a!==0
if(m){g=h.e
if(g==null)A.z(A.aF("No elements"))
e.b0(new A.N(k,A.o(h).c.a(g.a)))}else q.B(0,k)}}if(m)continue
if(s.a===0)break
f=new A.X(s,r).gG(0)
if(!f.v())A.z(A.aJ())
e.b0(f.gC())}},
fo(a){return this.d8(a,null)},
b0(a){var s,r,q,p,o,n,m=this,l=m.y.B(0,a)
if(l==null)return
s=a.a
r=m.ax
q=l.a.length
m.ax=r-q
r=m.Q
p=r.h(0,s)
o=(p==null?0:p)-q
q=m.z
n=q.h(0,s)
if(n!=null){n.B(0,a.b)
if(n.a===0){q.B(0,s)
r.B(0,s)
m.at.B(0,s)}else{r.p(0,s,o>0?o:0)
q=n.a
r=r.h(0,s)
r.toString
m.cf(s,q,r)}}else{r.B(0,s)
m.at.B(0,s)}},
shB(a){this.d=A.j(a)},
sh3(a){this.w=A.aQ(a)}}
A.fe.prototype={
hh(a){var s=this.b,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.c=0
return this.b=new Uint8Array(r)},
hI(a){var s=this,r=s.b
if(r.length<=524288){s.c=0
return}if(a<=131072){if(++s.c>=16){s.b=new Uint8Array(131072)
s.c=0}}else s.c=0}}
A.aD.prototype={
gL(a){var s=this
return s.a>=s.c||s.b>=s.d},
hq(a){var s=this
return new A.aD(s.a-a,s.b-a,s.c+a,s.d+a)},
bH(a){var s=this
return new A.aD(Math.max(s.a,a.a),Math.max(s.b,a.b),Math.min(s.c,a.c),Math.min(s.d,a.d))}}
A.bd.prototype={
bg(a){var s=$.k!=null
if(s)this.b=A.aX(a*4)
else this.c=new Int32Array(a)},
gt(){var s=this.b
if(s!=null)s=A.cY(t.a.a(A.u($.k.memory).buffer),s,this.a)
else{s=this.c
s.toString}return s},
ap(a,b){var s,r,q,p,o=this,n=o.b
if(n!=null){s=A.aX(a*4)
r=A.cY(t.a.a(A.u($.k.memory).buffer),s,a)
if(b>0)B.f.A(r,0,b,o.gt())
n=$.k
n.toString
q=o.b
q.toString
n.free(q)
o.b=s
o.a=a}else{p=new Int32Array(a)
if(b>0){n=o.c
n.toString
B.f.A(p,0,b,n)}o.c=p
o.a=a}},
Z(){var s=this.b
if(s!=null){$.k.free(s)
this.b=null}}}
A.b2.prototype={
gt(){var s=this.c
if(s!=null)s=A.jt(t.a.a(A.u($.k.memory).buffer),s,this.b)
else{s=this.d
s.toString}return s},
ev(a,b,c){var s,r,q,p,o=b+c
A.bB(b,o,this.b)
s=this.c
if(s!=null)return new A.b2(!1,c,s+b*4,null)
r=this.d
q=r.BYTES_PER_ELEMENT
p=(A.bB(b,o,B.b.a1(r.byteLength,q))-b)*q
if(B.b.S(p,4)!==0)A.z(A.ax("The number of bytes to view must be a multiple of 4",null))
return new A.b2(!1,c,null,J.md(B.m.gal(r),r.byteOffset+b*q,B.b.O(p,4)))},
ap(a,b){var s,r,q,p,o,n=this
if(!n.a)throw A.f(A.aF("Cannot resize a borrowed pixel buffer"))
s=n.c
if(s!=null){r=A.aX(a*4)
q=A.jt(t.a.a(A.u($.k.memory).buffer),r,a)
if(b>0)B.m.A(q,0,b,n.gt())
s=$.k
s.toString
p=n.c
p.toString
s.free(p)
n.c=r
n.b=a}else{o=new Uint32Array(a)
if(b>0){s=n.d
s.toString
B.m.A(o,0,b,s)}n.d=o
n.b=a}},
Z(){var s,r,q=this
if(q.a&&q.c!=null){s=$.k
s.toString
r=q.c
r.toString
s.free(r)
q.c=null}}}
A.fi.prototype={
dI(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this;++k.f
$.eQ=$.eQ+(e*16+f*8)
m=k.c
if(e>m){if(m>0){$.k.free(k.r)
$.k.free(k.w)
k.c=k.w=k.r=0}s=e*2
m=s
if(typeof m!=="number")return m.a8()
r=A.aX(m*8)
q=null
try{m=s
if(typeof m!=="number")return m.a8()
q=A.aX(m*8)}catch(l){$.k.free(r)
throw l}k.r=r
k.w=q
k.c=s}m=k.d
if(f>m){if(m>0){$.k.free(k.x)
$.k.free(k.y)
k.d=k.y=k.x=0}p=f*2
m=p
if(typeof m!=="number")return m.a8()
o=A.aX(m*4)
n=null
try{m=p
if(typeof m!=="number")return m.a8()
n=A.aX(m*4)}catch(l){$.k.free(o)
throw l}k.x=o
k.y=n
k.d=p}m=t.a
B.e.A(A.kx(m.a(A.u($.k.memory).buffer),k.r,k.c),0,e,a)
B.e.A(A.kx(m.a(A.u($.k.memory).buffer),k.w,k.c),0,e,b)
B.f.A(A.cY(m.a(A.u($.k.memory).buffer),k.x,k.d),0,f,c)
B.f.A(A.cY(m.a(A.u($.k.memory).buffer),k.y,k.d),0,f,d)},
hD(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dI(a,b,c,d,e,f)
r=new A.fl(p,f,h,i,j,k,g,l)
q=r.$0()
while(q===-1){l.ap(l.a*2,0)
q=r.$0()}return q},
hE(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,a0,a1){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null||m.c==null||a0<=0||a1===0)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dI(a,b,c,d,e,f)
r=new A.fk(p,f,h,i,j,k,g,l,m,n,o,a0,a1)
q=r.$0()
while(q===-1){l.ap(l.a*2,0)
q=r.$0()}return q},
hJ(){if($.fj!==this){this.Z()
return}var s=$.cV-1
$.cV=s
if(s>0)return
$.cV=0
$.fj=null
this.Z()},
Z(){var s=this,r=s.a
if(r!==0)$.k.fl_dense_free(r)
$.k.free(s.b)
if(s.c>0){$.k.free(s.r)
$.k.free(s.w)
s.w=s.r=s.c=0}if(s.d>0){$.k.free(s.x)
$.k.free(s.y)
s.y=s.x=s.d=0}}}
A.fl.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this
$.a6=$.a6+1
s=$.k
s.toString
r=j.a
q=r.r
p=r.w
o=r.x
n=r.y
m=j.r?1:0
l=j.w
k=l.b
k.toString
return A.c8(s,"fl_dense_raster",[r.a,q,p,o,n,j.b,j.c,j.d,j.e,j.f,m,k,B.b.O(l.a,2),r.b],t.S)},
$S:3}
A.fk.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h=this
$.a6=$.a6+1
s=$.k
s.toString
r=h.a
q=r.r
p=r.w
o=r.x
n=r.y
m=h.r?1:0
l=h.w
k=l.b
k.toString
l=B.b.O(l.a,2)
j=h.x
i=j.c
i.toString
return A.c8(s,"fl_dense_raster_solid",[r.a,q,p,o,n,h.b,h.c,h.d,h.e,h.f,m,k,l,r.b,i,j.b,h.y,h.z,h.Q,h.as],t.S)},
$S:3}
A.im.prototype={
$8(a,b,c,d,e,f,g,h){this.a.V(g,h,a,b,c,d,e,f,this.b)},
$S:23}
A.i0.prototype={
hk(a,b,c,d,e,f,g){var s,r=!0
if(g.gL(0)){s=a.f
if(s!==0)if(s<=1024){r=a.r
r=r===0||r>128}}if(r)return!1
r=this.f
if(r==null)r=this.f=new A.bw(new Float64Array(256))
r.aI(a.f*4)
g.e0(a.r*2)
for(;;)return!1}}
A.fq.prototype={
f5(a){var s,r,q=this,p=q.a,o=p.length
if(o>=a)return
for(s=o;s<a;)s*=2
r=new Float64Array(s)
B.e.A(r,0,o,p)
q.a=r
p=new Float64Array(s)
r=q.b
B.e.A(p,0,r.length,r)
q.b=p
p=new Float64Array(s)
r=q.c
B.e.A(p,0,r.length,r)
q.c=p
p=new Float64Array(s)
r=q.d
B.e.A(p,0,r.length,r)
q.d=p
p=new Float64Array(s)
r=q.e
B.e.A(p,0,r.length,r)
q.e=p
p=new Float64Array(s)
r=q.f
B.e.A(p,0,r.length,r)
q.f=p
p=new Float64Array(s)
r=q.r
B.e.A(p,0,r.length,r)
q.r=p
p=new Float64Array(s)
r=q.w
B.e.A(p,0,r.length,r)
q.w=p
p=new Int8Array(s)
r=q.x
B.af.A(p,0,r.length,r)
q.x=p
p=new Uint8Array(s)
r=q.y
B.d.A(p,0,r.length,r)
q.y=p},
M(a){var s,r,q,p,o=this
B.a.j(o.z)
B.a.j(o.Q)
B.a.j(o.at)
B.a.j(o.ax)
B.a.j(o.ay)
o.ch.j(0)
B.a.j(o.CW)
B.a.j(o.cx)
B.a.j(o.cy)
B.a.j(o.db)
B.a.j(o.dx)
B.a.j(o.dy)
B.a.j(o.fr)
B.a.j(o.fx)
B.a.j(o.fy)
B.a.j(o.go)
o.id.j(0)
B.a.j(o.k1)
B.a.j(o.k2)
B.a.j(o.k3)
B.a.j(o.ok)
B.a.j(o.p1)
B.a.j(o.p2)
B.a.j(o.p3)
B.a.j(o.p4)
B.a.j(o.R8)
B.a.j(o.RG)
B.a.j(o.rx)
B.a.j(o.ry)
s=!a
if(!s||o.a.length>2048){o.a=new Float64Array(256)
o.b=new Float64Array(256)
o.c=new Float64Array(256)
o.d=new Float64Array(256)
o.e=new Float64Array(256)
o.f=new Float64Array(256)
o.r=new Float64Array(256)
o.w=new Float64Array(256)
o.x=new Int8Array(256)
o.y=new Uint8Array(256)
B.a.j(o.as)}else for(r=o.as,q=r.length,p=0;p<r.length;r.length===q||(0,A.a4)(r),++p)B.a.j(r[p])
if(!s||o.k4.length>2048)B.a.j(o.k4)
else for(s=o.k4,r=s.length,p=0;p<s.length;s.length===r||(0,A.a4)(s),++p)B.a.j(s[p])}}
A.iu.prototype={
$2(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
for(s=this.a,r=this.b,q=r.z,p=r.as,o=t.n,n=0;n<b3.r;++n){m=b3.c
if(!(n<m.length))return A.a(m,n)
l=m[n]
m=b3.d
if(!(n<m.length))return A.a(m,n)
k=m[n]-l
if(k<3)continue
j=s.b
i=s.a
for(h=0,g=0;g<k;){f=l+g;++g
e=l+B.b.S(g,k)
m=b3.a
d=m.length
if(!(f>=0&&f<d))return A.a(m,f)
c=m[f]
b=b3.b
a=b.length
if(!(f<a))return A.a(b,f)
a0=b[f]
if(!(e>=0&&e<d))return A.a(m,e)
a1=m[e]
if(!(e<a))return A.a(b,e)
a2=b[e]
a3=a1-c
a4=a2-a0
if(a3*a3+a4*a4<=1e-14)continue
m=s.b
if(m>=8192)return!1
r.f5(m+1)
if(!(c<a1))a5=c===a1&&a0<a2
else a5=!0
m=s.b
d=r.a
b=r.b
a=r.c
a6=r.d
a7=r.x
a8=d.$flags|0
a9=b.$flags|0
b0=a.$flags|0
b1=a6.$flags|0
b2=a7.$flags|0
if(a5){a8&2&&A.d(d)
if(!(m<d.length))return A.a(d,m)
d[m]=c
a9&2&&A.d(b)
if(!(m<b.length))return A.a(b,m)
b[m]=a0
b0&2&&A.d(a)
if(!(m<a.length))return A.a(a,m)
a[m]=a1
b1&2&&A.d(a6)
if(!(m<a6.length))return A.a(a6,m)
a6[m]=a2
b2&2&&A.d(a7)
if(!(m<a7.length))return A.a(a7,m)
a7[m]=1}else{a8&2&&A.d(d)
if(!(m<d.length))return A.a(d,m)
d[m]=a1
a9&2&&A.d(b)
if(!(m<b.length))return A.a(b,m)
b[m]=a2
b0&2&&A.d(a)
if(!(m<a.length))return A.a(a,m)
a[m]=c
b1&2&&A.d(a6)
if(!(m<a6.length))return A.a(a6,m)
a6[m]=a0
b2&2&&A.d(a7)
if(!(m<a7.length))return A.a(a7,m)
a7[m]=-1}d=r.e
b=a0<a2?a0:a2
d.$flags&2&&A.d(d)
if(!(m<d.length))return A.a(d,m)
d[m]=b
b=r.f
d=a0>a2?a0:a2
b.$flags&2&&A.d(b)
if(!(m<b.length))return A.a(b,m)
b[m]=d
d=r.r
b=i+h
d.$flags&2&&A.d(d)
if(!(m<d.length))return A.a(d,m)
d[m]=b
d=r.w
d.$flags&2&&A.d(d)
if(!(m<d.length))return A.a(d,m)
d[m]=b+1;++h
b=r.y
b.$flags&2&&A.d(b)
if(!(m<b.length))return A.a(b,m)
b[m]=b4
if(p.length<=m)B.a.l(p,A.h([],o))
else B.a.j(p[m])
B.a.l(q,s.b);++s.b}m=s.b
if(m>j){d=r.w;--m
d.$flags&2&&A.d(d)
if(!(m<d.length))return A.a(d,m)
d[m]=i
s.a=s.a+(h+1)}}return!0},
$S:24}
A.iv.prototype={
$2(a,b){var s,r,q,p,o,n
A.j(a)
A.j(b)
s=this.a
r=s.a
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
if(!(b>=0&&b<q))return A.a(r,b)
o=B.c.a3(p,r[b])
if(o!==0)return o
s=s.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
n=B.c.a3(q,s[b])
return n!==0?n:B.b.a3(a,b)},
$S:2}
A.iB.prototype={
$3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.c.R(a*399999.99999999994),b=B.c.R(a0*399999.99999999994)
for(s=d.b,r=d.c,q=d.a,p=-1;p<=1;++p){o=c+p
for(n=-1;n<=1;++n){m=q.h(0,A.jO(o,b+n))
if(m==null)continue
for(l=m.length,k=s.length,j=r.length,i=0;i<l;++i){h=m[i]
if(!(h>=0&&h<k))return A.a(s,h)
g=s[h]-a
if(!(h<j))return A.a(r,h)
f=r[h]-a0
if(g*g+f*f<=6250000000000001e-27){s=d.d
if(!(h<s.length))return A.a(s,h)
if(a1<s[h])B.a.p(s,h,a1)
return h}}}}h=s.length
B.a.l(s,a)
B.a.l(r,a0)
B.a.l(d.d,a1)
e=A.jO(c,b)
s=q.h(0,e)
if(s==null){s=A.h([],t.t)
q.p(0,e,s)}B.a.l(s,h)
return h},
$S:26}
A.iw.prototype={
$2(a,b){var s,r,q,p,o
A.j(a)
A.j(b)
s=this.a
r=this.b
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
o=s.length
if(!(p>=0&&p<o))return A.a(s,p)
p=s[p]
if(!(b>=0&&b<q))return A.a(r,b)
r=r[b]
if(!(r>=0&&r<o))return A.a(s,r)
return B.c.a3(p,s[r])},
$S:2}
A.ix.prototype={
$2(a,b){var s,r,q,p,o,n,m,l
A.j(a)
A.j(b)
s=this.a
r=this.b
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
o=s.length
if(!(p>=0&&p<o))return A.a(s,p)
p=s[p]
n=this.c
m=n.length
if(!(a<m))return A.a(n,a)
l=n[a]
if(!(l>=0&&l<o))return A.a(s,l)
l=s[l]
if(!(b>=0&&b<q))return A.a(r,b)
r=r[b]
if(!(r>=0&&r<o))return A.a(s,r)
r=s[r]
if(!(b<m))return A.a(n,b)
n=n[b]
if(!(n>=0&&n<o))return A.a(s,n)
return B.c.a3(p+l,r+s[n])},
$S:2}
A.iy.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k
A.j(a)
A.j(b)
s=this.a
r=this.b
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
o=s.length
if(!(p>=0&&p<o))return A.a(s,p)
p=s[p]
n=this.c
m=n.length
if(!(a<m))return A.a(n,a)
l=n[a]
if(!(l>=0&&l<o))return A.a(s,l)
k=Math.min(p,s[l])
if(!(b>=0&&b<q))return A.a(r,b)
r=r[b]
if(!(r>=0&&r<o))return A.a(s,r)
r=s[r]
if(!(b<m))return A.a(n,b)
n=n[b]
if(!(n>=0&&n<o))return A.a(s,n)
return B.c.a3(k,Math.min(r,s[n]))},
$S:2}
A.iz.prototype={
$2(a,b){var s,r,q,p,o,n,m,l
A.j(a)
A.j(b)
s=this.a
r=this.b
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
o=s.length
if(!(p>=0&&p<o))return A.a(s,p)
p=s[p]
n=this.c
m=n.length
if(!(a<m))return A.a(n,a)
l=n[a]
if(!(l>=0&&l<o))return A.a(s,l)
l=s[l]
if(!(b>=0&&b<q))return A.a(r,b)
r=r[b]
if(!(r>=0&&r<o))return A.a(s,r)
r=s[r]
if(!(b<m))return A.a(n,b)
n=n[b]
if(!(n>=0&&n<o))return A.a(s,n)
return B.c.a3(p+l,r+s[n])},
$S:2}
A.it.prototype={
$2(a,b){var s=this,r=s.a,q=r.length
B.a.l(r,a)
B.a.l(s.b,b)
B.a.l(s.c,!1)
r=s.d
if(!(a>=0&&a<r.length))return A.a(r,a)
B.a.l(r[a],q)},
$S:12}
A.iA.prototype={
$2(a,b){var s,r,q,p,o
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.c.a3(q,s[b])
if(p!==0)return p
s=this.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
o=B.c.a3(q,s[b])
if(o!==0)return o
s=this.c
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
return B.c.a3(q,s[b])},
$S:2}
A.cm.prototype={}
A.ft.prototype={
gdc(){var s=this
if(!s.z&&s.b){s.z=!0
s.y=A.mS()}return s.y},
aP(a,b,c,d,e,f,g){var s,r,q,p,o=this,n=o.gdc()
if(n!=null){s=a.f
if(s>4096||a.r>256)o.Q=!0
r=n.f
q=n.hD(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a)
o.f=o.f+(n.f-r)
if(q>=0){p=A.cY(t.a.a(A.u($.k.memory).buffer),n.b,4)
c.b=q
s=p.length
if(0>=s)return A.a(p,0)
c.c=p[0]
if(1>=s)return A.a(p,1)
c.d=p[1]
if(2>=s)return A.a(p,2)
c.e=p[2]
if(3>=s)return A.a(p,3)
c.f=p[3]
return}}s=o.ay;(s==null?o.ay=A.kp(256):s).hF(a,b,c,d,e,f,g)},
fH(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p,o=this,n=o.gdc()
if(n==null||l===0)return!1
s=a.f
if(s>4096||a.r>256)o.Q=!0
r=n.f
q=n.hE(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a,h,i,j,k,l)
o.f=o.f+(n.f-r)
if(q<0)return!1
p=A.cY(t.a.a(A.u($.k.memory).buffer),n.b,4)
c.b=q
s=p.length
if(0>=s)return A.a(p,0)
c.c=p[0]
if(1>=s)return A.a(p,1)
c.d=p[1]
if(2>=s)return A.a(p,2)
c.e=p[2]
if(3>=s)return A.a(p,3)
c.f=p[3];++o.w
return!0},
dm(a,b){var s=this.as,r=s.B(0,a)
if(r==null)return null
if(r.b.F(0,b)){s.p(0,a,r)
return r.c}this.at=this.at-r.d
r.c.a.Z()
return null},
c6(a,b,c){var s,r,q,p,o,n,m=this,l=96+c.b*8
if(l>131072)return
s=m.as
r=s.$ti.i("X<1>")
for(;;){if(!(m.at+l>1048576||s.a>=256))break
q=new A.X(s,r).gG(0)
if(!q.v())A.z(A.aJ())
p=s.B(0,q.gC())
m.at=m.at-p.d
o=p.c.a
n=o.b
if(n!=null){$.k.free(n)
o.b=null}}r=m.ax
r.toString
o=Math.max(1,c.b)*2
n=new A.bd(o)
n.bg(o)
n=new A.as(n)
n.dY(c)
s.p(0,a,new A.bY(r,b,n,l))
m.at+=l},
du(a,b){var s,r,q,p=this.bC,o=p.B(0,a)
if(o!=null){p.p(0,a,o)
return o.b}if(p.a>=512)p.B(0,new A.X(p,p.$ti.i("X<1>")).ga7(0))
s=this.fr
s.j(0)
A.il(a,b,0.01,s)
r=s.dV()
q=this.ax
q.toString
p.p(0,a,new A.ad(q,r,t.e))
return r},
fU(a,b,c,d){var s,r,q,p,o=this.bC,n=o.B(0,a)
if(n!=null){o.p(0,a,n)
return n.b}s=A.cl(32,512)
A.l5(a,b,0.01,s,this,c,d)
r=s.dV()
for(q=o.$ti.i("X<1>");o.a>=512;){p=new A.X(o,q).gG(0)
if(!p.v())A.z(A.aJ())
o.B(0,p.gC())}q=this.ax
q.toString
o.p(0,a,new A.ad(q,r,t.e))
return r},
ff(a){var s=this.bD,r=s.B(0,a)
if(r==null)return null
s.p(0,a,r)
return r.b},
gb2(){var s=this.ch
if(s==null){s=new A.bd(2048)
s.bg(2048)
s=this.ch=new A.as(s)}return s},
gbU(){var s=this.CW
if(s==null){s=new A.bd(2048)
s.bg(2048)
s=this.CW=new A.as(s)}return s},
gbt(){var s=this.cx
if(s==null){s=new A.bd(2048)
s.bg(2048)
s=this.cx=new A.as(s)}return s},
gdv(){var s,r,q=this.rx
if(q==null){q=new Float64Array(256)
s=new Float64Array(256)
r=new Float64Array(256)
q=this.rx=new A.i0(this.RG,new A.bw(q),new A.bw(s),new A.bw(r),new A.bw(new Float64Array(256)))}return q},
fe(a,b,c,d){var s=this,r=s.p2,q=!1
if(a<r.length)if(r[a]===b){r=s.p3
if(!(a<r.length))return A.a(r,a)
if(r[a]===c){r=s.p4
if(!(a<r.length))return A.a(r,a)
r=r[a]===d}else r=q}else r=q
else r=q
if(r){r=s.p1
if(!(a<r.length))return A.a(r,a)
return r[a]}return null},
fF(a,b,c,d){var s,r,q
for(s=this.p2,r=this.p3,q=this.p4;s.length<=a;){B.a.l(s,null)
B.a.l(r,0/0)
B.a.l(q,0/0)}B.a.p(s,a,b)
B.a.p(r,a,c)
B.a.p(q,a,d)},
eN(a,b){var s,r,q,p
for(s=this.p1;s.length<=a;){r=Math.max(16,b)
B.a.l(s,new Float64Array(r))}q=s[a]
p=q.length
if(p<b){while(p<b)p*=2
q=new Float64Array(p)
B.a.p(s,a,q)}return q},
eP(a){var s,r,q,p,o
for(s=this.fx;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eO(a){var s,r,q,p,o
for(s=this.fy;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
aq(a){var s,r,q
for(s=this.ry;s.length<=a;){r=new A.bd(2048)
q=$.k!=null
if(q)r.b=A.aX(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.as(r))}s=s[a]
s.j(0)
return s},
eL(a){var s,r,q,p,o
for(s=this.go;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eK(a){var s,r,q,p,o
for(s=this.id;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eM(a){var s,r,q,p,o
for(s=this.k1;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eJ(a){var s,r,q,p,o
for(s=this.k3;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
d3(a){var s
for(s=this.k4;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
eI(a){var s,r,q,p,o
for(s=this.to;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eH(a){var s,r,q,p,o
for(s=this.x1;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
cO(a){var s,r,q
for(s=this.x2;s.length<=a;){r=new A.bd(2048)
q=$.k!=null
if(q)r.b=A.aX(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.as(r))}return s[a]},
eG(a){var s,r,q
for(s=this.xr;s.length<=a;){r=new A.bd(2048)
q=$.k!=null
if(q)r.b=A.aX(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.as(r))}return s[a]},
fK(){var s,r,q,p,o
for(s=this.co,r=new A.aC(s,s.r,s.e,s.$ti.i("aC<2>"));r.v();){q=r.d.b
if(q.a&&q.c!=null){p=$.k
p.toString
o=q.c
o.toString
p.free(o)
q.c=null}}s.j(0)},
cw(a){var s=this,r=a.a,q=s.p2
B.a.am(q,0,q.length,null)
s.as.ba(0,new A.fu(s,r))
s.bC.ba(0,new A.fv(r))
s.bD.ba(0,new A.fw(r))
s.co.ba(0,new A.fx(r))},
eh(){var s,r,q,p=this,o=p.p2
B.a.am(o,0,o.length,null)
for(o=p.as,s=new A.aC(o,o.r,o.e,o.$ti.i("aC<2>"));s.v();){r=s.d.c.a
q=r.b
if(q!=null){$.k.free(q)
r.b=null}}o.j(0)
p.at=0
p.bC.j(0)
p.bD.j(0)
p.fK()},
Z(){var s,r,q,p,o,n,m=this
m.eh()
s=m.aS
if(s!=null)s.Z()
m.aS=null
s=m.y
if(s!=null)s.hJ()
m.y=null
s=m.ch
if(s!=null)s.a.Z()
s=m.CW
if(s!=null)s.a.Z()
s=m.cx
if(s!=null)s.a.Z()
m.ch=m.CW=m.cx=null
for(s=m.x2,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}for(r=m.xr,p=r.length,q=0;q<r.length;r.length===p||(0,A.a4)(r),++q){o=r[q].a
n=o.b
if(n!=null){$.k.free(n)
o.b=null}}B.a.j(s)
B.a.j(r)
B.a.j(m.to)
B.a.j(m.x1)
for(s=m.ry,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}B.a.j(s)
m.dj()
m.ay=null},
ek(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.y2=0
if(a){i.bB=0
i.Q=!1}s=i.y
if(s!=null)r=a||s.e>65536||s.c>8192||s.d>512
else r=!1
if(r){if(s.e>65536){$.k.fl_dense_trim(s.a,65536)
s.e=0}if(s.c>8192){$.k.free(s.r)
$.k.free(s.w)
s.w=s.r=s.c=0}if(s.d>512){$.k.free(s.x)
$.k.free(s.y)
s.y=s.x=s.d=0}}if(a){r=i.aS
if(r!=null)r.Z()
i.aS=null
i.dj()
B.a.j(i.fx)
B.a.j(i.fy)
B.a.j(i.go)
B.a.j(i.id)
B.a.j(i.k1)
r=i.k2
if(r!=null)r.M(!0)
B.a.j(i.k3)
B.a.j(i.p1)
B.a.j(i.p2)
B.a.j(i.p3)
B.a.j(i.p4)
B.a.j(i.k4)
B.a.j(i.ok)
B.a.j(i.e2)
i.rx=null}else{for(r=i.y1,q=t.a,p=0;o=r.length,p<o;++p){n=r[p]
if(n!=null)if(p<5){o=n.c
if(o!=null){m=q.a(A.u($.k.memory).buffer)
l=n.b
o=new Uint32Array(m,o,l)}else{o=n.d
o.toString}o=o.length>262144}else o=!0
else o=!1
if(o){if(n.a&&n.c!=null){o=$.k
o.toString
m=n.c
m.toString
o.free(m)
n.c=null}B.a.p(r,p,null)}}if(o>5)B.a.sm(r,5)
r=i.fx
q=r.length
B.a.aL(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ag()
r=i.fy
q=r.length
B.a.aL(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ag()
r=i.go
q=r.length
B.a.aL(r,Math.min(2,q),q)
q=i.id
r=q.length
B.a.aL(q,Math.min(2,r),r)
r=i.k1
q=r.length
B.a.aL(r,Math.min(2,q),q)
q=i.k2
if(q!=null)q.M(!1)
r=i.k3
q=r.length
B.a.aL(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ag()
r=i.p1
q=r.length
B.a.aL(r,Math.min(2,q),q)
q=i.p2
B.a.am(q,0,q.length,null)
for(p=0;p<r.length;++p)if(r[p].length>4096)B.a.p(r,p,new Float64Array(64))
r=i.rx
if(r!=null){r.b.ag()
r.c.ag()
r.d.ag()
r.e.ag()
r=r.f
if(r!=null)r.ag()}}i.cy.M(a)
i.db.M(a)
i.dx.M(a)
i.dy.M(a)
i.fr.M(a)
for(r=i.go,p=0;p<r.length;++p)r[p].M(a)
for(r=i.id,p=0;p<r.length;++p)r[p].M(a)
for(r=i.k1,p=0;p<r.length;++p)r[p].M(a)
if(a){for(r=i.ry,q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k){o=r[k].a
m=o.b
if(m!=null){$.k.free(m)
o.b=null}}B.a.j(r)}else for(r=i.ry,q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ag()
r=i.ch
if(r!=null)r.M(a)
r=i.CW
if(r!=null)r.M(a)
r=i.cx
if(r!=null)r.M(a)
for(r=i.to,p=0;p<r.length;++p)r[p].M(a)
for(r=i.x1,p=0;p<r.length;++p)r[p].M(a)
for(r=i.x2,p=0;p<r.length;++p)r[p].M(a)
for(r=i.xr,p=0;p<r.length;++p)r[p].M(a)
if(a)i.ay=null
else{r=i.ay
if(r!=null){r.r=0
r.ok=!1
r.fy=-1
r.fx=0
q=r.a
j=Math.max(q,2048)
if(r.b.length>j){o=new Int32Array(q)
B.f.am(o,0,q,-1)
r.b=o}if(r.c.length>32768){r.c=new Int32Array(8192)
r.d=new Int32Array(8192)
r.e=new Int32Array(8192)
r.f=new Int32Array(8192)}if(r.w.length>131072){r.w=new Int32Array(0)
r.x=null
r.Q=0
r.as=!1}}}i.R8.M(a)},
hR(){return this.ek(!1)},
dj(){var s,r,q,p,o,n
for(s=this.y1,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q]
if(p!=null)if(p.a&&p.c!=null){o=$.k
o.toString
n=p.c
n.toString
o.free(n)
p.c=null}}B.a.j(s)},
az(a,b){var s,r,q
if(b>this.y2)this.y2=b
s=this.y1
if(s.length<=a)B.a.sm(s,a+1)
if(!(a<s.length))return A.a(s,a)
r=s[a]
if(r==null){q=A.fm(b)
B.a.p(s,a,q)
return q}if(r.gt().length<b)r.ap(b,0)
return r},
ca(a){var s
for(s=this.e2;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
sfM(a){this.ax=t.g_.a(a)}}
A.fu.prototype={
$2(a,b){var s
A.aY(a)
t.az.a(b)
if(b.a!==this.b)return!1
s=this.a
s.at=s.at-b.d
b.c.a.Z()
return!0},
$S:28}
A.fv.prototype={
$2(a,b){A.aY(a)
return t.e.a(b).a===this.a},
$S:18}
A.fw.prototype={
$2(a,b){A.aY(a)
return t.b_.a(b).a===this.a},
$S:30}
A.fx.prototype={
$2(a,b){t.I.a(a)
t.dL.a(b)
if(b.a!==this.a)return!1
b.b.Z()
return!0},
$S:31}
A.ad.prototype={}
A.bY.prototype={}
A.ii.prototype={
$4(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(f.b)return a
s=b+f.c
r=s+1
q=f.a
p=q.b
o=s>=p&&s<q.a
n=r>=p&&r<q.a
q=c!=null
if(q&&o){p=f.d
m=c+s
if(!(m>=0&&m<p.length))return A.a(p,m)
l=p[m]>>>24}else l=0
if(q&&n){q=f.d
p=c+r
if(!(p>=0&&p<q.length))return A.a(q,p)
k=q[p]>>>24}else k=0
q=d!=null
if(q&&o){p=f.d
m=d+s
if(!(m>=0&&m<p.length))return A.a(p,m)
j=p[m]>>>24}else j=0
if(q&&n){q=f.d
p=d+r
if(!(p>=0&&p<q.length))return A.a(q,p)
i=q[p]>>>24}else i=0
if((l&k&j&i)>>>0===255)q=255
else{q=f.e
p=256-q
m=f.f
m=(l*p+k*q)*(256-m)+(j*p+i*q)*m+32768>>>16
q=m}h=255-q
if(h===0)return a
q=f.r
p=q.$1(f.w*h)
if(typeof p!=="number")return A.au(p)
p=q.$1((a>>>16&255)*(255-p))
if(typeof p!=="number")return p.ai()
m=q.$1(f.x*h)
if(typeof m!=="number")return A.au(m)
m=q.$1((a>>>8&255)*(255-m))
if(typeof m!=="number")return m.ai()
g=q.$1(f.y*h)
if(typeof g!=="number")return A.au(g)
g=q.$1((a&255)*(255-g))
if(typeof g!=="number")return A.au(g)
return(a&4278190080|p<<16|m<<8|g)>>>0},
$S:32}
A.iq.prototype={
$2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0.j(0)
s=a.b
s.j(0)
r=a.c
A.il(a1.a,r,a.d,a0)
q=a.e
p=a.f
o=a.r
n=a.w
m=a.x
l=a.y
s.aa(a0,q,p,o,n,m,l)
k=a.z
j=a.Q
i=a.as
h=a.at
g=a.ax
k.aP(s,!1,a2,j,i,h,g)
f=a1.e
if(f==null)e=null
else{r=f.q(r)
if(0>=r.length)return A.a(r,0)
r=r[0]
e=r}if(e==null)e=0
if(e!==0)r=a2.b===0&&e<0
else r=!0
if(r)return
d=k.dy
d.j(0)
A.o6(a0,e,a.ay,d,k.gdv())
s.j(0)
s.aa(d,q,p,o,n,m,l)
c=k.aq(3)
b=k.aq(4)
k.aP(s,!1,c,j,i,h,g)
a2.aN(b)
A.d7(b,c,a2,e>0?2:3)},
$S:33}
A.ip.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=A.dJ(a),j=l.d,i=l.b,h=l.c,g=l.a.a
if(k)A.eL(a,i,g,h,!1,b,j,l.e+1)
else{k=g.a
s=k[0]
r=k[1]
q=k[2]
p=k[3]
o=k[4]
n=k[5]
m=j.dx
m.j(0)
A.bp(a,i,s,r,q,p,o,n,0.0625,m,j,0,0)
h=h.a
j.aP(m,!1,b,h[0],h[1],h[2],h[3])}},
$S:34}
A.c.prototype={
dK(a){var s,r,q=this.a
if(q==null){a.a+="$"
return}q.dK(a)
s=this.b
if(A.n(s))a.a+="["+A.y(s)+"]"
else{r="."+A.y(s)
a.a+=r}},
u(a){var s,r=new A.cn("")
this.dK(r)
s=r.a
return s.charCodeAt(0)==0?s:s}}
A.bF.prototype={
gdQ(){var s,r,q=this,p=q.r
if(p===$){s=q.b
s===$&&A.Q()
r=q.c
r===$&&A.Q()
p=q.r=new A.aD(0,0,0+s,0+r)}return p},
gH(){var s,r,q,p=this,o=p.z
if(o===$){s=p.d
s===$&&A.Q()
r=p.e
r===$&&A.Q()
q=p.hu(s,r)
p.z!==$&&A.P()
p.z=q
o=q}return o},
ge9(){var s,r=this,q=r.Q
if(q===$){s=B.a.ak(r.w,new A.h7())
r.Q!==$&&A.P()
r.Q=s
q=s}return q},
b7(a,b,c,d){return B.a.ab(this.w,new A.h8(a,b,d,c))},
hu(a,b){return this.b7(a,b,!1,!0)},
a5(a,b){var s=this,r="Composition exceeds command budget (200000)",q=s.x+=a,p=s.as
if(p!=null){B.a.p(p,0,p[0]+a)
if(p[0]>2e5)s.k(b,r)}else if(q>2e5)s.k(b,r)},
k(a,b){return A.z(new A.fM(b+" at "+a.u(0),null,null))},
au(a,b,c){if(!t.P.b(b))this.k(c,"Expected object")
return b},
cv(a,b,c){var s
if(typeof a!="number"||!isFinite(a)){A:{if(A.n(c)){s=new A.c(b,c)
break A}if(typeof c=="string"){s=new A.c(b,c)
break A}s=b
break A}this.k(s,"Expected finite number")}return a},
W(a,b){return this.cv(a,b,null)},
bF(a,b,c){var s,r=this.cv(a,b,c)
if(Math.abs(r)>34028234663852886e22){A:{if(A.n(c)){s=new A.c(b,c)
break A}s=b
break A}this.k(s,"Number exceeds float32 range")}return r},
bE(a,b){return this.bF(a,b,null)},
P(a,b,c){var s,r
t.P.a(a)
t.Y.a(c)
for(s=a.gaf(),s=s.gG(s);s.v();){r=s.gC()
if(!c.b3(0,r))this.k(new A.c(b,r),"Unsupported field")}},
en(a,b,c){t.P.a(a)
if(a.h(0,b)!=null&&!J.l(a.h(0,b),0)&&!J.l(a.h(0,b),!1))this.k(new A.c(c,b),"Unsupported nonzero "+b)},
dW(g4,g5,g6,g7,g8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0=this,f1=null,f2="ip",f3="op",f4="fr",f5="Expected object",f6="layers",f7="hasMask",f8="tp",f9="td",g0="masksProperties",g1="shapes",g2="refId",g3=t.P
g3.a(g4)
t.cq.a(g5)
t.Y.a(g7)
t.g7.a(g8)
t.eg.a(g6)
f0.as=g6==null?A.h([1],t.t):g6
f0.P(g4,B.h,B.aT)
f0.en(g4,"ddd",B.h)
for(s=["fonts","chars","slots","props"],r=s.length,q=t.j,p=0;p<r;++p){o=s[p]
n=g4.h(0,o)
m=!1
if(n!=null)if(!(q.b(n)&&J.eV(n)))m=!(n instanceof A.x&&n.gL(n))
if(m)f0.k(new A.c(B.h,o),"Unsupported "+o)}f0.b=f0.W(g4.h(0,"w"),new A.c(B.h,"w"))
f0.c=f0.W(g4.h(0,"h"),new A.c(B.h,"h"))
f0.d=f0.W(g4.h(0,f2),new A.c(B.h,f2))
f0.e=f0.W(g4.h(0,f3),new A.c(B.h,f3))
s=f0.f=f0.W(g4.h(0,f4),new A.c(B.h,f4))
l=f0.e-f0.d
if(f0.b<=0||f0.c<=0||s<0.001||s>1e4||l<=0||l>36e3)f0.k(B.h,"Invalid bounds/timing")
s=g5==null
k=s?A.a_(t.N,g3):g5
if(s)for(s=["assets","comps"],r=s.length,p=0;p<r;++p){j=s[p]
i=g4.h(0,j)
if(i==null)i=[]
if(!q.b(i))f0.k(new A.c(B.h,j),"Expected asset definitions")
for(m=J.ce(i);m.v();){h=m.gC()
if(!g3.b(h))f0.k(new A.c(B.h,j),f5)
g=h.h(0,"id")
if(typeof g!="string")f0.k(new A.c(B.h,j),"Expected asset id")
k.p(0,g,h)}}f=g4.h(0,f6)
if(!q.b(f))f0.k(B.n,"Expected layers")
e=g8==null?A.a_(t.gi,t.E):g8
d=new A.hY(f0,f,new A.an(t.gt),new A.c1(t.ai))
s=t.S
r=t.C
c=A.a_(s,r)
b=A.a_(r,s)
s=A.h([],t.f)
a=new A.he(f0,s)
a0=A.a_(r,t.eG)
for(r=J.U(f),m=f0.w,a1=t.n,a2=t.r,a3=t.V,a4=t.c2,a5=f0.a,a6=t.N,a7=t.z,a8=0;a8<r.gm(f);++a8){a9=new A.c(B.n,a8)
f0.a5(1,a9)
b0=r.h(f,a8)
if(!g3.b(b0))f0.k(a9,f5)
f0.P(b0,a9,B.aS)
b1=b0.h(0,"bm")
if(b1==null)b2=0
else b2=A.n(b1)?b1:f1
if(b2==null||b2<0||b2>16)f0.k(new A.c(a9,"bm"),"Blend mode "+A.y(b0.h(0,"bm")))
for(b1=["ddd","ao"],b3=b1.length,p=0;p<b3;++p)f0.en(b0,b1[p],a9)
if(b0.h(0,f7)!=null&&!A.b_(b0.h(0,f7))&&!J.l(b0.h(0,f7),0)&&!J.l(b0.h(0,f7),1))f0.k(new A.c(a9,f7),"Expected boolean hasMask")
b1=b0.h(0,"tt")
if(b1==null)b4=0
else b4=A.n(b1)?b1:f1
if(b4==null||b4<0||b4>4)f0.k(new A.c(a9,"tt"),"Matte type")
if(b0.h(0,f8)!=null&&!J.l(b0.h(0,f8),0)){b1=!0
if(b4!==0)if(a8!==0){b1=b0.h(0,f8)
b3=a8-1
b5=J.ap(r.h(f,b3),"ind")
b1=!J.l(b1,b5==null?b3:b5)}if(b1)f0.k(new A.c(a9,f8),"Unsupported nonzero tp")}if(b0.h(0,f9)!=null&&!J.l(b0.h(0,f9),0)&&!J.l(b0.h(0,f9),1))f0.k(new A.c(a9,f9),"Matte source flag")
b6=f0.eV(b0.h(0,g0),new A.c(a9,g0))
g3.a(b0)
a.h_(b0,q.a(q.b(b0.h(0,g1))?b0.h(0,g1):B.B),a9,s)
b1=b0.h(0,"sr")
if(b1==null)b1=1
b7=f0.W(b1,new A.c(a9,"sr"))
if(b7===0)f0.k(new A.c(a9,"sr"),"Invalid zero time stretch")
b8=b0.h(0,"ty")
b1=J.aH(b8)
if(!b1.F(b8,4)&&!b1.F(b8,3)&&!b1.F(b8,0)&&!b1.F(b8,1))f0.k(new A.c(a9,"ty"),"Layer type "+A.y(b8))
b9=f0.f4(b0.h(0,"ef"),new A.c(a9,"ef"),f)
c0=b9.a
c1=b9.b
c2=f0.fk(b0.h(0,"sy"),new A.c(a9,"sy"))
if(c2!=null&&c0!=null)f0.k(new A.c(a9,"ef"),"Fill with Inner Shadow")
b3=c1==null
b5=!b3
if(b5)c3=!b1.F(b8,4)||b4!==0||b2!==0
else c3=!1
if(c3)f0.k(c1.b,"Set Matte requires a normal shape layer without a track matte")
c4=f0.dF(b0.h(0,"ks"),new A.c(a9,"ks"))
if(b1.F(b8,4))c5=f0.fh(b0.h(0,g1),new A.c(a9,g1),d)
else if(b1.F(b8,1)){c3=b0.h(0,"sw")
if(c3==null)c3=0
c6=f0.W(c3,new A.c(a9,"sw"))
c3=b0.h(0,"sh")
if(c3==null)c3=0
c7=f0.W(c3,new A.c(a9,"sh"))
c8=b0.h(0,"sc")
if(typeof c8!="string"||!B.p.ex(c8,"#"))f0.k(new A.c(a9,"sc"),"Invalid solid color")
c9=A.p7(B.p.ez(c8,1),16)
c3=B.b.I(c9,16)
d0=B.b.I(c9,8)
d1=new Float32Array(A.ae(A.h([c6*0.5,c7*0.5],a1)))
d2=$.bt()
d3=new A.W(new A.aW(!1,!1,new A.E(d1,f1,!1,d2,!1),new A.E(new Float32Array(A.ae(A.h([c6,c7],a1))),f1,!1,d2,!1),new A.E(new Float32Array(A.ae(A.h([0],a1))),f1,!1,d2,!1)))
d4=new A.E(new Float32Array(A.ae(A.h([(c3&255)/255,(d0&255)/255,(c9&255)/255],a1))),f1,!1,d2,!1)
d4.f=!0
d0=new Float32Array(A.ae(A.h([100],a1)))
c3=new Float32Array(A.ae(A.h([1],a1)))
d5=A.jI(A.h([d3],a2),d4,new A.E(d0,f1,!1,d2,!1),new A.E(c3,f1,!1,d2,!1),!1,!1,1,1,4,f1,f1)
d2=A.h([d3],a2)
c3=A.h([d5],a3)
d0=$.ja()
c5=A.jG(d2,c3,new A.c4(d0,d0,$.j8(),$.j9(),$.j7(),f1,f1,f1,f1))}else c5=f1
if(b1.F(b8,0)){g=b0.h(0,g2)
d6=k.h(0,g)
if(typeof g!="string"||d6==null||!q.b(d6.h(0,f6)))f0.k(new A.c(a9,g2),"Missing precomposition")
if(g7.b3(0,g))f0.k(new A.c(a9,g2),"Cyclic precomposition")
b1=b0.h(0,"w")
if(b1==null)b1=f0.b
d7=f0.W(b1,new A.c(a9,"w"))
b1=b0.h(0,"h")
if(b1==null)b1=f0.c
d8=f0.W(b1,new A.c(a9,"h"))
d9=d6.h(0,f2)!=null?f0.W(d6.h(0,f2),new A.c(a9,g2)):0
e0=d6.h(0,f3)!=null?f0.W(d6.h(0,f3),new A.c(a9,g2)):d9+(f0.e-f0.d)
e1=e0>d9?e0:d9+(f0.e-f0.d)
e2=d6.h(0,f4)!=null?f0.W(d6.h(0,f4),new A.c(a9,g2)):f0.f
if(e2<0.001||e2>1e4)f0.k(new A.c(a9,g2),"Invalid precomp frame rate")
e3=new A.dw([g,d7,d8,d9,e1])
e4=e.h(0,e3)
if(e4==null){e4=A.jE(a5)
b1=A.mL(["w",d7,"h",d8,"ip",d9,"op",e1,"fr",f0.f,"layers",d6.h(0,f6)],a6,a7)
c3=A.mM(a6)
c3.ae(0,g7)
c3.l(0,g)
e4.dW(b1,k,f0.as,c3,e)
e.p(0,e3,e4)
f0.x=f0.x+e4.x
e5=e4}else{f0.a5(e4.x,new A.c(a9,g2))
e5=new A.ey(new A.an(a4)).cG(e4)}f0.y=B.u.bN(f0.y,e5.y)}else e5=f1
e6=b0.h(0,"tm")!=null?f0.J(b0.h(0,"tm"),new A.c(a9,"tm"),1,A.h([0],a1)):f1
b1=b0.h(0,f2)
if(b1==null)b1=f0.d
b1=f0.W(b1,new A.c(a9,f2))
c3=b0.h(0,f3)
if(c3==null)c3=f0.e
c3=f0.W(c3,new A.c(a9,f3))
d0=J.l(b0.h(0,"hd"),!0)
d1=b0.h(0,"st")
if(d1==null)d1=0
d1=f0.W(d1,new A.c(a9,"st"))
e7=A.kS(c4,c5,b1,c3,d0,b2,e5,c0,c2,b6,b3?b4:1,d1,b7,e6,b5)
if(b5)a0.p(0,e7,c1)
B.a.l(m,e7)
b1=b0.h(0,"ind")
if(b1==null)g=a8
else g=A.n(b1)?b1:f1
if(g==null||c.aG(g))f0.k(new A.c(a9,"ind"),"Invalid/duplicate layer id")
c.p(0,g,e7)
e8=b0.h(0,"parent")
if(e8!=null){e9=A.n(e8)?e8:f1
if(e9==null)f0.k(new A.c(a9,"parent"),"Invalid parent id")
b.p(0,e7,e9)}}f0.fm(f,c,a0)
f0.fn(c,b)},
h2(a){return this.dW(a,null,null,B.aY,null)},
eV(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="pt"
if(a==null)return g
if(!t.j.b(a))h.k(b,"Expected list")
s=J.U(a)
if(s.gL(a))return g
r=A.h([],t.bE)
for(q=t.n,p=t.P,o=0;o<s.gm(a);++o){n=new A.c(b,o)
m=s.h(a,o)
if(!p.b(m))h.k(n,"Expected object")
h.P(m,n,B.aR)
l=J.l(m.h(0,"inv"),!0)
k=A.id(m.h(0,"mode"))
if(k==null)k="a"
if(!B.aZ.b3(0,k))h.k(new A.c(n,"mode"),"Unsupported mask mode "+k)
if(m.h(0,f)==null)h.k(new A.c(n,f),"Missing mask path")
j=h.dg(m.h(0,f),new A.c(n,f))
i=m.h(0,"o")!=null?h.J(m.h(0,"o"),new A.c(n,"o"),1,A.h([100],q)):new A.E(new Float32Array(A.ae(A.h([100],q))),g,!1,$.bt(),!1)
B.a.l(r,new A.ac(j,k,i,l,m.h(0,"x")!=null?h.J(m.h(0,"x"),new A.c(n,"x"),1,A.h([0],q)):g))}return r},
fm(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this
t.j.a(a)
t.x.a(b)
t.aj.a(c)
for(s=i.w,r=0;r<s.length;++r){q=s[r]
if(q.y!==0&&!q.ax){if(r===0)i.k(new A.c(new A.c(B.n,r),"tt"),"Missing preceding matte source")
p=r-1
if(!(p>=0&&p<s.length))return A.a(s,p)
o=s[p]
if(o.y!==0)i.k(new A.c(new A.c(B.n,r),"tt"),"Chained matte")
q.ay=o
o.ch=!0
i.a5(4,new A.c(new A.c(B.n,r),"tt"))}}for(p=new A.bc(c,A.o(c).i("bc<1,2>")).gG(0);p.v();){n=p.d
m=n.a
l=n.b
k=l.b
o=b.h(0,l.a)
j=!0
if(o!=null)if(o.b!=null)if(!o.e)j=o!==m&&o.y!==0
if(j)i.k(k,"Set Matte requires a visible shape source without its own matte")
m.ay=o
i.a5(4,k)}for(p=J.U(a),r=0;r<s.length;++r){if(J.l(J.ap(p.h(a,r),"td"),1)){if(!(r<s.length))return A.a(s,r)
j=!s[r].ch}else j=!1
if(j)i.k(new A.c(new A.c(B.n,r),"td"),"Unpaired matte source")}},
fn(a,b){var s,r,q,p,o,n,m,l,k
t.x.a(a)
t.gq.a(b)
for(s=new A.bc(b,A.o(b).i("bc<1,2>")).gG(0);s.v();){r=s.d
q=r.b
p=a.h(0,q)
if(p==null)this.k(B.n,"Missing parent "+q)
r.a.db=p}for(s=this.w,q=s.length,o=t.C,n=0;n<s.length;s.length===q||(0,A.a4)(s),++n){m=s[n]
l=A.jq(o)
for(k=m;k!=null;k=k.db)if(!l.l(0,k))this.k(B.n,"Cyclic parenting")}},
av(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.w,r=s.length-1,q=null;r>=0;--r){if(!(r<s.length))return A.a(s,r)
p=s[r]
if(!p.ch){if(!p.e)o=(p.b!=null||p.f!=null)&&a>=p.c&&a<p.d
else o=!1
o=!o}else o=!0
if(o)continue
o=p.a.e.q(a)
if(0>=o.length)return A.a(o,0)
if(B.c.R(B.b.E(B.c.K(255*A.br(o[0])/100),0,255)*p.aV(a)/255)===0)continue
n=p.ay
m=p.av(a)
if(m==null)continue
if(n!=null){o=p.y
l=o===2||o===4
if(!n.e)o=(n.b!=null||n.f!=null)&&a>=n.c&&a<n.d
else o=!1
if(o){o=n.a.e.q(a)
if(0>=o.length)return A.a(o,0)
k=B.c.R(B.b.E(B.c.K(255*A.br(o[0])/100),0,255)*n.aV(a)/255)>0}else k=!1
if(!k){if(!l)continue}else if(!l){j=n.av(a)
if(j==null)continue
m=m.bH(j)
if(m.a>=m.c||m.b>=m.d)continue}}q=A.cE(q,m)}if(q==null)return null
i=q.bH(this.gdQ())
return i.gL(0)?null:i},
dF(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h="p",g=a==null?A.a_(t.N,t.z):i.au(0,a,b)
i.P(g,b,B.b4)
for(s=["rx","ry","rz","or"],r=s.length,q=0;q<r;++q){p=s[q]
if(g.h(0,p)!=null)i.k(new A.c(b,p),"3D transform")}s=t.n
o=i.J(g.h(0,"sk"),new A.c(b,"sk"),1,A.h([0],s))
n=i.J(g.h(0,"sa"),new A.c(b,"sa"),1,A.h([0],s))
m=g.h(0,h)
if(m instanceof A.x&&J.l(m.h(0,"s"),!0)){l=i.au(0,m,new A.c(b,h))
i.P(l,new A.c(b,h),B.aV)
k=i.J(l.h(0,"x"),new A.c(new A.c(b,h),"x"),1,A.h([0],s))
j=i.J(l.h(0,"y"),new A.c(new A.c(b,h),"y"),1,A.h([0],s))
m=null}else{k=null
j=null}return A.jJ(i.aF(g.h(0,"a"),new A.c(b,"a"),2,A.h([0,0],s),!0),i.aF(m,new A.c(b,h),2,A.h([0,0],s),!0),i.fX(g.h(0,"s"),new A.c(b,"s"),2,A.h([100,100],s),100),i.J(g.h(0,"r"),new A.c(b,"r"),1,A.h([0],s)),i.J(g.h(0,"o"),new A.c(b,"o"),1,A.h([100],s)),k,j,o,n)},
f4(b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5="Expected object",a6="ty",a7="mn",a8="en",a9="ef",b0=t.j
b0.a(b3)
if(b1==null)return B.aJ
if(!b0.b(b1))a4.k(b2,"Expected effects array")
for(s=J.ca(b3),r=t.n,q=t.P,p=null,o=null,n=0;m=J.U(b1),n<m.gm(b1);++n){l=new A.c(b2,n)
m=m.h(b1,n)
if(!q.b(m))a4.k(new A.c(b2,n),a5)
a4.P(m,l,B.b0)
k=J.l(m.h(0,a6),21)&&J.l(m.h(0,a7),"ADBE Fill")
j=J.l(m.h(0,a6),28)&&J.l(m.h(0,a7),"ADBE Set Matte3")
i=J.l(m.h(0,a6),5)&&J.l(m.h(0,a7),"ADBE Layer Control")
h=!k
if(h&&!j&&!i)a4.k(l,"Unsupported visual effect")
if(J.l(m.h(0,a8),0)||J.l(m.h(0,a8),!1))continue
if(m.h(0,a8)!=null&&!J.l(m.h(0,a8),1)&&!J.l(m.h(0,a8),!0))a4.k(new A.c(l,a8),"Invalid effect enabled flag")
if(!h||j){if(p!=null||o!=null)a4.k(l,"Multiple visual effects")
g=k?B.a8:B.ab
f=m.h(0,a9)
if(!b0.b(f)||J.aI(f)!==g.length)a4.k(new A.c(l,a9),"Invalid effect parameters")
e=new A.fY(a4,l,f,g)
d=new A.fZ(a4,e,l)
if(k){for(m=[0,1,3,4,5],h=m.length,c=0;c<h;++c)d.$2(m[c],0)
p=new A.ex(e.$2$dimensions(2,3),e.$1(6))}else{for(m=[B.aE,B.aF,B.aG,B.aH,B.aI],h=m.length,c=0;c<h;++c){b=m[c]
d.$2(b.a,b.b)}a=e.$1(0)
m=a.q(0)
if(0>=m.length)return A.a(m,0)
a0=m[0]
a1=new A.c(new A.c(new A.c(l,a9),0),"v")
if(a.a==null||a0<=0||a0!==B.c.ei(a0))a4.k(a1,"Expected a static layer index")
o=new A.N(B.c.K(a0),a1)}continue}a2=m.h(0,a9)
if(!b0.b(a2)||J.aI(a2)!==1)a4.k(l,"Invalid layer control")
m=J.kg(a2)
if(!q.b(m))a4.k(new A.c(new A.c(l,a9),0),a5)
a4.P(m,new A.c(new A.c(l,a9),0),B.F)
if(!J.l(m.h(0,a6),10)||!J.l(m.h(0,a7),"ADBE Layer Control-0001"))a4.k(l,"Unsupported effect control")
a=a4.J(m.h(0,"v"),new A.c(new A.c(new A.c(l,a9),0),"v"),1,A.h([0],r))
a3=a.a
if(a3==null)a3=a.b.e
for(m=a3.length,c=0;c<m;++c){a0=a3[c]
if(a0===B.c.ei(a0))h=a0!==0&&!s.ak(b3,new A.fX(a0))
else h=!0
if(h)a4.k(l,"Missing layer control target")}}return new A.N(p,o)},
fk(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a!=null)s=t.j.b(a)&&J.eV(a)
else s=!0
if(s)return null
if(!t.j.b(a)||J.aI(a)!==1)d.k(b,"Expected one Inner Shadow style")
r=new A.c(b,0)
q=d.au(0,J.kg(a),r)
if(!J.l(q.h(0,"ty"),2))d.k(new A.c(r,"ty"),"Unsupported layer style")
d.P(q,r,B.aP)
p=new A.h3(d,q,r)
for(s=["s","ch","no"],o=s.length,n=0;n<o;++n){m=s[n]
if(!J.l(p.$2(m,0),0))d.k(new A.c(r,m),"Unsupported Inner Shadow parameter")}if(!J.l(p.$2("bm",1),1))d.k(new A.c(r,"bm"),"Inner Shadow requires Multiply")
l=d.J(q.h(0,"c"),new A.c(r,"c"),3,A.h([0,0,0],t.n))
if(l.a==null)d.k(new A.c(r,"c"),"Animated Inner Shadow")
k=l.q(0)
s=p.$2("o",100)
if(typeof s!=="number")return s.a8()
j=B.b.E(B.c.R(s*255/100),0,255)
s=p.$2("a",0)
if(typeof s!=="number")return s.S()
i=B.c.S(s,360)*3.141592653589793/180
h=p.$2("d",0)
if(h<0)d.k(new A.c(r,"d"),"Negative Inner Shadow distance")
if(h===0||j===0)return null
s=Math.cos(i)
o=Math.sin(i)
g=k.length
if(0>=g)return A.a(k,0)
f=B.b.E(B.c.R(k[0]*255),0,255)
if(1>=g)return A.a(k,1)
e=B.b.E(B.c.R(k[1]*255),0,255)
if(2>=g)return A.a(k,2)
return A.kR(-s*h,o*h,(j<<24|f<<16|e<<8|B.b.E(B.c.R(k[2]*255),0,255))>>>0)},
dg(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=c.b=null
c.c=!1
s=this.dE(a,b,-1,A.h([],t.n),new A.h4(c,this,a))
r=A.h([],t.hg)
q=s.b
if(q!=null&&c.c){p=c.a
p.toString
o=q.a.length
n=A.ku(o,!1,!1,t.y)
m=c.b
m.toString
for(l=p.length,k=m,j=0;j<o;++j){m=j*2
i=m<l
h=i?p[m]:0
if(i){++m
if(!(m<l))return A.a(p,m)
g=p[m]}else g=0
B.a.p(n,j,h===0?k:h===1)
k=g===0?n[j]:g===1}for(m=o-1,i=q.d,f=i.length,j=0;j<o;++j){e=j*2
if(e<l){++e
if(!(e<l))return A.a(p,e)
g=p[e]}else g=0
e=n[j]
if(!(j<f))return A.a(i,j)
if((i[j]&1)!==0)d=e
else d=g!==0?g===1:B.a.h(n,Math.min(j+1,m))
B.a.l(r,new A.N(e,d))}}this.a5(s.gbb()/6|0,b)
p=c.b
return new A.at(s,p!==!1,r,!1)},
d2(d8,d9,e0,e1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this,d3=null,d4="d",d5="Path direction",d6="ks",d7="r"
if(e1>64)d2.k(d9,"Shape group nesting exceeds 64")
if(!t.j.b(d8))d2.k(d9,"Expected shape list")
s=t.r
r=A.h([],s)
q=A.h([],t.V)
for(p=t.P,o=t.aT,n=t.eU,m=n.i("m.E"),l=t.n,k=t.u,j=t.S,i=t.W,h=t.fq,g=t.bs,f=t.fP,e=e1+1,d=d3,c=0;b=J.U(d8),c<b.gm(d8);++c){a=new A.c(d9,c)
d2.a5(1,a)
a0=b.h(d8,c)
if(!p.b(a0))d2.k(a,"Expected object")
a1=a0.h(0,"ty")
a2=a0.h(0,"bm")
if(a2==null)a3=0
else a3=A.n(a2)?a2:d3
if(a3==null||a3<0||a3>16)d2.k(new A.c(a,"bm"),"Blend mode "+A.y(a0.h(0,"bm")))
a4=J.l(a0.h(0,"hd"),!0)
switch(a1){case"tr":if(d!=null||c!==b.gm(d8)-1)d2.k(a,"Transform must be last and unique")
d=d2.dF(a0,a)
break
case"gr":d2.P(a0,a,B.aU)
a5=d2.d2(a0.h(0,"it"),new A.c(a,"it"),e0,e)
if(!a4){B.a.l(r,a5)
B.a.l(q,a5)}break
case"sh":d2.P(a0,a,B.aW)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.c(a,d4),d5)
if(a0.h(0,d6)==null)d2.k(new A.c(a,d6),"Missing path data")
a6=e0.cD(a0.h(0,d6),new A.c(a,d6))
if(J.l(a0.h(0,d4),3)&&!a6.w)a6=new A.at(a6.e,a6.f,a6.r,!0)
if(!a4)B.a.l(r,new A.W(a6))
break
case"rc":case"el":d2.P(a0,a,B.b1)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.c(a,d4),d5)
a7=d2.aF(a0.h(0,"p"),new A.c(a,"p"),2,A.h([0,0],l),!0)
a8=d2.aF(a0.h(0,"s"),new A.c(a,"s"),2,A.h([0,0],l),!0)
a9=d2.J(a0.h(0,d7),new A.c(a,d7),1,A.h([0],l))
d2.a5(8,a)
if(!a4)B.a.l(r,new A.W(new A.aW(J.l(a1,"el"),J.l(a0.h(0,d4),3),a7,a8,a9)))
break
case"sr":d2.P(a0,a,B.b_)
b0=a0.h(0,"sy")
if(b0==null)b0=1
b=J.aH(b0)
if(!b.F(b0,1)&&!b.F(b0,2))d2.k(new A.c(a,"sy"),"PolyStar type "+A.y(b0))
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.c(a,d4),d5)
b1=d2.J(a0.h(0,"pt"),new A.c(a,"pt"),1,A.h([5],l))
a7=d2.aF(a0.h(0,"p"),new A.c(a,"p"),2,A.h([0,0],l),!0)
b2=d2.J(a0.h(0,d7),new A.c(a,d7),1,A.h([0],l))
b3=d2.J(a0.h(0,"or"),new A.c(a,"or"),1,A.h([0],l))
b4=d2.J(a0.h(0,"os"),new A.c(a,"os"),1,A.h([0],l))
if(b.F(b0,1))b5=a0.h(0,"ir")!=null?d2.J(a0.h(0,"ir"),new A.c(a,"ir"),1,A.h([0],l)):new A.E(new Float32Array(A.ae(A.h([0],l))),d3,!1,$.bt(),!1)
else b5=d3
if(b.F(b0,1))b6=a0.h(0,"is")!=null?d2.J(a0.h(0,"is"),new A.c(a,"is"),1,A.h([0],l)):new A.E(new Float32Array(A.ae(A.h([0],l))),d3,!1,$.bt(),!1)
else b6=d3
d2.a5(12,a)
if(!a4)B.a.l(r,new A.W(new A.b5(b.F(b0,1),J.l(a0.h(0,d4),3),b1,a7,b2,b3,b4,b5,b6)))
break
case"tm":d2.P(a0,a,B.b3)
b7=a0.h(0,"m")
if(b7==null)b7=1
b=J.aH(b7)
if(!b.F(b7,1)&&!b.F(b7,2))d2.k(new A.c(a,"m"),"Trim mode")
a2=A.h([],s)
b8=new A.bJ(a2,d2.J(a0.h(0,"s"),new A.c(a,"s"),1,A.h([0],l)),d2.J(a0.h(0,"e"),new A.c(a,"e"),1,A.h([100],l)),d2.J(a0.h(0,"o"),new A.c(a,"o"),1,A.h([0],l)),b.F(b7,2),A.a_(j,i))
if(!a4){b9=A.h([],h)
new A.h2(d2,a,b9).$1(r)
B.a.ae(a2,new A.Y(b9,g.a(new A.h0()),f))
for(c0=0;c0<b9.length;++c0)b9[c0].a=new A.bo(b8,c0)}d2.a5(1,a)
break
case"fl":case"st":case"gf":case"gs":d2.P(a0,a,B.aN)
b=J.aH(a1)
c1=b.F(a1,"st")||b.F(a1,"gs")
if(c1)d2.y=!0
c2=c1?d2.f0(a0.h(0,d4),new A.c(a,d4)):d3
c3=a0.h(0,d7)
if(c3==null)c3=1
a2=J.aH(c3)
if(!a2.F(c3,1)&&!a2.F(c3,2))d2.k(new A.c(a,d7),"Fill rule")
c4=a0.h(0,"lc")
if(c4==null)c5=1
else c5=A.n(c4)?c4:d3
c4=a0.h(0,"lj")
if(c4==null)c6=1
else c6=A.n(c4)?c4:d3
if(c5==null||c5<1||c5>3||c6==null||c6<1||c6>3)d2.k(a,"Stroke cap/join")
c7=d2.J(a0.h(0,"c"),new A.c(a,"c"),3,A.h([0,0,0],l))
c7.f=!0
c8=d2.J(a0.h(0,"o"),new A.c(a,"o"),1,A.h([100],l))
c9=d2.J(a0.h(0,"w"),new A.c(a,"w"),1,A.h([1],l))
if(!a4){d2.a5(r.length+2,a)
c4=A.by(r,k)
a2=a2.F(c3,2)
d0=a0.h(0,"ml")
if(d0==null)d0=4
d0=d2.W(d0,new A.c(a,"ml"))
B.a.l(q,A.jI(c4,c7,c8,c9,c1,a2,c5,c6,d0,c2,b.F(a1,"gf")||b.F(a1,"gs")?d2.fg(a0,a):d3))}else d2.a5(2,a)
break
case"mm":d2.P(a0,a,B.aX)
b=a0.h(0,"mm")
if(b==null)b7=1
else b7=A.n(b)?b:d3
if(b7==null||b7<1||b7>5)d2.k(new A.c(a,"mm"),"Shape op mm mode "+A.y(a0.h(0,"mm")))
if(!a4&&r.length!==0){d2.a5(r.length+1,a)
d1=A.by(new A.de(r,o.a(new A.h1()),n),m)
B.a.j(r)
b=d1.length
if(b===1){if(b7!==3)B.a.l(r,B.a.gad(d1))}else if(b>1)B.a.l(r,new A.W(new A.aU(d1,b7)))}else{if(a4)B.a.j(r)
d2.a5(1,a)}break
default:d2.k(new A.c(a,"ty"),"Shape op "+A.y(a1))}}if(d==null){s=$.ja()
s=A.jJ(s,s,$.j8(),$.j9(),$.j7(),d3,d3,d3,d3)}else s=d
return A.jG(r,q,s)},
fh(a,b,c){return this.d2(a,b,c,0)},
f0(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(a==null)return null
if(!t.j.b(a))j.k(b,"Expected dash array")
s=A.h([],t.gC)
for(r=t.n,q=t.P,p=null,o=0;n=J.U(a),o<n.gm(a);++o){m=new A.c(b,o)
n=n.h(a,o)
if(!q.b(n))j.k(new A.c(b,o),"Expected object")
j.P(n,m,B.b2)
l=j.J(n.h(0,"v"),new A.c(m,"v"),1,A.h([0],r))
k=n.h(0,"n")
n=J.aH(k)
if(n.F(k,"o")){if(p!=null)j.k(m,"Duplicate dash offset")
p=l}else if(n.F(k,(s.length&1)===0?"d":"g"))B.a.l(s,l)
else j.k(new A.c(m,"n"),"Expected alternating dash/gap")}q=s.length
if(q===0)return null
if((q&1)===1)B.a.l(s,B.a.gar(s))
return A.kO(s,p==null?A.kL(A.h([0],r)):p)},
fg(a,b){var s,r,q,p,o,n,m,l,k=this
t.P.a(a)
s=k.au(0,a.h(0,"g"),new A.c(b,"g"))
k.P(s,new A.c(b,"g"),B.b5)
r=s.h(0,"p")
r=A.n(r)?r:null
if(r==null||r<=0)k.k(new A.c(new A.c(b,"g"),"p"),"Invalid gradient stop count")
q=t.n
p=k.dE(s.h(0,"k"),new A.c(new A.c(b,"g"),"k"),-1,A.h([],q),new A.h_(k,r))
if(!J.l(a.h(0,"t"),1)&&!J.l(a.h(0,"t"),2))k.k(new A.c(b,"t"),"Gradient type")
o=k.aF(a.h(0,"s"),new A.c(b,"s"),2,A.h([0,0],q),!0)
n=k.aF(a.h(0,"e"),new A.c(b,"e"),2,A.h([0,0],q),!0)
m=J.l(a.h(0,"t"),2)
l=a.h(0,"h")==null?null:k.J(a.h(0,"h"),new A.c(b,"h"),1,A.h([0],q))
return A.kQ(r,p,o,n,m,l,a.h(0,"a")==null?null:k.J(a.h(0,"a"),new A.c(b,"a"),1,A.h([0],q)))},
bz(a,b,c,d,e,f,g){var s,r,q,p,o=this
t.dg.a(d)
t.c.a(e)
if(a==null){s=A.nd(d)
return s}r=o.au(0,a,b)
o.P(r,b,B.G)
if(r.h(0,"a")!=null&&!J.l(r.h(0,"a"),0)&&!J.l(r.h(0,"a"),1))o.k(new A.c(b,"a"),"Invalid animated flag")
if(r.h(0,"x")!=null&&!J.l(r.h(0,"x"),""))o.k(new A.c(b,"x"),"Expressions")
q=new A.c(b,"k")
p=r.h(0,"k")
if(!J.l(r.h(0,"a"),1)){if(t.j.b(p)){s=J.U(p)
s=s.gaK(p)&&s.ga7(p) instanceof A.x&&J.ap(s.ga7(p),"t")!=null}else s=!1
s=!s}else s=!1
if(s)return new A.E(o.bo(p,q,c,g,e,null,0,0),null,!1,$.bt(),!1)
if(!t.j.b(p)||J.eV(p))o.k(q,"Expected keyframes")
return o.eT(p,q,c,g,f,e)},
J(a,b,c,d){return this.bz(a,b,c,d,null,!1,0)},
aF(a,b,c,d,e){return this.bz(a,b,c,d,null,e,0)},
dE(a,b,c,d,e){return this.bz(a,b,c,d,e,!1,0)},
fX(a,b,c,d,e){return this.bz(a,b,c,d,null,!1,e)},
cc(a,b,c,d){var s
A.j(c)
if(b==null)return new Float32Array(c)
if(c!==d){s=a.a
s.toString
this.k(s,"Morph topology/component count changes")}return b},
bo(a,b,c,d,e,f,g,h){var s,r,q,p,o,n=this
t.c.a(e)
if(e!=null)return e.$5(a,b,f,g,h)
if(f==null)s=new Float32Array(c)
else s=f
if(t.j.b(a)){r=J.U(a)
if(r.gm(a)<c)n.k(b,"Expected "+c+" components")
for(q=0;q<c;++q){p=g+q
o=n.bF(r.h(a,q),b,q)
s.$flags&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(c===2&&r.gm(a)>2&&n.W(r.h(a,2),b)!==d)n.k(b,"Non-planar component")}else{if(c!==1)n.k(b,"Expected "+c+" components")
r=n.bF(a,b,0)
s.$flags&2&&A.d(s)
if(!(g>=0&&g<s.length))return A.a(s,g)
s[g]=r}return s},
eT(e3,e4,e5,e6,e7,e8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9=this,e0=null,e1="Expected object",e2=t.j
e2.a(e3)
t.c.a(e8)
s=J.ca(e3)
r=s.gar(e3)
q=t.P
if(q.b(r)&&r.h(0,"e")!=null&&!J.l(r.h(0,"h"),1))d9.k(new A.c(new A.c(e4,s.gm(e3)-1),"e"),"Missing terminal keyframe")
p=s.gm(e3)
o=new Float64Array(p)
n=p*3
m=new Int32Array(n)
for(l=s.gG(e3),k=0,j=0,i=!1;l.v();){h=l.gC()
if(!q.b(h))continue
if(h.h(0,"e")!=null)++k
if(h.h(0,"i")!=null&&h.h(0,"o")!=null&&!J.l(h.h(0,"h"),1))++j
i=B.u.bN(i,h.h(0,"to")!=null)}l=j*(e7?8:4)
g=new Float64Array(l)
if(i)f=new Float32Array(p*4)
else f=e0
e=A.et()
d=A.et()
c=A.et()
b=A.et()
for(a=2*p,a0=p-1,a1=p+k,a2=d9.a.a,a3=e5===2,a4=p,a5=0,a6=0,a7=0;a7<s.gm(e3);++a7){a8=new A.c(e4,a7)
a9=s.h(e3,a7)
if(!q.b(a9))d9.k(a8,e1)
d9.P(a9,a8,B.aQ)
b0=a9.h(0,"to")
b1=a9.h(0,"ti")
b2=b0==null
b3=!b2
if(b3)d9.dL(b0,"to",e5,a8,f,a7*4)
b4=b1==null
if(!b4)d9.dL(b1,"ti",e5,a8,f,a7*4+2)
if(b2!==b4)d9.k(a8,"Incomplete spatial tangents")
b5=d9.cv(a9.h(0,"t"),a8,"t")
b2=a7===0
if(!b2){b4=a7-1
if(!(b4>=0&&b4<p))return A.a(o,b4)
b4=b5<=o[b4]}else b4=!1
if(b4)d9.k(a8,"Keyframe times must increase")
if(!(a7<p))return A.a(o,a7)
o[a7]=b5
b6=a9.h(0,"s")
b7=a9.h(0,"e")
if(b2){if(b6==null)d9.k(a8,"Missing initial keyframe value")
b8=d9.bo(b6,new A.c(a8,"s"),e5,e6,e8,e0,0,0)
if(d.b!==d)A.z(A.fb(""))
d.b=b8
if(c.b!==c)A.z(A.fb(""))
b2=c.b=b8.length
if(a2)b4=b2>=32
else b4=!1
if(b4)b2=(b2+3&4294967292)>>>0
if(b.b!==b)A.z(A.fb(""))
b.b=b2
b2=new Float32Array(a1*b2)
if(e.b!==e)A.z(A.fb(""))
e.b=b2
b4=c.b
if(b4===c)A.z(A.aq(""))
B.k.A(b2,0,b4,b8)}else{b2=b.b
if(b2===b)A.z(A.aq(""))
if(typeof b2!=="number")return A.au(b2)
b9=a7*b2
if(b6==null){b2=e.b
if(b2===e)A.z(A.aq(""))
b4=c.b
if(b4===c)A.z(A.aq(""))
if(typeof b4!=="number")return A.au(b4)
J.mj(b2,b9,b9+b4,b2,a6)}else{b2=e.b
if(b2===e)A.z(A.aq(""))
b4=c.b
if(b4===c)A.z(A.aq(""))
d9.bo(b6,new A.c(a8,"s"),e5,e6,e8,b2,b9,b4)}}c0=J.l(a9.h(0,"h"),1)
c1=(c0?1:0)|8
if(b3)c1|=4
b2=b.b
if(b2===b)A.z(A.aq(""))
if(typeof b2!=="number")return A.au(b2)
a6=a7*b2
if(b7!=null){c2=a4+1
b9=a4*b2
b2=e.b
if(b2===e)A.z(A.aq(""))
b3=c.b
if(b3===c)A.z(A.aq(""))
d9.bo(b7,new A.c(a8,"e"),e5,e6,e8,b2,b9,b3)
b2=p+a7
m.$flags&2&&A.d(m)
if(!(b2>=0&&b2<n))return A.a(m,b2)
m[b2]=b9
c1=(c1|2)>>>0
a6=b9
a4=c2}else{b3=Math.min(a7+1,a0)
B.f.p(m,p+a7,b3*b2)}b2=a+a7
if(!(b2>=0&&b2<n))return A.a(m,b2)
m[b2]=a5
if(!c0&&a9.h(0,"o")!=null&&a9.h(0,"i")!=null){b2=a9.h(0,"o")
if(!q.b(b2))d9.k(new A.c(a8,"o"),e1)
a9=a9.h(0,"i")
if(!q.b(a9))d9.k(new A.c(a8,"i"),e1)
c3=b2.h(0,"x")
c4=b2.h(0,"y")
c5=a9.h(0,"x")
c6=a9.h(0,"y")
c7=d9.bq(c3,a8)
c8=d9.bq(c4,a8)
c9=d9.bq(c5,a8)
d0=d9.bq(c6,a8)
d1=Math.max(Math.max(c7,c8),Math.max(c9,d0))
a9=!1
if(d1!==1){b2=c.b
if(b2===c)A.z(A.aq(""))
if(d1!==b2)a9=!(a3&&d1===3)}if(a9)d9.k(a8,"Easing component count")
a9=!0
if(c7===1||c7===d1)if(c8===1||c8===d1)if(c9===1||c9===d1)a9=!(d0===1||d0===d1)
if(a9)d9.k(a8,"Easing component mismatch")
if(e7){a9=c.b
if(a9===c)A.z(A.aq(""))}else{a9=c.b
if(a9===c)A.z(A.aq(""))
a9=Math.min(A.lz(a9),1)}d2=Math.min(A.lz(a9),d1)
c1=(c1|d2<<4)>>>0
for(a9=e2.b(c6),b2=e2.b(c5),b3=e2.b(c4),b4=e2.b(c3),d3=0;d3<d2;++d3){if(b4){d4=J.U(c3)
d4=d4.h(c3,d4.gm(c3)===1?0:d3)}else d4=c3
d5=B.c.E(A.dI(d4),0,1)
if(b3){d4=J.U(c4)
d4=d4.h(c4,d4.gm(c4)===1?0:d3)}else d4=c4
A.dI(d4)
if(b2){d6=J.U(c5)
d6=d6.h(c5,d6.gm(c5)===1?0:d3)}else d6=c5
d7=B.c.E(A.dI(d6),0,1)
if(a9){d6=J.U(c6)
d6=d6.h(c6,d6.gm(c6)===1?0:d3)}else d6=c6
A.dI(d6)
d8=a5+1
if(!(a5>=0&&a5<l))return A.a(g,a5)
g[a5]=d5
a5=d8+1
if(!(d8>=0&&d8<l))return A.a(g,d8)
g[d8]=d4
d8=a5+1
if(!(a5>=0&&a5<l))return A.a(g,a5)
g[a5]=d7
a5=d8+1
if(!(d8>=0&&d8<l))return A.a(g,d8)
g[d8]=d6
if(d5!==d4||d7!==d6)c1=(c1&4294967287)>>>0}}if(!(a7<n))return A.a(m,a7)
m[a7]=c1}if(p===1)return new A.E(d.aZ(),e0,!1,$.bt(),!1)
e2=c.aZ()
s=b.aZ()
q=e.aZ()
if(a5===l)n=g
else{n=new Float64Array(a5)
B.e.A(n,0,a5,g)}l=f==null||e2<2?e0:A.ku(p,e0,!1,t.cn)
return new A.E(e0,new A.f9(o,e2,s,m,q,n,f,l,e0),a2,new Float32Array(e2),!1)},
dL(a,b,c,d,e,f){var s,r,q,p,o=this
if(!t.j.b(a)||J.aI(a)<2)o.k(new A.c(d,b),"Invalid spatial tangent")
if(c!==2&&J.mc(a,new A.h6()))o.k(new A.c(d,b),"Spatial tangent on non-position")
s=J.U(a)
r=o.bE(s.h(a,0),d)
q=o.bE(s.h(a,1),d)
if(e!=null){e.$flags&2&&A.d(e)
s=e.length
if(!(f<s))return A.a(e,f)
e[f]=r
p=f+1
if(!(p<s))return A.a(e,p)
e[p]=q}},
bq(a,b){var s,r
if(!t.j.b(a)){this.W(a,b)
return 1}for(s=J.ca(a),r=s.gG(a);r.v();)this.W(r.gC(),b)
return s.gm(a)}}
A.h7.prototype={
$1(a){var s,r,q
t.C.a(a)
s=a.k1
if(s===$){if(a.Q===0){r=a.f
r=r==null?null:r.ge9()
q=r===!0}else q=!0
a.k1!==$&&A.P()
s=a.k1=q}return s},
$S:13}
A.h8.prototype={
$1(a){var s=this
return t.C.a(a).b7(s.a,s.b,s.d,s.c)},
$S:13}
A.fY.prototype={
$2$dimensions(a,b){var s,r,q=this,p=new A.c(new A.c(q.b,"ef"),a),o=q.a,n=o.au(0,J.ap(q.c,a),p)
o.P(n,p,B.F)
s=n.h(0,"ty")
r=q.d
if(!(a>=0&&a<r.length))return A.a(r,a)
if(!J.l(s,r[a])||n.h(0,"v")==null)o.k(p,"Invalid effect parameter")
return o.J(n.h(0,"v"),new A.c(p,"v"),b,A.h([],t.n))},
$1(a){return this.$2$dimensions(a,1)},
$S:36}
A.fZ.prototype={
$2(a,b){var s,r=this.b.$1(a)
if(r.a!=null){s=r.q(0)
if(0>=s.length)return A.a(s,0)
s=s[0]!==b}else s=!0
if(s)this.a.k(new A.c(new A.c(new A.c(this.c,"ef"),a),"v"),"Unsupported effect parameter value")},
$S:12}
A.fX.prototype={
$1(a){return J.l(J.ap(a,"ind"),this.a)},
$S:14}
A.h3.prototype={
$2(a,b){var s=this.a,r=this.c,q=s.J(this.b.h(0,a),new A.c(r,a),1,A.h([b],t.n))
if(q.a==null)s.k(new A.c(r,a),"Animated Inner Shadow")
s=q.q(0)
if(0>=s.length)return A.a(s,0)
return s[0]},
$S:38}
A.h4.prototype={
$5(b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8="Invalid path topology",a9=t.j
if(a9.b(b0)){s=J.U(b0)
s=s.gm(b0)===1&&s.ga7(b0) instanceof A.x}else s=!1
if(s)b0=J.mh(b0)
s=this.b
r=s.au(0,b0,b1)
s.P(r,b1,B.aO)
q=r.h(0,"c")
if(!A.b_(q))s.k(new A.c(b1,"c"),"Expected closed flag")
p=this.a
o=p.b
if(o==null){p.b=q
o=q}p.c=B.u.bN(p.c,q!==o)
o=b1.a
n=o==null?null:o.b
if(A.n(n)){m=p.a
if(m==null){o=J.aI(a9.a(J.ap(this.c,"k")))
m=p.a=new Uint8Array(o*2)}p=b1.b==="e"?1:0
p=n*2+p
o=q?1:2
m.$flags&2&&A.d(m)
if(!(p>=0&&p<m.length))return A.a(m,p)
m[p]=o}l=r.h(0,"v")
k=r.h(0,"i")
j=r.h(0,"o")
if(l instanceof A.ck&&k instanceof A.ck&&j instanceof A.ck){i=l.b
if(i!==k.b||i!==j.b)s.k(b1,a8)
h=s.cc(b1,b2,i*6,b4)
g=l.a
f=k.a
e=j.a
for(a9=g.length,p=f.length,o=e.length,d=0;d<i;++d){c=d*2
b=b3+d*6
if(!(c<a9))return A.a(g,c)
a=g[c]
a0=c+1
if(!(a0<a9))return A.a(g,a0)
a1=g[a0]
if(!(c<p))return A.a(f,c)
a2=f[c]
if(!(a0<p))return A.a(f,a0)
a3=f[a0]
if(!(c<o))return A.a(e,c)
a4=e[c]
if(!(a0<o))return A.a(e,a0)
a5=e[a0]
if(!isFinite(a)||!isFinite(a1)||!isFinite(a2)||!isFinite(a3)||!isFinite(a4)||!isFinite(a5))s.k(b1,"Number exceeds float32 range")
h.$flags&2&&A.d(h)
a0=h.length
if(!(b>=0&&b<a0))return A.a(h,b)
h[b]=a
a6=b+1
if(!(a6<a0))return A.a(h,a6)
h[a6]=a1
a6=b+2
if(!(a6<a0))return A.a(h,a6)
h[a6]=a2
a6=b+3
if(!(a6<a0))return A.a(h,a6)
h[a6]=a3
a6=b+4
if(!(a6<a0))return A.a(h,a6)
h[a6]=a4
a6=b+5
if(!(a6<a0))return A.a(h,a6)
h[a6]=a5}return h}p=!0
if(a9.b(l))if(a9.b(k))if(a9.b(j)){a9=J.U(l)
a9=a9.gm(l)!==J.aI(k)||a9.gm(l)!==J.aI(j)}else a9=p
else a9=p
else a9=p
if(a9)s.k(b1,a8)
a9=J.U(l)
h=s.cc(b1,b2,a9.gm(l)*6,b4)
a7=new A.h5(s,b1,h)
for(d=0;d<a9.gm(l);++d){b=b3+d*6
a7.$2(a9.h(l,d),b)
a7.$2(J.ap(k,d),b+2)
a7.$2(J.ap(j,d),b+4)}return h},
$S:15}
A.h5.prototype={
$2(a,b){var s,r,q,p,o,n,m=this
if(!t.j.b(a)||J.aI(a)!==2)m.a.k(m.b,"Expected 2D path point")
s=m.c
r=m.a
q=J.U(a)
p=m.b
o=r.bE(q.h(a,0),p)
s.$flags&2&&A.d(s)
n=s.length
if(!(b>=0&&b<n))return A.a(s,b)
s[b]=o
o=b+1
p=r.bE(q.h(a,1),p)
if(!(o<n))return A.a(s,o)
s[o]=p},
$S:40}
A.h2.prototype={
$1(a){var s,r,q,p,o,n,m=this
t.cH.a(a)
for(s=a.length,r=m.a,q=m.b,p=m.c,o=0;o<a.length;a.length===s||(0,A.a4)(a),++o){n=a[o]
r.a5(1,q)
if(n instanceof A.W)B.a.l(p,n)
if(n instanceof A.a8)m.$1(n.a)}},
$S:41}
A.h0.prototype={
$1(a){return t.bD.a(a).a},
$S:42}
A.h1.prototype={
$1(a){t.u.a(a)
return!(a instanceof A.a8)||a.gea()},
$S:1}
A.h_.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=this
if(t.j.b(a)){s=J.U(a)
r=k.b*4
s=s.gm(a)<r||(s.gm(a)-r&1)===1}else s=!0
if(s)k.a.k(b,"Invalid gradient stops")
s=k.a
r=J.U(a)
q=s.cc(b,c,r.gm(a),e)
for(p=k.b,o=0;o<r.gm(a);++o){n=s.bF(r.h(a,o),b,o)
if(o<p*4&&B.b.S(o,4)!==0){m=A.aZ(n)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}l=d+o
q.$flags&2&&A.d(q)
if(!(l>=0&&l<q.length))return A.a(q,l)
q[l]=n}return q},
$S:15}
A.h6.prototype={
$1(a){return!J.l(a,0)},
$S:14}
A.he.prototype={
ci(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h
t.ew.a(d)
t.be.a(e)
s=t.P
if(s.b(a)){r=a.h(0,"x")
if(typeof r=="string"&&r.length!==0){if(f){q=$.kc()
q=q.b.test(r)}else q=!1
if(q)return
for(q=d.length,p=c,o=0;o<q;++o){n=d[o]
p=A.n(n)?new A.c(p,n):new A.c(p,A.C(n))}if(this.fO(a,r,b,p,e==null?new A.c1(t.ao):e))return}for(q=a.gaf(),q=q.gG(q),m=t.j,l=t.h;q.v();){k=q.gC()
if(k==="k")continue
j=a.h(0,k)
if(!s.b(j))i=!m.b(j)||l.b(j)
else i=!1
if(i)continue
B.a.l(d,k)
this.ci(j,b,c,d,e,k==="ks"&&J.l(a.h(0,"ty"),"sh"))
if(0>=d.length)return A.a(d,-1)
d.pop()}}else{q=t.j
if(q.b(a)&&!t.h.b(a))for(m=J.U(a),l=t.h,h=0;h<m.gm(a);++h){j=m.h(a,h)
if(!s.b(j))k=!q.b(j)||l.b(j)
else k=!1
if(k)continue
B.a.l(d,h)
this.dJ(j,b,c,d,e)
if(0>=d.length)return A.a(d,-1)
d.pop()}}},
h_(a,b,c,d){return this.ci(a,b,c,d,null,!1)},
dJ(a,b,c,d,e){return this.ci(a,b,c,d,e,!1)},
fO(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
t.P.a(a0)
t.bC.a(a4)
if(!a4.l(0,a0))b.a.k(a3,"Cyclic expression reference")
try{i=$.m5()
if(i.b.test(a1)){a0.B(0,"x")
return!0}s=new A.c(a3,"x")
r=$.m3().e4(a1)
if(r==null)b.a.k(s,"Unsupported expression syntax")
q=a2
p=null
i=$.kd()
h=r.b
if(1>=h.length)return A.a(h,1)
h=h[1]
h.toString
h=i.dM(0,h)
h=new A.cp(h.a,h.b,h.c)
i=t.j
g=t.d
f=b.a
while(h.v()){e=h.d
o=e==null?g.a(e):e
d=o.b
if(1>=d.length)return A.a(d,1)
d=d[1]
d.toString
n=d
d=$.m4()
c=A.C(n)
m=d.b.test(c)?B.y.dZ('"'+A.y(n)+'"',a):n
p=b.ce(q,"nm",A.C(m))
if(p==null)f.k(s,"Missing/ambiguous content reference")
q=i.a(i.b(p.h(0,"it"))?p.h(0,"it"):B.B)}l=null
i=r.b
if(2>=i.length)return A.a(i,2)
switch(i[2]){case"transform.scale":i=b.ce(q,"ty","tr")
l=i==null?a:i.h(0,"s")
break
case"transform.rotation":i=b.ce(q,"ty","tr")
l=i==null?a:i.h(0,"r")
break
default:i=p
l=i==null?a:J.ap(i,"o")
break}k=l
j=f.au(0,k,s)
if(j===a0){a0.B(0,"x")
return!0}b.dJ(j,a2,s,A.h([],t.f),a4)
a0.j(0)
a0.ae(0,j)
return!1}finally{a4.B(0,a0)}},
ce(a,b,c){var s,r,q,p
for(s=J.ce(a),r=t.P,q=null;s.v();){p=s.gC()
if(!r.b(p)||!J.l(p.h(0,b),c))continue
if(q!=null)return null
q=p}return q}}
A.hY.prototype={
cD(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.au(0,a,b),i=l.c,h=i.h(0,j)
if(h!=null)return h
n=J.ap(j,"x")
s=typeof n=="string"?$.kc().e4(n):null
if(s==null){k=k.dg(j,b)
i.p(0,j,k)
return k}r=new A.c(b,"x")
k.P(j,b,B.G)
if(J.ap(j,"a")!=null&&!J.l(J.ap(j,"a"),0)&&!J.l(J.ap(j,"a"),1))k.k(new A.c(b,"a"),"Invalid animated flag")
m=l.d
if(!m.l(0,j))k.k(r,"Cyclic path reference")
try{q=null
p=null
o=l.fW(s,r)
q=o.a
p=o.b
k=l.cD(q,p)
i.p(0,j,k)
return k}finally{m.B(0,j)}},
fW(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=a.b
if(1>=i.length)return A.a(i,1)
s=i[1]
s.toString
r=j.da(j.b,s,B.n,b,"layer")
q=r.a
if(!J.l(q.h(0,"ty"),4))j.a.k(b,"Path reference needs a shape layer")
p=q.h(0,"shapes")
o=new A.c(r.b,"shapes")
s=$.kd()
if(2>=i.length)return A.a(i,2)
i=i[2]
i.toString
i=s.dM(0,i)
i=new A.cp(i.a,i.b,i.c)
s=t.d
while(i.v()){n=i.d
m=(n==null?s.a(n):n).b
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
l=j.da(p,m,o,b,"content")
q=l.a
o=l.b
p=J.l(q.h(0,"ty"),"gr")?q.h(0,"it"):null
if(p!=null)o=new A.c(o,"it")}k=q.h(0,"ks")
if(!J.l(q.h(0,"ty"),"sh")||!t.P.b(k))j.a.k(b,"Path reference needs a B\xe9zier path")
return new A.N(k,new A.c(o,"ks"))},
da(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(t.j.b(a)){for(s=J.U(a),r=t.P,q=this.a,p="Ambiguous "+e+" reference: "+b,o=null,n=0,m=0;m<s.gm(a);++m){l=s.h(a,m)
if(r.b(l)&&J.l(l.h(0,"nm"),b)){if(o!=null)q.k(d,p)
n=m
o=l}}if(o!=null)return new A.N(o,new A.c(c,n))}this.a.k(d,"Missing "+e+" reference: "+b)}}
A.ey.prototype={
a_(a,b,c){var s
A.oT(c,t.K,"T","_copy")
s=c.a(this.b.hC(c.a(a),c.i("0()").a(b)))
return s},
D(a){var s=t.A
s.a(a)
if(a.a!=null)return a
return this.a_(a,new A.hs(a),s)},
ej(a){return this.a_(a,new A.ht(this,a),t.d1)},
cJ(a){var s=this,r=t.u
r.a(a)
if(a instanceof A.a8)return s.bM(a)
if(a instanceof A.W)return s.a_(a,new A.hm(s,a),r)
if(a instanceof A.bo)return s.a_(a,new A.hn(s,a),r)
if(a instanceof A.aU)return s.a_(a,new A.ho(s,a),r)
if(a instanceof A.at)return s.a_(a,new A.hp(s,a),r)
if(a instanceof A.aW)return s.a_(a,new A.hq(s,a),r)
if(a instanceof A.b5)return s.a_(a,new A.hr(s,a),r)
throw A.f(A.aF("Unknown compiled geometry"))},
hf(a){var s=t.G
s.a(a)
if(a instanceof A.a8)return this.bM(a)
if(a instanceof A.bn)return this.a_(a,new A.hg(this,a),s)
throw A.f(A.aF("Unknown compiled paint"))},
bM(a){return this.a_(a,new A.hi(this,a),t.eV)},
ep(a){return this.a_(a,new A.hh(this,a),t.I)},
hQ(a,b){return this.a_(b,new A.hu(this,b),t.e_)},
h4(a){return this.a_(a,new A.hf(this,a),t.bo)},
hz(a){var s=t.J
s.a(a)
return this.a_(a,new A.hk(this,a),s)},
cu(a){var s=t.C
s.a(a)
return this.a_(a,new A.hj(this,a),s)},
cG(a){return this.a_(a,new A.hl(this,a),t.E)}}
A.hs.prototype={
$0(){var s=this.a,r=s.d.length
if(r===0)r=$.bt()
else r=new Float32Array(r)
return new A.E(s.a,s.b,s.c,r,s.f)},
$S:49}
A.ht.prototype={
$0(){var s,r,q=null,p=this.a,o=this.b,n=p.D(o.a),m=p.D(o.b),l=p.D(o.c),k=p.D(o.d),j=p.D(o.e),i=o.f
i=i==null?q:p.D(i)
s=o.r
s=s==null?q:p.D(s)
r=o.w
r=r==null?q:p.D(r)
o=o.x
return A.jJ(n,m,l,k,j,i,s,r,o==null?q:p.D(o))},
$S:50}
A.hm.prototype={
$0(){return new A.W(this.a.cJ(this.b.a))},
$S:51}
A.hn.prototype={
$0(){var s=this.b
return new A.bo(this.a.hQ(0,s.a),s.b)},
$S:52}
A.ho.prototype={
$0(){var s=this.b,r=s.a,q=A.a3(r),p=q.i("Y<1,A>")
r=A.by(new A.Y(r,q.i("A(1)").a(this.a.gbe()),p),p.i("ab.E"))
r.$flags=1
return A.nn(r,s.b)},
$S:53}
A.hp.prototype={
$0(){var s=this.b
return new A.at(this.a.D(s.e),s.f,s.r,s.w)},
$S:54}
A.hq.prototype={
$0(){var s=this.b,r=this.a
return new A.aW(s.e,s.f,r.D(s.r),r.D(s.w),r.D(s.x))},
$S:55}
A.hr.prototype={
$0(){var s,r=this.b,q=this.a,p=q.D(r.r),o=q.D(r.w),n=q.D(r.x),m=q.D(r.y),l=q.D(r.z),k=r.Q
k=k==null?null:q.D(k)
s=r.as
q=s==null?null:q.D(s)
return new A.b5(r.e,r.f,p,o,n,m,l,k,q)},
$S:56}
A.hg.prototype={
$0(){var s,r,q,p=this.b,o=p.a,n=this.a,m=A.a3(o),l=m.i("Y<1,A>")
o=A.by(new A.Y(o,m.i("A(1)").a(n.gbe()),l),l.i("ab.E"))
o.$flags=1
m=n.D(p.b)
l=n.D(p.c)
s=n.D(p.d)
r=p.y
r=r==null?null:n.ep(r)
q=p.z
n=q==null?null:n.h4(q)
return A.jI(o,m,l,s,p.e,p.f,p.r,p.w,p.x,n,r)},
$S:86}
A.hi.prototype={
$0(){var s,r=this.b,q=r.a,p=this.a,o=A.a3(q),n=o.i("Y<1,A>")
q=A.by(new A.Y(q,o.i("A(1)").a(p.gbe()),n),n.i("ab.E"))
q.$flags=1
o=r.b
n=A.a3(o)
s=n.i("Y<1,aM>")
o=A.by(new A.Y(o,n.i("aM(1)").a(p.ghe()),s),s.i("ab.E"))
o.$flags=1
return A.jG(q,o,p.ej(r.c))},
$S:58}
A.hh.prototype={
$0(){var s,r=this.b,q=this.a,p=q.D(r.c),o=q.D(r.d),n=q.D(r.e),m=r.f
m=m==null?null:q.D(m)
s=r.r
q=s==null?null:q.D(s)
return A.kQ(r.a,p,o,n,r.w,m,q)},
$S:59}
A.hu.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a3(r),o=p.i("Y<1,A>")
r=A.by(new A.Y(r,p.i("A(1)").a(q.gbe()),o),o.i("ab.E"))
return A.ny(r,q.D(s.b),q.D(s.c),q.D(s.d),s.e)},
$S:60}
A.hf.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a3(r),o=p.i("Y<1,E>")
r=A.by(new A.Y(r,p.i("E(1)").a(q.ghO()),o),o.i("ab.E"))
return A.kO(r,q.D(s.b))},
$S:61}
A.hk.prototype={
$0(){var s=this.a,r=this.b,q=r.a,p=s.D(q.e),o=s.D(r.c),n=r.e
s=n==null?null:s.D(n)
return A.nm(new A.at(p,q.f,q.r,q.w),r.b,o,r.d,s)},
$S:62}
A.hj.prototype={
$0(){var s,r,q,p,o,n=null,m=this.a,l=this.b,k=m.ej(l.a),j=l.b
j=j==null?n:m.bM(j)
s=l.f
s=s==null?n:m.cG(s)
r=l.x
r=r==null?n:m.D(r)
q=l.z
if(q==null)q=n
else{p=A.a3(q)
o=p.i("Y<1,ac>")
q=A.by(new A.Y(q,p.i("ac(1)").a(m.ghy()),o),o.i("ab.E"))}p=l.at
p=p==null?n:new A.ex(m.D(p.a),m.D(p.b))
o=l.as
o=o==null?n:A.kR(o.a,o.b,o.c)
r=A.kS(k,j,l.c,l.d,l.e,l.Q,s,p,o,q,l.y,l.r,l.w,r,l.ax)
k=l.db
r.db=k==null?n:m.cu(k)
r.ch=l.ch
return r},
$S:63}
A.hl.prototype={
$0(){var s,r,q,p,o=this.b,n=A.jE(o.a),m=o.b
m===$&&A.Q()
n.b=m
m=o.c
m===$&&A.Q()
n.c=m
m=o.d
m===$&&A.Q()
n.d=m
m=o.e
m===$&&A.Q()
n.e=m
m=o.f
m===$&&A.Q()
n.f=m
n.x=o.x
n.y=o.y
m=n.w
o=o.w
s=this.a
r=A.a3(o)
B.a.ae(m,new A.Y(o,r.i("a9(1)").a(s.ghv()),r.i("Y<1,a9>")))
for(q=0;q<o.length;++q){p=o[q].ay
if(p!=null){if(!(q<m.length))return A.a(m,q)
m[q].ay=s.cu(p)}}return n},
$S:64}
A.bk.prototype={
gho(){var s,r=!1
if(this.w){s=this.f
if(s!=null)if(s.a!=null){r=s.q(0)
if(0>=r.length)return A.a(r,0)
r=r[0]!==0}else r=!0}return r},
hl(a,b,c){var s,r,q,p,o=this.f
if(o==null)o=null
else{o=o.q(a)
if(0>=o.length)return A.a(o,0)
o=o[0]}s=(o==null?0:o)*0.01
if(s===0)return null
if(s<=-1)r=-0.99
else r=s>=1?0.99:s
o=Math.atan2(c,b)
q=this.r
if(q==null)q=null
else{q=q.q(a)
if(0>=q.length)return A.a(q,0)
q=q[0]}p=o+(q==null?0:q)*3.141592653589793/180
return new A.N(Math.cos(p)*r,Math.sin(p)*r)},
eS(a,b){var s,r,q,p,o,n,m
if(this.b===0)return 1
s=this.a*4
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
if(b<=a[s]){q=s+1
if(!(q<r))return A.a(a,q)
return a[q]}for(p=s+2;p<r;p+=2){q=a[p]
if(b<=q){o=a[p-2]
n=q-o
m=n===0?0:(b-o)/n
q=a[p-1]
o=p+1
if(!(o<r))return A.a(a,o)
return q+(a[o]-q)*m}}return B.k.gar(a)}}
A.W.prototype={
gH(){return this.a.gH()},
ga4(){return this.a.ga4()},
a6(a){return this.a.a6(a)},
$iA:1}
A.bo.prototype={
gH(){return this.a.gH()},
ga4(){return this.a.gH()},
a6(a){var s=this.a.a,r=this.b
if(!(r<s.length))return A.a(s,r)
return s[r].a6(a)},
$iA:1}
A.bJ.prototype={
gH(){var s,r=this,q=r.f
if(q===$){s=r.b.a!=null&&r.c.a!=null&&r.d.a!=null&&B.a.ab(r.a,new A.i4())
r.f!==$&&A.P()
q=r.f=s}return q}}
A.i4.prototype={
$1(a){return t.u.a(a).ga4()},
$S:1}
A.ct.prototype={
gH(){var s,r=this,q=r.e
if(q===$){s=r.b.a!=null&&B.a.ab(r.a,new A.h9())
r.e!==$&&A.P()
q=r.e=s}return q}}
A.h9.prototype={
$1(a){return t.A.a(a).a!=null},
$S:65}
A.c4.prototype={
gd9(){var s=this.y
if(s==null){s=new Float64Array(16)
s[10]=1
s[15]=1
this.y=s}return s},
gaT(){var s,r,q=this,p=null,o=q.at
if(o===$){s=!1
if(q.a.a!=null)if(q.b.a!=null){if(q.c.a!=null)if(q.d.a!=null){r=q.w
r=r==null?p:r.a!=null
if(r!==!1){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.f
r=r==null?p:r.a!=null
if(r!==!1){r=q.r
r=r==null?p:r.a!=null
r=r!==!1}else r=s}else r=s}else r=s}else r=s
else r=s
s=r}o=q.at=s}return o},
gct(){var s,r=this,q=r.ax
if(q===$){s=A.jK(r.c,100,100)&&A.eH(r.d,0)&&A.eH(r.w,0)
r.ax!==$&&A.P()
q=r.ax=s}return q},
gaB(){var s,r,q=this,p=q.ay
if(p===$){s=!1
if(q.gct())if(A.jK(q.a,0,0)){r=q.f
if(r==null&&q.r==null)r=A.jK(q.b,0,0)
else r=A.eH(r,0)&&A.eH(q.r,0)
s=r}q.ay!==$&&A.P()
p=q.ay=s}return p},
gH(){var s,r=this,q=r.ch
if(q===$){s=r.gaT()&&r.e.a!=null
r.ch!==$&&A.P()
q=r.ch=s}return q},
gcq(){var s,r=this,q=r.CW
if(q===$){s=A.eH(r.e,100)
r.CW!==$&&A.P()
r.CW=s
q=s}return q},
d_(a){var s,r,q,p,o=this
if(o.as!==a)s=o.gaT()&&!isNaN(o.as)
else s=!0
if(s)return
o.as=a
r=o.a.q(a)
s=o.f
q=s==null
p=q||o.r==null?o.b.q(a):null
if(q)s=null
else{s=s.q(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(0>=p.length)return A.a(p,0)
s=p[0]}q=r.length
if(0>=q)return A.a(r,0)
o.z=s-r[0]
s=o.r
if(s==null)s=null
else{s=s.q(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}if(1>=q)return A.a(r,1)
o.Q=s-r[1]},
ee(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null
if(a4.as!==a6)s=a4.gaT()&&!isNaN(a4.as)
else s=!0
if(s)return a4.gd9()
a4.as=a6
r=a4.gd9()
q=a4.a.q(a6)
p=a4.b.q(a6)
o=a4.c.q(a6)
s=a4.d.q(a6)
if(0>=s.length)return A.a(s,0)
n=s[0]
s=Math.abs(n)<0.00001
m=s?1:Math.cos(n*3.141592653589793/180)
l=s?0:Math.sin(n*3.141592653589793/180)
s=o.length
if(0>=s)return A.a(o,0)
k=o[0]/100
if(1>=s)return A.a(o,1)
j=o[1]/100
r.$flags&2&&A.d(r)
r[0]=m*k
r[1]=l*k
r[4]=-l*j
r[5]=m*j
s=a4.w
if(s==null)i=a5
else{s=s.q(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]
i=s}if(i==null)i=0
if(i!==0){s=a4.x
if(s==null)s=a5
else{s=s.q(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]}h=(90-(s==null?0:s))*3.141592653589793/180
g=Math.cos(h)
f=Math.sin(h)
e=Math.tan(i*3.141592653589793/180)
s=e*g
d=s*f
c=1+d
b=-e*f*f
a=s*g
a0=1-d
r[0]=(m*c-l*b)*k
r[1]=(l*c+m*b)*k
r[4]=(m*a-l*a0)*j
r[5]=(l*a+m*a0)*j}s=a4.f
if(s==null)s=a5
else{s=s.q(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(0>=p.length)return A.a(p,0)
s=p[0]}d=r[0]
a1=q.length
if(0>=a1)return A.a(q,0)
a2=q[0]
a3=r[4]
if(1>=a1)return A.a(q,1)
r[12]=s-d*a2-a3*q[1]
a3=a4.r
if(a3==null)s=a5
else{s=a3.q(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}r[13]=s-r[1]*q[0]-r[5]*q[1]
return r},
cA(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
if(b.gaB())return a
if(b.gct()){b.d_(a0)
s=b.z
if(Math.abs(s)<0.00001&&Math.abs(b.Q)<0.00001)s=a
else{r=b.Q
r=new A.aD(a.a+s,a.b+r,a.c+s,a.d+r)
s=r}return s}q=b.ee(a0)
p=q[0]
o=q[1]
n=q[4]
m=q[5]
s=a.a
r=a.c
l=(s+r)*0.5
k=a.b
j=a.d
i=(k+j)*0.5
h=(r-s)*0.5
g=(j-k)*0.5
f=p*l+n*i+q[12]
e=o*l+m*i+q[13]
d=Math.abs(p)*h+Math.abs(n)*g
c=Math.abs(o)*h+Math.abs(m)*g
return new A.aD(f-d,e-c,f+d,e+c)}}
A.ac.prototype={
gH(){var s,r,q=this,p=q.f
if(p===$){s=!1
if(q.a.e.a!=null)if(q.c.a!=null){r=q.e
r=r==null?null:r.a!=null
r=r!==!1
s=r}p=q.f=s}return p},
gbA(){if(!this.d){var s=this.b
s=s==="a"||s==="i"||s==="f"}else s=!1
return s}}
A.hM.prototype={
aR(a){var s=this.c
return 255-A.aL((255-(B.b.ds(s,a)&255))*(s>>>24))}}
A.ex.prototype={}
A.a9.prototype={
gcr(){var s,r,q=this,p=null,o=q.dx
if(o===$){s=!1
if(q.a.gH()){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.b
r=r==null?p:r.gH()
if(r!==!1){r=q.at
if(r==null)r=p
else r=r.a.a!=null&&r.b.a!=null
if(r!==!1){r=q.db
r=r==null?p:r.gcr()
if(r!==!1){r=q.z
r=r==null?p:B.a.ab(r,new A.hR())
r=r!==!1}else r=s}else r=s}else r=s
s=r}}q.dx!==$&&A.P()
o=q.dx=s}return o},
gH(){var s,r,q=this,p=q.dy
if(p===$){if(q.gcr()){s=q.f
s=s==null?null:s.gH()
r=s!==!1}else r=!1
q.dy!==$&&A.P()
p=q.dy=r}return p},
dT(a){var s,r=this,q=r.x
if(q!=null){q=q.q(a)
if(0>=q.length)return A.a(q,0)
q=q[0]
s=r.f.f
s===$&&A.Q()
s=q*s
q=s}else q=(a-r.r)/r.w
return q},
b7(a,b,c,d){var s,r,q,p,o,n=this
if(!n.e)s=n.b==null&&n.f==null
else s=!0
if(s)return!0
if(a>=b)return!0
s=n.d
if(!(a>=s)){r=n.c
q=c?b<r:b<=r}else q=!0
if(q)return!0
if(a>=n.c)p=c?b<s:b<=s
else p=!1
if(!p)return!1
if(!n.gcr())return!1
s=n.f
if(s!=null){r=n.x
if(r!=null)return r.a!=null
r=n.w
if(r>0){o=n.r
return s.b7((a-o)/r,(b-o)/r,c,d)}o=n.r
return s.b7((b-o)/r,(a-o)/r,d,c)}return!0},
ge6(){var s,r=this,q=r.fr
if(q===$){s=r.z
s=s==null?null:B.a.ak(s,new A.hP())
r.fr!==$&&A.P()
q=r.fr=s===!0}return q},
ghp(){var s,r=this,q=r.fx
if(q===$){s=r.z
s=s==null?null:B.a.ab(s,new A.hQ())
r.fx!==$&&A.P()
q=r.fx=s===!0}return q},
geb(){var s,r,q=this,p=q.go
if(p===$){if(q.a.gaT()){s=q.db
s=s==null?null:s.geb()
r=s!==!1}else r=!1
q.go!==$&&A.P()
p=q.go=r}return p},
ge8(){var s,r,q=this,p=q.id
if(p===$){if(q.a.gaB()){s=q.db
s=s==null?null:s.ge8()
r=s===!0}else r=!0
q.id!==$&&A.P()
p=q.id=r}return p},
av(a){var s,r,q,p,o,n,m,l,k,j=this,i=null
if(!j.em(a))return i
s=j.f
r=s==null
if(r&&j.gH()&&!isNaN(j.k3))return j.k2
if(j.k3===a)return j.k2
j.k3=a
q=j.b
p=q==null?i:q.b4(a)
if(!r)p=A.cE(p,s.av(j.dT(a)))
if(p==null)return j.k2=null
s=j.z
if(s!=null)r=s.length===1&&B.a.gad(s).gbA()||B.a.ab(s,new A.hS())
else r=!1
if(r){for(o=i,n=0;n<s.length;++n){m=s[n]
if(!m.d){r=m.b
r=r==="a"||r==="i"||r==="f"}else r=!1
if(r){r=m.a.a6(a)
if(r==null)l=i
else{q=m.e
if(q==null)q=i
else{q=q.q(a)
if(0>=q.length)return A.a(q,0)
q=q[0]}if(q==null)q=0
q=Math.max(0,q)
l=new A.aD(r.a-q,r.b-q,r.c+q,r.d+q)}if(l!=null)o=A.cE(o,l)}}if(o!=null){p=p.bH(o)
if(p.gL(0))return j.k2=null}}for(k=j;k!=null;k=k.db)p=k.a.cA(p,a)
return j.k2=p},
em(a){var s,r=this
if(!r.e)s=(r.b!=null||r.f!=null)&&a>=r.c&&a<r.d
else s=!1
return s},
hw(a,b){var s=this.a.e.q(a)
if(0>=s.length)return A.a(s,0)
return B.b.E(B.c.K(b*A.br(s[0])/100),0,255)},
aV(a){var s,r=this.z,q=!1
if(r!=null){s=r.length
if(s===1){if(0>=s)return A.a(r,0)
q=r[0].gbA()}}if(q){if(0>=r.length)return A.a(r,0)
q=r[0].c.q(a)
if(0>=q.length)return A.a(q,0)
return B.b.E(B.c.R(A.lb(q[0])*255/100),0,255)}return 255},
fi(a){var s,r,q,p=this.z
if(p==null||p.length===0)return!1
s=p.length
if(s===1){if(0>=s)return A.a(p,0)
s=p[0].gbA()}else s=!1
if(s)return!1
for(r=0;r<p.length;++r){q=p[r]
if(q.b==="n")continue
s=q.c.q(a)
if(0>=s.length)return A.a(s,0)
if(A.br(s[0])<100)return!0}return!1}}
A.hR.prototype={
$1(a){return t.J.a(a).gH()},
$S:4}
A.hP.prototype={
$1(a){return t.J.a(a).b!=="n"},
$S:4}
A.hQ.prototype={
$1(a){t.J.a(a)
return a.b==="n"||a.gH()},
$S:4}
A.hS.prototype={
$1(a){t.J.a(a)
return a.b==="a"&&!a.d},
$S:4}
A.a8.prototype={
gea(){var s,r=this,q=r.d
if(q===$){s=B.a.ak(r.a,new A.hI())
r.d!==$&&A.P()
r.d=s
q=s}return q},
gbd(){var s,r=this,q=r.e
if(q===$){s=r.fc()
r.e!==$&&A.P()
r.e=s
q=s}return q},
fc(){var s,r,q,p,o,n=this.b
if(n.length===1){s=B.a.gad(n)
if(s instanceof A.a8){r=s.c
r=r.gaB()&&r.gcq()}else r=!1
return r?s.gbd():n}for(q=null,p=0;p<n.length;++p){o=n[p]
if(o instanceof A.a8){r=o.c
r=r.gaB()&&r.gcq()}else r=!1
if(r){if(q==null)q=B.a.ey(n,0,p)
B.a.ae(q,o.gbd())}else if(q!=null)B.a.l(q,o)}return q==null?n:q},
gcI(){var s,r,q,p=this,o=p.f
if(o===$){s=p.gbd()
r=null
if(!(s.length!==1)){q=B.a.gad(s)
A:{if(q instanceof A.bn){s=q
break A}if(q instanceof A.a8){s=q.gcI()
break A}s=r
break A}r=s}p.f!==$&&A.P()
o=p.f=r}return o},
gH(){var s,r=this,q=r.ax
if(q===$){s=r.c.gH()&&B.a.ab(r.a,new A.hK())&&B.a.ab(r.b,new A.hL())
r.ax!==$&&A.P()
q=r.ax=s}return q},
ga4(){var s,r=this,q=r.ay
if(q===$){s=r.c.gaT()&&B.a.ab(r.a,new A.hJ())
r.ay!==$&&A.P()
q=r.ay=s}return q},
a6(a){var s,r,q,p,o=this
if(o.ga4()&&!isNaN(o.as))return o.z
if(o.as===a)return o.z
o.as=a
for(s=o.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.a4)(s),++p)q=A.cE(q,s[p].a6(a))
if(q==null)return o.z=null
return o.z=o.c.cA(q,a)},
b4(a){var s,r,q,p,o,n=this
if(n.gH()&&!isNaN(n.at))return n.Q
if(n.at===a)return n.Q
n.at=a
s=n.c
r=s.e.q(a)
if(0>=r.length)return A.a(r,0)
if(A.br(r[0])<=0)return n.Q=null
for(r=n.b,q=r.length,p=null,o=0;o<r.length;r.length===q||(0,A.a4)(r),++o)p=A.cE(p,r[o].b4(a))
if(p==null)return n.Q=null
return n.Q=s.cA(p,a)},
$iaM:1,
$iA:1}
A.hI.prototype={
$1(a){t.u.a(a)
return!(a instanceof A.a8)||a.gea()},
$S:1}
A.hK.prototype={
$1(a){return t.u.a(a).gH()},
$S:1}
A.hL.prototype={
$1(a){return t.G.a(a).gH()},
$S:67}
A.hJ.prototype={
$1(a){return t.u.a(a).ga4()},
$S:1}
A.aU.prototype={
gH(){var s,r=this,q=r.d
if(q===$){s=B.a.ab(r.a,new A.hV())
r.d!==$&&A.P()
r.d=s
q=s}return q},
ga4(){var s,r=this,q=r.e
if(q===$){s=B.a.ab(r.a,new A.hU())
r.e!==$&&A.P()
r.e=s
q=s}return q},
a6(a){var s,r,q,p,o,n,m,l=this
if(l.ga4()&&!isNaN(l.x))return l.w
if(l.x===a)return l.w
l.x=a
s=l.a
r=s.length
if(r===0)return l.w=null
if(r===1){q=l.b
if(q===3||q===4)s=null
else{if(0>=r)return A.a(s,0)
s=s[0].a6(a)}return l.w=s}q=l.b
if(q===3){if(0>=r)return A.a(s,0)
return l.w=s[0].a6(a)}if(q===4){if(0>=r)return A.a(s,0)
p=s[0].a6(a)
if(p==null)return l.w=null
for(o=1;o<s.length;++o){n=s[o].a6(a)
if(n==null)return l.w=null
p=p.bH(n)
if(p.a>=p.c||p.b>=p.d)return l.w=null}return l.w=p}for(m=null,o=0;o<s.length;++o)m=A.cE(m,s[o].a6(a))
return l.w=m},
$iA:1}
A.hV.prototype={
$1(a){return t.u.a(a).gH()},
$S:1}
A.hU.prototype={
$1(a){return t.u.a(a).ga4()},
$S:1}
A.eA.prototype={
ga4(){return this.gH()},
a6(a){var s=this
if(s.gH()&&!isNaN(s.d))return s.c
if(s.d===a)return s.c
s.d=a
return s.c=s.cm(a)},
$iA:1}
A.at.prototype={
gH(){return this.e.a!=null},
cm(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.q(a),f=g.length
if(f===0)return B.aM
if(0>=f)return A.a(g,0)
s=g[0]
if(1>=f)return A.a(g,1)
r=g[1]
for(q=r,p=s,o=0;o<f;o+=6){n=g[o]
m=o+1
if(!(m<f))return A.a(g,m)
l=g[m]
m=o+2
if(!(m<f))return A.a(g,m)
k=n+g[m]
m=o+3
if(!(m<f))return A.a(g,m)
j=l+g[m]
m=o+4
if(!(m<f))return A.a(g,m)
i=n+g[m]
m=o+5
if(!(m<f))return A.a(g,m)
h=l+g[m]
if(n<s)s=n
if(n>p)p=n
if(l<r)r=l
if(l>q)q=l
if(k<s)s=k
if(k>p)p=k
if(j<r)r=j
if(j>q)q=j
if(i<s)s=i
if(i>p)p=i
if(h<r)r=h
if(h>q)q=h}return new A.aD(s,r,p,q)}}
A.aW.prototype={
gH(){return this.r.a!=null&&this.w.a!=null&&this.x.a!=null},
cm(a){var s,r,q,p=this.r.q(a),o=this.w.q(a),n=o.length
if(0>=n)return A.a(o,0)
s=Math.abs(o[0]*0.5)
if(1>=n)return A.a(o,1)
r=Math.abs(o[1]*0.5)
n=p.length
if(0>=n)return A.a(p,0)
q=p[0]
if(1>=n)return A.a(p,1)
n=p[1]
return new A.aD(q-s,n-r,q+s,n+r)}}
A.b5.prototype={
gH(){var s,r=this,q=!1
if(r.r.a!=null)if(r.w.a!=null)if(r.x.a!=null)if(r.y.a!=null)if(r.z.a!=null){s=r.Q
s=s==null?null:s.a!=null
if(s!==!1){q=r.as
q=q==null?null:q.a!=null
q=q!==!1}}return q},
cm(a){var s,r,q,p=this,o=p.w.q(a),n=p.y.q(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.z.q(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.e){n=p.Q
if(n==null)n=null
else{n=n.q(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.as
if(s==null)s=null
else{s=s.q(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null)s=0
q=Math.abs(n)*(1+Math.abs(s)*0.01*0.5)
if(q>r)r=q}n=o.length
if(0>=n)return A.a(o,0)
s=o[0]
if(1>=n)return A.a(o,1)
n=o[1]
return new A.aD(s-r,n-r,s+r,n+r)},
fd(d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=t.bp
d5.a(d7)
d5.a(d8)
t.fi.a(d9)
t.O.a(e0)
s=d4.w.q(d6)
d5=s.length
if(0>=d5)return A.a(s,0)
r=s[0]
if(1>=d5)return A.a(s,1)
q=s[1]
d5=d4.x.q(d6)
if(0>=d5.length)return A.a(d5,0)
p=d5[0]
d5=d4.y.q(d6)
if(0>=d5.length)return A.a(d5,0)
o=d5[0]
d5=d4.z.q(d6)
if(0>=d5.length)return A.a(d5,0)
n=d5[0]
d5=d4.r.q(d6)
if(0>=d5.length)return A.a(d5,0)
m=d5[0]
if(isFinite(m))l=B.c.E(m,1,1024)
else l=m>0?1024:1
if(d4.e){d5=d4.Q
if(d5==null)k=null
else{d5=d5.q(d6)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]
k=d5}if(k==null)k=0
d5=d4.as
if(d5==null)j=null
else{d5=d5.q(d6)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]
j=d5}if(j==null)j=0
i=(p-90)*3.141592653589793/180
h=6.283185307179586/l
if(d4.f)h*=-1
g=h/2
f=l-Math.floor(l)
e=f<0.0001||f>0.9999?0:f
d5=e===0
d=!d5
if(d)i+=g*(1-e)
c=j/100
b=n/100
a=Math.sin(i)
a0=Math.cos(i)
if(d){a1=k+e*(o-k)
a2=r+a1*a0
a3=q+a1*a
d7.$2(a2,a3)
i+=h*e/2}else{a2=r+o*a0
a3=q+o*a
d7.$2(a2,a3)
i+=g
a1=0}a4=d5?o:a1
a5=B.c.dS(l)*2
for(d5=Math.abs(c)<=0.0001,a6=a1!==0,a7=a5-2,a8=h*e/2,a9=a5-1,b0=Math.abs(b)<=0.0001,b1=!1,b2=0;b2<a5;++b2,a4=b3,a0=b6,a=b5,a3=b8,a2=b7){b3=b1?o:k
b4=a6&&b2===a7?a8:g
if(a6&&b2===a9)b3=a1
b5=Math.sin(i)
b6=Math.cos(i)
b7=r+b3*b6
b8=q+b3*b5
if(d5&&b0)d8.$2(b7,b8)
else{b9=A.io(a,a0,a4)
c0=A.io(b5,b6,b3)
c1=b1?c:b
c2=b1?b:c
c3=b1?k:o
c4=b1?o:k
c5=c3*c1*0.47829
c6=c5*b9.a
c7=c5*b9.b
c5=c4*c2*0.47829
c8=c5*c0.a
c9=c5*c0.b
if(d)if(b2===0){c6*=e
c7*=e}else if(b2===a9){c8*=e
c9*=e}d9.$8(a2-c6,a3-c7,b7+c8,b8+c9,b7,b8,a2,a3)}i+=b4
b1=!b1}e0.$0()}else{d0=B.c.b5(l)
i=(p-90)*3.141592653589793/180
h=6.283185307179586/d0
if(d4.f)h*=-1
d1=n/100
a=Math.sin(i)
a0=Math.cos(i)
a2=r+o*a0
a3=q+o*a
d7.$2(a2,a3)
i+=h
for(d5=Math.abs(d1)>0.0001,d=o*d1*0.25,b2=0;b2<d0;++b2,a3=b8,a2=b7,a0=b6,a=b5){b5=Math.sin(i)
b6=Math.cos(i)
b7=r+o*b6
b8=q+o*b5
if(d5){d2=A.io(a,a0,o)
d3=A.io(b5,b6,o)
d9.$8(a2-d*d2.a,a3-d*d2.b,b7+d*d3.a,b8+d*d3.b,b7,b8,a2,a3)}else d8.$2(b7,b8)
i+=h}e0.$0()}}}
A.bn.prototype={
gcb(){var s,r=this,q=r.fr
if(q===$){s=B.a.ab(r.a,new A.i1())
r.fr!==$&&A.P()
r.fr=s
q=s}return q},
fP(){var s,r=this
if(r.e||r.z!=null||r.a.length!==1)return null
s=B.a.gad(r.a)
while(s instanceof A.W)s=s.a
if((s instanceof A.aW||s instanceof A.at||s instanceof A.b5)&&s.gH())return s
return null},
d0(a){var s,r,q,p
for(s=this.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.a4)(s),++p)q=A.cE(q,s[p].a6(a))
return q},
gH(){var s,r,q,p=this,o=null,n=!1
if(p.gcb())if(p.b.a!=null)if(p.c.a!=null)if(p.d.a!=null){s=p.y
if(s==null)s=o
else{r=!1
if(s.c.a!=null)if(s.d.a!=null)if(s.e.a!=null)if(s.w){q=s.f
q=q==null?o:q.a!=null
if(q!==!1){s=s.r
s=s==null?o:s.a!=null
s=s!==!1}else s=r}else s=!0
else s=r
else s=r
else s=r}if(s!==!1){n=p.z
n=n==null?o:n.gH()
n=n!==!1}}return n},
b4(a){var s,r,q,p,o,n,m=this,l=m.c.q(a)
if(0>=l.length)return A.a(l,0)
if(A.br(l[0])<=0)return null
if(m.e){l=m.d.q(a)
if(0>=l.length)return A.a(l,0)
s=l[0]
if(s<=0)return null
r=m.w===1?Math.max(1.42,m.x):1.42
q=s*0.5*r+1}else q=0
if(m.gcb()){p=m.fy
if(p===$){o=m.d0(0)
m.fy!==$&&A.P()
m.fy=o
p=o}n=p}else n=m.d0(a)
if(n==null)return null
return q===0?n:n.hq(q)},
$iaM:1}
A.i1.prototype={
$1(a){return t.u.a(a).ga4()},
$S:1}
A.bw.prototype={
aI(a){var s=this.a,r=s.length
if(r>=a)return s
while(r<a)r*=2
return this.a=new Float64Array(r)},
M(a){var s=a?256:4096
if(this.a.length>s)this.a=new Float64Array(256)},
ag(){return this.M(!1)}}
A.a7.prototype={
gL(a){return this.f===0&&this.r===0&&!this.x},
j(a){var s=this
s.w=s.r=s.f=0
s.x=!1},
M(a){var s,r,q=this
q.j(0)
s=a?512:8192
if(q.a.length>s){q.a=new Float64Array(512)
q.b=new Float64Array(512)}r=a?32:512
if(q.c.length>r){q.c=new Int32Array(32)
q.d=new Int32Array(32)
q.e=new Uint8Array(32)}},
ag(){return this.M(!1)},
dV(){var s=this,r=Math.max(1,s.f),q=A.cl(Math.max(1,s.r),r)
B.e.A(q.a,0,s.f,s.a)
B.e.A(q.b,0,s.f,s.b)
B.f.A(q.c,0,s.r,s.c)
B.f.A(q.d,0,s.r,s.d)
B.d.A(q.e,0,s.r,s.e)
q.f=s.f
q.r=s.r
return q},
hi(a){while(this.a.length<a)this.d5()},
d5(){var s,r=this,q=r.a,p=q.length*2,o=new Float64Array(p)
B.e.A(o,0,r.f,q)
s=new Float64Array(p)
B.e.A(s,0,r.f,r.b)
r.a=o
r.b=s},
e0(a){while(this.c.length<a)this.d4()},
d4(){var s=this,r=s.c,q=r.length*2,p=new Int32Array(q)
B.f.A(p,0,s.r,r)
s.c=p
r=new Int32Array(q)
B.f.A(r,0,s.r,s.d)
s.d=r
r=new Uint8Array(q)
B.d.A(r,0,s.r,s.e)
s.e=r},
a2(a){var s,r,q,p=this
if(p.x)p.a0()
p.x=!0
p.w=p.f
if(p.r===p.c.length)p.d4()
s=p.c
r=p.r
q=p.w
s.$flags&2&&A.d(s)
if(!(r<s.length))return A.a(s,r)
s[r]=q
q=p.e
s=a?1:0
q.$flags&2&&A.d(q)
if(!(r<q.length))return A.a(q,r)
q[r]=s},
n(a,b){var s,r,q,p,o=this
if(!(isFinite(a)&&isFinite(b)))return
s=o.f
if(s>o.w){r=o.a
q=s-1
if(!(q>=0&&q<r.length))return A.a(r,q)
p=r[q]
r=o.b
if(!(q<r.length))return A.a(r,q)
if(Math.abs(a-p)+Math.abs(b-r[q])<1e-7)return}if(s===o.a.length)o.d5()
s=o.a
r=o.f
s.$flags&2&&A.d(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a
s=o.b
s.$flags&2&&A.d(s)
if(!(r<s.length))return A.a(s,r)
s[r]=b
o.f=r+1},
cj(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(b0>=10){if(isFinite(a7)&&isFinite(a8))a0.n(a7,a8)
return}s=3*a3-(2*a1+a7)
r=3*a4-(2*a2+a8)
q=3*a5-(a1+2*a7)
p=3*a6-(a2+2*a8)
o=s*s+r*r
n=q*q+p*p
if(!(isFinite(o)&&isFinite(n))){if(isFinite(a7)&&isFinite(a8))a0.n(a7,a8)
return}if(o*0.0625<=a9&&n*0.0625<=a9){a0.n(a7,a8)
return}m=(a1+a3)*0.5
l=(a2+a4)*0.5
k=(a3+a5)*0.5
j=(a4+a6)*0.5
i=(a5+a7)*0.5
h=(a6+a8)*0.5
g=(m+k)*0.5
f=(l+j)*0.5
e=(k+i)*0.5
d=(j+h)*0.5
c=(g+e)*0.5
b=(f+d)*0.5
a=b0+1
a0.cj(a1,a2,m,l,g,f,c,b,a9,a)
a0.cj(c,b,e,d,i,h,a7,a8,a9,a)},
V(a,b,c,d,e,f,g,h,i){return this.cj(a,b,c,d,e,f,g,h,i,0)},
a0(){var s,r,q,p,o,n,m,l,k,j,i=this
if(!i.x)return
s=i.x=!1
r=i.f
q=i.e
p=i.r
if(!(p<q.length))return A.a(q,p)
if(q[p]===1?r-i.w>1:s){s=i.a
q=i.w
o=s.length
if(!(q>=0&&q<o))return A.a(s,q)
n=s[q]
m=i.b
l=m.length
if(!(q<l))return A.a(m,q)
k=m[q]
q=r-1
if(!(q>=0&&q<o))return A.a(s,q)
j=s[q]
if(!(q<l))return A.a(m,q)
if(Math.abs(j-n)+Math.abs(m[q]-k)<1e-7){i.f=q
r=q}}if(r<=i.w)return
s=i.d
s.$flags&2&&A.d(s)
if(!(p<s.length))return A.a(s,p)
s[p]=r
i.r=p+1},
aa(a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a9.r
if(a8===0||a9.f===0)return
a7.hi(a7.f+a9.f)
a7.e0(a7.r+a8)
s=a7.a
r=a7.b
q=a9.a
p=a9.b
o=a9.c
n=a9.d
m=a9.e
l=b1===0&&b2===0
k=l&&b0===1&&b3===1&&b4===0&&b5===0
for(j=q.length,i=p.length,h=m.length,g=o.length,f=n.length,e=0;e<a8;++e){if(!(e<g))return A.a(o,e)
d=o[e]
if(!(e<f))return A.a(n,e)
c=n[e]
b=c-d
if(b<=0)continue
if(!(e<h))return A.a(m,e)
a7.a2(m[e]===1)
a=a7.f
if(k){a0=a+b
B.e.N(s,a,a0,q,d)
B.e.N(r,a,a0,p,d)
a=a0}else if(l)for(a1=s.$flags|0,a2=r.$flags|0,a3=d;a3<c;++a3){if(!(a3>=0&&a3<j))return A.a(q,a3)
a4=q[a3]
a1&2&&A.d(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s[a]=b0*a4+b4
if(!(a3<i))return A.a(p,a3)
a4=p[a3]
a2&2&&A.d(r)
if(!(a<r.length))return A.a(r,a)
r[a]=b3*a4+b5;++a}else for(a1=s.$flags|0,a2=r.$flags|0,a3=d;a3<c;++a3){if(!(a3>=0&&a3<j))return A.a(q,a3)
a5=q[a3]
if(!(a3<i))return A.a(p,a3)
a6=p[a3]
a1&2&&A.d(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s[a]=b0*a5+b2*a6+b4
a2&2&&A.d(r)
if(!(a<r.length))return A.a(r,a)
r[a]=b1*a5+b3*a6+b5;++a}a7.f=a
a7.a0()}}}
A.as.prototype={
j(a){var s=this
s.b=0
s.d=s.c=2147483647
s.f=s.e=0},
aN(a){var s=this,r=[s.a,s.b,s.c,s.d,s.e,s.f],q=r[0],p=r[1],o=r[2],n=r[3],m=r[4],l=r[5]
s.a=a.a
a.a=q
s.b=a.b
a.b=p
s.c=a.c
a.c=o
s.d=a.d
a.d=n
s.e=a.e
a.e=m
s.f=a.f
a.f=l},
M(a){var s
this.j(0)
s=a?1024:16384
if(this.a.gt().length>s*2)this.a.ap(2048,0)},
ag(){return this.M(!1)},
dY(a){var s=this,r=a.b*2
if(s.a.gt().length<r)s.a.ap(r,0)
B.f.A(s.a.gt(),0,r,a.a.gt())
s.b=a.b
s.c=a.c
s.d=a.d
s.e=a.e
s.f=a.f},
aQ(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(c<=0||d<=0)return!1
s=(d>256?256:d)-1
r=f.a.gt()
q=f.b
if(q>0){p=(q-1)*2
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
n=r[p]
if(n>>>16===a){m=p+1
if(!(m<o))return A.a(r,m)
l=r[m]
if((l&255)===s){k=l>>>8
if((n&65535)+k===b){r.$flags&2&&A.d(r)
r[m]=(k+c<<8|s)>>>0
j=b+c
if(j>f.e)f.e=j
return!1}}}}i=q*2
h=i+2>r.length
if(h){q=f.a
q.ap(q.gt().length*2,f.b*2)}g=f.a.gt()
g.$flags&2&&A.d(g)
q=g.length
if(!(i>=0&&i<q))return A.a(g,i)
g[i]=(a<<16|b&65535)>>>0
o=i+1
if(!(o<q))return A.a(g,o)
g[o]=(c<<8|s)>>>0;++f.b
if(b<f.c)f.c=b
q=b+c
if(q>f.e)f.e=q
if(a<f.d)f.d=a
q=a+1
if(q>f.f)f.f=q
return h},
er(a){var s,r,q,p,o,n,m,l,k,j,i=this
if(a===0){i.j(0)
return}s=i.a.gt()
for(r=i.b*2,q=s.length,p=s.$flags|0,o=0,n=0;n<r;n+=2){m=n+1
if(!(m<q))return A.a(s,m)
l=s[m]
k=B.b.I(((l&255)+1)*a+128,8)
if(k===0)continue
j=o+1
if(!(n<q))return A.a(s,n)
m=s[n]
p&2&&A.d(s)
if(!(o<q))return A.a(s,o)
s[o]=m
o=j+1
s.$flags&2&&A.d(s)
if(!(j<q))return A.a(s,j)
s[j]=(l&4294967040|k-1)>>>0}i.b=B.b.O(o,2)}}
A.f_.prototype={
hF(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
c.j(0)
if(a0>=a2||a1>=a3||a.r===0)return
s=d.b
r=s.length
q=r===0
if(q||a3>r){s=q?d.a:r*2
p=Math.max(a3,s)
s=new Int32Array(p)
B.f.am(s,0,p,-1)
d.b=s}else{q=d.fy
o=d.fx
if(q>=o){n=Math.max(0,o)
m=Math.min(r,q+1)
if(m>n)B.f.am(s,n,m,-1)}}if(d.c.length===0){d.c=new Int32Array(8192)
d.d=new Int32Array(8192)
d.e=new Int32Array(8192)
d.f=new Int32Array(8192)}d.ch=a0
d.CW=a1
d.cx=a2
d.cy=a3
d.db=a0*256
d.dx=a1*256
d.dy=a2*256
d.fr=a3*256
d.fx=a3
d.fy=a1-1
d.r=0
d.ok=!1
l=d.id=d.go=0
k=a.a
j=a.b
for(s=k.length,r=j.length;l<a.r;++l){q=a.c
if(!(l<q.length))return A.a(q,l)
i=q[l]
q=a.d
if(!(l<q.length))return A.a(q,l)
h=q[l]
if(h-i<2)continue
if(!(i>=0&&i<s))return A.a(k,i)
g=k[i]
if(!(i<r))return A.a(j,i)
f=j[i]
d.bZ()
d.go=A.cO(g)
d.id=A.cO(f)
for(e=i+1;e<h;++e){if(!(e<s))return A.a(k,e)
q=k[e]
if(!(e<r))return A.a(j,e)
o=j[e]
d.dl(A.cO(q),A.cO(o))}d.dl(A.cO(g),A.cO(f))}d.eB(b,c)},
hG(a,b,c,d,e,f,g,h,i,j,k){if(k===0||c>=e||d>=f||a.r===0)return!0
return!1},
bZ(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(!d.ok)return
d.ok=!1
s=d.k3
r=d.k4
q=s===0
if(q&&r===0)return
p=d.k2
if(p<d.CW||p>=d.cy)return
o=d.k1
n=d.ch
if(o<n){if(q)return
o=n
m=0}else{if(o>=d.cx)return
m=r}if(p<d.fx)d.fx=p
if(p>d.fy)d.fy=p
q=d.b
if(!(p>=0&&p<q.length))return A.a(q,p)
l=q[p]
for(q=d.f,k=q.length,j=d.c,i=j.length,h=-1;l!==-1;h=l,l=f){if(!(l>=0&&l<i))return A.a(j,l)
g=j[l]
if(g===o){q=d.d
if(!(l<q.length))return A.a(q,l)
k=q[l]
q.$flags&2&&A.d(q)
q[l]=k+s
k=d.e
if(!(l<k.length))return A.a(k,l)
q=k[l]
k.$flags&2&&A.d(k)
k[l]=q+m
return}if(g>o)break
if(!(l<k))return A.a(q,l)
f=q[l]}q=d.r
if(q===i){e=i*2
k=new Int32Array(e)
B.f.A(k,0,q,j)
d.c=k
q=new Int32Array(e)
B.f.A(q,0,d.r,d.d)
d.d=q
q=new Int32Array(e)
B.f.A(q,0,d.r,d.e)
d.e=q
q=new Int32Array(e)
B.f.A(q,0,d.r,d.f)
d.f=q}q=d.r++
k=d.c
k.$flags&2&&A.d(k)
if(!(q<k.length))return A.a(k,q)
k[q]=o
k=d.d
k.$flags&2&&A.d(k)
if(!(q<k.length))return A.a(k,q)
k[q]=s
k=d.e
k.$flags&2&&A.d(k)
if(!(q<k.length))return A.a(k,q)
k[q]=m
k=d.f
k.$flags&2&&A.d(k)
j=k.length
if(!(q<j))return A.a(k,q)
k[q]=l
if(h===-1){k=d.b
k.$flags&2&&A.d(k)
if(!(p<k.length))return A.a(k,p)
k[p]=q}else{if(!(h>=0&&h<j))return A.a(k,h)
k[h]=q}},
dn(a,b){var s=this
if(s.ok){if(s.k1===a&&s.k2===b)return
s.bZ()}s.k1=a
s.k2=b
s.k4=s.k3=0
s.ok=!0},
aA(a,b,c,d,e){var s,r=this
if(e===0)return
s=r.ch
if(b<s){r.dn(s,a)
r.k3+=e
return}if(b>=r.cx)return
r.dn(b,a)
r.k3+=e
r.k4=r.k4+(c+d)*e},
aE(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=e-c
if(f===0||a<g.CW||a>=g.cy)return
s=B.b.aM(B.b.I(b,8),32)
r=B.b.aM(B.b.I(d,8),32)
q=s*256
p=r*256
if(s===r){g.aA(a,s,b-q,d-q,f)
return}o=d-b
n=b-q
if(d>b){m=g.ch
if(s<m){if(r<m){g.aA(a,m,0,0,f)
return}l=c+B.b.a1((g.db-b)*f,o)
g.aA(a,m,0,0,l-c)
s=g.ch
k=l
n=0}else k=c
for(;;){if(!(s<r&&s<g.cx))break
j=s+1
i=c+B.b.a1((j*256-b)*f,o)
g.aA(a,s,n,256,i-k)
k=i
s=j
n=0}if(s<g.cx)g.aA(a,s,n,d-p,e-k)}else{m=g.cx
if(s>=m){if(r>=m)return
l=c+B.b.a1((g.dy-b)*f,o)
s=m-1
k=l
n=256}else k=c
for(;;){if(!(s>r&&s>=g.ch))break
i=c+B.b.a1((s*256-b)*f,o)
g.aA(a,s,n,0,i-k);--s
k=i
n=256}m=g.ch
h=e-k
if(s<m)g.aA(a,m,0,0,h)
else g.aA(a,s,n,d-p,h)}},
dl(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.go,a=c.id
c.go=a0
c.id=a1
s=a0-b
r=a1-a
if(r===0)return
q=B.b.aM(B.b.I(a,8),32)
p=B.b.aM(B.b.I(a1,8),32)
o=c.CW
n=q<o
if(n&&p<o)return
m=c.cy
l=q>=m
if(l&&p>=m)return
if(q===p){k=q*256
c.aE(q,b,a-k,a0,a1-k)
return}if(r>0){if(n){j=c.dx
i=b+B.b.a1((j-a)*s,r)
h=j
q=o}else{h=a
i=b}for(;;){if(!(q<p&&q<c.cy))break
o=q+1
g=o*256
f=b+B.b.a1((g-a)*s,r)
c.aE(q,i,h-q*256,f,256)
h=g
i=f
q=o}if(q<c.cy){n=q*256
c.aE(q,i,h-n,a0,a1-n)}}else{if(l){j=c.fr
i=b+B.b.a1((j-a)*s,r)
q=m-1
h=j}else{h=a
i=b}if(q===p){if(q>=o){k=q*256
c.aE(q,i,h-k,a0,a1-k)}return}e=q*256
d=b+B.b.a1((e-a)*s,r)
if(q>=o)c.aE(q,i,h-e,d,0);--q
i=d
for(;;){if(!(q>p&&q>=c.CW))break
f=b+B.b.a1((q*256-a)*s,r)
c.aE(q,i,256,f,0);--q
i=f}if(q>=c.CW)c.aE(q,i,256,a0,a1-q*256)}},
eB(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.bZ()
s=i.fy
r=i.fx
if(s<r)return
q=Math.max(i.CW,r)
p=Math.min(i.cy-1,s)
for(o=q;o<=p;++o){s=i.b
if(!(o>=0&&o<s.length))return A.a(s,o)
n=s[o]
s.$flags&2&&A.d(s)
s[o]=-1
if(n===-1)continue
m=i.ch
for(l=0;n!==-1;){s=i.c
if(!(n>=0&&n<s.length))return A.a(s,n)
k=s[n]
if(k>m&&l!==0){j=A.jg(l*512,a)
if(j>0)b.aQ(o,m,k-m,j)}s=i.d
if(!(n<s.length))return A.a(s,n)
l+=s[n]
s=i.e
if(!(n<s.length))return A.a(s,n)
j=A.jg(l*512-s[n],a)
if(j>0)b.aQ(o,k,1,j)
m=k+1
s=i.f
if(!(n<s.length))return A.a(s,n)
n=s[n]}if(l!==0&&m<i.cx){j=A.jg(l*512,a)
if(j>0)b.aQ(o,m,i.cx-m,j)}}i.fy=i.CW-1
i.fx=i.cy}}
A.fH.prototype={
$3(a,b,c){A.kH(this.a,this.b,this.c,b,c,a)},
$S:69}
A.fE.prototype={
$3(a,b,c){var s=this.a,r=this.b
return B.b.E(B.c.R((a*(255-s)+b*(255-r)+r*s*c)/255),0,this.c)},
$S:70}
A.fG.prototype={
$1(a){var s,r,q=this
a+=q.a
s=q.b
if(s<0){r=q.c
a=r+(a-r)*r/(r-s)}s=q.d
if(s>1){r=q.c
a=r+(a-r)*(1-r)/(s-r)}return a},
$S:71}
A.ck.prototype={
gm(a){return this.b}}
A.hT.prototype={
U(){var s,r,q=this,p=q.a,o=q.b,n=q.c
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.c=n},
c3(a){var s,r,q=this,p=null,o=q.c
if(o>=q.b)throw A.f(A.H("Unexpected end of JSON at "+o,p,p))
s=q.a
if(!(o>=0&&o<s.length))return A.a(s,o)
r=s[o]
if(r===123)return q.fA()
if(r===91)return q.fq(a)
if(r===34)return q.dh(!1)
if(r===116){q.fB()
return!0}if(r===102){q.fv()
return!1}if(r===110)return q.fw()
if(r>=48&&r<=57||r===45)return q.fz()
throw A.f(A.H("Unexpected byte "+r+" at "+o,p,p))},
fA(){var s,r,q,p,o,n,m,l,k=this,j=null
if(++k.d>256)throw A.f(A.H("JSON nesting depth exceeds 256 at "+k.c,j,j));++k.c
k.U()
s=A.a_(t.N,t.z)
r=k.c
q=k.b
if(r<q){p=k.a
if(!(r>=0&&r<p.length))return A.a(p,r)
p=p[r]===125}else p=!1
if(p){k.c=r+1;--k.d
return s}for(r=k.a,p=r.length;;){o=k.c
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==34}else n=!0
if(n)throw A.f(A.H("Expected object key at "+o,j,j))
m=k.dh(!0)
k.U()
o=k.c
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==58}else n=!0
if(n)throw A.f(A.H('Expected ":" at '+o,j,j))
k.c=o+1
k.U()
s.p(0,m,k.c3(m))
k.U()
o=k.c
if(o>=q)throw A.f(A.H("Unterminated object at "+o,j,j))
if(!(o>=0&&o<p))return A.a(r,o)
l=r[o]
if(l===44){k.c=o+1
k.U()
continue}if(l===125){k.c=o+1;--k.d
return s}throw A.f(A.H('Expected "," or "}" at '+o,j,j))}},
fq(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(++i.d>256)throw A.f(A.H("JSON nesting depth exceeds 256 at "+i.c,h,h))
s=++i.c
i.U()
r=i.c
q=i.b
p=r<q
if(p){o=i.a
if(!(r>=0&&r<o.length))return A.a(o,r)
o=o[r]===93}else o=!1
if(o){i.c=r+1;--i.d
return[]}o=!1
if(a==="v"||a==="i"||a==="o")if(p){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
r=p[r]===91}else r=o
else r=o
if(r){n=i.fZ()
if(n!=null){--i.d
return n}i.c=s
i.U()}r=i.c
if(r<q){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
m=p[r]}else m=0
if(m>=48&&m<=57||m===45){l=i.fY(a==="k"||a==="s"||a==="e"||a==="to"||a==="ti")
if(l!=null){--i.d
return l}i.c=s
i.U()}k=[]
for(s=i.a,r=s.length;;){k.push(i.c3(h))
i.U()
p=i.c
if(p>=q)throw A.f(A.H("Unterminated array at "+p,h,h))
if(!(p>=0&&p<r))return A.a(s,p)
j=s[p]
if(j===44){i.c=p+1
i.U()
continue}if(j===93){i.c=p+1;--i.d
return k}throw A.f(A.H('Expected "," or "]" at '+p,h,h))}},
fZ(){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e,f=i.a,e=i.b
for(s=f.length,r=0;;){q=i.c
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==91}else p=!0
if(p)return h
i.c=q+1
i.U()
o=i.cd()
if(o==null||Math.abs(o)>34028234663852886e22)return h
i.U()
q=i.c
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==44}else p=!0
if(p)return h
i.c=q+1
i.U()
n=i.cd()
if(n==null||Math.abs(n)>34028234663852886e22)return h
i.U()
q=i.c
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==93}else p=!0
if(p)return h
i.c=q+1
m=r*2
q=g.length
if(m+2>q){l=new Float32Array(q*2)
B.k.A(l,0,m,g)
i.e=l
g=l}g.$flags&2&&A.d(g)
q=g.length
if(!(m<q))return A.a(g,m)
g[m]=o
p=m+1
if(!(p<q))return A.a(g,p)
g[p]=n;++r
i.U()
q=i.c
if(q>=e)return h
if(!(q>=0&&q<s))return A.a(f,q)
k=f[q]
if(k===44){i.c=q+1
i.U()
continue}if(k===93){i.c=q+1
s=r*2
j=new Float32Array(s)
B.k.A(j,0,s,g)
return new A.ck(j,r)}return h}},
fY(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.f,f=h.a,e=h.b
for(s=f.length,r=0;;r=n){q=h.cd()
if(q==null)return null
p=g.length
if(r>=p){o=new Float64Array(p*2)
B.e.A(o,0,r,g)
h.f=o
g=o}n=r+1
g.$flags&2&&A.d(g)
p=g.length
if(!(r<p))return A.a(g,r)
g[r]=q
h.U()
m=h.c
if(m>=e)return null
if(!(m>=0&&m<s))return A.a(f,m)
l=f[m]
if(l===44){h.c=m+1
h.U()
continue}if(l===93){h.c=m+1
if(a&&n>=4){j=0
for(;;){if(!(j<n)){k=!0
break}if(!(j<p))return A.a(g,j)
if(Math.abs(g[j])>34028234663852886e22){k=!1
break}++j}if(k){i=new Float32Array(n)
for(j=0;j<n;++j){if(!(j<p))return A.a(g,j)
s=g[j]
if(!(j<n))return A.a(i,j)
i[j]=s}return i}}i=new Float64Array(n)
B.e.A(i,0,n,g)
return i}return null}},
cd(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=g.b,c=g.c
if(c>=d)return f
s=e.length
if(!(c>=0&&c<s))return A.a(e,c)
r=e[c]===45
if(r){q=c+1
if(q>=d)return f}else q=c
if(!(q<s))return A.a(e,q)
p=e[q]
if(p<48||p>57)return f
o=0
n=0
if(p===48){++q
if(q<d){if(!(q<s))return A.a(e,q)
m=e[q]
m=m>=48&&m<=57}else m=!1
if(m)return f}else while(q<d){if(!(q<s))return A.a(e,q)
l=e[q]-48
if(l<0||l>9)break
if(n<15)o=o*10+l;++n;++q}k=n>15
if(q<d){if(!(q<s))return A.a(e,q)
m=e[q]===46}else m=!1
j=0
if(m){++q
for(i=q;i<d;){if(!(i<s))return A.a(e,i)
l=e[i]-48
if(l<0||l>9)break
if(n<15){o=o*10+l;++j}else k=!0;++n;++i}if(i===q)return f
q=i}if(q<d){if(!(q<s))return A.a(e,q)
m=e[q]
m=m===101||m===69}else m=!1
if(m){++q
if(q<d){if(!(q<s))return A.a(e,q)
m=e[q]
m=m===43||m===45}else m=!1
if(m)++q
i=q
for(;;){if(i<d){if(!(i<s))return A.a(e,i)
m=e[i]
m=m>=48&&m<=57}else m=!1
if(!m)break;++i}if(i===q)return f
h=A.jw(A.ei(e,c,i))
if(h==null||!isFinite(h))return f
g.c=i
return h}if(k){h=A.jw(A.ei(e,c,q))
if(h==null||!isFinite(h))return f
g.c=q
return h}g.c=q
if(j===0)h=o
else{if(!(j<16))return A.a(B.r,j)
h=o/B.r[j]}return r?-h:h},
fz(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="Invalid number at ",b=null,a="Non-finite JSON number at ",a0=d.a,a1=d.b,a2=d.c,a3=a0.length
if(!(a2>=0&&a2<a3))return A.a(a0,a2)
s=a0[a2]===45
if(s){r=a2+1
if(r>=a1)throw A.f(A.H(c+a2,b,b))}else r=a2
if(!(r<a3))return A.a(a0,r)
q=a0[r]
if(q<48||q>57)throw A.f(A.H(c+a2,b,b))
p=0
o=0
if(q===48){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n>=48&&n<=57}else n=!1
if(n)throw A.f(A.H("Leading zero in number at "+a2,b,b))}else while(r<a1){if(!(r<a3))return A.a(a0,r)
m=a0[r]-48
if(m<0||m>9)break
if(o<15)p=p*10+m;++o;++r}l=o>15
if(r<a1){if(!(r<a3))return A.a(a0,r)
k=a0[r]===46}else k=!1
j=0
if(k){++r
for(i=r;i<a1;){if(!(i<a3))return A.a(a0,i)
m=a0[i]-48
if(m<0||m>9)break
if(o<15){p=p*10+m;++j}else l=!0;++o;++i}if(i===r)throw A.f(A.H("Invalid fraction at "+a2,b,b))
r=i}if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n===101||n===69}else n=!1
if(n){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n===43||n===45}else n=!1
if(n)++r
i=r
for(;;){if(i<a1){if(!(i<a3))return A.a(a0,i)
n=a0[i]
n=n>=48&&n<=57}else n=!1
if(!n)break;++i}if(i===r)throw A.f(A.H("Invalid exponent at "+a2,b,b))
r=i
k=!0
l=!0}d.c=r
if(!k&&!l){if(s&&p===0)return-0.0
return s?-p:p}if(l){h=A.ei(a0,a2,r)
if(k){g=A.lB(h)
if(!isFinite(g))throw A.f(A.H(a+a2,b,b))
return g}f=A.kB(h,b)
if(f!=null)return f
e=A.lB(h)
if(!isFinite(e))throw A.f(A.H(a+a2,b,b))
return e}if(j===0)g=p
else{if(!(j<16))return A.a(B.r,j)
g=p/B.r[j]}return s?-g:g},
dh(a){var s,r,q,p,o,n,m=this,l=null,k=m.a,j=m.b,i=++m.c
for(s=k.length,r=i,q=!0;r<j;){if(!(r>=0&&r<s))return A.a(k,r)
p=k[r]
if(p===34){m.c=r+1
o=r-i
if(o===0)return""
if(a&&q){n=A.nl(k,i,o)
if(n!=null)return n}if(q)return A.ei(k,i,r)
s=t.L.a(A.b4(k,i,r))
return new A.eJ(!1).cW(s,0,l,!0)}if(p===92)return m.fu(i-1)
if(p<32)throw A.f(A.H("Unescaped control character in string at "+r,l,l))
if(p>=128)q=!1;++r}throw A.f(A.H("Unterminated string at "+i,l,l))},
fu(a){var s,r,q=null,p=this.a,o=this.b,n=a+1
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r===92){n+=2
continue}if(r===34){s=n+1
this.c=s
s=t.L.a(A.b4(p,a,s))
return A.C(B.y.dZ(new A.eJ(!1).cW(s,0,q,!0),q))}++n}throw A.f(A.H("Unterminated escaped string at "+a,q,q))},
fB(){var s,r,q,p=this,o=p.c,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===114){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}if(m){p.c=n
return!0}throw A.f(A.H("Invalid token at "+o,null,null))},
fv(){var s,r,q,p=this,o=p.c,n=o+5,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===97){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){r=o+3
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===115){m=o+4
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}}if(m){p.c=n
return!1}throw A.f(A.H("Invalid token at "+o,null,null))},
fw(){var s,r,q,p=this,o=p.c,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===108}}}if(m){p.c=n
return null}throw A.f(A.H("Invalid token at "+o,null,null))}}
A.fM.prototype={}
A.dT.prototype={
F(a,b){var s
if(b==null)return!1
if(this!==b)s=b instanceof A.dT&&A.iI(b)===A.iI(this)&&b.a===this.a
else s=!0
return s},
gX(a){return A.e8(A.iI(this),this.a,B.l,B.l)}}
A.f9.prototype={
fT(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.w
if(b==null)return c
if(!(a<b.length))return A.a(b,a)
s=b[a]
if(s!=null)return s.b.length===0?c:s
r=d.r
r.toString
q=d.a.length
if(a<q-1){p=d.d
if(!(a<p.length))return A.a(p,a)
p=p[a]
p=(p&1)!==0||(p&4)===0}else p=!0
if(p){B.a.p(b,a,$.k8())
return c}o=a*d.c
p=d.d
q+=a
if(!(q<p.length))return A.a(p,q)
n=p[q]
m=a*4
q=r.length
if(!(m<q))return A.a(r,m)
p=r[m]
l=!0
if(p===0){k=m+1
if(!(k<q))return A.a(r,k)
if(r[k]===0){k=m+2
if(!(k<q))return A.a(r,k)
if(r[k]===0){l=m+3
if(!(l<q))return A.a(r,l)
l=r[l]!==0}}}if(l){l=d.e
k=l.length
if(!(o<k))return A.a(l,o)
j=l[o]
i=o+1
if(!(i<k))return A.a(l,i)
i=l[i]
p=A.db(j+p)
h=m+1
if(!(h<q))return A.a(r,h)
h=A.db(i+r[h])
if(!(n>=0&&n<k))return A.a(l,n)
g=l[n]
f=m+2
if(!(f<q))return A.a(r,f)
f=A.db(g+r[f])
e=n+1
if(!(e<k))return A.a(l,e)
e=l[e]
k=m+3
if(!(k<q))return A.a(r,k)
e=new Float32Array(A.ae(A.h([j,i,p,h,f,A.db(e+r[k]),g,e],t.n)))
q=new A.dz(e,new Float32Array(129))
q.eD(l,o,n,r,m)
B.a.p(b,a,q)
return q}B.a.p(b,a,$.k8())
return c},
e_(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(a0<=0)return 0
if(a0>=1)return 1
s=this.f
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
p=a+1
if(!(p<r))return A.a(s,p)
o=s[p]
p=a+2
if(!(p<r))return A.a(s,p)
n=s[p]
p=a+3
if(!(p<r))return A.a(s,p)
m=s[p]
if(q===o&&n===m)return a0
l=new A.fa()
for(r=3*n,p=3*q,k=3*(1-r+p),r=2*(r-6*q),j=a0,i=0,h=1,g=0;g<16;++g){f=l.$3(j,q,n)
if(typeof f!=="number")return f.hW()
e=f-a0
if(Math.abs(e)<1e-7)break
if(e>0)h=j
else i=j
d=k*j*j+r*j+p
c=Math.abs(d)>1e-7?j-e/d:-1
j=c>i&&c<h?c:(i+h)*0.5}b=1-j
r=3*b
return r*b*j*o+r*j*j*m+j*j*j}}
A.fa.prototype={
$3(a,b,c){var s=3*c,r=3*b
return((1-s+r)*a+s-6*b)*a*a+r*a},
$S:72}
A.E.prototype={
gbb(){var s=this.a
s=s==null?null:s.length
return s==null?this.d.length:s},
q(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=b2.a
if(b3!=null)return b3
if(b4===b2.w)return b2.d
b2.w=b4
s=b2.b
r=s.a
q=s.e
p=s.c
b3=b2.d
o=b3.length
if(b4<B.e.ga7(r)){B.k.A(b3,0,o,q)
return b3}if(b4>=B.e.gar(r)){B.k.N(b3,0,o,q,(r.length-1)*p)
return b3}n=b2.r
m=r.length
l=m-1
k=!0
if(n<l){if(!(n<m))return A.a(r,n)
if(!(b4<r[n])){k=n+1
if(!(k<m))return A.a(r,k)
k=b4>=r[k]}}if(k){for(j=0;j+1<l;){i=B.b.I(j+l,1)
if(!(i<m))return A.a(r,i)
if(r[i]<=b4)j=i
else l=i}b2.r=j
n=j}h=n*p
k=s.d
g=k.length
if(!(n>=0&&n<g))return A.a(k,n)
f=k[n]
if((f&1)!==0){B.k.N(b3,0,o,q,h)
return b3}e=m+n
if(!(e<g))return A.a(k,e)
d=k[e]
e=n+1
if(!(e<m))return A.a(r,e)
e=r[e]
if(!(n<m))return A.a(r,n)
c=r[n]
b=e-c
a=b<=0?0:B.c.E((b4-c)/b,0,1)
if(a<=0){B.k.N(b3,0,o,q,h)
return b3}if(a>=1){B.k.N(b3,0,o,q,d)
return b3}m=2*m+n
if(!(m<g))return A.a(k,m)
a0=k[m]
a1=B.b.I(f,4)
a2=(f&8)!==0
a3=a2?a:s.e_(a0,a)
a4=s.fT(n)
if(a4!=null)a4.eq(isNaN(a3)?0:B.c.E(a3,0,1),b3)
else if(b2.f){a5=isNaN(a3)?0:B.c.E(a3,0,1)
for(n=q.length,m=b3.$flags|0,a6=0;a6<o;++a6){k=h+a6
if(!(k<n))return A.a(q,k)
k=q[k]
g=$.lS()
k=B.b.E(B.c.R(k*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
a7=g[k]
k=d+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=B.b.E(B.c.R(q[k]*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
k=A.fJ(a7+(g[k]-a7)*a5)
m&2&&A.d(b3)
b3[a6]=k}}else if(a1<=1||a2){a8=o-3
for(n=q.length,m=b3.$flags|0,a9=d,b0=h,a6=0;a6<a8;){if(!(b0<n))return A.a(q,b0)
k=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=A.dc(k,q[a9],a3)
m&2&&A.d(b3)
b3[a6]=k
k=b0+1
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+1
if(!(g<n))return A.a(q,g)
b3[a6+1]=A.dc(k,q[g],a3)
g=b0+2
if(!(g<n))return A.a(q,g)
g=q[g]
k=a9+2
if(!(k<n))return A.a(q,k)
b3[a6+2]=A.dc(g,q[k],a3)
k=b0+3
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+3
if(!(g<n))return A.a(q,g)
b3[a6+3]=A.dc(k,q[g],a3)
a6+=4
b0+=4
a9+=4}for(;a6<o;++a6,++b0,++a9){if(!(b0<n))return A.a(q,b0)
k=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=A.dc(k,q[a9],a3)
m&2&&A.d(b3)
b3[a6]=k}}else for(n=q.length,m=b3.$flags|0,a6=0;a6<o;++a6){b1=s.e_(a0+4*B.b.S(a6,a1),a)
k=h+a6
if(!(k<n))return A.a(q,k)
k=q[k]
g=d+a6
if(!(g>=0&&g<n))return A.a(q,g)
g=A.dc(k,q[g],b1)
m&2&&A.d(b3)
b3[a6]=g}return b3}}
A.dz.prototype={
eD(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.length
if(0>=g)return A.a(h,0)
s=h[0]
if(1>=g)return A.a(h,1)
r=h[1]
for(h=i.b,g=h.length,q=g-1,p=1;p<g;++p,r=n,s=o){e=p/q
o=i.bn(e,0)
n=i.bn(e,1)
m=o-s
l=n-r
k=Math.sqrt(m*m+l*l)
j=h[p-1]
j=A.db(j+(isFinite(k)?k:0))
h.$flags&2&&A.d(h)
h[p]=j}},
bn(a,b){var s,r,q,p,o,n=1-a,m=this.a,l=m.length
if(!(b<l))return A.a(m,b)
s=m[b]
r=3*n
q=2+b
if(!(q<l))return A.a(m,q)
q=m[q]
p=4+b
if(!(p<l))return A.a(m,p)
p=m[p]
o=6+b
if(!(o<l))return A.a(m,o)
return A.db(n*n*n*s+r*n*a*q+r*a*a*p+a*a*a*m[o])},
eq(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(a<=0){s=h.a
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
b.$flags&2&&A.d(b)
p=b.length
if(0>=p)return A.a(b,0)
b[0]=q
if(1>=r)return A.a(s,1)
s=s[1]
if(1>=p)return A.a(b,1)
b[1]=s
return}if(a>=1){s=h.a
r=s.length
if(6>=r)return A.a(s,6)
q=s[6]
b.$flags&2&&A.d(b)
p=b.length
if(0>=p)return A.a(b,0)
b[0]=q
if(7>=r)return A.a(s,7)
s=s[7]
if(1>=p)return A.a(b,1)
b[1]=s
return}s=h.b
o=B.k.gar(s)*a
r=s.length
n=r-1
for(m=n,l=0;l+1<m;){k=B.b.I(l+m,1)
if(!(k<r))return A.a(s,k)
if(s[k]<=o)l=k
else m=k}if(!(m>=0&&m<r))return A.a(s,m)
q=s[m]
if(!(l>=0&&l<r))return A.a(s,l)
s=s[l]
j=q-s
i=(l+(j===0?0:(o-s)/j))/n
s=h.bn(i,0)
b.$flags&2&&A.d(b)
r=b.length
if(0>=r)return A.a(b,0)
b[0]=s
s=h.bn(i,1)
b.$flags&2&&A.d(b)
if(1>=r)return A.a(b,1)
b[1]=s}}
A.fN.prototype={
h7(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=J.U(i)
switch(A.j(A.Z(h.h(i,0)))){case 0:s=h.h(i,1)==null?null:A.C(h.h(i,1))
r=A.j(A.Z(h.h(i,2)))
r=new A.dx([0,A.aQ(h.h(i,3)),s,0,r])
i=r
break
case 1:s=A.C(h.h(i,1))
i=new A.dv([1,t.bm.a(h.h(i,2)),s,A.aQ(h.h(i,3))])
break
case 2:s=A.j(A.Z(h.h(i,1)))
r=A.C(h.h(i,2))
q=A.C(h.h(i,3))
p=A.Z(h.h(i,4))
o=A.j(A.Z(h.h(i,5)))
n=A.j(A.Z(h.h(i,6)))
m=A.j(A.Z(h.h(i,7)))
l=A.j(A.Z(h.h(i,8)))
n=new A.dq([2,q,r,p,o,m,A.aQ(h.h(i,9)),s,l,n])
i=n
break
case 5:s=A.j(A.Z(h.h(i,1)))
r=A.C(h.h(i,2))
q=A.C(h.h(i,3))
p=A.j(A.Z(h.h(i,4)))
o=A.j(A.Z(h.h(i,5)))
n=A.Z(h.h(i,6))
m=A.Z(h.h(i,7))
l=A.j(A.Z(h.h(i,8)))
k=A.j(A.Z(h.h(i,9)))
j=A.j(A.Z(h.h(i,10)))
l=new A.dr([5,q,r,m,k,A.aQ(h.h(i,11)),s,n,o,p,j,l])
i=l
break
case 4:i=B.aC
break
default:i=A.z(B.a0)}return i}}
A.iX.prototype={
$3(a,b,c){var s=$.a6,r=$.eQ
return new A.aN(this.a.gcn()-a,s-b.a-c,r-b.b)},
$S:73}
A.iW.prototype={
$1(a){var s,r=this.b
if(r.gt().length<a){s=Math.max(65536,r.gt().length)
while(s<a)s*=2
this.a.a=0
r.ap(s,0)}},
$S:16}
A.iY.prototype={
$1(a){return A.b4(this.a.gt(),0,a)},
$S:75}
A.iZ.prototype={
$1(a){var s=this,r=s.b,q=r.gt()
if(q.length<=262144){s.a.a=0
return}if(a<=65536){q=s.a
if(++q.a>=16){q.a=0
r.ap(65536,0)}}else s.a.a=0},
$S:16}
A.j3.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n=this.a,m=n.B(0,a)
if(m==null)return
n.p(0,a,m)
n=this.b
s=n.h(0,a)
r=(s==null?0:s)+1
n.p(0,a,r)
n=this.c
q=n.h(0,a)
if(q==null){q=A.a_(t.N,t.B)
n.p(0,a,q)}p=d?1:c
o=q.h(0,b)
q.p(0,b,new A.dt(r,o==null?p:Math.max(o.b,p)))
if(q.gm(q)>1)q.ba(0,new A.j4(b,r))},
$S:17}
A.j4.prototype={
$2(a,b){A.C(a)
t.B.a(b)
return a!==this.a&&this.b-b.a>32},
$S:77}
A.j0.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n,m=this,l=m.a
if(!l.aG(a))return
s=m.b
r=s.h(0,a)
if(r!=null&&r.gaK(r))for(q=r.ge1(),q=q.gG(q),p=m.c;q.v();){o=q.gC()
if(!p.e7(o.a,o.b.b))return}else{q=d?1:c
if(!m.c.e7(b,q))return}s.B(0,a)
m.d.B(0,a)
n=l.B(0,a)
if(n==null)return
m.e.cw(n)},
$S:17}
A.j_.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.B(0,a)
if(j!=null)l.b.cw(j)
s=l.c
s.B(0,a)
r=l.d
r.B(0,a)
l.e.B(0,a)
for(q=l.b,p=A.o(k).i("X<1>");k.a>=24;){o=new A.X(k,p).gG(0)
if(!o.v())A.z(A.aJ())
n=o.gC()
m=k.B(0,n)
m.toString
s.B(0,n)
r.B(0,n)
q.cw(m)}k.p(0,a,b)},
$S:78}
A.j2.prototype={
$2(a,b){var s=this.a.h(0,b),r=s==null?new A.du(3,b,a):new A.c3(1,s,a)
this.b.ah(r)},
$S:79}
A.j1.prototype={
$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0=this
try{d2=f1>=0
if(d2&&0!==f2){f0.a.ah(new A.cz(5,f8,f0.b.ax))
return}s=g0>1?1:0
d3=s
if(typeof d3!=="number")return A.au(d3)
r=g0*f6+(g0-1)*d3
d3=r
if(typeof d3!=="number")return A.au(d3)
q=g3*d3
p=g3*f6
o=null
n=null
o=null
n=null
f0.c.$1(q)
d3=s
if(typeof d3!=="number")return d3.cE()
if(d3>0){m=1
d3=f0.d
d4=t.a
for(;;){d5=m
if(typeof d5!=="number")return d5.cF()
if(!(d5<g0))break
d5=m
d6=s
if(typeof d6!=="number")return A.au(d6)
if(typeof d5!=="number")return d5.a8()
l=(d5*(f6+d6)-1)*g3
d5=d3.c
if(d5!=null){d6=d4.a(A.u($.k.memory).buffer)
d7=d3.b
d5=new Uint32Array(d6,d5,d7)}else{d5=d3.d
d5.toString}d6=l
if(typeof d6!=="number")return d6.aC()
B.m.am(d5,l,d6+g3,0)
d5=m
if(typeof d5!=="number")return d5.aC()
m=d5+1}}k=0
j=0
i=-1
h=0
g=0
f=0
d3=f0.b
e=d3.w
d=2654435769
c=2246822507
b=null
f0.e.$4$poster(f3,f4,g2,f7)
a=0
d4=f0.Q
d5=f0.r
d6=f0.x
d8=f0.y
d9=f0.z
e0=f0.d
e1=0!==f2
e2=t.a
e3=g0===1
for(;;){e4=a
if(typeof e4!=="number")return e4.cF()
if(!(e4<g0))break
A:{if(d2&&e1){f0.a.ah(new A.cz(5,f8,d3.ax))
f0.f.$1(q)
return}e4=a
if(typeof e4!=="number")return A.au(e4)
a0=A.pi(g1+e4,g2,f5)
e4=a0
if(typeof e4!=="number")return A.au(e4)
a1=f9+e4
e4=a
e5=s
if(typeof e5!=="number")return A.au(e5)
if(typeof e4!=="number")return e4.a8()
a2=e4*(f6+e5)
e5=a2
if(typeof e5!=="number")return e5.a8()
a3=e5*g3
a4=e0.ev(0,a3,p)
e5=a4
e4=e5.c
if(e4!=null){e6=e2.a(A.u($.k.memory).buffer)
d7=e5.b
e4=new Uint32Array(e6,e4,d7)}else{e4=e5.d
e4.toString}a5=A.b4(e4,0,null)
a6=d3.el(a5,f4,a0,f6,f7,g2,g3)
if(a6){e4=j
if(typeof e4!=="number")return e4.aC()
j=e4+1
if(e){a7=d3.ch
a8=d3.CW
if(e3){d=a7
c=a8}else if(J.l(a7,0)&&J.l(a8,0))e=!1
else{a9=A.kj(d,c,a7,a8)
b0=null
b1=null
b0=a9.a
b1=a9.b
d=b0
c=b1}}break A}if(b==null)b=d5.B(0,f3)
if(b==null){f0.w.$2(f8,f3)
return}d5.p(0,f3,b)
e4=a4
e4.toString
b2=e4
b3=d6.gcn()
b4=new A.cx($.a6,$.eQ)
b5=0
A.ls(b.a,a1,b2,g3,f6,d8,null)
b6=d9.$3(b3,b4,b5)
e4=h
e5=b6.a
if(typeof e4!=="number")return e4.aC()
h=e4+e5
e5=g
e4=b6.b
if(typeof e5!=="number")return e5.aC()
g=e5+e4
e4=f
e5=b6.c
if(typeof e4!=="number")return e4.aC()
f=e4+e5
e5=k
if(typeof e5!=="number")return e5.aC()
k=e5+1
b7=null
e5=a4
e4=e5.c
if(e4!=null){e6=e2.a(A.u($.k.memory).buffer)
d7=e5.b
e4=new Uint32Array(e6,e4,d7)}else{e4=e5.d
e4.toString}b7=A.b4(e4,0,null)
b8=d3.cK(f4,a0,f6,f7,d4,b7,g2,g3)
if(b8.a[2]>0)i=b8.a[2]
if(e){b9=b8.a[3]
c0=b8.a[4]
if(e3){d=b9
c=c0}else if(J.l(b9,0)&&J.l(c0,0))e=!1
else{c1=A.kj(d,c,b9,c0)
c2=null
c3=null
c2=c1.a
c3=c1.b
d=c2
c=c3}}}e4=a
if(typeof e4!=="number")return e4.aC()
a=e4+1}c4=null
c5=f0.as.$1(q)
c4=new Uint8Array(A.ae(c5))
c6=null
c7=null
if(!e){c6=0
c7=0}else if(e3){c6=d
c7=c}else{e7=d^g0
e8=c+A.J(g0,2654435761)>>>0
e7=A.J((e7^e7>>>15)>>>0,2246822519)
e7=(e7^e7>>>13)>>>0
e8=A.J((e8^e8>>>16)>>>0,3266489917)
e8=(e8^e8>>>15)>>>0
c8=new A.N(e7,e7===0&&e8===0?1:e8)
c9=null
d0=null
c9=c8.a
d0=c8.b
c6=c9
c7=d0}b0=k
b1=j
c2=i
d3=d3.ax
c3=h
c9=g
d0=f
d2=q
if(typeof d2!=="number")return d2.a8()
f0.a.ah(new A.ds([4,b1,c2,f4,c6,c7,d0,c9,c4,c3,f8,g0,r,g1,g3,d2*4,b0,d3]))
f0.f.$1(q)
f0.at.$4$poster(f3,f4,g2,f7)}catch(e9){d1=A.al(e9)
f0.a.ah(new A.c3(1,J.bN(d1),f8))}},
$S:80}
A.iV.prototype={
$1(h0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8=this,g9=null
A:{if(h0==null){a8=g8.b
a8.cl()
a8.dU()
g8.c.j(0)
g8.d.j(0)
g8.e.j(0)
g8.f.Z()
g8.r.Z()
a8=g8.a
a9=a8.d
if(a9!=null)a9.Z()
a8.d=null
g8.w.a.ck()
A.u(v.G.self).close()
return}b0=t.am.b(h0)
b1=g9
b2=g9
b3=g9
b4=g9
a8=!1
if(b0){a9=h0.a
b5=a9[0]
if(0===b5){b6=a9[2]
if(t.dk.b(b6)){A.id(b6)
b7=a9[3]
if(A.n(b7)){A.j(b7)
b8=a9[4]
if(A.n(b8)){A.j(b8)
b9=a9[1]
a8=A.b_(b9)
if(a8){A.aQ(b9)
b4=b9}b3=b8}b2=b7}b1=b6}}}else b5=g9
if(a8){a8=g8.b
a8.b=A.j(b3)
a8.fo(0)
a8.shB(b2)
a8.sh3(b4)
a8.es(b1)
break A}c0=t.hh.b(h0)
c1=g9
c2=g9
c3=!1
if(c0){if(b0)a8=b5
else{b5=A.O()
a8=b5
b0=!0}c1=1===a8
a8=c1
if(a8){c2=A.O()
c3=!0}}s=null
r=null
q=null
a8=!1
if(t.cm.b(h0)){c4=!0
if(c0)a9=c1
else{if(b0)a9=b5
else{b5=h0.a[0]
a9=b5
b0=!0}c1=1===a9
a9=c1}if(a9){if(c3)a9=c2
else{c2=h0.a[2]
a9=c2
c3=c4}if(typeof a9=="string"){if(c3)a9=c2
else{c2=h0.a[2]
a9=c2
c3=c4}s=A.C(a9)
a9=h0.a
c5=a9[1]
c6=t.p
if(c6.b(c5)){r=c6.a(c5)
c7=a9[3]
a8=A.b_(c7)
if(a8)q=A.aQ(c7)}}}}if(a8){try{a8=s
a9=A.oX(r)
c6=A.jE(new A.dT(q))
c8=new Float32Array(256)
c9=a9.length
d0=new A.hT(a9,c9,c8,new Float64Array(64))
if(c9>=3&&a9[0]===239&&a9[1]===187&&a9[2]===191)d0.c=3
d0.U()
d1=d0.c3(g9)
d0.U()
a9=d0.c
if(a9!==c9)A.z(A.H("Unexpected trailing character at "+a9,g9,g9))
if(!t.P.b(d1))A.z(B.a2)
c6.h2(d1)
g8.x.$2(a8,new A.cm(c6))}catch(d2){p=A.al(d2)
a8=g8.y
if(a8.a>=24)a8.B(0,new A.X(a8,A.o(a8).i("X<1>")).ga7(0))
a8.p(0,s,J.bN(p))}break A}o=null
n=null
m=null
l=null
k=null
j=null
i=null
h=null
g=null
d3=g9
d4=g9
d5=!1
d6=g9
d7=!1
d8=g9
d9=!1
e0=g9
e1=!1
e2=g9
e3=!1
a8=!1
if(t.gN.b(h0)){c4=!0
if(b0)a9=b5
else{b5=h0.a[0]
a9=b5
b0=!0}e4=2===a9
if(e4){a9=h0.a
d3=a9[7]
d5=A.n(d3)
if(d5){A.j(d3)
o=d3
d4=a9[2]
if(typeof d4=="string"){A.C(d4)
n=d4
if(c3)c6=c2
else{c2=a9[1]
c6=c2
c3=c4}if(typeof c6=="string"){if(c3)c6=c2
else{c2=a9[1]
c6=c2
c3=c4}m=A.C(c6)
e5=a9[3]
if(typeof e5=="number"){l=A.Z(e5)
e6=a9[4]
d7=A.n(e6)
if(d7){k=A.j(e6)
d6=a9[9]
d9=A.n(d6)
if(d9){A.j(d6)
j=d6
d8=a9[5]
e1=A.n(d8)
if(e1){A.j(d8)
i=d8
e0=a9[8]
e3=A.n(e0)
if(e3){A.j(e0)
h=e0
e2=a9[6]
a8=A.b_(e2)
if(a8){A.aQ(e2)
g=e2}}}}}}}}}}}else e4=!1
if(a8){try{g8.z.$4$poster(m,n,h,g)
a8=j
a9=i
if(typeof a8!=="number")return a8.a8()
if(typeof a9!=="number")return A.au(a9)
f=a8*a9
a9=f
if(typeof a9!=="number")return a9.ai()
e=a9<<2>>>0
d=null
g8.Q.$1(f)
a9=g8.as
d=a9.$1(f)
a8=g8.b
c6=n
c8=j
c9=i
e7=h
e8=g
e9=k
c=a8.el(d,c6,e9,c9,e8,e7,c8)
if(c){g8.at.$4$poster(m,n,h,g)
b=new Uint8Array(A.ae(d))
a9=a8.ax
c6=a8.ch
g8.w.ah(new A.cw([0,-1,n,c6,a8.CW,0,0,b,0,o,e,!1,a9]))
g8.ax.$1(f)
return}c6=g8.c
a=c6.B(0,m)
if(a==null){g8.ay.$2(o,m)
return}c6.p(0,m,a)
a0=g8.ch.gcn()
a1=new A.cx($.a6,$.eQ)
a2=0
c6=l
c8=j
c9=i
A.ls(a.a,c6,g8.r,c8,c9,g8.f,g9)
a3=g8.CW.$3(a0,a1,a2)
a4=null
a4=a9.$1(f)
a9=n
c9=j
c8=i
c6=h
e7=g
a5=a8.cK(a9,k,c8,e7,g8.cx,a4,c6,c9)
a6=new Uint8Array(A.ae(a4))
c9=a5.a[2]
a8=a8.ax
c6=a3.a
e7=a3.b
c8=a3.c
a9=a5.a[3]
g8.w.ah(new A.cw([0,c9,n,a9,a5.a[4],c8,e7,a6,c6,o,e,!0,a8]))
g8.ax.$1(f)
g8.at.$4$poster(m,n,h,g)}catch(d2){a7=A.al(d2)
g8.w.ah(new A.c3(1,J.bN(a7),o))}break A}f0=g9
f1=!1
f2=g9
f3=!1
f4=g9
f5=!1
f6=g9
f7=!1
o=g9
n=g9
s=g9
f8=g9
f9=g9
g0=g9
g1=g9
j=g9
i=g9
h=g9
g=g9
a8=!1
if(t.a8.b(h0)){c4=!0
g2=!0
g3=!0
g4=!0
g5=!0
g6=!0
g7=!0
if(b0)a9=b5
else{b5=h0.a[0]
a9=b5
b0=!0}if(5===a9){if(e4)a9=d3
else{d3=h0.a[6]
a9=d3
e4=g2}if(A.n(a9)){if(e4)a9=d3
else{d3=h0.a[6]
a9=d3
e4=g2}A.j(a9)
if(d5)c6=d4
else{d4=h0.a[2]
c6=d4
d5=g3}if(typeof c6=="string"){if(d5)c6=d4
else{d4=h0.a[2]
c6=d4
d5=g3}A.C(c6)
if(c3)c8=c2
else{c2=h0.a[1]
c8=c2
c3=c4}f1=typeof c8=="string"
if(f1){if(c3)c8=c2
else{c2=h0.a[1]
c8=c2
c3=c4}A.C(c8)
c9=h0.a
f0=c9[9]
f3=A.n(f0)
if(f3){A.j(f0)
f2=c9[8]
f5=A.n(f2)
if(f5){A.j(f2)
f4=c9[7]
f7=typeof f4=="number"
if(f7){A.Z(f4)
f6=c9[3]
if(typeof f6=="number"){A.Z(f6)
if(d7)e7=d6
else{d6=c9[11]
e7=d6
d7=g4}if(A.n(e7)){if(d7)e7=d6
else{d6=c9[11]
e7=d6
d7=g4}A.j(e7)
if(d9)e8=d8
else{d8=c9[4]
e8=d8
d9=g5}if(A.n(e8)){if(d9)e8=d8
else{d8=c9[4]
e8=d8
d9=g5}A.j(e8)
if(e1)e9=e0
else{e0=c9[10]
e9=e0
e1=g6}if(A.n(e9)){if(e1)e9=e0
else{e0=c9[10]
e9=e0
e1=g6}A.j(e9)
if(e3)a8=e2
else{e2=c9[5]
a8=e2
e3=g7}a8=A.b_(a8)
if(a8){if(e3)c9=e2
else{e2=c9[5]
c9=e2
e3=g7}A.aQ(c9)
g=c9}h=e9}i=e8}j=e7}g1=f6}g0=f4}f9=f2}f8=f0}s=c8}n=c6}o=a9}}}if(a8){g8.cy.$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(-1,0,s,n,g1,i,g,o,g0,f9,f8,h,j)
break A}if(t.bx.b(h0)){g3=!0
if(b0)a8=b5
else{b5=A.O()
a8=b5
b0=!0}if(6===a8){if(e4)a8=d3
else{d3=A.O()
a8=d3
e4=!0}if(A.n(a8)){A.j(e4?d3:A.O())
if(d5)a8=d4
else{d4=A.O()
a8=d4
d5=g3}if(typeof a8=="string"){if(d5)a8=d4
else{d4=A.O()
a8=d4
d5=g3}A.C(a8)
if(c3)a8=c2
else{c2=A.O()
a8=c2
c3=!0}if(typeof a8=="string"){A.C(c3?c2:A.O())
if(f1)a8=f0
else{f0=A.O()
a8=f0
f1=!0}if(A.n(a8)){A.j(f1?f0:A.O())
if(f3)a8=f2
else{f2=A.O()
a8=f2
f3=!0}if(A.n(a8)){A.j(f3?f2:A.O())
if(f5)a8=f4
else{f4=A.O()
a8=f4
f5=!0}if(typeof a8=="number"){A.Z(f5?f4:A.O())
if(f7)a8=f6
else{f6=A.O()
a8=f6
f7=!0}if(typeof a8=="number"){A.Z(f7?f6:A.O())
if(d7)a8=d6
else{d6=A.O()
a8=d6
d7=!0}if(A.n(a8)){A.j(d7?d6:A.O())
if(d9)a8=d8
else{d8=A.O()
a8=d8
d9=!0}if(A.n(a8)){A.j(d9?d8:A.O())
if(e1)a8=e0
else{e0=A.O()
a8=e0
e1=!0}if(A.n(a8)){A.j(e1?e0:A.O())
if(e3)a8=e2
else{e2=A.O()
a8=e2
e3=!0}if(A.b_(a8)){A.aQ(e3?e2:A.O())
A.O()}}}}}}}}}}}}}n=g9
a8=!1
if(t.bn.b(h0)){if(b0)a9=b5
else{b5=A.O()
a9=b5
b0=!0}if(3===a9){if(d5)a8=d4
else{d4=A.O()
a8=d4
d5=!0}a8=typeof a8=="string"
if(a8)n=A.C(d5?d4:A.O())}}if(a8){a8=g8.b
a8.hd(n)
a8.hj(n)
for(a9=g8.d,a9=new A.aC(a9,a9.r,a9.e,A.o(a9).i("aC<2>"));a9.v();)a9.d.B(0,n)
g8.w.ah(new A.cy(2,n,a8.ax))
break A}if(t.dn.b(h0))a8=4===(b0?b5:h0.a)
else a8=!1
if(a8){a8=g8.b
a8.dU()
a8.cl()
a8.cH()
g8.c.j(0)
g8.d.j(0)
g8.e.j(0)
g8.y.j(0)
a9=g8.f
a9.eh()
a9.ek(!0)
a9=g8.cx
a9.c=0
if(a9.b.length>131072)a9.b=new Uint8Array(131072)
g8.a.a=0
a9=g8.r
if(a9.gt().length>65536)a9.ap(65536,0)
g8.w.ah(new A.cy(2,"",a8.ax))}}},
$S:81}
A.iO.prototype={
$1(a){return this.eo(a)},
eo(a5){var s=0,r=A.ln(t.b),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
var $async$$1=A.lw(function(a6,a7){if(a6===1){p.push(a7)
s=q}for(;;)switch(s){case 0:q=3
e=t.a6.a(a5.data)
n=new A.fN(e)
d=o.a
s=!d.a?6:8
break
case 6:if(A.j(A.Z(J.ap(n.a,0)))!==-1)throw A.f(B.U)
q=10
s=13
return A.ie(A.k4(A.u(A.u(v.G.self).fetch(A.C(J.ap(n.a,1)))),t.m),$async$$1)
case 13:m=a7
s=A.aQ(m.ok)?14:15
break
case 14:a3=A
a4=A
s=17
return A.ie(A.k4(A.u(m.arrayBuffer()),t.a),$async$$1)
case 17:s=16
return A.ie(a3.iM(a4.ju(a7,0,null)),$async$$1)
case 16:case 15:q=3
s=12
break
case 10:q=9
a1=p.pop()
s=12
break
case 9:s=3
break
case 12:A.pl(o.b)
d.a=!0
l=null
k=null
d=$.k
j=A.k0([-2,d!=null])
l=j.a
k=j.b
A.u(v.G.self).postMessage(l,k)
s=7
break
case 8:d=o.b.a
b=A.o(d)
a=b.c.a(n.h7())
a0=d.b
if(a0>=4)A.z(d.cR())
if((a0&1)!==0)d.c7(a)
else if((a0&3)===0)d.cZ().l(0,new A.bZ(a,b.i("bZ<1>")))
case 7:q=1
s=5
break
case 3:q=2
a2=p.pop()
i=A.al(a2)
h=null
g=null
f=A.k0([-3,A.y(i)])
h=f.a
g=f.b
A.u(v.G.self).postMessage(h,g)
s=5
break
case 2:s=1
break
case 5:return A.l9(null,r)
case 1:return A.l8(p.at(-1),r)}})
return A.la($async$$1,r)},
$S:82}
A.iP.prototype={
$1(a){return A.mA(new A.iO(this.a,this.b).$1(A.u(a)),t.b)},
$S:83}
A.hb.prototype={
ah(a){var s=A.oY(a)
A.u(v.G.self).postMessage(s.a,s.b)}};(function aliases(){var s=J.bx.prototype
s.eA=s.u})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u
s(J,"og","mH",84)
r(A,"ot","mV",3)
q(A,"oM","nh",5)
q(A,"oN","ni",5)
q(A,"oO","nj",5)
r(A,"ly","oH",0)
s(A,"oQ","ow",9)
r(A,"oP","ov",0)
p(A.M.prototype,"geW","eX",9)
q(A,"k5","dJ",1)
var m
o(m=A.ey.prototype,"ghO","D",44)
o(m,"gbe","cJ",45)
o(m,"ghe","hf",46)
o(m,"ghy","hz",47)
o(m,"ghv","cu",48)
p(m=A.a7.prototype,"gh0","n",68)
n(m,"ghg","a0",0)
q(A,"pm","aL",57)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.e,null)
q(A.e,[A.jn,J.B,A.d8,J.bO,A.R,A.bu,A.fz,A.m,A.bT,A.cU,A.df,A.am,A.I,A.di,A.bf,A.fK,A.fo,A.cN,A.dA,A.x,A.fc,A.cT,A.aC,A.cS,A.e_,A.dj,A.cp,A.fW,A.i7,A.e6,A.aS,A.ez,A.i5,A.i2,A.eq,A.ay,A.eu,A.bj,A.M,A.er,A.da,A.dB,A.es,A.dh,A.bG,A.ev,A.aV,A.eF,A.fP,A.eD,A.bm,A.L,A.dQ,A.dS,A.eJ,A.hc,A.e9,A.d9,A.hd,A.a1,A.aK,A.a2,A.eG,A.fB,A.cn,A.fn,A.f3,A.fO,A.f5,A.eo,A.dV,A.bA,A.ha,A.dX,A.eE,A.eW,A.fe,A.aD,A.bd,A.b2,A.fi,A.i0,A.fq,A.cm,A.ft,A.ad,A.bY,A.c,A.bF,A.he,A.hY,A.ey,A.bk,A.W,A.bo,A.bJ,A.ct,A.c4,A.ac,A.hM,A.ex,A.a9,A.a8,A.aU,A.eA,A.bn,A.bw,A.a7,A.as,A.f_,A.ck,A.hT,A.dT,A.f9,A.E,A.dz,A.fN,A.hb])
q(J.B,[J.cP,J.cR,J.T,J.bR,J.bS,J.ch,J.bQ])
q(J.T,[J.bx,J.w,A.bz,A.d1])
q(J.bx,[J.ea,J.co,J.aA])
r(J.dY,A.d8)
r(J.f6,J.w)
q(J.ch,[J.cQ,J.dZ])
q(A.R,[A.bb,A.bh,A.e0,A.en,A.ee,A.cJ,A.ew,A.b1,A.dd,A.em,A.bC,A.dR])
q(A.bu,[A.dO,A.dP,A.ek,A.iJ,A.iL,A.fS,A.fR,A.ig,A.hD,A.fC,A.fg,A.f0,A.iT,A.iU,A.f4,A.hG,A.im,A.iB,A.ii,A.h7,A.h8,A.fY,A.fX,A.h4,A.h2,A.h0,A.h1,A.h_,A.h6,A.i4,A.h9,A.hR,A.hP,A.hQ,A.hS,A.hI,A.hK,A.hL,A.hJ,A.hV,A.hU,A.i1,A.fH,A.fE,A.fG,A.fa,A.iX,A.iW,A.iY,A.iZ,A.j3,A.j0,A.j1,A.iV,A.iO,A.iP])
q(A.dO,[A.iR,A.fr,A.fT,A.fU,A.i3,A.hv,A.hz,A.hy,A.hx,A.hw,A.hC,A.hB,A.hA,A.fD,A.i_,A.hZ,A.fV,A.hW,A.fQ,A.is,A.i9,A.i8,A.hH,A.ic,A.fl,A.fk,A.hs,A.ht,A.hm,A.hn,A.ho,A.hp,A.hq,A.hr,A.hg,A.hi,A.hh,A.hu,A.hf,A.hk,A.hj,A.hl])
q(A.m,[A.r,A.bU,A.de,A.ep])
q(A.r,[A.ab,A.X,A.fd,A.bc])
r(A.cM,A.bU)
q(A.ab,[A.Y,A.eC])
q(A.I,[A.cu,A.ak,A.bH,A.b6])
r(A.dp,A.cu)
q(A.ak,[A.cv,A.dq,A.dr,A.cw,A.ds,A.aO,A.dv,A.dw,A.cA,A.dx,A.bI])
q(A.bH,[A.N,A.cx,A.dt])
q(A.b6,[A.aN,A.du,A.cy,A.c3,A.cz])
q(A.bf,[A.cL,A.dy])
r(A.S,A.cL)
r(A.d4,A.bh)
q(A.ek,[A.eg,A.cg])
r(A.eI,A.cJ)
q(A.x,[A.ba,A.eB])
q(A.dP,[A.f7,A.iK,A.ih,A.iD,A.hE,A.ff,A.fh,A.hO,A.f2,A.f1,A.iu,A.iv,A.iw,A.ix,A.iy,A.iz,A.it,A.iA,A.fu,A.fv,A.fw,A.fx,A.iq,A.ip,A.fZ,A.h3,A.h5,A.j4,A.j_,A.j2])
r(A.an,A.ba)
r(A.ci,A.bz)
q(A.d1,[A.e3,A.af])
q(A.af,[A.dk,A.dm])
r(A.dl,A.dk)
r(A.d_,A.dl)
r(A.dn,A.dm)
r(A.d0,A.dn)
q(A.d_,[A.cj,A.cW])
q(A.d0,[A.e5,A.cX,A.cZ,A.e7,A.d2,A.d3,A.bV])
r(A.cB,A.ew)
r(A.dg,A.eu)
r(A.cq,A.dB)
r(A.dD,A.da)
r(A.cr,A.dD)
r(A.cs,A.dh)
r(A.bZ,A.bG)
r(A.bl,A.dy)
r(A.c1,A.bl)
r(A.e1,A.dQ)
r(A.f8,A.dS)
q(A.b1,[A.be,A.dU])
q(A.fO,[A.hF,A.ib])
q(A.bA,[A.e2,A.ef,A.bW])
q(A.a1,[A.cf,A.fM])
q(A.cf,[A.cI,A.dM])
r(A.cK,A.hc)
r(A.dW,A.dX)
q(A.eA,[A.at,A.aW,A.b5])
s(A.dk,A.L)
s(A.dl,A.am)
s(A.dm,A.L)
s(A.dn,A.am)
s(A.cq,A.es)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",i:"double",av:"num",p:"String",t:"bool",a2:"Null",v:"List",e:"Object",aj:"Map",K:"JSObject"},mangledNames:{},types:["~()","t(A)","b(b,b)","b()","t(ac)","~(~())","~(@)","a2(@)","a2()","~(e,aE)","@()","t()","~(b,b)","t(a9)","t(@)","bv(@,c,bv?,b,b)","~(b)","~(p,p,b{poster!t})","t(e,ad<a7>)","e(e,aE)","t(bA)","@(@)","~(bE)","~(i,i,i,i,i,i,i,i)","t(a7,b)","a2(@,aE)","b(i,i,i)","~(b,@)","t(e,bY)","az<~>()","t(e,ad<i>)","t(bk,ad<b2>)","b(b,b,b?,b?)","~(ac,as)","~(A,as)","a2(~())","E(b{dimensions:b})","a2(e,aE)","i(p,i)","@(@,p)","~(@,b)","~(v<A>)","A(W)","~(e?,e?)","E(E)","A(A)","aM(aM)","ac(ac)","a9(a9)","E()","c4()","W()","bo()","aU()","at()","aW()","b5()","b(b)","a8()","bk()","bJ()","ct()","ac()","a9()","bF()","t(E)","~(p,@)","t(aM)","~(i,i)","~(b,b,b)","b(b,b,i)","i(i)","i(i,i,i)","+(b,b,b)(b,+calls,copiedBytes(b,b),b)","@(p)","bE(b)","a2(aA,aA)","t(p,+lastTouch,requiredFrames(b,b))","~(p,cm)","~(b,p)","~({cancelSlot!b,cancelToken!b,contentKey!p,entryKey!p,frameStep!i,height!b,poster!t,reqId!b,startFrame!i,stripCount!b,stripStart!b,totalFrames!b,width!b})","~(e?)","az<a2>(K)","K(K)","b(@,@)","e?(e?)","bn()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;":a=>b=>b instanceof A.dp&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.N&&a.b(c.a)&&b.b(c.b),"2;calls,copiedBytes":(a,b)=>c=>c instanceof A.cx&&a.b(c.a)&&b.b(c.b),"2;lastTouch,requiredFrames":(a,b)=>c=>c instanceof A.dt&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.aN&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;contentKey,requestId":(a,b,c)=>d=>d instanceof A.du&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;entryKey,workerRamBytes":(a,b,c)=>d=>d instanceof A.cy&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;message,requestId":(a,b,c)=>d=>d instanceof A.c3&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;requestId,workerRamBytes":(a,b,c)=>d=>d instanceof A.cz&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.aO&&A.b8(a,b.a),"4;bytes,contentKey,useSimd":a=>b=>b instanceof A.dv&&A.b8(a,b.a),"5;":a=>b=>b instanceof A.dw&&A.b8(a,b.a),"5;deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes":a=>b=>b instanceof A.dx&&A.b8(a,b.a),"5;compressedBytes,crc31,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cA&&A.b8(a,b.a),"6;":a=>b=>b instanceof A.bI&&A.b8(a,b.a),"10;":a=>b=>b instanceof A.cv&&A.b8(a,b.a),"10;contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width":a=>b=>b instanceof A.dq&&A.b8(a,b.a),"12;contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width":a=>b=>b instanceof A.dr&&A.b8(a,b.a),"13;entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes":a=>b=>b instanceof A.cw&&A.b8(a,b.a),"18;compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes":a=>b=>b instanceof A.ds&&A.b8(a,b.a)}}
A.nG(v.typeUniverse,JSON.parse('{"aA":"bx","ea":"bx","co":"bx","pC":"bz","cP":{"B":[],"t":[],"D":[]},"cR":{"B":[],"a2":[],"D":[]},"T":{"B":[],"K":[]},"bx":{"T":[],"B":[],"K":[]},"bR":{"B":[]},"bS":{"B":[]},"w":{"v":["1"],"T":[],"r":["1"],"B":[],"K":[],"m":["1"]},"dY":{"d8":[]},"f6":{"w":["1"],"v":["1"],"T":[],"r":["1"],"B":[],"K":[],"m":["1"]},"bO":{"aa":["1"]},"ch":{"i":[],"av":[],"B":[],"b9":["av"]},"cQ":{"i":[],"b":[],"av":[],"B":[],"b9":["av"],"D":[]},"dZ":{"i":[],"av":[],"B":[],"b9":["av"],"D":[]},"bQ":{"p":[],"B":[],"b9":["p"],"fp":[],"D":[]},"bb":{"R":[]},"r":{"m":["1"]},"ab":{"r":["1"],"m":["1"]},"bT":{"aa":["1"]},"bU":{"m":["2"],"m.E":"2"},"cM":{"bU":["1","2"],"r":["2"],"m":["2"],"m.E":"2"},"cU":{"aa":["2"]},"Y":{"ab":["2"],"r":["2"],"m":["2"],"ab.E":"2","m.E":"2"},"de":{"m":["1"],"m.E":"1"},"df":{"aa":["1"]},"dp":{"cu":[],"I":[]},"cv":{"ak":[],"I":[]},"dq":{"ak":[],"I":[]},"dr":{"ak":[],"I":[]},"cw":{"ak":[],"I":[]},"ds":{"ak":[],"I":[]},"N":{"bH":[],"I":[]},"cx":{"bH":[],"I":[]},"dt":{"bH":[],"I":[]},"aN":{"b6":[],"I":[]},"du":{"b6":[],"I":[]},"cy":{"b6":[],"I":[]},"c3":{"b6":[],"I":[]},"cz":{"b6":[],"I":[]},"aO":{"ak":[],"I":[]},"dv":{"ak":[],"I":[]},"dw":{"ak":[],"I":[]},"cA":{"ak":[],"I":[]},"dx":{"ak":[],"I":[]},"bI":{"ak":[],"I":[]},"di":{"aa":["1"]},"cL":{"bf":["1"],"b3":["1"],"r":["1"],"m":["1"]},"S":{"cL":["1"],"bf":["1"],"b3":["1"],"r":["1"],"m":["1"]},"d4":{"bh":[],"R":[]},"e0":{"R":[]},"en":{"R":[]},"dA":{"aE":[]},"bu":{"bP":[]},"dO":{"bP":[]},"dP":{"bP":[]},"ek":{"bP":[]},"eg":{"bP":[]},"cg":{"bP":[]},"ee":{"R":[]},"eI":{"R":[]},"ba":{"x":["1","2"],"jp":["1","2"],"aj":["1","2"],"x.K":"1","x.V":"2"},"X":{"r":["1"],"m":["1"],"m.E":"1"},"cT":{"aa":["1"]},"fd":{"r":["1"],"m":["1"],"m.E":"1"},"aC":{"aa":["1"]},"bc":{"r":["aK<1,2>"],"m":["aK<1,2>"],"m.E":"aK<1,2>"},"cS":{"aa":["aK<1,2>"]},"an":{"ba":["1","2"],"x":["1","2"],"jp":["1","2"],"aj":["1","2"],"x.K":"1","x.V":"2"},"bH":{"I":[]},"cu":{"I":[]},"b6":{"I":[]},"ak":{"I":[]},"e_":{"n1":[],"fp":[]},"dj":{"ec":[]},"ep":{"m":["ec"],"m.E":"ec"},"cp":{"aa":["ec"]},"ci":{"bz":[],"T":[],"B":[],"K":[],"D":[]},"bz":{"T":[],"B":[],"K":[],"D":[]},"d1":{"T":[],"B":[],"K":[],"V":[]},"e3":{"T":[],"B":[],"K":[],"V":[],"D":[]},"af":{"aB":["1"],"T":[],"B":[],"K":[],"V":[]},"d_":{"L":["i"],"af":["i"],"v":["i"],"aB":["i"],"T":[],"r":["i"],"B":[],"K":[],"V":[],"m":["i"],"am":["i"]},"d0":{"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"]},"cj":{"bv":[],"L":["i"],"af":["i"],"v":["i"],"aB":["i"],"T":[],"r":["i"],"B":[],"K":[],"V":[],"m":["i"],"am":["i"],"D":[],"L.E":"i"},"cW":{"eZ":[],"L":["i"],"af":["i"],"v":["i"],"aB":["i"],"T":[],"r":["i"],"B":[],"K":[],"V":[],"m":["i"],"am":["i"],"D":[],"L.E":"i"},"e5":{"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"cX":{"jj":[],"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"cZ":{"jk":[],"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"e7":{"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"d2":{"jD":[],"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"d3":{"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"bV":{"bE":[],"L":["b"],"af":["b"],"v":["b"],"aB":["b"],"T":[],"r":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"e6":{"mC":[]},"ew":{"R":[]},"cB":{"bh":[],"R":[]},"ay":{"R":[]},"dg":{"eu":["1"]},"M":{"az":["1"]},"dB":{"kE":["1"],"fA":["1"],"kW":["1"],"c_":["1"]},"cq":{"es":["1"],"dB":["1"],"kE":["1"],"fA":["1"],"kW":["1"],"c_":["1"]},"cr":{"dD":["1"],"da":["1"]},"cs":{"dh":["1"],"eh":["1"],"c_":["1"]},"dh":{"eh":["1"],"c_":["1"]},"dD":{"da":["1"]},"bZ":{"bG":["1"]},"ev":{"bG":["@"]},"bl":{"bf":["1"],"b3":["1"],"r":["1"],"m":["1"]},"c1":{"bl":["1"],"bf":["1"],"b3":["1"],"r":["1"],"m":["1"]},"bm":{"aa":["1"]},"x":{"aj":["1","2"]},"bf":{"b3":["1"],"r":["1"],"m":["1"]},"dy":{"bf":["1"],"b3":["1"],"r":["1"],"m":["1"]},"eB":{"x":["p","@"],"aj":["p","@"],"x.K":"p","x.V":"@"},"eC":{"ab":["p"],"r":["p"],"m":["p"],"ab.E":"p","m.E":"p"},"e1":{"dQ":["e?","p"]},"i":{"av":[],"b9":["av"]},"b":{"av":[],"b9":["av"]},"v":{"r":["1"],"m":["1"]},"av":{"b9":["av"]},"b3":{"r":["1"],"m":["1"]},"p":{"b9":["p"],"fp":[]},"cJ":{"R":[]},"bh":{"R":[]},"b1":{"R":[]},"be":{"R":[]},"dU":{"be":[],"R":[]},"dd":{"R":[]},"em":{"R":[]},"bC":{"R":[]},"dR":{"R":[]},"e9":{"R":[]},"d9":{"R":[]},"eG":{"aE":[]},"eo":{"fA":["v<b>"]},"e2":{"bA":[]},"ef":{"bA":[]},"dW":{"dX":[]},"bW":{"bA":[]},"W":{"A":[]},"bo":{"A":[]},"a8":{"A":[],"aM":[]},"aU":{"A":[]},"at":{"A":[]},"aW":{"A":[]},"b5":{"A":[]},"bn":{"aM":[]},"eA":{"A":[]},"mr":{"V":[]},"jk":{"v":["b"],"r":["b"],"V":[],"m":["b"]},"bE":{"v":["b"],"r":["b"],"V":[],"m":["b"]},"nf":{"v":["b"],"r":["b"],"V":[],"m":["b"]},"mB":{"v":["b"],"r":["b"],"V":[],"m":["b"]},"ne":{"v":["b"],"r":["b"],"V":[],"m":["b"]},"jj":{"v":["b"],"r":["b"],"V":[],"m":["b"]},"jD":{"v":["b"],"r":["b"],"V":[],"m":["b"]},"bv":{"v":["i"],"r":["i"],"V":[],"m":["i"]},"eZ":{"v":["i"],"r":["i"],"V":[],"m":["i"]}}'))
A.nF(v.typeUniverse,JSON.parse('{"af":1,"bG":1,"dy":1,"dS":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.eS
return{a7:s("@<~>"),v:s("ay"),fA:s("cK"),e8:s("b9<@>"),M:s("S<p>"),gw:s("r<@>"),U:s("R"),Z:s("bP"),gd:s("B"),bM:s("m<i>"),hf:s("m<@>"),hb:s("m<b>"),dh:s("w<eZ>"),gy:s("w<v<i>>"),gL:s("w<v<b>>"),f:s("w<e>"),fM:s("w<a7>"),hg:s("w<+(t,t)>"),bU:s("w<as>"),s:s("w<p>"),gC:s("w<E>"),V:s("w<aM>"),ch:s("w<a9>"),bE:s("w<ac>"),r:s("w<A>"),fq:s("w<W>"),f7:s("w<t>"),n:s("w<i>"),o:s("w<@>"),t:s("w<b>"),a2:s("w<b2?>"),a6:s("w<e?>"),cU:s("w<a9?>"),by:s("w<bJ?>"),T:s("cR"),m:s("K"),g:s("aA"),aU:s("aB<@>"),aX:s("T"),c2:s("an<e,e>"),el:s("an<e,bY>"),gt:s("an<aj<p,@>,at>"),gS:s("an<e,ad<a7>>"),fk:s("an<e,ad<i>>"),gj:s("an<bk,ad<b2>>"),ew:s("v<e>"),W:s("v<pD>"),cH:s("v<A>"),dg:s("v<i>"),j:s("v<@>"),L:s("v<b>"),P:s("aj<p,@>"),gq:s("aj<a9,b>"),x:s("aj<b,a9>"),ae:s("aj<p,+lastTouch,requiredFrames(b,b)>"),aj:s("aj<a9,+(b,c)>"),fP:s("Y<W,A>"),a:s("ci"),bm:s("bV"),b:s("a2"),K:s("e"),bl:s("bW"),b8:s("be"),fW:s("cm"),gT:s("pE"),bQ:s("+()"),gN:s("+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),a8:s("+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),e6:s("+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),bx:s("+cancelSlot,cancelToken,contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),f2:s("+compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),dn:s("+(e?)"),fr:s("+(p,b)"),eG:s("+(b,c)"),B:s("+lastTouch,requiredFrames(b,b)"),bn:s("+entryKey(e?,e?)"),ca:s("+contentKey,requestId(e?,e?,e?)"),hh:s("+contentKey,scene(e?,e?,e?)"),dH:s("+entryKey,workerRamBytes(e?,e?,e?)"),bA:s("+message,requestId(e?,e?,e?)"),cm:s("+bytes,contentKey,useSimd(e?,e?,e?,e?)"),gi:s("+(p,i,i,i,i)"),am:s("+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(e?,e?,e?,e?,e?)"),d:s("ec"),bC:s("b3<e>"),Y:s("b3<p>"),cJ:s("b3<b>"),l:s("aE"),N:s("p"),A:s("E"),dm:s("D"),k:s("bh"),h:s("V"),p:s("bE"),ak:s("co"),eU:s("de<A>"),co:s("cq<e?>"),E:s("bF"),az:s("bY"),bo:s("ct"),G:s("aM"),_:s("M<@>"),fJ:s("M<b>"),D:s("M<~>"),I:s("bk"),eV:s("a8"),C:s("a9"),ai:s("c1<aj<p,@>>"),ao:s("c1<e>"),J:s("ac"),eY:s("q3"),u:s("A"),bs:s("A(W)"),g2:s("eE"),dL:s("ad<b2>"),e:s("ad<a7>"),b_:s("ad<i>"),bD:s("W"),fv:s("dC<e?>"),d1:s("c4"),e_:s("bJ"),y:s("t"),al:s("t(e)"),aT:s("t(A)"),i:s("i"),z:s("@"),fO:s("@()"),w:s("@(e)"),Q:s("@(e,aE)"),S:s("b"),c:s("bv(@,c,bv?,b,b)?"),eH:s("az<a2>?"),an:s("K?"),bF:s("v<@>?"),eg:s("v<b>?"),g7:s("aj<+(p,i,i,i,i),bF>?"),cq:s("aj<p,aj<p,@>>?"),X:s("e?"),be:s("b3<e>?"),dk:s("p?"),g_:s("bF?"),ev:s("bG<@>?"),F:s("bj<@,@>?"),R:s("eD?"),cn:s("dz?"),fQ:s("t?"),cD:s("i?"),h6:s("b?"),cg:s("av?"),g5:s("~()?"),cy:s("~(bE)?"),q:s("av"),H:s("~"),O:s("~()"),d5:s("~(e)"),da:s("~(e,aE)"),cA:s("~(p,@)"),bp:s("~(i,i)"),fi:s("~(i,i,i,i,i,i,i,i)"),as:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a4=J.B.prototype
B.a=J.w.prototype
B.u=J.cP.prototype
B.b=J.cQ.prototype
B.c=J.ch.prototype
B.p=J.bQ.prototype
B.a5=J.aA.prototype
B.a6=J.T.prototype
B.k=A.cj.prototype
B.e=A.cW.prototype
B.f=A.cX.prototype
B.af=A.cZ.prototype
B.m=A.d2.prototype
B.d=A.bV.prototype
B.E=J.ea.prototype
B.v=J.co.prototype
B.o=new A.cK(0,"littleEndian")
B.t=new A.cK(1,"bigEndian")
B.H=new A.f3()
B.w=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.I=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.N=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.J=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.M=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.L=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.K=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.x=function(hooks) { return hooks; }

B.y=new A.e1()
B.O=new A.e9()
B.l=new A.fz()
B.i=new A.fP()
B.z=new A.ev()
B.P=new A.hF()
B.q=new A.eG()
B.Q=new A.ib()
B.R=new A.a1("Truncated LZ4 match offset",null,null)
B.S=new A.a1("Invalid Huffman code length",null,null)
B.T=new A.a1("Invalid LZ4 match offset",null,null)
B.U=new A.a1("Incompatible FastLottie worker host",null,null)
B.V=new A.a1("LZ4 literal out of bounds",null,null)
B.W=new A.a1("Empty LZ4 block",null,null)
B.X=new A.a1("Truncated LZ4 literal len",null,null)
B.Y=new A.a1("Truncated LZ4 match len",null,null)
B.Z=new A.a1("Lottie JSON exceeds decode budget",null,null)
B.a_=new A.a1("LZ4 match out of output bounds",null,null)
B.a0=new A.a1("Invalid raster worker request",null,null)
B.a1=new A.a1("Incomplete Huffman table",null,null)
B.a2=new A.a1("Expected JSON object at root",null,null)
B.a3=new A.a1("Oversubscribed Huffman table",null,null)
B.a7=new A.f8(null)
B.A=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.a8=s([10,7,2,7,0,0,0],t.t)
B.B=s([],t.o)
B.a9=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.j=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.aa=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.ab=s([10,7,7,7,7,7],t.t)
B.C=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.ac=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.ad=s(["_initialize","malloc","free","fastlottie_clear_pixels","fastlottie_fill_solid_spans_v2","fastlottie_blend_rect","fastlottie_blend_solid_v2","fastlottie_inner_shadow","fastlottie_gradient_spans_v2","fastlottie_composite_matte","fl_dense_new","fl_dense_free","fl_dense_trim","fl_dense_raster","fl_dense_raster_solid"],t.s)
B.r=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.n)
B.ae=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.D=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.aC=new A.dp(4)
B.aD=new A.N(0,-1)
B.aE=new A.N(1,4)
B.aF=new A.N(2,0)
B.aG=new A.N(3,1)
B.aH=new A.N(4,1)
B.aI=new A.N(5,1)
B.aJ=new A.N(null,null)
B.aK=new A.aN(0,0,0)
B.aL=new A.aO([0/0,0/0,0/0,0/0])
B.aM=new A.aD(0,0,0,0)
B.at={ty:0,nm:1,mn:2,ix:3,hd:4,c:5,o:6,r:7,w:8,lc:9,lj:10,ml:11,ml2:12,d:13,bm:14,g:15,s:16,e:17,t:18,h:19,a:20}
B.aN=new A.S(B.at,21,t.M)
B.ah={v:0,i:1,o:2,c:3}
B.aO=new A.S(B.ah,4,t.M)
B.av={ty:0,nm:1,mn:2,c:3,o:4,a:5,s:6,d:7,ch:8,bm:9,no:10}
B.aP=new A.S(B.av,11,t.M)
B.am={ty:0,nm:1,mn:2,ix:3,v:4}
B.F=new A.S(B.am,5,t.M)
B.ay={t:0,s:1,e:2,h:3,i:4,o:5,to:6,ti:7,n:8}
B.aQ=new A.S(B.ay,9,t.M)
B.ap={inv:0,mode:1,pt:2,o:3,x:4,nm:5}
B.aR=new A.S(B.ap,6,t.M)
B.aw={ddd:0,ind:1,ty:2,nm:3,sr:4,st:5,ip:6,op:7,ks:8,shapes:9,parent:10,ao:11,bm:12,tt:13,td:14,tp:15,masksProperties:16,hasMask:17,ef:18,hd:19,cl:20,ln:21,refId:22,w:23,h:24,ct:25,sw:26,sh:27,sc:28,tm:29,sy:30}
B.aS=new A.S(B.aw,31,t.M)
B.as={a:0,k:1,ix:2,x:3,l:4}
B.G=new A.S(B.as,5,t.M)
B.aB={v:0,fr:1,ip:2,op:3,w:4,h:5,nm:6,ddd:7,assets:8,layers:9,markers:10,meta:11,fonts:12,chars:13,slots:14,tgs:15,comps:16,fitz:17,props:18}
B.aT=new A.S(B.aB,19,t.M)
B.az={ty:0,nm:1,mn:2,ix:3,hd:4,it:5,np:6,cix:7,bm:8,cl:9}
B.aU=new A.S(B.az,10,t.M)
B.al={s:0,x:1,y:2,ix:3}
B.aV=new A.S(B.al,4,t.M)
B.aj={ty:0,nm:1,mn:2,ix:3,hd:4,ks:5,ind:6,d:7,bm:8}
B.aW=new A.S(B.aj,9,t.M)
B.an={ty:0,nm:1,mn:2,ix:3,hd:4,mm:5,bm:6,cix:7}
B.aX=new A.S(B.an,8,t.M)
B.au={}
B.aY=new A.S(B.au,0,t.M)
B.ak={a:0,s:1,i:2,f:3,n:4}
B.aZ=new A.S(B.ak,5,t.M)
B.aA={ty:0,nm:1,mn:2,ix:3,hd:4,sy:5,pt:6,p:7,r:8,ir:9,is:10,or:11,os:12,d:13,bm:14}
B.b_=new A.S(B.aA,15,t.M)
B.ag={ty:0,nm:1,np:2,mn:3,ix:4,en:5,ef:6}
B.b0=new A.S(B.ag,7,t.M)
B.ai={ty:0,nm:1,mn:2,ix:3,hd:4,p:5,s:6,r:7,d:8,bm:9}
B.b1=new A.S(B.ai,10,t.M)
B.ar={n:0,nm:1,v:2}
B.b2=new A.S(B.ar,3,t.M)
B.aq={ty:0,nm:1,mn:2,ix:3,hd:4,s:5,e:6,o:7,m:8,bm:9}
B.b3=new A.S(B.aq,10,t.M)
B.ao={ty:0,nm:1,mn:2,ix:3,hd:4,a:5,p:6,s:7,r:8,o:9,sk:10,sa:11,rx:12,ry:13,rz:14,or:15}
B.b4=new A.S(B.ao,16,t.M)
B.ax={p:0,k:1}
B.b5=new A.S(B.ax,2,t.M)
B.b6=A.b0("pr")
B.b7=A.b0("mr")
B.b8=A.b0("bv")
B.b9=A.b0("eZ")
B.ba=A.b0("mB")
B.bb=A.b0("jj")
B.bc=A.b0("jk")
B.bd=A.b0("e")
B.be=A.b0("ne")
B.bf=A.b0("jD")
B.bg=A.b0("nf")
B.bh=A.b0("bE")
B.h=new A.c(null,null)
B.n=new A.c(B.h,"layers")})();(function staticFields(){$.hN=null
$.aG=A.h([],t.f)
$.kA=null
$.fs=0
$.jx=A.ot()
$.km=null
$.kl=null
$.lD=null
$.lx=null
$.lH=null
$.iF=null
$.iN=null
$.k1=null
$.hX=A.h([],A.eS("w<v<e>?>"))
$.cC=null
$.dK=null
$.dL=null
$.jQ=!1
$.F=B.i
$.lv=null
$.jN=null
$.k=null
$.a6=0
$.eQ=0
$.fj=null
$.cV=0})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"pt","lK",()=>A.iG("_$dart_dartClosure"))
s($,"ps","j6",()=>A.iG("_$dart_dartClosure_dartJSInterop"))
s($,"qe","mb",()=>B.i.by(B.i,A.eS("az<~>()").a(new A.iR()),A.eS("az<~>")))
s($,"qb","ma",()=>A.h([new J.dY()],A.eS("w<d8>")))
s($,"pQ","lU",()=>A.bi(A.fL({
toString:function(){return"$receiver$"}})))
s($,"pR","lV",()=>A.bi(A.fL({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"pS","lW",()=>A.bi(A.fL(null)))
s($,"pT","lX",()=>A.bi(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pW","m_",()=>A.bi(A.fL(void 0)))
s($,"pX","m0",()=>A.bi(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pV","lZ",()=>A.bi(A.kM(null)))
s($,"pU","lY",()=>A.bi(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"pZ","m2",()=>A.bi(A.kM(void 0)))
s($,"pY","m1",()=>A.bi(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"pB","lQ",()=>A.js(4))
s($,"q_","kb",()=>A.ng())
s($,"pv","k7",()=>$.mb())
s($,"q7","m8",()=>A.kz(4096))
s($,"q5","m6",()=>new A.i9().$0())
s($,"q6","m7",()=>new A.i8().$0())
s($,"q9","eU",()=>A.iS(B.bd))
s($,"pF","k9",()=>{A.mX()
return $.fs})
s($,"qa","m9",()=>Symbol("jsBoxedDartObjectProperty"))
s($,"px","lN",()=>A.jh(B.ae,!1))
s($,"pw","lM",()=>A.jh(B.a9,!1))
s($,"pq","j5",()=>A.ml())
s($,"pp","k6",()=>A.mk($.j5()))
s($,"pA","lP",()=>A.kz(65536))
s($,"pz","lO",()=>{var r=A.js(16384)
B.f.am(r,0,16384,-1)
return r})
s($,"qc","ke",()=>A.ky(16384))
s($,"q8","kd",()=>A.ed("content\\('([^']*)'\\)"))
s($,"q2","m5",()=>A.ed("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*transform\\.[xy]Position;\\s*$"))
s($,"q0","m3",()=>A.ed("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*((?:content\\('[^']*'\\)\\.)+)(transform\\.scale|transform\\.rotation|opacity);\\s*$"))
s($,"q1","m4",()=>A.ed('[\\\\"\\x00-\\x1f]'))
s($,"q4","kc",()=>A.ed("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*thisComp\\.layer\\('([^']*)'\\)\\.((?:content\\('[^']*'\\)\\.)+)path;\\s*$"))
s($,"pu","lL",()=>A.js(0))
s($,"pH","ka",()=>A.ky(16384))
s($,"py","k8",()=>new A.dz(A.jr(0),A.jr(0)))
s($,"pI","bt",()=>A.jr(0))
s($,"pO","j9",()=>A.el(A.e4(A.h([0],t.n))))
s($,"pN","lT",()=>A.el(A.e4(A.h([1],t.n))))
s($,"pL","j7",()=>A.el(A.e4(A.h([100],t.n))))
s($,"pP","ja",()=>A.el(A.e4(A.h([0,0],t.n))))
s($,"pM","j8",()=>A.el(A.e4(A.h([100,100],t.n))))
s($,"pK","lS",()=>A.nc())
s($,"pJ","lR",()=>A.nb())})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bz,ArrayBuffer:A.ci,ArrayBufferView:A.d1,DataView:A.e3,Float32Array:A.cj,Float64Array:A.cW,Int16Array:A.e5,Int32Array:A.cX,Int8Array:A.cZ,Uint16Array:A.e7,Uint32Array:A.d2,Uint8ClampedArray:A.d3,CanvasPixelArray:A.d3,Uint8Array:A.bV})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.af.$nativeSuperclassTag="ArrayBufferView"
A.dk.$nativeSuperclassTag="ArrayBufferView"
A.dl.$nativeSuperclassTag="ArrayBufferView"
A.d_.$nativeSuperclassTag="ArrayBufferView"
A.dm.$nativeSuperclassTag="ArrayBufferView"
A.dn.$nativeSuperclassTag="ArrayBufferView"
A.d0.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$9=function(a,b,c,d,e,f,g,h,i){return this(a,b,c,d,e,f,g,h,i)}
Function.prototype.$8=function(a,b,c,d,e,f,g,h){return this(a,b,c,d,e,f,g,h)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.pa
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()