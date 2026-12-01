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
if(a[b]!==s){A.pz(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.h(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.k9(b)
return new s(c,this)}:function(){if(s===null)s=A.k9(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.k9(a).prototype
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
kc(a,b,c,d){return{i:a,p:b,e:c,x:d}},
iS(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ka==null){A.pf()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.l0("Return interceptor for "+A.A(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.hK
if(o==null)o=$.hK=A.iR(n)
p=q[o]}if(p!=null)return p
p=A.pk(a)
if(p!=null)return p
if(typeof a=="function")return B.X
s=Object.getPrototypeOf(a)
if(s==null)return B.z
if(s===Object.prototype)return B.z
if(typeof q=="function"){o=$.hK
if(o==null)o=$.hK=A.iR(n)
Object.defineProperty(q,o,{value:B.q,enumerable:false,writable:true,configurable:true})
return B.q}return B.q},
mN(a,b){if(a<0||a>4294967295)throw A.f(A.at(a,0,4294967295,"length",null))
return J.mP(new Array(a),b)},
mO(a,b){if(a<0)throw A.f(A.aG("Length must be a non-negative integer: "+a,null))
return A.h(new Array(a),b.i("w<0>"))},
mP(a,b){var s=A.h(a,b.i("w<0>"))
s.$flags=1
return s},
mQ(a,b){var s=t.e8
return J.mn(s.a(a),s.a(b))},
kE(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
mR(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.kE(r))break;++b}return b},
mS(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.kE(q))break}return b},
aF(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cW.prototype
return J.ea.prototype}if(typeof a=="string")return J.bU.prototype
if(a==null)return J.cX.prototype
if(typeof a=="boolean")return J.cV.prototype
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bd.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.e)return a
return J.iS(a)},
V(a){if(typeof a=="string")return J.bU.prototype
if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bd.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.e)return a
return J.iS(a)},
bv(a){if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bd.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.e)return a
return J.iS(a)},
pc(a){if(typeof a=="number")return J.ci.prototype
if(typeof a=="string")return J.bU.prototype
if(a==null)return a
if(!(a instanceof A.e))return J.ct.prototype
return a},
cO(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bd.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.e)return a
return J.iS(a)},
l(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aF(a).H(a,b)},
D(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.pj(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.V(a).h(a,b)},
b5(a,b,c){return J.bv(a).m(a,b,c)},
kp(a,b,c,d){return J.cO(a).fT(a,b,c,d)},
mj(a,b){return J.bv(a).an(a,b)},
mk(a,b,c){return J.cO(a).dT(a,b,c)},
ml(a,b,c){return J.cO(a).dU(a,b,c)},
mm(a,b,c){return J.cO(a).dV(a,b,c)},
mn(a,b){return J.pc(a).a6(a,b)},
mo(a,b){return J.bv(a).aE(a,b)},
mp(a,b,c,d){return J.bv(a).ag(a,b,c,d)},
mq(a){return J.cO(a).gcl(a)},
mr(a){return J.bv(a).ga4(a)},
az(a){return J.aF(a).gY(a)},
f2(a){return J.V(a).gL(a)},
bQ(a){return J.bv(a).gG(a)},
ap(a){return J.V(a).gp(a)},
ms(a){return J.aF(a).gZ(a)},
kq(a){return J.bv(a).gab(a)},
mt(a,b,c,d,e){return J.cO(a).P(a,b,c,d,e)},
kr(a,b,c,d){return J.cO(a).ev(a,b,c,d)},
bR(a){return J.aF(a).v(a)},
e8:function e8(){},
cV:function cV(){},
cX:function cX(){},
cY:function cY(){},
bz:function bz(){},
em:function em(){},
ct:function ct(){},
bd:function bd(){},
cj:function cj(){},
ck:function ck(){},
w:function w(a){this.$ti=a},
e9:function e9(){},
f7:function f7(a){this.$ti=a},
bS:function bS(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ci:function ci(){},
cW:function cW(){},
ea:function ea(){},
bU:function bU(){}},A={jv:function jv(){},
kG(a){return new A.bf("Field '"+a+"' has been assigned during initialization.")},
mV(a){return new A.bf("Field '"+a+"' has not been initialized.")},
a6(a){return new A.bf("Local '"+a+"' has not been initialized.")},
fb(a){return new A.bf("Local '"+a+"' has already been initialized.")},
bl(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fF(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
k8(a,b,c){return a},
kb(a){var s,r
for(s=$.aE.length,r=0;r<s;++r)if(a===$.aE[r])return!0
return!1},
n1(a,b,c,d){if(t.gw.b(a))return new A.cS(a,b,c.i("@<0>").U(d).i("cS<1,2>"))
return new A.bX(a,b,c.i("@<0>").U(d).i("bX<1,2>"))},
aV(){return new A.bD("No element")},
jt(){return new A.bD("Too many elements")},
fS:function fS(a){this.a=0
this.b=a},
bf:function bf(a){this.a=a},
j2:function j2(){},
fx:function fx(){},
v:function v(){},
ad:function ad(){},
bW:function bW(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bX:function bX(a,b,c){this.a=a
this.b=b
this.$ti=c},
cS:function cS(a,b,c){this.a=a
this.b=b
this.$ti=c},
d0:function d0(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a0:function a0(a,b,c){this.a=a
this.b=b
this.$ti=c},
dl:function dl(a,b,c){this.a=a
this.b=b
this.$ti=c},
dm:function dm(a,b,c){this.a=a
this.b=b
this.$ti=c},
dn:function dn(a,b){this.a=a
this.$ti=b},
dp:function dp(a,b){this.a=a
this.$ti=b},
aq:function aq(){},
mG(){throw A.f(A.bY("Cannot modify constant Set"))},
lT(a){var s=A.lS(a)
if(s!=null)return s
return"minified:"+a},
pj(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
A(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bR(a)
return s},
dc(a){var s,r=$.kL
if(r==null)r=$.kL=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
kM(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.f(A.at(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
jE(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.n.hX(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
en(a){var s,r,q,p
if(a instanceof A.e)return A.au(A.cc(a),null)
s=J.aF(a)
if(s===B.W||s===B.Y||t.ak.b(a)){r=B.t(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.au(A.cc(a),null)},
kN(a){var s,r,q
if(a==null||typeof a=="number"||A.aR(a))return J.bR(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bx)return a.v(0)
if(a instanceof A.J)return a.dJ(!0)
s=$.mh()
for(r=0;r<1;++r){q=s[r].i_(a)
if(q!=null)return q}return"Instance of '"+A.en(a)+"'"},
n6(){return Date.now()},
n8(){var s,r
if($.fq!==0)return
$.fq=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.fq=1e6
$.jF=new A.fp(r)},
n9(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dd(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.I(s,10)|55296)>>>0,s&1023|56320)}throw A.f(A.at(a,0,1114111,null,null))},
n7(a){var s=a.$thrownJsError
if(s==null)return null
return A.bw(s)},
na(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a2(a,s)
a.$thrownJsError=s
s.stack=""}},
o(a){throw A.f(A.iO(a))},
a(a,b){if(a==null)J.ap(a)
throw A.f(A.eW(a,b))},
eW(a,b){var s,r="index"
if(!A.n(b))return new A.aS(!0,b,r,null)
s=A.i(J.ap(a))
if(b<0||b>=s)return A.kD(b,s,a,r)
return A.kO(b,r)},
p6(a,b,c){if(a>c)return A.at(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.at(b,a,c,"end",null)
return new A.aS(!0,b,"end",null)},
iO(a){return new A.aS(!0,a,null,null)},
lK(a){return a},
f(a){return A.a2(a,new Error())},
a2(a,b){var s
if(a==null)a=new A.bm()
b.dartException=a
s=A.pA
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
pA(){return J.bR(this.dartException)},
C(a,b){throw A.a2(a,b==null?new Error():b)},
c(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.C(A.ob(a,b,c),s)},
ob(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.dk("'"+s+"': Cannot "+o+" "+l+k+n)},
P(a){throw A.f(A.aT(a))},
bn(a){var s,r,q,p,o,n
a=A.pt(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.h([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fH(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fI(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
l_(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
jw(a,b){var s=b==null,r=s?null:b.method
return new A.ec(a,r,s?null:b.receiver)},
ao(a){var s
if(a==null)return new A.fm(a)
if(a instanceof A.cT){s=a.a
return A.bO(a,s==null?A.b9(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bO(a,a.dartException)
return A.oW(a)},
bO(a,b){if(t.R.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
oW(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.I(r,16)&8191)===10)switch(q){case 438:return A.bO(a,A.jw(A.A(s)+" (Error "+q+")",null))
case 445:case 5007:A.A(s)
return A.bO(a,new A.db())}}if(a instanceof TypeError){p=$.m0()
o=$.m1()
n=$.m2()
m=$.m3()
l=$.m6()
k=$.m7()
j=$.m5()
$.m4()
i=$.m9()
h=$.m8()
g=p.ao(s)
if(g!=null)return A.bO(a,A.jw(A.E(s),g))
else{g=o.ao(s)
if(g!=null){g.method="call"
return A.bO(a,A.jw(A.E(s),g))}else if(n.ao(s)!=null||m.ao(s)!=null||l.ao(s)!=null||k.ao(s)!=null||j.ao(s)!=null||m.ao(s)!=null||i.ao(s)!=null||h.ao(s)!=null){A.E(s)
return A.bO(a,new A.db())}}return A.bO(a,new A.ey(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dg()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bO(a,new A.aS(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dg()
return a},
bw(a){var s
if(a instanceof A.cT)return a.b
if(a==null)return new A.dM(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dM(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
j3(a){if(a==null)return J.az(a)
if(typeof a=="object")return A.dc(a)
return J.az(a)},
p9(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
oq(a,b,c,d,e,f){t.Z.a(a)
switch(A.i(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.hd("Unsupported number of arguments for wrapped closure"))},
cN(a,b){var s=a.$identity
if(!!s)return s
s=A.p3(a,b)
a.$identity=s
return s},
p3(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.oq)},
mF(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.er().constructor.prototype):Object.create(new A.cg(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.kz(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.mB(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.kz(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
mB(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.my)}throw A.f("Error in functionType of tearoff")},
mC(a,b,c,d){var s=A.ky
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
kz(a,b,c,d){if(c)return A.mE(a,b,d)
return A.mC(b.length,d,a,b)},
mD(a,b,c,d){var s=A.ky,r=A.mz
switch(b?-1:a){case 0:throw A.f(new A.eq("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
mE(a,b,c){var s,r
if($.kw==null)$.kw=A.kv("interceptor")
if($.kx==null)$.kx=A.kv("receiver")
s=b.length
r=A.mD(s,c,a,b)
return r},
k9(a){return A.mF(a)},
my(a,b){return A.dT(v.typeUniverse,A.cc(a.a),b)},
ky(a){return a.a},
mz(a){return a.b},
kv(a){var s,r,q,p=new A.cg("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.aG("Field name "+a+" not found.",null))},
iR(a){return v.getIsolateTag(a)},
O(){throw A.f(new A.eQ(null))},
qo(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
pk(a){var s,r,q,p,o,n=A.E($.lN.$1(a)),m=$.iP[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iY[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.ib($.lI.$2(a,n))
if(q!=null){m=$.iP[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iY[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.j1(s)
$.iP[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.iY[n]=s
return s}if(p==="-"){o=A.j1(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.lQ(a,s)
if(p==="*")throw A.f(A.l0(n))
if(v.leafTags[n]===true){o=A.j1(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.lQ(a,s)},
lQ(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.kc(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
j1(a){return J.kc(a,!1,null,!!a.$iaB)},
pm(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.j1(s)
else return J.kc(s,c,null,null)},
pf(){if(!0===$.ka)return
$.ka=!0
A.pg()},
pg(){var s,r,q,p,o,n,m,l
$.iP=Object.create(null)
$.iY=Object.create(null)
A.pe()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.lR.$1(o)
if(n!=null){m=A.pm(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
pe(){var s,r,q,p,o,n,m=B.C()
m=A.cM(B.D,A.cM(B.E,A.cM(B.u,A.cM(B.u,A.cM(B.F,A.cM(B.G,A.cM(B.H(B.t),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.lN=new A.iU(p)
$.lI=new A.iV(o)
$.lR=new A.iW(n)},
cM(a,b){return a(b)||b},
nH(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.l(r,b[s]))return!1}return!0},
p5(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
kF(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.G("Illegal RegExp pattern ("+String(o)+")",a,null))},
pt(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dC:function dC(a){this.a=a},
dD:function dD(a){this.a=a},
dE:function dE(a){this.a=a},
dF:function dF(a){this.a=a},
W:function W(a,b){this.a=a
this.b=b},
cA:function cA(a){this.a=a},
cB:function cB(a,b){this.a=a
this.b=b},
dG:function dG(a,b){this.a=a
this.b=b},
aM:function aM(a,b,c){this.a=a
this.b=b
this.c=c},
dH:function dH(a,b,c){this.a=a
this.b=b
this.c=c},
cC:function cC(a,b,c){this.a=a
this.b=b
this.c=c},
c4:function c4(a,b,c){this.a=a
this.b=b
this.c=c},
cD:function cD(a,b,c){this.a=a
this.b=b
this.c=c},
bs:function bs(a){this.a=a},
cE:function cE(a){this.a=a},
c5:function c5(a){this.a=a},
dI:function dI(a){this.a=a},
cF:function cF(a){this.a=a},
dJ:function dJ(a){this.a=a},
aN:function aN(a){this.a=a},
bJ:function bJ(a){this.a=a},
dv:function dv(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cR:function cR(){},
U:function U(a,b,c){this.a=a
this.b=b
this.$ti=c},
fp:function fp(a){this.a=a},
df:function df(){},
fH:function fH(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
db:function db(){},
ec:function ec(a,b,c){this.a=a
this.b=b
this.c=c},
ey:function ey(a){this.a=a},
fm:function fm(a){this.a=a},
cT:function cT(a,b){this.a=a
this.b=b},
dM:function dM(a){this.a=a
this.b=null},
bx:function bx(){},
e_:function e_(){},
e0:function e0(){},
ev:function ev(){},
er:function er(){},
cg:function cg(a,b){this.a=a
this.b=b},
eq:function eq(a){this.a=a},
eQ:function eQ(a){this.a=a},
be:function be(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f8:function f8(a){this.a=a},
fc:function fc(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a3:function a3(a,b){this.a=a
this.$ti=b},
d_:function d_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bV:function bV(a,b){this.a=a
this.$ti=b},
as:function as(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bg:function bg(a,b){this.a=a
this.$ti=b},
cZ:function cZ(a,b,c,d){var _=this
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
iU:function iU(a){this.a=a},
iV:function iV(a){this.a=a},
iW:function iW(a){this.a=a},
J:function J(){},
bI:function bI(){},
cz:function cz(){},
b8:function b8(){},
al:function al(){},
eb:function eb(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
dx:function dx(a){this.b=a},
ez:function ez(a,b,c){this.a=a
this.b=b
this.c=c},
cu:function cu(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
pz(a){throw A.a2(A.kG(a),new Error())},
ac(){throw A.a2(A.mV(""),new Error())},
Q(){throw A.a2(A.kG(""),new Error())},
dt(){var s=new A.fT()
return s.b=s},
fT:function fT(){this.b=null},
c8(a,b,c){},
b2(a){return a},
n2(a,b,c){A.c8(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
jy(a){return new Float32Array(a)},
ef(a){return new Float32Array(A.b2(a))},
jz(a,b,c){A.c8(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Float32Array(a,b,c)},
jA(a){return new Int32Array(a)},
d4(a,b,c){A.c8(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Int32Array(a,b,c)},
kK(a){return new Uint32Array(a)},
jB(a,b,c){A.c8(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
jC(a){return new Uint8Array(a)},
jD(a,b,c){A.c8(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bu(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.eW(b,a))},
o6(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.p6(a,b,c))
if(b==null)return c
return b},
bB:function bB(){},
cl:function cl(){},
d8:function d8(){},
i5:function i5(a){this.a=a},
ee:function ee(){},
ai:function ai(){},
d6:function d6(){},
d7:function d7(){},
cm:function cm(){},
d2:function d2(){},
eg:function eg(){},
d3:function d3(){},
d5:function d5(){},
ej:function ej(){},
d9:function d9(){},
da:function da(){},
bi:function bi(){},
eh:function eh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dy:function dy(){},
dz:function dz(){},
dA:function dA(){},
dB:function dB(){},
jG(a,b){var s=b.c
return s==null?b.c=A.dR(a,"ar",[b.x]):s},
kQ(a){var s=a.w
if(s===6||s===7)return A.kQ(a.x)
return s===11||s===12},
nd(a){return a.as},
b3(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
dY(a){return A.i4(v.typeUniverse,a,!1)},
ca(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.ca(a1,s,a3,a4)
if(r===s)return a2
return A.lc(a1,r,!0)
case 7:s=a2.x
r=A.ca(a1,s,a3,a4)
if(r===s)return a2
return A.lb(a1,r,!0)
case 8:q=a2.y
p=A.cJ(a1,q,a3,a4)
if(p===q)return a2
return A.dR(a1,a2.x,p)
case 9:o=a2.x
n=A.ca(a1,o,a3,a4)
m=a2.y
l=A.cJ(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.jT(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cJ(a1,j,a3,a4)
if(i===j)return a2
return A.ld(a1,k,i)
case 11:h=a2.x
g=A.ca(a1,h,a3,a4)
f=a2.y
e=A.oT(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.la(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cJ(a1,d,a3,a4)
o=a2.x
n=A.ca(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.jU(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.dZ("Attempted to substitute unexpected RTI kind "+a0))}},
cJ(a,b,c,d){var s,r,q,p,o=b.length,n=A.i9(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.ca(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
oU(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.i9(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.ca(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
oT(a,b,c,d){var s,r=b.a,q=A.cJ(a,r,c,d),p=b.b,o=A.cJ(a,p,c,d),n=b.c,m=A.oU(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.eI()
s.a=q
s.b=o
s.c=m
return s},
h(a,b){a[v.arrayRti]=b
return a},
lL(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.pd(s)
return a.$S()}return null},
ph(a,b){var s
if(A.kQ(b))if(a instanceof A.bx){s=A.lL(a)
if(s!=null)return s}return A.cc(a)},
cc(a){if(a instanceof A.e)return A.p(a)
if(Array.isArray(a))return A.a4(a)
return A.jW(J.aF(a))},
a4(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
p(a){var s=a.$ti
return s!=null?s:A.jW(a)},
jW(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.on(a,s)},
on(a,b){var s=a instanceof A.bx?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.nT(v.typeUniverse,s.name)
b.$ccache=r
return r},
pd(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.i4(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iT(a){return A.cb(A.p(a))},
k3(a){var s
if(a instanceof A.J)return A.p8(a.$r,a.b0())
s=a instanceof A.bx?A.lL(a):null
if(s!=null)return s
if(t.dm.b(a))return J.ms(a).a
if(Array.isArray(a))return A.a4(a)
return A.cc(a)},
cb(a){var s=a.r
return s==null?a.r=new A.i3(a):s},
p8(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.dT(v.typeUniverse,A.k3(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.lf(v.typeUniverse,s,A.k3(q[r]))}return A.dT(v.typeUniverse,s,a)},
b4(a){return A.cb(A.i4(v.typeUniverse,a,!1))},
om(a){var s=this
s.b=A.oR(s)
return s.b(a)},
oR(a){var s,r,q,p,o
if(a===t.K)return A.ow
if(A.cd(a))return A.oA
s=a.w
if(s===6)return A.ok
if(s===1)return A.lz
if(s===7)return A.or
r=A.oQ(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cd)){a.f="$i"+q
if(q==="y")return A.ou
if(a===t.m)return A.ot
return A.oz}}else if(s===10){p=A.p5(a.x,a.y)
o=p==null?A.lz:p
return o==null?A.b9(o):o}return A.oi},
oQ(a){if(a.w===8){if(a===t.S)return A.n
if(a===t.i||a===t.q)return A.ov
if(a===t.N)return A.oy
if(a===t.y)return A.aR}return null},
ol(a){var s=this,r=A.oh
if(A.cd(s))r=A.o3
else if(s===t.K)r=A.b9
else if(A.cP(s)){r=A.oj
if(s===t.h6)r=A.o1
else if(s===t.dk)r=A.ib
else if(s===t.fQ)r=A.o_
else if(s===t.cg)r=A.ll
else if(s===t.cD)r=A.o0
else if(s===t.an)r=A.o2}else if(s===t.S)r=A.i
else if(s===t.N)r=A.E
else if(s===t.y)r=A.ax
else if(s===t.q)r=A.dU
else if(s===t.i)r=A.a_
else if(s===t.m)r=A.q
s.a=r
return s.a(a)},
oi(a){var s=this
if(a==null)return A.cP(s)
return A.lO(v.typeUniverse,A.ph(a,s),s)},
ok(a){if(a==null)return!0
return this.x.b(a)},
oz(a){var s,r=this
if(a==null)return A.cP(r)
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aF(a)[s]},
ou(a){var s,r=this
if(a==null)return A.cP(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aF(a)[s]},
ot(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.e)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ly(a){if(typeof a=="object"){if(a instanceof A.e)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
oh(a){var s=this
if(a==null){if(A.cP(s))return a}else if(s.b(a))return a
throw A.a2(A.lp(a,s),new Error())},
oj(a){var s=this
if(a==null||s.b(a))return a
throw A.a2(A.lp(a,s),new Error())},
lp(a,b){return new A.cG("TypeError: "+A.l2(a,A.au(b,null)))},
p2(a,b,c,d){if(A.lO(v.typeUniverse,a,b))return a
throw A.a2(A.nL("The type argument '"+A.au(a,null)+"' is not a subtype of the type variable bound '"+A.au(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
l2(a,b){return A.f4(a)+": type '"+A.au(A.k3(a),null)+"' is not a subtype of type '"+b+"'"},
nL(a){return new A.cG("TypeError: "+a)},
aP(a,b){return new A.cG("TypeError: "+A.l2(a,b))},
or(a){var s=this
return s.x.b(a)||A.jG(v.typeUniverse,s).b(a)},
ow(a){return a!=null},
b9(a){if(a!=null)return a
throw A.a2(A.aP(a,"Object"),new Error())},
oA(a){return!0},
o3(a){return a},
lz(a){return!1},
aR(a){return!0===a||!1===a},
ax(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a2(A.aP(a,"bool"),new Error())},
o_(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a2(A.aP(a,"bool?"),new Error())},
a_(a){if(typeof a=="number")return a
throw A.a2(A.aP(a,"double"),new Error())},
o0(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.aP(a,"double?"),new Error())},
n(a){return typeof a=="number"&&Math.floor(a)===a},
i(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a2(A.aP(a,"int"),new Error())},
o1(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a2(A.aP(a,"int?"),new Error())},
ov(a){return typeof a=="number"},
dU(a){if(typeof a=="number")return a
throw A.a2(A.aP(a,"num"),new Error())},
ll(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.aP(a,"num?"),new Error())},
oy(a){return typeof a=="string"},
E(a){if(typeof a=="string")return a
throw A.a2(A.aP(a,"String"),new Error())},
ib(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a2(A.aP(a,"String?"),new Error())},
q(a){if(A.ly(a))return a
throw A.a2(A.aP(a,"JSObject"),new Error())},
o2(a){if(a==null)return a
if(A.ly(a))return a
throw A.a2(A.aP(a,"JSObject?"),new Error())},
lG(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.au(a[q],b)
return s},
oK(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.lG(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.au(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
lv(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.h([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.l(a4,"T"+(r+q))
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
if(l===8){p=A.oV(a.x)
o=a.y
return o.length>0?p+("<"+A.lG(o,b)+">"):p}if(l===10)return A.oK(a,b)
if(l===11)return A.lv(a,b,null)
if(l===12)return A.lv(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
oV(a){var s=A.lS(a)
if(s!=null)return s
return"minified:"+a},
nU(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
nT(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.i4(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dS(a,5,"#")
q=A.i9(s)
for(p=0;p<s;++p)q[p]=r
o=A.dR(a,b,q)
n[b]=o
return o}else return m},
nS(a,b){return A.lh(a.tR,b)},
nR(a,b){return A.lh(a.eT,b)},
i4(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.le(a,null,b,!1)
r.set(b,s)
return s},
dT(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.le(a,b,c,!0)
q.set(c,r)
return r},
lf(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.jT(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
le(a,b,c,d){return A.nF(A.nz(a,b,c,d))},
bL(a,b){b.a=A.ol
b.b=A.om
return b},
dS(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aW(null,null)
s.w=b
s.as=c
r=A.bL(a,s)
a.eC.set(c,r)
return r},
lc(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.nP(a,b,r,c)
a.eC.set(r,s)
return s},
nP(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cd(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.cP(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.aW(null,null)
q.w=6
q.x=b
q.as=c
return A.bL(a,q)},
lb(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.nN(a,b,r,c)
a.eC.set(r,s)
return s},
nN(a,b,c,d){var s,r
if(d){s=b.w
if(A.cd(b)||b===t.K)return b
else if(s===1)return A.dR(a,"ar",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.aW(null,null)
r.w=7
r.x=b
r.as=c
return A.bL(a,r)},
nQ(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aW(null,null)
s.w=13
s.x=b
s.as=q
r=A.bL(a,s)
a.eC.set(q,r)
return r},
dQ(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
nM(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dR(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dQ(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aW(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bL(a,r)
a.eC.set(p,q)
return q},
jT(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dQ(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aW(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bL(a,o)
a.eC.set(q,n)
return n},
ld(a,b,c){var s,r,q="+"+(b+"("+A.dQ(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aW(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bL(a,s)
a.eC.set(q,r)
return r},
la(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dQ(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dQ(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.nM(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aW(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bL(a,p)
a.eC.set(r,o)
return o},
jU(a,b,c,d){var s,r=b.as+("<"+A.dQ(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.nO(a,b,c,r,d)
a.eC.set(r,s)
return s},
nO(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.i9(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.ca(a,b,r,0)
m=A.cJ(a,c,r,0)
return A.jU(a,n,m,c!==m)}}l=new A.aW(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bL(a,l)},
nz(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
nF(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.nB(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.l7(a,r,l,k,!1)
else if(q===46)r=A.l7(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.c2(a.u,a.e,k.pop()))
break
case 94:k.push(A.nQ(a.u,k.pop()))
break
case 35:k.push(A.dS(a.u,5,"#"))
break
case 64:k.push(A.dS(a.u,2,"@"))
break
case 126:k.push(A.dS(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.nD(a,k)
break
case 38:A.nC(a,k)
break
case 63:p=a.u
k.push(A.lc(p,A.c2(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.lb(p,A.c2(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.nA(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.l8(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.nG(a.u,a.e,o)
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
nB(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
l7(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.nU(s,o.x)[p]
if(n==null)A.C('No "'+p+'" in "'+A.nd(o)+'"')
d.push(A.dT(s,o,n))}else d.push(p)
return m},
nD(a,b){var s,r=a.u,q=A.l6(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dR(r,p,q))
else{s=A.c2(r,a.e,p)
switch(s.w){case 11:b.push(A.jU(r,s,q,a.n))
break
default:b.push(A.jT(r,s,q))
break}}},
nA(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.l6(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.c2(p,a.e,o)
q=new A.eI()
q.a=s
q.b=n
q.c=m
b.push(A.la(p,r,q))
return
case-4:b.push(A.ld(p,b.pop(),s))
return
default:throw A.f(A.dZ("Unexpected state under `()`: "+A.A(o)))}},
nC(a,b){var s=b.pop()
if(0===s){b.push(A.dS(a.u,1,"0&"))
return}if(1===s){b.push(A.dS(a.u,4,"1&"))
return}throw A.f(A.dZ("Unexpected extended operation "+A.A(s)))},
l6(a,b){var s=b.splice(a.p)
A.l8(a.u,a.e,s)
a.p=b.pop()
return s},
c2(a,b,c){if(typeof c=="string")return A.dR(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.nE(a,b,c)}else return c},
l8(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.c2(a,b,c[s])},
nG(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.c2(a,b,c[s])},
nE(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.dZ("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.dZ("Bad index "+c+" for "+b.v(0)))},
lO(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a8(a,b,null,c,null)
r.set(c,s)}return s},
a8(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cd(d))return!0
s=b.w
if(s===4)return!0
if(A.cd(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a8(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.a8(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a8(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a8(a,b.x,c,d,e))return!1
return A.a8(a,A.jG(a,b),c,d,e)}if(s===6)return A.a8(a,p,c,d,e)&&A.a8(a,b.x,c,d,e)
if(q===7){if(A.a8(a,b,c,d.x,e))return!0
return A.a8(a,b,c,A.jG(a,d),e)}if(q===6)return A.a8(a,b,c,p,e)||A.a8(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.Y)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.a8(a,j,c,i,e)||!A.a8(a,i,e,j,c))return!1}return A.lx(a,b.x,c,d.x,e)}if(q===11){if(b===t.Y)return!0
if(p)return!1
return A.lx(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.os(a,b,c,d,e)}if(o&&q===10)return A.ox(a,b,c,d,e)
return!1},
lx(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a8(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.a8(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a8(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a8(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.a8(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
os(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.dT(a,b,r[o])
return A.lk(a,p,null,c,d.y,e)}return A.lk(a,b.y,null,c,d.y,e)},
lk(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a8(a,b[s],d,e[s],f))return!1
return!0},
ox(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a8(a,r[s],c,q[s],e))return!1
return!0},
cP(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.cd(a))if(s!==6)r=s===7&&A.cP(a.x)
return r},
cd(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.U},
lh(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
i9(a){return a>0?new Array(a):v.typeUniverse.sEA},
aW:function aW(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eI:function eI(){this.c=this.b=this.a=null},
i3:function i3(a){this.a=a},
eF:function eF(){},
cG:function cG(a){this.a=a},
np(){var s,r,q
if(self.scheduleImmediate!=null)return A.oX()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cN(new A.fO(s),1)).observe(r,{childList:true})
return new A.fN(s,r,q)}else if(self.setImmediate!=null)return A.oY()
return A.oZ()},
nq(a){self.scheduleImmediate(A.cN(new A.fP(t.O.a(a)),0))},
nr(a){self.setImmediate(A.cN(new A.fQ(t.O.a(a)),0))},
ns(a){t.O.a(a)
A.nJ(0,a)},
nJ(a,b){var s=new A.i0()
s.eF(a,b)
return s},
io(a){return new A.eA(new A.K($.H,a.i("K<0>")),a.i("eA<0>"))},
ie(a,b){a.$2(0,null)
b.b=!0
return b.a},
c7(a,b){A.o4(a,b)},
id(a,b){var s,r=b.$ti
r.i("1/").a(a)
s=b.a
if(r.i("ar<1>").b(a))s.cZ(a)
else s.d1(a)},
ic(a,b){var s=A.ao(a),r=A.bw(a),q=A.lw(s,r)
s=new A.aA(s,r)
r=b.b
q=b.a
if(r)q.bh(s)
else q.bf(s)},
o4(a,b){var s,r,q=new A.ig(b),p=new A.ih(b)
if(a instanceof A.K)a.dI(q,p,t.z)
else{s=t.z
if(a instanceof A.K)a.cG(q,p,s)
else{r=new A.K($.H,t._)
r.a=8
r.c=a
r.dI(q,p,s)}}},
iM(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.H
return r.c8(r,t.cl.a(new A.iN(s)),t.H,t.S,t.z)},
jo(a){var s
if(t.R.b(a)){s=a.gb_()
if(s!=null)return s}return B.o},
kC(a,b){var s
b.a(a)
s=new A.K($.H,b.i("K<0>"))
s.bT(a)
return s},
lw(a,b){var s=$.H
if(s===B.j)return null
s.f9(s,a,b)
return null},
oo(a,b){if($.H!==B.j)A.lw(a,b)
if(t.R.b(a)){b=a.gb_()
if(b==null){A.na(a,B.o)
b=B.o}}else b=B.o
return new A.aA(a,b)},
jN(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.ne()
b.bf(new A.aA(new A.aS(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.dr(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b2()
b.bg(n.a)
A.c1(b,p)
return}b.a^=2
o=b.b
o.b3(o,new A.hy(n,b))},
c1(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.u,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.b1(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.c1(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.H
if(h!==i)$.H=i
else h=null
d=d.c
if((d&15)===8)new A.hC(q,e,n).$0()
else if(o){if((d&1)!==0)new A.hB(q,j).$0()}else if((d&2)!==0)new A.hA(e,q).$0()
if(h!=null)$.H=h
d=q.c
if(d instanceof A.K){p=q.a.$ti
p=p.i("ar<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bq(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.jN(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bq(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
oL(a,b){var s=t.Q
if(s.b(a))return b.c8(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.bp(b,s.a(a),t.z,t.K)
throw A.f(A.jn(a,"onError",u.c))},
oE(){var s,r
for(s=$.cI;s!=null;s=$.cI){$.dX=null
r=s.b
$.cI=r
if(r==null)$.dW=null
s.a.$0()}},
oS(){$.jX=!0
try{A.oE()}finally{$.dX=null
$.jX=!1
if($.cI!=null)$.kk().$1(A.lJ())}},
lH(a){var s=new A.eB(a),r=$.dW
if(r==null){$.cI=$.dW=s
if(!$.jX)$.kk().$1(A.lJ())}else $.dW=r.b=s},
oP(a){var s,r,q,p=$.cI
if(p==null){A.lH(a)
$.dX=$.dW
return}s=new A.eB(a)
r=$.dX
if(r==null){s.b=p
$.cI=$.dX=s}else{q=r.b
s.b=q
$.dX=r.b=s
if(q==null)$.dW=s}},
pv(a){var s=$.H
if(B.j===s){A.k_(B.j,a)
return}A.k_(s,s.bo(s,a,t.H))
return},
pQ(a,b){A.k8(a,"stream",t.K)
return new A.eN(b.i("eN<0>"))},
k0(a){return},
nt(a,b){if(b==null)b=A.p0()
if(t.da.b(b))return a.c8(a,t.Q.a(b),t.z,t.K,t.l)
if(t.d5.b(b))return a.bp(a,t.v.a(b),t.z,t.K)
throw A.f(A.aG("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
oG(a,b){var s=$.H
s.b1(s,a,b)},
oF(){},
oN(a,b){A.oP(new A.iw(a,b))},
k_(a,b){if(B.j!==a)b=a.h9(b,t.H)
A.lH(b)},
fO:function fO(a){this.a=a},
fN:function fN(a,b,c){this.a=a
this.b=b
this.c=c},
fP:function fP(a){this.a=a},
fQ:function fQ(a){this.a=a},
i0:function i0(){},
i1:function i1(a,b){this.a=a
this.b=b},
eA:function eA(a,b){this.a=a
this.b=!1
this.$ti=b},
ig:function ig(a){this.a=a},
ih:function ih(a){this.a=a},
iN:function iN(a){this.a=a},
aA:function aA(a,b){this.a=a
this.b=b},
eD:function eD(){},
dr:function dr(a,b){this.a=a
this.$ti=b},
bo:function bo(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
K:function K(a,b){var _=this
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
eB:function eB(a){this.a=a
this.b=null},
dh:function dh(){},
fz:function fz(a,b){this.a=a
this.b=b},
fA:function fA(a,b){this.a=a
this.b=b},
dN:function dN(){},
hY:function hY(a){this.a=a},
hX:function hX(a){this.a=a},
eC:function eC(){},
cv:function cv(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
cw:function cw(a,b){this.a=a
this.$ti=b},
cx:function cx(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
ds:function ds(){},
fR:function fR(a){this.a=a},
dP:function dP(){},
bG:function bG(){},
c_:function c_(a,b){this.b=a
this.a=null
this.$ti=b},
eE:function eE(){},
b_:function b_(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
hT:function hT(a,b){this.a=a
this.b=b},
eN:function eN(a){this.$ti=a},
fL:function fL(){},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
iw:function iw(a,b){this.a=a
this.b=b},
mW(a,b,c){return b.i("@<0>").U(c).i("jx<1,2>").a(A.p9(a,new A.be(b.i("@<0>").U(c).i("be<1,2>"))))},
S(a,b){return new A.be(a.i("@<0>").U(b).i("be<1,2>"))},
mX(a){return new A.bq(a.i("bq<0>"))},
kH(a){return new A.bq(a.i("bq<0>"))},
jP(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
kJ(a){var s,r
if(A.kb(a))return"{...}"
s=new A.cr("")
try{r={}
B.a.l($.aE,a)
s.a+="{"
r.a=!0
a.aI(0,new A.fg(r,s))
s.a+="}"}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bq:function bq(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bH:function bH(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eL:function eL(a){this.a=a
this.c=this.b=null},
br:function br(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
M:function M(){},
z:function z(){},
fe:function fe(a){this.a=a},
ff:function ff(a){this.a=a},
fg:function fg(a,b){this.a=a
this.b=b},
bk:function bk(){},
dK:function dK(){},
oH(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.ao(r)
q=A.G(String(s),null,null)
throw A.f(q)}q=A.ij(p)
return q},
ij(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.eJ(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.ij(a[s])
return a},
nW(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.mg()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
nV(a,b,c,d){var s=a?$.mf():$.me()
if(s==null)return null
if(0===c&&d===b.length)return A.lg(s,b)
return A.lg(s,b.subarray(c,d))},
lg(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
nX(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
eJ:function eJ(a,b){this.a=a
this.b=b
this.c=null},
hL:function hL(a){this.a=a},
eK:function eK(a){this.a=a},
i7:function i7(){},
i6:function i6(){},
e1:function e1(){},
e3:function e3(){},
ed:function ed(){},
f9:function f9(a){this.a=a},
fK:function fK(){},
i8:function i8(a){this.b=0
this.c=a},
eR:function eR(a){this.a=a
this.b=16
this.c=0},
mJ(a){var s=!0
if(typeof a!="number")s=typeof a=="string"
if(s)A.kA(a)},
kA(a){throw A.f(A.jn(a,"object","Expandos are not allowed on strings, numbers, bools, records or null"))},
pi(a,b){var s=A.kM(a,b)
if(s!=null)return s
throw A.f(A.G(a,null,null))},
lM(a){var s=A.jE(a)
if(s!=null)return s
throw A.f(A.G("Invalid double",a,null))},
mH(a,b){a=A.a2(a,new Error())
if(a==null)a=A.b9(a)
a.stack=b.v(0)
throw a},
b6(a,b,c,d){var s,r=c?J.mO(a,d):J.mN(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
mY(a,b,c){var s,r,q=A.h([],c.i("w<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.P)(a),++r)B.a.l(q,c.a(a[r]))
q.$flags=1
return q},
bA(a,b){var s,r
if(Array.isArray(a))return A.h(a.slice(0),b.i("w<0>"))
s=A.h([],b.i("w<0>"))
for(r=J.bQ(a);r.u();)B.a.l(s,r.gC())
return s},
et(a,b,c){var s,r
A.kP(b,"start")
s=c-b
if(s<0)throw A.f(A.at(c,b,null,"end",null))
if(s===0)return""
r=A.nf(a,b,c)
return r},
nf(a,b,c){var s=a.length
if(b>=s)return""
return A.n9(a,b,c==null||c>s?s:c)},
ep(a){return new A.eb(a,A.kF(a,!1,!0,!1,!1,""))},
kS(a,b,c){var s=J.bQ(b)
if(!s.u())return a
if(c.length===0){do a+=A.A(s.gC())
while(s.u())}else{a+=A.A(s.gC())
while(s.u())a=a+c+A.A(s.gC())}return a},
ne(){return A.bw(new Error())},
f4(a){if(typeof a=="number"||A.aR(a)||a==null)return J.bR(a)
if(typeof a=="string")return JSON.stringify(a)
return A.kN(a)},
mI(a,b){A.k8(a,"error",t.K)
A.k8(b,"stackTrace",t.l)
A.mH(a,b)},
dZ(a){return new A.cQ(a)},
aG(a,b){return new A.aS(!1,null,b,a)},
jn(a,b,c){return new A.aS(!0,a,b,c)},
nb(a){var s=null
return new A.cp(s,s,!1,s,s,a)},
kO(a,b){return new A.cp(null,null,!0,a,b,"Value not in range")},
at(a,b,c,d,e){return new A.cp(b,c,!0,a,d,"Invalid value")},
bj(a,b,c){if(0>a||a>c)throw A.f(A.at(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.at(b,a,c,"end",null))
return b}return c},
kP(a,b){if(a<0)throw A.f(A.at(a,0,null,b,null))
return a},
kD(a,b,c,d){return new A.e7(b,!0,a,d,"Index out of range")},
bY(a){return new A.dk(a)},
l0(a){return new A.ex(a)},
aY(a){return new A.bD(a)},
aT(a){return new A.e2(a)},
G(a,b,c){return new A.ag(a,b,c)},
mM(a,b,c){var s,r
if(A.kb(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.h([],t.s)
B.a.l($.aE,a)
try{A.oB(a,s)}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}r=A.kS(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ju(a,b,c){var s,r
if(A.kb(a))return b+"..."+c
s=new A.cr(b)
B.a.l($.aE,a)
try{r=s
r.a=A.kS(r.a,a,", ")}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
oB(a,b){var s,r,q,p,o,n,m,l=a.gG(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.u())return
s=A.A(l.gC())
B.a.l(b,s)
k+=s.length+2;++j}if(!l.u()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gC();++j
if(!l.u()){if(j<=4){B.a.l(b,A.A(p))
return}r=A.A(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gC();++j
for(;l.u();p=o,o=n){n=l.gC();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.l(b,"...")
return}}q=A.A(p)
r=A.A(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.l(b,m)
B.a.l(b,q)
B.a.l(b,r)},
ek(a,b,c,d){var s
if(B.l===c){s=J.az(a)
b=J.az(b)
return A.fF(A.bl(A.bl($.f1(),s),b))}if(B.l===d){s=J.az(a)
b=J.az(b)
c=J.az(c)
return A.fF(A.bl(A.bl(A.bl($.f1(),s),b),c))}s=J.az(a)
b=J.az(b)
c=J.az(c)
d=J.az(d)
d=A.fF(A.bl(A.bl(A.bl(A.bl($.f1(),s),b),c),d))
return d},
n5(a){var s,r,q=$.f1()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.P)(a),++r)q=A.bl(q,J.az(a[r]))
return A.fF(q)},
R:function R(){},
cQ:function cQ(a){this.a=a},
bm:function bm(){},
aS:function aS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cp:function cp(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
e7:function e7(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dk:function dk(a){this.a=a},
ex:function ex(a){this.a=a},
bD:function bD(a){this.a=a},
e2:function e2(a){this.a=a},
el:function el(){},
dg:function dg(){},
hd:function hd(a){this.a=a},
ag:function ag(a,b,c){this.a=a
this.b=b
this.c=c},
m:function m(){},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
aj:function aj(){},
e:function e(){},
eO:function eO(){},
fy:function fy(){this.b=this.a=0},
cr:function cr(a){this.a=a},
e5:function e5(a,b,c){this.a=a
this.b=b
this.$ti=c},
fl:function fl(a){this.a=a},
o5(a,b,c){t.Z.a(a)
if(A.i(c)>=1)return a.$1(b)
return a.$0()},
bN(a,b,c,d){return d.a(a[b].apply(a,c))},
eX(a,b){var s=new A.K($.H,b.i("K<0>")),r=new A.dr(s,b.i("dr<0>"))
a.then(A.cN(new A.j4(r,b),1),A.cN(new A.j5(r),1))
return s},
j4:function j4(a,b){this.a=a
this.b=b},
j5:function j5(a){this.a=a},
ch(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bj(b,c,B.b.a0(a.byteLength,s))
return J.mk(B.h.gcl(a),a.byteOffset+b*s,(c-b)*s)},
cs(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bj(b,c,B.b.a0(a.byteLength,s))
return J.mm(J.mq(a),a.byteOffset+b*s,(c-b)*s)},
e4:function e4(){},
jQ(a,b){var s=b>0&&b<=1024?A.b6(b,null,!1,t.gY):null
return new A.eM(a,b,s,b<=0||b>1024?A.S(t.S,t.W):null)},
mv(){var s,r,q,p,o=new Uint32Array(256)
for(s=0;s<256;++s){for(r=s,q=0;q<8;++q){p=r>>>1
r=(r&1)!==0?(3988292384^p)>>>0:p}o[s]=r}return o},
mu(a){var s,r,q,p,o=new Uint32Array(2048)
B.k.A(o,0,256,a)
for(s=0;s<256;++s){r=a[s]
for(q=1;q<8;++q){r=(a[r&255]^r>>>8)>>>0
p=(q<<8|s)>>>0
if(!(p<2048))return A.a(o,p)
o[p]=r}}return o},
ks(a,b,c){var s,r,q,p,o,n,m,l,k=$.ke(),j=b+c,i=4294967295
if(c>=16){s=A.ch(a,b,j)
r=(c&4294967288)>>>0
for(q=0;q<r;){p=s.getUint32(q,!0)^i
o=s.getUint32(q+4,!0)
i=k[1792+(p&255)]^k[1536+(p>>>8&255)]^k[1280+(p>>>16&255)]^k[1024+(p>>>24&255)]^k[768+(o&255)]^k[512+(o>>>8&255)]^k[256+(o>>>16&255)]^k[o>>>24&255]
q+=8}n=b+q}else n=b
for(m=a.length;n<j;n=l){l=n+1
if(!(n<m))return A.a(a,n)
i=k[(i^a[n])&255]^i>>>8}return(i^4294967295)&2147483647},
L(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jp(a,b){return(B.b.dA(a,b)|B.b.az(a,32-b))>>>0},
mx(a,b,c,d){var s,r,q,p,o,n,m,l=3266489917,k=d?1367130551:0,j=(2654435761^c^k)>>>0,i=b+c,h=(c&4294967292)>>>0
if(c>=16){s=A.ch(a,b,i)
for(r=0;r<h;){k=j+A.L(s.getUint32(r,!0),l)>>>0
j=A.L((k<<17|k>>>15)>>>0,668265263)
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
m=j+A.L((p|o<<8|n<<16|a[m]<<24)>>>0,l)>>>0
j=A.L((m<<17|m>>>15)>>>0,668265263)
q+=4}}for(k=a.length;q<i;){if(!(q<k))return A.a(a,q)
p=j+A.L(a[q],374761393)>>>0
j=A.L((p<<11|p>>>21)>>>0,2654435761);++q}j=A.L((j^j>>>15)>>>0,2246822519)
j=A.L((j^j>>>13)>>>0,l)
return(j^j>>>16)>>>0},
mw(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=2654435761,b=3266489917,a=668265263,a0=a7?1367130551:0,a1=(2654435761^a6^a0)>>>0,a2=$.ke(),a3=(a6&4294967288)>>>0,a4=4294967295
if(a6>=16){s=A.ch(a5,0,a6)
for(r=0;r<a3;){q=s.getUint32(r,!0)
p=s.getUint32(r+4,!0)
o=q^a4
a4=a2[1792+(o&255)]^a2[1536+(o>>>8&255)]^a2[1280+(o>>>16&255)]^a2[1024+(o>>>24&255)]^a2[768+(p&255)]^a2[512+(p>>>8&255)]^a2[256+(p>>>16&255)]^a2[p>>>24&255]
a0=a1+A.L(q,b)>>>0
a0=A.L((a0<<17|a0>>>15)>>>0,a)+A.L(p,b)>>>0
a1=A.L((a0<<17|a0>>>15)>>>0,a)
r+=8}n=r+4
if(n<=a6){m=s.getUint32(r,!0)
a4=a2[(a4^m&255)&255]^a4>>>8
a4=a2[(a4^m>>>8&255)&255]^a4>>>8
a4=a2[(a4^m>>>16&255)&255]^a4>>>8
a4=a2[(a4^m>>>24&255)&255]^a4>>>8
a1=A.L(A.jp(a1+A.L(m,b)>>>0,17),a)
r=n}for(a0=a5.length;r<a6;r=n){n=r+1
if(!(r<a0))return A.a(a5,r)
l=a5[r]
a4=a2[(a4^l)&255]^a4>>>8
k=a1+A.L(l,374761393)>>>0
a1=A.L((k<<11|k>>>21)>>>0,c)}}else{j=(a6&4294967292)>>>0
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
k=a1+A.L((i|h<<8|g<<16|f<<24)>>>0,b)>>>0
a1=A.L((k<<17|k>>>15)>>>0,a)
r+=4}for(;r<a6;r=n){n=r+1
if(!(r<a0))return A.a(a5,r)
l=a5[r]
a4=a2[(a4^l)&255]^a4>>>8
k=a1+A.L(l,374761393)>>>0
a1=A.L((k<<11|k>>>21)>>>0,c)}}e=(a4^4294967295)&2147483647
a1=A.L((a1^a1>>>15)>>>0,2246822519)
a1=A.L((a1^a1>>>13)>>>0,b)
a1=(a1^a1>>>16)>>>0
a0=a7?2147483648:0
d=(e&2147483647|a0)>>>0
return new A.aM(e,d,d===0&&a1===0?1:a1)},
kt(a,b,c,d,e){var s=e?2147483648:0,r=(a&2147483647|s)>>>0,q=A.mx(b,c,d,e)
return new A.W(r,r===0&&q===0?1:q)},
ku(a,b,c,d){var s=A.jp(A.L((a^c)>>>0,2246822519),13),r=A.jp(A.L((b^d)>>>0,3266489917),17)
s=A.L(s+r>>>0,668265263)
return new A.W(s,A.L((r^s>>>16)>>>0,374761393))},
hU:function hU(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=0},
c3:function c3(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.x=null},
eM:function eM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.f=_.e=0},
f3:function f3(a,b,c,d,e,f,g,h){var _=this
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
_.k2=_.k1=0},
kI(a,b,c){var s,r,q
for(s=b;s<c;s=r){r=s+65536
q=r<c?r:c
B.h.A(a,s,q,$.lX())}},
mZ(a){if(a<=4096)return 10
if(a<=65536)return 12
return 14},
n_(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
if(b8<0||b8>b7.length)throw A.f(A.at(b8,0,b7.length,"srcLength",null))
if(b8===0)return 0
s=c1>=0?c1:b9.length
r=0
q=0
if(b8>=13){p=A.mZ(b8)
o=32-p
B.e.A(c0,0,B.b.dA(1,p),$.lW())
n=A.ch(b7,0,b8)
m=b8-12
l=b8-5
k=l-4
j=B.b.az(n.getUint32(0,!0)*2654435761>>>0,o)
c0.$flags&2&&A.c(c0)
if(!(j<16384))return A.a(c0,j)
c0[j]=0
i=n.getUint32(1,!0)
h=B.b.az(i*2654435761>>>0,o)
A:for(j=b7.length,g=b9.$flags|0,f=1;;){e=f
d=1
c=64
do{b=e+d
d=c>>>6;++c
if(b>m)break A
a=n.getUint32(b,!0)
a0=B.b.az(a*2654435761>>>0,o)
if(!(h>=0&&h<16384))return A.a(c0,h)
a1=c0[h]
c0[h]=e
if(a1<0||e-a1>65535||n.getUint32(a1,!0)!==i){e=b
h=a0
i=a
continue}else break}while(!0)
f=e
for(;;){a2=!1
if(f>q)if(a1>0){a2=f-1
if(!(a2>=0&&a2<j))return A.a(b7,a2)
a2=b7[a2]
a3=a1-1
if(!(a3<j))return A.a(b7,a3)
a3=a2===b7[a3]
a2=a3}if(!a2)break;--f;--a1}for(;;){if(!!0){h=a0
i=a
break}a4=f-q
a5=r+1
if(a5+B.b.O(a4,255)+1+a4+2>s)return-1
a2=a4>=15
a6=(a2?15:a4)<<4
if(a2){a7=a4-15
for(;a7>=255;a5=a8){a8=a5+1
g&2&&A.c(b9)
if(!(a5>=0&&a5<b9.length))return A.a(b9,a5)
b9[a5]=255
a7-=255}a8=a5+1
g&2&&A.c(b9)
if(!(a5>=0&&a5<b9.length))return A.a(b9,a5)
b9[a5]=a7
a5=a8}if(a4>=8){a8=a5+a4
B.h.P(b9,a5,a8,b7,q)
a5=a8}else for(a9=0;a9<a4;++a9,a5=a8){a8=a5+1
a2=q+a9
if(!(a2>=0&&a2<j))return A.a(b7,a2)
a2=b7[a2]
g&2&&A.c(b9)
if(!(a5>=0&&a5<b9.length))return A.a(b9,a5)
b9[a5]=a2}b0=f-a1
a8=a5+1
g&2&&A.c(b9)
a2=b9.length
if(!(a5>=0&&a5<a2))return A.a(b9,a5)
b9[a5]=b0&255
a5=a8+1
a3=B.b.I(b0,8)
if(!(a8>=0&&a8<a2))return A.a(b9,a8)
b9[a8]=a3&255
b1=a1+4
b2=f+4
for(;;){if(!(b2<=k&&n.getUint32(b2,!0)===n.getUint32(b1,!0)))break
b2+=4
b1+=4}for(;;){if(b2<l){if(!(b2>=0&&b2<j))return A.a(b7,b2)
a3=b7[b2]
if(!(b1>=0&&b1<j))return A.a(b7,b1)
a3=a3===b7[b1]}else a3=!1
if(!a3)break;++b2;++b1}b3=b2-f-4
if(b3>=15){a6=(a6|15)>>>0
a7=b3-15
if(a5+(B.b.O(a7,255)+1)>=s)return-1
for(;a7>=255;a5=a8){a8=a5+1
if(!(a5>=0&&a5<a2))return A.a(b9,a5)
b9[a5]=255
a7-=255}a8=a5+1
if(!(a5>=0&&a5<a2))return A.a(b9,a5)
b9[a5]=a7
a5=a8}else a6=(a6|b3)>>>0
if(!(r>=0&&r<a2))return A.a(b9,r)
b9[r]=a6
if(b2>m){q=b2
r=a5
break A}a2=b2-2
a3=B.b.az(n.getUint32(a2,!0)*2654435761>>>0,o)
if(!(a3<16384))return A.a(c0,a3)
c0[a3]=a2
b4=n.getUint32(b2,!0)
b5=B.b.az(b4*2654435761>>>0,o)
if(!(b5<16384))return A.a(c0,b5)
a1=c0[b5]
c0[b5]=b2
if(a1<0||b2-a1>65535||n.getUint32(a1,!0)!==b4){f=b2+1
i=n.getUint32(f,!0)
h=B.b.az(i*2654435761>>>0,o)
q=b2
r=a5
break}f=b2
q=f
r=a5}}}b6=b8-q
j=b6>=15
g=r+(1+(j?B.b.O(b6-15,255)+1:0)+b6)
if(g>s||g>b9.length)return-1
a5=r+1
g=b9.$flags|0
if(j){g&2&&A.c(b9)
j=b9.length
if(!(r>=0&&r<j))return A.a(b9,r)
b9[r]=240
a7=b6-15
for(r=a5;a7>=255;r=a5){a5=r+1
if(!(r>=0&&r<j))return A.a(b9,r)
b9[r]=255
a7-=255}a5=r+1
if(!(r>=0&&r<j))return A.a(b9,r)
b9[r]=a7
r=a5}else{g&2&&A.c(b9)
if(!(r>=0&&r<b9.length))return A.a(b9,r)
b9[r]=b6<<4>>>0
r=a5}j=r+b6
B.h.P(b9,r,j,b7,q)
return j},
n0(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
if(b3<0||b2+b3>b1.length||b5<0||b5>b4.length)throw A.f(A.nb("Invalid LZ4 slice bounds"))
if(b3===0){if(b5!==0)throw A.f(B.P)
return 0}s=b2+b3
for(r=b4.length,q=b4.$flags|0,p=b1.length,o=b2,n=0;o<s;){m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
l=b1[o]
k=l>>>4
if(k===15)for(o=m;;o=m){if(o>=s)throw A.f(B.Q)
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
j=b1[o]
k+=j
if(j!==255){o=m
break}}else o=m
m=o+k
if(m>s||n+k>b5)throw A.f(B.O)
i=n+k
if(k>=8){B.h.P(b4,n,i,b1,o)
n=i
o=m}else for(;n<i;n=h,o=m){h=n+1
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
g=b1[o]
q&2&&A.c(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}if(o>=s)break
m=o+2
if(m>s)throw A.f(B.K)
if(!(o>=0&&o<p))return A.a(b1,o)
g=b1[o]
f=o+1
if(!(f<p))return A.a(b1,f)
e=(g|b1[f]<<8)>>>0
if(e<=0||e>n)throw A.f(B.L)
g=l&15
d=g+4
if(g===15)for(o=m;;o=m){if(o>=s)throw A.f(B.R)
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
j=b1[o]
d+=j
if(j!==255){o=m
break}}else o=m
i=n+d
if(i>b5)throw A.f(B.S)
c=n-e
if(e>=d){if(d>=8)B.h.P(b4,n,i,b4,c)
else for(b=0;b<d;++b){g=n+b
f=c+b
if(!(f>=0&&f<r))return A.a(b4,f)
f=b4[f]
q&2&&A.c(b4)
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
if((a|a0|a1|a2)===0){A.kI(b4,n,i)
n=i}else if(d<=32){a3=n+((d&4294967292)>>>0)
while(n<a3){q&2&&A.c(b4)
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
q&2&&A.c(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}}else{for(b=0;b<16;b+=4){g=n+b
q&2&&A.c(b4)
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
B.h.P(b4,g,g+a7,b4,n)
a5+=a7}n=i}}else if(e===1){if(!(c>=0&&c<r))return A.a(b4,c)
a8=b4[c]
if(a8===0){A.kI(b4,n,i)
n=i}else if(d<=32)for(;n<i;n=h){h=n+1
q&2&&A.c(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=a8}else{for(b=0;b<16;++b){g=n+b
q&2&&A.c(b4)
if(!(g>=0&&g<r))return A.a(b4,g)
b4[g]=a8}for(a5=16;a5<d;){a6=d-a5
a7=a5<a6?a5:a6
g=n+a5
B.h.P(b4,g,g+a7,b4,n)
a5+=a7}n=i}}else if(d>32){a9=e>=16?e:B.b.a0(16+e-1,e)*e
b0=a9<d?a9:d
for(a5=0;a5<b0;){g=n+a5
f=c+a5
if(!(f>=0&&f<r))return A.a(b4,f)
f=b4[f]
q&2&&A.c(b4)
if(!(g>=0&&g<r))return A.a(b4,g)
b4[g]=f;++a5}while(a5<d){a6=d-a5
a7=a5<a6?a5:a6
g=n+a5
B.h.P(b4,g,g+a7,b4,n)
a5+=a7}n=i}else for(;n<i;c=a4,n=h){h=n+1
a4=c+1
if(!(c>=0&&c<r))return A.a(b4,c)
g=b4[c]
q&2&&A.c(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}}if(n!==b5)throw A.f(A.G("LZ4 decoded "+n+" bytes, expected "+b5,null,null))
return n},
fd:function fd(a,b){this.a=a
this.b=b
this.c=0},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o7(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.k.A(a,0,b,$.ko())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.k.A(a,s,q,$.ko())}},
iX(a){var s=0,r=A.io(t.H),q,p,o,n,m
var $async$iX=A.iM(function(b,c){if(b===1)return A.ic(c,r)
for(;;)switch(s){case 0:n=A
m=A
s=2
return A.c7(A.eX(A.q(v.G.WebAssembly.instantiate(a)),t.m),$async$iX)
case 2:o=n.q(m.q(c.instance).exports)
for(q=0;q<16;++q){p=B.a0[q]
if(!(typeof o[p]==="function"))throw A.f(A.aY("Missing FastLottie Wasm function: "+p))}o._initialize()
if(t.a.a(A.q(o.memory).buffer).byteLength===0)throw A.f(A.aY("FastLottie Wasm memory is empty"))
$.k=o
return A.id(null,r)}})
return A.ie($async$iX,r)},
aQ(a){var s,r,q=$.k
q.toString
s=a===0?1:a
r=A.i(q.malloc(s))>>>0
if(r===0)throw A.f(A.aY("Could not allocate "+a+" Wasm bytes"))
B.h.ag(A.jD(t.a.a(A.q($.k.memory).buffer),r,a),0,a,0)
return r},
ei(a){var s=new A.aI(!0,a,null,null),r=$.k!=null
if(r)s.c=A.aQ(a*4)
else s.d=new Uint32Array(a)
return s},
bP(a,b){var s
if(b<=0)return
s=a.b
if(b>s)throw A.f(A.at(b,0,s,"count",null))
s=a.c
if(s!=null){$.a1=$.a1+1
$.k.fastlottie_clear_pixels(s,b)}else A.o7(a.gt(),b)},
pw(a,b,c,d,e,f,g){var s,r,q,p=a.c
if(p!=null&&e.b!=null&&d>0&&f>=0&&f*2<=e.a){if(f===0)return!0
$.a1=$.a1+1
s=$.k
s.toString
r=a.b
q=e.b
q.toString
A.bN(s,"fastlottie_fill_solid_spans_v2",[p,r,b,c,d,q,f,g],t.H)
return!0}return!1},
lP(a,b,c,d,e,f,g){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||c<=0||b<0||d.b<e*f||b+(f-1)*c+e>a.b)return!1
$.a1=$.a1+1
s=$.k
s.toString
A.bN(s,"fastlottie_blend_rect",[r,b,c,q,e,f,g],t.H)
return!0},
pn(a,b,c,d,e,f,g,h){if(h>=255)return A.lP(a,b,c,d,e,f,g)
return!1},
po(a,b,c,d,e,f,g,h){var s,r=a.c,q=e.b
if(r==null||q==null||d<=0||f<0||f*2>e.a)return!1
if(f===0)return!0
$.a1=$.a1+1
s=$.k
s.toString
A.bN(s,"fastlottie_blend_solid_v2",[r,a.b,b,c,d,q,f,g,h],t.H)
return!0},
pr(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||i<=0||j<=0||c<=0||b<0||g<0||h<0||g+i>e||h+j>f||d.b<e*f||b+(j-1)*c+i>a.b)return!1
$.a1=$.a1+1
s=$.k
s.toString
A.bN(s,"fastlottie_inner_shadow",[r,b,c,q,e,f,g,h,i,j,k,l,m,n,o,p],t.H)
return!0},
pq(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2,a3,a4,a5){var s,r,q,p,o=a.c
if(o==null||e.b==null||g.c==null||d<=0||f<0||f*2>e.a||g.b<1024)return!1
if(f===0)return!0
$.a1=$.a1+1
s=$.k
s.toString
r=a.b
q=e.b
q.toString
p=g.c
p.toString
A.bN(s,"fastlottie_gradient_spans_v2",[o,r,b,c,d,q,f,p,h,i,j?1:0,k,l,m,n,a0,a1,a2,a3,a4,a5],t.H)
return!0},
pp(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q=a.c,p=e.c,o=f.c,n=!0
if(q!=null)if(p!=null)if(o!=null)if(g>0)if(h>0)if(d>0)if(i>=b)if(j>=c){n=g*h
n=e.b<n||f.b<n}if(n)return!1
n=i-b
if((j-c)*d+n<0||(j+h-1-c)*d+n+g>a.b)return!1
$.a1=$.a1+1
n=$.k
n.toString
s=a.b
r=k?1:0
A.bN(n,"fastlottie_composite_matte",[q,s,b,c,d,p,o,g,h,i,j,r,l?1:0],t.H)
return!0},
n4(){var s,r=$.k==null
if(r)return null
s=A.i($.k.fl_dense_new())
return s!==0?new A.fh(s,A.aQ(16)):null},
n3(){var s,r=$.fi
if(r!=null){$.d1=$.d1+1
return r}s=A.n4()
if(s==null)return null
$.fi=s
$.d1=1
return s},
bh:function bh(a){this.a=a
this.c=this.b=null},
aI:function aI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fh:function fh(a,b){var _=this
_.a=a
_.b=b
_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
fk:function fk(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fj:function fj(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
bt(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
while(a instanceof A.N)a=a.a
if(a instanceof A.Z){s=a.c
if(!s.gaq()){r=a5.dc(a7)
A.cH(s,b,c,d,e,a0,a1,a2,r)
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
A.bt(s[k],b,q,p,o,n,m,l,a3,a4,a5,a6,j)}return}if(a instanceof A.aO){i=A.oe(a.a,a.b,b,A.jY(c,d,e,a0,a3),a5,a6,a7)
if(i!=null&&i.r>0)a4.ac(i,c,d,e,a0,a1,a2)
return}if(a instanceof A.aw){s=a.a
j=s.length
if(j===0)return
h=a.b
if(h===1){for(k=0;k<s.length;++k)A.bt(s[k],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(j===1){if(h===3||h===4)return
if(0>=j)return A.a(s,0)
A.bt(s[0],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(a.ga7())g=a5.fX(a,b,a6,a7)
else{g=a5.eL(a7)
A.lj(a,b,A.jY(c,d,e,a0,a3),g,a5,a6,a7)}if(g.r>0)a4.ac(g,c,d,e,a0,a1,a2)
return}if(a.ga7()){a4.ac(a5.dE(a,b),c,d,e,a0,a1,a2)
return}if(c===1&&d===0&&e===0&&a0===1&&a1===0&&a2===0)A.il(a,b,a3,a4)
else{f=a5.fx
f.j(0)
A.il(a,b,A.jY(c,d,e,a0,a3),f)
a4.ac(f,c,d,e,a0,a1,a2)}},
jY(a,b,c,d,e){var s=Math.max(a*a+b*b,c*c+d*d)
return s<=1e-12?e:e/s},
lu(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b7.e,b4=b3.n(b8),b5=b4.length,b6=b5/6|0
if(b6===0)return
s=b7.f
r=b7.r
if(r.length!==0){q=b3.b.a
if(b8<=B.f.ga4(q)){p=B.a.ga4(r).a
s=p}else if(b8>=B.f.gai(q)){p=B.a.gai(r).a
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
c0.q(k*e+i*d+g,j*e+h*d+f)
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
if(b3)c0.q(r+g,q+f)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
a6=b4[b]+a0
b3=b+1
if(!(b3<b5))return A.a(b4,b3)
a7=b4[b3]+a1
a8=a4+a2
a9=a5+a3
c0.W(k*e+i*d+g,j*e+h*d+f,k*a6+i*a7+g,j*a6+h*a7+f,k*a8+i*a9+g,j*a8+h*a9+f,r+g,q+f,b9)}}}else{if(0>=b5)return A.a(b4,0)
e=b4[0]
if(1>=b5)return A.a(b4,1)
d=b4[1]
c0.q(e,d)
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
if(Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001)c0.q(a4,a5)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
b3=b4[b]
r=b+1
if(!(r<b5))return A.a(b4,r)
c0.W(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}else{b3=(p?0:b6-1)*6
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
e=b4[b3];++b3
if(!(b3<b5))return A.a(b4,b3)
d=b4[b3]
c0.q(e,d)
for(c=1;c<=l;++c,d=a5,e=a4){b0=b6-c
if(p){b1=B.b.a_(b0+1,b6)
b2=B.b.a_(b0,b6)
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
if(Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001)c0.q(a4,a5)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
b3=b4[b]
r=b+1
if(!(r<b5))return A.a(b4,r)
c0.W(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}c0.a3()},
lj(a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a3.j(0)
s=a0.a
r=s.length
if(r===0)return
if(0>=r)return A.a(s,0)
r=a6+1
A.bt(s[0],a1,1,0,0,1,0,0,a2,a3,a4,a5,r)
if(s.length===1){s=a0.b
if(s===3||s===4)a3.j(0)
return}q=a4.eM(a6)
p=a4.eN(a6)
o=a4.k3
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
o=a4.k3=new A.fo(n,m,l,k,j,i,h,g,f,new Uint8Array(256),A.h([],e),A.h([],e),A.h([],t.gy),A.h([],d),A.h([],d),A.h([],d),A.S(c,b),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.S(c,b),A.h([],e),A.h([],e),A.h([],t.f7),A.h([],t.gL),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],d),A.h([],d),A.h([],d),A.h([],e))}for(n=a0.b,m=n!==3,l=n===4,k=n!==2,j=n===5,a=1;a<s.length;++a){if(a3.r===0)i=!m||l
else i=!1
if(i)break
q.w=q.r=q.f=0
q.x=!1
A.bt(s[a],a1,1,0,0,1,0,0,a2,q,a4,a5,r)
p.w=p.r=p.f=0
p.x=!1
if(!A.p1(a3,q,n,p,o)){if(!k||j)a3.ac(q,1,0,0,1,0,0)
continue}a3.w=a3.r=a3.f=0
a3.x=!1
a3.ac(p,1,0,0,1,0,0)}},
il(a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(a3 instanceof A.an){A.lu(a3,a4,a5,a6,null)
return}if(a3 instanceof A.b0){a6.a5(!0)
s=a6.gh7()
a3.ff(a4,s,s,new A.im(a6,a5),a6.ghj())
return}if(a3 instanceof A.aL){r=a3.r.n(a4)
q=a3.w.n(a4)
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
a6.q(p,s)
j=p+l
i=p+n
h=o-k
g=o+k
f=o+m
e=p-l
d=p-n
if(!a3.f){a6.W(p,s,j,s,i,h,i,o,a5)
a6.W(i,o,i,g,j,f,p,f,a5)
a6.W(p,f,e,f,d,g,d,o,a5)
a6.W(d,o,d,h,e,s,p,s,a5)}else{a6.W(p,s,e,s,d,h,d,o,a5)
a6.W(d,o,d,g,e,f,p,f,a5)
a6.W(p,f,j,f,i,g,i,o,a5)
a6.W(i,o,i,h,j,s,p,s,a5)}a6.a3()
return}s=a3.x.n(a4)
if(0>=s.length)return A.a(s,0)
c=B.c.F(s[0],0,Math.min(Math.abs(n),Math.abs(m)))
if(c<=0.0001){a6.a5(!0)
s=p+n
j=o-m
a6.q(s,j)
i=o+m
h=p-n
if(!a3.f){a6.q(s,i)
a6.q(h,i)
a6.q(h,j)}else{a6.q(h,j)
a6.q(h,i)
a6.q(s,i)}a6.a3()
return}b=c*0.5522847498307936
a6.a5(!0)
s=p+n
j=o-m
i=j+c
a6.q(s,i)
h=o+m
g=s-c
f=p-n
e=i-b
d=h-c
a=g+b
a0=f+c
if(!a3.f){a6.q(s,d)
a1=d+b
a6.W(s,d,s,a1,a,h,g,h,a5)
a6.q(a0,h)
a2=a0-b
a6.W(a0,h,a2,h,f,a1,f,d,a5)
a6.q(f,i)
a6.W(f,i,f,e,a2,j,a0,j,a5)
a6.q(g,j)
a6.W(g,j,a,j,s,e,s,i,a5)}else{a6.W(s,i,s,e,a,j,g,j,a5)
a6.q(a0,j)
a1=a0-b
a6.W(a0,j,a1,j,f,e,f,i,a5)
a6.q(f,d)
i=d+b
a6.W(f,d,f,i,a1,h,a0,h,a5)
a6.q(g,h)
a6.W(g,h,a,h,s,i,s,d,a5)}a6.a3()}},
oe(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=c.length
if(a0>=b)return null
s=a.b.n(a1)
if(0>=s.length)return A.a(s,0)
r=B.c.F(s[0],0,100)/100
s=a.c.n(a1)
if(0>=s.length)return A.a(s,0)
q=B.c.F(s[0],0,100)/100
p=Math.abs(q-r)
if(p<0.000001)return null
if(!(a0<c.length))return A.a(c,a0)
o=c[a0]
n=a3.eQ(a4)
s=a4+1
A.bt(o,a1,1,0,0,1,0,0,a2,n,a3,s,a5)
if(p>=0.999999)return n
m=Math.min(r,q)
l=a.d.n(a1)
if(0>=l.length)return A.a(l,0)
k=B.c.a_(m+l[0]/360,1)
j=k+p
if(!a.e){i=A.lB(o,a1,a2,a3,n,s,a5)
h=0}else{g=a3.fg(a4,a,a1,a2)
if(g==null){g=a3.eO(a4,b+1)
g.$flags&2&&A.c(g)
m=g.length
if(0>=m)return A.a(g,0)
g[0]=0
for(f=0,e=0;e<b;){if(!(e<c.length))return A.a(c,e)
l=c[e]
f+=A.lB(l,a1,a2,a3,e===a0?n:null,s,a5);++e
if(!(e<m))return A.a(g,e)
g[e]=f}a3.fF(a4,a,a1,a2)}c=g.length
if(!(b<c))return A.a(g,b)
i=g[b]
if(!(a0<c))return A.a(g,a0)
h=g[a0]}d=a3.eP(a4)
c=a3.RG
A.ls(n,k*i-h,Math.min(j,1)*i-h,d,c)
if(j>1)A.ls(n,-h,(j-1)*i-h,d,c)
return d},
lB(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i,h
if(a.ga7()){s=d.fh(a)
if(s!=null)return s}r=A.dt()
if(e!=null)r.scv(e)
else{r.scv(d.eK(f))
A.bt(a,b,1,0,0,1,0,0,c,r.aP(),d,f,g)}q=0
p=0
for(;;){o=r.b
if(o===r)A.C(A.a6(""))
if(!(p<o.r))break
A:{n=o.c
if(!(p<n.length))return A.a(n,p)
m=n[p]
o=o.d
if(!(p<o.length))return A.a(o,p)
l=o[p]
if(l-m<2)break A
for(k=m+1;k<l;++k){o=r.b
if(o===r)A.C(A.a6(""))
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
if(o===r)A.C(A.a6(""))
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
q+=Math.sqrt(n*n+o*o)}}++p}if(a.ga7()){o=d.bA
o.D(0,a)
if(o.a>=256)o.D(0,new A.a3(o,o.$ti.i("a3<1>")).ga4(0))
n=d.ay
n.toString
o.m(0,a,new A.af(n,q,t.b_))}return q},
ls(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
k=a7.aF(l+1)
k.$flags&2&&A.c(k)
q=k.length
if(0>=q)return A.a(k,0)
k[0]=0
for(j=0;j<l;j=h){i=p+j
h=j+1
g=p+B.b.a_(h,n)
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
a6.q(q,f[a2])}a6.a3()}else A.lr(a3,p,n,m,k,l,a0,a1,a6)
s+=a
if(s>=a5)break}},
lr(a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5-1
for(s=a4.length,r=0;r<a;){q=B.b.I(r+a,1)
p=q+1
if(!(p<s))return A.a(a4,p)
if(a4[p]<=a6)r=p
else a=q}a8.a5(!1)
o=a1+r
p=r+1
n=a1+B.b.a_(p,a2)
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
a8.q(j+(p-j)*k,h+(m[n]-h)*k)
for(g=r;g<a5;g=f){f=g+1
if(!(f<s))return A.a(a4,f)
e=a4[f]
d=a1+g
c=a1+B.b.a_(f,a2)
if(a7<=e+1e-9){if(!(g<s))return A.a(a4,g)
p=a4[g]
b=e-p
s=b<=1e-12?0:B.c.F((a7-p)/b,0,1)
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
a8.q(j+(p-j)*s,h+(m[c]-h)*s)
break}p=a0.a
if(!(c>=0&&c<p.length))return A.a(p,c)
p=p[c]
m=a0.b
if(!(c<m.length))return A.a(m,c)
a8.q(p,m[c])}a8.a3()},
nZ(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=b2.a,a9=a8.length,b0=b2.c
for(s=0,r=0;r<a9;++r){q=(r&1)===0?0.01:0.1
if(!(r<a8.length))return A.a(a8,r)
p=a8[r].n(b3)
if(0>=p.length)return A.a(p,0)
o=Math.max(q,p[0])
b0.$flags&2&&A.c(b0)
if(!(r<b0.length))return A.a(b0,r)
b0[r]=o
s+=o}if(s<=0)return
a8=b2.b.n(b3)
if(0>=a8.length)return A.a(a8,0)
n=B.c.a_(a8[0],s)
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
f=b5.aF(g+1)
f.$flags&2&&A.c(f)
q=f.length
if(0>=q)return A.a(f,0)
f[0]=0
for(e=0;e<g;e=c){d=j+e
c=e+1
b=j+B.b.a_(c,i)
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
if((a5&1)===0&&a7>a6+1e-7)A.lr(b1,j,i,h,f,g,a6,a7,b4)
a5=(a5+1)%a9
if(!(a5<a8))return A.a(b0,a5)
a4=b0[a5]}}},
bb(a,b,c,d,e,f,g,h,i,j){var s,r,q=f+h,p=g+i,o=q*q+p*p
if(o>1e-12&&j<5){s=1/Math.sqrt(o)
q*=s
p*=s
if(j<2||b*(1-(f*q+g*p))>c){r=j+1
A.bb(a,b,c,d,e,f,g,q,p,r)
a.q(d+b*q,e+b*p)
A.bb(a,b,c,d,e,q,p,h,i,r)
return}}if(j===0)a.q(d+b*h,e+b*i)},
k2(a,b,c,d,e,f,g,h,i){A.bb(a,b,c,d,e,f,g,h,i,0)
a.q(d+b*h,e+b*i)},
iG(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a8?-1:1,d=b.length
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
if(Math.abs(k)<0.0001&&l>0){a.q((j+h)*0.5,(i+g)*0.5)
return}if(k>=0)d=!(k<0.0001&&l<-0.999)
else d=!1
if(d){a.q(j,i)
a.q(a6,a7)
a.q(h,g)
return}if(a3===1){d=1+l
d=d>0.000001&&2<=a1*d}else d=!1
if(d){f=a0/(1+l)
a.q(a6+(n+m)*f,a7+(s+p)*f)}else if(a3===2){a.q(j,i)
if(l<-0.999){A.k2(a,a0,a2,a6,a7,n,s,s,q)
A.k2(a,a0,a2,a6,a7,s,q,m,p)}else A.k2(a,a0,a2,a6,a7,n,s,m,p)}else{a.q(j,i)
a.q(h,g)}},
lq(e6,e7,e8,e9,f0,f1,f2,f3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5
if(e7<=0)return
if(f3.a&&f3.ho(e6,e7,e8,e9,f0,f1,f2))return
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
c=m.aF(e)
b=l.aF(e)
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
f2.q(h,b4)
A.bb(f2,e7,r,b3,b4,1,0,0,1,0)
a=b3+k
f2.q(a,b4+e7)
A.bb(f2,e7,r,b3,b4,0,1,-1,0,0)
a0=b4+k
f2.q(b3+j,a0)
A.bb(f2,e7,r,b3,b4,-1,0,0,-1,0)
f2.q(a,b4+j)
A.bb(f2,e7,r,b3,b4,0,-1,1,0,0)
f2.q(h,a0)
f2.a3()}else if(p){f2.a5(!0)
h=b3-e7
a=b4-e7
f2.q(h,a)
a0=b3+e7
f2.q(a0,a)
a=b4+e7
f2.q(a0,a)
f2.q(h,a)
f2.a3()}continue}b5=d?a7:a7-1
b6=o.aF(b5)
b7=n.aF(b5)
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
A.iG(f2,b6,b7,e7,s,r,e9,c6,c5,h,b[c5],!1)}f2.a3()
f2.a5(!0)
for(c5=a7-1;c5>=0;--c5){c7=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iG(f2,b6,b7,e7,s,r,e9,c5,c7,h,b[c5],!0)}f2.a3()}else{f2.a5(!0)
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
if(p)f2.q(c8-a4,c9-e7*a0)
else f2.q(c8,c9)
for(h=a7-1,c5=1;c5<h;++c5){if(!(c5<a2))return A.a(c,c5)
a0=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iG(f2,b6,b7,e7,s,r,e9,c5-1,c5,a0,b[c5],!1)}d0=b5-1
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
f2.q(d5+a0,d6+h)
f2.q(d7+a0,d8+h)}else if(q){f2.q(d5,d6)
A.bb(f2,e7,r,d1,d2,h,d3,d3,d4,0)
h=e7*d4
f2.q(d1+a0,d2+h)
a0=-d3
A.bb(f2,e7,r,d1,d2,d3,d4,d4,a0,0)
f2.q(d1+h,d2+e7*a0)}else{f2.q(d5,d6)
f2.q(d7,d8)}for(c5=a7-2;c5>=1;c5=d9){d9=c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iG(f2,b6,b7,e7,s,r,e9,c5,d9,h,b[c5],!0)}e0=c[0]
e1=b[0]
e2=b6[0]
e3=b7[0]
h=-e3
a=e7*h
e4=e0-a
a0=e7*e2
e5=e1-a0
if(p)f2.q(e4-a0,e5-e7*e3)
else if(q){f2.q(e4,e5)
a1=-e2
A.bb(f2,e7,r,e0,e1,e3,a1,a1,h,0)
f2.q(e0+e7*a1,e1+a)
A.bb(f2,e7,r,e0,e1,a1,h,h,e2,0)
f2.q(e0+a,e1+a0)}else f2.q(e4,e5)
f2.a3()}}},
p1(a,b,c,d,e){var s,r,q,p,o
d.j(0)
if(c===1){d.ac(a,1,0,0,1,0,0)
d.ac(b,1,0,0,1,0,0)
return!0}s=A.lD(a)
r=s==null
if(!r&&!isFinite(s.a[0]))return!1
q=A.lD(b)
p=q==null
if(!p&&!isFinite(q.a[0]))return!1
if(r){if(c===3||c===4||p)return!0
return A.k1(a,b,c,d,e)}if(p){if(c===4)return!0
return A.k1(a,b,c,d,e)}r=s.a
p=r[2]
o=q.a
if((p<o[0]-0.000006||o[2]<r[0]-0.000006||r[3]<o[1]-0.000006||o[3]<r[1]-0.000006)&&c===4)return!0
return A.k1(a,b,c,d,e)},
lD(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
for(s=a1.r,r=a1.a,q=r.length,p=a1.b,o=p.length,n=a1.c,m=n.length,l=a1.d,k=l.length,j=1/0,i=1/0,h=-1/0,g=-1/0,f=0,e=0;e<s;++e){if(!(e<m))return A.a(n,e)
d=n[e]
if(!(e<k))return A.a(l,e)
c=l[e]
if(c-d<3)continue;++f
for(b=d;b<c;++b){if(!(b>=0&&b<q))return A.a(r,b)
a=r[b]
if(!(b<o))return A.a(p,b)
a0=p[b]
if(!isFinite(a)||!isFinite(a0)||Math.abs(a)>1e7||Math.abs(a0)>1e7)return B.ay
if(a<j)j=a
if(a0<i)i=a0
if(a>h)h=a
if(a0>g)g=a0}}if(f===0||!isFinite(j))return null
return new A.bs([j,i,h,g])},
k1(p2,p3,p4,p5,p6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1={}
p1.a=p1.b=0
s=p6.z
B.a.j(s)
r=new A.iy(p1,p6)
if(!r.$2(p2,1)||!r.$2(p3,0))return!1
if(p1.b===0)return!0
B.a.aA(s,new A.iz(p6))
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
a=B.c.F(0.0000025*b,1e-12,0.49)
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
c1=B.c.F(0.0000025*c0,1e-12,0.49)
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
if(d5>=-a0&&d5<=a4&&d6>=-e1&&d6<=1+e1){e2=B.c.F(d5,0,1)
e3=B.c.F(d6,0,1)
a7=k+e2*e-(b4+e3*b7)
a9=j+e2*d-(b5+e3*b8)
if(a7*a7+a9*a9<=14400000000000002e-26){if(e2>a&&e2<a3){++o
if(o>32768)return!1
if(!(m<p.length))return A.a(p,m)
B.a.l(p[m],e2)}if(e3>c1&&e3<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.l(p[a8],e3)}}}a5=b1}B.a.sp(q,a5)
B.a.l(q,m)}e4=p6.at
B.a.j(e4)
e5=p6.ax
B.a.j(e5)
e6=p6.ay
B.a.j(e6)
e7=p6.ch
e7.j(0)
e8=new A.iF(e7,e4,e5,e6)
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
if(g4.length!==0){B.a.ex(g4)
for(l=f6-f4,a1=f7-f5,g6=0,g7=0;g7<g4.length;++g7){d5=g4[g7]
if(d5-g6<=1e-9||1-d5<=1e-9)continue
g8=s?d5:1-d5
g9=e8.$3(f4+l*d5,f5+a1*d5,f9+g8)
if(g9!==g5){a3=g3?f8:0
if(!A.li(g5,g9,a3,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1
g6=d5
g5=g9}}}h0=e8.$3(f6,f7,g2)
if(h0!==g5){s=g3?f8:0
if(!A.li(g5,h0,s,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1}}h1=e9.length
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
B.a.aA(h2,new A.iA(e4,e9))
B.a.aA(h4,new A.iB(e4,e9,f0))
B.a.aA(h3,new A.iC(e5,e9,f0))
B.a.aA(h5,new A.iD(e5,e9,f0))
h9=p6.k1
B.a.j(h9)
i0=p6.k2
B.a.j(i0)
i1=p6.k3
B.a.j(i1)
i2=p6.k4
for(s=t.X;i2.length<e4.length;)B.a.l(i2,A.h([],s))
for(m=0;m<e4.length;++m){if(!(m<i2.length))return A.a(i2,m)
B.a.j(i2[m])}i3=new A.ix(h9,i0,i1,i2)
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
j3+=B.a.h(f2,j4)}a5=b1}B.a.sp(i4,a5)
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
k6-=B.a.h(f2,j4)*l0}a5=b1}B.a.sp(k0,a5)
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
for(m8=m5,m9=m6;n0=m8-1,n1=!1,m8>0;m8=n0,m9=n3){B.a.m(i1,m9,!0)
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
B.a.am(l7,l6)
B.a.l(l9,l7.length)
B.a.l(m0,o4)
B.a.l(m1,o1)
B.a.l(m2,o2)
B.a.l(m3,o3)}B.a.aA(m4,new A.iE(m1,m3,m2))
for(o9=0;o9<m4.length;++o9){p0=m4[o9]
if(!(p0<l8.length))return A.a(l8,p0)
s=l8[p0]
if(!(p0<l9.length))return A.a(l9,p0)
p=l9[p0]
if(!(p0<m0.length))return A.a(m0,p0)
A.oc(l7,s,p,m0[p0],e4,e5,p5)}return!0},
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
lC(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jV(a,b){var s=4294967296,r=B.b.O(a,s),q=B.b.O(b,s)
return(A.lC((a>>>0^r>>>0)>>>0,73856093)^A.lC((b>>>0^q>>>0)>>>0,19349663))&2147483647},
li(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.length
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
k=b}j=A.jV(k,l)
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
B.a.l(a3,k)
B.a.l(a4,l)
B.a.l(a5,m)
B.a.l(a6,n)
r=a7.h(0,j)
if(r==null){r=A.h([],t.X)
a7.m(0,j,r)}B.a.l(r,d)
return!0},
oc(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4-a3
a8.a5(!0)
for(s=0,r=0,q=0,p=0;p<a1;++p){o=a5+p
n=a3+B.b.a_(o,a1)
m=a2.length
if(!(n<m))return A.a(a2,n)
l=a2[n]
n=a6.length
if(!(l>=0&&l<n))return A.a(a6,l)
k=a6[l]
j=a7.length
if(!(l<j))return A.a(a7,l)
i=a7[l]
o=a3+B.b.a_(o+1,a1)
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
if((e*c+d*b)/o>0.999999&&Math.abs(e*b-d*c)/o<=0.000001)continue}}a8.q(k,i);++q
r=i
s=k}a8.a3()},
lF(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Raster output is too small"
if(d<0||e<0||d>65535||e>65535)throw A.f(A.aG("Raster dimensions "+d+"x"+e+" must be in 0..65535",h))
s=d
r=d*e
n=s
if(typeof n!=="number")return n.aa()
if(!(n<d))if(e>0){n=s
m=B.b.a0(c.gt().length,e)
if(typeof n!=="number")return n.aY()
m=n>m
n=m}else n=!1
else n=!0
if(n)throw A.f(A.aG(g,h))
n=s
if(typeof n!=="number")return n.T()
l=n*e
if(l>c.gt().length)throw A.f(A.aG(g,h))
n=f.b
if(n)A.bP(c,l)
else A.bE(c.gt(),l)
m=!0
if(d>0)if(e>0){k=a.b
k===$&&A.ac()
if(!(k<=0)){m=a.c
m===$&&A.ac()
m=m<=0}}if(m)return
m=a.b
m===$&&A.ac()
q=d/m
m=a.c
m===$&&A.ac()
p=e/m
o=f.ay
f.ay=a
try{A.iv(a,b,255,c,0,0,s,0,0,d,e,q,0,0,p,0,0,h,f,0,!0,n)
j=Math.max(A.i(r),f.b4)
f.b4=0
i=j<=65536&&!f.Q
f.Q=!1
if(i){if(++f.by>=16){f.by=0
f.hZ()}}else f.by=0}finally{f.sfM(o)
if(o==null)f.d4()}},
iv(e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6=null
if(f4>=f6||f5>=f7||e9<=0)return
s=g8?f0:e6
r=e7.w
q=g5.aG
p=e7.z
if(p)g5.aG=g5.fD(J.ap(r))
else g5.aG=null
try{o=J.ap(r)-1
c4=g4==null
c5=!c4
c6=g6+1
c7=g6*3
c8=c7+1
c9=g1>=0
d0=f9>=0
d1=g0>=0
d2=f8>=0
d3=t.a
d4=c7+2
for(;;){d5=o
if(typeof d5!=="number")return d5.aX()
if(!(d5>=0))break
A:{n=J.D(r,o)
if(!n.ch){d5=n
if(!d5.e)d5=(d5.b!=null||d5.f!=null)&&e8>=d5.c&&e8<d5.d
else d5=!1
d5=!d5}else d5=!0
if(d5)break A
d5=n
d6=d5.a.e.n(e8)
if(0>=d6.length)return A.a(d6,0)
m=B.c.M(B.b.F(B.c.J(e9*A.ba(d6[0])/100),0,255)*d5.aZ(e8)/255)
if(J.l(m,0))break A
l=n.ay
k=n.Q
j=n.y===2||n.y===4
i=n.ax?255:e9
d7=!1
if(l!=null){d5=l
if(!d5.e)d5=(d5.b!=null||d5.f!=null)&&e8>=d5.c&&e8<d5.d
else d5=!1
if(d5){d5=l
d6=A.i(i)
d8=d5.a.e.n(e8)
if(0>=d8.length)return A.a(d8,0)
d5=B.c.M(B.b.F(B.c.J(d6*A.ba(d8[0])/100),0,255)*d5.aZ(e8)/255)>0
d7=d5}}h=d7
if(l!=null&&!h&&!j)break A
if(!h){if(J.l(k,0))A.c9(n,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,0,!0,!1,!1,!1,!0)
else{g=n.ak(e8)
if(g!=null){d5=g
d6=d2?d5.a:d5.c
d5=d1?d5.b:d5.d
f=A.ab(f8*d6+g0*d5+g2,f4,f6,-1)
d5=g
d6=d0?d5.a:d5.c
d5=c9?d5.b:d5.d
e=A.ab(f9*d6+g1*d5+g3,f5,f7,-1)
d5=g
d6=d2?d5.c:d5.a
d5=d1?d5.d:d5.b
d=A.aa(f8*d6+g0*d5+g2,f4,f6,1)
d5=g
d6=d0?d5.c:d5.a
d5=c9?d5.d:d5.b
c=A.aa(f9*d6+g1*d5+g3,f5,f7,1)
d5=d
d6=f
if(typeof d5!=="number")return d5.af()
if(typeof d6!=="number")return A.o(d6)
b=d5-d6
d6=c
d5=e
if(typeof d6!=="number")return d6.af()
if(typeof d5!=="number")return A.o(d5)
a=d6-d5
d5=b
if(typeof d5!=="number")return d5.aY()
if(d5>0){d5=a
if(typeof d5!=="number")return d5.aY()
d5=d5>0}else d5=!1
if(d5){if(n.f==null){d5=n.b
d9=d5==null?e6:d5.gcQ()}else d9=e6
a0=d9
d5=!1
if(a0!=null)if(a0.y!=null){if(s!=null){d6=$.k
if(d6!=null){d5=a0.y
d6=!1
if(d5.w){d5=d5.f
if(d5!=null)if(d5.a!=null){d5=d5.n(0)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]!==0}else d5=!0
else d5=d6}else d5=d6
d5=!d5}}}else d5=!0
if(d5){A.c9(n,e8,e9,f0,f1,f2,f3,f,e,d,c,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,k,!0,!1,!1,!1,!0)
break A}d5=b
d6=a
if(typeof d5!=="number")return d5.T()
if(typeof d6!=="number")return A.o(d6)
a1=g5.av(d4,d5*d6)
if(g8){d5=b
d6=a
if(typeof d5!=="number")return d5.T()
if(typeof d6!=="number")return A.o(d6)
A.bP(a1,d5*d6)}else{d5=a1
d6=d5.c
if(d6!=null){d8=d3.a(A.q($.k.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}d6=b
d8=a
if(typeof d6!=="number")return d6.T()
if(typeof d8!=="number")return A.o(d8)
A.bE(d5,d6*d8)}A.c9(n,e8,e9,a1,f,e,b,f,e,d,c,f8,f9,g0,g1,g2,g3,g4,g5,c6,g7,g8,0,!0,!0,!1,!1,!0)
if(s!=null){d5=e
if(typeof d5!=="number")return d5.af()
d6=f
if(typeof d6!=="number")return A.o(d6)
e1=A.lP(s,(d5-f2)*f3+d6-f1,f3,a1,b,a,k)}else e1=!1
a2=e1
if(!a2){d5=f0.c
if(d5!=null){d6=d3.a(A.q($.k.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=f
if(typeof d6!=="number")return d6.af()
d8=e
if(typeof d8!=="number")return d8.af()
e2=a1
e3=e2.c
if(e3!=null){e4=d3.a(A.q($.k.memory).buffer)
e0=e2.b
e2=new Uint32Array(e4,e3,e0)}else{e2=e2.d
e2.toString}A.kW(d5,d6-f1,d8-f2,f3,e2,0,0,b,b,a,k,255)}}}}break A}a3=n.y===3||n.y===4
a4=n.ak(e8)
if(a4==null)break A
d5=a4
d6=d2?d5.a:d5.c
d5=d1?d5.b:d5.d
a5=A.ab(f8*d6+g0*d5+g2,f4,f6,-1)
d5=a4
d6=d0?d5.a:d5.c
d5=c9?d5.b:d5.d
a6=A.ab(f9*d6+g1*d5+g3,f5,f7,-1)
d5=a4
d6=d2?d5.c:d5.a
d5=d1?d5.d:d5.b
a7=A.aa(f8*d6+g0*d5+g2,f4,f6,1)
d5=a4
d6=d0?d5.c:d5.a
d5=c9?d5.d:d5.b
a8=A.aa(f9*d6+g1*d5+g3,f5,f7,1)
d5=a5
d6=a7
if(typeof d5!=="number")return d5.aX()
if(typeof d6!=="number")return A.o(d6)
if(!(d5>=d6)){d5=a6
d6=a8
if(typeof d5!=="number")return d5.aX()
if(typeof d6!=="number")return A.o(d6)
d6=d5>=d6
d5=d6}else d5=!0
if(d5)break A
a9=l.ak(e8)
b0=f4
b1=f5
b2=f4
b3=f5
if(a9!=null){d5=a9
d6=d2?d5.a:d5.c
d5=d1?d5.b:d5.d
b0=A.ab(f8*d6+g0*d5+g2,a5,a7,-1)
d5=a9
d6=d0?d5.a:d5.c
d5=c9?d5.b:d5.d
b1=A.ab(f9*d6+g1*d5+g3,a6,a8,-1)
d5=a9
d6=d2?d5.c:d5.a
d5=d1?d5.d:d5.b
b2=A.aa(f8*d6+g0*d5+g2,a5,a7,1)
d5=a9
d6=d0?d5.c:d5.a
d5=c9?d5.d:d5.b
b3=A.aa(f9*d6+g1*d5+g3,a6,a8,1)}d5=b0
d6=b2
if(typeof d5!=="number")return d5.aa()
if(typeof d6!=="number")return A.o(d6)
if(d5<d6){d5=b1
d6=b3
if(typeof d5!=="number")return d5.aa()
if(typeof d6!=="number")return A.o(d6)
e5=d5<d6}else e5=!1
b4=e5
if(!j&&!b4)break A
if(j&&!b4&&J.l(k,0)&&c4){A.c9(n,e8,e9,f0,f1,f2,f3,a5,a6,a7,a8,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,0,!0,!1,!1,!1,!0)
break A}b5=j?a5:b0
b6=j?a6:b1
b7=j?a7:b2
b8=j?a8:b3
d5=b7
d6=b5
if(typeof d5!=="number")return d5.af()
if(typeof d6!=="number")return A.o(d6)
b9=d5-d6
d6=b8
d5=b6
if(typeof d6!=="number")return d6.af()
if(typeof d5!=="number")return A.o(d5)
c0=d6-d5
d5=b9
d6=c0
if(typeof d5!=="number")return d5.T()
if(typeof d6!=="number")return A.o(d6)
c1=d5*d6
c2=g5.av(c7,c1)
if(g8)A.bP(c2,c1)
else{d5=c2
d6=d5.c
if(d6!=null){d8=d3.a(A.q($.k.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}A.bE(d5,c1)}A.c9(n,e8,e9,c2,b5,b6,b9,b5,b6,b7,b8,f8,f9,g0,g1,g2,g3,e6,g5,c6,g7,g8,0,!0,!0,!1,!1,!0)
c3=g5.av(c8,c1)
if(g8)A.bP(c3,c1)
else{d5=c3
d6=d5.c
if(d6!=null){d8=d3.a(A.q($.k.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}A.bE(d5,c1)}if(b4)A.c9(l,e8,i,c3,b5,b6,b9,b0,b1,b2,b3,f8,f9,g0,g1,g2,g3,e6,g5,c6,g7,g8,0,!0,!0,!a3,!1,!0)
if(c5){d5=f0.c
if(d5!=null){d6=d3.a(A.q($.k.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=c2
d8=d6.c
if(d8!=null){e2=d3.a(A.q($.k.memory).buffer)
e0=d6.b
d6=new Uint32Array(e2,d8,e0)}else{d6=d6.d
d6.toString}d8=c3
e2=d8.c
if(e2!=null){e3=d3.a(A.q($.k.memory).buffer)
e0=d8.b
d8=new Uint32Array(e3,e2,e0)}else{d8=d8.d
d8.toString}A.oa(d5,f1,f2,f3,d6,d8,b9,c0,b5,b6,j,a3,k,g4)
break A}if(J.l(k,0)&&g8&&A.pp(f0,f1,f2,f3,c2,c3,b9,c0,b5,b6,j,a3)){++g5.x
break A}d5=f0.c
if(d5!=null){d6=d3.a(A.q($.k.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=c2
d8=d6.c
if(d8!=null){e2=d3.a(A.q($.k.memory).buffer)
e0=d6.b
d6=new Uint32Array(e2,d8,e0)}else{d6=d6.d
d6.toString}d8=c3
e2=d8.c
if(e2!=null){e3=d3.a(A.q($.k.memory).buffer)
e0=d8.b
d8=new Uint32Array(e3,e2,e0)}else{d8=d8.d
d8.toString}A.o9(d5,f1,f2,f3,d6,d8,b9,c0,b5,b6,j,a3,k)}d5=o
if(typeof d5!=="number")return d5.af()
o=d5-1}}finally{if(p)--g5.e7
g5.scV(q)}},
oa(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=c0+b8,a9=c1+b9,b0=c5.a.gt(),b1=c5.b*2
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
a6=a3===255?a0:A.I(a0,a3)
if(j)a6=A.ak(a6,e)
if(a6===0)continue
a7=c+b
if(r){if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.u(a6,b2[a7])}else{if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.b7(a6,b2[a7],c4)}b2.$flags&2&&A.c(b2)
if(!(a7>=0&&a7<s))return A.a(b2,a7)
b2[a7]=a}}},
o9(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=c7-c0,b8=!d0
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
if((d&c&b&a)>>>0>=4278190080){if((k&i&g&e)>>>0>=4278190080){b9.$flags&2&&A.c(b9)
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
j=A.u(k,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
i=A.u(i,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
g=A.u(g,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
e=A.u(e,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=e}}m+=4
continue}a1=d>>>24
if(k!==0&&a1!==0){a2=a1===255?k:A.I(k,a1)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.u(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}a3=c>>>24
if(i!==0&&a3!==0){a2=a3===255?i:A.I(i,a3)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a4=b>>>24
if(g!==0&&a4!==0){a2=a4===255?g:A.I(g,a4)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a5=a>>>24
if(e!==0&&a5!==0){a2=a5===255?e:A.I(e,a5)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
a7=c4[j]>>>24
if(a7!==0){a2=a7===255?a6:A.I(a6,a7)
a8=n+m
if(!(a8>=0&&a8<r))return A.a(b9,a8)
j=A.u(a2,b9[a8])
b9.$flags&2&&A.c(b9)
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
if(((d|c|b|a)&4278190080)>>>0===0){if((k&i&g&e)>>>0>=4278190080){b9.$flags&2&&A.c(b9)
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
j=A.u(k,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
i=A.u(i,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
g=A.u(g,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
e=A.u(e,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=e}}m+=4
continue}a9=255-(d>>>24)
if(k!==0&&a9!==0){a2=a9===255?k:A.I(k,a9)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.u(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}b0=255-(c>>>24)
if(i!==0&&b0!==0){a2=b0===255?i:A.I(i,b0)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b1=255-(b>>>24)
if(g!==0&&b1!==0){a2=b1===255?g:A.I(g,b1)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b2=255-(a>>>24)
if(e!==0&&b2!==0){a2=b2===255?e:A.I(e,b2)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
b3=255-(c4[j]>>>24)
if(b3!==0){a2=b3===255?a6:A.I(a6,b3)
a8=n+m
if(!(a8>=0&&a8<r))return A.a(b9,a8)
j=A.u(a2,b9[a8])
b9.$flags&2&&A.c(b9)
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
a2=b3===255?a6:A.I(a6,b3)
a8=n+m
if(r){if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.u(a2,b9[a8])}else{if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.b7(a2,b9[a8],d1)}b9.$flags&2&&A.c(b9)
if(!(a8>=0&&a8<s))return A.a(b9,a8)
b9[a8]=f}}},
iK(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
iI(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
iL(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
iJ(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
k6(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
k7(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
k4(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
k5(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
ab(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.aH(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
aa(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.bv(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
cH(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k
if(a.gaq()){i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g
i[5]=h
return}if(a.gbK()){a.bY(b)
s=a.z
r=a.Q
i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g+c*s+e*r
i[5]=h+d*s+f*r
return}q=a.cD(b)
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
lo(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h=a.cx,g=h*6,f=a3.b
if(!(h<f.length))return A.a(f,h)
if(f[h]===a3.c)return g
s=a3.a
r=a.db
if(r==null){q=a2
p=a1
o=a0
n=e
m=d
l=c}else{k=A.lo(r,b,c,d,e,a0,a1,a2,a3,a4)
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
q=s[j]}A.cH(a.a,b,l,m,n,o,p,q,a4)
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
c9(m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9=null
if(!m0.en(m1))return
g=o1?m3:l9
f=o6?255:m0.hC(m1,m2)
e=o3?m0.aZ(m1):255
if(f===0||e===0)return
if(!o6)d=o5&&f===255&&e===255
else d=!0
c=d?l9:m0.as
if(c!=null){b=m0.ak(m1)
if(b==null)return
d=m7-65537
a=m9+65537
a0=A.ab(A.iK(b,n1,n3,n5),d,a,-1)
a1=m8-65537
a2=n0+65537
a3=A.ab(A.iL(b,n2,n4,n6),a1,a2,-1)
a4=A.aa(A.iI(b,n1,n3,n5),d,a,1)
a5=A.aa(A.iJ(b,n2,n4,n6),a1,a2,1)
a6=Math.max(a0,m7)
a7=Math.max(a3,m8)
a8=Math.min(a4,m9)
a9=Math.min(a5,n0)
if(a6>=a8||a7>=a9)return
d=c.a
a=c.b
b0=n1*d+n3*a
b1=n2*d+n4*a
b2=isFinite(b0)?B.c.F(b0,-65537,65537):0
b3=isFinite(b1)?B.c.F(b1,-65537,65537):0
b4=B.c.M(b2*256)
b5=B.c.M(b3*256)
d=-b4
b6=B.b.aL(B.b.I(d,8),32)
a=-b5
b7=B.b.aL(B.b.I(a,8),32)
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
if(typeof d!=="number")return A.o(d)
q=c4+d
d=r
if(typeof d!=="number")return A.o(d)
p=c5+d
d=s
if(typeof d!=="number")return A.o(d)
o=c6+d
d=r
if(typeof d!=="number")return A.o(d)
n=c7+d
m=o4&&n7==null&&J.l(s,0)&&J.l(r,0)&&c4===a6&&c5===a7&&c6===a8&&c7===a9
d=o
a=q
if(typeof d!=="number")return d.af()
if(typeof a!=="number")return A.o(a)
c8=d-a
a=n
d=p
if(typeof a!=="number")return a.af()
if(typeof d!=="number")return A.o(d)
c9=a-d
l=m?m3:n8.av(n9*3+2,c8*c9)
k=m?m4:q
j=m?m5:p
d0=m?m4:c4
d1=m?m5:c5
i=m?m6:c8
if(!m){d=c8*c9
if(n8.b)A.bP(l,d)
else A.bE(l.gt(),d)}h=n8.aG
n8.aG=null
try{d=s
if(typeof d!=="number")return A.o(d)
a=r
if(typeof a!=="number")return A.o(a)
a1=m?n9:n9+1
a2=m?o1:n8.b
A.c9(m0,m1,255,l,k,j,i,q,p,o,n,n1,n2,n3,n4,n5+d,n6+a,l9,n8,a1,o0,a2,0,!1,!1,!1,!0,!0)}finally{n8.scV(h)}d2=A.aJ(f*e)
if(!o5)d3=b4===0&&b5===0
else d3=!0
d=!1
if(!d3)if(n7==null)if(o2===0)if(g!=null)if(J.l(i,c8))if(d0===c4)if(d1===c5)d=(!m||d2===255)&&A.pr(g,(a7-m5)*m6+a6-m4,m6,l,c8,c9,a6-c4,a7-c5,a8-a6,a9-a7,b6,b7,b8,b9,(255-c.aU(16)<<16|255-c.aU(8)<<8|255-c.aU(0))>>>0,d2)
if(d)return
A.o8(c,d2,o2,l.gt(),d0,d1,i,new A.bs([c4,c5,c6,c7]),m3.gt(),m4,m5,m6,new A.bs([a6,a7,a8,a9]),b6,b7,b8,b9,m,d3,n7)
return}d4=o7?m0.at:l9
if(d4==null)d5=l9
else{d6=d4.a.n(m1)
d=d4.b.n(m1)
if(0>=d.length)return A.a(d,0)
d=A.b1(d[0])
a=d6.length
if(0>=a)return A.a(d6,0)
a1=A.b1(d6[0])
if(1>=a)return A.a(d6,1)
a2=A.b1(d6[1])
if(2>=a)return A.a(d6,2)
d5=(d<<24|a1<<16|a2<<8|A.b1(d6[2]))>>>0}d7=o5&&d5!=null&&d5>>>24===255?l9:d5
if(e!==255||d7!=null){d=d7==null
d2=d?e:A.aJ((d7>>>24)*e)
if(d2===0)return
b=m0.ak(m1)
if(b==null)return
a6=A.ab(A.iK(b,n1,n3,n5),m7,m9,-1)
a7=A.ab(A.iL(b,n2,n4,n6),m8,n0,-1)
a8=A.aa(A.iI(b,n1,n3,n5),m7,m9,1)
a9=A.aa(A.iJ(b,n2,n4,n6),m8,n0,1)
c8=a8-a6
c9=a9-a7
if(c8<=0||c9<=0)return
a=c8*c9
l=n8.av(n9*3+2,a)
if(o1)A.bP(l,a)
else A.bE(l.gt(),a)
A.c9(m0,m1,m2,l,a6,a7,c8,a6,a7,a8,a9,n1,n2,n3,n4,n5,n6,n7,n8,n9+1,o0,o1,0,!1,!1,o5,!1,!1)
d8=l.gt()
d9=m3.gt()
e0=(a7-m5)*m6+a6-m4
for(a=d9.length,a1=o2===0,a2=d8.length,e1=d9.$flags|0,e2=0;e2<c9;++e2,e0+=m6)for(e3=e2*c8,e4=0;e4<c8;++e4){e5=e3+e4
if(!(e5>=0&&e5<a2))return A.a(d8,e5)
e6=d8[e5]
if(e6===0)continue
if(d)e7=A.I(e6,d2)
else{e8=(e6>>>24)*d2+128
e7=A.I((d7&16777215|4278190080)>>>0,B.b.I(e8+B.b.I(e8,8),8))}e9=e0+e4
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.u(e7,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.b7(e7,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<a))return A.a(d9,e9)
d9[e9]=e5}return}if(m0.geb()){f0=m0.db
f1=n8.dC(n9)
if(f0==null)A.cH(m0.a,m1,n1,n2,n3,n4,n5,n6,f1)
else{f2=n8.aG
if(f2!=null){f3=A.lo(f0,m1,n1,n2,n3,n4,n5,n6,f2,f1)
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
A.cH(m0.a,m1,a,a1,a2,e1,e3,f4[e5],f1)}else{for(e6=f0,f5=1;e6!=null;e6=e6.db)++f5
f6=n8.p1
while(f6.length<f5)B.a.l(f6,l9)
f7=f5-1
for(e6=m0;e6!=null;e6=e6.db,f7=f8){f8=f7-1
B.a.m(f6,f7,e6)}for(f9=n6,g0=n5,g1=n4,g2=n3,g3=n2,g4=n1,e9=0;e9<f5;++e9){if(!(e9<f6.length))return A.a(f6,e9)
A.cH(f6[e9].a,m1,g4,g3,g2,g1,g0,f9,f1)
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
g4=n1}g5=o0&&m0.gee()
g6=m0.z
d=g6!=null
if(d&&m0.ge9()){g7=g5&&m0.ghv()
g8=g7?n8.dv(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0):l9
if(g8==null){g9=n8.eJ(n9)
g9.j(0)
A.oJ(g6,m1,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9,n8,n9)
if(g7)n8.c9(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9)}else g9=g8
if(g9.b===0)return
if(n7!=null){h0=n8.eG(n9)
A.fw(g9,n7,h0)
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
h8=a1}h9=!h8&&h1!=null&&d&&m0.ge9()&&m0.fk(m1)
if(h9){c8=h4-h2
d=c8*(h5-h3)
i0=n8.av(n9*3+2,d)
if(o1)A.bP(i0,d)
else A.bE(i0.gt(),d)
i1=l9
i2=c8
j=h3
k=h2
i3=0}else{i1=h1
i3=o2
i2=m6
j=m5
k=m4
i0=m3}if(!a)A.lE(h6,m1,f,i0,k,j,i2,h2,h3,h4,h5,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1,i3)
if(h7!=null){i4=m0.dY(m1)
d=h7.b
d===$&&A.ac()
a=h7.c
a===$&&A.ac()
i5=h7.gec()
if(Math.abs(g3)<1e-9&&Math.abs(g2)<1e-9){i6=i5?h7.ak(i4):h7.gdW()
if(i6!=null){i7=i5?1:0
d=-i7
i8=A.ab(A.iK(i6,g4,g2,g0),h2,h4,d)
i9=A.aa(A.iI(i6,g4,g2,g0),h2,h4,i7)
j0=A.ab(A.iL(i6,g3,g1,f9),h3,h5,d)
j1=A.aa(A.iJ(i6,g3,g1,f9),h3,h5,i7)
if(i8<i9&&j0<j1)if(!i5)A.iv(h7,i4,f,i0,k,j,i2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1)
else{j2=i9-i8
j3=j1-j0
j4=h9?n9+1:n9
d=j2*j3
j5=n8.av(j4*3+2,d)
if(o1)A.bP(j5,d)
else A.bE(j5.gt(),d)
A.iv(h7,i4,255,j5,i8,j0,j2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
if(i1!=null){j6=j5.gt()
d9=i0.gt()
j7=i1.b*2
j8=i1.a.gt()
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
k8=e5?e6:A.ak(e6,k3)
if(a1)k8=A.I(k8,f)
if(k8===0)continue
e9=k5+k6
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.u(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.b7(k8,d9[e9],i3)}e3&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=k7}}}else if(!o1||!A.pn(i0,(j0-j)*i2+(i8-k),i2,j5,j2,j3,i3,f))A.kW(i0.gt(),i8-k,j0-j,i2,j5.gt(),0,0,j2,j2,j3,i3,f)}}}else{i6=h7.ak(i4)
if(i6!=null){k9=A.ab(A.iK(i6,g4,g2,g0),h2,h4,-1)
l0=A.ab(A.iL(i6,g3,g1,f9),h3,h5,-1)
l1=A.aa(A.iI(i6,g4,g2,g0),h2,h4,1)
l2=A.aa(A.iJ(i6,g3,g1,f9),h3,h5,1)
if(k9<l1&&l0<l2){j2=l1-k9
j4=h9?n9+1:n9
a1=j2*(l2-l0)
j5=n8.av(j4*3+2,a1)
if(o1)A.bP(j5,a1)
else A.bE(j5.gt(),a1)
l3=i5?255:f
l4=i5?f:255
A.iv(h7,i4,l3,j5,k9,l0,j2,k9,l0,l1,l2,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
a1=n8.db
a1.j(0)
a1.a5(!0)
a1.q(g0,f9)
a2=g4*d
d=g3*d
a1.q(a2+g0,d+f9)
e1=g2*a
a=g1*a
a1.q(a2+e1+g0,d+a+f9)
a1.q(e1+g0,a+f9)
a1.a3()
n8.aO(a1,!1,n8.gbU(),k9,l0,l1,l2)
l5=n8.gbU()
if(i1!=null){A.fw(n8.gbU(),i1,n8.gbn())
l5=n8.gbn()}j7=l5.b*2
j8=l5.a.gt()
j6=j5.gt()
d9=i0.gt()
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
if(e6!==0){k8=e5?e6:A.ak(e6,k3)
if(a2)k8=A.I(k8,l4)
if(k8===0)continue
e9=k5+l7
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.u(k8,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.b7(k8,d9[e9],i3)}e3&2&&A.c(d9)
if(!(e9>=0&&e9<a))return A.a(d9,e9)
d9[e9]=k7}}}}}}}if(h9){j8=h1.a.gt()
j7=h1.b*2
l8=i0.gt()
d9=m3.gt()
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
k8=e3?e6:A.ak(e6,k3)
e9=k5+l7
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.u(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.b7(k8,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=e5}}}},
o8(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6={}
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
l=new A.ii(b6,d5,d0,c0,d2,d3,A.py(),255-b7.aU(16),255-b7.aU(8),255-b7.aU(0))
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
if(h)b2=A.I(b2,b8)
if(b)b2=A.ak(b2,a3)
if(b2===0)continue
b3=a9+b0
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.u(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.b7(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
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
c5[b3]=b2}else{if(h)b2=A.I(b2,b8)
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.u(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.b7(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=f}}}if(d4&&h)for(c=o;c<m;++c){b4=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){i=b4+b0
if(!(i>=0&&i<s))return A.a(c5,i)
h=A.I(c5[i],b8)
c5.$flags&2&&A.c(c5)
c5[i]=h}}},
oJ(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b1.eI(b2),e=Math.max(Math.sqrt(a0*a0+a1*a1),Math.sqrt(a2*a2+a3*a3)),d=e<=0.000001?0.25:B.c.F(0.25/e,0.005,1.5),c=new A.iu(b1.eH(b2),f,b,d*d,a0,a1,a2,a3,a4,a5,b1,a6,a7,a8,a9,d)
if(a.length===1&&B.a.gab(a).gbw())c.$2(B.a.gab(a),b0)
else{s=b1.ap(0)
r=b1.ap(1)
q=b1.ap(2)
for(p=a.length,o=a8-a6,n=!1,m=0;m<a.length;a.length===p||(0,A.P)(a),++m){l=a[m]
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
j=l.c.n(b)
if(0>=j.length)return A.a(j,0)
i=B.b.F(B.c.M(A.lm(j[0])*2.56),0,256)
if(i!==256)s.es(i)
j=l.d
if(!j)h=!n&&k===3
else h=!0
if(h){if(q.b===0)for(g=a7;g<a9;++g)q.aT(g,a6,o,256)
if(j){s.aM(r)
A.de(q,r,s,3)}}j=!n
if(j&&k!==3)b0.aM(s)
else if(j)A.de(q,s,b0,k)
else{b0.aM(r)
A.de(r,s,b0,k)}n=!0}}},
of(a,b,c,d,e){var s,r,q,p
for(s=a.r,r=a.e,q=r.$flags|0,p=0;p<s;++p){q&2&&A.c(r)
if(!(p<r.length))return A.a(r,p)
r[p]=1}A.lq(a,Math.abs(b),2,2,4,c,d,e)},
lE(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.c
if(f.gcz())s=c
else{r=f.e.n(b)
if(0>=r.length)return A.a(r,0)
s=B.b.F(B.c.M(c*A.ba(r[0])/100),0,255)}if(s===0)return
if(!f.gaq()){q=b3.dC(b4)
A.cH(f,b,a6,a7,a8,a9,b0,b1,q)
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
p=a6}j=b5&&f.gaW()
i=a.gbb()
for(h=i.length-1,r=b4+1;h>=0;--h){if(!(h<i.length))return A.a(i,h)
g=i[h]
if(g instanceof A.Z)A.lE(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,r,j,b6,b7)
else if(g instanceof A.aD)A.oM(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,j,b6,b7)}},
oM(c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8=c9.c.n(d0)
if(0>=c8.length)return A.a(c8,0)
s=B.b.F(B.c.M(d1*A.ba(c8[0])/100),0,255)
if(s===0)return
r=!1
if(e8){q=c9.ch
if(q===$){if(c9.gbt())if(!c9.e||c9.d.a!=null){c8=c9.z
c8=c8==null?c7:c8.gB()
c8=c8!==!1
p=c8}else p=r
else p=r
c9.ch!==$&&A.Q()
c9.ch=p
q=p}r=q}o=r?e7.dv(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9):c7
if(o==null){c8=!c9.e
if(c8){q=c9.at
if(q===$){p=B.a.an(c9.a,A.kd())
c9.at!==$&&A.Q()
c9.at=p
q=p}n=q}else n=!1
if(n){m=e7.bB
if(!c9.cJ(d0,m,e7.cu))return
l=A.ab(A.k6(m,e0,e2,e4),d6,d8,-2)
k=A.ab(A.k7(m,e1,e3,e5),d7,d9,-2)
j=A.aa(A.k4(m,e0,e2,e4),d6,d8,2)
i=A.aa(A.k5(m,e1,e3,e5),d7,d9,2)
if(l>=j||k>=i)return
o=e7.gaR()
c8=c9.a
A.jZ(c8,0,c8.length,d0,new A.bJ([e0,e1,e2,e3,e4,e5]),new A.bs([l,k,j,i]),c9.f,o,e7,0)}else{h=e6==null&&c9.y==null&&f0===0
if(h&&e9&&!r&&c8&&c9.z==null&&c9.a.length===1){g=B.a.gab(c9.a)
while(g instanceof A.N)g=g.a
if(g instanceof A.an&&!g.gB()&&!g.w){n=g.e
f=n.n(d0)
e=f.length/6|0
if(e>=1&&e<=128&&c9.cJ(d0,e7.bB,e7.cu)){m=e7.bB
d=A.ab(A.k6(m,e0,e2,e4),d6,d8,-2)
c=A.ab(A.k7(m,e1,e3,e5),d7,d9,-2)
b=A.aa(A.k4(m,e0,e2,e4),d6,d8,2)
a=A.aa(A.k5(m,e1,e3,e5),d7,d9,2)
if(d>=b||c>=a)return
a0=g.f
a1=g.r
if(a1.length!==0){a2=n.b.a
if(d0<=B.f.ga4(a2))a0=B.a.ga4(a1).a
else if(d0>=B.f.gai(a2))a0=B.a.gai(a1).a
else{n=n.r
if(!(n<a1.length))return A.a(a1,n)
a3=a1[n]
a4=a3.b
a0=a3.a&&a4}}if(e7.eW(f,e,a0,e0,e1,e2,e3,e4,e5,0.0625,c9.f,d,c,b,a,d2,d3,d4,d5,A.iH(c9,d0,s)))return}}}if(!A.oI(c9,d0,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e7))return
d=e7.bC
c=e7.bD
b=e7.bE
a=e7.bF
a5=c8&&c9.f
if(h&&e9){a6=A.iH(c9,d0,s)
c8=r?e7.gaR():c7
if(e7.fH(e7.dy,a5,c8,d,c,b,a,d2,d3,d4,d5,a6)){if(r&&e7.gaR().b>0)e7.c9(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,e7.gaR())
return}}else if(h&&!e9&&!r){a6=A.iH(c9,d0,s)
c8=d2.gt()
n=e7.ch
if(n==null)n=e7.ch=A.kB(256)
if(n.hM(e7.dy,a5,d,c,b,a,c8,d3,d4,d5,a6))return}e7.aO(e7.dy,a5,e7.gaR(),d,c,b,a)
o=e7.gaR()}if(r&&o.b>0)e7.c9(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,o)}if(e6!=null){A.fw(o,e6,e7.gbn())
o=e7.gbn()}if(o.b===0)return
a7=e9?d2:c7
a8=c9.y
if(a8==null){a6=A.iH(c9,d0,s)
if(f0===0)A.kX(d2.gt(),d3,d4,d5,o,a6,a7)
else A.ni(d2.gt(),d3,d4,d5,o,a6,f0,a7)}else{a9=e0*e3-e1*e2
if(Math.abs(a9)<=1e-12)return
b0=1/a9
b1=e3*b0
b2=-e1*b0
b3=-e2*b0
b4=e0*b0
b5=(e2*e5-e3*e4)*b0
b6=(e1*e4-e0*e5)*b0
b7=A.od(a8,d0,e7)
b8=a8.d.n(d0)
b9=a8.e.n(d0)
if(a8.ghu()){c8=b9.length
if(0>=c8)return A.a(b9,0)
n=b9[0]
a1=b8.length
if(0>=a1)return A.a(b8,0)
c0=n-b8[0]
if(1>=c8)return A.a(b9,1)
c8=b9[1]
if(1>=a1)return A.a(b8,1)
c1=c8-b8[1]
c2=a8.hr(d0,c0,c1)
if(c2!=null){A.og(d2.gt(),d3,d4,d5,o,b7.gt(),s,f0,new A.bJ([b1,b2,b3,b4,b5,b6]),b8[0],b8[1],Math.max(0.001,Math.sqrt(c0*c0+c1*c1)),c2)
return}}c8=!1
if(a7!=null){n=$.k
if(n!=null){c8=o.a
n=o.b
a1=a8.w
c3=b8.length
if(0>=c3)return A.a(b8,0)
c4=b8[0]
if(1>=c3)return A.a(b8,1)
c3=b8[1]
c5=b9.length
if(0>=c5)return A.a(b9,0)
c6=b9[0]
if(1>=c5)return A.a(b9,1)
c6=A.pq(a7,d3,d4,d5,c8,n,b7,s,f0,a1,b1,b2,b3,b4,b5,b6,c4,c3,c6,b9[1])
c8=c6}}if(c8)return
c8=b8.length
n=b9.length
if(a8.w){a1=d2.gt()
c3=b7.gt()
if(0>=c8)return A.a(b8,0)
c4=b8[0]
if(1>=c8)return A.a(b8,1)
c8=b8[1]
if(0>=n)return A.a(b9,0)
c5=b9[0]
if(1>=n)return A.a(b9,1)
A.nk(a1,d3,d4,d5,o,c3,s,b1,b2,b3,b4,b5,b6,c4,c8,c5,b9[1])}else{a1=d2.gt()
c3=b7.gt()
if(0>=c8)return A.a(b8,0)
c4=b8[0]
if(1>=c8)return A.a(b8,1)
c8=b8[1]
if(0>=n)return A.a(b9,0)
c5=b9[0]
if(1>=n)return A.a(b9,1)
A.nj(a1,d3,d4,d5,o,c3,s,b1,b2,b3,b4,b5,b6,c4,c8,c5,b9[1])}}},
og(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=c4.a,a7=a6[0],a8=a6[1],a9=a6[2],b0=a6[3],b1=a6[4],b2=a6[5],b3=c8.a,b4=c8.b,b5=1-b3*b3-b4*b4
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
else a4=a3>=1?1023:B.c.J(a3*1023+0.5)
if(!(a4>=0&&a4<n))return A.a(c1,a4)
a5=c1[a4]
if(o)a5=A.I(a5,c2)
if(j)a5=A.ak(a5,f)
if(p){if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.u(a5,b6[a0])}else{if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.b7(a5,b6[a0],c3)}b6.$flags&2&&A.c(b6)
if(!(a0>=0&&a0<a6))return A.a(b6,a0)
b6[a0]=e}}},
dV(a){var s,r,q
t.t.a(a)
A:{if(a instanceof A.aw){s=a.c
if(s===$){r=a.b!==1||B.a.an(a.a,A.kd())
a.c!==$&&A.Q()
a.c=r
s=r}q=s
break A}if(a instanceof A.Z){s=a.r
if(s===$){r=B.a.an(a.a,A.kd())
a.r!==$&&A.Q()
a.r=r
s=r}q=s
break A}if(a instanceof A.N){q=A.dV(a.a)
break A}q=!1
break A}return q},
jZ(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(c-b===1){if(!(b<a.length))return A.a(a,b)
s=A.dV(a[b])}else s=!1
if(s){if(!(b<a.length))return A.a(a,b)
A.eV(a[b],d,e,a0,a1,a2,a3,a4)
return}s=e.a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
n=s[4]
m=s[5]
l=a3.dy
l.j(0)
for(k=b;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.dV(j))A.bt(j,d,r,q,p,o,n,m,0.0625,l,a3,0,0)}if(l.r===0)a2.j(0)
else{s=a0.a
a3.aO(l,a1,a2,s[0],s[1],s[2],s[3])}i=a4*2
for(s=a4+1,h=i+1,k=b,g=null,f=null;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.dV(j))continue
if(a2.b===0)A.eV(j,d,e,a0,a1,a2,a3,s)
else{if(g==null)g=a3.ap(i)
A.eV(j,d,e,a0,a1,g,a3,s)
if(f==null)f=a3.ap(h)
f.aM(a2)
A.de(f,g,a2,a1?5:2)}}},
eV(a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
a1.a=a4
A:{s=a2 instanceof A.Z
r=s?a2:null
if(s){s=a4.a
q=s[0]
p=s[1]
o=s[2]
n=s[3]
m=s[4]
l=s[5]
s=r.c
if(!s.gaq()){k=a8.dc(a9)
A.cH(s,a3,q,p,o,n,m,l,k)
s=a1.a=new A.bJ([k[0],k[1],k[2],k[3],k[4],k[5]])}else s=a4
j=r.a
A.jZ(j,0,j.length,a3,s,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.N
i=s?a2:null
if(s){A.eV(i.a,a3,a4,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.aw
h=s?a2:null
if(s){g=h.a
s=h.b
if(s===1){A.jZ(g,0,g.length,a3,a4,a5,a6,a7,a8,a9+1)
return}j=g.length
if(j===0){a7.j(0)
return}f=new A.it(a1,a3,a5,a8,a9)
if(0>=j)return A.a(g,0)
f.$2(g[0],a7)
if(g.length===1){if(s===3||s===4)a7.j(0)
return}e=a9*2
d=a8.ap(e)
c=a8.ap(e+1)
for(j=s!==3,b=s===4,a=1;a<g.length;++a){if(a7.b===0)a0=!j||b
else a0=!1
if(a0)return
f.$2(g[a],c)
d.aM(a7)
A.de(d,c,a7,s)}break A}throw A.f(A.aY("Expected a boolean path"))}},
oI(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a5.e
if(a4){s=a5.d.n(a6)
if(0>=s.length)return A.a(s,0)
r=s[0]
if(r<=0)return!1}else r=0
q=b7.bB
if(!a5.cJ(a6,q,b7.cu))return!1
p=A.ab(A.k6(q,b1,b3,b5),a7,a9,-2)
o=A.ab(A.k7(q,b2,b4,b6),a8,b0,-2)
n=A.aa(A.k4(q,b1,b3,b5),a7,a9,2)
m=A.aa(A.k5(q,b2,b4,b6),a8,b0,2)
if(p>=n||o>=m)return!1
l=a5.ay
if(l===$){k=a5.fP()
a5.ay!==$&&A.Q()
a5.ay=k
l=k}if(l!=null){j=b7.dE(l,a6)
if(j.r===0)return!1
a4=b7.dy
a4.j(0)
a4.ac(j,b1,b2,b3,b4,b5,b6)
b7.bC=p
b7.bD=o
b7.bE=n
b7.bF=m
return!0}if(!a4&&a5.z==null&&a5.a.length===1){i=B.a.gab(a5.a)
while(i instanceof A.N)i=i.a
if(i instanceof A.an&&!i.gB()){h=b7.dy
h.j(0)
A.lu(i,a6,0.0625,h,new A.bJ([b1,b2,b3,b4,b5,b6]));++b7.r
if(h.r===0)return!1
b7.bC=p
b7.bD=o
b7.bE=n
b7.bF=m
return!0}}g=Math.max(Math.sqrt(b1*b1+b2*b2),Math.sqrt(b3*b3+b4*b4))
f=g<=0.000001?0.25:B.c.F(0.25/g,0.005,1.5)
e=f*f
d=b7.db
d.j(0)
c=a5.a
for(b=c.length-1;b>=0;--b){if(!(b<c.length))return A.a(c,b)
A.bt(c[b],a6,1,0,0,1,0,0,e,d,b7,0,0)}if(d.r===0)return!1
a=a5.z
if(a!=null){a0=b7.dx
a0.j(0)
A.nZ(d,a,a6,a0,b7.RG)
if(a0.r===0)return!1
a1=a0}else a1=d
if(a4){a2=b7.fr
a2.j(0)
A.lq(a1,r*0.5,a5.r,a5.w,a5.x,f,a2,b7.gdF())
if(a2.r===0)return!1
a1=a2}a3=b7.dy
a3.j(0)
a3.ac(a1,b1,b2,b3,b4,b5,b6)
b7.bC=p
b7.bD=o
b7.bE=n
b7.bF=m
return!0},
iH(a,b,c){var s,r,q=a.b.n(b),p=q.length
if(0>=p)return A.a(q,0)
s=A.b1(q[0])
if(1>=p)return A.a(q,1)
r=A.b1(q[1])
if(2>=p)return A.a(q,2)
return A.kY(c,s,r,A.b1(q[2]))},
od(a,b,c){var s,r,q,p
if(a.c.a!=null){s=c.ct
r=s.h(0,a)
if(r!=null)return r.b
if(s.a>=256)s.D(0,new A.a3(s,s.$ti.i("a3<1>")).ga4(0)).b.a1()
q=A.ei(1024)
p=c.ay
p.toString
s.m(0,a,new A.af(p,q,t.dL))
A.lt(a,b,q.gt())
return q}q=c.aV
if(q==null)q=c.aV=A.ei(1024)
A.lt(a,b,q.gt())
return q},
lt(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a8.c.n(a9),a5=a8.a,a6=a8.x,a7=a8.y
for(s=a4.length,r=a7.length,q=0;q<a5;++q){p=4*q
o=3*q
n=p+1
if(!(n<s))return A.a(a4,n)
n=A.fG(a4[n])
a6.$flags&2&&A.c(a6)
m=a6.length
if(!(o<m))return A.a(a6,o)
a6[o]=n
n=o+1
l=p+2
if(!(l<s))return A.a(a4,l)
l=A.fG(a4[l])
a6.$flags&2&&A.c(a6)
if(!(n<m))return A.a(a6,n)
a6[n]=l
l=o+2
n=p+3
if(!(n<s))return A.a(a4,n)
n=A.fG(a4[n])
a6.$flags&2&&A.c(a6)
if(!(l<m))return A.a(a6,l)
a6[l]=n
if(!(p<s))return A.a(a4,p)
k=B.c.F(a4[p],0,1)
if(q>0){n=q-1
if(!(n<r))return A.a(a7,n)
n=k<a7[n]}else n=!1
if(n){n=q-1
if(!(n>=0&&n<r))return A.a(a7,n)
n=a7[n]}else n=k
a7.$flags&2&&A.c(a7)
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
c=d<=1e-12?0:B.c.F((h-e)/d,0,1)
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
a2=A.kY(A.b1(a8.eT(a4,h)),A.b1(m+(l-m)*c),A.b1(a0+(a1-a0)*c),A.b1(a2+(a3-a2)*c))
b0.$flags&2&&A.c(b0)
if(!(i<b0.length))return A.a(b0,i)
b0[i]=a2}},
jM(a){return new A.bF(a,A.h([],t.ch))},
nu(a){var s=A.dt()
s.scv(new A.h6(new A.bH(t.ao),new A.h7(s),s))
s.aP().$1(a)},
ln(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a3>=a4)return
s=a.w
for(r=0;r<s.length;++r){q=s[r]
if(q.e){if(q.CW)A.eU(q.a,b,c,a0,a1,a2,0,a0)
continue}if(q.b==null&&q.f==null&&!q.CW)continue
p=q.c
o=q.d
A.oD(b,c,a0,a1,a2,p,o)
n=A.nY(c,a0,a1,a2,p,o,a3,a4)
m=n.a
l=n.b
if(q.CW)A.eU(q.a,b,c,a0,a1,a2,0,a0)
else if(m<l)A.eU(q.a,b,c,a0,a1,a2,m,l)
if(m>=l)continue
k=q.z
if(k!=null)for(j=0;j<k.length;++j){i=k[j]
if(i.b==="n")continue
A.B(i.a.e,b,c,a0,a1,a2,m,l,!1)
A.B(i.c,b,c,a0,a1,a2,m,l,!1)
h=i.e
if(h!=null)A.B(h,b,c,a0,a1,a2,m,l,!1)}g=q.at
if(g!=null){A.B(g.a,b,c,a0,a1,a2,m,l,!1)
A.B(g.b,b,c,a0,a1,a2,m,l,!1)}f=q.b
if(f!=null)A.lA(f,b,c,a0,a1,a2,m,l)
e=q.f
if(e!=null){d=q.x
if(d!=null){if(d.a==null)A.B(d,b,c,a0,a1,a2,m,l,!1)}else A.ln(e,b,c,a0,a1+q.r*a2,a2*q.w,m,l)}}},
oD(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=new A.ir(b,d,e,f,g)
for(s=[f,g],r=s.length,q=c-1,p=0;p<r;++p){o=B.c.M(d+s[p]*e-b)
n=Math.max(1,o-1)
m=Math.min(q,o+1)
for(l=n;l<=m;++l)if(!J.l(k.$1(l-1),k.$1(l))){a.$flags&2&&A.c(a)
if(!(l>=0&&l<a.length))return A.a(a,l)
a[l]=1}}},
nY(a,b,c,d,e,f,g,h){var s,r,q=new A.ia(a,c,d),p=c+e*d-a,o=c+f*d-a,n=Math.max(g,B.c.aH(Math.min(p,o))-1),m=Math.min(h,B.c.bv(Math.max(p,o))+2)
if(n>=m)return new A.W(g,g)
while(n<m){s=q.$1(n)
if(s>=e&&s<f)break;++n}for(;m>n;m=r){r=m-1
s=q.$1(r)
if(s>=e&&s<f)break}return new A.W(n,m)},
eU(a,b,c,d,e,f,g,h){var s
if(a.gB())return
A.B(a.a,b,c,d,e,f,g,h,!1)
A.B(a.b,b,c,d,e,f,g,h,!1)
A.B(a.c,b,c,d,e,f,g,h,!1)
A.B(a.d,b,c,d,e,f,g,h,!1)
A.B(a.e,b,c,d,e,f,g,h,!1)
s=a.f
if(s!=null)A.B(s,b,c,d,e,f,g,h,!1)
s=a.r
if(s!=null)A.B(s,b,c,d,e,f,g,h,!1)
s=a.w
if(s!=null)A.B(s,b,c,d,e,f,g,h,!1)
s=a.x
if(s!=null)A.B(s,b,c,d,e,f,g,h,!1)},
lA(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l
if(a.gB())return
A.eU(a.c,b,c,d,e,f,g,h)
for(s=a.b,r=0;r<s.length;++r){q=s[r]
if(q.gB())continue
if(q instanceof A.Z)A.lA(q,b,c,d,e,f,g,h)
else if(q instanceof A.aD){A.B(q.b,b,c,d,e,f,g,h,!1)
A.B(q.c,b,c,d,e,f,g,h,!1)
A.B(q.d,b,c,d,e,f,g,h,!1)
p=q.y
if(p!=null&&!p.gB()){A.B(p.c,b,c,d,e,f,g,h,!1)
A.B(p.d,b,c,d,e,f,g,h,!1)
A.B(p.e,b,c,d,e,f,g,h,!1)
o=p.f
if(o!=null)A.B(o,b,c,d,e,f,g,h,!1)
o=p.r
if(o!=null)A.B(o,b,c,d,e,f,g,h,!1)}n=q.z
if(n!=null&&!n.gB()){A.B(n.b,b,c,d,e,f,g,h,!1)
for(o=n.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.P)(o),++l)A.B(o[l],b,c,d,e,f,g,h,!1)}for(o=q.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.P)(o),++l)A.eT(o[l],b,c,d,e,f,g,h)}}},
eT(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=null
if(a.gB())return
A:{s=a instanceof A.N
r=s?a:i
if(s){A.eT(r.a,b,c,d,e,f,g,h)
break A}s=a instanceof A.Z
q=s?a:i
if(s){A.eU(q.c,b,c,d,e,f,g,h)
for(s=q.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.P)(s),++o)A.eT(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.aw
n=s?a:i
if(s){for(s=n.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.P)(s),++o)A.eT(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.aO
m=s?a:i
if(s){l=m.a
A.B(l.b,b,c,d,e,f,g,h,!1)
A.B(l.c,b,c,d,e,f,g,h,!1)
A.B(l.d,b,c,d,e,f,g,h,!1)
for(s=l.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.P)(s),++o)A.eT(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.an
k=s?a:i
if(s){A.B(k.e,b,c,d,e,f,g,h,k.r.length!==0)
break A}s=a instanceof A.aL
j=s?a:i
if(s){A.B(j.r,b,c,d,e,f,g,h,!1)
A.B(j.w,b,c,d,e,f,g,h,!1)
A.B(j.x,b,c,d,e,f,g,h,!1)
break A}s=a instanceof A.b0
j=s?a:i
if(s){A.B(j.r,b,c,d,e,f,g,h,!1)
A.B(j.w,b,c,d,e,f,g,h,!1)
A.B(j.x,b,c,d,e,f,g,h,!1)
A.B(j.y,b,c,d,e,f,g,h,!1)
A.B(j.z,b,c,d,e,f,g,h,!1)
s=j.Q
if(s!=null)A.B(s,b,c,d,e,f,g,h,!1)
s=j.as
if(s!=null)A.B(s,b,c,d,e,f,g,h,!1)}}},
B(b5,b6,b7,b8,b9,c0,c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=b5.b
if(b4==null)return
s=b4.a
r=s.length
q=Math.max(1,c1)
p=Math.min(b8,c2)
if(q>=p)return
o=new A.ip(b7,b9,c0)
n=new A.iq(b9,c0,b7,q,p,o,b6)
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
a7=Math.max(q,B.c.aH(Math.min(a5,a6))-1)
a8=Math.min(p,B.c.bv(Math.max(a5,a6))+2)
for(a9=a7;a9<a8;++a9){b0=o.$1(a9-1)
b1=o.$1(a9)
b2=b0<b1?b0:b1
b3=b0>b1?b0:b1
if(b2<b&&b3>d){b6.$flags&2&&A.c(b6)
if(!(a9>=0&&a9<b6.length))return A.a(b6,a9)
b6[a9]=1}}}},
l3(a,b,c,d,e,f,g){var s=a*4,r=Math.max(0,B.b.O(b.gb9()-s,2)),q=new Float32Array(a*3),p=new Float64Array(a),o=Math.max(0,B.b.O(b.gb9()-s,2))
new Float64Array(o)
o=Math.max(2,a+Math.max(0,B.b.O(b.gb9()-s,2)))
new Float64Array(o)
s=Math.max(2,a+Math.max(0,B.b.O(b.gb9()-s,2)))
new Uint32Array(s)
return new A.bp(a,r,b,c,d,f,g,e,q,p)},
nK(a,b,c,d,e){return new A.bK(a,b,c,d,e,A.S(t.S,t.D))},
l1(a,b){var s=a.length
return new A.cy(a,b,new Float64Array(s))},
cK(a,b){var s,r,q,p,o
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
return new A.aC(s,r,q,p>o?p:o)},
lm(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return a},
ba(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return B.c.M(a)},
b1(a){if(isNaN(a)||a<=0)return 0
if(a>=1)return 255
return B.c.M(a*255)},
jR(a,b,c,d,e,f,g,h,i){return new A.c6(a,b,c,d,e,f,g,h,i)},
jS(a,b,c){var s,r=a.a,q=!1
if(r!=null){s=r.length
if(0>=s)return A.a(r,0)
if(r[0]===b){if(1>=s)return A.a(r,1)
r=r[1]===c}else r=q}else r=q
return r},
eP(a,b){var s
if(a!=null){s=a.a
if(s!=null){if(0>=s.length)return A.a(s,0)
s=s[0]===b}else s=!1}else s=!0
return s},
nx(a,b,c,d,e){return new A.ae(a,b,c,d,e)},
l4(a,b,c){return new A.hJ(a,b,c)},
l5(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){return new A.a7(a,b,c,d,e,g,l,m,n,k,j,f,i,h,o)},
jO(a,b,c){return new A.Z(a,b,c)},
ny(a,b){return new A.aw(a,b)},
is(a,b,c){if(c>0)return new A.W(a,-b)
if(c<0)return new A.W(-a,b)
return B.aq},
bM(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null
while(a0 instanceof A.N)a0=a0.a
s=a0 instanceof A.du
r=s?a0:a
if(s){r.i1(a1,a2)
return!0}s=a0 instanceof A.aO
q=s?a0:a
if(s){s=q.a.a
p=q.b
if(!(p<s.length))return A.a(s,p)
return A.bM(s[p],a1,a2,a3)}s=a0 instanceof A.Z
r=s?a0:a
if(s){o=r.a
for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bM(o[j],a1,a3,a2))continue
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
r.c.hW(m,q,l,k,a1,a2)
return!0}s=a0 instanceof A.aw
e=s?a0:a
if(s){o=e.a
s=o.length
if(s===0)return!1
if(s===1){p=e.b
if(p===3||p===4)return!1
if(0>=s)return A.a(o,0)
return A.bM(o[0],a1,a2,a3)}p=e.b
if(p===3){if(0>=s)return A.a(o,0)
return A.bM(o[0],a1,a2,a3)}if(p===4){if(0>=s)return A.a(o,0)
if(!A.bM(o[0],a1,a3,a2))return!1
m=a3[0]
q=a3[1]
l=a3[2]
k=a3[3]
for(j=1;j<o.length;++j){if(!A.bM(o[j],a1,a3,a2))return!1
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
return!0}for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bM(o[j],a1,a3,a2))continue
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
nI(a,b,c,d,e,f,g,h,i,j,k){return new A.aD(a,b,c,d,e,f,g,h,i,k,j)},
im:function im(a,b){this.a=a
this.b=b},
hZ:function hZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
fo:function fo(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1){var _=this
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
iy:function iy(a,b){this.a=a
this.b=b},
iz:function iz(a){this.a=a},
iF:function iF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iA:function iA(a,b){this.a=a
this.b=b},
iB:function iB(a,b,c){this.a=a
this.b=b
this.c=c},
iC:function iC(a,b,c){this.a=a
this.b=b
this.c=c},
iD:function iD(a,b,c){this.a=a
this.b=b
this.c=c},
ix:function ix(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iE:function iE(a,b,c){this.a=a
this.b=b
this.c=c},
cq:function cq(a){this.a=a},
fr:function fr(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var _=this
_.b=a
_.x=_.w=_.r=_.f=_.e=0
_.y=null
_.Q=_.z=!1
_.as=b
_.at=c
_.ax=0
_.cy=_.cx=_.CW=_.ch=_.ay=null
_.db=d
_.dx=e
_.dy=f
_.fr=g
_.fx=h
_.fy=i
_.go=j
_.id=k
_.k1=l
_.k2=m
_.k3=null
_.k4=n
_.ok=o
_.p1=p
_.p2=q
_.p3=r
_.p4=s
_.R8=a0
_.RG=a1
_.rx=a2
_.ry=null
_.to=a3
_.x1=a4
_.x2=a5
_.xr=a6
_.y1=a7
_.y2=a8
_.by=_.b4=0
_.bz=a9
_.bA=b0
_.ct=b1
_.aV=null
_.e6=b2
_.bB=b3
_.cu=b4
_.bF=_.bE=_.bD=_.bC=0
_.hp=b5
_.hq=_.e7=0
_.aG=null},
fs:function fs(a,b){this.a=a
this.b=b},
ft:function ft(a){this.a=a},
fu:function fu(a){this.a=a},
fv:function fv(a){this.a=a},
dw:function dw(a,b){this.a=a
this.b=b
this.c=0},
af:function af(a,b,c){this.a=a
this.b=b
this.$ti=c},
bZ:function bZ(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
iu:function iu(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
it:function it(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
d:function d(a,b){this.a=a
this.b=b},
bF:function bF(a,b){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$
_.w=b
_.x=1
_.z=_.y=!1
_.as=_.Q=$
_.at=null
_.ax=-1
_.ay=null},
h9:function h9(){},
ha:function ha(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fX:function fX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fY:function fY(a,b,c){this.a=a
this.b=b
this.c=c},
fW:function fW(a){this.a=a},
h2:function h2(a,b,c){this.a=a
this.b=b
this.c=c},
h4:function h4(a,b,c){this.a=a
this.b=b
this.c=c},
h5:function h5(a,b,c){this.a=a
this.b=b
this.c=c},
h3:function h3(a){this.a=a},
h1:function h1(a,b,c){this.a=a
this.b=b
this.c=c},
h_:function h_(){},
h0:function h0(){},
h7:function h7(a){this.a=a},
h6:function h6(a,b,c){this.a=a
this.b=b
this.c=c},
fZ:function fZ(a,b){this.a=a
this.b=b},
fU:function fU(a,b){this.a=a
this.b=b},
fV:function fV(a,b){this.a=a
this.b=b},
h8:function h8(){},
ir:function ir(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ia:function ia(a,b,c){this.a=a
this.b=b
this.c=c},
ip:function ip(a,b,c){this.a=a
this.b=b
this.c=c},
iq:function iq(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
he:function he(a,b){this.a=a
this.b=b},
hW:function hW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eH:function eH(a){this.b=a},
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
bp:function bp(a,b,c,d,e,f,g,h,i,j){var _=this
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
N:function N(a){this.a=a},
aO:function aO(a,b){this.a=a
this.b=b},
bK:function bK(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.as=f},
i2:function i2(){},
cy:function cy(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=$},
hb:function hb(){},
c6:function c6(a,b,c,d,e,f,g,h,i){var _=this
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
ae:function ae(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
hJ:function hJ(a,b,c){this.a=a
this.b=b
this.c=c},
eG:function eG(a,b){this.a=a
this.b=b},
a7:function a7(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.k1=_.id=_.go=_.fx=_.fr=_.dy=_.dx=$
_.k2=null
_.k3=0/0},
hO:function hO(){},
hM:function hM(){},
hN:function hN(){},
hP:function hP(){},
Z:function Z(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=$
_.Q=_.z=null
_.at=_.as=0/0
_.ay=_.ax=$},
hF:function hF(){},
hH:function hH(){},
hI:function hI(){},
hG:function hG(){},
aw:function aw(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$
_.w=null
_.x=0/0},
hS:function hS(){},
hR:function hR(){},
du:function du(){},
an:function an(a,b,c,d){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.c=null
_.d=0/0},
aL:function aL(a,b,c,d,e){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.c=null
_.d=0/0},
b0:function b0(a,b,c,d,e,f,g,h,i){var _=this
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
aD:function aD(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
_.ch=_.ay=_.ax=_.at=_.as=$},
i_:function i_(){},
co(a,b){var s=new Float32Array(b),r=new Float32Array(b),q=new Int32Array(a),p=new Int32Array(a)
return new A.a9(s,r,q,p,new Uint8Array(a))},
by:function by(a){this.a=a},
a9:function a9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=_.f=0
_.x=!1},
de(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=65536
if(a9===4){A.fw(a6,a7,a8)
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
break}if(a8.aT(f,c,a0-c,l)){l=a6.a
j=l.b
if(j!=null){a3=o.a(A.q($.k.memory).buffer)
a4=l.a
s=new Int32Array(a3,j,a4)}else{l=l.c
l.toString
s=l}l=a7.a
j=l.b
if(j!=null){a3=o.a(A.q($.k.memory).buffer)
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
fw(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
if(a3>0&&a7.aT(h,a1,a2-a1,a3)){l=a5.a
j=l.b
if(j!=null){d=s.a(A.q($.k.memory).buffer)
a4=l.a
p=new Int32Array(d,j,a4)}else{l=l.c
l.toString
p=l}l=a6.a
j=l.b
if(j!=null){d=s.a(A.q($.k.memory).buffer)
a4=l.a
o=new Int32Array(d,j,a4)}else{l=l.c
l.toString
o=l}}}if(a<=a0)n+=2
if(a0<=a)m+=2}}},
kB(a){var s=$.lV(),r=new Int32Array(0)
return new A.f6(Math.max(64,a),s,s,s,s,s,r)},
cU(a){if(a>=-1048576&&a<=1048576)return B.c.M(a*256)
if(!isFinite(a))return 0
return a>0?268435456:-268435456},
jq(a,b){var s=B.b.aL(B.b.I(a,9),32)
if(s<0)s=-s
if(!b)return s>=256?256:s
s&=511
return s>256?512-s:s},
av:function av(a){var _=this
_.a=a
_.b=0
_.d=_.c=2147483647
_.f=_.e=0},
f6:function f6(a,b,c,d,e,f,g){var _=this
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
bE(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.k.A(a,0,b,$.kj())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.k.A(a,s,q,$.kj())}},
kY(a,b,c,d){if(a===0)return 0
if(a===255)return(b<<16|c<<8|d|4278190080)>>>0
return(a<<24|B.b.O(b*a+127,255)<<16|B.b.O(c*a+127,255)<<8|B.b.O(d*a+127,255))>>>0},
ak(a,b){if(b>=256)return a
if(b<=0||a===0)return 0
return((a&16711935)*b+8388736>>>8&16711935|(a>>>8&16711935)*b+8388736&4278255360)>>>0},
u(a,b){var s,r,q,p
if(a===0)return b
s=a>>>24
if(s===255||b===0)return a
r=255-s
q=(b&16711935)*r+8388736
p=(b>>>8&16711935)*r+8388736
return a+((B.b.I(q+(B.b.I(q,8)&16711935),8)&16711935|p+(B.b.I(p,8)&16711935)&4278255360)>>>0)},
I(a,b){var s,r
if(b>=255)return a
if(b<=0||a===0)return 0
s=(a&16711935)*b+8388736
r=(a>>>8&16711935)*b+8388736
return(B.b.I(s+(B.b.I(s,8)&16711935),8)&16711935|r+(B.b.I(r,8)&16711935)&4278255360)>>>0},
kX(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(f===0||e.b===0)return
if(a0!=null&&A.pw(a0,b,c,d,e.a,e.b,f))return
s=e.b*2
r=e.a.gt()
for(q=r.length,p=a.length,o=p>>>1,p=p>>>2,n=null,m=null,l=0;l<s;l+=2){if(!(l<q))return A.a(r,l)
k=r[l]
j=l+1
if(!(j<q))return A.a(r,j)
i=r[j]
h=(i&255)+1
g=h===256?f:A.ak(f,h)
if(g===0)continue
j=g>>>24===255
j
!j
A.kU(a,n,m,((k>>>16)-c)*d+((k&65535)-b),i>>>8,g)}},
kU(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
if(a3===0||a2<=0)return
s=a1+a2
r=a3>>>24
if(r===255)if(b!=null&&a2>=8){q=(a1+3&4294967292)>>>0
for(p=a.$flags|0,o=a1;o<q;o=n){n=o+1
p&2&&A.c(a)
if(!(o>=0&&o<a.length))return A.a(a,o)
a[o]=a3}m=o>>>2
l=s>>>2
k=$.lY()
k.$flags&2&&A.c(k)
k[0]=a3
j=k[0]
k[0]=a3
i=k[0]
k[0]=a3
h=k[0]
k[0]=a3
g=new A.eh(j,i,h,k[0])
for(;m<l;m=f){f=m+1
b.m(0,m,g)}o=m<<2>>>0
for(;o<s;o=n){n=o+1
p&2&&A.c(a)
if(!(o<a.length))return A.a(a,o)
a[o]=a3}}else{e=s-3
for(p=a.$flags|0,o=a1;o<e;){p&2&&A.c(a)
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
p&2&&A.c(a)
if(!(o>=0&&o<a.length))return A.a(a,o)
a[o]=a3}}else{d=255-r
for(p=a.length,k=a.$flags|0,o=a1;o<s;++o){if(!(o>=0&&o<p))return A.a(a,o)
c=a[o]
j=c===0?a3:A.nh(a3,c,d)
k&2&&A.c(a)
a[o]=j}}},
nh(a,b,c){var s=(b&16711935)*c+8388736,r=(b>>>8&16711935)*c+8388736
return a+((B.b.I(s+(B.b.I(s,8)&16711935),8)&16711935|r+(B.b.I(r,8)&16711935)&4278255360)>>>0)},
nj(d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=1023
if(d6===0||d4.b===0)return
s=e5-e3
r=e6-e4
q=s*s+r*r
if(q<=1e-12){if(0>=d5.length)return A.a(d5,0)
p=d5[0]
A.kX(d0,d1,d2,d3,d4,d6<255?A.I(p,d6):p,null)
return}o=1/q
n=(d7*s+d8*r)*o
m=d4.b*2
l=d4.a.gt()
k=d6>=255
j=d5.length
if(k){if(0>=j)return A.a(d5,0)
i=d5[0]}else{if(0>=j)return A.a(d5,0)
i=A.I(d5[0],d6)}if(k){if(1023>=j)return A.a(d5,1023)
h=d5[1023]}else{if(1023>=j)return A.a(d5,1023)
h=A.I(d5[1023],d6)}g=new A.fE(d0,null,null)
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
if(a9<=0&&d){g.$3(a6===256?i:A.ak(i,a6),b0,a5)
continue}if(a9>=1&&c){g.$3(a6===256?h:A.ak(h,a6),b0,a5)
continue}b1=b0+a5
a1=a6===256
if(a1&&k){b2=b1-3
for(b3=b0;b3<b2;a9=a1){b4=a9+n
b5=b4+n
b6=b5+n
a1=b6+n
b7=a9>0
if(b7&&a9<1&&b6>0&&b6<1){b8=B.c.J(a9*1023+0.5)
b9=B.c.J(b4*1023+0.5)
c0=B.c.J(b5*1023+0.5)
c1=B.c.J(b6*1023+0.5)}else{if(!b7)b8=0
else b8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(b4>0))b9=0
else b9=b4>=1?c9:B.c.J(b4*1023+0.5)
if(!(b5>0))c0=0
else c0=b5>=1?c9:B.c.J(b5*1023+0.5)
if(!(b6>0))c1=0
else c1=b6>=1?c9:B.c.J(b6*1023+0.5)}if(!(b8>=0&&b8<j))return A.a(d5,b8)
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
if((c2&c3&c4&c5)>>>0>=4278190080){b&2&&A.c(d0)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
d0[b3]=c2
if(!(b7>=0&&b7<f))return A.a(d0,b7)
d0[b7]=c3
if(!(c6>=0&&c6<f))return A.a(d0,c6)
d0[c6]=c4
if(!(b4>=0&&b4<f))return A.a(d0,b4)
d0[b4]=c5}else{if(!(b3>=0&&b3<f))return A.a(d0,b3)
c7=A.u(c2,d0[b3])
b&2&&A.c(d0)
d0[b3]=c7
if(!(b7>=0&&b7<f))return A.a(d0,b7)
d0[b7]=A.u(c3,d0[b7])
if(!(c6>=0&&c6<f))return A.a(d0,c6)
d0[c6]=A.u(c4,d0[c6])
if(!(b4>=0&&b4<f))return A.a(d0,b4)
d0[b4]=A.u(c5,d0[b4])}b3+=4}while(b3<b1){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=d5[c8]
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}}else if(k)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.ak(d5[c8],a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}else if(a1)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.I(d5[c8],d6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}else for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
p=A.ak(A.I(d5[c8],d6),a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(p,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}}},
nk(d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=1023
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
if(b6>=1&&b7>=1&&b8>=1&&b9>=1){if(e){a0&2&&A.c(d4)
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
a3=A.u(f,d4[b5])
a0&2&&A.c(d4)
d4[b5]=a3
a3=b5+1
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.u(f,d4[a3])
a3=b5+2
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.u(f,d4[a3])
a3=b5+3
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.u(f,d4[a3])}b5+=4
continue}c0=Math.sqrt(b6)
c1=Math.sqrt(b7)
c2=Math.sqrt(b8)
c3=Math.sqrt(b9)
a3=!(c0<1)?d3:B.c.J(c0*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c4=d9[a3]
a3=!(c1<1)?d3:B.c.J(c1*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c5=d9[a3]
a3=!(c2<1)?d3:B.c.J(c2*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c6=d9[a3]
a3=!(c3<1)?d3:B.c.J(c3*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c7=d9[a3]
a3=b5+1
c8=b5+2
c9=b5+3
if((c4&c5&c6&c7)>>>0>=4278190080){a0&2&&A.c(d4)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
d4[b5]=c4
if(!(a3>=0&&a3<d))return A.a(d4,a3)
d4[a3]=c5
if(!(c8>=0&&c8<d))return A.a(d4,c8)
d4[c8]=c6
if(!(c9>=0&&c9<d))return A.a(d4,c9)
d4[c9]=c7}else{if(!(b5>=0&&b5<d))return A.a(d4,b5)
c1=A.u(c4,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c1
if(!(a3>=0&&a3<d))return A.a(d4,a3)
d4[a3]=A.u(c5,d4[a3])
if(!(c8>=0&&c8<d))return A.a(d4,c8)
d4[c8]=A.u(c6,d4[c8])
if(!(c9>=0&&c9<d))return A.a(d4,c9)
d4[c9]=A.u(c7,d4[c9])}b5+=4}while(b5<b3){d0=b0*b0+b1*b1
d1=!(d0<1)?d3:B.c.J(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
a3=d9[d1]
if(!(b5>=0&&b5<d))return A.a(d4,b5)
a3=A.u(a3,d4[b5])
a0&2&&A.c(d4)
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
c8=!(c0<1)?d3:B.c.J(c0*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c4=d9[c8]
c8=!(c1<1)?d3:B.c.J(c1*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c5=d9[c8]
c8=!(c2<1)?d3:B.c.J(c2*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c6=d9[c8]
c8=!(c3<1)?d3:B.c.J(c3*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c7=d9[c8]}if(h){c4=A.I(c4,e0)
c5=A.I(c5,e0)
c6=A.I(c6,e0)
c7=A.I(c7,e0)}if(a3){c4=A.ak(c4,a7)
c5=A.ak(c5,a7)
c6=A.ak(c6,a7)
c7=A.ak(c7,a7)}if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.u(c4,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c8
c8=b5+1
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.u(c5,d4[c8])
c8=b5+2
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.u(c6,d4[c8])
c8=b5+3
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.u(c7,d4[c8])
b5+=4}while(b5<b3){d0=b0*b0+b1*b1
d1=!(d0<1)?d3:B.c.J(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
d2=d9[d1]
if(h)d2=A.I(d2,e0)
if(a3)d2=A.ak(d2,a7)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.u(d2,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c8
b0+=p
b1+=o;++b5}}}},
aJ(a){var s=A.i(a)+128
return B.b.I(s+B.b.I(s,8),8)},
jI(a,b,c,d,e){var s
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
break}return A.aJ(a*(255-d)+b*(255-c)+s)},
b7(a,b,c){var s,r,q,p,o,n,m,l,k,j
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
k=s+r-A.aJ(s*r)
j=!0
if(c!==6)if(c!==7)if(c!==9)j=c>=12&&c<=15
if(j)return A.ng(q,o,m,p,n,l,s,r,k,c)
if(c===2)return(k<<24|q+p-A.aJ(q*p)<<16|o+n-A.aJ(o*n)<<8|m+l-A.aJ(m*l))>>>0
return(k<<24|A.jI(q,p,s,r,c)<<16|A.jI(o,n,s,r,c)<<8|A.jI(m,l,s,r,c))>>>0},
ng(a,b,c,d,e,f,g,h,i,j){var s=a/g,r=b/g,q=c/g,p=new A.aM(s,r,q),o=d/h,n=e/h,m=f/h,l=new A.aM(o,n,m)
switch(j){case 12:s=A.fC(A.kV(p,A.jJ(l)),A.eu(l))
break
case 13:s=A.fC(A.kV(l,A.jJ(p)),A.eu(l))
break
case 14:s=A.fC(p,A.eu(l))
break
case 15:s=A.fC(l,A.eu(p))
break
default:s=new A.aM(A.jH(o,s,j),A.jH(n,r,j),A.jH(m,q,j))
break}r=new A.fB(h,g,i)
q=r.$3(a,d,s.a)
if(typeof q!=="number")return q.au()
o=r.$3(b,e,s.b)
if(typeof o!=="number")return o.au()
s=r.$3(c,f,s.c)
if(typeof s!=="number")return A.o(s)
return(i<<24|q<<16|o<<8|s)>>>0},
jH(a,b,c){var s,r
if(c===6){if(a===0)s=0
else s=b===1?1:Math.min(1,a/(1-b))
return s}if(c===7){if(a===1)s=1
else s=b===0?0:1-Math.min(1,(1-a)/b)
return s}if(b<=0.5)return a-(1-2*b)*a*(1-a)
r=a<=0.25?((16*a-12)*a+4)*a:Math.sqrt(a)
return a+(2*b-1)*(r-a)},
eu(a){return 0.3*a.a+0.59*a.b+0.11*a.c},
jJ(a){var s=a.a,r=a.b,q=a.c
return Math.max(s,Math.max(r,q))-Math.min(s,Math.min(r,q))},
kV(a,b){var s=a.a,r=a.b,q=a.c,p=Math.min(s,Math.min(r,q)),o=A.jJ(a)
if(o===0)return B.ax
return new A.aM((s-p)*b/o,(r-p)*b/o,(q-p)*b/o)},
fC(a,b){var s=b-A.eu(a),r=a.a,q=a.b,p=a.c,o=new A.fD(s,Math.min(r,Math.min(q,p))+s,b,Math.max(r,Math.max(q,p))+s)
return new A.aM(o.$1(r),o.$1(q),o.$1(p))},
kT(a,b){var s,r,q,p,o,n,m,l,k,j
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
return(s+r-A.aJ(s*r)<<24|A.aJ(o*p+n*q+o*n)<<16|A.aJ(m*p+l*q+m*l)<<8|A.aJ(k*p+j*q+k*j))>>>0},
ni(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2===0)return
if(a4!=null&&A.po(a4,b,c,a0,a1.a,a1.b,a2,a3))return
s=a1.a.gt()
r=a1.b*2
if(a3===1){for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ak(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.kT(h,d)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}return}for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ak(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.b7(h,d,a3)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}},
kW(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(b0<=0)return
s=b0<255
r=a1*a2+a0
q=a5*a6+a4
for(p=a9===0,o=a.length,n=a3.length,m=a9===1,l=0,k=0,j=0,i=0,h=0,g=0;g<a8;++g,r+=a2,q+=a6)for(f=0;f<a7;++f){e=q+f
if(!(e>=0&&e<n))return A.a(a3,e)
d=a3[e]
if(d===0)continue
if(s){if(d!==l){k=A.I(d,b0)
l=d}if(k===0)continue
d=k}e=r+f
if(!(e>=0&&e<o))return A.a(a,e)
c=a[e]
if(c===0){a.$flags&2&&A.c(a)
a[e]=d
continue}if(p){b=A.u(d,c)
a.$flags&2&&A.c(a)
a[e]=b}else{if(d!==j||c!==i){h=m?A.kT(d,c):A.b7(d,c,a9)
i=c
j=d}a.$flags&2&&A.c(a)
a[e]=h}}},
fE:function fE(a,b,c){this.a=a
this.b=b
this.c=c},
fB:function fB(a,b,c){this.a=a
this.b=b
this.c=c},
fD:function fD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oO(a){var s,r,q,p,o,n=a.length
for(s=0;s+4<n;++s){if(!(s<n))return A.a(a,s)
if(a[s]!==34)continue
r=s+1
q=r+1
p=q<n
if(p){if(!(r<n))return A.a(a,r)
o=a[r]===92}else o=!1
if(o)return!0
if(!(r<n))return A.a(a,r)
if(a[r]===120&&p&&a[q]===34){r+=2
for(;;){q=r<n
if(q){p=a[r]
p=p===32||p===9||p===10||p===13}else p=!1
if(!p)break;++r}if(q&&a[r]===58){++r
for(;;){q=r<n
if(q){p=a[r]
p=p===32||p===9||p===10||p===13}else p=!1
if(!p)break;++r}if(q&&a[r]===34)return!0}}}return!1},
nw(a,b,c){var s,r,q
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
nv(a,b,c){var s,r,q,p,o=null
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
cn:function cn(a,b){this.a=a
this.b=b},
hQ:function hQ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0
_.f=d
_.r=e},
fJ:function fJ(a,b,c){this.a=a
this.b=b
this.c=c},
e6:function e6(a){this.a=a},
mU(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!isFinite(q)||Math.abs(q)>1e18)return!1}return!0},
mT(a){var s,r,q
for(s=a.length,r=1;r<s;r+=2){q=a[r]
if(!isFinite(q)||Math.abs(q)>1e15)return!1}return!0},
di(a){if(a>34028234663852886e22)return 34028234663852886e22
if(a<-34028234663852886e22)return-34028234663852886e22
return isNaN(a)?0:a},
dj(a,b,c){var s
if(a===b)return a
s=a+(b-a)*c
if(s>34028234663852886e22)return 34028234663852886e22
if(s<-34028234663852886e22)return-34028234663852886e22
return isNaN(s)?a:s},
nn(a){var s,r,q,p=a.length
if(p===1){if(0>=p)return A.a(a,0)
s=a[0]
if(s===0)return $.cf()
if(s===100)return $.eY()
if(s===1)return $.f_()}else if(p===2){if(0>=p)return A.a(a,0)
r=a[0]
if(1>=p)return A.a(a,1)
q=a[1]
if(r===0&&q===0)return $.f0()
if(r===100&&q===100)return $.eZ()}return A.kZ(a)},
kZ(a){return new A.T(new Float32Array(A.b2(a)),null,!1,$.ce(),!1)},
ew(a){return new A.T(a,null,!1,$.ce(),!1)},
nm(){var s,r,q,p=new Float32Array(256)
for(s=0;s<256;++s){r=s/255
q=r<=0.04045?r/12.92:Math.pow((r+0.055)/1.055,2.4)
if(!(s<256))return A.a(p,s)
p[s]=q}return p},
nl(){var s,r,q,p=new Float32Array(4097)
for(s=0;s<=4096;++s){r=s/4096
q=r<=0.0031308?r*12.92:Math.pow(r,0.4166666666666667)*1.055-0.055
if(!(s<4097))return A.a(p,s)
p[s]=q}return p},
fG(a){var s,r,q,p
if(a<=0)return 0
if(a>=1)return 1
if(a<=0.0031308)return a*12.92
s=a*4096
r=B.c.aH(s)
if(r>=4096)return 1
q=$.lZ()
if(!(r>=0))return A.a(q,r)
p=q[r]
return p+(q[r+1]-p)*(s-r)},
fa:function fa(a,b,c,d,e,f,g,h,i,j){var _=this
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
T:function T(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e
_.r=0
_.w=0/0},
dL:function dL(a,b){this.a=a
this.b=b},
iQ(a){var s,r,q,p,o,n,m=[],l=[]
for(s=a.length,r=t.p,q=t.a,p=0;p<a.length;a.length===s||(0,A.P)(a),++p){o=a[p]
A:{if(r.b(o)){m.push(q.a(o.buffer))
n=o
break A}if(A.n(o)){n=o
break A}if(typeof o=="number"){n=o
break A}if(typeof o=="string"){n=o
break A}if(A.aR(o)){n=o
break A}if(o==null){n=null
break A}n=A.C(A.aG("Unsupported raster worker field",null))}l.push(n)}return new A.W(l,m)},
p7(f5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4=null
A:{s=t.e6.b(f5)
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
p=A.n(r)
if(p){A.i(r)
q=b5[2]
n=typeof q=="string"
if(n){A.E(q)
o=b5[7]
b8=t.p
if(b8.b(o)){b8.a(o)
b9=b5[11]
l=A.aR(b9)
if(l){A.ax(b9)
m=b5[1]
j=A.n(m)
if(j){A.i(m)
k=b5[12]
h=A.n(k)
if(h){A.i(k)
i=b5[8]
f=A.n(i)
if(f){A.i(i)
g=b5[6]
d=A.n(g)
if(d){A.i(g)
e=b5[5]
b=A.n(e)
if(b){A.i(e)
c=b5[10]
a0=A.n(c)
if(a0){A.i(c)
a=b5[3]
a2=A.n(a)
if(a2){A.i(a)
a1=b5[4]
b4=A.n(a1)
b3=a}b2=c}b1=e}b0=g}a9=i}a8=k}a7=m}a6=b9}a5=o}a4=q}a3=r}}}else{b6=f4
b7=!1}if(b4){b4=[0,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,A.i(a2?a1:f5.a[4])]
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
if(t.e0.b(f5)){d3=!0
d4=!0
d5=!0
if(s)b5=b6
else{b6=f5.a[0]
b5=b6
s=!0}if(4===b5){if(b7)b5=r
else{r=f5.a[14]
b5=r
b7=d3}if(A.n(b5)){if(b7)b5=r
else{r=f5.a[14]
b5=r
b7=d3}A.i(b5)
if(p)b8=q
else{q=f5.a[7]
b8=q
p=d4}if(typeof b8=="string"){if(p)b8=q
else{q=f5.a[7]
b8=q
p=d4}A.E(b8)
d6=f5.a
d7=d6[18]
if(A.n(d7)){A.i(d7)
d8=d6[16]
if(A.n(d8)){A.i(d8)
if(n)d9=o
else{o=d6[12]
d9=o
n=!0}e0=t.p
if(e0.b(d9)){a5=e0.a(n?o:d6[12])
e1=d6[22]
if(A.n(e1)){A.i(e1)
e2=d6[1]
if(A.n(e2)){A.i(e2)
if(l)d9=m
else{m=d6[6]
d9=m
l=!0}if(A.n(d9)){a7=A.i(l?m:d6[6])
if(j)d9=k
else{k=d6[23]
d9=k
j=d5}if(A.n(d9)){if(j)d9=k
else{k=d6[23]
d9=k
j=d5}A.i(d9)
e3=d6[19]
if(A.n(e3)){A.i(e3)
e4=d6[17]
if(A.n(e4)){A.i(e4)
if(h)e0=i
else{i=d6[13]
e0=i
h=!0}if(A.n(e0)){a9=A.i(h?i:d6[13])
if(f)e0=g
else{g=d6[11]
e0=g
f=!0}if(A.n(e0)){b0=A.i(f?g:d6[11])
if(d)e0=e
else{e=d6[10]
e0=e
d=!0}if(A.n(e0)){b1=A.i(d?e:d6[10])
if(b)e0=c
else{c=d6[20]
e0=c
b=!0}if(A.n(e0)){b2=A.i(b?c:d6[20])
if(a0)e0=a
else{a=d6[8]
e0=a
a0=!0}if(A.n(e0)){b3=A.i(a0?a:d6[8])
if(a2)e0=a1
else{a1=d6[9]
e0=a1
a2=!0}if(A.n(e0)){c7=A.i(a2?a1:d6[9])
e5=d6[4]
if(A.n(e5)){A.i(e5)
e6=d6[5]
if(A.n(e6)){A.i(e6)
e7=d6[3]
if(A.n(e7)){A.i(e7)
e8=d6[2]
if(A.n(e8)){A.i(e8)
e9=d6[21]
c1=A.n(e9)
if(c1){A.i(e9)
c0=d6[15]
b4=t.aD.b(c0)
d2=e9}d1=e8}d0=e7}c9=e6}c8=e5}}}}}}}c6=e4}c5=e3}a8=d9}}c4=e2}a6=e1}}c3=d8}c2=d7}a4=b8}a3=b5}}}if(b4){b4=c1?c0:f5.a[15]
b4=[4,a3,a4,c2,c3,a5,a6,c4,a7,a8,c5,c6,a9,b0,b1,b2,b3,c7,c8,c9,d0,d1,d2,t.aD.a(b4)]
break A}f0=f4
f1=!1
a3=f4
b4=!1
if(t.bA.b(f5)){d3=!0
if(s)b5=b6
else{b6=f5.a
b5=b6
s=!0}if(1===b5){if(b7)b5=r
else{r=f5.c
b5=r
b7=d3}f1=A.n(b5)
if(f1){if(b7)b5=r
else{r=f5.c
b5=r
b7=d3}A.i(b5)
f0=f5.b
b4=typeof f0=="string"
a3=b5}}}if(b4){b4=[1,a3,A.E(f1?f0:f5.b)]
break A}f2=f4
f3=!1
a3=f4
b4=!1
if(t.ca.b(f5)){if(s)b5=b6
else{b6=f5.a
b5=b6
s=!0}if(3===b5){if(b7)b5=r
else{r=f5.c
b5=r
b7=!0}f3=A.n(b5)
if(f3){a3=A.i(b7?r:f5.c)
f2=f5.b
b4=typeof f2=="string"}}}if(b4){b4=[3,a3,A.E(f3?f2:f5.b)]
break A}a4=f4
b4=!1
if(t.dH.b(f5))if(2===(s?b6:f5.a)){if(p)b5=q
else{q=f5.b
b5=q
p=!0}if(typeof b5=="string"){a4=A.E(p?q:f5.b)
if(j)b4=k
else{k=f5.c
b4=k
j=!0}b4=A.n(b4)}}if(b4){b4=[2,a4,A.i(j?k:f5.c)]
break A}b4=A.C(A.aG("Unsupported raster worker reply",f4))}return A.iQ(b4)},
dq:function dq(a){this.a=a},
pu(a,b,c){var s
if(c<=0||b<=1)return 0
s=b-1
return B.b.F(B.c.aH(Math.min(a*c,s)),0,s)},
px(c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a={},a0=t.bU,a1=A.h([],a0),a2=A.co(32,512),a3=A.co(32,512),a4=A.co(32,512),a5=A.co(32,512),a6=A.co(32,512),a7=t.fM,a8=A.h([],a7),a9=A.h([],a7),b0=A.h([],a7),b1=A.h([],a7),b2=A.h([],a7),b3=A.h([],a7),b4=t.dh,b5=A.h([],b4),b6=A.h([],t.cU),b7=A.h([],b4),b8=A.h([],t.by),b9=t.n,c0=A.h([],b9)
b9=A.h([],b9)
s=new Float64Array(256)
r=A.h([],a0)
q=A.h([],a7)
a7=A.h([],a7)
p=A.h([],a0)
a0=A.h([],a0)
o=A.h([],t.a2)
b4=A.h([],b4)
n=new Float64Array(4)
m=new Float64Array(4)
l=A.h([],t.a1)
k=$.k!=null
j=new A.fr(k,new A.ah(t.el),a1,a2,a3,a4,a5,a6,a8,a9,b0,b1,b2,b3,b5,b6,b7,b8,c0,b9,new A.by(s),!1,r,q,a7,p,a0,o,new A.ah(t.gS),new A.ah(t.fk),new A.ah(t.gj),b4,n,m,l)
a0=t.N
i=A.S(a0,a0)
a1=new Uint8Array(36)
a2=new Uint8Array(16)
a3=new Uint8Array(65536)
h=new A.f3(null,2,A.S(a0,t.hd),A.kH(a0),A.S(a0,t.eY),a1,a2,a3)
a1=new Int32Array(16384)
g=new A.fd(a1,new Uint8Array(131072))
f=A.S(a0,t.fW)
e=A.S(a0,t.ae)
d=A.S(a0,t.S)
c=new A.fy()
$.ki()
a0=$.jF.$0()
c.a=a0
c.b=null
b=A.ei(65536)
a.a=null
a.b=0
a.c=new Uint8Array(0)
a.d=new Uint8Array(0)
a.e=null
a0=new A.ja(c)
a1=new A.j9(a,b)
a2=new A.jb(b)
a3=new A.jc(a,b)
a4=new A.jk(f,d,e)
a5=new A.je(f,e,h,d,j)
a6=new A.jj(i,c1)
a7=c1.a
new A.cw(a7,A.p(a7).i("cw<1>")).hD(new A.j6(a,h,f,e,d,j,b,c1,new A.jd(f,j,e,d,i),i,a4,a1,a2,a3,a5,a6,c,a0,g,new A.jf(c1,h,a1,b,a4,a3,f,a6,g,c,j,a0,a5,a2,new A.j8(a))))},
j8:function j8(a){this.a=a},
ja:function ja(a){this.a=a},
j9:function j9(a,b){this.a=a
this.b=b},
jb:function jb(a){this.a=a},
jc:function jc(a,b){this.a=a
this.b=b},
jk:function jk(a,b,c){this.a=a
this.b=b
this.c=c},
jl:function jl(a,b){this.a=a
this.b=b},
je:function je(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jd:function jd(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jj:function jj(a,b){this.a=a
this.b=b},
jf:function jf(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.ax=o},
jh:function jh(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
jg:function jg(a,b,c,d,e,f,g,h,i,j){var _=this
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
ji:function ji(a,b,c,d,e,f,g,h,i,j){var _=this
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
j6:function j6(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){var _=this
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
j7:function j7(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
eS(a,b){var s=0,r=A.io(t.p),q,p,o,n,m,l,k,j
var $async$eS=A.iM(function(c,d){if(c===1)return A.ic(d,r)
for(;;)switch(s){case 0:l=v.G
k=A.q(A.q(A.q(A.q(new l.Blob(A.h([a],t.as))).stream()).pipeThrough(A.q(new l.DecompressionStream("gzip")))).getReader())
j=new A.fS(A.h([],t.gN))
l=t.dE,p=t.m,o=0
case 3:s=5
return A.c7(A.eX(A.q(k.read()),p),$async$eS)
case 5:n=d
if(A.ax(n.done)){s=4
break}m=l.a(n.value)
if(m==null)m=null
if(m==null||m.length===0){s=3
break}o+=m.length
s=o>b?6:7
break
case 6:s=8
return A.c7(A.eX(A.q(k.cancel()),t.U),$async$eS)
case 8:throw A.f(B.V)
case 7:j.l(0,m)
s=3
break
case 4:q=j.hT()
s=1
break
case 1:return A.id(q,r)}})
return A.ie($async$eS,r)},
pl(){var s,r,q=null,p={},o=new A.hc(new A.cv(q,q,q,q,t.co))
p.a=!1
p.b=0
p.c=A.kC(q,t.H)
s=A.q(v.G.self)
p=new A.j_(p,new A.j0(p,o),o)
if(typeof p=="function")A.C(A.aG("Attempting to rewrap a JS function.",q))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.o5,p)
r[$.kf()]=p
s.onmessage=r},
j0:function j0(a,b){this.a=a
this.b=b},
j_:function j_(a,b,c){this.a=a
this.b=b
this.c=c},
iZ:function iZ(a,b,c){this.a=a
this.b=b
this.c=c},
hc:function hc(a){this.a=a},
lS(a){return v.mangledGlobalNames[a]},
pb(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=!0
if(b>0)if(c>0)g=b*c>a.length
if(g)return new A.aN([!0,0,0,0,0])
for(g=a.length,s=0;s<c;){r=s*b
q=r+b
o=r
for(;;){if(!(o<q)){p=!1
break}if(!(o>=0&&o<g))return A.a(a,o)
if(a[o]!==0){p=!0
break}++o}if(p)break;++s}if(s===c)return new A.aN([!0,0,0,0,0])
n=c-1
while(n>s){r=n*b
q=r+b
o=r
for(;;){if(!(o<q)){p=!1
break}if(!(o>=0&&o<g))return A.a(a,o)
if(a[o]!==0){p=!0
break}++o}if(p)break;--n}m=b-1
l=s
k=m
j=0
for(;;){if(!(l<=n)){m=k
break}r=l*b
for(i=0;i<k;++i){h=r+i
if(!(h>=0&&h<g))return A.a(a,h)
if(a[h]!==0){k=i
break}}for(i=m;i>j;--i){h=r+i
if(!(h>=0&&h<g))return A.a(a,h)
if(a[h]!==0){j=i
break}}if(k===0&&j===m){m=k
break}++l}return new A.aN([!1,j,n,m,s])},
pa(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1<<2>>>0
if(a1<=0||a2<=0||a0.length<a*a2)return new A.aN([!0,0,0,0,0])
for(s=a0.length,r=0;r<a2;){q=r*a
p=q+a
n=q
for(;;){if(!(n<p)){o=!1
break}if(!(n<s))return A.a(a0,n)
if(a0[n]!==0){o=!0
break}++n}if(o)break;++r}if(r===a2)return new A.aN([!0,0,0,0,0])
m=a2-1
while(m>r){q=m*a
p=q+a
n=q
for(;;){if(!(n<p)){o=!1
break}if(!(n>=0&&n<s))return A.a(a0,n)
if(a0[n]!==0){o=!0
break}++n}if(o)break;--m}l=a1-1
k=r
j=l
i=0
for(;;){if(!(k<=m)){l=j
break}h=k*a
for(g=0;g<j;++g){f=h+(g<<2>>>0)
if(!(f<s))return A.a(a0,f)
e=a0[f]
d=f+1
if(!(d<s))return A.a(a0,d)
d=a0[d]
c=f+2
if(!(c<s))return A.a(a0,c)
c=a0[c]
b=f+3
if(!(b<s))return A.a(a0,b)
if((e|d|c|a0[b])!==0){j=g
break}}for(g=l;g>i;--g){f=h+(g<<2>>>0)
if(!(f<s))return A.a(a0,f)
e=a0[f]
d=f+1
if(!(d<s))return A.a(a0,d)
d=a0[d]
c=f+2
if(!(c<s))return A.a(a0,c)
c=a0[c]
b=f+3
if(!(b<s))return A.a(a0,b)
if((e|d|c|a0[b])!==0){i=g
break}}if(j===0&&i===l){l=j
break}++k}return new A.aN([!1,i,m,l,r])},
p4(a,b,c,d,e,f,g,h,i,j){var s,r
for(s=0;s<j;++s){r=e+s*f
B.k.P(d,r,r+i,a,b+(h+s)*c+g)}},
ps(a,b,c,d,e){var s,r,q,p,o
for(s=a.length,r=c.length,q=0;q<e;++q){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
p=a[p]
o=d+q
if(!(o>=0&&o<r))return A.a(c,o)
if(p!==c[o])return!1}return!0}},B={}
var w=[A,J,B]
var $={}
A.jv.prototype={}
J.e8.prototype={
H(a,b){return a===b},
gY(a){return A.dc(a)},
v(a){return"Instance of '"+A.en(a)+"'"},
gZ(a){return A.cb(A.jW(this))}}
J.cV.prototype={
v(a){return String(a)},
cM(a,b){return b||a},
gY(a){return a?519018:218159},
gZ(a){return A.cb(t.y)},
$iF:1,
$ir:1}
J.cX.prototype={
H(a,b){return null==b},
v(a){return"null"},
gY(a){return 0},
$iF:1}
J.cY.prototype={$iX:1}
J.bz.prototype={
gY(a){return 0},
v(a){return String(a)}}
J.em.prototype={}
J.ct.prototype={}
J.bd.prototype={
v(a){var s=a[$.lU()]
if(s==null)s=a[$.kf()]
if(s==null)return this.eC(a)
return"JavaScript function for "+J.bR(s)},
$ibT:1}
J.cj.prototype={
gY(a){return 0},
v(a){return String(a)}}
J.ck.prototype={
gY(a){return 0},
v(a){return String(a)}}
J.w.prototype={
l(a,b){A.a4(a).c.a(b)
a.$flags&1&&A.c(a,29)
a.push(b)},
hP(a,b){a.$flags&1&&A.c(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.kO(b,null))
return a.splice(b,1)[0]},
am(a,b){var s
A.a4(a).i("m<1>").a(b)
a.$flags&1&&A.c(a,"addAll",2)
if(Array.isArray(b)){this.eS(a,b)
return}for(s=J.bQ(b);s.u();)a.push(s.gC())},
eS(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.aT(a))
for(r=0;r<s;++r)a.push(b[r])},
j(a){a.$flags&1&&A.c(a,"clear","clear")
a.length=0},
aE(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
eA(a,b,c){var s=a.length
if(b>s)throw A.f(A.at(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.f(A.at(c,b,s,"end",null))
if(b===c)return A.h([],A.a4(a))
return A.h(a.slice(b,c),A.a4(a))},
ga4(a){if(a.length>0)return a[0]
throw A.f(A.aV())},
gai(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.aV())},
gab(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.aV())
throw A.f(A.jt())},
aK(a,b,c){a.$flags&1&&A.c(a,18)
A.bj(b,c,a.length)
a.splice(b,c-b)},
ag(a,b,c,d){var s
a.$flags&2&&A.c(a,"fillRange")
A.bj(b,c,a.length)
A.a4(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
an(a,b){var s,r
A.a4(a).i("r(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.aT(a))}return!1},
ad(a,b){var s,r
A.a4(a).i("r(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.aT(a))}return!0},
aA(a,b){var s,r,q,p,o,n=A.a4(a)
n.i("b(1,1)?").a(b)
a.$flags&2&&A.c(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.op()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aY()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cN(b,2))
if(p>0)this.fN(a,p)},
ex(a){return this.aA(a,null)},
fN(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
gL(a){return a.length===0},
gaJ(a){return a.length!==0},
v(a){return A.ju(a,"[","]")},
gG(a){return new J.bS(a,a.length,A.a4(a).i("bS<1>"))},
gY(a){return A.dc(a)},
gp(a){return a.length},
sp(a,b){a.$flags&1&&A.c(a,"set length","change the length of")
if(b<0)throw A.f(A.at(b,0,null,"newLength",null))
if(b>a.length)A.a4(a).c.a(null)
a.length=b},
h(a,b){A.i(b)
if(!(b>=0&&b<a.length))throw A.f(A.eW(a,b))
return a[b]},
m(a,b,c){A.a4(a).c.a(c)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))throw A.f(A.eW(a,b))
a[b]=c},
$iv:1,
$im:1,
$iy:1}
J.e9.prototype={
i_(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.en(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.f7.prototype={}
J.bS.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.P(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$ia5:1}
J.ci.prototype={
a6(a,b){var s
A.dU(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcB(b)
if(this.gcB(a)===s)return 0
if(this.gcB(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcB(a){return a===0?1/a<0:a<0},
J(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.bY(""+a+".toInt()"))},
bv(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.bY(""+a+".ceil()"))},
aH(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.bY(""+a+".floor()"))},
M(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.bY(""+a+".round()"))},
ej(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
F(a,b,c){if(this.a6(b,c)>0)throw A.f(A.iO(b))
if(this.a6(a,b)<0)return b
if(this.a6(a,c)>0)return c
return a},
v(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gY(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a_(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a0(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dH(a,b)},
O(a,b){return(a|0)===a?a/b|0:this.dH(a,b)},
dH(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.bY("Result of truncating division is "+A.A(s)+": "+A.A(a)+" ~/ "+b))},
au(a,b){if(b<0)throw A.f(A.iO(b))
return b>31?0:a<<b>>>0},
dA(a,b){return b>31?0:a<<b>>>0},
I(a,b){var s
if(a>0)s=this.fU(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
fU(a,b){return b>31?0:a>>>b},
az(a,b){if(b<0)throw A.f(A.iO(b))
return this.dB(a,b)},
dB(a,b){if(b>31)return 0
return a>>>b},
gZ(a){return A.cb(t.q)},
$ibc:1,
$ij:1,
$iay:1}
J.cW.prototype={
aL(a,b){var s=this.au(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
gZ(a){return A.cb(t.S)},
$iF:1,
$ib:1}
J.ea.prototype={
gZ(a){return A.cb(t.i)},
$iF:1}
J.bU.prototype={
ey(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bQ(a,b,c){return a.substring(b,A.bj(b,c,a.length))},
eB(a,b){return this.bQ(a,b,null)},
hX(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.mR(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.mS(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
T(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.I)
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
gY(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gZ(a){return A.cb(t.N)},
gp(a){return a.length},
h(a,b){A.i(b)
if(!(b>=0&&b<a.length))throw A.f(A.eW(a,b))
return a[b]},
$iF:1,
$ibc:1,
$ifn:1,
$it:1}
A.fS.prototype={
l(a,b){t.L.a(b)
B.a.l(this.b,b)
this.a=this.a+b.length},
hT(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.ma()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.j(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.P)(s),++o,p=m){n=s[o]
m=p+n.length
B.h.A(q,p,m,n)}l.a=0
B.a.j(s)
return q},
gp(a){return this.a}}
A.bf.prototype={
v(a){return"LateInitializationError: "+this.a}}
A.j2.prototype={
$0(){return A.kC(null,t.H)},
$S:30}
A.fx.prototype={}
A.v.prototype={}
A.ad.prototype={
gG(a){var s=this
return new A.bW(s,s.gp(s),A.p(s).i("bW<ad.E>"))},
gL(a){return this.gp(this)===0},
eg(a,b,c){var s=A.p(this)
return new A.a0(this,s.U(c).i("1(ad.E)").a(b),s.i("@<ad.E>").U(c).i("a0<1,2>"))}}
A.bW.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=J.V(q),o=p.gp(q)
if(r.b!==o)throw A.f(A.aT(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.aE(q,s);++r.c
return!0},
$ia5:1}
A.bX.prototype={
gG(a){return new A.d0(J.bQ(this.a),this.b,A.p(this).i("d0<1,2>"))},
gp(a){return J.ap(this.a)},
gL(a){return J.f2(this.a)}}
A.cS.prototype={$iv:1}
A.d0.prototype={
u(){var s=this,r=s.b
if(r.u()){s.a=s.c.$1(r.gC())
return!0}s.a=null
return!1},
gC(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$ia5:1}
A.a0.prototype={
gp(a){return J.ap(this.a)},
aE(a,b){return this.b.$1(J.mo(this.a,b))}}
A.dl.prototype={
gG(a){return new A.dm(J.bQ(this.a),this.b,this.$ti.i("dm<1>"))}}
A.dm.prototype={
u(){var s,r
for(s=this.a,r=this.b;s.u();)if(r.$1(s.gC()))return!0
return!1},
gC(){return this.a.gC()},
$ia5:1}
A.dn.prototype={
gG(a){return new A.dp(J.bQ(this.a),this.$ti.i("dp<1>"))}}
A.dp.prototype={
u(){var s,r
for(s=this.a,r=this.$ti.c;s.u();)if(r.b(s.gC()))return!0
return!1},
gC(){return this.$ti.c.a(this.a.gC())},
$ia5:1}
A.aq.prototype={}
A.dC.prototype={$r:"+(1)",$s:1}
A.dD.prototype={$r:"+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(1,2,3,4,5,6,7,8,9,10)",$s:18}
A.dE.prototype={$r:"+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(1,2,3,4,5,6,7,8,9,10,11,12)",$s:19}
A.dF.prototype={$r:"+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13)",$s:20}
A.W.prototype={$r:"+(1,2)",$s:2}
A.cA.prototype={$r:"+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24)",$s:21}
A.cB.prototype={$r:"+calls,copiedBytes(1,2)",$s:3}
A.dG.prototype={$r:"+lastTouch,requiredFrames(1,2)",$s:4}
A.aM.prototype={$r:"+(1,2,3)",$s:5}
A.dH.prototype={$r:"+contentKey,requestId(1,2,3)",$s:6}
A.cC.prototype={$r:"+entryKey,workerRamBytes(1,2,3)",$s:7}
A.c4.prototype={$r:"+message,requestId(1,2,3)",$s:8}
A.cD.prototype={$r:"+requestId,workerRamBytes(1,2,3)",$s:9}
A.bs.prototype={$r:"+(1,2,3,4)",$s:10}
A.cE.prototype={$r:"+aliased,entryDiskBytes,fpHi,fpLo(1,2,3,4)",$s:12}
A.c5.prototype={$r:"+bytes,contentKey,useSimd(1,2,3,4)",$s:11}
A.dI.prototype={$r:"+(1,2,3,4,5)",$s:13}
A.cF.prototype={$r:"+compressedBytes,crc31,entryDiskBytes,fpHi,fpLo(1,2,3,4,5)",$s:15}
A.dJ.prototype={$r:"+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(1,2,3,4,5)",$s:14}
A.aN.prototype={$r:"+isEmpty,maxX,maxY,minX,minY(1,2,3,4,5)",$s:16}
A.bJ.prototype={$r:"+(1,2,3,4,5,6)",$s:17}
A.dv.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$ia5:1}
A.cR.prototype={
l(a,b){A.p(this).c.a(b)
A.mG()}}
A.U.prototype={
gp(a){return this.b},
gL(a){return this.b===0},
gG(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.dv(s,s.length,r.$ti.i("dv<1>"))},
bx(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.fp.prototype={
$0(){return B.c.aH(1000*this.a.now())},
$S:3}
A.df.prototype={}
A.fH.prototype={
ao(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.db.prototype={
v(a){return"Null check operator used on a null value"}}
A.ec.prototype={
v(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ey.prototype={
v(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fm.prototype={
v(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cT.prototype={}
A.dM.prototype={
v(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaX:1}
A.bx.prototype={
v(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.lT(r==null?"unknown":r)+"'"},
$ibT:1,
gi2(){return this},
$C:"$1",
$R:1,
$D:null}
A.e_.prototype={$C:"$0",$R:0}
A.e0.prototype={$C:"$2",$R:2}
A.ev.prototype={}
A.er.prototype={
v(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.lT(s)+"'"}}
A.cg.prototype={
H(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cg))return!1
return this.$_target===b.$_target&&this.a===b.a},
gY(a){return(A.j3(this.a)^A.dc(this.$_target))>>>0},
v(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.en(this.a)+"'")}}
A.eq.prototype={
v(a){return"RuntimeError: "+this.a}}
A.eQ.prototype={
v(a){return"Assertion failed: Reached dead code"}}
A.be.prototype={
gp(a){return this.a},
gL(a){return this.a===0},
gaJ(a){return this.a!==0},
gah(){return new A.a3(this,A.p(this).i("a3<1>"))},
ge5(){return new A.bg(this,A.p(this).i("bg<1,2>"))},
aD(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.hx(a)},
hx(a){var s=this.d
if(s==null)return!1
return this.b5(this.d9(s,a),a)>=0},
am(a,b){A.p(this).i("am<1,2>").a(b).aI(0,new A.f8(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.hy(b)},
hy(a){var s,r,q=this.d
if(q==null)return null
s=this.d9(q,a)
r=this.b5(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q,p,o,n,m=this,l=A.p(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.cS(s==null?m.b=m.c4():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.cS(r==null?m.c=m.c4():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.c4()
p=m.bI(b)
o=q[p]
if(o==null)q[p]=[m.bS(b,c)]
else{n=m.b5(o,b)
if(n>=0)o[n].b=c
else o.push(m.bS(b,c))}}},
hI(a,b){var s,r,q=this,p=A.p(q)
p.c.a(a)
p.i("2()").a(b)
if(q.aD(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.m(0,a,r)
return r},
D(a,b){var s=this
if(typeof b=="string")return s.cT(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.cT(s.c,b)
else return s.hz(b)},
hz(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bI(a)
r=n[s]
q=o.b5(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.cU(p)
if(r.length===0)delete n[s]
return p.b},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.bR()}},
aI(a,b){var s,r,q=this
A.p(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.aT(q))
s=s.c}},
cS(a,b,c){var s,r=A.p(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bS(b,c)
else s.b=c},
cT(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cU(s)
delete a[b]
return s.b},
bR(){this.r=this.r+1&1073741823},
bS(a,b){var s=this,r=A.p(s),q=new A.fc(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bR()
return q},
cU(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bR()},
bI(a){return J.az(a)&1073741823},
d9(a,b){return a[this.bI(b)]},
b5(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1},
v(a){return A.kJ(this)},
c4(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ijx:1}
A.f8.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.p(this.a).i("~(1,2)")}}
A.fc.prototype={}
A.a3.prototype={
gp(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.d_(s,s.r,s.e,this.$ti.i("d_<1>"))}}
A.d_.prototype={
gC(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aT(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$ia5:1}
A.bV.prototype={
gp(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.as(s,s.r,s.e,this.$ti.i("as<1>"))}}
A.as.prototype={
gC(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aT(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$ia5:1}
A.bg.prototype={
gp(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.cZ(s,s.r,s.e,this.$ti.i("cZ<1,2>"))}}
A.cZ.prototype={
gC(){var s=this.d
s.toString
return s},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aT(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aH(s.a,s.b,r.$ti.i("aH<1,2>"))
r.c=s.c
return!0}},
$ia5:1}
A.ah.prototype={
bI(a){return A.j3(a)&1073741823},
b5(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.iU.prototype={
$1(a){return this.a(a)},
$S:89}
A.iV.prototype={
$2(a,b){return this.a(a,b)},
$S:42}
A.iW.prototype={
$1(a){return this.a(A.E(a))},
$S:76}
A.J.prototype={
v(a){return this.dJ(!1)},
dJ(a){var s,r,q,p,o,n=this.fc(),m=this.b0(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.kN(o):l+A.A(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fc(){var s,r=this.$s
while($.hV.length<=r)B.a.l($.hV,null)
s=$.hV[r]
if(s==null){s=this.f1()
B.a.m($.hV,r,s)}return s},
f1(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.h(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(k,q,r[s])}}k=A.mY(k,!1,t.K)
k.$flags=3
return k}}
A.bI.prototype={
b0(){return[this.a,this.b]},
H(a,b){if(b==null)return!1
return b instanceof A.bI&&this.$s===b.$s&&J.l(this.a,b.a)&&J.l(this.b,b.b)},
gY(a){return A.ek(this.$s,this.a,this.b,B.l)}}
A.cz.prototype={
b0(){return[this.a]},
H(a,b){if(b==null)return!1
return b instanceof A.cz&&this.$s===b.$s&&J.l(this.a,b.a)},
gY(a){return A.ek(this.$s,this.a,B.l,B.l)}}
A.b8.prototype={
b0(){return[this.a,this.b,this.c]},
H(a,b){var s=this
if(b==null)return!1
return b instanceof A.b8&&s.$s===b.$s&&J.l(s.a,b.a)&&J.l(s.b,b.b)&&J.l(s.c,b.c)},
gY(a){var s=this
return A.ek(s.$s,s.a,s.b,s.c)}}
A.al.prototype={
b0(){return this.a},
H(a,b){if(b==null)return!1
return b instanceof A.al&&this.$s===b.$s&&A.nH(this.a,b.a)},
gY(a){return A.ek(this.$s,A.n5(this.a),B.l,B.l)}}
A.eb.prototype={
v(a){return"RegExp/"+this.a+"/"+this.b.flags},
gfq(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.kF(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
e8(a){var s=this.b.exec(a)
if(s==null)return null
return new A.dx(s)},
dS(a,b){return new A.ez(this,b,0)},
fb(a,b){var s,r=this.gfq()
if(r==null)r=A.b9(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.dx(s)},
$ifn:1,
$inc:1}
A.dx.prototype={
h(a,b){var s
A.i(b)
s=this.b
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
$ieo:1}
A.ez.prototype={
gG(a){return new A.cu(this.a,this.b,this.c)}}
A.cu.prototype={
gC(){var s=this.d
return s==null?t.d.a(s):s},
u(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.fb(l,s)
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
$ia5:1}
A.fT.prototype={
aP(){var s=this.b
if(s===this)throw A.f(new A.bf("Local '' has not been initialized."))
return s},
scv(a){if(this.b!==this)throw A.f(new A.bf("Local '' has already been initialized."))
this.b=a}}
A.bB.prototype={
gZ(a){return B.aU},
dV(a,b,c){A.c8(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dU(a,b,c){A.c8(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dT(a,b,c){A.c8(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iF:1,
$ibB:1}
A.cl.prototype={$icl:1}
A.d8.prototype={
gcl(a){if(((a.$flags|0)&2)!==0)return new A.i5(a.buffer)
else return a.buffer},
fm(a,b,c,d){var s=A.at(b,0,c,d,null)
throw A.f(s)},
d_(a,b,c,d){if(b>>>0!==b||b>c)this.fm(a,b,c,d)},
$iY:1}
A.i5.prototype={
dV(a,b,c){var s=A.jD(this.a,b,c)
s.$flags=3
return s},
dU(a,b,c){var s=A.jB(this.a,b,c)
s.$flags=3
return s},
dT(a,b,c){var s=A.n2(this.a,b,c)
s.$flags=3
return s}}
A.ee.prototype={
gZ(a){return B.aV},
fT(a,b,c,d){return a.setUint32(b,c,d)},
ev(a,b,c,d){throw A.f(A.bY("Uint64 accessor not supported by dart2js."))},
$iF:1}
A.ai.prototype={
gp(a){return a.length},
dz(a,b,c,d,e){var s,r,q=a.length
this.d_(a,b,q,"start")
this.d_(a,c,q,"end")
if(b>c)throw A.f(A.at(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.aG(e,null))
r=d.length
if(r-e<s)throw A.f(A.aY("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaB:1}
A.d6.prototype={
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
m(a,b,c){A.a_(c)
a.$flags&2&&A.c(a)
A.bu(b,a,a.length)
a[b]=c},
P(a,b,c,d,e){t.bE.a(d)
a.$flags&2&&A.c(a,5)
this.dz(a,b,c,d,e)
return},
A(a,b,c,d){return this.P(a,b,c,d,0)},
$iv:1,
$im:1,
$iy:1}
A.d7.prototype={
m(a,b,c){A.i(c)
a.$flags&2&&A.c(a)
A.bu(b,a,a.length)
a[b]=c},
P(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.c(a,5)
this.dz(a,b,c,d,e)
return},
A(a,b,c,d){return this.P(a,b,c,d,0)},
$iv:1,
$im:1,
$iy:1}
A.cm.prototype={
gZ(a){return B.aW},
$iF:1,
$icm:1,
$iaU:1}
A.d2.prototype={
gZ(a){return B.aX},
$iF:1,
$if5:1}
A.eg.prototype={
gZ(a){return B.aY},
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
$iF:1}
A.d3.prototype={
gZ(a){return B.aZ},
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
$iF:1,
$ijr:1}
A.d5.prototype={
gZ(a){return B.b_},
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
$iF:1,
$ijs:1}
A.ej.prototype={
gZ(a){return B.b1},
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
$iF:1,
$ijK:1}
A.d9.prototype={
gZ(a){return B.b2},
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
$iF:1,
$ijL:1}
A.da.prototype={
gZ(a){return B.b3},
gp(a){return a.length},
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
$iF:1}
A.bi.prototype={
gZ(a){return B.b4},
gp(a){return a.length},
h(a,b){A.i(b)
A.bu(b,a,a.length)
return a[b]},
$iF:1,
$ibi:1,
$iaZ:1}
A.eh.prototype={
v(a){return"V128"},
$imL:1}
A.dy.prototype={}
A.dz.prototype={}
A.dA.prototype={}
A.dB.prototype={}
A.aW.prototype={
i(a){return A.dT(v.typeUniverse,this,a)},
U(a){return A.lf(v.typeUniverse,this,a)}}
A.eI.prototype={}
A.i3.prototype={
v(a){return A.au(this.a,null)}}
A.eF.prototype={
v(a){return this.a}}
A.cG.prototype={$ibm:1}
A.fO.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:7}
A.fN.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:33}
A.fP.prototype={
$0(){this.a.$0()},
$S:8}
A.fQ.prototype={
$0(){this.a.$0()},
$S:8}
A.i0.prototype={
eF(a,b){if(self.setTimeout!=null)self.setTimeout(A.cN(new A.i1(this,b),0),a)
else throw A.f(A.bY("`setTimeout()` not found."))}}
A.i1.prototype={
$0(){this.b.$0()},
$S:0}
A.eA.prototype={}
A.ig.prototype={
$1(a){return this.a.$2(0,a)},
$S:6}
A.ih.prototype={
$2(a,b){this.a.$2(1,new A.cT(a,t.l.a(b)))},
$S:29}
A.iN.prototype={
$2(a,b){this.a(A.i(a),b)},
$S:31}
A.aA.prototype={
v(a){return A.A(this.a)},
$iR:1,
gb_(){return this.b}}
A.eD.prototype={
e1(a){var s=this.a
if((s.a&30)!==0)throw A.f(A.aY("Future already completed"))
s.bf(A.oo(a,null))}}
A.dr.prototype={}
A.bo.prototype={
hG(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.br(s,t.al.a(this.d),a.a,t.y,t.K)},
ht(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.fQ(l,q,m,a.b,o,n,t.l)
else p=l.br(l,t.v.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.eK.b(A.ao(s))){if((r.c&1)!==0)throw A.f(A.aG("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.aG("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.K.prototype={
cG(a,b,c){var s,r,q,p=this.$ti
p.U(c).i("1/(2)").a(a)
s=$.H
if(s===B.j){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.f(A.jn(b,"onError",u.c))}else{r=p.c
a=s.bp(s,c.i("@<0/>").U(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.oL(b,s)}q=new A.K(s,c.i("K<0>"))
r=b==null?1:3
this.be(new A.bo(q,r,a,b,p.i("@<1>").U(c).i("bo<1,2>")))
return q},
hU(a,b){return this.cG(a,null,b)},
dI(a,b,c){var s,r=this.$ti
r.U(c).i("1/(2)").a(a)
s=new A.K($.H,c.i("K<0>"))
this.be(new A.bo(s,19,a,b,r.i("@<1>").U(c).i("bo<1,2>")))
return s},
cI(a){var s,r,q
t.fO.a(a)
s=this.$ti
r=$.H
q=new A.K(r,s)
if(r!==B.j)a=r.bo(r,a,t.z)
this.be(new A.bo(q,8,a,null,s.i("bo<1,1>")))
return q},
fR(a){this.a=this.a&1|16
this.c=a},
bg(a){this.a=a.a&30|this.a&1
this.c=a.c},
be(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.be(a)
return}r.bg(s)}q=r.b
q.b3(q,new A.hv(r,a))}},
dr(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.dr(a)
return}m.bg(n)}l.a=m.bq(a)
s=m.b
s.b3(s,new A.hz(l,m))}},
b2(){var s=t.F.a(this.c)
this.c=null
return this.bq(s)},
bq(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
d1(a){var s,r=this
r.$ti.c.a(a)
s=r.b2()
r.a=8
r.c=a
A.c1(r,s)},
f0(a){var s=this.b2()
this.bg(a)
A.c1(this,s)},
bh(a){var s=this.b2()
this.fR(a)
A.c1(this,s)},
f_(a,b){A.b9(a)
t.l.a(b)
this.bh(new A.aA(a,b))},
bT(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("ar<1>").b(a)){this.cZ(a)
return}this.eV(a)},
eV(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.b3(s,new A.hx(r,a))},
cZ(a){A.jN(this.$ti.i("ar<1>").a(a),this,!1)
return},
bf(a){var s
this.a^=2
s=this.b
s.b3(s,new A.hw(this,a))},
$iar:1}
A.hv.prototype={
$0(){A.c1(this.a,this.b)},
$S:0}
A.hz.prototype={
$0(){A.c1(this.b,this.a.a)},
$S:0}
A.hy.prototype={
$0(){A.jN(this.a.a,this.b,!0)},
$S:0}
A.hx.prototype={
$0(){this.a.d1(this.b)},
$S:0}
A.hw.prototype={
$0(){this.a.bh(this.b)},
$S:0}
A.hC.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bs(p,t.fO.a(q.d),t.z)}catch(o){s=A.ao(o)
r=A.bw(o)
if(k.c&&t.u.a(k.b.a.c).a===s){q=k.a
q.c=t.u.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.jo(q)
n=k.a
n.c=new A.aA(q,p)
q=n}q.b=!0
return}if(j instanceof A.K&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.u.a(j.c)
q.b=!0}return}if(j instanceof A.K){m=k.b.a
l=new A.K(m.b,m.$ti)
j.cG(new A.hD(l,m),new A.hE(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.hD.prototype={
$1(a){this.a.f0(this.b)},
$S:7}
A.hE.prototype={
$2(a,b){A.b9(a)
t.l.a(b)
this.a.bh(new A.aA(a,b))},
$S:36}
A.hB.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.br(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.ao(k)
r=A.bw(k)
q=s
p=r
if(p==null)p=A.jo(q)
o=this.a
o.c=new A.aA(q,p)
o.b=!0}},
$S:0}
A.hA.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.u.a(l.a.a.c)
p=l.b
if(p.a.hG(s)&&p.a.e!=null){p.c=p.a.ht(s)
p.b=!1}}catch(o){r=A.ao(o)
q=A.bw(o)
p=t.u.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.jo(p)
m=l.b
m.c=new A.aA(p,n)
p=m}p.b=!0}},
$S:0}
A.eB.prototype={}
A.dh.prototype={
gp(a){var s={},r=new A.K($.H,t.fJ)
s.a=0
this.ef(new A.fz(s,this),!0,new A.fA(s,r),r.geZ())
return r}}
A.fz.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.i("~(1)")}}
A.fA.prototype={
$0(){var s=this.b,r=s.$ti,q=r.i("1/").a(this.a.a),p=s.b2()
r.c.a(q)
s.a=8
s.c=q
A.c1(s,p)},
$S:0}
A.dN.prototype={
gfA(){var s,r=this
if((r.b&8)===0)return A.p(r).i("b_<1>?").a(r.a)
s=A.p(r)
return s.i("b_<1>?").a(s.i("dO<1>").a(r.a).gcg())},
d6(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.b_(A.p(q).i("b_<1>"))
return A.p(q).i("b_<1>").a(s)}r=A.p(q)
s=r.i("dO<1>").a(q.a).gcg()
return r.i("b_<1>").a(s)},
gdG(){var s=this.a
if((this.b&8)!==0)s=t.fv.a(s).gcg()
return A.p(this).i("cx<1>").a(s)},
cY(){if((this.b&4)!==0)return new A.bD("Cannot add event after closing")
return new A.bD("Cannot add event while adding a stream")},
d5(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.kg():new A.K($.H,t.cd)
return s},
l(a,b){var s,r=this,q=A.p(r)
q.c.a(b)
s=r.b
if(s>=4)throw A.f(r.cY())
if((s&1)!==0)r.ca(b)
else if((s&3)===0)r.d6().l(0,new A.c_(b,q.i("c_<1>")))},
cm(){var s=this,r=s.b
if((r&4)!==0)return s.d5()
if(r>=4)throw A.f(s.cY())
r=s.b=r|4
if((r&1)!==0)s.cb()
else if((r&3)===0)s.d6().l(0,B.w)
return s.d5()},
fY(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.p(i)
h.i("~(1)?").a(a)
t.g5.a(c)
if((i.b&3)!==0)throw A.f(A.aY("Stream has already been listened to."))
s=h.c
r=$.H
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.bp(r,t.a7.U(s).i("1(2)").a(a),o,s)
A.nt(r,b)
n=c==null?A.p_():c
m=t.O
l=new A.cx(i,s,r.bo(r,m.a(n),o),r,q|p,h.i("cx<1>"))
k=i.gfA()
if(((i.b|=1)&8)!==0){j=h.i("dO<1>").a(i.a)
j.scg(l)
j.hQ()}else i.a=l
l.fS(k)
h=m.a(new A.hY(i))
s=l.e
l.e=s|64
h.$0()
l.e&=4294967231
l.d0((s&4)!==0)
return l},
fI(a){var s,r,q,p,o,n,m,l,k=this,j=A.p(k)
j.i("es<1>").a(a)
s=null
if((k.b&8)!==0)s=j.i("dO<1>").a(k.a).i4()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.K)s=q}catch(n){p=A.ao(n)
o=A.bw(n)
m=new A.K($.H,t.cd)
j=A.b9(p)
l=t.l.a(o)
m.bf(new A.aA(j,l))
s=m}else s=s.cI(r)
j=new A.hX(k)
if(s!=null)s=s.cI(j)
else j.$0()
return s},
$ikR:1,
$il9:1,
$ic0:1}
A.hY.prototype={
$0(){A.k0(this.a.d)},
$S:0}
A.hX.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.bT(null)},
$S:0}
A.eC.prototype={
ca(a){var s=this.$ti
s.c.a(a)
this.gdG().cX(new A.c_(a,s.i("c_<1>")))},
cb(){this.gdG().cX(B.w)}}
A.cv.prototype={}
A.cw.prototype={
gY(a){return(A.dc(this.a)^892482866)>>>0},
H(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.cw&&b.a===this.a}}
A.cx.prototype={
di(){return this.w.fI(this)},
dj(){var s=this.w,r=A.p(s)
r.i("es<1>").a(this)
if((s.b&8)!==0)r.i("dO<1>").a(s.a).i8()
A.k0(s.e)},
dk(){var s=this.w,r=A.p(s)
r.i("es<1>").a(this)
if((s.b&8)!==0)r.i("dO<1>").a(s.a).hQ()
A.k0(s.f)}}
A.ds.prototype={
fS(a){var s=this
A.p(s).i("b_<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e|=128
a.bO(s)}},
dj(){},
dk(){},
di(){return null},
cX(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.b_(A.p(r).i("b_<1>"))
q.l(0,a)
s=r.e
if((s&128)===0){s|=128
r.e=s
if(s<256)q.bO(r)}},
ca(a){var s,r=this,q=A.p(r).c
q.a(a)
s=r.e
r.e=s|64
r.d.hS(r.a,a,q)
r.e&=4294967231
r.d0((s&4)!==0)},
cb(){var s,r=this,q=new A.fR(r),p=r.e|=8
if((p&128)!==0){s=r.r
if(s.a===1)s.a=3}if((p&64)===0)r.r=null
p=r.f=r.di()
r.e|=16
if(p!=null&&p!==$.kg())p.cI(q)
else q.$0()},
d0(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=p&4294967167
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p&=4294967291
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=p^64
if(r)q.dj()
else q.dk()
p=q.e&=4294967231}if((p&128)!==0&&p<256)q.r.bO(q)},
$ies:1,
$ic0:1}
A.fR.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=r|74
s.d.hR(s.c)
s.e&=4294967231},
$S:0}
A.dP.prototype={
ef(a,b,c,d){var s=this.$ti
s.i("~(1)?").a(a)
t.g5.a(c)
return this.a.fY(s.i("~(1)?").a(a),d,c,b===!0)},
hD(a){return this.ef(a,null,null,null)}}
A.bG.prototype={
sb7(a){this.a=t.ev.a(a)},
gb7(){return this.a}}
A.c_.prototype={
eh(a){this.$ti.i("c0<1>").a(a).ca(this.b)}}
A.eE.prototype={
eh(a){a.cb()},
gb7(){return null},
sb7(a){throw A.f(A.aY("No events after a done."))},
$ibG:1}
A.b_.prototype={
bO(a){var s,r=this
r.$ti.i("c0<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.pv(new A.hT(r,a))
r.a=1},
l(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sb7(b)
s.c=b}}}
A.hT.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.i("c0<1>").a(this.b)
r=p.b
q=r.gb7()
p.b=q
if(q==null)p.c=null
r.eh(s)},
$S:0}
A.eN.prototype={}
A.fL.prototype={
hR(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.bs(o,a,t.H)
return q}catch(p){s=A.ao(p)
r=A.bw(p)
o.b1(o,s,r)}},
hS(a,b,c){var s,r,q,p,o=this
c.i("~(0)").a(a)
c.a(b)
try{q=o.br(o,a,b,t.H,c)
return q}catch(p){s=A.ao(p)
r=A.bw(p)
o.b1(o,s,r)}},
h9(a,b){return new A.fM(this,this.bo(this,b.i("0()").a(a),b),b)},
h(a,b){var s
while(!1){s=null.gi7(null).h(0,b)
return s}return null},
b1(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.oN(b,c)
return}r=s.gcK()
q=r.gi3()
p=$.H
try{$.H=q
s.hs(r,r.gc6(),a,b,c)
$.H=p}catch(m){o=A.ao(m)
n=A.bw(m)
$.H=p
l=b===o?c:n
q.b1(r,o,l)}},
bs(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.H
if(r===a)return b.$0()
s=r
$.H=a
try{r=b.$0()
return r}finally{$.H=s}q=null.gcK()
return null.i5(q,q.gc6(),a,b)},
br(a,b,c,d,e){var s,r,q
d.i("@<0>").U(e).i("1(2)").a(b)
e.a(c)
r=$.H
if(r===a)return b.$1(c)
s=r
$.H=a
try{r=b.$1(c)
return r}finally{$.H=s}q=null.gcK()
return null.hs(q,q.gc6(),a,b,c)},
fQ(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").U(f).U(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.H
if(r===a)return b.$2(c,d)
s=r
$.H=a
try{r=b.$2(c,d)
return r}finally{$.H=s}q=null.gcK()
return null.i6(q,q.gc6(),a,b,c,d)},
bo(a,b,c){c.i("0()").a(b)
return b},
bp(a,b,c,d){c.i("@<0>").U(d).i("1(2)").a(b)
return b},
c8(a,b,c,d,e){c.i("@<0>").U(d).U(e).i("1(2,3)").a(b)
return b},
f9(a,b,c){return null},
b3(a,b){A.k_(a,t.O.a(b))
return}}
A.fM.prototype={
$0(){var s=this.a
return s.bs(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.iw.prototype={
$0(){A.mI(this.a,this.b)},
$S:0}
A.bq.prototype={
gG(a){var s=this,r=new A.br(s,s.r,A.p(s).i("br<1>"))
r.c=s.e
return r},
gp(a){return this.a},
gL(a){return this.a===0},
bx(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.f2(b)},
f2(a){var s=this.d
if(s==null)return!1
return this.bm(s[this.bi(a)],a)>=0},
l(a,b){var s,r,q=this
A.p(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cW(s==null?q.b=A.jP():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cW(r==null?q.c=A.jP():r,b)}else return q.eR(b)},
eR(a){var s,r,q,p=this
A.p(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.jP()
r=p.bi(a)
q=s[r]
if(q==null)s[r]=[p.c5(a)]
else{if(p.bm(q,a)>=0)return!1
q.push(p.c5(a))}return!0},
D(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.dt(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.dt(s.c,b)
else return s.fL(b)},
fL(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.bi(a)
r=n[s]
q=o.bm(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.dL(p)
return!0},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.c2()}},
cW(a,b){A.p(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.c5(b)
return!0},
dt(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.dL(s)
delete a[b]
return!0},
c2(){this.r=this.r+1&1073741823},
c5(a){var s,r=this,q=new A.eL(A.p(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.c2()
return q},
dL(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.c2()},
bi(a){return J.az(a)&1073741823},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1}}
A.bH.prototype={
bi(a){return A.j3(a)&1073741823},
bm(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.eL.prototype={}
A.br.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.aT(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$ia5:1}
A.M.prototype={
gG(a){return new A.bW(a,this.gp(a),A.cc(a).i("bW<M.E>"))},
aE(a,b){return this.h(a,b)},
gL(a){return this.gp(a)===0},
gaJ(a){return!this.gL(a)},
ga4(a){if(this.gp(a)===0)throw A.f(A.aV())
return this.h(a,0)},
gai(a){if(this.gp(a)===0)throw A.f(A.aV())
return this.h(a,this.gp(a)-1)},
gab(a){if(this.gp(a)===0)throw A.f(A.aV())
if(this.gp(a)>1)throw A.f(A.jt())
return this.h(a,0)},
an(a,b){var s,r
A.cc(a).i("r(M.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gp(a))throw A.f(A.aT(a))}return!1},
ag(a,b,c,d){var s,r,q=A.cc(a)
q.i("M.E?").a(d)
s=d==null?q.i("M.E").a(d):d
A.bj(b,c,this.gp(a))
for(r=b;r<c;++r)this.m(a,r,s)},
v(a){return A.ju(a,"[","]")}}
A.z.prototype={
aI(a,b){var s,r,q,p=A.p(this)
p.i("~(z.K,z.V)").a(b)
for(s=this.gah(),s=s.gG(s),p=p.i("z.V");s.u();){r=s.gC()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
am(a,b){A.p(this).i("am<z.K,z.V>").a(b).aI(0,new A.fe(this))},
ge5(){return this.gah().eg(0,new A.ff(this),A.p(this).i("aH<z.K,z.V>"))},
b8(a,b){var s,r,q,p,o,n=this,m=A.p(n)
m.i("r(z.K,z.V)").a(b)
s=A.h([],m.i("w<z.K>"))
for(r=n.gah(),r=r.gG(r),m=m.i("z.V");r.u();){q=r.gC()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.l(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.P)(s),++o)n.D(0,s[o])},
gp(a){var s=this.gah()
return s.gp(s)},
gL(a){var s=this.gah()
return s.gL(s)},
gaJ(a){var s=this.gah()
return!s.gL(s)},
v(a){return A.kJ(this)},
$iam:1}
A.fe.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.m(0,r.i("z.K").a(a),r.i("z.V").a(b))},
$S(){return A.p(this.a).i("~(z.K,z.V)")}}
A.ff.prototype={
$1(a){var s=this.a,r=A.p(s)
r.i("z.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("z.V").a(s)
return new A.aH(a,s,r.i("aH<z.K,z.V>"))},
$S(){return A.p(this.a).i("aH<z.K,z.V>(z.K)")}}
A.fg.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.A(a)
r.a=(r.a+=s)+": "
s=A.A(b)
r.a+=s},
$S:38}
A.bk.prototype={
gL(a){return this.gp(this)===0},
am(a,b){var s
A.p(this).i("m<1>").a(b)
for(s=b.gG(b);s.u();)this.l(0,s.gC())},
v(a){return A.ju(this,"{","}")},
$iv:1,
$im:1,
$ibC:1}
A.dK.prototype={}
A.eJ.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.fB(b):s}},
gp(a){return this.b==null?this.c.a:this.aN().length},
gL(a){return this.gp(0)===0},
gaJ(a){return this.gp(0)>0},
gah(){if(this.b==null){var s=this.c
return new A.a3(s,A.p(s).i("a3<1>"))}return new A.eK(this)},
m(a,b,c){var s,r,q=this
A.E(b)
if(q.b==null)q.c.m(0,b,c)
else if(q.aD(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.dM().m(0,b,c)},
am(a,b){t.P.a(b).aI(0,new A.hL(this))},
aD(a){if(this.b==null)return this.c.aD(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
D(a,b){if(this.b!=null&&!this.aD(b))return null
return this.dM().D(0,b)},
j(a){var s,r=this
if(r.b==null)r.c.j(0)
else{if(r.c!=null)B.a.j(r.aN())
r.a=r.b=null
s=t.z
r.c=A.S(s,s)}},
aI(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.aI(0,b)
s=o.aN()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.ij(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.f(A.aT(o))}},
aN(){var s=t.bG.a(this.c)
if(s==null)s=this.c=A.h(Object.keys(this.a),t.s)
return s},
dM(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.S(t.N,t.z)
r=n.aN()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.m(0,o,n.h(0,o))}if(p===0)B.a.l(r,"")
else B.a.j(r)
n.a=n.b=null
return n.c=s},
fB(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.ij(this.a[a])
return this.b[a]=s}}
A.hL.prototype={
$2(a,b){this.a.m(0,A.E(a),b)},
$S:40}
A.eK.prototype={
gp(a){return this.a.gp(0)},
aE(a,b){var s=this.a
if(s.b==null)s=s.gah().aE(0,b)
else{s=s.aN()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gG(a){var s=this.a
if(s.b==null){s=s.gah()
s=s.gG(s)}else{s=s.aN()
s=new J.bS(s,s.length,A.a4(s).i("bS<1>"))}return s}}
A.i7.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:10}
A.i6.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:10}
A.e1.prototype={}
A.e3.prototype={}
A.ed.prototype={
e2(a,b){var s=A.oH(a,this.ghf().a)
return s},
ghf(){return B.Z}}
A.f9.prototype={}
A.fK.prototype={
hc(a){var s,r,q,p,o=a.length,n=A.bj(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.i8(r)
if(q.fd(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.a(a,p)
q.cj()}return new Uint8Array(r.subarray(0,A.o6(0,q.b,s)))}}
A.i8.prototype={
cj(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
h6(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.cj()
return!1}},
fd(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.h6(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cj()}else if(n<=2047){m=k.b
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
A.eR.prototype={
d2(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bj(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.nW(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.nV(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.bV(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.nX(o)
l.b=0
throw A.f(A.G(m,a,p+l.c))}return n},
bV(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.b.O(b+c,2)
r=q.bV(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.bV(a,s,c,d)}return q.he(a,b,c,d)},
he(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.cr(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.dd(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.dd(h)
e.a+=p
break
case 65:p=A.dd(h)
e.a+=p;--d
break
default:p=A.dd(h)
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
p=A.dd(a[l])
e.a+=p}else{p=A.et(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.dd(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.R.prototype={
gb_(){return A.n7(this)}}
A.cQ.prototype={
v(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.f4(s)
return"Assertion failed"}}
A.bm.prototype={}
A.aS.prototype={
gbX(){return"Invalid argument"+(!this.a?"(s)":"")},
gbW(){return""},
v(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.A(p),n=s.gbX()+q+o
if(!s.a)return n
return n+s.gbW()+": "+A.f4(s.gcw())},
gcw(){return this.b}}
A.cp.prototype={
gcw(){return A.ll(this.b)},
gbX(){return"RangeError"},
gbW(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.A(q):""
else if(q==null)s=": Not greater than or equal to "+A.A(r)
else if(q>r)s=": Not in inclusive range "+A.A(r)+".."+A.A(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.A(r)
return s}}
A.e7.prototype={
gcw(){return A.i(this.b)},
gbX(){return"RangeError"},
gbW(){if(A.i(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.dk.prototype={
v(a){return"Unsupported operation: "+this.a}}
A.ex.prototype={
v(a){return"UnimplementedError: "+this.a}}
A.bD.prototype={
v(a){return"Bad state: "+this.a}}
A.e2.prototype={
v(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.f4(s)+"."}}
A.el.prototype={
v(a){return"Out of Memory"},
gb_(){return null},
$iR:1}
A.dg.prototype={
v(a){return"Stack Overflow"},
gb_(){return null},
$iR:1}
A.hd.prototype={
v(a){return"Exception: "+this.a}}
A.ag.prototype={
v(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.n.bQ(e,0,75)+"..."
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
k=""}return g+l+B.n.bQ(e,i,j)+k+"\n"+B.n.T(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.A(f)+")"):g}}
A.m.prototype={
eg(a,b,c){var s=A.p(this)
return A.n1(this,s.U(c).i("1(m.E)").a(b),s.i("m.E"),c)},
an(a,b){var s
A.p(this).i("r(m.E)").a(b)
for(s=this.gG(this);s.u();)if(b.$1(s.gC()))return!0
return!1},
gp(a){var s,r=this.gG(this)
for(s=0;r.u();)++s
return s},
gL(a){return!this.gG(this).u()},
gaJ(a){return!this.gL(this)},
ga4(a){var s=this.gG(this)
if(!s.u())throw A.f(A.aV())
return s.gC()},
gai(a){var s,r=this.gG(this)
if(!r.u())throw A.f(A.aV())
do s=r.gC()
while(r.u())
return s},
gab(a){var s,r=this.gG(this)
if(!r.u())throw A.f(A.aV())
s=r.gC()
if(r.u())throw A.f(A.jt())
return s},
aE(a,b){var s,r
A.kP(b,"index")
s=this.gG(this)
for(r=b;s.u();){if(r===0)return s.gC();--r}throw A.f(A.kD(b,b-r,this,"index"))},
v(a){return A.mM(this,"(",")")}}
A.aH.prototype={
v(a){return"MapEntry("+A.A(this.a)+": "+A.A(this.b)+")"}}
A.aj.prototype={
gY(a){return A.e.prototype.gY.call(this,0)},
v(a){return"null"}}
A.e.prototype={$ie:1,
H(a,b){return this===b},
gY(a){return A.dc(this)},
v(a){return"Instance of '"+A.en(this)+"'"},
gZ(a){return A.iT(this)},
toString(){return this.v(this)}}
A.eO.prototype={
v(a){return""},
$iaX:1}
A.fy.prototype={
gcs(){var s,r=this.b
if(r==null)r=$.jF.$0()
s=r-this.a
if($.ki()===1e6)return s
return s*1000}}
A.cr.prototype={
gp(a){return this.a.length},
v(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.e5.prototype={
h(a,b){var s=!0
if(typeof b!="number")s=typeof b=="string"
if(s)A.kA(b)
return this.a.get(b)},
v(a){return"Expando:"+this.b}}
A.fl.prototype={
v(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.j4.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.i("1/?").a(this.b.i("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.C(A.aY("Future already completed"))
s.bT(r.i("1/").a(a))
return null},
$S:6}
A.j5.prototype={
$1(a){if(a==null)return this.a.e1(new A.fl(a===undefined))
return this.a.e1(a)},
$S:6}
A.e4.prototype={}
A.hU.prototype={}
A.c3.prototype={}
A.eM.prototype={
ba(a){var s,r=this.c
if(r!=null){if(a>=0&&a<r.length){if(!(a>=0&&a<r.length))return A.a(r,a)
s=r[a]}else s=null
return s}return this.d.h(0,a)},
cO(a,b){var s,r,q,p,o=this,n=o.c
if(n!=null){if(a>=0&&a<n.length){B.a.m(n,a,b)
if(a<o.w)o.w=a
return}s=A.S(t.S,t.W)
for(r=n.length,q=0;q<r;++q){p=n[q]
if(p!=null)s.m(0,q,p)}s.m(0,a,b)
o.c=null
o.d=s
return}o.d.m(0,a,b)},
ek(){var s,r,q,p,o=this,n=o.c
if(n!=null){for(s=o.w,r=n.length;s<r;++s){if(!(s>=0))return A.a(n,s)
q=n[s]
if(q!=null){o.w=s
return q}}o.w=r
return null}p=o.d
return p.a===0?null:new A.bV(p,A.p(p).i("bV<2>")).ga4(0)}}
A.f3.prototype={
hk(){var s=this,r=s.ay
if(r<=0)return;--r
s.ay=r
if(r>0)return
for(r=s.fx,r=new A.as(r,r.r,r.e,A.p(r).i("as<2>"));r.u();)s.d7(r.d)},
ea(a,b){var s,r,q
if(b<=0)return!1
s=this.y.h(0,a)
if(s!=null&&s.e>=b)return!0
r=this.fx.h(0,a)
if(r!=null)if(!(r.w&&b===1&&r.y>=1))q=r.x&&r.f===b&&r.y>=b
else q=!0
else q=!1
return q},
eu(a){var s=a==null||a.length===0?null:a
if(s==this.a)return
this.cn()
this.a=s},
f8(a){var s=this.id,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.k1=0
return this.id=new Uint8Array(r)},
fJ(a){var s=this,r=s.id
if(r.length<=524288){s.k1=0
return}if(a<=65536){if(++s.k1>=16){s.id=new Uint8Array(65536)
s.k1=0}}else s.k1=0},
cP(){this.k1=0
if(this.id.length>65536)this.id=new Uint8Array(65536)},
bL(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i=this
i.CW=i.ch=0
i.cy=!1
i.fr=i.dy=i.dx=i.db=0
s=g*d*4
if(c<0||c>=f||a.length<s)return!1
r=i.y.h(0,b)
q=r==null?null:r.ba(c)
if(q!=null){i.c0(q)
p=q.c
o=p.a
n=o.length
m=q.d
if(i.f4(o,0,n,m,a,s)){if(i.w){l=q.f
if(l===0&&q.r===0){k=A.kt(q.e,o,0,n,m)
n=q.f=k.a
q.r=k.b}else n=l
i.ch=n
i.CW=q.r}if(!p.b){j=A.pa(a,g,d)
p.b=!0
n=j.a
p.c=n[0]
p.d=n[3]
p.e=n[4]
p.f=n[1]
p.r=n[2]}i.cy=p.c
i.db=p.d
i.dx=p.e
i.dy=p.f
i.fr=p.r
return!0}i.aQ(q)}return!1},
bP(a,b,c,d,e,f,g,a0,a1){var s,r,q,p,o,n,m,l,k,j,i=this,h=a1*d*4
if(c<0||c>=a0||g.length<h)return new A.cF([0,0,0,0,0])
s=h+B.b.O(h,255)+16
r=f.hl(s)
if(h>0)$.jm()
q=A.n_(g,h,r,f.a,h)
p=q<0||q>=h
if(p){o=h
n=g}else{o=q
n=r}if(i.w){m=A.mw(n,o,p)
l=m.a
k=m.b
j=m.c}else{l=A.ks(n,0,o)
k=0
j=0}i.ch=k
i.CW=j
i.fG(a,n,l,b,k,j,c,p,o,0,a0)
f.hN(s)
return new A.cF([o,l,0,k,j])},
ez(a,b,c,d,e,f,g,h){return this.bP(null,a,b,c,d,e,f,g,h)},
hg(a){var s,r=this.fx.D(0,a)
if(r!=null)try{r.c.cm()}catch(s){}return!1},
bu(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j=this
if(b<0||e<0||b>=f||e>=f)return new A.cE([!1,0,0,0])
s=j.y.h(0,a)
r=s==null?null:s.ba(b)
q=r!=null
p=0
o=0
if(q){j.c0(r)
if(j.w){n=r.f
if(n===0&&r.r===0){m=r.c.a
l=A.kt(r.e,m,0,m.length,r.d)
k=l.a
r.f=k
r.r=l.b
p=k}else p=n
o=r.r}j.fE(a,e,r,f)}if(q){j.ch=p
j.CW=o}return new A.cE([q,0,p,o])},
hn(a){var s,r,q,p=this
p.z.D(0,a)
s=p.y.D(0,a)
if(s==null)return
r=s.c
if(r!=null)r=new A.dn(r,t.ay)
else{r=s.d
r.toString
r=new A.bV(r,A.p(r).i("bV<2>"))}r=r.gG(r)
while(r.u()){q=r.gC()
p.c1(q)
q=q.c
if(--q.w===0)p.at=p.at-q.a.length}},
cn(){var s,r,q,p
for(r=this.fx,q=new A.as(r,r.r,r.e,A.p(r).i("as<2>"));q.u();){s=q.d
this.d7(s)
try{s.c.cm()}catch(p){}}r.j(0)},
dZ(){var s=this
s.y.j(0)
s.z.j(0)
s.as=s.Q=null
s.at=0
s.cP()},
f5(a,b,c,d,e,f,g){var s
$.jm()
if(g!=null&&A.ks(a,b,c)!==g)return!1
if(d){if(c!==f)return!1
B.h.P(e,0,f,a,b)
return!0}try{A.n0(a,b,c,e,f)
return!0}catch(s){if(A.ao(s) instanceof A.ag)return!1
else throw s}},
f4(a,b,c,d,e,f){return this.f5(a,b,c,d,e,f,null)},
c_(a){var s=a.x=this.as
a.y=null
if(s!=null)s.y=a
else this.Q=a
this.as=a},
c1(a){var s=a.x,r=a.y
if(s!=null)s.y=r
else this.Q=r
if(r!=null)r.x=s
else this.as=s
a.y=a.x=null},
c0(a){var s=this;++s.ax
if(s.as===a)return
s.c1(a)
s.c_(a)},
fE(a,b,c,d){var s,r,q,p,o=this,n=c.c,m=o.b
if(m<=0||n.a.length>m)return
m=o.y
s=m.h(0,a)
if(s==null){s=A.jQ(a,d)
m.m(0,a,s)}else if(d>0)s.b=d
r=s.ba(b)
if(r!=null){if(r.c===n){o.c0(r)
return}o.aQ(r)
s=m.h(0,a)
if(s==null){s=A.jQ(a,d)
m.m(0,a,s)}}++n.w
m=c.f
q=c.r;++o.ax
p=new A.c3(a,b,n,c.d,c.e,m,q)
s.cO(b,p);++s.e
o.c_(p)
o.cf(s)},
fG(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.b
if(d<=0||a5>d)return
d=f.y
s=d.h(0,a0)
if(s!=null){if(a7>0)s.b=a7
r=s.ba(a3)
if(r!=null){f.aQ(r)
s=d.h(0,a0)}}q=s==null
p=q?e:s.e
if(p==null)p=0
o=q?e:s.f
if(o==null)o=0
n=q?e:s.b
if(n==null)n=a7
q=f.z
if(f.dP(n,p+1,o+a5)){q.l(0,a0)
f.fa(a5)
if(f.at+a5>f.b)return}else{q.D(0,a0)
f.df(a5,a0)}s=d.h(0,a0)
if(s==null){s=A.jQ(a0,a7)
d.m(0,a0,s)}if(a7>0)s.b=a7
m=new Uint8Array(a5)
B.h.P(m,0,a5,b,a6)
d=a==null
q=d?e:a.a[0]
l=d?e:a.a[3]
if(l==null)l=0
k=d?e:a.a[4]
if(k==null)k=0
j=d?e:a.a[1]
if(j==null)j=0
i=d?e:a.a[2]
if(i==null)i=0
h=new A.hU(m,!d,q===!0,l,k,j,i)
h.w=1;++f.ax
g=new A.c3(a0,a3,h,a4,c,a1,a2)
s.cO(a3,g);++s.e
s.f+=a5
f.at+=a5
f.c_(g)
f.cf(s)},
dP(a,b,c){var s,r
if(a>0&&b>=1&&b<a){s=B.b.a0(c*a,b)
r=this.b
return s>(b===1?B.b.O(r*5,4):r)}return!1},
cf(a){var s=this.z,r=a.a
if(this.dP(a.b,a.e,a.f))s.l(0,r)
else s.D(0,r)},
fa(a){var s,r,q,p,o,n=this,m=n.z,l=A.p(m),k=l.i("br<1>"),j=n.y
l=l.c
for(;;){if(!(n.at+a>n.b&&m.a!==0))break
A:{r=new A.br(m,m.r,k)
r.c=m.e
for(;;){if(!r.u()){s=null
break}q=r.d
p=j.h(0,q==null?l.a(q):q)
if(p!=null&&p.e>0){s=p
break}}if(s==null){m.j(0)
break}o=s.ek()
if(o==null){m.D(0,s.a)
break A}n.aQ(o)}}},
df(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=h.z,r=A.p(s),q=r.i("br<1>"),p=h.y,r=r.c;h.at+a>h.b;){o=!1
if(s.a!==0){for(n=new A.br(s,s.r,q),n.c=s.e,m=null;n.u();){l=n.d
if(l==null)l=r.a(l)
k=p.h(0,l)
if(k==null||k.e===0)continue
if(l!==b){m=k
break}if(m==null)m=k}if(m!=null){j=m.ek()
o=j!=null
if(o)h.aQ(j)
else s.D(0,m.a)}}if(o)continue
i=h.Q
if(i==null)break
h.aQ(i)}},
fp(a){return this.df(a,null)},
aQ(a){var s,r,q,p,o,n,m,l=this
l.c1(a)
s=l.y
r=a.a
q=s.h(0,r)
p=q!=null
if(p){o=a.b
n=q.c
if(n!=null){if(o>=0&&o<n.length)B.a.m(n,o,null)}else q.d.D(0,o);--q.e}o=a.c
if(--o.w===0){m=o.a.length
l.at-=m
if(p){o=q.f
q.f=o>m?o-m:0}}if(p)if(q.e<=0){s.D(0,r)
l.z.D(0,r)}else l.cf(q)},
d7(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a.ax
if(c<0&&!a.ch){a.CW=!1
return}try{if(c>=0){s=c
r=a.ay
c=r
g=s
if(typeof c!=="number")return c.af()
if(typeof g!=="number")return A.o(g)
q=c-g+1
if(J.l(q,1)){p=A.ch(d.go,0,null)
J.kr(p,0,a.Q.h(0,s),B.r)}else{c=q
if(typeof c!=="number")return c.T()
o=c*16
n=d.f8(o)
m=A.ch(n,0,o)
l=0
c=a.Q
for(;;){g=l
f=q
if(typeof g!=="number")return g.aa()
if(typeof f!=="number")return A.o(f)
if(!(g<f))break
g=s
f=l
if(typeof g!=="number")return g.S()
if(typeof f!=="number")return A.o(f)
k=g+f
f=l
if(typeof f!=="number")return f.T()
j=f*16
J.kr(m,j,c.h(0,k),B.r)
g=l
if(typeof g!=="number")return g.S()
l=g+1}c=s
if(typeof c!=="number")return c.T()
a.c.i0(36+c*16,n,0,o)
d.fJ(o)}}if(a.ch){c=a.w?2:0
i=c|(a.x?1:0)
c=d.fy
h=A.ch(c,0,null)
g=h
f=A.i(i)
g.$flags&2&&A.c(g,11)
J.kp(g,0,f,!0)
f=h
g=a.y
f.$flags&2&&A.c(f,11)
J.kp(f,4,g,!0)
a.c.i0(20,c,0,8)}}catch(e){++d.k2}finally{a.ay=a.ax=-1
a.CW=a.ch=!1}},
shH(a){this.d=A.i(a)},
shb(a){this.w=A.ax(a)}}
A.fd.prototype={
hl(a){var s=this.b,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.c=0
return this.b=new Uint8Array(r)},
hN(a){var s=this,r=s.b
if(r.length<=524288){s.c=0
return}if(a<=131072){if(++s.c>=16){s.b=new Uint8Array(131072)
s.c=0}}else s.c=0}}
A.aC.prototype={
gL(a){var s=this
return s.a>=s.c||s.b>=s.d},
hw(a){var s=this
return new A.aC(s.a-a,s.b-a,s.c+a,s.d+a)},
bJ(a){var s=this
return new A.aC(Math.max(s.a,a.a),Math.max(s.b,a.b),Math.min(s.c,a.c),Math.min(s.d,a.d))}}
A.bh.prototype={
bd(a){var s=$.k!=null
if(s)this.b=A.aQ(a*4)
else this.c=new Int32Array(a)},
gt(){var s=this.b
if(s!=null)s=A.d4(t.a.a(A.q($.k.memory).buffer),s,this.a)
else{s=this.c
s.toString}return s},
ae(a,b){var s,r,q,p,o=this,n=o.b
if(n!=null){s=A.aQ(a*4)
r=A.d4(t.a.a(A.q($.k.memory).buffer),s,a)
if(b>0)B.e.A(r,0,b,o.gt())
n=$.k
n.toString
q=o.b
q.toString
n.free(q)
o.b=s
o.a=a}else{p=new Int32Array(a)
if(b>0){n=o.c
n.toString
B.e.A(p,0,b,n)}o.c=p
o.a=a}},
a1(){var s=this.b
if(s!=null){$.k.free(s)
this.b=null}}}
A.aI.prototype={
gt(){var s=this.c
if(s!=null)s=A.jB(t.a.a(A.q($.k.memory).buffer),s,this.b)
else{s=this.d
s.toString}return s},
ew(a,b,c){var s,r,q,p,o=b+c
A.bj(b,o,this.b)
s=this.c
if(s!=null)return new A.aI(!1,c,s+b*4,null)
r=this.d
q=r.BYTES_PER_ELEMENT
p=(A.bj(b,o,B.b.a0(r.byteLength,q))-b)*q
if(B.b.a_(p,4)!==0)A.C(A.aG("The number of bytes to view must be a multiple of 4",null))
return new A.aI(!1,c,null,J.ml(B.k.gcl(r),r.byteOffset+b*q,B.b.O(p,4)))},
ae(a,b){var s,r,q,p,o,n=this
if(!n.a)throw A.f(A.aY("Cannot resize a borrowed pixel buffer"))
s=n.c
if(s!=null){r=A.aQ(a*4)
q=A.jB(t.a.a(A.q($.k.memory).buffer),r,a)
if(b>0)B.k.A(q,0,b,n.gt())
s=$.k
s.toString
p=n.c
p.toString
s.free(p)
n.c=r
n.b=a}else{o=new Uint32Array(a)
if(b>0){s=n.d
s.toString
B.k.A(o,0,b,s)}n.d=o
n.b=a}},
a1(){var s,r,q=this
if(q.a&&q.c!=null){s=$.k
s.toString
r=q.c
r.toString
s.free(r)
q.c=null}}}
A.fh.prototype={
dN(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this;++k.f
$.cL=$.cL+(e*8+f*8)
m=k.c
if(e>m){if(m>0){$.k.free(k.r)
$.k.free(k.w)
k.c=k.w=k.r=0}s=e*2
m=s
if(typeof m!=="number")return m.T()
r=A.aQ(m*4)
q=null
try{m=s
if(typeof m!=="number")return m.T()
q=A.aQ(m*4)}catch(l){$.k.free(r)
throw l}k.r=r
k.w=q
k.c=s}m=k.d
if(f>m){if(m>0){$.k.free(k.x)
$.k.free(k.y)
k.d=k.y=k.x=0}p=f*2
m=p
if(typeof m!=="number")return m.T()
o=A.aQ(m*4)
n=null
try{m=p
if(typeof m!=="number")return m.T()
n=A.aQ(m*4)}catch(l){$.k.free(o)
throw l}k.x=o
k.y=n
k.d=p}m=t.a
B.d.A(A.jz(m.a(A.q($.k.memory).buffer),k.r,k.c),0,e,a)
B.d.A(A.jz(m.a(A.q($.k.memory).buffer),k.w,k.c),0,e,b)
B.e.A(A.d4(m.a(A.q($.k.memory).buffer),k.x,k.d),0,f,c)
B.e.A(A.d4(m.a(A.q($.k.memory).buffer),k.y,k.d),0,f,d)},
hJ(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dN(a,b,c,d,e,f)
r=new A.fk(p,f,h,i,j,k,g,l)
q=r.$0()
while(q===-1){l.ae(l.a*2,0)
q=r.$0()}return q},
hK(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2){var s,r,q,p=this,o=!0
if(e>=2)if(f>0)if(e<=a.length)if(e<=b.length)if(f<=c.length)if(f<=d.length)if(h>=0)if(i>=0)if(h<j)if(i<k)if(j<=65535)if(k<=65535)o=l!=null&&l.b==null||m.c==null||a1<=0||a2===0
if(o)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dN(a,b,c,d,e,f)
r=new A.fj(p,f,h,i,j,k,g,l,m,n,a0,a1,a2)
q=r.$0()
for(;;){if(!(l!=null&&q===-1))break
l.ae(l.a*2,0)
q=r.$0()}return q},
h8(a,b,c,d,e,f,g,h,i,j,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k=this
if(b<=0||b>128||b>(a.length/6|0)||a1<0||a2<0||a1>=a3||a2>=a4||a3>65535||a4>65535||a5.c==null||a8<=0||a9===0)return-2
s=(a3-a1)*(a4-a2)
if(s>262144)return-2
if(s>k.e)k.e=s
r=b*6
q=k.Q
if(r>q){q=k.z
if(q!==0)$.k.free(q)
p=r<96?96:r*2
k.z=A.aQ(p*4)
k.Q=p
q=p}B.d.A(A.jz(t.a.a(A.q($.k.memory).buffer),k.z,q),0,r,a)
$.cL=$.cL+r*4
$.a1=$.a1+1
q=$.k
q.toString
o=k.z
n=c?1:0
m=a0?1:0
l=a5.c
l.toString
return A.bN(q,"fl_bezier_fill_solid",[k.a,o,b,n,d,e,f,g,h,i,j,m,a1,a2,a3,a4,l,a5.b,a6,a7,a8,a9],t.S)},
hO(){if($.fi!==this){this.a1()
return}var s=$.d1-1
$.d1=s
if(s>0)return
$.d1=0
$.fi=null
this.a1()},
a1(){var s=this,r=s.a
if(r!==0)$.k.fl_dense_free(r)
$.k.free(s.b)
if(s.c>0){$.k.free(s.r)
$.k.free(s.w)
s.w=s.r=s.c=0}if(s.d>0){$.k.free(s.x)
$.k.free(s.y)
s.y=s.x=s.d=0}r=s.z
if(r>0){$.k.free(r)
s.Q=s.z=0}}}
A.fk.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this
$.a1=$.a1+1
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
return A.bN(s,"fl_dense_raster",[r.a,q,p,o,n,j.b,j.c,j.d,j.e,j.f,m,k,B.b.O(l.a,2),r.b],t.S)},
$S:3}
A.fj.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h=this
$.a1=$.a1+1
s=$.k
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
l=k?0:B.b.O(l.a,2)
k=h.x
i=k.c
i.toString
return A.bN(s,"fl_dense_raster_solid",[r.a,q,p,o,n,h.b,h.c,h.d,h.e,h.f,m,j,l,r.b,i,k.b,h.y,h.z,h.Q,h.as],t.S)},
$S:3}
A.im.prototype={
$8(a,b,c,d,e,f,g,h){this.a.W(g,h,a,b,c,d,e,f,this.b)},
$S:66}
A.hZ.prototype={
ho(a,b,c,d,e,f,g){var s,r=!0
if(g.gL(0)){s=a.f
if(s!==0)if(s<=1024){r=a.r
r=r===0||r>128}}if(r)return!1
r=this.f
if(r==null)r=this.f=new A.by(new Float64Array(256))
r.aF(a.f*4)
g.e4(a.r*2)
for(;;)return!1}}
A.fo.prototype={
f7(a){var s,r,q=this,p=q.a,o=p.length
if(o>=a)return
for(s=o;s<a;)s*=2
r=new Float64Array(s)
B.f.A(r,0,o,p)
q.a=r
p=new Float64Array(s)
r=q.b
B.f.A(p,0,r.length,r)
q.b=p
p=new Float64Array(s)
r=q.c
B.f.A(p,0,r.length,r)
q.c=p
p=new Float64Array(s)
r=q.d
B.f.A(p,0,r.length,r)
q.d=p
p=new Float64Array(s)
r=q.e
B.f.A(p,0,r.length,r)
q.e=p
p=new Float64Array(s)
r=q.f
B.f.A(p,0,r.length,r)
q.f=p
p=new Float64Array(s)
r=q.r
B.f.A(p,0,r.length,r)
q.r=p
p=new Float64Array(s)
r=q.w
B.f.A(p,0,r.length,r)
q.w=p
p=new Int8Array(s)
r=q.x
B.a2.A(p,0,r.length,r)
q.x=p
p=new Uint8Array(s)
r=q.y
B.h.A(p,0,r.length,r)
q.y=p},
N(a){var s,r,q,p,o=this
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
B.a.j(o.as)}else for(r=o.as,q=r.length,p=0;p<r.length;r.length===q||(0,A.P)(r),++p)B.a.j(r[p])
if(!s||o.k4.length>2048)B.a.j(o.k4)
else for(s=o.k4,r=s.length,p=0;p<s.length;s.length===r||(0,A.P)(s),++p)B.a.j(s[p])}}
A.iy.prototype={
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
e=l+B.b.a_(g,k)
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
r.f7(m+1)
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
if(p.length<=m)B.a.l(p,A.h([],o))
else B.a.j(p[m])
B.a.l(q,s.b);++s.b}m=s.b
if(m>j){d=r.w;--m
d.$flags&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=i
s.a=s.a+(h+1)}}return!0},
$S:74}
A.iz.prototype={
$2(a,b){var s,r,q,p,o,n
A.i(a)
A.i(b)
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
$S:2}
A.iF.prototype={
$3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.c.M(a*399999.99999999994),b=B.c.M(a0*399999.99999999994)
for(s=d.b,r=d.c,q=d.a,p=-1;p<=1;++p){o=c+p
for(n=-1;n<=1;++n){m=q.h(0,A.jV(o,b+n))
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
B.a.l(s,a)
B.a.l(r,a0)
B.a.l(d.d,a1)
e=A.jV(c,b)
s=q.h(0,e)
if(s==null){s=A.h([],t.X)
q.m(0,e,s)}B.a.l(s,h)
return h},
$S:81}
A.iA.prototype={
$2(a,b){var s,r,q,p,o
A.i(a)
A.i(b)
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
$S:2}
A.iB.prototype={
$2(a,b){var s,r,q,p,o,n,m,l
A.i(a)
A.i(b)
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
$S:2}
A.iC.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k
A.i(a)
A.i(b)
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
$S:2}
A.iD.prototype={
$2(a,b){var s,r,q,p,o,n,m,l
A.i(a)
A.i(b)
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
$S:2}
A.ix.prototype={
$2(a,b){var s=this,r=s.a,q=r.length
B.a.l(r,a)
B.a.l(s.b,b)
B.a.l(s.c,!1)
r=s.d
if(!(a>=0&&a<r.length))return A.a(r,a)
B.a.l(r[a],q)},
$S:11}
A.iE.prototype={
$2(a,b){var s,r,q,p,o
A.i(a)
A.i(b)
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
$S:2}
A.cq.prototype={}
A.fr.prototype={
d3(a){if(this.ay!=null)B.a.l(this.at,a)
else a.a.a1()},
d4(){var s,r,q,p=this.at
if(p.length===0)return
for(s=0;s<p.length;++s){r=p[s].a
q=r.b
if(q!=null){$.k.free(q)
r.b=null}}B.a.j(p)},
gc3(){var s=this
if(!s.z&&s.b){s.z=!0
s.y=A.n3()}return s.y},
aO(a,b,c,d,e,f,g){var s,r,q,p,o=this,n=o.gc3()
if(n!=null){s=a.f
if(s>4096||a.r>256)o.Q=!0
r=n.f
q=n.hJ(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a)
o.f=o.f+(n.f-r)
if(q>=0){p=A.d4(t.a.a(A.q($.k.memory).buffer),n.b,4)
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
return}}s=o.ch;(s==null?o.ch=A.kB(256):s).hL(a,b,c,d,e,f,g)},
fH(a,b,c,d,e,f,g,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.gc3()
if(h==null||a4===0)return!1
s=a.f
if(s>4096||a.r>256)i.Q=!0
r=h.f
q=a.a
p=a.b
o=a.c
n=a.d
m=a.r
l=c==null
k=h.hK(q,p,o,n,s,m,b,d,e,f,g,l?null:c.a,a0,a1,a2,a3,a4)
i.f=i.f+(h.f-r)
if(k<0)return!1
if(!l){j=A.d4(t.a.a(A.q($.k.memory).buffer),h.b,4)
c.b=k
s=j.length
if(0>=s)return A.a(j,0)
c.c=j[0]
if(1>=s)return A.a(j,1)
c.d=j[1]
if(2>=s)return A.a(j,2)
c.e=j[2]
if(3>=s)return A.a(j,3)
c.f=j[3]}++i.w
return!0},
eW(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1){var s=this.gc3()
if(s==null||a1===0)return!1
if(s.h8(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1)<0)return!1;++this.r;++this.w
return!0},
dv(a,b,c,d,e,f,g,h,i,j,k){var s=this,r=s.as,q=r.D(0,a)
if(q==null)return null
if(q.b===b&&q.c===c&&q.d===d&&q.e===e&&q.f===f&&q.r===g&&q.w===h&&q.x===i&&q.y===j&&q.z===k){r.m(0,a,q)
return q.Q}s.ax=s.ax-q.as
s.d3(q.Q)
return null},
c9(a,b,c,d,e,f,g,h,i,a0,a1,a2){var s,r,q,p,o,n,m,l,k=this,j=96+a2.b*8
if(j>131072)return
s=k.as
r=s.$ti.i("a3<1>")
q=k.at
for(;;){if(!(k.ax+j>1048576||s.a>=256))break
p=new A.a3(s,r).gG(0)
if(!p.u())A.C(A.aV())
o=s.D(0,p.gC())
k.ax=k.ax-o.as
n=o.Q
if(k.ay!=null)B.a.l(q,n)
else{n=n.a
m=n.b
if(m!=null){$.k.free(m)
n.b=null}}}r=k.ay
r.toString
q=Math.max(1,a2.b)*2
n=new A.bh(q)
n.bd(q)
q=new A.av(n)
l=a2.b*2
if(n.gt().length<l)n.ae(l,0)
B.e.A(n.gt(),0,l,a2.a.gt())
q.b=a2.b
q.c=a2.c
q.d=a2.d
q.e=a2.e
q.f=a2.f
s.m(0,a,new A.bZ(r,b,c,d,e,f,g,h,i,a0,a1,q,j))
k.ax+=j},
dE(a,b){var s,r,q,p=this.bz,o=p.D(0,a)
if(o!=null){p.m(0,a,o)
return o.b}if(p.a>=512)p.D(0,new A.a3(p,p.$ti.i("a3<1>")).ga4(0))
s=this.fx
s.j(0)
A.il(a,b,0.01,s)
r=s.e_()
q=this.ay
q.toString
p.m(0,a,new A.af(q,r,t.e))
return r},
fX(a,b,c,d){var s,r,q,p,o=this.bz,n=o.D(0,a)
if(n!=null){o.m(0,a,n)
return n.b}s=A.co(32,512)
A.lj(a,b,0.01,s,this,c,d)
r=s.e_()
for(q=o.$ti.i("a3<1>");o.a>=512;){p=new A.a3(o,q).gG(0)
if(!p.u())A.C(A.aV())
o.D(0,p.gC())}q=this.ay
q.toString
o.m(0,a,new A.af(q,r,t.e))
return r},
fh(a){var s=this.bA,r=s.D(0,a)
if(r==null)return null
s.m(0,a,r)
return r.b},
gaR(){var s=this.CW
if(s==null){s=new A.bh(2048)
s.bd(2048)
s=this.CW=new A.av(s)}return s},
gbU(){var s=this.cx
if(s==null){s=new A.bh(2048)
s.bd(2048)
s=this.cx=new A.av(s)}return s},
gbn(){var s=this.cy
if(s==null){s=new A.bh(2048)
s.bd(2048)
s=this.cy=new A.av(s)}return s},
gdF(){var s,r,q=this.ry
if(q==null){q=new Float64Array(256)
s=new Float64Array(256)
r=new Float64Array(256)
q=this.ry=new A.hZ(this.rx,new A.by(q),new A.by(s),new A.by(r),new A.by(new Float64Array(256)))}return q},
fg(a,b,c,d){var s=this,r=s.p3,q=!1
if(a<r.length)if(r[a]===b){r=s.p4
if(!(a<r.length))return A.a(r,a)
if(r[a]===c){r=s.R8
if(!(a<r.length))return A.a(r,a)
r=r[a]===d}else r=q}else r=q
else r=q
if(r){r=s.p2
if(!(a<r.length))return A.a(r,a)
return r[a]}return null},
fF(a,b,c,d){var s,r,q
for(s=this.p3,r=this.p4,q=this.R8;s.length<=a;){B.a.l(s,null)
B.a.l(r,0/0)
B.a.l(q,0/0)}B.a.m(s,a,b)
B.a.m(r,a,c)
B.a.m(q,a,d)},
eO(a,b){var s,r,q,p
for(s=this.p2;s.length<=a;){r=Math.max(16,b)
B.a.l(s,new Float64Array(r))}q=s[a]
p=q.length
if(p<b){while(p<b)p*=2
q=new Float64Array(p)
B.a.m(s,a,q)}return q},
eQ(a){var s,r,q,p,o
for(s=this.fy;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eP(a){var s,r,q,p,o
for(s=this.go;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
ap(a){var s,r,q
for(s=this.to;s.length<=a;){r=new A.bh(2048)
q=$.k!=null
if(q)r.b=A.aQ(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.av(r))}s=s[a]
s.j(0)
return s},
eM(a){var s,r,q,p,o
for(s=this.id;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eL(a){var s,r,q,p,o
for(s=this.k1;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eN(a){var s,r,q,p,o
for(s=this.k2;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eK(a){var s,r,q,p,o
for(s=this.k4;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
dc(a){var s
for(s=this.ok;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
eI(a){var s,r,q,p,o
for(s=this.x1;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eH(a){var s,r,q,p,o
for(s=this.x2;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eJ(a){var s,r,q
for(s=this.xr;s.length<=a;){r=new A.bh(2048)
q=$.k!=null
if(q)r.b=A.aQ(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.av(r))}return s[a]},
eG(a){var s,r,q
for(s=this.y1;s.length<=a;){r=new A.bh(2048)
q=$.k!=null
if(q)r.b=A.aQ(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.av(r))}return s[a]},
fK(){var s,r,q,p,o
for(s=this.ct,r=new A.as(s,s.r,s.e,s.$ti.i("as<2>"));r.u();){q=r.d.b
if(q.a&&q.c!=null){p=$.k
p.toString
o=q.c
o.toString
p.free(o)
q.c=null}}s.j(0)},
fD(a){var s,r,q,p,o=this.e7++
for(s=this.hp;r=s.length,r<=o;){r=new Float64Array(0)
B.a.l(s,new A.dw(r,new Int32Array(0)))}if(!(o>=0))return A.a(s,o)
q=s[o]
q.c=++this.hq
if(q.b.length<a){p=Math.max(16,a)
q.a=new Float64Array(p*6)
q.b=new Int32Array(p)}return q},
cF(a){var s=this,r=a.a,q=s.p3
B.a.ag(q,0,q.length,null)
s.as.b8(0,new A.fs(s,r))
s.bz.b8(0,new A.ft(r))
s.bA.b8(0,new A.fu(r))
s.ct.b8(0,new A.fv(r))},
ei(){var s,r,q,p=this,o=p.p3
B.a.ag(o,0,o.length,null)
p.d4()
for(o=p.as,s=new A.as(o,o.r,o.e,o.$ti.i("as<2>"));s.u();){r=s.d.Q.a
q=r.b
if(q!=null){$.k.free(q)
r.b=null}}o.j(0)
p.ax=0
p.bz.j(0)
p.bA.j(0)
p.fK()},
a1(){var s,r,q,p,o,n,m=this
m.ei()
s=m.aV
if(s!=null)s.a1()
m.aV=null
s=m.y
if(s!=null)s.hO()
m.y=null
s=m.CW
if(s!=null)s.a.a1()
s=m.cx
if(s!=null)s.a.a1()
s=m.cy
if(s!=null)s.a.a1()
m.CW=m.cx=m.cy=null
for(s=m.xr,r=s.length,q=0;q<s.length;s.length===r||(0,A.P)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}for(r=m.y1,p=r.length,q=0;q<r.length;r.length===p||(0,A.P)(r),++q){o=r[q].a
n=o.b
if(n!=null){$.k.free(n)
o.b=null}}B.a.j(s)
B.a.j(r)
B.a.j(m.x1)
B.a.j(m.x2)
for(s=m.to,r=s.length,q=0;q<s.length;s.length===r||(0,A.P)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}B.a.j(s)
m.ds()
m.ch=null},
em(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.b4=0
if(a){i.by=0
i.Q=!1}s=i.y
if(s!=null)r=a||s.e>65536||s.c>8192||s.d>512
else r=!1
if(r){if(s.e>65536){$.k.fl_dense_trim(s.a,65536)
s.e=0}if(s.c>8192){$.k.free(s.r)
$.k.free(s.w)
s.w=s.r=s.c=0}if(s.d>512){$.k.free(s.x)
$.k.free(s.y)
s.y=s.x=s.d=0}if(s.Q>2048){$.k.free(s.z)
s.Q=s.z=0}}if(a){r=i.aV
if(r!=null)r.a1()
i.aV=null
i.ds()
B.a.j(i.fy)
B.a.j(i.go)
B.a.j(i.id)
B.a.j(i.k1)
B.a.j(i.k2)
r=i.k3
if(r!=null)r.N(!0)
B.a.j(i.k4)
B.a.j(i.p2)
B.a.j(i.p3)
B.a.j(i.p4)
B.a.j(i.R8)
B.a.j(i.ok)
B.a.j(i.p1)
B.a.j(i.e6)
i.ry=null}else{for(r=i.y2,q=t.a,p=0;o=r.length,p<o;++p){n=r[p]
if(n!=null)if(p<5){o=n.c
if(o!=null){m=q.a(A.q($.k.memory).buffer)
l=n.b
o=new Uint32Array(m,o,l)}else{o=n.d
o.toString}o=o.length>262144}else o=!0
else o=!1
if(o){if(n.a&&n.c!=null){o=$.k
o.toString
m=n.c
m.toString
o.free(m)
n.c=null}B.a.m(r,p,null)}}if(o>5)B.a.sp(r,5)
r=i.fy
q=r.length
B.a.aK(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.P)(r),++k)r[k].aj()
r=i.go
q=r.length
B.a.aK(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.P)(r),++k)r[k].aj()
r=i.id
q=r.length
B.a.aK(r,Math.min(2,q),q)
q=i.k1
r=q.length
B.a.aK(q,Math.min(2,r),r)
r=i.k2
q=r.length
B.a.aK(r,Math.min(2,q),q)
q=i.k3
if(q!=null)q.N(!1)
r=i.k4
q=r.length
B.a.aK(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.P)(r),++k)r[k].aj()
r=i.p2
q=r.length
B.a.aK(r,Math.min(2,q),q)
q=i.p3
B.a.ag(q,0,q.length,null)
for(p=0;p<r.length;++p)if(r[p].length>4096)B.a.m(r,p,new Float64Array(64))
r=i.ry
if(r!=null){r.b.aj()
r.c.aj()
r.d.aj()
r.e.aj()
r=r.f
if(r!=null)r.aj()}}i.db.N(a)
i.dx.N(a)
i.dy.N(a)
i.fr.N(a)
i.fx.N(a)
for(r=i.id,p=0;p<r.length;++p)r[p].N(a)
for(r=i.k1,p=0;p<r.length;++p)r[p].N(a)
for(r=i.k2,p=0;p<r.length;++p)r[p].N(a)
if(a){for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.P)(r),++k){o=r[k].a
m=o.b
if(m!=null){$.k.free(m)
o.b=null}}B.a.j(r)}else for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.P)(r),++k)r[k].aj()
r=i.CW
if(r!=null)r.N(a)
r=i.cx
if(r!=null)r.N(a)
r=i.cy
if(r!=null)r.N(a)
for(r=i.x1,p=0;p<r.length;++p)r[p].N(a)
for(r=i.x2,p=0;p<r.length;++p)r[p].N(a)
for(r=i.xr,p=0;p<r.length;++p)r[p].N(a)
for(r=i.y1,p=0;p<r.length;++p)r[p].N(a)
if(a)i.ch=null
else{r=i.ch
if(r!=null){r.r=0
r.ok=!1
r.fy=-1
r.fx=0
q=r.a
j=Math.max(q,2048)
if(r.b.length>j){o=new Int32Array(q)
B.e.ag(o,0,q,-1)
r.b=o}if(r.c.length>32768){r.c=new Int32Array(8192)
r.d=new Int32Array(8192)
r.e=new Int32Array(8192)
r.f=new Int32Array(8192)}if(r.w.length>131072){r.w=new Int32Array(0)
r.x=null
r.Q=0
r.as=!1}}}i.RG.N(a)},
hZ(){return this.em(!1)},
ds(){var s,r,q,p,o,n
for(s=this.y2,r=s.length,q=0;q<s.length;s.length===r||(0,A.P)(s),++q){p=s[q]
if(p!=null)if(p.a&&p.c!=null){o=$.k
o.toString
n=p.c
n.toString
o.free(n)
p.c=null}}B.a.j(s)},
av(a,b){var s,r,q
if(b>this.b4)this.b4=b
s=this.y2
if(s.length<=a)B.a.sp(s,a+1)
if(!(a<s.length))return A.a(s,a)
r=s[a]
if(r==null){q=A.ei(b)
B.a.m(s,a,q)
return q}if(r.gt().length<b)r.ae(b,0)
return r},
dC(a){var s
for(s=this.e6;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
sfM(a){this.ay=t.g_.a(a)},
scV(a){this.aG=t.cw.a(a)}}
A.fs.prototype={
$2(a,b){var s
A.b9(a)
t.az.a(b)
if(b.a!==this.b)return!1
s=this.a
s.ax=s.ax-b.as
s.d3(b.Q)
return!0},
$S:22}
A.ft.prototype={
$2(a,b){A.b9(a)
return t.e.a(b).a===this.a},
$S:23}
A.fu.prototype={
$2(a,b){A.b9(a)
return t.b_.a(b).a===this.a},
$S:24}
A.fv.prototype={
$2(a,b){t.cK.a(a)
t.dL.a(b)
if(b.a!==this.a)return!1
b.b.a1()
return!0},
$S:25}
A.dw.prototype={}
A.af.prototype={}
A.bZ.prototype={}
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
if(typeof p!=="number")return A.o(p)
p=q.$1((a>>>16&255)*(255-p))
if(typeof p!=="number")return p.au()
m=q.$1(f.x*h)
if(typeof m!=="number")return A.o(m)
m=q.$1((a>>>8&255)*(255-m))
if(typeof m!=="number")return m.au()
g=q.$1(f.y*h)
if(typeof g!=="number")return A.o(g)
g=q.$1((a&255)*(255-g))
if(typeof g!=="number")return A.o(g)
return(a&4278190080|p<<16|m<<8|g)>>>0},
$S:26}
A.iu.prototype={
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
s.ac(a0,q,p,o,n,m,l)
k=a.z
j=a.Q
i=a.as
h=a.at
g=a.ax
k.aO(s,!1,a2,j,i,h,g)
f=a1.e
if(f==null)e=null
else{r=f.n(r)
if(0>=r.length)return A.a(r,0)
r=r[0]
e=r}if(e==null)e=0
if(e!==0)r=a2.b===0&&e<0
else r=!0
if(r)return
d=k.fr
d.j(0)
A.of(a0,e,a.ay,d,k.gdF())
s.j(0)
s.ac(d,q,p,o,n,m,l)
c=k.ap(3)
b=k.ap(4)
k.aO(s,!1,c,j,i,h,g)
a2.aM(b)
A.de(b,c,a2,e>0?2:3)},
$S:27}
A.it.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=A.dV(a),j=l.d,i=l.b,h=l.c,g=l.a.a
if(k)A.eV(a,i,g,h,!1,b,j,l.e+1)
else{k=g.a
s=k[0]
r=k[1]
q=k[2]
p=k[3]
o=k[4]
n=k[5]
m=j.dy
m.j(0)
A.bt(a,i,s,r,q,p,o,n,0.0625,m,j,0,0)
h=h.a
j.aO(m,!1,b,h[0],h[1],h[2],h[3])}},
$S:28}
A.d.prototype={
dQ(a){var s,r,q=this.a
if(q==null){a.a+="$"
return}q.dQ(a)
s=this.b
if(A.n(s))a.a+="["+A.A(s)+"]"
else{r="."+A.A(s)
a.a+=r}},
v(a){var s,r=new A.cr("")
this.dQ(r)
s=r.a
return s.charCodeAt(0)==0?s:s}}
A.bF.prototype={
gdW(){var s,r,q=this,p=q.r
if(p===$){s=q.b
s===$&&A.ac()
r=q.c
r===$&&A.ac()
p=q.r=new A.aC(0,0,0+s,0+r)}return p},
gB(){var s,r,q,p=this,o=p.Q
if(o===$){s=p.d
s===$&&A.ac()
r=p.e
r===$&&A.ac()
q=p.hA(s,r)
p.Q!==$&&A.Q()
p.Q=q
o=q}return o},
gec(){var s,r=this,q=r.as
if(q===$){s=B.a.an(r.w,new A.h9())
r.as!==$&&A.Q()
r.as=s
q=s}return q},
dX(a,b){var s,r,q=this
if(q.gB())return 0
if(a<=0||b<=1||b>8192)return a
s=q.ay
if(s==null||q.ax!==b){q.ax=b
s=q.ay=q.eX(b)}r=s.length
if(a<r){if(!(a>=0))return A.a(s,a)
r=s[a]}else r=a
return r},
eX(a){var s,r,q,p,o=new Uint8Array(a)
if(0>=a)return A.a(o,0)
o[0]=1
s=this.d
s===$&&A.ac()
A.ln(this,o,s,a,0,1,0,a)
r=new Uint16Array(a)
for(q=0,p=0;p<a;++p){if(o[p]!==0)q=p
if(!(p<a))return A.a(r,p)
r[p]=q}return r},
b6(a,b,c,d){return B.a.ad(this.w,new A.ha(a,b,d,c))},
hA(a,b){return this.b6(a,b,!1,!0)},
a9(a,b){var s=this,r="Composition exceeds command budget (200000)",q=s.x+=a,p=s.at
if(p!=null){B.a.m(p,0,p[0]+a)
if(p[0]>2e5)s.k(b,r)}else if(q>2e5)s.k(b,r)},
k(a,b){return A.C(new A.fJ(b+" at "+a.v(0),null,null))},
ar(a,b,c){if(!t.P.b(b))this.k(c,"Expected object")
return b},
cE(a,b,c){var s
if(typeof a!="number"||!isFinite(a)){A:{if(A.n(c)){s=new A.d(b,c)
break A}if(typeof c=="string"){s=new A.d(b,c)
break A}s=b
break A}this.k(s,"Expected finite number")}return a},
X(a,b){return this.cE(a,b,null)},
bH(a,b,c){var s,r=this.cE(a,b,c)
if(Math.abs(r)>34028234663852886e22){A:{if(A.n(c)){s=new A.d(b,c)
break A}s=b
break A}this.k(s,"Number exceeds float32 range")}return r},
bG(a,b){return this.bH(a,b,null)},
R(a,b,c){var s,r
t.P.a(a)
t.G.a(c)
for(s=a.gah(),s=s.gG(s);s.u();){r=s.gC()
if(!c.bx(0,r))this.k(new A.d(b,r),"Unsupported field")}},
eo(a,b,c){t.P.a(a)
if(a.h(0,b)!=null&&!J.l(a.h(0,b),0)&&!J.l(a.h(0,b),!1))this.k(new A.d(c,b),"Unsupported nonzero "+b)},
e0(g6,g7,g8,g9,h0,h1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2=this,f3=null,f4="ip",f5="op",f6="fr",f7="Expected object",f8="layers",f9="hasMask",g0="tp",g1="td",g2="masksProperties",g3="shapes",g4="refId",g5=t.P
g5.a(g6)
t.cq.a(g7)
t.G.a(h0)
t.g7.a(h1)
t.eg.a(g8)
if(g9==null){s=$.kn()
A.mJ(g6)
s=s.a.get(g6)}else s=g9
r=s!==!1
f2.at=g8==null?A.h([1],t.X):g8
f2.R(g6,B.i,B.aG)
f2.eo(g6,"ddd",B.i)
for(s=["fonts","chars","slots","props"],q=s.length,p=t.j,o=0;o<q;++o){n=s[o]
m=g6.h(0,n)
l=!1
if(m!=null)if(!(p.b(m)&&J.f2(m)))l=!(m instanceof A.z&&m.gL(m))
if(l)f2.k(new A.d(B.i,n),"Unsupported "+n)}f2.b=f2.X(g6.h(0,"w"),new A.d(B.i,"w"))
f2.c=f2.X(g6.h(0,"h"),new A.d(B.i,"h"))
f2.d=f2.X(g6.h(0,f4),new A.d(B.i,f4))
f2.e=f2.X(g6.h(0,f5),new A.d(B.i,f5))
s=f2.f=f2.X(g6.h(0,f6),new A.d(B.i,f6))
k=f2.e-f2.d
if(f2.b<=0||f2.c<=0||s<0.001||s>1e4||k<=0||k>36e3)f2.k(B.i,"Invalid bounds/timing")
s=g7==null
j=s?A.S(t.N,g5):g7
if(s)for(s=["assets","comps"],q=s.length,o=0;o<q;++o){i=s[o]
h=g6.h(0,i)
if(h==null)h=[]
if(!p.b(h))f2.k(new A.d(B.i,i),"Expected asset definitions")
for(l=J.bQ(h);l.u();){g=l.gC()
if(!g5.b(g))f2.k(new A.d(B.i,i),f7)
f=g.h(0,"id")
if(typeof f!="string")f2.k(new A.d(B.i,i),"Expected asset id")
j.m(0,f,g)}}e=g6.h(0,f8)
if(!p.b(e))f2.k(B.m,"Expected layers")
d=h1==null?A.S(t.gi,t.I):h1
c=new A.hW(f2,e,new A.ah(t.gt),new A.bH(t.ai))
s=t.S
q=t.C
b=A.S(s,q)
a=A.S(q,s)
s=A.h([],t.f)
a0=new A.he(f2,s)
a1=A.S(q,t.eG)
for(q=J.V(e),l=f2.w,a2=t.n,a3=t.r,a4=t.V,a5=t.c2,a6=f2.a,a7=t.N,a8=t.z,a9=0;a9<q.gp(e);++a9){b0=new A.d(B.m,a9)
f2.a9(1,b0)
b1=q.h(e,a9)
if(!g5.b(b1))f2.k(b0,f7)
f2.R(b1,b0,B.aF)
b2=b1.h(0,"bm")
if(b2==null)b3=0
else b3=A.n(b2)?b2:f3
if(b3==null||b3<0||b3>16)f2.k(new A.d(b0,"bm"),"Blend mode "+A.A(b1.h(0,"bm")))
for(b2=["ddd","ao"],b4=b2.length,o=0;o<b4;++o)f2.eo(b1,b2[o],b0)
if(b1.h(0,f9)!=null&&!A.aR(b1.h(0,f9))&&!J.l(b1.h(0,f9),0)&&!J.l(b1.h(0,f9),1))f2.k(new A.d(b0,f9),"Expected boolean hasMask")
b2=b1.h(0,"tt")
if(b2==null)b5=0
else b5=A.n(b2)?b2:f3
if(b5==null||b5<0||b5>4)f2.k(new A.d(b0,"tt"),"Matte type")
if(b1.h(0,g0)!=null&&!J.l(b1.h(0,g0),0)){b2=!0
if(b5!==0)if(a9!==0){b2=b1.h(0,g0)
b4=a9-1
b6=J.D(q.h(e,b4),"ind")
b2=!J.l(b2,b6==null?b4:b6)}if(b2)f2.k(new A.d(b0,g0),"Unsupported nonzero tp")}if(b1.h(0,g1)!=null&&!J.l(b1.h(0,g1),0)&&!J.l(b1.h(0,g1),1))f2.k(new A.d(b0,g1),"Matte source flag")
b7=f2.eY(b1.h(0,g2),new A.d(b0,g2))
if(r){g5.a(b1)
a0.h5(b1,p.a(p.b(b1.h(0,g3))?b1.h(0,g3):B.y),b0,s)}b2=b1.h(0,"sr")
if(b2==null)b2=1
b8=f2.X(b2,new A.d(b0,"sr"))
if(b8===0)f2.k(new A.d(b0,"sr"),"Invalid zero time stretch")
b9=b1.h(0,"ty")
b2=J.aF(b9)
if(!b2.H(b9,4)&&!b2.H(b9,3)&&!b2.H(b9,0)&&!b2.H(b9,1))f2.k(new A.d(b0,"ty"),"Layer type "+A.A(b9))
c0=f2.f6(b1.h(0,"ef"),new A.d(b0,"ef"),e)
c1=c0.a
c2=c0.b
c3=f2.fl(b1.h(0,"sy"),new A.d(b0,"sy"))
if(c3!=null&&c1!=null)f2.k(new A.d(b0,"ef"),"Fill with Inner Shadow")
b4=c2==null
b6=!b4
if(b6)c4=!b2.H(b9,4)||b5!==0||b3!==0
else c4=!1
if(c4)f2.k(c2.b,"Set Matte requires a normal shape layer without a track matte")
c5=f2.dK(b1.h(0,"ks"),new A.d(b0,"ks"))
if(b2.H(b9,4))c6=f2.fj(b1.h(0,g3),new A.d(b0,g3),c)
else if(b2.H(b9,1)){c4=b1.h(0,"sw")
if(c4==null)c4=0
c7=f2.X(c4,new A.d(b0,"sw"))
c4=b1.h(0,"sh")
if(c4==null)c4=0
c8=f2.X(c4,new A.d(b0,"sh"))
c9=b1.h(0,"sc")
if(typeof c9!="string"||!B.n.ey(c9,"#"))f2.k(new A.d(b0,"sc"),"Invalid solid color")
d0=A.pi(B.n.eB(c9,1),16)
c4=B.b.I(d0,16)
d1=B.b.I(d0,8)
d2=new Float32Array(A.b2(A.h([c7*0.5,c8*0.5],a2)))
d3=$.ce()
d4=new A.aL(!1,!1,new A.T(d2,f3,!1,d3,!1),new A.T(new Float32Array(A.b2(A.h([c7,c8],a2))),f3,!1,d3,!1),new A.T(new Float32Array(A.b2(A.h([0],a2))),f3,!1,d3,!1))
d5=new A.T(new Float32Array(A.b2(A.h([(c4&255)/255,(d1&255)/255,(d0&255)/255],a2))),f3,!1,d3,!1)
d5.f=!0
d6=$.eY()
d7=$.f_()
d3=A.h([d4],a3)
d1=A.h([d4],a3)
d3=A.h([new A.aD(d3,d5,d6,d7,!1,!1,1,1,4,f3,f3)],a4)
c4=$.f0()
c6=A.jO(d1,d3,new A.c6(c4,c4,$.eZ(),$.cf(),d6,f3,f3,f3,f3))}else c6=f3
if(b2.H(b9,0)){f=b1.h(0,g4)
d8=j.h(0,f)
if(typeof f!="string"||d8==null||!p.b(d8.h(0,f8)))f2.k(new A.d(b0,g4),"Missing precomposition")
if(h0.bx(0,f))f2.k(new A.d(b0,g4),"Cyclic precomposition")
b2=b1.h(0,"w")
if(b2==null)b2=f2.b
d9=f2.X(b2,new A.d(b0,"w"))
b2=b1.h(0,"h")
if(b2==null)b2=f2.c
e0=f2.X(b2,new A.d(b0,"h"))
e1=d8.h(0,f4)!=null?f2.X(d8.h(0,f4),new A.d(b0,g4)):0
e2=d8.h(0,f5)!=null?f2.X(d8.h(0,f5),new A.d(b0,g4)):e1+(f2.e-f2.d)
e3=e2>e1?e2:e1+(f2.e-f2.d)
e4=d8.h(0,f6)!=null?f2.X(d8.h(0,f6),new A.d(b0,g4)):f2.f
if(e4<0.001||e4>1e4)f2.k(new A.d(b0,g4),"Invalid precomp frame rate")
e5=new A.dI([f,d9,e0,e1,e3])
e6=d.h(0,e5)
if(e6==null){e6=A.jM(a6)
b2=A.mW(["w",d9,"h",e0,"ip",e1,"op",e3,"fr",f2.f,"layers",d8.h(0,f8)],a7,a8)
c4=A.mX(a7)
c4.am(0,h0)
c4.l(0,f)
e6.e0(b2,j,f2.at,r,c4,d)
d.m(0,e5,e6)
f2.x=f2.x+e6.x
e7=e6}else{f2.a9(e6.x,new A.d(b0,g4))
e7=new A.eH(new A.ah(a5)).cN(e6)}f2.y=B.x.cM(f2.y,e7.y)}else e7=f3
e8=b1.h(0,"tm")!=null?f2.K(b1.h(0,"tm"),new A.d(b0,"tm"),1,A.h([0],a2)):f3
b2=b1.h(0,f4)
if(b2==null)b2=f2.d
b2=f2.X(b2,new A.d(b0,f4))
c4=b1.h(0,f5)
if(c4==null)c4=f2.e
c4=f2.X(c4,new A.d(b0,f5))
d1=J.l(b1.h(0,"hd"),!0)
d2=b1.h(0,"st")
if(d2==null)d2=0
d2=f2.X(d2,new A.d(b0,"st"))
e9=A.l5(c5,c6,b2,c4,d1,b3,e7,c1,c3,b7,b4?b5:1,d2,b8,e8,b6)
if(b6)a1.m(0,e9,c2)
B.a.l(l,e9)
b2=b1.h(0,"ind")
if(b2==null)f=a9
else f=A.n(b2)?b2:f3
if(f==null||b.aD(f))f2.k(new A.d(b0,"ind"),"Invalid/duplicate layer id")
b.m(0,f,e9)
f0=b1.h(0,"parent")
if(f0!=null){f1=A.n(f0)?f0:f3
if(f1==null)f2.k(new A.d(b0,"parent"),"Invalid parent id")
a.m(0,e9,f1)}}f2.fn(e,b,a1)
f2.fo(b,a)
f2.fC()},
ha(a){var s=null
return this.e0(a,s,s,s,B.aL,s)},
eY(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="pt"
if(a==null)return g
if(!t.j.b(a))h.k(b,"Expected list")
s=J.V(a)
if(s.gL(a))return g
r=A.h([],t.bF)
for(q=t.n,p=t.P,o=0;o<s.gp(a);++o){n=new A.d(b,o)
m=s.h(a,o)
if(!p.b(m))h.k(n,"Expected object")
h.R(m,n,B.aE)
l=J.l(m.h(0,"inv"),!0)
k=A.ib(m.h(0,"mode"))
if(k==null)k="a"
if(!B.aM.bx(0,k))h.k(new A.d(n,"mode"),"Unsupported mask mode "+k)
if(m.h(0,f)==null)h.k(new A.d(n,f),"Missing mask path")
j=h.dl(m.h(0,f),new A.d(n,f))
i=m.h(0,"o")!=null?h.K(m.h(0,"o"),new A.d(n,"o"),1,A.h([100],q)):new A.T(new Float32Array(A.b2(A.h([100],q))),g,!1,$.ce(),!1)
B.a.l(r,new A.ae(j,k,i,l,m.h(0,"x")!=null?h.K(m.h(0,"x"),new A.d(n,"x"),1,A.h([0],q)):g))}return r},
fn(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this
t.j.a(a)
t.x.a(b)
t.aj.a(c)
for(s=i.w,r=0;r<s.length;++r){q=s[r]
if(q.y!==0&&!q.ax){if(r===0)i.k(new A.d(new A.d(B.m,r),"tt"),"Missing preceding matte source")
p=r-1
if(!(p>=0&&p<s.length))return A.a(s,p)
o=s[p]
if(o.y!==0)i.k(new A.d(new A.d(B.m,r),"tt"),"Chained matte")
q.ay=o
o.ch=!0
i.a9(4,new A.d(new A.d(B.m,r),"tt"))}}for(p=new A.bg(c,A.p(c).i("bg<1,2>")).gG(0);p.u();){n=p.d
m=n.a
l=n.b
k=l.b
o=b.h(0,l.a)
j=!0
if(o!=null)if(o.b!=null)if(!o.e)j=o!==m&&o.y!==0
if(j)i.k(k,"Set Matte requires a visible shape source without its own matte")
m.ay=o
i.a9(4,k)}for(p=J.V(a),r=0;r<s.length;++r){if(J.l(J.D(p.h(a,r),"td"),1)){if(!(r<s.length))return A.a(s,r)
j=!s[r].ch}else j=!1
if(j)i.k(new A.d(new A.d(B.m,r),"td"),"Unpaired matte source")}},
fo(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.x.a(a)
t.gq.a(b)
s=new A.ah(t.fU)
for(r=new A.bg(b,A.p(b).i("bg<1,2>")).gG(0);r.u();){q=r.d
p=q.b
o=a.h(0,p)
if(o==null)h.k(B.m,"Missing parent "+p)
q.a.db=o
o.CW=!0
p=s.h(0,o)
n=(p==null?0:p)+1
s.m(0,o,n)
if(n>=2)h.z=!0}for(r=h.w,p=r.length,m=t.C,l=0;l<r.length;r.length===p||(0,A.P)(r),++l){k=r[l]
j=A.kH(m)
for(i=k;i!=null;i=i.db)if(!j.l(0,i))h.k(B.m,"Cyclic parenting")}},
fC(){var s,r,q
for(s=this.w,r=s.length-1;r>=0;--r){if(!(r<s.length))return A.a(s,r)
q=s[r]
if(q.e){q.ay=q.at=q.as=q.z=q.f=q.b=null
if(!q.CW&&!q.ch)B.a.hP(s,r)}}for(r=0;r<s.length;++r)s[r].cx=r},
ak(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.w,r=s.length-1,q=null;r>=0;--r){if(!(r<s.length))return A.a(s,r)
p=s[r]
if(!p.ch){if(!p.e)o=(p.b!=null||p.f!=null)&&a>=p.c&&a<p.d
else o=!1
o=!o}else o=!0
if(o)continue
o=p.a.e.n(a)
if(0>=o.length)return A.a(o,0)
if(B.c.M(B.b.F(B.c.J(255*A.ba(o[0])/100),0,255)*p.aZ(a)/255)===0)continue
n=p.ay
m=p.ak(a)
if(m==null)continue
if(n!=null){o=p.y
l=o===2||o===4
if(!n.e)o=(n.b!=null||n.f!=null)&&a>=n.c&&a<n.d
else o=!1
if(o){o=n.a.e.n(a)
if(0>=o.length)return A.a(o,0)
k=B.c.M(B.b.F(B.c.J(255*A.ba(o[0])/100),0,255)*n.aZ(a)/255)>0}else k=!1
if(!k){if(!l)continue}else if(!l){j=n.ak(a)
if(j==null)continue
m=m.bJ(j)
if(m.a>=m.c||m.b>=m.d)continue}}q=A.cK(q,m)}if(q==null)return null
i=q.bJ(this.gdW())
return i.gL(0)?null:i},
dK(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h="p",g=a==null?A.S(t.N,t.z):i.ar(0,a,b)
i.R(g,b,B.aS)
for(s=["rx","ry","rz","or"],r=s.length,q=0;q<r;++q){p=s[q]
if(g.h(0,p)!=null)i.k(new A.d(b,p),"3D transform")}s=t.n
o=i.K(g.h(0,"sk"),new A.d(b,"sk"),1,A.h([0],s))
n=i.K(g.h(0,"sa"),new A.d(b,"sa"),1,A.h([0],s))
m=g.h(0,h)
if(m instanceof A.z&&J.l(m.h(0,"s"),!0)){l=i.ar(0,m,new A.d(b,h))
i.R(l,new A.d(b,h),B.aI)
k=i.K(l.h(0,"x"),new A.d(new A.d(b,h),"x"),1,A.h([0],s))
j=i.K(l.h(0,"y"),new A.d(new A.d(b,h),"y"),1,A.h([0],s))
m=null}else{k=null
j=null}return A.jR(i.aC(g.h(0,"a"),new A.d(b,"a"),2,A.h([0,0],s),!0),i.aC(m,new A.d(b,h),2,A.h([0,0],s),!0),i.h1(g.h(0,"s"),new A.d(b,"s"),2,A.h([100,100],s),100),i.K(g.h(0,"r"),new A.d(b,"r"),1,A.h([0],s)),i.K(g.h(0,"o"),new A.d(b,"o"),1,A.h([100],s)),k,j,o,n)},
f6(b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5="Expected object",a6="ty",a7="mn",a8="en",a9="ef",b0=t.j
b0.a(b3)
if(b1==null)return B.aw
if(!b0.b(b1))a4.k(b2,"Expected effects array")
for(s=J.bv(b3),r=t.n,q=t.P,p=null,o=null,n=0;m=J.V(b1),n<m.gp(b1);++n){l=new A.d(b2,n)
m=m.h(b1,n)
if(!q.b(m))a4.k(new A.d(b2,n),a5)
a4.R(m,l,B.aO)
k=J.l(m.h(0,a6),21)&&J.l(m.h(0,a7),"ADBE Fill")
j=J.l(m.h(0,a6),28)&&J.l(m.h(0,a7),"ADBE Set Matte3")
i=J.l(m.h(0,a6),5)&&J.l(m.h(0,a7),"ADBE Layer Control")
h=!k
if(h&&!j&&!i)a4.k(l,"Unsupported visual effect")
if(J.l(m.h(0,a8),0)||J.l(m.h(0,a8),!1))continue
if(m.h(0,a8)!=null&&!J.l(m.h(0,a8),1)&&!J.l(m.h(0,a8),!0))a4.k(new A.d(l,a8),"Invalid effect enabled flag")
if(!h||j){if(p!=null||o!=null)a4.k(l,"Multiple visual effects")
g=k?B.a_:B.a1
f=m.h(0,a9)
if(!b0.b(f)||J.ap(f)!==g.length)a4.k(new A.d(l,a9),"Invalid effect parameters")
e=new A.fX(a4,l,f,g)
d=new A.fY(a4,e,l)
if(k){for(m=[0,1,3,4,5],h=m.length,c=0;c<h;++c)d.$2(m[c],0)
p=new A.eG(e.$2$dimensions(2,3),e.$1(6))}else{for(m=[B.ar,B.as,B.at,B.au,B.av],h=m.length,c=0;c<h;++c){b=m[c]
d.$2(b.a,b.b)}a=e.$1(0)
m=a.n(0)
if(0>=m.length)return A.a(m,0)
a0=m[0]
a1=new A.d(new A.d(new A.d(l,a9),0),"v")
if(a.a==null||a0<=0||a0!==B.c.ej(a0))a4.k(a1,"Expected a static layer index")
o=new A.W(B.c.J(a0),a1)}continue}a2=m.h(0,a9)
if(!b0.b(a2)||J.ap(a2)!==1)a4.k(l,"Invalid layer control")
m=J.kq(a2)
if(!q.b(m))a4.k(new A.d(new A.d(l,a9),0),a5)
a4.R(m,new A.d(new A.d(l,a9),0),B.A)
if(!J.l(m.h(0,a6),10)||!J.l(m.h(0,a7),"ADBE Layer Control-0001"))a4.k(l,"Unsupported effect control")
a=a4.K(m.h(0,"v"),new A.d(new A.d(new A.d(l,a9),0),"v"),1,A.h([0],r))
a3=a.a
if(a3==null)a3=a.b.e
for(m=a3.length,c=0;c<m;++c){a0=a3[c]
if(a0===B.c.ej(a0))h=a0!==0&&!s.an(b3,new A.fW(a0))
else h=!0
if(h)a4.k(l,"Missing layer control target")}}return new A.W(p,o)},
fl(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a!=null)s=t.j.b(a)&&J.f2(a)
else s=!0
if(s)return null
if(!t.j.b(a)||J.ap(a)!==1)d.k(b,"Expected one Inner Shadow style")
r=new A.d(b,0)
q=d.ar(0,J.kq(a),r)
if(!J.l(q.h(0,"ty"),2))d.k(new A.d(r,"ty"),"Unsupported layer style")
d.R(q,r,B.aC)
p=new A.h2(d,q,r)
for(s=["s","ch","no"],o=s.length,n=0;n<o;++n){m=s[n]
if(!J.l(p.$2(m,0),0))d.k(new A.d(r,m),"Unsupported Inner Shadow parameter")}if(!J.l(p.$2("bm",1),1))d.k(new A.d(r,"bm"),"Inner Shadow requires Multiply")
l=d.K(q.h(0,"c"),new A.d(r,"c"),3,A.h([0,0,0],t.n))
if(l.a==null)d.k(new A.d(r,"c"),"Animated Inner Shadow")
k=l.n(0)
s=p.$2("o",100)
if(typeof s!=="number")return s.T()
j=B.b.F(B.c.M(s*255/100),0,255)
s=p.$2("a",0)
if(typeof s!=="number")return s.a_()
i=B.c.a_(s,360)*3.141592653589793/180
h=p.$2("d",0)
if(h<0)d.k(new A.d(r,"d"),"Negative Inner Shadow distance")
if(h===0||j===0)return null
s=Math.cos(i)
o=Math.sin(i)
g=k.length
if(0>=g)return A.a(k,0)
f=B.b.F(B.c.M(k[0]*255),0,255)
if(1>=g)return A.a(k,1)
e=B.b.F(B.c.M(k[1]*255),0,255)
if(2>=g)return A.a(k,2)
return A.l4(-s*h,o*h,(j<<24|f<<16|e<<8|B.b.F(B.c.M(k[2]*255),0,255))>>>0)},
dl(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=c.b=null
c.c=!1
s=this.h2(a,b,-1,A.h([],t.n),new A.h3(c),new A.h4(c,this,a))
r=A.h([],t.hg)
q=s.b
if(q!=null&&c.c){p=c.a
p.toString
o=q.a.length
n=A.b6(o,!1,!1,t.y)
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
B.a.l(r,new A.W(e,d))}}this.a9(s.gb9()/6|0,b)
p=c.b
return new A.an(s,p!==!1,r,!1)},
da(d8,d9,e0,e1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this,d3=null,d4="d",d5="Path direction",d6="ks",d7="r"
if(e1>64)d2.k(d9,"Shape group nesting exceeds 64")
if(!t.j.b(d8))d2.k(d9,"Expected shape list")
s=t.r
r=A.h([],s)
q=A.h([],t.V)
for(p=t.P,o=t.aT,n=t.eU,m=n.i("m.E"),l=t.n,k=t.t,j=t.S,i=t.D,h=t.fq,g=t.bs,f=t.fP,e=e1+1,d=d3,c=0;b=J.V(d8),c<b.gp(d8);++c){a=new A.d(d9,c)
d2.a9(1,a)
a0=b.h(d8,c)
if(!p.b(a0))d2.k(a,"Expected object")
a1=a0.h(0,"ty")
a2=a0.h(0,"bm")
if(a2==null)a3=0
else a3=A.n(a2)?a2:d3
if(a3==null||a3<0||a3>16)d2.k(new A.d(a,"bm"),"Blend mode "+A.A(a0.h(0,"bm")))
a4=J.l(a0.h(0,"hd"),!0)
switch(a1){case"tr":if(d!=null||c!==b.gp(d8)-1)d2.k(a,"Transform must be last and unique")
d=d2.dK(a0,a)
break
case"gr":d2.R(a0,a,B.aH)
a5=d2.da(a0.h(0,"it"),new A.d(a,"it"),e0,e)
if(!a4){B.a.l(r,a5)
B.a.l(q,a5)}break
case"sh":d2.R(a0,a,B.aJ)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
if(a0.h(0,d6)==null)d2.k(new A.d(a,d6),"Missing path data")
a6=e0.cL(a0.h(0,d6),new A.d(a,d6))
if(J.l(a0.h(0,d4),3)&&!a6.w)a6=new A.an(a6.e,a6.f,a6.r,!0)
if(!a4)B.a.l(r,new A.N(a6))
break
case"rc":case"el":d2.R(a0,a,B.aP)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
a7=d2.aC(a0.h(0,"p"),new A.d(a,"p"),2,A.h([0,0],l),!0)
a8=d2.aC(a0.h(0,"s"),new A.d(a,"s"),2,A.h([0,0],l),!0)
a9=d2.K(a0.h(0,d7),new A.d(a,d7),1,A.h([0],l))
d2.a9(8,a)
if(!a4)B.a.l(r,new A.N(new A.aL(J.l(a1,"el"),J.l(a0.h(0,d4),3),a7,a8,a9)))
break
case"sr":d2.R(a0,a,B.aN)
b0=a0.h(0,"sy")
if(b0==null)b0=1
b=J.aF(b0)
if(!b.H(b0,1)&&!b.H(b0,2))d2.k(new A.d(a,"sy"),"PolyStar type "+A.A(b0))
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
b1=d2.K(a0.h(0,"pt"),new A.d(a,"pt"),1,A.h([5],l))
a7=d2.aC(a0.h(0,"p"),new A.d(a,"p"),2,A.h([0,0],l),!0)
b2=d2.K(a0.h(0,d7),new A.d(a,d7),1,A.h([0],l))
b3=d2.K(a0.h(0,"or"),new A.d(a,"or"),1,A.h([0],l))
b4=d2.K(a0.h(0,"os"),new A.d(a,"os"),1,A.h([0],l))
if(b.H(b0,1))b5=a0.h(0,"ir")!=null?d2.K(a0.h(0,"ir"),new A.d(a,"ir"),1,A.h([0],l)):$.cf()
else b5=d3
if(b.H(b0,1))b6=a0.h(0,"is")!=null?d2.K(a0.h(0,"is"),new A.d(a,"is"),1,A.h([0],l)):$.cf()
else b6=d3
d2.a9(12,a)
if(!a4)B.a.l(r,new A.N(new A.b0(b.H(b0,1),J.l(a0.h(0,d4),3),b1,a7,b2,b3,b4,b5,b6)))
break
case"tm":d2.R(a0,a,B.aR)
b7=a0.h(0,"m")
if(b7==null)b7=1
b=J.aF(b7)
if(!b.H(b7,1)&&!b.H(b7,2))d2.k(new A.d(a,"m"),"Trim mode")
a2=A.h([],s)
b8=new A.bK(a2,d2.K(a0.h(0,"s"),new A.d(a,"s"),1,A.h([0],l)),d2.K(a0.h(0,"e"),new A.d(a,"e"),1,A.h([100],l)),d2.K(a0.h(0,"o"),new A.d(a,"o"),1,A.h([0],l)),b.H(b7,2),A.S(j,i))
if(!a4){b9=A.h([],h)
new A.h1(d2,a,b9).$1(r)
B.a.am(a2,new A.a0(b9,g.a(new A.h_()),f))
for(c0=0;c0<b9.length;++c0)b9[c0].a=new A.aO(b8,c0)}d2.a9(1,a)
break
case"fl":case"st":case"gf":case"gs":d2.R(a0,a,B.aA)
b=J.aF(a1)
c1=b.H(a1,"st")||b.H(a1,"gs")
if(c1)d2.y=!0
c2=c1?d2.f3(a0.h(0,d4),new A.d(a,d4)):d3
c3=a0.h(0,d7)
if(c3==null)c3=1
a2=J.aF(c3)
if(!a2.H(c3,1)&&!a2.H(c3,2))d2.k(new A.d(a,d7),"Fill rule")
c4=a0.h(0,"lc")
if(c4==null)c5=1
else c5=A.n(c4)?c4:d3
c4=a0.h(0,"lj")
if(c4==null)c6=1
else c6=A.n(c4)?c4:d3
if(c5==null||c5<1||c5>3||c6==null||c6<1||c6>3)d2.k(a,"Stroke cap/join")
c7=d2.h0(a0.h(0,"c"),new A.d(a,"c"),3,A.h([0,0,0],l),!1)
c7.f=!0
c8=d2.K(a0.h(0,"o"),new A.d(a,"o"),1,A.h([100],l))
c9=!c1&&a0.h(0,"w")==null?$.f_():d2.K(a0.h(0,"w"),new A.d(a,"w"),1,A.h([1],l))
if(!a4){d2.a9(r.length+2,a)
c4=A.bA(r,k)
a2=a2.H(c3,2)
d0=a0.h(0,"ml")
if(d0==null)d0=4
d0=d2.X(d0,new A.d(a,"ml"))
B.a.l(q,new A.aD(c4,c7,c8,c9,c1,a2,c5,c6,d0,b.H(a1,"gf")||b.H(a1,"gs")?d2.fi(a0,a):d3,c2))}else d2.a9(2,a)
break
case"mm":d2.R(a0,a,B.aK)
b=a0.h(0,"mm")
if(b==null)b7=1
else b7=A.n(b)?b:d3
if(b7==null||b7<1||b7>5)d2.k(new A.d(a,"mm"),"Shape op mm mode "+A.A(a0.h(0,"mm")))
if(!a4&&r.length!==0){d2.a9(r.length+1,a)
d1=A.bA(new A.dl(r,o.a(new A.h0()),n),m)
B.a.j(r)
b=d1.length
if(b===1){if(b7!==3)B.a.l(r,B.a.gab(d1))}else if(b>1)B.a.l(r,new A.N(new A.aw(d1,b7)))}else{if(a4)B.a.j(r)
d2.a9(1,a)}break
default:d2.k(new A.d(a,"ty"),"Shape op "+A.A(a1))}}if(d==null){s=$.f0()
s=A.jR(s,s,$.eZ(),$.cf(),$.eY(),d3,d3,d3,d3)}else s=d
a5=A.jO(r,q,s)
if(e1===0)A.nu(a5)
return a5},
fj(a,b,c){return this.da(a,b,c,0)},
f3(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(a==null)return null
if(!t.j.b(a))j.k(b,"Expected dash array")
s=A.h([],t.gC)
for(r=t.n,q=t.P,p=null,o=0;n=J.V(a),o<n.gp(a);++o){m=new A.d(b,o)
n=n.h(a,o)
if(!q.b(n))j.k(new A.d(b,o),"Expected object")
j.R(n,m,B.aQ)
l=j.K(n.h(0,"v"),new A.d(m,"v"),1,A.h([0],r))
k=n.h(0,"n")
n=J.aF(k)
if(n.H(k,"o")){if(p!=null)j.k(m,"Duplicate dash offset")
p=l}else if(n.H(k,(s.length&1)===0?"d":"g"))B.a.l(s,l)
else j.k(new A.d(m,"n"),"Expected alternating dash/gap")}r=s.length
if(r===0)return null
if((r&1)===1)B.a.l(s,B.a.gai(s))
return A.l1(s,p==null?$.cf():p)},
fi(a,b){var s,r,q,p,o,n,m,l,k=this
t.P.a(a)
s=k.ar(0,a.h(0,"g"),new A.d(b,"g"))
k.R(s,new A.d(b,"g"),B.aT)
r=s.h(0,"p")
r=A.n(r)?r:null
if(r==null||r<=0)k.k(new A.d(new A.d(b,"g"),"p"),"Invalid gradient stop count")
q=t.n
p=k.h_(s.h(0,"k"),new A.d(new A.d(b,"g"),"k"),-1,A.h([],q),new A.fZ(k,r))
if(!J.l(a.h(0,"t"),1)&&!J.l(a.h(0,"t"),2))k.k(new A.d(b,"t"),"Gradient type")
o=k.aC(a.h(0,"s"),new A.d(b,"s"),2,A.h([0,0],q),!0)
n=k.aC(a.h(0,"e"),new A.d(b,"e"),2,A.h([0,0],q),!0)
m=J.l(a.h(0,"t"),2)
l=a.h(0,"h")==null?null:k.K(a.h(0,"h"),new A.d(b,"h"),1,A.h([0],q))
return A.l3(r,p,o,n,m,l,a.h(0,"a")==null?null:k.K(a.h(0,"a"),new A.d(b,"a"),1,A.h([0],q)))},
aS(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k=this
t.dg.a(d)
t.c.a(f)
t.gb.a(e)
if(a==null)return h?A.nn(d):A.kZ(d)
s=k.ar(0,a,b)
k.R(s,b,B.B)
if(s.h(0,"a")!=null&&!J.l(s.h(0,"a"),0)&&!J.l(s.h(0,"a"),1))k.k(new A.d(b,"a"),"Invalid animated flag")
if(s.h(0,"x")!=null&&!J.l(s.h(0,"x"),""))k.k(new A.d(b,"x"),"Expressions")
r=new A.d(b,"k")
q=s.h(0,"k")
if(!J.l(s.h(0,"a"),1)){if(t.j.b(q)){p=J.V(q)
p=p.gaJ(q)&&p.ga4(q) instanceof A.z&&J.D(p.ga4(q),"t")!=null}else p=!1
p=!p}else p=!1
if(p){o=k.bk(q,r,c,i,f,null,0,0)
if(h&&f==null){p=o.length
if(p===1){if(0>=p)return A.a(o,0)
n=o[0]
if(n===0)return $.cf()
if(n===1)return $.f_()
if(n===100)return $.eY()}else if(p===2){if(0>=p)return A.a(o,0)
m=o[0]
if(1>=p)return A.a(o,1)
l=o[1]
if(m===0&&l===0)return $.f0()
if(m===100&&l===100)return $.eZ()}}return new A.T(o,null,!1,$.ce(),!1)}if(!t.j.b(q)||J.f2(q))k.k(r,"Expected keyframes")
return k.eU(q,r,c,i,g,f,e)},
K(a,b,c,d){return this.aS(a,b,c,d,null,null,!1,!0,0)},
aC(a,b,c,d,e){return this.aS(a,b,c,d,null,null,e,!0,0)},
h0(a,b,c,d,e){return this.aS(a,b,c,d,null,null,!1,e,0)},
h_(a,b,c,d,e){return this.aS(a,b,c,d,null,e,!1,!0,0)},
h2(a,b,c,d,e,f){return this.aS(a,b,c,d,e,f,!1,!0,0)},
h1(a,b,c,d,e){return this.aS(a,b,c,d,null,null,!1,!0,e)},
cc(a,b,c,d){var s
A.i(c)
if(b==null)return new Float32Array(c)
if(c!==d){s=a.a
s.toString
this.k(s,"Morph topology/component count changes")}return b},
bk(a,b,c,d,e,f,g,h){var s,r,q,p,o,n=this
t.c.a(e)
if(e!=null)return e.$5(a,b,f,g,h)
if(f==null)s=new Float32Array(c)
else s=f
if(t.j.b(a)){r=J.V(a)
if(r.gp(a)<c)n.k(b,"Expected "+c+" components")
for(q=0;q<c;++q){p=g+q
o=n.bH(r.h(a,q),b,q)
s.$flags&2&&A.c(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(c===2&&r.gp(a)>2&&n.X(r.h(a,2),b)!==d)n.k(b,"Non-planar component")}else{if(c!==1)n.k(b,"Expected "+c+" components")
r=n.bH(a,b,0)
s.$flags&2&&A.c(s)
if(!(g>=0&&g<s.length))return A.a(s,g)
s[g]=r}return s},
eU(f2,f3,f4,f5,f6,f7,f8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7=this,e8=null,e9="Expected object",f0={},f1=t.j
f1.a(f2)
t.c.a(f7)
t.gb.a(f8)
s=J.bv(f2)
r=s.gai(f2)
q=t.P
if(q.b(r)&&r.h(0,"e")!=null&&!J.l(r.h(0,"h"),1))e7.k(new A.d(new A.d(f3,s.gp(f2)-1),"e"),"Missing terminal keyframe")
p=s.gp(f2)
o=new Float64Array(p)
n=p*3
m=new Int32Array(n)
for(l=s.gG(f2),k=0,j=0;l.u();){i=l.gC()
if(!q.b(i))continue
if(i.h(0,"e")!=null)++k
if(i.h(0,"i")!=null&&i.h(0,"o")!=null&&!J.l(i.h(0,"h"),1))++j}l=j*(f6?8:4)
h=new Float64Array(l)
f0.a=null
g=A.dt()
f=A.dt()
e=A.dt()
d=A.dt()
for(c=2*p,b=p-1,a=p+k,a0=e7.a.a,a1=f4===2,a2=p,a3=!1,a4=0,a5=0,a6=0;a6<s.gp(f2);++a6){a7=new A.d(f3,a6)
a8=s.h(f2,a6)
if(!q.b(a8))e7.k(a7,e9)
e7.R(a8,a7,B.aD)
a9=a8.h(0,"to")
b0=a8.h(0,"ti")
b1=a9==null
b2=!b1
if(b2)a3=e7.dR(a9,"to",f4,a7,f0.a,a6*4,new A.fU(f0,p))?!0:a3
b3=b0==null
if(!b3)a3=e7.dR(b0,"ti",f4,a7,f0.a,a6*4+2,new A.fV(f0,p))?!0:a3
if(b1!==b3)e7.k(a7,"Incomplete spatial tangents")
b4=e7.cE(a8.h(0,"t"),a7,"t")
b1=a6===0
if(!b1){b3=a6-1
if(!(b3>=0&&b3<p))return A.a(o,b3)
b3=b4<=o[b3]}else b3=!1
if(b3)e7.k(a7,"Keyframe times must increase")
if(!(a6<p))return A.a(o,a6)
o[a6]=b4
b5=a8.h(0,"s")
b6=a8.h(0,"e")
if(b1){if(b5==null)e7.k(a7,"Missing initial keyframe value")
b7=e7.bk(b5,new A.d(a7,"s"),f4,f5,f7,e8,0,0)
if(f.b!==f)A.C(A.fb(""))
f.b=b7
if(e.b!==e)A.C(A.fb(""))
b1=e.b=b7.length
if(a0)b3=b1>=32
else b3=!1
if(b3)b1=(b1+3&4294967292)>>>0
if(d.b!==d)A.C(A.fb(""))
d.b=b1
b1=new Float32Array(a*b1)
if(g.b!==g)A.C(A.fb(""))
g.b=b1
b3=e.b
if(b3===e)A.C(A.a6(""))
B.d.A(b1,0,b3,b7)}else{b1=d.b
if(b1===d)A.C(A.a6(""))
if(typeof b1!=="number")return A.o(b1)
b8=a6*b1
if(b5==null){b1=g.b
if(b1===g)A.C(A.a6(""))
b3=e.b
if(b3===e)A.C(A.a6(""))
if(typeof b3!=="number")return A.o(b3)
J.mt(b1,b8,b8+b3,b1,a5)}else{b1=g.b
if(b1===g)A.C(A.a6(""))
b3=e.b
if(b3===e)A.C(A.a6(""))
e7.bk(b5,new A.d(a7,"s"),f4,f5,f7,b1,b8,b3)}}b9=J.l(a8.h(0,"h"),1)
c0=(b9?1:0)|8
if(b2)c0|=4
b1=d.b
if(b1===d)A.C(A.a6(""))
if(typeof b1!=="number")return A.o(b1)
a5=a6*b1
if(b6!=null){c1=a2+1
b8=a2*b1
b1=g.b
if(b1===g)A.C(A.a6(""))
b2=e.b
if(b2===e)A.C(A.a6(""))
e7.bk(b6,new A.d(a7,"e"),f4,f5,f7,b1,b8,b2)
B.e.m(m,p+a6,b8)
c0=(c0|2)>>>0
a5=b8
a2=c1}else{b2=Math.min(a6+1,b)
B.e.m(m,p+a6,b2*b1)}b1=c+a6
if(!(b1>=0&&b1<n))return A.a(m,b1)
m[b1]=a4
if(!b9&&a8.h(0,"o")!=null&&a8.h(0,"i")!=null){b1=a8.h(0,"o")
if(!q.b(b1))e7.k(new A.d(a7,"o"),e9)
a8=a8.h(0,"i")
if(!q.b(a8))e7.k(new A.d(a7,"i"),e9)
c2=b1.h(0,"x")
c3=b1.h(0,"y")
c4=a8.h(0,"x")
c5=a8.h(0,"y")
c6=e7.bl(c2,a7)
c7=e7.bl(c3,a7)
c8=e7.bl(c4,a7)
c9=e7.bl(c5,a7)
d0=Math.max(Math.max(c6,c7),Math.max(c8,c9))
a8=!1
if(d0!==1){b1=e.b
if(b1===e)A.C(A.a6(""))
if(d0!==b1)a8=!(a1&&d0===3)}if(a8)e7.k(a7,"Easing component count")
a8=!0
if(c6===1||c6===d0)if(c7===1||c7===d0)if(c8===1||c8===d0)a8=!(c9===1||c9===d0)
if(a8)e7.k(a7,"Easing component mismatch")
if(f6){a8=e.b
if(a8===e)A.C(A.a6(""))}else{a8=e.b
if(a8===e)A.C(A.a6(""))
a8=Math.min(A.lK(a8),1)}d1=Math.min(A.lK(a8),d0)
c0=(c0|d1<<4)>>>0
for(a8=f1.b(c5),b1=f1.b(c4),b2=f1.b(c3),b3=f1.b(c2),d2=a4,d3=0;d3<d1;++d3){if(b3){d4=J.V(c2)
d4=d4.h(c2,d4.gp(c2)===1?0:d3)}else d4=c2
d5=B.c.F(A.dU(d4),0,1)
if(b2){d4=J.V(c3)
d4=d4.h(c3,d4.gp(c3)===1?0:d3)}else d4=c3
A.dU(d4)
if(b1){d6=J.V(c4)
d6=d6.h(c4,d6.gp(c4)===1?0:d3)}else d6=c4
d7=B.c.F(A.dU(d6),0,1)
if(a8){d6=J.V(c5)
d6=d6.h(c5,d6.gp(c5)===1?0:d3)}else d6=c5
A.dU(d6)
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
m[a6]=c0}if(p===1)return new A.T(f.aP(),e8,!1,$.ce(),!1)
if(!a3){f0.a=null
e1=f8==null?e8:f8.$0()
if(e1==null)e1=!0
for(e2=!1,a6=0;a6<p;++a6){if(!(a6<n))return A.a(m,a6)
m[a6]=(m[a6]&4294967291)>>>0
if(a6<b&&(m[a6]&1)===0){e3=!1
if(e1){f1=d.b
if(f1===d)A.C(A.a6(""))
if(typeof f1!=="number")return A.o(f1)
e4=a6*f1
f1=p+a6
if(!(f1<n))return A.a(m,f1)
e5=m[f1]
e6=0
for(;;){f1=e.b
if(f1===e)A.C(A.a6(""))
if(typeof f1!=="number")return A.o(f1)
if(!(e6<f1)){e3=!0
break}f1=g.b
if(f1===g)A.C(A.a6(""))
f1=J.D(f1,e4+e6)
s=g.b
if(s===g)A.C(A.a6(""))
if(f1!==J.D(s,e5+e6))break;++e6}}if(e3)m[a6]=(m[a6]|1)>>>0
else e2=!0}}if(!e2){for(a6=0;a6<p;++a6){if(!(a6<n))return A.a(m,a6)
m[a6]=m[a6]&15
f1=c+a6
if(!(f1>=0&&f1<n))return A.a(m,f1)
m[f1]=0}a4=0}}f1=e.aP()
s=d.aP()
q=g.aP()
if(a4===l)n=h
else{n=new Float64Array(a4)
B.f.A(n,0,a4,h)}l=f0.a
c=A.mU(q)&&A.mT(n)
b=l==null||f1<2?e8:A.b6(p,e8,!1,t.cn)
return new A.T(e8,new A.fa(o,f1,s,m,q,n,l,b,c,e8),a0,new Float32Array(f1),!1)},
dR(a,b,c,d,e,f,g){var s,r,q,p,o,n=this
t.bM.a(g)
if(!t.j.b(a)||J.ap(a)<2)n.k(new A.d(d,b),"Invalid spatial tangent")
if(c!==2&&J.mj(a,new A.h8()))n.k(new A.d(d,b),"Spatial tangent on non-position")
s=J.V(a)
r=n.bG(s.h(a,0),d)
q=n.bG(s.h(a,1),d)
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
bl(a,b){var s,r
if(!t.j.b(a)){this.X(a,b)
return 1}for(s=J.bv(a),r=s.gG(a);r.u();)this.X(r.gC(),b)
return s.gp(a)}}
A.h9.prototype={
$1(a){var s,r,q
t.C.a(a)
s=a.k1
if(s===$){if(a.Q===0){r=a.f
r=r==null?null:r.gec()
q=r===!0}else q=!0
a.k1!==$&&A.Q()
s=a.k1=q}return s},
$S:12}
A.ha.prototype={
$1(a){var s=this
return t.C.a(a).b6(s.a,s.b,s.d,s.c)},
$S:12}
A.fX.prototype={
$2$dimensions(a,b){var s,r,q=this,p=new A.d(new A.d(q.b,"ef"),a),o=q.a,n=o.ar(0,J.D(q.c,a),p)
o.R(n,p,B.A)
s=n.h(0,"ty")
r=q.d
if(!(a>=0&&a<r.length))return A.a(r,a)
if(!J.l(s,r[a])||n.h(0,"v")==null)o.k(p,"Invalid effect parameter")
return o.K(n.h(0,"v"),new A.d(p,"v"),b,A.h([],t.n))},
$1(a){return this.$2$dimensions(a,1)},
$S:21}
A.fY.prototype={
$2(a,b){var s,r=this.b.$1(a)
if(r.a!=null){s=r.n(0)
if(0>=s.length)return A.a(s,0)
s=s[0]!==b}else s=!0
if(s)this.a.k(new A.d(new A.d(new A.d(this.c,"ef"),a),"v"),"Unsupported effect parameter value")},
$S:11}
A.fW.prototype={
$1(a){return J.l(J.D(a,"ind"),this.a)},
$S:13}
A.h2.prototype={
$2(a,b){var s=this.a,r=this.c,q=s.K(this.b.h(0,a),new A.d(r,a),1,A.h([b],t.n))
if(q.a==null)s.k(new A.d(r,a),"Animated Inner Shadow")
s=q.n(0)
if(0>=s.length)return A.a(s,0)
return s[0]},
$S:32}
A.h4.prototype={
$5(b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8="Invalid path topology",a9=t.j
if(a9.b(b0)){s=J.V(b0)
s=s.gp(b0)===1&&s.ga4(b0) instanceof A.z}else s=!1
if(s)b0=J.mr(b0)
s=this.b
r=s.ar(0,b0,b1)
s.R(r,b1,B.aB)
q=r.h(0,"c")
if(!A.aR(q))s.k(new A.d(b1,"c"),"Expected closed flag")
p=this.a
o=p.b
if(o==null){p.b=q
o=q}p.c=B.x.cM(p.c,q!==o)
o=b1.a
n=o==null?null:o.b
if(A.n(n)){m=p.a
if(m==null){o=J.ap(a9.a(J.D(this.c,"k")))
m=p.a=new Uint8Array(o*2)}p=b1.b==="e"?1:0
p=n*2+p
o=q?1:2
m.$flags&2&&A.c(m)
if(!(p>=0&&p<m.length))return A.a(m,p)
m[p]=o}l=r.h(0,"v")
k=r.h(0,"i")
j=r.h(0,"o")
if(l instanceof A.cn&&k instanceof A.cn&&j instanceof A.cn){i=l.b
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
if(a9.b(l))if(a9.b(k))if(a9.b(j)){a9=J.V(l)
a9=a9.gp(l)!==J.ap(k)||a9.gp(l)!==J.ap(j)}else a9=p
else a9=p
else a9=p
if(a9)s.k(b1,a8)
a9=J.V(l)
h=s.cc(b1,b2,a9.gp(l)*6,b4)
a7=new A.h5(s,b1,h)
for(d=0;d<a9.gp(l);++d){b=b3+d*6
a7.$2(a9.h(l,d),b)
a7.$2(J.D(k,d),b+2)
a7.$2(J.D(j,d),b+4)}return h},
$S:14}
A.h5.prototype={
$2(a,b){var s,r,q,p,o,n,m=this
if(!t.j.b(a)||J.ap(a)!==2)m.a.k(m.b,"Expected 2D path point")
s=m.c
r=m.a
q=J.V(a)
p=m.b
o=r.bG(q.h(a,0),p)
s.$flags&2&&A.c(s)
n=s.length
if(!(b>=0&&b<n))return A.a(s,b)
s[b]=o
o=b+1
p=r.bG(q.h(a,1),p)
if(!(o<n))return A.a(s,o)
s[o]=p},
$S:34}
A.h3.prototype={
$0(){return!this.a.c},
$S:35}
A.h1.prototype={
$1(a){var s,r,q,p,o,n,m=this
t.k.a(a)
for(s=a.length,r=m.a,q=m.b,p=m.c,o=0;o<a.length;a.length===s||(0,A.P)(a),++o){n=a[o]
r.a9(1,q)
if(n instanceof A.N)B.a.l(p,n)
if(n instanceof A.Z)m.$1(n.a)}},
$S:15}
A.h_.prototype={
$1(a){return t.bD.a(a).a},
$S:37}
A.h0.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.Z)||a.ged()},
$S:1}
A.h7.prototype={
$1(a){var s,r,q,p,o
t.k.a(a)
for(s=this.a,r=0;r<a.length;++r){q=a[r]
if(q instanceof A.N){p=q.a
while(p instanceof A.N)p=p.a
B.a.m(a,r,p)
q=p}o=s.b
if(o===s)A.C(A.a6(""))
o.$1(q)}},
$S:15}
A.h6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this
t.t.a(a)
if(!i.a.l(0,a))return
A:{s=a instanceof A.Z
r=s?a:null
if(s){s=i.b
s.$1(r.a)
for(q=r.b,p=q.length,o=i.c,n=0;n<q.length;q.length===p||(0,A.P)(q),++n){m=q[n]
if(m instanceof A.aD)s.$1(m.a)
else if(m instanceof A.Z){l=o.b
if(l===o)A.C(A.a6(""))
l.$1(m)}}break A}s=a instanceof A.aw
k=s?a:null
if(s){i.b.$1(k.a)
break A}s=a instanceof A.aO
j=s?a:null
if(s)i.b.$1(j.a.a)}},
$S:39}
A.fZ.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=this
if(t.j.b(a)){s=J.V(a)
r=k.b*4
s=s.gp(a)<r||(s.gp(a)-r&1)===1}else s=!0
if(s)k.a.k(b,"Invalid gradient stops")
s=k.a
r=J.V(a)
q=s.cc(b,c,r.gp(a),e)
for(p=k.b,o=0;o<r.gp(a);++o){n=s.bH(r.h(a,o),b,o)
if(o<p*4&&B.b.a_(o,4)!==0){m=A.b1(n)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}l=d+o
q.$flags&2&&A.c(q)
if(!(l>=0&&l<q.length))return A.a(q,l)
q[l]=n}return q},
$S:14}
A.fU.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:16}
A.fV.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:16}
A.h8.prototype={
$1(a){return!J.l(a,0)},
$S:13}
A.ir.prototype={
$1(a){var s=this,r=(s.a+a-s.b)/s.c
return r>=s.d&&r<s.e},
$S:41}
A.ia.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:17}
A.ip.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:17}
A.iq.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=B.c.M(m.a+a*m.b-m.c),k=Math.max(m.d,l-1),j=Math.min(m.e-1,l+1)
for(s=m.f,r=m.r,q=r.$flags|0,p=k;p<=j;++p){o=s.$1(p-1)
if(typeof o!=="number")return o.aa()
n=s.$1(p)
if(typeof n!=="number")return n.aa()
if(o<a!==n<a){q&2&&A.c(r)
if(!(p>=0&&p<r.length))return A.a(r,p)
r[p]=1}}},
$S:43}
A.he.prototype={
ci(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h
t.ew.a(d)
t.be.a(e)
s=t.P
if(s.b(a)){r=a.h(0,"x")
if(typeof r=="string"&&r.length!==0){if(f){q=$.kl()
q=q.b.test(r)}else q=!1
if(q)return
for(q=d.length,p=c,o=0;o<q;++o){n=d[o]
p=A.n(n)?new A.d(p,n):new A.d(p,A.E(n))}if(this.fO(a,r,b,p,e==null?new A.bH(t.ao):e))return}for(q=a.gah(),q=q.gG(q),m=t.j,l=t.h;q.u();){k=q.gC()
if(k==="k")continue
j=a.h(0,k)
if(!s.b(j))i=!m.b(j)||l.b(j)
else i=!1
if(i)continue
B.a.l(d,k)
this.ci(j,b,c,d,e,k==="ks"&&J.l(a.h(0,"ty"),"sh"))
if(0>=d.length)return A.a(d,-1)
d.pop()}}else{q=t.j
if(q.b(a)&&!t.h.b(a))for(m=J.V(a),l=t.h,h=0;h<m.gp(a);++h){j=m.h(a,h)
if(!s.b(j))k=!q.b(j)||l.b(j)
else k=!1
if(k)continue
B.a.l(d,h)
this.dO(j,b,c,d,e)
if(0>=d.length)return A.a(d,-1)
d.pop()}}},
h5(a,b,c,d){return this.ci(a,b,c,d,null,!1)},
dO(a,b,c,d,e){return this.ci(a,b,c,d,e,!1)},
fO(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
t.P.a(a0)
t.bC.a(a4)
if(!a4.l(0,a0))b.a.k(a3,"Cyclic expression reference")
try{i=$.md()
if(i.b.test(a1)){a0.D(0,"x")
return!0}s=new A.d(a3,"x")
r=$.mb().e8(a1)
if(r==null)b.a.k(s,"Unsupported expression syntax")
q=a2
p=null
i=$.km()
h=r.b
if(1>=h.length)return A.a(h,1)
h=h[1]
h.toString
h=i.dS(0,h)
h=new A.cu(h.a,h.b,h.c)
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
d=$.mc()
c=A.E(n)
m=d.b.test(c)?B.v.e2('"'+A.A(n)+'"',a):n
p=b.ce(q,"nm",A.E(m))
if(p==null)f.k(s,"Missing/ambiguous content reference")
q=i.a(i.b(p.h(0,"it"))?p.h(0,"it"):B.y)}l=null
i=r.b
if(2>=i.length)return A.a(i,2)
switch(i[2]){case"transform.scale":i=b.ce(q,"ty","tr")
l=i==null?a:i.h(0,"s")
break
case"transform.rotation":i=b.ce(q,"ty","tr")
l=i==null?a:i.h(0,"r")
break
default:i=p
l=i==null?a:J.D(i,"o")
break}k=l
j=f.ar(0,k,s)
if(j===a0){a0.D(0,"x")
return!0}b.dO(j,a2,s,A.h([],t.f),a4)
a0.j(0)
a0.am(0,j)
return!1}finally{a4.D(0,a0)}},
ce(a,b,c){var s,r,q,p
for(s=J.bQ(a),r=t.P,q=null;s.u();){p=s.gC()
if(!r.b(p)||!J.l(p.h(0,b),c))continue
if(q!=null)return null
q=p}return q}}
A.hW.prototype={
cL(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.ar(0,a,b),i=l.c,h=i.h(0,j)
if(h!=null)return h
n=J.D(j,"x")
s=typeof n=="string"?$.kl().e8(n):null
if(s==null){k=k.dl(j,b)
i.m(0,j,k)
return k}r=new A.d(b,"x")
k.R(j,b,B.B)
if(J.D(j,"a")!=null&&!J.l(J.D(j,"a"),0)&&!J.l(J.D(j,"a"),1))k.k(new A.d(b,"a"),"Invalid animated flag")
m=l.d
if(!m.l(0,j))k.k(r,"Cyclic path reference")
try{q=null
p=null
o=l.fZ(s,r)
q=o.a
p=o.b
k=l.cL(q,p)
i.m(0,j,k)
return k}finally{m.D(0,j)}},
fZ(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=a.b
if(1>=i.length)return A.a(i,1)
s=i[1]
s.toString
r=j.dh(j.b,s,B.m,b,"layer")
q=r.a
if(!J.l(q.h(0,"ty"),4))j.a.k(b,"Path reference needs a shape layer")
p=q.h(0,"shapes")
o=new A.d(r.b,"shapes")
s=$.km()
if(2>=i.length)return A.a(i,2)
i=i[2]
i.toString
i=s.dS(0,i)
i=new A.cu(i.a,i.b,i.c)
s=t.d
while(i.u()){n=i.d
m=(n==null?s.a(n):n).b
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
l=j.dh(p,m,o,b,"content")
q=l.a
o=l.b
p=J.l(q.h(0,"ty"),"gr")?q.h(0,"it"):null
if(p!=null)o=new A.d(o,"it")}k=q.h(0,"ks")
if(!J.l(q.h(0,"ty"),"sh")||!t.P.b(k))j.a.k(b,"Path reference needs a B\xe9zier path")
return new A.W(k,new A.d(o,"ks"))},
dh(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(t.j.b(a)){for(s=J.V(a),r=t.P,q=this.a,p="Ambiguous "+e+" reference: "+b,o=null,n=0,m=0;m<s.gp(a);++m){l=s.h(a,m)
if(r.b(l)&&J.l(l.h(0,"nm"),b)){if(o!=null)q.k(d,p)
n=m
o=l}}if(o!=null)return new A.W(o,new A.d(c,n))}this.a.k(d,"Missing "+e+" reference: "+b)}}
A.eH.prototype={
a2(a,b,c){var s
A.p2(c,t.K,"T","_copy")
s=c.a(this.b.hI(c.a(a),c.i("0()").a(b)))
return s},
E(a){var s=t.A
s.a(a)
if(a.a!=null)return a
return this.a2(a,new A.hs(a),s)},
el(a){return this.a2(a,new A.ht(this,a),t.d1)},
cR(a){var s=this,r=t.t
r.a(a)
if(a instanceof A.Z)return s.bN(a)
if(a instanceof A.N)return s.a2(a,new A.hm(s,a),r)
if(a instanceof A.aO)return s.a2(a,new A.hn(s,a),r)
if(a instanceof A.aw)return s.a2(a,new A.ho(s,a),r)
if(a instanceof A.an)return s.a2(a,new A.hp(s,a),r)
if(a instanceof A.aL)return s.a2(a,new A.hq(s,a),r)
if(a instanceof A.b0)return s.a2(a,new A.hr(s,a),r)
throw A.f(A.aY("Unknown compiled geometry"))},
hi(a){var s=t.h1
s.a(a)
if(a instanceof A.Z)return this.bN(a)
if(a instanceof A.aD)return this.a2(a,new A.hg(this,a),s)
throw A.f(A.aY("Unknown compiled paint"))},
bN(a){return this.a2(a,new A.hi(this,a),t.eV)},
eq(a){return this.a2(a,new A.hh(this,a),t.cK)},
hY(a,b){return this.a2(b,new A.hu(this,b),t.e_)},
hd(a){return this.a2(a,new A.hf(this,a),t.bo)},
hF(a){var s=t.J
s.a(a)
return this.a2(a,new A.hk(this,a),s)},
cC(a){var s=t.C
s.a(a)
return this.a2(a,new A.hj(this,a),s)},
cN(a){return this.a2(a,new A.hl(this,a),t.I)}}
A.hs.prototype={
$0(){var s=this.a,r=s.d.length
if(r===0)r=$.ce()
else r=new Float32Array(r)
return new A.T(s.a,s.b,s.c,r,s.f)},
$S:49}
A.ht.prototype={
$0(){var s,r,q=null,p=this.a,o=this.b,n=p.E(o.a),m=p.E(o.b),l=p.E(o.c),k=p.E(o.d),j=p.E(o.e),i=o.f
i=i==null?q:p.E(i)
s=o.r
s=s==null?q:p.E(s)
r=o.w
r=r==null?q:p.E(r)
o=o.x
return A.jR(n,m,l,k,j,i,s,r,o==null?q:p.E(o))},
$S:50}
A.hm.prototype={
$0(){return new A.N(this.a.cR(this.b.a))},
$S:51}
A.hn.prototype={
$0(){var s=this.b
return new A.aO(this.a.hY(0,s.a),s.b)},
$S:52}
A.ho.prototype={
$0(){var s=this.b,r=s.a,q=A.a4(r),p=q.i("a0<1,x>")
r=A.bA(new A.a0(r,q.i("x(1)").a(this.a.gbc()),p),p.i("ad.E"))
r.$flags=1
return A.ny(r,s.b)},
$S:53}
A.hp.prototype={
$0(){var s=this.b
return new A.an(this.a.E(s.e),s.f,s.r,s.w)},
$S:54}
A.hq.prototype={
$0(){var s=this.b,r=this.a
return new A.aL(s.e,s.f,r.E(s.r),r.E(s.w),r.E(s.x))},
$S:55}
A.hr.prototype={
$0(){var s,r=this.b,q=this.a,p=q.E(r.r),o=q.E(r.w),n=q.E(r.x),m=q.E(r.y),l=q.E(r.z),k=r.Q
k=k==null?null:q.E(k)
s=r.as
q=s==null?null:q.E(s)
return new A.b0(r.e,r.f,p,o,n,m,l,k,q)},
$S:56}
A.hg.prototype={
$0(){var s,r,q,p=this.b,o=p.a,n=this.a,m=A.a4(o),l=m.i("a0<1,x>")
o=A.bA(new A.a0(o,m.i("x(1)").a(n.gbc()),l),l.i("ad.E"))
o.$flags=1
m=n.E(p.b)
l=n.E(p.c)
s=n.E(p.d)
r=p.y
r=r==null?null:n.eq(r)
q=p.z
n=q==null?null:n.hd(q)
return A.nI(o,m,l,s,p.e,p.f,p.r,p.w,p.x,n,r)},
$S:57}
A.hi.prototype={
$0(){var s,r=this.b,q=r.a,p=this.a,o=A.a4(q),n=o.i("a0<1,x>")
q=A.bA(new A.a0(q,o.i("x(1)").a(p.gbc()),n),n.i("ad.E"))
q.$flags=1
o=r.b
n=A.a4(o)
s=n.i("a0<1,aK>")
o=A.bA(new A.a0(o,n.i("aK(1)").a(p.ghh()),s),s.i("ad.E"))
o.$flags=1
return A.jO(q,o,p.el(r.c))},
$S:58}
A.hh.prototype={
$0(){var s,r=this.b,q=this.a,p=q.E(r.c),o=q.E(r.d),n=q.E(r.e),m=r.f
m=m==null?null:q.E(m)
s=r.r
q=s==null?null:q.E(s)
return A.l3(r.a,p,o,n,r.w,m,q)},
$S:59}
A.hu.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a4(r),o=p.i("a0<1,x>")
r=A.bA(new A.a0(r,p.i("x(1)").a(q.gbc()),o),o.i("ad.E"))
return A.nK(r,q.E(s.b),q.E(s.c),q.E(s.d),s.e)},
$S:90}
A.hf.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a4(r),o=p.i("a0<1,T>")
r=A.bA(new A.a0(r,p.i("T(1)").a(q.ghV()),o),o.i("ad.E"))
return A.l1(r,q.E(s.b))},
$S:61}
A.hk.prototype={
$0(){var s=this.a,r=this.b,q=r.a,p=s.E(q.e),o=s.E(r.c),n=r.e
s=n==null?null:s.E(n)
return A.nx(new A.an(p,q.f,q.r,q.w),r.b,o,r.d,s)},
$S:62}
A.hj.prototype={
$0(){var s,r,q,p,o,n=null,m=this.a,l=this.b,k=m.el(l.a),j=l.b
j=j==null?n:m.bN(j)
s=l.f
s=s==null?n:m.cN(s)
r=l.x
r=r==null?n:m.E(r)
q=l.z
if(q==null)q=n
else{p=A.a4(q)
o=p.i("a0<1,ae>")
q=A.bA(new A.a0(q,p.i("ae(1)").a(m.ghE()),o),o.i("ad.E"))}p=l.at
p=p==null?n:new A.eG(m.E(p.a),m.E(l.at.b))
o=l.as
o=o==null?n:A.l4(o.a,o.b,o.c)
r=A.l5(k,j,l.c,l.d,l.e,l.Q,s,p,o,q,l.y,l.r,l.w,r,l.ax)
k=l.db
r.db=k==null?n:m.cC(k)
r.ch=l.ch
return r},
$S:63}
A.hl.prototype={
$0(){var s,r,q,p,o=this.b,n=A.jM(o.a),m=o.b
m===$&&A.ac()
n.b=m
m=o.c
m===$&&A.ac()
n.c=m
m=o.d
m===$&&A.ac()
n.d=m
m=o.e
m===$&&A.ac()
n.e=m
m=o.f
m===$&&A.ac()
n.f=m
n.x=o.x
n.y=o.y
m=n.w
o=o.w
s=this.a
r=A.a4(o)
B.a.am(m,new A.a0(o,r.i("a7(1)").a(s.ghB()),r.i("a0<1,a7>")))
for(q=0;q<o.length;++q){p=o[q].ay
if(p!=null){if(!(q<m.length))return A.a(m,q)
m[q].ay=s.cC(p)}}return n},
$S:64}
A.bp.prototype={
ghu(){var s,r=!1
if(this.w){s=this.f
if(s!=null)if(s.a!=null){r=s.n(0)
if(0>=r.length)return A.a(r,0)
r=r[0]!==0}else r=!0}return r},
gB(){var s,r=this,q=!1
if(r.c.a!=null)if(r.d.a!=null)if(r.e.a!=null)if(r.w){s=r.f
s=s==null?null:s.a!=null
if(s!==!1){q=r.r
q=q==null?null:q.a!=null
q=q!==!1}}else q=!0
return q},
hr(a,b,c){var s,r,q,p,o=this.f
if(o==null)o=null
else{o=o.n(a)
if(0>=o.length)return A.a(o,0)
o=o[0]}s=(o==null?0:o)*0.01
if(s===0)return null
if(s<=-1)r=-0.99
else r=s>=1?0.99:s
o=Math.atan2(c,b)
q=this.r
if(q==null)q=null
else{q=q.n(a)
if(0>=q.length)return A.a(q,0)
q=q[0]}p=o+(q==null?0:q)*3.141592653589793/180
return new A.W(Math.cos(p)*r,Math.sin(p)*r)},
eT(a,b){var s,r,q,p,o,n,m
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
return q+(a[o]-q)*m}}return B.d.gai(a)}}
A.N.prototype={
gB(){return this.a.gB()},
ga7(){return this.a.ga7()},
a8(a){return this.a.a8(a)},
$ix:1}
A.aO.prototype={
gB(){return this.a.gB()},
ga7(){return this.a.gB()},
a8(a){var s=this.a.a,r=this.b
if(!(r<s.length))return A.a(s,r)
return s[r].a8(a)},
$ix:1}
A.bK.prototype={
gB(){var s,r=this,q=r.f
if(q===$){s=r.b.a!=null&&r.c.a!=null&&r.d.a!=null&&B.a.ad(r.a,new A.i2())
r.f!==$&&A.Q()
q=r.f=s}return q}}
A.i2.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.cy.prototype={
gB(){var s,r=this,q=r.e
if(q===$){s=r.b.a!=null&&B.a.ad(r.a,new A.hb())
r.e!==$&&A.Q()
q=r.e=s}return q}}
A.hb.prototype={
$1(a){return t.A.a(a).a!=null},
$S:65}
A.c6.prototype={
gdg(){var s=this.y
if(s==null){s=new Float64Array(16)
s[10]=1
s[15]=1
this.y=s}return s},
gaW(){var s,r,q=this,p=null,o=q.at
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
gbK(){var s,r=this,q=r.ax
if(q===$){s=A.jS(r.c,100,100)&&A.eP(r.d,0)&&A.eP(r.w,0)
r.ax!==$&&A.Q()
q=r.ax=s}return q},
gaq(){var s,r,q=this,p=q.ay
if(p===$){s=!1
if(q.gbK())if(A.jS(q.a,0,0)){r=q.f
if(r==null&&q.r==null)r=A.jS(q.b,0,0)
else r=A.eP(r,0)&&A.eP(q.r,0)
s=r}q.ay!==$&&A.Q()
p=q.ay=s}return p},
gB(){var s,r=this,q=r.ch
if(q===$){s=r.gaW()&&r.e.a!=null
r.ch!==$&&A.Q()
q=r.ch=s}return q},
gcz(){var s,r=this,q=r.CW
if(q===$){s=A.eP(r.e,100)
r.CW!==$&&A.Q()
r.CW=s
q=s}return q},
bY(a){var s,r,q,p,o=this
if(o.as!==a)s=o.gaW()&&!isNaN(o.as)
else s=!0
if(s)return
o.as=a
r=o.a.n(a)
s=o.f
q=s==null
p=q||o.r==null?o.b.n(a):null
if(q)s=null
else{s=s.n(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(0>=p.length)return A.a(p,0)
s=p[0]}q=r.length
if(0>=q)return A.a(r,0)
o.z=s-r[0]
s=o.r
if(s==null)s=null
else{s=s.n(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}if(1>=q)return A.a(r,1)
o.Q=s-r[1]},
cD(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null
if(a4.as!==a6)s=a4.gaW()&&!isNaN(a4.as)
else s=!0
if(s)return a4.gdg()
a4.as=a6
r=a4.gdg()
q=a4.a.n(a6)
p=a4.b.n(a6)
o=a4.c.n(a6)
s=a4.d.n(a6)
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
else{s=s.n(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]
i=s}if(i==null)i=0
if(i!==0){s=a4.x
if(s==null)s=a5
else{s=s.n(a6)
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
else{s=s.n(a6)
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
else{s=a3.n(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}r[13]=s-r[1]*q[0]-r[5]*q[1]
return r},
cH(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
if(b.gaq())return a
if(b.gbK()){b.bY(a0)
s=b.z
if(Math.abs(s)<0.00001&&Math.abs(b.Q)<0.00001)s=a
else{r=b.Q
r=new A.aC(a.a+s,a.b+r,a.c+s,a.d+r)
s=r}return s}q=b.cD(a0)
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
return new A.aC(f-d,e-c,f+d,e+c)},
hW(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(c.gaq()){a3.$flags&2&&A.c(a3)
a3[0]=a
a3[1]=b
a3[2]=a0
a3[3]=a1
return}if(c.gbK()){c.bY(a2)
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
a3[3]=a1+r}return}p=c.cD(a2)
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
A.ae.prototype={
gB(){var s,r,q=this,p=q.f
if(p===$){s=!1
if(q.a.e.a!=null)if(q.c.a!=null){r=q.e
r=r==null?null:r.a!=null
r=r!==!1
s=r}p=q.f=s}return p},
gbw(){if(!this.d){var s=this.b
s=s==="a"||s==="i"||s==="f"}else s=!1
return s}}
A.hJ.prototype={
aU(a){var s=this.c
return 255-A.aJ((255-(B.b.dB(s,a)&255))*(s>>>24))}}
A.eG.prototype={}
A.a7.prototype={
gcA(){var s,r,q=this,p=null,o=q.dx
if(o===$){s=!1
if(q.a.gB()){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.b
r=r==null?p:r.gB()
if(r!==!1){r=q.at
if(r==null)r=p
else r=r.a.a!=null&&r.b.a!=null
if(r!==!1){r=q.db
r=r==null?p:r.gcA()
if(r!==!1){r=q.z
r=r==null?p:B.a.ad(r,new A.hO())
r=r!==!1}else r=s}else r=s}else r=s
s=r}}q.dx!==$&&A.Q()
o=q.dx=s}return o},
gB(){var s,r,q=this,p=q.dy
if(p===$){if(q.gcA()){s=q.f
s=s==null?null:s.gB()
r=s!==!1}else r=!1
q.dy!==$&&A.Q()
p=q.dy=r}return p},
dY(a){var s,r=this,q=r.x
if(q!=null){q=q.n(a)
if(0>=q.length)return A.a(q,0)
q=q[0]
s=r.f.f
s===$&&A.ac()
s=q*s
q=s}else q=(a-r.r)/r.w
return q},
b6(a,b,c,d){var s,r,q,p,o,n=this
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
if(!n.gcA())return!1
s=n.f
if(s!=null){r=n.x
if(r!=null)return r.a!=null
r=n.w
if(r>0){o=n.r
return s.b6((a-o)/r,(b-o)/r,c,d)}o=n.r
return s.b6((b-o)/r,(a-o)/r,d,c)}return!0},
ge9(){var s,r=this,q=r.fr
if(q===$){s=r.z
s=s==null?null:B.a.an(s,new A.hM())
r.fr!==$&&A.Q()
q=r.fr=s===!0}return q},
ghv(){var s,r=this,q=r.fx
if(q===$){s=r.z
s=s==null?null:B.a.ad(s,new A.hN())
r.fx!==$&&A.Q()
q=r.fx=s===!0}return q},
gee(){var s,r,q=this,p=q.go
if(p===$){if(q.a.gaW()){s=q.db
s=s==null?null:s.gee()
r=s!==!1}else r=!1
q.go!==$&&A.Q()
p=q.go=r}return p},
geb(){var s,r,q=this,p=q.id
if(p===$){if(q.a.gaq()){s=q.db
s=s==null?null:s.geb()
r=s===!0}else r=!0
q.id!==$&&A.Q()
p=q.id=r}return p},
ak(a){var s,r,q,p,o,n,m,l,k=this,j=null
if(!k.en(a))return j
if(k.f==null&&k.gB()&&!isNaN(k.k3))return k.k2
if(k.k3===a)return k.k2
k.k3=a
s=k.b
r=s==null?j:s.cq(a)
s=k.f
if(s!=null)r=A.cK(r,s.ak(k.dY(a)))
if(r==null)return k.k2=null
s=k.z
if(s!=null)if(!(s.length===1&&B.a.gab(s).gbw())){s=k.z
s.toString
s=B.a.ad(s,new A.hP())}else s=!0
else s=!1
if(s){for(q=j,p=0;s=k.z,p<s.length;++p){o=s[p]
if(!o.d){s=o.b
s=s==="a"||s==="i"||s==="f"}else s=!1
if(s){s=o.a.a8(a)
if(s==null)n=j
else{m=o.e
if(m==null)m=j
else{m=m.n(a)
if(0>=m.length)return A.a(m,0)
m=m[0]}if(m==null)m=0
m=Math.max(0,m)
n=new A.aC(s.a-m,s.b-m,s.c+m,s.d+m)}if(n!=null)q=A.cK(q,n)}}if(q!=null){r=r.bJ(q)
if(r.gL(0))return k.k2=null}}for(l=k;l!=null;l=l.db)r=l.a.cH(r,a)
return k.k2=r},
en(a){var s,r=this
if(!r.e)s=(r.b!=null||r.f!=null)&&a>=r.c&&a<r.d
else s=!1
return s},
hC(a,b){var s=this.a.e.n(a)
if(0>=s.length)return A.a(s,0)
return B.b.F(B.c.J(b*A.ba(s[0])/100),0,255)},
aZ(a){var s,r=this.z,q=!1
if(r!=null){s=r.length
if(s===1){if(0>=s)return A.a(r,0)
q=r[0].gbw()}}if(q){if(0>=r.length)return A.a(r,0)
q=r[0].c.n(a)
if(0>=q.length)return A.a(q,0)
return B.b.F(B.c.M(A.lm(q[0])*255/100),0,255)}return 255},
fk(a){var s,r,q,p=this.z
if(p==null||p.length===0)return!1
s=p.length
if(s===1){if(0>=s)return A.a(p,0)
s=p[0].gbw()}else s=!1
if(s)return!1
for(r=0;r<p.length;++r){q=p[r]
if(q.b==="n")continue
s=q.c.n(a)
if(0>=s.length)return A.a(s,0)
if(A.ba(s[0])<100)return!0}return!1}}
A.hO.prototype={
$1(a){return t.J.a(a).gB()},
$S:4}
A.hM.prototype={
$1(a){return t.J.a(a).b!=="n"},
$S:4}
A.hN.prototype={
$1(a){t.J.a(a)
return a.b==="n"||a.gB()},
$S:4}
A.hP.prototype={
$1(a){t.J.a(a)
return a.b==="a"&&!a.d},
$S:4}
A.Z.prototype={
ged(){var s,r=this,q=r.d
if(q===$){s=B.a.an(r.a,new A.hF())
r.d!==$&&A.Q()
r.d=s
q=s}return q},
gbb(){var s,r=this,q=r.e
if(q===$){s=r.fe()
r.e!==$&&A.Q()
r.e=s
q=s}return q},
fe(){var s,r,q,p,o,n=this.b
if(n.length===1){s=B.a.gab(n)
if(s instanceof A.Z){r=s.c
r=r.gaq()&&r.gcz()}else r=!1
return r?s.gbb():n}for(q=null,p=0;p<n.length;++p){o=n[p]
if(o instanceof A.Z){r=o.c
r=r.gaq()&&r.gcz()}else r=!1
if(r){if(q==null)q=B.a.eA(n,0,p)
B.a.am(q,o.gbb())}else if(q!=null)B.a.l(q,o)}return q==null?n:q},
gcQ(){var s,r,q,p=this,o=p.f
if(o===$){s=p.gbb()
r=null
if(!(s.length!==1)){q=B.a.gab(s)
A:{if(q instanceof A.aD){s=q
break A}if(q instanceof A.Z){s=q.gcQ()
break A}s=r
break A}r=s}p.f!==$&&A.Q()
o=p.f=r}return o},
gB(){var s,r=this,q=r.ax
if(q===$){s=r.c.gB()&&B.a.ad(r.a,new A.hH())&&B.a.ad(r.b,new A.hI())
r.ax!==$&&A.Q()
q=r.ax=s}return q},
ga7(){var s,r=this,q=r.ay
if(q===$){s=r.c.gaW()&&B.a.ad(r.a,new A.hG())
r.ay!==$&&A.Q()
q=r.ay=s}return q},
a8(a){var s,r,q,p,o=this
if(o.ga7()&&!isNaN(o.as))return o.z
if(o.as===a)return o.z
o.as=a
for(s=o.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.P)(s),++p)q=A.cK(q,s[p].a8(a))
if(q==null)return o.z=null
return o.z=o.c.cH(q,a)},
cq(a){var s,r,q,p,o,n=this
if(n.gB()&&!isNaN(n.at))return n.Q
if(n.at===a)return n.Q
n.at=a
s=n.c
r=s.e.n(a)
if(0>=r.length)return A.a(r,0)
if(A.ba(r[0])<=0)return n.Q=null
for(r=n.b,q=r.length,p=null,o=0;o<r.length;r.length===q||(0,A.P)(r),++o)p=A.cK(p,r[o].cq(a))
if(p==null)return n.Q=null
return n.Q=s.cH(p,a)},
$iaK:1,
$ix:1}
A.hF.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.Z)||a.ged()},
$S:1}
A.hH.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.hI.prototype={
$1(a){return t.h1.a(a).gB()},
$S:67}
A.hG.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.aw.prototype={
gB(){var s,r=this,q=r.d
if(q===$){s=B.a.ad(r.a,new A.hS())
r.d!==$&&A.Q()
r.d=s
q=s}return q},
ga7(){var s,r=this,q=r.e
if(q===$){s=B.a.ad(r.a,new A.hR())
r.e!==$&&A.Q()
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
p=p.bJ(n)
if(p.a>=p.c||p.b>=p.d)return l.w=null}return l.w=p}for(m=null,o=0;o<s.length;++o)m=A.cK(m,s[o].a8(a))
return l.w=m},
$ix:1}
A.hS.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.hR.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.du.prototype={
ga7(){return this.gB()},
i1(a,b){var s,r=this,q=r.c
if(q!=null)s=r.gB()&&!isNaN(r.d)||r.d===a
else s=!1
if(s){s=q.a
b.$flags&2&&A.c(b)
b[0]=s
b[1]=q.b
b[2]=q.c
b[3]=q.d
return!0}r.cp(a,b)
return!0},
a8(a){var s=this
if(s.gB()&&!isNaN(s.d))return s.c
if(s.d===a)return s.c
s.d=a
return s.c=s.co(a)},
$ix:1}
A.an.prototype={
gB(){return this.e.a!=null},
co(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.n(a),f=g.length
if(f===0)return B.az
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
if(h>q)q=h}return new A.aC(s,r,p,q)},
cp(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.n(a),f=g.length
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
A.aL.prototype={
gB(){return this.r.a!=null&&this.w.a!=null&&this.x.a!=null},
co(a){var s,r,q,p=this.r.n(a),o=this.w.n(a),n=o.length
if(0>=n)return A.a(o,0)
s=Math.abs(o[0]*0.5)
if(1>=n)return A.a(o,1)
r=Math.abs(o[1]*0.5)
n=p.length
if(0>=n)return A.a(p,0)
q=p[0]
if(1>=n)return A.a(p,1)
n=p[1]
return new A.aC(q-s,n-r,q+s,n+r)},
cp(a,b){var s,r,q,p=this.r.n(a),o=this.w.n(a),n=o.length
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
A.b0.prototype={
gB(){var s,r=this,q=!1
if(r.r.a!=null)if(r.w.a!=null)if(r.x.a!=null)if(r.y.a!=null)if(r.z.a!=null){s=r.Q
s=s==null?null:s.a!=null
if(s!==!1){q=r.as
q=q==null?null:q.a!=null
q=q!==!1}}return q},
co(a){var s,r,q,p=this,o=p.w.n(a),n=p.y.n(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.z.n(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.e){n=p.Q
if(n==null)n=null
else{n=n.n(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.as
if(s==null)s=null
else{s=s.n(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null)s=0
q=Math.abs(n)*(1+Math.abs(s)*0.01*0.5)
if(q>r)r=q}n=o.length
if(0>=n)return A.a(o,0)
s=o[0]
if(1>=n)return A.a(o,1)
n=o[1]
return new A.aC(s-r,n-r,s+r,n+r)},
cp(a,b){var s,r,q,p=this,o=p.w.n(a),n=p.y.n(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.z.n(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.e){n=p.Q
if(n==null)n=null
else{n=n.n(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.as
if(s==null)s=null
else{s=s.n(a)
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
ff(d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=t.bp
d5.a(d7)
d5.a(d8)
t.fi.a(d9)
t.O.a(e0)
s=d4.w.n(d6)
d5=s.length
if(0>=d5)return A.a(s,0)
r=s[0]
if(1>=d5)return A.a(s,1)
q=s[1]
d5=d4.x.n(d6)
if(0>=d5.length)return A.a(d5,0)
p=d5[0]
d5=d4.y.n(d6)
if(0>=d5.length)return A.a(d5,0)
o=d5[0]
d5=d4.z.n(d6)
if(0>=d5.length)return A.a(d5,0)
n=d5[0]
d5=d4.r.n(d6)
if(0>=d5.length)return A.a(d5,0)
m=d5[0]
if(isFinite(m))l=B.c.F(m,1,1024)
else l=m>0?1024:1
if(d4.e){d5=d4.Q
if(d5==null)k=null
else{d5=d5.n(d6)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]
k=d5}if(k==null)k=0
d5=d4.as
if(d5==null)j=null
else{d5=d5.n(d6)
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
a5=B.c.bv(l)*2
for(d5=Math.abs(c)<=0.0001,a6=a1!==0,a7=a5-2,a8=h*e/2,a9=a5-1,b0=Math.abs(b)<=0.0001,b1=!1,b2=0;b2<a5;++b2,a4=b3,a0=b6,a=b5,a3=b8,a2=b7){b3=b1?o:k
b4=a6&&b2===a7?a8:g
if(a6&&b2===a9)b3=a1
b5=Math.sin(i)
b6=Math.cos(i)
b7=r+b3*b6
b8=q+b3*b5
if(d5&&b0)d8.$2(b7,b8)
else{b9=A.is(a,a0,a4)
c0=A.is(b5,b6,b3)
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
b1=!b1}e0.$0()}else{d0=B.c.aH(l)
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
if(d5){d2=A.is(a,a0,o)
d3=A.is(b5,b6,o)
d9.$8(a2-d*d2.a,a3-d*d2.b,b7+d*d3.a,b8+d*d3.b,b7,b8,a2,a3)}else d8.$2(b7,b8)
i+=h}e0.$0()}}}
A.aD.prototype={
gbt(){var s,r=this,q=r.as
if(q===$){s=B.a.ad(r.a,new A.i_())
r.as!==$&&A.Q()
r.as=s
q=s}return q},
gdD(){var s,r=this,q=r.ax
if(q===$){s=r.d8(0)
r.ax!==$&&A.Q()
r.ax=s
q=s}return q},
fP(){var s,r=this
if(r.e||r.z!=null||r.a.length!==1)return null
s=B.a.gab(r.a)
while(s instanceof A.N)s=s.a
if((s instanceof A.aL||s instanceof A.an||s instanceof A.b0)&&s.gB())return s
return null},
d8(a){var s,r,q,p
for(s=this.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.P)(s),++p)q=A.cK(q,s[p].a8(a))
return q},
gB(){var s,r=this,q=!1
if(r.gbt())if(r.b.a!=null)if(r.c.a!=null)if(r.d.a!=null){s=r.y
s=s==null?null:s.gB()
if(s!==!1){q=r.z
q=q==null?null:q.gB()
q=q!==!1}}return q},
cq(a){var s,r,q,p,o=this,n=o.c.n(a)
if(0>=n.length)return A.a(n,0)
if(A.ba(n[0])<=0)return null
if(o.e){n=o.d.n(a)
if(0>=n.length)return A.a(n,0)
s=n[0]
if(s<=0)return null
r=o.w===1?Math.max(1.42,o.x):1.42
q=s*0.5*r+1}else q=0
p=o.gbt()?o.gdD():o.d8(a)
if(p==null)return null
return q===0?p:p.hw(q)},
cJ(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c.n(a)
if(0>=c.length)return A.a(c,0)
if(A.ba(c[0])<=0)return!1
if(d.e){c=d.d.n(a)
if(0>=c.length)return A.a(c,0)
s=c[0]
if(s<=0)return!1
r=d.w===1?Math.max(1.42,d.x):1.42
q=s*0.5*r+1}else q=0
if(d.gbt()){p=d.gdD()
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
if(!A.bM(c[0],a,b,a0))return!1
if(q!==0){c=b[0]
b.$flags&2&&A.c(b)
b[0]=c-q
b[1]=b[1]-q
b[2]=b[2]+q
b[3]=b[3]+q}return!0}for(n=!1,m=0,l=0,k=0,j=0,i=0;i<c.length;++i){if(!A.bM(c[i],a,b,a0))continue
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
$iaK:1}
A.i_.prototype={
$1(a){return t.t.a(a).ga7()},
$S:1}
A.by.prototype={
aF(a){var s=this.a,r=s.length
if(r>=a)return s
while(r<a)r*=2
return this.a=new Float64Array(r)},
N(a){var s=a?256:4096
if(this.a.length>s)this.a=new Float64Array(256)},
aj(){return this.N(!1)}}
A.a9.prototype={
gL(a){return this.f===0&&this.r===0&&!this.x},
j(a){var s=this
s.w=s.r=s.f=0
s.x=!1},
N(a){var s,r,q=this
q.j(0)
s=a?512:8192
if(q.a.length>s){q.a=new Float32Array(512)
q.b=new Float32Array(512)}r=a?32:512
if(q.c.length>r){q.c=new Int32Array(32)
q.d=new Int32Array(32)
q.e=new Uint8Array(32)}},
aj(){return this.N(!1)},
e_(){var s=this,r=Math.max(1,s.f),q=A.co(Math.max(1,s.r),r)
B.d.A(q.a,0,s.f,s.a)
B.d.A(q.b,0,s.f,s.b)
B.e.A(q.c,0,s.r,s.c)
B.e.A(q.d,0,s.r,s.d)
B.h.A(q.e,0,s.r,s.e)
q.f=s.f
q.r=s.r
return q},
hm(a){while(this.a.length<a)this.de()},
de(){var s,r=this,q=r.a,p=q.length*2,o=new Float32Array(p)
B.d.A(o,0,r.f,q)
s=new Float32Array(p)
B.d.A(s,0,r.f,r.b)
r.a=o
r.b=s},
e4(a){while(this.c.length<a)this.dd()},
dd(){var s=this,r=s.c,q=r.length*2,p=new Int32Array(q)
B.e.A(p,0,s.r,r)
s.c=p
r=new Int32Array(q)
B.e.A(r,0,s.r,s.d)
s.d=r
r=new Uint8Array(q)
B.h.A(r,0,s.r,s.e)
s.e=r},
a5(a){var s,r,q,p=this
if(p.x)p.a3()
p.x=!0
p.w=p.f
if(p.r===p.c.length)p.dd()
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
q(a,b){var s,r,q,p,o=this
if(!(isFinite(a)&&isFinite(b)))return
s=o.f
if(s>o.w){r=o.a
q=s-1
if(!(q>=0&&q<r.length))return A.a(r,q)
p=r[q]
r=o.b
if(!(q<r.length))return A.a(r,q)
if(Math.abs(a-p)+Math.abs(b-r[q])<1e-7)return}if(s===o.a.length)o.de()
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
ck(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(b0>=10){if(isFinite(a7)&&isFinite(a8))a0.q(a7,a8)
return}s=3*a3-(2*a1+a7)
r=3*a4-(2*a2+a8)
q=3*a5-(a1+2*a7)
p=3*a6-(a2+2*a8)
o=s*s+r*r
n=q*q+p*p
if(!(isFinite(o)&&isFinite(n))){if(isFinite(a7)&&isFinite(a8))a0.q(a7,a8)
return}if(o*0.0625<=a9&&n*0.0625<=a9){a0.q(a7,a8)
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
a0.ck(a1,a2,m,l,g,f,c,b,a9,a)
a0.ck(c,b,e,d,i,h,a7,a8,a9,a)},
W(a,b,c,d,e,f,g,h,i){return this.ck(a,b,c,d,e,f,g,h,i,0)},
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
ac(a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a9.r
if(a8===0||a9.f===0)return
a7.hm(a7.f+a9.f)
a7.e4(a7.r+a8)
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
a7.a5(m[e]===1)
a=a7.f
if(k){a0=a+b
B.d.P(s,a,a0,q,d)
B.d.P(r,a,a0,p,d)
a=a0}else if(l)for(a1=s.$flags|0,a2=r.$flags|0,a3=d;a3<c;++a3){if(!(a3>=0&&a3<j))return A.a(q,a3)
a4=q[a3]
a1&2&&A.c(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s[a]=b0*a4+b4
if(!(a3<i))return A.a(p,a3)
a4=p[a3]
a2&2&&A.c(r)
if(!(a<r.length))return A.a(r,a)
r[a]=b3*a4+b5;++a}else for(a1=s.$flags|0,a2=r.$flags|0,a3=d;a3<c;++a3){if(!(a3>=0&&a3<j))return A.a(q,a3)
a5=q[a3]
if(!(a3<i))return A.a(p,a3)
a6=p[a3]
a1&2&&A.c(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s[a]=b0*a5+b2*a6+b4
a2&2&&A.c(r)
if(!(a<r.length))return A.a(r,a)
r[a]=b1*a5+b3*a6+b5;++a}a7.f=a
a7.a3()}}}
A.av.prototype={
j(a){var s=this
s.b=0
s.d=s.c=2147483647
s.f=s.e=0},
aM(a){var s=this,r=[s.a,s.b,s.c,s.d,s.e,s.f],q=r[0],p=r[1],o=r[2],n=r[3],m=r[4],l=r[5]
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
N(a){var s
this.j(0)
s=a?1024:16384
if(this.a.gt().length>s*2)this.a.ae(2048,0)},
aj(){return this.N(!1)},
aT(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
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
if((n&65535)+k===b){r.$flags&2&&A.c(r)
r[m]=(k+c<<8|s)>>>0
j=b+c
if(j>f.e)f.e=j
return!1}}}}i=q*2
h=i+2>r.length
if(h){q=f.a
q.ae(q.gt().length*2,f.b*2)}g=f.a.gt()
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
es(a){var s,r,q,p,o,n,m,l,k,j,i=this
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
p&2&&A.c(s)
if(!(o<q))return A.a(s,o)
s[o]=m
o=j+1
s.$flags&2&&A.c(s)
if(!(j<q))return A.a(s,j)
s[j]=(l&4294967040|k-1)>>>0}i.b=B.b.O(o,2)}}
A.f6.prototype={
hL(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
c.j(0)
if(a0>=a2||a1>=a3||a.r===0)return
s=d.b
r=s.length
q=r===0
if(q||a3>r){s=q?d.a:r*2
p=Math.max(a3,s)
s=new Int32Array(p)
B.e.ag(s,0,p,-1)
d.b=s}else{q=d.fy
o=d.fx
if(q>=o){n=Math.max(0,o)
m=Math.min(r,q+1)
if(m>n)B.e.ag(s,n,m,-1)}}if(d.c.length===0){d.c=new Int32Array(8192)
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
d.go=A.cU(g)
d.id=A.cU(f)
for(e=i+1;e<h;++e){if(!(e<s))return A.a(k,e)
q=k[e]
if(!(e<r))return A.a(j,e)
o=j[e]
d.du(A.cU(q),A.cU(o))}d.du(A.cU(g),A.cU(f))}d.eD(b,c)},
hM(a,b,c,d,e,f,g,h,i,j,k){if(k===0||c>=e||d>=f||a.r===0)return!0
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
B.e.A(k,0,q,j)
d.c=k
q=new Int32Array(e)
B.e.A(q,0,d.r,d.d)
d.d=q
q=new Int32Array(e)
B.e.A(q,0,d.r,d.e)
d.e=q
q=new Int32Array(e)
B.e.A(q,0,d.r,d.f)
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
dw(a,b){var s=this
if(s.ok){if(s.k1===a&&s.k2===b)return
s.bZ()}s.k1=a
s.k2=b
s.k4=s.k3=0
s.ok=!0},
aw(a,b,c,d,e){var s,r=this
if(e===0)return
s=r.ch
if(b<s){r.dw(s,a)
r.k3+=e
return}if(b>=r.cx)return
r.dw(b,a)
r.k3+=e
r.k4=r.k4+(c+d)*e},
aB(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=e-c
if(f===0||a<g.CW||a>=g.cy)return
s=B.b.aL(B.b.I(b,8),32)
r=B.b.aL(B.b.I(d,8),32)
q=s*256
p=r*256
if(s===r){g.aw(a,s,b-q,d-q,f)
return}o=d-b
n=b-q
if(d>b){m=g.ch
if(s<m){if(r<m){g.aw(a,m,0,0,f)
return}l=c+B.b.a0((g.db-b)*f,o)
g.aw(a,m,0,0,l-c)
s=g.ch
k=l
n=0}else k=c
for(;;){if(!(s<r&&s<g.cx))break
j=s+1
i=c+B.b.a0((j*256-b)*f,o)
g.aw(a,s,n,256,i-k)
k=i
s=j
n=0}if(s<g.cx)g.aw(a,s,n,d-p,e-k)}else{m=g.cx
if(s>=m){if(r>=m)return
l=c+B.b.a0((g.dy-b)*f,o)
s=m-1
k=l
n=256}else k=c
for(;;){if(!(s>r&&s>=g.ch))break
i=c+B.b.a0((s*256-b)*f,o)
g.aw(a,s,n,0,i-k);--s
k=i
n=256}m=g.ch
h=e-k
if(s<m)g.aw(a,m,0,0,h)
else g.aw(a,s,n,d-p,h)}},
du(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.go,a=c.id
c.go=a0
c.id=a1
s=a0-b
r=a1-a
if(r===0)return
q=B.b.aL(B.b.I(a,8),32)
p=B.b.aL(B.b.I(a1,8),32)
o=c.CW
n=q<o
if(n&&p<o)return
m=c.cy
l=q>=m
if(l&&p>=m)return
if(q===p){k=q*256
c.aB(q,b,a-k,a0,a1-k)
return}if(r>0){if(n){j=c.dx
i=b+B.b.a0((j-a)*s,r)
h=j
q=o}else{h=a
i=b}for(;;){if(!(q<p&&q<c.cy))break
o=q+1
g=o*256
f=b+B.b.a0((g-a)*s,r)
c.aB(q,i,h-q*256,f,256)
h=g
i=f
q=o}if(q<c.cy){n=q*256
c.aB(q,i,h-n,a0,a1-n)}}else{if(l){j=c.fr
i=b+B.b.a0((j-a)*s,r)
q=m-1
h=j}else{h=a
i=b}if(q===p){if(q>=o){k=q*256
c.aB(q,i,h-k,a0,a1-k)}return}e=q*256
d=b+B.b.a0((e-a)*s,r)
if(q>=o)c.aB(q,i,h-e,d,0);--q
i=d
for(;;){if(!(q>p&&q>=c.CW))break
f=b+B.b.a0((q*256-a)*s,r)
c.aB(q,i,256,f,0);--q
i=f}if(q>=c.CW)c.aB(q,i,256,a0,a1-q*256)}},
eD(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.bZ()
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
if(k>m&&l!==0){j=A.jq(l*512,a)
if(j>0)b.aT(o,m,k-m,j)}s=i.d
if(!(n<s.length))return A.a(s,n)
l+=s[n]
s=i.e
if(!(n<s.length))return A.a(s,n)
j=A.jq(l*512-s[n],a)
if(j>0)b.aT(o,k,1,j)
m=k+1
s=i.f
if(!(n<s.length))return A.a(s,n)
n=s[n]}if(l!==0&&m<i.cx){j=A.jq(l*512,a)
if(j>0)b.aT(o,m,i.cx-m,j)}}i.fy=i.CW-1
i.fx=i.cy}}
A.fE.prototype={
$3(a,b,c){A.kU(this.a,this.b,this.c,b,c,a)},
$S:69}
A.fB.prototype={
$3(a,b,c){var s=this.a,r=this.b
return B.b.F(B.c.M((a*(255-s)+b*(255-r)+r*s*c)/255),0,this.c)},
$S:70}
A.fD.prototype={
$1(a){var s,r,q=this
a+=q.a
s=q.b
if(s<0){r=q.c
a=r+(a-r)*r/(r-s)}s=q.d
if(s>1){r=q.c
a=r+(a-r)*(1-r)/(s-r)}return a},
$S:71}
A.cn.prototype={
gp(a){return this.b}}
A.hQ.prototype={
V(){var s,r,q=this,p=q.a,o=q.b,n=q.d
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.d=n},
c7(a){var s,r,q=this,p=null,o=q.d
if(o>=q.b)throw A.f(A.G("Unexpected end of JSON at "+o,p,p))
s=q.a
if(!(o>=0&&o<s.length))return A.a(s,o)
r=s[o]
if(r===123)return q.fw()
if(r===91)return q.fs(a)
if(r===34){if(q.c&&a==="nm"){q.fV()
return""}if(a==="ty"||a==="mode")return q.dq(!0,!0)
return q.dn(!1)}if(r===116){q.fz()
return!0}if(r===102){q.ft()
return!1}if(r===110)return q.fu()
if(r>=48&&r<=57||r===45)return q.fv()
throw A.f(A.G("Unexpected byte "+r+" at "+o,p,p))},
fw(){var s,r,q,p,o,n,m,l,k=this,j=null
if(++k.e>256)throw A.f(A.G("JSON nesting depth exceeds 256 at "+k.d,j,j));++k.d
k.V()
s=A.S(t.N,t.z)
r=k.d
q=k.b
if(r<q){p=k.a
if(!(r>=0&&r<p.length))return A.a(p,r)
p=p[r]===125}else p=!1
if(p){k.d=r+1;--k.e
return s}for(r=k.a,p=r.length;;){o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==34}else n=!0
if(n)throw A.f(A.G("Expected object key at "+o,j,j))
m=k.dn(!0)
k.V()
o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==58}else n=!0
if(n)throw A.f(A.G('Expected ":" at '+o,j,j))
k.d=o+1
k.V()
s.m(0,m,k.c7(m))
k.V()
o=k.d
if(o>=q)throw A.f(A.G("Unterminated object at "+o,j,j))
if(!(o>=0&&o<p))return A.a(r,o)
l=r[o]
if(l===44){k.d=o+1
k.V()
continue}if(l===125){k.d=o+1;--k.e
return s}throw A.f(A.G('Expected "," or "}" at '+o,j,j))}},
fs(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(++i.e>256)throw A.f(A.G("JSON nesting depth exceeds 256 at "+i.d,h,h))
s=++i.d
i.V()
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
if(r){n=i.h4()
if(n!=null){--i.e
return n}i.d=s
i.V()}r=i.d
if(r<q){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
m=p[r]}else m=0
if(m>=48&&m<=57||m===45){l=i.h3(a==="k"||a==="s"||a==="e"||a==="to"||a==="ti")
if(l!=null){--i.e
return l}i.d=s
i.V()}k=[]
for(s=i.a,r=s.length;;){k.push(i.c7(h))
i.V()
p=i.d
if(p>=q)throw A.f(A.G("Unterminated array at "+p,h,h))
if(!(p>=0&&p<r))return A.a(s,p)
j=s[p]
if(j===44){i.d=p+1
i.V()
continue}if(j===93){i.d=p+1;--i.e
return k}throw A.f(A.G('Expected "," or "]" at '+p,h,h))}},
h4(){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.f,f=i.a,e=i.b
for(s=f.length,r=0;;){q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==91}else p=!0
if(p)return h
i.d=q+1
i.V()
o=i.cd()
if(o==null||Math.abs(o)>34028234663852886e22)return h
i.V()
q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==44}else p=!0
if(p)return h
i.d=q+1
i.V()
n=i.cd()
if(n==null||Math.abs(n)>34028234663852886e22)return h
i.V()
q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==93}else p=!0
if(p)return h
i.d=q+1
m=r*2
q=g.length
if(m+2>q){l=new Float32Array(q*2)
B.d.A(l,0,m,g)
i.f=l
g=l}g.$flags&2&&A.c(g)
q=g.length
if(!(m<q))return A.a(g,m)
g[m]=o
p=m+1
if(!(p<q))return A.a(g,p)
g[p]=n;++r
i.V()
q=i.d
if(q>=e)return h
if(!(q>=0&&q<s))return A.a(f,q)
k=f[q]
if(k===44){i.d=q+1
i.V()
continue}if(k===93){i.d=q+1
s=r*2
j=new Float32Array(s)
B.d.A(j,0,s,g)
return new A.cn(j,r)}return h}},
h3(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.r,f=h.a,e=h.b
for(s=f.length,r=0;;r=n){q=h.cd()
if(q==null)return null
p=g.length
if(r>=p){o=new Float64Array(p*2)
B.f.A(o,0,r,g)
h.r=o
g=o}n=r+1
g.$flags&2&&A.c(g)
p=g.length
if(!(r<p))return A.a(g,r)
g[r]=q
h.V()
m=h.d
if(m>=e)return null
if(!(m>=0&&m<s))return A.a(f,m)
l=f[m]
if(l===44){h.d=m+1
h.V()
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
B.f.A(i,0,n,g)
return i}return null}},
cd(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=g.b,c=g.d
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
h=A.jE(A.et(e,c,i))
if(h==null||!isFinite(h))return f
g.d=i
return h}if(k){h=A.jE(A.et(e,c,q))
if(h==null||!isFinite(h))return f
g.d=q
return h}g.d=q
if(j===0)h=o
else{if(!(j<16))return A.a(B.p,j)
h=o/B.p[j]}return r?-h:h},
fv(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="Invalid number at ",b=null,a="Non-finite JSON number at ",a0=d.a,a1=d.b,a2=d.d,a3=a0.length
if(!(a2>=0&&a2<a3))return A.a(a0,a2)
s=a0[a2]===45
if(s){r=a2+1
if(r>=a1)throw A.f(A.G(c+a2,b,b))}else r=a2
if(!(r<a3))return A.a(a0,r)
q=a0[r]
if(q<48||q>57)throw A.f(A.G(c+a2,b,b))
p=0
o=0
if(q===48){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n>=48&&n<=57}else n=!1
if(n)throw A.f(A.G("Leading zero in number at "+a2,b,b))}else while(r<a1){if(!(r<a3))return A.a(a0,r)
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
if(o<15){p=p*10+m;++j}else l=!0;++o;++i}if(i===r)throw A.f(A.G("Invalid fraction at "+a2,b,b))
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
if(!n)break;++i}if(i===r)throw A.f(A.G("Invalid exponent at "+a2,b,b))
r=i
k=!0
l=!0}d.d=r
if(!k&&!l){if(s&&p===0)return-0.0
return s?-p:p}if(l){h=A.et(a0,a2,r)
if(k){g=A.lM(h)
if(!isFinite(g))throw A.f(A.G(a+a2,b,b))
return g}f=A.kM(h,b)
if(f!=null)return f
e=A.lM(h)
if(!isFinite(e))throw A.f(A.G(a+a2,b,b))
return e}if(j===0)g=p
else{if(!(j<16))return A.a(B.p,j)
g=p/B.p[j]}return s?-g:g},
fV(){var s,r,q,p=this,o=null,n=p.a,m=p.b,l=++p.d
for(s=n.length,r=l;r<m;){if(!(r>=0&&r<s))return A.a(n,r)
q=n[r]
if(q===34){p.d=r+1
return}if(q===92){p.dm(l-1)
return}if(q<32)throw A.f(A.G(u.f+r,o,o));++r}throw A.f(A.G("Unterminated string at "+l,o,o))},
dq(a,b){var s,r,q,p,o,n,m=this,l=null,k=m.a,j=m.b,i=++m.d
for(s=k.length,r=i,q=!0;r<j;){if(!(r>=0&&r<s))return A.a(k,r)
p=k[r]
if(p===34){m.d=r+1
o=r-i
if(o===0)return""
if(a&&q){n=b?A.nw(k,i,o):A.nv(k,i,o)
if(n!=null)return n}if(q)return A.et(k,i,r)
s=t.L.a(A.cs(k,i,r))
return new A.eR(!1).d2(s,0,l,!0)}if(p===92)return m.dm(i-1)
if(p<32)throw A.f(A.G(u.f+r,l,l))
if(p>=128)q=!1;++r}throw A.f(A.G("Unterminated string at "+i,l,l))},
dn(a){return this.dq(a,!1)},
dm(a){var s,r,q=null,p=this.a,o=this.b,n=a+1
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r===92){n+=2
continue}if(r===34){s=n+1
this.d=s
s=t.L.a(A.cs(p,a,s))
return A.E(B.v.e2(new A.eR(!1).d2(s,0,q,!0),q))}++n}throw A.f(A.G("Unterminated escaped string at "+a,q,q))},
fz(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===114){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}if(m){p.d=n
return!0}throw A.f(A.G("Invalid token at "+o,null,null))},
ft(){var s,r,q,p=this,o=p.d,n=o+5,m=!1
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
return!1}throw A.f(A.G("Invalid token at "+o,null,null))},
fu(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===108}}}if(m){p.d=n
return null}throw A.f(A.G("Invalid token at "+o,null,null))}}
A.fJ.prototype={}
A.e6.prototype={
H(a,b){var s
if(b==null)return!1
if(this!==b)s=b instanceof A.e6&&A.iT(b)===A.iT(this)&&b.a===this.a
else s=!0
return s},
gY(a){return A.ek(A.iT(this),this.a,B.l,B.l)}}
A.fa.prototype={
fW(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.w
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
if(p){B.a.m(b,a,$.kh())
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
p=A.di(j+p)
h=m+1
if(!(h<q))return A.a(r,h)
h=A.di(i+r[h])
if(!(n>=0&&n<k))return A.a(l,n)
g=l[n]
f=m+2
if(!(f<q))return A.a(r,f)
f=A.di(g+r[f])
e=n+1
if(!(e<k))return A.a(l,e)
e=l[e]
k=m+3
if(!(k<q))return A.a(r,k)
e=new Float32Array(A.b2(A.h([j,i,p,h,f,A.di(e+r[k]),g,e],t.n)))
q=new A.dL(e,new Float32Array(129))
q.eE(l,o,n,r,m)
B.a.m(b,a,q)
return q}B.a.m(b,a,$.kh())
return c},
cr(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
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
A.T.prototype={
gb9(){var s=this.a
s=s==null?null:s.length
return s==null?this.d.length:s},
n(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=b7.a
if(b8!=null)return b8
if(b9===b7.w)return b7.d
b7.w=b9
s=b7.b
r=s.a
q=s.e
p=s.c
b8=b7.d
o=b8.length
if(b9<B.f.ga4(r)){B.d.A(b8,0,o,q)
return b8}if(b9>=B.f.gai(r)){B.d.P(b8,0,o,q,(r.length-1)*p)
return b8}n=b7.r
m=r.length
l=m-1
k=!0
if(n<l){if(!(n<m))return A.a(r,n)
if(!(b9<r[n])){k=n+1
if(!(k<m))return A.a(r,k)
k=b9>=r[k]}}if(k){for(j=0;j+1<l;){i=B.b.I(j+l,1)
if(!(i<m))return A.a(r,i)
if(r[i]<=b9)j=i
else l=i}b7.r=j
n=j}h=n*p
k=s.d
g=k.length
if(!(n>=0&&n<g))return A.a(k,n)
f=k[n]
if((f&1)!==0){B.d.P(b8,0,o,q,h)
return b8}e=m+n
if(!(e<g))return A.a(k,e)
d=k[e]
e=n+1
if(!(e<m))return A.a(r,e)
e=r[e]
if(!(n<m))return A.a(r,n)
c=r[n]
b=e-c
a=b<=0?0:B.c.F((b9-c)/b,0,1)
if(a<=0){B.d.P(b8,0,o,q,h)
return b8}if(a>=1){B.d.P(b8,0,o,q,d)
return b8}m=2*m+n
if(!(m<g))return A.a(k,m)
a0=k[m]
a1=B.b.I(f,4)
m=(f&8)===0
a2=!m
a3=s.fW(n)
if(m)n=a3==null&&a1>1
else n=!0
a4=n?a:s.cr(a0,a)
if(a3!=null)a3.er(isNaN(a4)?0:B.c.F(a4,0,1),b8)
else if(b7.f){a5=isNaN(a4)?0:B.c.F(a4,0,1)
for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){k=h+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=$.m_()
k=B.b.F(B.c.M(k*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
a7=g[k]
k=d+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=B.b.F(B.c.M(q[k]*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
k=A.fG(a7+(g[k]-a7)*a5)
m&2&&A.c(b8)
b8[a6]=k}}else if(s.x)if(a1<=1||a2){if(m){if(a4===0){B.d.P(b8,0,o,q,h)
return b8}if(a4===1){B.d.P(b8,0,o,q,d)
return b8}}a8=o-3
for(n=q.length,m=b8.$flags|0,a9=d,b0=h,a6=0;a6<a8;){if(!(b0>=0&&b0<n))return A.a(q,b0)
b1=q[b0]
k=b0+1
if(!(k<n))return A.a(q,k)
b2=q[k]
k=b0+2
if(!(k<n))return A.a(q,k)
b3=q[k]
k=b0+3
if(!(k<n))return A.a(q,k)
b4=q[k]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=q[a9]
m&2&&A.c(b8)
b8[a6]=b1+(k-b1)*a4
k=a9+1
if(!(k<n))return A.a(q,k)
b8[a6+1]=b2+(q[k]-b2)*a4
k=a9+2
if(!(k<n))return A.a(q,k)
b8[a6+2]=b3+(q[k]-b3)*a4
k=a9+3
if(!(k<n))return A.a(q,k)
b8[a6+3]=b4+(q[k]-b4)*a4
a6+=4
b0+=4
a9+=4}for(;a6<o;++a6,++b0,++a9){if(!(b0>=0&&b0<n))return A.a(q,b0)
b5=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=q[a9]
m&2&&A.c(b8)
b8[a6]=b5+(k-b5)*a4}}else for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){b6=s.cr(a0+4*B.b.a_(a6,a1),a)
k=h+a6
if(!(k>=0&&k<n))return A.a(q,k)
b5=q[k]
k=d+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
m&2&&A.c(b8)
b8[a6]=b5+(k-b5)*b6}else if(a1<=1||a2){a8=o-3
for(n=q.length,m=b8.$flags|0,a9=d,b0=h,a6=0;a6<a8;){if(!(b0>=0&&b0<n))return A.a(q,b0)
k=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=A.dj(k,q[a9],a4)
m&2&&A.c(b8)
b8[a6]=k
k=b0+1
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+1
if(!(g<n))return A.a(q,g)
b8[a6+1]=A.dj(k,q[g],a4)
g=b0+2
if(!(g<n))return A.a(q,g)
g=q[g]
k=a9+2
if(!(k<n))return A.a(q,k)
b8[a6+2]=A.dj(g,q[k],a4)
k=b0+3
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+3
if(!(g<n))return A.a(q,g)
b8[a6+3]=A.dj(k,q[g],a4)
a6+=4
b0+=4
a9+=4}for(;a6<o;++a6,++b0,++a9){if(!(b0>=0&&b0<n))return A.a(q,b0)
k=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=A.dj(k,q[a9],a4)
m&2&&A.c(b8)
b8[a6]=k}}else for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){b6=s.cr(a0+4*B.b.a_(a6,a1),a)
k=h+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=d+a6
if(!(g>=0&&g<n))return A.a(q,g)
g=A.dj(k,q[g],b6)
m&2&&A.c(b8)
b8[a6]=g}return b8}}
A.dL.prototype={
eE(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.length
if(0>=g)return A.a(h,0)
s=h[0]
if(1>=g)return A.a(h,1)
r=h[1]
for(h=i.b,g=h.length,q=g-1,p=1;p<g;++p,r=n,s=o){e=p/q
o=i.bj(e,0)
n=i.bj(e,1)
m=o-s
l=n-r
k=Math.sqrt(m*m+l*l)
j=h[p-1]
j=A.di(j+(isFinite(k)?k:0))
h.$flags&2&&A.c(h)
h[p]=j}},
bj(a,b){var s,r,q,p,o,n=1-a,m=this.a,l=m.length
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
return A.di(n*n*n*s+r*n*a*q+r*a*a*p+a*a*a*m[o])},
er(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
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
o=B.d.gai(s)*a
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
s=h.bj(i,0)
b.$flags&2&&A.c(b)
r=b.length
if(0>=r)return A.a(b,0)
b[0]=s
s=h.bj(i,1)
b.$flags&2&&A.c(b)
if(1>=r)return A.a(b,1)
b[1]=s}}
A.dq.prototype={
e3(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=J.V(i)
switch(A.i(A.a_(h.h(i,0)))){case 0:s=h.h(i,1)==null?null:A.E(h.h(i,1))
r=A.i(A.a_(h.h(i,2)))
r=new A.dJ([0,A.ax(h.h(i,3)),s,0,r])
i=r
break
case 1:s=A.E(h.h(i,1))
i=new A.c5([1,t.w.a(h.h(i,2)),s,A.ax(h.h(i,3))])
break
case 2:s=A.i(A.a_(h.h(i,1)))
r=A.E(h.h(i,2))
q=A.E(h.h(i,3))
p=A.a_(h.h(i,4))
o=A.i(A.a_(h.h(i,5)))
n=A.i(A.a_(h.h(i,6)))
m=A.i(A.a_(h.h(i,7)))
l=A.i(A.a_(h.h(i,8)))
n=new A.dD([2,q,r,p,o,m,A.ax(h.h(i,9)),s,l,n])
i=n
break
case 5:s=A.i(A.a_(h.h(i,1)))
r=A.E(h.h(i,2))
q=A.E(h.h(i,3))
p=A.i(A.a_(h.h(i,4)))
o=A.i(A.a_(h.h(i,5)))
n=A.a_(h.h(i,6))
m=A.a_(h.h(i,7))
l=A.i(A.a_(h.h(i,8)))
k=A.i(A.a_(h.h(i,9)))
j=A.i(A.a_(h.h(i,10)))
l=new A.dE([5,q,r,m,k,A.ax(h.h(i,11)),s,n,o,p,j,l])
i=l
break
case 4:i=B.ap
break
default:i=A.C(B.T)}return i}}
A.j8.prototype={
$1(a){var s,r=this.a,q=r.a
if(q==null)return r.a=A.ei(Math.max(65536,a))
if(q.gt().length<a){s=Math.max(65536,q.gt().length)
while(s<a)s*=2
r.b=0
q.ae(s,0)}return q},
$S:72}
A.ja.prototype={
$3(a,b,c){var s=$.a1,r=$.cL
return new A.aM(this.a.gcs()-a,s-b.a-c,r-b.b)},
$S:73}
A.j9.prototype={
$1(a){var s,r=this.b
if(r.gt().length<a){s=Math.max(65536,r.gt().length)
while(s<a)s*=2
this.a.b=0
r.ae(s,0)}},
$S:18}
A.jb.prototype={
$1(a){return A.cs(this.a.gt(),0,a)},
$S:75}
A.jc.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gt().length<=262144){s=q.a.a
s=s==null?null:s.gt().length
r=(s==null?0:s)>262144}else r=!0
if(!r){q.a.b=0
return}if(a<=65536){s=q.a
if(++s.b>=16){s.b=0
if(p.gt().length>262144)p.ae(65536,0)
p=s.a
p=p==null?null:p.gt().length
if((p==null?0:p)>262144)s.a.ae(65536,0)}}else q.a.b=0},
$S:18}
A.jk.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n=this.a,m=n.D(0,a)
if(m==null)return
n.m(0,a,m)
n=this.b
s=n.h(0,a)
r=(s==null?0:s)+1
n.m(0,a,r)
n=this.c
q=n.h(0,a)
if(q==null){q=A.S(t.N,t.B)
n.m(0,a,q)}p=d?1:c
o=q.h(0,b)
q.m(0,b,new A.dG(r,o==null?p:Math.max(o.b,p)))
if(q.gp(q)>1)q.b8(0,new A.jl(b,r))},
$S:19}
A.jl.prototype={
$2(a,b){A.E(a)
t.B.a(b)
return a!==this.a&&this.b-b.a>32},
$S:77}
A.je.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n,m=this,l=m.a
if(!l.aD(a))return
s=m.b
r=s.h(0,a)
if(r!=null&&r.gaJ(r))for(q=r.ge5(),q=q.gG(q),p=m.c;q.u();){o=q.gC()
if(!p.ea(o.a,o.b.b))return}else{q=d?1:c
if(!m.c.ea(b,q))return}s.D(0,a)
m.d.D(0,a)
n=l.D(0,a)
if(n==null)return
m.e.cF(n)},
$S:19}
A.jd.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.D(0,a)
if(j!=null)l.b.cF(j)
s=l.c
s.D(0,a)
r=l.d
r.D(0,a)
l.e.D(0,a)
for(q=l.b,p=A.p(k).i("a3<1>");k.a>=24;){o=new A.a3(k,p).gG(0)
if(!o.u())A.C(A.aV())
n=o.gC()
m=k.D(0,n)
m.toString
s.D(0,n)
r.D(0,n)
q.cF(m)}k.m(0,a,b)},
$S:78}
A.jj.prototype={
$2(a,b){var s=this.a.h(0,b),r=s==null?new A.dH(3,b,a):new A.c4(1,s,a)
this.b.al(r)},
$S:79}
A.jf.prototype={
$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=this,k5=null
try{h6={}
h7=k6>=0
if(h7&&0!==k7){k4.a.al(new A.cD(5,l3,k4.b.at))
return}s=l5>1?1:0
h8=s
if(typeof h8!=="number")return A.o(h8)
r=l5*l1+(l5-1)*h8
h8=r
if(typeof h8!=="number")return A.o(h8)
q=l8*h8
p=l8*l1
h8=p
if(typeof h8!=="number")return h8.au()
h6.a=null
o=null
o=null
k4.c.$1(q)
n=0
h6.b=0
h6.c=-1
m=0
l=0
k=0
j=new Uint8Array(l5)
h8=t.S
i=A.b6(l5,0,!1,h8)
h=A.b6(l5,0,!1,h8)
g=A.b6(l5,0,!1,h8)
f=A.b6(l5,!1,!1,t.y)
e=A.b6(l5,0,!1,h8)
d=A.b6(l5,0,!1,h8)
c=A.b6(l5,0,!1,h8)
b=A.b6(l5,0,!1,h8)
h6.d=0
h6.e=-1
h6.f=!1
h6.r=l8
h6.w=l1
h6.x=h6.y=-1
h9=k4.d
a=new A.jh(h6,f,h,g,e,d,c,b,i,h9,p)
a0=new A.jg(h6,a,i,h,g,f,e,d,c,b)
a1=null
a2=null
a3=null
k4.e.$4$poster(k8,k9,l7,l2)
i0=k4.b;++i0.ay
try{a4=0
i1=k4.x
i2=k4.y
i3=k4.z
i4=k4.Q
i5=!l2
i6=k4.r
i7=0!==k7
i8=t.a
i9=l7>1
for(;;){j0=a4
if(typeof j0!=="number")return j0.aa()
if(!(j0<l5))break
A:{if(h7&&i7){k4.a.al(new A.cD(5,l3,i0.at))
k4.f.$1(q)
return}j0=a4
if(typeof j0!=="number")return A.o(j0)
a5=A.pu(l6+j0,l7,l0)
j0=a2
a6=j0==null?k5:J.D(j0,a5)
if(a6!=null){J.b5(j,a4,a6);++h6.b
break A}j0=h6.d
j1=s
if(typeof j1!=="number")return A.o(j1)
a7=j0*(l1+j1)
j1=a7
if(typeof j1!=="number")return j1.T()
a8=j1*l8
a9=h9.ew(0,a8,p)
j1=a9
j0=j1.c
if(j0!=null){j2=i8.a(A.q($.k.memory).buffer)
j3=j1.b
j0=new Uint32Array(j2,j0,j3)}else{j0=j1.d
j0.toString}b0=A.cs(j0,0,k5)
b1=i0.bL(b0,k9,a5,l1,l2,l7,l8)
if(b1){++h6.b
j0=i0.ch
j1=i0.CW
j2=i0.cy
j4=i0.db
j5=i0.dx
b2=a0.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(j0,j1,a8,j2,i0.dy,i0.fr,j4,j5)
J.b5(j,a4,b2)
j5=a2
if(j5==null){j6=A.S(h8,h8)
a2=j6
j0=j6}else j0=j5
J.b5(j0,a5,b2)
break A}if(a1==null)a1=i6.D(0,k8)
if(a1==null){k4.w.$2(l3,k8)
return}i6.m(0,k8,a1)
j7=!1
if(i5)if(i9){j0=a1.a.d
j0===$&&A.ac()
if(Math.abs(l4-j0)<1e-9){j0=a5
if(typeof j0!=="number")return j0.aX()
if(j0>=0){j0=a5
if(typeof j0!=="number")return j0.aa()
j0=j0<l7}else j0=j7}else j0=j7
j7=j0}b3=j7
if(b3){j0=a1
j1=A.i(a5)
j8=j0.a.dX(j1,l7)}else j8=a5
b4=j8
if(!J.l(b4,a5)){b5=new A.ji(h6,i0,k9,l8,l1,l7,l2,b4,a5,i1)
j0=a3
j9=j0==null?k5:J.D(j0,b4)
if(j9==null){j0=a2
j9=j0==null?k5:J.D(j0,b4)}b6=j9
if(b6!=null){b7=J.D(i,b6)
b8=null
j0=h9.c
if(j0!=null){j1=i8.a(A.q($.k.memory).buffer)
j3=h9.b
j0=new Uint32Array(j1,j0,j3)}else{j0=h9.d
j0.toString}j1=b7
j2=p
if(typeof j1!=="number")return j1.S()
if(typeof j2!=="number")return A.o(j2)
b8=A.cs(j0,b7,j1+j2)
j2=b8
j1=J.D(f,b6)
j0=J.D(e,b6)
j4=J.D(d,b6)
b5.$2(j2,new A.aN([j1,J.D(c,b6),J.D(b,b6),j0,j4]))
J.b5(j,a4,b6)
j4=a2
if(j4==null){j6=A.S(h8,h8)
a2=j6
j0=j6}else j0=j4
J.b5(j0,a5,b6)
break A}if(i0.bL(b0,k9,b4,l1,l2,l7,l8)){b9=i0.ch
c0=i0.CW
j0=i0.cy
j1=i0.db
j2=i0.dx
c1=new A.aN([j0,i0.dy,i0.fr,j1,j2])
b5.$2(b0,c1)
j2=c1.a[0]
j1=c1.a[3]
j0=c1.a[4]
c2=a0.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(b9,c0,a8,j2,c1.a[1],c1.a[2],j1,j0)
J.b5(j,a4,c2)
j0=a2
if(j0==null){j6=A.S(h8,h8)
a2=j6
j0=j6}J.b5(j0,a5,c2)
j0=a3
if(j0==null){k0=A.S(h8,h8)
a3=k0
j0=k0}J.b5(j0,b4,c2)
break A}}j0=b4
if(typeof j0!=="number")return A.o(j0)
c3=l4+j0
j0=a9
j0.toString
c4=j0
c5=i2.gcs()
c6=new A.cB($.a1,$.cL)
c7=0
A.lF(a1.a,c3,c4,l8,l1,i3,k5)
c8=i4.$3(c5,c6,c7)
j0=m
j1=c8.a
if(typeof j0!=="number")return j0.S()
m=j0+j1
j1=l
j0=c8.b
if(typeof j1!=="number")return j1.S()
l=j1+j0
j0=k
j1=c8.c
if(typeof j0!=="number")return j0.S()
k=j0+j1
j1=n
if(typeof j1!=="number")return j1.S()
n=j1+1
j1=c4
j0=j1.c
if(j0!=null){j2=i8.a(A.q($.k.memory).buffer)
j3=j1.b
j0=new Uint32Array(j2,j0,j3)}else{j0=j1.d
j0.toString}c9=A.pb(j0,l8,l1)
d0=null
j0=a9
j1=j0.c
if(j1!=null){j2=i8.a(A.q($.k.memory).buffer)
j3=j0.b
j0=new Uint32Array(j2,j1,j3)}else{j0=j0.d
j0.toString}d0=A.cs(j0,0,k5)
d1=i0.bP(c9,k9,b4,l1,l2,i1,d0,l7,l8)
if(d1.a[2]>h6.c)h6.c=d1.a[2]
if(!J.l(b4,a5)){d2=i0.bu(k9,b4,l1,l2,a5,l7,l8)
if(d2.a[1]>h6.c)h6.c=d2.a[1]}j0=d1.a[3]
j1=d1.a[4]
j2=c9.a[0]
j4=c9.a[3]
j5=c9.a[4]
d3=a0.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(j0,j1,a8,j2,c9.a[1],c9.a[2],j4,j5)
J.b5(j,a4,d3)
j5=a2
if(j5==null){j6=A.S(h8,h8)
a2=j6
j0=j6}else j0=j5
J.b5(j0,a5,d3)
if(b3){j0=a3
if(j0==null){k0=A.S(h8,h8)
a3=k0
j0=k0}J.b5(j0,b4,d3)}}j0=a4
if(typeof j0!=="number")return j0.S()
a4=j0+1}}finally{i0.hk()}if(!h6.f){g5=new Uint8Array(0)
g6=n
h0=h6.b
h1=h6.c
i0=i0.at
h3=m
h4=l
k4.a.al(new A.cA([4,h0,0,0,0,0,h1,k9,0,0,k,h4,g5,h3,l3,null,l5,0,l6,0,0,0,g6,i0]))
k4.f.$1(q)
k4.as.$4$poster(k8,k9,l7,l2)
return}d4=Math.max(0,h6.r-1)
d5=Math.max(0,h6.w-1)
h7=Math.min(l8,h6.y+2)
h8=d4
if(typeof h8!=="number")return A.o(h8)
d6=h7-h8
h8=Math.min(l1,h6.x+2)
h7=d5
if(typeof h7!=="number")return A.o(h7)
d7=h8-h7
d8=l8<=64?8:16
d9=l1<=64?8:16
h7=d6
h8=d8
if(typeof h7!=="number")return h7.S()
if(typeof h8!=="number")return A.o(h8)
i1=d8
if(typeof i1!=="number")return A.o(i1)
i1=B.c.a0(h7+h8-1,i1)
h8=d8
if(typeof h8!=="number")return A.o(h8)
e0=Math.min(l8,i1*h8)
h8=d7
i1=d9
if(typeof h8!=="number")return h8.S()
if(typeof i1!=="number")return A.o(i1)
h7=d9
if(typeof h7!=="number")return A.o(h7)
h7=B.c.a0(h8+i1-1,h7)
i1=d9
if(typeof i1!=="number")return A.o(i1)
e1=Math.min(l1,h7*i1)
h7=d4
h8=e0
if(typeof h7!=="number")return h7.S()
if(typeof h8!=="number")return A.o(h8)
if(h7+h8>l8){h7=e0
if(typeof h7!=="number")return A.o(h7)
d4=l8-h7}h7=d5
h8=e1
if(typeof h7!=="number")return h7.S()
if(typeof h8!=="number")return A.o(h8)
if(h7+h8>l1){h7=e1
if(typeof h7!=="number")return A.o(h7)
d5=l1-h7}h7=h6.d
e2=h7>1?1:0
h8=e1
if(typeof h8!=="number")return A.o(h8)
i1=e2
if(typeof i1!=="number")return A.o(i1)
e3=h7*h8+(h7-1)*i1
i1=e0
h8=e3
if(typeof i1!=="number")return i1.T()
if(typeof h8!=="number")return A.o(h8)
e4=i1*h8
h8=e4
if(typeof h8!=="number")return h8.au()
e5=h8<<2>>>0
e6=h7===l5
if(e6){e7=0
for(;;){h7=e7
if(typeof h7!=="number")return h7.aa()
if(!(h7<l5))break
if(J.D(j,e7)!==e7){e6=!1
break}h7=e7
if(typeof h7!=="number")return h7.S()
e7=h7+1}}e8=e6?k5:j
e9=J.l(d4,0)&&J.l(d5,0)&&J.l(e0,l8)&&J.l(e1,l1)&&h6.d===l5
f0=null
if(e9){h7=e2
if(typeof h7!=="number")return h7.aY()
if(h7>0){f1=1
h7=t.a
for(;;){h8=f1
i1=h6.d
if(typeof h8!=="number")return h8.aa()
if(!(h8<i1))break
h8=f1
i1=e2
if(typeof i1!=="number")return A.o(i1)
if(typeof h8!=="number")return h8.T()
f2=(h8*(l1+i1)-1)*l8
h8=h9.c
if(h8!=null){i1=h7.a(A.q($.k.memory).buffer)
j3=h9.b
h8=new Uint32Array(i1,h8,j3)}else{h8=h9.d
h8.toString}i1=f2
if(typeof i1!=="number")return i1.S()
B.k.ag(h8,f2,i1+l8,0)
h8=f1
if(typeof h8!=="number")return h8.S()
f1=h8+1}}f0=new Uint8Array(A.b2(k4.at.$1(e4)))}else{f3=k4.ax.$1(e4)
f4=f3.gt()
f5=0
h7=t.a
for(;;){h8=f5
i1=h6.d
if(typeof h8!=="number")return h8.aa()
if(!(h8<i1))break
h8=f5
i1=e1
i2=e2
if(typeof i1!=="number")return i1.S()
if(typeof i2!=="number")return A.o(i2)
if(typeof h8!=="number")return h8.T()
i3=e0
if(typeof i3!=="number")return A.o(i3)
f6=h8*(i1+i2)*i3
h8=h9.c
if(h8!=null){i1=h7.a(A.q($.k.memory).buffer)
j3=h9.b
h8=new Uint32Array(i1,h8,j3)}else{h8=h9.d
h8.toString}A.p4(h8,J.D(i,f5),l8,f4,f6,e0,d4,d5,e0,e1)
h8=e2
if(typeof h8!=="number")return h8.aY()
if(h8>0){h8=f5
if(typeof h8!=="number")return h8.S()
h8=h8+1<h6.d}else h8=!1
if(h8){h8=f6
i1=e1
i2=e0
if(typeof i1!=="number")return i1.T()
if(typeof i2!=="number")return A.o(i2)
if(typeof h8!=="number")return h8.S()
f7=h8+i1*i2
i2=f7
i1=e0
if(typeof i2!=="number")return i2.S()
if(typeof i1!=="number")return A.o(i1)
J.mp(f4,f7,i2+i1,0)}h8=f5
if(typeof h8!=="number")return h8.S()
f5=h8+1}f0=new Uint8Array(A.b2(A.cs(f4,0,e4)))}f8=i0.w
f9=2654435769
g0=2246822507
if(f8){g1=0
for(;;){h7=g1
h8=h6.d
if(typeof h7!=="number")return h7.aa()
if(!(h7<h8))break
g2=J.D(h,g1)
g3=J.D(g,g1)
if(J.l(g2,0)&&J.l(g3,0)){f8=!1
break}g4=A.ku(f9,g0,g2,g3)
g5=null
g6=null
g5=g4.a
g6=g4.b
f9=g5
g0=g6
h7=g1
if(typeof h7!=="number")return h7.S()
g1=h7+1}}g7=null
g8=null
if(!f8){g7=0
g8=0}else{g5=f9
g6=g0
h7=d4
if(typeof h7!=="number")return h7.bM()
h8=d5
if(typeof h8!=="number")return h8.bM()
h9=e0
if(typeof h9!=="number")return h9.bM()
i1=e1
if(typeof i1!=="number")return i1.bM()
g9=A.ku(g5,g6,(h7&65535|(h8&65535)<<16)>>>0,(h9&65535|(i1&65535)<<16)>>>0)
h0=null
h1=null
h0=g9.a
h1=g9.b
f9=h0
g0=h1
h1=f9
h0=g0
i1=h6.d
k1=h1^i1
k2=h0+A.L(i1,2654435761)>>>0
k1=A.L((k1^k1>>>15)>>>0,2246822519)
k1=(k1^k1>>>13)>>>0
k2=A.L((k2^k2>>>16)>>>0,3266489917)
k2=(k2^k2>>>15)>>>0
h2=new A.W(k1,k1===0&&k2===0?1:k2)
h3=null
h4=null
h3=h2.a
h4=h2.b
g7=h3
g8=h4}g5=n
g6=h6.b
h0=h6.c
i0=i0.at
h1=m
h3=l
h4=k
h7=d4
h8=d5
h9=h6.d
k4.a.al(new A.cA([4,g6,e1,e0,h7,h8,h0,k9,g7,g8,h4,h3,f0,h1,l3,e8,l5,e3,l6,e0,e5,h9,g5,i0]))
k4.f.$1(q)
k4.as.$4$poster(k8,k9,l7,l2)}catch(k3){h5=A.ao(k3)
k4.a.al(new A.c4(1,J.bR(h5),l3))}},
$S:80}
A.jh.prototype={
$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(a4)return a0.a.e
if(a1===0&&a2===0)return-1
s=0
p=a0.a
o=a0.z
n=a0.y
m=a0.x
l=a0.b
k=a0.c
j=a0.d
i=a0.e
h=a0.f
g=a0.r
f=a0.w
e=t.a
for(;;){d=s
c=p.d
if(typeof d!=="number")return d.aa()
if(!(d<c))break
A:{if(B.a.h(l,s)||B.a.h(k,s)!==a1||B.a.h(j,s)!==a2||B.a.h(i,s)!==a7||B.a.h(h,s)!==a8||B.a.h(g,s)!==a5||B.a.h(f,s)!==a6)break A
r=B.a.h(m,s)
d=n.c
if(d!=null){c=e.a(A.q($.k.memory).buffer)
b=n.b
d=new Uint32Array(c,d,b)}else{d=n.d
d.toString}c=n.c
if(c!=null){a=e.a(A.q($.k.memory).buffer)
b=n.b
c=new Uint32Array(a,c,b)}else{c=n.d
c.toString}q=A.ps(d,r,c,a3,o)
if(q)return s}d=s
if(typeof d!=="number")return d.S()
s=d+1}return-1},
$S:20}
A.jg.prototype={
$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h){var s,r=this,q=r.b.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h),p=q
if(typeof p!=="number")return p.aX()
if(p>=0)return q
p=r.a
s=p.d++
B.a.m(r.c,s,c)
B.a.m(r.d,s,a)
B.a.m(r.e,s,b)
B.a.m(r.f,s,d)
B.a.m(r.r,s,g)
B.a.m(r.w,s,h)
B.a.m(r.x,s,e)
B.a.m(r.y,s,f)
if(d){if(p.e<0)p.e=s}else{p.f=!0
if(g<p.r)p.r=g
if(h<p.w)p.w=h
if(e>p.y)p.y=e
if(f>p.x)p.x=f}return s},
$S:20}
A.ji.prototype={
$2(a,b){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=r.f,l=r.r,k=r.x,j=q.bu(p,r.w,n,l,k,m,o)
if(j.a[0]){q=r.a
if(j.a[1]>q.c)q.c=j.a[1];++q.b}else{s=q.bP(b,p,k,n,l,r.y,a,m,o)
q=r.a
if(s.a[2]>q.c)q.c=s.a[2];++q.b}},
$S:82}
A.j6.prototype={
$1(i3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1=this,i2=null
A:{if(i3==null){b1=i1.b
b1.cn()
b1.dZ()
i1.c.j(0)
i1.d.j(0)
i1.e.j(0)
i1.f.a1()
i1.r.a1()
b1=i1.a
b2=b1.a
if(b2!=null)b2.a1()
b1.a=null
b2=b1.e
if(b2!=null)b2.a1()
b1.e=null
i1.w.a.cm()
A.q(v.G.self).close()
return}b3=t.am.b(i3)
b4=i2
b5=i2
b6=i2
b7=i2
b1=!1
if(b3){b2=i3.a
b8=b2[0]
if(0===b8){b9=b2[2]
if(t.dk.b(b9)){A.ib(b9)
c0=b2[3]
if(A.n(c0)){A.i(c0)
c1=b2[4]
if(A.n(c1)){A.i(c1)
c2=b2[1]
b1=A.aR(c2)
if(b1){A.ax(c2)
b7=c2}b6=c1}b5=c0}b4=b9}}}else b8=i2
if(b1){b1=i1.b
b1.b=A.i(b6)
b1.fp(0)
b1.shH(b5)
b1.shb(b7)
b1.eu(b4)
break A}c3=t.hh.b(i3)
c4=i2
c5=i2
c6=!1
if(c3){if(b3)b1=b8
else{b8=A.O()
b1=b8
b3=!0}c4=1===b1
b1=c4
if(b1){c5=A.O()
c6=!0}}s=null
r=null
q=null
b1=!1
if(t.E.b(i3)){c7=!0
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
b1=A.aR(d0)
if(b1)q=A.ax(d0)}}}}if(b1){try{p=null
if(J.ap(r)>=2&&J.D(r,0)===31&&J.D(r,1)===139)throw A.f(B.N)
p=r
b1=s
b2=p
c9=A.jM(new A.e6(q))
d1=A.oO(b2)
d2=new Float32Array(256)
d3=new Float64Array(64)
d4=b2.length
d5=new A.hQ(b2,d4,!d1,d2,d3)
if(d4>=3&&b2[0]===239&&b2[1]===187&&b2[2]===191)d5.d=3
d5.V()
d6=d5.c7(i2)
d5.V()
b2=d5.d
if(b2!==d4)A.C(A.G("Unexpected trailing character at "+b2,i2,i2))
if(!t.P.b(d6))A.C(B.U)
b2=$.kn()
b2.$ti.i("1?").a(d1)
b2.a.set(d6,d1)
c9.ha(d6)
i1.x.$2(b1,new A.cq(c9))}catch(d7){o=A.ao(d7)
b1=i1.y
if(b1.a>=24)b1.D(0,new A.a3(b1,A.p(b1).i("a3<1>")).ga4(0))
b1.m(0,s,J.bR(o))}break A}d8={}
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
if(t.eS.b(i3)){c7=!0
if(b3)d4=b8
else{b8=i3.a[0]
d4=b8
b3=!0}f0=2===d4
if(f0){d4=i3.a
d9=d4[7]
e1=A.n(d9)
if(e1){A.i(d9)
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
if(typeof f1=="number"){n=A.a_(f1)
f2=d4[4]
e3=A.n(f2)
if(e3){m=A.i(f2)
e2=d4[9]
e5=A.n(e2)
if(e5){A.i(e2)
l=e2
e4=d4[5]
e7=A.n(e4)
if(e7){A.i(e4)
k=e4
e6=d4[8]
e9=A.n(e6)
if(e9){A.i(e6)
d8.e=e6
e8=d4[6]
b1=A.aR(e8)
if(b1){A.ax(e8)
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
if(typeof b1!=="number")return b1.T()
if(typeof d4!=="number")return A.o(d4)
j=b1*d4
d4=j
if(typeof d4!=="number")return d4.au()
i=d4<<2>>>0
h=null
i1.Q.$1(j)
d4=i1.as
h=d4.$1(j)
b1=i1.b
f3=l
f4=k
f5=m
g=b1.bL(h,b2,f5,f4,d3,d2,f3)
f=new A.j7(d8,i1.w,b1,i,i1.at,j,i1.ax)
if(g){f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(h,-1,b1.ch,b1.CW,0,0,0,!1)
return}b2=i1.c
e=b2.D(0,c9)
if(e==null){i1.ay.$2(d8.c,d8.a)
return}b2.m(0,d8.a,e)
f6=!1
if(!d8.d)if(d8.e>1){b2=e.a
if(b2.gB()||b2.ay!=null){b2=n
c9=m
if(typeof b2!=="number")return b2.af()
if(typeof c9!=="number")return A.o(c9)
d2=e.a.d
d2===$&&A.ac()
if(Math.abs(b2-c9-d2)<1e-9){b2=m
if(typeof b2!=="number")return b2.aX()
if(b2>=0){b2=m
c9=d8.e
if(typeof b2!=="number")return b2.aa()
c9=b2<c9
b2=c9}else b2=f6}else b2=f6}else b2=f6
f6=b2}d=f6
if(d){b2=m
c9=d8.e
A.i(b2)
f7=e.a.dX(b2,c9)}else f7=m
c=f7
if(!J.l(c,m)){b2=d8.b
c9=l
d2=k
d3=d8.e
f3=d8.d
c9=b1.bL(h,b2,c,d2,f3,d3,c9)
b2=c9}else b2=!1
if(b2){b2=d8.b
c9=l
d2=k
d3=d8.e
b=b1.bu(b2,c,d2,d8.d,m,d3,c9)
a=b.a[0]?b.a[2]:b1.ch
a0=b.a[0]?b.a[3]:b1.CW
b1=h
b2=b.a[1]>0?b.a[1]:-1
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a,a0,0,0,0,!1)
return}if(!J.l(c,m)){b2=e.a.d
b2===$&&A.ac()
c9=c
if(typeof c9!=="number")return A.o(c9)
f8=b2+c9}else f8=n
a1=f8
a2=i1.ch.gcs()
a3=new A.cB($.a1,$.cL)
a4=0
b2=l
c9=k
A.lF(e.a,a1,i1.r,b2,c9,i1.f,i2)
a5=i1.CW.$3(a2,a3,a4)
a6=null
a6=d4.$1(j)
d4=d8.b
c9=l
b2=k
d2=d8.e
a7=b1.ez(d4,c,b2,d8.d,i1.cx,a6,d2,c9)
a8=a7.a[2]
if(!J.l(c,m)){b2=d8.b
c9=l
d2=k
d3=d8.e
a9=b1.bu(b2,c,d2,d8.d,m,d3,c9)
b1=a9.a[1]
b2=a8
if(typeof b2!=="number")return A.o(b2)
if(b1>b2)a8=a9.a[1]}b1=a6
b2=a8
c9=a5.a
d2=a5.b
d3=a5.c
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a7.a[3],a7.a[4],d3,d2,c9,!0)}catch(d7){b0=A.ao(d7)
i1.w.al(new A.c4(1,J.bR(b0),d8.c))}break A}f9=i2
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
if(t.a8.b(i3)){c7=!0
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
f0=h5}if(A.n(b2)){if(f0)b2=d9
else{d9=i3.a[6]
b2=d9
f0=h5}A.i(b2)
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
g2=A.n(f9)
if(g2){A.i(f9)
g1=d3[8]
g4=A.n(g1)
if(g4){A.i(g1)
g3=d3[7]
g6=typeof g3=="number"
if(g6){A.a_(g3)
g5=d3[3]
if(typeof g5=="number"){A.a_(g5)
if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}if(A.n(d4)){if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}A.i(d4)
if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}if(A.n(f3)){if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}A.i(f3)
if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}if(A.n(f4)){if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}A.i(f4)
if(e9)b1=e8
else{e8=d3[5]
b1=e8
e9=i0}b1=A.aR(b1)
if(b1){if(e9)d3=e8
else{e8=d3[5]
d3=e8
e9=i0}A.ax(d3)
h4=d3}h3=f4}k=f3}l=d4}h2=g5}h1=g3}h0=g1}g9=f9}s=d2}g8=c9}g7=b2}}}if(b1){i1.cy.$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(-1,0,s,g8,h2,k,h4,g7,h1,h0,g9,h3,l)
break A}if(t.bx.b(i3)){h6=!0
if(b3)b1=b8
else{b8=A.O()
b1=b8
b3=!0}if(6===b1){if(f0)b1=d9
else{d9=A.O()
b1=d9
f0=!0}if(A.n(b1)){A.i(f0?d9:A.O())
if(e1)b1=e0
else{e0=A.O()
b1=e0
e1=h6}if(typeof b1=="string"){if(e1)b1=e0
else{e0=A.O()
b1=e0
e1=h6}A.E(b1)
if(c6)b1=c5
else{c5=A.O()
b1=c5
c6=!0}if(typeof b1=="string"){A.E(c6?c5:A.O())
if(g0)b1=f9
else{f9=A.O()
b1=f9
g0=!0}if(A.n(b1)){A.i(g0?f9:A.O())
if(g2)b1=g1
else{g1=A.O()
b1=g1
g2=!0}if(A.n(b1)){A.i(g2?g1:A.O())
if(g4)b1=g3
else{g3=A.O()
b1=g3
g4=!0}if(typeof b1=="number"){A.a_(g4?g3:A.O())
if(g6)b1=g5
else{g5=A.O()
b1=g5
g6=!0}if(typeof b1=="number"){A.a_(g6?g5:A.O())
if(e3)b1=e2
else{e2=A.O()
b1=e2
e3=!0}if(A.n(b1)){A.i(e3?e2:A.O())
if(e5)b1=e4
else{e4=A.O()
b1=e4
e5=!0}if(A.n(b1)){A.i(e5?e4:A.O())
if(e7)b1=e6
else{e6=A.O()
b1=e6
e7=!0}if(A.n(b1)){A.i(e7?e6:A.O())
if(e9)b1=e8
else{e8=A.O()
b1=e8
e9=!0}if(A.aR(b1)){A.ax(e9?e8:A.O())
A.O()}}}}}}}}}}}}}g8=i2
b1=!1
if(t.bn.b(i3)){if(b3)b2=b8
else{b8=A.O()
b2=b8
b3=!0}if(3===b2){if(e1)b1=e0
else{e0=A.O()
b1=e0
e1=!0}b1=typeof b1=="string"
if(b1)g8=A.E(e1?e0:A.O())}}if(b1){b1=i1.b
b1.hg(g8)
b1.hn(g8)
for(b2=i1.d,b2=new A.as(b2,b2.r,b2.e,A.p(b2).i("as<2>"));b2.u();)b2.d.D(0,g8)
i1.w.al(new A.cC(2,g8,b1.at))
break A}if(t.dn.b(i3))b1=4===(b3?b8:i3.a)
else b1=!1
if(b1){b1=i1.b
b1.dZ()
b1.cn()
b1.cP()
i1.c.j(0)
i1.d.j(0)
i1.e.j(0)
i1.y.j(0)
b2=i1.f
b2.ei()
b2.em(!0)
b2=i1.cx
b2.c=0
if(b2.b.length>131072)b2.b=new Uint8Array(131072)
i1.a.b=0
b2=i1.r
if(b2.gt().length>65536)b2.ae(65536,0)
i1.w.al(new A.cC(2,"",b1.at))}}},
$S:83}
A.j7.prototype={
$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(a,b,c,d,e,f,g,h){var s=this,r=new Uint8Array(A.b2(a)),q=s.c.at,p=s.a
s.b.al(new A.dF([0,b,p.b,c,d,e,f,r,g,p.c,s.d,h,q]))
s.e.$1(s.f)
s.r.$4$poster(p.a,p.b,p.e,p.d)},
$S:84}
A.j0.prototype={
ep(b9){var s=0,r=A.io(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$$1=A.iM(function(c0,c1){if(c0===1){p.push(c1)
s=q}for(;;)switch(s){case 0:q=3
a7=o.a
s=!a7.a?6:8
break
case 6:a8=b9.a
a9=J.V(a8)
if(A.i(A.a_(a9.h(a8,0)))!==-1)throw A.f(B.M)
q=10
s=13
return A.c7(A.eX(A.q(A.q(v.G.self).fetch(A.E(a9.h(a8,1)))),t.m),$async$$1)
case 13:n=c1
s=A.ax(n.ok)?14:15
break
case 14:b7=A
b8=A
s=17
return A.c7(A.eX(A.q(n.arrayBuffer()),t.a),$async$$1)
case 17:s=16
return A.c7(b7.iX(b8.jD(c1,0,null)),$async$$1)
case 16:case 15:q=3
s=12
break
case 10:q=9
b4=p.pop()
s=12
break
case 9:s=3
break
case 12:A.px(o.b)
a7.a=!0
m=null
l=null
a7=$.k
k=A.iQ([-2,a7!=null])
m=k.a
l=k.b
A.q(v.G.self).postMessage(m,l)
s=7
break
case 8:j=b9.e3()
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
if(t.E.b(i))if(1===i.a[0]){if(g)a8=h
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
a8=b3}if(A.aR(a8)){if(c)a7=d
else{c=!0
b3=i.a[3]
d=b3
a7=b3}a0=A.ax(a7)
a7=J.ap(a)>=2&&J.D(a,0)===31&&J.D(a,1)===139}}}}s=a7?18:19
break
case 18:q=21
s=24
return A.c7(A.eS(a,16777216),$async$$1)
case 24:a1=c1
j=new A.c5([1,a1,b,a0])
q=3
s=23
break
case 21:q=20
b5=p.pop()
a2=A.ao(b5)
j=new A.c5([1,new Uint8Array(A.b2(B.J.hc("!gzip:"+A.A(a2)))),b,a0])
s=23
break
case 20:s=3
break
case 23:case 19:o.b.a.l(0,j)
case 7:q=1
s=5
break
case 3:q=2
b6=p.pop()
a3=A.ao(b6)
a4=null
a5=null
a6=A.iQ([-3,A.A(a3)])
a4=a6.a
a5=a6.b
A.q(v.G.self).postMessage(a4,a5)
s=5
break
case 2:s=1
break
case 5:return A.id(null,r)
case 1:return A.ic(p.at(-1),r)}})
return A.ie($async$$1,r)},
$1(a){return this.ep(a)},
$S:85}
A.j_.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
A.q(a)
try{m=t.a6.a(a.data)
s=new A.dq(m)
l=this.a
k=!1
if(l.a)if(A.i(A.a_(J.D(s.a,0)))===1){j=t.w
if(j.a(J.D(s.a,2)).length>=2){i=j.a(J.D(s.a,2))
if(0>=i.length)return A.a(i,0)
if(i[0]===31){j=j.a(J.D(s.a,2))
if(1>=j.length)return A.a(j,1)
j=j[1]===139}else j=k}else j=k
k=j}r=k
if(!l.a||l.b>0||r){++l.b
l.c=l.c.hU(new A.iZ(l,this.b,s),t.H)
return}this.c.a.l(0,s.e3())}catch(h){q=A.ao(h)
p=null
o=null
n=A.iQ([-3,A.A(q)])
p=n.a
o=n.b
A.q(v.G.self).postMessage(p,o)}},
$S:86}
A.iZ.prototype={
$1(a){var s=0,r=A.io(t.H),q=1,p=[],o=[],n=this
var $async$$1=A.iM(function(b,c){if(b===1){p.push(c)
s=q}for(;;)switch(s){case 0:q=2
s=5
return A.c7(n.b.$1(n.c),$async$$1)
case 5:o.push(4)
s=3
break
case 2:o=[1]
case 3:q=1;--n.a.b
s=o.pop()
break
case 4:return A.id(null,r)
case 1:return A.ic(p.at(-1),r)}})
return A.ie($async$$1,r)},
$S:87}
A.hc.prototype={
al(a){var s=A.p7(a)
A.q(v.G.self).postMessage(s.a,s.b)}};(function aliases(){var s=J.bz.prototype
s.eC=s.v})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u
s(J,"op","mQ",88)
r(A,"oC","n6",3)
q(A,"oX","nq",5)
q(A,"oY","nr",5)
q(A,"oZ","ns",5)
r(A,"lJ","oS",0)
s(A,"p0","oG",9)
r(A,"p_","oF",0)
p(A.K.prototype,"geZ","f_",9)
q(A,"kd","dV",1)
var m
o(m=A.eH.prototype,"ghV","E",44)
o(m,"gbc","cR",45)
o(m,"ghh","hi",46)
o(m,"ghE","hF",47)
o(m,"ghB","cC",48)
p(m=A.a9.prototype,"gh7","q",68)
n(m,"ghj","a3",0)
q(A,"py","aJ",60)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.e,null)
q(A.e,[A.jv,J.e8,A.df,J.bS,A.fS,A.R,A.bx,A.fx,A.m,A.bW,A.d0,A.dm,A.dp,A.aq,A.J,A.dv,A.bk,A.fH,A.fm,A.cT,A.dM,A.z,A.fc,A.d_,A.as,A.cZ,A.eb,A.dx,A.cu,A.fT,A.i5,A.eh,A.aW,A.eI,A.i3,A.i0,A.eA,A.aA,A.eD,A.bo,A.K,A.eB,A.dh,A.dN,A.eC,A.ds,A.bG,A.eE,A.b_,A.eN,A.fL,A.eL,A.br,A.M,A.e1,A.e3,A.i8,A.eR,A.el,A.dg,A.hd,A.ag,A.aH,A.aj,A.eO,A.fy,A.cr,A.e5,A.fl,A.e4,A.hU,A.c3,A.eM,A.f3,A.fd,A.aC,A.bh,A.aI,A.fh,A.hZ,A.fo,A.cq,A.fr,A.dw,A.af,A.bZ,A.d,A.bF,A.he,A.hW,A.eH,A.bp,A.N,A.aO,A.bK,A.cy,A.c6,A.ae,A.hJ,A.eG,A.a7,A.Z,A.aw,A.du,A.aD,A.by,A.a9,A.av,A.f6,A.cn,A.hQ,A.e6,A.fa,A.T,A.dL,A.dq,A.hc])
q(J.e8,[J.cV,J.cX,J.cY,J.cj,J.ck,J.ci,J.bU])
q(J.cY,[J.bz,J.w,A.bB,A.d8])
q(J.bz,[J.em,J.ct,J.bd])
r(J.e9,A.df)
r(J.f7,J.w)
q(J.ci,[J.cW,J.ea])
q(A.R,[A.bf,A.bm,A.ec,A.ey,A.eq,A.cQ,A.eF,A.aS,A.dk,A.ex,A.bD,A.e2])
q(A.bx,[A.e_,A.e0,A.ev,A.iU,A.iW,A.fO,A.fN,A.ig,A.hD,A.fz,A.ff,A.j4,A.j5,A.im,A.iF,A.ii,A.h9,A.ha,A.fX,A.fW,A.h4,A.h1,A.h_,A.h0,A.h7,A.h6,A.fZ,A.h8,A.ir,A.ia,A.ip,A.iq,A.i2,A.hb,A.hO,A.hM,A.hN,A.hP,A.hF,A.hH,A.hI,A.hG,A.hS,A.hR,A.i_,A.fE,A.fB,A.fD,A.j8,A.ja,A.j9,A.jb,A.jc,A.jk,A.je,A.jf,A.jh,A.jg,A.j6,A.j7,A.j0,A.j_,A.iZ])
q(A.e_,[A.j2,A.fp,A.fP,A.fQ,A.i1,A.hv,A.hz,A.hy,A.hx,A.hw,A.hC,A.hB,A.hA,A.fA,A.hY,A.hX,A.fR,A.hT,A.fM,A.iw,A.i7,A.i6,A.fk,A.fj,A.h3,A.fU,A.fV,A.hs,A.ht,A.hm,A.hn,A.ho,A.hp,A.hq,A.hr,A.hg,A.hi,A.hh,A.hu,A.hf,A.hk,A.hj,A.hl])
q(A.m,[A.v,A.bX,A.dl,A.dn,A.ez])
q(A.v,[A.ad,A.a3,A.bV,A.bg])
r(A.cS,A.bX)
q(A.ad,[A.a0,A.eK])
q(A.J,[A.cz,A.al,A.bI,A.b8])
r(A.dC,A.cz)
q(A.al,[A.dD,A.dE,A.dF,A.cA,A.bs,A.cE,A.c5,A.dI,A.cF,A.dJ,A.aN,A.bJ])
q(A.bI,[A.W,A.cB,A.dG])
q(A.b8,[A.aM,A.dH,A.cC,A.c4,A.cD])
q(A.bk,[A.cR,A.dK])
r(A.U,A.cR)
r(A.db,A.bm)
q(A.ev,[A.er,A.cg])
r(A.eQ,A.cQ)
q(A.z,[A.be,A.eJ])
q(A.e0,[A.f8,A.iV,A.ih,A.iN,A.hE,A.fe,A.fg,A.hL,A.iy,A.iz,A.iA,A.iB,A.iC,A.iD,A.ix,A.iE,A.fs,A.ft,A.fu,A.fv,A.iu,A.it,A.fY,A.h2,A.h5,A.jl,A.jd,A.jj,A.ji])
r(A.ah,A.be)
r(A.cl,A.bB)
q(A.d8,[A.ee,A.ai])
q(A.ai,[A.dy,A.dA])
r(A.dz,A.dy)
r(A.d6,A.dz)
r(A.dB,A.dA)
r(A.d7,A.dB)
q(A.d6,[A.cm,A.d2])
q(A.d7,[A.eg,A.d3,A.d5,A.ej,A.d9,A.da,A.bi])
r(A.cG,A.eF)
r(A.dr,A.eD)
r(A.cv,A.dN)
r(A.dP,A.dh)
r(A.cw,A.dP)
r(A.cx,A.ds)
r(A.c_,A.bG)
r(A.bq,A.dK)
r(A.bH,A.bq)
r(A.ed,A.e1)
q(A.e3,[A.f9,A.fK])
q(A.aS,[A.cp,A.e7])
q(A.du,[A.an,A.aL,A.b0])
r(A.fJ,A.ag)
s(A.dy,A.M)
s(A.dz,A.aq)
s(A.dA,A.M)
s(A.dB,A.aq)
s(A.cv,A.eC)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",j:"double",ay:"num",t:"String",r:"bool",aj:"Null",y:"List",e:"Object",am:"Map",X:"JSObject"},mangledNames:{},types:["~()","r(x)","b(b,b)","b()","r(ae)","~(~())","~(@)","aj(@)","aj()","~(e,aX)","@()","~(b,b)","r(a7)","r(@)","aU(@,d,aU?,b,b)","~(y<x>)","aU()","j(b)","~(b)","~(t,t,b{poster!r})","b({curFpHi!b,curFpLo!b,curSlotPxOffset!b,isEmpty!r,maxX!b,maxY!b,minX!b,minY!b})","T(b{dimensions:b})","r(e,bZ)","r(e,af<a9>)","r(e,af<j>)","r(bp,af<aI>)","b(b,b,b?,b?)","~(ae,av)","~(x,av)","aj(@,aX)","ar<~>()","~(b,@)","j(t,j)","aj(~())","~(@,b)","r()","aj(e,aX)","x(N)","~(e?,e?)","~(x)","~(t,@)","r(b)","@(@,t)","~(j)","T(T)","x(x)","aK(aK)","ae(ae)","a7(a7)","T()","c6()","N()","aO()","aw()","an()","aL()","b0()","aD()","Z()","bp()","b(b)","cy()","ae()","a7()","bF()","r(T)","~(j,j,j,j,j,j,j,j)","r(aK)","~(j,j)","~(b,b,b)","b(b,b,j)","j(j)","aI(b)","+(b,b,b)(b,+calls,copiedBytes(b,b),b)","r(a9,b)","aZ(b)","@(t)","r(t,+lastTouch,requiredFrames(b,b))","~(t,cq)","~(b,t)","~({cancelSlot!b,cancelToken!b,contentKey!t,entryKey!t,frameStep!j,height!b,poster!r,reqId!b,startFrame!j,stripCount!b,stripStart!b,totalFrames!b,width!b})","b(j,j,j)","~(aZ?,+isEmpty,maxX,maxY,minX,minY(r,b,b,b,b))","~(e?)","~({bytes!aZ,entryDiskBytes!b,fpHi!b,fpLo!b,geometryCopyBytes!b,kernelCalls!b,renderMicros!b,vectorRendered!r})","ar<~>(dq)","aj(X)","ar<~>(~)","b(@,@)","@(@)","bK()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;":a=>b=>b instanceof A.dC&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.W&&a.b(c.a)&&b.b(c.b),"2;calls,copiedBytes":(a,b)=>c=>c instanceof A.cB&&a.b(c.a)&&b.b(c.b),"2;lastTouch,requiredFrames":(a,b)=>c=>c instanceof A.dG&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.aM&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;contentKey,requestId":(a,b,c)=>d=>d instanceof A.dH&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;entryKey,workerRamBytes":(a,b,c)=>d=>d instanceof A.cC&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;message,requestId":(a,b,c)=>d=>d instanceof A.c4&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;requestId,workerRamBytes":(a,b,c)=>d=>d instanceof A.cD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bs&&A.b3(a,b.a),"4;bytes,contentKey,useSimd":a=>b=>b instanceof A.c5&&A.b3(a,b.a),"4;aliased,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cE&&A.b3(a,b.a),"5;":a=>b=>b instanceof A.dI&&A.b3(a,b.a),"5;deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes":a=>b=>b instanceof A.dJ&&A.b3(a,b.a),"5;compressedBytes,crc31,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cF&&A.b3(a,b.a),"5;isEmpty,maxX,maxY,minX,minY":a=>b=>b instanceof A.aN&&A.b3(a,b.a),"6;":a=>b=>b instanceof A.bJ&&A.b3(a,b.a),"10;contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width":a=>b=>b instanceof A.dD&&A.b3(a,b.a),"12;contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width":a=>b=>b instanceof A.dE&&A.b3(a,b.a),"13;entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes":a=>b=>b instanceof A.dF&&A.b3(a,b.a),"24;compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes":a=>b=>b instanceof A.cA&&A.b3(a,b.a)}}
A.nS(v.typeUniverse,JSON.parse('{"bd":"bz","em":"bz","ct":"bz","pM":"bB","cV":{"r":[],"F":[]},"cX":{"F":[]},"cY":{"X":[]},"bz":{"X":[]},"w":{"y":["1"],"v":["1"],"X":[],"m":["1"]},"e9":{"df":[]},"f7":{"w":["1"],"y":["1"],"v":["1"],"X":[],"m":["1"]},"bS":{"a5":["1"]},"ci":{"j":[],"ay":[],"bc":["ay"]},"cW":{"j":[],"b":[],"ay":[],"bc":["ay"],"F":[]},"ea":{"j":[],"ay":[],"bc":["ay"],"F":[]},"bU":{"t":[],"bc":["t"],"fn":[],"F":[]},"bf":{"R":[]},"v":{"m":["1"]},"ad":{"v":["1"],"m":["1"]},"bW":{"a5":["1"]},"bX":{"m":["2"],"m.E":"2"},"cS":{"bX":["1","2"],"v":["2"],"m":["2"],"m.E":"2"},"d0":{"a5":["2"]},"a0":{"ad":["2"],"v":["2"],"m":["2"],"ad.E":"2","m.E":"2"},"dl":{"m":["1"],"m.E":"1"},"dm":{"a5":["1"]},"dn":{"m":["1"],"m.E":"1"},"dp":{"a5":["1"]},"dC":{"cz":[],"J":[]},"dD":{"al":[],"J":[]},"dE":{"al":[],"J":[]},"dF":{"al":[],"J":[]},"W":{"bI":[],"J":[]},"cA":{"al":[],"J":[]},"cB":{"bI":[],"J":[]},"dG":{"bI":[],"J":[]},"aM":{"b8":[],"J":[]},"dH":{"b8":[],"J":[]},"cC":{"b8":[],"J":[]},"c4":{"b8":[],"J":[]},"cD":{"b8":[],"J":[]},"bs":{"al":[],"J":[]},"cE":{"al":[],"J":[]},"c5":{"al":[],"J":[]},"dI":{"al":[],"J":[]},"cF":{"al":[],"J":[]},"dJ":{"al":[],"J":[]},"aN":{"al":[],"J":[]},"bJ":{"al":[],"J":[]},"dv":{"a5":["1"]},"cR":{"bk":["1"],"bC":["1"],"v":["1"],"m":["1"]},"U":{"cR":["1"],"bk":["1"],"bC":["1"],"v":["1"],"m":["1"]},"db":{"bm":[],"R":[]},"ec":{"R":[]},"ey":{"R":[]},"dM":{"aX":[]},"bx":{"bT":[]},"e_":{"bT":[]},"e0":{"bT":[]},"ev":{"bT":[]},"er":{"bT":[]},"cg":{"bT":[]},"eq":{"R":[]},"eQ":{"R":[]},"be":{"z":["1","2"],"jx":["1","2"],"am":["1","2"],"z.K":"1","z.V":"2"},"a3":{"v":["1"],"m":["1"],"m.E":"1"},"d_":{"a5":["1"]},"bV":{"v":["1"],"m":["1"],"m.E":"1"},"as":{"a5":["1"]},"bg":{"v":["aH<1,2>"],"m":["aH<1,2>"],"m.E":"aH<1,2>"},"cZ":{"a5":["aH<1,2>"]},"ah":{"be":["1","2"],"z":["1","2"],"jx":["1","2"],"am":["1","2"],"z.K":"1","z.V":"2"},"bI":{"J":[]},"cz":{"J":[]},"b8":{"J":[]},"al":{"J":[]},"eb":{"nc":[],"fn":[]},"dx":{"eo":[]},"ez":{"m":["eo"],"m.E":"eo"},"cu":{"a5":["eo"]},"cl":{"bB":[],"X":[],"F":[]},"bi":{"aZ":[],"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"],"F":[],"M.E":"b"},"bB":{"X":[],"F":[]},"d8":{"X":[],"Y":[]},"ee":{"X":[],"Y":[],"F":[]},"ai":{"aB":["1"],"X":[],"Y":[]},"d6":{"M":["j"],"ai":["j"],"y":["j"],"aB":["j"],"v":["j"],"X":[],"Y":[],"m":["j"],"aq":["j"]},"d7":{"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"]},"cm":{"aU":[],"M":["j"],"ai":["j"],"y":["j"],"aB":["j"],"v":["j"],"X":[],"Y":[],"m":["j"],"aq":["j"],"F":[],"M.E":"j"},"d2":{"f5":[],"M":["j"],"ai":["j"],"y":["j"],"aB":["j"],"v":["j"],"X":[],"Y":[],"m":["j"],"aq":["j"],"F":[],"M.E":"j"},"eg":{"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"],"F":[],"M.E":"b"},"d3":{"jr":[],"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"],"F":[],"M.E":"b"},"d5":{"js":[],"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"],"F":[],"M.E":"b"},"ej":{"jK":[],"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"],"F":[],"M.E":"b"},"d9":{"jL":[],"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"],"F":[],"M.E":"b"},"da":{"M":["b"],"ai":["b"],"y":["b"],"aB":["b"],"v":["b"],"X":[],"Y":[],"m":["b"],"aq":["b"],"F":[],"M.E":"b"},"eh":{"mL":[]},"eF":{"R":[]},"cG":{"bm":[],"R":[]},"aA":{"R":[]},"dr":{"eD":["1"]},"K":{"ar":["1"]},"dN":{"kR":["1"],"l9":["1"],"c0":["1"]},"cv":{"eC":["1"],"dN":["1"],"kR":["1"],"l9":["1"],"c0":["1"]},"cw":{"dP":["1"],"dh":["1"]},"cx":{"ds":["1"],"es":["1"],"c0":["1"]},"ds":{"es":["1"],"c0":["1"]},"dP":{"dh":["1"]},"c_":{"bG":["1"]},"eE":{"bG":["@"]},"bq":{"bk":["1"],"bC":["1"],"v":["1"],"m":["1"]},"bH":{"bq":["1"],"bk":["1"],"bC":["1"],"v":["1"],"m":["1"]},"br":{"a5":["1"]},"z":{"am":["1","2"]},"bk":{"bC":["1"],"v":["1"],"m":["1"]},"dK":{"bk":["1"],"bC":["1"],"v":["1"],"m":["1"]},"eJ":{"z":["t","@"],"am":["t","@"],"z.K":"t","z.V":"@"},"eK":{"ad":["t"],"v":["t"],"m":["t"],"ad.E":"t","m.E":"t"},"ed":{"e1":["e?","t"]},"j":{"ay":[],"bc":["ay"]},"b":{"ay":[],"bc":["ay"]},"y":{"v":["1"],"m":["1"]},"ay":{"bc":["ay"]},"t":{"bc":["t"],"fn":[]},"cQ":{"R":[]},"bm":{"R":[]},"aS":{"R":[]},"cp":{"R":[]},"e7":{"R":[]},"dk":{"R":[]},"ex":{"R":[]},"bD":{"R":[]},"e2":{"R":[]},"el":{"R":[]},"dg":{"R":[]},"eO":{"aX":[]},"mA":{"Y":[]},"js":{"y":["b"],"v":["b"],"Y":[],"m":["b"]},"aZ":{"y":["b"],"v":["b"],"Y":[],"m":["b"]},"no":{"y":["b"],"v":["b"],"Y":[],"m":["b"]},"mK":{"y":["b"],"v":["b"],"Y":[],"m":["b"]},"jK":{"y":["b"],"v":["b"],"Y":[],"m":["b"]},"jr":{"y":["b"],"v":["b"],"Y":[],"m":["b"]},"jL":{"y":["b"],"v":["b"],"Y":[],"m":["b"]},"aU":{"y":["j"],"v":["j"],"Y":[],"m":["j"]},"f5":{"y":["j"],"v":["j"],"Y":[],"m":["j"]},"N":{"x":[]},"aO":{"x":[]},"Z":{"x":[],"aK":[]},"aw":{"x":[]},"an":{"x":[]},"aL":{"x":[]},"b0":{"x":[]},"aD":{"aK":[]},"du":{"x":[]}}'))
A.nR(v.typeUniverse,JSON.parse('{"ai":1,"bG":1,"dK":1,"e3":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",f:"Unescaped control character in string at "}
var t=(function rtii(){var s=A.dY
return{a7:s("@<~>"),u:s("aA"),e8:s("bc<@>"),M:s("U<t>"),gw:s("v<@>"),R:s("R"),bM:s("aU()"),Z:s("bT"),bE:s("m<j>"),hf:s("m<@>"),hb:s("m<b>"),dh:s("w<f5>"),gy:s("w<y<j>>"),gL:s("w<y<b>>"),as:s("w<bi>"),f:s("w<e>"),fM:s("w<a9>"),hg:s("w<+(r,r)>"),bU:s("w<av>"),s:s("w<t>"),gC:s("w<T>"),gN:s("w<aZ>"),V:s("w<aK>"),ch:s("w<a7>"),bF:s("w<ae>"),a1:s("w<dw>"),r:s("w<x>"),fq:s("w<N>"),f7:s("w<r>"),n:s("w<j>"),o:s("w<@>"),X:s("w<b>"),a2:s("w<aI?>"),a6:s("w<e?>"),cU:s("w<a7?>"),by:s("w<bK?>"),T:s("cX"),m:s("X"),Y:s("bd"),aU:s("aB<@>"),c2:s("ah<e,e>"),el:s("ah<e,bZ>"),fU:s("ah<a7,b>"),gt:s("ah<am<t,@>,an>"),gS:s("ah<e,af<a9>>"),fk:s("ah<e,af<j>>"),gj:s("ah<bp,af<aI>>"),ew:s("y<e>"),D:s("y<pN>"),k:s("y<x>"),dg:s("y<j>"),j:s("y<@>"),L:s("y<b>"),P:s("am<t,@>"),gq:s("am<a7,b>"),x:s("am<b,a7>"),ae:s("am<t,+lastTouch,requiredFrames(b,b)>"),aj:s("am<a7,+(b,d)>"),fP:s("a0<N,x>"),a:s("cl"),w:s("bi"),b:s("aj"),K:s("e"),fW:s("cq"),gT:s("pO"),bQ:s("+()"),eS:s("+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),a8:s("+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),e6:s("+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),bx:s("+cancelSlot,cancelToken,contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),dn:s("+(e?)"),e0:s("+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),eG:s("+(b,d)"),B:s("+lastTouch,requiredFrames(b,b)"),bn:s("+entryKey(e?,e?)"),ca:s("+contentKey,requestId(e?,e?,e?)"),hh:s("+contentKey,scene(e?,e?,e?)"),dH:s("+entryKey,workerRamBytes(e?,e?,e?)"),bA:s("+message,requestId(e?,e?,e?)"),E:s("+bytes,contentKey,useSimd(e?,e?,e?,e?)"),gi:s("+(t,j,j,j,j)"),am:s("+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(e?,e?,e?,e?,e?)"),d:s("eo"),bC:s("bC<e>"),G:s("bC<t>"),l:s("aX"),N:s("t"),A:s("T"),dm:s("F"),eK:s("bm"),h:s("Y"),p:s("aZ"),ak:s("ct"),eU:s("dl<x>"),ay:s("dn<c3>"),co:s("cv<e?>"),I:s("bF"),az:s("bZ"),bo:s("cy"),h1:s("aK"),_:s("K<@>"),fJ:s("K<b>"),cd:s("K<~>"),cK:s("bp"),eV:s("Z"),C:s("a7"),ai:s("bH<am<t,@>>"),ao:s("bH<e>"),J:s("ae"),eY:s("qe"),t:s("x"),bs:s("x(N)"),hd:s("eM"),W:s("c3"),dL:s("af<aI>"),e:s("af<a9>"),b_:s("af<j>"),bD:s("N"),fv:s("dO<e?>"),d1:s("c6"),e_:s("bK"),y:s("r"),al:s("r(e)"),aT:s("r(x)"),i:s("j"),z:s("@"),fO:s("@()"),v:s("@(e)"),Q:s("@(e,aX)"),S:s("b"),c:s("aU(@,d,aU?,b,b)?"),eH:s("ar<aj>?"),an:s("X?"),bG:s("y<@>?"),eg:s("y<b>?"),g7:s("am<+(t,j,j,j,j),bF>?"),cq:s("am<t,am<t,@>>?"),dE:s("bi?"),U:s("e?"),be:s("bC<e>?"),dk:s("t?"),aD:s("aZ?"),g_:s("bF?"),ev:s("bG<@>?"),F:s("bo<@,@>?"),g:s("eL?"),cw:s("dw?"),gY:s("c3?"),cn:s("dL?"),fQ:s("r?"),gb:s("r()?"),cD:s("j?"),h6:s("b?"),cg:s("ay?"),g5:s("~()?"),q:s("ay"),H:s("~"),O:s("~()"),d5:s("~(e)"),da:s("~(e,aX)"),cA:s("~(t,@)"),bp:s("~(j,j)"),fi:s("~(j,j,j,j,j,j,j,j)"),cl:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.W=J.e8.prototype
B.a=J.w.prototype
B.x=J.cV.prototype
B.b=J.cW.prototype
B.c=J.ci.prototype
B.n=J.bU.prototype
B.X=J.bd.prototype
B.Y=J.cY.prototype
B.d=A.cm.prototype
B.f=A.d2.prototype
B.e=A.d3.prototype
B.a2=A.d5.prototype
B.k=A.d9.prototype
B.h=A.bi.prototype
B.z=J.em.prototype
B.q=J.ct.prototype
B.b5=new A.e4()
B.r=new A.e4()
B.t=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.C=function() {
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
B.H=function(getTagFallback) {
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
B.D=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.G=function(hooks) {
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
B.F=function(hooks) {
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
B.E=function(hooks) {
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
B.u=function(hooks) { return hooks; }

B.v=new A.ed()
B.I=new A.el()
B.l=new A.fx()
B.J=new A.fK()
B.j=new A.fL()
B.w=new A.eE()
B.o=new A.eO()
B.K=new A.ag("Truncated LZ4 match offset",null,null)
B.L=new A.ag("Invalid LZ4 match offset",null,null)
B.M=new A.ag("Incompatible FastLottie worker host",null,null)
B.N=new A.ag("Compressed scene payload must be decoded before worker registration",null,null)
B.O=new A.ag("LZ4 literal out of bounds",null,null)
B.P=new A.ag("Empty LZ4 block",null,null)
B.Q=new A.ag("Truncated LZ4 literal len",null,null)
B.R=new A.ag("Truncated LZ4 match len",null,null)
B.S=new A.ag("LZ4 match out of output bounds",null,null)
B.T=new A.ag("Invalid raster worker request",null,null)
B.U=new A.ag("Expected JSON object at root",null,null)
B.V=new A.ag("Lottie gzip payload exceeds decode budget",null,null)
B.Z=new A.f9(null)
B.a_=s([10,7,2,7,0,0,0],t.X)
B.y=s([],t.o)
B.a0=s(["_initialize","malloc","free","fastlottie_clear_pixels","fastlottie_fill_solid_spans_v2","fastlottie_blend_rect","fastlottie_blend_solid_v2","fastlottie_inner_shadow","fastlottie_gradient_spans_v2","fastlottie_composite_matte","fl_dense_new","fl_dense_free","fl_dense_trim","fl_dense_raster","fl_dense_raster_solid","fl_bezier_fill_solid"],t.s)
B.a1=s([10,7,7,7,7,7],t.X)
B.p=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.n)
B.ap=new A.dC(4)
B.aq=new A.W(0,-1)
B.ar=new A.W(1,4)
B.as=new A.W(2,0)
B.at=new A.W(3,1)
B.au=new A.W(4,1)
B.av=new A.W(5,1)
B.aw=new A.W(null,null)
B.ax=new A.aM(0,0,0)
B.ay=new A.bs([0/0,0/0,0/0,0/0])
B.az=new A.aC(0,0,0,0)
B.ag={ty:0,nm:1,mn:2,ix:3,hd:4,c:5,o:6,r:7,w:8,lc:9,lj:10,ml:11,ml2:12,d:13,bm:14,g:15,s:16,e:17,t:18,h:19,a:20}
B.aA=new A.U(B.ag,21,t.M)
B.a4={v:0,i:1,o:2,c:3}
B.aB=new A.U(B.a4,4,t.M)
B.ai={ty:0,nm:1,mn:2,c:3,o:4,a:5,s:6,d:7,ch:8,bm:9,no:10}
B.aC=new A.U(B.ai,11,t.M)
B.a9={ty:0,nm:1,mn:2,ix:3,v:4}
B.A=new A.U(B.a9,5,t.M)
B.al={t:0,s:1,e:2,h:3,i:4,o:5,to:6,ti:7,n:8}
B.aD=new A.U(B.al,9,t.M)
B.ac={inv:0,mode:1,pt:2,o:3,x:4,nm:5}
B.aE=new A.U(B.ac,6,t.M)
B.aj={ddd:0,ind:1,ty:2,nm:3,sr:4,st:5,ip:6,op:7,ks:8,shapes:9,parent:10,ao:11,bm:12,tt:13,td:14,tp:15,masksProperties:16,hasMask:17,ef:18,hd:19,cl:20,ln:21,refId:22,w:23,h:24,ct:25,sw:26,sh:27,sc:28,tm:29,sy:30}
B.aF=new A.U(B.aj,31,t.M)
B.af={a:0,k:1,ix:2,x:3,l:4}
B.B=new A.U(B.af,5,t.M)
B.ao={v:0,fr:1,ip:2,op:3,w:4,h:5,nm:6,ddd:7,assets:8,layers:9,markers:10,meta:11,fonts:12,chars:13,slots:14,tgs:15,comps:16,fitz:17,props:18}
B.aG=new A.U(B.ao,19,t.M)
B.am={ty:0,nm:1,mn:2,ix:3,hd:4,it:5,np:6,cix:7,bm:8,cl:9}
B.aH=new A.U(B.am,10,t.M)
B.a8={s:0,x:1,y:2,ix:3}
B.aI=new A.U(B.a8,4,t.M)
B.a6={ty:0,nm:1,mn:2,ix:3,hd:4,ks:5,ind:6,d:7,bm:8}
B.aJ=new A.U(B.a6,9,t.M)
B.aa={ty:0,nm:1,mn:2,ix:3,hd:4,mm:5,bm:6,cix:7}
B.aK=new A.U(B.aa,8,t.M)
B.ah={}
B.aL=new A.U(B.ah,0,t.M)
B.a7={a:0,s:1,i:2,f:3,n:4}
B.aM=new A.U(B.a7,5,t.M)
B.an={ty:0,nm:1,mn:2,ix:3,hd:4,sy:5,pt:6,p:7,r:8,ir:9,is:10,or:11,os:12,d:13,bm:14}
B.aN=new A.U(B.an,15,t.M)
B.a3={ty:0,nm:1,np:2,mn:3,ix:4,en:5,ef:6}
B.aO=new A.U(B.a3,7,t.M)
B.a5={ty:0,nm:1,mn:2,ix:3,hd:4,p:5,s:6,r:7,d:8,bm:9}
B.aP=new A.U(B.a5,10,t.M)
B.ae={n:0,nm:1,v:2}
B.aQ=new A.U(B.ae,3,t.M)
B.ad={ty:0,nm:1,mn:2,ix:3,hd:4,s:5,e:6,o:7,m:8,bm:9}
B.aR=new A.U(B.ad,10,t.M)
B.ab={ty:0,nm:1,mn:2,ix:3,hd:4,a:5,p:6,s:7,r:8,o:9,sk:10,sa:11,rx:12,ry:13,rz:14,or:15}
B.aS=new A.U(B.ab,16,t.M)
B.ak={p:0,k:1}
B.aT=new A.U(B.ak,2,t.M)
B.aU=A.b4("pD")
B.aV=A.b4("mA")
B.aW=A.b4("aU")
B.aX=A.b4("f5")
B.aY=A.b4("mK")
B.aZ=A.b4("jr")
B.b_=A.b4("js")
B.b0=A.b4("e")
B.b1=A.b4("jK")
B.b2=A.b4("jL")
B.b3=A.b4("no")
B.b4=A.b4("aZ")
B.i=new A.d(null,null)
B.m=new A.d(B.i,"layers")})();(function staticFields(){$.hK=null
$.aE=A.h([],t.f)
$.kL=null
$.fq=0
$.jF=A.oC()
$.kx=null
$.kw=null
$.lN=null
$.lI=null
$.lR=null
$.iP=null
$.iY=null
$.ka=null
$.hV=A.h([],A.dY("w<y<e>?>"))
$.cI=null
$.dW=null
$.dX=null
$.jX=!1
$.H=B.j
$.k=null
$.a1=0
$.cL=0
$.fi=null
$.d1=0})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"pF","lU",()=>A.iR("_$dart_dartClosure"))
s($,"pE","kf",()=>A.iR("_$dart_dartClosure_dartJSInterop"))
s($,"qa","ma",()=>A.jC(0))
s($,"qp","mi",()=>B.j.bs(B.j,A.dY("ar<~>()").a(new A.j2()),A.dY("ar<~>")))
s($,"qm","mh",()=>A.h([new J.e9()],A.dY("w<df>")))
s($,"q_","m0",()=>A.bn(A.fI({
toString:function(){return"$receiver$"}})))
s($,"q0","m1",()=>A.bn(A.fI({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"q1","m2",()=>A.bn(A.fI(null)))
s($,"q2","m3",()=>A.bn(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"q5","m6",()=>A.bn(A.fI(void 0)))
s($,"q6","m7",()=>A.bn(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"q4","m5",()=>A.bn(A.l_(null)))
s($,"q3","m4",()=>A.bn(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"q8","m9",()=>A.bn(A.l_(void 0)))
s($,"q7","m8",()=>A.bn(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"pL","lY",()=>A.jA(4))
s($,"q9","kk",()=>A.np())
s($,"pH","kg",()=>$.mi())
s($,"qi","mg",()=>A.jC(4096))
s($,"qg","me",()=>new A.i7().$0())
s($,"qh","mf",()=>new A.i6().$0())
s($,"qk","f1",()=>A.j3(B.b0))
s($,"pP","ki",()=>{A.n8()
return $.fq})
s($,"pC","jm",()=>A.mv())
s($,"pB","ke",()=>A.mu($.jm()))
s($,"pK","lX",()=>A.jC(65536))
s($,"pJ","lW",()=>{var r=A.jA(16384)
B.e.ag(r,0,16384,-1)
return r})
s($,"qn","ko",()=>A.kK(16384))
s($,"qj","km",()=>A.ep("content\\('([^']*)'\\)"))
s($,"qd","md",()=>A.ep("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*transform\\.[xy]Position;\\s*$"))
s($,"qb","mb",()=>A.ep("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*((?:content\\('[^']*'\\)\\.)+)(transform\\.scale|transform\\.rotation|opacity);\\s*$"))
s($,"qc","mc",()=>A.ep('[\\\\"\\x00-\\x1f]'))
s($,"qf","kl",()=>A.ep("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*thisComp\\.layer\\('([^']*)'\\)\\.((?:content\\('[^']*'\\)\\.)+)path;\\s*$"))
s($,"pG","lV",()=>A.jA(0))
s($,"pR","kj",()=>A.kK(16384))
s($,"ql","kn",()=>new A.e5(new WeakMap(),"lottieExprHint",A.dY("e5<r>")))
s($,"pI","kh",()=>new A.dL(A.jy(0),A.jy(0)))
s($,"pS","ce",()=>A.jy(0))
s($,"pY","cf",()=>A.ew(A.ef(A.h([0],t.n))))
s($,"pX","f_",()=>A.ew(A.ef(A.h([1],t.n))))
s($,"pV","eY",()=>A.ew(A.ef(A.h([100],t.n))))
s($,"pZ","f0",()=>A.ew(A.ef(A.h([0,0],t.n))))
s($,"pW","eZ",()=>A.ew(A.ef(A.h([100,100],t.n))))
s($,"pU","m_",()=>A.nm())
s($,"pT","lZ",()=>A.nl())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bB,ArrayBuffer:A.cl,ArrayBufferView:A.d8,DataView:A.ee,Float32Array:A.cm,Float64Array:A.d2,Int16Array:A.eg,Int32Array:A.d3,Int8Array:A.d5,Uint16Array:A.ej,Uint32Array:A.d9,Uint8ClampedArray:A.da,CanvasPixelArray:A.da,Uint8Array:A.bi})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ai.$nativeSuperclassTag="ArrayBufferView"
A.dy.$nativeSuperclassTag="ArrayBufferView"
A.dz.$nativeSuperclassTag="ArrayBufferView"
A.d6.$nativeSuperclassTag="ArrayBufferView"
A.dA.$nativeSuperclassTag="ArrayBufferView"
A.dB.$nativeSuperclassTag="ArrayBufferView"
A.d7.$nativeSuperclassTag="ArrayBufferView"})()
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
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.pl
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()