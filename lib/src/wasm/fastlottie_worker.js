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
if(a[b]!==s){A.qw(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.kI(b)
return new s(c,this)}:function(){if(s===null)s=A.kI(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.kI(a).prototype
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
kM(a,b,c,d){return{i:a,p:b,e:c,x:d}},
jt(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.kK==null){A.qe()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.i(A.lF("Return interceptor for "+A.A(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.il
if(o==null)o=$.il=A.js(n)
p=q[o]}if(p!=null)return p
p=A.qj(a)
if(p!=null)return p
if(typeof a=="function")return B.Z
s=Object.getPrototypeOf(a)
if(s==null)return B.C
if(s===Object.prototype)return B.C
if(typeof q=="function"){o=$.il
if(o==null)o=$.il=A.js(n)
Object.defineProperty(q,o,{value:B.t,enumerable:false,writable:true,configurable:true})
return B.t}return B.t},
nt(a,b){if(a<0||a>4294967295)throw A.i(A.at(a,0,4294967295,"length",null))
return J.nv(new Array(a),b)},
nu(a,b){if(a<0)throw A.i(A.aJ("Length must be a non-negative integer: "+a,null))
return A.e(new Array(a),b.i("u<0>"))},
nv(a,b){var s=A.e(a,b.i("u<0>"))
s.$flags=1
return s},
nw(a,b){var s=t.bP
return J.n7(s.a(a),s.a(b))},
le(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
nx(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.le(r))break;++b}return b},
ny(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.le(q))break}return b},
aH(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.d7.prototype
return J.es.prototype}if(typeof a=="string")return J.c0.prototype
if(a==null)return J.d8.prototype
if(typeof a=="boolean")return J.d6.prototype
if(Array.isArray(a))return J.u.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ct.prototype
if(typeof a=="bigint")return J.cs.prototype
return a}if(a instanceof A.f)return a
return J.jt(a)},
G(a){if(typeof a=="string")return J.c0.prototype
if(a==null)return a
if(Array.isArray(a))return J.u.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ct.prototype
if(typeof a=="bigint")return J.cs.prototype
return a}if(a instanceof A.f)return a
return J.jt(a)},
bz(a){if(a==null)return a
if(Array.isArray(a))return J.u.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ct.prototype
if(typeof a=="bigint")return J.cs.prototype
return a}if(a instanceof A.f)return a
return J.jt(a)},
qb(a){if(typeof a=="number")return J.cr.prototype
if(typeof a=="string")return J.c0.prototype
if(a==null)return a
if(!(a instanceof A.f))return J.cA.prototype
return a},
cZ(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ct.prototype
if(typeof a=="bigint")return J.cs.prototype
return a}if(a instanceof A.f)return a
return J.jt(a)},
k(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aH(a).I(a,b)},
v(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.qi(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.G(a).h(a,b)},
aB(a,b,c){return J.bz(a).m(a,b,c)},
kZ(a,b,c,d){return J.cZ(a).ho(a,b,c,d)},
l_(a,b){return J.bz(a).j(a,b)},
n4(a,b){return J.bz(a).ao(a,b)},
n5(a,b,c){return J.cZ(a).ei(a,b,c)},
l0(a,b,c){return J.cZ(a).ej(a,b,c)},
n6(a,b,c){return J.cZ(a).ek(a,b,c)},
n7(a,b){return J.qb(a).a6(a,b)},
n8(a,b){return J.bz(a).aK(a,b)},
n9(a){return J.cZ(a).gbH(a)},
na(a){return J.bz(a).ga4(a)},
aC(a){return J.aH(a).gV(a)},
ee(a){return J.G(a).gL(a)},
co(a){return J.bz(a).gH(a)},
am(a){return J.G(a).gn(a)},
nb(a){return J.aH(a).ga0(a)},
l1(a){return J.bz(a).gab(a)},
nc(a,b,c,d,e){return J.cZ(a).X(a,b,c,d,e)},
l2(a,b,c,d){return J.cZ(a).eZ(a,b,c,d)},
bX(a){return J.aH(a).v(a)},
eq:function eq(){},
d6:function d6(){},
d8:function d8(){},
d9:function d9(){},
bE:function bE(){},
eC:function eC(){},
cA:function cA(){},
bg:function bg(){},
cs:function cs(){},
ct:function ct(){},
u:function u(a){this.$ti=a},
er:function er(){},
fp:function fp(a){this.$ti=a},
bY:function bY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cr:function cr(){},
d7:function d7(){},
es:function es(){},
c0:function c0(){}},A={k7:function k7(){},
lg(a){return new A.bi("Field '"+a+"' has been assigned during initialization.")},
nB(a){return new A.bi("Field '"+a+"' has not been initialized.")},
ab(a){return new A.bi("Local '"+a+"' has not been initialized.")},
ft(a){return new A.bi("Local '"+a+"' has already been initialized.")},
bo(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
h3(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
kH(a,b,c){return a},
kL(a){var s,r
for(s=$.aG.length,r=0;r<s;++r)if(a===$.aG[r])return!0
return!1},
nG(a,b,c,d){if(t.gt.b(a))return new A.d2(a,b,c.i("@<0>").S(d).i("d2<1,2>"))
return new A.c3(a,b,c.i("@<0>").S(d).i("c3<1,2>"))},
aW(){return new A.bH("No element")},
k5(){return new A.bH("Too many elements")},
hg:function hg(a){this.a=0
this.b=a},
bi:function bi(a){this.a=a},
jE:function jE(){},
fW:function fW(){},
w:function w(){},
ai:function ai(){},
c2:function c2(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c3:function c3(a,b,c){this.a=a
this.b=b
this.$ti=c},
d2:function d2(a,b,c){this.a=a
this.b=b
this.$ti=c},
dc:function dc(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a2:function a2(a,b,c){this.a=a
this.b=b
this.$ti=c},
dz:function dz(a,b,c){this.a=a
this.b=b
this.$ti=c},
dA:function dA(a,b,c){this.a=a
this.b=b
this.$ti=c},
dB:function dB(a,b){this.a=a
this.$ti=b},
dC:function dC(a,b){this.a=a
this.$ti=b},
Y:function Y(){},
nn(){throw A.i(A.bK("Cannot modify constant Set"))},
mF(a){var s=A.mE(a)
if(s!=null)return s
return"minified:"+a},
qi(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
A(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bX(a)
return s},
dp(a){var s,r=$.lk
if(r==null)r=$.lk=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
nR(a){var s,r=$.ll
if(r==null)r=$.ll=new WeakMap()
s=r.get(a)
if(s==null){if(typeof a!="object"&&typeof a!="function")return 0
s=Math.random()*0x3fffffff|0
r.set(a,s)}return s},
lm(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.i(A.at(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
kf(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.o.iC(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
eD(a){var s,r,q,p
if(a instanceof A.f)return A.au(A.bB(a),null)
s=J.aH(a)
if(s===B.Y||s===B.a_||t.cx.b(a)){r=B.w(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.au(A.bB(a),null)},
ln(a){var s,r,q
if(a==null||typeof a=="number"||A.bc(a))return J.bX(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bC)return a.v(0)
if(a instanceof A.F)return a.e9(!0)
s=$.n2()
for(r=0;r<1;++r){q=s[r].iF(a)
if(q!=null)return q}return"Instance of '"+A.eD(a)+"'"},
nO(){return Date.now()},
nQ(){var s,r
if($.fL!==0)return
$.fL=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.fL=1e6
$.kg=new A.fK(r)},
nS(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dq(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.J(s,10)|55296)>>>0,s&1023|56320)}throw A.i(A.at(a,0,1114111,null,null))},
nP(a){var s=a.$thrownJsError
if(s==null)return null
return A.bA(s)},
nT(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a8(a,s)
a.$thrownJsError=s
s.stack=""}},
r(a){throw A.i(A.jp(a))},
a(a,b){if(a==null)J.am(a)
throw A.i(A.fd(a,b))},
fd(a,b){var s,r="index"
if(!A.m(b))return new A.aT(!0,b,r,null)
s=A.j(J.am(a))
if(b<0||b>=s)return A.ld(b,s,a,r)
return A.lo(b,r)},
q6(a,b,c){if(a>c)return A.at(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.at(b,a,c,"end",null)
return new A.aT(!0,b,"end",null)},
jp(a){return new A.aT(!0,a,null,null)},
mt(a){return a},
i(a){return A.a8(a,new Error())},
a8(a,b){var s
if(a==null)a=new A.bp()
b.dartException=a
s=A.qx
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
qx(){return J.bX(this.dartException)},
C(a,b){throw A.a8(a,b==null?new Error():b)},
c(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.C(A.p9(a,b,c),s)},
p9(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.dy("'"+s+"': Cannot "+o+" "+l+k+n)},
T(a){throw A.i(A.aU(a))},
bq(a){var s,r,q,p,o,n
a=A.qr(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.e([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.h4(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
h5(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
lE(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
k8(a,b){var s=b==null,r=s?null:b.method
return new A.eu(a,r,s?null:b.receiver)},
av(a){var s
if(a==null)return new A.fH(a)
if(a instanceof A.d3){s=a.a
return A.bV(a,s==null?A.ba(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bV(a,a.dartException)
return A.pX(a)},
bV(a,b){if(t.R.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
pX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.J(r,16)&8191)===10)switch(q){case 438:return A.bV(a,A.k8(A.A(s)+" (Error "+q+")",null))
case 445:case 5007:A.A(s)
return A.bV(a,new A.dn())}}if(a instanceof TypeError){p=$.mM()
o=$.mN()
n=$.mO()
m=$.mP()
l=$.mS()
k=$.mT()
j=$.mR()
$.mQ()
i=$.mV()
h=$.mU()
g=p.ap(s)
if(g!=null)return A.bV(a,A.k8(A.E(s),g))
else{g=o.ap(s)
if(g!=null){g.method="call"
return A.bV(a,A.k8(A.E(s),g))}else if(n.ap(s)!=null||m.ap(s)!=null||l.ap(s)!=null||k.ap(s)!=null||j.ap(s)!=null||m.ap(s)!=null||i.ap(s)!=null||h.ap(s)!=null){A.E(s)
return A.bV(a,new A.dn())}}return A.bV(a,new A.eQ(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dv()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bV(a,new A.aT(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dv()
return a},
bA(a){var s
if(a instanceof A.d3)return a.b
if(a==null)return new A.e1(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.e1(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jF(a){if(a==null)return J.aC(a)
if(typeof a=="object")return A.dp(a)
return J.aC(a)},
q9(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
qa(a,b){var s,r=a.length
for(s=0;s<r;++s)b.j(0,a[s])
return b},
pq(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.i(new A.hD("Unsupported number of arguments for wrapped closure"))},
cY(a,b){var s=a.$identity
if(!!s)return s
s=A.q4(a,b)
a.$identity=s
return s},
q4(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.pq)},
nm(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.eJ().constructor.prototype):Object.create(new A.cq(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.l9(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.ni(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.l9(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
ni(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.i("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.nf)}throw A.i("Error in functionType of tearoff")},
nj(a,b,c,d){var s=A.l8
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
l9(a,b,c,d){if(c)return A.nl(a,b,d)
return A.nj(b.length,d,a,b)},
nk(a,b,c,d){var s=A.l8,r=A.ng
switch(b?-1:a){case 0:throw A.i(new A.eI("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
nl(a,b,c){var s,r
if($.l6==null)$.l6=A.l5("interceptor")
if($.l7==null)$.l7=A.l5("receiver")
s=b.length
r=A.nk(s,c,a,b)
return r},
kI(a){return A.nm(a)},
nf(a,b){return A.e8(v.typeUniverse,A.bB(a.a),b)},
l8(a){return a.a},
ng(a){return a.b},
l5(a){var s,r,q,p=new A.cq("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.i(A.aJ("Field name "+a+" not found.",null))},
js(a){return v.getIsolateTag(a)},
S(){throw A.i(new A.f6(null))},
rk(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
qj(a){var s,r,q,p,o,n=A.E($.mx.$1(a)),m=$.jq[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jz[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.iP($.mr.$2(a,n))
if(q!=null){m=$.jq[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jz[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.jD(s)
$.jq[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.jz[n]=s
return s}if(p==="-"){o=A.jD(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.mA(a,s)
if(p==="*")throw A.i(A.lF(n))
if(v.leafTags[n]===true){o=A.jD(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.mA(a,s)},
mA(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.kM(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
jD(a){return J.kM(a,!1,null,!!a.$iaE)},
ql(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.jD(s)
else return J.kM(s,c,null,null)},
qe(){if(!0===$.kK)return
$.kK=!0
A.qf()},
qf(){var s,r,q,p,o,n,m,l
$.jq=Object.create(null)
$.jz=Object.create(null)
A.qd()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.mC.$1(o)
if(n!=null){m=A.ql(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
qd(){var s,r,q,p,o,n,m=B.K()
m=A.cX(B.L,A.cX(B.M,A.cX(B.x,A.cX(B.x,A.cX(B.N,A.cX(B.O,A.cX(B.P(B.w),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.mx=new A.jv(p)
$.mr=new A.jw(o)
$.mC=new A.jx(n)},
cX(a,b){return a(b)||b},
oD(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.k(r,b[s]))return!1}return!0},
q5(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
lf(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.i(A.K("Illegal RegExp pattern ("+String(o)+")",a,null))},
qr(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dQ:function dQ(a){this.a=a},
dR:function dR(a){this.a=a},
dS:function dS(a){this.a=a},
dT:function dT(a){this.a=a},
X:function X(a,b){this.a=a
this.b=b},
bO:function bO(a){this.a=a},
cI:function cI(a,b){this.a=a
this.b=b},
dU:function dU(a,b){this.a=a
this.b=b},
b6:function b6(a,b,c){this.a=a
this.b=b
this.c=c},
dV:function dV(a,b,c){this.a=a
this.b=b
this.c=c},
cJ:function cJ(a,b,c){this.a=a
this.b=b
this.c=c},
dW:function dW(a,b,c){this.a=a
this.b=b
this.c=c},
cc:function cc(a,b,c){this.a=a
this.b=b
this.c=c},
cK:function cK(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(a){this.a=a},
cL:function cL(a){this.a=a},
cd:function cd(a){this.a=a},
dX:function dX(a){this.a=a},
dY:function dY(a){this.a=a},
cM:function cM(a){this.a=a},
dZ:function dZ(a){this.a=a},
bw:function bw(a){this.a=a},
bP:function bP(a){this.a=a},
bQ:function bQ(a){this.a=a},
dI:function dI(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
d1:function d1(){},
U:function U(a,b,c){this.a=a
this.b=b
this.$ti=c},
fK:function fK(a){this.a=a},
du:function du(){},
h4:function h4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dn:function dn(){},
eu:function eu(a,b,c){this.a=a
this.b=b
this.c=c},
eQ:function eQ(a){this.a=a},
fH:function fH(a){this.a=a},
d3:function d3(a,b){this.a=a
this.b=b},
e1:function e1(a){this.a=a
this.b=null},
bC:function bC(){},
eg:function eg(){},
eh:function eh(){},
eN:function eN(){},
eJ:function eJ(){},
cq:function cq(a,b){this.a=a
this.b=b},
eI:function eI(a){this.a=a},
f6:function f6(a){this.a=a},
bh:function bh(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fq:function fq(a){this.a=a},
fu:function fu(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a9:function a9(a,b){this.a=a
this.$ti=b},
db:function db(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c1:function c1(a,b){this.a=a
this.$ti=b},
ad:function ad(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aX:function aX(a,b){this.a=a
this.$ti=b},
da:function da(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ah:function ah(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jv:function jv(a){this.a=a},
jw:function jw(a){this.a=a},
jx:function jx(a){this.a=a},
F:function F(){},
bN:function bN(){},
cH:function cH(){},
b5:function b5(){},
af:function af(){},
et:function et(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
dL:function dL(a){this.b=a},
eR:function eR(a,b,c){this.a=a
this.b=b
this.c=c},
cB:function cB(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
qw(a){throw A.a8(A.lg(a),new Error())},
Z(){throw A.a8(A.nB(""),new Error())},
J(){throw A.a8(A.lg(""),new Error())},
dG(){var s=new A.hh()
return s.b=s},
hh:function hh(){this.b=null},
cf(a,b,c){},
a1(a){return a},
nH(a,b,c){A.cf(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
kb(a){return new Float32Array(a)},
ex(a){return new Float32Array(A.a1(a))},
kc(a,b,c){A.cf(a,b,c)
if(c==null)c=B.b.Y(a.byteLength-b,4)
return new Float32Array(a,b,c)},
nK(a){return new Int32Array(a)},
dg(a,b,c){A.cf(a,b,c)
if(c==null)c=B.b.Y(a.byteLength-b,4)
return new Int32Array(a,b,c)},
fE(a){return new Uint32Array(a)},
kd(a,b,c){A.cf(a,b,c)
if(c==null)c=B.b.Y(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fF(a){return new Uint8Array(a)},
ke(a,b,c){A.cf(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
by(a,b,c){if(a>>>0!==a||a>=c)throw A.i(A.fd(b,a))},
p2(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.i(A.q6(a,b,c))
if(b==null)return c
return b},
bF:function bF(){},
cu:function cu(){},
dk:function dk(){},
iJ:function iJ(a){this.a=a},
ew:function ew(){},
an:function an(){},
di:function di(){},
dj:function dj(){},
cv:function cv(){},
de:function de(){},
ey:function ey(){},
df:function df(){},
dh:function dh(){},
ez:function ez(){},
dl:function dl(){},
dm:function dm(){},
bk:function bk(){},
dM:function dM(){},
dN:function dN(){},
dO:function dO(){},
dP:function dP(){},
kh(a,b){var s=b.c
return s==null?b.c=A.e6(a,"as",[b.x]):s},
lu(a){var s=a.w
if(s===6||s===7)return A.lu(a.x)
return s===11||s===12},
o2(a){return a.as},
aI(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
ed(a){return A.iI(v.typeUniverse,a,!1)},
cj(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cj(a1,s,a3,a4)
if(r===s)return a2
return A.lS(a1,r,!0)
case 7:s=a2.x
r=A.cj(a1,s,a3,a4)
if(r===s)return a2
return A.lR(a1,r,!0)
case 8:q=a2.y
p=A.cQ(a1,q,a3,a4)
if(p===q)return a2
return A.e6(a1,a2.x,p)
case 9:o=a2.x
n=A.cj(a1,o,a3,a4)
m=a2.y
l=A.cQ(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.ku(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cQ(a1,j,a3,a4)
if(i===j)return a2
return A.lT(a1,k,i)
case 11:h=a2.x
g=A.cj(a1,h,a3,a4)
f=a2.y
e=A.pU(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.lQ(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cQ(a1,d,a3,a4)
o=a2.x
n=A.cj(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.kv(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.i(A.ef("Attempted to substitute unexpected RTI kind "+a0))}},
cQ(a,b,c,d){var s,r,q,p,o=b.length,n=A.iN(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cj(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
pV(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.iN(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cj(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
pU(a,b,c,d){var s,r=b.a,q=A.cQ(a,r,c,d),p=b.b,o=A.cQ(a,p,c,d),n=b.c,m=A.pV(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.f_()
s.a=q
s.b=o
s.c=m
return s},
e(a,b){a[v.arrayRti]=b
return a},
mu(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.qc(s)
return a.$S()}return null},
qg(a,b){var s
if(A.lu(b))if(a instanceof A.bC){s=A.mu(a)
if(s!=null)return s}return A.bB(a)},
bB(a){if(a instanceof A.f)return A.p(a)
if(Array.isArray(a))return A.a6(a)
return A.kx(J.aH(a))},
a6(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
p(a){var s=a.$ti
return s!=null?s:A.kx(a)},
kx(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.pn(a,s)},
pn(a,b){var s=a instanceof A.bC?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.oO(v.typeUniverse,s.name)
b.$ccache=r
return r},
qc(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.iI(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
ju(a){return A.ck(A.p(a))},
kG(a){var s
if(a instanceof A.F)return A.q8(a.$r,a.b4())
s=a instanceof A.bC?A.mu(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.nb(a).a
if(Array.isArray(a))return A.a6(a)
return A.bB(a)},
ck(a){var s=a.r
return s==null?a.r=new A.iH(a):s},
q8(a,b){var s,r,q=b,p=q.length
if(p===0)return t.aK
if(0>=p)return A.a(q,0)
s=A.e8(v.typeUniverse,A.kG(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.lV(v.typeUniverse,s,A.kG(q[r]))}return A.e8(v.typeUniverse,s,a)},
b7(a){return A.ck(A.iI(v.typeUniverse,a,!1))},
pm(a){var s=this
s.b=A.pS(s)
return s.b(a)},
pS(a){var s,r,q,p,o
if(a===t.K)return A.pw
if(A.cl(a))return A.pA
s=a.w
if(s===6)return A.pk
if(s===1)return A.me
if(s===7)return A.pr
r=A.pR(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cl)){a.f="$i"+q
if(q==="x")return A.pu
if(a===t.m)return A.pt
return A.pz}}else if(s===10){p=A.q5(a.x,a.y)
o=p==null?A.me:p
return o==null?A.ba(o):o}return A.pi},
pR(a){if(a.w===8){if(a===t.S)return A.m
if(a===t.i||a===t.r)return A.pv
if(a===t.N)return A.py
if(a===t.y)return A.bc}return null},
pl(a){var s=this,r=A.ph
if(A.cl(s))r=A.oZ
else if(s===t.K)r=A.ba
else if(A.d_(s)){r=A.pj
if(s===t.aV)r=A.oX
else if(s===t.jv)r=A.iP
else if(s===t.fU)r=A.oV
else if(s===t.jh)r=A.m0
else if(s===t.jX)r=A.oW
else if(s===t.mU)r=A.oY}else if(s===t.S)r=A.j
else if(s===t.N)r=A.E
else if(s===t.y)r=A.aS
else if(s===t.r)r=A.e9
else if(s===t.i)r=A.Q
else if(s===t.m)r=A.B
s.a=r
return s.a(a)},
pi(a){var s=this
if(a==null)return A.d_(s)
return A.my(v.typeUniverse,A.qg(a,s),s)},
pk(a){if(a==null)return!0
return this.x.b(a)},
pz(a){var s,r=this
if(a==null)return A.d_(r)
s=r.f
if(a instanceof A.f)return!!a[s]
return!!J.aH(a)[s]},
pu(a){var s,r=this
if(a==null)return A.d_(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.f)return!!a[s]
return!!J.aH(a)[s]},
pt(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.f)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
md(a){if(typeof a=="object"){if(a instanceof A.f)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
ph(a){var s=this
if(a==null){if(A.d_(s))return a}else if(s.b(a))return a
throw A.a8(A.m4(a,s),new Error())},
pj(a){var s=this
if(a==null||s.b(a))return a
throw A.a8(A.m4(a,s),new Error())},
m4(a,b){return new A.cO("TypeError: "+A.lH(a,A.au(b,null)))},
q3(a,b,c,d){if(A.my(v.typeUniverse,a,b))return a
throw A.a8(A.oG("The type argument '"+A.au(a,null)+"' is not a subtype of the type variable bound '"+A.au(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
lH(a,b){return A.fn(a)+": type '"+A.au(A.kG(a),null)+"' is not a subtype of type '"+b+"'"},
oG(a){return new A.cO("TypeError: "+a)},
aQ(a,b){return new A.cO("TypeError: "+A.lH(a,b))},
pr(a){var s=this
return s.x.b(a)||A.kh(v.typeUniverse,s).b(a)},
pw(a){return a!=null},
ba(a){if(a!=null)return a
throw A.a8(A.aQ(a,"Object"),new Error())},
pA(a){return!0},
oZ(a){return a},
me(a){return!1},
bc(a){return!0===a||!1===a},
aS(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a8(A.aQ(a,"bool"),new Error())},
oV(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a8(A.aQ(a,"bool?"),new Error())},
Q(a){if(typeof a=="number")return a
throw A.a8(A.aQ(a,"double"),new Error())},
oW(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a8(A.aQ(a,"double?"),new Error())},
m(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a8(A.aQ(a,"int"),new Error())},
oX(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a8(A.aQ(a,"int?"),new Error())},
pv(a){return typeof a=="number"},
e9(a){if(typeof a=="number")return a
throw A.a8(A.aQ(a,"num"),new Error())},
m0(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a8(A.aQ(a,"num?"),new Error())},
py(a){return typeof a=="string"},
E(a){if(typeof a=="string")return a
throw A.a8(A.aQ(a,"String"),new Error())},
iP(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a8(A.aQ(a,"String?"),new Error())},
B(a){if(A.md(a))return a
throw A.a8(A.aQ(a,"JSObject"),new Error())},
oY(a){if(a==null)return a
if(A.md(a))return a
throw A.a8(A.aQ(a,"JSObject?"),new Error())},
mo(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.au(a[q],b)
return s},
pL(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.mo(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.au(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ma(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.e([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.j(a4,"T"+(r+q))
for(p=t.U,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.au(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.au(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.au(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.au(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.au(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
au(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.au(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.au(a.x,b)+">"
if(l===8){p=A.pW(a.x)
o=a.y
return o.length>0?p+("<"+A.mo(o,b)+">"):p}if(l===10)return A.pL(a,b)
if(l===11)return A.ma(a,b,null)
if(l===12)return A.ma(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
pW(a){var s=A.mE(a)
if(s!=null)return s
return"minified:"+a},
oP(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
oO(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.iI(a,b,!1)
else if(typeof m=="number"){s=m
r=A.e7(a,5,"#")
q=A.iN(s)
for(p=0;p<s;++p)q[p]=r
o=A.e6(a,b,q)
n[b]=o
return o}else return m},
oN(a,b){return A.lX(a.tR,b)},
oM(a,b){return A.lX(a.eT,b)},
iI(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.lU(a,null,b,!1)
r.set(b,s)
return s},
e8(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.lU(a,b,c,!0)
q.set(c,r)
return r},
lV(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.ku(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
lU(a,b,c,d){return A.oB(A.ov(a,b,c,d))},
bS(a,b){b.a=A.pl
b.b=A.pm
return b},
e7(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aZ(null,null)
s.w=b
s.as=c
r=A.bS(a,s)
a.eC.set(c,r)
return r},
lS(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.oK(a,b,r,c)
a.eC.set(r,s)
return s},
oK(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cl(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.d_(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.aZ(null,null)
q.w=6
q.x=b
q.as=c
return A.bS(a,q)},
lR(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.oI(a,b,r,c)
a.eC.set(r,s)
return s},
oI(a,b,c,d){var s,r
if(d){s=b.w
if(A.cl(b)||b===t.K)return b
else if(s===1)return A.e6(a,"as",[b])
else if(b===t.b||b===t.T)return t.gK}r=new A.aZ(null,null)
r.w=7
r.x=b
r.as=c
return A.bS(a,r)},
oL(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aZ(null,null)
s.w=13
s.x=b
s.as=q
r=A.bS(a,s)
a.eC.set(q,r)
return r},
e5(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
oH(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
e6(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.e5(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aZ(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bS(a,r)
a.eC.set(p,q)
return q},
ku(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.e5(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aZ(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bS(a,o)
a.eC.set(q,n)
return n},
lT(a,b,c){var s,r,q="+"+(b+"("+A.e5(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aZ(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bS(a,s)
a.eC.set(q,r)
return r},
lQ(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.e5(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.e5(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.oH(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aZ(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bS(a,p)
a.eC.set(r,o)
return o},
kv(a,b,c,d){var s,r=b.as+("<"+A.e5(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.oJ(a,b,c,r,d)
a.eC.set(r,s)
return s},
oJ(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.iN(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cj(a,b,r,0)
m=A.cQ(a,c,r,0)
return A.kv(a,n,m,c!==m)}}l=new A.aZ(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bS(a,l)},
ov(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
oB(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.ox(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.lN(a,r,l,k,!1)
else if(q===46)r=A.lN(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.ca(a.u,a.e,k.pop()))
break
case 94:k.push(A.oL(a.u,k.pop()))
break
case 35:k.push(A.e7(a.u,5,"#"))
break
case 64:k.push(A.e7(a.u,2,"@"))
break
case 126:k.push(A.e7(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.oz(a,k)
break
case 38:A.oy(a,k)
break
case 63:p=a.u
k.push(A.lS(p,A.ca(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.lR(p,A.ca(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.ow(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.lO(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.oC(a.u,a.e,o)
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
return A.ca(a.u,a.e,m)},
ox(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
lN(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.oP(s,o.x)[p]
if(n==null)A.C('No "'+p+'" in "'+A.o2(o)+'"')
d.push(A.e8(s,o,n))}else d.push(p)
return m},
oz(a,b){var s,r=a.u,q=A.lM(a,b),p=b.pop()
if(typeof p=="string")b.push(A.e6(r,p,q))
else{s=A.ca(r,a.e,p)
switch(s.w){case 11:b.push(A.kv(r,s,q,a.n))
break
default:b.push(A.ku(r,s,q))
break}}},
ow(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.lM(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.ca(p,a.e,o)
q=new A.f_()
q.a=s
q.b=n
q.c=m
b.push(A.lQ(p,r,q))
return
case-4:b.push(A.lT(p,b.pop(),s))
return
default:throw A.i(A.ef("Unexpected state under `()`: "+A.A(o)))}},
oy(a,b){var s=b.pop()
if(0===s){b.push(A.e7(a.u,1,"0&"))
return}if(1===s){b.push(A.e7(a.u,4,"1&"))
return}throw A.i(A.ef("Unexpected extended operation "+A.A(s)))},
lM(a,b){var s=b.splice(a.p)
A.lO(a.u,a.e,s)
a.p=b.pop()
return s},
ca(a,b,c){if(typeof c=="string")return A.e6(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.oA(a,b,c)}else return c},
lO(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.ca(a,b,c[s])},
oC(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.ca(a,b,c[s])},
oA(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.i(A.ef("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.i(A.ef("Bad index "+c+" for "+b.v(0)))},
my(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ac(a,b,null,c,null)
r.set(c,s)}return s},
ac(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cl(d))return!0
s=b.w
if(s===4)return!0
if(A.cl(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ac(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.ac(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ac(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ac(a,b.x,c,d,e))return!1
return A.ac(a,A.kh(a,b),c,d,e)}if(s===6)return A.ac(a,p,c,d,e)&&A.ac(a,b.x,c,d,e)
if(q===7){if(A.ac(a,b,c,d.x,e))return!0
return A.ac(a,b,c,A.kh(a,d),e)}if(q===6)return A.ac(a,b,c,p,e)||A.ac(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.lZ)return!0
if(q===12){if(b===t.B)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.ac(a,j,c,i,e)||!A.ac(a,i,e,j,c))return!1}return A.mc(a,b.x,c,d.x,e)}if(q===11){if(b===t.B)return!0
if(p)return!1
return A.mc(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.ps(a,b,c,d,e)}if(o&&q===10)return A.px(a,b,c,d,e)
return!1},
mc(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ac(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ac(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ac(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ac(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ac(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
ps(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.e8(a,b,r[o])
return A.m_(a,p,null,c,d.y,e)}return A.m_(a,b.y,null,c,d.y,e)},
m_(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ac(a,b[s],d,e[s],f))return!1
return!0},
px(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ac(a,r[s],c,q[s],e))return!1
return!0},
d_(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.cl(a))if(s!==6)r=s===7&&A.d_(a.x)
return r},
cl(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.U},
lX(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
iN(a){return a>0?new Array(a):v.typeUniverse.sEA},
aZ:function aZ(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
f_:function f_(){this.c=this.b=this.a=null},
iH:function iH(a){this.a=a},
eX:function eX(){},
cO:function cO(a){this.a=a},
ok(){var s,r,q
if(self.scheduleImmediate!=null)return A.pY()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cY(new A.hc(s),1)).observe(r,{childList:true})
return new A.hb(s,r,q)}else if(self.setImmediate!=null)return A.pZ()
return A.q_()},
ol(a){self.scheduleImmediate(A.cY(new A.hd(t.O.a(a)),0))},
om(a){self.setImmediate(A.cY(new A.he(t.O.a(a)),0))},
on(a){t.O.a(a)
A.oE(0,a)},
oE(a,b){var s=new A.iD()
s.f7(a,b)
return s},
j_(a){return new A.eS(new A.P($.I,a.i("P<0>")),a.i("eS<0>"))},
iS(a,b){a.$2(0,null)
b.b=!0
return b.a},
ce(a,b){A.p_(a,b)},
iR(a,b){var s,r=b.$ti
r.i("1/").a(a)
s=b.a
if(r.i("as<1>").b(a))s.ds(a)
else s.dv(a)},
iQ(a,b){var s=A.av(a),r=A.bA(a),q=A.mb(s,r)
s=new A.aD(s,r)
r=b.b
q=b.a
if(r)q.br(s)
else q.bp(s)},
p_(a,b){var s,r,q=new A.iT(b),p=new A.iU(b)
if(a instanceof A.P)a.e8(q,p,t.z)
else{s=t.z
if(a instanceof A.P)a.d4(q,p,s)
else{r=new A.P($.I,t._)
r.a=8
r.c=a
r.e8(q,p,s)}}},
jn(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.I
return r.cr(r,t.lD.a(new A.jo(s)),t.H,t.S,t.z)},
k0(a){var s
if(t.R.b(a)){s=a.gb3()
if(s!=null)return s}return B.q},
lc(a,b){var s
b.a(a)
s=new A.P($.I,b.i("P<0>"))
s.c8(a)
return s},
mb(a,b){var s=$.I
if(s===B.k)return null
s.fG(s,a,b)
return null},
po(a,b){if($.I!==B.k)A.mb(a,b)
if(t.R.b(a)){b=a.gb3()
if(b==null){A.nT(a,B.q)
b=B.q}}else b=B.q
return new A.aD(a,b)},
ko(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.o3()
b.bp(new A.aD(new A.aT(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.dU(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b7()
b.bq(n.a)
A.c9(b,p)
return}b.a^=2
o=b.b
o.b8(o,new A.i8(n,b))},
c9(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.u,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.b5(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.c9(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.I
if(h!==i)$.I=i
else h=null
d=d.c
if((d&15)===8)new A.ic(q,e,n).$0()
else if(o){if((d&1)!==0)new A.ib(q,j).$0()}else if((d&2)!==0)new A.ia(e,q).$0()
if(h!=null)$.I=h
d=q.c
if(d instanceof A.P){p=q.a.$ti
p=p.i("as<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bC(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.ko(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bC(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
pM(a,b){var s=t.Q
if(s.b(a))return b.cr(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.bB(b,s.a(a),t.z,t.K)
throw A.i(A.k_(a,"onError",u.c))},
pE(){var s,r
for(s=$.cP;s!=null;s=$.cP){$.ec=null
r=s.b
$.cP=r
if(r==null)$.eb=null
s.a.$0()}},
pT(){$.ky=!0
try{A.pE()}finally{$.ec=null
$.ky=!1
if($.cP!=null)$.kU().$1(A.ms())}},
mp(a){var s=new A.eT(a),r=$.eb
if(r==null){$.cP=$.eb=s
if(!$.ky)$.kU().$1(A.ms())}else $.eb=r.b=s},
pQ(a){var s,r,q,p=$.cP
if(p==null){A.mp(a)
$.ec=$.eb
return}s=new A.eT(a)
r=$.ec
if(r==null){s.b=p
$.cP=$.ec=s}else{q=r.b
s.b=q
$.ec=r.b=s
if(q==null)$.eb=s}},
qs(a){var s=$.I
if(B.k===s){A.kC(B.k,a)
return}A.kC(s,s.bA(s,a,t.H))
return},
qM(a,b){A.kH(a,"stream",t.K)
return new A.f4(b.i("f4<0>"))},
kD(a){return},
oo(a,b){if(b==null)b=A.q1()
if(t.b9.b(b))return a.cr(a,t.Q.a(b),t.z,t.K,t.l)
if(t.i6.b(b))return a.bB(a,t.v.a(b),t.z,t.K)
throw A.i(A.aJ("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
pG(a,b){var s=$.I
s.b5(s,a,b)},
pF(){},
pN(a,b){A.pQ(new A.j8(a,b))},
kC(a,b){if(B.k!==a)b=a.hG(b,t.H)
A.mp(b)},
hc:function hc(a){this.a=a},
hb:function hb(a,b,c){this.a=a
this.b=b
this.c=c},
hd:function hd(a){this.a=a},
he:function he(a){this.a=a},
iD:function iD(){},
iE:function iE(a,b){this.a=a
this.b=b},
eS:function eS(a,b){this.a=a
this.b=!1
this.$ti=b},
iT:function iT(a){this.a=a},
iU:function iU(a){this.a=a},
jo:function jo(a){this.a=a},
aD:function aD(a,b){this.a=a
this.b=b},
eV:function eV(){},
dE:function dE(a,b){this.a=a
this.$ti=b},
bs:function bs(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
P:function P(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
i5:function i5(a,b){this.a=a
this.b=b},
i9:function i9(a,b){this.a=a
this.b=b},
i8:function i8(a,b){this.a=a
this.b=b},
i7:function i7(a,b){this.a=a
this.b=b},
i6:function i6(a,b){this.a=a
this.b=b},
ic:function ic(a,b,c){this.a=a
this.b=b
this.c=c},
id:function id(a,b){this.a=a
this.b=b},
ie:function ie(a){this.a=a},
ib:function ib(a,b){this.a=a
this.b=b},
ia:function ia(a,b){this.a=a
this.b=b},
eT:function eT(a){this.a=a
this.b=null},
dw:function dw(){},
fY:function fY(a,b){this.a=a
this.b=b},
fZ:function fZ(a,b){this.a=a
this.b=b},
e2:function e2(){},
iA:function iA(a){this.a=a},
iz:function iz(a){this.a=a},
eU:function eU(){},
cC:function cC(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
cD:function cD(a,b){this.a=a
this.$ti=b},
cE:function cE(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
dF:function dF(){},
hf:function hf(a){this.a=a},
e4:function e4(){},
bL:function bL(){},
c6:function c6(a,b){this.b=a
this.a=null
this.$ti=b},
eW:function eW(){},
b3:function b3(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
iv:function iv(a,b){this.a=a
this.b=b},
f4:function f4(a){this.$ti=a},
h9:function h9(){},
ha:function ha(a,b,c){this.a=a
this.b=b
this.c=c},
j8:function j8(a,b){this.a=a
this.b=b},
nC(a,b,c){return b.i("@<0>").S(c).i("k9<1,2>").a(A.q9(a,new A.bh(b.i("@<0>").S(c).i("bh<1,2>"))))},
M(a,b){return new A.bh(a.i("@<0>").S(b).i("bh<1,2>"))},
nD(a){return new A.b2(a.i("b2<0>"))},
lh(a){return new A.b2(a.i("b2<0>"))},
nE(a,b){return b.i("ka<0>").a(A.qa(a,new A.b2(b.i("b2<0>"))))},
kq(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
lj(a){var s,r
if(A.kL(a))return"{...}"
s=new A.bn("")
try{r={}
B.a.j($.aG,a)
s.a+="{"
r.a=!0
a.aM(0,new A.fy(r,s))
s.a+="}"}finally{if(0>=$.aG.length)return A.a($.aG,-1)
$.aG.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
b2:function b2(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bM:function bM(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f2:function f2(a){this.a=a
this.c=this.b=null},
bu:function bu(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
N:function N(){},
y:function y(){},
fw:function fw(a){this.a=a},
fx:function fx(a){this.a=a},
fy:function fy(a,b){this.a=a
this.b=b},
bm:function bm(){},
e_:function e_(){},
pH(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.av(r)
q=A.K(String(s),null,null)
throw A.i(q)}q=A.iW(p)
return q},
iW(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.f0(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.iW(a[s])
return a},
oR(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.n1()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
oQ(a,b,c,d){var s=a?$.n0():$.n_()
if(s==null)return null
if(0===c&&d===b.length)return A.lW(s,b)
return A.lW(s,b.subarray(c,d))},
lW(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
oS(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
f0:function f0(a,b){this.a=a
this.b=b
this.c=null},
im:function im(a){this.a=a},
f1:function f1(a){this.a=a},
iL:function iL(){},
iK:function iK(){},
ei:function ei(){},
ek:function ek(){},
ev:function ev(){},
fr:function fr(a){this.a=a},
h8:function h8(){},
iM:function iM(a){this.b=0
this.c=a},
f7:function f7(a){this.a=a
this.b=16
this.c=0},
nq(a){var s=!0
if(typeof a!="number")s=typeof a=="string"
if(s)A.la(a)},
la(a){throw A.i(A.k_(a,"object","Expandos are not allowed on strings, numbers, bools, records or null"))},
qh(a,b){var s=A.lm(a,b)
if(s!=null)return s
throw A.i(A.K(a,null,null))},
mv(a){var s=A.kf(a)
if(s!=null)return s
throw A.i(A.K("Invalid double",a,null))},
no(a,b){a=A.a8(a,new Error())
if(a==null)a=A.ba(a)
a.stack=b.v(0)
throw a},
aY(a,b,c,d){var s,r=c?J.nu(a,d):J.nt(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
nF(a,b,c){var s,r,q=A.e([],c.i("u<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.T)(a),++r)B.a.j(q,c.a(a[r]))
q.$flags=1
return q},
aq(a,b){var s,r
if(Array.isArray(a))return A.e(a.slice(0),b.i("u<0>"))
s=A.e([],b.i("u<0>"))
for(r=J.co(a);r.u();)B.a.j(s,r.gD())
return s},
li(a,b){var s=A.nF(a,!1,b)
s.$flags=3
return s},
eL(a,b,c){var s,r
A.lp(b,"start")
s=c-b
if(s<0)throw A.i(A.at(c,b,null,"end",null))
if(s===0)return""
r=A.o4(a,b,c)
return r},
o4(a,b,c){var s=a.length
if(b>=s)return""
return A.nS(a,b,c==null||c>s?s:c)},
eF(a){return new A.et(a,A.lf(a,!1,!0,!1,!1,""))},
lw(a,b,c){var s=J.co(b)
if(!s.u())return a
if(c.length===0){do a+=A.A(s.gD())
while(s.u())}else{a+=A.A(s.gD())
while(s.u())a=a+c+A.A(s.gD())}return a},
o3(){return A.bA(new Error())},
fn(a){if(typeof a=="number"||A.bc(a)||a==null)return J.bX(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ln(a)},
np(a,b){A.kH(a,"error",t.K)
A.kH(b,"stackTrace",t.l)
A.no(a,b)},
ef(a){return new A.d0(a)},
aJ(a,b){return new A.aT(!1,null,b,a)},
k_(a,b,c){return new A.aT(!0,a,b,c)},
lo(a,b){return new A.ds(null,null,!0,a,b,"Value not in range")},
at(a,b,c,d,e){return new A.ds(b,c,!0,a,d,"Invalid value")},
bl(a,b,c){if(0>a||a>c)throw A.i(A.at(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.i(A.at(b,a,c,"end",null))
return b}return c},
lp(a,b){if(a<0)throw A.i(A.at(a,0,null,b,null))
return a},
ld(a,b,c,d){return new A.ep(b,!0,a,d,"Index out of range")},
bK(a){return new A.dy(a)},
lF(a){return new A.eP(a)},
b0(a){return new A.bH(a)},
aU(a){return new A.ej(a)},
K(a,b,c){return new A.bf(a,b,c)},
ns(a,b,c){var s,r
if(A.kL(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.e([],t.s)
B.a.j($.aG,a)
try{A.pB(a,s)}finally{if(0>=$.aG.length)return A.a($.aG,-1)
$.aG.pop()}r=A.lw(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
k6(a,b,c){var s,r
if(A.kL(a))return b+"..."+c
s=new A.bn(b)
B.a.j($.aG,a)
try{r=s
r.a=A.lw(r.a,a,", ")}finally{if(0>=$.aG.length)return A.a($.aG,-1)
$.aG.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
pB(a,b){var s,r,q,p,o,n,m,l=a.gH(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.u())return
s=A.A(l.gD())
B.a.j(b,s)
k+=s.length+2;++j}if(!l.u()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gD();++j
if(!l.u()){if(j<=4){B.a.j(b,A.A(p))
return}r=A.A(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gD();++j
for(;l.u();p=o,o=n){n=l.gD();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.j(b,"...")
return}}q=A.A(p)
r=A.A(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.j(b,m)
B.a.j(b,q)
B.a.j(b,r)},
eA(a,b,c,d){var s
if(B.m===c){s=J.aC(a)
b=J.aC(b)
return A.h3(A.bo(A.bo($.fk(),s),b))}if(B.m===d){s=J.aC(a)
b=J.aC(b)
c=J.aC(c)
return A.h3(A.bo(A.bo(A.bo($.fk(),s),b),c))}s=J.aC(a)
b=J.aC(b)
c=J.aC(c)
d=J.aC(d)
d=A.h3(A.bo(A.bo(A.bo(A.bo($.fk(),s),b),c),d))
return d},
nL(a){var s,r,q=$.fk()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.T)(a),++r)q=A.bo(q,J.aC(a[r]))
return A.h3(q)},
hC:function hC(){},
V:function V(){},
d0:function d0(a){this.a=a},
bp:function bp(){},
aT:function aT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ds:function ds(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
ep:function ep(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dy:function dy(a){this.a=a},
eP:function eP(a){this.a=a},
bH:function bH(a){this.a=a},
ej:function ej(a){this.a=a},
eB:function eB(){},
dv:function dv(){},
hD:function hD(a){this.a=a},
bf:function bf(a,b,c){this.a=a
this.b=b
this.c=c},
n:function n(){},
aK:function aK(a,b,c){this.a=a
this.b=b
this.$ti=c},
ao:function ao(){},
f:function f(){},
f5:function f5(){},
fX:function fX(){this.b=this.a=0},
bn:function bn(a){this.a=a},
em:function em(a,b,c){this.a=a
this.b=b
this.$ti=c},
fG:function fG(a){this.a=a},
p0(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
bU(a,b,c,d){return d.a(a[b].apply(a,c))},
fe(a,b){var s=new A.P($.I,b.i("P<0>")),r=new A.dE(s,b.i("dE<0>"))
a.then(A.cY(new A.jG(r,b),1),A.cY(new A.jH(r),1))
return s},
jG:function jG(a,b){this.a=a
this.b=b},
jH:function jH(a){this.a=a},
k1(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bl(b,c,B.b.a_(a.byteLength,s))
return J.n5(B.l.gbH(a),a.byteOffset+b*s,(c-b)*s)},
h6(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bl(b,c,B.b.a_(a.byteLength,s))
return J.n6(J.n9(a),a.byteOffset+b*s,(c-b)*s)},
el:function el(){},
kr(a,b){var s=b>0&&b<=1024?A.aY(b,null,!1,t.l7):null
return new A.f3(a,b,s,b<=0||b>1024?A.M(t.S,t.W):null)},
cp(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
l3(a,b){return(B.b.e1(a,b)|B.b.df(a,32-b))>>>0},
fm(a,b,c,d){var s=A.l3(A.cp((a^c)>>>0,2246822519),13),r=A.l3(A.cp((b^d)>>>0,3266489917),17)
s=A.cp(s+r>>>0,668265263)
return new A.X(s,A.cp((r^s>>>16)>>>0,374761393))},
l4(a,b,c){var s=a^c,r=b+A.cp(c,2654435761)>>>0
s=A.cp((s^s>>>15)>>>0,2246822519)
s=(s^s>>>13)>>>0
r=A.cp((r^r>>>16)>>>0,3266489917)
r=(r^r>>>15)>>>0
return new A.X(s,s===0&&r===0?1:r)},
nd(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.length,r=c.$flags|0,q=0,p=0;p<b;++p){if(!(q<s))return A.a(a,q)
o=a[q]
n=q+1
if(!(n<s))return A.a(a,n)
n=a[n]
m=q+2
if(!(m<s))return A.a(a,m)
m=a[m]
l=q+3
if(!(l<s))return A.a(a,l)
l=a[l]
r&2&&A.c(c)
if(!(p<c.length))return A.a(c,p)
c[p]=(o|n<<8|m<<16|l<<24)>>>0
q+=4}},
ne(a,b,c){var s,r,q,p,o,n,m
for(s=a.length,r=c.$flags|0,q=0,p=0;p<b;++p){if(!(p<s))return A.a(a,p)
o=a[p]
r&2&&A.c(c)
n=c.length
if(!(q<n))return A.a(c,q)
c[q]=o
m=q+1
if(!(m<n))return A.a(c,m)
c[m]=o>>>8
m=q+2
if(!(m<n))return A.a(c,m)
c[m]=o>>>16
m=q+3
if(!(m<n))return A.a(c,m)
c[m]=o>>>24
q+=4}},
cG:function cG(a,b){this.a=a
this.b=b},
iw:function iw(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=0},
dr:function dr(a){this.a=a},
cb:function cb(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=null},
f3:function f3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.f=_.e=0},
fl:function fl(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=4194304
_.d=134217728
_.e=b
_.w=!0
_.y=c
_.z=d
_.as=_.Q=null
_.CW=_.ch=_.ay=_.ax=_.at=0
_.cy=!1
_.fr=_.dy=_.dx=_.db=0
_.fx=e
_.fy=f
_.go=g
_.id=h
_.k1=i
_.k2=j
_.k3=k
_.k4=l
_.p1=_.ok=0},
fv:function fv(a,b){this.a=a
this.b=b
this.c=0},
ag(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
ci(a,b){return(B.b.e1(a,b)|B.b.df(a,32-b))>>>0},
eH(a,b,c){var s,r,q,p,o,n
if(c<=0)return
if(c<=8){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.c(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=0}return}p=$.mJ()
s=b+c
for(o=b;o<s;o=n){n=o+16384
B.j.A(a,o,n<s?n:s,p)}},
eG(a,b,c){var s,r,q,p,o,n
if(c<=0)return
if(c<=16){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.c(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=0}return}p=$.mI()
s=b+c
for(o=b;o<s;o=n){n=o+65536
B.l.A(a,o,n<s?n:s,p)}},
lt(a,b,c,d){var s,r,q,p,o,n,m
if(c<=12){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.c(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=d}return}a.$flags&2&&A.c(a)
r=a.length
if(!(b>=0&&b<r))return A.a(a,b)
a[b]=d
p=b+1
if(!(p<r))return A.a(a,p)
a[p]=d
p=b+2
if(!(p<r))return A.a(a,p)
a[p]=d
p=b+3
if(!(p<r))return A.a(a,p)
a[p]=d
p=b+4
if(!(p<r))return A.a(a,p)
a[p]=d
p=b+5
if(!(p<r))return A.a(a,p)
a[p]=d
p=b+6
if(!(p<r))return A.a(a,p)
a[p]=d
p=b+7
if(!(p<r))return A.a(a,p)
a[p]=d
for(o=8;o<c;){n=c-o
m=o<n?o:n
r=b+o
B.j.X(a,r,r+m,a,b)
o+=m}},
ls(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=d&255,h=d>>>8&255,g=d>>>16&255,f=d>>>24&255,e=c<<2>>>0
if(c<=8){s=b+e
for(r=a.$flags|0,q=b;q<s;){r&2&&A.c(a)
p=a.length
if(!(q>=0&&q<p))return A.a(a,q)
a[q]=i
o=q+1
if(!(o<p))return A.a(a,o)
a[o]=h
o=q+2
if(!(o<p))return A.a(a,o)
a[o]=g
o=q+3
if(!(o<p))return A.a(a,o)
a[o]=f
q+=4}return}for(r=a.$flags|0,n=0;n<16;n+=4){p=b+n
r&2&&A.c(a)
o=a.length
if(!(p>=0&&p<o))return A.a(a,p)
a[p]=i
m=p+1
if(!(m<o))return A.a(a,m)
a[m]=h
m=p+2
if(!(m<o))return A.a(a,m)
a[m]=g
p+=3
if(!(p<o))return A.a(a,p)
a[p]=f}for(l=16;l<e;){k=e-l
j=l<k?l:k
r=b+l
B.l.X(a,r,r+j,a,b)
l+=j}},
nY(a,b,c){var s,r,q,p,o,n=c-3
for(s=a.length;b<n;){if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
q=a[q]
p=b+2
if(!(p<s))return A.a(a,p)
p=a[p]
o=b+3
if(!(o<s))return A.a(a,o)
if((r|q|p|a[o])>>>0!==0)break
b+=4}for(;;){if(b<c){if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]===0}else r=!1
if(!r)break;++b}return b},
nX(a,b,c,d){var s,r,q,p=c-3
for(s=a.length;b<p;){if(!(b>=0&&b<s))return A.a(a,b)
r=!0
if(a[b]===d){q=b+1
if(!(q<s))return A.a(a,q)
if(a[q]===d){q=b+2
if(!(q<s))return A.a(a,q)
if(a[q]===d){r=b+3
if(!(r<s))return A.a(a,r)
r=a[r]!==d}}}if(r)break
b+=4}for(;;){if(b<c){if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]===d}else r=!1
if(!r)break;++b}return b},
c4(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m=3266489917,l=(h&65535|(i&65535)<<16)>>>0,k=A.ag(A.ci(((2654435761^(d&65535|(e&65535)<<16))>>>0)+A.ag(l,m)>>>0,13),668265263),j=A.ag(A.ci(((2246822519^(f&65535|(g&65535)<<16))>>>0)+A.ag(l,374761393)>>>0,17),2654435761)
if(a!=null&&h>0&&i>0)for(s=a.length,r=0;r<i;++r){q=b+(g+r)*c+f
p=q+h
for(o=q;o<p;++o){if(!(o>=0&&o<s))return A.a(a,o)
n=a[o]
k=A.ag(A.ci(k+A.ag(n,m)>>>0,17),668265263)
j=A.ag(A.ci((j^A.ag(n,374761393))>>>0,13),2246822507)}}return A.lr(k,j)},
lr(a,b){var s=3266489917
a=A.ag((a^a>>>15)>>>0,2246822519)
a=A.ag((a^a>>>13)>>>0,s)
a=(a^a>>>16)>>>0
b=A.ag((b^b>>>16)>>>0,s)
b=A.ag((b^b>>>13)>>>0,668265263)
b=(b^b>>>15)>>>0
return new A.X(a,a===0&&b===0?1:b)},
o0(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=3266489917,b5=c4*c5,b6=c7<b5?c7:b5
if(c8){s=(c4&65535|(c5&65535)<<16)>>>0
r=A.ag(A.ci(((2654435761^(c0&65535|(c1&65535)<<16))>>>0)+A.ag(s,b4)>>>0,13),668265263)
q=A.ag(A.ci(((2246822519^(c2&65535|(c3&65535)<<16))>>>0)+A.ag(s,374761393)>>>0,17),2654435761)}else{r=0
q=0}for(p=b7.length,o=c6.length,n=0,m=-1,l=-1,k=0,j=!1,i=0;i<c5;++i){h=b8+(c3+i)*b9+c2
g=h+c4
if(c8)for(f=h;f<g;++f){if(!(f>=0&&f<p))return A.a(b7,f)
e=b7[f]
r=A.ag(A.ci(r+A.ag(e,b4)>>>0,17),668265263)
q=A.ag(A.ci((q^A.ag(e,374761393))>>>0,13),2246822507)}if(!j){d={}
j=!0
c=h>=0&&g<=p
d.a=h
for(;;){b=d.a
if(!(b<g)){j=!1
break}A:{if(!(b>=0&&b<p))return A.a(b7,b)
a=b7[b]
if(a===0){a0=c?A.nY(b7,b+1,g):new A.fT(d,g,b7).$0()
b=d.a
a1=a0-b
if(a1<2)a2=m!==2&&a1>=1
else a2=!0
if(a2){if(m===0){if(!(l>=0&&l<o))return A.a(c6,l)
b=c6[l]
c6.$flags&2&&A.c(c6)
c6[l]=b+a1}else{a3=n+1
if(a3>=b6)break
c6.$flags&2&&A.c(c6)
if(!(n>=0&&n<o))return A.a(c6,n)
c6[n]=a1
l=n
n=a3
m=0}d.a=a0
break A}}else{a2=b+2
a4=!1
if(a2<g){a5=b+1
if(!(a5<p))return A.a(b7,a5)
if(b7[a5]===a){if(!(a2<p))return A.a(b7,a2)
a2=b7[a2]===a}else a2=a4}else a2=a4
if(a2){a0=c?A.nX(b7,b+3,g,a):new A.fU(d,g,b7,a).$0()
a1=a0-d.a
if(m===1&&k===a){if(!(l>=0&&l<o))return A.a(c6,l)
b=c6[l]
c6.$flags&2&&A.c(c6)
c6[l]=b+a1}else{if(n+2>=b6)break
a3=n+1
c6.$flags&2&&A.c(c6)
if(!(n>=0&&n<o))return A.a(c6,n)
c6[n]=(a1|1073741824)>>>0
a6=a3+1
if(!(a3>=0&&a3<o))return A.a(c6,a3)
c6[a3]=a
k=a
l=n
n=a6
m=1}d.a=a0
break A}}a2=d.a=b+1
for(;a2<g;a2=a9){if(!(a2>=0&&a2<p))return A.a(b7,a2)
a7=b7[a2]
if(a7===0){a4=a2+1
if(a4<g){if(!(a4<p))return A.a(b7,a4)
a4=b7[a4]===0}else a4=!1
if(a4)break}else{a4=a2+2
a5=!1
if(a4<g){a8=a2+1
if(!(a8<p))return A.a(b7,a8)
if(b7[a8]===a7){if(!(a4<p))return A.a(b7,a4)
a4=b7[a4]===a7}else a4=a5}else a4=a5
if(a4)break}a9=a2+1
d.a=a9}b0=a2-b
if(m===2){a3=n+b0
if(a3>=b6)break
if(!(l>=0&&l<o))return A.a(c6,l)
a2=c6[l]
c6.$flags&2&&A.c(c6)
c6[l]=a2+b0
if(b0<=8)for(b1=0;b1<b0;++b1){a2=n+b1
a4=b+b1
if(!(a4>=0&&a4<p))return A.a(b7,a4)
a4=b7[a4]
if(!(a2>=0&&a2<o))return A.a(c6,a2)
c6[a2]=a4}else B.j.X(c6,n,a3,b7,b)
n=a3}else{a2=n+1
a3=a2+b0
if(a3>=b6)break
c6.$flags&2&&A.c(c6)
if(!(n>=0&&n<o))return A.a(c6,n)
c6[n]=(b0|2147483648)>>>0
if(b0<=8)for(b1=0;b1<b0;++b1){a4=a2+b1
a5=b+b1
if(!(a5>=0&&a5<p))return A.a(b7,a5)
a5=b7[a5]
if(!(a4>=0&&a4<o))return A.a(c6,a4)
c6[a4]=a5}else B.j.X(c6,a2,a3,b7,b)
l=n
n=a3
m=2}}}}}b2=c8?A.lr(r,q):B.D
b3=j||n>=b5?-1:n
return new A.dW(b2.a,b2.b,b3)},
nZ(a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7<=0||a7>a6.length||a9<0||b1<0||b2<0||b3<=0||b4<=0||b0<b1+b3||a9+(b2+b4-1)*b0+b1+b3>a8.length)return!1
s=b3*b4
r=a9+b2*b0+b1
if(b1===0&&b0===b3){for(q=a6.length,p=!b5,o=0,n=0;o<a7;){m=o+1
if(!(o>=0&&o<q))return A.a(a6,o)
l=a6[o]
k=l>>>30
j=l&1073741823
if(j<=0||j>s-n)return!1
i=r+n
if(k===0){if(p)A.eH(a8,i,j)
o=m}else if(k===1){if(m>=a7)return!1
o=m+1
if(!(m>=0&&m<q))return A.a(a6,m)
A.lt(a8,i,j,a6[m])}else if(k===2){if(j>a7-m)return!1
if(j<=8)for(h=a8.$flags|0,g=0;g<j;++g){f=i+g
e=m+g
if(!(e>=0&&e<q))return A.a(a6,e)
e=a6[e]
h&2&&A.c(a8)
if(!(f>=0&&f<a8.length))return A.a(a8,f)
a8[f]=e}else B.j.X(a8,i,i+j,a6,m)
o=m+j}else return!1
n+=j}return n===s}d=b0-b3
for(q=a6.length,i=r,o=0,c=0,b=0;o<a7;){m=o+1
if(!(o>=0&&o<q))return A.a(a6,o)
l=a6[o]
k=l>>>30
a=l&1073741823
if(a<=0||a>s-c)return!1
if(k===0){c+=a
if(b5){a0=b+a
if(a0<b3){i+=a
b=a0}else{a1=B.b.a_(a0,b3)
a2=a0-a1*b3
i+=a+a1*d
b=a2}}else while(a>0){a3=b3-b
a4=a<a3?a:a3
A.eH(a8,i,a4)
i+=a4
b+=a4
a-=a4
if(b===b3){i+=d
b=0}}o=m}else if(k===1){if(m>=a7)return!1
o=m+1
if(!(m>=0&&m<q))return A.a(a6,m)
a5=a6[m]
c+=a
while(a>0){a3=b3-b
a4=a<a3?a:a3
A.lt(a8,i,a4,a5)
i+=a4
b+=a4
a-=a4
if(b===b3){i+=d
b=0}}}else if(k===2){if(a>a7-m)return!1
c+=a
for(o=m;a>0;){a3=b3-b
a4=a<a3?a:a3
if(a4<=8)for(p=a8.$flags|0,g=0;g<a4;++g){h=i+g
f=o+g
if(!(f>=0&&f<q))return A.a(a6,f)
f=a6[f]
p&2&&A.c(a8)
if(!(h>=0&&h<a8.length))return A.a(a8,h)
a8[h]=f}else B.j.X(a8,i,i+a4,a6,o)
o+=a4
i+=a4
b+=a4
a-=a4
if(b===b3){i+=d
b=0}}}else return!1}return c===s},
o_(a,b,c,d,e,f,g,h,i,j,k,l){if(b<=0||b>a.length||f<0||h<=0||i<=0||e<f+h)return!1
if(d+(g+i-1)*e+f+h<<2>>>0>c.length)return!1
if(j&&l>0)A.eG(c,d<<2>>>0,l)
return A.nW(a,b,c,d,e,f,g,h,i,j||k)},
o1(a,b,c,d,e,f,g,h,i,a0){var s,r,q,p,o,n,m,l,k,j
if(i&&a0>0)A.eG(b,c<<2>>>0,a0)
for(s=a.length,r=b.$flags|0,q=0,p=0;p<h;++p){o=c+(f+p)*d+e<<2>>>0
for(n=0;n<g;++n,q=m){m=q+1
if(!(q>=0&&q<s))return A.a(a,q)
l=a[q]
r&2&&A.c(b)
k=b.length
if(!(o<k))return A.a(b,o)
b[o]=l
j=o+1
if(!(j<k))return A.a(b,j)
b[j]=l>>>8
j=o+2
if(!(j<k))return A.a(b,j)
b[j]=l>>>16
j=o+3
if(!(j<k))return A.a(b,j)
b[j]=l>>>24
o+=4}}},
nW(a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=b5*b6,a7=b1+b4*b2+b3
if(b3===0&&b2===b5){for(s=a8.length,r=!b7,q=b0.$flags|0,p=0,o=0;p<a9;){n=p+1
if(!(p>=0&&p<s))return A.a(a8,p)
m=a8[p]
l=m>>>30
k=m&1073741823
if(k<=0||k>a6-o)return!1
j=a7+o<<2>>>0
if(l===0){if(r)A.eG(b0,j,k<<2>>>0)
p=n}else if(l===1){if(n>=a9)return!1
p=n+1
if(!(n>=0&&n<s))return A.a(a8,n)
A.ls(b0,j,k,a8[n])}else if(l===2){if(k>a9-n)return!1
i=n+k
for(h=j,p=n;p<i;p=n){n=p+1
if(!(p>=0&&p<s))return A.a(a8,p)
g=a8[p]
q&2&&A.c(b0)
f=b0.length
if(!(h<f))return A.a(b0,h)
b0[h]=g
e=h+1
if(!(e<f))return A.a(b0,e)
b0[e]=g>>>8
e=h+2
if(!(e<f))return A.a(b0,e)
b0[e]=g>>>16
e=h+3
if(!(e<f))return A.a(b0,e)
b0[e]=g>>>24
h+=4}}else return!1
o+=k}return o===a6}d=b2-b5<<2>>>0
j=a7<<2>>>0
for(s=a8.length,r=b0.$flags|0,p=0,c=0,b=0;p<a9;){n=p+1
if(!(p>=0&&p<s))return A.a(a8,p)
m=a8[p]
l=m>>>30
a=m&1073741823
if(a<=0||a>a6-c)return!1
if(l===0){c+=a
if(b7){a0=b+a
q=a<<2>>>0
if(a0<b5){j+=q
b=a0}else{a1=B.b.a_(a0,b5)
a2=a0-a1*b5
j+=q+a1*d
b=a2}}else while(a>0){a3=b5-b
a4=a<a3?a:a3
q=a4<<2>>>0
A.eG(b0,j,q)
j+=q
b+=a4
a-=a4
if(b===b5){j+=d
b=0}}p=n}else if(l===1){if(n>=a9)return!1
p=n+1
if(!(n>=0&&n<s))return A.a(a8,n)
a5=a8[n]
c+=a
while(a>0){a3=b5-b
a4=a<a3?a:a3
A.ls(b0,j,a4,a5)
j+=a4<<2>>>0
b+=a4
a-=a4
if(b===b5){j+=d
b=0}}}else if(l===2){if(a>a9-n)return!1
c+=a
for(p=n;a>0;){a3=b5-b
a4=a<a3?a:a3
i=p+a4
for(;p<i;p=n){n=p+1
if(!(p>=0&&p<s))return A.a(a8,p)
g=a8[p]
r&2&&A.c(b0)
q=b0.length
if(!(j>=0&&j<q))return A.a(b0,j)
b0[j]=g
f=j+1
if(!(f<q))return A.a(b0,f)
b0[f]=g>>>8
f=j+2
if(!(f<q))return A.a(b0,f)
b0[f]=g>>>16
f=j+3
if(!(f<q))return A.a(b0,f)
b0[f]=g>>>24
j+=4}b+=a4
a-=a4
if(b===b5){j+=d
b=0}}}else return!1}return c===a6},
fT:function fT(a,b,c){this.a=a
this.b=b
this.c=c},
fU:function fU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aF:function aF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p3(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.j.A(a,0,b,$.kY())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.j.A(a,s,q,$.kY())}},
jy(a){var s=0,r=A.j_(t.H),q,p,o,n,m
var $async$jy=A.jn(function(b,c){if(b===1)return A.iQ(c,r)
for(;;)switch(s){case 0:n=A
m=A
s=2
return A.ce(A.fe(A.B(v.G.WebAssembly.instantiate(a)),t.m),$async$jy)
case 2:o=n.B(m.B(c.instance).exports)
for(q=0;q<16;++q){p=B.a2[q]
if(!(typeof o[p]==="function"))throw A.i(A.b0("Missing FastLottie Wasm function: "+p))}o._initialize()
if(t.a.a(A.B(o.memory).buffer).byteLength===0)throw A.i(A.b0("FastLottie Wasm memory is empty"))
$.l=o
return A.iR(null,r)}})
return A.iS($async$jy,r)},
aR(a){var s,r,q=$.l
q.toString
s=a===0?1:a
r=A.j(q.malloc(s))>>>0
if(r===0)throw A.i(A.b0("Could not allocate "+a+" Wasm bytes"))
B.l.aD(A.ke(t.a.a(A.B($.l.memory).buffer),r,a),0,a,0)
return r},
fD(a){var s=new A.b8(!0,a,null,null),r=$.l!=null
if(r)s.c=A.aR(a*4)
else s.d=new Uint32Array(a)
return s},
bW(a,b){var s
if(b<=0)return
s=a.b
if(b>s)throw A.i(A.at(b,0,s,"count",null))
s=a.c
if(s!=null){$.a7=$.a7+1
$.l.fastlottie_clear_pixels(s,b)}else A.p3(a.gq(),b)},
qt(a,b,c,d,e,f,g){var s,r,q,p=a.c
if(p!=null&&e.b!=null&&d>0&&f>=0&&f*2<=e.a){if(f===0)return!0
$.a7=$.a7+1
s=$.l
s.toString
r=a.b
q=e.b
q.toString
A.bU(s,"fastlottie_fill_solid_spans_v2",[p,r,b,c,d,q,f,g],t.H)
return!0}return!1},
mz(a,b,c,d,e,f,g){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||c<=0||b<0||d.b<e*f||b+(f-1)*c+e>a.b)return!1
$.a7=$.a7+1
s=$.l
s.toString
A.bU(s,"fastlottie_blend_rect",[r,b,c,q,e,f,g],t.H)
return!0},
qm(a,b,c,d,e,f,g,h){if(h>=255)return A.mz(a,b,c,d,e,f,g)
return!1},
qn(a,b,c,d,e,f,g,h){var s,r=a.c,q=e.b
if(r==null||q==null||d<=0||f<0||f*2>e.a)return!1
if(f===0)return!0
$.a7=$.a7+1
s=$.l
s.toString
A.bU(s,"fastlottie_blend_solid_v2",[r,a.b,b,c,d,q,f,g,h],t.H)
return!0},
qq(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||i<=0||j<=0||c<=0||b<0||g<0||h<0||g+i>e||h+j>f||d.b<e*f||b+(j-1)*c+i>a.b)return!1
$.a7=$.a7+1
s=$.l
s.toString
A.bU(s,"fastlottie_inner_shadow",[r,b,c,q,e,f,g,h,i,j,k,l,m,n,o,p],t.H)
return!0},
qp(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2,a3,a4,a5){var s,r,q,p,o=a.c
if(o==null||e.b==null||g.c==null||d<=0||f<0||f*2>e.a||g.b<1024)return!1
if(f===0)return!0
$.a7=$.a7+1
s=$.l
s.toString
r=a.b
q=e.b
q.toString
p=g.c
p.toString
A.bU(s,"fastlottie_gradient_spans_v2",[o,r,b,c,d,q,f,p,h,i,j?1:0,k,l,m,n,a0,a1,a2,a3,a4,a5],t.H)
return!0},
qo(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q=a.c,p=e.c,o=f.c,n=!0
if(q!=null)if(p!=null)if(o!=null)if(g>0)if(h>0)if(d>0)if(i>=b)if(j>=c){n=g*h
n=e.b<n||f.b<n}if(n)return!1
n=i-b
if((j-c)*d+n<0||(j+h-1-c)*d+n+g>a.b)return!1
$.a7=$.a7+1
n=$.l
n.toString
s=a.b
r=k?1:0
A.bU(n,"fastlottie_composite_matte",[q,s,b,c,d,p,o,g,h,i,j,r,l?1:0],t.H)
return!0},
nJ(){var s,r=$.l==null
if(r)return null
s=A.j($.l.fl_dense_new())
return s!==0?new A.fz(s,A.aR(16)):null},
nI(){var s,r=$.fA
if(r!=null){$.dd=$.dd+1
return r}s=A.nJ()
if(s==null)return null
$.fA=s
$.dd=1
return s},
bj:function bj(a){this.a=a
this.c=this.b=null},
b8:function b8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fz:function fz(a,b){var _=this
_.a=a
_.b=b
_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
fC:function fC(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fB:function fB(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
bx(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
while(a instanceof A.R)a=a.a
if(a instanceof A.W){s=a.c
if(!s.gag()){r=a5.dH(a7)
A.bb(s,b,c,d,e,a0,a1,a2,r)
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
A.bx(s[k],b,q,p,o,n,m,l,a3,a4,a5,a6,j)}return}if(a instanceof A.aP){i=A.pc(a.a,a.b,b,A.kz(c,d,e,a0,a3),a5,a6,a7)
if(i!=null&&i.r>0)a4.ad(i,c,d,e,a0,a1,a2)
return}if(a instanceof A.ax){s=a.a
j=s.length
if(j===0)return
h=a.b
if(h===1){for(k=0;k<s.length;++k)A.bx(s[k],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(j===1){if(h===3||h===4)return
if(0>=j)return A.a(s,0)
A.bx(s[0],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(a.ga7())g=a5.hs(a,b,a6,a7)
else{g=a5.fd(a7)
A.lZ(a,b,A.kz(c,d,e,a0,a3),g,a5,a6,a7)}if(g.r>0)a4.ad(g,c,d,e,a0,a1,a2)
return}if(a.ga7()){a4.ad(a5.cv(a,b),c,d,e,a0,a1,a2)
return}if(c===1&&d===0&&e===0&&a0===1&&a1===0&&a2===0)A.iY(a,b,a3,a4)
else{f=a5.k4
f.k(0)
A.iY(a,b,A.kz(c,d,e,a0,a3),f)
a4.ad(f,c,d,e,a0,a1,a2)}},
kz(a,b,c,d,e){var s=Math.max(a*a+b*b,c*c+d*d)
return s<=1e-12?e:e/s},
m9(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b7.e,b4=b3.p(b8),b5=b4.length,b6=b5/6|0
if(b6===0)return
s=b7.f
r=b7.r
if(r.length!==0){q=b3.b.a
if(b8<=B.h.ga4(q)){p=B.a.ga4(r).a
s=p}else if(b8>=B.h.gak(q)){p=B.a.gak(r).a
s=p}else{b3=b3.r
if(!(b3<r.length))return A.a(r,b3)
o=r[b3]
n=o.a
m=o.b
p=n&&m
s=n}}else p=s
c0.a5(s)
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
c0.t(k*e+i*d+g,j*e+h*d+f)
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
if(b3)c0.t(r+g,q+f)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
a6=b4[b]+a0
b3=b+1
if(!(b3<b5))return A.a(b4,b3)
a7=b4[b3]+a1
a8=a4+a2
a9=a5+a3
c0.U(k*e+i*d+g,j*e+h*d+f,k*a6+i*a7+g,j*a6+h*a7+f,k*a8+i*a9+g,j*a8+h*a9+f,r+g,q+f,b9)}}}else{if(0>=b5)return A.a(b4,0)
e=b4[0]
if(1>=b5)return A.a(b4,1)
d=b4[1]
c0.t(e,d)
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
if(Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001)c0.t(a4,a5)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
b3=b4[b]
r=b+1
if(!(r<b5))return A.a(b4,r)
c0.U(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}else{b3=(p?0:b6-1)*6
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
e=b4[b3];++b3
if(!(b3<b5))return A.a(b4,b3)
d=b4[b3]
c0.t(e,d)
for(c=1;c<=l;++c,d=a5,e=a4){b0=b6-c
if(p){b1=B.b.a1(b0+1,b6)
b2=B.b.a1(b0,b6)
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
if(Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001)c0.t(a4,a5)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
b3=b4[b]
r=b+1
if(!(r<b5))return A.a(b4,r)
c0.U(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}c0.a3()},
lZ(a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a3.k(0)
s=a0.a
r=s.length
if(r===0)return
if(0>=r)return A.a(s,0)
r=a6+1
A.bx(s[0],a1,1,0,0,1,0,0,a2,a3,a4,a5,r)
if(s.length===1){s=a0.b
if(s===3||s===4)a3.k(0)
return}q=a4.fe(a6)
p=a4.ff(a6)
o=a4.R8
if(o==null){n=new Float64Array(256)
m=new Float64Array(256)
l=new Float64Array(256)
k=new Float64Array(256)
j=new Float64Array(256)
i=new Float64Array(256)
h=new Float64Array(256)
g=new Float64Array(256)
f=new Int8Array(256)
e=t.X
d=t.n
c=t.S
b=t.L
o=a4.R8=new A.fJ(n,m,l,k,j,i,h,g,f,new Uint8Array(256),A.e([],e),A.e([],e),A.e([],t.iA),A.e([],d),A.e([],d),A.e([],d),A.M(c,b),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.M(c,b),A.e([],e),A.e([],e),A.e([],t.df),A.e([],t.mJ),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],e),A.e([],d),A.e([],d),A.e([],d),A.e([],e))}for(n=a0.b,m=n!==3,l=n===4,k=n!==2,j=n===5,a=1;a<s.length;++a){if(a3.r===0)i=!m||l
else i=!1
if(i)break
q.w=q.r=q.f=0
q.x=!1
A.bx(s[a],a1,1,0,0,1,0,0,a2,q,a4,a5,r)
p.w=p.r=p.f=0
p.x=!1
if(!A.q2(a3,q,n,p,o)){if(!k||j)a3.ad(q,1,0,0,1,0,0)
continue}a3.w=a3.r=a3.f=0
a3.x=!1
a3.ad(p,1,0,0,1,0,0)}},
iY(a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(a3 instanceof A.ar){A.m9(a3,a4,a5,a6,null)
return}if(a3 instanceof A.b4){a6.a5(!0)
s=a6.ghD()
a3.fM(a4,s,s,new A.iZ(a6,a5),a6.ghS())
return}if(a3 instanceof A.aN){r=a3.r.p(a4)
q=a3.w.p(a4)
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
a6.a5(!0)
s=o-m
a6.t(p,s)
j=p+l
i=p+n
h=o-k
g=o+k
f=o+m
e=p-l
d=p-n
if(!a3.f){a6.U(p,s,j,s,i,h,i,o,a5)
a6.U(i,o,i,g,j,f,p,f,a5)
a6.U(p,f,e,f,d,g,d,o,a5)
a6.U(d,o,d,h,e,s,p,s,a5)}else{a6.U(p,s,e,s,d,h,d,o,a5)
a6.U(d,o,d,g,e,f,p,f,a5)
a6.U(p,f,j,f,i,g,i,o,a5)
a6.U(i,o,i,h,j,s,p,s,a5)}a6.a3()
return}s=a3.x.p(a4)
if(0>=s.length)return A.a(s,0)
c=B.c.E(s[0],0,Math.min(Math.abs(n),Math.abs(m)))
if(c<=0.0001){a6.a5(!0)
s=p+n
j=o-m
a6.t(s,j)
i=o+m
h=p-n
if(!a3.f){a6.t(s,i)
a6.t(h,i)
a6.t(h,j)}else{a6.t(h,j)
a6.t(h,i)
a6.t(s,i)}a6.a3()
return}b=c*0.5522847498307936
a6.a5(!0)
s=p+n
j=o-m
i=j+c
a6.t(s,i)
h=o+m
g=s-c
f=p-n
e=i-b
d=h-c
a=g+b
a0=f+c
if(!a3.f){a6.t(s,d)
a1=d+b
a6.U(s,d,s,a1,a,h,g,h,a5)
a6.t(a0,h)
a2=a0-b
a6.U(a0,h,a2,h,f,a1,f,d,a5)
a6.t(f,i)
a6.U(f,i,f,e,a2,j,a0,j,a5)
a6.t(g,j)
a6.U(g,j,a,j,s,e,s,i,a5)}else{a6.U(s,i,s,e,a,j,g,j,a5)
a6.t(a0,j)
a1=a0-b
a6.U(a0,j,a1,j,f,e,f,i,a5)
a6.t(f,d)
i=d+b
a6.U(f,d,f,i,a1,h,a0,h,a5)
a6.t(g,h)
a6.U(g,h,a,h,s,i,s,d,a5)}a6.a3()}},
pc(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=c.length
if(a0>=b)return null
s=a.b.p(a1)
if(0>=s.length)return A.a(s,0)
r=B.c.E(s[0],0,100)/100
s=a.c.p(a1)
if(0>=s.length)return A.a(s,0)
q=B.c.E(s[0],0,100)/100
p=Math.abs(q-r)
if(p<0.000001)return null
if(!(a0<c.length))return A.a(c,a0)
o=c[a0]
n=a3.fi(a4)
s=a4+1
A.bx(o,a1,1,0,0,1,0,0,a2,n,a3,s,a5)
if(p>=0.999999)return n
m=Math.min(r,q)
l=a.d.p(a1)
if(0>=l.length)return A.a(l,0)
k=B.c.a1(m+l[0]/360,1)
j=k+p
if(!a.e){i=A.mh(o,a1,a2,a3,n,s,a5)
h=0}else{g=a3.fN(a4,a,a1,a2)
if(g==null){g=a3.fg(a4,b+1)
g.$flags&2&&A.c(g)
m=g.length
if(0>=m)return A.a(g,0)
g[0]=0
for(f=0,e=0;e<b;){if(!(e<c.length))return A.a(c,e)
l=c[e]
f+=A.mh(l,a1,a2,a3,e===a0?n:null,s,a5);++e
if(!(e<m))return A.a(g,e)
g[e]=f}a3.h8(a4,a,a1,a2)}c=g.length
if(!(b<c))return A.a(g,b)
i=g[b]
if(!(a0<c))return A.a(g,a0)
h=g[a0]}d=a3.fh(a4)
c=a3.y1
A.m7(n,k*i-h,Math.min(j,1)*i-h,d,c)
if(j>1)A.m7(n,-h,(j-1)*i-h,d,c)
return d},
mh(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i,h
if(a.ga7()){s=d.fP(a)
if(s!=null)return s}r=A.dG()
if(e!=null)r.scU(e)
else{r.scU(d.fc(f))
A.bx(a,b,1,0,0,1,0,0,c,r.aW(),d,f,g)}q=0
p=0
for(;;){o=r.b
if(o===r)A.C(A.ab(""))
if(!(p<o.r))break
A:{n=o.c
if(!(p<n.length))return A.a(n,p)
m=n[p]
o=o.d
if(!(p<o.length))return A.a(o,p)
l=o[p]
if(l-m<2)break A
for(k=m+1;k<l;++k){o=r.b
if(o===r)A.C(A.ab(""))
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
if(o===r)A.C(A.ab(""))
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
q+=Math.sqrt(n*n+o*o)}}++p}if(a.ga7()){o=d.bO
o.C(0,a)
if(o.a>=256)o.C(0,new A.a9(o,o.$ti.i("a9<1>")).ga4(0))
n=d.dy
n.toString
o.m(0,a,new A.al(n,q,t.hN))}return q},
m7(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
k=a7.aL(l+1)
k.$flags&2&&A.c(k)
q=k.length
if(0>=q)return A.a(k,0)
k[0]=0
for(j=0;j<l;j=h){i=p+j
h=j+1
g=p+B.b.a1(h,n)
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
k.$flags&2&&A.c(k)
if(!(h<q))return A.a(k,h)
k[h]=f+c}if(!(l<q))return A.a(k,l)
a=k[l]
a0=Math.max(0,a4-s)
a1=Math.min(a,a5-s)
if(a1>a0+1e-7)if(m&&a0<=1e-7&&a1>=a-1e-7){a6.a5(!0)
for(a2=p;a2<o;++a2){q=a3.a
if(!(a2>=0&&a2<q.length))return A.a(q,a2)
q=q[a2]
f=a3.b
if(!(a2<f.length))return A.a(f,a2)
a6.t(q,f[a2])}a6.a3()}else A.m6(a3,p,n,m,k,l,a0,a1,a6)
s+=a
if(s>=a5)break}},
m6(a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5-1
for(s=a4.length,r=0;r<a;){q=B.b.J(r+a,1)
p=q+1
if(!(p<s))return A.a(a4,p)
if(a4[p]<=a6)r=p
else a=q}a8.a5(!1)
o=a1+r
p=r+1
n=a1+B.b.a1(p,a2)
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
a8.t(j+(p-j)*k,h+(m[n]-h)*k)
for(g=r;g<a5;g=f){f=g+1
if(!(f<s))return A.a(a4,f)
e=a4[f]
d=a1+g
c=a1+B.b.a1(f,a2)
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
a8.t(j+(p-j)*s,h+(m[c]-h)*s)
break}p=a0.a
if(!(c>=0&&c<p.length))return A.a(p,c)
p=p[c]
m=a0.b
if(!(c<m.length))return A.a(m,c)
a8.t(p,m[c])}a8.a3()},
oU(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=b2.a,a9=a8.length,b0=b2.c
for(s=0,r=0;r<a9;++r){q=(r&1)===0?0.01:0.1
if(!(r<a8.length))return A.a(a8,r)
p=a8[r].p(b3)
if(0>=p.length)return A.a(p,0)
o=Math.max(q,p[0])
b0.$flags&2&&A.c(b0)
if(!(r<b0.length))return A.a(b0,r)
b0[r]=o
s+=o}if(s<=0)return
a8=b2.b.p(b3)
if(0>=a8.length)return A.a(a8,0)
n=B.c.a1(a8[0],s)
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
f=b5.aL(g+1)
f.$flags&2&&A.c(f)
q=f.length
if(0>=q)return A.a(f,0)
f[0]=0
for(e=0;e<g;e=c){d=j+e
c=e+1
b=j+B.b.a1(c,i)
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
f.$flags&2&&A.c(f)
if(!(c<q))return A.a(f,c)
f[c]=p+a1}if(!(g<q))return A.a(f,g)
a3=f[g]
if(a3<=1e-7)continue
a4=b0[l]-m
for(q=a3-1e-7,a5=l,a6=0;a6<q;a6=a7){a7=Math.min(a3,a6+a4)
if((a5&1)===0&&a7>a6+1e-7)A.m6(b1,j,i,h,f,g,a6,a7,b4)
a5=(a5+1)%a9
if(!(a5<a8))return A.a(b0,a5)
a4=b0[a5]}}},
bd(a,b,c,d,e,f,g,h,i,j){var s,r,q=f+h,p=g+i,o=q*q+p*p
if(o>1e-12&&j<5){s=1/Math.sqrt(o)
q*=s
p*=s
if(j<2||b*(1-(f*q+g*p))>c){r=j+1
A.bd(a,b,c,d,e,f,g,q,p,r)
a.t(d+b*q,e+b*p)
A.bd(a,b,c,d,e,q,p,h,i,r)
return}}if(j===0)a.t(d+b*h,e+b*i)},
kF(a,b,c,d,e,f,g,h,i){A.bd(a,b,c,d,e,f,g,h,i,0)
a.t(d+b*h,e+b*i)},
ji(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a8?-1:1,d=b.length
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
if(Math.abs(k)<0.0001&&l>0){a.t((j+h)*0.5,(i+g)*0.5)
return}if(k>=0)d=!(k<0.0001&&l<-0.999)
else d=!1
if(d){a.t(j,i)
a.t(a6,a7)
a.t(h,g)
return}if(a3===1){d=1+l
d=d>0.000001&&2<=a1*d}else d=!1
if(d){f=a0/(1+l)
a.t(a6+(n+m)*f,a7+(s+p)*f)}else if(a3===2){a.t(j,i)
if(l<-0.999){A.kF(a,a0,a2,a6,a7,n,s,s,q)
A.kF(a,a0,a2,a6,a7,s,q,m,p)}else A.kF(a,a0,a2,a6,a7,n,s,m,p)}else{a.t(j,i)
a.t(h,g)}},
m5(e6,e7,e8,e9,f0,f1,f2,f3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5
if(e7<=0)return
if(f3.a&&f3.hW(e6,e7,e8,e9,f0,f1,f2))return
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
c=m.aL(e)
b=l.aL(e)
for(h=e6.a,a=h.length,a0=e6.b,a1=a0.length,a2=c.length,a3=b.length,a4=c.$flags|0,a5=b.$flags|0,a6=g,a7=0;a6<f;++a6){if(!(a6>=0&&a6<a))return A.a(h,a6)
a8=h[a6]
if(!(a6<a1))return A.a(a0,a6)
a9=a0[a6]
if(a7!==0){b0=a7-1
if(!(b0>=0&&b0<a2))return A.a(c,b0)
b1=c[b0]
if(!(b0<a3))return A.a(b,b0)
b0=Math.abs(a8-b1)+Math.abs(a9-b[b0])>=0.000001}else b0=!0
if(b0){a4&2&&A.c(c)
if(!(a7<a2))return A.a(c,a7)
c[a7]=a8
b2=a7+1
a5&2&&A.c(b)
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
if(q){f2.a5(!0)
h=b3+e7
f2.t(h,b4)
A.bd(f2,e7,r,b3,b4,1,0,0,1,0)
a=b3+k
f2.t(a,b4+e7)
A.bd(f2,e7,r,b3,b4,0,1,-1,0,0)
a0=b4+k
f2.t(b3+j,a0)
A.bd(f2,e7,r,b3,b4,-1,0,0,-1,0)
f2.t(a,b4+j)
A.bd(f2,e7,r,b3,b4,0,-1,1,0,0)
f2.t(h,a0)
f2.a3()}else if(p){f2.a5(!0)
h=b3-e7
a=b4-e7
f2.t(h,a)
a0=b3+e7
f2.t(a0,a)
a=b4+e7
f2.t(a0,a)
f2.t(h,a)
f2.a3()}continue}b5=d?a7:a7-1
b6=o.aL(b5)
b7=n.aL(b5)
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
if(c3>1e-9){h&2&&A.c(b6)
if(!(b8<b6.length))return A.a(b6,b8)
b6[b8]=c1/c3
a&2&&A.c(b7)
if(!(b8<b7.length))return A.a(b7,b8)
b7[b8]=c2/c3}else{h&2&&A.c(b6)
if(!(b8<b6.length))return A.a(b6,b8)
b6[b8]=0
a&2&&A.c(b7)
if(!(b8<b7.length))return A.a(b7,b8)
b7[b8]=0}}if(d){f2.a5(!0)
for(c4=b5-1,c5=0;c5<a7;++c5){c6=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.ji(f2,b6,b7,e7,s,r,e9,c6,c5,h,b[c5],!1)}f2.a3()
f2.a5(!0)
for(c5=a7-1;c5>=0;--c5){c7=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.ji(f2,b6,b7,e7,s,r,e9,c5,c7,h,b[c5],!0)}f2.a3()}else{f2.a5(!0)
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
if(p)f2.t(c8-a4,c9-e7*a0)
else f2.t(c8,c9)
for(h=a7-1,c5=1;c5<h;++c5){if(!(c5<a2))return A.a(c,c5)
a0=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.ji(f2,b6,b7,e7,s,r,e9,c5-1,c5,a0,b[c5],!1)}d0=b5-1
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
f2.t(d5+a0,d6+h)
f2.t(d7+a0,d8+h)}else if(q){f2.t(d5,d6)
A.bd(f2,e7,r,d1,d2,h,d3,d3,d4,0)
h=e7*d4
f2.t(d1+a0,d2+h)
a0=-d3
A.bd(f2,e7,r,d1,d2,d3,d4,d4,a0,0)
f2.t(d1+h,d2+e7*a0)}else{f2.t(d5,d6)
f2.t(d7,d8)}for(c5=a7-2;c5>=1;c5=d9){d9=c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.ji(f2,b6,b7,e7,s,r,e9,c5,d9,h,b[c5],!0)}e0=c[0]
e1=b[0]
e2=b6[0]
e3=b7[0]
h=-e3
a=e7*h
e4=e0-a
a0=e7*e2
e5=e1-a0
if(p)f2.t(e4-a0,e5-e7*e3)
else if(q){f2.t(e4,e5)
a1=-e2
A.bd(f2,e7,r,e0,e1,e3,a1,a1,h,0)
f2.t(e0+e7*a1,e1+a)
A.bd(f2,e7,r,e0,e1,a1,h,h,e2,0)
f2.t(e0+a,e1+a0)}else f2.t(e4,e5)
f2.a3()}}},
q2(a,b,c,d,e){var s,r,q,p,o
d.k(0)
if(c===1){d.ad(a,1,0,0,1,0,0)
d.ad(b,1,0,0,1,0,0)
return!0}s=A.mj(a)
r=s==null
if(!r&&!isFinite(s.a[0]))return!1
q=A.mj(b)
p=q==null
if(!p&&!isFinite(q.a[0]))return!1
if(r){if(c===3||c===4||p)return!0
return A.kE(a,b,c,d,e)}if(p){if(c===4)return!0
return A.kE(a,b,c,d,e)}r=s.a
p=r[2]
o=q.a
if((p<o[0]-0.000006||o[2]<r[0]-0.000006||r[3]<o[1]-0.000006||o[3]<r[1]-0.000006)&&c===4)return!0
return A.kE(a,b,c,d,e)},
mj(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
for(s=a1.r,r=a1.a,q=r.length,p=a1.b,o=p.length,n=a1.c,m=n.length,l=a1.d,k=l.length,j=1/0,i=1/0,h=-1/0,g=-1/0,f=0,e=0;e<s;++e){if(!(e<m))return A.a(n,e)
d=n[e]
if(!(e<k))return A.a(l,e)
c=l[e]
if(c-d<3)continue;++f
for(b=d;b<c;++b){if(!(b>=0&&b<q))return A.a(r,b)
a=r[b]
if(!(b<o))return A.a(p,b)
a0=p[b]
if(!isFinite(a)||!isFinite(a0)||Math.abs(a)>1e7||Math.abs(a0)>1e7)return B.aB
if(a<j)j=a
if(a0<i)i=a0
if(a>h)h=a
if(a0>g)g=a0}}if(f===0||!isFinite(j))return null
return new A.bv([j,i,h,g])},
kE(p2,p3,p4,p5,p6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1={}
p1.a=p1.b=0
s=p6.z
B.a.k(s)
r=new A.ja(p1,p6)
if(!r.$2(p2,1)||!r.$2(p3,0))return!1
if(p1.b===0)return!0
B.a.aG(s,new A.jb(p6))
q=p6.Q
B.a.k(q)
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
B.a.j(p[m],d5)}}if(c6<=0.000006){d5=(c4*e+c5*d)*a2
if(d5>a&&d5<a3){++o
if(o>32768)return!1
if(!(m<p.length))return A.a(p,m)
B.a.j(p[m],d5)}}if(c9<=0.000006){d6=(c7*b7+c8*b8)*d4
if(d6>c1&&d6<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.j(p[a8],d6)}}if(d2<=0.000006){d6=(d0*b7+d1*b8)*d4
if(d6>c1&&d6<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.j(p[a8],d6)}}}if(!(d3&&c6<=0.000006))d7=c9<=0.000006&&d2<=0.000006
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
B.a.j(p[m],e2)}if(e3>c1&&e3<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.j(p[a8],e3)}}}a5=b1}B.a.sn(q,a5)
B.a.j(q,m)}e4=p6.at
B.a.k(e4)
e5=p6.ax
B.a.k(e5)
e6=p6.ay
B.a.k(e6)
e7=p6.ch
e7.k(0)
e8=new A.jh(e7,e4,e5,e6)
e9=p6.CW
B.a.k(e9)
f0=p6.cx
B.a.k(f0)
f1=p6.cy
B.a.k(f1)
f2=p6.db
B.a.k(f2)
f3=p6.id
f3.k(0)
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
if(g4.length!==0){B.a.dh(g4)
for(l=f6-f4,a1=f7-f5,g6=0,g7=0;g7<g4.length;++g7){d5=g4[g7]
if(d5-g6<=1e-9||1-d5<=1e-9)continue
g8=s?d5:1-d5
g9=e8.$3(f4+l*d5,f5+a1*d5,f9+g8)
if(g9!==g5){a3=g3?f8:0
if(!A.lY(g5,g9,a3,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1
g6=d5
g5=g9}}}h0=e8.$3(f6,f7,g2)
if(h0!==g5){s=g3?f8:0
if(!A.lY(g5,h0,s,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1}}h1=e9.length
if(h1===0)return!0
h2=p6.dx
B.a.k(h2)
h3=p6.dy
B.a.k(h3)
h4=p6.fr
B.a.k(h4)
h5=p6.fx
B.a.k(h5)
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
if(h8>=Math.abs(s-e5[d6]))B.a.j(h4,h6)
else B.a.j(h5,h6)
if(h8>0)B.a.j(h2,h6)
s=e5.length
if(!(d6<s))return A.a(e5,d6)
p=e5[d6]
if(!(h7<s))return A.a(e5,h7)
if(p!==e5[h7])B.a.j(h3,h6)}if(h4.length===0&&h5.length===0)return!0
B.a.aG(h2,new A.jc(e4,e9))
B.a.aG(h4,new A.jd(e4,e9,f0))
B.a.aG(h3,new A.je(e5,e9,f0))
B.a.aG(h5,new A.jf(e5,e9,f0))
h9=p6.k1
B.a.k(h9)
i0=p6.k2
B.a.k(i0)
i1=p6.k3
B.a.k(i1)
i2=p6.k4
for(s=t.X;i2.length<e4.length;)B.a.j(i2,A.e([],s))
for(m=0;m<e4.length;++m){if(!(m<i2.length))return A.a(i2,m)
B.a.k(i2[m])}i3=new A.j9(h9,i0,i1,i2)
i4=p6.fy
B.a.k(i4)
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
B.a.j(i4,j1);++i6}for(j2=0,j3=0,a5=0,a6=0;a6<i4.length;++a6){j4=i4[a6]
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
j3+=B.a.h(f2,j4)}a5=b1}B.a.sn(i4,a5)
if(!(h6<f1.length))return A.a(f1,h6)
s=f1[h6]
if(!(h6<f2.length))return A.a(f2,h6)
p=f2[h6]
j8=A.iX(j2!==0,j3!==0,p4)
j9=A.iX(j2+s!==0,j3+p!==0,p4)
if(j8===j9)continue
if(j9)i3.$2(d6,h7)
else i3.$2(h7,d6)}k0=p6.go
B.a.k(k0)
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
B.a.j(k0,j1);++k2}for(k5=0,k6=0,a5=0,a6=0;a6<k0.length;++a6){j4=k0[a6]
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
k6-=B.a.h(f2,j4)*l0}a5=b1}B.a.sn(k0,a5)
l3=i8<d9?1:-1
if(!(h6<f1.length))return A.a(f1,h6)
s=f1[h6]
if(!(h6<f2.length))return A.a(f2,h6)
p=f2[h6]
l4=A.iX(k5!==0,k6!==0,p4)
if(l4===A.iX(k5-s*l3!==0,k6-p*l3!==0,p4))continue
if(l4===(l3===1))i3.$2(d6,h7)
else i3.$2(h7,d6)}l5=h9.length
l6=p6.ok
l7=p6.p1
B.a.k(l7)
l8=p6.p2
B.a.k(l8)
l9=p6.p3
B.a.k(l9)
m0=p6.p4
B.a.k(m0)
m1=p6.R8
B.a.k(m1)
m2=p6.RG
B.a.k(m2)
m3=p6.rx
B.a.k(m3)
m4=p6.ry
B.a.k(m4)
for(m5=l5+1,m6=0;m6<l5;++m6){if(!(m6<i1.length))return A.a(i1,m6)
if(i1[m6])continue
B.a.k(l6)
if(!(m6<h9.length))return A.a(h9,m6)
m7=h9[m6]
for(m8=m5,m9=m6;n0=m8-1,n1=!1,m8>0;m8=n0,m9=n3){B.a.m(i1,m9,!0)
if(!(m9>=0&&m9<h9.length))return A.a(h9,m9)
d6=h9[m9]
if(!(m9<i0.length))return A.a(i0,m9)
h7=i0[m9]
B.a.j(l6,d6)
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
o4=m}}B.a.j(m4,m4.length)
B.a.j(l8,l7.length)
B.a.an(l7,l6)
B.a.j(l9,l7.length)
B.a.j(m0,o4)
B.a.j(m1,o1)
B.a.j(m2,o2)
B.a.j(m3,o3)}B.a.aG(m4,new A.jg(m1,m3,m2))
for(o9=0;o9<m4.length;++o9){p0=m4[o9]
if(!(p0<l8.length))return A.a(l8,p0)
s=l8[p0]
if(!(p0<l9.length))return A.a(l9,p0)
p=l9[p0]
if(!(p0<m0.length))return A.a(m0,p0)
A.pa(l7,s,p,m0[p0],e4,e5,p5)}return!0},
iX(a,b,c){var s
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
mi(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
kw(a,b){var s=4294967296,r=B.b.Y(a,s),q=B.b.Y(b,s)
return(A.mi((a>>>0^r>>>0)>>>0,73856093)^A.mi((b>>>0^q>>>0)>>>0,19349663))&2147483647},
lY(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.length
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
k=b}j=A.kw(k,l)
i=a7.h(0,j)
if(i!=null)for(d=i.length,r=a3.length,h=a4.length,g=0;g<d;++g){f=i[g]
if(!(f>=0&&f<r))return A.a(a3,f)
if(a3[f]===k){if(!(f<h))return A.a(a4,f)
e=a4[f]===l}else e=!1
if(e){if(!(f<a5.length))return A.a(a5,f)
B.a.m(a5,f,a5[f]+m)
if(!(f<a6.length))return A.a(a6,f)
B.a.m(a6,f,a6[f]+n)
return!0}}d=a3.length
if(d>=32768)return!1
B.a.j(a3,k)
B.a.j(a4,l)
B.a.j(a5,m)
B.a.j(a6,n)
r=a7.h(0,j)
if(r==null){r=A.e([],t.X)
a7.m(0,j,r)}B.a.j(r,d)
return!0},
pa(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4-a3
a8.a5(!0)
for(s=0,r=0,q=0,p=0;p<a1;++p){o=a5+p
n=a3+B.b.a1(o,a1)
m=a2.length
if(!(n<m))return A.a(a2,n)
l=a2[n]
n=a6.length
if(!(l>=0&&l<n))return A.a(a6,l)
k=a6[l]
j=a7.length
if(!(l<j))return A.a(a7,l)
i=a7[l]
o=a3+B.b.a1(o+1,a1)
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
if((e*c+d*b)/o>0.999999&&Math.abs(e*b-d*c)/o<=0.000001)continue}}a8.t(k,i);++q
r=i
s=k}a8.a3()},
nU(a,b,c){var s,r,q,p=A.kn(b)
p.hH(a,null)
if(!!0){s=[]
for(r=new A.aX(null,A.a6(null).i("aX<1,2>")).gH(0);r.u();){q=r.d
s.push(new A.eo(q.a,q.b))}A.li(s,t.fn)}return new A.cy(p)},
lq(a,b){var s,r=a*16777619,q=b.length
for(s=0;s<q;++s)r=(r*16777619^B.c.gV(b[s]))&1073741823
return r},
ml(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Raster output is too small"
if(d<0||e<0||d>65535||e>65535)throw A.i(A.aJ("Raster dimensions "+d+"x"+e+" must be in 0..65535",h))
s=d
r=d*e
n=s
if(typeof n!=="number")return n.Z()
if(!(n<d))if(e>0){n=s
m=B.b.a_(c.gq().length,e)
if(typeof n!=="number")return n.c2()
m=n>m
n=m}else n=!1
else n=!0
if(n)throw A.i(A.aJ(g,h))
n=s
if(typeof n!=="number")return n.P()
l=n*e
if(l>c.gq().length)throw A.i(A.aJ(g,h))
n=f.b
if(n)A.bW(c,l)
else A.bI(c.gq(),l)
m=!0
if(d>0)if(e>0){k=a.b
k===$&&A.Z()
if(!(k<=0)){m=a.c
m===$&&A.Z()
m=m<=0}}if(m)return
m=a.b
m===$&&A.Z()
q=d/m
m=a.c
m===$&&A.Z()
p=e/m
o=f.dy
f.dy=a
f.fw(r)
try{A.j6(a,b,255,c,0,0,s,0,0,d,e,q,0,0,p,0,0,h,f,0,!0,n)
j=Math.max(A.j(r),f.ba)
f.ba=0
i=j<=65536&&!f.at
f.at=!1
if(i){if(++f.bM>=16){f.bM=0
f.iE()}}else f.bM=0}finally{f.shg(o)
if(o==null)f.dA()}},
j6(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
if(b9>=c1||c0>=c2||b4<=0)return
b=b2.CW
s=b==null?b2.CW=A.oq(b2):b
r=s.w
if(J.k(r,0))return
q=d3?b5:null
if((Math.abs(c4)>=1e-9||Math.abs(c5)>=1e-9)&&s.ay.length!==0){p=d0.af
o=b2.z
if(o)d0.af=d0.cq(b2.w.length)
else d0.af=null
try{n=b2.w
m=J.am(n)-1
for(;;){a=m
if(typeof a!=="number")return a.aw()
if(!(a>=0))break
A:{l=J.v(n,m)
if(!l.ch){a=l
if(!a.e)a=(a.b!=null||a.f!=null)&&b3>=a.c&&b3<a.d
else a=!1
a=!a}else a=!0
if(a)break A
A.kB(l,b3,b4,b5,q,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3)}a=m
if(typeof a!=="number")return a.aS()
m=a-1}}finally{if(o)--d0.bV
d0.sbn(p)}return}k=s.a>0
a0=k?d0.cq(s.a):null
j=d0.af
i=s.db&&b2.z
if(i)d0.af=d0.cq(b2.w.length)
else d0.af=null
a1=s.x
a2=s.y
a3=s.z
a4=s.Q
a5=s.as
a6=s.at
a7=s.ax
a8=s.ay
a9=s.ch
b0=s.CW
h=new A.j7(b3,b4,b9,c0,c1,c2,a1,a2,a3,a4,a5,d0.hY,a6,c3,c4,c5,c6,c7,c8,s,a0,d0.hX,d2,a9,b5,b6,b7,b8,c9,d0,d3,a7,a8,d0.hZ,d0.i_,d0.i0,s.cy,b0,q,d1)
try{if(s.dx.length>=3){g=s.i3(b3)
a=g
if(typeof a!=="number")return a.aw()
if(a>=0){f=B.d.h(s.dy,g)
a=s.dy
b1=g
if(typeof b1!=="number")return b1.M();++b1
if(b1>>>0!==b1||b1>=a.length)return A.a(a,b1)
e=a[b1]
d=s.fr
c=f
for(;;){a=c
b1=e
if(typeof a!=="number")return a.Z()
if(typeof b1!=="number")return A.r(b1)
if(!(a<b1))break
a=J.v(d,c)
b1=c
if(typeof b1!=="number")return b1.M()
h.$2(a,J.v(d,b1+1))
a=c
if(typeof a!=="number")return a.M()
c=a+2}return}}h.$2(0,r)}finally{if(i)--d0.bV
if(k)--d0.bV
d0.sbn(j)}},
kB(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
if(!b2.c_(b3))return
if(b2.ex(b3,b4)===0)return
s=b2.ay
r=b2.Q
q=b2.y
p=q===2||q===4
o=b2.ax?255:b4
n=s!=null
m=n&&s.c_(b3)&&s.ex(b3,o)>0
if(n&&!m&&!p)return
if(!m){if(r===0)A.ch(b2,b3,b4,b5,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,0,!0,!1,!1,!1,!0)
else{l=b2.am(b3)
if(l!=null){k=A.a4(A.cT(l,c4,c6,c8),c0,c2,-1)
j=A.a4(A.cU(l,c5,c7,c9),c1,c3,-1)
i=A.a3(A.cR(l,c4,c6,c8),c0,c2,1)
h=A.a3(A.cS(l,c5,c7,c9),c1,c3,1)
g=i-k
f=h-j
if(g>0&&f>0){if(b2.f==null){q=b2.b
e=q==null?b1:q.gdg()}else e=b1
q=!1
if(e!=null){n=e.y
if(n!=null){if(b6!=null){q=$.l
q=q!=null&&!n.geF()}}else q=!0}if(q){A.ch(b2,b3,b4,b5,b7,b8,b9,k,j,i,h,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,r,!0,!1,!1,!1,!0)
return}q=g*f
d=d1.aA(d2*3+2,q)
if(d4)A.bW(d,q)
else A.bI(d.gq(),q)
A.ch(b2,b3,b4,d,k,j,g,k,j,i,h,c4,c5,c6,c7,c8,c9,d0,d1,d2+1,d3,d4,0,!0,!0,!1,!1,!0)
if(!(b6!=null&&A.mz(b6,(j-b8)*b9+k-b7,b9,d,g,f,r)))A.lA(b5.gq(),k-b7,j-b8,b9,d.gq(),0,0,g,g,f,r,255)}}}return}c=q===3||q===4
b=b2.am(b3)
if(b==null)return
a=A.a4(A.cT(b,c4,c6,c8),c0,c2,-1)
a0=A.a4(A.cU(b,c5,c7,c9),c1,c3,-1)
a1=A.a3(A.cR(b,c4,c6,c8),c0,c2,1)
a2=A.a3(A.cS(b,c5,c7,c9),c1,c3,1)
if(a>=a1||a0>=a2)return
a3=s.am(b3)
if(a3!=null){a4=A.a4(A.cT(a3,c4,c6,c8),a,a1,-1)
a5=A.a4(A.cU(a3,c5,c7,c9),a0,a2,-1)
a6=A.a3(A.cR(a3,c4,c6,c8),a,a1,1)
a7=A.a3(A.cS(a3,c5,c7,c9),a0,a2,1)}else{a7=c1
a6=c0
a5=a7
a4=a6}a8=a4<a6&&a5<a7
if(!p&&!a8)return
if(p&&!a8&&r===0&&d0==null){A.ch(b2,b3,b4,b5,b7,b8,b9,a,a0,a1,a2,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,0,!0,!1,!1,!1,!0)
return}k=p?a:a4
j=p?a0:a5
i=p?a1:a6
h=p?a2:a7
g=i-k
f=h-j
a9=g*f
q=d2*3
d=d1.aA(q,a9)
if(d4)A.bW(d,a9)
else A.bI(d.gq(),a9)
n=d2+1
A.ch(b2,b3,b4,d,k,j,g,k,j,i,h,c4,c5,c6,c7,c8,c9,b1,d1,n,d3,d4,0,!0,!0,!1,!1,!0)
b0=d1.aA(q+1,a9)
if(d4)A.bW(b0,a9)
else A.bI(b0.gq(),a9)
if(a8)A.ch(s,b3,o,b0,k,j,g,a4,a5,a6,a7,c4,c5,c6,c7,c8,c9,b1,d1,n,d3,d4,0,!0,!0,!c,!1,!0)
if(d0!=null){A.p8(b5.gq(),b7,b8,b9,d.gq(),b0.gq(),g,f,k,j,p,c,r,d0)
return}if(r===0&&d4&&A.qo(b5,b7,b8,b9,d,b0,g,f,k,j,p,c)){++d1.z
return}A.p7(b5.gq(),b7,b8,b9,d.gq(),b0.gq(),g,f,k,j,p,c,r)},
p8(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=c0+b8,a9=c1+b9,b0=c5.a.gq(),b1=c5.b*2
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
a6=a3===255?a0:A.L(a0,a3)
if(j)a6=A.ap(a6,e)
if(a6===0)continue
a7=c+b
if(r){if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.t(a6,b2[a7])}else{if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.b9(a6,b2[a7],c4)}b2.$flags&2&&A.c(b2)
if(!(a7>=0&&a7<s))return A.a(b2,a7)
b2[a7]=a}}},
p7(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
if(a7<=0||a8<=0)return
s=a9-a2
r=a7*a8
if((b0-a3)*a4+s<0||(b0+a8-1-a3)*a4+s+a7>a1.length||r>a5.length||r>a6.length)return
q=!b2
if(q&&b3===0){if(!b1){A.p5(a1,a3,a4,s,a5,a6,a7,a8,b0)
return}A.p6(a1,a3,a4,s,a5,a6,a7,a8,b0)
return}for(p=a1.length,o=b3===0,n=a6.length,m=a5.length,l=0;l<a8;++l){k=l*a7
j=(b0+l-a3)*a4+s
for(i=0;i<a7;++i){h=k+i
if(!(h>=0&&h<m))return A.a(a5,h)
g=a5[h]
if(g===0)continue
if(!(h<n))return A.a(a6,h)
f=a6[h]
if(q){e=f>>>24
d=b1?255-e:e}else{c=19595*(f>>>16&255)+38470*(f>>>8&255)+7471*(f&255)+32768>>>16
b=c>255?255:c
d=b1?255-b:b}if(d===0)continue
a=d===255?g:A.L(g,d)
a0=j+i
if(o){if(!(a0>=0&&a0<p))return A.a(a1,a0)
h=A.t(a,a1[a0])}else{if(!(a0>=0&&a0<p))return A.a(a1,a0)
h=A.b9(a,a1[a0],b3)}a1.$flags&2&&A.c(a1)
if(!(a0>=0&&a0<p))return A.a(a1,a0)
a1[a0]=h}}},
p5(b0,b1,b2,b3,b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=b6-3
for(s=b4.length,r=b5.length,q=b0.length,p=0;p<b7;++p){o=p*b6
n=(b8+p-b1)*b2+b3
for(m=0;m<a9;){l=o+m
if(!(l>=0&&l<s))return A.a(b4,l)
k=b4[l]
j=l+1
if(!(j<s))return A.a(b4,j)
i=b4[j]
h=l+2
if(!(h<s))return A.a(b4,h)
g=b4[h]
f=l+3
if(!(f<s))return A.a(b4,f)
e=b4[f]
if((k|i|g|e)>>>0===0){m+=4
continue}if(!(l<r))return A.a(b5,l)
d=b5[l]
if(!(j<r))return A.a(b5,j)
c=b5[j]
if(!(h<r))return A.a(b5,h)
b=b5[h]
if(!(f<r))return A.a(b5,f)
a=b5[f]
if(((d|c|b|a)&4278190080)>>>0===0){m+=4
continue}a0=n+m
if((d&c&b&a)>>>0>=4278190080){if((k&i&g&e)>>>0>=4278190080){b0.$flags&2&&A.c(b0)
if(!(a0>=0&&a0<q))return A.a(b0,a0)
b0[a0]=k
j=a0+1
if(!(j<q))return A.a(b0,j)
b0[j]=i
i=a0+2
if(!(i<q))return A.a(b0,i)
b0[i]=g
g=a0+3
if(!(g<q))return A.a(b0,g)
b0[g]=e}else{if(k!==0){if(!(a0>=0&&a0<q))return A.a(b0,a0)
j=A.t(k,b0[a0])
b0.$flags&2&&A.c(b0)
b0[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
i=A.t(i,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
g=A.t(g,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
e=A.t(e,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=e}}m+=4
continue}a1=d>>>24
if(k!==0&&a1!==0){a2=a1===255?k:A.L(k,a1)
if(!(a0>=0&&a0<q))return A.a(b0,a0)
j=A.t(a2,b0[a0])
b0.$flags&2&&A.c(b0)
b0[a0]=j}a3=c>>>24
if(i!==0&&a3!==0){a2=a3===255?i:A.L(i,a3)
j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.t(a2,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=h}a4=b>>>24
if(g!==0&&a4!==0){a2=a4===255?g:A.L(g,a4)
j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.t(a2,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=h}a5=a>>>24
if(e!==0&&a5!==0){a2=a5===255?e:A.L(e,a5)
j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.t(a2,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=h}m+=4}while(m<b6){j=o+m
if(!(j>=0&&j<s))return A.a(b4,j)
a6=b4[j]
if(a6!==0){if(!(j<r))return A.a(b5,j)
a7=b5[j]>>>24
if(a7!==0){a2=a7===255?a6:A.L(a6,a7)
a8=n+m
if(!(a8>=0&&a8<q))return A.a(b0,a8)
j=A.t(a2,b0[a8])
b0.$flags&2&&A.c(b0)
b0[a8]=j}}++m}}},
p6(b0,b1,b2,b3,b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=b6-3
for(s=b4.length,r=b5.length,q=b0.length,p=0;p<b7;++p){o=p*b6
n=(b8+p-b1)*b2+b3
for(m=0;m<a9;){l=o+m
if(!(l>=0&&l<s))return A.a(b4,l)
k=b4[l]
j=l+1
if(!(j<s))return A.a(b4,j)
i=b4[j]
h=l+2
if(!(h<s))return A.a(b4,h)
g=b4[h]
f=l+3
if(!(f<s))return A.a(b4,f)
e=b4[f]
if((k|i|g|e)>>>0===0){m+=4
continue}if(!(l<r))return A.a(b5,l)
d=b5[l]
if(!(j<r))return A.a(b5,j)
c=b5[j]
if(!(h<r))return A.a(b5,h)
b=b5[h]
if(!(f<r))return A.a(b5,f)
a=b5[f]
if((d&c&b&a)>>>0>=4278190080){m+=4
continue}a0=n+m
if(((d|c|b|a)&4278190080)>>>0===0){if((k&i&g&e)>>>0>=4278190080){b0.$flags&2&&A.c(b0)
if(!(a0>=0&&a0<q))return A.a(b0,a0)
b0[a0]=k
j=a0+1
if(!(j<q))return A.a(b0,j)
b0[j]=i
i=a0+2
if(!(i<q))return A.a(b0,i)
b0[i]=g
g=a0+3
if(!(g<q))return A.a(b0,g)
b0[g]=e}else{if(k!==0){if(!(a0>=0&&a0<q))return A.a(b0,a0)
j=A.t(k,b0[a0])
b0.$flags&2&&A.c(b0)
b0[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
i=A.t(i,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
g=A.t(g,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
e=A.t(e,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=e}}m+=4
continue}a1=255-(d>>>24)
if(k!==0&&a1!==0){a2=a1===255?k:A.L(k,a1)
if(!(a0>=0&&a0<q))return A.a(b0,a0)
j=A.t(a2,b0[a0])
b0.$flags&2&&A.c(b0)
b0[a0]=j}a3=255-(c>>>24)
if(i!==0&&a3!==0){a2=a3===255?i:A.L(i,a3)
j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.t(a2,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=h}a4=255-(b>>>24)
if(g!==0&&a4!==0){a2=a4===255?g:A.L(g,a4)
j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.t(a2,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=h}a5=255-(a>>>24)
if(e!==0&&a5!==0){a2=a5===255?e:A.L(e,a5)
j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.t(a2,b0[j])
b0.$flags&2&&A.c(b0)
b0[j]=h}m+=4}while(m<b6){j=o+m
if(!(j>=0&&j<s))return A.a(b4,j)
a6=b4[j]
if(a6!==0){if(!(j<r))return A.a(b5,j)
a7=255-(b5[j]>>>24)
if(a7!==0){a2=a7===255?a6:A.L(a6,a7)
a8=n+m
if(!(a8>=0&&a8<q))return A.a(b0,a8)
j=A.t(a2,b0[a8])
b0.$flags&2&&A.c(b0)
b0[a8]=j}}++m}}},
cT(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
cR(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
cU(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
cS(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
jl(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
jm(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
jj(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
jk(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
a4(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.aE(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
a3(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.bI(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
bb(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k
if(a.gag()){i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g
i[5]=h
return}if(a.gbg()){a.cg(b)
s=a.z
r=a.Q
i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g+c*s+e*r
i[5]=h+d*s+f*r
return}q=a.d1(b)
p=q[0]
o=q[1]
n=q[4]
m=q[5]
l=q[12]
k=q[13]
i.$flags&2&&A.c(i)
i[0]=c*p+e*o
i[1]=d*p+f*o
i[2]=c*n+e*m
i[3]=d*n+f*m
i[4]=c*l+e*k+g
i[5]=d*l+f*k+h},
m3(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h=a.cx,g=h*6,f=a3.b
if(!(h<f.length))return A.a(f,h)
if(f[h]===a3.c)return g
s=a3.a
r=a.db
if(r==null){q=a2
p=a1
o=a0
n=e
m=d
l=c}else{k=A.m3(r,b,c,d,e,a0,a1,a2,a3,a4)
f=s.length
if(!(k<f))return A.a(s,k)
l=s[k]
j=k+1
if(!(j<f))return A.a(s,j)
m=s[j]
j=k+2
if(!(j<f))return A.a(s,j)
n=s[j]
j=k+3
if(!(j<f))return A.a(s,j)
o=s[j]
j=k+4
if(!(j<f))return A.a(s,j)
p=s[j]
j=k+5
if(!(j<f))return A.a(s,j)
q=s[j]}A.bb(a.a,b,l,m,n,o,p,q,a4)
f=a4[0]
s.$flags&2&&A.c(s)
j=s.length
if(!(g<j))return A.a(s,g)
s[g]=f
f=g+1
i=a4[1]
if(!(f<j))return A.a(s,f)
s[f]=i
i=g+2
f=a4[2]
if(!(i<j))return A.a(s,i)
s[i]=f
f=g+3
i=a4[3]
if(!(f<j))return A.a(s,f)
s[f]=i
i=g+4
f=a4[4]
if(!(i<j))return A.a(s,i)
s[i]=f
f=g+5
i=a4[5]
if(!(f<j))return A.a(s,f)
s[f]=i
i=a3.b
f=a3.c
i.$flags&2&&A.c(i)
if(!(h<i.length))return A.a(i,h)
i[h]=f
return g},
ch(m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9=null
if(!m0.c_(m1))return
g=o1?m3:l9
f=o6?255:m0.eI(m1,m2)
e=o3?m0.bk(m1):255
if(f===0||e===0)return
if(!o6)d=o5&&f===255&&e===255
else d=!0
c=d?l9:m0.as
if(c!=null){b=m0.am(m1)
if(b==null)return
d=m7-65537
a=m9+65537
a0=A.a4(A.cT(b,n1,n3,n5),d,a,-1)
a1=m8-65537
a2=n0+65537
a3=A.a4(A.cU(b,n2,n4,n6),a1,a2,-1)
a4=A.a3(A.cR(b,n1,n3,n5),d,a,1)
a5=A.a3(A.cS(b,n2,n4,n6),a1,a2,1)
a6=Math.max(a0,m7)
a7=Math.max(a3,m8)
a8=Math.min(a4,m9)
a9=Math.min(a5,n0)
if(a6>=a8||a7>=a9)return
d=c.a
a=c.b
b0=n1*d+n3*a
b1=n2*d+n4*a
b2=isFinite(b0)?B.c.E(b0,-65537,65537):0
b3=isFinite(b1)?B.c.E(b1,-65537,65537):0
b4=B.c.N(b2*256)
b5=B.c.N(b3*256)
d=-b4
b6=B.b.aQ(B.b.J(d,8),32)
a=-b5
b7=B.b.aQ(B.b.J(a,8),32)
b8=d&255
b9=a&255
c0=Math.min(a6,a6+b6)
c1=Math.min(a7,a7+b7)
d=b8===0?0:1
c2=Math.max(a8,a8+b6+d)
d=b9===0?0:1
c3=Math.max(a9,a9+b7+d)
c4=Math.min(a6,Math.max(a0,c0))
c5=Math.min(a7,Math.max(a3,c1))
c6=Math.max(a8,Math.min(a4,c2))
c7=Math.max(a9,Math.min(a5,c3))
if(c6-c4>65535){c4=Math.max(c4,a8-65535)
c6=Math.min(c6,c4+65535)}if(c7-c5>65535){c5=Math.max(c5,a9-65535)
c7=Math.min(c7,c5+65535)}if(c4>=0&&c6>65535)c6=65535
if(c5>=0&&c7>65535)c7=65535
if((c6-c4)*(c7-c5)>16777216){c7=a9
c6=a8
c5=a7
c4=a6}s=c4<0?-c4:0
r=c5<0?-c5:0
d=s
if(typeof d!=="number")return A.r(d)
q=c4+d
d=r
if(typeof d!=="number")return A.r(d)
p=c5+d
d=s
if(typeof d!=="number")return A.r(d)
o=c6+d
d=r
if(typeof d!=="number")return A.r(d)
n=c7+d
m=o4&&n7==null&&J.k(s,0)&&J.k(r,0)&&c4===a6&&c5===a7&&c6===a8&&c7===a9
d=o
a=q
if(typeof d!=="number")return d.aS()
if(typeof a!=="number")return A.r(a)
c8=d-a
a=n
d=p
if(typeof a!=="number")return a.aS()
if(typeof d!=="number")return A.r(d)
c9=a-d
l=m?m3:n8.aA(n9*3+2,c8*c9)
k=m?m4:q
j=m?m5:p
d0=m?m4:c4
d1=m?m5:c5
i=m?m6:c8
if(!m){d=c8*c9
if(n8.b)A.bW(l,d)
else A.bI(l.gq(),d)}h=n8.af
n8.af=null
try{d=s
if(typeof d!=="number")return A.r(d)
a=r
if(typeof a!=="number")return A.r(a)
a1=m?n9:n9+1
a2=m?o1:n8.b
A.ch(m0,m1,255,l,k,j,i,q,p,o,n,n1,n2,n3,n4,n5+d,n6+a,l9,n8,a1,o0,a2,0,!1,!1,!1,!0,!0)}finally{n8.sbn(h)}d2=A.aL(f*e)
if(!o5)d3=b4===0&&b5===0
else d3=!0
d=!1
if(!d3)if(n7==null)if(o2===0)if(g!=null)if(J.k(i,c8))if(d0===c4)if(d1===c5)d=(!m||d2===255)&&A.qq(g,(a7-m5)*m6+a6-m4,m6,l,c8,c9,a6-c4,a7-c5,a8-a6,a9-a7,b6,b7,b8,b9,(255-c.b_(16)<<16|255-c.b_(8)<<8|255-c.b_(0))>>>0,d2)
if(d)return
A.p4(c,d2,o2,l.gq(),d0,d1,i,new A.bv([c4,c5,c6,c7]),m3.gq(),m4,m5,m6,new A.bv([a6,a7,a8,a9]),b6,b7,b8,b9,m,d3,n7)
return}d4=o7?m0.at:l9
if(d4==null)d5=l9
else{d6=d4.a.p(m1)
d=d4.b.p(m1)
if(0>=d.length)return A.a(d,0)
d=A.cg(d[0])
a=d6.length
if(0>=a)return A.a(d6,0)
a1=A.cg(d6[0])
if(1>=a)return A.a(d6,1)
a2=A.cg(d6[1])
if(2>=a)return A.a(d6,2)
d5=(d<<24|a1<<16|a2<<8|A.cg(d6[2]))>>>0}d7=o5&&d5!=null&&d5>>>24===255?l9:d5
if(e!==255||d7!=null){d=d7==null
d2=d?e:A.aL((d7>>>24)*e)
if(d2===0)return
b=m0.am(m1)
if(b==null)return
a6=A.a4(A.cT(b,n1,n3,n5),m7,m9,-1)
a7=A.a4(A.cU(b,n2,n4,n6),m8,n0,-1)
a8=A.a3(A.cR(b,n1,n3,n5),m7,m9,1)
a9=A.a3(A.cS(b,n2,n4,n6),m8,n0,1)
c8=a8-a6
c9=a9-a7
if(c8<=0||c9<=0)return
a=c8*c9
l=n8.aA(n9*3+2,a)
if(o1)A.bW(l,a)
else A.bI(l.gq(),a)
A.ch(m0,m1,m2,l,a6,a7,c8,a6,a7,a8,a9,n1,n2,n3,n4,n5,n6,n7,n8,n9+1,o0,o1,0,!1,!1,o5,!1,!1)
d8=l.gq()
d9=m3.gq()
e0=(a7-m5)*m6+a6-m4
for(a=d9.length,a1=o2===0,a2=d8.length,e1=d9.$flags|0,e2=0;e2<c9;++e2,e0+=m6)for(e3=e2*c8,e4=0;e4<c8;++e4){e5=e3+e4
if(!(e5>=0&&e5<a2))return A.a(d8,e5)
e6=d8[e5]
if(e6===0)continue
if(d)e7=A.L(e6,d2)
else{e8=(e6>>>24)*d2+128
e7=A.L((d7&16777215|4278190080)>>>0,B.b.J(e8+B.b.J(e8,8),8))}e9=e0+e4
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.t(e7,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.b9(e7,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<a))return A.a(d9,e9)
d9[e9]=e5}return}if(m0.gcW()){f0=m0.db
f1=n8.e3(n9)
if(f0==null)A.bb(m0.a,m1,n1,n2,n3,n4,n5,n6,f1)
else{f2=n8.af
if(f2!=null){f3=A.m3(f0,m1,n1,n2,n3,n4,n5,n6,f2,f1)
f4=f2.a
d=f4.length
if(!(f3<d))return A.a(f4,f3)
a=f4[f3]
a1=f3+1
if(!(a1<d))return A.a(f4,a1)
a1=f4[a1]
a2=f3+2
if(!(a2<d))return A.a(f4,a2)
a2=f4[a2]
e1=f3+3
if(!(e1<d))return A.a(f4,e1)
e1=f4[e1]
e3=f3+4
if(!(e3<d))return A.a(f4,e3)
e3=f4[e3]
e5=f3+5
if(!(e5<d))return A.a(f4,e5)
A.bb(m0.a,m1,a,a1,a2,e1,e3,f4[e5],f1)}else{for(e6=f0,f5=1;e6!=null;e6=e6.db)++f5
f6=n8.ry
while(f6.length<f5)B.a.j(f6,l9)
f7=f5-1
for(e6=m0;e6!=null;e6=e6.db,f7=f8){f8=f7-1
B.a.m(f6,f7,e6)}for(f9=n6,g0=n5,g1=n4,g2=n3,g3=n2,g4=n1,e9=0;e9<f5;++e9){if(!(e9<f6.length))return A.a(f6,e9)
A.bb(f6[e9].a,m1,g4,g3,g2,g1,g0,f9,f1)
B.a.m(f6,e9,l9)
g4=f1[0]
g3=f1[1]
g2=f1[2]
g1=f1[3]
g0=f1[4]
f9=f1[5]}}}g4=f1[0]
g3=f1[1]
g2=f1[2]
g1=f1[3]
g0=f1[4]
f9=f1[5]}else{f9=n6
g0=n5
g1=n4
g2=n3
g3=n2
g4=n1}g5=o0&&m0.gbd()
g6=m0.z
d=g6!=null
if(d&&m0.gcV()){g7=g5&&m0.gi7()
g8=g7?n8.dZ(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0):l9
if(g8==null){g9=n8.fb(n9)
g9.k(0)
A.pK(g6,m1,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9,n8,n9)
if(g7)n8.cs(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9)}else g9=g8
if(g9.b===0)return
if(n7!=null){h0=n8.f8(n9)
A.fV(g9,n7,h0)
if(h0.b===0)return
h1=h0}else h1=g9
h2=Math.max(m7,h1.c)
h3=Math.max(m8,h1.d)
h4=Math.min(m9,h1.e)
h5=Math.min(n0,h1.f)
if(h2>=h4||h3>=h5)return}else{h5=n0
h4=m9
h3=m8
h2=m7
h1=n7}h6=m0.b
h7=m0.f
a=h6==null
h8=!1
if(a)if(h7!=null){a1=!(Math.abs(g3)<1e-9&&Math.abs(g2)<1e-9)
h8=a1}h9=!h8&&h1!=null&&d&&m0.gcV()&&m0.fS(m1)
if(h9){c8=h4-h2
d=c8*(h5-h3)
i0=n8.aA(n9*3+2,d)
if(o1)A.bW(i0,d)
else A.bI(i0.gq(),d)
i1=l9
i2=c8
j=h3
k=h2
i3=0}else{i1=h1
i3=o2
i2=m6
j=m5
k=m4
i0=m3}if(!a)A.mk(h6,m1,f,i0,k,j,i2,h2,h3,h4,h5,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1,i3)
if(h7!=null){i4=m0.ep(m1)
d=h7.b
d===$&&A.Z()
a=h7.c
a===$&&A.Z()
i5=h7.gcX()
if(Math.abs(g3)<1e-9&&Math.abs(g2)<1e-9){i6=i5?h7.am(i4):h7.gel()
if(i6!=null){i7=i5?1:0
d=-i7
i8=A.a4(A.cT(i6,g4,g2,g0),h2,h4,d)
i9=A.a3(A.cR(i6,g4,g2,g0),h2,h4,i7)
j0=A.a4(A.cU(i6,g3,g1,f9),h3,h5,d)
j1=A.a3(A.cS(i6,g3,g1,f9),h3,h5,i7)
if(i8<i9&&j0<j1)if(!i5)A.j6(h7,i4,f,i0,k,j,i2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1)
else{j2=i9-i8
j3=j1-j0
j4=h9?n9+1:n9
d=j2*j3
j5=n8.aA(j4*3+2,d)
if(o1)A.bW(j5,d)
else A.bI(j5.gq(),d)
A.j6(h7,i4,255,j5,i8,j0,j2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
if(i1!=null){j6=j5.gq()
d9=i0.gq()
j7=i1.b*2
j8=i1.a.gq()
for(d=d9.length,a=i3===0,a1=f!==255,a2=j6.length,e1=j8.length,e3=d9.$flags|0,f7=0;f7<j7;f7+=2){if(!(f7<e1))return A.a(j8,f7)
j9=j8[f7]
e5=f7+1
if(!(e5<e1))return A.a(j8,e5)
k0=j8[e5]
e2=j9>>>16
if(e2<j0||e2>=j1)continue
e4=j9&65535
k1=e4<i8?i8:e4
k2=e4+(k0>>>8)
if(k2>i9)k2=i9
if(k1>=k2)continue
k3=(k0&255)+1
k4=(e2-j0)*j2-i8
k5=(e2-j)*i2-k
for(e5=k3===256,k6=k1;k6<k2;++k6){k7=k4+k6
if(!(k7>=0&&k7<a2))return A.a(j6,k7)
e6=j6[k7]
if(e6===0)continue
k8=e5?e6:A.ap(e6,k3)
if(a1)k8=A.L(k8,f)
if(k8===0)continue
e9=k5+k6
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.t(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.b9(k8,d9[e9],i3)}e3&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=k7}}}else if(!o1||!A.qm(i0,(j0-j)*i2+(i8-k),i2,j5,j2,j3,i3,f))A.lA(i0.gq(),i8-k,j0-j,i2,j5.gq(),0,0,j2,j2,j3,i3,f)}}}else{i6=h7.am(i4)
if(i6!=null){k9=A.a4(A.cT(i6,g4,g2,g0),h2,h4,-1)
l0=A.a4(A.cU(i6,g3,g1,f9),h3,h5,-1)
l1=A.a3(A.cR(i6,g4,g2,g0),h2,h4,1)
l2=A.a3(A.cS(i6,g3,g1,f9),h3,h5,1)
if(k9<l1&&l0<l2){j2=l1-k9
j4=h9?n9+1:n9
a1=j2*(l2-l0)
j5=n8.aA(j4*3+2,a1)
if(o1)A.bW(j5,a1)
else A.bI(j5.gq(),a1)
l3=i5?255:f
l4=i5?f:255
A.j6(h7,i4,l3,j5,k9,l0,j2,k9,l0,l1,l2,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
a1=n8.id
a1.k(0)
a1.a5(!0)
a1.t(g0,f9)
a2=g4*d
d=g3*d
a1.t(a2+g0,d+f9)
e1=g2*a
a=g1*a
a1.t(a2+e1+g0,d+a+f9)
a1.t(e1+g0,a+f9)
a1.a3()
n8.aV(a1,!1,n8.gc9(),k9,l0,l1,l2)
l5=n8.gc9()
if(i1!=null){A.fV(n8.gc9(),i1,n8.gby())
l5=n8.gby()}j7=l5.b*2
j8=l5.a.gq()
j6=j5.gq()
d9=i0.gq()
for(d=j6.length,a=d9.length,a1=i3===0,a2=l4!==255,e1=j8.length,e3=d9.$flags|0,f7=0;f7<j7;f7+=2){if(!(f7<e1))return A.a(j8,f7)
j9=j8[f7]
e5=f7+1
if(!(e5<e1))return A.a(j8,e5)
k0=j8[e5]
e2=j9>>>16
e4=j9&65535
l6=k0>>>8
k3=(k0&255)+1
k4=(e2-l0)*j2+(e4-k9)
k5=(e2-j)*i2+(e4-k)
for(e5=k3===256,l7=0;l7<l6;++l7){k7=k4+l7
if(!(k7>=0&&k7<d))return A.a(j6,k7)
e6=j6[k7]
if(e6!==0){k8=e5?e6:A.ap(e6,k3)
if(a2)k8=A.L(k8,l4)
if(k8===0)continue
e9=k5+l7
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.t(k8,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.b9(k8,d9[e9],i3)}e3&2&&A.c(d9)
if(!(e9>=0&&e9<a))return A.a(d9,e9)
d9[e9]=k7}}}}}}}if(h9){j8=h1.a.gq()
j7=h1.b*2
l8=i0.gq()
d9=m3.gq()
for(d=d9.length,a=o2===0,a1=l8.length,a2=j8.length,e1=d9.$flags|0,f7=0;f7<j7;f7+=2){if(!(f7<a2))return A.a(j8,f7)
j9=j8[f7]
e3=f7+1
if(!(e3<a2))return A.a(j8,e3)
k0=j8[e3]
e2=j9>>>16
e4=j9&65535
l6=k0>>>8
k3=(k0&255)+1
k4=(e2-j)*i2+(e4-k)
k5=(e2-m5)*m6+(e4-m4)
for(e3=k3===256,l7=0;l7<l6;++l7){e5=k4+l7
if(!(e5>=0&&e5<a1))return A.a(l8,e5)
e6=l8[e5]
if(e6===0)continue
k8=e3?e6:A.ap(e6,k3)
e9=k5+l7
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.t(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.b9(k8,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=e5}}}},
p4(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6={}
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
l=new A.iV(b6,d5,d0,c0,d2,d3,A.qv(),255-b7.b_(16),255-b7.b_(8),255-b7.b_(0))
if(d6!=null){k=d6.a.gq()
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
if(h)b2=A.L(b2,b8)
if(b)b2=A.ap(b2,a3)
if(b2===0)continue
b3=a9+b0
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.t(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.b9(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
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
if(d4){c5.$flags&2&&A.c(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=b2}else{if(h)b2=A.L(b2,b8)
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.t(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.b9(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=f}}}if(d4&&h)for(c=o;c<m;++c){b4=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){i=b4+b0
if(!(i>=0&&i<s))return A.a(c5,i)
h=A.L(c5[i],b8)
c5.$flags&2&&A.c(c5)
c5[i]=h}}},
pK(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b1.fa(b2),e=Math.max(Math.sqrt(a0*a0+a1*a1),Math.sqrt(a2*a2+a3*a3)),d=e<=0.000001?0.25:B.c.E(0.25/e,0.005,1.5),c=new A.j5(b1.f9(b2),f,b,d*d,a0,a1,a2,a3,a4,a5,b1,a6,a7,a8,a9,d)
if(a.length===1&&B.a.gab(a).gbJ())c.$2(B.a.gab(a),b0)
else{s=b1.ar(0)
r=b1.ar(1)
q=b1.ar(2)
for(p=a.length,o=a8-a6,n=!1,m=0;m<a.length;a.length===p||(0,A.T)(a),++m){l=a[m]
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
j=l.c.p(b)
if(0>=j.length)return A.a(j,0)
i=B.b.E(B.c.N(A.m1(j[0])*2.56),0,256)
if(i!==256)s.eX(i)
j=l.d
if(!j)h=!n&&k===3
else h=!0
if(h){if(q.b===0)for(g=a7;g<a9;++g)q.aZ(g,a6,o,256)
if(j){s.aT(r)
A.dt(q,r,s,3)}}j=!n
if(j&&k!==3)b0.aT(s)
else if(j)A.dt(q,s,b0,k)
else{b0.aT(r)
A.dt(r,s,b0,k)}n=!0}}},
pd(a,b,c,d,e){var s,r,q,p
for(s=a.r,r=a.e,q=r.$flags|0,p=0;p<s;++p){q&2&&A.c(r)
if(!(p<r.length))return A.a(r,p)
r[p]=1}A.m5(a,Math.abs(b),2,2,4,c,d,e)},
mk(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.c
if(f.gb1())s=c
else{r=f.e.p(b)
if(0>=r.length)return A.a(r,0)
s=B.b.E(B.c.N(c*A.az(r[0])/100),0,255)}if(s===0)return
if(!f.gag()){q=b3.e3(b4)
A.bb(f,b,a6,a7,a8,a9,b0,b1,q)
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
p=a6}j=b5&&f.gau()
i=a.gb2()
for(h=i.length-1,r=b4+1;h>=0;--h){if(!(h<i.length))return A.a(i,h)
g=i[h]
if(g instanceof A.W)A.mk(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,r,j,b6,b7)
else if(g instanceof A.ay)A.mm(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,j,b6,b7)}},
mm(c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=c9.c.p(d0)
if(0>=c8.length)return A.a(c8,0)
s=B.b.E(B.c.N(d1*A.az(c8[0])/100),0,255)
if(s===0)return
r=e8&&c9.geH()
c9.geH()
if(r)q=e7.dZ(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9)
else q=null
if(q==null){c8=!c9.e
if(c8){p=c9.at
if(p===$){o=B.a.ao(c9.a,A.kN())
c9.at!==$&&A.J()
c9.at=o
p=o}n=p}else n=!1
if(n){m=e7.bc
if(!c9.c0(d0,m,e7.bQ))return
l=A.a4(A.jl(m,e0,e2,e4),d6,d8,-2)
k=A.a4(A.jm(m,e1,e3,e5),d7,d9,-2)
j=A.a3(A.jj(m,e0,e2,e4),d6,d8,2)
i=A.a3(A.jk(m,e1,e3,e5),d7,d9,2)
if(l>=j||k>=i)return
q=e7.gaX()
c8=c9.a
A.kA(c8,0,c8.length,d0,new A.bP([e0,e1,e2,e3,e4,e5]),new A.bv([l,k,j,i]),c9.f,q,e7,0)}else{h=e6==null&&c9.y==null&&f0===0
if(h&&e9&&!r){g=c9.gdj()
if(g!=null){m=e7.bc
if(!c9.c0(d0,m,e7.bQ))return
f=A.a4(A.jl(m,e0,e2,e4),d6,d8,-2)
e=A.a4(A.jm(m,e1,e3,e5),d7,d9,-2)
d=A.a3(A.jj(m,e0,e2,e4),d6,d8,2)
c=A.a3(A.jk(m,e1,e3,e5),d7,d9,2)
if(f>=d||e>=c)return
b=e7.cv(g,d0)
if(b.r===0)return
if(e7.hb(b,e0,e1,e2,e3,e4,e5,c9.f,f,e,d,c,d2,d3,d4,d5,A.fc(c9,d0,s)))return}}p=c9.ch
if(p===$){o=c9.hi()
c9.ch!==$&&A.J()
c9.ch=o
p=o}n=!1
if(p!=null)if(h)if(e9)n=!r
if(n){n=p.e
a=n.p(d0)
a0=a.length/6|0
if(a0>=1&&a0<=128&&c9.c0(d0,e7.bc,e7.bQ)){m=e7.bc
f=A.a4(A.jl(m,e0,e2,e4),d6,d8,-2)
e=A.a4(A.jm(m,e1,e3,e5),d7,d9,-2)
d=A.a3(A.jj(m,e0,e2,e4),d6,d8,2)
c=A.a3(A.jk(m,e1,e3,e5),d7,d9,2)
if(f>=d||e>=c)return
a1=p.f
a2=p.r
if(a2.length!==0){a3=n.b.a
if(d0<=B.h.ga4(a3))a1=B.a.ga4(a2).a
else if(d0>=B.h.gak(a3))a1=B.a.gak(a2).a
else{n=n.r
if(!(n<a2.length))return A.a(a2,n)
a4=a2[n]
a5=a4.b
a1=a4.a&&a5}}if(e7.fn(a,a0,a1,e0,e1,e2,e3,e4,e5,0.0625,c9.f,f,e,d,c,d2,d3,d4,d5,A.fc(c9,d0,s)))return}}if(!A.pJ(c9,d0,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e7))return
f=e7.bR
e=e7.bS
d=e7.bT
c=e7.bU
a6=c8&&c9.f
if(h&&e9){a7=A.fc(c9,d0,s)
c8=r?e7.gaX():null
if(e7.ha(e7.k2,a6,c8,f,e,d,c,d2,d3,d4,d5,a7)){if(r&&e7.gaX().b>0)e7.cs(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,e7.gaX())
return}}else if(h&&!e9&&!r){a7=A.fc(c9,d0,s)
c8=d2.gq()
n=e7.fr
if(n==null)n=e7.fr=A.lb(256)
if(n.it(e7.k2,a6,f,e,d,c,c8,d3,d4,d5,a7))return}e7.aV(e7.k2,a6,e7.gaX(),f,e,d,c)
q=e7.gaX()}if(r&&q.b>0)e7.cs(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,q)}if(e6!=null){A.fV(q,e6,e7.gby())
q=e7.gby()}if(q.b===0)return
a8=e9?d2:null
a9=c9.y
if(a9==null){a7=A.fc(c9,d0,s)
if(f0===0)A.lB(d2.gq(),d3,d4,d5,q,a7,a8)
else A.ob(d2.gq(),d3,d4,d5,q,a7,f0,a8)}else{b0=e0*e3-e1*e2
if(Math.abs(b0)<=1e-12)return
b1=1/b0
b2=e3*b1
b3=-e1*b1
b4=-e2*b1
b5=e0*b1
b6=(e2*e5-e3*e4)*b1
b7=(e1*e4-e0*e5)*b1
b8=A.pb(a9,d0,e7)
b9=a9.d.p(d0)
c0=a9.e.p(d0)
if(a9.geF()){c8=c0.length
if(0>=c8)return A.a(c0,0)
n=c0[0]
a2=b9.length
if(0>=a2)return A.a(b9,0)
c1=n-b9[0]
if(1>=c8)return A.a(c0,1)
c8=c0[1]
if(1>=a2)return A.a(b9,1)
c2=c8-b9[1]
c3=a9.i4(d0,c1,c2)
if(c3!=null){A.pe(d2.gq(),d3,d4,d5,q,b8.gq(),s,f0,new A.bP([b2,b3,b4,b5,b6,b7]),b9[0],b9[1],Math.max(0.001,Math.sqrt(c1*c1+c2*c2)),c3)
return}}c8=!1
if(a8!=null){n=$.l
if(n!=null){c8=q.a
n=q.b
a2=a9.w
c4=b9.length
if(0>=c4)return A.a(b9,0)
c5=b9[0]
if(1>=c4)return A.a(b9,1)
c4=b9[1]
c6=c0.length
if(0>=c6)return A.a(c0,0)
c7=c0[0]
if(1>=c6)return A.a(c0,1)
c7=A.qp(a8,d3,d4,d5,c8,n,b8,s,f0,a2,b2,b3,b4,b5,b6,b7,c5,c4,c7,c0[1])
c8=c7}}if(c8)return
c8=b9.length
n=c0.length
if(a9.w){a2=d2.gq()
c4=b8.gq()
if(0>=c8)return A.a(b9,0)
c5=b9[0]
if(1>=c8)return A.a(b9,1)
c8=b9[1]
if(0>=n)return A.a(c0,0)
c6=c0[0]
if(1>=n)return A.a(c0,1)
A.od(a2,d3,d4,d5,q,c4,s,b2,b3,b4,b5,b6,b7,c5,c8,c6,c0[1])}else{a2=d2.gq()
c4=b8.gq()
if(0>=c8)return A.a(b9,0)
c5=b9[0]
if(1>=c8)return A.a(b9,1)
c8=b9[1]
if(0>=n)return A.a(c0,0)
c6=c0[0]
if(1>=n)return A.a(c0,1)
A.oc(a2,d3,d4,d5,q,c4,s,b2,b3,b4,b5,b6,b7,c5,c8,c6,c0[1])}}},
pe(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=c4.a,a7=a6[0],a8=a6[1],a9=a6[2],b0=a6[3],b1=a6[4],b2=a6[5],b3=c8.a,b4=c8.b,b5=1-b3*b3-b4*b4
if(!(b5>1e-12)||!(c7>0)||!isFinite(c7))return
s=a7/c7
r=a8/c7
q=c0.a.gq()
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
else a4=a3>=1?1023:B.c.F(a3*1023+0.5)
if(!(a4>=0&&a4<n))return A.a(c1,a4)
a5=c1[a4]
if(o)a5=A.L(a5,c2)
if(j)a5=A.ap(a5,f)
if(p){if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.t(a5,b6[a0])}else{if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.b9(a5,b6[a0],c3)}b6.$flags&2&&A.c(b6)
if(!(a0>=0&&a0<a6))return A.a(b6,a0)
b6[a0]=e}}},
ea(a){var s,r,q
t.t.a(a)
A:{if(a instanceof A.ax){s=a.c
if(s===$){r=a.b!==1||B.a.ao(a.a,A.kN())
a.c!==$&&A.J()
a.c=r
s=r}q=s
break A}if(a instanceof A.W){s=a.r
if(s===$){r=B.a.ao(a.a,A.kN())
a.r!==$&&A.J()
a.r=r
s=r}q=s
break A}if(a instanceof A.R){q=A.ea(a.a)
break A}q=!1
break A}return q},
kA(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(c-b===1){if(!(b<a.length))return A.a(a,b)
s=A.ea(a[b])}else s=!1
if(s){if(!(b<a.length))return A.a(a,b)
A.fb(a[b],d,e,a0,a1,a2,a3,a4)
return}s=e.a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
n=s[4]
m=s[5]
l=a3.k2
l.k(0)
for(k=b;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.ea(j))A.bx(j,d,r,q,p,o,n,m,0.0625,l,a3,0,0)}if(l.r===0)a2.k(0)
else{s=a0.a
a3.aV(l,a1,a2,s[0],s[1],s[2],s[3])}i=a4*2
for(s=a4+1,h=i+1,k=b,g=null,f=null;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.ea(j))continue
if(a2.b===0)A.fb(j,d,e,a0,a1,a2,a3,s)
else{if(g==null)g=a3.ar(i)
A.fb(j,d,e,a0,a1,g,a3,s)
if(f==null)f=a3.ar(h)
f.aT(a2)
A.dt(f,g,a2,a1?5:2)}}},
fb(a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
a1.a=a4
A:{s=a2 instanceof A.W
r=s?a2:null
if(s){s=a4.a
q=s[0]
p=s[1]
o=s[2]
n=s[3]
m=s[4]
l=s[5]
s=r.c
if(!s.gag()){k=a8.dH(a9)
A.bb(s,a3,q,p,o,n,m,l,k)
s=a1.a=new A.bP([k[0],k[1],k[2],k[3],k[4],k[5]])}else s=a4
j=r.a
A.kA(j,0,j.length,a3,s,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.R
i=s?a2:null
if(s){A.fb(i.a,a3,a4,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.ax
h=s?a2:null
if(s){g=h.a
s=h.b
if(s===1){A.kA(g,0,g.length,a3,a4,a5,a6,a7,a8,a9+1)
return}j=g.length
if(j===0){a7.k(0)
return}f=new A.j4(a1,a3,a5,a8,a9)
if(0>=j)return A.a(g,0)
f.$2(g[0],a7)
if(g.length===1){if(s===3||s===4)a7.k(0)
return}e=a9*2
d=a8.ar(e)
c=a8.ar(e+1)
for(j=s!==3,b=s===4,a=1;a<g.length;++a){if(a7.b===0)a0=!j||b
else a0=!1
if(a0)return
f.$2(g[a],c)
d.aT(a7)
A.dt(d,c,a7,s)}break A}throw A.i(A.b0("Expected a boolean path"))}},
pJ(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a4.e
if(a3){s=a4.d.p(a5)
if(0>=s.length)return A.a(s,0)
r=s[0]
if(r<=0)return!1}else r=0
q=b6.bc
if(!a4.c0(a5,q,b6.bQ))return!1
p=A.a4(A.jl(q,b0,b2,b4),a6,a8,-2)
o=A.a4(A.jm(q,b1,b3,b5),a7,a9,-2)
n=A.a3(A.jj(q,b0,b2,b4),a6,a8,2)
m=A.a3(A.jk(q,b1,b3,b5),a7,a9,2)
if(p>=n||o>=m)return!1
l=a4.gdj()
if(l!=null){k=b6.cv(l,a5)
if(k.r===0)return!1
a3=b6.k2
a3.k(0)
a3.ad(k,b0,b1,b2,b3,b4,b5)
b6.bR=p
b6.bS=o
b6.bT=n
b6.bU=m
return!0}if(!a3&&a4.z==null&&a4.a.length===1){j=B.a.gab(a4.a)
while(j instanceof A.R)j=j.a
if(j instanceof A.ar&&!j.gB()){i=b6.k2
i.k(0)
A.m9(j,a5,0.0625,i,new A.bP([b0,b1,b2,b3,b4,b5]));++b6.x
if(i.r===0)return!1
b6.bR=p
b6.bS=o
b6.bT=n
b6.bU=m
return!0}}h=Math.max(Math.sqrt(b0*b0+b1*b1),Math.sqrt(b2*b2+b3*b3))
g=h<=0.000001?0.25:B.c.E(0.25/h,0.005,1.5)
f=g*g
e=b6.id
e.k(0)
d=a4.a
for(c=d.length-1;c>=0;--c){if(!(c<d.length))return A.a(d,c)
A.bx(d[c],a5,1,0,0,1,0,0,f,e,b6,0,0)}if(e.r===0)return!1
b=a4.z
if(b!=null){a=b6.k1
a.k(0)
A.oU(e,b,a5,a,b6.y1)
if(a.r===0)return!1
a0=a}else a0=e
if(a3){a1=b6.k3
a1.k(0)
A.m5(a0,r*0.5,a4.r,a4.w,a4.x,g,a1,b6.ge5())
if(a1.r===0)return!1
a0=a1}a2=b6.k2
a2.k(0)
a2.ad(a0,b0,b1,b2,b3,b4,b5)
b6.bR=p
b6.bS=o
b6.bT=n
b6.bU=m
return!0},
fc(a,b,c){var s,r,q=a.b.p(b),p=q.length
if(0>=p)return A.a(q,0)
s=A.cg(q[0])
if(1>=p)return A.a(q,1)
r=A.cg(q[1])
if(2>=p)return A.a(q,2)
return A.lC(c,s,r,A.cg(q[2]))},
pb(a,b,c){var s,r,q,p,o,n,m,l=a.c
if(l.a!=null){s=c.cT
r=s.h(0,a)
if(r!=null)return r.b
if(s.a>=256)s.C(0,new A.a9(s,s.$ti.i("a9<1>")).ga4(0)).b.aa()
q=A.fD(1024)
p=c.dy
p.toString
s.m(0,a,new A.al(p,q,t.pi))
A.m8(a,l.p(b),q.gq())
return q}o=l.p(b)
l=a.a
n=c.fO(l,o)
if(n!=null)return n
if(c.bb>=128)c.dV()
q=A.fD(1024)
m=A.lq(l,o)
s=c.bP
p=s.h(0,m)
if(p==null){p=A.e([],t.dq)
s.m(0,m,p)
s=p}else s=p
p=c.dy
p.toString
J.l_(s,new A.c7(p,l,new Float32Array(A.a1(o)),q));++c.bb
A.m8(a,o,q.gq())
return q},
m8(c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=c9.a,c7=c9.x,c8=c9.y
for(s=d0.length,r=c8.length,q=0;q<c6;++q){p=4*q
o=3*q
n=p+1
if(!(n<s))return A.a(d0,n)
n=A.kl(d0[n])
c7.$flags&2&&A.c(c7)
m=c7.length
if(!(o<m))return A.a(c7,o)
c7[o]=n
n=o+1
l=p+2
if(!(l<s))return A.a(d0,l)
l=A.kl(d0[l])
c7.$flags&2&&A.c(c7)
if(!(n<m))return A.a(c7,n)
c7[n]=l
l=o+2
n=p+3
if(!(n<s))return A.a(d0,n)
n=A.kl(d0[n])
c7.$flags&2&&A.c(c7)
if(!(l<m))return A.a(c7,l)
c7[l]=n
if(!(p<s))return A.a(d0,p)
k=d0[p]
if(k<=0)j=0
else j=k>=1?1:k
if(q>0){n=q-1
if(!(n<r))return A.a(c8,n)
n=j<c8[n]}else n=!1
if(n){n=q-1
if(!(n>=0&&n<r))return A.a(c8,n)
n=c8[n]}else n=j
c8.$flags&2&&A.c(c8)
if(!(q<r))return A.a(c8,q)
c8[q]=n}if(c9.b===0){for(s=d1.$flags|0,i=c6-1,n=c7.length,h=0,g=-1,f=-1,e=0,d=0,c=0,b=0,a=0,a0=0,a1=0,a2=0,a3=0;a3<1024;++a3){a4=a3*0.0009775171065493646
for(;;){if(h<i){m=h+1
if(!(m>=0&&m<r))return A.a(c8,m)
m=c8[m]<=a4}else m=!1
if(!m)break;++h}if(h===0)a5=0
else{if(!(h>=0&&h<r))return A.a(c8,h)
a5=a4<c8[h]?h-1:h}a6=a5+1
a6=a6<c6?a6:i
if(a5!==g||a6!==f){if(!(a5>=0&&a5<r))return A.a(c8,a5)
e=c8[a5]
if(!(a6>=0&&a6<r))return A.a(c8,a6)
a7=c8[a6]-e
d=a7<=1e-12?0:1/a7
a8=a5*3
a9=a6*3
if(!(a8>=0&&a8<n))return A.a(c7,a8)
c=c7[a8]
m=a8+1
if(!(m<n))return A.a(c7,m)
b=c7[m]
m=a8+2
if(!(m<n))return A.a(c7,m)
a=c7[m]
if(!(a9>=0&&a9<n))return A.a(c7,a9)
a0=c7[a9]-c
m=a9+1
if(!(m<n))return A.a(c7,m)
a1=c7[m]-b
m=a9+2
if(!(m<n))return A.a(c7,m)
a2=c7[m]-a
f=a6
g=a5}b0=d===0?0:(a4-e)*d
if(b0<=0)b1=0
else b1=b0>=1?1:b0
b2=c+a0*b1
b3=b+a1*b1
b4=a+a2*b1
if(b2<=0)b5=0
else b5=b2>=1?255:B.c.F(b2*255+0.5)
if(b3<=0)b6=0
else b6=b3>=1?255:B.c.F(b3*255+0.5)
if(b4<=0)b7=0
else b7=b4>=1?255:B.c.F(b4*255+0.5)
s&2&&A.c(d1)
if(!(a3<d1.length))return A.a(d1,a3)
d1[a3]=(b5<<16|b6<<8|b7|4278190080)>>>0}return}b8=c6*4
b9=b8+2
for(i=c6-1,n=c7.length,m=s-1,l=b8+1,h=0,g=-1,f=-1,e=0,d=0,c=0,b=0,a=0,a0=0,a1=0,a2=0,a3=0;a3<1024;++a3){a4=a3*0.0009775171065493646
for(;;){if(h<i){c0=h+1
if(!(c0>=0&&c0<r))return A.a(c8,c0)
c0=c8[c0]<=a4}else c0=!1
if(!c0)break;++h}if(h===0)a5=0
else{if(!(h>=0&&h<r))return A.a(c8,h)
a5=a4<c8[h]?h-1:h}a6=a5+1
a6=a6<c6?a6:i
if(a5!==g||a6!==f){if(!(a5>=0&&a5<r))return A.a(c8,a5)
e=c8[a5]
if(!(a6>=0&&a6<r))return A.a(c8,a6)
a7=c8[a6]-e
d=a7<=1e-12?0:1/a7
a8=a5*3
a9=a6*3
if(!(a8>=0&&a8<n))return A.a(c7,a8)
c=c7[a8]
c0=a8+1
if(!(c0<n))return A.a(c7,c0)
b=c7[c0]
c0=a8+2
if(!(c0<n))return A.a(c7,c0)
a=c7[c0]
if(!(a9>=0&&a9<n))return A.a(c7,a9)
a0=c7[a9]-c
c0=a9+1
if(!(c0<n))return A.a(c7,c0)
a1=c7[c0]-b
c0=a9+2
if(!(c0<n))return A.a(c7,c0)
a2=c7[c0]-a
f=a6
g=a5}b0=d===0?0:(a4-e)*d
if(b0<=0)b1=0
else b1=b0>=1?1:b0
b2=c+a0*b1
b3=b+a1*b1
b4=a+a2*b1
if(!(b8>=0&&b8<s))return A.a(d0,b8)
if(a4<=d0[b8]){if(!(l>=0&&l<s))return A.a(d0,l)
c1=d0[l]}else{for(;;){if(b9<s){if(!(b9>=0))return A.a(d0,b9)
c0=d0[b9]<a4}else c0=!1
if(!c0)break
b9+=2}if(b9>=s){if(!(m>=0))return A.a(d0,m)
c1=d0[m]}else{if(!(b9>=0))return A.a(d0,b9)
c0=d0[b9]
c2=b9-2
if(!(c2>=0))return A.a(d0,c2)
c2=d0[c2]
c3=c0-c2
c4=c3===0?0:(a4-c2)/c3
c0=b9-1
if(!(c0>=0))return A.a(d0,c0)
c0=d0[c0]
c2=b9+1
if(!(c2<s))return A.a(d0,c2)
c1=c0+(d0[c2]-c0)*c4}}if(c1<=0)c5=0
else c5=c1>=1?255:B.c.F(c1*255+0.5)
if(b2<=0)b5=0
else b5=b2>=1?255:B.c.F(b2*255+0.5)
if(b3<=0)b6=0
else b6=b3>=1?255:B.c.F(b3*255+0.5)
if(b4<=0)b7=0
else b7=b4>=1?255:B.c.F(b4*255+0.5)
c0=A.lC(c5,b5,b6,b7)
d1.$flags&2&&A.c(d1)
if(!(a3<d1.length))return A.a(d1,a3)
d1[a3]=c0}},
mf(a){var s,r,q,p=a.h(0,"ty"),o=a.h(0,"mn")
A:{s=21===p
if(s){r="ADBE Fill"===o
q=o}else{q=null
r=!1}if(r){r=B.I
break A}if(28===p){if(s)r=q
else{r=o
q=r
s=!0}r="ADBE Set Matte3"===r}else r=!1
if(r){r=B.b8
break A}if(5===p)r="ADBE Layer Control"===(s?q:o)
else r=!1
if(r){r=B.J
break A}r=null
break A}return r},
kn(a){return new A.b1(a,A.e([],t.h))},
op(a){var s=A.dG()
s.scU(new A.hv(new A.bM(t.gF),new A.hw(s),s))
s.aW().$1(a)},
m2(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a3>=a4)return
s=a.w
for(r=0;r<s.length;++r){q=s[r]
if(q.e){if(q.CW)A.fa(q.a,b,c,a0,a1,a2,0,a0)
continue}if(q.b==null&&q.f==null&&!q.CW)continue
p=q.c
o=q.d
A.pD(b,c,a0,a1,a2,p,o)
n=A.oT(c,a0,a1,a2,p,o,a3,a4)
m=n.a
l=n.b
if(q.CW)A.fa(q.a,b,c,a0,a1,a2,0,a0)
else if(m<l)A.fa(q.a,b,c,a0,a1,a2,m,l)
if(m>=l)continue
k=q.z
if(k!=null)for(j=0;j<k.length;++j){i=k[j]
if(i.b==="n")continue
A.D(i.a.e,b,c,a0,a1,a2,m,l,!1)
A.D(i.c,b,c,a0,a1,a2,m,l,!1)
h=i.e
if(h!=null)A.D(h,b,c,a0,a1,a2,m,l,!1)}g=q.at
if(g!=null){A.D(g.a,b,c,a0,a1,a2,m,l,!1)
A.D(g.b,b,c,a0,a1,a2,m,l,!1)}f=q.b
if(f!=null)A.mg(f,b,c,a0,a1,a2,m,l)
e=q.f
if(e!=null){d=q.x
if(d!=null){if(d.a==null)A.D(d,b,c,a0,a1,a2,m,l,!1)}else A.m2(e,b,c,a0,a1+q.r*a2,a2*q.w,m,l)}}},
pD(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=new A.j2(b,d,e,f,g)
for(s=[f,g],r=s.length,q=c-1,p=0;p<r;++p){o=B.c.N(d+s[p]*e-b)
n=Math.max(1,o-1)
m=Math.min(q,o+1)
for(l=n;l<=m;++l)if(!J.k(k.$1(l-1),k.$1(l))){a.$flags&2&&A.c(a)
if(!(l>=0&&l<a.length))return A.a(a,l)
a[l]=1}}},
oT(a,b,c,d,e,f,g,h){var s,r,q=new A.iO(a,c,d),p=c+e*d-a,o=c+f*d-a,n=Math.max(g,B.c.aE(Math.min(p,o))-1),m=Math.min(h,B.c.bI(Math.max(p,o))+2)
if(n>=m)return new A.X(g,g)
while(n<m){s=q.$1(n)
if(s>=e&&s<f)break;++n}for(;m>n;m=r){r=m-1
s=q.$1(r)
if(s>=e&&s<f)break}return new A.X(n,m)},
fa(a,b,c,d,e,f,g,h){var s
if(a.gB())return
A.D(a.a,b,c,d,e,f,g,h,!1)
A.D(a.b,b,c,d,e,f,g,h,!1)
A.D(a.c,b,c,d,e,f,g,h,!1)
A.D(a.d,b,c,d,e,f,g,h,!1)
A.D(a.e,b,c,d,e,f,g,h,!1)
s=a.f
if(s!=null)A.D(s,b,c,d,e,f,g,h,!1)
s=a.r
if(s!=null)A.D(s,b,c,d,e,f,g,h,!1)
s=a.w
if(s!=null)A.D(s,b,c,d,e,f,g,h,!1)
s=a.x
if(s!=null)A.D(s,b,c,d,e,f,g,h,!1)},
mg(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l
if(a.gB())return
A.fa(a.c,b,c,d,e,f,g,h)
for(s=a.b,r=0;r<s.length;++r){q=s[r]
if(q.gB())continue
if(q instanceof A.W)A.mg(q,b,c,d,e,f,g,h)
else if(q instanceof A.ay){A.D(q.b,b,c,d,e,f,g,h,!1)
A.D(q.c,b,c,d,e,f,g,h,!1)
A.D(q.d,b,c,d,e,f,g,h,!1)
p=q.y
if(p!=null&&!p.gB()){A.D(p.c,b,c,d,e,f,g,h,!1)
A.D(p.d,b,c,d,e,f,g,h,!1)
A.D(p.e,b,c,d,e,f,g,h,!1)
o=p.f
if(o!=null)A.D(o,b,c,d,e,f,g,h,!1)
o=p.r
if(o!=null)A.D(o,b,c,d,e,f,g,h,!1)}n=q.z
if(n!=null&&!n.gB()){A.D(n.b,b,c,d,e,f,g,h,!1)
for(o=n.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.T)(o),++l)A.D(o[l],b,c,d,e,f,g,h,!1)}for(o=q.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.T)(o),++l)A.f9(o[l],b,c,d,e,f,g,h)}}},
f9(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=null
if(a.gB())return
A:{s=a instanceof A.R
r=s?a:i
if(s){A.f9(r.a,b,c,d,e,f,g,h)
break A}s=a instanceof A.W
q=s?a:i
if(s){A.fa(q.c,b,c,d,e,f,g,h)
for(s=q.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.T)(s),++o)A.f9(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.ax
n=s?a:i
if(s){for(s=n.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.T)(s),++o)A.f9(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.aP
m=s?a:i
if(s){l=m.a
A.D(l.b,b,c,d,e,f,g,h,!1)
A.D(l.c,b,c,d,e,f,g,h,!1)
A.D(l.d,b,c,d,e,f,g,h,!1)
for(s=l.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.T)(s),++o)A.f9(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.ar
k=s?a:i
if(s){A.D(k.e,b,c,d,e,f,g,h,k.r.length!==0)
break A}s=a instanceof A.aN
j=s?a:i
if(s){A.D(j.r,b,c,d,e,f,g,h,!1)
A.D(j.w,b,c,d,e,f,g,h,!1)
A.D(j.x,b,c,d,e,f,g,h,!1)
break A}s=a instanceof A.b4
j=s?a:i
if(s){A.D(j.r,b,c,d,e,f,g,h,!1)
A.D(j.w,b,c,d,e,f,g,h,!1)
A.D(j.x,b,c,d,e,f,g,h,!1)
A.D(j.y,b,c,d,e,f,g,h,!1)
A.D(j.z,b,c,d,e,f,g,h,!1)
s=j.Q
if(s!=null)A.D(s,b,c,d,e,f,g,h,!1)
s=j.as
if(s!=null)A.D(s,b,c,d,e,f,g,h,!1)}}},
D(b5,b6,b7,b8,b9,c0,c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=b5.b
if(b4==null)return
s=b4.a
r=s.length
q=Math.max(1,c1)
p=Math.min(b8,c2)
if(q>=p)return
o=new A.j0(b7,b9,c0)
n=new A.j1(b9,c0,b7,q,p,o,b6)
if(c3&&r>0){if(0>=r)return A.a(s,0)
n.$1(s[0])}m=b4.r
for(l=r-1,k=b4.d,j=k.length,i=b4.e,h=i.length,g=b4.c,f=b4.b,e=0;e<l;e=c){d=s[e]
c=e+1
b=s[c]
if(e>0)n.$1(d)
n.$1(b)
if(!(e<j))return A.a(k,e)
if((k[e]&1)!==0)continue
a=m==null
a0=!a
if(a){a1=e*g
a=r+e
if(!(a<j))return A.a(k,a)
a2=k[a]
a3=0
for(;;){if(!(a3<f)){a0=!1
break}a=a1+a3
if(!(a>=0&&a<h))return A.a(i,a)
a=i[a]
a4=a2+a3
if(!(a4>=0&&a4<h))return A.a(i,a4)
if(a!==i[a4]){a0=!0
break}++a3}}if(!a0)continue
a5=b9+d*c0-b7
a6=b9+b*c0-b7
a7=Math.max(q,B.c.aE(Math.min(a5,a6))-1)
a8=Math.min(p,B.c.bI(Math.max(a5,a6))+2)
for(a9=a7;a9<a8;++a9){b0=o.$1(a9-1)
b1=o.$1(a9)
b2=b0<b1?b0:b1
b3=b0>b1?b0:b1
if(b2<b&&b3>d){b6.$flags&2&&A.c(b6)
if(!(a9>=0&&a9<b6.length))return A.a(b6,a9)
b6[a9]=1}}}},
oq(d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=t.X,b3=A.e([],b2),b4=A.e([],b2),b5=A.e([],b2),b6=t.n,b7=A.e([],b6),b8=A.e([],t.jf),b9=A.e([1,0],b6),c0=new Float64Array(6),c1=A.e([],b2),c2=A.e([],b2),c3=A.e([],b6),c4=A.e([],b6),c5=t.gP,c6=A.e([],c5),c7=A.e([],t.w),c8=A.e([],b6),c9=A.e([],c5),d0=A.e([],t.ml),d1=A.e([],t.h),d2=A.e([],t.dz),d3=A.e([],b2),d4=A.e([],b6),d5=A.e([],b6),d6=A.e([],b2),d7=A.e([],b2)
new A.hJ(b4,b7,c0,new A.hI(b3,b4,b5,b7,b8),new A.hO(),new A.hG(b3,b4,b5,b7,b8),c7,new A.hN(c1,c2),d0,new A.hP(c2),c1,c3,c4,c6,c2,d4,d5,d6,d7,new A.hH(b9),c9,c8,d1,d2,d3).$8(d8,-1,!0,0,1,0,0,!0)
s=new Float64Array(0)
r=new Int32Array(0)
q=new Int32Array(0)
if(d4.length>=24){b6=d8.e
b6===$&&A.Z()
c5=d8.d
c5===$&&A.Z()
c5=b6>c5
b6=c5}else b6=!1
if(b6){b6=d8.d
b6===$&&A.Z()
c5=d8.e
c5===$&&A.Z()
p=A.nE([b6,c5],t.i)
for(o=0;o<d4.length;++o){n=d4[o]
if(!(o<d5.length))return A.a(d5,o)
m=d5[o]
if(n>b6&&n<c5)p.j(0,n)
if(m>b6&&m<c5)p.j(0,m)}b6=p.a
if(b6>=3&&b6<=513){l=A.aq(p,p.$ti.c)
B.a.dh(l)
k=l.length-1
b6=k+1
j=new Int32Array(b6)
i=A.e([],b2)
for(h=0;h<k;){b2=i.length
j.$flags&2&&A.c(j)
if(!(h<b6))return A.a(j,h)
j[h]=b2
b2=l.length
if(!(h<b2))return A.a(l,h)
c5=l[h];++h
if(!(h<b2))return A.a(l,h)
g=(c5+l[h])*0.5
for(o=0;o<d4.length;++o){if(g>=d4[o]){if(!(o<d5.length))return A.a(d5,o)
b2=g<d5[o]}else b2=!1
if(b2){if(!(o<d6.length))return A.a(d6,o)
f=d6[o]
if(!(o<d7.length))return A.a(d7,o)
e=d7[o]
if(i.length!==0&&B.a.gak(i)===f)B.a.m(i,i.length-1,e)
else{B.a.j(i,f)
B.a.j(i,e)}}}}b2=i.length
j.$flags&2&&A.c(j)
if(!(k>=0&&k<b6))return A.a(j,k)
j[k]=b2
s=new Float64Array(A.a1(l))
q=new Int32Array(A.a1(i))
r=j}}b2=b3.length
b6=new Int32Array(A.a1(b3))
c5=new Uint8Array(A.a1(b4))
d=new Uint16Array(A.a1(b5))
c=new Float64Array(A.a1(b7))
b=A.aq(b8,t.iw)
b.$flags=1
a=new Float64Array(A.a1(b9))
a0=c1.length
a1=new Uint8Array(A.a1(c1))
a2=new Int32Array(A.a1(c2))
a3=new Float64Array(A.a1(c3))
a4=new Float64Array(A.a1(c4))
a5=t.mc
a6=A.aq(c6,a5)
a6.$flags=1
a7=A.aq(c7,t.A)
a7.$flags=1
a8=new Float64Array(A.a1(c8))
a5=A.aq(c9,a5)
a5.$flags=1
a9=A.aq(d0,t.fO)
a9.$flags=1
b0=A.aq(d1,t.C)
b0.$flags=1
b1=A.aq(d2,t.e)
b1.$flags=1
return new A.hF(b2,b6,c5,d,c,b,a,a0,a1,a2,a3,a4,a6,a7,a8,a5,a9,b0,new Int32Array(A.a1(d3)),d1.length!==0,s,r,q)},
lI(a,b,c,d,e,f,g){var s=a*4,r=Math.max(0,B.b.Y(b.gbj()-s,2)),q=new Float32Array(a*3),p=new Float64Array(a),o=Math.max(0,B.b.Y(b.gbj()-s,2))
new Float64Array(o)
o=Math.max(2,a+Math.max(0,B.b.Y(b.gbj()-s,2)))
new Float64Array(o)
s=Math.max(2,a+Math.max(0,B.b.Y(b.gbj()-s,2)))
new Uint32Array(s)
return new A.bt(a,r,b,c,d,f,g,e,q,p)},
oF(a,b,c,d,e){return new A.bR(a,b,c,d,e,A.M(t.S,t.D))},
lG(a,b){var s=a.length
return new A.cF(a,b,new Float64Array(s))},
cV(a,b){var s,r,q,p,o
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
return new A.aF(s,r,q,p>o?p:o)},
m1(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return a},
az(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return B.c.N(a)},
cg(a){if(isNaN(a)||a<=0)return 0
if(a>=1)return 255
return B.c.F(a*255+0.5)},
iF(a,b,c,d,e,f,g,h,i){return new A.aO(a,b,c,d,e,f,g,h,i)},
kt(a,b,c){var s,r=a.a,q=!1
if(r!=null){s=r.length
if(0>=s)return A.a(r,0)
if(r[0]===b){if(1>=s)return A.a(r,1)
r=r[1]===c}else r=q}else r=q
return r},
cN(a,b){var s
if(a!=null){s=a.a
if(s!=null){if(0>=s.length)return A.a(s,0)
s=s[0]===b}else s=!1}else s=!0
return s},
ot(a,b,c,d,e){return new A.ak(a,b,c,d,e)},
lJ(a,b,c){return new A.ik(a,b,c)},
lK(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){return new A.a5(a,b,c,d,e,g,l,m,n,k,j,f,i,h,o)},
kp(a,b,c){return new A.W(a,b,c)},
ou(a,b){return new A.ax(a,b)},
j3(a,b,c){if(c>0)return new A.X(a,-b)
if(c<0)return new A.X(-a,b)
return B.at},
bT(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null
while(a0 instanceof A.R)a0=a0.a
s=a0 instanceof A.dH
r=s?a0:a
if(s){r.iH(a1,a2)
return!0}s=a0 instanceof A.aP
q=s?a0:a
if(s){s=q.a.a
p=q.b
if(!(p<s.length))return A.a(s,p)
return A.bT(s[p],a1,a2,a3)}s=a0 instanceof A.W
r=s?a0:a
if(s){o=r.a
for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bT(o[j],a1,a3,a2))continue
i=a3[0]
h=a3[1]
g=a3[2]
f=a3[3]
if(!n){k=f
l=g
q=h
m=i
n=!0}else{if(i<m)m=i
if(h<q)q=h
if(g>l)l=g
if(f>k)k=f}}if(!n)return!1
r.c.iB(m,q,l,k,a1,a2)
return!0}s=a0 instanceof A.ax
e=s?a0:a
if(s){o=e.a
s=o.length
if(s===0)return!1
if(s===1){p=e.b
if(p===3||p===4)return!1
if(0>=s)return A.a(o,0)
return A.bT(o[0],a1,a2,a3)}p=e.b
if(p===3){if(0>=s)return A.a(o,0)
return A.bT(o[0],a1,a2,a3)}if(p===4){if(0>=s)return A.a(o,0)
if(!A.bT(o[0],a1,a3,a2))return!1
m=a3[0]
q=a3[1]
l=a3[2]
k=a3[3]
for(j=1;j<o.length;++j){if(!A.bT(o[j],a1,a3,a2))return!1
d=a3[0]
if(d>m)m=d
s=a3[1]
if(s>q)q=s
c=a3[2]
if(c<l)l=c
b=a3[3]
if(b<k)k=b
if(m>=l||q>=k)return!1}a2.$flags&2&&A.c(a2)
if(0>=4)return A.a(a2,0)
a2[0]=m
if(1>=4)return A.a(a2,1)
a2[1]=q
if(2>=4)return A.a(a2,2)
a2[2]=l
if(3>=4)return A.a(a2,3)
a2[3]=k
return!0}for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bT(o[j],a1,a3,a2))continue
i=a3[0]
h=a3[1]
g=a3[2]
f=a3[3]
if(!n){k=f
l=g
q=h
m=i
n=!0}else{if(i<m)m=i
if(h<q)q=h
if(g>l)l=g
if(f>k)k=f}}if(!n)return!1
a2.$flags&2&&A.c(a2)
if(0>=4)return A.a(a2,0)
a2[0]=m
if(1>=4)return A.a(a2,1)
a2[1]=q
if(2>=4)return A.a(a2,2)
a2[2]=l
if(3>=4)return A.a(a2,3)
a2[3]=k
return!0}k=a0.a8(a1)
if(k==null)return!1
s=k.a
a2.$flags&2&&A.c(a2)
if(0>=4)return A.a(a2,0)
a2[0]=s
s=k.b
if(1>=4)return A.a(a2,1)
a2[1]=s
s=k.c
if(2>=4)return A.a(a2,2)
a2[2]=s
s=k.d
if(3>=4)return A.a(a2,3)
a2[3]=s
return!0},
ks(a,b,c,d,e,f,g,h,i,j,k){return new A.ay(a,b,c,d,e,f,g,h,i,k,j)},
iZ:function iZ(a,b){this.a=a
this.b=b},
iB:function iB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
fJ:function fJ(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1){var _=this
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
ja:function ja(a,b){this.a=a
this.b=b},
jb:function jb(a){this.a=a},
jh:function jh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jc:function jc(a,b){this.a=a
this.b=b},
jd:function jd(a,b,c){this.a=a
this.b=b
this.c=c},
je:function je(a,b,c){this.a=a
this.b=b
this.c=c},
jf:function jf(a,b,c){this.a=a
this.b=b
this.c=c},
j9:function j9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jg:function jg(a,b,c){this.a=a
this.b=b
this.c=c},
cy:function cy(a){this.a=a},
fM:function fM(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4){var _=this
_.b=a
_.e=b
_.z=_.y=_.x=_.w=_.r=0
_.Q=null
_.at=_.as=!1
_.ax=c
_.ay=d
_.CW=_.ch=0
_.cx=e
_.cy=!1
_.db=f
_.dx=0
_.go=_.fy=_.fx=_.fr=_.dy=null
_.id=g
_.k1=h
_.k2=i
_.k3=j
_.k4=k
_.ok=l
_.p1=m
_.p2=n
_.p3=o
_.p4=p
_.R8=null
_.RG=q
_.rx=r
_.ry=s
_.to=a0
_.x1=a1
_.x2=a2
_.xr=a3
_.y1=a4
_.y2=a5
_.bK=null
_.bL=a6
_.cO=a7
_.cP=a8
_.cQ=a9
_.cR=b0
_.cS=b1
_.bM=_.ba=0
_.bN=b2
_.bO=b3
_.cT=b4
_.bP=b5
_.bb=0
_.eA=null
_.eB=b6
_.bc=b7
_.bQ=b8
_.hX=b9
_.hY=c0
_.hZ=c1
_.i_=c2
_.i0=c3
_.bU=_.bT=_.bS=_.bR=0
_.i1=c4
_.i2=_.bV=0
_.af=null},
fN:function fN(a,b){this.a=a
this.b=b},
fO:function fO(a,b){this.a=a
this.b=b},
fP:function fP(a){this.a=a},
fQ:function fQ(a){this.a=a},
fR:function fR(a){this.a=a},
fS:function fS(a,b){this.a=a
this.b=b},
dK:function dK(a,b){this.a=a
this.b=b
this.c=0},
al:function al(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
c7:function c7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
j7:function j7(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0){var _=this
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
_.rx=c0},
iV:function iV(a,b,c,d,e,f,g,h,i,j){var _=this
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
j5:function j5(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
j4:function j4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
d:function d(a,b){this.a=a
this.b=b},
dJ:function dJ(a,b){this.a=a
this.b=b},
b1:function b1(a,b){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$
_.w=b
_.x=1
_.z=_.y=!1
_.as=_.Q=$
_.ax=_.at=null
_.ay=-1
_.CW=_.ch=null},
hy:function hy(){},
hz:function hz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hl:function hl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hm:function hm(a,b,c){this.a=a
this.b=b
this.c=c},
hk:function hk(a){this.a=a},
hr:function hr(a,b,c){this.a=a
this.b=b
this.c=c},
ht:function ht(a,b,c){this.a=a
this.b=b
this.c=c},
hu:function hu(a,b,c){this.a=a
this.b=b
this.c=c},
hs:function hs(a){this.a=a},
hq:function hq(a,b,c){this.a=a
this.b=b
this.c=c},
ho:function ho(){},
hp:function hp(){},
hw:function hw(a){this.a=a},
hv:function hv(a,b,c){this.a=a
this.b=b
this.c=c},
hn:function hn(a,b){this.a=a
this.b=b},
hi:function hi(a,b){this.a=a
this.b=b},
hj:function hj(a,b){this.a=a
this.b=b},
hx:function hx(){},
j2:function j2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iO:function iO(a,b,c){this.a=a
this.b=b
this.c=c},
j0:function j0(a,b,c){this.a=a
this.b=b
this.c=c},
j1:function j1(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hE:function hE(a,b){this.a=a
this.b=b},
iy:function iy(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hF:function hF(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3){var _=this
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
_.cy=s
_.db=a0
_.dx=a1
_.dy=a2
_.fr=a3
_.fx=0},
hH:function hH(a){this.a=a},
hI:function hI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hG:function hG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hO:function hO(){},
hN:function hN(a,b){this.a=a
this.b=b},
hP:function hP(a){this.a=a},
hJ:function hJ(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5){var _=this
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
_.fx=a5},
hM:function hM(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
hK:function hK(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
_.Q=l},
hL:function hL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eZ:function eZ(a){this.b=a},
i2:function i2(a){this.a=a},
i3:function i3(a,b){this.a=a
this.b=b},
hX:function hX(a,b){this.a=a
this.b=b},
hY:function hY(a,b){this.a=a
this.b=b},
hZ:function hZ(a,b){this.a=a
this.b=b},
i_:function i_(a,b){this.a=a
this.b=b},
i0:function i0(a,b){this.a=a
this.b=b},
i1:function i1(a,b){this.a=a
this.b=b},
hR:function hR(a,b){this.a=a
this.b=b},
hT:function hT(a,b){this.a=a
this.b=b},
hS:function hS(a,b){this.a=a
this.b=b},
i4:function i4(a,b){this.a=a
this.b=b},
hQ:function hQ(a,b){this.a=a
this.b=b},
hV:function hV(a,b){this.a=a
this.b=b},
hU:function hU(a,b){this.a=a
this.b=b},
hW:function hW(a,b){this.a=a
this.b=b},
bt:function bt(a,b,c,d,e,f,g,h,i,j){var _=this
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
R:function R(a){this.a=a},
aP:function aP(a,b){this.a=a
this.b=b},
bR:function bR(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.as=f},
iG:function iG(){},
cF:function cF(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=$},
hA:function hA(){},
aO:function aO(a,b,c,d,e,f,g,h,i){var _=this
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
_.cx=_.CW=_.ch=_.ay=_.ax=_.at=$},
ak:function ak(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
ik:function ik(a,b,c){this.a=a
this.b=b
this.c=c},
eY:function eY(a,b){this.a=a
this.b=b},
a5:function a5(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.CW=_.ch=!1
_.cx=0
_.db=null
_.k2=_.k1=_.id=_.go=_.fx=_.fr=_.dy=_.dx=$
_.k3=null
_.k4=0/0},
iq:function iq(){},
io:function io(){},
ip:function ip(){},
ir:function ir(){},
W:function W(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=$
_.Q=_.z=null
_.at=_.as=0/0
_.ay=_.ax=$},
ig:function ig(){},
ii:function ii(){},
ij:function ij(){},
ih:function ih(){},
ax:function ax(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$
_.w=null
_.x=0/0},
iu:function iu(){},
it:function it(){},
dH:function dH(){},
ar:function ar(a,b,c,d){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.c=null
_.d=0/0},
aN:function aN(a,b,c,d,e){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.c=null
_.d=0/0},
b4:function b4(a,b,c,d,e,f,g,h,i){var _=this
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
ay:function ay(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
_.CW=_.ch=_.ay=_.ax=_.at=_.as=$},
iC:function iC(){},
cx(a,b){var s=new Float32Array(b),r=new Float32Array(b),q=new Int32Array(a),p=new Int32Array(a)
return new A.ae(s,r,q,p,new Uint8Array(a))},
nN(a,b,c,d,e,f,g,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h=f-3
for(s=a.length,r=c.$flags|0,q=b.length,p=d.$flags|0,o=g,n=e;n<h;){if(!(n>=0&&n<s))return A.a(a,n)
m=a[n]
r&2&&A.c(c)
l=c.length
if(!(o>=0&&o<l))return A.a(c,o)
c[o]=a0*m+a2
if(!(n<q))return A.a(b,n)
m=b[n]
p&2&&A.c(d)
k=d.length
if(!(o<k))return A.a(d,o)
d[o]=a1*m+a3
m=o+1
j=n+1
if(!(j<s))return A.a(a,j)
i=a[j]
if(!(m<l))return A.a(c,m)
c[m]=a0*i+a2
if(!(j<q))return A.a(b,j)
j=b[j]
if(!(m<k))return A.a(d,m)
d[m]=a1*j+a3
j=o+2
m=n+2
if(!(m<s))return A.a(a,m)
i=a[m]
if(!(j<l))return A.a(c,j)
c[j]=a0*i+a2
if(!(m<q))return A.a(b,m)
m=b[m]
if(!(j<k))return A.a(d,j)
d[j]=a1*m+a3
m=o+3
j=n+3
if(!(j<s))return A.a(a,j)
i=a[j]
if(!(m<l))return A.a(c,m)
c[m]=a0*i+a2
if(!(j<q))return A.a(b,j)
j=b[j]
if(!(m<k))return A.a(d,m)
d[m]=a1*j+a3
n+=4
o+=4}while(n<f){if(!(n>=0&&n<s))return A.a(a,n)
m=a[n]
r&2&&A.c(c)
if(!(o>=0&&o<c.length))return A.a(c,o)
c[o]=a0*m+a2
if(!(n<q))return A.a(b,n)
m=b[n]
p&2&&A.c(d)
if(!(o<d.length))return A.a(d,o)
d[o]=a1*m+a3;++n;++o}},
nM(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a6-3
for(s=a1.length,r=a2.length,q=a3.$flags|0,p=a4.$flags|0,o=a7,n=a5;n<a0;){if(!(n>=0&&n<s))return A.a(a1,n)
m=a1[n]
if(!(n<r))return A.a(a2,n)
l=a2[n]
k=n+1
if(!(k<s))return A.a(a1,k)
j=a1[k]
if(!(k<r))return A.a(a2,k)
i=a2[k]
k=n+2
if(!(k<s))return A.a(a1,k)
h=a1[k]
if(!(k<r))return A.a(a2,k)
g=a2[k]
k=n+3
if(!(k<s))return A.a(a1,k)
f=a1[k]
if(!(k<r))return A.a(a2,k)
e=a2[k]
q&2&&A.c(a3)
k=a3.length
if(!(o>=0&&o<k))return A.a(a3,o)
a3[o]=a8*m+b0*l+b2
p&2&&A.c(a4)
d=a4.length
if(!(o<d))return A.a(a4,o)
a4[o]=a9*m+b1*l+b3
c=o+1
if(!(c<k))return A.a(a3,c)
a3[c]=a8*j+b0*i+b2
if(!(c<d))return A.a(a4,c)
a4[c]=a9*j+b1*i+b3
c=o+2
if(!(c<k))return A.a(a3,c)
a3[c]=a8*h+b0*g+b2
if(!(c<d))return A.a(a4,c)
a4[c]=a9*h+b1*g+b3
c=o+3
if(!(c<k))return A.a(a3,c)
a3[c]=a8*f+b0*e+b2
if(!(c<d))return A.a(a4,c)
a4[c]=a9*f+b1*e+b3
n+=4
o+=4}while(n<a6){if(!(n>=0&&n<s))return A.a(a1,n)
b=a1[n]
if(!(n<r))return A.a(a2,n)
a=a2[n]
q&2&&A.c(a3)
if(!(o>=0&&o<a3.length))return A.a(a3,o)
a3[o]=a8*b+b0*a+b2
p&2&&A.c(a4)
if(!(o<a4.length))return A.a(a4,o)
a4[o]=a9*b+b1*a+b3;++n;++o}},
bD:function bD(a){this.a=a},
ae:function ae(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=_.f=0
_.x=!1},
dt(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=65536
if(a9===4){A.fV(a6,a7,a8)
return}a8.k(0)
s=a6.a.gq()
r=a7.a.gq()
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
break}if(a8.aZ(f,c,a0-c,l)){l=a6.a
j=l.b
if(j!=null){a3=o.a(A.B($.l.memory).buffer)
a4=l.a
s=new Int32Array(a3,j,a4)}else{l=l.c
l.toString
s=l}l=a7.a
j=l.b
if(j!=null){a3=o.a(A.B($.l.memory).buffer)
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
fV(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
a7.k(0)
s=a5.b
if(s===0||a6.b===0)return
if(!(a5.c<a6.e&&a6.c<a5.e&&a5.d<a6.f&&a6.d<a5.f))return
r=s*2
q=a6.b*2
p=a5.a.gq()
o=a6.a.gq()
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
if(a3>0&&a7.aZ(h,a1,a2-a1,a3)){l=a5.a
j=l.b
if(j!=null){d=s.a(A.B($.l.memory).buffer)
a4=l.a
p=new Int32Array(d,j,a4)}else{l=l.c
l.toString
p=l}l=a6.a
j=l.b
if(j!=null){d=s.a(A.B($.l.memory).buffer)
a4=l.a
o=new Int32Array(d,j,a4)}else{l=l.c
l.toString
o=l}}}if(a<=a0)n+=2
if(a0<=a)m+=2}}},
lb(a){var s=$.mH(),r=new Int32Array(0)
return new A.fo(Math.max(64,a),s,s,s,s,s,r)},
d5(a){if(a>=-1048576&&a<=1048576)return B.c.N(a*256)
if(!isFinite(a))return 0
return a>0?268435456:-268435456},
k2(a,b){var s=B.b.aQ(B.b.J(a,9),32)
if(s<0)s=-s
if(!b)return s>=256?256:s
s&=511
return s>256?512-s:s},
aw:function aw(a){var _=this
_.a=a
_.b=0
_.d=_.c=2147483647
_.f=_.e=0},
fo:function fo(a,b,c,d,e,f,g){var _=this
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
bI(a,b){var s,r,q
if(b<=0)return
s=$.mK()
if(b<=16384){B.j.A(a,0,b,s)
return}for(r=0;r<b;r=q){q=r+16384
B.j.A(a,r,q<b?q:b,s)}},
lC(a,b,c,d){if(a===0)return 0
if(a===255)return(b<<16|c<<8|d|4278190080)>>>0
return(a<<24|B.b.Y(b*a+127,255)<<16|B.b.Y(c*a+127,255)<<8|B.b.Y(d*a+127,255))>>>0},
ap(a,b){if(b>=256)return a
if(b<=0||a===0)return 0
return((a&16711935)*b+8388736>>>8&16711935|(a>>>8&16711935)*b+8388736&4278255360)>>>0},
t(a,b){var s,r,q,p
if(a===0)return b
s=a>>>24
if(s===255||b===0)return a
r=255-s
q=(b&16711935)*r+8388736
p=(b>>>8&16711935)*r+8388736
return a+((B.b.J(q+(B.b.J(q,8)&16711935),8)&16711935|p+(B.b.J(p,8)&16711935)&4278255360)>>>0)},
L(a,b){var s,r
if(b>=255)return a
if(b<=0||a===0)return 0
s=(a&16711935)*b+8388736
r=(a>>>8&16711935)*b+8388736
return(B.b.J(s+(B.b.J(s,8)&16711935),8)&16711935|r+(B.b.J(r,8)&16711935)&4278255360)>>>0},
lB(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k
if(f===0||e.b===0)return
if(g!=null&&A.qt(g,b,c,d,e.a,e.b,f))return
s=e.b*2
r=e.a.gq()
for(q=r.length,p=0;p<s;p+=2){if(!(p<q))return A.a(r,p)
o=r[p]
n=p+1
if(!(n<q))return A.a(r,n)
m=r[n]
l=(m&255)+1
k=l===256?f:A.ap(f,l)
if(k===0)continue
A.ly(a,null,null,((o>>>16)-c)*d+((o&65535)-b),m>>>8,k)}},
o8(a,b,c,d){var s,r,q,p,o,n=c-3
for(s=a.$flags|0,r=b;r<n;){s&2&&A.c(a)
q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
a[r]=d
p=r+1
if(!(p<q))return A.a(a,p)
a[p]=d
p=r+2
if(!(p<q))return A.a(a,p)
a[p]=d
p=r+3
if(!(p<q))return A.a(a,p)
a[p]=d
r+=4}for(;r<c;r=o){o=r+1
s&2&&A.c(a)
if(!(r>=0&&r<a.length))return A.a(a,r)
a[r]=d}},
o6(a,b,c,d,e){var s,r,q,p
for(s=a.length,r=b;r<c;++r){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
p=q===0?d:A.oa(d,q,e)
a.$flags&2&&A.c(a)
a[r]=p}},
ly(a,b,c,d,e,f){var s,r
if(f===0||e<=0)return
s=d+e
if(d<0||s>a.length)return
r=f>>>24
if(r===255)A.o8(a,d,s,f)
else A.o6(a,d,s,f,255-r)},
oa(a,b,c){var s=(b&16711935)*c+8388736,r=(b>>>8&16711935)*c+8388736
return a+((B.b.J(s+(B.b.J(s,8)&16711935),8)&16711935|r+(B.b.J(r,8)&16711935)&4278255360)>>>0)},
oc(b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
if(b7===0||b5.b===0)return
s=c6-c4
r=c7-c5
q=s*s+r*r
if(q<=1e-12){if(0>=b6.length)return A.a(b6,0)
p=b6[0]
A.lB(b1,b2,b3,b4,b5,b7<255?A.L(p,b7):p,null)
return}o=1/q
n=(b8*s+b9*r)*o
m=b5.b*2
l=b5.a.gq()
k=b7>=255
j=b6.length
if(k){if(0>=j)return A.a(b6,0)
i=b6[0]}else{if(0>=j)return A.a(b6,0)
i=A.L(b6[0],b7)}if(k){if(1023>=j)return A.a(b6,1023)
h=b6[1023]}else{if(1023>=j)return A.a(b6,1023)
h=A.L(b6[1023],b7)}g=new A.h2(b1,null,null)
for(f=l.length,e=n<=0,d=n>=0,c=b1.length,j=j<1024,b=0;b<m;b+=2){if(!(b<f))return A.a(l,b)
a=l[b]
a0=b+1
if(!(a0<f))return A.a(l,a0)
a1=l[a0]
a2=a>>>16
a3=a&65535
a4=a1>>>8
a5=(a1&255)+1
a6=a2+0.5
a7=a3+0.5
a8=((b8*a7+c0*a6+c2-c4)*s+(b9*a7+c1*a6+c3-c5)*r)*o
a9=(a2-b3)*b4+(a3-b2)
if(a8<=0&&e){g.$3(a5===256?i:A.ap(i,a5),a9,a4)
continue}if(a8>=1&&d){g.$3(a5===256?h:A.ap(h,a5),a9,a4)
continue}b0=a9+a4
if(a9<0||b0>c||j)continue
A.o7(b1,b6,a9,b0,a8,n,a5,b7,k)}},
o7(a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=1023,a4=b1===256
if(a4&&b3){s=a8-3
for(a4=a5.length,r=a6.length,q=a5.$flags|0,p=a7;p<s;a9=l){o=a9+b0
n=o+b0
m=n+b0
l=m+b0
k=a9>0
if(k&&a9<1&&m>0&&m<1){j=B.c.F(a9*1023+0.5)
i=B.c.F(o*1023+0.5)
h=B.c.F(n*1023+0.5)
g=B.c.F(m*1023+0.5)}else{if(!k)j=0
else j=a9>=1?a3:B.c.F(a9*1023+0.5)
if(!(o>0))i=0
else i=o>=1?a3:B.c.F(o*1023+0.5)
if(!(n>0))h=0
else h=n>=1?a3:B.c.F(n*1023+0.5)
if(!(m>0))g=0
else g=m>=1?a3:B.c.F(m*1023+0.5)}if(!(j>=0&&j<r))return A.a(a6,j)
f=a6[j]
if(!(i>=0&&i<r))return A.a(a6,i)
e=a6[i]
if(!(h>=0&&h<r))return A.a(a6,h)
d=a6[h]
if(!(g>=0&&g<r))return A.a(a6,g)
c=a6[g]
k=p+1
b=p+2
a=p+3
if((f&e&d&c)>>>0>=4278190080){q&2&&A.c(a5)
if(!(p>=0&&p<a4))return A.a(a5,p)
a5[p]=f
if(!(k>=0&&k<a4))return A.a(a5,k)
a5[k]=e
if(!(b>=0&&b<a4))return A.a(a5,b)
a5[b]=d
if(!(a>=0&&a<a4))return A.a(a5,a)
a5[a]=c}else{if(!(p>=0&&p<a4))return A.a(a5,p)
a0=A.t(f,a5[p])
q&2&&A.c(a5)
a5[p]=a0
if(!(k>=0&&k<a4))return A.a(a5,k)
a5[k]=A.t(e,a5[k])
if(!(b>=0&&b<a4))return A.a(a5,b)
a5[b]=A.t(d,a5[b])
if(!(a>=0&&a<a4))return A.a(a5,a)
a5[a]=A.t(c,a5[a])}p+=4}while(p<a8){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.c.F(a9*1023+0.5)
if(!(a1>=0&&a1<r))return A.a(a6,a1)
l=a6[a1]
if(!(p>=0&&p<a4))return A.a(a5,p)
l=A.t(l,a5[p])
q&2&&A.c(a5)
a5[p]=l
a9+=b0;++p}}else if(b3)for(a4=a6.length,r=a5.length,q=a5.$flags|0,p=a7;p<a8;){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.c.F(a9*1023+0.5)
if(!(a1>=0&&a1<a4))return A.a(a6,a1)
l=A.ap(a6[a1],b1)
if(!(p>=0&&p<r))return A.a(a5,p)
l=A.t(l,a5[p])
q&2&&A.c(a5)
a5[p]=l
a9+=b0;++p}else if(a4)for(a4=a6.length,r=a5.length,q=a5.$flags|0,p=a7;p<a8;){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.c.F(a9*1023+0.5)
if(!(a1>=0&&a1<a4))return A.a(a6,a1)
l=A.L(a6[a1],b2)
if(!(p>=0&&p<r))return A.a(a5,p)
l=A.t(l,a5[p])
q&2&&A.c(a5)
a5[p]=l
a9+=b0;++p}else for(a4=a6.length,r=a5.length,q=a5.$flags|0,p=a7;p<a8;){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.c.F(a9*1023+0.5)
if(!(a1>=0&&a1<a4))return A.a(a6,a1)
a2=A.ap(A.L(a6[a1],b2),b1)
if(!(p>=0&&p<r))return A.a(a5,p)
l=A.t(a2,a5[p])
q&2&&A.c(a5)
a5[p]=l
a9+=b0;++p}},
od(a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
if(b4===0||b2.b===0)return
s=c3-c1
r=c4-c2
q=1/Math.max(0.001,Math.sqrt(s*s+r*r))
p=b5*q
o=b6*q
n=b7*q
m=b8*q
l=(b9-c1)*q
k=(c0-c2)*q
j=b2.b*2
i=b2.a.gq()
h=b4<255
g=b3.length
if(1023>=g)return A.a(b3,1023)
f=b3[1023]
e=f>=4278190080
for(d=i.length,c=a8.length,g=g<1024,b=0;b<j;b+=2){if(!(b<d))return A.a(i,b)
a=i[b]
a0=b+1
if(!(a0<d))return A.a(i,a0)
a1=i[a0]
a2=a>>>16
a3=a&65535
a4=a2+0.5
a5=a3+0.5
a6=(a2-b0)*b1+(a3-a9)
a7=a6+(a1>>>8)
if(a6<0||a7>c||g)continue
A.o9(a8,b3,a6,a7,p*a5+n*a4+l,o*a5+m*a4+k,p,o,(a1&255)+1,b4,h,f,e)}},
o9(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=1023,a5=b5===256&&!b7,a6=b0-3
if(a5){for(a5=a7.length,s=a8.length,r=b8!==0,q=a7.$flags|0,p=a9;p<a6;){o=b1*b1+b2*b2
b1+=b3
b2+=b4
n=b1*b1+b2*b2
b1+=b3
b2+=b4
m=b1*b1+b2*b2
b1+=b3
b2+=b4
l=b1*b1+b2*b2
b1+=b3
b2+=b4
if(o>=1&&n>=1&&m>=1&&l>=1){if(b9){q&2&&A.c(a7)
if(!(p>=0&&p<a5))return A.a(a7,p)
a7[p]=b8
k=p+1
if(!(k<a5))return A.a(a7,k)
a7[k]=b8
k=p+2
if(!(k<a5))return A.a(a7,k)
a7[k]=b8
k=p+3
if(!(k<a5))return A.a(a7,k)
a7[k]=b8}else if(r){if(!(p>=0&&p<a5))return A.a(a7,p)
k=A.t(b8,a7[p])
q&2&&A.c(a7)
a7[p]=k
k=p+1
if(!(k<a5))return A.a(a7,k)
a7[k]=A.t(b8,a7[k])
k=p+2
if(!(k<a5))return A.a(a7,k)
a7[k]=A.t(b8,a7[k])
k=p+3
if(!(k<a5))return A.a(a7,k)
a7[k]=A.t(b8,a7[k])}p+=4
continue}j=Math.sqrt(o)
i=Math.sqrt(n)
h=Math.sqrt(m)
g=Math.sqrt(l)
k=!(j<1)?a4:B.c.F(j*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
f=a8[k]
k=!(i<1)?a4:B.c.F(i*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
e=a8[k]
k=!(h<1)?a4:B.c.F(h*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
d=a8[k]
k=!(g<1)?a4:B.c.F(g*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
c=a8[k]
k=p+1
b=p+2
a=p+3
if((f&e&d&c)>>>0>=4278190080){q&2&&A.c(a7)
if(!(p>=0&&p<a5))return A.a(a7,p)
a7[p]=f
if(!(k>=0&&k<a5))return A.a(a7,k)
a7[k]=e
if(!(b>=0&&b<a5))return A.a(a7,b)
a7[b]=d
if(!(a>=0&&a<a5))return A.a(a7,a)
a7[a]=c}else{if(!(p>=0&&p<a5))return A.a(a7,p)
a0=A.t(f,a7[p])
q&2&&A.c(a7)
a7[p]=a0
if(!(k>=0&&k<a5))return A.a(a7,k)
a7[k]=A.t(e,a7[k])
if(!(b>=0&&b<a5))return A.a(a7,b)
a7[b]=A.t(d,a7[b])
if(!(a>=0&&a<a5))return A.a(a7,a)
a7[a]=A.t(c,a7[a])}p+=4}while(p<b0){a1=b1*b1+b2*b2
a2=!(a1<1)?a4:B.c.F(Math.sqrt(a1)*1023+0.5)
if(!(a2>=0&&a2<s))return A.a(a8,a2)
r=a8[a2]
if(!(p>=0&&p<a5))return A.a(a7,p)
r=A.t(r,a7[p])
q&2&&A.c(a7)
a7[p]=r
b1+=b3
b2+=b4;++p}}else{for(a5=a7.length,s=b5<256,r=a8.length,q=a7.$flags|0,p=a9;p<a6;){o=b1*b1+b2*b2
b1+=b3
b2+=b4
n=b1*b1+b2*b2
b1+=b3
b2+=b4
m=b1*b1+b2*b2
b1+=b3
b2+=b4
l=b1*b1+b2*b2
b1+=b3
b2+=b4
if(o>=1&&n>=1&&m>=1&&l>=1){c=b8
d=c
e=d
f=e}else{j=Math.sqrt(o)
i=Math.sqrt(n)
h=Math.sqrt(m)
g=Math.sqrt(l)
k=!(j<1)?a4:B.c.F(j*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
f=a8[k]
k=!(i<1)?a4:B.c.F(i*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
e=a8[k]
k=!(h<1)?a4:B.c.F(h*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
d=a8[k]
k=!(g<1)?a4:B.c.F(g*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
c=a8[k]}if(b7){f=A.L(f,b6)
e=A.L(e,b6)
d=A.L(d,b6)
c=A.L(c,b6)}if(s){f=A.ap(f,b5)
e=A.ap(e,b5)
d=A.ap(d,b5)
c=A.ap(c,b5)}if(!(p>=0&&p<a5))return A.a(a7,p)
k=A.t(f,a7[p])
q&2&&A.c(a7)
a7[p]=k
k=p+1
if(!(k<a5))return A.a(a7,k)
a7[k]=A.t(e,a7[k])
k=p+2
if(!(k<a5))return A.a(a7,k)
a7[k]=A.t(d,a7[k])
k=p+3
if(!(k<a5))return A.a(a7,k)
a7[k]=A.t(c,a7[k])
p+=4}while(p<b0){a1=b1*b1+b2*b2
a2=!(a1<1)?a4:B.c.F(Math.sqrt(a1)*1023+0.5)
if(!(a2>=0&&a2<r))return A.a(a8,a2)
a3=a8[a2]
if(b7)a3=A.L(a3,b6)
if(s)a3=A.ap(a3,b5)
if(!(p>=0&&p<a5))return A.a(a7,p)
k=A.t(a3,a7[p])
q&2&&A.c(a7)
a7[p]=k
b1+=b3
b2+=b4;++p}}},
aL(a){var s=A.j(a)+128
return B.b.J(s+B.b.J(s,8),8)},
kj(a,b,c,d,e){var s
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
b9(a,b,c){var s,r,q,p,o,n,m,l,k,j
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
if(j)return A.o5(q,o,m,p,n,l,s,r,k,c)
if(c===2)return(k<<24|q+p-A.aL(q*p)<<16|o+n-A.aL(o*n)<<8|m+l-A.aL(m*l))>>>0
return(k<<24|A.kj(q,p,s,r,c)<<16|A.kj(o,n,s,r,c)<<8|A.kj(m,l,s,r,c))>>>0},
o5(a,b,c,d,e,f,g,h,i,j){var s=a/g,r=b/g,q=c/g,p=new A.b6(s,r,q),o=d/h,n=e/h,m=f/h,l=new A.b6(o,n,m)
switch(j){case 12:s=A.h0(A.lz(p,A.kk(l)),A.eM(l))
break
case 13:s=A.h0(A.lz(l,A.kk(p)),A.eM(l))
break
case 14:s=A.h0(p,A.eM(l))
break
case 15:s=A.h0(l,A.eM(p))
break
default:s=new A.b6(A.ki(o,s,j),A.ki(n,r,j),A.ki(m,q,j))
break}r=new A.h_(h,g,i)
q=r.$3(a,d,s.a)
if(typeof q!=="number")return q.az()
o=r.$3(b,e,s.b)
if(typeof o!=="number")return o.az()
s=r.$3(c,f,s.c)
if(typeof s!=="number")return A.r(s)
return(i<<24|q<<16|o<<8|s)>>>0},
ki(a,b,c){var s,r
if(c===6){if(a===0)s=0
else s=b===1?1:Math.min(1,a/(1-b))
return s}if(c===7){if(a===1)s=1
else s=b===0?0:1-Math.min(1,(1-a)/b)
return s}if(b<=0.5)return a-(1-2*b)*a*(1-a)
r=a<=0.25?((16*a-12)*a+4)*a:Math.sqrt(a)
return a+(2*b-1)*(r-a)},
eM(a){return 0.3*a.a+0.59*a.b+0.11*a.c},
kk(a){var s=a.a,r=a.b,q=a.c
return Math.max(s,Math.max(r,q))-Math.min(s,Math.min(r,q))},
lz(a,b){var s=a.a,r=a.b,q=a.c,p=Math.min(s,Math.min(r,q)),o=A.kk(a)
if(o===0)return B.aA
return new A.b6((s-p)*b/o,(r-p)*b/o,(q-p)*b/o)},
h0(a,b){var s=b-A.eM(a),r=a.a,q=a.b,p=a.c,o=new A.h1(s,Math.min(r,Math.min(q,p))+s,b,Math.max(r,Math.max(q,p))+s)
return new A.b6(o.$1(r),o.$1(q),o.$1(p))},
lx(a,b){var s,r,q,p,o,n,m,l,k,j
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
ob(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2===0)return
if(a4!=null&&A.qn(a4,b,c,a0,a1.a,a1.b,a2,a3))return
s=a1.a.gq()
r=a1.b*2
if(a3===1){for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ap(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.lx(h,d)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}return}for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ap(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.b9(h,d,a3)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}},
lA(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(b0<=0)return
s=b0<255
r=a1*a2+a0
q=a5*a6+a4
for(p=a9===0,o=a.length,n=a3.length,m=a9===1,l=0,k=0,j=0,i=0,h=0,g=0;g<a8;++g,r+=a2,q+=a6)for(f=0;f<a7;++f){e=q+f
if(!(e>=0&&e<n))return A.a(a3,e)
d=a3[e]
if(d===0)continue
if(s){if(d!==l){k=A.L(d,b0)
l=d}if(k===0)continue
d=k}e=r+f
if(!(e>=0&&e<o))return A.a(a,e)
c=a[e]
if(c===0){a.$flags&2&&A.c(a)
a[e]=d
continue}if(p){b=A.t(d,c)
a.$flags&2&&A.c(a)
a[e]=b}else{if(d!==j||c!==i){h=m?A.lx(d,c):A.b9(d,c,a9)
i=c
j=d}a.$flags&2&&A.c(a)
a[e]=h}}},
h2:function h2(a,b,c){this.a=a
this.b=b
this.c=c},
h_:function h_(a,b,c){this.a=a
this.b=b
this.c=c},
h1:function h1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p1(a,b,c){var s,r,q=b+1,p=q+1,o=p<c
if(o){if(!(q<a.length))return A.a(a,q)
s=a[q]===92}else s=!1
if(s)return!0
s=a.length
if(!(q<s))return A.a(a,q)
r=!1
if(a[q]===120)if(o){if(!(p<s))return A.a(a,p)
p=a[p]===34}else p=r
else p=r
if(p){q+=2
for(;;){p=q<c
if(p){if(!(q<s))return A.a(a,q)
o=a[q]
o=o===32||o===9||o===10||o===13}else o=!1
if(!o)break;++q}if(p){if(!(q<s))return A.a(a,q)
p=a[q]===58}else p=!1
if(p){++q
for(;;){p=q<c
if(p){if(!(q<s))return A.a(a,q)
o=a[q]
o=o===32||o===9||o===10||o===13}else o=!1
if(!o)break;++q}if(p){if(!(q<s))return A.a(a,q)
p=a[q]===34}else p=!1
if(p)return!0}}return!1},
pP(a,b,c,d){var s,r
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.a(a,r)
if(a[r]===34&&A.p1(a,r,d))return!0}return!1},
pO(a){var s=a.length,r=s-4
if(r<=0)return!1
return A.pP(a,0,r,s)},
os(a,b,c){var s,r,q
if(c===1){if(!(b>=0&&b<a.length))return A.a(a,b)
switch(a[b]){case 97:s="a"
break
case 115:s="s"
break
case 105:s="i"
break
case 110:s="n"
break
case 102:s="f"
break
case 100:s="d"
break
default:s=null
break}return s}if(c===2){s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
switch((r<<8|a[q])>>>0){case 26220:s="fl"
break
case 29556:s="st"
break
case 26470:s="gf"
break
case 26483:s="gs"
break
case 29544:s="sh"
break
case 29283:s="rc"
break
case 25964:s="el"
break
case 29554:s="sr"
break
case 26482:s="gr"
break
case 29810:s="tr"
break
case 29805:s="tm"
break
case 29296:s="rp"
break
case 28013:s="mm"
break
case 29284:s="rd"
break
default:s=null
break}return s}return null},
or(a,b,c){var s,r,q,p,o=null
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
cw:function cw(a,b){this.a=a
this.b=b},
is:function is(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0
_.f=d
_.r=e},
h7:function h7(a,b,c){this.a=a
this.b=b
this.c=c},
en:function en(a,b){this.a=a
this.b=b},
eo:function eo(a,b){this.a=a
this.b=b},
bZ:function bZ(a,b){this.a=a
this.b=b},
nA(a){var s,r,q,p,o,n,m,l=a.length,k=l-3
for(s=0;s<k;){r=a[s]
q=a[s+1]
p=a[s+2]
o=a[s+3]
if(!isFinite(r)||Math.abs(r)>1e18||!isFinite(q)||Math.abs(q)>1e18||!isFinite(p)||Math.abs(p)>1e18||!isFinite(o)||Math.abs(o)>1e18)return!1
s+=4}for(;s<l;s=n){n=s+1
m=a[s]
if(!isFinite(m)||Math.abs(m)>1e18)return!1}return!0},
nz(a){var s,r,q=a.length
for(s=1;s<q;s+=2){r=a[s]
if(!isFinite(r)||Math.abs(r)>1e15)return!1}return!0},
dx(a){if(a>34028234663852886e22)return 34028234663852886e22
if(a<-34028234663852886e22)return-34028234663852886e22
return isNaN(a)?0:a},
cz(a,b,c){var s
if(a===b)return a
s=a+(b-a)*c
if(s>34028234663852886e22)return 34028234663852886e22
if(s<-34028234663852886e22)return-34028234663852886e22
return isNaN(s)?a:s},
oi(a){var s,r,q,p=a.length
if(p===1){if(0>=p)return A.a(a,0)
s=a[0]
if(s===0)return $.cn()
if(s===100)return $.fg()
if(s===1)return $.fi()}else if(p===2){if(0>=p)return A.a(a,0)
r=a[0]
if(1>=p)return A.a(a,1)
q=a[1]
if(r===0&&q===0)return $.fj()
if(r===100&&q===100)return $.fh()}return A.lD(a)},
lD(a){return new A.O(new Float32Array(A.a1(a)),null,!1,$.cm(),!1)},
eO(a){return new A.O(a,null,!1,$.cm(),!1)},
of(){var s,r,q,p=new Float32Array(256)
for(s=0;s<256;++s){r=s/255
q=r<=0.04045?r/12.92:Math.pow((r+0.055)/1.055,2.4)
if(!(s<256))return A.a(p,s)
p[s]=q}return p},
oe(){var s,r,q,p=new Float32Array(4097)
for(s=0;s<=4096;++s){r=s/4096
q=r<=0.0031308?r*12.92:Math.pow(r,0.4166666666666667)*1.055-0.055
if(!(s<4097))return A.a(p,s)
p[s]=q}return p},
kl(a){var s,r,q,p
if(a<=0)return 0
if(a>=1)return 1
if(a<=0.0031308)return a*12.92
s=a*4096
r=B.c.aE(s)
if(r>=4096)return 1
q=$.kT()
if(!(r>=0))return A.a(q,r)
p=q[r]
return p+(q[r+1]-p)*(s-r)},
oh(a,b,c,d,e,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=e-3
for(s=a.length,r=b.$flags|0,q=d,p=c,o=0;o<f;){if(!(p>=0&&p<s))return A.a(a,p)
n=a[p]
m=p+1
if(!(m<s))return A.a(a,m)
l=a[m]
m=p+2
if(!(m<s))return A.a(a,m)
k=a[m]
m=p+3
if(!(m<s))return A.a(a,m)
j=a[m]
if(!(q>=0&&q<s))return A.a(a,q)
m=a[q]
r&2&&A.c(b)
i=b.length
if(!(o<i))return A.a(b,o)
b[o]=n+(m-n)*a0
m=o+1
h=q+1
if(!(h<s))return A.a(a,h)
h=a[h]
if(!(m<i))return A.a(b,m)
b[m]=l+(h-l)*a0
h=o+2
m=q+2
if(!(m<s))return A.a(a,m)
m=a[m]
if(!(h<i))return A.a(b,h)
b[h]=k+(m-k)*a0
m=o+3
h=q+3
if(!(h<s))return A.a(a,h)
h=a[h]
if(!(m<i))return A.a(b,m)
b[m]=j+(h-j)*a0
o+=4
p+=4
q+=4}for(;o<e;++o,++p,++q){if(!(p>=0&&p<s))return A.a(a,p)
g=a[p]
if(!(q>=0&&q<s))return A.a(a,q)
m=a[q]
r&2&&A.c(b)
if(!(o<b.length))return A.a(b,o)
b[o]=g+(m-g)*a0}},
og(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=e-3
for(s=a.length,r=b.$flags|0,q=d,p=c,o=0;o<j;){if(!(p>=0&&p<s))return A.a(a,p)
n=a[p]
if(!(q>=0&&q<s))return A.a(a,q)
n=A.cz(n,a[q],f)
r&2&&A.c(b)
m=b.length
if(!(o<m))return A.a(b,o)
b[o]=n
n=o+1
l=p+1
if(!(l<s))return A.a(a,l)
l=a[l]
k=q+1
if(!(k<s))return A.a(a,k)
k=A.cz(l,a[k],f)
if(!(n<m))return A.a(b,n)
b[n]=k
k=o+2
n=p+2
if(!(n<s))return A.a(a,n)
n=a[n]
l=q+2
if(!(l<s))return A.a(a,l)
l=A.cz(n,a[l],f)
if(!(k<m))return A.a(b,k)
b[k]=l
l=o+3
k=p+3
if(!(k<s))return A.a(a,k)
k=a[k]
n=q+3
if(!(n<s))return A.a(a,n)
n=A.cz(k,a[n],f)
if(!(l<m))return A.a(b,l)
b[l]=n
o+=4
p+=4
q+=4}for(;o<e;++o,++p,++q){if(!(p>=0&&p<s))return A.a(a,p)
n=a[p]
if(!(q>=0&&q<s))return A.a(a,q)
n=A.cz(n,a[q],f)
r&2&&A.c(b)
if(!(o<b.length))return A.a(b,o)
b[o]=n}},
fs:function fs(a,b,c,d,e,f,g,h,i,j){var _=this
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
O:function O(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e
_.r=0
_.w=0/0},
e0:function e0(a,b){this.a=a
this.b=b},
jr(a){var s,r,q,p,o,n,m=[],l=[]
for(s=a.length,r=t.p,q=t.a,p=0;p<a.length;a.length===s||(0,A.T)(a),++p){o=a[p]
A:{if(r.b(o)){m.push(q.a(o.buffer))
n=o
break A}if(A.m(o)){n=o
break A}if(typeof o=="number"){n=o
break A}if(typeof o=="string"){n=o
break A}if(A.bc(o)){n=o
break A}if(o==null){n=null
break A}n=A.C(A.aJ("Unsupported raster worker field",null))}l.push(n)}return new A.X(l,m)},
q7(f5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4=null
A:{s=t.iK.b(f5)
r=f4
q=f4
p=!1
o=f4
n=!1
m=f4
l=!1
k=f4
j=!1
i=f4
h=!1
g=f4
f=!1
e=f4
d=!1
c=f4
b=!1
a=f4
a0=!1
a1=f4
a2=!1
a3=f4
a4=f4
a5=f4
a6=f4
a7=f4
a8=f4
a9=f4
b0=f4
b1=f4
b2=f4
b3=f4
b4=!1
if(s){b5=f5.a
b6=b5[0]
b7=0===b6
if(b7){r=b5[9]
p=A.m(r)
if(p){A.j(r)
q=b5[2]
n=typeof q=="string"
if(n){A.E(q)
o=b5[7]
b8=t.p
if(b8.b(o)){b8.a(o)
b9=b5[11]
l=A.bc(b9)
if(l){A.aS(b9)
m=b5[1]
j=A.m(m)
if(j){A.j(m)
k=b5[12]
h=A.m(k)
if(h){A.j(k)
i=b5[8]
f=A.m(i)
if(f){A.j(i)
g=b5[6]
d=A.m(g)
if(d){A.j(g)
e=b5[5]
b=A.m(e)
if(b){A.j(e)
c=b5[10]
a0=A.m(c)
if(a0){A.j(c)
a=b5[3]
a2=A.m(a)
if(a2){A.j(a)
a1=b5[4]
b4=A.m(a1)
b3=a}b2=c}b1=e}b0=g}a9=i}a8=k}a7=m}a6=b9}a5=o}a4=q}a3=r}}}else{b6=f4
b7=!1}if(b4){b4=[0,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,A.j(a2?a1:f5.a[4])]
break A}c0=f4
c1=!1
a3=f4
a4=f4
c2=f4
c3=f4
a5=f4
a6=f4
c4=f4
a7=f4
a8=f4
c5=f4
c6=f4
a9=f4
b0=f4
b1=f4
b2=f4
b3=f4
c7=f4
c8=f4
c9=f4
d0=f4
d1=f4
d2=f4
b4=!1
if(t.es.b(f5)){d3=!0
d4=!0
d5=!0
if(s)b5=b6
else{b6=f5.a[0]
b5=b6
s=!0}if(4===b5){if(b7)b5=r
else{r=f5.a[14]
b5=r
b7=d3}if(A.m(b5)){if(b7)b5=r
else{r=f5.a[14]
b5=r
b7=d3}A.j(b5)
if(p)b8=q
else{q=f5.a[7]
b8=q
p=d4}if(typeof b8=="string"){if(p)b8=q
else{q=f5.a[7]
b8=q
p=d4}A.E(b8)
d6=f5.a
d7=d6[18]
if(A.m(d7)){A.j(d7)
d8=d6[16]
if(A.m(d8)){A.j(d8)
if(n)d9=o
else{o=d6[12]
d9=o
n=!0}e0=t.p
if(e0.b(d9)){a5=e0.a(n?o:d6[12])
e1=d6[22]
if(A.m(e1)){A.j(e1)
e2=d6[1]
if(A.m(e2)){A.j(e2)
if(l)d9=m
else{m=d6[6]
d9=m
l=!0}if(A.m(d9)){a7=A.j(l?m:d6[6])
if(j)d9=k
else{k=d6[23]
d9=k
j=d5}if(A.m(d9)){if(j)d9=k
else{k=d6[23]
d9=k
j=d5}A.j(d9)
e3=d6[19]
if(A.m(e3)){A.j(e3)
e4=d6[17]
if(A.m(e4)){A.j(e4)
if(h)e0=i
else{i=d6[13]
e0=i
h=!0}if(A.m(e0)){a9=A.j(h?i:d6[13])
if(f)e0=g
else{g=d6[11]
e0=g
f=!0}if(A.m(e0)){b0=A.j(f?g:d6[11])
if(d)e0=e
else{e=d6[10]
e0=e
d=!0}if(A.m(e0)){b1=A.j(d?e:d6[10])
if(b)e0=c
else{c=d6[20]
e0=c
b=!0}if(A.m(e0)){b2=A.j(b?c:d6[20])
if(a0)e0=a
else{a=d6[8]
e0=a
a0=!0}if(A.m(e0)){b3=A.j(a0?a:d6[8])
if(a2)e0=a1
else{a1=d6[9]
e0=a1
a2=!0}if(A.m(e0)){c7=A.j(a2?a1:d6[9])
e5=d6[4]
if(A.m(e5)){A.j(e5)
e6=d6[5]
if(A.m(e6)){A.j(e6)
e7=d6[3]
if(A.m(e7)){A.j(e7)
e8=d6[2]
if(A.m(e8)){A.j(e8)
e9=d6[21]
c1=A.m(e9)
if(c1){A.j(e9)
c0=d6[15]
b4=t.nh.b(c0)
d2=e9}d1=e8}d0=e7}c9=e6}c8=e5}}}}}}}c6=e4}c5=e3}a8=d9}}c4=e2}a6=e1}}c3=d8}c2=d7}a4=b8}a3=b5}}}if(b4){b4=c1?c0:f5.a[15]
b4=[4,a3,a4,c2,c3,a5,a6,c4,a7,a8,c5,c6,a9,b0,b1,b2,b3,c7,c8,c9,d0,d1,d2,t.nh.a(b4)]
break A}f0=f4
f1=!1
a3=f4
b4=!1
if(t.k2.b(f5)){d3=!0
if(s)b5=b6
else{b6=f5.a
b5=b6
s=!0}if(1===b5){if(b7)b5=r
else{r=f5.c
b5=r
b7=d3}f1=A.m(b5)
if(f1){if(b7)b5=r
else{r=f5.c
b5=r
b7=d3}A.j(b5)
f0=f5.b
b4=typeof f0=="string"
a3=b5}}}if(b4){b4=[1,a3,A.E(f1?f0:f5.b)]
break A}f2=f4
f3=!1
a3=f4
b4=!1
if(t.c6.b(f5)){if(s)b5=b6
else{b6=f5.a
b5=b6
s=!0}if(3===b5){if(b7)b5=r
else{r=f5.c
b5=r
b7=!0}f3=A.m(b5)
if(f3){a3=A.j(b7?r:f5.c)
f2=f5.b
b4=typeof f2=="string"}}}if(b4){b4=[3,a3,A.E(f3?f2:f5.b)]
break A}a4=f4
b4=!1
if(t.b1.b(f5))if(2===(s?b6:f5.a)){if(p)b5=q
else{q=f5.b
b5=q
p=!0}if(typeof b5=="string"){a4=A.E(p?q:f5.b)
if(j)b4=k
else{k=f5.c
b4=k
j=!0}b4=A.m(b4)}}if(b4){b4=[2,a4,A.j(j?k:f5.c)]
break A}b4=A.C(A.aJ("Unsupported raster worker reply",f4))}return A.jr(b4)},
dD:function dD(a){this.a=a},
mD(a,b,c){var s
if(c<=0||b<=1)return 0
s=b-1
return B.b.E(B.c.aE(Math.min(a*c,s)),0,s)},
mq(a,b,c,d,e,f){var s=Math.max(0,c-1),r=Math.max(0,d-1),q=Math.min(a,e+2),p=Math.min(b,f+2),o=a<=64?8:16,n=b<=64?8:16,m=Math.min(a,B.b.a_(q-s+o-1,o)*o),l=Math.min(b,B.b.a_(p-r+n-1,n)*n)
return new A.dX([l,m,Math.min(s,a-m),Math.min(r,b-l)])},
qu(c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4={},a5=t.S,a6=t.fK,a7=A.e([],a6),a8=A.cx(32,512),a9=A.cx(32,512),b0=A.cx(32,512),b1=A.cx(32,512),b2=A.cx(32,512),b3=t.hL,b4=A.e([],b3),b5=A.e([],b3),b6=A.e([],b3),b7=A.e([],b3),b8=A.e([],b3),b9=A.e([],b3),c0=t.fa,c1=A.e([],c0),c2=A.e([],t.n1),c3=A.e([],c0),c4=A.e([],t.fe),c5=t.n,c6=A.e([],c5)
c5=A.e([],c5)
s=new Float64Array(256)
r=A.e([],a6)
q=A.e([],b3)
b3=A.e([],b3)
p=A.e([],a6)
a6=A.e([],a6)
o=A.e([],t.dI)
c0=A.e([],c0)
n=new Float64Array(4)
m=new Float64Array(4)
l=new Float64Array(6)
k=new Int32Array(64)
j=new Float64Array(32)
i=new Int32Array(32)
h=new Int32Array(128)
g=A.e([],t.gs)
f=$.l!=null
e=new A.fM(f,null,new A.ah(t.ng),A.M(a5,t.fd),4194304,a7,a8,a9,b0,b1,b2,b4,b5,b6,b7,b8,b9,c1,c2,c3,c4,c6,c5,new A.bD(s),!1,r,q,b3,p,a6,o,new A.ah(t.hf),new A.ah(t.dl),new A.ah(t.eG),A.M(a5,t.E),c0,n,m,l,k,j,i,h,g)
a6=t.N
d=A.M(a6,a6)
a7=new Uint8Array(36)
a8=new Uint8Array(16)
a9=new Uint8Array(65536)
b0=new Uint32Array(0)
b1=new Uint8Array(0)
b2=new Uint32Array(0)
b3=new Uint8Array(0)
c=new A.fl(null,2,A.M(a6,t.aP),A.lh(a6),A.M(a6,t.bQ),a7,a8,a9,b0,b1,b2,b3)
a7=new Int32Array(16384)
b=new A.fv(a7,new Uint8Array(131072))
a=A.M(a6,t.fE)
a0=A.M(a6,t.hs)
a1=A.M(a6,a5)
a2=new A.fX()
$.kS()
a5=$.kg.$0()
a2.a=a5
a2.b=null
a3=A.fD(65536)
a4.a=new Uint32Array(0)
a4.b=0
a4.c=new Uint8Array(0)
a4.d=new Uint32Array(0)
a4.e=null
a5=new A.jM(a2)
a6=new A.jL(a4,a3)
a7=new A.jO(a3)
a8=new A.jP(a4,a3)
a9=new A.jY(a,a1,a0)
b0=new A.jR(a,a0,c,a1,e)
b1=new A.jX(d,c7)
b2=c7.a
new A.cD(b2,A.p(b2).i("cD<1>")).ig(new A.jI(a4,c,a,a0,a1,e,a3,c7,new A.jQ(a,e,a0,a1,d),d,a9,a6,a7,a8,b0,b1,a2,a5,b,new A.jS(c7,c,new A.jK(),new A.jN(),a8,b0,a6,a3,a9,a,b1,b,a2,e,a5,a7)))},
jM:function jM(a){this.a=a},
jL:function jL(a,b){this.a=a
this.b=b},
jO:function jO(a){this.a=a},
jK:function jK(){},
jN:function jN(){},
jP:function jP(a,b){this.a=a
this.b=b},
jY:function jY(a,b,c){this.a=a
this.b=b
this.c=c},
jZ:function jZ(a,b){this.a=a
this.b=b},
jR:function jR(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jQ:function jQ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jX:function jX(a,b){this.a=a
this.b=b},
jS:function jS(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
jW:function jW(a){this.a=a},
jU:function jU(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
_.z=k},
jT:function jT(a,b,c,d,e,f,g,h,i,j){var _=this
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
jV:function jV(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
_.z=k},
jI:function jI(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){var _=this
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
jJ:function jJ(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
f8(a,b){var s=0,r=A.j_(t.p),q,p,o,n,m,l,k,j
var $async$f8=A.jn(function(c,d){if(c===1)return A.iQ(d,r)
for(;;)switch(s){case 0:l=v.G
k=A.B(A.B(A.B(A.B(new l.Blob(A.e([a],t.aA))).stream()).pipeThrough(A.B(new l.DecompressionStream("gzip")))).getReader())
j=new A.hg(A.e([],t.bs))
l=t.eo,p=t.m,o=0
case 3:s=5
return A.ce(A.fe(A.B(k.read()),p),$async$f8)
case 5:n=d
if(A.aS(n.done)){s=4
break}m=l.a(n.value)
if(m==null)m=null
if(m==null||m.length===0){s=3
break}o+=m.length
s=o>b?6:7
break
case 6:s=8
return A.ce(A.fe(A.B(k.cancel()),t.U),$async$f8)
case 8:throw A.i(B.X)
case 7:j.j(0,m)
s=3
break
case 4:q=j.iy()
s=1
break
case 1:return A.iR(q,r)}})
return A.iS($async$f8,r)},
qk(){var s,r,q=null,p={},o=new A.hB(new A.cC(q,q,q,q,t.cI))
p.a=!1
p.b=0
p.c=A.lc(q,t.H)
s=A.B(v.G.self)
p=new A.jB(p,new A.jC(p,o),o)
if(typeof p=="function")A.C(A.aJ("Attempting to rewrap a JS function.",q))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.p0,p)
r[$.kP()]=p
s.onmessage=r},
jC:function jC(a,b){this.a=a
this.b=b},
jB:function jB(a,b,c){this.a=a
this.b=b
this.c=c},
jA:function jA(a,b,c){this.a=a
this.b=b
this.c=c},
hB:function hB(a){this.a=a},
mE(a){return v.mangledGlobalNames[a]},
mn(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=c-7
for(s=a.length,r=b,q=0;r<g;){if(!(r>=0&&r<s))return A.a(a,r)
p=a[r]
o=r+1
if(!(o<s))return A.a(a,o)
o=a[o]
n=r+2
if(!(n<s))return A.a(a,n)
n=a[n]
m=r+3
if(!(m<s))return A.a(a,m)
m=a[m]
l=r+4
if(!(l<s))return A.a(a,l)
l=a[l]
k=r+5
if(!(k<s))return A.a(a,k)
k=a[k]
j=r+6
if(!(j<s))return A.a(a,j)
j=a[j]
i=r+7
if(!(i<s))return A.a(a,i)
q=(q|p|o|n|m|l|k|j|a[i])>>>0
r+=8}for(;r<c;r=h){h=r+1
if(!(r>=0&&r<s))return A.a(a,r)
q=(q|a[r])>>>0}return q!==0},
pg(a,b,c){var s,r,q,p,o,n,m,l=c-3
for(s=a.length,r=0;r<l;){q=b+r
if(!(q>=0&&q<s))return A.a(a,q)
p=a[q]
o=q+1
if(!(o<s))return A.a(a,o)
o=a[o]
n=q+2
if(!(n<s))return A.a(a,n)
n=a[n]
m=q+3
if(!(m<s))return A.a(a,m)
if((p|o|n|a[m])>>>0!==0){if(p!==0)return r
if(o!==0)return r+1
if(n!==0)return r+2
return r+3}r+=4}while(r<c){p=b+r
if(!(p>=0&&p<s))return A.a(a,p)
if(a[p]!==0)return r;++r}return c},
pf(a,b,c,d){var s,r,q,p,o,n,m=c-1,l=d+3
for(s=a.length;m>l;){r=b+m
if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
p=r-1
if(!(p>=0))return A.a(a,p)
p=a[p]
o=r-2
if(!(o>=0))return A.a(a,o)
o=a[o]
n=r-3
if(!(n>=0))return A.a(a,n)
if((q|p|o|a[n])>>>0!==0){if(q!==0)return m
if(p!==0)return m-1
if(o!==0)return m-2
return m-3}m-=4}while(m>d){q=b+m
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]!==0)return m;--m}return d},
mw(a,b,c,d){var s,r,q,p,o,n,m
if(b<=0||c<=0||d<0||d+b*c>a.length)return new A.bw([!0,0,0,0,0])
for(s=0;s<c;){r=d+s*b
if(A.mn(a,r,r+b))break;++s}if(s===c)return new A.bw([!0,0,0,0,0])
q=c-1
while(q>s){r=d+q*b
if(A.mn(a,r,r+b))break;--q}p=b-1
o=s
n=p
m=0
for(;;){if(!(o<=q)){p=n
break}r=d+o*b
if(n>0)n=A.pg(a,r,n)
if(m<p)m=A.pf(a,r,b,m)
if(n===0&&m===p){p=n
break}++o}return new A.bw([!1,m,q,p,s])},
kJ(a,b,c,d,e,f,g,h,i,j){var s,r
for(s=0;s<j;++s){r=e+s*f
B.j.X(d,r,r+i,a,b+(h+s)*c+g)}},
pI(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
for(s=a5.length,r=a7.length,q=0;p=q+256,p<=a9;){for(o=0;q<p;q+=8){n=a6+q
m=a8+q
if(!(n>=0&&n<s))return A.a(a5,n)
l=a5[n]
if(!(m>=0&&m<r))return A.a(a7,m)
k=a7[m]
j=n+1
if(!(j<s))return A.a(a5,j)
j=a5[j]
i=m+1
if(!(i<r))return A.a(a7,i)
i=a7[i]
h=n+2
if(!(h<s))return A.a(a5,h)
h=a5[h]
g=m+2
if(!(g<r))return A.a(a7,g)
g=a7[g]
f=n+3
if(!(f<s))return A.a(a5,f)
f=a5[f]
e=m+3
if(!(e<r))return A.a(a7,e)
e=a7[e]
d=n+4
if(!(d<s))return A.a(a5,d)
d=a5[d]
c=m+4
if(!(c<r))return A.a(a7,c)
c=a7[c]
b=n+5
if(!(b<s))return A.a(a5,b)
b=a5[b]
a=m+5
if(!(a<r))return A.a(a7,a)
a=a7[a]
a0=n+6
if(!(a0<s))return A.a(a5,a0)
a0=a5[a0]
a1=m+6
if(!(a1<r))return A.a(a7,a1)
a1=a7[a1]
a2=n+7
if(!(a2<s))return A.a(a5,a2)
a2=a5[a2]
a3=m+7
if(!(a3<r))return A.a(a7,a3)
o=(o|l^k|j^i|h^g|f^e|d^c|b^a|a0^a1|a2^a7[a3])>>>0}if(o!==0)return!1}a4=a9-7
for(o=0;q<a4;){n=a6+q
m=a8+q
if(!(n>=0&&n<s))return A.a(a5,n)
p=a5[n]
if(!(m>=0&&m<r))return A.a(a7,m)
l=a7[m]
k=n+1
if(!(k<s))return A.a(a5,k)
k=a5[k]
j=m+1
if(!(j<r))return A.a(a7,j)
j=a7[j]
i=n+2
if(!(i<s))return A.a(a5,i)
i=a5[i]
h=m+2
if(!(h<r))return A.a(a7,h)
h=a7[h]
g=n+3
if(!(g<s))return A.a(a5,g)
g=a5[g]
f=m+3
if(!(f<r))return A.a(a7,f)
f=a7[f]
e=n+4
if(!(e<s))return A.a(a5,e)
e=a5[e]
d=m+4
if(!(d<r))return A.a(a7,d)
d=a7[d]
c=n+5
if(!(c<s))return A.a(a5,c)
c=a5[c]
b=m+5
if(!(b<r))return A.a(a7,b)
b=a7[b]
a=n+6
if(!(a<s))return A.a(a5,a)
a=a5[a]
a0=m+6
if(!(a0<r))return A.a(a7,a0)
a0=a7[a0]
a1=n+7
if(!(a1<s))return A.a(a5,a1)
a1=a5[a1]
a2=m+7
if(!(a2<r))return A.a(a7,a2)
o=(o|p^l|k^j|i^h|g^f|e^d|c^b|a^a0|a1^a7[a2])>>>0
q+=8}while(q<a9){p=a6+q
if(!(p>=0&&p<s))return A.a(a5,p)
p=a5[p]
l=a8+q
if(!(l>=0&&l<r))return A.a(a7,l)
o=(o|p^a7[l])>>>0;++q}return o===0},
mB(a,b,c,d,e){if(e<=0)return!0
if(b<0||d<0||b+e>a.length||d+e>c.length)return!1
return A.pI(a,b,c,d,e)}},B={}
var w=[A,J,B]
var $={}
A.k7.prototype={}
J.eq.prototype={
I(a,b){return a===b},
gV(a){return A.dp(a)},
v(a){return"Instance of '"+A.eD(a)+"'"},
ga0(a){return A.ck(A.kx(this))}}
J.d6.prototype={
v(a){return String(a)},
da(a,b){return b||a},
gV(a){return a?519018:218159},
ga0(a){return A.ck(t.y)},
$iH:1,
$io:1}
J.d8.prototype={
I(a,b){return null==b},
v(a){return"null"},
gV(a){return 0},
$iH:1}
J.d9.prototype={$ia_:1}
J.bE.prototype={
gV(a){return A.nR(a)},
v(a){return String(a)}}
J.eC.prototype={}
J.cA.prototype={}
J.bg.prototype={
v(a){var s=a[$.mG()]
if(s==null)s=a[$.kP()]
if(s==null)return this.f4(a)
return"JavaScript function for "+J.bX(s)},
$ic_:1}
J.cs.prototype={
gV(a){return 0},
v(a){return String(a)}}
J.ct.prototype={
gV(a){return 0},
v(a){return String(a)}}
J.u.prototype={
j(a,b){A.a6(a).c.a(b)
a.$flags&1&&A.c(a,29)
a.push(b)},
bi(a,b){a.$flags&1&&A.c(a,"removeAt",1)
if(b<0||b>=a.length)throw A.i(A.lo(b,null))
return a.splice(b,1)[0]},
an(a,b){var s
A.a6(a).i("n<1>").a(b)
a.$flags&1&&A.c(a,"addAll",2)
if(Array.isArray(b)){this.fk(a,b)
return}for(s=J.co(b);s.u();)a.push(s.gD())},
fk(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.i(A.aU(a))
for(r=0;r<s;++r)a.push(b[r])},
k(a){a.$flags&1&&A.c(a,"clear","clear")
a.length=0},
aK(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
f2(a,b,c){var s=a.length
if(b>s)throw A.i(A.at(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.i(A.at(c,b,s,"end",null))
if(b===c)return A.e([],A.a6(a))
return A.e(a.slice(b,c),A.a6(a))},
ga4(a){if(a.length>0)return a[0]
throw A.i(A.aW())},
gak(a){var s=a.length
if(s>0)return a[s-1]
throw A.i(A.aW())},
gab(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.i(A.aW())
throw A.i(A.k5())},
aO(a,b,c){a.$flags&1&&A.c(a,18)
A.bl(b,c,a.length)
a.splice(b,c-b)},
aD(a,b,c,d){var s
a.$flags&2&&A.c(a,"fillRange")
A.bl(b,c,a.length)
A.a6(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
ao(a,b){var s,r
A.a6(a).i("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.i(A.aU(a))}return!1},
ae(a,b){var s,r
A.a6(a).i("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.i(A.aU(a))}return!0},
aG(a,b){var s,r,q,p,o,n=A.a6(a)
n.i("b(1,1)?").a(b)
a.$flags&2&&A.c(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.pp()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.c2()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cY(b,2))
if(p>0)this.hh(a,p)},
dh(a){return this.aG(a,null)},
hh(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
gL(a){return a.length===0},
gaN(a){return a.length!==0},
v(a){return A.k6(a,"[","]")},
gH(a){return new J.bY(a,a.length,A.a6(a).i("bY<1>"))},
gV(a){return A.dp(a)},
gn(a){return a.length},
sn(a,b){a.$flags&1&&A.c(a,"set length","change the length of")
if(b<0)throw A.i(A.at(b,0,null,"newLength",null))
if(b>a.length)A.a6(a).c.a(null)
a.length=b},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.i(A.fd(a,b))
return a[b]},
m(a,b,c){A.a6(a).c.a(c)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))throw A.i(A.fd(a,b))
a[b]=c},
$iw:1,
$in:1,
$ix:1}
J.er.prototype={
iF(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.eD(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.fp.prototype={}
J.bY.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.T(q)
throw A.i(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iaa:1}
J.cr.prototype={
a6(a,b){var s
A.e9(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gd_(b)
if(this.gd_(a)===s)return 0
if(this.gd_(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gd_(a){return a===0?1/a<0:a<0},
F(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.i(A.bK(""+a+".toInt()"))},
bI(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.i(A.bK(""+a+".ceil()"))},
aE(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.i(A.bK(""+a+".floor()"))},
N(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.i(A.bK(""+a+".round()"))},
eN(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
E(a,b,c){if(this.a6(b,c)>0)throw A.i(A.jp(b))
if(this.a6(a,b)<0)return b
if(this.a6(a,c)>0)return c
return a},
v(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gV(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a1(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a_(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.e7(a,b)},
Y(a,b){return(a|0)===a?a/b|0:this.e7(a,b)},
e7(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.i(A.bK("Result of truncating division is "+A.A(s)+": "+A.A(a)+" ~/ "+b))},
az(a,b){if(b<0)throw A.i(A.jp(b))
return b>31?0:a<<b>>>0},
e1(a,b){return b>31?0:a<<b>>>0},
J(a,b){var s
if(a>0)s=this.hp(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
hp(a,b){return b>31?0:a>>>b},
df(a,b){if(b<0)throw A.i(A.jp(b))
return this.e2(a,b)},
e2(a,b){if(b>31)return 0
return a>>>b},
ga0(a){return A.ck(t.r)},
$ibe:1,
$ih:1,
$iaA:1}
J.d7.prototype={
aQ(a,b){var s=this.az(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
ga0(a){return A.ck(t.S)},
$iH:1,
$ib:1}
J.es.prototype={
ga0(a){return A.ck(t.i)},
$iH:1}
J.c0.prototype={
f0(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
c5(a,b,c){return a.substring(b,A.bl(b,c,a.length))},
f3(a,b){return this.c5(a,b,null)},
iC(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.nx(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.ny(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
P(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.i(B.Q)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
a6(a,b){var s
A.E(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
v(a){return a},
gV(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga0(a){return A.ck(t.N)},
gn(a){return a.length},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.i(A.fd(a,b))
return a[b]},
$iH:1,
$ibe:1,
$ifI:1,
$iq:1}
A.hg.prototype={
j(a,b){t.L.a(b)
B.a.j(this.b,b)
this.a=this.a+b.length},
iy(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.mW()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.k(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.T)(s),++o,p=m){n=s[o]
m=p+n.length
B.l.A(q,p,m,n)}l.a=0
B.a.k(s)
return q},
gn(a){return this.a}}
A.bi.prototype={
v(a){return"LateInitializationError: "+this.a}}
A.jE.prototype={
$0(){return A.lc(null,t.H)},
$S:34}
A.fW.prototype={}
A.w.prototype={}
A.ai.prototype={
gH(a){var s=this
return new A.c2(s,s.gn(s),A.p(s).i("c2<ai.E>"))},
gL(a){return this.gn(this)===0},
eK(a,b,c){var s=A.p(this)
return new A.a2(this,s.S(c).i("1(ai.E)").a(b),s.i("@<ai.E>").S(c).i("a2<1,2>"))}}
A.c2.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=J.G(q),o=p.gn(q)
if(r.b!==o)throw A.i(A.aU(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.aK(q,s);++r.c
return!0},
$iaa:1}
A.c3.prototype={
gH(a){return new A.dc(J.co(this.a),this.b,A.p(this).i("dc<1,2>"))},
gn(a){return J.am(this.a)},
gL(a){return J.ee(this.a)}}
A.d2.prototype={$iw:1}
A.dc.prototype={
u(){var s=this,r=s.b
if(r.u()){s.a=s.c.$1(r.gD())
return!0}s.a=null
return!1},
gD(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iaa:1}
A.a2.prototype={
gn(a){return J.am(this.a)},
aK(a,b){return this.b.$1(J.n8(this.a,b))}}
A.dz.prototype={
gH(a){return new A.dA(J.co(this.a),this.b,this.$ti.i("dA<1>"))}}
A.dA.prototype={
u(){var s,r
for(s=this.a,r=this.b;s.u();)if(r.$1(s.gD()))return!0
return!1},
gD(){return this.a.gD()},
$iaa:1}
A.dB.prototype={
gH(a){return new A.dC(J.co(this.a),this.$ti.i("dC<1>"))}}
A.dC.prototype={
u(){var s,r
for(s=this.a,r=this.$ti.c;s.u();)if(r.b(s.gD()))return!0
return!1},
gD(){return this.$ti.c.a(this.a.gD())},
$iaa:1}
A.Y.prototype={
cB(a,b){return A.C(A.bK("Cannot "+b+" a fixed-length list"))},
sn(a,b){this.cB(a,"change the length of")},
j(a,b){A.bB(a).i("Y.E").a(b)
return this.cB(a,"add to")},
bi(a,b){return this.cB(a,"remove from")}}
A.dQ.prototype={$r:"+(1)",$s:1}
A.dR.prototype={$r:"+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(1,2,3,4,5,6,7,8,9,10)",$s:22}
A.dS.prototype={$r:"+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(1,2,3,4,5,6,7,8,9,10,11,12)",$s:23}
A.dT.prototype={$r:"+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13)",$s:24}
A.X.prototype={$r:"+(1,2)",$s:2}
A.bO.prototype={$r:"+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24)",$s:25}
A.cI.prototype={$r:"+calls,copiedBytes(1,2)",$s:3}
A.dU.prototype={$r:"+lastTouch,requiredFrames(1,2)",$s:5}
A.b6.prototype={$r:"+(1,2,3)",$s:6}
A.dV.prototype={$r:"+contentKey,requestId(1,2,3)",$s:7}
A.cJ.prototype={$r:"+entryKey,workerRamBytes(1,2,3)",$s:8}
A.dW.prototype={$r:"+fpHi,fpLo,writtenWords(1,2,3)",$s:11}
A.cc.prototype={$r:"+message,requestId(1,2,3)",$s:9}
A.cK.prototype={$r:"+requestId,workerRamBytes(1,2,3)",$s:10}
A.bv.prototype={$r:"+(1,2,3,4)",$s:12}
A.cL.prototype={$r:"+aliased,entryDiskBytes,fpHi,fpLo(1,2,3,4)",$s:14}
A.cd.prototype={$r:"+bytes,contentKey,options(1,2,3,4)",$s:13}
A.dX.prototype={$r:"+height,width,x,y(1,2,3,4)",$s:15}
A.dY.prototype={$r:"+(1,2,3,4,5)",$s:16}
A.cM.prototype={$r:"+compressedBytes,crc31,entryDiskBytes,fpHi,fpLo(1,2,3,4,5)",$s:18}
A.dZ.prototype={$r:"+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(1,2,3,4,5)",$s:17}
A.bw.prototype={$r:"+isEmpty,maxX,maxY,minX,minY(1,2,3,4,5)",$s:19}
A.bP.prototype={$r:"+(1,2,3,4,5,6)",$s:20}
A.bQ.prototype={$r:"+bytes,codec,fpHi,fpLo,maxX,maxY,minX,minY,words(1,2,3,4,5,6,7,8,9)",$s:21}
A.dI.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iaa:1}
A.d1.prototype={
j(a,b){A.p(this).c.a(b)
A.nn()}}
A.U.prototype={
gn(a){return this.b},
gL(a){return this.b===0},
gH(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.dI(s,s.length,r.$ti.i("dI<1>"))},
b0(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.fK.prototype={
$0(){return B.c.aE(1000*this.a.now())},
$S:2}
A.du.prototype={}
A.h4.prototype={
ap(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.dn.prototype={
v(a){return"Null check operator used on a null value"}}
A.eu.prototype={
v(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.eQ.prototype={
v(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fH.prototype={
v(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.d3.prototype={}
A.e1.prototype={
v(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ib_:1}
A.bC.prototype={
v(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.mF(r==null?"unknown":r)+"'"},
$ic_:1,
giI(){return this},
$C:"$1",
$R:1,
$D:null}
A.eg.prototype={$C:"$0",$R:0}
A.eh.prototype={$C:"$2",$R:2}
A.eN.prototype={}
A.eJ.prototype={
v(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.mF(s)+"'"}}
A.cq.prototype={
I(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cq))return!1
return this.$_target===b.$_target&&this.a===b.a},
gV(a){return(A.jF(this.a)^A.dp(this.$_target))>>>0},
v(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.eD(this.a)+"'")}}
A.eI.prototype={
v(a){return"RuntimeError: "+this.a}}
A.f6.prototype={
v(a){return"Assertion failed: Reached dead code"}}
A.bh.prototype={
gn(a){return this.a},
gL(a){return this.a===0},
gaN(a){return this.a!==0},
gaj(){return new A.a9(this,A.p(this).i("a9<1>"))},
gez(){return new A.aX(this,A.p(this).i("aX<1,2>"))},
aJ(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.i9(a)},
i9(a){var s=this.d
if(s==null)return!1
return this.be(this.dF(s,a),a)>=0},
an(a,b){A.p(this).i("aj<1,2>").a(b).aM(0,new A.fq(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.ia(b)},
ia(a){var s,r,q=this.d
if(q==null)return null
s=this.dF(q,a)
r=this.be(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q,p,o,n,m=this,l=A.p(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.dk(s==null?m.b=m.cm():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.dk(r==null?m.c=m.cm():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.cm()
p=m.bY(b)
o=q[p]
if(o==null)q[p]=[m.c7(b,c)]
else{n=m.be(o,b)
if(n>=0)o[n].b=c
else o.push(m.c7(b,c))}}},
ip(a,b){var s,r,q=this,p=A.p(q)
p.c.a(a)
p.i("2()").a(b)
if(q.aJ(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.m(0,a,r)
return r},
C(a,b){var s=this
if(typeof b=="string")return s.dl(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.dl(s.c,b)
else return s.ib(b)},
ib(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bY(a)
r=n[s]
q=o.be(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.dm(p)
if(r.length===0)delete n[s]
return p.b},
k(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.c6()}},
aM(a,b){var s,r,q=this
A.p(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.i(A.aU(q))
s=s.c}},
dk(a,b,c){var s,r=A.p(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.c7(b,c)
else s.b=c},
dl(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.dm(s)
delete a[b]
return s.b},
c6(){this.r=this.r+1&1073741823},
c7(a,b){var s=this,r=A.p(s),q=new A.fu(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.c6()
return q},
dm(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.c6()},
bY(a){return J.aC(a)&1073741823},
dF(a,b){return a[this.bY(b)]},
be(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.k(a[r].a,b))return r
return-1},
v(a){return A.lj(this)},
cm(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ik9:1}
A.fq.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.p(this.a).i("~(1,2)")}}
A.fu.prototype={}
A.a9.prototype={
gn(a){return this.a.a},
gL(a){return this.a.a===0},
gH(a){var s=this.a
return new A.db(s,s.r,s.e,this.$ti.i("db<1>"))}}
A.db.prototype={
gD(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.i(A.aU(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iaa:1}
A.c1.prototype={
gn(a){return this.a.a},
gL(a){return this.a.a===0},
gH(a){var s=this.a
return new A.ad(s,s.r,s.e,this.$ti.i("ad<1>"))}}
A.ad.prototype={
gD(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.i(A.aU(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iaa:1}
A.aX.prototype={
gn(a){return this.a.a},
gL(a){return this.a.a===0},
gH(a){var s=this.a
return new A.da(s,s.r,s.e,this.$ti.i("da<1,2>"))}}
A.da.prototype={
gD(){var s=this.d
s.toString
return s},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.i(A.aU(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aK(s.a,s.b,r.$ti.i("aK<1,2>"))
r.c=s.c
return!0}},
$iaa:1}
A.ah.prototype={
bY(a){return A.jF(a)&1073741823},
be(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.jv.prototype={
$1(a){return this.a(a)},
$S:101}
A.jw.prototype={
$2(a,b){return this.a(a,b)},
$S:44}
A.jx.prototype={
$1(a){return this.a(A.E(a))},
$S:87}
A.F.prototype={
v(a){return this.e9(!1)},
e9(a){var s,r,q,p,o,n=this.fJ(),m=this.b4(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.ln(o):l+A.A(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fJ(){var s,r=this.$s
while($.ix.length<=r)B.a.j($.ix,null)
s=$.ix[r]
if(s==null){s=this.fv()
B.a.m($.ix,r,s)}return s},
fv(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.e(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(k,q,r[s])}}return A.li(k,t.K)}}
A.bN.prototype={
b4(){return[this.a,this.b]},
I(a,b){if(b==null)return!1
return b instanceof A.bN&&this.$s===b.$s&&J.k(this.a,b.a)&&J.k(this.b,b.b)},
gV(a){return A.eA(this.$s,this.a,this.b,B.m)}}
A.cH.prototype={
b4(){return[this.a]},
I(a,b){if(b==null)return!1
return b instanceof A.cH&&this.$s===b.$s&&J.k(this.a,b.a)},
gV(a){return A.eA(this.$s,this.a,B.m,B.m)}}
A.b5.prototype={
b4(){return[this.a,this.b,this.c]},
I(a,b){var s=this
if(b==null)return!1
return b instanceof A.b5&&s.$s===b.$s&&J.k(s.a,b.a)&&J.k(s.b,b.b)&&J.k(s.c,b.c)},
gV(a){var s=this
return A.eA(s.$s,s.a,s.b,s.c)}}
A.af.prototype={
b4(){return this.a},
I(a,b){if(b==null)return!1
return b instanceof A.af&&this.$s===b.$s&&A.oD(this.a,b.a)},
gV(a){return A.eA(this.$s,A.nL(this.a),B.m,B.m)}}
A.et.prototype={
v(a){return"RegExp/"+this.a+"/"+this.b.flags},
gfY(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.lf(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
eC(a){var s=this.b.exec(a)
if(s==null)return null
return new A.dL(s)},
hE(a,b,c){var s=b.length
if(c>s)throw A.i(A.at(c,0,s,null,null))
return new A.eR(this,b,c)},
eh(a,b){return this.hE(0,b,0)},
fI(a,b){var s,r=this.gfY()
if(r==null)r=A.ba(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.dL(s)},
$ifI:1,
$inV:1}
A.dL.prototype={
h(a,b){var s
A.j(b)
s=this.b
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
$ieE:1}
A.eR.prototype={
gH(a){return new A.cB(this.a,this.b,this.c)}}
A.cB.prototype={
gD(){var s=this.d
return s==null?t.d.a(s):s},
u(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.fI(l,s)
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
A.hh.prototype={
aW(){var s=this.b
if(s===this)throw A.i(new A.bi("Local '' has not been initialized."))
return s},
scU(a){if(this.b!==this)throw A.i(new A.bi("Local '' has already been initialized."))
this.b=a}}
A.bF.prototype={
ga0(a){return B.aW},
ek(a,b,c){A.cf(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
ej(a,b,c){A.cf(a,b,c)
if(c==null)c=B.b.Y(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
ei(a,b,c){A.cf(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iH:1,
$ibF:1}
A.cu.prototype={$icu:1}
A.dk.prototype={
gbH(a){if(((a.$flags|0)&2)!==0)return new A.iJ(a.buffer)
else return a.buffer},
fU(a,b,c,d){var s=A.at(b,0,c,d,null)
throw A.i(s)},
dt(a,b,c,d){if(b>>>0!==b||b>c)this.fU(a,b,c,d)},
$ia0:1}
A.iJ.prototype={
ek(a,b,c){var s=A.ke(this.a,b,c)
s.$flags=3
return s},
ej(a,b,c){var s=A.kd(this.a,b,c)
s.$flags=3
return s},
ei(a,b,c){var s=A.nH(this.a,b,c)
s.$flags=3
return s}}
A.ew.prototype={
ga0(a){return B.aX},
ho(a,b,c,d){return a.setUint32(b,c,d)},
eZ(a,b,c,d){throw A.i(A.bK("Uint64 accessor not supported by dart2js."))},
$iH:1}
A.an.prototype={
gn(a){return a.length},
e0(a,b,c,d,e){var s,r,q=a.length
this.dt(a,b,q,"start")
this.dt(a,c,q,"end")
if(b>c)throw A.i(A.at(b,0,c,null,null))
s=c-b
if(e<0)throw A.i(A.aJ(e,null))
r=d.length
if(r-e<s)throw A.i(A.b0("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaE:1}
A.di.prototype={
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
m(a,b,c){A.Q(c)
a.$flags&2&&A.c(a)
A.by(b,a,a.length)
a[b]=c},
X(a,b,c,d,e){t.id.a(d)
a.$flags&2&&A.c(a,5)
this.e0(a,b,c,d,e)
return},
A(a,b,c,d){return this.X(a,b,c,d,0)},
$iw:1,
$in:1,
$ix:1}
A.dj.prototype={
m(a,b,c){A.j(c)
a.$flags&2&&A.c(a)
A.by(b,a,a.length)
a[b]=c},
X(a,b,c,d,e){t.fm.a(d)
a.$flags&2&&A.c(a,5)
this.e0(a,b,c,d,e)
return},
A(a,b,c,d){return this.X(a,b,c,d,0)},
$iw:1,
$in:1,
$ix:1}
A.cv.prototype={
ga0(a){return B.aY},
$iH:1,
$icv:1,
$iaV:1}
A.de.prototype={
ga0(a){return B.aZ},
$iH:1,
$id4:1}
A.ey.prototype={
ga0(a){return B.b_},
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
$iH:1}
A.df.prototype={
ga0(a){return B.b0},
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
$iH:1,
$ik3:1}
A.dh.prototype={
ga0(a){return B.b1},
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
$iH:1,
$ik4:1}
A.ez.prototype={
ga0(a){return B.b3},
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
$iH:1,
$ikm:1}
A.dl.prototype={
ga0(a){return B.b4},
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
$iH:1,
$ibJ:1}
A.dm.prototype={
ga0(a){return B.b5},
gn(a){return a.length},
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
$iH:1}
A.bk.prototype={
ga0(a){return B.b6},
gn(a){return a.length},
h(a,b){A.j(b)
A.by(b,a,a.length)
return a[b]},
$iH:1,
$ibk:1,
$ibr:1}
A.dM.prototype={}
A.dN.prototype={}
A.dO.prototype={}
A.dP.prototype={}
A.aZ.prototype={
i(a){return A.e8(v.typeUniverse,this,a)},
S(a){return A.lV(v.typeUniverse,this,a)}}
A.f_.prototype={}
A.iH.prototype={
v(a){return A.au(this.a,null)}}
A.eX.prototype={
v(a){return this.a}}
A.cO.prototype={$ibp:1}
A.hc.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:8}
A.hb.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:35}
A.hd.prototype={
$0(){this.a.$0()},
$S:9}
A.he.prototype={
$0(){this.a.$0()},
$S:9}
A.iD.prototype={
f7(a,b){if(self.setTimeout!=null)self.setTimeout(A.cY(new A.iE(this,b),0),a)
else throw A.i(A.bK("`setTimeout()` not found."))}}
A.iE.prototype={
$0(){this.b.$0()},
$S:0}
A.eS.prototype={}
A.iT.prototype={
$1(a){return this.a.$2(0,a)},
$S:7}
A.iU.prototype={
$2(a,b){this.a.$2(1,new A.d3(a,t.l.a(b)))},
$S:31}
A.jo.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:33}
A.aD.prototype={
v(a){return A.A(this.a)},
$iV:1,
gb3(){return this.b}}
A.eV.prototype={
eu(a){var s=this.a
if((s.a&30)!==0)throw A.i(A.b0("Future already completed"))
s.bp(A.po(a,null))}}
A.dE.prototype={}
A.bs.prototype={
ik(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.bD(s,t.iW.a(this.d),a.a,t.y,t.K)},
i6(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.hl(l,q,m,a.b,o,n,t.l)
else p=l.bD(l,t.v.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.av(s))){if((r.c&1)!==0)throw A.i(A.aJ("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.i(A.aJ("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.P.prototype={
d4(a,b,c){var s,r,q,p=this.$ti
p.S(c).i("1/(2)").a(a)
s=$.I
if(s===B.k){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.i(A.k_(b,"onError",u.c))}else{r=p.c
a=s.bB(s,c.i("@<0/>").S(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.pM(b,s)}q=new A.P(s,c.i("P<0>"))
r=b==null?1:3
this.bo(new A.bs(q,r,a,b,p.i("@<1>").S(c).i("bs<1,2>")))
return q},
iz(a,b){return this.d4(a,null,b)},
e8(a,b,c){var s,r=this.$ti
r.S(c).i("1/(2)").a(a)
s=new A.P($.I,c.i("P<0>"))
this.bo(new A.bs(s,19,a,b,r.i("@<1>").S(c).i("bs<1,2>")))
return s},
d7(a){var s,r,q
t.mY.a(a)
s=this.$ti
r=$.I
q=new A.P(r,s)
if(r!==B.k)a=r.bA(r,a,t.z)
this.bo(new A.bs(q,8,a,null,s.i("bs<1,1>")))
return q},
hm(a){this.a=this.a&1|16
this.c=a},
bq(a){this.a=a.a&30|this.a&1
this.c=a.c},
bo(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bo(a)
return}r.bq(s)}q=r.b
q.b8(q,new A.i5(r,a))}},
dU(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.dU(a)
return}m.bq(n)}l.a=m.bC(a)
s=m.b
s.b8(s,new A.i9(l,m))}},
b7(){var s=t.F.a(this.c)
this.c=null
return this.bC(s)},
bC(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
dv(a){var s,r=this
r.$ti.c.a(a)
s=r.b7()
r.a=8
r.c=a
A.c9(r,s)},
fu(a){var s=this.b7()
this.bq(a)
A.c9(this,s)},
br(a){var s=this.b7()
this.hm(a)
A.c9(this,s)},
ft(a,b){A.ba(a)
t.l.a(b)
this.br(new A.aD(a,b))},
c8(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("as<1>").b(a)){this.ds(a)
return}this.fm(a)},
fm(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.b8(s,new A.i7(r,a))},
ds(a){A.ko(this.$ti.i("as<1>").a(a),this,!1)
return},
bp(a){var s
this.a^=2
s=this.b
s.b8(s,new A.i6(this,a))},
$ias:1}
A.i5.prototype={
$0(){A.c9(this.a,this.b)},
$S:0}
A.i9.prototype={
$0(){A.c9(this.b,this.a.a)},
$S:0}
A.i8.prototype={
$0(){A.ko(this.a.a,this.b,!0)},
$S:0}
A.i7.prototype={
$0(){this.a.dv(this.b)},
$S:0}
A.i6.prototype={
$0(){this.a.br(this.b)},
$S:0}
A.ic.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bE(p,t.mY.a(q.d),t.z)}catch(o){s=A.av(o)
r=A.bA(o)
if(k.c&&t.u.a(k.b.a.c).a===s){q=k.a
q.c=t.u.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.k0(q)
n=k.a
n.c=new A.aD(q,p)
q=n}q.b=!0
return}if(j instanceof A.P&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.u.a(j.c)
q.b=!0}return}if(j instanceof A.P){m=k.b.a
l=new A.P(m.b,m.$ti)
j.d4(new A.id(l,m),new A.ie(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.id.prototype={
$1(a){this.a.fu(this.b)},
$S:8}
A.ie.prototype={
$2(a,b){A.ba(a)
t.l.a(b)
this.a.br(new A.aD(a,b))},
$S:38}
A.ib.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.bD(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.av(k)
r=A.bA(k)
q=s
p=r
if(p==null)p=A.k0(q)
o=this.a
o.c=new A.aD(q,p)
o.b=!0}},
$S:0}
A.ia.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.u.a(l.a.a.c)
p=l.b
if(p.a.ik(s)&&p.a.e!=null){p.c=p.a.i6(s)
p.b=!1}}catch(o){r=A.av(o)
q=A.bA(o)
p=t.u.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.k0(p)
m=l.b
m.c=new A.aD(p,n)
p=m}p.b=!0}},
$S:0}
A.eT.prototype={}
A.dw.prototype={
gn(a){var s={},r=new A.P($.I,t.hy)
s.a=0
this.eJ(new A.fY(s,this),!0,new A.fZ(s,r),r.gfs())
return r}}
A.fY.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.i("~(1)")}}
A.fZ.prototype={
$0(){var s=this.b,r=s.$ti,q=r.i("1/").a(this.a.a),p=s.b7()
r.c.a(q)
s.a=8
s.c=q
A.c9(s,p)},
$S:0}
A.e2.prototype={
gh4(){var s,r=this
if((r.b&8)===0)return A.p(r).i("b3<1>?").a(r.a)
s=A.p(r)
return s.i("b3<1>?").a(s.i("e3<1>").a(r.a).gcD())},
dC(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.b3(A.p(q).i("b3<1>"))
return A.p(q).i("b3<1>").a(s)}r=A.p(q)
s=r.i("e3<1>").a(q.a).gcD()
return r.i("b3<1>").a(s)},
ge6(){var s=this.a
if((this.b&8)!==0)s=t.gL.a(s).gcD()
return A.p(this).i("cE<1>").a(s)},
dr(){if((this.b&4)!==0)return new A.bH("Cannot add event after closing")
return new A.bH("Cannot add event while adding a stream")},
dB(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.kQ():new A.P($.I,t.cU)
return s},
j(a,b){var s,r=this,q=A.p(r)
q.c.a(b)
s=r.b
if(s>=4)throw A.i(r.dr())
if((s&1)!==0)r.ct(b)
else if((s&3)===0)r.dC().j(0,new A.c6(b,q.i("c6<1>")))},
cH(){var s=this,r=s.b
if((r&4)!==0)return s.dB()
if(r>=4)throw A.i(s.dr())
r=s.b=r|4
if((r&1)!==0)s.cu()
else if((r&3)===0)s.dC().j(0,B.z)
return s.dB()},
ht(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.p(i)
h.i("~(1)?").a(a)
t.jE.a(c)
if((i.b&3)!==0)throw A.i(A.b0("Stream has already been listened to."))
s=h.c
r=$.I
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.bB(r,t.bm.S(s).i("1(2)").a(a),o,s)
A.oo(r,b)
n=c==null?A.q0():c
m=t.O
l=new A.cE(i,s,r.bA(r,m.a(n),o),r,q|p,h.i("cE<1>"))
k=i.gh4()
if(((i.b|=1)&8)!==0){j=h.i("e3<1>").a(i.a)
j.scD(l)
j.iv()}else i.a=l
l.hn(k)
h=m.a(new A.iA(i))
s=l.e
l.e=s|64
h.$0()
l.e&=4294967231
l.du((s&4)!==0)
return l},
hc(a){var s,r,q,p,o,n,m,l,k=this,j=A.p(k)
j.i("eK<1>").a(a)
s=null
if((k.b&8)!==0)s=j.i("e3<1>").a(k.a).iK()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.P)s=q}catch(n){p=A.av(n)
o=A.bA(n)
m=new A.P($.I,t.cU)
j=A.ba(p)
l=t.l.a(o)
m.bp(new A.aD(j,l))
s=m}else s=s.d7(r)
j=new A.iz(k)
if(s!=null)s=s.d7(j)
else j.$0()
return s},
$ilv:1,
$ilP:1,
$ic8:1}
A.iA.prototype={
$0(){A.kD(this.a.d)},
$S:0}
A.iz.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.c8(null)},
$S:0}
A.eU.prototype={
ct(a){var s=this.$ti
s.c.a(a)
this.ge6().dq(new A.c6(a,s.i("c6<1>")))},
cu(){this.ge6().dq(B.z)}}
A.cC.prototype={}
A.cD.prototype={
gV(a){return(A.dp(this.a)^892482866)>>>0},
I(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.cD&&b.a===this.a}}
A.cE.prototype={
dN(){return this.w.hc(this)},
dO(){var s=this.w,r=A.p(s)
r.i("eK<1>").a(this)
if((s.b&8)!==0)r.i("e3<1>").a(s.a).iO()
A.kD(s.e)},
dP(){var s=this.w,r=A.p(s)
r.i("eK<1>").a(this)
if((s.b&8)!==0)r.i("e3<1>").a(s.a).iv()
A.kD(s.f)}}
A.dF.prototype={
hn(a){var s=this
A.p(s).i("b3<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e|=128
a.c3(s)}},
dO(){},
dP(){},
dN(){return null},
dq(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.b3(A.p(r).i("b3<1>"))
q.j(0,a)
s=r.e
if((s&128)===0){s|=128
r.e=s
if(s<256)q.c3(r)}},
ct(a){var s,r=this,q=A.p(r).c
q.a(a)
s=r.e
r.e=s|64
r.d.ix(r.a,a,q)
r.e&=4294967231
r.du((s&4)!==0)},
cu(){var s,r=this,q=new A.hf(r),p=r.e|=8
if((p&128)!==0){s=r.r
if(s.a===1)s.a=3}if((p&64)===0)r.r=null
p=r.f=r.dN()
r.e|=16
if(p!=null&&p!==$.kQ())p.d7(q)
else q.$0()},
du(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=p&4294967167
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p&=4294967291
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=p^64
if(r)q.dO()
else q.dP()
p=q.e&=4294967231}if((p&128)!==0&&p<256)q.r.c3(q)},
$ieK:1,
$ic8:1}
A.hf.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=r|74
s.d.iw(s.c)
s.e&=4294967231},
$S:0}
A.e4.prototype={
eJ(a,b,c,d){var s=this.$ti
s.i("~(1)?").a(a)
t.jE.a(c)
return this.a.ht(s.i("~(1)?").a(a),d,c,b===!0)},
ig(a){return this.eJ(a,null,null,null)}}
A.bL.prototype={
sbh(a){this.a=t.lT.a(a)},
gbh(){return this.a}}
A.c6.prototype={
eL(a){this.$ti.i("c8<1>").a(a).ct(this.b)}}
A.eW.prototype={
eL(a){a.cu()},
gbh(){return null},
sbh(a){throw A.i(A.b0("No events after a done."))},
$ibL:1}
A.b3.prototype={
c3(a){var s,r=this
r.$ti.i("c8<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.qs(new A.iv(r,a))
r.a=1},
j(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sbh(b)
s.c=b}}}
A.iv.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.i("c8<1>").a(this.b)
r=p.b
q=r.gbh()
p.b=q
if(q==null)p.c=null
r.eL(s)},
$S:0}
A.f4.prototype={}
A.h9.prototype={
iw(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.bE(o,a,t.H)
return q}catch(p){s=A.av(p)
r=A.bA(p)
o.b5(o,s,r)}},
ix(a,b,c){var s,r,q,p,o=this
c.i("~(0)").a(a)
c.a(b)
try{q=o.bD(o,a,b,t.H,c)
return q}catch(p){s=A.av(p)
r=A.bA(p)
o.b5(o,s,r)}},
hG(a,b){return new A.ha(this,this.bA(this,b.i("0()").a(a),b),b)},
h(a,b){var s
while(!1){s=null.giN(null).h(0,b)
return s}return null},
b5(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.pN(b,c)
return}r=s.gd8()
q=r.giJ()
p=$.I
try{$.I=q
s.i5(r,r.gco(),a,b,c)
$.I=p}catch(m){o=A.av(m)
n=A.bA(m)
$.I=p
l=b===o?c:n
q.b5(r,o,l)}},
bE(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.I
if(r===a)return b.$0()
s=r
$.I=a
try{r=b.$0()
return r}finally{$.I=s}q=null.gd8()
return null.iL(q,q.gco(),a,b)},
bD(a,b,c,d,e){var s,r,q
d.i("@<0>").S(e).i("1(2)").a(b)
e.a(c)
r=$.I
if(r===a)return b.$1(c)
s=r
$.I=a
try{r=b.$1(c)
return r}finally{$.I=s}q=null.gd8()
return null.i5(q,q.gco(),a,b,c)},
hl(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").S(f).S(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.I
if(r===a)return b.$2(c,d)
s=r
$.I=a
try{r=b.$2(c,d)
return r}finally{$.I=s}q=null.gd8()
return null.iM(q,q.gco(),a,b,c,d)},
bA(a,b,c){c.i("0()").a(b)
return b},
bB(a,b,c,d){c.i("@<0>").S(d).i("1(2)").a(b)
return b},
cr(a,b,c,d,e){c.i("@<0>").S(d).S(e).i("1(2,3)").a(b)
return b},
fG(a,b,c){return null},
b8(a,b){A.kC(a,t.O.a(b))
return}}
A.ha.prototype={
$0(){var s=this.a
return s.bE(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.j8.prototype={
$0(){A.np(this.a,this.b)},
$S:0}
A.b2.prototype={
gH(a){var s=this,r=new A.bu(s,s.r,A.p(s).i("bu<1>"))
r.c=s.e
return r},
gn(a){return this.a},
gL(a){return this.a===0},
b0(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.fz(b)},
fz(a){var s=this.d
if(s==null)return!1
return this.bx(s[this.bs(a)],a)>=0},
j(a,b){var s,r,q=this
A.p(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.dn(s==null?q.b=A.kq():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.dn(r==null?q.c=A.kq():r,b)}else return q.fj(b)},
fj(a){var s,r,q,p=this
A.p(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.kq()
r=p.bs(a)
q=s[r]
if(q==null)s[r]=[p.cn(a)]
else{if(p.bx(q,a)>=0)return!1
q.push(p.cn(a))}return!0},
C(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.dX(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.dX(s.c,b)
else return s.hf(b)},
hf(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.bs(a)
r=n[s]
q=o.bx(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.eb(p)
return!0},
k(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.cl()}},
dn(a,b){A.p(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.cn(b)
return!0},
dX(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.eb(s)
delete a[b]
return!0},
cl(){this.r=this.r+1&1073741823},
cn(a){var s,r=this,q=new A.f2(A.p(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.cl()
return q},
eb(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.cl()},
bs(a){return J.aC(a)&1073741823},
bx(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.k(a[r].a,b))return r
return-1},
$ika:1}
A.bM.prototype={
bs(a){return A.jF(a)&1073741823},
bx(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.f2.prototype={}
A.bu.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.i(A.aU(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iaa:1}
A.N.prototype={
gH(a){return new A.c2(a,this.gn(a),A.bB(a).i("c2<N.E>"))},
aK(a,b){return this.h(a,b)},
gL(a){return this.gn(a)===0},
gaN(a){return!this.gL(a)},
ga4(a){if(this.gn(a)===0)throw A.i(A.aW())
return this.h(a,0)},
gak(a){if(this.gn(a)===0)throw A.i(A.aW())
return this.h(a,this.gn(a)-1)},
gab(a){if(this.gn(a)===0)throw A.i(A.aW())
if(this.gn(a)>1)throw A.i(A.k5())
return this.h(a,0)},
ao(a,b){var s,r
A.bB(a).i("o(N.E)").a(b)
s=this.gn(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gn(a))throw A.i(A.aU(a))}return!1},
j(a,b){var s
A.bB(a).i("N.E").a(b)
s=this.gn(a)
this.sn(a,s+1)
this.m(a,s,b)},
fp(a,b,c){var s,r=this,q=r.gn(a),p=c-b
for(s=c;s<q;++s)r.m(a,s-p,r.h(a,s))
r.sn(a,q-p)},
aD(a,b,c,d){var s,r,q=A.bB(a)
q.i("N.E?").a(d)
s=d==null?q.i("N.E").a(d):d
A.bl(b,c,this.gn(a))
for(r=b;r<c;++r)this.m(a,r,s)},
bi(a,b){var s=this.h(a,b)
this.fp(a,b,b+1)
return s},
v(a){return A.k6(a,"[","]")}}
A.y.prototype={
aM(a,b){var s,r,q,p=A.p(this)
p.i("~(y.K,y.V)").a(b)
for(s=this.gaj(),s=s.gH(s),p=p.i("y.V");s.u();){r=s.gD()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
an(a,b){A.p(this).i("aj<y.K,y.V>").a(b).aM(0,new A.fw(this))},
gez(){return this.gaj().eK(0,new A.fx(this),A.p(this).i("aK<y.K,y.V>"))},
aP(a,b){var s,r,q,p,o,n=this,m=A.p(n)
m.i("o(y.K,y.V)").a(b)
s=A.e([],m.i("u<y.K>"))
for(r=n.gaj(),r=r.gH(r),m=m.i("y.V");r.u();){q=r.gD()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.j(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.T)(s),++o)n.C(0,s[o])},
gn(a){var s=this.gaj()
return s.gn(s)},
gL(a){var s=this.gaj()
return s.gL(s)},
gaN(a){var s=this.gaj()
return!s.gL(s)},
v(a){return A.lj(this)},
$iaj:1}
A.fw.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.m(0,r.i("y.K").a(a),r.i("y.V").a(b))},
$S(){return A.p(this.a).i("~(y.K,y.V)")}}
A.fx.prototype={
$1(a){var s=this.a,r=A.p(s)
r.i("y.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("y.V").a(s)
return new A.aK(a,s,r.i("aK<y.K,y.V>"))},
$S(){return A.p(this.a).i("aK<y.K,y.V>(y.K)")}}
A.fy.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.A(a)
r.a=(r.a+=s)+": "
s=A.A(b)
r.a+=s},
$S:40}
A.bm.prototype={
gL(a){return this.gn(this)===0},
an(a,b){var s
A.p(this).i("n<1>").a(b)
for(s=b.gH(b);s.u();)this.j(0,s.gD())},
v(a){return A.k6(this,"{","}")},
$iw:1,
$in:1,
$ibG:1}
A.e_.prototype={}
A.f0.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.h5(b):s}},
gn(a){return this.b==null?this.c.a:this.aU().length},
gL(a){return this.gn(0)===0},
gaN(a){return this.gn(0)>0},
gaj(){if(this.b==null){var s=this.c
return new A.a9(s,A.p(s).i("a9<1>"))}return new A.f1(this)},
m(a,b,c){var s,r,q=this
A.E(b)
if(q.b==null)q.c.m(0,b,c)
else if(q.aJ(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.ec().m(0,b,c)},
an(a,b){t.P.a(b).aM(0,new A.im(this))},
aJ(a){if(this.b==null)return this.c.aJ(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
C(a,b){if(this.b!=null&&!this.aJ(b))return null
return this.ec().C(0,b)},
k(a){var s,r=this
if(r.b==null)r.c.k(0)
else{if(r.c!=null)B.a.k(r.aU())
r.a=r.b=null
s=t.z
r.c=A.M(s,s)}},
aM(a,b){var s,r,q,p,o=this
t.lc.a(b)
if(o.b==null)return o.c.aM(0,b)
s=o.aU()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.iW(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.i(A.aU(o))}},
aU(){var s=t.lH.a(this.c)
if(s==null)s=this.c=A.e(Object.keys(this.a),t.s)
return s},
ec(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.M(t.N,t.z)
r=n.aU()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.m(0,o,n.h(0,o))}if(p===0)B.a.j(r,"")
else B.a.k(r)
n.a=n.b=null
return n.c=s},
h5(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.iW(this.a[a])
return this.b[a]=s}}
A.im.prototype={
$2(a,b){this.a.m(0,A.E(a),b)},
$S:42}
A.f1.prototype={
gn(a){return this.a.gn(0)},
aK(a,b){var s=this.a
if(s.b==null)s=s.gaj().aK(0,b)
else{s=s.aU()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gH(a){var s=this.a
if(s.b==null){s=s.gaj()
s=s.gH(s)}else{s=s.aU()
s=new J.bY(s,s.length,A.a6(s).i("bY<1>"))}return s}}
A.iL.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:11}
A.iK.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:11}
A.ei.prototype={}
A.ek.prototype={}
A.ev.prototype={
ev(a,b){var s=A.pH(a,this.ghO().a)
return s},
ghO(){return B.a0}}
A.fr.prototype={}
A.h8.prototype={
hJ(a){var s,r,q,p,o=a.length,n=A.bl(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.iM(r)
if(q.fK(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.a(a,p)
q.cF()}return new Uint8Array(r.subarray(0,A.p2(0,q.b,s)))}}
A.iM.prototype={
cF(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.c(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
hC(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.c(r)
o=r.length
if(!(q<o))return A.a(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.a(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s&63|128
return!0}else{n.cF()
return!1}},
fK(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.c(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.hC(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cF()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.c(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.c(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.f7.prototype={
dw(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bl(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.oR(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.oQ(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.cb(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.oS(o)
l.b=0
throw A.i(A.K(m,a,p+l.c))}return n},
cb(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.b.Y(b+c,2)
r=q.cb(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.cb(a,s,c,d)}return q.hM(a,b,c,d)},
hM(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.bn(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.dq(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.dq(h)
e.a+=p
break
case 65:p=A.dq(h)
e.a+=p;--d
break
default:p=A.dq(h)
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
p=A.dq(a[l])
e.a+=p}else{p=A.eL(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.dq(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.hC.prototype={
v(a){return this.cd()}}
A.V.prototype={
gb3(){return A.nP(this)}}
A.d0.prototype={
v(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.fn(s)
return"Assertion failed"}}
A.bp.prototype={}
A.aT.prototype={
gcf(){return"Invalid argument"+(!this.a?"(s)":"")},
gce(){return""},
v(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.A(p),n=s.gcf()+q+o
if(!s.a)return n
return n+s.gce()+": "+A.fn(s.gcY())},
gcY(){return this.b}}
A.ds.prototype={
gcY(){return A.m0(this.b)},
gcf(){return"RangeError"},
gce(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.A(q):""
else if(q==null)s=": Not greater than or equal to "+A.A(r)
else if(q>r)s=": Not in inclusive range "+A.A(r)+".."+A.A(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.A(r)
return s}}
A.ep.prototype={
gcY(){return A.j(this.b)},
gcf(){return"RangeError"},
gce(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gn(a){return this.f}}
A.dy.prototype={
v(a){return"Unsupported operation: "+this.a}}
A.eP.prototype={
v(a){return"UnimplementedError: "+this.a}}
A.bH.prototype={
v(a){return"Bad state: "+this.a}}
A.ej.prototype={
v(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.fn(s)+"."}}
A.eB.prototype={
v(a){return"Out of Memory"},
gb3(){return null},
$iV:1}
A.dv.prototype={
v(a){return"Stack Overflow"},
gb3(){return null},
$iV:1}
A.hD.prototype={
v(a){return"Exception: "+this.a}}
A.bf.prototype={
v(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.o.c5(e,0,75)+"..."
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
k=""}return g+l+B.o.c5(e,i,j)+k+"\n"+B.o.P(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.A(f)+")"):g}}
A.n.prototype={
eK(a,b,c){var s=A.p(this)
return A.nG(this,s.S(c).i("1(n.E)").a(b),s.i("n.E"),c)},
ao(a,b){var s
A.p(this).i("o(n.E)").a(b)
for(s=this.gH(this);s.u();)if(b.$1(s.gD()))return!0
return!1},
gn(a){var s,r=this.gH(this)
for(s=0;r.u();)++s
return s},
gL(a){return!this.gH(this).u()},
gaN(a){return!this.gL(this)},
ga4(a){var s=this.gH(this)
if(!s.u())throw A.i(A.aW())
return s.gD()},
gak(a){var s,r=this.gH(this)
if(!r.u())throw A.i(A.aW())
do s=r.gD()
while(r.u())
return s},
gab(a){var s,r=this.gH(this)
if(!r.u())throw A.i(A.aW())
s=r.gD()
if(r.u())throw A.i(A.k5())
return s},
aK(a,b){var s,r
A.lp(b,"index")
s=this.gH(this)
for(r=b;s.u();){if(r===0)return s.gD();--r}throw A.i(A.ld(b,b-r,this,"index"))},
v(a){return A.ns(this,"(",")")}}
A.aK.prototype={
v(a){return"MapEntry("+A.A(this.a)+": "+A.A(this.b)+")"}}
A.ao.prototype={
gV(a){return A.f.prototype.gV.call(this,0)},
v(a){return"null"}}
A.f.prototype={$if:1,
I(a,b){return this===b},
gV(a){return A.dp(this)},
v(a){return"Instance of '"+A.eD(this)+"'"},
ga0(a){return A.ju(this)},
toString(){return this.v(this)}}
A.f5.prototype={
v(a){return""},
$ib_:1}
A.fX.prototype={
gcN(){var s,r=this.b
if(r==null)r=$.kg.$0()
s=r-this.a
if($.kS()===1e6)return s
return s*1000}}
A.bn.prototype={
gn(a){return this.a.length},
v(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.em.prototype={
h(a,b){var s=!0
if(typeof b!="number")s=typeof b=="string"
if(s)A.la(b)
return this.a.get(b)},
v(a){return"Expando:"+this.b}}
A.fG.prototype={
v(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.jG.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.i("1/?").a(this.b.i("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.C(A.b0("Future already completed"))
s.c8(r.i("1/").a(a))
return null},
$S:7}
A.jH.prototype={
$1(a){if(a==null)return this.a.eu(new A.fG(a===undefined))
return this.a.eu(a)},
$S:7}
A.el.prototype={}
A.cG.prototype={
cd(){return"_RamCodec."+this.b}}
A.iw.prototype={
gai(){return this.a===B.f?0:this.f-this.d+1},
gah(){return this.a===B.f?0:this.r-this.e+1},
gem(a){return this.a===B.p?0:this.b.length<<2>>>0}}
A.dr.prototype={
im(a){var s,r,q,p=this.a.c,o=a.a.c
if(p===o)return!0
s=p.a
if(s!==o.a||p.d!==o.d||p.e!==o.e||p.f!==o.f||p.r!==o.r)return!1
if(s===B.f)return!0
s=p.b
r=s.length
q=o.b
if(r!==q.length)return!1
return A.mB(s,0,q,0,r)}}
A.cb.prototype={}
A.f3.prototype={
aR(a){var s,r=this.c
if(r!=null){if(a>=0&&a<r.length){if(!(a>=0&&a<r.length))return A.a(r,a)
s=r[a]}else s=null
return s}return this.d.h(0,a)},
dd(a,b){var s,r,q,p,o=this,n=o.c
if(n!=null){if(a>=0&&a<n.length){B.a.m(n,a,b)
if(a<o.w)o.w=a
return}s=A.M(t.S,t.W)
for(r=n.length,q=0;q<r;++q){p=n[q]
if(p!=null)s.m(0,q,p)}s.m(0,a,b)
o.c=null
o.d=s
return}o.d.m(0,a,b)},
eO(){var s,r,q,p,o=this,n=o.c
if(n!=null){for(s=o.w,r=n.length;s<r;++s){if(!(s>=0))return A.a(n,s)
q=n[s]
if(q!=null){o.w=s
return q}}o.w=r
return null}p=o.d
return p.a===0?null:new A.c1(p,A.p(p).i("c1<2>")).ga4(0)}}
A.fl.prototype={
hT(){var s=this,r=s.ay
if(r<=0)return;--r
s.ay=r
if(r>0)return
for(r=s.fx,r=new A.ad(r,r.r,r.e,A.p(r).i("ad<2>"));r.u();)s.dD(r.d)},
eD(a,b){var s,r,q
if(b<=0)return!1
s=this.y.h(0,a)
if(s!=null&&s.e>=b)return!0
r=this.fx.h(0,a)
if(r!=null)if(!(r.w&&b===1&&r.y>=1))q=r.x&&r.f===b&&r.y>=b
else q=!0
else q=!1
return q},
eY(a){var s=a==null||a.length===0?null:a
if(s==this.a)return
this.cI()
this.a=s},
fE(a){var s=this.id,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.ok=0
return this.id=new Uint8Array(r)},
hd(a){var s=this,r=s.id
if(r.length<=524288){s.ok=0
return}if(a<=65536){if(++s.ok>=16){s.id=new Uint8Array(65536)
s.ok=0}}else s.ok=0},
fF(a){var s,r=this.k1,q=r.length
if(q>=a)return r
s=Math.max(16384,q)
while(s<a)s*=2
return this.k1=new Uint32Array(s)},
cc(a){var s,r=this.k3,q=r.length
if(q>=a)return r
s=Math.max(16384,q)
while(s<a)s*=2
return this.k3=new Uint32Array(s)},
de(){var s=this
s.ok=0
if(s.id.length>65536)s.id=new Uint8Array(65536)
if(s.k1.length>16384)s.k1=new Uint32Array(0)
if(s.k3.length>16384)s.k3=new Uint32Array(0)},
io(a,b){var s=this.y.h(0,a),r=s==null?null:s.aR(b)
if(r==null)return null
if(this.w&&r.d===0&&r.e===0)return null
return new A.dr(r)},
hN(a,b,c,d,e,f,g){var s,r,q=this,p=a.a
q.b6(p)
s=p.c
if(q.ca(s,b,c,d,e,f,g)){r=q.w
q.ch=r?p.d:0
q.CW=r?p.e:0
q.cy=s.a===B.f
q.db=s.d
q.dx=s.e
q.dy=s.f
q.fr=s.r
return!0}q.aC(p)
return!1},
ca(a,b,c,d,e,f,g){var s,r,q,p,o=a.a
if(o===B.f)return!0
s=a.gai()
r=a.gah()
if(o===B.u){o=e===0&&d===s
q=a.b
p=c+f*d
if(o)B.j.A(b,p,p+q.length,q)
else A.kJ(q,0,s,b,p+e,d,0,0,s,r)
return!0}o=a.b
return A.nZ(o,o.length,b,c,d,e,f,s,r,g)},
fC(a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.a
if(a0[0]){s=a.w?A.c4(null,0,0,a5,a2,0,0,0,0):B.D
a0=$.kO()
return new A.bQ([$.ff(),B.f,s.a,s.b,0,0,0,0,a0])}r=a0[3]
q=a0[4]
p=a0[1]-r+1
o=a0[2]-q+1
n=p*o
if(a.b<=0){if(a.w){m=A.c4(a4,a3,a5,a5,a2,r,q,p,o)
l=m.a
k=m.b}else{l=0
k=0}j=$.kO()
i=$.ff()
h=a0[3]
g=a0[4]
return new A.bQ([i,B.f,l,k,a0[1],a0[2],h,g,j])}f=a.fF(n)
e=A.o0(a4,a3,a5,a5,a2,r,q,p,o,f,n,a.w)
d=e.c
l=e.a
k=e.b
if(d>0&&d<n){c=new Uint32Array(d)
B.j.A(c,0,d,f)
j=$.ff()
i=a0[3]
h=a0[4]
return new A.bQ([j,B.b9,l,k,a0[1],a0[2],i,h,c])}b=new Uint32Array(n)
A.kJ(a4,a3,a5,b,0,p,r,q,p,o)
j=$.ff()
i=a0[3]
h=a0[4]
return new A.bQ([j,B.u,l,k,a0[1],a0[2],i,h,b])},
d6(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=this
i.CW=i.ch=0
i.cy=!1
i.fr=i.dy=i.dx=i.db=0
s=h*e
if(d<0||d>=g||a<0||a+s>b.length)return!1
r=i.y.h(0,c)
q=r==null?null:r.aR(d)
if(q!=null){i.b6(q)
p=q.c
o=p.a===B.f
n=o||p.gai()<h||p.gah()<e
if(n)A.eH(b,a,s)
m=p.d
l=p.e
if(i.ca(p,b,a,h,m,l,n)){if(i.w){k=q.d
if(k===0&&q.e===0){if(o)j=A.c4(null,0,0,h,e,0,0,0,0)
else{p.gai()
p.gah()
j=A.c4(b,a,h,h,e,m,l,p.gai(),p.gah())}k=q.d=j.a
q.e=j.b}i.ch=k
i.CW=q.e}i.cy=o
i.db=m
i.dx=l
i.dy=p.f
i.fr=p.r
return!0}i.aC(q)}return!1},
eS(a,b,c,d,e,f,g){return this.d6(0,a,b,c,d,e,f,g)},
eR(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j=this,i=g*d,h=i<<2>>>0
if(c<0||c>=f||a.length<h){j.CW=j.ch=0
return!1}s=a.byteOffset
if((s&3)===0)return j.eS(J.l0(B.l.gbH(a),a.byteOffset,i),b,c,d,e,f,g)
r=j.y.h(0,b)
q=r==null?null:r.aR(c)
if(q!=null&&q.c.a!==B.p){j.b6(q)
p=q.c
s=p.a
o=s===B.f
n=o||p.gai()<g||p.gah()<d
m=!0
if(o)A.eG(a,0,h)
else if(s===B.u)A.o1(p.b,a,0,g,p.d,p.e,p.gai(),p.gah(),n,h)
else{s=p.b
m=A.o_(s,s.length,a,0,g,p.d,p.e,p.gai(),p.gah(),n,n,h)}if(m){if(j.w){s=q.d
if(s===0&&q.e===0){l=j.cc(i)
A.nd(a,i,l)
k=o?A.c4(null,0,0,g,d,0,0,0,0):A.c4(l,0,g,g,d,p.d,p.e,p.gai(),p.gah())
s=q.d=k.a
q.e=k.b}j.ch=s
j.CW=q.e}j.cy=o
j.db=p.d
j.dx=p.e
j.dy=p.f
j.fr=p.r
return!0}j.aC(q)}l=j.cc(i)
m=j.eS(l,b,c,d,e,f,g)
if(m)A.ne(l,i,a)
return m},
c4(a,b,c,d,e,f,g,h,i,a0){var s,r,q,p,o,n,m,l,k,j=this
if(c<0||c>=i||g<0||g+a0*d>h.length)return new A.cM([0,0,0,0,0])
s=a==null?A.mw(h,a0,d,g):a
r=j.fC(s,d,g,h,a0).a
q=r[2]
j.ch=q
p=r[3]
j.CW=p
o=s.a
j.cy=o[0]
j.db=o[3]
j.dx=o[4]
j.dy=o[1]
j.fr=o[2]
if(j.b>0){o=r[1]
n=r[8]
m=r[0]
l=r[6]
k=r[7]
j.h9(m,o,b,q,p,c,r[4],r[5],l,k,i,n)}q=r[1]===B.p?0:r[8].length<<2>>>0
return new A.cM([q,0,0,r[2],r[3]])},
f1(a,b,c,d,e,f,g,h){return this.c4(null,a,b,c,d,e,0,f,g,h)},
hP(a){var s,r=this.fx.C(0,a)
if(r!=null)try{r.c.cH()}catch(s){}return!1},
bG(a,b,c,d,e,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a1*c
if(b<0||e<0||b>=a0||e>=a0)return new A.cL([!1,0,0,0])
s=g.y.h(0,a)
r=s==null?null:s.aR(b)
q=r!=null
p=0
o=0
if(q){g.b6(r)
if(g.w){if(r.d===0&&r.e===0){n=r.c
if(n.a===B.f){m=A.c4(null,0,0,a1,c,0,0,0,0)
r.d=m.a
r.e=m.b}else{l=g.cc(f)
k=n.gai()<a1||n.gah()<c
if(k)A.eH(l,0,f)
j=n.d
i=n.e
if(g.ca(n,l,0,a1,j,i,k)){n.gai()
n.gah()
h=A.c4(l,0,a1,a1,c,j,i,n.gai(),n.gah())
r.d=h.a
r.e=h.b}}}p=r.d
o=r.e}g.h7(a,e,r,a0)
j=r.c
g.cy=j.a===B.f
g.db=j.d
g.dx=j.e
g.dy=j.f
g.fr=j.r}if(q){g.ch=p
g.CW=o}return new A.cL([q,0,p,o])},
hV(a){var s,r,q,p,o=this
o.z.C(0,a)
s=o.y.C(0,a)
if(s==null)return
r=s.c
if(r!=null)r=new A.dB(r,t.o_)
else{r=s.d
r.toString
r=new A.c1(r,A.p(r).i("c1<2>"))}r=r.gH(r)
while(r.u()){q=r.gD()
o.ck(q)
q=q.c
if(--q.w===0){p=o.at
o.at=p-(q.a===B.p?0:q.b.length<<2>>>0)}}},
cI(){var s,r,q,p
for(r=this.fx,q=new A.ad(r,r.r,r.e,A.p(r).i("ad<2>"));q.u();){s=q.d
this.dD(s)
try{s.c.cH()}catch(p){}}r.k(0)},
eq(){var s=this
s.y.k(0)
s.z.k(0)
s.as=s.Q=null
s.at=0
s.de()},
cj(a){var s=a.r=this.as
a.w=null
if(s!=null)s.w=a
else this.Q=a
this.as=a},
ck(a){var s=a.r,r=a.w
if(s!=null)s.w=r
else this.Q=r
if(r!=null)r.r=s
else this.as=s
a.w=a.r=null},
b6(a){var s=this;++s.ax
if(s.as===a)return
s.ck(a)
s.cj(a)},
h7(a,b,c,d){var s,r,q,p,o=this,n=c.c,m=o.b
if(m<=0||n.gem(0)>m)return
m=o.y
s=m.h(0,a)
if(s==null){s=A.kr(a,d)
m.m(0,a,s)}else if(d>0)s.b=d
r=s.aR(b)
if(r!=null){if(r.c===n){o.b6(r)
return}o.aC(r)
s=m.h(0,a)
if(s==null){s=A.kr(a,d)
m.m(0,a,s)}}++n.w
m=c.d
q=c.e;++o.ax
p=new A.cb(a,b,n,m,q)
s.dd(b,p);++s.e
o.cj(p)
o.cC(s)},
h9(a,b,c,d,e,f,g,h,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k=this,j=b===B.p?0:a3.length<<2>>>0,i=k.b
if(i<=0||j>i)return
i=k.y
s=i.h(0,c)
if(s!=null){if(a2>0)s.b=a2
r=s.aR(f)
if(r!=null){k.aC(r)
s=i.h(0,c)}}q=s==null
p=q?null:s.e
if(p==null)p=0
o=q?null:s.f
if(o==null)o=0
n=q?null:s.b
if(n==null)n=a2
q=k.z
if(k.ef(n,p+1,o+j)){q.j(0,c)
k.fH(j)
if(k.at+j>k.b)return}else{q.C(0,c)
k.dK(j,c)}s=i.h(0,c)
if(s==null){s=A.kr(c,a2)
i.m(0,c,s)}if(a2>0)s.b=a2
m=new A.iw(b,a3,a,a0,a1,g,h)
m.w=1;++k.ax
l=new A.cb(c,f,m,d,e)
s.dd(f,l);++s.e
s.f+=j
k.at+=j
k.cj(l)
k.cC(s)},
ef(a,b,c){var s,r
if(a>0&&b>=1&&b<a){s=B.b.a_(c*a,b)
r=this.b
return s>(b===1?B.b.Y(r*5,4):r)}return!1},
cC(a){var s=this.z,r=a.a
if(this.ef(a.b,a.e,a.f))s.j(0,r)
else s.C(0,r)},
fH(a){var s,r,q,p,o,n=this,m=n.z,l=A.p(m),k=l.i("bu<1>"),j=n.y
l=l.c
for(;;){if(!(n.at+a>n.b&&m.a!==0))break
A:{r=new A.bu(m,m.r,k)
r.c=m.e
for(;;){if(!r.u()){s=null
break}q=r.d
p=j.h(0,q==null?l.a(q):q)
if(p!=null&&p.e>0){s=p
break}}if(s==null){m.k(0)
break}o=s.eO()
if(o==null){m.C(0,s.a)
break A}n.aC(o)}}},
dK(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=h.z,r=A.p(s),q=r.i("bu<1>"),p=h.y,r=r.c;h.at+a>h.b;){o=!1
if(s.a!==0){for(n=new A.bu(s,s.r,q),n.c=s.e,m=null;n.u();){l=n.d
if(l==null)l=r.a(l)
k=p.h(0,l)
if(k==null||k.e===0)continue
if(l!==b){m=k
break}if(m==null)m=k}if(m!=null){j=m.eO()
o=j!=null
if(o)h.aC(j)
else s.C(0,m.a)}}if(o)continue
i=h.Q
if(i==null)break
h.aC(i)}},
fX(a){return this.dK(a,null)},
aC(a){var s,r,q,p,o,n,m,l=this
l.ck(a)
s=l.y
r=a.a
q=s.h(0,r)
p=q!=null
if(p){o=a.b
n=q.c
if(n!=null){if(o>=0&&o<n.length)B.a.m(n,o,null)}else q.d.C(0,o);--q.e}o=a.c
if(--o.w===0){m=o.gem(0)
l.at-=m
if(p){o=q.f
q.f=o>m?o-m:0}}if(p)if(q.e<=0){s.C(0,r)
l.z.C(0,r)}else l.cC(q)},
dD(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a.ax
if(c<0&&!a.ch){a.CW=!1
return}try{if(c>=0){s=c
r=a.ay
c=r
g=s
if(typeof c!=="number")return c.aS()
if(typeof g!=="number")return A.r(g)
q=c-g+1
if(J.k(q,1)){p=A.k1(d.go,0,null)
J.l2(p,0,a.Q.h(0,s),B.v)}else{c=q
if(typeof c!=="number")return c.P()
o=c*16
n=d.fE(o)
m=A.k1(n,0,o)
l=0
c=a.Q
for(;;){g=l
f=q
if(typeof g!=="number")return g.Z()
if(typeof f!=="number")return A.r(f)
if(!(g<f))break
g=s
f=l
if(typeof g!=="number")return g.M()
if(typeof f!=="number")return A.r(f)
k=g+f
f=l
if(typeof f!=="number")return f.P()
j=f*16
J.l2(m,j,c.h(0,k),B.v)
g=l
if(typeof g!=="number")return g.M()
l=g+1}c=s
if(typeof c!=="number")return c.P()
a.c.iG(36+c*16,n,0,o)
d.hd(o)}}if(a.ch){c=a.w?2:0
i=c|(a.x?1:0)
c=d.fy
h=A.k1(c,0,null)
g=h
f=A.j(i)
g.$flags&2&&A.c(g,11)
J.kZ(g,0,f,!0)
f=h
g=a.y
f.$flags&2&&A.c(f,11)
J.kZ(f,4,g,!0)
a.c.iG(20,c,0,8)}}catch(e){++d.p1}finally{a.ay=a.ax=-1
a.CW=a.ch=!1}},
sil(a){this.d=A.j(a)},
shI(a){this.w=A.aS(a)}}
A.fv.prototype={}
A.fT.prototype={
$0(){var s,r=this.a.a+1,q=this.b,p=this.c,o=p.length
for(;;){if(r<q){if(!(r>=0&&r<o))return A.a(p,r)
s=p[r]===0}else s=!1
if(!s)break;++r}return r},
$S:2}
A.fU.prototype={
$0(){var s,r=this,q=r.a.a+3,p=r.b,o=r.c,n=o.length,m=r.d
for(;;){if(q<p){if(!(q>=0&&q<n))return A.a(o,q)
s=o[q]===m}else s=!1
if(!s)break;++q}return q},
$S:2}
A.aF.prototype={
gL(a){var s=this
return s.a>=s.c||s.b>=s.d},
i8(a){var s=this
return new A.aF(s.a-a,s.b-a,s.c+a,s.d+a)},
bZ(a){var s=this
return new A.aF(Math.max(s.a,a.a),Math.max(s.b,a.b),Math.min(s.c,a.c),Math.min(s.d,a.d))}}
A.bj.prototype={
bm(a){var s=$.l!=null
if(s)this.b=A.aR(a*4)
else this.c=new Int32Array(a)},
gq(){var s=this.b
if(s!=null)s=A.dg(t.a.a(A.B($.l.memory).buffer),s,this.a)
else{s=this.c
s.toString}return s},
aq(a,b){var s,r,q,p,o=this,n=o.b
if(n!=null){s=A.aR(a*4)
r=A.dg(t.a.a(A.B($.l.memory).buffer),s,a)
if(b>0)B.d.A(r,0,b,o.gq())
n=$.l
n.toString
q=o.b
q.toString
n.free(q)
o.b=s
o.a=a}else{p=new Int32Array(a)
if(b>0){n=o.c
n.toString
B.d.A(p,0,b,n)}o.c=p
o.a=a}},
aa(){var s=this.b
if(s!=null){$.l.free(s)
this.b=null}}}
A.b8.prototype={
gq(){var s=this.c
if(s!=null)s=A.kd(t.a.a(A.B($.l.memory).buffer),s,this.b)
else{s=this.d
s.toString}return s},
f_(a,b,c){var s,r,q,p,o=b+c
A.bl(b,o,this.b)
s=this.c
if(s!=null)return new A.b8(!1,c,s+b*4,null)
r=this.d
q=r.BYTES_PER_ELEMENT
p=(A.bl(b,o,B.b.a_(r.byteLength,q))-b)*q
if(B.b.a1(p,4)!==0)A.C(A.aJ("The number of bytes to view must be a multiple of 4",null))
return new A.b8(!1,c,null,J.l0(B.j.gbH(r),r.byteOffset+b*q,B.b.Y(p,4)))},
aq(a,b){var s,r,q,p,o,n=this
if(!n.a)throw A.i(A.b0("Cannot resize a borrowed pixel buffer"))
s=n.c
if(s!=null){r=A.aR(a*4)
q=A.kd(t.a.a(A.B($.l.memory).buffer),r,a)
if(b>0)B.j.A(q,0,b,n.gq())
s=$.l
s.toString
p=n.c
p.toString
s.free(p)
n.c=r
n.b=a}else{o=new Uint32Array(a)
if(b>0){s=n.d
s.toString
B.j.A(o,0,b,s)}n.d=o
n.b=a}},
aa(){var s,r,q=this
if(q.a&&q.c!=null){s=$.l
s.toString
r=q.c
r.toString
s.free(r)
q.c=null}}}
A.fz.prototype={
ed(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this;++k.f
$.cW=$.cW+(e*8+f*8)
m=k.c
if(e>m){if(m>0){$.l.free(k.r)
$.l.free(k.w)
k.c=k.w=k.r=0}s=e*2
m=s
if(typeof m!=="number")return m.P()
r=A.aR(m*4)
q=null
try{m=s
if(typeof m!=="number")return m.P()
q=A.aR(m*4)}catch(l){$.l.free(r)
throw l}k.r=r
k.w=q
k.c=s}m=k.d
if(f>m){if(m>0){$.l.free(k.x)
$.l.free(k.y)
k.d=k.y=k.x=0}p=f*2
m=p
if(typeof m!=="number")return m.P()
o=A.aR(m*4)
n=null
try{m=p
if(typeof m!=="number")return m.P()
n=A.aR(m*4)}catch(l){$.l.free(o)
throw l}k.x=o
k.y=n
k.d=p}m=t.a
B.e.A(A.kc(m.a(A.B($.l.memory).buffer),k.r,k.c),0,e,a)
B.e.A(A.kc(m.a(A.B($.l.memory).buffer),k.w,k.c),0,e,b)
B.d.A(A.dg(m.a(A.B($.l.memory).buffer),k.x,k.d),0,f,c)
B.d.A(A.dg(m.a(A.B($.l.memory).buffer),k.y,k.d),0,f,d)},
iq(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.ed(a,b,c,d,e,f)
r=new A.fC(p,f,h,i,j,k,g,l)
q=r.$0()
while(q===-1){l.aq(l.a*2,0)
q=r.$0()}return q},
ir(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2){var s,r,q,p=this,o=!0
if(e>=2)if(f>0)if(e<=a.length)if(e<=b.length)if(f<=c.length)if(f<=d.length)if(h>=0)if(i>=0)if(h<j)if(i<k)if(j<=65535)if(k<=65535)o=l!=null&&l.b==null||m.c==null||a1<=0||a2===0
if(o)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.ed(a,b,c,d,e,f)
r=new A.fB(p,f,h,i,j,k,g,l,m,n,a0,a1,a2)
q=r.$0()
for(;;){if(!(l!=null&&q===-1))break
l.aq(l.a*2,0)
q=r.$0()}return q},
hF(a,b,c,d,e,f,g,h,i,j,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k=this
if(b<=0||b>128||b>(a.length/6|0)||a1<0||a2<0||a1>=a3||a2>=a4||a3>65535||a4>65535||a5.c==null||a8<=0||a9===0)return-2
s=(a3-a1)*(a4-a2)
if(s>262144)return-2
if(s>k.e)k.e=s
r=b*6
q=k.Q
if(r>q){q=k.z
if(q!==0)$.l.free(q)
p=r<96?96:r*2
k.z=A.aR(p*4)
k.Q=p
q=p}B.e.A(A.kc(t.a.a(A.B($.l.memory).buffer),k.z,q),0,r,a)
$.cW=$.cW+r*4
$.a7=$.a7+1
q=$.l
q.toString
o=k.z
n=c?1:0
m=a0?1:0
l=a5.c
l.toString
return A.bU(q,"fl_bezier_fill_solid",[k.a,o,b,n,d,e,f,g,h,i,j,m,a1,a2,a3,a4,l,a5.b,a6,a7,a8,a9],t.S)},
iu(){if($.fA!==this){this.aa()
return}var s=$.dd-1
$.dd=s
if(s>0)return
$.dd=0
$.fA=null
this.aa()},
aa(){var s=this,r=s.a
if(r!==0)$.l.fl_dense_free(r)
$.l.free(s.b)
if(s.c>0){$.l.free(s.r)
$.l.free(s.w)
s.w=s.r=s.c=0}if(s.d>0){$.l.free(s.x)
$.l.free(s.y)
s.y=s.x=s.d=0}r=s.z
if(r>0){$.l.free(r)
s.Q=s.z=0}}}
A.fC.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this
$.a7=$.a7+1
s=$.l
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
return A.bU(s,"fl_dense_raster",[r.a,q,p,o,n,j.b,j.c,j.d,j.e,j.f,m,k,B.b.Y(l.a,2),r.b],t.S)},
$S:2}
A.fB.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h=this
$.a7=$.a7+1
s=$.l
s.toString
r=h.a
q=r.r
p=r.w
o=r.x
n=r.y
m=h.r?1:0
l=h.w
k=l==null
j=k?null:l.b
if(j==null)j=0
l=k?0:B.b.Y(l.a,2)
k=h.x
i=k.c
i.toString
return A.bU(s,"fl_dense_raster_solid",[r.a,q,p,o,n,h.b,h.c,h.d,h.e,h.f,m,j,l,r.b,i,k.b,h.y,h.z,h.Q,h.as],t.S)},
$S:2}
A.iZ.prototype={
$8(a,b,c,d,e,f,g,h){this.a.U(g,h,a,b,c,d,e,f,this.b)},
$S:76}
A.iB.prototype={
hW(a,b,c,d,e,f,g){var s,r=!0
if(g.gL(0)){s=a.f
if(s!==0)if(s<=1024){r=a.r
r=r===0||r>128}}if(r)return!1
r=this.f
if(r==null)r=this.f=new A.bD(new Float64Array(256))
r.aL(a.f*4)
g.ey(a.r*2)
for(;;)return!1}}
A.fJ.prototype={
fD(a){var s,r,q=this,p=q.a,o=p.length
if(o>=a)return
for(s=o;s<a;)s*=2
r=new Float64Array(s)
B.h.A(r,0,o,p)
q.a=r
p=new Float64Array(s)
r=q.b
B.h.A(p,0,r.length,r)
q.b=p
p=new Float64Array(s)
r=q.c
B.h.A(p,0,r.length,r)
q.c=p
p=new Float64Array(s)
r=q.d
B.h.A(p,0,r.length,r)
q.d=p
p=new Float64Array(s)
r=q.e
B.h.A(p,0,r.length,r)
q.e=p
p=new Float64Array(s)
r=q.f
B.h.A(p,0,r.length,r)
q.f=p
p=new Float64Array(s)
r=q.r
B.h.A(p,0,r.length,r)
q.r=p
p=new Float64Array(s)
r=q.w
B.h.A(p,0,r.length,r)
q.w=p
p=new Int8Array(s)
r=q.x
B.a4.A(p,0,r.length,r)
q.x=p
p=new Uint8Array(s)
r=q.y
B.l.A(p,0,r.length,r)
q.y=p},
O(a){var s,r,q,p,o=this
B.a.k(o.z)
B.a.k(o.Q)
B.a.k(o.at)
B.a.k(o.ax)
B.a.k(o.ay)
o.ch.k(0)
B.a.k(o.CW)
B.a.k(o.cx)
B.a.k(o.cy)
B.a.k(o.db)
B.a.k(o.dx)
B.a.k(o.dy)
B.a.k(o.fr)
B.a.k(o.fx)
B.a.k(o.fy)
B.a.k(o.go)
o.id.k(0)
B.a.k(o.k1)
B.a.k(o.k2)
B.a.k(o.k3)
B.a.k(o.ok)
B.a.k(o.p1)
B.a.k(o.p2)
B.a.k(o.p3)
B.a.k(o.p4)
B.a.k(o.R8)
B.a.k(o.RG)
B.a.k(o.rx)
B.a.k(o.ry)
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
B.a.k(o.as)}else for(r=o.as,q=r.length,p=0;p<r.length;r.length===q||(0,A.T)(r),++p)B.a.k(r[p])
if(!s||o.k4.length>2048)B.a.k(o.k4)
else for(s=o.k4,r=s.length,p=0;p<s.length;s.length===r||(0,A.T)(s),++p)B.a.k(s[p])}}
A.ja.prototype={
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
e=l+B.b.a1(g,k)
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
r.fD(m+1)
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
if(a5){a8&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=c
a9&2&&A.c(b)
if(!(m<b.length))return A.a(b,m)
b[m]=a0
b0&2&&A.c(a)
if(!(m<a.length))return A.a(a,m)
a[m]=a1
b1&2&&A.c(a6)
if(!(m<a6.length))return A.a(a6,m)
a6[m]=a2
b2&2&&A.c(a7)
if(!(m<a7.length))return A.a(a7,m)
a7[m]=1}else{a8&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=a1
a9&2&&A.c(b)
if(!(m<b.length))return A.a(b,m)
b[m]=a2
b0&2&&A.c(a)
if(!(m<a.length))return A.a(a,m)
a[m]=c
b1&2&&A.c(a6)
if(!(m<a6.length))return A.a(a6,m)
a6[m]=a0
b2&2&&A.c(a7)
if(!(m<a7.length))return A.a(a7,m)
a7[m]=-1}d=r.e
b=a0<a2?a0:a2
d.$flags&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=b
b=r.f
d=a0>a2?a0:a2
b.$flags&2&&A.c(b)
if(!(m<b.length))return A.a(b,m)
b[m]=d
d=r.r
b=i+h
d.$flags&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=b
d=r.w
d.$flags&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=b+1;++h
b=r.y
b.$flags&2&&A.c(b)
if(!(m<b.length))return A.a(b,m)
b[m]=b4
if(p.length<=m)B.a.j(p,A.e([],o))
else B.a.k(p[m])
B.a.j(q,s.b);++s.b}m=s.b
if(m>j){d=r.w;--m
d.$flags&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=i
s.a=s.a+(h+1)}}return!0},
$S:83}
A.jb.prototype={
$2(a,b){var s,r,q,p,o,n
A.j(a)
A.j(b)
s=this.a
r=s.a
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
if(!(b>=0&&b<q))return A.a(r,b)
o=B.c.a6(p,r[b])
if(o!==0)return o
s=s.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
n=B.c.a6(q,s[b])
return n!==0?n:B.b.a6(a,b)},
$S:3}
A.jh.prototype={
$3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.c.N(a*399999.99999999994),b=B.c.N(a0*399999.99999999994)
for(s=d.b,r=d.c,q=d.a,p=-1;p<=1;++p){o=c+p
for(n=-1;n<=1;++n){m=q.h(0,A.kw(o,b+n))
if(m==null)continue
for(l=m.length,k=s.length,j=r.length,i=0;i<l;++i){h=m[i]
if(!(h>=0&&h<k))return A.a(s,h)
g=s[h]-a
if(!(h<j))return A.a(r,h)
f=r[h]-a0
if(g*g+f*f<=6250000000000001e-27){s=d.d
if(!(h<s.length))return A.a(s,h)
if(a1<s[h])B.a.m(s,h,a1)
return h}}}}h=s.length
B.a.j(s,a)
B.a.j(r,a0)
B.a.j(d.d,a1)
e=A.kw(c,b)
s=q.h(0,e)
if(s==null){s=A.e([],t.X)
q.m(0,e,s)}B.a.j(s,h)
return h},
$S:93}
A.jc.prototype={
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
return B.c.a6(p,s[r])},
$S:3}
A.jd.prototype={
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
return B.c.a6(p+l,r+s[n])},
$S:3}
A.je.prototype={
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
return B.c.a6(k,Math.min(r,s[n]))},
$S:3}
A.jf.prototype={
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
return B.c.a6(p+l,r+s[n])},
$S:3}
A.j9.prototype={
$2(a,b){var s=this,r=s.a,q=r.length
B.a.j(r,a)
B.a.j(s.b,b)
B.a.j(s.c,!1)
r=s.d
if(!(a>=0&&a<r.length))return A.a(r,a)
B.a.j(r[a],q)},
$S:4}
A.jg.prototype={
$2(a,b){var s,r,q,p,o
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.c.a6(q,s[b])
if(p!==0)return p
s=this.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
o=B.c.a6(q,s[b])
if(o!==0)return o
s=this.c
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
return B.c.a6(q,s[b])},
$S:3}
A.cy.prototype={}
A.fM.prototype={
fw(a){return},
dz(a){if(this.dy!=null)B.a.j(this.db,a)
else a.a.aa()},
dA(){var s,r,q,p=this.db
if(p.length===0)return
for(s=0;s<p.length;++s){r=p[s].a
q=r.b
if(q!=null){$.l.free(q)
r.b=null}}B.a.k(p)},
gbz(){var s=this
if(!s.as&&s.b){s.as=!0
s.Q=A.nI()}return s.Q},
aV(a,b,c,d,e,f,g){var s,r,q,p,o=this,n=o.gbz()
if(n!=null){s=a.f
if(s>4096||a.r>256)o.at=!0
r=n.f
q=n.iq(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a)
o.w=o.w+(n.f-r)
if(q>=0){p=A.dg(t.a.a(A.B($.l.memory).buffer),n.b,4)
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
return}}s=o.fr;(s==null?o.fr=A.lb(256):s).is(a,b,c,d,e,f,g)},
ha(a,b,c,d,e,f,g,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.gbz()
if(h==null||a4===0)return!1
s=a.f
if(s>4096||a.r>256)i.at=!0
r=h.f
q=a.a
p=a.b
o=a.c
n=a.d
m=a.r
l=c==null
k=h.ir(q,p,o,n,s,m,b,d,e,f,g,l?null:c.a,a0,a1,a2,a3,a4)
i.w=i.w+(h.f-r)
if(k<0)return!1
if(!l){j=A.dg(t.a.a(A.B($.l.memory).buffer),h.b,4)
c.b=k
s=j.length
if(0>=s)return A.a(j,0)
c.c=j[0]
if(1>=s)return A.a(j,1)
c.d=j[1]
if(2>=s)return A.a(j,2)
c.e=j[2]
if(3>=s)return A.a(j,3)
c.f=j[3]}++i.y
return!0},
hb(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){if(this.gbz()==null||a.r===0||q===0)return!1
return!1},
fn(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1){var s=this.gbz()
if(s==null||a1===0)return!1
if(s.hF(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1)<0)return!1;++this.x;++this.y
return!0},
dZ(a,b,c,d,e,f,g,h,i,j,k){var s=this,r=s.ax,q=r.C(0,a)
if(q==null)return null
if(q.b===b&&q.c===c&&q.d===d&&q.e===e&&q.f===f&&q.r===g&&q.w===h&&q.x===i&&q.y===j&&q.z===k){r.m(0,a,q)
return q.Q}s.dx=s.dx-q.as
s.dz(q.Q)
return null},
cs(a,b,c,d,e,f,g,h,i,j,a0,a1){var s,r,q,p,o,n,m,l=this,k=96+a1.b*8
if(k>131072)return
s=l.ax
r=s.$ti.i("a9<1>")
q=l.db
for(;;){if(!(l.dx+k>1048576||s.a>=256))break
p=new A.a9(s,r).gH(0)
if(!p.u())A.C(A.aW())
o=s.C(0,p.gD())
l.dx=l.dx-o.as
n=o.Q
if(l.dy!=null)B.a.j(q,n)
else{n=n.a
m=n.b
if(m!=null){$.l.free(m)
n.b=null}}}r=l.dy
r.toString
s.m(0,a,new A.c5(r,b,c,d,e,f,g,h,i,j,a0,a1.hK(),k))
l.dx+=k},
cv(a,b){var s,r,q,p=this.bN,o=p.C(0,a)
if(o!=null){p.m(0,a,o)
return o.b}if(p.a>=512)p.C(0,new A.a9(p,p.$ti.i("a9<1>")).ga4(0))
s=this.k4
s.k(0)
A.iY(a,b,0.01,s)
r=s.er()
q=this.dy
q.toString
p.m(0,a,new A.al(q,r,t.q))
return r},
hs(a,b,c,d){var s,r,q,p,o=this.bN,n=o.C(0,a)
if(n!=null){o.m(0,a,n)
return n.b}s=A.cx(32,512)
A.lZ(a,b,0.01,s,this,c,d)
r=s.er()
for(q=o.$ti.i("a9<1>");o.a>=512;){p=new A.a9(o,q).gH(0)
if(!p.u())A.C(A.aW())
o.C(0,p.gD())}q=this.dy
q.toString
o.m(0,a,new A.al(q,r,t.q))
return r},
fP(a){var s=this.bO,r=s.C(0,a)
if(r==null)return null
s.m(0,a,r)
return r.b},
gaX(){var s=this.fx
if(s==null){s=new A.bj(2048)
s.bm(2048)
s=this.fx=new A.aw(s)}return s},
gc9(){var s=this.fy
if(s==null){s=new A.bj(2048)
s.bm(2048)
s=this.fy=new A.aw(s)}return s},
gby(){var s=this.go
if(s==null){s=new A.bj(2048)
s.bm(2048)
s=this.go=new A.aw(s)}return s},
ge5(){var s,r,q=this.bK
if(q==null){q=new Float64Array(256)
s=new Float64Array(256)
r=new Float64Array(256)
q=this.bK=new A.iB(this.y2,new A.bD(q),new A.bD(s),new A.bD(r),new A.bD(new Float64Array(256)))}return q},
fN(a,b,c,d){var s=this,r=s.x1,q=!1
if(a<r.length)if(r[a]===b){r=s.x2
if(!(a<r.length))return A.a(r,a)
if(r[a]===c){r=s.xr
if(!(a<r.length))return A.a(r,a)
r=r[a]===d}else r=q}else r=q
else r=q
if(r){r=s.to
if(!(a<r.length))return A.a(r,a)
return r[a]}return null},
h8(a,b,c,d){var s,r,q
for(s=this.x1,r=this.x2,q=this.xr;s.length<=a;){B.a.j(s,null)
B.a.j(r,0/0)
B.a.j(q,0/0)}B.a.m(s,a,b)
B.a.m(r,a,c)
B.a.m(q,a,d)},
fg(a,b){var s,r,q,p
for(s=this.to;s.length<=a;){r=Math.max(16,b)
B.a.j(s,new Float64Array(r))}q=s[a]
p=q.length
if(p<b){while(p<b)p*=2
q=new Float64Array(p)
B.a.m(s,a,q)}return q},
fi(a){var s,r,q,p,o
for(s=this.ok;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
fh(a){var s,r,q,p,o
for(s=this.p1;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
ar(a){var s,r,q
for(s=this.bL;s.length<=a;){r=new A.bj(2048)
q=$.l!=null
if(q)r.b=A.aR(8192)
else r.c=new Int32Array(2048)
B.a.j(s,new A.aw(r))}s=s[a]
s.k(0)
return s},
fe(a){var s,r,q,p,o
for(s=this.p2;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
fd(a){var s,r,q,p,o
for(s=this.p3;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
ff(a){var s,r,q,p,o
for(s=this.p4;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
fc(a){var s,r,q,p,o
for(s=this.RG;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
dH(a){var s
for(s=this.rx;s.length<=a;)B.a.j(s,new Float64Array(6))
return s[a]},
fa(a){var s,r,q,p,o
for(s=this.cO;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
f9(a){var s,r,q,p,o
for(s=this.cP;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.j(s,new A.ae(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
fb(a){var s,r,q
for(s=this.cQ;s.length<=a;){r=new A.bj(2048)
q=$.l!=null
if(q)r.b=A.aR(8192)
else r.c=new Int32Array(2048)
B.a.j(s,new A.aw(r))}return s[a]},
f8(a){var s,r,q
for(s=this.cR;s.length<=a;){r=new A.bj(2048)
q=$.l!=null
if(q)r.b=A.aR(8192)
else r.c=new Int32Array(2048)
B.a.j(s,new A.aw(r))}return s[a]},
fO(a,b){var s,r,q,p
if(this.bb===0)return null
s=this.bP.h(0,A.lq(a,b))
if(s==null)return null
for(r=J.G(s),q=0;q<r.gn(s);++q){p=r.h(s,q)
if(p.ij(a,b))return p.d}return null},
dV(){var s,r,q,p,o,n,m,l
for(s=this.bP,r=new A.ad(s,s.r,s.e,A.p(s).i("ad<2>"));r.u();){q=r.d
for(p=J.G(q),o=0;o<p.gn(q);++o){n=p.h(q,o).d
if(n.a&&n.c!=null){m=$.l
m.toString
l=n.c
l.toString
m.free(l)
n.c=null}}}s.k(0)
this.bb=0},
he(){var s,r,q,p,o
for(s=this.cT,r=new A.ad(s,s.r,s.e,s.$ti.i("ad<2>"));r.u();){q=r.d.b
if(q.a&&q.c!=null){p=$.l
p.toString
o=q.c
o.toString
p.free(o)
q.c=null}}s.k(0)
this.dV()},
cq(a){var s,r,q,p,o=this.bV++
for(s=this.i1;r=s.length,r<=o;){r=new Float64Array(0)
B.a.j(s,new A.dK(r,new Int32Array(0)))}if(!(o>=0))return A.a(s,o)
q=s[o]
q.c=++this.i2
if(q.b.length<a){p=Math.max(16,a)
q.a=new Float64Array(p*6)
q.b=new Int32Array(p)}return q},
d3(a){var s=this,r=a.a,q=s.x1
B.a.aD(q,0,q.length,null)
s.ax.aP(0,new A.fN(s,r))
s.ay.aP(0,new A.fO(s,r))
if(s.ch<s.cx&&s.CW<4096)s.cy=!1
s.bN.aP(0,new A.fP(r))
s.bO.aP(0,new A.fQ(r))
s.cT.aP(0,new A.fR(r))
s.bP.aP(0,new A.fS(s,r))},
eM(){var s,r,q,p,o,n,m=this,l=m.x1
B.a.aD(l,0,l.length,null)
m.dA()
for(l=m.ax,s=new A.ad(l,l.r,l.e,l.$ti.i("ad<2>"));s.u();){r=s.d.Q.a
q=r.b
if(q!=null){$.l.free(q)
r.b=null}}l.k(0)
m.dx=0
for(l=m.ay,s=new A.ad(l,l.r,l.e,A.p(l).i("ad<2>"));s.u();){r=s.d
for(q=J.G(r),p=0;p<q.gn(r);++p){o=q.h(r,p).at.a
n=o.b
if(n!=null){$.l.free(n)
o.b=null}}}l.k(0)
m.CW=m.ch=0
m.cy=!1
m.bN.k(0)
m.bO.k(0)
m.he()},
aa(){var s,r,q,p,o,n,m=this
m.eM()
m.eA=null
s=m.Q
if(s!=null)s.iu()
m.Q=null
s=m.fx
if(s!=null)s.a.aa()
s=m.fy
if(s!=null)s.a.aa()
s=m.go
if(s!=null)s.a.aa()
m.fx=m.fy=m.go=null
for(s=m.cQ,r=s.length,q=0;q<s.length;s.length===r||(0,A.T)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.l.free(o)
p.b=null}}for(r=m.cR,p=r.length,q=0;q<r.length;r.length===p||(0,A.T)(r),++q){o=r[q].a
n=o.b
if(n!=null){$.l.free(n)
o.b=null}}B.a.k(s)
B.a.k(r)
B.a.k(m.cO)
B.a.k(m.cP)
for(s=m.bL,r=s.length,q=0;q<s.length;s.length===r||(0,A.T)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.l.free(o)
p.b=null}}B.a.k(s)
m.dW()
m.fr=null},
eQ(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.ba=0
if(a){i.bM=0
i.at=!1}s=i.Q
if(s!=null)r=a||s.e>65536||s.c>8192||s.d>512
else r=!1
if(r){if(s.e>65536){$.l.fl_dense_trim(s.a,65536)
s.e=0}if(s.c>8192){$.l.free(s.r)
$.l.free(s.w)
s.w=s.r=s.c=0}if(s.d>512){$.l.free(s.x)
$.l.free(s.y)
s.y=s.x=s.d=0}if(s.Q>2048){$.l.free(s.z)
s.Q=s.z=0}}if(a){i.eA=null
i.dW()
B.a.k(i.ok)
B.a.k(i.p1)
B.a.k(i.p2)
B.a.k(i.p3)
B.a.k(i.p4)
r=i.R8
if(r!=null)r.O(!0)
B.a.k(i.RG)
B.a.k(i.to)
B.a.k(i.x1)
B.a.k(i.x2)
B.a.k(i.xr)
B.a.k(i.rx)
B.a.k(i.ry)
B.a.k(i.eB)
i.bK=null}else{for(r=i.cS,q=t.a,p=0;o=r.length,p<o;++p){n=r[p]
if(n!=null)if(p<5){o=n.c
if(o!=null){m=q.a(A.B($.l.memory).buffer)
l=n.b
o=new Uint32Array(m,o,l)}else{o=n.d
o.toString}o=o.length>262144}else o=!0
else o=!1
if(o){if(n.a&&n.c!=null){o=$.l
o.toString
m=n.c
m.toString
o.free(m)
n.c=null}B.a.m(r,p,null)}}if(o>5)B.a.sn(r,5)
r=i.ok
q=r.length
B.a.aO(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.T)(r),++k)r[k].al()
r=i.p1
q=r.length
B.a.aO(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.T)(r),++k)r[k].al()
r=i.p2
q=r.length
B.a.aO(r,Math.min(2,q),q)
q=i.p3
r=q.length
B.a.aO(q,Math.min(2,r),r)
r=i.p4
q=r.length
B.a.aO(r,Math.min(2,q),q)
q=i.R8
if(q!=null)q.O(!1)
r=i.RG
q=r.length
B.a.aO(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.T)(r),++k)r[k].al()
r=i.to
q=r.length
B.a.aO(r,Math.min(2,q),q)
q=i.x1
B.a.aD(q,0,q.length,null)
for(p=0;p<r.length;++p)if(r[p].length>4096)B.a.m(r,p,new Float64Array(64))
r=i.bK
if(r!=null){r.b.al()
r.c.al()
r.d.al()
r.e.al()
r=r.f
if(r!=null)r.al()}}i.id.O(a)
i.k1.O(a)
i.k2.O(a)
i.k3.O(a)
i.k4.O(a)
for(r=i.p2,p=0;p<r.length;++p)r[p].O(a)
for(r=i.p3,p=0;p<r.length;++p)r[p].O(a)
for(r=i.p4,p=0;p<r.length;++p)r[p].O(a)
if(a){for(r=i.bL,q=r.length,k=0;k<r.length;r.length===q||(0,A.T)(r),++k){o=r[k].a
m=o.b
if(m!=null){$.l.free(m)
o.b=null}}B.a.k(r)}else for(r=i.bL,q=r.length,k=0;k<r.length;r.length===q||(0,A.T)(r),++k)r[k].al()
r=i.fx
if(r!=null)r.O(a)
r=i.fy
if(r!=null)r.O(a)
r=i.go
if(r!=null)r.O(a)
for(r=i.cO,p=0;p<r.length;++p)r[p].O(a)
for(r=i.cP,p=0;p<r.length;++p)r[p].O(a)
for(r=i.cQ,p=0;p<r.length;++p)r[p].O(a)
for(r=i.cR,p=0;p<r.length;++p)r[p].O(a)
if(a)i.fr=null
else{r=i.fr
if(r!=null){r.r=0
r.ok=!1
r.fy=-1
r.fx=0
q=r.a
j=Math.max(q,2048)
if(r.b.length>j){o=new Int32Array(q)
B.d.aD(o,0,q,-1)
r.b=o}if(r.c.length>32768){r.c=new Int32Array(8192)
r.d=new Int32Array(8192)
r.e=new Int32Array(8192)
r.f=new Int32Array(8192)}if(r.w.length>131072){r.w=new Int32Array(0)
r.x=null
r.Q=0
r.as=!1}}}i.y1.O(a)},
iE(){return this.eQ(!1)},
dW(){var s,r,q,p,o,n
for(s=this.cS,r=s.length,q=0;q<s.length;s.length===r||(0,A.T)(s),++q){p=s[q]
if(p!=null)if(p.a&&p.c!=null){o=$.l
o.toString
n=p.c
n.toString
o.free(n)
p.c=null}}B.a.k(s)},
aA(a,b){var s,r,q
if(b>this.ba)this.ba=b
s=this.cS
if(s.length<=a)B.a.sn(s,a+1)
if(!(a<s.length))return A.a(s,a)
r=s[a]
if(r==null){q=A.fD(b)
B.a.m(s,a,q)
return q}if(r.gq().length<b)r.aq(b,0)
return r},
e3(a){var s
for(s=this.eB;s.length<=a;)B.a.j(s,new Float64Array(6))
return s[a]},
shg(a){this.dy=t.aw.a(a)},
sbn(a){this.af=t.jl.a(a)}}
A.fN.prototype={
$2(a,b){var s
A.ba(a)
t.iQ.a(b)
if(b.a!==this.b)return!1
s=this.a
s.dx=s.dx-b.as
s.dz(b.Q)
return!0},
$S:22}
A.fO.prototype={
$2(a,b){var s,r,q,p,o,n,m,l
A.j(a)
t.fd.a(b)
for(s=J.G(b),r=s.gn(b)-1,q=this.b,p=this.a,o=p.db;r>=0;--r){n=s.h(b,r)
if(n.a===q){p.ch=p.ch-n.ax;--p.CW
m=n.at
if(p.dy!=null)B.a.j(o,m)
else{m=m.a
l=m.b
if(l!=null){$.l.free(l)
m.b=null}}s.bi(b,r)}}return s.gL(b)},
$S:23}
A.fP.prototype={
$2(a,b){A.ba(a)
return t.q.a(b).a===this.a},
$S:24}
A.fQ.prototype={
$2(a,b){A.ba(a)
return t.hN.a(b).a===this.a},
$S:25}
A.fR.prototype={
$2(a,b){t.iB.a(a)
t.pi.a(b)
if(b.a!==this.a)return!1
b.b.aa()
return!0},
$S:26}
A.fS.prototype={
$2(a,b){var s,r,q,p,o,n,m
A.j(a)
t.E.a(b)
for(s=J.G(b),r=s.gn(b)-1,q=this.b,p=this.a;r>=0;--r)if(s.h(b,r).a===q){o=s.h(b,r).d
if(o.a&&o.c!=null){n=$.l
n.toString
m=o.c
m.toString
n.free(m)
o.c=null}s.bi(b,r);--p.bb}return s.gL(b)},
$S:27}
A.dK.prototype={}
A.al.prototype={}
A.c5.prototype={}
A.c7.prototype={
ij(a,b){var s,r,q,p,o
if(this.b!==a||this.c.length!==b.length)return!1
for(s=this.c,r=s.length,q=b.length,p=0;p<r;++p){o=s[p]
if(!(p<q))return A.a(b,p)
if(o!==b[p])return!1}return!0}}
A.j7.prototype={
$2(j4,j5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5=this,i6=i5.a,i7=i6,i8=i5.b,i9=i8,j0=i5.c,j1=i5.d,j2=i5.e,j3=i5.f
A:for(n=i5.r,m=n.length,l=i5.R8,k=i5.fx,j=i5.RG,i=i5.fy,h=i5.go,g=i5.id,f=i5.at,e=i5.ax,d=i5.ay,c=i5.ch,b=i5.CW,a=i5.cx,a0=i5.k1,a1=i5.k2,a2=i5.rx,a3=i5.dy,a4=i5.k3,a5=i5.w,a6=a5.length,a7=i5.p4,a8=a2+1,a9=i5.cy,b0=i5.db,b1=i5.dx,b2=a9.c,b3=i5.p1,b4=i5.p2,b5=i5.p3,b6=i5.k4,b7=b6.length,b8=i5.ok,b9=b8.length,c0=i5.fr,c1=c0.length,c2=i5.Q,c3=c2.$flags|0,c4=i5.as,c5=c4.length,c6=i5.x,c7=c6.length,c8=i5.y,c9=c8.length,d0=i5.z,d1=d0.length,d2=j4,d3=i8;d2<j5;){if(!(d2>=0&&d2<m))return A.a(n,d2)
d4=d2*4
switch(n[d2]){case 0:if(!(d4>=0&&d4<a6))return A.a(a5,d4)
d5=a5[d4]
d6=i7
if(!(d5>=0&&d5<c7))return A.a(c6,d5)
d7=c6[d5]
if(typeof d6!=="number")return d6.Z()
if(!(d6<d7)){d6=i7
if(!(d5<c9))return A.a(c8,d5)
d7=c8[d5]
if(typeof d6!=="number")return d6.aw()
d7=d6>=d7
d6=d7}else d6=!0
if(d6){d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}d6=d4+3
if(!(d6<a6))return A.a(a5,d6)
if((a5[d6]&1)!==0){if(!(d5<d1))return A.a(d0,d5)
d6=d0[d5]
d6.toString
d6=d6.p(A.Q(i7))
if(0>=d6.length)return A.a(d6,0)
d8=A.az(d6[0])
d6=i9
if(typeof d6!=="number")return d6.P()
d3=B.b.E(B.c.F(d6*d8/100),0,255)}else{d6=d4+2
if(!(d6<a6))return A.a(a5,d6)
d9=a5[d6]
if(d9===255)d3=i9
else{d6=i9
if(typeof d6!=="number")return d6.P()
d3=B.b.E(B.c.F(d6*d9/255),0,255)}}if(d3===0){d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}++d2
break
case 1:d6=d4+2
if(!(d6>=0&&d6<a6))return A.a(a5,d6)
e0=a5[d6]
c3&2&&A.c(c2)
if(!(e0>=0&&e0<64))return A.a(c2,e0)
c2[e0]=d3
if(!(d4>=0&&d4<a6))return A.a(a5,d4)
d6=a5[d4]
if(!(d6>=0&&d6<c5))return A.a(c4,d6)
d6=c4[d6].p(A.Q(i7))
if(0>=d6.length)return A.a(d6,0)
d3=B.b.E(B.c.N(d3*A.az(d6[0])/100),0,255)
if(d3===0){d3=c2[e0]
d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}++d2
break
case 2:if(!(d4>=0&&d4<a6))return A.a(a5,d4)
d6=a5[d4]
if(!(d6>=0&&d6<64))return A.a(c2,d6)
d3=c2[d6];++d2
break
case 3:d6=d4+2
if(!(d6>=0&&d6<a6))return A.a(a5,d6)
d9=a5[d6]
if(d9===255)e1=d3
else{e2=d3*d9+128
e1=B.b.J(e2+B.b.J(e2,8),8)}if(e1!==0){d6=d4+1
if(!(d6>=0&&d6<a6))return A.a(a5,d6)
e3=a5[d6]
if(e3<0){e4=a
e5=b
e6=c
e7=d
e8=e
e9=f}else{b0.toString
f0=a9.bw(e3,i6,f,e,d,c,b,a,b0,b1)
f1=b0.a
d6=f1.length
if(!(f0>=0&&f0<d6))return A.a(f1,f0)
e9=f1[f0]
d7=f0+1
if(!(d7<d6))return A.a(f1,d7)
e8=f1[d7]
d7=f0+2
if(!(d7<d6))return A.a(f1,d7)
e7=f1[d7]
d7=f0+3
if(!(d7<d6))return A.a(f1,d7)
e6=f1[d7]
d7=f0+4
if(!(d7<d6))return A.a(f1,d7)
e5=f1[d7]
d7=f0+5
if(!(d7<d6))return A.a(f1,d7)
e4=f1[d7]}if(a3){d6=d4+3
if(!(d6>=0&&d6<a6))return A.a(a5,d6)
f2=(a5[d6]&1)!==0}else f2=!1
if(!(d4>=0&&d4<a6))return A.a(a5,d4)
d6=a5[d4]
if(!(d6>=0&&d6<c1))return A.a(c0,d6)
A.mm(c0[d6],i7,e1,k,i,h,g,j0,j1,j2,j3,e9,e8,e7,e6,e5,e4,a0,a1,f2,a4,0)}++d2
break
case 5:if(!(d4>=0&&d4<a6))return A.a(a5,d4)
d5=a5[d4]
f3=d5*6
if(!(f3>=0&&f3<b7))return A.a(b6,f3)
f4=b6[f3]
d6=f3+1
if(!(d6<b7))return A.a(b6,d6)
f5=b6[d6]
d6=i7
if(typeof d6!=="number")return d6.Z()
if(!(d6<f4)){d6=i7
if(typeof d6!=="number")return d6.aw()
d6=d6>=f5}else d6=!0
if(d6){d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}d6=d4+3
if(!(d6<a6))return A.a(a5,d6)
f6=a5[d6]
f7=f6>>>1&127
d9=f6>>>8
if((f6&1)!==0){if(!(d5>=0&&d5<b9))return A.a(b8,d5)
d6=b8[d5]
d6.toString
d6=d6.p(A.Q(i7))
if(0>=d6.length)return A.a(d6,0)
d8=A.az(d6[0])
d6=i9
if(typeof d6!=="number")return d6.P()
f8=B.b.E(B.c.F(d6*d8/100),0,255)}else if(d9===255)f8=i9
else{d6=i9
if(typeof d6!=="number")return d6.P()
f8=B.b.E(B.c.F(d6*d9/255),0,255)}if(f8===0){d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}d6=f3+4
if(!(d6<b7))return A.a(b6,d6)
f9=b6[d6]
d6=f3+5
if(!(d6<b7))return A.a(b6,d6)
g0=b6[d6]
d6=d4+2
if(!(d6<a6))return A.a(a5,d6)
e3=a5[d6]
if(e3<0){g1=a
g2=b
g3=c
g4=f}else{b0.toString
f0=a9.bw(e3,i6,f,e,d,c,b,a,b0,b1)
f1=b0.a
d6=f1.length
if(!(f0>=0&&f0<d6))return A.a(f1,f0)
g4=f1[f0]
d7=f0+3
if(!(d7<d6))return A.a(f1,d7)
g3=f1[d7]
d7=f0+4
if(!(d7<d6))return A.a(f1,d7)
g2=f1[d7]
d7=f0+5
if(!(d7<d6))return A.a(f1,d7)
g1=f1[d7]}d6=g4>=0
g5=d6?g2:g4*f9+g2
g6=d6?g4*f9+g2:g2
d6=g3>=0
g7=d6?g1:g3*g0+g1
g8=d6?g3*g0+g1:g1
g9=A.a4(g5,j0,j2,0)
h0=A.a3(g6,j0,j2,0)
h1=A.a4(g7,j1,j3,0)
h2=A.a3(g8,j1,j3,0)
if(g9>=h0||h1>=h2){d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}B.h.m(b3,f7,i7)
B.d.m(b4,f7,i9)
h3=f7*4
B.d.m(b5,h3,j0)
B.d.m(b5,h3+1,j1)
B.d.m(b5,h3+2,j2)
B.d.m(b5,h3+3,j3)
j0=g9
j1=h1
j2=h0
j3=h2
d6=i7
d7=f3+2
if(!(d7<b7))return A.a(b6,d7)
d7=b6[d7]
if(typeof d6!=="number")return d6.aS()
h4=f3+3
if(!(h4<b7))return A.a(b6,h4)
i7=(d6-d7)*b6[h4]
i9=f8;++d2
d3=f8
break
case 6:if(!(d4>=0&&d4<a6))return A.a(a5,d4)
f7=a5[d4]
if(!(f7>=0&&f7<32))return A.a(b3,f7)
i7=b3[f7]
i9=b4[f7]
d3=i9
h3=f7*4
if(!(h3>=0&&h3<128))return A.a(b5,h3)
j0=b5[h3]
d6=h3+1
if(!(d6<128))return A.a(b5,d6)
j1=b5[d6]
d6=h3+2
if(!(d6<128))return A.a(b5,d6)
j2=b5[d6]
d6=h3+3
if(!(d6<128))return A.a(b5,d6)
j3=b5[d6];++d2
break
case 4:if(!(d4>=0&&d4<a6))return A.a(a5,d4)
s=a5[d4]
r=B.d.h(a7,s)
d6=r
if(typeof d6!=="number")return d6.aw()
if(d6>=0){b0.toString
q=a9.bw(r,i6,f,e,d,c,b,a,b0,b1)
p=b0.a
o=a1.af
a1.af=null
try{d6=B.a.h(l,s)
d7=i7
h4=i9
h5=j0
h6=j1
h7=j2
h8=j3
h9=J.v(p,q)
i0=q
if(typeof i0!=="number")return i0.M()
i0=J.v(p,i0+1)
i1=q
if(typeof i1!=="number")return i1.M()
i1=J.v(p,i1+2)
i2=q
if(typeof i2!=="number")return i2.M()
i2=J.v(p,i2+3)
i3=q
if(typeof i3!=="number")return i3.M()
i3=J.v(p,i3+4)
i4=q
if(typeof i4!=="number")return i4.M()
i4=J.v(p,i4+5)
A.kB(d6,d7,h4,k,j,i,h,g,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,a0,a1,a8,a3&&(B.l.h(b2,r)&2)!==0,a4)}finally{a1.sbn(o)}}else A.kB(B.a.h(l,s),i7,i9,k,j,i,h,g,j0,j1,j2,j3,f,e,d,c,b,a,a0,a1,a2,a3,a4);++d2
break
default:++d2}}},
$S:4}
A.iV.prototype={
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
if(typeof p!=="number")return A.r(p)
p=q.$1((a>>>16&255)*(255-p))
if(typeof p!=="number")return p.az()
m=q.$1(f.x*h)
if(typeof m!=="number")return A.r(m)
m=q.$1((a>>>8&255)*(255-m))
if(typeof m!=="number")return m.az()
g=q.$1(f.y*h)
if(typeof g!=="number")return A.r(g)
g=q.$1((a&255)*(255-g))
if(typeof g!=="number")return A.r(g)
return(a&4278190080|p<<16|m<<8|g)>>>0},
$S:28}
A.j5.prototype={
$2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0.k(0)
s=a.b
s.k(0)
r=a.c
A.iY(a1.a,r,a.d,a0)
q=a.e
p=a.f
o=a.r
n=a.w
m=a.x
l=a.y
s.ad(a0,q,p,o,n,m,l)
k=a.z
j=a.Q
i=a.as
h=a.at
g=a.ax
k.aV(s,!1,a2,j,i,h,g)
f=a1.e
if(f==null)e=null
else{r=f.p(r)
if(0>=r.length)return A.a(r,0)
r=r[0]
e=r}if(e==null)e=0
if(e!==0)r=a2.b===0&&e<0
else r=!0
if(r)return
d=k.k3
d.k(0)
A.pd(a0,e,a.ay,d,k.ge5())
s.k(0)
s.ad(d,q,p,o,n,m,l)
c=k.ar(3)
b=k.ar(4)
k.aV(s,!1,c,j,i,h,g)
a2.aT(b)
A.dt(b,c,a2,e>0?2:3)},
$S:29}
A.j4.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=A.ea(a),j=l.d,i=l.b,h=l.c,g=l.a.a
if(k)A.fb(a,i,g,h,!1,b,j,l.e+1)
else{k=g.a
s=k[0]
r=k[1]
q=k[2]
p=k[3]
o=k[4]
n=k[5]
m=j.k2
m.k(0)
A.bx(a,i,s,r,q,p,o,n,0.0625,m,j,0,0)
h=h.a
j.aV(m,!1,b,h[0],h[1],h[2],h[3])}},
$S:30}
A.d.prototype={
b9(a){var s,r,q=this.a
if(q==null){a.a+="$"
return}q.b9(a)
s=this.b
if(A.m(s))a.a+="["+A.A(s)+"]"
else{r="."+A.A(s)
a.a+=r}},
v(a){var s,r=new A.bn("")
this.b9(r)
s=r.a
return s.charCodeAt(0)==0?s:s}}
A.dJ.prototype={
cd(){return"_LayerEffect."+this.b}}
A.b1.prototype={
gel(){var s,r,q=this,p=q.r
if(p===$){s=q.b
s===$&&A.Z()
r=q.c
r===$&&A.Z()
p=q.r=new A.aF(0,0,0+s,0+r)}return p},
gB(){var s,r,q,p=this,o=p.Q
if(o===$){s=p.d
s===$&&A.Z()
r=p.e
r===$&&A.Z()
q=p.ic(s,r)
p.Q!==$&&A.J()
p.Q=q
o=q}return o},
gcX(){var s,r=this,q=r.as
if(q===$){s=B.a.ao(r.w,new A.hy())
r.as!==$&&A.J()
r.as=s
q=s}return q},
en(a,b){var s,r,q=this
if(q.gB())return 0
if(a<=0||b<=1||b>8192)return a
s=q.ch
if(s==null||q.ay!==b){q.ay=b
s=q.ch=q.fo(b)}r=s.length
if(a<r){if(!(a>=0))return A.a(s,a)
r=s[a]}else r=a
return r},
fo(a){var s,r,q,p,o=new Uint8Array(a)
if(0>=a)return A.a(o,0)
o[0]=1
s=this.d
s===$&&A.Z()
A.m2(this,o,s,a,0,1,0,a)
r=new Uint16Array(a)
for(q=0,p=0;p<a;++p){if(o[p]!==0)q=p
if(!(p<a))return A.a(r,p)
r[p]=q}return r},
bf(a,b,c,d){return B.a.ae(this.w,new A.hz(a,b,d,c))},
ic(a,b){return this.bf(a,b,!1,!0)},
a9(a,b){var s=this,r="Composition exceeds command budget (200000)",q=s.x+=a,p=s.at
if(p!=null){B.a.m(p,0,p[0]+a)
if(p[0]>2e5)s.l(b,r)}else if(q>2e5)s.l(b,r)},
l(a,b){return A.C(new A.h7(b+" at "+a.v(0),null,null))},
av(a,b,c){if(!t.P.b(b))this.l(c,"Expected object")
return b},
d2(a,b,c){var s
if(typeof a!="number"||!isFinite(a)){A:{if(A.m(c)){s=new A.d(b,c)
break A}if(typeof c=="string"){s=new A.d(b,c)
break A}s=b
break A}this.l(s,"Expected finite number")}return a},
W(a,b){return this.d2(a,b,null)},
bX(a,b,c){var s,r=this.d2(a,b,c)
if(Math.abs(r)>34028234663852886e22){A:{if(A.m(c)){s=new A.d(b,c)
break A}s=b
break A}this.l(s,"Number exceeds float32 range")}return r},
bW(a,b){return this.bX(a,b,null)},
eo(a,b,c,d){var s,r,q,p,o,n
t.P.a(a)
s=t.gi
s.a(c)
s.a(d)
for(s=a.gaj(),s=s.gH(s),r=this.a.b===B.n,q=b!==B.i;s.u();){p=s.gD()
if(c.b0(0,p))continue
if(r)o=!q||d.b0(0,p)
else o=!1
if(o){o=this.ax
if(o!=null){n=new A.bn("")
new A.d(b,p).b9(n)
p=n.a
o.m(0,p.charCodeAt(0)==0?p:p,"Ignored extra metadata")}}else this.l(new A.d(b,p),"Unsupported field")}},
R(a,b,c){return this.eo(a,b,c,B.H)},
eT(a,b,c){t.P.a(a)
if(a.h(0,b)!=null&&!J.k(a.h(0,b),0)&&!J.k(a.h(0,b),!1))this.l(new A.d(c,b),"Unsupported nonzero "+b)},
es(h2,h3,h4,h5,h6,h7,h8,h9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8=this,f9="layers",g0=null,g1="ip",g2="op",g3="fr",g4="Expected object",g5="hasMask",g6="tp",g7="td",g8="masksProperties",g9="shapes",h0="refId",h1=t.P
h1.a(h2)
t.jg.a(h3)
t.gi.a(h7)
t.lx.a(h8)
t.f8.a(h4)
t.lG.a(h9)
f8.ax=h9
s=h5===B.i?B.b7:new A.d(h5,f9)
if(h6==null){r=$.kX()
A.nq(h2)
r=r.a.get(h2)}else r=h6
q=r!==!1
f8.at=h4==null?A.e([1],t.X):h4
f8.R(h2,B.i,B.aJ)
f8.eT(h2,"ddd",B.i)
for(r=["fonts","chars","slots","props"],p=r.length,o=f8.a,n=o.b===B.n,m=t.j,l=0;l<p;++l){k=r[l]
if(n&&k==="fonts"){j=h2.h(0,k)
if(j instanceof A.y&&j.gn(j)===1&&m.b(j.h(0,"list"))&&J.ee(m.a(j.h(0,"list")))){i=f8.ax
if(i!=null){h=new A.bn("")
new A.d(B.i,k).b9(h)
g=h.a
i.m(0,g.charCodeAt(0)==0?g:g,"Ignored empty font list")}continue}}f=h2.h(0,k)
i=!1
if(f!=null)if(!(m.b(f)&&J.ee(f)))i=!(f instanceof A.y&&f.gL(f))
if(i)f8.l(new A.d(B.i,k),"Unsupported "+k)}f8.b=f8.W(h2.h(0,"w"),new A.d(B.i,"w"))
f8.c=f8.W(h2.h(0,"h"),new A.d(B.i,"h"))
f8.d=f8.W(h2.h(0,g1),new A.d(B.i,g1))
f8.e=f8.W(h2.h(0,g2),new A.d(B.i,g2))
r=f8.f=f8.W(h2.h(0,g3),new A.d(B.i,g3))
e=f8.e-f8.d
if(f8.b<=0||f8.c<=0||r<0.001||r>1e4||e<=0||e>36e3)f8.l(B.i,"Invalid bounds/timing")
r=h3==null
d=r?A.M(t.N,t.km):h3
if(r)for(r=["assets","comps"],p=r.length,l=0;l<p;++l){c=r[l]
b=h2.h(0,c)
if(b==null)b=[]
if(!m.b(b))f8.l(new A.d(B.i,c),"Expected asset definitions")
for(a=0;n=J.G(b),a<n.gn(b);++a){a0=new A.d(new A.d(B.i,c),a)
n=n.h(b,a)
if(!h1.b(n))f8.l(a0,g4)
a1=n.h(0,"id")
if(typeof a1!="string")f8.l(new A.d(B.i,c),"Expected asset id")
d.m(0,a1,new A.X(n,a0))}}a2=h2.h(0,f9)
if(!m.b(a2))f8.l(s,"Expected layers")
a3=h8==null?A.M(t.ai,t.e):h8
a4=new A.iy(f8,a2,s,new A.ah(t.eB),new A.bM(t.bY))
r=t.S
p=t.C
a5=A.M(r,p)
a6=A.M(p,r)
r=A.e([],t.f)
a7=new A.hE(f8,r)
a8=A.M(p,t.bj)
for(p=J.G(a2),n=f8.w,i=t.n,g=t.x,a9=t.Y,b0=t.pg,b1=t.N,b2=t.z,a=0;a<p.gn(a2);++a){b3=new A.d(s,a)
f8.a9(1,b3)
b4=p.h(a2,a)
if(!h1.b(b4))f8.l(b3,g4)
f8.eo(b4,b3,B.aI,B.G)
b5=b4.h(0,"bm")
if(b5==null)b6=0
else b6=A.m(b5)?b5:g0
if(b6==null||b6<0||b6>16)f8.l(new A.d(b3,"bm"),"Blend mode "+A.A(b4.h(0,"bm")))
for(b5=["ddd","ao"],b7=b5.length,l=0;l<b7;++l)f8.eT(b4,b5[l],b3)
if(b4.h(0,g5)!=null&&!A.bc(b4.h(0,g5))&&!J.k(b4.h(0,g5),0)&&!J.k(b4.h(0,g5),1))f8.l(new A.d(b3,g5),"Expected boolean hasMask")
b5=b4.h(0,"tt")
if(b5==null)b8=0
else b8=A.m(b5)?b5:g0
if(b8==null||b8<0||b8>4)f8.l(new A.d(b3,"tt"),"Matte type")
if(b4.h(0,g6)!=null&&!J.k(b4.h(0,g6),0)){b5=!0
if(b8!==0)if(a!==0){b5=b4.h(0,g6)
b7=a-1
b9=J.v(p.h(a2,b7),"ind")
b5=!J.k(b5,b9==null?b7:b9)}if(b5)f8.l(new A.d(b3,g6),"Unsupported nonzero tp")}if(b4.h(0,g7)!=null&&!J.k(b4.h(0,g7),0)&&!J.k(b4.h(0,g7),1))f8.l(new A.d(b3,g7),"Matte source flag")
c0=f8.fq(b4.h(0,g8),new A.d(b3,g8))
if(q){h1.a(b4)
a7.hB(b4,m.a(m.b(b4.h(0,g9))?b4.h(0,g9):B.B),b3,r)}b5=b4.h(0,"sr")
if(b5==null)b5=1
c1=f8.W(b5,new A.d(b3,"sr"))
if(c1===0)f8.l(new A.d(b3,"sr"),"Invalid zero time stretch")
c2=b4.h(0,"ty")
b5=J.aH(c2)
if(!b5.I(c2,4)&&!b5.I(c2,3)&&!b5.I(c2,0)&&!b5.I(c2,1))f8.l(new A.d(b3,"ty"),"Layer type "+A.A(c2))
c3=f8.fB(b4.h(0,"ef"),new A.d(b3,"ef"),a2)
c4=c3.a
c5=c3.b
c6=f8.fT(b4.h(0,"sy"),new A.d(b3,"sy"))
if(c6!=null&&c4!=null)f8.l(new A.d(b3,"ef"),"Fill with Inner Shadow")
b7=c5==null
b9=!b7
if(b9)c7=!b5.I(c2,4)||b8!==0||b6!==0
else c7=!1
if(c7)f8.l(c5.b,"Set Matte requires a normal shape layer without a track matte")
c8=f8.ea(b4.h(0,"ks"),new A.d(b3,"ks"))
if(b5.I(c2,4))c9=f8.fR(b4.h(0,g9),new A.d(b3,g9),a4)
else if(b5.I(c2,1)){c7=b4.h(0,"sw")
if(c7==null)c7=0
d0=f8.W(c7,new A.d(b3,"sw"))
c7=b4.h(0,"sh")
if(c7==null)c7=0
d1=f8.W(c7,new A.d(b3,"sh"))
d2=b4.h(0,"sc")
if(typeof d2!="string"||!B.o.f0(d2,"#"))f8.l(new A.d(b3,"sc"),"Invalid solid color")
d3=A.qh(B.o.f3(d2,1),16)
c7=B.b.J(d3,16)
d4=B.b.J(d3,8)
d5=new Float32Array(A.a1(A.e([d0*0.5,d1*0.5],i)))
d6=$.cm()
d7=new A.aN(!1,!1,new A.O(d5,g0,!1,d6,!1),new A.O(new Float32Array(A.a1(A.e([d0,d1],i))),g0,!1,d6,!1),new A.O(new Float32Array(A.a1(A.e([0],i))),g0,!1,d6,!1))
d8=new A.O(new Float32Array(A.a1(A.e([(c7&255)/255,(d4&255)/255,(d3&255)/255],i))),g0,!1,d6,!1)
d8.f=!0
d9=$.fg()
e0=$.fi()
e1=A.ks(A.e([d7],g),d8,d9,e0,!1,!1,1,1,4,g0,g0)
d6=A.e([d7],g)
d4=A.e([e1],a9)
c7=$.fj()
c9=A.kp(d6,d4,A.iF(c7,c7,$.fh(),$.cn(),d9,g0,g0,g0,g0))}else c9=g0
if(b5.I(c2,0)){a1=b4.h(0,h0)
e2=d.h(0,a1)
if(typeof a1!="string"||e2==null||!m.b(e2.a.h(0,f9)))f8.l(new A.d(b3,h0),"Missing precomposition")
e3=e2.a
e4=e2.b
if(h7.b0(0,a1))f8.l(new A.d(b3,h0),"Cyclic precomposition")
b5=b4.h(0,"w")
if(b5==null)b5=f8.b
e5=f8.W(b5,new A.d(b3,"w"))
b5=b4.h(0,"h")
if(b5==null)b5=f8.c
e6=f8.W(b5,new A.d(b3,"h"))
e7=e3.h(0,g1)!=null?f8.W(e3.h(0,g1),new A.d(b3,h0)):0
e8=e3.h(0,g2)!=null?f8.W(e3.h(0,g2),new A.d(b3,h0)):e7+(f8.e-f8.d)
e9=e8>e7?e8:e7+(f8.e-f8.d)
f0=e3.h(0,g3)!=null?f8.W(e3.h(0,g3),new A.d(b3,h0)):f8.f
if(f0<0.001||f0>1e4)f8.l(new A.d(b3,h0),"Invalid precomp frame rate")
f1=new A.dY([a1,e5,e6,e7,e9])
f2=a3.h(0,f1)
if(f2==null){f2=A.kn(o)
b5=A.nC(["w",e5,"h",e6,"ip",e7,"op",e9,"fr",f8.f,"layers",e3.h(0,f9)],b1,b2)
c7=A.nD(b1)
c7.an(0,h7)
c7.j(0,a1)
f2.es(b5,d,f8.at,e4,q,c7,a3,h9)
a3.m(0,f1,f2)
f8.x=f8.x+f2.x
f3=f2}else{f8.a9(f2.x,new A.d(b3,h0))
f3=new A.eZ(new A.ah(b0)).dc(f2)}f8.y=B.A.da(f8.y,f3.y)}else f3=g0
f4=b4.h(0,"tm")!=null?f8.K(b4.h(0,"tm"),new A.d(b3,"tm"),1,A.e([0],i)):g0
b5=b4.h(0,g1)
if(b5==null)b5=f8.d
b5=f8.W(b5,new A.d(b3,g1))
c7=b4.h(0,g2)
if(c7==null)c7=f8.e
c7=f8.W(c7,new A.d(b3,g2))
d4=J.k(b4.h(0,"hd"),!0)
d5=b4.h(0,"st")
if(d5==null)d5=0
d5=f8.W(d5,new A.d(b3,"st"))
f5=A.lK(c8,c9,b5,c7,d4,b6,f3,c4,c6,c0,b7?b8:1,d5,c1,f4,b9)
if(b9)a8.m(0,f5,c5)
B.a.j(n,f5)
b5=b4.h(0,"ind")
if(b5==null)a1=a
else a1=A.m(b5)?b5:g0
if(a1==null||a5.aJ(a1))f8.l(new A.d(b3,"ind"),"Invalid/duplicate layer id")
a5.m(0,a1,f5)
f6=b4.h(0,"parent")
if(f6!=null){f7=A.m(f6)?f6:g0
if(f7==null)f8.l(new A.d(b3,"parent"),"Invalid parent id")
a6.m(0,f5,f7)}}f8.fV(a2,a5,a8,s)
f8.fW(a5,a6,s)
f8.h6()
f8.ax=null},
hH(a,b){var s=null
return this.es(a,s,s,B.i,s,B.H,s,b)},
fq(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="pt"
if(a==null)return g
if(!t.j.b(a))h.l(b,"Expected list")
s=J.G(a)
if(s.gL(a))return g
r=A.e([],t.hi)
for(q=t.n,p=t.P,o=0;o<s.gn(a);++o){n=new A.d(b,o)
m=s.h(a,o)
if(!p.b(m))h.l(n,"Expected object")
h.R(m,n,B.aH)
l=J.k(m.h(0,"inv"),!0)
k=A.iP(m.h(0,"mode"))
if(k==null)k="a"
if(!B.aO.b0(0,k))h.l(new A.d(n,"mode"),"Unsupported mask mode "+k)
if(m.h(0,f)==null)h.l(new A.d(n,f),"Missing mask path")
j=h.dQ(m.h(0,f),new A.d(n,f))
i=m.h(0,"o")!=null?h.K(m.h(0,"o"),new A.d(n,"o"),1,A.e([100],q)):new A.O(new Float32Array(A.a1(A.e([100],q))),g,!1,$.cm(),!1)
B.a.j(r,new A.ak(j,k,i,l,m.h(0,"x")!=null?h.K(m.h(0,"x"),new A.d(n,"x"),1,A.e([0],q)):g))}return r},
fV(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this
t.j.a(a)
t.fC.a(b)
t.ly.a(c)
for(s=i.w,r=0;r<s.length;++r){q=s[r]
if(q.y!==0&&!q.ax){if(r===0)i.l(new A.d(new A.d(d,r),"tt"),"Missing preceding matte source")
p=r-1
if(!(p>=0&&p<s.length))return A.a(s,p)
o=s[p]
if(o.y!==0)i.l(new A.d(new A.d(d,r),"tt"),"Chained matte")
q.ay=o
o.ch=!0
i.a9(4,new A.d(new A.d(d,r),"tt"))}}for(p=new A.aX(c,A.p(c).i("aX<1,2>")).gH(0);p.u();){n=p.d
m=n.a
l=n.b
k=l.b
o=b.h(0,l.a)
j=!0
if(o!=null)if(o.b!=null)if(!o.e)j=o!==m&&o.y!==0
if(j)i.l(k,"Set Matte requires a visible shape source without its own matte")
m.ay=o
i.a9(4,k)}for(p=J.G(a),r=0;r<s.length;++r){if(J.k(J.v(p.h(a,r),"td"),1)){if(!(r<s.length))return A.a(s,r)
j=!s[r].ch}else j=!1
if(j)i.l(new A.d(new A.d(d,r),"td"),"Unpaired matte source")}},
fW(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.fC.a(a)
t.ac.a(b)
s=new A.ah(t.I)
for(r=new A.aX(b,A.p(b).i("aX<1,2>")).gH(0);r.u();){q=r.d
p=q.b
o=a.h(0,p)
if(o==null)h.l(c,"Missing parent "+p)
q.a.db=o
o.CW=!0
p=s.h(0,o)
n=(p==null?0:p)+1
s.m(0,o,n)
if(n>=2)h.z=!0}for(r=h.w,p=r.length,m=t.C,l=0;l<r.length;r.length===p||(0,A.T)(r),++l){k=r[l]
j=A.lh(m)
for(i=k;i!=null;i=i.db)if(!j.j(0,i))h.l(c,"Cyclic parenting")}},
h6(){var s,r,q
for(s=this.w,r=s.length-1;r>=0;--r){if(!(r<s.length))return A.a(s,r)
q=s[r]
if(q.e){q.ay=q.at=q.as=q.z=q.f=q.b=null
if(!q.CW&&!q.ch)B.a.bi(s,r)}}for(r=0;r<s.length;++r)s[r].cx=r},
am(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.w,r=s.length-1,q=null;r>=0;--r){if(!(r<s.length))return A.a(s,r)
p=s[r]
if(!p.ch){if(!p.e)o=(p.b!=null||p.f!=null)&&a>=p.c&&a<p.d
else o=!1
o=!o}else o=!0
if(o)continue
o=p.a.e.p(a)
if(0>=o.length)return A.a(o,0)
if(B.c.N(B.b.E(B.c.F(255*A.az(o[0])/100),0,255)*p.bk(a)/255)===0)continue
n=p.ay
m=p.am(a)
if(m==null)continue
if(n!=null){o=p.y
l=o===2||o===4
if(!n.e)o=(n.b!=null||n.f!=null)&&a>=n.c&&a<n.d
else o=!1
if(o){o=n.a.e.p(a)
if(0>=o.length)return A.a(o,0)
k=B.c.N(B.b.E(B.c.F(255*A.az(o[0])/100),0,255)*n.bk(a)/255)>0}else k=!1
if(!k){if(!l)continue}else if(!l){j=n.am(a)
if(j==null)continue
m=m.bZ(j)
if(m.a>=m.c||m.b>=m.d)continue}}q=A.cV(q,m)}if(q==null)return null
i=q.bZ(this.gel())
return i.gL(0)?null:i},
ea(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h="p",g=a==null?A.M(t.N,t.z):i.av(0,a,b)
i.R(g,b,B.aU)
for(s=["rx","ry","rz","or"],r=s.length,q=0;q<r;++q){p=s[q]
if(g.h(0,p)!=null)i.l(new A.d(b,p),"3D transform")}s=t.n
o=i.K(g.h(0,"sk"),new A.d(b,"sk"),1,A.e([0],s))
n=i.K(g.h(0,"sa"),new A.d(b,"sa"),1,A.e([0],s))
m=g.h(0,h)
if(m instanceof A.y&&J.k(m.h(0,"s"),!0)){l=i.av(0,m,new A.d(b,h))
i.R(l,new A.d(b,h),B.aL)
k=i.K(l.h(0,"x"),new A.d(new A.d(b,h),"x"),1,A.e([0],s))
j=i.K(l.h(0,"y"),new A.d(new A.d(b,h),"y"),1,A.e([0],s))
m=null}else{k=null
j=null}return A.iF(i.aI(g.h(0,"a"),new A.d(b,"a"),2,A.e([0,0],s),!0),i.aI(m,new A.d(b,h),2,A.e([0,0],s),!0),i.hx(g.h(0,"s"),new A.d(b,"s"),2,A.e([100,100],s),100),i.K(g.h(0,"r"),new A.d(b,"r"),1,A.e([0],s)),i.K(g.h(0,"o"),new A.d(b,"o"),1,A.e([100],s)),k,j,o,n)},
fB(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="Expected object",a7="en",a8="ef",a9=t.j
a9.a(b2)
if(b0==null)return B.az
if(!a9.b(b0))a5.l(b1,"Expected effects array")
for(s=J.bz(b2),r=t.n,q=t.P,p=a5.a.b===B.n,o=null,n=null,m=0;l=J.G(b0),m<l.gn(b0);++m){k=new A.d(b1,m)
l=l.h(b0,m)
if(!q.b(l))a5.l(new A.d(b1,m),a6)
j=A.mf(l)
i=j==null
if(i&&p&&A.m(l.h(0,"ty"))){l=a5.ax
if(l!=null){h=new A.bn("")
k.b9(h)
i=h.a
l.m(0,i.charCodeAt(0)==0?i:i,"Ignored unsupported visual effect")}continue}a5.R(l,k,B.aQ)
if(i)a5.l(k,"Unsupported visual effect")
if(J.k(l.h(0,a7),0)||J.k(l.h(0,a7),!1))continue
if(l.h(0,a7)!=null&&!J.k(l.h(0,a7),1)&&!J.k(l.h(0,a7),!0))a5.l(new A.d(k,a7),"Invalid effect enabled flag")
if(j!==B.J){g=j===B.I
if(o!=null||n!=null)a5.l(k,"Multiple visual effects")
f=g?B.a1:B.a3
e=l.h(0,a8)
if(!a9.b(e)||J.am(e)!==f.length)a5.l(new A.d(k,a8),"Invalid effect parameters")
d=new A.hl(a5,k,e,f)
c=new A.hm(a5,d,k)
if(g){for(l=[0,1,3,4,5],i=l.length,b=0;b<i;++b)c.$2(l[b],0)
o=new A.eY(d.$2$dimensions(2,3),d.$1(6))}else{for(l=[B.au,B.av,B.aw,B.ax,B.ay],i=l.length,b=0;b<i;++b){a=l[b]
c.$2(a.a,a.b)}a0=d.$1(0)
l=a0.p(0)
if(0>=l.length)return A.a(l,0)
a1=l[0]
a2=new A.d(new A.d(new A.d(k,a8),0),"v")
if(a0.a==null||a1<=0||a1!==B.c.eN(a1))a5.l(a2,"Expected a static layer index")
n=new A.X(B.c.F(a1),a2)}continue}a3=l.h(0,a8)
if(!a9.b(a3)||J.am(a3)!==1)a5.l(k,"Invalid layer control")
l=J.l1(a3)
if(!q.b(l))a5.l(new A.d(new A.d(k,a8),0),a6)
a5.R(l,new A.d(new A.d(k,a8),0),B.E)
if(!J.k(l.h(0,"ty"),10)||!J.k(l.h(0,"mn"),"ADBE Layer Control-0001"))a5.l(k,"Unsupported effect control")
a0=a5.K(l.h(0,"v"),new A.d(new A.d(new A.d(k,a8),0),"v"),1,A.e([0],r))
a4=a0.a
if(a4==null)a4=a0.b.e
for(l=a4.length,b=0;b<l;++b){a1=a4[b]
if(a1===B.c.eN(a1))i=a1!==0&&!s.ao(b2,new A.hk(a1))
else i=!0
if(i)a5.l(k,"Missing layer control target")}}return new A.X(o,n)},
fT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a!=null)s=t.j.b(a)&&J.ee(a)
else s=!0
if(s)return null
if(!t.j.b(a)||J.am(a)!==1)d.l(b,"Expected one Inner Shadow style")
r=new A.d(b,0)
q=d.av(0,J.l1(a),r)
if(!J.k(q.h(0,"ty"),2))d.l(new A.d(r,"ty"),"Unsupported layer style")
d.R(q,r,B.aF)
p=new A.hr(d,q,r)
for(s=["s","ch","no"],o=s.length,n=0;n<o;++n){m=s[n]
if(!J.k(p.$2(m,0),0))d.l(new A.d(r,m),"Unsupported Inner Shadow parameter")}if(!J.k(p.$2("bm",1),1))d.l(new A.d(r,"bm"),"Inner Shadow requires Multiply")
l=d.K(q.h(0,"c"),new A.d(r,"c"),3,A.e([0,0,0],t.n))
if(l.a==null)d.l(new A.d(r,"c"),"Animated Inner Shadow")
k=l.p(0)
s=p.$2("o",100)
if(typeof s!=="number")return s.P()
j=B.b.E(B.c.N(s*255/100),0,255)
s=p.$2("a",0)
if(typeof s!=="number")return s.a1()
i=B.c.a1(s,360)*3.141592653589793/180
h=p.$2("d",0)
if(h<0)d.l(new A.d(r,"d"),"Negative Inner Shadow distance")
if(h===0||j===0)return null
s=Math.cos(i)
o=Math.sin(i)
g=k.length
if(0>=g)return A.a(k,0)
f=B.b.E(B.c.N(k[0]*255),0,255)
if(1>=g)return A.a(k,1)
e=B.b.E(B.c.N(k[1]*255),0,255)
if(2>=g)return A.a(k,2)
return A.lJ(-s*h,o*h,(j<<24|f<<16|e<<8|B.b.E(B.c.N(k[2]*255),0,255))>>>0)},
dQ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=c.b=null
c.c=!1
s=this.hy(a,b,-1,A.e([],t.n),new A.hs(c),new A.ht(c,this,a))
r=A.e([],t.de)
q=s.b
if(q!=null&&c.c){p=c.a
p.toString
o=q.a.length
n=A.aY(o,!1,!1,t.y)
m=c.b
m.toString
for(l=p.length,k=m,j=0;j<o;++j){m=j*2
i=m<l
h=i?p[m]:0
if(i){++m
if(!(m<l))return A.a(p,m)
g=p[m]}else g=0
B.a.m(n,j,h===0?k:h===1)
k=g===0?n[j]:g===1}for(m=o-1,i=q.d,f=i.length,j=0;j<o;++j){e=j*2
if(e<l){++e
if(!(e<l))return A.a(p,e)
g=p[e]}else g=0
e=n[j]
if(!(j<f))return A.a(i,j)
if((i[j]&1)!==0)d=e
else d=g!==0?g===1:B.a.h(n,Math.min(j+1,m))
B.a.j(r,new A.X(e,d))}}this.a9(s.gbj()/6|0,b)
p=c.b
return new A.ar(s,p!==!1,r,!1)},
dG(d8,d9,e0,e1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this,d3=null,d4="d",d5="Path direction",d6="ks",d7="r"
if(e1>64)d2.l(d9,"Shape group nesting exceeds 64")
if(!t.j.b(d8))d2.l(d9,"Expected shape list")
s=t.x
r=A.e([],s)
q=A.e([],t.Y)
for(p=t.P,o=t.iv,n=t.aO,m=n.i("n.E"),l=t.n,k=t.t,j=t.S,i=t.D,h=t.lQ,g=t.kF,f=t.lU,e=e1+1,d=d3,c=0;b=J.G(d8),c<b.gn(d8);++c){a=new A.d(d9,c)
d2.a9(1,a)
a0=b.h(d8,c)
if(!p.b(a0))d2.l(a,"Expected object")
a1=a0.h(0,"ty")
a2=a0.h(0,"bm")
if(a2==null)a3=0
else a3=A.m(a2)?a2:d3
if(a3==null||a3<0||a3>16)d2.l(new A.d(a,"bm"),"Blend mode "+A.A(a0.h(0,"bm")))
a4=J.k(a0.h(0,"hd"),!0)
switch(a1){case"tr":if(d!=null||c!==b.gn(d8)-1)d2.l(a,"Transform must be last and unique")
d=d2.ea(a0,a)
break
case"gr":d2.R(a0,a,B.aK)
a5=d2.dG(a0.h(0,"it"),new A.d(a,"it"),e0,e)
if(!a4){B.a.j(r,a5)
B.a.j(q,a5)}break
case"sh":d2.R(a0,a,B.aM)
if(a0.h(0,d4)!=null&&!J.k(a0.h(0,d4),1)&&!J.k(a0.h(0,d4),2)&&!J.k(a0.h(0,d4),3))d2.l(new A.d(a,d4),d5)
if(a0.h(0,d6)==null)d2.l(new A.d(a,d6),"Missing path data")
a6=e0.d9(a0.h(0,d6),new A.d(a,d6))
if(J.k(a0.h(0,d4),3)&&!a6.w)a6=new A.ar(a6.e,a6.f,a6.r,!0)
if(!a4)B.a.j(r,new A.R(a6))
break
case"rc":case"el":d2.R(a0,a,B.aR)
if(a0.h(0,d4)!=null&&!J.k(a0.h(0,d4),1)&&!J.k(a0.h(0,d4),2)&&!J.k(a0.h(0,d4),3))d2.l(new A.d(a,d4),d5)
a7=d2.aI(a0.h(0,"p"),new A.d(a,"p"),2,A.e([0,0],l),!0)
a8=d2.aI(a0.h(0,"s"),new A.d(a,"s"),2,A.e([0,0],l),!0)
a9=d2.K(a0.h(0,d7),new A.d(a,d7),1,A.e([0],l))
d2.a9(8,a)
if(!a4)B.a.j(r,new A.R(new A.aN(J.k(a1,"el"),J.k(a0.h(0,d4),3),a7,a8,a9)))
break
case"sr":d2.R(a0,a,B.aP)
b0=a0.h(0,"sy")
if(b0==null)b0=1
b=J.aH(b0)
if(!b.I(b0,1)&&!b.I(b0,2))d2.l(new A.d(a,"sy"),"PolyStar type "+A.A(b0))
if(a0.h(0,d4)!=null&&!J.k(a0.h(0,d4),1)&&!J.k(a0.h(0,d4),2)&&!J.k(a0.h(0,d4),3))d2.l(new A.d(a,d4),d5)
b1=d2.K(a0.h(0,"pt"),new A.d(a,"pt"),1,A.e([5],l))
a7=d2.aI(a0.h(0,"p"),new A.d(a,"p"),2,A.e([0,0],l),!0)
b2=d2.K(a0.h(0,d7),new A.d(a,d7),1,A.e([0],l))
b3=d2.K(a0.h(0,"or"),new A.d(a,"or"),1,A.e([0],l))
b4=d2.K(a0.h(0,"os"),new A.d(a,"os"),1,A.e([0],l))
if(b.I(b0,1))b5=a0.h(0,"ir")!=null?d2.K(a0.h(0,"ir"),new A.d(a,"ir"),1,A.e([0],l)):$.cn()
else b5=d3
if(b.I(b0,1))b6=a0.h(0,"is")!=null?d2.K(a0.h(0,"is"),new A.d(a,"is"),1,A.e([0],l)):$.cn()
else b6=d3
d2.a9(12,a)
if(!a4)B.a.j(r,new A.R(new A.b4(b.I(b0,1),J.k(a0.h(0,d4),3),b1,a7,b2,b3,b4,b5,b6)))
break
case"tm":d2.R(a0,a,B.aT)
b7=a0.h(0,"m")
if(b7==null)b7=1
b=J.aH(b7)
if(!b.I(b7,1)&&!b.I(b7,2))d2.l(new A.d(a,"m"),"Trim mode")
a2=A.e([],s)
b8=new A.bR(a2,d2.K(a0.h(0,"s"),new A.d(a,"s"),1,A.e([0],l)),d2.K(a0.h(0,"e"),new A.d(a,"e"),1,A.e([100],l)),d2.K(a0.h(0,"o"),new A.d(a,"o"),1,A.e([0],l)),b.I(b7,2),A.M(j,i))
if(!a4){b9=A.e([],h)
new A.hq(d2,a,b9).$1(r)
B.a.an(a2,new A.a2(b9,g.a(new A.ho()),f))
for(c0=0;c0<b9.length;++c0)b9[c0].a=new A.aP(b8,c0)}d2.a9(1,a)
break
case"fl":case"st":case"gf":case"gs":d2.R(a0,a,B.aD)
b=J.aH(a1)
c1=b.I(a1,"st")||b.I(a1,"gs")
if(c1)d2.y=!0
c2=c1?d2.fA(a0.h(0,d4),new A.d(a,d4)):d3
c3=a0.h(0,d7)
if(c3==null)c3=1
a2=J.aH(c3)
if(!a2.I(c3,1)&&!a2.I(c3,2))d2.l(new A.d(a,d7),"Fill rule")
c4=a0.h(0,"lc")
if(c4==null)c5=1
else c5=A.m(c4)?c4:d3
c4=a0.h(0,"lj")
if(c4==null)c6=1
else c6=A.m(c4)?c4:d3
if(c5==null||c5<1||c5>3||c6==null||c6<1||c6>3)d2.l(a,"Stroke cap/join")
c7=d2.hw(a0.h(0,"c"),new A.d(a,"c"),3,A.e([0,0,0],l),!1)
c7.f=!0
c8=d2.K(a0.h(0,"o"),new A.d(a,"o"),1,A.e([100],l))
c9=!c1&&a0.h(0,"w")==null?$.fi():d2.K(a0.h(0,"w"),new A.d(a,"w"),1,A.e([1],l))
if(!a4){d2.a9(r.length+2,a)
c4=A.aq(r,k)
a2=a2.I(c3,2)
d0=a0.h(0,"ml")
if(d0==null)d0=4
d0=d2.W(d0,new A.d(a,"ml"))
B.a.j(q,A.ks(c4,c7,c8,c9,c1,a2,c5,c6,d0,c2,b.I(a1,"gf")||b.I(a1,"gs")?d2.fQ(a0,a):d3))}else d2.a9(2,a)
break
case"mm":d2.R(a0,a,B.aN)
b=a0.h(0,"mm")
if(b==null)b7=1
else b7=A.m(b)?b:d3
if(b7==null||b7<1||b7>5)d2.l(new A.d(a,"mm"),"Shape op mm mode "+A.A(a0.h(0,"mm")))
if(!a4&&r.length!==0){d2.a9(r.length+1,a)
d1=A.aq(new A.dz(r,o.a(new A.hp()),n),m)
B.a.k(r)
b=d1.length
if(b===1){if(b7!==3)B.a.j(r,B.a.gab(d1))}else if(b>1)B.a.j(r,new A.R(new A.ax(d1,b7)))}else{if(a4)B.a.k(r)
d2.a9(1,a)}break
default:d2.l(new A.d(a,"ty"),"Shape op "+A.A(a1))}}if(d==null){s=$.fj()
s=A.iF(s,s,$.fh(),$.cn(),$.fg(),d3,d3,d3,d3)}else s=d
a5=A.kp(r,q,s)
if(e1===0)A.op(a5)
return a5},
fR(a,b,c){return this.dG(a,b,c,0)},
fA(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(a==null)return null
if(!t.j.b(a))j.l(b,"Expected dash array")
s=A.e([],t.w)
for(r=t.n,q=t.P,p=null,o=0;n=J.G(a),o<n.gn(a);++o){m=new A.d(b,o)
n=n.h(a,o)
if(!q.b(n))j.l(new A.d(b,o),"Expected object")
j.R(n,m,B.aS)
l=j.K(n.h(0,"v"),new A.d(m,"v"),1,A.e([0],r))
k=n.h(0,"n")
n=J.aH(k)
if(n.I(k,"o")){if(p!=null)j.l(m,"Duplicate dash offset")
p=l}else if(n.I(k,(s.length&1)===0?"d":"g"))B.a.j(s,l)
else j.l(new A.d(m,"n"),"Expected alternating dash/gap")}r=s.length
if(r===0)return null
if((r&1)===1)B.a.j(s,B.a.gak(s))
return A.lG(s,p==null?$.cn():p)},
fQ(a,b){var s,r,q,p,o,n,m,l,k=this
t.P.a(a)
s=k.av(0,a.h(0,"g"),new A.d(b,"g"))
k.R(s,new A.d(b,"g"),B.aV)
r=s.h(0,"p")
r=A.m(r)?r:null
if(r==null||r<=0)k.l(new A.d(new A.d(b,"g"),"p"),"Invalid gradient stop count")
q=t.n
p=k.hv(s.h(0,"k"),new A.d(new A.d(b,"g"),"k"),-1,A.e([],q),new A.hn(k,r))
if(!J.k(a.h(0,"t"),1)&&!J.k(a.h(0,"t"),2))k.l(new A.d(b,"t"),"Gradient type")
o=k.aI(a.h(0,"s"),new A.d(b,"s"),2,A.e([0,0],q),!0)
n=k.aI(a.h(0,"e"),new A.d(b,"e"),2,A.e([0,0],q),!0)
m=J.k(a.h(0,"t"),2)
l=a.h(0,"h")==null?null:k.K(a.h(0,"h"),new A.d(b,"h"),1,A.e([0],q))
return A.lI(r,p,o,n,m,l,a.h(0,"a")==null?null:k.K(a.h(0,"a"),new A.d(b,"a"),1,A.e([0],q)))},
aY(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k=this
t.bd.a(d)
t.c.a(f)
t.a5.a(e)
if(a==null)return h?A.oi(d):A.lD(d)
s=k.av(0,a,b)
k.R(s,b,B.F)
if(s.h(0,"a")!=null&&!J.k(s.h(0,"a"),0)&&!J.k(s.h(0,"a"),1))k.l(new A.d(b,"a"),"Invalid animated flag")
if(s.h(0,"x")!=null&&!J.k(s.h(0,"x"),""))k.l(new A.d(b,"x"),"Expressions")
r=new A.d(b,"k")
q=s.h(0,"k")
if(!J.k(s.h(0,"a"),1)){if(t.j.b(q)){p=J.G(q)
p=p.gaN(q)&&p.ga4(q) instanceof A.y&&J.v(p.ga4(q),"t")!=null}else p=!1
p=!p}else p=!1
if(p){o=k.bu(q,r,c,i,f,null,0,0)
if(h&&f==null){p=o.length
if(p===1){if(0>=p)return A.a(o,0)
n=o[0]
if(n===0)return $.cn()
if(n===1)return $.fi()
if(n===100)return $.fg()}else if(p===2){if(0>=p)return A.a(o,0)
m=o[0]
if(1>=p)return A.a(o,1)
l=o[1]
if(m===0&&l===0)return $.fj()
if(m===100&&l===100)return $.fh()}}return new A.O(o,null,!1,$.cm(),!1)}if(!t.j.b(q)||J.ee(q))k.l(r,"Expected keyframes")
return k.fl(q,r,c,i,g,f,e)},
K(a,b,c,d){return this.aY(a,b,c,d,null,null,!1,!0,0)},
aI(a,b,c,d,e){return this.aY(a,b,c,d,null,null,e,!0,0)},
hw(a,b,c,d,e){return this.aY(a,b,c,d,null,null,!1,e,0)},
hv(a,b,c,d,e){return this.aY(a,b,c,d,null,e,!1,!0,0)},
hy(a,b,c,d,e,f){return this.aY(a,b,c,d,e,f,!1,!0,0)},
hx(a,b,c,d,e){return this.aY(a,b,c,d,null,null,!1,!0,e)},
cw(a,b,c,d){var s
A.j(c)
if(b==null)return new Float32Array(c)
if(c!==d){s=a.a
s.toString
this.l(s,"Morph topology/component count changes")}return b},
bu(a,b,c,d,e,f,g,h){var s,r,q,p,o,n=this
t.c.a(e)
if(e!=null)return e.$5(a,b,f,g,h)
if(f==null)s=new Float32Array(c)
else s=f
if(t.j.b(a)){r=J.G(a)
if(r.gn(a)<c)n.l(b,"Expected "+c+" components")
for(q=0;q<c;++q){p=g+q
o=n.bX(r.h(a,q),b,q)
s.$flags&2&&A.c(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(c===2&&r.gn(a)>2&&n.W(r.h(a,2),b)!==d)n.l(b,"Non-planar component")}else{if(c!==1)n.l(b,"Expected "+c+" components")
r=n.bX(a,b,0)
s.$flags&2&&A.c(s)
if(!(g>=0&&g<s.length))return A.a(s,g)
s[g]=r}return s},
fl(f3,f4,f5,f6,f7,f8,f9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=null,f0="Expected object",f1={},f2=t.j
f2.a(f3)
t.c.a(f8)
t.a5.a(f9)
s=J.bz(f3)
r=s.gak(f3)
q=t.P
if(q.b(r)&&r.h(0,"e")!=null&&!J.k(r.h(0,"h"),1))e8.l(new A.d(new A.d(f4,s.gn(f3)-1),"e"),"Missing terminal keyframe")
p=s.gn(f3)
o=new Float64Array(p)
n=p*3
m=new Int32Array(n)
for(l=s.gH(f3),k=0,j=0;l.u();){i=l.gD()
if(!q.b(i))continue
if(i.h(0,"e")!=null)++k
if(i.h(0,"i")!=null&&i.h(0,"o")!=null&&!J.k(i.h(0,"h"),1))++j}l=j*(f7?8:4)
h=new Float64Array(l)
f1.a=null
g=A.dG()
f=A.dG()
e=A.dG()
d=A.dG()
for(c=2*p,b=p-1,a=p+k,a0=e8.a.a,a1=f5===2,a2=p,a3=!1,a4=0,a5=0,a6=0;a6<s.gn(f3);++a6){a7=new A.d(f4,a6)
a8=s.h(f3,a6)
if(!q.b(a8))e8.l(a7,f0)
e8.R(a8,a7,B.aG)
a9=a8.h(0,"to")
b0=a8.h(0,"ti")
b1=a9==null
b2=!b1
if(b2)a3=e8.eg(a9,"to",f5,a7,f1.a,a6*4,new A.hi(f1,p))?!0:a3
b3=b0==null
if(!b3)a3=e8.eg(b0,"ti",f5,a7,f1.a,a6*4+2,new A.hj(f1,p))?!0:a3
if(b1!==b3)e8.l(a7,"Incomplete spatial tangents")
b4=e8.d2(a8.h(0,"t"),a7,"t")
b1=a6===0
if(!b1){b3=a6-1
if(!(b3>=0&&b3<p))return A.a(o,b3)
b3=b4<=o[b3]}else b3=!1
if(b3)e8.l(a7,"Keyframe times must increase")
if(!(a6<p))return A.a(o,a6)
o[a6]=b4
b5=a8.h(0,"s")
b6=a8.h(0,"e")
if(b1){if(b5==null)e8.l(a7,"Missing initial keyframe value")
b7=e8.bu(b5,new A.d(a7,"s"),f5,f6,f8,e9,0,0)
if(f.b!==f)A.C(A.ft(""))
f.b=b7
if(e.b!==e)A.C(A.ft(""))
b1=e.b=b7.length
if(a0)b3=b1>=32
else b3=!1
if(b3)b1=(b1+3&4294967292)>>>0
if(d.b!==d)A.C(A.ft(""))
d.b=b1
b1=new Float32Array(a*b1)
if(g.b!==g)A.C(A.ft(""))
g.b=b1
b3=e.b
if(b3===e)A.C(A.ab(""))
B.e.A(b1,0,b3,b7)}else{b1=d.b
if(b1===d)A.C(A.ab(""))
if(typeof b1!=="number")return A.r(b1)
b8=a6*b1
if(b5==null){b1=g.b
if(b1===g)A.C(A.ab(""))
b3=e.b
if(b3===e)A.C(A.ab(""))
if(typeof b3!=="number")return A.r(b3)
J.nc(b1,b8,b8+b3,b1,a5)}else{b1=g.b
if(b1===g)A.C(A.ab(""))
b3=e.b
if(b3===e)A.C(A.ab(""))
e8.bu(b5,new A.d(a7,"s"),f5,f6,f8,b1,b8,b3)}}b9=J.k(a8.h(0,"h"),1)
c0=(b9?1:0)|8
if(b2)c0|=4
b1=d.b
if(b1===d)A.C(A.ab(""))
if(typeof b1!=="number")return A.r(b1)
a5=a6*b1
if(b6!=null){c1=a2+1
b8=a2*b1
b1=g.b
if(b1===g)A.C(A.ab(""))
b2=e.b
if(b2===e)A.C(A.ab(""))
e8.bu(b6,new A.d(a7,"e"),f5,f6,f8,b1,b8,b2)
B.d.m(m,p+a6,b8)
c0=(c0|2)>>>0
a5=b8
a2=c1}else{b2=Math.min(a6+1,b)
B.d.m(m,p+a6,b2*b1)}b1=c+a6
if(!(b1>=0&&b1<n))return A.a(m,b1)
m[b1]=a4
if(!b9&&a8.h(0,"o")!=null&&a8.h(0,"i")!=null){b1=a8.h(0,"o")
if(!q.b(b1))e8.l(new A.d(a7,"o"),f0)
a8=a8.h(0,"i")
if(!q.b(a8))e8.l(new A.d(a7,"i"),f0)
c2=b1.h(0,"x")
c3=b1.h(0,"y")
c4=a8.h(0,"x")
c5=a8.h(0,"y")
c6=e8.bv(c2,a7)
c7=e8.bv(c3,a7)
c8=e8.bv(c4,a7)
c9=e8.bv(c5,a7)
d0=Math.max(Math.max(c6,c7),Math.max(c8,c9))
a8=!1
if(d0!==1){b1=e.b
if(b1===e)A.C(A.ab(""))
if(d0!==b1)a8=!(a1&&d0===3)}if(a8)e8.l(a7,"Easing component count")
a8=!0
if(c6===1||c6===d0)if(c7===1||c7===d0)if(c8===1||c8===d0)a8=!(c9===1||c9===d0)
if(a8)e8.l(a7,"Easing component mismatch")
if(f7){a8=e.b
if(a8===e)A.C(A.ab(""))}else{a8=e.b
if(a8===e)A.C(A.ab(""))
a8=Math.min(A.mt(a8),1)}d1=Math.min(A.mt(a8),d0)
c0=(c0|d1<<4)>>>0
for(a8=f2.b(c5),b1=f2.b(c4),b2=f2.b(c3),b3=f2.b(c2),d2=a4,d3=0;d3<d1;++d3){if(b3){d4=J.G(c2)
d4=d4.h(c2,d4.gn(c2)===1?0:d3)}else d4=c2
d5=B.c.E(A.e9(d4),0,1)
if(b2){d4=J.G(c3)
d4=d4.h(c3,d4.gn(c3)===1?0:d3)}else d4=c3
A.e9(d4)
if(b1){d6=J.G(c4)
d6=d6.h(c4,d6.gn(c4)===1?0:d3)}else d6=c4
d7=B.c.E(A.e9(d6),0,1)
if(a8){d6=J.G(c5)
d6=d6.h(c5,d6.gn(c5)===1?0:d3)}else d6=c5
A.e9(d6)
d8=d2+1
if(!(d2>=0&&d2<l))return A.a(h,d2)
h[d2]=d5
d2=d8+1
if(!(d8>=0&&d8<l))return A.a(h,d8)
h[d8]=d4
d8=d2+1
if(!(d2>=0&&d2<l))return A.a(h,d2)
h[d2]=d7
d2=d8+1
if(!(d8>=0&&d8<l))return A.a(h,d8)
h[d8]=d6
if(d5!==d4||d7!==d6)c0=(c0&4294967287)>>>0}if(d1>1){a8=a4+1
b1=a4+2
b2=a4+3
d3=1
for(;;){if(!(d3<d1)){d9=!0
break}e0=a4+d3*4
if(!(e0>=0&&e0<l))return A.a(h,e0)
b3=h[e0]
if(!(a4>=0&&a4<l))return A.a(h,a4)
d4=!0
if(b3===h[a4]){b3=e0+1
if(!(b3<l))return A.a(h,b3)
b3=h[b3]
if(!(a8>=0&&a8<l))return A.a(h,a8)
if(b3===h[a8]){b3=e0+2
if(!(b3<l))return A.a(h,b3)
b3=h[b3]
if(!(b1>=0&&b1<l))return A.a(h,b1)
if(b3===h[b1]){b3=e0+3
if(!(b3<l))return A.a(h,b3)
b3=h[b3]
if(!(b2>=0&&b2<l))return A.a(h,b2)
b3=b3!==h[b2]}else b3=d4}else b3=d4}else b3=d4
if(b3){d9=!1
break}++d3}if(d9){a4+=4
c0=c0&15|16}else a4=d2}else a4=d2}if(!(a6<n))return A.a(m,a6)
m[a6]=c0}if(p===1)return new A.O(f.aW(),e9,!1,$.cm(),!1)
if(!a3){f1.a=null
e1=f9==null?e9:f9.$0()
if(e1==null)e1=!0
for(e2=!1,a6=0;a6<p;++a6){if(!(a6<n))return A.a(m,a6)
m[a6]=(m[a6]&4294967291)>>>0
if(a6<b&&(m[a6]&1)===0){e3=!1
if(e1){f2=d.b
if(f2===d)A.C(A.ab(""))
if(typeof f2!=="number")return A.r(f2)
e4=a6*f2
f2=p+a6
if(!(f2<n))return A.a(m,f2)
e5=m[f2]
e6=0
for(;;){f2=e.b
if(f2===e)A.C(A.ab(""))
if(typeof f2!=="number")return A.r(f2)
if(!(e6<f2)){e3=!0
break}f2=g.b
if(f2===g)A.C(A.ab(""))
f2=J.v(f2,e4+e6)
s=g.b
if(s===g)A.C(A.ab(""))
if(f2!==J.v(s,e5+e6))break;++e6}}if(e3)m[a6]=(m[a6]|1)>>>0
else e2=!0}}if(!e2){for(a6=0;a6<p;++a6){if(!(a6<n))return A.a(m,a6)
m[a6]=m[a6]&15
f2=c+a6
if(!(f2>=0&&f2<n))return A.a(m,f2)
m[f2]=0}a4=0}}f2=e.aW()
s=d.aW()
q=g.aW()
if(a4===l)n=h
else{n=new Float64Array(a4)
B.h.A(n,0,a4,h)}l=f1.a
e7=A.nA(q)&&A.nz(n)
c=l==null||f2<2?e9:A.aY(p,e9,!1,t.oi)
return new A.O(e9,new A.fs(o,f2,s,m,q,n,l,c,e7,e9),a0,new Float32Array(f2),!1)},
eg(a,b,c,d,e,f,g){var s,r,q,p,o,n=this
t.kj.a(g)
if(!t.j.b(a)||J.am(a)<2)n.l(new A.d(d,b),"Invalid spatial tangent")
if(c!==2&&J.n4(a,new A.hx()))n.l(new A.d(d,b),"Spatial tangent on non-position")
s=J.G(a)
r=n.bW(s.h(a,0),d)
q=n.bW(s.h(a,1),d)
if(r===0&&q===0)return!1
p=e==null?g.$0():e
p.$flags&2&&A.c(p)
s=p.length
if(!(f<s))return A.a(p,f)
p[f]=r
o=f+1
if(!(o<s))return A.a(p,o)
p[o]=q
return!0},
bv(a,b){var s,r
if(!t.j.b(a)){this.W(a,b)
return 1}for(s=J.bz(a),r=s.gH(a);r.u();)this.W(r.gD(),b)
return s.gn(a)}}
A.hy.prototype={
$1(a){var s,r,q
t.C.a(a)
s=a.k2
if(s===$){if(a.Q===0){r=a.f
r=r==null?null:r.gcX()
q=r===!0}else q=!0
a.k2!==$&&A.J()
s=a.k2=q}return s},
$S:12}
A.hz.prototype={
$1(a){var s=this
return t.C.a(a).bf(s.a,s.b,s.d,s.c)},
$S:12}
A.hl.prototype={
$2$dimensions(a,b){var s,r,q=this,p=new A.d(new A.d(q.b,"ef"),a),o=q.a,n=o.av(0,J.v(q.c,a),p)
o.R(n,p,B.E)
s=n.h(0,"ty")
r=q.d
if(!(a>=0&&a<r.length))return A.a(r,a)
if(!J.k(s,r[a])||n.h(0,"v")==null)o.l(p,"Invalid effect parameter")
return o.K(n.h(0,"v"),new A.d(p,"v"),b,A.e([],t.n))},
$1(a){return this.$2$dimensions(a,1)},
$S:32}
A.hm.prototype={
$2(a,b){var s,r=this.b.$1(a)
if(r.a!=null){s=r.p(0)
if(0>=s.length)return A.a(s,0)
s=s[0]!==b}else s=!0
if(s)this.a.l(new A.d(new A.d(new A.d(this.c,"ef"),a),"v"),"Unsupported effect parameter value")},
$S:4}
A.hk.prototype={
$1(a){return J.k(J.v(a,"ind"),this.a)},
$S:13}
A.hr.prototype={
$2(a,b){var s=this.a,r=this.c,q=s.K(this.b.h(0,a),new A.d(r,a),1,A.e([b],t.n))
if(q.a==null)s.l(new A.d(r,a),"Animated Inner Shadow")
s=q.p(0)
if(0>=s.length)return A.a(s,0)
return s[0]},
$S:21}
A.ht.prototype={
$5(b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8="Invalid path topology",a9=t.j
if(a9.b(b0)){s=J.G(b0)
s=s.gn(b0)===1&&s.ga4(b0) instanceof A.y}else s=!1
if(s)b0=J.na(b0)
s=this.b
r=s.av(0,b0,b1)
s.R(r,b1,B.aE)
q=r.h(0,"c")
if(!A.bc(q))s.l(new A.d(b1,"c"),"Expected closed flag")
p=this.a
o=p.b
if(o==null){p.b=q
o=q}p.c=B.A.da(p.c,q!==o)
o=b1.a
n=o==null?null:o.b
if(A.m(n)){m=p.a
if(m==null){o=J.am(a9.a(J.v(this.c,"k")))
m=p.a=new Uint8Array(o*2)}p=b1.b==="e"?1:0
p=n*2+p
o=q?1:2
m.$flags&2&&A.c(m)
if(!(p>=0&&p<m.length))return A.a(m,p)
m[p]=o}l=r.h(0,"v")
k=r.h(0,"i")
j=r.h(0,"o")
if(l instanceof A.cw&&k instanceof A.cw&&j instanceof A.cw){i=l.b
if(i!==k.b||i!==j.b)s.l(b1,a8)
h=s.cw(b1,b2,i*6,b4)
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
if(!isFinite(a)||!isFinite(a1)||!isFinite(a2)||!isFinite(a3)||!isFinite(a4)||!isFinite(a5))s.l(b1,"Number exceeds float32 range")
h.$flags&2&&A.c(h)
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
if(a9.b(l))if(a9.b(k))if(a9.b(j)){a9=J.G(l)
a9=a9.gn(l)!==J.am(k)||a9.gn(l)!==J.am(j)}else a9=p
else a9=p
else a9=p
if(a9)s.l(b1,a8)
a9=J.G(l)
h=s.cw(b1,b2,a9.gn(l)*6,b4)
a7=new A.hu(s,b1,h)
for(d=0;d<a9.gn(l);++d){b=b3+d*6
a7.$2(a9.h(l,d),b)
a7.$2(J.v(k,d),b+2)
a7.$2(J.v(j,d),b+4)}return h},
$S:14}
A.hu.prototype={
$2(a,b){var s,r,q,p,o,n,m=this
if(!t.j.b(a)||J.am(a)!==2)m.a.l(m.b,"Expected 2D path point")
s=m.c
r=m.a
q=J.G(a)
p=m.b
o=r.bW(q.h(a,0),p)
s.$flags&2&&A.c(s)
n=s.length
if(!(b>=0&&b<n))return A.a(s,b)
s[b]=o
o=b+1
p=r.bW(q.h(a,1),p)
if(!(o<n))return A.a(s,o)
s[o]=p},
$S:36}
A.hs.prototype={
$0(){return!this.a.c},
$S:37}
A.hq.prototype={
$1(a){var s,r,q,p,o,n,m=this
t.kM.a(a)
for(s=a.length,r=m.a,q=m.b,p=m.c,o=0;o<a.length;a.length===s||(0,A.T)(a),++o){n=a[o]
r.a9(1,q)
if(n instanceof A.R)B.a.j(p,n)
if(n instanceof A.W)m.$1(n.a)}},
$S:15}
A.ho.prototype={
$1(a){return t.kx.a(a).a},
$S:39}
A.hp.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.W)||a.geG()},
$S:1}
A.hw.prototype={
$1(a){var s,r,q,p,o
t.kM.a(a)
for(s=this.a,r=0;r<a.length;++r){q=a[r]
if(q instanceof A.R){p=q.a
while(p instanceof A.R)p=p.a
B.a.m(a,r,p)
q=p}o=s.b
if(o===s)A.C(A.ab(""))
o.$1(q)}},
$S:15}
A.hv.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this
t.t.a(a)
if(!i.a.j(0,a))return
A:{s=a instanceof A.W
r=s?a:null
if(s){s=i.b
s.$1(r.a)
for(q=r.b,p=q.length,o=i.c,n=0;n<q.length;q.length===p||(0,A.T)(q),++n){m=q[n]
if(m instanceof A.ay)s.$1(m.a)
else if(m instanceof A.W){l=o.b
if(l===o)A.C(A.ab(""))
l.$1(m)}}break A}s=a instanceof A.ax
k=s?a:null
if(s){i.b.$1(k.a)
break A}s=a instanceof A.aP
j=s?a:null
if(s)i.b.$1(j.a.a)}},
$S:41}
A.hn.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=this
if(t.j.b(a)){s=J.G(a)
r=k.b*4
s=s.gn(a)<r||(s.gn(a)-r&1)===1}else s=!0
if(s)k.a.l(b,"Invalid gradient stops")
s=k.a
r=J.G(a)
q=s.cw(b,c,r.gn(a),e)
for(p=k.b,o=0;o<r.gn(a);++o){n=s.bX(r.h(a,o),b,o)
if(o<p*4&&B.b.a1(o,4)!==0){m=A.cg(n)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}l=d+o
q.$flags&2&&A.c(q)
if(!(l>=0&&l<q.length))return A.a(q,l)
q[l]=n}return q},
$S:14}
A.hi.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:16}
A.hj.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:16}
A.hx.prototype={
$1(a){return!J.k(a,0)},
$S:13}
A.j2.prototype={
$1(a){var s=this,r=(s.a+a-s.b)/s.c
return r>=s.d&&r<s.e},
$S:43}
A.iO.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:17}
A.j0.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:17}
A.j1.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=B.c.N(m.a+a*m.b-m.c),k=Math.max(m.d,l-1),j=Math.min(m.e-1,l+1)
for(s=m.f,r=m.r,q=r.$flags|0,p=k;p<=j;++p){o=s.$1(p-1)
if(typeof o!=="number")return o.Z()
n=s.$1(p)
if(typeof n!=="number")return n.Z()
if(o<a!==n<a){q&2&&A.c(r)
if(!(p>=0&&p<r.length))return A.a(r,p)
r[p]=1}}},
$S:45}
A.hE.prototype={
cE(a,b,c,d,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
t.ez.a(d)
t.ja.a(a0)
s=t.P
if(s.b(a)){r=a.h(0,"x")
if(typeof r=="string"&&r.length!==0){if(a1){q=$.kV()
q=q.b.test(r)}else q=!1
if(q)return
for(q=d.length,p=c,o=0;o<q;++o){n=d[o]
p=A.m(n)?new A.d(p,n):new A.d(p,A.E(n))}if(e.hj(a,r,b,p,a0==null?new A.bM(t.gF):a0))return}for(q=a.gaj(),q=q.gH(q),m=e.a.a.b===B.n,l=t.j,k=t.k;q.u();){j=q.gD()
if(j!=="k")i=m&&d.length===0&&B.G.b0(0,j)
else i=!0
if(i)continue
h=a.h(0,j)
if(!s.b(h))i=!l.b(h)||k.b(h)
else i=!1
if(i)continue
B.a.j(d,j)
e.cE(h,b,c,d,a0,j==="ks"&&J.k(a.h(0,"ty"),"sh"))
if(0>=d.length)return A.a(d,-1)
d.pop()}}else{q=t.j
if(q.b(a)&&!t.k.b(a)){g=e.a.a.b===B.n&&d.length===1&&B.a.gab(d)==="ef"
for(m=J.G(a),l=t.k,f=0;f<m.gn(a);++f){h=m.h(a,f)
if(g&&s.b(h)&&A.m(h.h(0,"ty"))&&A.mf(h)==null)continue
if(!s.b(h))k=!q.b(h)||l.b(h)
else k=!1
if(k)continue
B.a.j(d,f)
e.ee(h,b,c,d,a0)
if(0>=d.length)return A.a(d,-1)
d.pop()}}}},
hB(a,b,c,d){return this.cE(a,b,c,d,null,!1)},
ee(a,b,c,d,e){return this.cE(a,b,c,d,e,!1)},
hj(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
t.P.a(a0)
t.bF.a(a4)
if(!a4.j(0,a0))b.a.l(a3,"Cyclic expression reference")
try{i=$.mZ()
if(i.b.test(a1)){a0.C(0,"x")
return!0}s=new A.d(a3,"x")
r=$.mX().eC(a1)
if(r==null)b.a.l(s,"Unsupported expression syntax")
q=a2
p=null
i=$.kW()
h=r.b
if(1>=h.length)return A.a(h,1)
h=h[1]
h.toString
h=i.eh(0,h)
h=new A.cB(h.a,h.b,h.c)
i=t.j
g=t.d
f=b.a
while(h.u()){e=h.d
o=e==null?g.a(e):e
d=o.b
if(1>=d.length)return A.a(d,1)
d=d[1]
d.toString
n=d
d=$.mY()
c=A.E(n)
m=d.b.test(c)?B.y.ev('"'+A.A(n)+'"',a):n
p=b.cA(q,"nm",A.E(m))
if(p==null)f.l(s,"Missing/ambiguous content reference")
q=i.a(i.b(p.h(0,"it"))?p.h(0,"it"):B.B)}l=null
i=r.b
if(2>=i.length)return A.a(i,2)
switch(i[2]){case"transform.scale":i=b.cA(q,"ty","tr")
l=i==null?a:i.h(0,"s")
break
case"transform.rotation":i=b.cA(q,"ty","tr")
l=i==null?a:i.h(0,"r")
break
default:i=p
l=i==null?a:J.v(i,"o")
break}k=l
j=f.av(0,k,s)
if(j===a0){a0.C(0,"x")
return!0}b.ee(j,a2,s,A.e([],t.f),a4)
a0.k(0)
a0.an(0,j)
return!1}finally{a4.C(0,a0)}},
cA(a,b,c){var s,r,q,p
for(s=J.co(a),r=t.P,q=null;s.u();){p=s.gD()
if(!r.b(p)||!J.k(p.h(0,b),c))continue
if(q!=null)return null
q=p}return q}}
A.iy.prototype={
d9(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.av(0,a,b),i=l.d,h=i.h(0,j)
if(h!=null)return h
n=J.v(j,"x")
s=typeof n=="string"?$.kV().eC(n):null
if(s==null){k=k.dQ(j,b)
i.m(0,j,k)
return k}r=new A.d(b,"x")
k.R(j,b,B.F)
if(J.v(j,"a")!=null&&!J.k(J.v(j,"a"),0)&&!J.k(J.v(j,"a"),1))k.l(new A.d(b,"a"),"Invalid animated flag")
m=l.e
if(!m.j(0,j))k.l(r,"Cyclic path reference")
try{q=null
p=null
o=l.hu(s,r)
q=o.a
p=o.b
k=l.d9(q,p)
i.m(0,j,k)
return k}finally{m.C(0,j)}},
hu(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=a.b
if(1>=i.length)return A.a(i,1)
s=i[1]
s.toString
r=j.dM(j.b,s,j.c,b,"layer")
q=r.a
if(!J.k(q.h(0,"ty"),4))j.a.l(b,"Path reference needs a shape layer")
p=q.h(0,"shapes")
o=new A.d(r.b,"shapes")
s=$.kW()
if(2>=i.length)return A.a(i,2)
i=i[2]
i.toString
i=s.eh(0,i)
i=new A.cB(i.a,i.b,i.c)
s=t.d
while(i.u()){n=i.d
m=(n==null?s.a(n):n).b
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
l=j.dM(p,m,o,b,"content")
q=l.a
o=l.b
p=J.k(q.h(0,"ty"),"gr")?q.h(0,"it"):null
if(p!=null)o=new A.d(o,"it")}k=q.h(0,"ks")
if(!J.k(q.h(0,"ty"),"sh")||!t.P.b(k))j.a.l(b,"Path reference needs a B\xe9zier path")
return new A.X(k,new A.d(o,"ks"))},
dM(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(t.j.b(a)){for(s=J.G(a),r=t.P,q=this.a,p="Ambiguous "+e+" reference: "+b,o=null,n=0,m=0;m<s.gn(a);++m){l=s.h(a,m)
if(r.b(l)&&J.k(l.h(0,"nm"),b)){if(o!=null)q.l(d,p)
n=m
o=l}}if(o!=null)return new A.X(o,new A.d(c,n))}this.a.l(d,"Missing "+e+" reference: "+b)}}
A.hF.prototype={
i3(a){var s,r,q,p,o,n,m=this,l=m.dx,k=l.length,j=k-1
if(0>=k)return A.a(l,0)
if(!(a<l[0])){if(!(j>=0))return A.a(l,j)
s=a>=l[j]}else s=!0
if(s)return-1
r=m.fx
if(r<j&&a>=l[r]&&a<l[r+1])return r
s=r+1
q=!1
if(s<j)if(a>=l[s]){q=r+2
if(!(q<k))return A.a(l,q)
q=a<l[q]}if(q)return m.fx=s
p=j-1
for(o=0;o<=p;){n=o+p>>>1
if(!(n<k))return A.a(l,n)
if(a<l[n])p=n-1
else{o=n+1
if(!(o<k))return A.a(l,o)
if(!(a>=l[o]))return m.fx=n}}return-1},
bw(b1,b2,b3,b4,b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=b1*6,b0=b9.b
if(!(b1>=0&&b1<b0.length))return A.a(b0,b1)
if(b0[b1]===b9.c)return a9
s=b9.a
b0=a8.b
if(!(b1<b0.length))return A.a(b0,b1)
r=b0[b1]
if(r<0){q=b8
p=b7
o=b6
n=b5
m=b4
l=b3}else{k=a8.bw(r,b2,b3,b4,b5,b6,b7,b8,b9,c0)
b0=s.length
if(!(k>=0&&k<b0))return A.a(s,k)
l=s[k]
j=k+1
if(!(j<b0))return A.a(s,j)
m=s[j]
j=k+2
if(!(j<b0))return A.a(s,j)
n=s[j]
j=k+3
if(!(j<b0))return A.a(s,j)
o=s[j]
j=k+4
if(!(j<b0))return A.a(s,j)
p=s[j]
j=k+5
if(!(j<b0))return A.a(s,j)
q=s[j]}b0=a8.c
if(!(b1<b0.length))return A.a(b0,b1)
i=b0[b1]
if((i&1)!==0){b0=a8.e
j=a9+4
h=a9+5
g=a9+1
f=a9+2
e=a9+3
d=s.$flags|0
c=b0.length
if((i&4)!==0){if(!(j>=0&&j<c))return A.a(b0,j)
b=b0[j]
if(!(h>=0&&h<c))return A.a(b0,h)
a=b0[h]
d&2&&A.c(s)
b0=s.length
if(!(a9>=0&&a9<b0))return A.a(s,a9)
s[a9]=l
if(!(g>=0&&g<b0))return A.a(s,g)
s[g]=m
if(!(f>=0&&f<b0))return A.a(s,f)
s[f]=n
if(!(e>=0&&e<b0))return A.a(s,e)
s[e]=o
if(!(j<b0))return A.a(s,j)
s[j]=p+l*b+n*a
if(!(h<b0))return A.a(s,h)
s[h]=q+m*b+o*a}else{if(!(a9>=0&&a9<c))return A.a(b0,a9)
a0=b0[a9]
if(!(g>=0&&g<c))return A.a(b0,g)
a1=b0[g]
if(!(f>=0&&f<c))return A.a(b0,f)
a2=b0[f]
if(!(e>=0&&e<c))return A.a(b0,e)
a3=b0[e]
if(!(j>=0&&j<c))return A.a(b0,j)
a4=b0[j]
if(!(h>=0&&h<c))return A.a(b0,h)
a5=b0[h]
d&2&&A.c(s)
b0=s.length
if(!(a9<b0))return A.a(s,a9)
s[a9]=l*a0+n*a1
if(!(g<b0))return A.a(s,g)
s[g]=m*a0+o*a1
if(!(f<b0))return A.a(s,f)
s[f]=l*a2+n*a3
if(!(e<b0))return A.a(s,e)
s[e]=m*a2+o*a3
if(!(j<b0))return A.a(s,j)
s[j]=l*a4+n*a5+p
if(!(h<b0))return A.a(s,h)
s[h]=m*a4+o*a5+q}}else{b0=a8.d
if(!(b1<b0.length))return A.a(b0,b1)
a6=b0[b1]
if(a6===0)a7=b2
else{b0=a8.r
j=a6*2
h=b0.length
if(!(j<h))return A.a(b0,j)
g=b0[j];++j
if(!(j<h))return A.a(b0,j)
a7=b2*g+b0[j]}b0=a8.f
if(!(b1<b0.length))return A.a(b0,b1)
b0=b0[b1]
b0.toString
A.bb(b0,a7,l,m,n,o,p,q,c0)
b0=c0[0]
s.$flags&2&&A.c(s)
j=s.length
if(!(a9>=0&&a9<j))return A.a(s,a9)
s[a9]=b0
b0=a9+1
h=c0[1]
if(!(b0<j))return A.a(s,b0)
s[b0]=h
h=a9+2
b0=c0[2]
if(!(h<j))return A.a(s,h)
s[h]=b0
b0=a9+3
h=c0[3]
if(!(b0<j))return A.a(s,b0)
s[b0]=h
h=a9+4
b0=c0[4]
if(!(h<j))return A.a(s,h)
s[h]=b0
b0=a9+5
h=c0[5]
if(!(b0<j))return A.a(s,b0)
s[b0]=h}b0=b9.b
j=b9.c
b0.$flags&2&&A.c(b0)
if(!(b1<b0.length))return A.a(b0,b1)
b0[b1]=j
return a9}}
A.hH.prototype={
$2(a,b){var s,r
if(Math.abs(a-1)<1e-12&&Math.abs(b)<1e-12)return 0
s=this.a
r=s.length/2|0
if(r>=65535)return-1
B.a.j(s,a)
B.a.j(s,b)
return r},
$S:46}
A.hI.prototype={
$8(a,b,c,d,e,f,g,h){var s,r,q,p=this,o=Math.abs(c-1)<1e-12
if(o&&Math.abs(d)<1e-12&&Math.abs(e)<1e-12&&Math.abs(f-1)<1e-12&&Math.abs(g)<1e-12&&Math.abs(h)<1e-12)return a
s=o&&Math.abs(d)<1e-12&&Math.abs(e)<1e-12&&Math.abs(f-1)<1e-12
o=p.a
r=o.length
B.a.j(o,a)
q=b?3:1
if(s)q|=4
B.a.j(p.b,q)
B.a.j(p.c,0)
o=p.d
B.a.j(o,c)
B.a.j(o,d)
B.a.j(o,e)
B.a.j(o,f)
B.a.j(o,g)
B.a.j(o,h)
B.a.j(p.e,null)
return r},
$S:47}
A.hG.prototype={
$3(a,b,c){var s=this,r=s.a,q=r.length
B.a.j(r,a)
r=b.gbg()?4:0
B.a.j(s.b,r)
B.a.j(s.c,c)
r=s.d
B.a.j(r,1)
B.a.j(r,0)
B.a.j(r,0)
B.a.j(r,1)
B.a.j(r,0)
B.a.j(r,0)
B.a.j(s.e,b)
return q},
$S:48}
A.hO.prototype={
$2(a,b){A.bb(a,0,1,0,0,1,0,0,b)},
$S:49}
A.hN.prototype={
$5(a,b,c,d,e){var s=this.a,r=s.length
B.a.j(s,a)
s=this.b
B.a.j(s,b)
B.a.j(s,c)
B.a.j(s,d)
B.a.j(s,e)
return r},
$S:50}
A.hP.prototype={
$2(a,b){B.a.m(this.a,a*4+1,b)},
$S:4}
A.hJ.prototype={
$8(c8,c9,d0,d1,d2,d3,d4,d5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=b5.a,b7=b5.b,b8=b5.c,b9=b5.d,c0=b5.e,c1=b5.f,c2=new A.hM(new A.ah(t.I),c9,b6,b7,b8,b9,c0,c1,d1),c3=b5.w,c4=b5.y,c5=b5.z,c6=new A.hK(b5.r,c3,b8,c0,b6,b7,b9,c1,d1,b5.x,c4,c5),c7=c8.w
for(s=c7.length-1,b6=b5.dy,b7=b5.fr,b8=b5.fx,b9=d4<16,c0=b5.cy,c1=b5.ay,r=b5.ch,q=b5.CW,p=b5.cx,o=d4+1,n=d4<<1,m=b5.db,l=b5.dx,k=b5.ax,j=b5.Q,i=b5.as,h=b5.at;s>=0;--s){if(!(s<c7.length))return A.a(c7,s)
g=c7[s]
f=!0
if(!g.e)if(!g.ch)f=g.b==null&&g.f==null
if(f)continue
e=c5.length
d=g.ay==null&&!g.gcV()&&g.Q===0&&g.as==null&&g.at==null
if(d&&g.f==null&&g.b!=null){f=g.a
c=f.e
b=255
if(!f.gb1()){a=c.a==null
if(!a){f=c.p(0)
if(0>=f.length)return A.a(f,0)
b=B.b.E(B.c.F(A.az(f[0])*255/100),0,255)
if(b===0)continue}}else a=!1
a0=j.length
f=g.c
B.a.j(j,f)
a1=g.d
B.a.j(i,a1)
B.a.j(h,a?c:null)
a2=c3.$5(0,a0,0,b,a?1:0)
a3=c2.$1(g)
a4=c5.length
a5=g.b
a5.toString
c6.$12(a5,a3,!1,1,0,0,1,0,0,1,0,d0&&g.gbd())
a5=c5.length
if(a5===a4){if(0>=a5)return A.a(c5,-1)
c5.pop()
B.a.sn(k,k.length-4)
if(0>=j.length)return A.a(j,-1)
j.pop()
if(0>=i.length)return A.a(i,-1)
i.pop()
if(0>=h.length)return A.a(h,-1)
h.pop()
continue}c4.$2(a2,a5)
if(d5){B.a.j(c1,f)
B.a.j(r,a1)
B.a.j(q,e)
B.a.j(p,c5.length)}continue}a6=g.f
if(d&&a6!=null&&g.b==null&&b9&&g.x==null&&g.w!==0&&!a6.gcX()&&g.geE()){a7=1/g.w
a8=d2*a7
f=g.r
a9=(d3-f)*a7
b0=c0.$2(a8,a9)
if(b0>=0){a1=g.a
c=a1.e
b=255
if(!a1.gb1()){a=c.a==null
if(!a){a1=c.p(0)
if(0>=a1.length)return A.a(a1,0)
b=B.b.E(B.c.F(A.az(a1[0])*255/100),0,255)
if(b===0)continue}}else a=!1
a3=c2.$1(g)
b1=m.length
a1=g.c
B.a.j(l,a1)
a5=g.d
B.a.j(l,a5)
B.a.j(l,f)
B.a.j(l,a7)
f=a6.b
f===$&&A.Z()
B.a.j(l,f)
f=a6.c
f===$&&A.Z()
B.a.j(l,f)
B.a.j(m,a?c:null)
f=a?1:0
b2=c3.$5(5,b1,0,a3,(b<<8|n|f)>>>0)
b3=c5.length
b5.$8(a6,a3,d0&&g.gbd(),b0,a8,a9,o,!1)
f=c5.length
if(f===b3){if(0>=f)return A.a(c5,-1)
c5.pop()
B.a.sn(k,k.length-4)
B.a.sn(l,l.length-6)
if(0>=m.length)return A.a(m,-1)
m.pop()
continue}c3.$5(6,d4,0,0,0)
c4.$2(b2,c5.length)
if(d5){B.a.j(c1,a1)
B.a.j(r,a5)
B.a.j(q,e)
B.a.j(p,c5.length)}continue}}b4=b6.length
B.a.j(b6,g)
B.a.j(b7,c8)
B.a.j(b8,c9)
c3.$5(4,b4,0,0,0)
if(d5){B.a.j(c1,g.c)
B.a.j(r,g.d)
B.a.j(q,e)
B.a.j(p,c5.length)}}},
$S:51}
A.hM.prototype={
$1(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.a,b3=b2.h(0,b4)
if(b3!=null)return b3
if(!b4.gcW()){s=b1.b
b2.m(0,b4,s)
return s}r=b1.b
s=r!==-1
if(s){q=b1.c
if(!(r>=0&&r<q.length))return A.a(q,r)
p=(q[r]&2)!==0}else p=!0
if(b4.gbd()&&p){o=A.e([],t.h)
for(n=b4;n!=null;n=n.db)B.a.j(o,n)
if(s){m=r*6
s=b1.d
q=s.length
if(!(m>=0&&m<q))return A.a(s,m)
l=s[m]
k=m+1
if(!(k<q))return A.a(s,k)
j=s[k]
k=m+2
if(!(k<q))return A.a(s,k)
i=s[k]
k=m+3
if(!(k<q))return A.a(s,k)
h=s[k]
k=m+4
if(!(k<q))return A.a(s,k)
g=s[k]
k=m+5
if(!(k<q))return A.a(s,k)
f=s[k]}else{l=1
j=0
i=0
h=1
g=0
f=0}for(e=o.length-1,s=b1.e;e>=0;--e){if(!(e<o.length))return A.a(o,e)
d=o[e].a
if(!d.gag()){A.bb(d,0,l,j,i,h,g,f,s)
l=s[0]
j=s[1]
i=s[2]
h=s[3]
g=s[4]
f=s[5]}}s=b1.f.$8(-1,!0,l,j,i,h,g,f)
b2.m(0,b4,s)
return s}s=b4.db
r=s==null?r:b1.$1(s)
d=b4.a
if(d.gag()){b2.m(0,b4,r)
return r}if(d.gau()){s=b1.e
b1.r.$2(d,s)
q=r!==-1
if(q){k=b1.c
if(r>>>0!==r||r>=k.length)return A.a(k,r)
c=(k[r]&2)!==0}else c=!0
if(c&&q){m=r*6
q=b1.d
k=q.length
if(!(m>=0&&m<k))return A.a(q,m)
b=q[m]
a=m+1
if(!(a<k))return A.a(q,a)
a0=q[a]
a=m+2
if(!(a<k))return A.a(q,a)
a1=q[a]
a=m+3
if(!(a<k))return A.a(q,a)
a2=q[a]
a=m+4
if(!(a<k))return A.a(q,a)
a3=q[a]
a=m+5
if(!(a<k))return A.a(q,a)
a4=q[a]
a5=s[0]
a6=s[1]
a7=s[2]
a8=s[3]
a9=s[4]
b0=s[5]
s=b1.f.$8(-1,!0,b*a5+a1*a6,a0*a5+a2*a6,b*a7+a1*a8,a0*a7+a2*a8,b*a9+a1*b0+a3,a0*a9+a2*b0+a4)
b2.m(0,b4,s)
return s}s=b1.f.$8(r,c,s[0],s[1],s[2],s[3],s[4],s[5])
b2.m(0,b4,s)
return s}s=b1.w.$3(r,d,b1.x)
b2.m(0,b4,s)
return s},
$S:52}
A.hK.prototype={
$12(a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6={},a7=a9.c,a8=-1
if(!a7.gb1()){s=a7.e
if(s.a!=null){s=s.p(0)
if(0>=s.length)return A.a(s,0)
r=A.az(s[0])
if(r<=0)return
q=b8*(r/100)
p=b9}else{o=a5.a
n=o.length
B.a.j(o,s)
a8=a5.b.$5(1,n,0,b9,0)
p=b9+1
q=b8}}else{p=b9
q=b8}a6.a=b0
a6.b=b1
a6.c=b2
a6.d=b3
a6.e=b4
a6.f=b5
a6.r=b6
a6.w=b7
m=c0&&a7.gau()
if(!a7.gag())if(a7.gau()){s=a5.c
if(b1){A.bb(a7,0,b2,b3,b4,b5,b6,b7,s)
a6.c=s[0]
a6.d=s[1]
a6.e=s[2]
a6.f=s[3]
a6.r=s[4]
a6.w=s[5]}else{a5.d.$2(a7,s)
a6.c=s[0]
a6.d=s[1]
a6.e=s[2]
a6.f=s[3]
a6.r=s[4]
a6.w=s[5]
a6.b=!0}}else{if(b1){s=b0!==-1
if(s){o=a5.e
if(!(b0>=0&&b0<o.length))return A.a(o,b0)
l=(o[b0]&2)!==0}else l=!0
s=l&&s
o=a5.r
if(s){k=b0*6
s=a5.f
j=s.length
if(!(k>=0&&k<j))return A.a(s,k)
i=s[k]
h=k+1
if(!(h<j))return A.a(s,h)
g=s[h]
h=k+2
if(!(h<j))return A.a(s,h)
f=s[h]
h=k+3
if(!(h<j))return A.a(s,h)
e=s[h]
h=k+4
if(!(h<j))return A.a(s,h)
d=s[h]
h=k+5
if(!(h<j))return A.a(s,h)
c=o.$8(-1,!0,i*b2+f*b3,g*b2+e*b3,i*b4+f*b5,g*b4+e*b5,i*b6+f*b7+d,g*b6+e*b7+s[h])
a6.a=c
s=c}else{c=o.$8(b0,l,b2,b3,b4,b5,b6,b7)
a6.a=c
s=c}a6.b=!1
a6.c=1
a6.e=a6.d=0
a6.f=1
a6.w=a6.r=0}else s=b0
a6.a=a5.w.$3(s,a7,a5.x)}a6.x=-2
b=new A.hL(a6,a5.e,a5.f,a5.r)
a=a9.gb2()
for(a0=a.length-1,s=a5.y,o=a5.b,j=q*255;a0>=0;--a0){if(!(a0<a.length))return A.a(a,a0)
a1=a[a0]
if(a1 instanceof A.W)a5.$12(a1,a6.a,a6.b,a6.c,a6.d,a6.e,a6.f,a6.r,a6.w,q,p,m)
else if(a1 instanceof A.ay){a2=B.b.E(B.c.N(j),0,255)
if(a2===0)continue
a3=s.length
B.a.j(s,a1)
a4=b.$0()
o.$5(3,a3,a4,a2,m?1:0)}}if(a8!==-1){o.$5(2,b9,0,0,0)
a5.z.$2(a8,a5.Q.length)}},
$S:53}
A.hL.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.x
if(d!==-2)return d
if(!e.b)return e.x=e.a
d=e.a
s=d!==-1
if(s){r=f.b
if(!(d>=0&&d<r.length))return A.a(r,d)
q=(r[d]&2)!==0}else q=!0
if(q&&s){p=d*6
d=f.c
s=d.length
if(!(p>=0&&p<s))return A.a(d,p)
o=d[p]
r=p+1
if(!(r<s))return A.a(d,r)
n=d[r]
r=p+2
if(!(r<s))return A.a(d,r)
m=d[r]
r=p+3
if(!(r<s))return A.a(d,r)
l=d[r]
r=p+4
if(!(r<s))return A.a(d,r)
k=d[r]
r=p+5
if(!(r<s))return A.a(d,r)
j=d[r]
r=e.c
d=e.d
s=e.e
i=e.f
h=e.r
g=e.w
return e.x=f.d.$8(-1,!0,o*r+m*d,n*r+l*d,o*s+m*i,n*s+l*i,o*h+m*g+k,n*h+l*g+j)}return e.x=f.d.$8(d,q,e.c,e.d,e.e,e.f,e.r,e.w)},
$S:2}
A.eZ.prototype={
a2(a,b,c){var s
A.q3(c,t.K,"T","_copy")
s=c.a(this.b.ip(c.a(a),c.i("0()").a(b)))
return s},
G(a){var s=t.A
s.a(a)
if(a.a!=null)return a
return this.a2(a,new A.i2(a),s)},
eP(a){return this.a2(a,new A.i3(this,a),t.cl)},
di(a){var s=this,r=t.t
r.a(a)
if(a instanceof A.W)return s.c1(a)
if(a instanceof A.R)return s.a2(a,new A.hX(s,a),r)
if(a instanceof A.aP)return s.a2(a,new A.hY(s,a),r)
if(a instanceof A.ax)return s.a2(a,new A.hZ(s,a),r)
if(a instanceof A.ar)return s.a2(a,new A.i_(s,a),r)
if(a instanceof A.aN)return s.a2(a,new A.i0(s,a),r)
if(a instanceof A.b4)return s.a2(a,new A.i1(s,a),r)
throw A.i(A.b0("Unknown compiled geometry"))},
hR(a){var s=t.eb
s.a(a)
if(a instanceof A.W)return this.c1(a)
if(a instanceof A.ay)return this.a2(a,new A.hR(this,a),s)
throw A.i(A.b0("Unknown compiled paint"))},
c1(a){return this.a2(a,new A.hT(this,a),t.ct)},
eV(a){return this.a2(a,new A.hS(this,a),t.iB)},
iD(a,b){return this.a2(b,new A.i4(this,b),t.a9)},
hL(a){return this.a2(a,new A.hQ(this,a),t.oh)},
ii(a){var s=t.J
s.a(a)
return this.a2(a,new A.hV(this,a),s)},
d0(a){var s=t.C
s.a(a)
return this.a2(a,new A.hU(this,a),s)},
dc(a){return this.a2(a,new A.hW(this,a),t.e)}}
A.i2.prototype={
$0(){var s=this.a,r=s.d.length
if(r===0)r=$.cm()
else r=new Float32Array(r)
return new A.O(s.a,s.b,s.c,r,s.f)},
$S:59}
A.i3.prototype={
$0(){var s,r,q=null,p=this.a,o=this.b,n=p.G(o.a),m=p.G(o.b),l=p.G(o.c),k=p.G(o.d),j=p.G(o.e),i=o.f
i=i==null?q:p.G(i)
s=o.r
s=s==null?q:p.G(s)
r=o.w
r=r==null?q:p.G(r)
o=o.x
return A.iF(n,m,l,k,j,i,s,r,o==null?q:p.G(o))},
$S:60}
A.hX.prototype={
$0(){return new A.R(this.a.di(this.b.a))},
$S:61}
A.hY.prototype={
$0(){var s=this.b
return new A.aP(this.a.iD(0,s.a),s.b)},
$S:62}
A.hZ.prototype={
$0(){var s=this.b,r=s.a,q=A.a6(r),p=q.i("a2<1,z>")
r=A.aq(new A.a2(r,q.i("z(1)").a(this.a.gbl()),p),p.i("ai.E"))
r.$flags=1
return A.ou(r,s.b)},
$S:63}
A.i_.prototype={
$0(){var s=this.b
return new A.ar(this.a.G(s.e),s.f,s.r,s.w)},
$S:64}
A.i0.prototype={
$0(){var s=this.b,r=this.a
return new A.aN(s.e,s.f,r.G(s.r),r.G(s.w),r.G(s.x))},
$S:65}
A.i1.prototype={
$0(){var s,r=this.b,q=this.a,p=q.G(r.r),o=q.G(r.w),n=q.G(r.x),m=q.G(r.y),l=q.G(r.z),k=r.Q
k=k==null?null:q.G(k)
s=r.as
q=s==null?null:q.G(s)
return new A.b4(r.e,r.f,p,o,n,m,l,k,q)},
$S:66}
A.hR.prototype={
$0(){var s,r,q,p=this.b,o=p.a,n=this.a,m=A.a6(o),l=m.i("a2<1,z>")
o=A.aq(new A.a2(o,m.i("z(1)").a(n.gbl()),l),l.i("ai.E"))
o.$flags=1
m=n.G(p.b)
l=n.G(p.c)
s=n.G(p.d)
r=p.y
r=r==null?null:n.eV(r)
q=p.z
n=q==null?null:n.hL(q)
return A.ks(o,m,l,s,p.e,p.f,p.r,p.w,p.x,n,r)},
$S:67}
A.hT.prototype={
$0(){var s,r=this.b,q=r.a,p=this.a,o=A.a6(q),n=o.i("a2<1,z>")
q=A.aq(new A.a2(q,o.i("z(1)").a(p.gbl()),n),n.i("ai.E"))
q.$flags=1
o=r.b
n=A.a6(o)
s=n.i("a2<1,aM>")
o=A.aq(new A.a2(o,n.i("aM(1)").a(p.ghQ()),s),s.i("ai.E"))
o.$flags=1
return A.kp(q,o,p.eP(r.c))},
$S:102}
A.hS.prototype={
$0(){var s,r=this.b,q=this.a,p=q.G(r.c),o=q.G(r.d),n=q.G(r.e),m=r.f
m=m==null?null:q.G(m)
s=r.r
q=s==null?null:q.G(s)
return A.lI(r.a,p,o,n,r.w,m,q)},
$S:69}
A.i4.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a6(r),o=p.i("a2<1,z>")
r=A.aq(new A.a2(r,p.i("z(1)").a(q.gbl()),o),o.i("ai.E"))
return A.oF(r,q.G(s.b),q.G(s.c),q.G(s.d),s.e)},
$S:70}
A.hQ.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a6(r),o=p.i("a2<1,O>")
r=A.aq(new A.a2(r,p.i("O(1)").a(q.giA()),o),o.i("ai.E"))
return A.lG(r,q.G(s.b))},
$S:71}
A.hV.prototype={
$0(){var s=this.a,r=this.b,q=r.a,p=s.G(q.e),o=s.G(r.c),n=r.e
s=n==null?null:s.G(n)
return A.ot(new A.ar(p,q.f,q.r,q.w),r.b,o,r.d,s)},
$S:72}
A.hU.prototype={
$0(){var s,r,q,p,o,n=null,m=this.a,l=this.b,k=m.eP(l.a),j=l.b
j=j==null?n:m.c1(j)
s=l.f
s=s==null?n:m.dc(s)
r=l.x
r=r==null?n:m.G(r)
q=l.z
if(q==null)q=n
else{p=A.a6(q)
o=p.i("a2<1,ak>")
q=A.aq(new A.a2(q,p.i("ak(1)").a(m.gih()),o),o.i("ai.E"))}p=l.at
p=p==null?n:new A.eY(m.G(p.a),m.G(l.at.b))
o=l.as
o=o==null?n:A.lJ(o.a,o.b,o.c)
r=A.lK(k,j,l.c,l.d,l.e,l.Q,s,p,o,q,l.y,l.r,l.w,r,l.ax)
k=l.db
r.db=k==null?n:m.d0(k)
r.ch=l.ch
return r},
$S:73}
A.hW.prototype={
$0(){var s,r,q,p,o=this.b,n=A.kn(o.a),m=o.b
m===$&&A.Z()
n.b=m
m=o.c
m===$&&A.Z()
n.c=m
m=o.d
m===$&&A.Z()
n.d=m
m=o.e
m===$&&A.Z()
n.e=m
m=o.f
m===$&&A.Z()
n.f=m
n.x=o.x
n.y=o.y
m=n.w
o=o.w
s=this.a
r=A.a6(o)
B.a.an(m,new A.a2(o,r.i("a5(1)").a(s.gie()),r.i("a2<1,a5>")))
for(q=0;q<o.length;++q){p=o[q].ay
if(p!=null){if(!(q<m.length))return A.a(m,q)
m[q].ay=s.d0(p)}}return n},
$S:74}
A.bt.prototype={
geF(){var s,r=!1
if(this.w){s=this.f
if(s!=null)if(s.a!=null){r=s.p(0)
if(0>=r.length)return A.a(r,0)
r=r[0]!==0}else r=!0}return r},
gB(){var s,r=this,q=!1
if(r.c.a!=null)if(r.d.a!=null)if(r.e.a!=null)if(r.w){s=r.f
s=s==null?null:s.a!=null
if(s!==!1){q=r.r
q=q==null?null:q.a!=null
q=q!==!1}}else q=!0
return q},
i4(a,b,c){var s,r,q,p,o=this.f
if(o==null)o=null
else{o=o.p(a)
if(0>=o.length)return A.a(o,0)
o=o[0]}s=(o==null?0:o)*0.01
if(s===0)return null
if(s<=-1)r=-0.99
else r=s>=1?0.99:s
o=Math.atan2(c,b)
q=this.r
if(q==null)q=null
else{q=q.p(a)
if(0>=q.length)return A.a(q,0)
q=q[0]}p=o+(q==null?0:q)*3.141592653589793/180
return new A.X(Math.cos(p)*r,Math.sin(p)*r)}}
A.R.prototype={
gB(){return this.a.gB()},
ga7(){return this.a.ga7()},
a8(a){return this.a.a8(a)},
$iz:1}
A.aP.prototype={
gB(){return this.a.gB()},
ga7(){return this.a.gB()},
a8(a){var s=this.a.a,r=this.b
if(!(r<s.length))return A.a(s,r)
return s[r].a8(a)},
$iz:1}
A.bR.prototype={
gB(){var s,r=this,q=r.f
if(q===$){s=r.b.a!=null&&r.c.a!=null&&r.d.a!=null&&B.a.ae(r.a,new A.iG())
r.f!==$&&A.J()
q=r.f=s}return q}}
A.iG.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.cF.prototype={
gB(){var s,r=this,q=r.e
if(q===$){s=r.b.a!=null&&B.a.ae(r.a,new A.hA())
r.e!==$&&A.J()
q=r.e=s}return q}}
A.hA.prototype={
$1(a){return t.A.a(a).a!=null},
$S:75}
A.aO.prototype={
gdL(){var s=this.y
if(s==null){s=new Float64Array(16)
s[10]=1
s[15]=1
this.y=s}return s},
gau(){var s,r,q=this,p=null,o=q.at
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
gbg(){var s,r=this,q=r.ax
if(q===$){s=A.kt(r.c,100,100)&&A.cN(r.d,0)&&A.cN(r.w,0)
r.ax!==$&&A.J()
q=r.ax=s}return q},
gag(){var s,r,q=this,p=q.ch
if(p===$){s=!1
if(q.gbg())if(A.kt(q.a,0,0)){r=q.f
if(r==null&&q.r==null)r=A.kt(q.b,0,0)
else r=A.cN(r,0)&&A.cN(q.r,0)
s=r}q.ch!==$&&A.J()
p=q.ch=s}return p},
gB(){var s,r=this,q=r.CW
if(q===$){s=r.gau()&&r.e.a!=null
r.CW!==$&&A.J()
q=r.CW=s}return q},
gb1(){var s,r=this,q=r.cx
if(q===$){s=A.cN(r.e,100)
r.cx!==$&&A.J()
r.cx=s
q=s}return q},
cg(a){var s,r,q,p,o=this
if(o.as!==a)s=o.gau()&&!isNaN(o.as)
else s=!0
if(s)return
o.as=a
r=o.a.p(a)
s=o.f
q=s==null
p=q||o.r==null?o.b.p(a):null
if(q)s=null
else{s=s.p(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(0>=p.length)return A.a(p,0)
s=p[0]}q=r.length
if(0>=q)return A.a(r,0)
o.z=s-r[0]
s=o.r
if(s==null)s=null
else{s=s.p(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}if(1>=q)return A.a(r,1)
o.Q=s-r[1]},
d1(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null
if(a4.as!==a6)s=a4.gau()&&!isNaN(a4.as)
else s=!0
if(s)return a4.gdL()
a4.as=a6
r=a4.gdL()
q=a4.a.p(a6)
p=a4.b.p(a6)
o=a4.c.p(a6)
s=a4.d.p(a6)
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
r.$flags&2&&A.c(r)
r[0]=m*k
r[1]=l*k
r[4]=-l*j
r[5]=m*j
s=a4.w
if(s==null)i=a5
else{s=s.p(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]
i=s}if(i==null)i=0
if(i!==0){s=a4.x
if(s==null)s=a5
else{s=s.p(a6)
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
else{s=s.p(a6)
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
else{s=a3.p(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}r[13]=s-r[1]*q[0]-r[5]*q[1]
return r},
d5(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
if(b.gag())return a
if(b.gbg()){b.cg(a0)
s=b.z
if(Math.abs(s)<0.00001&&Math.abs(b.Q)<0.00001)s=a
else{r=b.Q
r=new A.aF(a.a+s,a.b+r,a.c+s,a.d+r)
s=r}return s}q=b.d1(a0)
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
return new A.aF(f-d,e-c,f+d,e+c)},
iB(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(c.gag()){a3.$flags&2&&A.c(a3)
a3[0]=a
a3[1]=b
a3[2]=a0
a3[3]=a1
return}if(c.gbg()){c.cg(a2)
s=c.z
r=Math.abs(s)<0.00001&&Math.abs(c.Q)<0.00001
q=a3.$flags|0
if(r){q&2&&A.c(a3)
a3[0]=a
a3[1]=b
a3[2]=a0
a3[3]=a1}else{q&2&&A.c(a3)
a3[0]=a+s
r=c.Q
a3[1]=b+r
a3[2]=a0+s
a3[3]=a1+r}return}p=c.d1(a2)
o=p[0]
n=p[1]
m=p[4]
l=p[5]
k=(a+a0)*0.5
j=(b+a1)*0.5
i=(a0-a)*0.5
h=(a1-b)*0.5
g=o*k+m*j+p[12]
f=n*k+l*j+p[13]
e=Math.abs(o)*i+Math.abs(m)*h
d=Math.abs(n)*i+Math.abs(l)*h
a3.$flags&2&&A.c(a3)
a3[0]=g-e
a3[1]=f-d
a3[2]=g+e
a3[3]=f+d}}
A.ak.prototype={
gB(){var s,r,q=this,p=q.f
if(p===$){s=!1
if(q.a.e.a!=null)if(q.c.a!=null){r=q.e
r=r==null?null:r.a!=null
r=r!==!1
s=r}p=q.f=s}return p},
gbJ(){if(!this.d){var s=this.b
s=s==="a"||s==="i"||s==="f"}else s=!1
return s}}
A.ik.prototype={
b_(a){var s=this.c
return 255-A.aL((255-(B.b.e2(s,a)&255))*(s>>>24))}}
A.eY.prototype={}
A.a5.prototype={
gcZ(){var s,r,q=this,p=null,o=q.dx
if(o===$){s=!1
if(q.a.gB()){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.b
r=r==null?p:r.gB()
if(r!==!1){r=q.at
if(r==null)r=p
else r=r.a.a!=null&&r.b.a!=null
if(r!==!1){r=q.db
r=r==null?p:r.gcZ()
if(r!==!1){r=q.z
r=r==null?p:B.a.ae(r,new A.iq())
r=r!==!1}else r=s}else r=s}else r=s
s=r}}q.dx!==$&&A.J()
o=q.dx=s}return o},
gB(){var s,r,q=this,p=q.dy
if(p===$){if(q.gcZ()){s=q.f
s=s==null?null:s.gB()
r=s!==!1}else r=!1
q.dy!==$&&A.J()
p=q.dy=r}return p},
ep(a){var s,r=this,q=r.x
if(q!=null){q=q.p(a)
if(0>=q.length)return A.a(q,0)
q=q[0]
s=r.f.f
s===$&&A.Z()
s=q*s
q=s}else q=(a-r.r)/r.w
return q},
bf(a,b,c,d){var s,r,q,p,o,n=this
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
if(!n.gcZ())return!1
s=n.f
if(s!=null){r=n.x
if(r!=null)return r.a!=null
r=n.w
if(r>0){o=n.r
return s.bf((a-o)/r,(b-o)/r,c,d)}o=n.r
return s.bf((b-o)/r,(a-o)/r,d,c)}return!0},
gcV(){var s,r=this,q=r.fr
if(q===$){s=r.z
s=s==null?null:B.a.ao(s,new A.io())
r.fr!==$&&A.J()
q=r.fr=s===!0}return q},
gi7(){var s,r=this,q=r.fx
if(q===$){s=r.z
s=s==null?null:B.a.ae(s,new A.ip())
r.fx!==$&&A.J()
q=r.fx=s===!0}return q},
gbd(){var s,r,q=this,p=q.go
if(p===$){if(q.a.gau()){s=q.db
s=s==null?null:s.gbd()
r=s!==!1}else r=!1
q.go!==$&&A.J()
p=q.go=r}return p},
geE(){var s,r,q=this,p=q.id
if(p===$){s=q.a
p=s.ay
if(p===$){r=A.cN(s.d,0)&&A.cN(s.w,0)
s.ay!==$&&A.J()
p=s.ay=r}if(p){s=q.db
s=s==null?null:s.geE()
r=s!==!1}else r=!1
q.id!==$&&A.J()
p=q.id=r}return p},
gcW(){var s,r,q=this,p=q.k1
if(p===$){if(q.a.gag()){s=q.db
s=s==null?null:s.gcW()
r=s===!0}else r=!0
q.k1!==$&&A.J()
p=q.k1=r}return p},
am(a){var s,r,q,p,o,n,m,l,k=this,j=null
if(!k.c_(a))return j
if(k.f==null&&k.gB()&&!isNaN(k.k4))return k.k3
if(k.k4===a)return k.k3
k.k4=a
s=k.b
r=s==null?j:s.cL(a)
s=k.f
if(s!=null)r=A.cV(r,s.am(k.ep(a)))
if(r==null)return k.k3=null
s=k.z
if(s!=null)if(!(s.length===1&&B.a.gab(s).gbJ())){s=k.z
s.toString
s=B.a.ae(s,new A.ir())}else s=!0
else s=!1
if(s){for(q=j,p=0;s=k.z,p<s.length;++p){o=s[p]
if(!o.d){s=o.b
s=s==="a"||s==="i"||s==="f"}else s=!1
if(s){s=o.a.a8(a)
if(s==null)n=j
else{m=o.e
if(m==null)m=j
else{m=m.p(a)
if(0>=m.length)return A.a(m,0)
m=m[0]}if(m==null)m=0
m=Math.max(0,m)
n=new A.aF(s.a-m,s.b-m,s.c+m,s.d+m)}if(n!=null)q=A.cV(q,n)}}if(q!=null){r=r.bZ(q)
if(r.gL(0))return k.k3=null}}for(l=k;l!=null;l=l.db)r=l.a.d5(r,a)
return k.k3=r},
c_(a){var s,r=this
if(!r.e)s=(r.b!=null||r.f!=null)&&a>=r.c&&a<r.d
else s=!1
return s},
eI(a,b){var s=this.a.e.p(a)
if(0>=s.length)return A.a(s,0)
return B.b.E(B.c.F(b*A.az(s[0])/100),0,255)},
bk(a){var s,r=this.z,q=!1
if(r!=null){s=r.length
if(s===1){if(0>=s)return A.a(r,0)
q=r[0].gbJ()}}if(q){if(0>=r.length)return A.a(r,0)
q=r[0].c.p(a)
if(0>=q.length)return A.a(q,0)
return B.b.E(B.c.N(A.m1(q[0])*255/100),0,255)}return 255},
ex(a,b){return B.c.N(this.eI(a,b)*this.bk(a)/255)},
fS(a){var s,r,q,p=this.z
if(p==null||p.length===0)return!1
s=p.length
if(s===1){if(0>=s)return A.a(p,0)
s=p[0].gbJ()}else s=!1
if(s)return!1
for(r=0;r<p.length;++r){q=p[r]
if(q.b==="n")continue
s=q.c.p(a)
if(0>=s.length)return A.a(s,0)
if(A.az(s[0])<100)return!0}return!1}}
A.iq.prototype={
$1(a){return t.J.a(a).gB()},
$S:5}
A.io.prototype={
$1(a){return t.J.a(a).b!=="n"},
$S:5}
A.ip.prototype={
$1(a){t.J.a(a)
return a.b==="n"||a.gB()},
$S:5}
A.ir.prototype={
$1(a){t.J.a(a)
return a.b==="a"&&!a.d},
$S:5}
A.W.prototype={
geG(){var s,r=this,q=r.d
if(q===$){s=B.a.ao(r.a,new A.ig())
r.d!==$&&A.J()
r.d=s
q=s}return q},
gb2(){var s,r=this,q=r.e
if(q===$){s=r.fL()
r.e!==$&&A.J()
r.e=s
q=s}return q},
fL(){var s,r,q,p,o,n=this.b
if(n.length===1){s=B.a.gab(n)
if(s instanceof A.W){r=s.c
r=r.gag()&&r.gb1()}else r=!1
return r?s.gb2():n}for(q=null,p=0;p<n.length;++p){o=n[p]
if(o instanceof A.W){r=o.c
r=r.gag()&&r.gb1()}else r=!1
if(r){if(q==null)q=B.a.f2(n,0,p)
B.a.an(q,o.gb2())}else if(q!=null)B.a.j(q,o)}return q==null?n:q},
gdg(){var s,r,q,p=this,o=p.f
if(o===$){s=p.gb2()
r=null
if(!(s.length!==1)){q=B.a.gab(s)
A:{if(q instanceof A.ay){s=q
break A}if(q instanceof A.W){s=q.gdg()
break A}s=r
break A}r=s}p.f!==$&&A.J()
o=p.f=r}return o},
gB(){var s,r=this,q=r.ax
if(q===$){s=r.c.gB()&&B.a.ae(r.a,new A.ii())&&B.a.ae(r.b,new A.ij())
r.ax!==$&&A.J()
q=r.ax=s}return q},
ga7(){var s,r=this,q=r.ay
if(q===$){s=r.c.gau()&&B.a.ae(r.a,new A.ih())
r.ay!==$&&A.J()
q=r.ay=s}return q},
a8(a){var s,r,q,p,o=this
if(o.ga7()&&!isNaN(o.as))return o.z
if(o.as===a)return o.z
o.as=a
for(s=o.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.T)(s),++p)q=A.cV(q,s[p].a8(a))
if(q==null)return o.z=null
return o.z=o.c.d5(q,a)},
cL(a){var s,r,q,p,o,n=this
if(n.gB()&&!isNaN(n.at))return n.Q
if(n.at===a)return n.Q
n.at=a
s=n.c
r=s.e.p(a)
if(0>=r.length)return A.a(r,0)
if(A.az(r[0])<=0)return n.Q=null
for(r=n.b,q=r.length,p=null,o=0;o<r.length;r.length===q||(0,A.T)(r),++o)p=A.cV(p,r[o].cL(a))
if(p==null)return n.Q=null
return n.Q=s.d5(p,a)},
$iaM:1,
$iz:1}
A.ig.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.W)||a.geG()},
$S:1}
A.ii.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.ij.prototype={
$1(a){return t.eb.a(a).gB()},
$S:77}
A.ih.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.ax.prototype={
gB(){var s,r=this,q=r.d
if(q===$){s=B.a.ae(r.a,new A.iu())
r.d!==$&&A.J()
r.d=s
q=s}return q},
ga7(){var s,r=this,q=r.e
if(q===$){s=B.a.ae(r.a,new A.it())
r.e!==$&&A.J()
r.e=s
q=s}return q},
a8(a){var s,r,q,p,o,n,m,l=this
if(l.ga7()&&!isNaN(l.x))return l.w
if(l.x===a)return l.w
l.x=a
s=l.a
r=s.length
if(r===0)return l.w=null
if(r===1){q=l.b
if(q===3||q===4)s=null
else{if(0>=r)return A.a(s,0)
s=s[0].a8(a)}return l.w=s}q=l.b
if(q===3){if(0>=r)return A.a(s,0)
return l.w=s[0].a8(a)}if(q===4){if(0>=r)return A.a(s,0)
p=s[0].a8(a)
if(p==null)return l.w=null
for(o=1;o<s.length;++o){n=s[o].a8(a)
if(n==null)return l.w=null
p=p.bZ(n)
if(p.a>=p.c||p.b>=p.d)return l.w=null}return l.w=p}for(m=null,o=0;o<s.length;++o)m=A.cV(m,s[o].a8(a))
return l.w=m},
$iz:1}
A.iu.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.it.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.dH.prototype={
ga7(){return this.gB()},
iH(a,b){var s,r=this,q=r.c
if(q!=null)s=r.gB()&&!isNaN(r.d)||r.d===a
else s=!1
if(s){s=q.a
b.$flags&2&&A.c(b)
b[0]=s
b[1]=q.b
b[2]=q.c
b[3]=q.d
return!0}r.cK(a,b)
return!0},
a8(a){var s=this
if(s.gB()&&!isNaN(s.d))return s.c
if(s.d===a)return s.c
s.d=a
return s.c=s.cJ(a)},
$iz:1}
A.ar.prototype={
gB(){return this.e.a!=null},
cJ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.p(a),f=g.length
if(f===0)return B.aC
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
if(h>q)q=h}return new A.aF(s,r,p,q)},
cK(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.p(a),f=g.length
if(f===0){b.$flags&2&&A.c(b)
b[3]=0
b[2]=0
b[1]=0
b[0]=0
return!0}if(0>=f)return A.a(g,0)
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
if(h>q)q=h}b.$flags&2&&A.c(b)
if(0>=4)return A.a(b,0)
b[0]=s
if(1>=4)return A.a(b,1)
b[1]=r
if(2>=4)return A.a(b,2)
b[2]=p
if(3>=4)return A.a(b,3)
b[3]=q
return!0}}
A.aN.prototype={
gB(){return this.r.a!=null&&this.w.a!=null&&this.x.a!=null},
cJ(a){var s,r,q,p=this.r.p(a),o=this.w.p(a),n=o.length
if(0>=n)return A.a(o,0)
s=Math.abs(o[0]*0.5)
if(1>=n)return A.a(o,1)
r=Math.abs(o[1]*0.5)
n=p.length
if(0>=n)return A.a(p,0)
q=p[0]
if(1>=n)return A.a(p,1)
n=p[1]
return new A.aF(q-s,n-r,q+s,n+r)},
cK(a,b){var s,r,q,p=this.r.p(a),o=this.w.p(a),n=o.length
if(0>=n)return A.a(o,0)
s=Math.abs(o[0]*0.5)
if(1>=n)return A.a(o,1)
r=Math.abs(o[1]*0.5)
n=p.length
if(0>=n)return A.a(p,0)
q=p[0]
b.$flags&2&&A.c(b)
b[0]=q-s
if(1>=n)return A.a(p,1)
b[1]=p[1]-r
b[2]=p[0]+s
b[3]=p[1]+r
return!0}}
A.b4.prototype={
gB(){var s,r=this,q=!1
if(r.r.a!=null)if(r.w.a!=null)if(r.x.a!=null)if(r.y.a!=null)if(r.z.a!=null){s=r.Q
s=s==null?null:s.a!=null
if(s!==!1){q=r.as
q=q==null?null:q.a!=null
q=q!==!1}}return q},
cJ(a){var s,r,q,p=this,o=p.w.p(a),n=p.y.p(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.z.p(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.e){n=p.Q
if(n==null)n=null
else{n=n.p(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.as
if(s==null)s=null
else{s=s.p(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null)s=0
q=Math.abs(n)*(1+Math.abs(s)*0.01*0.5)
if(q>r)r=q}n=o.length
if(0>=n)return A.a(o,0)
s=o[0]
if(1>=n)return A.a(o,1)
n=o[1]
return new A.aF(s-r,n-r,s+r,n+r)},
cK(a,b){var s,r,q,p=this,o=p.w.p(a),n=p.y.p(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.z.p(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.e){n=p.Q
if(n==null)n=null
else{n=n.p(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.as
if(s==null)s=null
else{s=s.p(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null)s=0
q=Math.abs(n)*(1+Math.abs(s)*0.01*0.5)
if(q>r)r=q}n=o.length
if(0>=n)return A.a(o,0)
s=o[0]
b.$flags&2&&A.c(b)
b[0]=s-r
if(1>=n)return A.a(o,1)
b[1]=o[1]-r
b[2]=o[0]+r
b[3]=o[1]+r
return!0},
fM(d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=t.gJ
d5.a(d7)
d5.a(d8)
t.n0.a(d9)
t.O.a(e0)
s=d4.w.p(d6)
d5=s.length
if(0>=d5)return A.a(s,0)
r=s[0]
if(1>=d5)return A.a(s,1)
q=s[1]
d5=d4.x.p(d6)
if(0>=d5.length)return A.a(d5,0)
p=d5[0]
d5=d4.y.p(d6)
if(0>=d5.length)return A.a(d5,0)
o=d5[0]
d5=d4.z.p(d6)
if(0>=d5.length)return A.a(d5,0)
n=d5[0]
d5=d4.r.p(d6)
if(0>=d5.length)return A.a(d5,0)
m=d5[0]
if(isFinite(m))l=B.c.E(m,1,1024)
else l=m>0?1024:1
if(d4.e){d5=d4.Q
if(d5==null)k=null
else{d5=d5.p(d6)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]
k=d5}if(k==null)k=0
d5=d4.as
if(d5==null)j=null
else{d5=d5.p(d6)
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
a5=B.c.bI(l)*2
for(d5=Math.abs(c)<=0.0001,a6=a1!==0,a7=a5-2,a8=h*e/2,a9=a5-1,b0=Math.abs(b)<=0.0001,b1=!1,b2=0;b2<a5;++b2,a4=b3,a0=b6,a=b5,a3=b8,a2=b7){b3=b1?o:k
b4=a6&&b2===a7?a8:g
if(a6&&b2===a9)b3=a1
b5=Math.sin(i)
b6=Math.cos(i)
b7=r+b3*b6
b8=q+b3*b5
if(d5&&b0)d8.$2(b7,b8)
else{b9=A.j3(a,a0,a4)
c0=A.j3(b5,b6,b3)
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
b1=!b1}e0.$0()}else{d0=B.c.aE(l)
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
if(d5){d2=A.j3(a,a0,o)
d3=A.j3(b5,b6,o)
d9.$8(a2-d*d2.a,a3-d*d2.b,b7+d*d3.a,b8+d*d3.b,b7,b8,a2,a3)}else d8.$2(b7,b8)
i+=h}e0.$0()}}}
A.ay.prototype={
gbF(){var s,r=this,q=r.as
if(q===$){s=B.a.ae(r.a,new A.iC())
r.as!==$&&A.J()
r.as=s
q=s}return q},
ge4(){var s,r=this,q=r.ax
if(q===$){s=r.dE(0)
r.ax!==$&&A.J()
r.ax=s
q=s}return q},
gdj(){var s,r=this,q=r.ay
if(q===$){s=r.hk()
r.ay!==$&&A.J()
r.ay=s
q=s}return q},
hi(){var s,r=this
if(r.e||r.z!=null||r.a.length!==1)return null
s=B.a.gab(r.a)
while(s instanceof A.R)s=s.a
if(s instanceof A.ar&&!s.gB()&&!s.w)return s
return null},
hk(){var s,r=this
if(r.e||r.z!=null||r.a.length!==1)return null
s=B.a.gab(r.a)
while(s instanceof A.R)s=s.a
if((s instanceof A.aN||s instanceof A.ar||s instanceof A.b4)&&s.gB())return s
return null},
dE(a){var s,r,q,p
for(s=this.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.T)(s),++p)q=A.cV(q,s[p].a8(a))
return q},
geH(){var s,r,q=this,p=q.CW
if(p===$){s=!1
if(q.gbF())if(!q.e||q.d.a!=null){r=q.z
r=r==null?null:r.gB()
r=r!==!1
s=r}q.CW!==$&&A.J()
p=q.CW=s}return p},
gB(){var s,r=this,q=!1
if(r.gbF())if(r.b.a!=null)if(r.c.a!=null)if(r.d.a!=null){s=r.y
s=s==null?null:s.gB()
if(s!==!1){q=r.z
q=q==null?null:q.gB()
q=q!==!1}}return q},
cL(a){var s,r,q,p,o=this,n=o.c.p(a)
if(0>=n.length)return A.a(n,0)
if(A.az(n[0])<=0)return null
if(o.e){n=o.d.p(a)
if(0>=n.length)return A.a(n,0)
s=n[0]
if(s<=0)return null
r=o.w===1?Math.max(1.42,o.x):1.42
q=s*0.5*r+1}else q=0
p=o.gbF()?o.ge4():o.dE(a)
if(p==null)return null
return q===0?p:p.i8(q)},
c0(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c.p(a)
if(0>=c.length)return A.a(c,0)
if(A.az(c[0])<=0)return!1
if(d.e){c=d.d.p(a)
if(0>=c.length)return A.a(c,0)
s=c[0]
if(s<=0)return!1
r=d.w===1?Math.max(1.42,d.x):1.42
q=s*0.5*r+1}else q=0
if(d.gbF()){p=d.ge4()
if(p==null)return!1
c=p.a
b.$flags&2&&A.c(b)
b[0]=c-q
b[1]=p.b-q
b[2]=p.c+q
b[3]=p.d+q
return!0}c=d.a
o=c.length
if(o===1){if(0>=o)return A.a(c,0)
if(!A.bT(c[0],a,b,a0))return!1
if(q!==0){c=b[0]
b.$flags&2&&A.c(b)
b[0]=c-q
b[1]=b[1]-q
b[2]=b[2]+q
b[3]=b[3]+q}return!0}for(n=!1,m=0,l=0,k=0,j=0,i=0;i<c.length;++i){if(!A.bT(c[i],a,b,a0))continue
h=b[0]
g=b[1]
f=b[2]
e=b[3]
if(!n){j=e
k=f
l=g
m=h
n=!0}else{if(h<m)m=h
if(g<l)l=g
if(f>k)k=f
if(e>j)j=e}}if(!n)return!1
b.$flags&2&&A.c(b)
if(0>=4)return A.a(b,0)
b[0]=m-q
if(1>=4)return A.a(b,1)
b[1]=l-q
if(2>=4)return A.a(b,2)
b[2]=k+q
if(3>=4)return A.a(b,3)
b[3]=j+q
return!0},
$iaM:1}
A.iC.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.bD.prototype={
aL(a){var s=this.a,r=s.length
if(r>=a)return s
while(r<a)r*=2
return this.a=new Float64Array(r)},
O(a){var s=a?256:4096
if(this.a.length>s)this.a=new Float64Array(256)},
al(){return this.O(!1)}}
A.ae.prototype={
gL(a){return this.f===0&&this.r===0&&!this.x},
k(a){var s=this
s.w=s.r=s.f=0
s.x=!1},
O(a){var s,r,q=this
q.k(0)
s=a?512:8192
if(q.a.length>s){q.a=new Float32Array(512)
q.b=new Float32Array(512)}r=a?32:512
if(q.c.length>r){q.c=new Int32Array(32)
q.d=new Int32Array(32)
q.e=new Uint8Array(32)}},
al(){return this.O(!1)},
er(){var s=this,r=Math.max(1,s.f),q=A.cx(Math.max(1,s.r),r)
B.e.A(q.a,0,s.f,s.a)
B.e.A(q.b,0,s.f,s.b)
B.d.A(q.c,0,s.r,s.c)
B.d.A(q.d,0,s.r,s.d)
B.l.A(q.e,0,s.r,s.e)
q.f=s.f
q.r=s.r
return q},
hU(a){while(this.a.length<a)this.dJ()},
dJ(){var s,r=this,q=r.a,p=q.length*2,o=new Float32Array(p)
B.e.A(o,0,r.f,q)
s=new Float32Array(p)
B.e.A(s,0,r.f,r.b)
r.a=o
r.b=s},
ey(a){while(this.c.length<a)this.dI()},
dI(){var s=this,r=s.c,q=r.length*2,p=new Int32Array(q)
B.d.A(p,0,s.r,r)
s.c=p
r=new Int32Array(q)
B.d.A(r,0,s.r,s.d)
s.d=r
r=new Uint8Array(q)
B.l.A(r,0,s.r,s.e)
s.e=r},
a5(a){var s,r,q,p=this
if(p.x)p.a3()
p.x=!0
p.w=p.f
if(p.r===p.c.length)p.dI()
s=p.c
r=p.r
q=p.w
s.$flags&2&&A.c(s)
if(!(r<s.length))return A.a(s,r)
s[r]=q
q=p.e
s=a?1:0
q.$flags&2&&A.c(q)
if(!(r<q.length))return A.a(q,r)
q[r]=s},
t(a,b){var s,r,q,p,o=this
if(!(isFinite(a)&&isFinite(b)))return
s=o.f
if(s>o.w){r=o.a
q=s-1
if(!(q>=0&&q<r.length))return A.a(r,q)
p=r[q]
r=o.b
if(!(q<r.length))return A.a(r,q)
if(Math.abs(a-p)+Math.abs(b-r[q])<1e-7)return}if(s===o.a.length)o.dJ()
s=o.a
r=o.f
s.$flags&2&&A.c(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a
s=o.b
s.$flags&2&&A.c(s)
if(!(r<s.length))return A.a(s,r)
s[r]=b
o.f=r+1},
cG(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(b0>=10){if(isFinite(a7)&&isFinite(a8))a0.t(a7,a8)
return}s=3*a3-(2*a1+a7)
r=3*a4-(2*a2+a8)
q=3*a5-(a1+2*a7)
p=3*a6-(a2+2*a8)
o=s*s+r*r
n=q*q+p*p
if(!(isFinite(o)&&isFinite(n))){if(isFinite(a7)&&isFinite(a8))a0.t(a7,a8)
return}if(o*0.0625<=a9&&n*0.0625<=a9){a0.t(a7,a8)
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
a0.cG(a1,a2,m,l,g,f,c,b,a9,a)
a0.cG(c,b,e,d,i,h,a7,a8,a9,a)},
U(a,b,c,d,e,f,g,h,i){return this.cG(a,b,c,d,e,f,g,h,i,0)},
a3(){var s,r,q,p,o,n,m,l,k,j,i=this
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
s.$flags&2&&A.c(s)
if(!(p<s.length))return A.a(s,p)
s[p]=r
i.r=p+1},
ad(a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a6.r
if(a5===0||a6.f===0)return
a4.hU(a4.f+a6.f)
a4.ey(a4.r+a5)
s=a4.a
r=a4.b
q=a6.a
p=a6.b
o=a6.c
n=a6.d
m=a6.e
l=a8===0&&a9===0
k=l&&a7===1&&b0===1&&b1===0&&b2===0
for(j=m.length,i=o.length,h=n.length,g=q.length,f=p.length,e=s.length,d=r.length,c=0;c<a5;++c){if(!(c<i))return A.a(o,c)
b=o[c]
if(!(c<h))return A.a(n,c)
a=n[c]
a0=a-b
if(a0<=0)continue
if(!(c<j))return A.a(m,c)
a4.a5(m[c]===1)
a1=a4.f
if(k){a2=a1+a0
B.e.X(s,a1,a2,q,b)
B.e.X(r,a1,a2,p,b)
a1=a2}else{a3=!1
if(b>=0)if(a<=g)if(a<=f)if(a1>=0){a3=a1+a0
a3=a3<=e&&a3<=d}if(a3){if(l)A.nN(q,p,s,r,b,a,a1,a7,b0,b1,b2)
else A.nM(q,p,s,r,b,a,a1,a7,a8,a9,b0,b1,b2)
a1+=a0}}a4.f=a1
a4.a3()}}}
A.aw.prototype={
k(a){var s=this
s.b=0
s.d=s.c=2147483647
s.f=s.e=0},
aT(a){var s=this,r=[s.a,s.b,s.c,s.d,s.e,s.f],q=r[0],p=r[1],o=r[2],n=r[3],m=r[4],l=r[5]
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
O(a){var s
this.k(0)
s=a?1024:16384
if(this.a.gq().length>s*2)this.a.aq(2048,0)},
al(){return this.O(!1)},
hK(){var s,r=this,q=Math.max(1,r.b)*2,p=new A.bj(q)
p.bm(q)
q=new A.aw(p)
s=r.b*2
if(p.gq().length<s)p.aq(s,0)
B.d.A(p.gq(),0,s,r.a.gq())
q.b=r.b
q.c=r.c
q.d=r.d
q.e=r.e
q.f=r.f
return q},
aZ(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(c<=0||d<=0)return!1
s=(d>256?256:d)-1
r=f.a.gq()
q=f.b
if(q>0){p=(q-1)*2
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
n=r[p]
if(n>>>16===a){m=p+1
if(!(m<o))return A.a(r,m)
l=r[m]
if((l&255)===s){k=l>>>8
if((n&65535)+k===b){r.$flags&2&&A.c(r)
r[m]=(k+c<<8|s)>>>0
j=b+c
if(j>f.e)f.e=j
return!1}}}}i=q*2
h=i+2>r.length
if(h){q=f.a
q.aq(q.gq().length*2,f.b*2)}g=f.a.gq()
g.$flags&2&&A.c(g)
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
eX(a){var s,r,q,p,o,n,m,l,k,j,i=this
if(a===0){i.k(0)
return}s=i.a.gq()
for(r=i.b*2,q=s.length,p=s.$flags|0,o=0,n=0;n<r;n+=2){m=n+1
if(!(m<q))return A.a(s,m)
l=s[m]
k=B.b.J(((l&255)+1)*a+128,8)
if(k===0)continue
j=o+1
if(!(n<q))return A.a(s,n)
m=s[n]
p&2&&A.c(s)
if(!(o<q))return A.a(s,o)
s[o]=m
o=j+1
s.$flags&2&&A.c(s)
if(!(j<q))return A.a(s,j)
s[j]=(l&4294967040|k-1)>>>0}i.b=B.b.Y(o,2)}}
A.fo.prototype={
is(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
c.k(0)
if(a0>=a2||a1>=a3||a.r===0)return
s=d.b
r=s.length
q=r===0
if(q||a3>r){s=q?d.a:r*2
p=Math.max(a3,s)
s=new Int32Array(p)
B.d.aD(s,0,p,-1)
d.b=s}else{q=d.fy
o=d.fx
if(q>=o){n=Math.max(0,o)
m=Math.min(r,q+1)
if(m>n)B.d.aD(s,n,m,-1)}}if(d.c.length===0){d.c=new Int32Array(8192)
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
d.ci()
d.go=A.d5(g)
d.id=A.d5(f)
for(e=i+1;e<h;++e){if(!(e<s))return A.a(k,e)
q=k[e]
if(!(e<r))return A.a(j,e)
o=j[e]
d.dY(A.d5(q),A.d5(o))}d.dY(A.d5(g),A.d5(f))}d.f5(b,c)},
it(a,b,c,d,e,f,g,h,i,j,k){if(k===0||c>=e||d>=f||a.r===0)return!0
return!1},
ci(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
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
q.$flags&2&&A.c(q)
q[l]=k+s
k=d.e
if(!(l<k.length))return A.a(k,l)
q=k[l]
k.$flags&2&&A.c(k)
k[l]=q+m
return}if(g>o)break
if(!(l<k))return A.a(q,l)
f=q[l]}q=d.r
if(q===i){e=i*2
k=new Int32Array(e)
B.d.A(k,0,q,j)
d.c=k
q=new Int32Array(e)
B.d.A(q,0,d.r,d.d)
d.d=q
q=new Int32Array(e)
B.d.A(q,0,d.r,d.e)
d.e=q
q=new Int32Array(e)
B.d.A(q,0,d.r,d.f)
d.f=q}q=d.r++
k=d.c
k.$flags&2&&A.c(k)
if(!(q<k.length))return A.a(k,q)
k[q]=o
k=d.d
k.$flags&2&&A.c(k)
if(!(q<k.length))return A.a(k,q)
k[q]=s
k=d.e
k.$flags&2&&A.c(k)
if(!(q<k.length))return A.a(k,q)
k[q]=m
k=d.f
k.$flags&2&&A.c(k)
j=k.length
if(!(q<j))return A.a(k,q)
k[q]=l
if(h===-1){k=d.b
k.$flags&2&&A.c(k)
if(!(p<k.length))return A.a(k,p)
k[p]=q}else{if(!(h>=0&&h<j))return A.a(k,h)
k[h]=q}},
e_(a,b){var s=this
if(s.ok){if(s.k1===a&&s.k2===b)return
s.ci()}s.k1=a
s.k2=b
s.k4=s.k3=0
s.ok=!0},
aB(a,b,c,d,e){var s,r=this
if(e===0)return
s=r.ch
if(b<s){r.e_(s,a)
r.k3+=e
return}if(b>=r.cx)return
r.e_(b,a)
r.k3+=e
r.k4=r.k4+(c+d)*e},
aH(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=e-c
if(f===0||a<g.CW||a>=g.cy)return
s=B.b.aQ(B.b.J(b,8),32)
r=B.b.aQ(B.b.J(d,8),32)
q=s*256
p=r*256
if(s===r){g.aB(a,s,b-q,d-q,f)
return}o=d-b
n=b-q
if(d>b){m=g.ch
if(s<m){if(r<m){g.aB(a,m,0,0,f)
return}l=c+B.b.a_((g.db-b)*f,o)
g.aB(a,m,0,0,l-c)
s=g.ch
k=l
n=0}else k=c
for(;;){if(!(s<r&&s<g.cx))break
j=s+1
i=c+B.b.a_((j*256-b)*f,o)
g.aB(a,s,n,256,i-k)
k=i
s=j
n=0}if(s<g.cx)g.aB(a,s,n,d-p,e-k)}else{m=g.cx
if(s>=m){if(r>=m)return
l=c+B.b.a_((g.dy-b)*f,o)
s=m-1
k=l
n=256}else k=c
for(;;){if(!(s>r&&s>=g.ch))break
i=c+B.b.a_((s*256-b)*f,o)
g.aB(a,s,n,0,i-k);--s
k=i
n=256}m=g.ch
h=e-k
if(s<m)g.aB(a,m,0,0,h)
else g.aB(a,s,n,d-p,h)}},
dY(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.go,a=c.id
c.go=a0
c.id=a1
s=a0-b
r=a1-a
if(r===0)return
q=B.b.aQ(B.b.J(a,8),32)
p=B.b.aQ(B.b.J(a1,8),32)
o=c.CW
n=q<o
if(n&&p<o)return
m=c.cy
l=q>=m
if(l&&p>=m)return
if(q===p){k=q*256
c.aH(q,b,a-k,a0,a1-k)
return}if(r>0){if(n){j=c.dx
i=b+B.b.a_((j-a)*s,r)
h=j
q=o}else{h=a
i=b}for(;;){if(!(q<p&&q<c.cy))break
o=q+1
g=o*256
f=b+B.b.a_((g-a)*s,r)
c.aH(q,i,h-q*256,f,256)
h=g
i=f
q=o}if(q<c.cy){n=q*256
c.aH(q,i,h-n,a0,a1-n)}}else{if(l){j=c.fr
i=b+B.b.a_((j-a)*s,r)
q=m-1
h=j}else{h=a
i=b}if(q===p){if(q>=o){k=q*256
c.aH(q,i,h-k,a0,a1-k)}return}e=q*256
d=b+B.b.a_((e-a)*s,r)
if(q>=o)c.aH(q,i,h-e,d,0);--q
i=d
for(;;){if(!(q>p&&q>=c.CW))break
f=b+B.b.a_((q*256-a)*s,r)
c.aH(q,i,256,f,0);--q
i=f}if(q>=c.CW)c.aH(q,i,256,a0,a1-q*256)}},
f5(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.ci()
s=i.fy
r=i.fx
if(s<r)return
q=Math.max(i.CW,r)
p=Math.min(i.cy-1,s)
for(o=q;o<=p;++o){s=i.b
if(!(o>=0&&o<s.length))return A.a(s,o)
n=s[o]
s.$flags&2&&A.c(s)
s[o]=-1
if(n===-1)continue
m=i.ch
for(l=0;n!==-1;){s=i.c
if(!(n>=0&&n<s.length))return A.a(s,n)
k=s[n]
if(k>m&&l!==0){j=A.k2(l*512,a)
if(j>0)b.aZ(o,m,k-m,j)}s=i.d
if(!(n<s.length))return A.a(s,n)
l+=s[n]
s=i.e
if(!(n<s.length))return A.a(s,n)
j=A.k2(l*512-s[n],a)
if(j>0)b.aZ(o,k,1,j)
m=k+1
s=i.f
if(!(n<s.length))return A.a(s,n)
n=s[n]}if(l!==0&&m<i.cx){j=A.k2(l*512,a)
if(j>0)b.aZ(o,m,i.cx-m,j)}}i.fy=i.CW-1
i.fx=i.cy}}
A.h2.prototype={
$3(a,b,c){A.ly(this.a,this.b,this.c,b,c,a)},
$S:79}
A.h_.prototype={
$3(a,b,c){var s=this.a,r=this.b
return B.b.E(B.c.N((a*(255-s)+b*(255-r)+r*s*c)/255),0,this.c)},
$S:80}
A.h1.prototype={
$1(a){var s,r,q=this
a+=q.a
s=q.b
if(s<0){r=q.c
a=r+(a-r)*r/(r-s)}s=q.d
if(s>1){r=q.c
a=r+(a-r)*(1-r)/(s-r)}return a},
$S:81}
A.cw.prototype={
gn(a){return this.b}}
A.is.prototype={
T(){var s,r,q=this,p=q.a,o=q.b,n=q.d
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.d=n},
cp(a){var s,r,q=this,p=null,o=q.d
if(o>=q.b)throw A.i(A.K("Unexpected end of JSON at "+o,p,p))
s=q.a
if(!(o>=0&&o<s.length))return A.a(s,o)
r=s[o]
if(r===123)return q.h2()
if(r===91)return q.fZ(a)
if(r===34){if(q.c&&a==="nm"){q.hq()
return""}if(a==="ty"||a==="mode")return q.dT(!0,!0)
return q.dS(!1)}if(r===116){q.h3()
return!0}if(r===102){q.h_()
return!1}if(r===110)return q.h0()
if(r>=48&&r<=57||r===45)return q.h1()
throw A.i(A.K("Unexpected byte "+r+" at "+o,p,p))},
h2(){var s,r,q,p,o,n,m,l,k=this,j=null
if(++k.e>256)throw A.i(A.K("JSON nesting depth exceeds 256 at "+k.d,j,j));++k.d
k.T()
s=A.M(t.N,t.z)
r=k.d
q=k.b
if(r<q){p=k.a
if(!(r>=0&&r<p.length))return A.a(p,r)
p=p[r]===125}else p=!1
if(p){k.d=r+1;--k.e
return s}for(r=k.a,p=r.length;;){o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==34}else n=!0
if(n)throw A.i(A.K("Expected object key at "+o,j,j))
m=k.dS(!0)
k.T()
o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==58}else n=!0
if(n)throw A.i(A.K('Expected ":" at '+o,j,j))
k.d=o+1
k.T()
s.m(0,m,k.cp(m))
k.T()
o=k.d
if(o>=q)throw A.i(A.K("Unterminated object at "+o,j,j))
if(!(o>=0&&o<p))return A.a(r,o)
l=r[o]
if(l===44){k.d=o+1
k.T()
continue}if(l===125){k.d=o+1;--k.e
return s}throw A.i(A.K('Expected "," or "}" at '+o,j,j))}},
fZ(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(++i.e>256)throw A.i(A.K("JSON nesting depth exceeds 256 at "+i.d,h,h))
s=++i.d
i.T()
r=i.d
q=i.b
p=r<q
if(p){o=i.a
if(!(r>=0&&r<o.length))return A.a(o,r)
o=o[r]===93}else o=!1
if(o){i.d=r+1;--i.e
return[]}o=!1
if(a==="v"||a==="i"||a==="o")if(p){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
r=p[r]===91}else r=o
else r=o
if(r){n=i.hA()
if(n!=null){--i.e
return n}i.d=s
i.T()}r=i.d
if(r<q){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
m=p[r]}else m=0
if(m>=48&&m<=57||m===45){l=i.hz(a==="k"||a==="s"||a==="e"||a==="to"||a==="ti")
if(l!=null){--i.e
return l}i.d=s
i.T()}k=[]
for(s=i.a,r=s.length;;){k.push(i.cp(h))
i.T()
p=i.d
if(p>=q)throw A.i(A.K("Unterminated array at "+p,h,h))
if(!(p>=0&&p<r))return A.a(s,p)
j=s[p]
if(j===44){i.d=p+1
i.T()
continue}if(j===93){i.d=p+1;--i.e
return k}throw A.i(A.K('Expected "," or "]" at '+p,h,h))}},
hA(){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.f,f=i.a,e=i.b
for(s=f.length,r=0;;){q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==91}else p=!0
if(p)return h
i.d=q+1
i.T()
o=i.cz()
if(o==null||Math.abs(o)>34028234663852886e22)return h
i.T()
q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==44}else p=!0
if(p)return h
i.d=q+1
i.T()
n=i.cz()
if(n==null||Math.abs(n)>34028234663852886e22)return h
i.T()
q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==93}else p=!0
if(p)return h
i.d=q+1
m=r*2
q=g.length
if(m+2>q){l=new Float32Array(q*2)
B.e.A(l,0,m,g)
i.f=l
g=l}g.$flags&2&&A.c(g)
q=g.length
if(!(m<q))return A.a(g,m)
g[m]=o
p=m+1
if(!(p<q))return A.a(g,p)
g[p]=n;++r
i.T()
q=i.d
if(q>=e)return h
if(!(q>=0&&q<s))return A.a(f,q)
k=f[q]
if(k===44){i.d=q+1
i.T()
continue}if(k===93){i.d=q+1
s=r*2
j=new Float32Array(s)
B.e.A(j,0,s,g)
return new A.cw(j,r)}return h}},
hz(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.r,f=h.a,e=h.b
for(s=f.length,r=0;;r=n){q=h.cz()
if(q==null)return null
p=g.length
if(r>=p){o=new Float64Array(p*2)
B.h.A(o,0,r,g)
h.r=o
g=o}n=r+1
g.$flags&2&&A.c(g)
p=g.length
if(!(r<p))return A.a(g,r)
g[r]=q
h.T()
m=h.d
if(m>=e)return null
if(!(m>=0&&m<s))return A.a(f,m)
l=f[m]
if(l===44){h.d=m+1
h.T()
continue}if(l===93){h.d=m+1
if(a){j=0
for(;;){if(!(j<n)){k=!0
break}if(!(j<p))return A.a(g,j)
if(Math.abs(g[j])>34028234663852886e22){k=!1
break}++j}if(k){i=new Float32Array(n)
for(j=0;j<n;++j){if(!(j<p))return A.a(g,j)
s=g[j]
if(!(j<n))return A.a(i,j)
i[j]=s}return i}}i=new Float64Array(n)
B.h.A(i,0,n,g)
return i}return null}},
cz(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=g.b,c=g.d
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
h=A.kf(A.eL(e,c,i))
if(h==null||!isFinite(h))return f
g.d=i
return h}if(k){h=A.kf(A.eL(e,c,q))
if(h==null||!isFinite(h))return f
g.d=q
return h}g.d=q
if(j===0)h=o
else{if(!(j<16))return A.a(B.r,j)
h=o/B.r[j]}return r?-h:h},
h1(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="Invalid number at ",b=null,a="Non-finite JSON number at ",a0=d.a,a1=d.b,a2=d.d,a3=a0.length
if(!(a2>=0&&a2<a3))return A.a(a0,a2)
s=a0[a2]===45
if(s){r=a2+1
if(r>=a1)throw A.i(A.K(c+a2,b,b))}else r=a2
if(!(r<a3))return A.a(a0,r)
q=a0[r]
if(q<48||q>57)throw A.i(A.K(c+a2,b,b))
p=0
o=0
if(q===48){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n>=48&&n<=57}else n=!1
if(n)throw A.i(A.K("Leading zero in number at "+a2,b,b))}else while(r<a1){if(!(r<a3))return A.a(a0,r)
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
if(o<15){p=p*10+m;++j}else l=!0;++o;++i}if(i===r)throw A.i(A.K("Invalid fraction at "+a2,b,b))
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
if(!n)break;++i}if(i===r)throw A.i(A.K("Invalid exponent at "+a2,b,b))
r=i
k=!0
l=!0}d.d=r
if(!k&&!l){if(s&&p===0)return-0.0
return s?-p:p}if(l){h=A.eL(a0,a2,r)
if(k){g=A.mv(h)
if(!isFinite(g))throw A.i(A.K(a+a2,b,b))
return g}f=A.lm(h,b)
if(f!=null)return f
e=A.mv(h)
if(!isFinite(e))throw A.i(A.K(a+a2,b,b))
return e}if(j===0)g=p
else{if(!(j<16))return A.a(B.r,j)
g=p/B.r[j]}return s?-g:g},
hq(){var s,r,q,p=this,o=null,n=p.a,m=p.b,l=++p.d
for(s=n.length,r=l;r<m;){if(!(r>=0&&r<s))return A.a(n,r)
q=n[r]
if(q===34){p.d=r+1
return}if(q===92){p.dR(l-1)
return}if(q<32)throw A.i(A.K(u.f+r,o,o));++r}throw A.i(A.K("Unterminated string at "+l,o,o))},
dT(a,b){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=l.b,h=++l.d
for(s=j.length,r=h,q=0;r<i;){if(!(r>=0&&r<s))return A.a(j,r)
p=j[r]
if(p===34){l.d=r+1
o=r-h
if(o===0)return""
n=(q&128)===0
if(a&&n){m=b?A.os(j,h,o):A.or(j,h,o)
if(m!=null)return m}if(n)return A.eL(j,h,r)
s=t.L.a(A.h6(j,h,r))
return new A.f7(!1).dw(s,0,k,!0)}if(p===92)return l.dR(h-1)
if(p<32)throw A.i(A.K(u.f+r,k,k))
q|=p;++r}throw A.i(A.K("Unterminated string at "+h,k,k))},
dS(a){return this.dT(a,!1)},
dR(a){var s,r,q=null,p=this.a,o=this.b,n=a+1
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r===92){n+=2
continue}if(r===34){s=n+1
this.d=s
s=t.L.a(A.h6(p,a,s))
return A.E(B.y.ev(new A.f7(!1).dw(s,0,q,!0),q))}++n}throw A.i(A.K("Unterminated escaped string at "+a,q,q))},
h3(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===114){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}if(m){p.d=n
return!0}throw A.i(A.K("Invalid token at "+o,null,null))},
h_(){var s,r,q,p=this,o=p.d,n=o+5,m=!1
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
m=s[m]===101}}}}if(m){p.d=n
return!1}throw A.i(A.K("Invalid token at "+o,null,null))},
h0(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===108}}}if(m){p.d=n
return null}throw A.i(A.K("Invalid token at "+o,null,null))}}
A.h7.prototype={}
A.en.prototype={
cd(){return"FastLottieCompliance."+this.b}}
A.eo.prototype={
v(a){return this.b+" at "+this.a}}
A.bZ.prototype={
I(a,b){var s,r=this
if(b==null)return!1
if(r!==b)s=b instanceof A.bZ&&A.ju(b)===A.ju(r)&&b.a===r.a&&b.b===r.b
else s=!0
return s},
gV(a){return A.eA(A.ju(this),this.a,this.b,B.m)}}
A.fs.prototype={
hr(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.w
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
if(p){B.a.m(b,a,$.kR())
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
if(!(o>=0&&o<k))return A.a(l,o)
j=l[o]
i=o+1
if(!(i<k))return A.a(l,i)
i=l[i]
p=A.dx(j+p)
h=m+1
if(!(h<q))return A.a(r,h)
h=A.dx(i+r[h])
if(!(n>=0&&n<k))return A.a(l,n)
g=l[n]
f=m+2
if(!(f<q))return A.a(r,f)
f=A.dx(g+r[f])
e=n+1
if(!(e<k))return A.a(l,e)
e=l[e]
k=m+3
if(!(k<q))return A.a(r,k)
e=new Float32Array(A.a1(A.e([j,i,p,h,f,A.dx(e+r[k]),g,e],t.n)))
q=new A.e0(e,new Float32Array(129))
q.f6(l,o,n,r,m)
B.a.m(b,a,q)
return q}B.a.m(b,a,$.kR())
return c},
cM(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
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
l=3*q
r=3*n
k=r-6*q
j=1-r+l
for(r=3*j,p=2*k,i=a0,h=0,g=1,f=0;f<16;++f){e=(j*i+k)*i*i+l*i-a0
if(Math.abs(e)<1e-7)break
if(e>0)g=i
else h=i
d=r*i*i+p*i+l
c=Math.abs(d)>1e-7?i-e/d:-1
i=c>h&&c<g?c:(h+g)*0.5}b=1-i
r=3*b
return r*b*i*o+r*i*i*m+i*i*i}}
A.O.prototype={
gbj(){var s=this.a
s=s==null?null:s.length
return s==null?this.d.length:s},
p(b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this,b7=b6.a
if(b7!=null)return b7
if(b8===b6.w)return b6.d
b6.w=b8
s=b6.b
r=s.a
q=s.e
p=s.c
b7=b6.d
o=b7.length
if(b8<B.h.ga4(r)){B.e.A(b7,0,o,q)
return b7}if(b8>=B.h.gak(r)){B.e.X(b7,0,o,q,(r.length-1)*p)
return b7}n=b6.r
m=r.length
l=m-1
k=!0
if(n<l){if(!(n<m))return A.a(r,n)
if(!(b8<r[n])){k=n+1
if(!(k<m))return A.a(r,k)
k=b8>=r[k]}}if(k){for(j=0;j+1<l;){i=B.b.J(j+l,1)
if(!(i<m))return A.a(r,i)
if(r[i]<=b8)j=i
else l=i}b6.r=j
n=j}h=n*p
k=s.d
g=k.length
if(!(n>=0&&n<g))return A.a(k,n)
f=k[n]
if((f&1)!==0){B.e.X(b7,0,o,q,h)
return b7}e=m+n
if(!(e<g))return A.a(k,e)
d=k[e]
e=n+1
if(!(e<m))return A.a(r,e)
e=r[e]
if(!(n<m))return A.a(r,n)
c=r[n]
b=e-c
a=b<=0?0:B.c.E((b8-c)/b,0,1)
if(a<=0){B.e.X(b7,0,o,q,h)
return b7}if(a>=1){B.e.X(b7,0,o,q,d)
return b7}m=2*m+n
if(!(m<g))return A.a(k,m)
a0=k[m]
a1=B.b.J(f,4)
m=(f&8)===0
a2=!m
a3=s.hr(n)
if(m)n=a3==null&&a1>1
else n=!0
a4=n?a:s.cM(a0,a)
if(a3!=null)a3.eW(isNaN(a4)?0:B.c.E(a4,0,1),b7)
else if(b6.f){a5=isNaN(a4)?0:B.c.E(a4,0,1)
a6=$.mL()
a7=$.kT()
for(n=b7.$flags|0,m=q.length,a8=0;a8<o;++a8){k=h+a8
if(!(k>=0&&k<m))return A.a(q,k)
k=B.b.E(B.c.N(q[k]*255),0,255)
if(!(k>=0&&k<256))return A.a(a6,k)
a9=a6[k]
k=d+a8
if(!(k>=0&&k<m))return A.a(q,k)
k=B.b.E(B.c.N(q[k]*255),0,255)
if(!(k>=0&&k<256))return A.a(a6,k)
b0=a9+(a6[k]-a9)*a5
if(b0<=0){n&2&&A.c(b7)
b7[a8]=0}else if(b0>=1){n&2&&A.c(b7)
b7[a8]=1}else if(b0<=0.0031308){n&2&&A.c(b7)
b7[a8]=b0*12.92}else{b1=b0*4096
b2=B.c.aE(b1)
if(b2>=4096){n&2&&A.c(b7)
b7[a8]=1}else{if(!(b2>=0))return A.a(a7,b2)
b3=a7[b2]
k=a7[b2+1]
n&2&&A.c(b7)
b7[a8]=b3+(k-b3)*(b1-b2)}}}}else if(s.x)if(a1<=1||a2){if(m){if(a4===0){B.e.X(b7,0,o,q,h)
return b7}if(a4===1){B.e.X(b7,0,o,q,d)
return b7}}n=!1
if(h>=0)if(d>=0){n=q.length
n=h+o<=n&&d+o<=n}if(n)A.oh(q,b7,h,d,o,a4)
else for(n=q.length,m=b7.$flags|0,a8=0;a8<o;++a8){k=h+a8
if(!(k>=0&&k<n))return A.a(q,k)
b4=q[k]
k=d+a8
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
m&2&&A.c(b7)
b7[a8]=b4+(k-b4)*a4}}else for(n=q.length,m=b7.$flags|0,a8=0;a8<o;++a8){b5=s.cM(a0+4*B.b.a1(a8,a1),a)
k=h+a8
if(!(k>=0&&k<n))return A.a(q,k)
b4=q[k]
k=d+a8
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
m&2&&A.c(b7)
b7[a8]=b4+(k-b4)*b5}else if(a1<=1||a2){n=!1
if(h>=0)if(d>=0){n=q.length
n=h+o<=n&&d+o<=n}if(n)A.og(q,b7,h,d,o,a4)
else for(n=q.length,m=b7.$flags|0,a8=0;a8<o;++a8){k=h+a8
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=d+a8
if(!(g>=0&&g<n))return A.a(q,g)
g=A.cz(k,q[g],a4)
m&2&&A.c(b7)
b7[a8]=g}}else for(n=q.length,m=b7.$flags|0,a8=0;a8<o;++a8){b5=s.cM(a0+4*B.b.a1(a8,a1),a)
k=h+a8
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=d+a8
if(!(g>=0&&g<n))return A.a(q,g)
g=A.cz(k,q[g],b5)
m&2&&A.c(b7)
b7[a8]=g}return b7}}
A.e0.prototype={
f6(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.length
if(0>=g)return A.a(h,0)
s=h[0]
if(1>=g)return A.a(h,1)
r=h[1]
for(h=i.b,g=h.length,q=g-1,p=1;p<g;++p,r=n,s=o){e=p/q
o=i.bt(e,0)
n=i.bt(e,1)
m=o-s
l=n-r
k=Math.sqrt(m*m+l*l)
j=h[p-1]
j=A.dx(j+(isFinite(k)?k:0))
h.$flags&2&&A.c(h)
h[p]=j}},
bt(a,b){var s,r,q,p,o,n=1-a,m=this.a,l=m.length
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
return A.dx(n*n*n*s+r*n*a*q+r*a*a*p+a*a*a*m[o])},
eW(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(a<=0){s=h.a
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
b.$flags&2&&A.c(b)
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
b.$flags&2&&A.c(b)
p=b.length
if(0>=p)return A.a(b,0)
b[0]=q
if(7>=r)return A.a(s,7)
s=s[7]
if(1>=p)return A.a(b,1)
b[1]=s
return}s=h.b
o=B.e.gak(s)*a
r=s.length
n=r-1
for(m=n,l=0;l+1<m;){k=B.b.J(l+m,1)
if(!(k<r))return A.a(s,k)
if(s[k]<=o)l=k
else m=k}if(!(m>=0&&m<r))return A.a(s,m)
q=s[m]
if(!(l>=0&&l<r))return A.a(s,l)
s=s[l]
j=q-s
i=(l+(j===0?0:(o-s)/j))/n
s=h.bt(i,0)
b.$flags&2&&A.c(b)
r=b.length
if(0>=r)return A.a(b,0)
b[0]=s
s=h.bt(i,1)
b.$flags&2&&A.c(b)
if(1>=r)return A.a(b,1)
b[1]=s}}
A.dD.prototype={
ew(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=J.G(i),g=A.j(A.Q(h.h(i,0)))
A:{if(0===g){s=h.h(i,1)==null?null:A.E(h.h(i,1))
r=A.j(A.Q(h.h(i,2)))
r=new A.dZ([0,A.aS(h.h(i,3)),s,0,r])
i=r
break A}if(1===g||7===g){s=A.E(h.h(i,1))
r=t.hD.a(h.h(i,2))
q=A.aS(h.h(i,3))
s=new A.cd([1,r,s,new A.bZ(q,A.j(A.Q(h.h(i,0)))===7?B.n:B.S)])
i=s
break A}if(2===g){s=A.j(A.Q(h.h(i,1)))
r=A.E(h.h(i,2))
q=A.E(h.h(i,3))
p=A.Q(h.h(i,4))
o=A.j(A.Q(h.h(i,5)))
n=A.j(A.Q(h.h(i,6)))
m=A.j(A.Q(h.h(i,7)))
l=A.j(A.Q(h.h(i,8)))
n=new A.dR([2,q,r,p,o,m,A.aS(h.h(i,9)),s,l,n])
i=n
break A}if(5===g){s=A.j(A.Q(h.h(i,1)))
r=A.E(h.h(i,2))
q=A.E(h.h(i,3))
p=A.j(A.Q(h.h(i,4)))
o=A.j(A.Q(h.h(i,5)))
n=A.Q(h.h(i,6))
m=A.Q(h.h(i,7))
l=A.j(A.Q(h.h(i,8)))
k=A.j(A.Q(h.h(i,9)))
j=A.j(A.Q(h.h(i,10)))
l=new A.dS([5,q,r,m,k,A.aS(h.h(i,11)),s,n,o,p,j,l])
i=l
break A}if(4===g){i=B.as
break A}i=A.C(B.V)}return i}}
A.jM.prototype={
$3(a,b,c){var s=$.a7,r=$.cW
return new A.b6(this.a.gcN()-a,s-b.a-c,r-b.b)},
$S:82}
A.jL.prototype={
$1(a){var s,r=this.b
if(r.gq().length<a){s=Math.max(65536,r.gq().length)
while(s<a)s*=2
this.a.b=0
r.aq(s,0)}},
$S:18}
A.jO.prototype={
$1(a){return A.h6(this.a.gq(),0,a)},
$S:84}
A.jK.prototype={
$1(a){return new Uint32Array(a)},
$S:85}
A.jN.prototype={
$2(a,b){return A.h6(a,0,b)},
$S:86}
A.jP.prototype={
$1(a){var s,r=this,q=r.b,p=q.gq().length>262144||r.a.a.length>262144
if(!p){r.a.b=0
return}if(a<=65536){s=r.a
if(++s.b>=16){s.b=0
if(q.gq().length>262144)q.aq(65536,0)
if(s.a.length>262144)s.a=new Uint32Array(65536)}}else r.a.b=0},
$S:18}
A.jY.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n=this.a,m=n.C(0,a)
if(m==null)return
n.m(0,a,m)
n=this.b
s=n.h(0,a)
r=(s==null?0:s)+1
n.m(0,a,r)
n=this.c
q=n.h(0,a)
if(q==null){q=A.M(t.N,t.oQ)
n.m(0,a,q)}p=d?1:c
o=q.h(0,b)
q.m(0,b,new A.dU(r,o==null?p:Math.max(o.b,p)))
if(q.gn(q)>1)q.aP(0,new A.jZ(b,r))},
$S:19}
A.jZ.prototype={
$2(a,b){A.E(a)
t.oQ.a(b)
return a!==this.a&&this.b-b.a>32},
$S:88}
A.jR.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n,m=this,l=m.a
if(!l.aJ(a))return
s=m.b
r=s.h(0,a)
if(r!=null&&r.gaN(r))for(q=r.gez(),q=q.gH(q),p=m.c;q.u();){o=q.gD()
if(!p.eD(o.a,o.b.b))return}else{q=d?1:c
if(!m.c.eD(b,q))return}s.C(0,a)
m.d.C(0,a)
n=l.C(0,a)
if(n==null)return
m.e.d3(n)},
$S:19}
A.jQ.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.C(0,a)
if(j!=null)l.b.d3(j)
s=l.c
s.C(0,a)
r=l.d
r.C(0,a)
l.e.C(0,a)
for(q=l.b,p=A.p(k).i("a9<1>");k.a>=24;){o=new A.a9(k,p).gH(0)
if(!o.u())A.C(A.aW())
n=o.gD()
m=k.C(0,n)
m.toString
s.C(0,n)
r.C(0,n)
q.d3(m)}k.m(0,a,b)},
$S:89}
A.jX.prototype={
$2(a,b){var s=this.a.h(0,b),r=s==null?new A.dV(3,b,a):new A.cc(1,s,a)
this.b.ac(r)},
$S:90}
A.jS.prototype={
$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(o3,o4,o5,o6,o7,o8,o9,p0,p1,p2,p3,p4,p5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1=this,o2=null
try{m0={}
m1=o3>=0
if(m1&&0!==o4){o1.a.ac(new A.cK(5,p0,o1.b.at))
return}s=A.aY(p2,o2,!1,t.bT)
r=!0
q=0
m2=o1.b
for(;;){m3=q
if(typeof m3!=="number")return m3.Z()
if(!(m3<p2))break
m3=q
if(typeof m3!=="number")return A.r(m3)
p=A.mD(p3+m3,p4,o7)
o=m2.io(o6,p)
if(o==null){r=!1
break}J.aB(s,q,o)
m3=q
if(typeof m3!=="number")return m3.M()
q=m3+1}if(r){n=new Uint8Array(p2)
m=A.e([],t.p9)
l=!1
k=p5
j=o8
i=-1
h=-1
g=0
for(;;){m3=g
if(typeof m3!=="number")return m3.Z()
if(!(m3<p2))break
m3=J.v(s,g)
m3.toString
f=m3
e=-1
d=0
for(;;){m3=d
m4=J.am(m)
if(typeof m3!=="number")return m3.Z()
if(!(m3<m4))break
c=J.v(m,d)
m3=!0
if(c.a.c!==f.a.c)if(!(c.a.c.a===B.f&&f.a.c.a===B.f))m3=(f.a.d!==0||f.a.e!==0)&&c.a.d===f.a.d&&c.a.e===f.a.e&&c.im(f)
if(m3){e=d
break}m3=d
if(typeof m3!=="number")return m3.M()
d=m3+1}m3=e
if(typeof m3!=="number")return m3.aw()
if(m3>=0)J.aB(n,g,e)
else{b=J.am(m)
J.l_(m,f)
J.aB(n,g,b)
if(f.a.c.a!==B.f){l=!0
m3=f.a
m4=k
if(typeof m4!=="number")return A.r(m4)
if(m3.c.d<m4)k=f.a.c.d
m3=f.a
m4=j
if(typeof m4!=="number")return A.r(m4)
if(m3.c.e<m4)j=f.a.c.e
m3=f.a
m4=i
if(typeof m4!=="number")return A.r(m4)
if(m3.c.f>m4)i=f.a.c.f
m3=f.a
m4=h
if(typeof m4!=="number")return A.r(m4)
if(m3.c.r>m4)h=f.a.c.r}}m3=g
if(typeof m3!=="number")return m3.M()
g=m3+1}if(!l){o1.a.ac(new A.bO([4,p2,0,0,0,0,-1,o6,0,0,0,0,new Uint8Array(0),0,p0,null,p2,0,p3,0,0,0,0,m2.at]))
return}a=null
a0=null
a1=null
a2=null
a3=A.mq(p5,o8,k,j,i,h)
a=a3.a[2]
a0=a3.a[3]
a1=a3.a[1]
a2=a3.a[0]
a4=J.am(m)
m3=a4
if(typeof m3!=="number")return m3.c2()
a5=m3>1?1:0
m4=a4
m5=a2
if(typeof m4!=="number")return m4.P()
if(typeof m5!=="number")return A.r(m5)
m6=a4
if(typeof m6!=="number")return m6.aS()
m7=a5
if(typeof m7!=="number")return A.r(m7)
a6=m4*m5+(m6-1)*m7
m7=a1
m6=a6
if(typeof m7!=="number")return m7.P()
if(typeof m6!=="number")return A.r(m6)
a7=m7*m6
m6=a7
if(typeof m6!=="number")return m6.az()
a8=m6<<2>>>0
a9=!0
b0=null
b1=o1.c.$1(a7)
b2=0
for(;;){m3=b2
m4=a4
if(typeof m3!=="number")return m3.Z()
if(typeof m4!=="number")return A.r(m4)
if(!(m3<m4))break
b3=J.v(m,b2)
m3=b2
m4=a2
m5=a5
if(typeof m4!=="number")return m4.M()
if(typeof m5!=="number")return A.r(m5)
if(typeof m3!=="number")return m3.P()
m6=a1
if(typeof m6!=="number")return A.r(m6)
b4=m3*(m4+m5)*m6
m8=!0
if(b3.a.c.a!==B.f){m3=b3.a.c
m3=m3.a===B.f?0:m3.f-m3.d+1
m4=a1
if(typeof m4!=="number")return A.r(m4)
if(!(m3<m4)){m3=b3.a.c
m3=m3.a===B.f?0:m3.r-m3.e+1
m4=a2
if(typeof m4!=="number")return A.r(m4)
m4=m3<m4
m8=m4}}b5=m8
m3=a1
if(b3.a.c.a===B.f)m4=0
else{m4=b3.a
m5=a
if(typeof m5!=="number")return A.r(m5)
m5=m4.c.d-m5
m4=m5}if(b3.a.c.a===B.f)m5=0
else{m5=b3.a
m6=a0
if(typeof m6!=="number")return A.r(m6)
m6=m5.c.e-m6
m5=m6}b6=m2.hN(b3,b1,b4,m3,m4,m5,!0)
if(!b6){a9=!1
break}m3=b2
if(typeof m3!=="number")return m3.M()
b2=m3+1}b0=b1
if(a9){k9=b0
k9.toString
b7=o1.d.$2(k9,a7)
b8=m2.w
b9=2654435769
c0=2246822507
if(b8){c1=0
for(;;){k9=c1
l0=a4
if(typeof k9!=="number")return k9.Z()
if(typeof l0!=="number")return A.r(l0)
if(!(k9<l0))break
c2=J.v(m,c1).a.d
c3=J.v(m,c1).a.e
if(J.k(c2,0)&&J.k(c3,0)){b8=!1
break}c4=A.fm(b9,c0,c2,c3)
c5=null
c6=null
c5=c4.a
c6=c4.b
b9=c5
c0=c6
k9=c1
if(typeof k9!=="number")return k9.M()
c1=k9+1}}c7=null
c8=null
if(!b8){c7=0
c8=0}else{c5=b9
c6=c0
k9=a
if(typeof k9!=="number")return k9.aF()
l0=a0
if(typeof l0!=="number")return l0.aF()
l4=a1
if(typeof l4!=="number")return l4.aF()
l5=a2
if(typeof l5!=="number")return l5.aF()
c9=A.fm(c5,c6,(k9&65535|(l0&65535)<<16)>>>0,(l4&65535|(l5&65535)<<16)>>>0)
d0=null
d1=null
d0=c9.a
d1=c9.b
b9=d0
c0=d1
d2=A.l4(b9,c0,a4)
d3=null
d4=null
d3=d2.a
d4=d2.b
c7=d3
c8=d4}c5=m2.at
c6=a2
d0=a1
d1=a
d3=a0
d4=c7
k9=c8
l0=J.k(a4,p2)?o2:n
o1.a.ac(new A.bO([4,p2,c6,d0,d1,d3,-1,o6,d4,k9,0,0,b7,0,p0,l0,p2,a6,p3,a1,a8,a4,0,c5]))
o1.e.$1(a7)
o1.f.$4$poster(o5,o6,p4,o9)
return}}d5=p2>1?1:0
c5=d5
if(typeof c5!=="number")return A.r(c5)
d6=p2*o8+(p2-1)*c5
c5=d6
if(typeof c5!=="number")return A.r(c5)
d7=p5*c5
d8=p5*o8
o1.r.$1(d7)
c5=o1.w
d9=new A.jW(c5)
e0=0
m0.a=0
m0.b=-1
e1=0
e2=0
e3=0
e4=new Uint8Array(p2)
c6=t.S
e5=A.aY(p2,0,!1,c6)
e6=A.aY(p2,0,!1,c6)
e7=A.aY(p2,0,!1,c6)
e8=A.aY(p2,!1,!1,t.y)
e9=A.aY(p2,0,!1,c6)
f0=A.aY(p2,0,!1,c6)
f1=A.aY(p2,0,!1,c6)
f2=A.aY(p2,0,!1,c6)
m0.c=0
m0.d=-1
m0.e=!1
m0.f=p5
m0.r=o8
m0.w=m0.x=-1
f3=new A.jU(m0,e8,e6,e7,e9,f0,f1,f2,e5,d9,d8)
f4=new A.jT(m0,f3,e5,e6,e7,e8,e9,f0,f1,f2)
f5=null
f6=null
f7=null
o1.x.$4$poster(o5,o6,p4,o9);++m2.ay
try{f8=0
d0=o1.Q
d1=o1.as
d3=o1.at
d4=o1.ax
m3=!o9
m4=o1.y
m5=0!==o4
m6=p4>1
m7=t.a
for(;;){m9=f8
if(typeof m9!=="number")return m9.Z()
if(!(m9<p2))break
A:{if(m1&&m5){o1.a.ac(new A.cK(5,p0,m2.at))
o1.e.$1(d7)
return}m9=f8
if(typeof m9!=="number")return A.r(m9)
f9=A.mD(p3+m9,p4,o7)
m9=f6
g0=m9==null?o2:J.v(m9,f9)
if(g0!=null){J.aB(e4,f8,g0);++m0.a
break A}m9=m0.c
n0=d5
if(typeof n0!=="number")return A.r(n0)
g1=m9*(o8+n0)
n0=g1
if(typeof n0!=="number")return n0.P()
g2=n0*p5
g3=m2.d6(g2,d9.$0(),o6,f9,o8,o9,p4,p5)
if(g3){++m0.a
m9=m2.ch
n0=m2.CW
n1=m2.cy
n2=m2.db
n3=m2.dx
g4=f4.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(m9,n0,g2,n1,m2.dy,m2.fr,n2,n3)
J.aB(e4,f8,g4)
n3=f6
if(n3==null){n4=A.M(c6,c6)
f6=n4
m9=n4}else m9=n3
J.aB(m9,f9,g4)
break A}if(f5==null)f5=m4.C(0,o5)
if(f5==null){o1.z.$2(p0,o5)
return}m4.m(0,o5,f5)
n5=!1
if(m3)if(m6){m9=f5.a.d
m9===$&&A.Z()
if(Math.abs(p1-m9)<1e-9){m9=f9
if(typeof m9!=="number")return m9.aw()
if(m9>=0){m9=f9
if(typeof m9!=="number")return m9.Z()
m9=m9<p4}else m9=n5}else m9=n5
n5=m9}g5=n5
if(g5){m9=f5
n0=A.j(f9)
n6=m9.a.en(n0,p4)}else n6=f9
g6=n6
if(!J.k(g6,f9)){g7=new A.jV(m0,m2,o6,p5,o8,p4,o9,g6,f9,d9,d0)
m9=f7
n7=m9==null?o2:J.v(m9,g6)
if(n7==null){m9=f6
n7=m9==null?o2:J.v(m9,g6)}g8=n7
if(g8!=null){g9=J.v(e5,g8)
m9=J.v(e8,g8)
n0=J.v(e9,g8)
n1=J.v(f0,g8)
g7.$2(g9,new A.bw([m9,J.v(f1,g8),J.v(f2,g8),n0,n1]))
J.aB(e4,f8,g8)
n1=f6
if(n1==null){n4=A.M(c6,c6)
f6=n4
m9=n4}else m9=n1
J.aB(m9,f9,g8)
break A}if(m2.d6(g2,d9.$0(),o6,g6,o8,o9,p4,p5)){h0=m2.ch
h1=m2.CW
m9=m2.cy
n0=m2.db
n1=m2.dx
h2=new A.bw([m9,m2.dy,m2.fr,n0,n1])
g7.$2(g2,h2)
n1=h2.a[0]
n0=h2.a[3]
m9=h2.a[4]
h3=f4.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(h0,h1,g2,n1,h2.a[1],h2.a[2],n0,m9)
J.aB(e4,f8,h3)
m9=f6
if(m9==null){n4=A.M(c6,c6)
f6=n4
m9=n4}J.aB(m9,f9,h3)
m9=f7
if(m9==null){n8=A.M(c6,c6)
f7=n8
m9=n8}J.aB(m9,g6,h3)
break A}}m9=g6
if(typeof m9!=="number")return A.r(m9)
h4=p1+m9
h5=c5.f_(0,g2,d8)
h6=d1.gcN()
h7=new A.cI($.a7,$.cW)
h8=0
A.ml(f5.a,h4,h5,p5,o8,d3,o2)
h9=d4.$3(h6,h7,h8)
m9=e1
n0=h9.a
if(typeof m9!=="number")return m9.M()
e1=m9+n0
n0=e2
m9=h9.b
if(typeof n0!=="number")return n0.M()
e2=n0+m9
m9=e3
n0=h9.c
if(typeof m9!=="number")return m9.M()
e3=m9+n0
n0=e0
if(typeof n0!=="number")return n0.M()
e0=n0+1
n0=h5
m9=n0.c
if(m9!=null){n1=m7.a(A.B($.l.memory).buffer)
n9=n0.b
m9=new Uint32Array(n1,m9,n9)}else{m9=n0.d
m9.toString}i0=A.mw(m9,p5,o8,0)
i1=m2.c4(i0,o6,g6,o8,o9,d0,g2,d9.$0(),p4,p5)
if(i1.a[2]>m0.b)m0.b=i1.a[2]
if(!J.k(g6,f9)){i2=m2.bG(o6,g6,o8,o9,f9,p4,p5)
if(i2.a[1]>m0.b)m0.b=i2.a[1]}m9=i1.a[3]
n0=i1.a[4]
n1=i0.a[0]
n2=i0.a[3]
n3=i0.a[4]
i3=f4.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(m9,n0,g2,n1,i0.a[1],i0.a[2],n2,n3)
J.aB(e4,f8,i3)
n3=f6
if(n3==null){n4=A.M(c6,c6)
f6=n4
m9=n4}else m9=n3
J.aB(m9,f9,i3)
if(g5){m9=f7
if(m9==null){n8=A.M(c6,c6)
f7=n8
m9=n8}J.aB(m9,g6,i3)}}m9=f8
if(typeof m9!=="number")return m9.M()
f8=m9+1}}finally{m2.hT()}if(!m0.e){c5=new Uint8Array(0)
c6=e0
d0=m0.a
d1=m0.b
m2=m2.at
d3=e1
d4=e2
o1.a.ac(new A.bO([4,d0,0,0,0,0,d1,o6,0,0,e3,d4,c5,d3,p0,null,p2,0,p3,0,0,0,c6,m2]))
o1.e.$1(d7)
o1.f.$4$poster(o5,o6,p4,o9)
return}i4=null
i5=null
i6=null
i7=null
i8=A.mq(p5,o8,m0.f,m0.r,m0.x,m0.w)
i4=i8.a[2]
i5=i8.a[3]
i6=i8.a[1]
i7=i8.a[0]
c5=m0.c
i9=c5>1?1:0
c6=i7
if(typeof c6!=="number")return A.r(c6)
d0=i9
if(typeof d0!=="number")return A.r(d0)
j0=c5*c6+(c5-1)*d0
d0=i6
c6=j0
if(typeof d0!=="number")return d0.P()
if(typeof c6!=="number")return A.r(c6)
j1=d0*c6
c6=j1
if(typeof c6!=="number")return c6.az()
j2=c6<<2>>>0
j3=c5===p2?o2:e4
j4=J.k(i4,0)&&J.k(i5,0)&&J.k(i6,p5)&&J.k(i7,o8)&&m0.c===p2
j5=d9.$0()
j6=null
if(j4){c5=i9
if(typeof c5!=="number")return c5.c2()
if(c5>0){j7=1
for(;;){c5=j7
c6=m0.c
if(typeof c5!=="number")return c5.Z()
if(!(c5<c6))break
c5=j7
c6=i9
if(typeof c6!=="number")return A.r(c6)
if(typeof c5!=="number")return c5.P()
j8=(c5*(o8+c6)-1)*p5
A.eH(j5,j8,p5)
c5=j7
if(typeof c5!=="number")return c5.M()
j7=c5+1}}j6=new Uint8Array(A.a1(o1.ay.$1(j1)))}else{j9=o1.c.$1(j1)
k0=0
for(;;){c5=k0
c6=m0.c
if(typeof c5!=="number")return c5.Z()
if(!(c5<c6))break
c5=k0
c6=i7
d0=i9
if(typeof c6!=="number")return c6.M()
if(typeof d0!=="number")return A.r(d0)
if(typeof c5!=="number")return c5.P()
d1=i6
if(typeof d1!=="number")return A.r(d1)
k1=c5*(c6+d0)*d1
A.kJ(j5,J.v(e5,k0),p5,j9,k1,i6,i4,i5,i6,i7)
c5=k0
if(typeof c5!=="number")return c5.M()
k0=c5+1}j6=o1.d.$2(j9,j1)}k2=m2.w
k3=2654435769
k4=2246822507
if(k2){k5=0
for(;;){c5=k5
c6=m0.c
if(typeof c5!=="number")return c5.Z()
if(!(c5<c6))break
k6=J.v(e6,k5)
k7=J.v(e7,k5)
if(J.k(k6,0)&&J.k(k7,0)){k2=!1
break}k8=A.fm(k3,k4,k6,k7)
k9=null
l0=null
k9=k8.a
l0=k8.b
k3=k9
k4=l0
c5=k5
if(typeof c5!=="number")return c5.M()
k5=c5+1}}l1=null
l2=null
if(!k2){l1=0
l2=0}else{c5=k3
c6=k4
d0=i4
if(typeof d0!=="number")return d0.aF()
d1=i5
if(typeof d1!=="number")return d1.aF()
d3=i6
if(typeof d3!=="number")return d3.aF()
d4=i7
if(typeof d4!=="number")return d4.aF()
l3=A.fm(c5,c6,(d0&65535|(d1&65535)<<16)>>>0,(d3&65535|(d4&65535)<<16)>>>0)
l4=null
l5=null
l4=l3.a
l5=l3.b
k3=l4
k4=l5
l6=A.l4(k3,k4,m0.c)
l7=null
l8=null
l7=l6.a
l8=l6.b
l1=l7
l2=l8}c5=e0
c6=m0.a
d0=m0.b
m2=m2.at
d1=e1
d3=e2
d4=e3
k9=m0.c
o1.a.ac(new A.bO([4,c6,i7,i6,i4,i5,d0,o6,l1,l2,d4,d3,j6,d1,p0,j3,p2,j0,p3,i6,j2,k9,c5,m2]))
o1.e.$1(d7)
o1.f.$4$poster(o5,o6,p4,o9)}catch(o0){l9=A.av(o0)
o1.a.ac(new A.cc(1,J.bX(l9),p0))}},
$S:91}
A.jW.prototype={
$0(){return this.a.gq()},
$S:92}
A.jU.prototype={
$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(a1)return c.a.d
if(a===0&&b===0)return-1
s=0
p=c.a
o=c.z
n=c.x
m=c.y
l=c.b
k=c.c
j=c.d
i=c.e
h=c.f
g=c.r
f=c.w
for(;;){e=s
d=p.c
if(typeof e!=="number")return e.Z()
if(!(e<d))break
A:{if(B.a.h(l,s)||B.a.h(k,s)!==a||B.a.h(j,s)!==b||B.a.h(i,s)!==a4||B.a.h(h,s)!==a5||B.a.h(g,s)!==a2||B.a.h(f,s)!==a3)break A
r=B.a.h(n,s)
q=m.$0()
if(A.mB(q,r,q,a0,o))return s}e=s
if(typeof e!=="number")return e.M()
s=e+1}return-1},
$S:20}
A.jT.prototype={
$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h){var s,r=this,q=r.b.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h),p=q
if(typeof p!=="number")return p.aw()
if(p>=0)return q
p=r.a
s=p.c++
B.a.m(r.c,s,c)
B.a.m(r.d,s,a)
B.a.m(r.e,s,b)
B.a.m(r.f,s,d)
B.a.m(r.r,s,g)
B.a.m(r.w,s,h)
B.a.m(r.x,s,e)
B.a.m(r.y,s,f)
if(d){if(p.d<0)p.d=s}else{p.e=!0
if(g<p.f)p.f=g
if(h<p.r)p.r=h
if(e>p.x)p.x=e
if(f>p.w)p.w=f}return s},
$S:20}
A.jV.prototype={
$2(a,b){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=r.f,l=r.r,k=r.x,j=q.bG(p,r.w,n,l,k,m,o)
if(j.a[0]){q=r.a
if(j.a[1]>q.b)q.b=j.a[1];++q.a}else{s=q.c4(b,p,k,n,l,r.z,a,r.y.$0(),m,o)
q=r.a
if(s.a[2]>q.b)q.b=s.a[2];++q.a}},
$S:94}
A.jI.prototype={
$1(i3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1=this,i2=null
A:{if(i3==null){b1=i1.b
b1.cI()
b1.eq()
i1.c.k(0)
i1.d.k(0)
i1.e.k(0)
i1.f.aa()
i1.r.aa()
b1=i1.a
b1.a=new Uint32Array(0)
b2=b1.e
if(b2!=null)b2.aa()
b1.e=null
i1.w.a.cH()
A.B(v.G.self).close()
return}b3=t.fA.b(i3)
b4=i2
b5=i2
b6=i2
b7=i2
b1=!1
if(b3){b2=i3.a
b8=b2[0]
if(0===b8){b9=b2[2]
if(t.jv.b(b9)){A.iP(b9)
c0=b2[3]
if(A.m(c0)){A.j(c0)
c1=b2[4]
if(A.m(c1)){A.j(c1)
c2=b2[1]
b1=A.bc(c2)
if(b1){A.aS(c2)
b7=c2}b6=c1}b5=c0}b4=b9}}}else b8=i2
if(b1){b1=i1.b
b1.b=A.j(b6)
b1.fX(0)
b1.sil(b5)
b1.shI(b7)
b1.eY(b4)
break A}c3=t.gx.b(i3)
c4=i2
c5=i2
c6=!1
if(c3){if(b3)b1=b8
else{b8=A.S()
b1=b8
b3=!0}c4=1===b1
b1=c4
if(b1){c5=A.S()
c6=!0}}s=null
r=null
q=null
b1=!1
if(t.G.b(i3)){c7=!0
if(c3)b2=c4
else{if(b3)b2=b8
else{b8=i3.a[0]
b2=b8
b3=!0}c4=1===b2
b2=c4}if(b2){if(c6)b2=c5
else{c5=i3.a[2]
b2=c5
c6=c7}if(typeof b2=="string"){if(c6)b2=c5
else{c5=i3.a[2]
b2=c5
c6=c7}s=A.E(b2)
b2=i3.a
c8=b2[1]
c9=t.p
if(c9.b(c8)){r=c9.a(c8)
d0=b2[3]
b1=d0 instanceof A.bZ
if(b1)q=t.V.a(d0)}}}}if(b1){try{p=null
if(J.am(r)>=2&&J.v(r,0)===31&&J.v(r,1)===139)throw A.i(B.U)
p=r
b1=s
b2=p
c9=q
d1=A.pO(b2)
d2=new Float32Array(256)
d3=new Float64Array(64)
d4=b2.length
d5=new A.is(b2,d4,!d1,d2,d3)
if(d4>=3&&b2[0]===239&&b2[1]===187&&b2[2]===191)d5.d=3
d5.T()
d6=d5.cp(i2)
d5.T()
b2=d5.d
if(b2!==d4)A.C(A.K("Unexpected trailing character at "+b2,i2,i2))
if(!t.P.b(d6))A.C(B.W)
b2=$.kX()
b2.$ti.i("1?").a(d1)
b2.a.set(d6,d1)
i1.x.$2(b1,A.nU(d6,c9,!1))}catch(d7){o=A.av(d7)
b1=i1.y
if(b1.a>=24)b1.C(0,new A.a9(b1,A.p(b1).i("a9<1>")).ga4(0))
b1.m(0,s,J.bX(o))}break A}d8={}
d8.a=d8.b=d8.c=null
n=null
m=null
l=null
k=null
d8.d=d8.e=null
d9=i2
e0=i2
e1=!1
e2=i2
e3=!1
e4=i2
e5=!1
e6=i2
e7=!1
e8=i2
e9=!1
b1=!1
b2=i2
c9=i2
d2=i2
d3=i2
if(t.kE.b(i3)){c7=!0
if(b3)d4=b8
else{b8=i3.a[0]
d4=b8
b3=!0}f0=2===d4
if(f0){d4=i3.a
d9=d4[7]
e1=A.m(d9)
if(e1){A.j(d9)
d8.c=d9
e0=d4[2]
if(typeof e0=="string"){A.E(e0)
d8.b=e0
if(c6)b2=c5
else{c5=d4[1]
b2=c5
c6=c7}if(typeof b2=="string"){if(c6)b2=c5
else{c5=d4[1]
b2=c5
c6=c7}A.E(b2)
d8.a=b2
f1=d4[3]
if(typeof f1=="number"){n=A.Q(f1)
f2=d4[4]
e3=A.m(f2)
if(e3){m=A.j(f2)
e2=d4[9]
e5=A.m(e2)
if(e5){A.j(e2)
l=e2
e4=d4[5]
e7=A.m(e4)
if(e7){A.j(e4)
k=e4
e6=d4[8]
e9=A.m(e6)
if(e9){A.j(e6)
d8.e=e6
e8=d4[6]
b1=A.bc(e8)
if(b1){A.aS(e8)
d8.d=e8
c9=e8}else c9=d3
d2=c9
c9=e6}else{c9=d2
d2=d3}}else{c9=d2
d2=d3}}else{c9=d2
d2=d3}}else{c9=d2
d2=d3}}else{c9=d2
d2=d3}}else{b2=c9
c9=d2
d2=d3}d3=d2
d2=c9
c9=b2
b2=e0}}}}else f0=!1
if(b1){try{i1.z.$4$poster(c9,b2,d2,d3)
b1=l
d4=k
if(typeof b1!=="number")return b1.P()
if(typeof d4!=="number")return A.r(d4)
j=b1*d4
d4=j
if(typeof d4!=="number")return d4.az()
i=d4<<2>>>0
h=null
i1.Q.$1(j)
d4=i1.as
h=d4.$1(j)
b1=i1.b
f3=l
f4=k
f5=m
g=b1.eR(h,b2,f5,f4,d3,d2,f3)
f=new A.jJ(d8,i1.w,b1,i,i1.at,j,i1.ax)
if(g){f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(h,-1,b1.ch,b1.CW,0,0,0,!1)
return}b2=i1.c
e=b2.C(0,c9)
if(e==null){i1.ay.$2(d8.c,d8.a)
return}b2.m(0,d8.a,e)
f6=!1
if(!d8.d)if(d8.e>1){b2=e.a
if(b2.gB()||b2.ch!=null){b2=n
c9=m
if(typeof b2!=="number")return b2.aS()
if(typeof c9!=="number")return A.r(c9)
d2=e.a.d
d2===$&&A.Z()
if(Math.abs(b2-c9-d2)<1e-9){b2=m
if(typeof b2!=="number")return b2.aw()
if(b2>=0){b2=m
c9=d8.e
if(typeof b2!=="number")return b2.Z()
c9=b2<c9
b2=c9}else b2=f6}else b2=f6}else b2=f6
f6=b2}d=f6
if(d){b2=m
c9=d8.e
A.j(b2)
f7=e.a.en(b2,c9)}else f7=m
c=f7
if(!J.k(c,m)){b2=d8.b
c9=l
d2=k
d3=d8.e
f3=d8.d
c9=b1.eR(h,b2,c,d2,f3,d3,c9)
b2=c9}else b2=!1
if(b2){b2=d8.b
c9=l
d2=k
d3=d8.e
b=b1.bG(b2,c,d2,d8.d,m,d3,c9)
a=b.a[0]?b.a[2]:b1.ch
a0=b.a[0]?b.a[3]:b1.CW
b1=h
b2=b.a[1]>0?b.a[1]:-1
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a,a0,0,0,0,!1)
return}if(!J.k(c,m)){b2=e.a.d
b2===$&&A.Z()
c9=c
if(typeof c9!=="number")return A.r(c9)
f8=b2+c9}else f8=n
a1=f8
a2=i1.ch.gcN()
a3=new A.cI($.a7,$.cW)
a4=0
b2=i1.r
c9=l
d2=k
A.ml(e.a,a1,b2,c9,d2,i1.f,i2)
a5=i1.CW.$3(a2,a3,a4)
d2=d8.b
c9=l
d3=k
f3=d8.e
a6=b1.f1(d2,c,d3,d8.d,i1.cx,b2.gq(),f3,c9)
a7=a6.a[2]
if(!J.k(c,m)){b2=d8.b
c9=l
d2=k
d3=d8.e
a8=b1.bG(b2,c,d2,d8.d,m,d3,c9)
b1=a8.a[1]
b2=a7
if(typeof b2!=="number")return A.r(b2)
if(b1>b2)a7=a8.a[1]}a9=null
a9=d4.$1(j)
b1=a9
b2=a7
c9=a5.a
d2=a5.b
d3=a5.c
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a6.a[3],a6.a[4],d3,d2,c9,!0)}catch(d7){b0=A.av(d7)
i1.w.ac(new A.cc(1,J.bX(b0),d8.c))}break A}f9=i2
g0=!1
g1=i2
g2=!1
g3=i2
g4=!1
g5=i2
g6=!1
g7=i2
g8=i2
s=i2
g9=i2
h0=i2
h1=i2
h2=i2
l=i2
k=i2
h3=i2
h4=i2
b1=!1
if(t.om.b(i3)){c7=!0
h5=!0
h6=!0
h7=!0
h8=!0
h9=!0
i0=!0
if(b3)b2=b8
else{b8=i3.a[0]
b2=b8
b3=!0}if(5===b2){if(f0)b2=d9
else{d9=i3.a[6]
b2=d9
f0=h5}if(A.m(b2)){if(f0)b2=d9
else{d9=i3.a[6]
b2=d9
f0=h5}A.j(b2)
if(e1)c9=e0
else{e0=i3.a[2]
c9=e0
e1=h6}if(typeof c9=="string"){if(e1)c9=e0
else{e0=i3.a[2]
c9=e0
e1=h6}A.E(c9)
if(c6)d2=c5
else{c5=i3.a[1]
d2=c5
c6=c7}g0=typeof d2=="string"
if(g0){if(c6)d2=c5
else{c5=i3.a[1]
d2=c5
c6=c7}A.E(d2)
d3=i3.a
f9=d3[9]
g2=A.m(f9)
if(g2){A.j(f9)
g1=d3[8]
g4=A.m(g1)
if(g4){A.j(g1)
g3=d3[7]
g6=typeof g3=="number"
if(g6){A.Q(g3)
g5=d3[3]
if(typeof g5=="number"){A.Q(g5)
if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}if(A.m(d4)){if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}A.j(d4)
if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}if(A.m(f3)){if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}A.j(f3)
if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}if(A.m(f4)){if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}A.j(f4)
if(e9)b1=e8
else{e8=d3[5]
b1=e8
e9=i0}b1=A.bc(b1)
if(b1){if(e9)d3=e8
else{e8=d3[5]
d3=e8
e9=i0}A.aS(d3)
h4=d3}h3=f4}k=f3}l=d4}h2=g5}h1=g3}h0=g1}g9=f9}s=d2}g8=c9}g7=b2}}}if(b1){i1.cy.$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(-1,0,s,g8,h2,k,h4,g7,h1,h0,g9,h3,l)
break A}if(t.cY.b(i3)){h6=!0
if(b3)b1=b8
else{b8=A.S()
b1=b8
b3=!0}if(6===b1){if(f0)b1=d9
else{d9=A.S()
b1=d9
f0=!0}if(A.m(b1)){A.j(f0?d9:A.S())
if(e1)b1=e0
else{e0=A.S()
b1=e0
e1=h6}if(typeof b1=="string"){if(e1)b1=e0
else{e0=A.S()
b1=e0
e1=h6}A.E(b1)
if(c6)b1=c5
else{c5=A.S()
b1=c5
c6=!0}if(typeof b1=="string"){A.E(c6?c5:A.S())
if(g0)b1=f9
else{f9=A.S()
b1=f9
g0=!0}if(A.m(b1)){A.j(g0?f9:A.S())
if(g2)b1=g1
else{g1=A.S()
b1=g1
g2=!0}if(A.m(b1)){A.j(g2?g1:A.S())
if(g4)b1=g3
else{g3=A.S()
b1=g3
g4=!0}if(typeof b1=="number"){A.Q(g4?g3:A.S())
if(g6)b1=g5
else{g5=A.S()
b1=g5
g6=!0}if(typeof b1=="number"){A.Q(g6?g5:A.S())
if(e3)b1=e2
else{e2=A.S()
b1=e2
e3=!0}if(A.m(b1)){A.j(e3?e2:A.S())
if(e5)b1=e4
else{e4=A.S()
b1=e4
e5=!0}if(A.m(b1)){A.j(e5?e4:A.S())
if(e7)b1=e6
else{e6=A.S()
b1=e6
e7=!0}if(A.m(b1)){A.j(e7?e6:A.S())
if(e9)b1=e8
else{e8=A.S()
b1=e8
e9=!0}if(A.bc(b1)){A.aS(e9?e8:A.S())
A.S()}}}}}}}}}}}}}g8=i2
b1=!1
if(t.nH.b(i3)){if(b3)b2=b8
else{b8=A.S()
b2=b8
b3=!0}if(3===b2){if(e1)b1=e0
else{e0=A.S()
b1=e0
e1=!0}b1=typeof b1=="string"
if(b1)g8=A.E(e1?e0:A.S())}}if(b1){b1=i1.b
b1.hP(g8)
b1.hV(g8)
for(b2=i1.d,b2=new A.ad(b2,b2.r,b2.e,A.p(b2).i("ad<2>"));b2.u();)b2.d.C(0,g8)
i1.w.ac(new A.cJ(2,g8,b1.at))
break A}if(t.nt.b(i3))b1=4===(b3?b8:i3.a)
else b1=!1
if(b1){b1=i1.b
b1.eq()
b1.cI()
b1.de()
i1.c.k(0)
i1.d.k(0)
i1.e.k(0)
i1.y.k(0)
b2=i1.f
b2.eM()
b2.eQ(!0)
b2=i1.cx
b2.c=0
if(b2.b.length>131072)b2.b=new Uint8Array(131072)
b2=i1.a
b2.b=0
c9=i1.r
if(c9.gq().length>65536)c9.aq(65536,0)
b2.a=new Uint32Array(0)
i1.w.ac(new A.cJ(2,"",b1.at))}}},
$S:95}
A.jJ.prototype={
$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(a,b,c,d,e,f,g,h){var s=this,r=new Uint8Array(A.a1(a)),q=s.c.at,p=s.a
s.b.ac(new A.dT([0,b,p.b,c,d,e,f,r,g,p.c,s.d,h,q]))
s.e.$1(s.f)
s.r.$4$poster(p.a,p.b,p.e,p.d)},
$S:96}
A.jC.prototype={
eU(b9){var s=0,r=A.j_(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$$1=A.jn(function(c0,c1){if(c0===1){p.push(c1)
s=q}for(;;)switch(s){case 0:q=3
a7=o.a
s=!a7.a?6:8
break
case 6:a8=b9.a
a9=J.G(a8)
if(A.j(A.Q(a9.h(a8,0)))!==-1)throw A.i(B.T)
q=10
s=13
return A.ce(A.fe(A.B(A.B(v.G.self).fetch(A.E(a9.h(a8,1)))),t.m),$async$$1)
case 13:n=c1
s=A.aS(n.ok)?14:15
break
case 14:b7=A
b8=A
s=17
return A.ce(A.fe(A.B(n.arrayBuffer()),t.a),$async$$1)
case 17:s=16
return A.ce(b7.jy(b8.ke(c1,0,null)),$async$$1)
case 16:case 15:q=3
s=12
break
case 10:q=9
b4=p.pop()
s=12
break
case 9:s=3
break
case 12:A.qu(o.b)
a7.a=!0
m=null
l=null
a7=$.l
k=A.jr([-2,a7!=null])
m=k.a
l=k.b
A.B(v.G.self).postMessage(m,l)
s=7
break
case 8:j=b9.ew()
i=j
h=null
g=!1
f=null
e=!1
d=null
c=!1
b=null
a=null
a0=null
a7=!1
if(t.G.b(i))if(1===i.a[0]){if(g)a8=h
else{g=!0
b1=i.a[2]
h=b1
a8=b1}if(typeof a8=="string"){if(g)a8=h
else{g=!0
b1=i.a[2]
h=b1
a8=b1}b=A.E(a8)
if(e)a8=f
else{e=!0
b2=i.a[1]
f=b2
a8=b2}a9=t.p
if(a9.b(a8)){if(e)a8=f
else{e=!0
b2=i.a[1]
f=b2
a8=b2}a=a9.a(a8)
if(c)a8=d
else{c=!0
b3=i.a[3]
d=b3
a8=b3}if(a8 instanceof A.bZ){if(c)a7=d
else{c=!0
b3=i.a[3]
d=b3
a7=b3}a0=t.V.a(a7)
a7=J.am(a)>=2&&J.v(a,0)===31&&J.v(a,1)===139}}}}s=a7?18:19
break
case 18:q=21
s=24
return A.ce(A.f8(a,16777216),$async$$1)
case 24:a1=c1
j=new A.cd([1,a1,b,a0])
q=3
s=23
break
case 21:q=20
b5=p.pop()
a2=A.av(b5)
j=new A.cd([1,new Uint8Array(A.a1(B.R.hJ("!gzip:"+A.A(a2)))),b,a0])
s=23
break
case 20:s=3
break
case 23:case 19:o.b.a.j(0,j)
case 7:q=1
s=5
break
case 3:q=2
b6=p.pop()
a3=A.av(b6)
a4=null
a5=null
a6=A.jr([-3,A.A(a3)])
a4=a6.a
a5=a6.b
A.B(v.G.self).postMessage(a4,a5)
s=5
break
case 2:s=1
break
case 5:return A.iR(null,r)
case 1:return A.iQ(p.at(-1),r)}})
return A.iS($async$$1,r)},
$1(a){return this.eU(a)},
$S:97}
A.jB.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
A.B(a)
try{m=t.dM.a(a.data)
s=new A.dD(m)
l=this.a
k=!1
if(l.a){j=s.a
i=J.G(j)
if(A.j(A.Q(i.h(j,0)))===1||A.j(A.Q(i.h(j,0)))===7){j=t.hD
if(j.a(J.v(s.a,2)).length>=2){i=j.a(J.v(s.a,2))
if(0>=i.length)return A.a(i,0)
if(i[0]===31){j=j.a(J.v(s.a,2))
if(1>=j.length)return A.a(j,1)
j=j[1]===139}else j=k}else j=k
k=j}}r=k
if(!l.a||l.b>0||r){++l.b
l.c=l.c.iz(new A.jA(l,this.b,s),t.H)
return}this.c.a.j(0,s.ew())}catch(h){q=A.av(h)
p=null
o=null
n=A.jr([-3,A.A(q)])
p=n.a
o=n.b
A.B(v.G.self).postMessage(p,o)}},
$S:98}
A.jA.prototype={
$1(a){var s=0,r=A.j_(t.H),q=1,p=[],o=[],n=this
var $async$$1=A.jn(function(b,c){if(b===1){p.push(c)
s=q}for(;;)switch(s){case 0:q=2
s=5
return A.ce(n.b.$1(n.c),$async$$1)
case 5:o.push(4)
s=3
break
case 2:o=[1]
case 3:q=1;--n.a.b
s=o.pop()
break
case 4:return A.iR(null,r)
case 1:return A.iQ(p.at(-1),r)}})
return A.iS($async$$1,r)},
$S:99}
A.hB.prototype={
ac(a){var s=A.q7(a)
A.B(v.G.self).postMessage(s.a,s.b)}};(function aliases(){var s=J.bE.prototype
s.f4=s.v})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u
s(J,"pp","nw",100)
r(A,"pC","nO",2)
q(A,"pY","ol",6)
q(A,"pZ","om",6)
q(A,"q_","on",6)
r(A,"ms","pT",0)
s(A,"q1","pG",10)
r(A,"q0","pF",0)
p(A.P.prototype,"gfs","ft",10)
q(A,"kN","ea",1)
var m
o(m=A.eZ.prototype,"giA","G",54)
o(m,"gbl","di",55)
o(m,"ghQ","hR",56)
o(m,"gih","ii",57)
o(m,"gie","d0",58)
p(m=A.ae.prototype,"ghD","t",78)
n(m,"ghS","a3",0)
q(A,"qv","aL",68)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.f,null)
q(A.f,[A.k7,J.eq,A.du,J.bY,A.hg,A.V,A.bC,A.fW,A.n,A.c2,A.dc,A.dA,A.dC,A.Y,A.F,A.dI,A.bm,A.h4,A.fH,A.d3,A.e1,A.y,A.fu,A.db,A.ad,A.da,A.et,A.dL,A.cB,A.hh,A.iJ,A.aZ,A.f_,A.iH,A.iD,A.eS,A.aD,A.eV,A.bs,A.P,A.eT,A.dw,A.e2,A.eU,A.dF,A.bL,A.eW,A.b3,A.f4,A.h9,A.f2,A.bu,A.N,A.ei,A.ek,A.iM,A.f7,A.hC,A.eB,A.dv,A.hD,A.bf,A.aK,A.ao,A.f5,A.fX,A.bn,A.em,A.fG,A.el,A.iw,A.dr,A.cb,A.f3,A.fl,A.fv,A.aF,A.bj,A.b8,A.fz,A.iB,A.fJ,A.cy,A.fM,A.dK,A.al,A.c5,A.c7,A.d,A.b1,A.hE,A.iy,A.hF,A.eZ,A.bt,A.R,A.aP,A.bR,A.cF,A.aO,A.ak,A.ik,A.eY,A.a5,A.W,A.ax,A.dH,A.ay,A.bD,A.ae,A.aw,A.fo,A.cw,A.is,A.eo,A.bZ,A.fs,A.O,A.e0,A.dD,A.hB])
q(J.eq,[J.d6,J.d8,J.d9,J.cs,J.ct,J.cr,J.c0])
q(J.d9,[J.bE,J.u,A.bF,A.dk])
q(J.bE,[J.eC,J.cA,J.bg])
r(J.er,A.du)
r(J.fp,J.u)
q(J.cr,[J.d7,J.es])
q(A.V,[A.bi,A.bp,A.eu,A.eQ,A.eI,A.d0,A.eX,A.aT,A.dy,A.eP,A.bH,A.ej])
q(A.bC,[A.eg,A.eh,A.eN,A.jv,A.jx,A.hc,A.hb,A.iT,A.id,A.fY,A.fx,A.jG,A.jH,A.iZ,A.jh,A.iV,A.hy,A.hz,A.hl,A.hk,A.ht,A.hq,A.ho,A.hp,A.hw,A.hv,A.hn,A.hx,A.j2,A.iO,A.j0,A.j1,A.hI,A.hG,A.hN,A.hJ,A.hM,A.hK,A.iG,A.hA,A.iq,A.io,A.ip,A.ir,A.ig,A.ii,A.ij,A.ih,A.iu,A.it,A.iC,A.h2,A.h_,A.h1,A.jM,A.jL,A.jO,A.jK,A.jP,A.jY,A.jR,A.jS,A.jU,A.jT,A.jI,A.jJ,A.jC,A.jB,A.jA])
q(A.eg,[A.jE,A.fK,A.hd,A.he,A.iE,A.i5,A.i9,A.i8,A.i7,A.i6,A.ic,A.ib,A.ia,A.fZ,A.iA,A.iz,A.hf,A.iv,A.ha,A.j8,A.iL,A.iK,A.fT,A.fU,A.fC,A.fB,A.hs,A.hi,A.hj,A.hL,A.i2,A.i3,A.hX,A.hY,A.hZ,A.i_,A.i0,A.i1,A.hR,A.hT,A.hS,A.i4,A.hQ,A.hV,A.hU,A.hW,A.jW])
q(A.n,[A.w,A.c3,A.dz,A.dB,A.eR])
q(A.w,[A.ai,A.a9,A.c1,A.aX])
r(A.d2,A.c3)
q(A.ai,[A.a2,A.f1])
q(A.F,[A.cH,A.af,A.bN,A.b5])
r(A.dQ,A.cH)
q(A.af,[A.dR,A.dS,A.dT,A.bO,A.bv,A.cL,A.cd,A.dX,A.dY,A.cM,A.dZ,A.bw,A.bP,A.bQ])
q(A.bN,[A.X,A.cI,A.dU])
q(A.b5,[A.b6,A.dV,A.cJ,A.dW,A.cc,A.cK])
q(A.bm,[A.d1,A.e_])
r(A.U,A.d1)
r(A.dn,A.bp)
q(A.eN,[A.eJ,A.cq])
r(A.f6,A.d0)
q(A.y,[A.bh,A.f0])
q(A.eh,[A.fq,A.jw,A.iU,A.jo,A.ie,A.fw,A.fy,A.im,A.ja,A.jb,A.jc,A.jd,A.je,A.jf,A.j9,A.jg,A.fN,A.fO,A.fP,A.fQ,A.fR,A.fS,A.j7,A.j5,A.j4,A.hm,A.hr,A.hu,A.hH,A.hO,A.hP,A.jN,A.jZ,A.jQ,A.jX,A.jV])
r(A.ah,A.bh)
r(A.cu,A.bF)
q(A.dk,[A.ew,A.an])
q(A.an,[A.dM,A.dO])
r(A.dN,A.dM)
r(A.di,A.dN)
r(A.dP,A.dO)
r(A.dj,A.dP)
q(A.di,[A.cv,A.de])
q(A.dj,[A.ey,A.df,A.dh,A.ez,A.dl,A.dm,A.bk])
r(A.cO,A.eX)
r(A.dE,A.eV)
r(A.cC,A.e2)
r(A.e4,A.dw)
r(A.cD,A.e4)
r(A.cE,A.dF)
r(A.c6,A.bL)
r(A.b2,A.e_)
r(A.bM,A.b2)
r(A.ev,A.ei)
q(A.ek,[A.fr,A.h8])
q(A.aT,[A.ds,A.ep])
q(A.hC,[A.cG,A.dJ,A.en])
q(A.dH,[A.ar,A.aN,A.b4])
r(A.h7,A.bf)
s(A.dM,A.N)
s(A.dN,A.Y)
s(A.dO,A.N)
s(A.dP,A.Y)
s(A.cC,A.eU)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",h:"double",aA:"num",q:"String",o:"bool",ao:"Null",x:"List",f:"Object",aj:"Map",a_:"JSObject"},mangledNames:{},types:["~()","o(z)","b()","b(b,b)","~(b,b)","o(ak)","~(~())","~(@)","ao(@)","ao()","~(f,b_)","@()","o(a5)","o(@)","aV(@,d,aV?,b,b)","~(x<z>)","aV()","h(b)","~(b)","~(q,q,b{poster!o})","b({curFpHi!b,curFpLo!b,curSlotPxOffset!b,isEmpty!o,maxX!b,maxY!b,minX!b,minY!b})","h(q,h)","o(f,c5)","o(b,x<lL>)","o(f,al<ae>)","o(f,al<h>)","o(bt,al<b8>)","o(b,x<c7>)","b(b,b,b?,b?)","~(ak,aw)","~(z,aw)","ao(@,b_)","O(b{dimensions:b})","~(b,@)","as<~>()","ao(~())","~(@,b)","o()","ao(f,b_)","z(R)","~(f?,f?)","~(z)","~(q,@)","o(b)","@(@,q)","~(h)","b(h,h)","b(b,o,h,h,h,h,h,h)","b(b,aO,b)","~(aO,d4)","b(b,b,b,b,b)","~(b1,b,o,b,h,h,b,o)","b(a5)","~(W,b,o,h,h,h,h,h,h,h,b,o)","O(O)","z(z)","aM(aM)","ak(ak)","a5(a5)","O()","aO()","R()","aP()","ax()","ar()","aN()","b4()","ay()","b(b)","bt()","bR()","cF()","ak()","a5()","b1()","o(O)","~(h,h,h,h,h,h,h,h)","o(aM)","~(h,h)","~(b,b,b)","b(b,b,h)","h(h)","+(b,b,b)(b,+calls,copiedBytes(b,b),b)","o(ae,b)","br(b)","bJ(b)","f(bJ,b)","@(q)","o(q,+lastTouch,requiredFrames(b,b))","~(q,cy)","~(b,q)","~({cancelSlot!b,cancelToken!b,contentKey!q,entryKey!q,frameStep!h,height!b,poster!o,reqId!b,startFrame!h,stripCount!b,stripStart!b,totalFrames!b,width!b})","bJ()","b(h,h,h)","~(b,+isEmpty,maxX,maxY,minX,minY(o,b,b,b,b))","~(f?)","~({bytes!br,entryDiskBytes!b,fpHi!b,fpLo!b,geometryCopyBytes!b,kernelCalls!b,renderMicros!b,vectorRendered!o})","as<~>(dD)","ao(a_)","as<~>(~)","b(@,@)","@(@)","W()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;":a=>b=>b instanceof A.dQ&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.X&&a.b(c.a)&&b.b(c.b),"2;calls,copiedBytes":(a,b)=>c=>c instanceof A.cI&&a.b(c.a)&&b.b(c.b),"2;lastTouch,requiredFrames":(a,b)=>c=>c instanceof A.dU&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.b6&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;contentKey,requestId":(a,b,c)=>d=>d instanceof A.dV&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;entryKey,workerRamBytes":(a,b,c)=>d=>d instanceof A.cJ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;message,requestId":(a,b,c)=>d=>d instanceof A.cc&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;requestId,workerRamBytes":(a,b,c)=>d=>d instanceof A.cK&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;fpHi,fpLo,writtenWords":(a,b,c)=>d=>d instanceof A.dW&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bv&&A.aI(a,b.a),"4;bytes,contentKey,options":a=>b=>b instanceof A.cd&&A.aI(a,b.a),"4;aliased,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cL&&A.aI(a,b.a),"4;height,width,x,y":a=>b=>b instanceof A.dX&&A.aI(a,b.a),"5;":a=>b=>b instanceof A.dY&&A.aI(a,b.a),"5;deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes":a=>b=>b instanceof A.dZ&&A.aI(a,b.a),"5;compressedBytes,crc31,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cM&&A.aI(a,b.a),"5;isEmpty,maxX,maxY,minX,minY":a=>b=>b instanceof A.bw&&A.aI(a,b.a),"6;":a=>b=>b instanceof A.bP&&A.aI(a,b.a),"9;bytes,codec,fpHi,fpLo,maxX,maxY,minX,minY,words":a=>b=>b instanceof A.bQ&&A.aI(a,b.a),"10;contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width":a=>b=>b instanceof A.dR&&A.aI(a,b.a),"12;contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width":a=>b=>b instanceof A.dS&&A.aI(a,b.a),"13;entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes":a=>b=>b instanceof A.dT&&A.aI(a,b.a),"24;compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes":a=>b=>b instanceof A.bO&&A.aI(a,b.a)}}
A.oN(v.typeUniverse,JSON.parse('{"bg":"bE","eC":"bE","cA":"bE","qG":"bF","d6":{"o":[],"H":[]},"d8":{"H":[]},"d9":{"a_":[]},"bE":{"a_":[]},"u":{"x":["1"],"w":["1"],"a_":[],"n":["1"]},"er":{"du":[]},"fp":{"u":["1"],"x":["1"],"w":["1"],"a_":[],"n":["1"]},"bY":{"aa":["1"]},"cr":{"h":[],"aA":[],"be":["aA"]},"d7":{"h":[],"b":[],"aA":[],"be":["aA"],"H":[]},"es":{"h":[],"aA":[],"be":["aA"],"H":[]},"c0":{"q":[],"be":["q"],"fI":[],"H":[]},"bi":{"V":[]},"w":{"n":["1"]},"ai":{"w":["1"],"n":["1"]},"c2":{"aa":["1"]},"c3":{"n":["2"],"n.E":"2"},"d2":{"c3":["1","2"],"w":["2"],"n":["2"],"n.E":"2"},"dc":{"aa":["2"]},"a2":{"ai":["2"],"w":["2"],"n":["2"],"ai.E":"2","n.E":"2"},"dz":{"n":["1"],"n.E":"1"},"dA":{"aa":["1"]},"dB":{"n":["1"],"n.E":"1"},"dC":{"aa":["1"]},"dQ":{"cH":[],"F":[]},"dR":{"af":[],"F":[]},"dS":{"af":[],"F":[]},"dT":{"af":[],"F":[]},"X":{"bN":[],"F":[]},"bO":{"af":[],"F":[]},"cI":{"bN":[],"F":[]},"dU":{"bN":[],"F":[]},"b6":{"b5":[],"F":[]},"dV":{"b5":[],"F":[]},"cJ":{"b5":[],"F":[]},"dW":{"b5":[],"F":[]},"cc":{"b5":[],"F":[]},"cK":{"b5":[],"F":[]},"bv":{"af":[],"F":[]},"cL":{"af":[],"F":[]},"cd":{"af":[],"F":[]},"dX":{"af":[],"F":[]},"dY":{"af":[],"F":[]},"cM":{"af":[],"F":[]},"dZ":{"af":[],"F":[]},"bw":{"af":[],"F":[]},"bP":{"af":[],"F":[]},"bQ":{"af":[],"F":[]},"dI":{"aa":["1"]},"d1":{"bm":["1"],"bG":["1"],"w":["1"],"n":["1"]},"U":{"d1":["1"],"bm":["1"],"bG":["1"],"w":["1"],"n":["1"]},"dn":{"bp":[],"V":[]},"eu":{"V":[]},"eQ":{"V":[]},"e1":{"b_":[]},"bC":{"c_":[]},"eg":{"c_":[]},"eh":{"c_":[]},"eN":{"c_":[]},"eJ":{"c_":[]},"cq":{"c_":[]},"eI":{"V":[]},"f6":{"V":[]},"bh":{"y":["1","2"],"k9":["1","2"],"aj":["1","2"],"y.K":"1","y.V":"2"},"a9":{"w":["1"],"n":["1"],"n.E":"1"},"db":{"aa":["1"]},"c1":{"w":["1"],"n":["1"],"n.E":"1"},"ad":{"aa":["1"]},"aX":{"w":["aK<1,2>"],"n":["aK<1,2>"],"n.E":"aK<1,2>"},"da":{"aa":["aK<1,2>"]},"ah":{"bh":["1","2"],"y":["1","2"],"k9":["1","2"],"aj":["1","2"],"y.K":"1","y.V":"2"},"bN":{"F":[]},"cH":{"F":[]},"b5":{"F":[]},"af":{"F":[]},"et":{"nV":[],"fI":[]},"dL":{"eE":[]},"eR":{"n":["eE"],"n.E":"eE"},"cB":{"aa":["eE"]},"cu":{"bF":[],"a_":[],"H":[]},"bk":{"br":[],"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"],"H":[],"N.E":"b","Y.E":"b"},"bF":{"a_":[],"H":[]},"dk":{"a_":[],"a0":[]},"ew":{"a_":[],"a0":[],"H":[]},"an":{"aE":["1"],"a_":[],"a0":[]},"di":{"N":["h"],"an":["h"],"x":["h"],"aE":["h"],"w":["h"],"a_":[],"a0":[],"n":["h"],"Y":["h"]},"dj":{"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"]},"cv":{"aV":[],"N":["h"],"an":["h"],"x":["h"],"aE":["h"],"w":["h"],"a_":[],"a0":[],"n":["h"],"Y":["h"],"H":[],"N.E":"h","Y.E":"h"},"de":{"d4":[],"N":["h"],"an":["h"],"x":["h"],"aE":["h"],"w":["h"],"a_":[],"a0":[],"n":["h"],"Y":["h"],"H":[],"N.E":"h","Y.E":"h"},"ey":{"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"],"H":[],"N.E":"b","Y.E":"b"},"df":{"k3":[],"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"],"H":[],"N.E":"b","Y.E":"b"},"dh":{"k4":[],"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"],"H":[],"N.E":"b","Y.E":"b"},"ez":{"km":[],"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"],"H":[],"N.E":"b","Y.E":"b"},"dl":{"bJ":[],"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"],"H":[],"N.E":"b","Y.E":"b"},"dm":{"N":["b"],"an":["b"],"x":["b"],"aE":["b"],"w":["b"],"a_":[],"a0":[],"n":["b"],"Y":["b"],"H":[],"N.E":"b","Y.E":"b"},"eX":{"V":[]},"cO":{"bp":[],"V":[]},"aD":{"V":[]},"dE":{"eV":["1"]},"P":{"as":["1"]},"e2":{"lv":["1"],"lP":["1"],"c8":["1"]},"cC":{"eU":["1"],"e2":["1"],"lv":["1"],"lP":["1"],"c8":["1"]},"cD":{"e4":["1"],"dw":["1"]},"cE":{"dF":["1"],"eK":["1"],"c8":["1"]},"dF":{"eK":["1"],"c8":["1"]},"e4":{"dw":["1"]},"c6":{"bL":["1"]},"eW":{"bL":["@"]},"b2":{"bm":["1"],"ka":["1"],"bG":["1"],"w":["1"],"n":["1"]},"bM":{"b2":["1"],"bm":["1"],"ka":["1"],"bG":["1"],"w":["1"],"n":["1"]},"bu":{"aa":["1"]},"y":{"aj":["1","2"]},"bm":{"bG":["1"],"w":["1"],"n":["1"]},"e_":{"bm":["1"],"bG":["1"],"w":["1"],"n":["1"]},"f0":{"y":["q","@"],"aj":["q","@"],"y.K":"q","y.V":"@"},"f1":{"ai":["q"],"w":["q"],"n":["q"],"ai.E":"q","n.E":"q"},"ev":{"ei":["f?","q"]},"h":{"aA":[],"be":["aA"]},"b":{"aA":[],"be":["aA"]},"x":{"w":["1"],"n":["1"]},"aA":{"be":["aA"]},"q":{"be":["q"],"fI":[]},"d0":{"V":[]},"bp":{"V":[]},"aT":{"V":[]},"ds":{"V":[]},"ep":{"V":[]},"dy":{"V":[]},"eP":{"V":[]},"bH":{"V":[]},"ej":{"V":[]},"eB":{"V":[]},"dv":{"V":[]},"f5":{"b_":[]},"nh":{"a0":[]},"k4":{"x":["b"],"w":["b"],"a0":[],"n":["b"]},"br":{"x":["b"],"w":["b"],"a0":[],"n":["b"]},"oj":{"x":["b"],"w":["b"],"a0":[],"n":["b"]},"nr":{"x":["b"],"w":["b"],"a0":[],"n":["b"]},"km":{"x":["b"],"w":["b"],"a0":[],"n":["b"]},"k3":{"x":["b"],"w":["b"],"a0":[],"n":["b"]},"bJ":{"x":["b"],"w":["b"],"a0":[],"n":["b"]},"aV":{"x":["h"],"w":["h"],"a0":[],"n":["h"]},"d4":{"x":["h"],"w":["h"],"a0":[],"n":["h"]},"R":{"z":[]},"aP":{"z":[]},"W":{"z":[],"aM":[]},"ax":{"z":[]},"ar":{"z":[]},"aN":{"z":[]},"b4":{"z":[]},"ay":{"aM":[]},"dH":{"z":[]}}'))
A.oM(v.typeUniverse,JSON.parse('{"an":1,"bL":1,"e_":1,"ek":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",f:"Unescaped control character in string at "}
var t=(function rtii(){var s=A.ed
return{bm:s("@<~>"),u:s("aD"),bP:s("be<@>"),M:s("U<q>"),gt:s("w<@>"),R:s("V"),V:s("bZ"),fn:s("eo"),kj:s("aV()"),Z:s("c_"),id:s("n<h>"),e7:s("n<@>"),fm:s("n<b>"),fa:s("u<d4>"),iA:s("u<x<h>>"),mJ:s("u<x<b>>"),aA:s("u<bk>"),f:s("u<f>"),hL:s("u<ae>"),p9:s("u<dr>"),de:s("u<+(o,o)>"),fK:s("u<aw>"),s:s("u<q>"),w:s("u<O>"),bs:s("u<br>"),dz:s("u<b1>"),Y:s("u<aM>"),dq:s("u<c7>"),h:s("u<a5>"),hi:s("u<ak>"),gs:s("u<dK>"),x:s("u<z>"),lQ:s("u<R>"),ml:s("u<ay>"),df:s("u<o>"),n:s("u<h>"),o:s("u<@>"),X:s("u<b>"),dI:s("u<b8?>"),dM:s("u<f?>"),gP:s("u<O?>"),n1:s("u<a5?>"),jf:s("u<aO?>"),fe:s("u<bR?>"),T:s("d8"),m:s("a_"),B:s("bg"),dX:s("aE<@>"),pg:s("ah<f,f>"),ng:s("ah<f,c5>"),I:s("ah<a5,b>"),eB:s("ah<aj<q,@>,ar>"),hf:s("ah<f,al<ae>>"),dl:s("ah<f,al<h>>"),eG:s("ah<bt,al<b8>>"),ez:s("x<f>"),D:s("x<qH>"),E:s("x<c7>"),fd:s("x<lL>"),kM:s("x<z>"),bd:s("x<h>"),j:s("x<@>"),L:s("x<b>"),P:s("aj<q,@>"),ac:s("aj<a5,b>"),fC:s("aj<b,a5>"),hs:s("aj<q,+lastTouch,requiredFrames(b,b)>"),ly:s("aj<a5,+(b,d)>"),lU:s("a2<R,z>"),a:s("cu"),hD:s("bk"),b:s("ao"),K:s("f"),fE:s("cy"),lZ:s("qI"),aK:s("+()"),kE:s("+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(f?,f?,f?,f?,f?,f?,f?,f?,f?,f?)"),om:s("+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?)"),iK:s("+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?)"),cY:s("+cancelSlot,cancelToken,contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?)"),nt:s("+(f?)"),es:s("+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?,f?)"),km:s("+(aj<q,@>,d)"),bj:s("+(b,d)"),oQ:s("+lastTouch,requiredFrames(b,b)"),nH:s("+entryKey(f?,f?)"),c6:s("+contentKey,requestId(f?,f?,f?)"),gx:s("+contentKey,scene(f?,f?,f?)"),b1:s("+entryKey,workerRamBytes(f?,f?,f?)"),k2:s("+message,requestId(f?,f?,f?)"),G:s("+bytes,contentKey,options(f?,f?,f?,f?)"),ai:s("+(q,h,h,h,h)"),fA:s("+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(f?,f?,f?,f?,f?)"),d:s("eE"),bF:s("bG<f>"),gi:s("bG<q>"),l:s("b_"),N:s("q"),A:s("O"),aJ:s("H"),do:s("bp"),k:s("a0"),p:s("br"),cx:s("cA"),aO:s("dz<z>"),o_:s("dB<cb>"),cI:s("cC<f?>"),e:s("b1"),iQ:s("c5"),oh:s("cF"),eb:s("aM"),_:s("P<@>"),hy:s("P<b>"),cU:s("P<~>"),iB:s("bt"),ct:s("W"),C:s("a5"),bY:s("bM<aj<q,@>>"),gF:s("bM<f>"),J:s("ak"),bQ:s("ra"),t:s("z"),kF:s("z(R)"),aP:s("f3"),W:s("cb"),pi:s("al<b8>"),q:s("al<ae>"),hN:s("al<h>"),kx:s("R"),gL:s("e3<f?>"),fO:s("ay"),cl:s("aO"),a9:s("bR"),y:s("o"),iW:s("o(f)"),iv:s("o(z)"),i:s("h"),z:s("@"),mY:s("@()"),v:s("@(f)"),Q:s("@(f,b_)"),S:s("b"),c:s("aV(@,d,aV?,b,b)?"),gK:s("as<ao>?"),mU:s("a_?"),lH:s("x<@>?"),f8:s("x<b>?"),lG:s("aj<q,q>?"),lx:s("aj<+(q,h,h,h,h),b1>?"),jg:s("aj<q,+(aj<q,@>,d)>?"),eo:s("bk?"),U:s("f?"),bT:s("dr?"),ja:s("bG<f>?"),jv:s("q?"),mc:s("O?"),nh:s("br?"),aw:s("b1?"),lT:s("bL<@>?"),F:s("bs<@,@>?"),g:s("f2?"),jl:s("dK?"),l7:s("cb?"),oi:s("e0?"),iw:s("aO?"),fU:s("o?"),a5:s("o()?"),jX:s("h?"),aV:s("b?"),jh:s("aA?"),jE:s("~()?"),r:s("aA"),H:s("~"),O:s("~()"),i6:s("~(f)"),b9:s("~(f,b_)"),lc:s("~(q,@)"),gJ:s("~(h,h)"),n0:s("~(h,h,h,h,h,h,h,h)"),lD:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.Y=J.eq.prototype
B.a=J.u.prototype
B.A=J.d6.prototype
B.b=J.d7.prototype
B.c=J.cr.prototype
B.o=J.c0.prototype
B.Z=J.bg.prototype
B.a_=J.d9.prototype
B.e=A.cv.prototype
B.h=A.de.prototype
B.d=A.df.prototype
B.a4=A.dh.prototype
B.j=A.dl.prototype
B.l=A.bk.prototype
B.C=J.eC.prototype
B.t=J.cA.prototype
B.ba=new A.el()
B.v=new A.el()
B.w=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.K=function() {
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
B.P=function(getTagFallback) {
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
B.L=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.O=function(hooks) {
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
B.N=function(hooks) {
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
B.M=function(hooks) {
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

B.y=new A.ev()
B.Q=new A.eB()
B.m=new A.fW()
B.R=new A.h8()
B.k=new A.h9()
B.z=new A.eW()
B.q=new A.f5()
B.S=new A.en(0,"strict")
B.n=new A.en(1,"lenient")
B.T=new A.bf("Incompatible FastLottie worker host",null,null)
B.U=new A.bf("Compressed scene payload must be decoded before worker registration",null,null)
B.V=new A.bf("Invalid raster worker request",null,null)
B.W=new A.bf("Expected JSON object at root",null,null)
B.X=new A.bf("Lottie gzip payload exceeds decode budget",null,null)
B.a0=new A.fr(null)
B.a1=s([10,7,2,7,0,0,0],t.X)
B.B=s([],t.o)
B.a2=s(["_initialize","malloc","free","fastlottie_clear_pixels","fastlottie_fill_solid_spans_v2","fastlottie_blend_rect","fastlottie_blend_solid_v2","fastlottie_inner_shadow","fastlottie_gradient_spans_v2","fastlottie_composite_matte","fl_dense_new","fl_dense_free","fl_dense_trim","fl_dense_raster","fl_dense_raster_solid","fl_bezier_fill_solid"],t.s)
B.a3=s([10,7,7,7,7,7],t.X)
B.r=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.n)
B.as=new A.dQ(4)
B.D=new A.X(0,0)
B.at=new A.X(0,-1)
B.au=new A.X(1,4)
B.av=new A.X(2,0)
B.aw=new A.X(3,1)
B.ax=new A.X(4,1)
B.ay=new A.X(5,1)
B.az=new A.X(null,null)
B.aA=new A.b6(0,0,0)
B.aB=new A.bv([0/0,0/0,0/0,0/0])
B.aC=new A.aF(0,0,0,0)
B.ai={ty:0,nm:1,mn:2,ix:3,hd:4,c:5,o:6,r:7,w:8,lc:9,lj:10,ml:11,ml2:12,d:13,bm:14,g:15,s:16,e:17,t:18,h:19,a:20}
B.aD=new A.U(B.ai,21,t.M)
B.a6={v:0,i:1,o:2,c:3}
B.aE=new A.U(B.a6,4,t.M)
B.ak={ty:0,nm:1,mn:2,c:3,o:4,a:5,s:6,d:7,ch:8,bm:9,no:10}
B.aF=new A.U(B.ak,11,t.M)
B.ab={ty:0,nm:1,mn:2,ix:3,v:4}
B.E=new A.U(B.ab,5,t.M)
B.ao={t:0,s:1,e:2,h:3,i:4,o:5,to:6,ti:7,n:8}
B.aG=new A.U(B.ao,9,t.M)
B.ae={inv:0,mode:1,pt:2,o:3,x:4,nm:5}
B.aH=new A.U(B.ae,6,t.M)
B.am={ddd:0,ind:1,ty:2,nm:3,sr:4,st:5,ip:6,op:7,ks:8,shapes:9,parent:10,ao:11,bm:12,tt:13,td:14,tp:15,masksProperties:16,hasMask:17,ef:18,hd:19,cl:20,ln:21,refId:22,w:23,h:24,ct:25,sw:26,sh:27,sc:28,tm:29,sy:30}
B.aI=new A.U(B.am,31,t.M)
B.ah={a:0,k:1,ix:2,x:3,l:4}
B.F=new A.U(B.ah,5,t.M)
B.ar={v:0,fr:1,ip:2,op:3,w:4,h:5,nm:6,ddd:7,assets:8,layers:9,markers:10,meta:11,fonts:12,chars:13,slots:14,tgs:15,comps:16,fitz:17,props:18}
B.aJ=new A.U(B.ar,19,t.M)
B.ap={ty:0,nm:1,mn:2,ix:3,hd:4,it:5,np:6,cix:7,bm:8,cl:9}
B.aK=new A.U(B.ap,10,t.M)
B.al={hix:0}
B.G=new A.U(B.al,1,t.M)
B.aa={s:0,x:1,y:2,ix:3}
B.aL=new A.U(B.aa,4,t.M)
B.a8={ty:0,nm:1,mn:2,ix:3,hd:4,ks:5,ind:6,d:7,bm:8}
B.aM=new A.U(B.a8,9,t.M)
B.ac={ty:0,nm:1,mn:2,ix:3,hd:4,mm:5,bm:6,cix:7}
B.aN=new A.U(B.ac,8,t.M)
B.aj={}
B.H=new A.U(B.aj,0,t.M)
B.a9={a:0,s:1,i:2,f:3,n:4}
B.aO=new A.U(B.a9,5,t.M)
B.aq={ty:0,nm:1,mn:2,ix:3,hd:4,sy:5,pt:6,p:7,r:8,ir:9,is:10,or:11,os:12,d:13,bm:14}
B.aP=new A.U(B.aq,15,t.M)
B.a5={ty:0,nm:1,np:2,mn:3,ix:4,en:5,ef:6}
B.aQ=new A.U(B.a5,7,t.M)
B.a7={ty:0,nm:1,mn:2,ix:3,hd:4,p:5,s:6,r:7,d:8,bm:9}
B.aR=new A.U(B.a7,10,t.M)
B.ag={n:0,nm:1,v:2}
B.aS=new A.U(B.ag,3,t.M)
B.af={ty:0,nm:1,mn:2,ix:3,hd:4,s:5,e:6,o:7,m:8,bm:9}
B.aT=new A.U(B.af,10,t.M)
B.ad={ty:0,nm:1,mn:2,ix:3,hd:4,a:5,p:6,s:7,r:8,o:9,sk:10,sa:11,rx:12,ry:13,rz:14,or:15}
B.aU=new A.U(B.ad,16,t.M)
B.an={p:0,k:1}
B.aV=new A.U(B.an,2,t.M)
B.aW=A.b7("qA")
B.aX=A.b7("nh")
B.aY=A.b7("aV")
B.aZ=A.b7("d4")
B.b_=A.b7("nr")
B.b0=A.b7("k3")
B.b1=A.b7("k4")
B.b2=A.b7("f")
B.b3=A.b7("km")
B.b4=A.b7("bJ")
B.b5=A.b7("oj")
B.b6=A.b7("br")
B.i=new A.d(null,null)
B.b7=new A.d(B.i,"layers")
B.I=new A.dJ(0,"fill")
B.b8=new A.dJ(1,"setMatte")
B.J=new A.dJ(2,"control")
B.f=new A.cG(0,"empty")
B.p=new A.cG(1,"flq")
B.b9=new A.cG(2,"rle32")
B.u=new A.cG(3,"rawU32")})();(function staticFields(){$.il=null
$.aG=A.e([],t.f)
$.lk=null
$.ll=null
$.fL=0
$.kg=A.pC()
$.l7=null
$.l6=null
$.mx=null
$.mr=null
$.mC=null
$.jq=null
$.jz=null
$.kK=null
$.ix=A.e([],A.ed("u<x<f>?>"))
$.cP=null
$.eb=null
$.ec=null
$.ky=!1
$.I=B.k
$.l=null
$.a7=0
$.cW=0
$.fA=null
$.dd=0})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"qC","mG",()=>A.js("_$dart_dartClosure"))
s($,"qB","kP",()=>A.js("_$dart_dartClosure_dartJSInterop"))
s($,"r6","mW",()=>A.fF(0))
s($,"rl","n3",()=>B.k.bE(B.k,A.ed("as<~>()").a(new A.jE()),A.ed("as<~>")))
s($,"ri","n2",()=>A.e([new J.er()],A.ed("u<du>")))
s($,"qW","mM",()=>A.bq(A.h5({
toString:function(){return"$receiver$"}})))
s($,"qX","mN",()=>A.bq(A.h5({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"qY","mO",()=>A.bq(A.h5(null)))
s($,"qZ","mP",()=>A.bq(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"r1","mS",()=>A.bq(A.h5(void 0)))
s($,"r2","mT",()=>A.bq(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"r0","mR",()=>A.bq(A.lE(null)))
s($,"r_","mQ",()=>A.bq(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"r4","mV",()=>A.bq(A.lE(void 0)))
s($,"r3","mU",()=>A.bq(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"r5","kU",()=>A.ok())
s($,"qE","kQ",()=>$.n3())
s($,"re","n1",()=>A.fF(4096))
s($,"rc","n_",()=>new A.iL().$0())
s($,"rd","n0",()=>new A.iK().$0())
s($,"rg","fk",()=>A.jF(B.b2))
s($,"qL","kS",()=>{A.nQ()
return $.fL})
s($,"qz","kO",()=>A.fE(0))
s($,"qy","ff",()=>A.fF(0))
s($,"qK","mJ",()=>A.fE(16384))
s($,"qJ","mI",()=>A.fF(65536))
s($,"rj","kY",()=>A.fE(16384))
s($,"rf","kW",()=>A.eF("content\\('([^']*)'\\)"))
s($,"r9","mZ",()=>A.eF("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*transform\\.[xy]Position;\\s*$"))
s($,"r7","mX",()=>A.eF("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*((?:content\\('[^']*'\\)\\.)+)(transform\\.scale|transform\\.rotation|opacity);\\s*$"))
s($,"r8","mY",()=>A.eF('[\\\\"\\x00-\\x1f]'))
s($,"rb","kV",()=>A.eF("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*thisComp\\.layer\\('([^']*)'\\)\\.((?:content\\('[^']*'\\)\\.)+)path;\\s*$"))
s($,"qD","mH",()=>A.nK(0))
s($,"qN","mK",()=>A.fE(16384))
s($,"rh","kX",()=>new A.em(new WeakMap(),"lottieExprHint",A.ed("em<o>")))
s($,"qF","kR",()=>new A.e0(A.kb(0),A.kb(0)))
s($,"qO","cm",()=>A.kb(0))
s($,"qU","cn",()=>A.eO(A.ex(A.e([0],t.n))))
s($,"qT","fi",()=>A.eO(A.ex(A.e([1],t.n))))
s($,"qR","fg",()=>A.eO(A.ex(A.e([100],t.n))))
s($,"qV","fj",()=>A.eO(A.ex(A.e([0,0],t.n))))
s($,"qS","fh",()=>A.eO(A.ex(A.e([100,100],t.n))))
s($,"qQ","mL",()=>A.of())
s($,"qP","kT",()=>A.oe())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bF,ArrayBuffer:A.cu,ArrayBufferView:A.dk,DataView:A.ew,Float32Array:A.cv,Float64Array:A.de,Int16Array:A.ey,Int32Array:A.df,Int8Array:A.dh,Uint16Array:A.ez,Uint32Array:A.dl,Uint8ClampedArray:A.dm,CanvasPixelArray:A.dm,Uint8Array:A.bk})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.an.$nativeSuperclassTag="ArrayBufferView"
A.dM.$nativeSuperclassTag="ArrayBufferView"
A.dN.$nativeSuperclassTag="ArrayBufferView"
A.di.$nativeSuperclassTag="ArrayBufferView"
A.dO.$nativeSuperclassTag="ArrayBufferView"
A.dP.$nativeSuperclassTag="ArrayBufferView"
A.dj.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$9=function(a,b,c,d,e,f,g,h,i){return this(a,b,c,d,e,f,g,h,i)}
Function.prototype.$8=function(a,b,c,d,e,f,g,h){return this(a,b,c,d,e,f,g,h)}
Function.prototype.$12=function(a,b,c,d,e,f,g,h,i,j,k,l){return this(a,b,c,d,e,f,g,h,i,j,k,l)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.qk
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()