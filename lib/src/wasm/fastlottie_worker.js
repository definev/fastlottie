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
if(a[b]!==s){A.pq(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.h(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.k5(b)
return new s(c,this)}:function(){if(s===null)s=A.k5(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.k5(a).prototype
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
k8(a,b,c,d){return{i:a,p:b,e:c,x:d}},
iP(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.k6==null){A.p7()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.kX("Return interceptor for "+A.A(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.hH
if(o==null)o=$.hH=A.iO(n)
p=q[o]}if(p!=null)return p
p=A.pc(a)
if(p!=null)return p
if(typeof a=="function")return B.X
s=Object.getPrototypeOf(a)
if(s==null)return B.z
if(s===Object.prototype)return B.z
if(typeof q=="function"){o=$.hH
if(o==null)o=$.hH=A.iO(n)
Object.defineProperty(q,o,{value:B.q,enumerable:false,writable:true,configurable:true})
return B.q}return B.q},
mI(a,b){if(a<0||a>4294967295)throw A.f(A.at(a,0,4294967295,"length",null))
return J.mK(new Array(a),b)},
mJ(a,b){if(a<0)throw A.f(A.aG("Length must be a non-negative integer: "+a,null))
return A.h(new Array(a),b.i("w<0>"))},
mK(a,b){var s=A.h(a,b.i("w<0>"))
s.$flags=1
return s},
mL(a,b){var s=t.e8
return J.mj(s.a(a),s.a(b))},
kA(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
mM(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.kA(r))break;++b}return b},
mN(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.kA(q))break}return b},
aF(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cR.prototype
return J.e6.prototype}if(typeof a=="string")return J.bR.prototype
if(a==null)return J.cS.prototype
if(typeof a=="boolean")return J.cQ.prototype
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.ch.prototype
if(typeof a=="bigint")return J.cg.prototype
return a}if(a instanceof A.e)return a
return J.iP(a)},
T(a){if(typeof a=="string")return J.bR.prototype
if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.ch.prototype
if(typeof a=="bigint")return J.cg.prototype
return a}if(a instanceof A.e)return a
return J.iP(a)},
bK(a){if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.ch.prototype
if(typeof a=="bigint")return J.cg.prototype
return a}if(a instanceof A.e)return a
return J.iP(a)},
p4(a){if(typeof a=="number")return J.cf.prototype
if(typeof a=="string")return J.bR.prototype
if(a==null)return a
if(!(a instanceof A.e))return J.cp.prototype
return a},
cJ(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.ch.prototype
if(typeof a=="bigint")return J.cg.prototype
return a}if(a instanceof A.e)return a
return J.iP(a)},
l(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aF(a).H(a,b)},
V(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.pb(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.T(a).h(a,b)},
kl(a,b,c){return J.bK(a).n(a,b,c)},
km(a,b,c,d){return J.cJ(a).fR(a,b,c,d)},
mf(a,b){return J.bK(a).ai(a,b)},
mg(a,b,c){return J.cJ(a).dS(a,b,c)},
mh(a,b,c){return J.cJ(a).dT(a,b,c)},
mi(a,b,c){return J.cJ(a).dU(a,b,c)},
mj(a,b){return J.p4(a).a5(a,b)},
mk(a,b){return J.bK(a).aD(a,b)},
ml(a){return J.cJ(a).gck(a)},
mm(a){return J.bK(a).ga2(a)},
az(a){return J.aF(a).gX(a)},
eZ(a){return J.T(a).gL(a)},
bN(a){return J.bK(a).gG(a)},
ap(a){return J.T(a).gp(a)},
mn(a){return J.aF(a).gY(a)},
kn(a){return J.bK(a).ga9(a)},
mo(a,b,c,d,e){return J.cJ(a).P(a,b,c,d,e)},
ko(a,b,c,d){return J.cJ(a).eu(a,b,c,d)},
bO(a){return J.aF(a).v(a)},
e4:function e4(){},
cQ:function cQ(){},
cS:function cS(){},
cT:function cT(){},
bv:function bv(){},
eh:function eh(){},
cp:function cp(){},
ba:function ba(){},
cg:function cg(){},
ch:function ch(){},
w:function w(a){this.$ti=a},
e5:function e5(){},
f3:function f3(a){this.$ti=a},
bP:function bP(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cf:function cf(){},
cR:function cR(){},
e6:function e6(){},
bR:function bR(){}},A={jq:function jq(){},
kC(a){return new A.bc("Field '"+a+"' has been assigned during initialization.")},
mQ(a){return new A.bc("Field '"+a+"' has not been initialized.")},
a6(a){return new A.bc("Local '"+a+"' has not been initialized.")},
f7(a){return new A.bc("Local '"+a+"' has already been initialized.")},
bi(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fC(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
k4(a,b,c){return a},
k7(a){var s,r
for(s=$.aE.length,r=0;r<s;++r)if(a===$.aE[r])return!0
return!1},
mX(a,b,c,d){if(t.gw.b(a))return new A.cN(a,b,c.i("@<0>").S(d).i("cN<1,2>"))
return new A.bU(a,b,c.i("@<0>").S(d).i("bU<1,2>"))},
aT(){return new A.bz("No element")},
jo(){return new A.bz("Too many elements")},
fP:function fP(a){this.a=0
this.b=a},
bc:function bc(a){this.a=a},
j_:function j_(){},
fu:function fu(){},
u:function u(){},
ad:function ad(){},
bT:function bT(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bU:function bU(a,b,c){this.a=a
this.b=b
this.$ti=c},
cN:function cN(a,b,c){this.a=a
this.b=b
this.$ti=c},
cW:function cW(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a0:function a0(a,b,c){this.a=a
this.b=b
this.$ti=c},
dg:function dg(a,b,c){this.a=a
this.b=b
this.$ti=c},
dh:function dh(a,b,c){this.a=a
this.b=b
this.$ti=c},
di:function di(a,b){this.a=a
this.$ti=b},
dj:function dj(a,b){this.a=a
this.$ti=b},
aq:function aq(){},
mB(){throw A.f(A.bV("Cannot modify constant Set"))},
lP(a){var s=A.lO(a)
if(s!=null)return s
return"minified:"+a},
pb(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
A(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bO(a)
return s},
d7(a){var s,r=$.kH
if(r==null)r=$.kH=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
kI(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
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
jA(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.n.hV(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
ei(a){var s,r,q,p
if(a instanceof A.e)return A.au(A.c9(a),null)
s=J.aF(a)
if(s===B.W||s===B.Y||t.ak.b(a)){r=B.t(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.au(A.c9(a),null)},
kJ(a){var s,r,q
if(a==null||typeof a=="number"||A.aP(a))return J.bO(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bt)return a.v(0)
if(a instanceof A.J)return a.dI(!0)
s=$.md()
for(r=0;r<1;++r){q=s[r].hY(a)
if(q!=null)return q}return"Instance of '"+A.ei(a)+"'"},
n1(){return Date.now()},
n3(){var s,r
if($.fn!==0)return
$.fn=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.fn=1e6
$.jB=new A.fm(r)},
n4(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
d8(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.I(s,10)|55296)>>>0,s&1023|56320)}throw A.f(A.at(a,0,1114111,null,null))},
n2(a){var s=a.$thrownJsError
if(s==null)return null
return A.bs(s)},
n5(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a2(a,s)
a.$thrownJsError=s
s.stack=""}},
v(a){throw A.f(A.iL(a))},
a(a,b){if(a==null)J.ap(a)
throw A.f(A.eS(a,b))},
eS(a,b){var s,r="index"
if(!A.n(b))return new A.aQ(!0,b,r,null)
s=A.j(J.ap(a))
if(b<0||b>=s)return A.kz(b,s,a,r)
return A.kK(b,r)},
p0(a,b,c){if(a>c)return A.at(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.at(b,a,c,"end",null)
return new A.aQ(!0,b,"end",null)},
iL(a){return new A.aQ(!0,a,null,null)},
lG(a){return a},
f(a){return A.a2(a,new Error())},
a2(a,b){var s
if(a==null)a=new A.bj()
b.dartException=a
s=A.pr
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
pr(){return J.bO(this.dartException)},
C(a,b){throw A.a2(a,b==null?new Error():b)},
c(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.C(A.o6(a,b,c),s)},
o6(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.df("'"+s+"': Cannot "+o+" "+l+k+n)},
O(a){throw A.f(A.aR(a))},
bk(a){var s,r,q,p,o,n
a=A.pk(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.h([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fE(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fF(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
kW(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
jr(a,b){var s=b==null,r=s?null:b.method
return new A.e8(a,r,s?null:b.receiver)},
ao(a){var s
if(a==null)return new A.fj(a)
if(a instanceof A.cO){s=a.a
return A.bL(a,s==null?A.b4(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bL(a,a.dartException)
return A.oR(a)},
bL(a,b){if(t.R.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
oR(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.I(r,16)&8191)===10)switch(q){case 438:return A.bL(a,A.jr(A.A(s)+" (Error "+q+")",null))
case 445:case 5007:A.A(s)
return A.bL(a,new A.d6())}}if(a instanceof TypeError){p=$.lX()
o=$.lY()
n=$.lZ()
m=$.m_()
l=$.m2()
k=$.m3()
j=$.m1()
$.m0()
i=$.m5()
h=$.m4()
g=p.ak(s)
if(g!=null)return A.bL(a,A.jr(A.D(s),g))
else{g=o.ak(s)
if(g!=null){g.method="call"
return A.bL(a,A.jr(A.D(s),g))}else if(n.ak(s)!=null||m.ak(s)!=null||l.ak(s)!=null||k.ak(s)!=null||j.ak(s)!=null||m.ak(s)!=null||i.ak(s)!=null||h.ak(s)!=null){A.D(s)
return A.bL(a,new A.d6())}}return A.bL(a,new A.eu(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.db()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bL(a,new A.aQ(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.db()
return a},
bs(a){var s
if(a instanceof A.cO)return a.b
if(a==null)return new A.dI(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dI(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
j0(a){if(a==null)return J.az(a)
if(typeof a=="object")return A.d7(a)
return J.az(a)},
p3(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.n(0,a[s],a[r])}return b},
ol(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.ha("Unsupported number of arguments for wrapped closure"))},
cI(a,b){var s=a.$identity
if(!!s)return s
s=A.oZ(a,b)
a.$identity=s
return s},
oZ(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.ol)},
mA(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.em().constructor.prototype):Object.create(new A.cd(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.kv(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.mw(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.kv(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
mw(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.mt)}throw A.f("Error in functionType of tearoff")},
mx(a,b,c,d){var s=A.ku
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
kv(a,b,c,d){if(c)return A.mz(a,b,d)
return A.mx(b.length,d,a,b)},
my(a,b,c,d){var s=A.ku,r=A.mu
switch(b?-1:a){case 0:throw A.f(new A.el("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
mz(a,b,c){var s,r
if($.ks==null)$.ks=A.kr("interceptor")
if($.kt==null)$.kt=A.kr("receiver")
s=b.length
r=A.my(s,c,a,b)
return r},
k5(a){return A.mA(a)},
mt(a,b){return A.dP(v.typeUniverse,A.c9(a.a),b)},
ku(a){return a.a},
mu(a){return a.b},
kr(a){var s,r,q,p=new A.cd("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.aG("Field name "+a+" not found.",null))},
iO(a){return v.getIsolateTag(a)},
N(){throw A.f(new A.eM(null))},
qf(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
pc(a){var s,r,q,p,o,n=A.D($.lJ.$1(a)),m=$.iM[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iV[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.i8($.lE.$2(a,n))
if(q!=null){m=$.iM[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iV[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.iZ(s)
$.iM[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.iV[n]=s
return s}if(p==="-"){o=A.iZ(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.lM(a,s)
if(p==="*")throw A.f(A.kX(n))
if(v.leafTags[n]===true){o=A.iZ(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.lM(a,s)},
lM(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.k8(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
iZ(a){return J.k8(a,!1,null,!!a.$iaB)},
pe(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.iZ(s)
else return J.k8(s,c,null,null)},
p7(){if(!0===$.k6)return
$.k6=!0
A.p8()},
p8(){var s,r,q,p,o,n,m,l
$.iM=Object.create(null)
$.iV=Object.create(null)
A.p6()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.lN.$1(o)
if(n!=null){m=A.pe(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
p6(){var s,r,q,p,o,n,m=B.C()
m=A.cH(B.D,A.cH(B.E,A.cH(B.u,A.cH(B.u,A.cH(B.F,A.cH(B.G,A.cH(B.H(B.t),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.lJ=new A.iR(p)
$.lE=new A.iS(o)
$.lN=new A.iT(n)},
cH(a,b){return a(b)||b},
nC(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.l(r,b[s]))return!1}return!0},
p_(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
kB(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.F("Illegal RegExp pattern ("+String(o)+")",a,null))},
pk(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dx:function dx(a){this.a=a},
dy:function dy(a){this.a=a},
dz:function dz(a){this.a=a},
dA:function dA(a){this.a=a},
dB:function dB(a){this.a=a},
U:function U(a,b){this.a=a
this.b=b},
cw:function cw(a,b){this.a=a
this.b=b},
dC:function dC(a,b){this.a=a
this.b=b},
aL:function aL(a,b,c){this.a=a
this.b=b
this.c=c},
dD:function dD(a,b,c){this.a=a
this.b=b
this.c=c},
cx:function cx(a,b,c){this.a=a
this.b=b
this.c=c},
c1:function c1(a,b,c){this.a=a
this.b=b
this.c=c},
cy:function cy(a,b,c){this.a=a
this.b=b
this.c=c},
bp:function bp(a){this.a=a},
cz:function cz(a){this.a=a},
c2:function c2(a){this.a=a},
dE:function dE(a){this.a=a},
cA:function cA(a){this.a=a},
dF:function dF(a){this.a=a},
bF:function bF(a){this.a=a},
dq:function dq(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cM:function cM(){},
S:function S(a,b,c){this.a=a
this.b=b
this.$ti=c},
fm:function fm(a){this.a=a},
da:function da(){},
fE:function fE(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
d6:function d6(){},
e8:function e8(a,b,c){this.a=a
this.b=b
this.c=c},
eu:function eu(a){this.a=a},
fj:function fj(a){this.a=a},
cO:function cO(a,b){this.a=a
this.b=b},
dI:function dI(a){this.a=a
this.b=null},
bt:function bt(){},
dW:function dW(){},
dX:function dX(){},
eq:function eq(){},
em:function em(){},
cd:function cd(a,b){this.a=a
this.b=b},
el:function el(a){this.a=a},
eM:function eM(a){this.a=a},
bb:function bb(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f4:function f4(a){this.a=a},
f8:function f8(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a3:function a3(a,b){this.a=a
this.$ti=b},
cV:function cV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bS:function bS(a,b){this.a=a
this.$ti=b},
as:function as(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bd:function bd(a,b){this.a=a
this.$ti=b},
cU:function cU(a,b,c,d){var _=this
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
iR:function iR(a){this.a=a},
iS:function iS(a){this.a=a},
iT:function iT(a){this.a=a},
J:function J(){},
bE:function bE(){},
cv:function cv(){},
b3:function b3(){},
an:function an(){},
e7:function e7(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
ds:function ds(a){this.b=a},
ev:function ev(a,b,c){this.a=a
this.b=b
this.c=c},
cq:function cq(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
pq(a){throw A.a2(A.kC(a),new Error())},
ac(){throw A.a2(A.mQ(""),new Error())},
P(){throw A.a2(A.kC(""),new Error())},
dn(){var s=new A.fQ()
return s.b=s},
fQ:function fQ(){this.b=null},
c5(a,b,c){},
b6(a){return a},
mY(a,b,c){A.c5(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
ju(a){return new Float32Array(a)},
eb(a){return new Float32Array(A.b6(a))},
jv(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Float32Array(a,b,c)},
jw(a){return new Int32Array(a)},
d_(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Int32Array(a,b,c)},
kG(a){return new Uint32Array(a)},
jx(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
jy(a){return new Uint8Array(a)},
jz(a,b,c){A.c5(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
br(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.eS(b,a))},
o1(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.p0(a,b,c))
if(b==null)return c
return b},
bx:function bx(){},
ci:function ci(){},
d3:function d3(){},
i2:function i2(a){this.a=a},
ea:function ea(){},
ai:function ai(){},
d1:function d1(){},
d2:function d2(){},
cj:function cj(){},
cY:function cY(){},
ec:function ec(){},
cZ:function cZ(){},
d0:function d0(){},
ee:function ee(){},
d4:function d4(){},
d5:function d5(){},
bf:function bf(){},
ed:function ed(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dt:function dt(){},
du:function du(){},
dv:function dv(){},
dw:function dw(){},
jC(a,b){var s=b.c
return s==null?b.c=A.dN(a,"ar",[b.x]):s},
kM(a){var s=a.w
if(s===6||s===7)return A.kM(a.x)
return s===11||s===12},
n8(a){return a.as},
b8(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
dU(a){return A.i1(v.typeUniverse,a,!1)},
c7(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.c7(a1,s,a3,a4)
if(r===s)return a2
return A.l8(a1,r,!0)
case 7:s=a2.x
r=A.c7(a1,s,a3,a4)
if(r===s)return a2
return A.l7(a1,r,!0)
case 8:q=a2.y
p=A.cE(a1,q,a3,a4)
if(p===q)return a2
return A.dN(a1,a2.x,p)
case 9:o=a2.x
n=A.c7(a1,o,a3,a4)
m=a2.y
l=A.cE(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.jP(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cE(a1,j,a3,a4)
if(i===j)return a2
return A.l9(a1,k,i)
case 11:h=a2.x
g=A.c7(a1,h,a3,a4)
f=a2.y
e=A.oO(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.l6(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cE(a1,d,a3,a4)
o=a2.x
n=A.c7(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.jQ(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.dV("Attempted to substitute unexpected RTI kind "+a0))}},
cE(a,b,c,d){var s,r,q,p,o=b.length,n=A.i6(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.c7(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
oP(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.i6(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.c7(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
oO(a,b,c,d){var s,r=b.a,q=A.cE(a,r,c,d),p=b.b,o=A.cE(a,p,c,d),n=b.c,m=A.oP(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.eE()
s.a=q
s.b=o
s.c=m
return s},
h(a,b){a[v.arrayRti]=b
return a},
lH(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.p5(s)
return a.$S()}return null},
p9(a,b){var s
if(A.kM(b))if(a instanceof A.bt){s=A.lH(a)
if(s!=null)return s}return A.c9(a)},
c9(a){if(a instanceof A.e)return A.o(a)
if(Array.isArray(a))return A.a4(a)
return A.jS(J.aF(a))},
a4(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
o(a){var s=a.$ti
return s!=null?s:A.jS(a)},
jS(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.oi(a,s)},
oi(a,b){var s=a instanceof A.bt?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.nO(v.typeUniverse,s.name)
b.$ccache=r
return r},
p5(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.i1(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iQ(a){return A.c8(A.o(a))},
k_(a){var s
if(a instanceof A.J)return A.p2(a.$r,a.aZ())
s=a instanceof A.bt?A.lH(a):null
if(s!=null)return s
if(t.dm.b(a))return J.mn(a).a
if(Array.isArray(a))return A.a4(a)
return A.c9(a)},
c8(a){var s=a.r
return s==null?a.r=new A.i0(a):s},
p2(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.dP(v.typeUniverse,A.k_(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.lb(v.typeUniverse,s,A.k_(q[r]))}return A.dP(v.typeUniverse,s,a)},
b_(a){return A.c8(A.i1(v.typeUniverse,a,!1))},
oh(a){var s=this
s.b=A.oM(s)
return s.b(a)},
oM(a){var s,r,q,p,o
if(a===t.K)return A.or
if(A.ca(a))return A.ov
s=a.w
if(s===6)return A.of
if(s===1)return A.lv
if(s===7)return A.om
r=A.oL(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.ca)){a.f="$i"+q
if(q==="y")return A.op
if(a===t.m)return A.oo
return A.ou}}else if(s===10){p=A.p_(a.x,a.y)
o=p==null?A.lv:p
return o==null?A.b4(o):o}return A.od},
oL(a){if(a.w===8){if(a===t.S)return A.n
if(a===t.i||a===t.q)return A.oq
if(a===t.N)return A.ot
if(a===t.y)return A.aP}return null},
og(a){var s=this,r=A.oc
if(A.ca(s))r=A.nZ
else if(s===t.K)r=A.b4
else if(A.cK(s)){r=A.oe
if(s===t.h6)r=A.nX
else if(s===t.dk)r=A.i8
else if(s===t.fQ)r=A.nV
else if(s===t.cg)r=A.lh
else if(s===t.cD)r=A.nW
else if(s===t.an)r=A.nY}else if(s===t.S)r=A.j
else if(s===t.N)r=A.D
else if(s===t.y)r=A.ax
else if(s===t.q)r=A.dQ
else if(s===t.i)r=A.Z
else if(s===t.m)r=A.p
s.a=r
return s.a(a)},
od(a){var s=this
if(a==null)return A.cK(s)
return A.lK(v.typeUniverse,A.p9(a,s),s)},
of(a){if(a==null)return!0
return this.x.b(a)},
ou(a){var s,r=this
if(a==null)return A.cK(r)
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aF(a)[s]},
op(a){var s,r=this
if(a==null)return A.cK(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aF(a)[s]},
oo(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.e)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
lu(a){if(typeof a=="object"){if(a instanceof A.e)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
oc(a){var s=this
if(a==null){if(A.cK(s))return a}else if(s.b(a))return a
throw A.a2(A.ll(a,s),new Error())},
oe(a){var s=this
if(a==null||s.b(a))return a
throw A.a2(A.ll(a,s),new Error())},
ll(a,b){return new A.cB("TypeError: "+A.kZ(a,A.au(b,null)))},
oY(a,b,c,d){if(A.lK(v.typeUniverse,a,b))return a
throw A.a2(A.nG("The type argument '"+A.au(a,null)+"' is not a subtype of the type variable bound '"+A.au(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
kZ(a,b){return A.f0(a)+": type '"+A.au(A.k_(a),null)+"' is not a subtype of type '"+b+"'"},
nG(a){return new A.cB("TypeError: "+a)},
aN(a,b){return new A.cB("TypeError: "+A.kZ(a,b))},
om(a){var s=this
return s.x.b(a)||A.jC(v.typeUniverse,s).b(a)},
or(a){return a!=null},
b4(a){if(a!=null)return a
throw A.a2(A.aN(a,"Object"),new Error())},
ov(a){return!0},
nZ(a){return a},
lv(a){return!1},
aP(a){return!0===a||!1===a},
ax(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a2(A.aN(a,"bool"),new Error())},
nV(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a2(A.aN(a,"bool?"),new Error())},
Z(a){if(typeof a=="number")return a
throw A.a2(A.aN(a,"double"),new Error())},
nW(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.aN(a,"double?"),new Error())},
n(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a2(A.aN(a,"int"),new Error())},
nX(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a2(A.aN(a,"int?"),new Error())},
oq(a){return typeof a=="number"},
dQ(a){if(typeof a=="number")return a
throw A.a2(A.aN(a,"num"),new Error())},
lh(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.aN(a,"num?"),new Error())},
ot(a){return typeof a=="string"},
D(a){if(typeof a=="string")return a
throw A.a2(A.aN(a,"String"),new Error())},
i8(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a2(A.aN(a,"String?"),new Error())},
p(a){if(A.lu(a))return a
throw A.a2(A.aN(a,"JSObject"),new Error())},
nY(a){if(a==null)return a
if(A.lu(a))return a
throw A.a2(A.aN(a,"JSObject?"),new Error())},
lC(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.au(a[q],b)
return s},
oF(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.lC(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.au(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
lr(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(l===8){p=A.oQ(a.x)
o=a.y
return o.length>0?p+("<"+A.lC(o,b)+">"):p}if(l===10)return A.oF(a,b)
if(l===11)return A.lr(a,b,null)
if(l===12)return A.lr(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
oQ(a){var s=A.lO(a)
if(s!=null)return s
return"minified:"+a},
nP(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
nO(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.i1(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dO(a,5,"#")
q=A.i6(s)
for(p=0;p<s;++p)q[p]=r
o=A.dN(a,b,q)
n[b]=o
return o}else return m},
nN(a,b){return A.ld(a.tR,b)},
nM(a,b){return A.ld(a.eT,b)},
i1(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.la(a,null,b,!1)
r.set(b,s)
return s},
dP(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.la(a,b,c,!0)
q.set(c,r)
return r},
lb(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.jP(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
la(a,b,c,d){return A.nA(A.nu(a,b,c,d))},
bH(a,b){b.a=A.og
b.b=A.oh
return b},
dO(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aU(null,null)
s.w=b
s.as=c
r=A.bH(a,s)
a.eC.set(c,r)
return r},
l8(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.nK(a,b,r,c)
a.eC.set(r,s)
return s},
nK(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.ca(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.cK(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.aU(null,null)
q.w=6
q.x=b
q.as=c
return A.bH(a,q)},
l7(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.nI(a,b,r,c)
a.eC.set(r,s)
return s},
nI(a,b,c,d){var s,r
if(d){s=b.w
if(A.ca(b)||b===t.K)return b
else if(s===1)return A.dN(a,"ar",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.aU(null,null)
r.w=7
r.x=b
r.as=c
return A.bH(a,r)},
nL(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aU(null,null)
s.w=13
s.x=b
s.as=q
r=A.bH(a,s)
a.eC.set(q,r)
return r},
dM(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
nH(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dN(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dM(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aU(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bH(a,r)
a.eC.set(p,q)
return q},
jP(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dM(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aU(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bH(a,o)
a.eC.set(q,n)
return n},
l9(a,b,c){var s,r,q="+"+(b+"("+A.dM(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aU(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bH(a,s)
a.eC.set(q,r)
return r},
l6(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dM(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dM(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.nH(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aU(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bH(a,p)
a.eC.set(r,o)
return o},
jQ(a,b,c,d){var s,r=b.as+("<"+A.dM(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.nJ(a,b,c,r,d)
a.eC.set(r,s)
return s},
nJ(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.i6(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.c7(a,b,r,0)
m=A.cE(a,c,r,0)
return A.jQ(a,n,m,c!==m)}}l=new A.aU(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bH(a,l)},
nu(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
nA(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.nw(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.l3(a,r,l,k,!1)
else if(q===46)r=A.l3(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.c_(a.u,a.e,k.pop()))
break
case 94:k.push(A.nL(a.u,k.pop()))
break
case 35:k.push(A.dO(a.u,5,"#"))
break
case 64:k.push(A.dO(a.u,2,"@"))
break
case 126:k.push(A.dO(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.ny(a,k)
break
case 38:A.nx(a,k)
break
case 63:p=a.u
k.push(A.l8(p,A.c_(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.l7(p,A.c_(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.nv(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.l4(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.nB(a.u,a.e,o)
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
return A.c_(a.u,a.e,m)},
nw(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
l3(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.nP(s,o.x)[p]
if(n==null)A.C('No "'+p+'" in "'+A.n8(o)+'"')
d.push(A.dP(s,o,n))}else d.push(p)
return m},
ny(a,b){var s,r=a.u,q=A.l2(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dN(r,p,q))
else{s=A.c_(r,a.e,p)
switch(s.w){case 11:b.push(A.jQ(r,s,q,a.n))
break
default:b.push(A.jP(r,s,q))
break}}},
nv(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.l2(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.c_(p,a.e,o)
q=new A.eE()
q.a=s
q.b=n
q.c=m
b.push(A.l6(p,r,q))
return
case-4:b.push(A.l9(p,b.pop(),s))
return
default:throw A.f(A.dV("Unexpected state under `()`: "+A.A(o)))}},
nx(a,b){var s=b.pop()
if(0===s){b.push(A.dO(a.u,1,"0&"))
return}if(1===s){b.push(A.dO(a.u,4,"1&"))
return}throw A.f(A.dV("Unexpected extended operation "+A.A(s)))},
l2(a,b){var s=b.splice(a.p)
A.l4(a.u,a.e,s)
a.p=b.pop()
return s},
c_(a,b,c){if(typeof c=="string")return A.dN(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.nz(a,b,c)}else return c},
l4(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.c_(a,b,c[s])},
nB(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.c_(a,b,c[s])},
nz(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.dV("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.dV("Bad index "+c+" for "+b.v(0)))},
lK(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a8(a,b,null,c,null)
r.set(c,s)}return s},
a8(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.ca(d))return!0
s=b.w
if(s===4)return!0
if(A.ca(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a8(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.a8(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a8(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a8(a,b.x,c,d,e))return!1
return A.a8(a,A.jC(a,b),c,d,e)}if(s===6)return A.a8(a,p,c,d,e)&&A.a8(a,b.x,c,d,e)
if(q===7){if(A.a8(a,b,c,d.x,e))return!0
return A.a8(a,b,c,A.jC(a,d),e)}if(q===6)return A.a8(a,b,c,p,e)||A.a8(a,b,c,d.x,e)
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
if(!A.a8(a,j,c,i,e)||!A.a8(a,i,e,j,c))return!1}return A.lt(a,b.x,c,d.x,e)}if(q===11){if(b===t.Y)return!0
if(p)return!1
return A.lt(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.on(a,b,c,d,e)}if(o&&q===10)return A.os(a,b,c,d,e)
return!1},
lt(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
on(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.dP(a,b,r[o])
return A.lg(a,p,null,c,d.y,e)}return A.lg(a,b.y,null,c,d.y,e)},
lg(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a8(a,b[s],d,e[s],f))return!1
return!0},
os(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a8(a,r[s],c,q[s],e))return!1
return!0},
cK(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.ca(a))if(s!==6)r=s===7&&A.cK(a.x)
return r},
ca(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.U},
ld(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
i6(a){return a>0?new Array(a):v.typeUniverse.sEA},
aU:function aU(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eE:function eE(){this.c=this.b=this.a=null},
i0:function i0(a){this.a=a},
eB:function eB(){},
cB:function cB(a){this.a=a},
nk(){var s,r,q
if(self.scheduleImmediate!=null)return A.oS()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cI(new A.fL(s),1)).observe(r,{childList:true})
return new A.fK(s,r,q)}else if(self.setImmediate!=null)return A.oT()
return A.oU()},
nl(a){self.scheduleImmediate(A.cI(new A.fM(t.O.a(a)),0))},
nm(a){self.setImmediate(A.cI(new A.fN(t.O.a(a)),0))},
nn(a){t.O.a(a)
A.nE(0,a)},
nE(a,b){var s=new A.hY()
s.eD(a,b)
return s},
ik(a){return new A.ew(new A.I($.G,a.i("I<0>")),a.i("ew<0>"))},
ib(a,b){a.$2(0,null)
b.b=!0
return b.a},
c4(a,b){A.o_(a,b)},
ia(a,b){var s,r=b.$ti
r.i("1/").a(a)
s=b.a
if(r.i("ar<1>").b(a))s.cY(a)
else s.d0(a)},
i9(a,b){var s=A.ao(a),r=A.bs(a),q=A.ls(s,r)
s=new A.aA(s,r)
r=b.b
q=b.a
if(r)q.bh(s)
else q.bf(s)},
o_(a,b){var s,r,q=new A.ic(b),p=new A.id(b)
if(a instanceof A.I)a.dH(q,p,t.z)
else{s=t.z
if(a instanceof A.I)a.cF(q,p,s)
else{r=new A.I($.G,t._)
r.a=8
r.c=a
r.dH(q,p,s)}}},
iJ(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.G
return r.c7(r,t.cl.a(new A.iK(s)),t.H,t.S,t.z)},
jj(a){var s
if(t.R.b(a)){s=a.gaY()
if(s!=null)return s}return B.o},
ky(a,b){var s
b.a(a)
s=new A.I($.G,b.i("I<0>"))
s.bS(a)
return s},
ls(a,b){var s=$.G
if(s===B.j)return null
s.f7(s,a,b)
return null},
oj(a,b){if($.G!==B.j)A.ls(a,b)
if(t.R.b(a)){b=a.gaY()
if(b==null){A.n5(a,B.o)
b=B.o}}else b=B.o
return new A.aA(a,b)},
jJ(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.n9()
b.bf(new A.aA(new A.aQ(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.dq(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b0()
b.bg(n.a)
A.bZ(b,p)
return}b.a^=2
o=b.b
o.b1(o,new A.hv(n,b))},
bZ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.u,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.b_(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bZ(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.G
if(h!==i)$.G=i
else h=null
d=d.c
if((d&15)===8)new A.hz(q,e,n).$0()
else if(o){if((d&1)!==0)new A.hy(q,j).$0()}else if((d&2)!==0)new A.hx(e,q).$0()
if(h!=null)$.G=h
d=q.c
if(d instanceof A.I){p=q.a.$ti
p=p.i("ar<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bq(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.jJ(d,g,!0)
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
oG(a,b){var s=t.Q
if(s.b(a))return b.c7(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.bp(b,s.a(a),t.z,t.K)
throw A.f(A.ji(a,"onError",u.c))},
oz(){var s,r
for(s=$.cD;s!=null;s=$.cD){$.dT=null
r=s.b
$.cD=r
if(r==null)$.dS=null
s.a.$0()}},
oN(){$.jT=!0
try{A.oz()}finally{$.dT=null
$.jT=!1
if($.cD!=null)$.kg().$1(A.lF())}},
lD(a){var s=new A.ex(a),r=$.dS
if(r==null){$.cD=$.dS=s
if(!$.jT)$.kg().$1(A.lF())}else $.dS=r.b=s},
oK(a){var s,r,q,p=$.cD
if(p==null){A.lD(a)
$.dT=$.dS
return}s=new A.ex(a)
r=$.dT
if(r==null){s.b=p
$.cD=$.dT=s}else{q=r.b
s.b=q
$.dT=r.b=s
if(q==null)$.dS=s}},
pm(a){var s=$.G
if(B.j===s){A.jW(B.j,a)
return}A.jW(s,s.bo(s,a,t.H))
return},
pH(a,b){A.k4(a,"stream",t.K)
return new A.eJ(b.i("eJ<0>"))},
jX(a){return},
no(a,b){if(b==null)b=A.oW()
if(t.da.b(b))return a.c7(a,t.Q.a(b),t.z,t.K,t.l)
if(t.d5.b(b))return a.bp(a,t.v.a(b),t.z,t.K)
throw A.f(A.aG("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
oB(a,b){var s=$.G
s.b_(s,a,b)},
oA(){},
oI(a,b){A.oK(new A.it(a,b))},
jW(a,b){if(B.j!==a)b=a.h7(b,t.H)
A.lD(b)},
fL:function fL(a){this.a=a},
fK:function fK(a,b,c){this.a=a
this.b=b
this.c=c},
fM:function fM(a){this.a=a},
fN:function fN(a){this.a=a},
hY:function hY(){},
hZ:function hZ(a,b){this.a=a
this.b=b},
ew:function ew(a,b){this.a=a
this.b=!1
this.$ti=b},
ic:function ic(a){this.a=a},
id:function id(a){this.a=a},
iK:function iK(a){this.a=a},
aA:function aA(a,b){this.a=a
this.b=b},
ez:function ez(){},
dl:function dl(a,b){this.a=a
this.$ti=b},
bl:function bl(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
I:function I(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
hs:function hs(a,b){this.a=a
this.b=b},
hw:function hw(a,b){this.a=a
this.b=b},
hv:function hv(a,b){this.a=a
this.b=b},
hu:function hu(a,b){this.a=a
this.b=b},
ht:function ht(a,b){this.a=a
this.b=b},
hz:function hz(a,b,c){this.a=a
this.b=b
this.c=c},
hA:function hA(a,b){this.a=a
this.b=b},
hB:function hB(a){this.a=a},
hy:function hy(a,b){this.a=a
this.b=b},
hx:function hx(a,b){this.a=a
this.b=b},
ex:function ex(a){this.a=a
this.b=null},
dc:function dc(){},
fw:function fw(a,b){this.a=a
this.b=b},
fx:function fx(a,b){this.a=a
this.b=b},
dJ:function dJ(){},
hV:function hV(a){this.a=a},
hU:function hU(a){this.a=a},
ey:function ey(){},
cr:function cr(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
cs:function cs(a,b){this.a=a
this.$ti=b},
ct:function ct(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
dm:function dm(){},
fO:function fO(a){this.a=a},
dL:function dL(){},
bC:function bC(){},
bX:function bX(a,b){this.b=a
this.a=null
this.$ti=b},
eA:function eA(){},
aX:function aX(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
hQ:function hQ(a,b){this.a=a
this.b=b},
eJ:function eJ(a){this.$ti=a},
fI:function fI(){},
fJ:function fJ(a,b,c){this.a=a
this.b=b
this.c=c},
it:function it(a,b){this.a=a
this.b=b},
mR(a,b,c){return b.i("@<0>").S(c).i("js<1,2>").a(A.p3(a,new A.bb(b.i("@<0>").S(c).i("bb<1,2>"))))},
a_(a,b){return new A.bb(a.i("@<0>").S(b).i("bb<1,2>"))},
mS(a){return new A.bn(a.i("bn<0>"))},
kD(a){return new A.bn(a.i("bn<0>"))},
jL(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
kF(a){var s,r
if(A.k7(a))return"{...}"
s=new A.co("")
try{r={}
B.a.l($.aE,a)
s.a+="{"
r.a=!0
a.aH(0,new A.fc(r,s))
s.a+="}"}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bn:function bn(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bD:function bD(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eH:function eH(a){this.a=a
this.c=this.b=null},
bo:function bo(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
L:function L(){},
z:function z(){},
fa:function fa(a){this.a=a},
fb:function fb(a){this.a=a},
fc:function fc(a,b){this.a=a
this.b=b},
bh:function bh(){},
dG:function dG(){},
oC(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.ao(r)
q=A.F(String(s),null,null)
throw A.f(q)}q=A.ig(p)
return q},
ig(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.eF(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.ig(a[s])
return a},
nR(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.mc()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
nQ(a,b,c,d){var s=a?$.mb():$.ma()
if(s==null)return null
if(0===c&&d===b.length)return A.lc(s,b)
return A.lc(s,b.subarray(c,d))},
lc(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
nS(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
eF:function eF(a,b){this.a=a
this.b=b
this.c=null},
hI:function hI(a){this.a=a},
eG:function eG(a){this.a=a},
i4:function i4(){},
i3:function i3(){},
dY:function dY(){},
e_:function e_(){},
e9:function e9(){},
f5:function f5(a){this.a=a},
fH:function fH(){},
i5:function i5(a){this.b=0
this.c=a},
eN:function eN(a){this.a=a
this.b=16
this.c=0},
mE(a){var s=!0
if(typeof a!="number")s=typeof a=="string"
if(s)A.kw(a)},
kw(a){throw A.f(A.ji(a,"object","Expandos are not allowed on strings, numbers, bools, records or null"))},
pa(a,b){var s=A.kI(a,b)
if(s!=null)return s
throw A.f(A.F(a,null,null))},
lI(a){var s=A.jA(a)
if(s!=null)return s
throw A.f(A.F("Invalid double",a,null))},
mC(a,b){a=A.a2(a,new Error())
if(a==null)a=A.b4(a)
a.stack=b.v(0)
throw a},
jt(a,b,c,d){var s,r=c?J.mJ(a,d):J.mI(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
mT(a,b,c){var s,r,q=A.h([],c.i("w<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.O)(a),++r)B.a.l(q,c.a(a[r]))
q.$flags=1
return q},
bw(a,b){var s,r
if(Array.isArray(a))return A.h(a.slice(0),b.i("w<0>"))
s=A.h([],b.i("w<0>"))
for(r=J.bN(a);r.u();)B.a.l(s,r.gC())
return s},
eo(a,b,c){var s,r
A.kL(b,"start")
s=c-b
if(s<0)throw A.f(A.at(c,b,null,"end",null))
if(s===0)return""
r=A.na(a,b,c)
return r},
na(a,b,c){var s=a.length
if(b>=s)return""
return A.n4(a,b,c==null||c>s?s:c)},
ek(a){return new A.e7(a,A.kB(a,!1,!0,!1,!1,""))},
kO(a,b,c){var s=J.bN(b)
if(!s.u())return a
if(c.length===0){do a+=A.A(s.gC())
while(s.u())}else{a+=A.A(s.gC())
while(s.u())a=a+c+A.A(s.gC())}return a},
n9(){return A.bs(new Error())},
f0(a){if(typeof a=="number"||A.aP(a)||a==null)return J.bO(a)
if(typeof a=="string")return JSON.stringify(a)
return A.kJ(a)},
mD(a,b){A.k4(a,"error",t.K)
A.k4(b,"stackTrace",t.l)
A.mC(a,b)},
dV(a){return new A.cL(a)},
aG(a,b){return new A.aQ(!1,null,b,a)},
ji(a,b,c){return new A.aQ(!0,a,b,c)},
n6(a){var s=null
return new A.cm(s,s,!1,s,s,a)},
kK(a,b){return new A.cm(null,null,!0,a,b,"Value not in range")},
at(a,b,c,d,e){return new A.cm(b,c,!0,a,d,"Invalid value")},
bg(a,b,c){if(0>a||a>c)throw A.f(A.at(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.at(b,a,c,"end",null))
return b}return c},
kL(a,b){if(a<0)throw A.f(A.at(a,0,null,b,null))
return a},
kz(a,b,c,d){return new A.e3(b,!0,a,d,"Index out of range")},
bV(a){return new A.df(a)},
kX(a){return new A.et(a)},
aW(a){return new A.bz(a)},
aR(a){return new A.dZ(a)},
F(a,b,c){return new A.ag(a,b,c)},
mH(a,b,c){var s,r
if(A.k7(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.h([],t.s)
B.a.l($.aE,a)
try{A.ow(a,s)}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}r=A.kO(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
jp(a,b,c){var s,r
if(A.k7(a))return b+"..."+c
s=new A.co(b)
B.a.l($.aE,a)
try{r=s
r.a=A.kO(r.a,a,", ")}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
ow(a,b){var s,r,q,p,o,n,m,l=a.gG(a),k=0,j=0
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
ef(a,b,c,d){var s
if(B.l===c){s=J.az(a)
b=J.az(b)
return A.fC(A.bi(A.bi($.eY(),s),b))}if(B.l===d){s=J.az(a)
b=J.az(b)
c=J.az(c)
return A.fC(A.bi(A.bi(A.bi($.eY(),s),b),c))}s=J.az(a)
b=J.az(b)
c=J.az(c)
d=J.az(d)
d=A.fC(A.bi(A.bi(A.bi(A.bi($.eY(),s),b),c),d))
return d},
n0(a){var s,r,q=$.eY()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.O)(a),++r)q=A.bi(q,J.az(a[r]))
return A.fC(q)},
Q:function Q(){},
cL:function cL(a){this.a=a},
bj:function bj(){},
aQ:function aQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cm:function cm(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
e3:function e3(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
df:function df(a){this.a=a},
et:function et(a){this.a=a},
bz:function bz(a){this.a=a},
dZ:function dZ(a){this.a=a},
eg:function eg(){},
db:function db(){},
ha:function ha(a){this.a=a},
ag:function ag(a,b,c){this.a=a
this.b=b
this.c=c},
m:function m(){},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
aj:function aj(){},
e:function e(){},
eK:function eK(){},
fv:function fv(){this.b=this.a=0},
co:function co(a){this.a=a},
e1:function e1(a,b,c){this.a=a
this.b=b
this.$ti=c},
fi:function fi(a){this.a=a},
o0(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
bJ(a,b,c,d){return d.a(a[b].apply(a,c))},
eT(a,b){var s=new A.I($.G,b.i("I<0>")),r=new A.dl(s,b.i("dl<0>"))
a.then(A.cI(new A.j1(r,b),1),A.cI(new A.j2(r),1))
return s},
j1:function j1(a,b){this.a=a
this.b=b},
j2:function j2(a){this.a=a},
ce(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bg(b,c,B.b.a3(a.byteLength,s))
return J.mg(B.h.gck(a),a.byteOffset+b*s,(c-b)*s)},
es(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bg(b,c,B.b.a3(a.byteLength,s))
return J.mi(J.ml(a),a.byteOffset+b*s,(c-b)*s)},
e0:function e0(){},
jM(a,b){var s=b>0&&b<=1024?A.jt(b,null,!1,t.gY):null
return new A.eI(a,b,s,b<=0||b>1024?A.a_(t.S,t.W):null)},
mq(){var s,r,q,p,o=new Uint32Array(256)
for(s=0;s<256;++s){for(r=s,q=0;q<8;++q){p=r>>>1
r=(r&1)!==0?(3988292384^p)>>>0:p}o[s]=r}return o},
mp(a){var s,r,q,p,o=new Uint32Array(2048)
B.k.A(o,0,256,a)
for(s=0;s<256;++s){r=a[s]
for(q=1;q<8;++q){r=(a[r&255]^r>>>8)>>>0
p=(q<<8|s)>>>0
if(!(p<2048))return A.a(o,p)
o[p]=r}}return o},
kp(a,b,c){var s,r,q,p,o,n,m,l,k=$.ka(),j=b+c,i=4294967295
if(c>=16){s=A.ce(a,b,j)
r=(c&4294967288)>>>0
for(q=0;q<r;){p=s.getUint32(q,!0)^i
o=s.getUint32(q+4,!0)
i=k[1792+(p&255)]^k[1536+(p>>>8&255)]^k[1280+(p>>>16&255)]^k[1024+(p>>>24&255)]^k[768+(o&255)]^k[512+(o>>>8&255)]^k[256+(o>>>16&255)]^k[o>>>24&255]
q+=8}n=b+q}else n=b
for(m=a.length;n<j;n=l){l=n+1
if(!(n<m))return A.a(a,n)
i=k[(i^a[n])&255]^i>>>8}return(i^4294967295)&2147483647},
K(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jk(a,b){return(B.b.dz(a,b)|B.b.aw(a,32-b))>>>0},
ms(a,b,c,d){var s,r,q,p,o,n,m,l=3266489917,k=d?1367130551:0,j=(2654435761^c^k)>>>0,i=b+c,h=(c&4294967292)>>>0
if(c>=16){s=A.ce(a,b,i)
for(r=0;r<h;){k=j+A.K(s.getUint32(r,!0),l)>>>0
j=A.K((k<<17|k>>>15)>>>0,668265263)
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
m=j+A.K((p|o<<8|n<<16|a[m]<<24)>>>0,l)>>>0
j=A.K((m<<17|m>>>15)>>>0,668265263)
q+=4}}for(k=a.length;q<i;){if(!(q<k))return A.a(a,q)
p=j+A.K(a[q],374761393)>>>0
j=A.K((p<<11|p>>>21)>>>0,2654435761);++q}j=A.K((j^j>>>15)>>>0,2246822519)
j=A.K((j^j>>>13)>>>0,l)
return(j^j>>>16)>>>0},
mr(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=2654435761,b=3266489917,a=668265263,a0=a7?1367130551:0,a1=(2654435761^a6^a0)>>>0,a2=$.ka(),a3=(a6&4294967288)>>>0,a4=4294967295
if(a6>=16){s=A.ce(a5,0,a6)
for(r=0;r<a3;){q=s.getUint32(r,!0)
p=s.getUint32(r+4,!0)
o=q^a4
a4=a2[1792+(o&255)]^a2[1536+(o>>>8&255)]^a2[1280+(o>>>16&255)]^a2[1024+(o>>>24&255)]^a2[768+(p&255)]^a2[512+(p>>>8&255)]^a2[256+(p>>>16&255)]^a2[p>>>24&255]
a0=a1+A.K(q,b)>>>0
a0=A.K((a0<<17|a0>>>15)>>>0,a)+A.K(p,b)>>>0
a1=A.K((a0<<17|a0>>>15)>>>0,a)
r+=8}n=r+4
if(n<=a6){m=s.getUint32(r,!0)
a4=a2[(a4^m&255)&255]^a4>>>8
a4=a2[(a4^m>>>8&255)&255]^a4>>>8
a4=a2[(a4^m>>>16&255)&255]^a4>>>8
a4=a2[(a4^m>>>24&255)&255]^a4>>>8
a1=A.K(A.jk(a1+A.K(m,b)>>>0,17),a)
r=n}for(a0=a5.length;r<a6;r=n){n=r+1
if(!(r<a0))return A.a(a5,r)
l=a5[r]
a4=a2[(a4^l)&255]^a4>>>8
k=a1+A.K(l,374761393)>>>0
a1=A.K((k<<11|k>>>21)>>>0,c)}}else{j=(a6&4294967292)>>>0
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
k=a1+A.K((i|h<<8|g<<16|f<<24)>>>0,b)>>>0
a1=A.K((k<<17|k>>>15)>>>0,a)
r+=4}for(;r<a6;r=n){n=r+1
if(!(r<a0))return A.a(a5,r)
l=a5[r]
a4=a2[(a4^l)&255]^a4>>>8
k=a1+A.K(l,374761393)>>>0
a1=A.K((k<<11|k>>>21)>>>0,c)}}e=(a4^4294967295)&2147483647
a1=A.K((a1^a1>>>15)>>>0,2246822519)
a1=A.K((a1^a1>>>13)>>>0,b)
a1=(a1^a1>>>16)>>>0
a0=a7?2147483648:0
d=(e&2147483647|a0)>>>0
return new A.aL(e,d,d===0&&a1===0?1:a1)},
kq(a,b,c,d,e){var s=e?2147483648:0,r=(a&2147483647|s)>>>0,q=A.ms(b,c,d,e)
return new A.U(r,r===0&&q===0?1:q)},
hR:function hR(a){this.a=a
this.b=0},
c0:function c0(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.x=null},
eI:function eI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.f=_.e=0},
f_:function f_(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=4194304
_.d=134217728
_.e=b
_.w=!0
_.y=c
_.z=d
_.as=_.Q=null
_.CW=_.ch=_.ay=_.ax=_.at=0
_.cx=e
_.cy=f
_.db=g
_.dx=h
_.fr=_.dy=0},
kE(a,b,c){var s,r,q
for(s=b;s<c;s=r){r=s+65536
q=r<c?r:c
B.h.A(a,s,q,$.lT())}},
mU(a){if(a<=4096)return 10
if(a<=65536)return 12
return 14},
mV(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
if(b8<0||b8>b7.length)throw A.f(A.at(b8,0,b7.length,"srcLength",null))
if(b8===0)return 0
s=c1>=0?c1:b9.length
r=0
q=0
if(b8>=13){p=A.mU(b8)
o=32-p
B.e.A(c0,0,B.b.dz(1,p),$.lS())
n=A.ce(b7,0,b8)
m=b8-12
l=b8-5
k=l-4
j=B.b.aw(n.getUint32(0,!0)*2654435761>>>0,o)
c0.$flags&2&&A.c(c0)
if(!(j<16384))return A.a(c0,j)
c0[j]=0
i=n.getUint32(1,!0)
h=B.b.aw(i*2654435761>>>0,o)
A:for(j=b7.length,g=b9.$flags|0,f=1;;){e=f
d=1
c=64
do{b=e+d
d=c>>>6;++c
if(b>m)break A
a=n.getUint32(b,!0)
a0=B.b.aw(a*2654435761>>>0,o)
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
a3=B.b.aw(n.getUint32(a2,!0)*2654435761>>>0,o)
if(!(a3<16384))return A.a(c0,a3)
c0[a3]=a2
b4=n.getUint32(b2,!0)
b5=B.b.aw(b4*2654435761>>>0,o)
if(!(b5<16384))return A.a(c0,b5)
a1=c0[b5]
c0[b5]=b2
if(a1<0||b2-a1>65535||n.getUint32(a1,!0)!==b4){f=b2+1
i=n.getUint32(f,!0)
h=B.b.aw(i*2654435761>>>0,o)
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
mW(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
if(b3<0||b2+b3>b1.length||b5<0||b5>b4.length)throw A.f(A.n6("Invalid LZ4 slice bounds"))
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
if((a|a0|a1|a2)===0){A.kE(b4,n,i)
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
if(a8===0){A.kE(b4,n,i)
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
a5+=a7}n=i}}else if(d>32){a9=e>=16?e:B.b.a3(16+e-1,e)*e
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
b4[n]=g}}if(n!==b5)throw A.f(A.F("LZ4 decoded "+n+" bytes, expected "+b5,null,null))
return n},
f9:function f9(a,b){this.a=a
this.b=b
this.c=0},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o2(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.k.A(a,0,b,$.kk())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.k.A(a,s,q,$.kk())}},
iU(a){var s=0,r=A.ik(t.H),q,p,o,n,m
var $async$iU=A.iJ(function(b,c){if(b===1)return A.i9(c,r)
for(;;)switch(s){case 0:n=A
m=A
s=2
return A.c4(A.eT(A.p(v.G.WebAssembly.instantiate(a)),t.m),$async$iU)
case 2:o=n.p(m.p(c.instance).exports)
for(q=0;q<16;++q){p=B.a0[q]
if(!(typeof o[p]==="function"))throw A.f(A.aW("Missing FastLottie Wasm function: "+p))}o._initialize()
if(t.a.a(A.p(o.memory).buffer).byteLength===0)throw A.f(A.aW("FastLottie Wasm memory is empty"))
$.k=o
return A.ia(null,r)}})
return A.ib($async$iU,r)},
aO(a){var s,r,q=$.k
q.toString
s=a===0?1:a
r=A.j(q.malloc(s))>>>0
if(r===0)throw A.f(A.aW("Could not allocate "+a+" Wasm bytes"))
B.h.aj(A.jz(t.a.a(A.p($.k.memory).buffer),r,a),0,a,0)
return r},
fh(a){var s=new A.b0(!0,a,null,null),r=$.k!=null
if(r)s.c=A.aO(a*4)
else s.d=new Uint32Array(a)
return s},
bM(a,b){var s
if(b<=0)return
s=a.b
if(b>s)throw A.f(A.at(b,0,s,"count",null))
s=a.c
if(s!=null){$.a1=$.a1+1
$.k.fastlottie_clear_pixels(s,b)}else A.o2(a.gt(),b)},
pn(a,b,c,d,e,f,g){var s,r,q,p=a.c
if(p!=null&&e.b!=null&&d>0&&f>=0&&f*2<=e.a){if(f===0)return!0
$.a1=$.a1+1
s=$.k
s.toString
r=a.b
q=e.b
q.toString
A.bJ(s,"fastlottie_fill_solid_spans_v2",[p,r,b,c,d,q,f,g],t.H)
return!0}return!1},
lL(a,b,c,d,e,f,g){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||c<=0||b<0||d.b<e*f||b+(f-1)*c+e>a.b)return!1
$.a1=$.a1+1
s=$.k
s.toString
A.bJ(s,"fastlottie_blend_rect",[r,b,c,q,e,f,g],t.H)
return!0},
pf(a,b,c,d,e,f,g,h){if(h>=255)return A.lL(a,b,c,d,e,f,g)
return!1},
pg(a,b,c,d,e,f,g,h){var s,r=a.c,q=e.b
if(r==null||q==null||d<=0||f<0||f*2>e.a)return!1
if(f===0)return!0
$.a1=$.a1+1
s=$.k
s.toString
A.bJ(s,"fastlottie_blend_solid_v2",[r,a.b,b,c,d,q,f,g,h],t.H)
return!0},
pj(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||i<=0||j<=0||c<=0||b<0||g<0||h<0||g+i>e||h+j>f||d.b<e*f||b+(j-1)*c+i>a.b)return!1
$.a1=$.a1+1
s=$.k
s.toString
A.bJ(s,"fastlottie_inner_shadow",[r,b,c,q,e,f,g,h,i,j,k,l,m,n,o,p],t.H)
return!0},
pi(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2,a3,a4,a5){var s,r,q,p,o=a.c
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
A.bJ(s,"fastlottie_gradient_spans_v2",[o,r,b,c,d,q,f,p,h,i,j?1:0,k,l,m,n,a0,a1,a2,a3,a4,a5],t.H)
return!0},
ph(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q=a.c,p=e.c,o=f.c,n=!0
if(q!=null)if(p!=null)if(o!=null)if(g>0)if(h>0)if(d>0)if(i>=b)if(j>=c){n=g*h
n=e.b<n||f.b<n}if(n)return!1
n=i-b
if((j-c)*d+n<0||(j+h-1-c)*d+n+g>a.b)return!1
$.a1=$.a1+1
n=$.k
n.toString
s=a.b
r=k?1:0
A.bJ(n,"fastlottie_composite_matte",[q,s,b,c,d,p,o,g,h,i,j,r,l?1:0],t.H)
return!0},
n_(){var s,r=$.k==null
if(r)return null
s=A.j($.k.fl_dense_new())
return s!==0?new A.fd(s,A.aO(16)):null},
mZ(){var s,r=$.fe
if(r!=null){$.cX=$.cX+1
return r}s=A.n_()
if(s==null)return null
$.fe=s
$.cX=1
return s},
be:function be(a){this.a=a
this.c=this.b=null},
b0:function b0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fd:function fd(a,b){var _=this
_.a=a
_.b=b
_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
fg:function fg(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
ff:function ff(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
bq(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
while(a instanceof A.M)a=a.a
if(a instanceof A.Y){s=a.c
if(!s.gaq()){r=a5.da(a7)
A.cC(s,b,c,d,e,a0,a1,a2,r)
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
A.bq(s[k],b,q,p,o,n,m,l,a3,a4,a5,a6,j)}return}if(a instanceof A.aM){i=A.o9(a.a,a.b,b,A.jU(c,d,e,a0,a3),a5,a6,a7)
if(i!=null&&i.r>0)a4.aa(i,c,d,e,a0,a1,a2)
return}if(a instanceof A.aw){s=a.a
j=s.length
if(j===0)return
h=a.b
if(h===1){for(k=0;k<s.length;++k)A.bq(s[k],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(j===1){if(h===3||h===4)return
if(0>=j)return A.a(s,0)
A.bq(s[0],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(a.ga6())g=a5.fV(a,b,a6,a7)
else{g=a5.eJ(a7)
A.lf(a,b,A.jU(c,d,e,a0,a3),g,a5,a6,a7)}if(g.r>0)a4.aa(g,c,d,e,a0,a1,a2)
return}if(a.ga6()){a4.aa(a5.dD(a,b),c,d,e,a0,a1,a2)
return}if(c===1&&d===0&&e===0&&a0===1&&a1===0&&a2===0)A.ii(a,b,a3,a4)
else{f=a5.fx
f.j(0)
A.ii(a,b,A.jU(c,d,e,a0,a3),f)
a4.aa(f,c,d,e,a0,a1,a2)}},
jU(a,b,c,d,e){var s=Math.max(a*a+b*b,c*c+d*d)
return s<=1e-12?e:e/s},
lq(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b7.e,b4=b3.m(b8),b5=b4.length,b6=b5/6|0
if(b6===0)return
s=b7.f
r=b7.r
if(r.length!==0){q=b3.b.a
if(b8<=B.f.ga2(q)){p=B.a.ga2(r).a
s=p}else if(b8>=B.f.gae(q)){p=B.a.gae(r).a
s=p}else{b3=b3.r
if(!(b3<r.length))return A.a(r,b3)
o=r[b3]
n=o.a
m=o.b
p=n&&m
s=n}}else p=s
c0.a4(s)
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
c0.U(k*e+i*d+g,j*e+h*d+f,k*a6+i*a7+g,j*a6+h*a7+f,k*a8+i*a9+g,j*a8+h*a9+f,r+g,q+f,b9)}}}else{if(0>=b5)return A.a(b4,0)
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
c0.U(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}else{b3=(p?0:b6-1)*6
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
e=b4[b3];++b3
if(!(b3<b5))return A.a(b4,b3)
d=b4[b3]
c0.q(e,d)
for(c=1;c<=l;++c,d=a5,e=a4){b0=b6-c
if(p){b1=B.b.Z(b0+1,b6)
b2=B.b.Z(b0,b6)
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
c0.U(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}c0.a1()},
lf(a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a3.j(0)
s=a0.a
r=s.length
if(r===0)return
if(0>=r)return A.a(s,0)
r=a6+1
A.bq(s[0],a1,1,0,0,1,0,0,a2,a3,a4,a5,r)
if(s.length===1){s=a0.b
if(s===3||s===4)a3.j(0)
return}q=a4.eK(a6)
p=a4.eL(a6)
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
o=a4.k3=new A.fl(n,m,l,k,j,i,h,g,f,new Uint8Array(256),A.h([],e),A.h([],e),A.h([],t.gy),A.h([],d),A.h([],d),A.h([],d),A.a_(c,b),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.a_(c,b),A.h([],e),A.h([],e),A.h([],t.f7),A.h([],t.gL),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],e),A.h([],d),A.h([],d),A.h([],d),A.h([],e))}for(n=a0.b,m=n!==3,l=n===4,k=n!==2,j=n===5,a=1;a<s.length;++a){if(a3.r===0)i=!m||l
else i=!1
if(i)break
q.w=q.r=q.f=0
q.x=!1
A.bq(s[a],a1,1,0,0,1,0,0,a2,q,a4,a5,r)
p.w=p.r=p.f=0
p.x=!1
if(!A.oX(a3,q,n,p,o)){if(!k||j)a3.aa(q,1,0,0,1,0,0)
continue}a3.w=a3.r=a3.f=0
a3.x=!1
a3.aa(p,1,0,0,1,0,0)}},
ii(a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(a3 instanceof A.am){A.lq(a3,a4,a5,a6,null)
return}if(a3 instanceof A.aY){a6.a4(!0)
s=a6.gh5()
a3.fd(a4,s,s,new A.ij(a6,a5),a6.ghh())
return}if(a3 instanceof A.aK){r=a3.r.m(a4)
q=a3.w.m(a4)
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
a6.a4(!0)
s=o-m
a6.q(p,s)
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
a6.U(i,o,i,h,j,s,p,s,a5)}a6.a1()
return}s=a3.x.m(a4)
if(0>=s.length)return A.a(s,0)
c=B.c.F(s[0],0,Math.min(Math.abs(n),Math.abs(m)))
if(c<=0.0001){a6.a4(!0)
s=p+n
j=o-m
a6.q(s,j)
i=o+m
h=p-n
if(!a3.f){a6.q(s,i)
a6.q(h,i)
a6.q(h,j)}else{a6.q(h,j)
a6.q(h,i)
a6.q(s,i)}a6.a1()
return}b=c*0.5522847498307936
a6.a4(!0)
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
a6.U(s,d,s,a1,a,h,g,h,a5)
a6.q(a0,h)
a2=a0-b
a6.U(a0,h,a2,h,f,a1,f,d,a5)
a6.q(f,i)
a6.U(f,i,f,e,a2,j,a0,j,a5)
a6.q(g,j)
a6.U(g,j,a,j,s,e,s,i,a5)}else{a6.U(s,i,s,e,a,j,g,j,a5)
a6.q(a0,j)
a1=a0-b
a6.U(a0,j,a1,j,f,e,f,i,a5)
a6.q(f,d)
i=d+b
a6.U(f,d,f,i,a1,h,a0,h,a5)
a6.q(g,h)
a6.U(g,h,a,h,s,i,s,d,a5)}a6.a1()}},
o9(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=c.length
if(a0>=b)return null
s=a.b.m(a1)
if(0>=s.length)return A.a(s,0)
r=B.c.F(s[0],0,100)/100
s=a.c.m(a1)
if(0>=s.length)return A.a(s,0)
q=B.c.F(s[0],0,100)/100
p=Math.abs(q-r)
if(p<0.000001)return null
if(!(a0<c.length))return A.a(c,a0)
o=c[a0]
n=a3.eO(a4)
s=a4+1
A.bq(o,a1,1,0,0,1,0,0,a2,n,a3,s,a5)
if(p>=0.999999)return n
m=Math.min(r,q)
l=a.d.m(a1)
if(0>=l.length)return A.a(l,0)
k=B.c.Z(m+l[0]/360,1)
j=k+p
if(!a.e){i=A.lx(o,a1,a2,a3,n,s,a5)
h=0}else{g=a3.fe(a4,a,a1,a2)
if(g==null){g=a3.eM(a4,b+1)
g.$flags&2&&A.c(g)
m=g.length
if(0>=m)return A.a(g,0)
g[0]=0
for(f=0,e=0;e<b;){if(!(e<c.length))return A.a(c,e)
l=c[e]
f+=A.lx(l,a1,a2,a3,e===a0?n:null,s,a5);++e
if(!(e<m))return A.a(g,e)
g[e]=f}a3.fD(a4,a,a1,a2)}c=g.length
if(!(b<c))return A.a(g,b)
i=g[b]
if(!(a0<c))return A.a(g,a0)
h=g[a0]}d=a3.eN(a4)
c=a3.RG
A.lo(n,k*i-h,Math.min(j,1)*i-h,d,c)
if(j>1)A.lo(n,-h,(j-1)*i-h,d,c)
return d},
lx(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i,h
if(a.ga6()){s=d.ff(a)
if(s!=null)return s}r=A.dn()
if(e!=null)r.scu(e)
else{r.scu(d.eI(f))
A.bq(a,b,1,0,0,1,0,0,c,r.aP(),d,f,g)}q=0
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
q+=Math.sqrt(n*n+o*o)}}++p}if(a.ga6()){o=d.bA
o.D(0,a)
if(o.a>=256)o.D(0,new A.a3(o,o.$ti.i("a3<1>")).ga2(0))
n=d.ay
n.toString
o.n(0,a,new A.af(n,q,t.b_))}return q},
lo(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
k=a7.aE(l+1)
k.$flags&2&&A.c(k)
q=k.length
if(0>=q)return A.a(k,0)
k[0]=0
for(j=0;j<l;j=h){i=p+j
h=j+1
g=p+B.b.Z(h,n)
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
if(a1>a0+1e-7)if(m&&a0<=1e-7&&a1>=a-1e-7){a6.a4(!0)
for(a2=p;a2<o;++a2){q=a3.a
if(!(a2>=0&&a2<q.length))return A.a(q,a2)
q=q[a2]
f=a3.b
if(!(a2<f.length))return A.a(f,a2)
a6.q(q,f[a2])}a6.a1()}else A.ln(a3,p,n,m,k,l,a0,a1,a6)
s+=a
if(s>=a5)break}},
ln(a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5-1
for(s=a4.length,r=0;r<a;){q=B.b.I(r+a,1)
p=q+1
if(!(p<s))return A.a(a4,p)
if(a4[p]<=a6)r=p
else a=q}a8.a4(!1)
o=a1+r
p=r+1
n=a1+B.b.Z(p,a2)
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
c=a1+B.b.Z(f,a2)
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
a8.q(p,m[c])}a8.a1()},
nU(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=b2.a,a9=a8.length,b0=b2.c
for(s=0,r=0;r<a9;++r){q=(r&1)===0?0.01:0.1
if(!(r<a8.length))return A.a(a8,r)
p=a8[r].m(b3)
if(0>=p.length)return A.a(p,0)
o=Math.max(q,p[0])
b0.$flags&2&&A.c(b0)
if(!(r<b0.length))return A.a(b0,r)
b0[r]=o
s+=o}if(s<=0)return
a8=b2.b.m(b3)
if(0>=a8.length)return A.a(a8,0)
n=B.c.Z(a8[0],s)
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
f=b5.aE(g+1)
f.$flags&2&&A.c(f)
q=f.length
if(0>=q)return A.a(f,0)
f[0]=0
for(e=0;e<g;e=c){d=j+e
c=e+1
b=j+B.b.Z(c,i)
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
if((a5&1)===0&&a7>a6+1e-7)A.ln(b1,j,i,h,f,g,a6,a7,b4)
a5=(a5+1)%a9
if(!(a5<a8))return A.a(b0,a5)
a4=b0[a5]}}},
b7(a,b,c,d,e,f,g,h,i,j){var s,r,q=f+h,p=g+i,o=q*q+p*p
if(o>1e-12&&j<5){s=1/Math.sqrt(o)
q*=s
p*=s
if(j<2||b*(1-(f*q+g*p))>c){r=j+1
A.b7(a,b,c,d,e,f,g,q,p,r)
a.q(d+b*q,e+b*p)
A.b7(a,b,c,d,e,q,p,h,i,r)
return}}if(j===0)a.q(d+b*h,e+b*i)},
jZ(a,b,c,d,e,f,g,h,i){A.b7(a,b,c,d,e,f,g,h,i,0)
a.q(d+b*h,e+b*i)},
iD(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a8?-1:1,d=b.length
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
if(l<-0.999){A.jZ(a,a0,a2,a6,a7,n,s,s,q)
A.jZ(a,a0,a2,a6,a7,s,q,m,p)}else A.jZ(a,a0,a2,a6,a7,n,s,m,p)}else{a.q(j,i)
a.q(h,g)}},
lm(e6,e7,e8,e9,f0,f1,f2,f3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5
if(e7<=0)return
if(f3.a&&f3.hm(e6,e7,e8,e9,f0,f1,f2))return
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
c=m.aE(e)
b=l.aE(e)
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
if(q){f2.a4(!0)
h=b3+e7
f2.q(h,b4)
A.b7(f2,e7,r,b3,b4,1,0,0,1,0)
a=b3+k
f2.q(a,b4+e7)
A.b7(f2,e7,r,b3,b4,0,1,-1,0,0)
a0=b4+k
f2.q(b3+j,a0)
A.b7(f2,e7,r,b3,b4,-1,0,0,-1,0)
f2.q(a,b4+j)
A.b7(f2,e7,r,b3,b4,0,-1,1,0,0)
f2.q(h,a0)
f2.a1()}else if(p){f2.a4(!0)
h=b3-e7
a=b4-e7
f2.q(h,a)
a0=b3+e7
f2.q(a0,a)
a=b4+e7
f2.q(a0,a)
f2.q(h,a)
f2.a1()}continue}b5=d?a7:a7-1
b6=o.aE(b5)
b7=n.aE(b5)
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
b7[b8]=0}}if(d){f2.a4(!0)
for(c4=b5-1,c5=0;c5<a7;++c5){c6=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iD(f2,b6,b7,e7,s,r,e9,c6,c5,h,b[c5],!1)}f2.a1()
f2.a4(!0)
for(c5=a7-1;c5>=0;--c5){c7=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iD(f2,b6,b7,e7,s,r,e9,c5,c7,h,b[c5],!0)}f2.a1()}else{f2.a4(!0)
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
A.iD(f2,b6,b7,e7,s,r,e9,c5-1,c5,a0,b[c5],!1)}d0=b5-1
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
A.b7(f2,e7,r,d1,d2,h,d3,d3,d4,0)
h=e7*d4
f2.q(d1+a0,d2+h)
a0=-d3
A.b7(f2,e7,r,d1,d2,d3,d4,d4,a0,0)
f2.q(d1+h,d2+e7*a0)}else{f2.q(d5,d6)
f2.q(d7,d8)}for(c5=a7-2;c5>=1;c5=d9){d9=c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iD(f2,b6,b7,e7,s,r,e9,c5,d9,h,b[c5],!0)}e0=c[0]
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
A.b7(f2,e7,r,e0,e1,e3,a1,a1,h,0)
f2.q(e0+e7*a1,e1+a)
A.b7(f2,e7,r,e0,e1,a1,h,h,e2,0)
f2.q(e0+a,e1+a0)}else f2.q(e4,e5)
f2.a1()}}},
oX(a,b,c,d,e){var s,r,q,p,o
d.j(0)
if(c===1){d.aa(a,1,0,0,1,0,0)
d.aa(b,1,0,0,1,0,0)
return!0}s=A.lz(a)
r=s==null
if(!r&&!isFinite(s.a[0]))return!1
q=A.lz(b)
p=q==null
if(!p&&!isFinite(q.a[0]))return!1
if(r){if(c===3||c===4||p)return!0
return A.jY(a,b,c,d,e)}if(p){if(c===4)return!0
return A.jY(a,b,c,d,e)}r=s.a
p=r[2]
o=q.a
if((p<o[0]-0.000006||o[2]<r[0]-0.000006||r[3]<o[1]-0.000006||o[3]<r[1]-0.000006)&&c===4)return!0
return A.jY(a,b,c,d,e)},
lz(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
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
return new A.bp([j,i,h,g])},
jY(p2,p3,p4,p5,p6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1={}
p1.a=p1.b=0
s=p6.z
B.a.j(s)
r=new A.iv(p1,p6)
if(!r.$2(p2,1)||!r.$2(p3,0))return!1
if(p1.b===0)return!0
B.a.az(s,new A.iw(p6))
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
e8=new A.iC(e7,e4,e5,e6)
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
if(!A.le(g5,g9,a3,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1
g6=d5
g5=g9}}}h0=e8.$3(f6,f7,g2)
if(h0!==g5){s=g3?f8:0
if(!A.le(g5,h0,s,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1}}h1=e9.length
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
B.a.az(h2,new A.ix(e4,e9))
B.a.az(h4,new A.iy(e4,e9,f0))
B.a.az(h3,new A.iz(e5,e9,f0))
B.a.az(h5,new A.iA(e5,e9,f0))
h9=p6.k1
B.a.j(h9)
i0=p6.k2
B.a.j(i0)
i1=p6.k3
B.a.j(i1)
i2=p6.k4
for(s=t.X;i2.length<e4.length;)B.a.l(i2,A.h([],s))
for(m=0;m<e4.length;++m){if(!(m<i2.length))return A.a(i2,m)
B.a.j(i2[m])}i3=new A.iu(h9,i0,i1,i2)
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
j8=A.ih(j2!==0,j3!==0,p4)
j9=A.ih(j2+s!==0,j3+p!==0,p4)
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
l4=A.ih(k5!==0,k6!==0,p4)
if(l4===A.ih(k5-s*l3!==0,k6-p*l3!==0,p4))continue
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
for(m8=m5,m9=m6;n0=m8-1,n1=!1,m8>0;m8=n0,m9=n3){B.a.n(i1,m9,!0)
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
B.a.ah(l7,l6)
B.a.l(l9,l7.length)
B.a.l(m0,o4)
B.a.l(m1,o1)
B.a.l(m2,o2)
B.a.l(m3,o3)}B.a.az(m4,new A.iB(m1,m3,m2))
for(o9=0;o9<m4.length;++o9){p0=m4[o9]
if(!(p0<l8.length))return A.a(l8,p0)
s=l8[p0]
if(!(p0<l9.length))return A.a(l9,p0)
p=l9[p0]
if(!(p0<m0.length))return A.a(m0,p0)
A.o7(l7,s,p,m0[p0],e4,e5,p5)}return!0},
ih(a,b,c){var s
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
ly(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jR(a,b){var s=4294967296,r=B.b.O(a,s),q=B.b.O(b,s)
return(A.ly((a>>>0^r>>>0)>>>0,73856093)^A.ly((b>>>0^q>>>0)>>>0,19349663))&2147483647},
le(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.length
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
k=b}j=A.jR(k,l)
i=a7.h(0,j)
if(i!=null)for(d=i.length,r=a3.length,h=a4.length,g=0;g<d;++g){f=i[g]
if(!(f>=0&&f<r))return A.a(a3,f)
if(a3[f]===k){if(!(f<h))return A.a(a4,f)
e=a4[f]===l}else e=!1
if(e){if(!(f<a5.length))return A.a(a5,f)
B.a.n(a5,f,a5[f]+m)
if(!(f<a6.length))return A.a(a6,f)
B.a.n(a6,f,a6[f]+n)
return!0}}d=a3.length
if(d>=32768)return!1
B.a.l(a3,k)
B.a.l(a4,l)
B.a.l(a5,m)
B.a.l(a6,n)
r=a7.h(0,j)
if(r==null){r=A.h([],t.X)
a7.n(0,j,r)}B.a.l(r,d)
return!0},
o7(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4-a3
a8.a4(!0)
for(s=0,r=0,q=0,p=0;p<a1;++p){o=a5+p
n=a3+B.b.Z(o,a1)
m=a2.length
if(!(n<m))return A.a(a2,n)
l=a2[n]
n=a6.length
if(!(l>=0&&l<n))return A.a(a6,l)
k=a6[l]
j=a7.length
if(!(l<j))return A.a(a7,l)
i=a7[l]
o=a3+B.b.Z(o+1,a1)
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
s=k}a8.a1()},
lB(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Raster output is too small"
if(d<0||e<0||d>65535||e>65535)throw A.f(A.aG("Raster dimensions "+d+"x"+e+" must be in 0..65535",h))
s=d
r=d*e
n=s
if(typeof n!=="number")return n.an()
if(!(n<d))if(e>0){n=s
m=B.b.a3(c.gt().length,e)
if(typeof n!=="number")return n.ba()
m=n>m
n=m}else n=!1
else n=!0
if(n)throw A.f(A.aG(g,h))
n=s
if(typeof n!=="number")return n.W()
l=n*e
if(l>c.gt().length)throw A.f(A.aG(g,h))
n=f.b
if(n)A.bM(c,l)
else A.bA(c.gt(),l)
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
try{A.is(a,b,255,c,0,0,s,0,0,d,e,q,0,0,p,0,0,h,f,0,!0,n)
j=Math.max(A.j(r),f.b2)
f.b2=0
i=j<=65536&&!f.Q
f.Q=!1
if(i){if(++f.by>=16){f.by=0
f.hX()}}else f.by=0}finally{f.sfK(o)
if(o==null)f.d3()}},
is(e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6=null
if(f4>=f6||f5>=f7||e9<=0)return
s=g8?f0:e6
r=e7.w
q=g5.aF
p=e7.z
if(p)g5.aF=g5.fB(J.ap(r))
else g5.aF=null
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
if(typeof d5!=="number")return d5.b8()
if(!(d5>=0))break
A:{n=J.V(r,o)
if(!n.ch){d5=n
if(!d5.e)d5=(d5.b!=null||d5.f!=null)&&e8>=d5.c&&e8<d5.d
else d5=!1
d5=!d5}else d5=!0
if(d5)break A
d5=n
d6=d5.a.e.m(e8)
if(0>=d6.length)return A.a(d6,0)
m=B.c.M(B.b.F(B.c.J(e9*A.b5(d6[0])/100),0,255)*d5.aX(e8)/255)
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
d6=A.j(i)
d8=d5.a.e.m(e8)
if(0>=d8.length)return A.a(d8,0)
d5=B.c.M(B.b.F(B.c.J(d6*A.b5(d8[0])/100),0,255)*d5.aX(e8)/255)>0
d7=d5}}h=d7
if(l!=null&&!h&&!j)break A
if(!h){if(J.l(k,0))A.c6(n,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,0,!0,!1,!1,!1,!0)
else{g=n.ag(e8)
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
if(typeof d5!=="number")return d5.ac()
if(typeof d6!=="number")return A.v(d6)
b=d5-d6
d6=c
d5=e
if(typeof d6!=="number")return d6.ac()
if(typeof d5!=="number")return A.v(d5)
a=d6-d5
d5=b
if(typeof d5!=="number")return d5.ba()
if(d5>0){d5=a
if(typeof d5!=="number")return d5.ba()
d5=d5>0}else d5=!1
if(d5){if(n.f==null){d5=n.b
d9=d5==null?e6:d5.gcP()}else d9=e6
a0=d9
d5=!1
if(a0!=null)if(a0.y!=null){if(s!=null){d6=$.k
if(d6!=null){d5=a0.y
d6=!1
if(d5.w){d5=d5.f
if(d5!=null)if(d5.a!=null){d5=d5.m(0)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]!==0}else d5=!0
else d5=d6}else d5=d6
d5=!d5}}}else d5=!0
if(d5){A.c6(n,e8,e9,f0,f1,f2,f3,f,e,d,c,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,k,!0,!1,!1,!1,!0)
break A}d5=b
d6=a
if(typeof d5!=="number")return d5.W()
if(typeof d6!=="number")return A.v(d6)
a1=g5.au(d4,d5*d6)
if(g8){d5=b
d6=a
if(typeof d5!=="number")return d5.W()
if(typeof d6!=="number")return A.v(d6)
A.bM(a1,d5*d6)}else{d5=a1
d6=d5.c
if(d6!=null){d8=d3.a(A.p($.k.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}d6=b
d8=a
if(typeof d6!=="number")return d6.W()
if(typeof d8!=="number")return A.v(d8)
A.bA(d5,d6*d8)}A.c6(n,e8,e9,a1,f,e,b,f,e,d,c,f8,f9,g0,g1,g2,g3,g4,g5,c6,g7,g8,0,!0,!0,!1,!1,!0)
if(s!=null){d5=e
if(typeof d5!=="number")return d5.ac()
d6=f
if(typeof d6!=="number")return A.v(d6)
e1=A.lL(s,(d5-f2)*f3+d6-f1,f3,a1,b,a,k)}else e1=!1
a2=e1
if(!a2){d5=f0.c
if(d5!=null){d6=d3.a(A.p($.k.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=f
if(typeof d6!=="number")return d6.ac()
d8=e
if(typeof d8!=="number")return d8.ac()
e2=a1
e3=e2.c
if(e3!=null){e4=d3.a(A.p($.k.memory).buffer)
e0=e2.b
e2=new Uint32Array(e4,e3,e0)}else{e2=e2.d
e2.toString}A.kS(d5,d6-f1,d8-f2,f3,e2,0,0,b,b,a,k,255)}}}}break A}a3=n.y===3||n.y===4
a4=n.ag(e8)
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
if(typeof d5!=="number")return d5.b8()
if(typeof d6!=="number")return A.v(d6)
if(!(d5>=d6)){d5=a6
d6=a8
if(typeof d5!=="number")return d5.b8()
if(typeof d6!=="number")return A.v(d6)
d6=d5>=d6
d5=d6}else d5=!0
if(d5)break A
a9=l.ag(e8)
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
if(typeof d5!=="number")return d5.an()
if(typeof d6!=="number")return A.v(d6)
if(d5<d6){d5=b1
d6=b3
if(typeof d5!=="number")return d5.an()
if(typeof d6!=="number")return A.v(d6)
e5=d5<d6}else e5=!1
b4=e5
if(!j&&!b4)break A
if(j&&!b4&&J.l(k,0)&&c4){A.c6(n,e8,e9,f0,f1,f2,f3,a5,a6,a7,a8,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,0,!0,!1,!1,!1,!0)
break A}b5=j?a5:b0
b6=j?a6:b1
b7=j?a7:b2
b8=j?a8:b3
d5=b7
d6=b5
if(typeof d5!=="number")return d5.ac()
if(typeof d6!=="number")return A.v(d6)
b9=d5-d6
d6=b8
d5=b6
if(typeof d6!=="number")return d6.ac()
if(typeof d5!=="number")return A.v(d5)
c0=d6-d5
d5=b9
d6=c0
if(typeof d5!=="number")return d5.W()
if(typeof d6!=="number")return A.v(d6)
c1=d5*d6
c2=g5.au(c7,c1)
if(g8)A.bM(c2,c1)
else{d5=c2
d6=d5.c
if(d6!=null){d8=d3.a(A.p($.k.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}A.bA(d5,c1)}A.c6(n,e8,e9,c2,b5,b6,b9,b5,b6,b7,b8,f8,f9,g0,g1,g2,g3,e6,g5,c6,g7,g8,0,!0,!0,!1,!1,!0)
c3=g5.au(c8,c1)
if(g8)A.bM(c3,c1)
else{d5=c3
d6=d5.c
if(d6!=null){d8=d3.a(A.p($.k.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}A.bA(d5,c1)}if(b4)A.c6(l,e8,i,c3,b5,b6,b9,b0,b1,b2,b3,f8,f9,g0,g1,g2,g3,e6,g5,c6,g7,g8,0,!0,!0,!a3,!1,!0)
if(c5){d5=f0.c
if(d5!=null){d6=d3.a(A.p($.k.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=c2
d8=d6.c
if(d8!=null){e2=d3.a(A.p($.k.memory).buffer)
e0=d6.b
d6=new Uint32Array(e2,d8,e0)}else{d6=d6.d
d6.toString}d8=c3
e2=d8.c
if(e2!=null){e3=d3.a(A.p($.k.memory).buffer)
e0=d8.b
d8=new Uint32Array(e3,e2,e0)}else{d8=d8.d
d8.toString}A.o5(d5,f1,f2,f3,d6,d8,b9,c0,b5,b6,j,a3,k,g4)
break A}if(J.l(k,0)&&g8&&A.ph(f0,f1,f2,f3,c2,c3,b9,c0,b5,b6,j,a3)){++g5.x
break A}d5=f0.c
if(d5!=null){d6=d3.a(A.p($.k.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=c2
d8=d6.c
if(d8!=null){e2=d3.a(A.p($.k.memory).buffer)
e0=d6.b
d6=new Uint32Array(e2,d8,e0)}else{d6=d6.d
d6.toString}d8=c3
e2=d8.c
if(e2!=null){e3=d3.a(A.p($.k.memory).buffer)
e0=d8.b
d8=new Uint32Array(e3,e2,e0)}else{d8=d8.d
d8.toString}A.o4(d5,f1,f2,f3,d6,d8,b9,c0,b5,b6,j,a3,k)}d5=o
if(typeof d5!=="number")return d5.ac()
o=d5-1}}finally{if(p)--g5.e6
g5.scU(q)}},
o5(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=c0+b8,a9=c1+b9,b0=c5.a.gt(),b1=c5.b*2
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
a6=a3===255?a0:A.H(a0,a3)
if(j)a6=A.ak(a6,e)
if(a6===0)continue
a7=c+b
if(r){if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.r(a6,b2[a7])}else{if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.b1(a6,b2[a7],c4)}b2.$flags&2&&A.c(b2)
if(!(a7>=0&&a7<s))return A.a(b2,a7)
b2[a7]=a}}},
o4(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=c7-c0,b8=!d0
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
j=A.r(k,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
i=A.r(i,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
g=A.r(g,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
e=A.r(e,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=e}}m+=4
continue}a1=d>>>24
if(k!==0&&a1!==0){a2=a1===255?k:A.H(k,a1)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.r(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}a3=c>>>24
if(i!==0&&a3!==0){a2=a3===255?i:A.H(i,a3)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a4=b>>>24
if(g!==0&&a4!==0){a2=a4===255?g:A.H(g,a4)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a5=a>>>24
if(e!==0&&a5!==0){a2=a5===255?e:A.H(e,a5)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
a7=c4[j]>>>24
if(a7!==0){a2=a7===255?a6:A.H(a6,a7)
a8=n+m
if(!(a8>=0&&a8<r))return A.a(b9,a8)
j=A.r(a2,b9[a8])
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
j=A.r(k,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
i=A.r(i,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
g=A.r(g,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
e=A.r(e,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=e}}m+=4
continue}a9=255-(d>>>24)
if(k!==0&&a9!==0){a2=a9===255?k:A.H(k,a9)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.r(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}b0=255-(c>>>24)
if(i!==0&&b0!==0){a2=b0===255?i:A.H(i,b0)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b1=255-(b>>>24)
if(g!==0&&b1!==0){a2=b1===255?g:A.H(g,b1)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b2=255-(a>>>24)
if(e!==0&&b2!==0){a2=b2===255?e:A.H(e,b2)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
b3=255-(c4[j]>>>24)
if(b3!==0){a2=b3===255?a6:A.H(a6,b3)
a8=n+m
if(!(a8>=0&&a8<r))return A.a(b9,a8)
j=A.r(a2,b9[a8])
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
a2=b3===255?a6:A.H(a6,b3)
a8=n+m
if(r){if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.r(a2,b9[a8])}else{if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.b1(a2,b9[a8],d1)}b9.$flags&2&&A.c(b9)
if(!(a8>=0&&a8<s))return A.a(b9,a8)
b9[a8]=f}}},
iH(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
iF(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
iI(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
iG(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
k2(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
k3(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
k0(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
k1(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
ab(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.aG(a)+d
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
cC(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k
if(a.gaq()){i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g
i[5]=h
return}if(a.gbK()){a.bX(b)
s=a.z
r=a.Q
i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g+c*s+e*r
i[5]=h+d*s+f*r
return}q=a.cC(b)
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
lk(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h=a.cx,g=h*6,f=a3.b
if(!(h<f.length))return A.a(f,h)
if(f[h]===a3.c)return g
s=a3.a
r=a.db
if(r==null){q=a2
p=a1
o=a0
n=e
m=d
l=c}else{k=A.lk(r,b,c,d,e,a0,a1,a2,a3,a4)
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
q=s[j]}A.cC(a.a,b,l,m,n,o,p,q,a4)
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
c6(m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9=null
if(!m0.em(m1))return
g=o1?m3:l9
f=o6?255:m0.hA(m1,m2)
e=o3?m0.aX(m1):255
if(f===0||e===0)return
if(!o6)d=o5&&f===255&&e===255
else d=!0
c=d?l9:m0.as
if(c!=null){b=m0.ag(m1)
if(b==null)return
d=m7-65537
a=m9+65537
a0=A.ab(A.iH(b,n1,n3,n5),d,a,-1)
a1=m8-65537
a2=n0+65537
a3=A.ab(A.iI(b,n2,n4,n6),a1,a2,-1)
a4=A.aa(A.iF(b,n1,n3,n5),d,a,1)
a5=A.aa(A.iG(b,n2,n4,n6),a1,a2,1)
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
b6=B.b.aK(B.b.I(d,8),32)
a=-b5
b7=B.b.aK(B.b.I(a,8),32)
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
if(typeof d!=="number")return A.v(d)
q=c4+d
d=r
if(typeof d!=="number")return A.v(d)
p=c5+d
d=s
if(typeof d!=="number")return A.v(d)
o=c6+d
d=r
if(typeof d!=="number")return A.v(d)
n=c7+d
m=o4&&n7==null&&J.l(s,0)&&J.l(r,0)&&c4===a6&&c5===a7&&c6===a8&&c7===a9
d=o
a=q
if(typeof d!=="number")return d.ac()
if(typeof a!=="number")return A.v(a)
c8=d-a
a=n
d=p
if(typeof a!=="number")return a.ac()
if(typeof d!=="number")return A.v(d)
c9=a-d
l=m?m3:n8.au(n9*3+2,c8*c9)
k=m?m4:q
j=m?m5:p
d0=m?m4:c4
d1=m?m5:c5
i=m?m6:c8
if(!m){d=c8*c9
if(n8.b)A.bM(l,d)
else A.bA(l.gt(),d)}h=n8.aF
n8.aF=null
try{d=s
if(typeof d!=="number")return A.v(d)
a=r
if(typeof a!=="number")return A.v(a)
a1=m?n9:n9+1
a2=m?o1:n8.b
A.c6(m0,m1,255,l,k,j,i,q,p,o,n,n1,n2,n3,n4,n5+d,n6+a,l9,n8,a1,o0,a2,0,!1,!1,!1,!0,!0)}finally{n8.scU(h)}d2=A.aI(f*e)
if(!o5)d3=b4===0&&b5===0
else d3=!0
d=!1
if(!d3)if(n7==null)if(o2===0)if(g!=null)if(J.l(i,c8))if(d0===c4)if(d1===c5)d=(!m||d2===255)&&A.pj(g,(a7-m5)*m6+a6-m4,m6,l,c8,c9,a6-c4,a7-c5,a8-a6,a9-a7,b6,b7,b8,b9,(255-c.aU(16)<<16|255-c.aU(8)<<8|255-c.aU(0))>>>0,d2)
if(d)return
A.o3(c,d2,o2,l.gt(),d0,d1,i,new A.bp([c4,c5,c6,c7]),m3.gt(),m4,m5,m6,new A.bp([a6,a7,a8,a9]),b6,b7,b8,b9,m,d3,n7)
return}d4=o7?m0.at:l9
if(d4==null)d5=l9
else{d6=d4.a.m(m1)
d=d4.b.m(m1)
if(0>=d.length)return A.a(d,0)
d=A.aZ(d[0])
a=d6.length
if(0>=a)return A.a(d6,0)
a1=A.aZ(d6[0])
if(1>=a)return A.a(d6,1)
a2=A.aZ(d6[1])
if(2>=a)return A.a(d6,2)
d5=(d<<24|a1<<16|a2<<8|A.aZ(d6[2]))>>>0}d7=o5&&d5!=null&&d5>>>24===255?l9:d5
if(e!==255||d7!=null){d=d7==null
d2=d?e:A.aI((d7>>>24)*e)
if(d2===0)return
b=m0.ag(m1)
if(b==null)return
a6=A.ab(A.iH(b,n1,n3,n5),m7,m9,-1)
a7=A.ab(A.iI(b,n2,n4,n6),m8,n0,-1)
a8=A.aa(A.iF(b,n1,n3,n5),m7,m9,1)
a9=A.aa(A.iG(b,n2,n4,n6),m8,n0,1)
c8=a8-a6
c9=a9-a7
if(c8<=0||c9<=0)return
a=c8*c9
l=n8.au(n9*3+2,a)
if(o1)A.bM(l,a)
else A.bA(l.gt(),a)
A.c6(m0,m1,m2,l,a6,a7,c8,a6,a7,a8,a9,n1,n2,n3,n4,n5,n6,n7,n8,n9+1,o0,o1,0,!1,!1,o5,!1,!1)
d8=l.gt()
d9=m3.gt()
e0=(a7-m5)*m6+a6-m4
for(a=d9.length,a1=o2===0,a2=d8.length,e1=d9.$flags|0,e2=0;e2<c9;++e2,e0+=m6)for(e3=e2*c8,e4=0;e4<c8;++e4){e5=e3+e4
if(!(e5>=0&&e5<a2))return A.a(d8,e5)
e6=d8[e5]
if(e6===0)continue
if(d)e7=A.H(e6,d2)
else{e8=(e6>>>24)*d2+128
e7=A.H((d7&16777215|4278190080)>>>0,B.b.I(e8+B.b.I(e8,8),8))}e9=e0+e4
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.r(e7,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.b1(e7,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<a))return A.a(d9,e9)
d9[e9]=e5}return}if(m0.gea()){f0=m0.db
f1=n8.dB(n9)
if(f0==null)A.cC(m0.a,m1,n1,n2,n3,n4,n5,n6,f1)
else{f2=n8.aF
if(f2!=null){f3=A.lk(f0,m1,n1,n2,n3,n4,n5,n6,f2,f1)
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
A.cC(m0.a,m1,a,a1,a2,e1,e3,f4[e5],f1)}else{for(e6=f0,f5=1;e6!=null;e6=e6.db)++f5
f6=n8.p1
while(f6.length<f5)B.a.l(f6,l9)
f7=f5-1
for(e6=m0;e6!=null;e6=e6.db,f7=f8){f8=f7-1
B.a.n(f6,f7,e6)}for(f9=n6,g0=n5,g1=n4,g2=n3,g3=n2,g4=n1,e9=0;e9<f5;++e9){if(!(e9<f6.length))return A.a(f6,e9)
A.cC(f6[e9].a,m1,g4,g3,g2,g1,g0,f9,f1)
B.a.n(f6,e9,l9)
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
g4=n1}g5=o0&&m0.ged()
g6=m0.z
d=g6!=null
if(d&&m0.ge8()){g7=g5&&m0.ght()
g8=g7?n8.du(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0):l9
if(g8==null){g9=n8.eH(n9)
g9.j(0)
A.oE(g6,m1,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9,n8,n9)
if(g7)n8.c8(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9)}else g9=g8
if(g9.b===0)return
if(n7!=null){h0=n8.eE(n9)
A.ft(g9,n7,h0)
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
h8=a1}h9=!h8&&h1!=null&&d&&m0.ge8()&&m0.fi(m1)
if(h9){c8=h4-h2
d=c8*(h5-h3)
i0=n8.au(n9*3+2,d)
if(o1)A.bM(i0,d)
else A.bA(i0.gt(),d)
i1=l9
i2=c8
j=h3
k=h2
i3=0}else{i1=h1
i3=o2
i2=m6
j=m5
k=m4
i0=m3}if(!a)A.lA(h6,m1,f,i0,k,j,i2,h2,h3,h4,h5,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1,i3)
if(h7!=null){i4=m0.dX(m1)
d=h7.b
d===$&&A.ac()
a=h7.c
a===$&&A.ac()
i5=h7.geb()
if(Math.abs(g3)<1e-9&&Math.abs(g2)<1e-9){i6=i5?h7.ag(i4):h7.gdV()
if(i6!=null){i7=i5?1:0
d=-i7
i8=A.ab(A.iH(i6,g4,g2,g0),h2,h4,d)
i9=A.aa(A.iF(i6,g4,g2,g0),h2,h4,i7)
j0=A.ab(A.iI(i6,g3,g1,f9),h3,h5,d)
j1=A.aa(A.iG(i6,g3,g1,f9),h3,h5,i7)
if(i8<i9&&j0<j1)if(!i5)A.is(h7,i4,f,i0,k,j,i2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1)
else{j2=i9-i8
j3=j1-j0
j4=h9?n9+1:n9
d=j2*j3
j5=n8.au(j4*3+2,d)
if(o1)A.bM(j5,d)
else A.bA(j5.gt(),d)
A.is(h7,i4,255,j5,i8,j0,j2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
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
if(a1)k8=A.H(k8,f)
if(k8===0)continue
e9=k5+k6
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.r(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.b1(k8,d9[e9],i3)}e3&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=k7}}}else if(!o1||!A.pf(i0,(j0-j)*i2+(i8-k),i2,j5,j2,j3,i3,f))A.kS(i0.gt(),i8-k,j0-j,i2,j5.gt(),0,0,j2,j2,j3,i3,f)}}}else{i6=h7.ag(i4)
if(i6!=null){k9=A.ab(A.iH(i6,g4,g2,g0),h2,h4,-1)
l0=A.ab(A.iI(i6,g3,g1,f9),h3,h5,-1)
l1=A.aa(A.iF(i6,g4,g2,g0),h2,h4,1)
l2=A.aa(A.iG(i6,g3,g1,f9),h3,h5,1)
if(k9<l1&&l0<l2){j2=l1-k9
j4=h9?n9+1:n9
a1=j2*(l2-l0)
j5=n8.au(j4*3+2,a1)
if(o1)A.bM(j5,a1)
else A.bA(j5.gt(),a1)
l3=i5?255:f
l4=i5?f:255
A.is(h7,i4,l3,j5,k9,l0,j2,k9,l0,l1,l2,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
a1=n8.db
a1.j(0)
a1.a4(!0)
a1.q(g0,f9)
a2=g4*d
d=g3*d
a1.q(a2+g0,d+f9)
e1=g2*a
a=g1*a
a1.q(a2+e1+g0,d+a+f9)
a1.q(e1+g0,a+f9)
a1.a1()
n8.aO(a1,!1,n8.gbT(),k9,l0,l1,l2)
l5=n8.gbT()
if(i1!=null){A.ft(n8.gbT(),i1,n8.gbn())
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
if(a2)k8=A.H(k8,l4)
if(k8===0)continue
e9=k5+l7
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.r(k8,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.b1(k8,d9[e9],i3)}e3&2&&A.c(d9)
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
e5=A.r(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.b1(k8,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=e5}}}},
o3(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6={}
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
l=new A.ie(b6,d5,d0,c0,d2,d3,A.pp(),255-b7.aU(16),255-b7.aU(8),255-b7.aU(0))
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
if(h)b2=A.H(b2,b8)
if(b)b2=A.ak(b2,a3)
if(b2===0)continue
b3=a9+b0
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.r(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.b1(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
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
c5[b3]=b2}else{if(h)b2=A.H(b2,b8)
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.r(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.b1(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=f}}}if(d4&&h)for(c=o;c<m;++c){b4=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){i=b4+b0
if(!(i>=0&&i<s))return A.a(c5,i)
h=A.H(c5[i],b8)
c5.$flags&2&&A.c(c5)
c5[i]=h}}},
oE(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b1.eG(b2),e=Math.max(Math.sqrt(a0*a0+a1*a1),Math.sqrt(a2*a2+a3*a3)),d=e<=0.000001?0.25:B.c.F(0.25/e,0.005,1.5),c=new A.ir(b1.eF(b2),f,b,d*d,a0,a1,a2,a3,a4,a5,b1,a6,a7,a8,a9,d)
if(a.length===1&&B.a.ga9(a).gbw())c.$2(B.a.ga9(a),b0)
else{s=b1.ap(0)
r=b1.ap(1)
q=b1.ap(2)
for(p=a.length,o=a8-a6,n=!1,m=0;m<a.length;a.length===p||(0,A.O)(a),++m){l=a[m]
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
j=l.c.m(b)
if(0>=j.length)return A.a(j,0)
i=B.b.F(B.c.M(A.li(j[0])*2.56),0,256)
if(i!==256)s.er(i)
j=l.d
if(!j)h=!n&&k===3
else h=!0
if(h){if(q.b===0)for(g=a7;g<a9;++g)q.aT(g,a6,o,256)
if(j){s.aM(r)
A.d9(q,r,s,3)}}j=!n
if(j&&k!==3)b0.aM(s)
else if(j)A.d9(q,s,b0,k)
else{b0.aM(r)
A.d9(r,s,b0,k)}n=!0}}},
oa(a,b,c,d,e){var s,r,q,p
for(s=a.r,r=a.e,q=r.$flags|0,p=0;p<s;++p){q&2&&A.c(r)
if(!(p<r.length))return A.a(r,p)
r[p]=1}A.lm(a,Math.abs(b),2,2,4,c,d,e)},
lA(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.c
if(f.gcw())s=c
else{r=f.e.m(b)
if(0>=r.length)return A.a(r,0)
s=B.b.F(B.c.M(c*A.b5(r[0])/100),0,255)}if(s===0)return
if(!f.gaq()){q=b3.dB(b4)
A.cC(f,b,a6,a7,a8,a9,b0,b1,q)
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
if(g instanceof A.Y)A.lA(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,r,j,b6,b7)
else if(g instanceof A.aD)A.oH(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,j,b6,b7)}},
oH(c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8=c9.c.m(d0)
if(0>=c8.length)return A.a(c8,0)
s=B.b.F(B.c.M(d1*A.b5(c8[0])/100),0,255)
if(s===0)return
r=!1
if(e8){q=c9.ch
if(q===$){if(c9.gbt())if(!c9.e||c9.d.a!=null){c8=c9.z
c8=c8==null?c7:c8.gB()
c8=c8!==!1
p=c8}else p=r
else p=r
c9.ch!==$&&A.P()
c9.ch=p
q=p}r=q}o=r?e7.du(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9):c7
if(o==null){c8=!c9.e
if(c8){q=c9.at
if(q===$){p=B.a.ai(c9.a,A.k9())
c9.at!==$&&A.P()
c9.at=p
q=p}n=q}else n=!1
if(n){m=e7.bB
if(!c9.cI(d0,m,e7.ct))return
l=A.ab(A.k2(m,e0,e2,e4),d6,d8,-2)
k=A.ab(A.k3(m,e1,e3,e5),d7,d9,-2)
j=A.aa(A.k0(m,e0,e2,e4),d6,d8,2)
i=A.aa(A.k1(m,e1,e3,e5),d7,d9,2)
if(l>=j||k>=i)return
o=e7.gaR()
c8=c9.a
A.jV(c8,0,c8.length,d0,new A.bF([e0,e1,e2,e3,e4,e5]),new A.bp([l,k,j,i]),c9.f,o,e7,0)}else{h=e6==null&&c9.y==null&&f0===0
if(h&&e9&&!r&&c8&&c9.z==null&&c9.a.length===1){g=B.a.ga9(c9.a)
while(g instanceof A.M)g=g.a
if(g instanceof A.am&&!g.gB()&&!g.w){n=g.e
f=n.m(d0)
e=f.length/6|0
if(e>=1&&e<=128&&c9.cI(d0,e7.bB,e7.ct)){m=e7.bB
d=A.ab(A.k2(m,e0,e2,e4),d6,d8,-2)
c=A.ab(A.k3(m,e1,e3,e5),d7,d9,-2)
b=A.aa(A.k0(m,e0,e2,e4),d6,d8,2)
a=A.aa(A.k1(m,e1,e3,e5),d7,d9,2)
if(d>=b||c>=a)return
a0=g.f
a1=g.r
if(a1.length!==0){a2=n.b.a
if(d0<=B.f.ga2(a2))a0=B.a.ga2(a1).a
else if(d0>=B.f.gae(a2))a0=B.a.gae(a1).a
else{n=n.r
if(!(n<a1.length))return A.a(a1,n)
a3=a1[n]
a4=a3.b
a0=a3.a&&a4}}if(e7.eU(f,e,a0,e0,e1,e2,e3,e4,e5,0.0625,c9.f,d,c,b,a,d2,d3,d4,d5,A.iE(c9,d0,s)))return}}}if(!A.oD(c9,d0,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e7))return
d=e7.bC
c=e7.bD
b=e7.bE
a=e7.bF
a5=c8&&c9.f
if(h&&e9){a6=A.iE(c9,d0,s)
c8=r?e7.gaR():c7
if(e7.fF(e7.dy,a5,c8,d,c,b,a,d2,d3,d4,d5,a6)){if(r&&e7.gaR().b>0)e7.c8(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,e7.gaR())
return}}else if(h&&!e9&&!r){a6=A.iE(c9,d0,s)
c8=d2.gt()
n=e7.ch
if(n==null)n=e7.ch=A.kx(256)
if(n.hK(e7.dy,a5,d,c,b,a,c8,d3,d4,d5,a6))return}e7.aO(e7.dy,a5,e7.gaR(),d,c,b,a)
o=e7.gaR()}if(r&&o.b>0)e7.c8(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,o)}if(e6!=null){A.ft(o,e6,e7.gbn())
o=e7.gbn()}if(o.b===0)return
a7=e9?d2:c7
a8=c9.y
if(a8==null){a6=A.iE(c9,d0,s)
if(f0===0)A.kT(d2.gt(),d3,d4,d5,o,a6,a7)
else A.nd(d2.gt(),d3,d4,d5,o,a6,f0,a7)}else{a9=e0*e3-e1*e2
if(Math.abs(a9)<=1e-12)return
b0=1/a9
b1=e3*b0
b2=-e1*b0
b3=-e2*b0
b4=e0*b0
b5=(e2*e5-e3*e4)*b0
b6=(e1*e4-e0*e5)*b0
b7=A.o8(a8,d0,e7)
b8=a8.d.m(d0)
b9=a8.e.m(d0)
if(a8.ghs()){c8=b9.length
if(0>=c8)return A.a(b9,0)
n=b9[0]
a1=b8.length
if(0>=a1)return A.a(b8,0)
c0=n-b8[0]
if(1>=c8)return A.a(b9,1)
c8=b9[1]
if(1>=a1)return A.a(b8,1)
c1=c8-b8[1]
c2=a8.hp(d0,c0,c1)
if(c2!=null){A.ob(d2.gt(),d3,d4,d5,o,b7.gt(),s,f0,new A.bF([b1,b2,b3,b4,b5,b6]),b8[0],b8[1],Math.max(0.001,Math.sqrt(c0*c0+c1*c1)),c2)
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
c6=A.pi(a7,d3,d4,d5,c8,n,b7,s,f0,a1,b1,b2,b3,b4,b5,b6,c4,c3,c6,b9[1])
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
A.nf(a1,d3,d4,d5,o,c3,s,b1,b2,b3,b4,b5,b6,c4,c8,c5,b9[1])}else{a1=d2.gt()
c3=b7.gt()
if(0>=c8)return A.a(b8,0)
c4=b8[0]
if(1>=c8)return A.a(b8,1)
c8=b8[1]
if(0>=n)return A.a(b9,0)
c5=b9[0]
if(1>=n)return A.a(b9,1)
A.ne(a1,d3,d4,d5,o,c3,s,b1,b2,b3,b4,b5,b6,c4,c8,c5,b9[1])}}},
ob(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=c4.a,a7=a6[0],a8=a6[1],a9=a6[2],b0=a6[3],b1=a6[4],b2=a6[5],b3=c8.a,b4=c8.b,b5=1-b3*b3-b4*b4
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
if(o)a5=A.H(a5,c2)
if(j)a5=A.ak(a5,f)
if(p){if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.r(a5,b6[a0])}else{if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.b1(a5,b6[a0],c3)}b6.$flags&2&&A.c(b6)
if(!(a0>=0&&a0<a6))return A.a(b6,a0)
b6[a0]=e}}},
dR(a){var s,r,q
t.t.a(a)
A:{if(a instanceof A.aw){s=a.c
if(s===$){r=a.b!==1||B.a.ai(a.a,A.k9())
a.c!==$&&A.P()
a.c=r
s=r}q=s
break A}if(a instanceof A.Y){s=a.r
if(s===$){r=B.a.ai(a.a,A.k9())
a.r!==$&&A.P()
a.r=r
s=r}q=s
break A}if(a instanceof A.M){q=A.dR(a.a)
break A}q=!1
break A}return q},
jV(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(c-b===1){if(!(b<a.length))return A.a(a,b)
s=A.dR(a[b])}else s=!1
if(s){if(!(b<a.length))return A.a(a,b)
A.eR(a[b],d,e,a0,a1,a2,a3,a4)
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
if(!A.dR(j))A.bq(j,d,r,q,p,o,n,m,0.0625,l,a3,0,0)}if(l.r===0)a2.j(0)
else{s=a0.a
a3.aO(l,a1,a2,s[0],s[1],s[2],s[3])}i=a4*2
for(s=a4+1,h=i+1,k=b,g=null,f=null;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.dR(j))continue
if(a2.b===0)A.eR(j,d,e,a0,a1,a2,a3,s)
else{if(g==null)g=a3.ap(i)
A.eR(j,d,e,a0,a1,g,a3,s)
if(f==null)f=a3.ap(h)
f.aM(a2)
A.d9(f,g,a2,a1?5:2)}}},
eR(a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
a1.a=a4
A:{s=a2 instanceof A.Y
r=s?a2:null
if(s){s=a4.a
q=s[0]
p=s[1]
o=s[2]
n=s[3]
m=s[4]
l=s[5]
s=r.c
if(!s.gaq()){k=a8.da(a9)
A.cC(s,a3,q,p,o,n,m,l,k)
s=a1.a=new A.bF([k[0],k[1],k[2],k[3],k[4],k[5]])}else s=a4
j=r.a
A.jV(j,0,j.length,a3,s,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.M
i=s?a2:null
if(s){A.eR(i.a,a3,a4,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.aw
h=s?a2:null
if(s){g=h.a
s=h.b
if(s===1){A.jV(g,0,g.length,a3,a4,a5,a6,a7,a8,a9+1)
return}j=g.length
if(j===0){a7.j(0)
return}f=new A.iq(a1,a3,a5,a8,a9)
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
A.d9(d,c,a7,s)}break A}throw A.f(A.aW("Expected a boolean path"))}},
oD(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a5.e
if(a4){s=a5.d.m(a6)
if(0>=s.length)return A.a(s,0)
r=s[0]
if(r<=0)return!1}else r=0
q=b7.bB
if(!a5.cI(a6,q,b7.ct))return!1
p=A.ab(A.k2(q,b1,b3,b5),a7,a9,-2)
o=A.ab(A.k3(q,b2,b4,b6),a8,b0,-2)
n=A.aa(A.k0(q,b1,b3,b5),a7,a9,2)
m=A.aa(A.k1(q,b2,b4,b6),a8,b0,2)
if(p>=n||o>=m)return!1
l=a5.ay
if(l===$){k=a5.fN()
a5.ay!==$&&A.P()
a5.ay=k
l=k}if(l!=null){j=b7.dD(l,a6)
if(j.r===0)return!1
a4=b7.dy
a4.j(0)
a4.aa(j,b1,b2,b3,b4,b5,b6)
b7.bC=p
b7.bD=o
b7.bE=n
b7.bF=m
return!0}if(!a4&&a5.z==null&&a5.a.length===1){i=B.a.ga9(a5.a)
while(i instanceof A.M)i=i.a
if(i instanceof A.am&&!i.gB()){h=b7.dy
h.j(0)
A.lq(i,a6,0.0625,h,new A.bF([b1,b2,b3,b4,b5,b6]));++b7.r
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
A.bq(c[b],a6,1,0,0,1,0,0,e,d,b7,0,0)}if(d.r===0)return!1
a=a5.z
if(a!=null){a0=b7.dx
a0.j(0)
A.nU(d,a,a6,a0,b7.RG)
if(a0.r===0)return!1
a1=a0}else a1=d
if(a4){a2=b7.fr
a2.j(0)
A.lm(a1,r*0.5,a5.r,a5.w,a5.x,f,a2,b7.gdE())
if(a2.r===0)return!1
a1=a2}a3=b7.dy
a3.j(0)
a3.aa(a1,b1,b2,b3,b4,b5,b6)
b7.bC=p
b7.bD=o
b7.bE=n
b7.bF=m
return!0},
iE(a,b,c){var s,r,q=a.b.m(b),p=q.length
if(0>=p)return A.a(q,0)
s=A.aZ(q[0])
if(1>=p)return A.a(q,1)
r=A.aZ(q[1])
if(2>=p)return A.a(q,2)
return A.kU(c,s,r,A.aZ(q[2]))},
o8(a,b,c){var s,r,q,p
if(a.c.a!=null){s=c.cs
r=s.h(0,a)
if(r!=null)return r.b
if(s.a>=256)s.D(0,new A.a3(s,s.$ti.i("a3<1>")).ga2(0)).b.a0()
q=A.fh(1024)
p=c.ay
p.toString
s.n(0,a,new A.af(p,q,t.dL))
A.lp(a,b,q.gt())
return q}q=c.aV
if(q==null)q=c.aV=A.fh(1024)
A.lp(a,b,q.gt())
return q},
lp(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a8.c.m(a9),a5=a8.a,a6=a8.x,a7=a8.y
for(s=a4.length,r=a7.length,q=0;q<a5;++q){p=4*q
o=3*q
n=p+1
if(!(n<s))return A.a(a4,n)
n=A.fD(a4[n])
a6.$flags&2&&A.c(a6)
m=a6.length
if(!(o<m))return A.a(a6,o)
a6[o]=n
n=o+1
l=p+2
if(!(l<s))return A.a(a4,l)
l=A.fD(a4[l])
a6.$flags&2&&A.c(a6)
if(!(n<m))return A.a(a6,n)
a6[n]=l
l=o+2
n=p+3
if(!(n<s))return A.a(a4,n)
n=A.fD(a4[n])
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
a2=A.kU(A.aZ(a8.eR(a4,h)),A.aZ(m+(l-m)*c),A.aZ(a0+(a1-a0)*c),A.aZ(a2+(a3-a2)*c))
b0.$flags&2&&A.c(b0)
if(!(i<b0.length))return A.a(b0,i)
b0[i]=a2}},
jI(a){return new A.bB(a,A.h([],t.ch))},
np(a){var s=A.dn()
s.scu(new A.h3(new A.bD(t.ao),new A.h4(s),s))
s.aP().$1(a)},
lj(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a3>=a4)return
s=a.w
for(r=0;r<s.length;++r){q=s[r]
if(q.e){if(q.CW)A.eQ(q.a,b,c,a0,a1,a2,0,a0)
continue}if(q.b==null&&q.f==null&&!q.CW)continue
p=q.c
o=q.d
A.oy(b,c,a0,a1,a2,p,o)
n=A.nT(c,a0,a1,a2,p,o,a3,a4)
m=n.a
l=n.b
if(q.CW)A.eQ(q.a,b,c,a0,a1,a2,0,a0)
else if(m<l)A.eQ(q.a,b,c,a0,a1,a2,m,l)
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
if(f!=null)A.lw(f,b,c,a0,a1,a2,m,l)
e=q.f
if(e!=null){d=q.x
if(d!=null){if(d.a==null)A.B(d,b,c,a0,a1,a2,m,l,!1)}else A.lj(e,b,c,a0,a1+q.r*a2,a2*q.w,m,l)}}},
oy(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=new A.io(b,d,e,f,g)
for(s=[f,g],r=s.length,q=c-1,p=0;p<r;++p){o=B.c.M(d+s[p]*e-b)
n=Math.max(1,o-1)
m=Math.min(q,o+1)
for(l=n;l<=m;++l)if(!J.l(k.$1(l-1),k.$1(l))){a.$flags&2&&A.c(a)
if(!(l>=0&&l<a.length))return A.a(a,l)
a[l]=1}}},
nT(a,b,c,d,e,f,g,h){var s,r,q=new A.i7(a,c,d),p=c+e*d-a,o=c+f*d-a,n=Math.max(g,B.c.aG(Math.min(p,o))-1),m=Math.min(h,B.c.bv(Math.max(p,o))+2)
if(n>=m)return new A.U(g,g)
while(n<m){s=q.$1(n)
if(s>=e&&s<f)break;++n}for(;m>n;m=r){r=m-1
s=q.$1(r)
if(s>=e&&s<f)break}return new A.U(n,m)},
eQ(a,b,c,d,e,f,g,h){var s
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
lw(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l
if(a.gB())return
A.eQ(a.c,b,c,d,e,f,g,h)
for(s=a.b,r=0;r<s.length;++r){q=s[r]
if(q.gB())continue
if(q instanceof A.Y)A.lw(q,b,c,d,e,f,g,h)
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
for(o=n.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.O)(o),++l)A.B(o[l],b,c,d,e,f,g,h,!1)}for(o=q.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.O)(o),++l)A.eP(o[l],b,c,d,e,f,g,h)}}},
eP(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=null
if(a.gB())return
A:{s=a instanceof A.M
r=s?a:i
if(s){A.eP(r.a,b,c,d,e,f,g,h)
break A}s=a instanceof A.Y
q=s?a:i
if(s){A.eQ(q.c,b,c,d,e,f,g,h)
for(s=q.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.O)(s),++o)A.eP(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.aw
n=s?a:i
if(s){for(s=n.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.O)(s),++o)A.eP(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.aM
m=s?a:i
if(s){l=m.a
A.B(l.b,b,c,d,e,f,g,h,!1)
A.B(l.c,b,c,d,e,f,g,h,!1)
A.B(l.d,b,c,d,e,f,g,h,!1)
for(s=l.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.O)(s),++o)A.eP(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.am
k=s?a:i
if(s){A.B(k.e,b,c,d,e,f,g,h,k.r.length!==0)
break A}s=a instanceof A.aK
j=s?a:i
if(s){A.B(j.r,b,c,d,e,f,g,h,!1)
A.B(j.w,b,c,d,e,f,g,h,!1)
A.B(j.x,b,c,d,e,f,g,h,!1)
break A}s=a instanceof A.aY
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
o=new A.il(b7,b9,c0)
n=new A.im(b9,c0,b7,q,p,o,b6)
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
a7=Math.max(q,B.c.aG(Math.min(a5,a6))-1)
a8=Math.min(p,B.c.bv(Math.max(a5,a6))+2)
for(a9=a7;a9<a8;++a9){b0=o.$1(a9-1)
b1=o.$1(a9)
b2=b0<b1?b0:b1
b3=b0>b1?b0:b1
if(b2<b&&b3>d){b6.$flags&2&&A.c(b6)
if(!(a9>=0&&a9<b6.length))return A.a(b6,a9)
b6[a9]=1}}}},
l_(a,b,c,d,e,f,g){var s=a*4,r=Math.max(0,B.b.O(b.gb7()-s,2)),q=new Float32Array(a*3),p=new Float64Array(a),o=Math.max(0,B.b.O(b.gb7()-s,2))
new Float64Array(o)
o=Math.max(2,a+Math.max(0,B.b.O(b.gb7()-s,2)))
new Float64Array(o)
s=Math.max(2,a+Math.max(0,B.b.O(b.gb7()-s,2)))
new Uint32Array(s)
return new A.bm(a,r,b,c,d,f,g,e,q,p)},
nF(a,b,c,d,e){return new A.bG(a,b,c,d,e,A.a_(t.S,t.D))},
kY(a,b){var s=a.length
return new A.cu(a,b,new Float64Array(s))},
cF(a,b){var s,r,q,p,o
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
li(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return a},
b5(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return B.c.M(a)},
aZ(a){if(isNaN(a)||a<=0)return 0
if(a>=1)return 255
return B.c.M(a*255)},
jN(a,b,c,d,e,f,g,h,i){return new A.c3(a,b,c,d,e,f,g,h,i)},
jO(a,b,c){var s,r=a.a,q=!1
if(r!=null){s=r.length
if(0>=s)return A.a(r,0)
if(r[0]===b){if(1>=s)return A.a(r,1)
r=r[1]===c}else r=q}else r=q
return r},
eL(a,b){var s
if(a!=null){s=a.a
if(s!=null){if(0>=s.length)return A.a(s,0)
s=s[0]===b}else s=!1}else s=!0
return s},
ns(a,b,c,d,e){return new A.ae(a,b,c,d,e)},
l0(a,b,c){return new A.hG(a,b,c)},
l1(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){return new A.a7(a,b,c,d,e,g,l,m,n,k,j,f,i,h,o)},
jK(a,b,c){return new A.Y(a,b,c)},
nt(a,b){return new A.aw(a,b)},
ip(a,b,c){if(c>0)return new A.U(a,-b)
if(c<0)return new A.U(-a,b)
return B.aq},
bI(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null
while(a0 instanceof A.M)a0=a0.a
s=a0 instanceof A.dp
r=s?a0:a
if(s){r.i_(a1,a2)
return!0}s=a0 instanceof A.aM
q=s?a0:a
if(s){s=q.a.a
p=q.b
if(!(p<s.length))return A.a(s,p)
return A.bI(s[p],a1,a2,a3)}s=a0 instanceof A.Y
r=s?a0:a
if(s){o=r.a
for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bI(o[j],a1,a3,a2))continue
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
r.c.hU(m,q,l,k,a1,a2)
return!0}s=a0 instanceof A.aw
e=s?a0:a
if(s){o=e.a
s=o.length
if(s===0)return!1
if(s===1){p=e.b
if(p===3||p===4)return!1
if(0>=s)return A.a(o,0)
return A.bI(o[0],a1,a2,a3)}p=e.b
if(p===3){if(0>=s)return A.a(o,0)
return A.bI(o[0],a1,a2,a3)}if(p===4){if(0>=s)return A.a(o,0)
if(!A.bI(o[0],a1,a3,a2))return!1
m=a3[0]
q=a3[1]
l=a3[2]
k=a3[3]
for(j=1;j<o.length;++j){if(!A.bI(o[j],a1,a3,a2))return!1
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
return!0}for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bI(o[j],a1,a3,a2))continue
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
return!0}k=a0.a7(a1)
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
nD(a,b,c,d,e,f,g,h,i,j,k){return new A.aD(a,b,c,d,e,f,g,h,i,k,j)},
ij:function ij(a,b){this.a=a
this.b=b},
hW:function hW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
fl:function fl(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1){var _=this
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
iv:function iv(a,b){this.a=a
this.b=b},
iw:function iw(a){this.a=a},
iC:function iC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ix:function ix(a,b){this.a=a
this.b=b},
iy:function iy(a,b,c){this.a=a
this.b=b
this.c=c},
iz:function iz(a,b,c){this.a=a
this.b=b
this.c=c},
iA:function iA(a,b,c){this.a=a
this.b=b
this.c=c},
iu:function iu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iB:function iB(a,b,c){this.a=a
this.b=b
this.c=c},
cn:function cn(a){this.a=a},
fo:function fo(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var _=this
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
_.by=_.b2=0
_.bz=a9
_.bA=b0
_.cs=b1
_.aV=null
_.e5=b2
_.bB=b3
_.ct=b4
_.bF=_.bE=_.bD=_.bC=0
_.hn=b5
_.ho=_.e6=0
_.aF=null},
fp:function fp(a,b){this.a=a
this.b=b},
fq:function fq(a){this.a=a},
fr:function fr(a){this.a=a},
fs:function fs(a){this.a=a},
dr:function dr(a,b){this.a=a
this.b=b
this.c=0},
af:function af(a,b,c){this.a=a
this.b=b
this.$ti=c},
bW:function bW(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
ie:function ie(a,b,c,d,e,f,g,h,i,j){var _=this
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
ir:function ir(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
iq:function iq(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
d:function d(a,b){this.a=a
this.b=b},
bB:function bB(a,b){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$
_.w=b
_.x=1
_.z=_.y=!1
_.as=_.Q=$
_.at=null
_.ax=-1
_.ay=null},
h6:function h6(){},
h7:function h7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fU:function fU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fV:function fV(a,b,c){this.a=a
this.b=b
this.c=c},
fT:function fT(a){this.a=a},
h_:function h_(a,b,c){this.a=a
this.b=b
this.c=c},
h1:function h1(a,b,c){this.a=a
this.b=b
this.c=c},
h2:function h2(a,b,c){this.a=a
this.b=b
this.c=c},
h0:function h0(a){this.a=a},
fZ:function fZ(a,b,c){this.a=a
this.b=b
this.c=c},
fX:function fX(){},
fY:function fY(){},
h4:function h4(a){this.a=a},
h3:function h3(a,b,c){this.a=a
this.b=b
this.c=c},
fW:function fW(a,b){this.a=a
this.b=b},
fR:function fR(a,b){this.a=a
this.b=b},
fS:function fS(a,b){this.a=a
this.b=b},
h5:function h5(){},
io:function io(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
i7:function i7(a,b,c){this.a=a
this.b=b
this.c=c},
il:function il(a,b,c){this.a=a
this.b=b
this.c=c},
im:function im(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hb:function hb(a,b){this.a=a
this.b=b},
hT:function hT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eD:function eD(a){this.b=a},
hp:function hp(a){this.a=a},
hq:function hq(a,b){this.a=a
this.b=b},
hj:function hj(a,b){this.a=a
this.b=b},
hk:function hk(a,b){this.a=a
this.b=b},
hl:function hl(a,b){this.a=a
this.b=b},
hm:function hm(a,b){this.a=a
this.b=b},
hn:function hn(a,b){this.a=a
this.b=b},
ho:function ho(a,b){this.a=a
this.b=b},
hd:function hd(a,b){this.a=a
this.b=b},
hf:function hf(a,b){this.a=a
this.b=b},
he:function he(a,b){this.a=a
this.b=b},
hr:function hr(a,b){this.a=a
this.b=b},
hc:function hc(a,b){this.a=a
this.b=b},
hh:function hh(a,b){this.a=a
this.b=b},
hg:function hg(a,b){this.a=a
this.b=b},
hi:function hi(a,b){this.a=a
this.b=b},
bm:function bm(a,b,c,d,e,f,g,h,i,j){var _=this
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
M:function M(a){this.a=a},
aM:function aM(a,b){this.a=a
this.b=b},
bG:function bG(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.as=f},
i_:function i_(){},
cu:function cu(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=$},
h8:function h8(){},
c3:function c3(a,b,c,d,e,f,g,h,i){var _=this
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
hG:function hG(a,b,c){this.a=a
this.b=b
this.c=c},
eC:function eC(a,b){this.a=a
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
hL:function hL(){},
hJ:function hJ(){},
hK:function hK(){},
hM:function hM(){},
Y:function Y(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=$
_.Q=_.z=null
_.at=_.as=0/0
_.ay=_.ax=$},
hC:function hC(){},
hE:function hE(){},
hF:function hF(){},
hD:function hD(){},
aw:function aw(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$
_.w=null
_.x=0/0},
hP:function hP(){},
hO:function hO(){},
dp:function dp(){},
am:function am(a,b,c,d){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.c=null
_.d=0/0},
aK:function aK(a,b,c,d,e){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.c=null
_.d=0/0},
aY:function aY(a,b,c,d,e,f,g,h,i){var _=this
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
hX:function hX(){},
cl(a,b){var s=new Float32Array(b),r=new Float32Array(b),q=new Int32Array(a),p=new Int32Array(a)
return new A.a9(s,r,q,p,new Uint8Array(a))},
bu:function bu(a){this.a=a},
a9:function a9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=_.f=0
_.x=!1},
d9(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=65536
if(a9===4){A.ft(a6,a7,a8)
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
if(j!=null){a3=o.a(A.p($.k.memory).buffer)
a4=l.a
s=new Int32Array(a3,j,a4)}else{l=l.c
l.toString
s=l}l=a7.a
j=l.b
if(j!=null){a3=o.a(A.p($.k.memory).buffer)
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
ft(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
if(j!=null){d=s.a(A.p($.k.memory).buffer)
a4=l.a
p=new Int32Array(d,j,a4)}else{l=l.c
l.toString
p=l}l=a6.a
j=l.b
if(j!=null){d=s.a(A.p($.k.memory).buffer)
a4=l.a
o=new Int32Array(d,j,a4)}else{l=l.c
l.toString
o=l}}}if(a<=a0)n+=2
if(a0<=a)m+=2}}},
kx(a){var s=$.lR(),r=new Int32Array(0)
return new A.f2(Math.max(64,a),s,s,s,s,s,r)},
cP(a){if(a>=-1048576&&a<=1048576)return B.c.M(a*256)
if(!isFinite(a))return 0
return a>0?268435456:-268435456},
jl(a,b){var s=B.b.aK(B.b.I(a,9),32)
if(s<0)s=-s
if(!b)return s>=256?256:s
s&=511
return s>256?512-s:s},
av:function av(a){var _=this
_.a=a
_.b=0
_.d=_.c=2147483647
_.f=_.e=0},
f2:function f2(a,b,c,d,e,f,g){var _=this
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
bA(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.k.A(a,0,b,$.kf())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.k.A(a,s,q,$.kf())}},
kU(a,b,c,d){if(a===0)return 0
if(a===255)return(b<<16|c<<8|d|4278190080)>>>0
return(a<<24|B.b.O(b*a+127,255)<<16|B.b.O(c*a+127,255)<<8|B.b.O(d*a+127,255))>>>0},
ak(a,b){if(b>=256)return a
if(b<=0||a===0)return 0
return((a&16711935)*b+8388736>>>8&16711935|(a>>>8&16711935)*b+8388736&4278255360)>>>0},
r(a,b){var s,r,q,p
if(a===0)return b
s=a>>>24
if(s===255||b===0)return a
r=255-s
q=(b&16711935)*r+8388736
p=(b>>>8&16711935)*r+8388736
return a+((B.b.I(q+(B.b.I(q,8)&16711935),8)&16711935|p+(B.b.I(p,8)&16711935)&4278255360)>>>0)},
H(a,b){var s,r
if(b>=255)return a
if(b<=0||a===0)return 0
s=(a&16711935)*b+8388736
r=(a>>>8&16711935)*b+8388736
return(B.b.I(s+(B.b.I(s,8)&16711935),8)&16711935|r+(B.b.I(r,8)&16711935)&4278255360)>>>0},
kT(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(f===0||e.b===0)return
if(a0!=null&&A.pn(a0,b,c,d,e.a,e.b,f))return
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
A.kQ(a,n,m,((k>>>16)-c)*d+((k&65535)-b),i>>>8,g)}},
kQ(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
if(a3===0||a2<=0)return
s=a1+a2
r=a3>>>24
if(r===255)if(b!=null&&a2>=8){q=(a1+3&4294967292)>>>0
for(p=a.$flags|0,o=a1;o<q;o=n){n=o+1
p&2&&A.c(a)
if(!(o>=0&&o<a.length))return A.a(a,o)
a[o]=a3}m=o>>>2
l=s>>>2
k=$.lU()
k.$flags&2&&A.c(k)
k[0]=a3
j=k[0]
k[0]=a3
i=k[0]
k[0]=a3
h=k[0]
k[0]=a3
g=new A.ed(j,i,h,k[0])
for(;m<l;m=f){f=m+1
b.n(0,m,g)}o=m<<2>>>0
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
j=c===0?a3:A.nc(a3,c,d)
k&2&&A.c(a)
a[o]=j}}},
nc(a,b,c){var s=(b&16711935)*c+8388736,r=(b>>>8&16711935)*c+8388736
return a+((B.b.I(s+(B.b.I(s,8)&16711935),8)&16711935|r+(B.b.I(r,8)&16711935)&4278255360)>>>0)},
ne(d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=1023
if(d6===0||d4.b===0)return
s=e5-e3
r=e6-e4
q=s*s+r*r
if(q<=1e-12){if(0>=d5.length)return A.a(d5,0)
p=d5[0]
A.kT(d0,d1,d2,d3,d4,d6<255?A.H(p,d6):p,null)
return}o=1/q
n=(d7*s+d8*r)*o
m=d4.b*2
l=d4.a.gt()
k=d6>=255
j=d5.length
if(k){if(0>=j)return A.a(d5,0)
i=d5[0]}else{if(0>=j)return A.a(d5,0)
i=A.H(d5[0],d6)}if(k){if(1023>=j)return A.a(d5,1023)
h=d5[1023]}else{if(1023>=j)return A.a(d5,1023)
h=A.H(d5[1023],d6)}g=new A.fB(d0,null,null)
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
c7=A.r(c2,d0[b3])
b&2&&A.c(d0)
d0[b3]=c7
if(!(b7>=0&&b7<f))return A.a(d0,b7)
d0[b7]=A.r(c3,d0[b7])
if(!(c6>=0&&c6<f))return A.a(d0,c6)
d0[c6]=A.r(c4,d0[c6])
if(!(b4>=0&&b4<f))return A.a(d0,b4)
d0[b4]=A.r(c5,d0[b4])}b3+=4}while(b3<b1){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=d5[c8]
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.r(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}}else if(k)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.ak(d5[c8],a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.r(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}else if(a1)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.H(d5[c8],d6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.r(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}else for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.J(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
p=A.ak(A.H(d5[c8],d6),a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.r(p,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}}},
nf(d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=1023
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
a3=A.r(f,d4[b5])
a0&2&&A.c(d4)
d4[b5]=a3
a3=b5+1
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.r(f,d4[a3])
a3=b5+2
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.r(f,d4[a3])
a3=b5+3
if(!(a3<d))return A.a(d4,a3)
d4[a3]=A.r(f,d4[a3])}b5+=4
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
c1=A.r(c4,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c1
if(!(a3>=0&&a3<d))return A.a(d4,a3)
d4[a3]=A.r(c5,d4[a3])
if(!(c8>=0&&c8<d))return A.a(d4,c8)
d4[c8]=A.r(c6,d4[c8])
if(!(c9>=0&&c9<d))return A.a(d4,c9)
d4[c9]=A.r(c7,d4[c9])}b5+=4}while(b5<b3){d0=b0*b0+b1*b1
d1=!(d0<1)?d3:B.c.J(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
a3=d9[d1]
if(!(b5>=0&&b5<d))return A.a(d4,b5)
a3=A.r(a3,d4[b5])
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
c7=d9[c8]}if(h){c4=A.H(c4,e0)
c5=A.H(c5,e0)
c6=A.H(c6,e0)
c7=A.H(c7,e0)}if(a3){c4=A.ak(c4,a7)
c5=A.ak(c5,a7)
c6=A.ak(c6,a7)
c7=A.ak(c7,a7)}if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.r(c4,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c8
c8=b5+1
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.r(c5,d4[c8])
c8=b5+2
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.r(c6,d4[c8])
c8=b5+3
if(!(c8<d))return A.a(d4,c8)
d4[c8]=A.r(c7,d4[c8])
b5+=4}while(b5<b3){d0=b0*b0+b1*b1
d1=!(d0<1)?d3:B.c.J(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
d2=d9[d1]
if(h)d2=A.H(d2,e0)
if(a3)d2=A.ak(d2,a7)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.r(d2,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c8
b0+=p
b1+=o;++b5}}}},
aI(a){var s=A.j(a)+128
return B.b.I(s+B.b.I(s,8),8)},
jE(a,b,c,d,e){var s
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
break}return A.aI(a*(255-d)+b*(255-c)+s)},
b1(a,b,c){var s,r,q,p,o,n,m,l,k,j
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
k=s+r-A.aI(s*r)
j=!0
if(c!==6)if(c!==7)if(c!==9)j=c>=12&&c<=15
if(j)return A.nb(q,o,m,p,n,l,s,r,k,c)
if(c===2)return(k<<24|q+p-A.aI(q*p)<<16|o+n-A.aI(o*n)<<8|m+l-A.aI(m*l))>>>0
return(k<<24|A.jE(q,p,s,r,c)<<16|A.jE(o,n,s,r,c)<<8|A.jE(m,l,s,r,c))>>>0},
nb(a,b,c,d,e,f,g,h,i,j){var s=a/g,r=b/g,q=c/g,p=new A.aL(s,r,q),o=d/h,n=e/h,m=f/h,l=new A.aL(o,n,m)
switch(j){case 12:s=A.fz(A.kR(p,A.jF(l)),A.ep(l))
break
case 13:s=A.fz(A.kR(l,A.jF(p)),A.ep(l))
break
case 14:s=A.fz(p,A.ep(l))
break
case 15:s=A.fz(l,A.ep(p))
break
default:s=new A.aL(A.jD(o,s,j),A.jD(n,r,j),A.jD(m,q,j))
break}r=new A.fy(h,g,i)
q=r.$3(a,d,s.a)
if(typeof q!=="number")return q.aL()
o=r.$3(b,e,s.b)
if(typeof o!=="number")return o.aL()
s=r.$3(c,f,s.c)
if(typeof s!=="number")return A.v(s)
return(i<<24|q<<16|o<<8|s)>>>0},
jD(a,b,c){var s,r
if(c===6){if(a===0)s=0
else s=b===1?1:Math.min(1,a/(1-b))
return s}if(c===7){if(a===1)s=1
else s=b===0?0:1-Math.min(1,(1-a)/b)
return s}if(b<=0.5)return a-(1-2*b)*a*(1-a)
r=a<=0.25?((16*a-12)*a+4)*a:Math.sqrt(a)
return a+(2*b-1)*(r-a)},
ep(a){return 0.3*a.a+0.59*a.b+0.11*a.c},
jF(a){var s=a.a,r=a.b,q=a.c
return Math.max(s,Math.max(r,q))-Math.min(s,Math.min(r,q))},
kR(a,b){var s=a.a,r=a.b,q=a.c,p=Math.min(s,Math.min(r,q)),o=A.jF(a)
if(o===0)return B.ax
return new A.aL((s-p)*b/o,(r-p)*b/o,(q-p)*b/o)},
fz(a,b){var s=b-A.ep(a),r=a.a,q=a.b,p=a.c,o=new A.fA(s,Math.min(r,Math.min(q,p))+s,b,Math.max(r,Math.max(q,p))+s)
return new A.aL(o.$1(r),o.$1(q),o.$1(p))},
kP(a,b){var s,r,q,p,o,n,m,l,k,j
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
return(s+r-A.aI(s*r)<<24|A.aI(o*p+n*q+o*n)<<16|A.aI(m*p+l*q+m*l)<<8|A.aI(k*p+j*q+k*j))>>>0},
nd(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2===0)return
if(a4!=null&&A.pg(a4,b,c,a0,a1.a,a1.b,a2,a3))return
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
if(h!==o||d!==n){m=A.kP(h,d)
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
if(h!==o||d!==n){m=A.b1(h,d,a3)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}},
kS(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(b0<=0)return
s=b0<255
r=a1*a2+a0
q=a5*a6+a4
for(p=a9===0,o=a.length,n=a3.length,m=a9===1,l=0,k=0,j=0,i=0,h=0,g=0;g<a8;++g,r+=a2,q+=a6)for(f=0;f<a7;++f){e=q+f
if(!(e>=0&&e<n))return A.a(a3,e)
d=a3[e]
if(d===0)continue
if(s){if(d!==l){k=A.H(d,b0)
l=d}if(k===0)continue
d=k}e=r+f
if(!(e>=0&&e<o))return A.a(a,e)
c=a[e]
if(c===0){a.$flags&2&&A.c(a)
a[e]=d
continue}if(p){b=A.r(d,c)
a.$flags&2&&A.c(a)
a[e]=b}else{if(d!==j||c!==i){h=m?A.kP(d,c):A.b1(d,c,a9)
i=c
j=d}a.$flags&2&&A.c(a)
a[e]=h}}},
fB:function fB(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
fA:function fA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oJ(a){var s,r,q,p,o,n=a.length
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
nr(a,b,c){var s,r,q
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
nq(a,b,c){var s,r,q,p,o=null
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
hN:function hN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0
_.f=d
_.r=e},
fG:function fG(a,b,c){this.a=a
this.b=b
this.c=c},
e2:function e2(a){this.a=a},
mP(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!isFinite(q)||Math.abs(q)>1e18)return!1}return!0},
mO(a){var s,r,q
for(s=a.length,r=1;r<s;r+=2){q=a[r]
if(!isFinite(q)||Math.abs(q)>1e15)return!1}return!0},
dd(a){if(a>34028234663852886e22)return 34028234663852886e22
if(a<-34028234663852886e22)return-34028234663852886e22
return isNaN(a)?0:a},
de(a,b,c){var s
if(a===b)return a
s=a+(b-a)*c
if(s>34028234663852886e22)return 34028234663852886e22
if(s<-34028234663852886e22)return-34028234663852886e22
return isNaN(s)?a:s},
ni(a){var s,r,q,p=a.length
if(p===1){if(0>=p)return A.a(a,0)
s=a[0]
if(s===0)return $.cc()
if(s===100)return $.eU()
if(s===1)return $.eW()}else if(p===2){if(0>=p)return A.a(a,0)
r=a[0]
if(1>=p)return A.a(a,1)
q=a[1]
if(r===0&&q===0)return $.eX()
if(r===100&&q===100)return $.eV()}return A.kV(a)},
kV(a){return new A.R(new Float32Array(A.b6(a)),null,!1,$.cb(),!1)},
er(a){return new A.R(a,null,!1,$.cb(),!1)},
nh(){var s,r,q,p=new Float32Array(256)
for(s=0;s<256;++s){r=s/255
q=r<=0.04045?r/12.92:Math.pow((r+0.055)/1.055,2.4)
if(!(s<256))return A.a(p,s)
p[s]=q}return p},
ng(){var s,r,q,p=new Float32Array(4097)
for(s=0;s<=4096;++s){r=s/4096
q=r<=0.0031308?r*12.92:Math.pow(r,0.4166666666666667)*1.055-0.055
if(!(s<4097))return A.a(p,s)
p[s]=q}return p},
fD(a){var s,r,q,p
if(a<=0)return 0
if(a>=1)return 1
if(a<=0.0031308)return a*12.92
s=a*4096
r=B.c.aG(s)
if(r>=4096)return 1
q=$.lV()
if(!(r>=0))return A.a(q,r)
p=q[r]
return p+(q[r+1]-p)*(s-r)},
f6:function f6(a,b,c,d,e,f,g,h,i,j){var _=this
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
R:function R(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e
_.r=0
_.w=0/0},
dH:function dH(a,b){this.a=a
this.b=b},
iN(a){var s,r,q,p,o,n,m=[],l=[]
for(s=a.length,r=t.p,q=t.a,p=0;p<a.length;a.length===s||(0,A.O)(a),++p){o=a[p]
A:{if(r.b(o)){m.push(q.a(o.buffer))
n=o
break A}if(A.n(o)){n=o
break A}if(typeof o=="number"){n=o
break A}if(typeof o=="string"){n=o
break A}if(A.aP(o)){n=o
break A}n=A.C(A.aG("Unsupported raster worker field",null))}l.push(n)}return new A.U(l,m)},
p1(e2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1=null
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
if(n){A.D(q)
o=b5[7]
b8=t.p
if(b8.b(o)){b8.a(o)
b9=b5[11]
l=A.aP(b9)
if(l){A.ax(b9)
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
p=c6}A.D(b8)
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
a3=b5}}}if(b4){b4=[1,a3,A.D(d8?d7:e2.b)]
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
b4=typeof d9=="string"}}}if(b4){b4=[3,a3,A.D(e0?d9:e2.b)]
break A}a4=e1
b4=!1
if(t.dH.b(e2))if(2===(s?b6:e2.a)){if(p)b5=q
else{q=e2.b
b5=q
p=!0}if(typeof b5=="string"){a4=A.D(p?q:e2.b)
if(j)b4=k
else{k=e2.c
b4=k
j=!0}b4=A.n(b4)}}if(b4){b4=[2,a4,A.j(j?k:e2.c)]
break A}b4=A.C(A.aG("Unsupported raster worker reply",e1))}return A.iN(b4)},
dk:function dk(a){this.a=a},
pl(a,b,c){var s
if(c<=0||b<=1)return 0
s=b-1
return B.b.F(B.c.aG(Math.min(a*c,s)),0,s)},
po(c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a={},a0=t.bU,a1=A.h([],a0),a2=A.cl(32,512),a3=A.cl(32,512),a4=A.cl(32,512),a5=A.cl(32,512),a6=A.cl(32,512),a7=t.fM,a8=A.h([],a7),a9=A.h([],a7),b0=A.h([],a7),b1=A.h([],a7),b2=A.h([],a7),b3=A.h([],a7),b4=t.dh,b5=A.h([],b4),b6=A.h([],t.cU),b7=A.h([],b4),b8=A.h([],t.by),b9=t.n,c0=A.h([],b9)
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
j=new A.fo(k,new A.ah(t.el),a1,a2,a3,a4,a5,a6,a8,a9,b0,b1,b2,b3,b5,b6,b7,b8,c0,b9,new A.bu(s),!1,r,q,a7,p,a0,o,new A.ah(t.gS),new A.ah(t.fk),new A.ah(t.gj),b4,n,m,l)
a0=t.N
i=A.a_(a0,a0)
a1=new Uint8Array(36)
a2=new Uint8Array(16)
a3=new Uint8Array(65536)
h=new A.f_(null,2,A.a_(a0,t.hd),A.kD(a0),A.a_(a0,t.eY),a1,a2,a3)
a1=new Int32Array(16384)
g=new A.f9(a1,new Uint8Array(131072))
f=A.a_(a0,t.fW)
e=A.a_(a0,t.ae)
d=A.a_(a0,t.S)
c=new A.fv()
$.ke()
a0=$.jB.$0()
c.a=a0
c.b=null
b=A.fh(65536)
a.a=0
a.b=new Uint8Array(0)
a.c=new Uint8Array(0)
a.d=null
a0=new A.j6(c)
a1=new A.j5(a,b)
a2=new A.j7(b)
a3=new A.j8(a,b)
a4=new A.jf(f,d,e)
a5=new A.ja(f,e,h,d,j)
a6=new A.je(i,c1)
a7=c1.a
new A.cs(a7,A.o(a7).i("cs<1>")).hB(new A.j3(a,h,f,e,d,j,b,c1,new A.j9(f,j,e,d,i),i,a4,a1,a2,a3,a5,a6,c,a0,g,new A.jb(c1,h,a1,b,a4,a3,f,a6,g,c,j,a0,a2,a5)))},
j6:function j6(a){this.a=a},
j5:function j5(a,b){this.a=a
this.b=b},
j7:function j7(a){this.a=a},
j8:function j8(a,b){this.a=a
this.b=b},
jf:function jf(a,b,c){this.a=a
this.b=b
this.c=c},
jg:function jg(a,b){this.a=a
this.b=b},
ja:function ja(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
j9:function j9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
je:function je(a,b){this.a=a
this.b=b},
jb:function jb(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
jc:function jc(a,b){this.a=a
this.b=b},
jd:function jd(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
j3:function j3(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){var _=this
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
j4:function j4(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
eO(a,b){var s=0,r=A.ik(t.p),q,p,o,n,m,l,k,j
var $async$eO=A.iJ(function(c,d){if(c===1)return A.i9(d,r)
for(;;)switch(s){case 0:l=v.G
k=A.p(A.p(A.p(A.p(new l.Blob(A.h([a],t.as))).stream()).pipeThrough(A.p(new l.DecompressionStream("gzip")))).getReader())
j=new A.fP(A.h([],t.gN))
l=t.dE,p=t.m,o=0
case 3:s=5
return A.c4(A.eT(A.p(k.read()),p),$async$eO)
case 5:n=d
if(A.ax(n.done)){s=4
break}m=l.a(n.value)
if(m==null)m=null
if(m==null||m.length===0){s=3
break}o+=m.length
s=o>b?6:7
break
case 6:s=8
return A.c4(A.eT(A.p(k.cancel()),t.U),$async$eO)
case 8:throw A.f(B.V)
case 7:j.l(0,m)
s=3
break
case 4:q=j.hR()
s=1
break
case 1:return A.ia(q,r)}})
return A.ib($async$eO,r)},
pd(){var s,r,q=null,p={},o=new A.h9(new A.cr(q,q,q,q,t.co))
p.a=!1
p.b=0
p.c=A.ky(q,t.H)
s=A.p(v.G.self)
p=new A.iX(p,new A.iY(p,o),o)
if(typeof p=="function")A.C(A.aG("Attempting to rewrap a JS function.",q))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.o0,p)
r[$.kb()]=p
s.onmessage=r},
iY:function iY(a,b){this.a=a
this.b=b},
iX:function iX(a,b,c){this.a=a
this.b=b
this.c=c},
iW:function iW(a,b,c){this.a=a
this.b=b
this.c=c},
h9:function h9(a){this.a=a},
lO(a){return v.mangledGlobalNames[a]}},B={}
var w=[A,J,B]
var $={}
A.jq.prototype={}
J.e4.prototype={
H(a,b){return a===b},
gX(a){return A.d7(a)},
v(a){return"Instance of '"+A.ei(a)+"'"},
gY(a){return A.c8(A.jS(this))}}
J.cQ.prototype={
v(a){return String(a)},
cL(a,b){return b||a},
gX(a){return a?519018:218159},
gY(a){return A.c8(t.y)},
$iE:1,
$it:1}
J.cS.prototype={
H(a,b){return null==b},
v(a){return"null"},
gX(a){return 0},
$iE:1}
J.cT.prototype={$iW:1}
J.bv.prototype={
gX(a){return 0},
v(a){return String(a)}}
J.eh.prototype={}
J.cp.prototype={}
J.ba.prototype={
v(a){var s=a[$.lQ()]
if(s==null)s=a[$.kb()]
if(s==null)return this.eA(a)
return"JavaScript function for "+J.bO(s)},
$ibQ:1}
J.cg.prototype={
gX(a){return 0},
v(a){return String(a)}}
J.ch.prototype={
gX(a){return 0},
v(a){return String(a)}}
J.w.prototype={
l(a,b){A.a4(a).c.a(b)
a.$flags&1&&A.c(a,29)
a.push(b)},
hN(a,b){a.$flags&1&&A.c(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.kK(b,null))
return a.splice(b,1)[0]},
ah(a,b){var s
A.a4(a).i("m<1>").a(b)
a.$flags&1&&A.c(a,"addAll",2)
if(Array.isArray(b)){this.eQ(a,b)
return}for(s=J.bN(b);s.u();)a.push(s.gC())},
eQ(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.aR(a))
for(r=0;r<s;++r)a.push(b[r])},
j(a){a.$flags&1&&A.c(a,"clear","clear")
a.length=0},
aD(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ey(a,b,c){var s=a.length
if(b>s)throw A.f(A.at(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.f(A.at(c,b,s,"end",null))
if(b===c)return A.h([],A.a4(a))
return A.h(a.slice(b,c),A.a4(a))},
ga2(a){if(a.length>0)return a[0]
throw A.f(A.aT())},
gae(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.aT())},
ga9(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.aT())
throw A.f(A.jo())},
aJ(a,b,c){a.$flags&1&&A.c(a,18)
A.bg(b,c,a.length)
a.splice(b,c-b)},
aj(a,b,c,d){var s
a.$flags&2&&A.c(a,"fillRange")
A.bg(b,c,a.length)
A.a4(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
ai(a,b){var s,r
A.a4(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.aR(a))}return!1},
ab(a,b){var s,r
A.a4(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.aR(a))}return!0},
az(a,b){var s,r,q,p,o,n=A.a4(a)
n.i("b(1,1)?").a(b)
a.$flags&2&&A.c(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.ok()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.ba()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cI(b,2))
if(p>0)this.fL(a,p)},
ew(a){return this.az(a,null)},
fL(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
gL(a){return a.length===0},
gaI(a){return a.length!==0},
v(a){return A.jp(a,"[","]")},
gG(a){return new J.bP(a,a.length,A.a4(a).i("bP<1>"))},
gX(a){return A.d7(a)},
gp(a){return a.length},
sp(a,b){a.$flags&1&&A.c(a,"set length","change the length of")
if(b<0)throw A.f(A.at(b,0,null,"newLength",null))
if(b>a.length)A.a4(a).c.a(null)
a.length=b},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.f(A.eS(a,b))
return a[b]},
n(a,b,c){A.a4(a).c.a(c)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))throw A.f(A.eS(a,b))
a[b]=c},
$iu:1,
$im:1,
$iy:1}
J.e5.prototype={
hY(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.ei(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.f3.prototype={}
J.bP.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.O(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$ia5:1}
J.cf.prototype={
a5(a,b){var s
A.dQ(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcA(b)
if(this.gcA(a)===s)return 0
if(this.gcA(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcA(a){return a===0?1/a<0:a<0},
J(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.bV(""+a+".toInt()"))},
bv(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.bV(""+a+".ceil()"))},
aG(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.bV(""+a+".floor()"))},
M(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.bV(""+a+".round()"))},
ei(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
F(a,b,c){if(this.a5(b,c)>0)throw A.f(A.iL(b))
if(this.a5(a,b)<0)return b
if(this.a5(a,c)>0)return c
return a},
v(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gX(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
Z(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a3(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dG(a,b)},
O(a,b){return(a|0)===a?a/b|0:this.dG(a,b)},
dG(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.bV("Result of truncating division is "+A.A(s)+": "+A.A(a)+" ~/ "+b))},
aL(a,b){if(b<0)throw A.f(A.iL(b))
return b>31?0:a<<b>>>0},
dz(a,b){return b>31?0:a<<b>>>0},
I(a,b){var s
if(a>0)s=this.fS(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
fS(a,b){return b>31?0:a>>>b},
aw(a,b){if(b<0)throw A.f(A.iL(b))
return this.dA(a,b)},
dA(a,b){if(b>31)return 0
return a>>>b},
gY(a){return A.c8(t.q)},
$ib9:1,
$ii:1,
$iay:1}
J.cR.prototype={
aK(a,b){var s=this.aL(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
gY(a){return A.c8(t.S)},
$iE:1,
$ib:1}
J.e6.prototype={
gY(a){return A.c8(t.i)},
$iE:1}
J.bR.prototype={
ex(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bP(a,b,c){return a.substring(b,A.bg(b,c,a.length))},
ez(a,b){return this.bP(a,b,null)},
hV(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.mM(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.mN(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
W(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.I)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
a5(a,b){var s
A.D(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
v(a){return a},
gX(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gY(a){return A.c8(t.N)},
gp(a){return a.length},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.f(A.eS(a,b))
return a[b]},
$iE:1,
$ib9:1,
$ifk:1,
$iq:1}
A.fP.prototype={
l(a,b){t.L.a(b)
B.a.l(this.b,b)
this.a=this.a+b.length},
hR(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.m6()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.j(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.O)(s),++o,p=m){n=s[o]
m=p+n.length
B.h.A(q,p,m,n)}l.a=0
B.a.j(s)
return q},
gp(a){return this.a}}
A.bc.prototype={
v(a){return"LateInitializationError: "+this.a}}
A.j_.prototype={
$0(){return A.ky(null,t.H)},
$S:30}
A.fu.prototype={}
A.u.prototype={}
A.ad.prototype={
gG(a){var s=this
return new A.bT(s,s.gp(s),A.o(s).i("bT<ad.E>"))},
gL(a){return this.gp(this)===0},
ef(a,b,c){var s=A.o(this)
return new A.a0(this,s.S(c).i("1(ad.E)").a(b),s.i("@<ad.E>").S(c).i("a0<1,2>"))}}
A.bT.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=J.T(q),o=p.gp(q)
if(r.b!==o)throw A.f(A.aR(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.aD(q,s);++r.c
return!0},
$ia5:1}
A.bU.prototype={
gG(a){return new A.cW(J.bN(this.a),this.b,A.o(this).i("cW<1,2>"))},
gp(a){return J.ap(this.a)},
gL(a){return J.eZ(this.a)}}
A.cN.prototype={$iu:1}
A.cW.prototype={
u(){var s=this,r=s.b
if(r.u()){s.a=s.c.$1(r.gC())
return!0}s.a=null
return!1},
gC(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$ia5:1}
A.a0.prototype={
gp(a){return J.ap(this.a)},
aD(a,b){return this.b.$1(J.mk(this.a,b))}}
A.dg.prototype={
gG(a){return new A.dh(J.bN(this.a),this.b,this.$ti.i("dh<1>"))}}
A.dh.prototype={
u(){var s,r
for(s=this.a,r=this.b;s.u();)if(r.$1(s.gC()))return!0
return!1},
gC(){return this.a.gC()},
$ia5:1}
A.di.prototype={
gG(a){return new A.dj(J.bN(this.a),this.$ti.i("dj<1>"))}}
A.dj.prototype={
u(){var s,r
for(s=this.a,r=this.$ti.c;s.u();)if(r.b(s.gC()))return!0
return!1},
gC(){return this.$ti.c.a(this.a.gC())},
$ia5:1}
A.aq.prototype={}
A.dx.prototype={$r:"+(1)",$s:1}
A.dy.prototype={$r:"+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(1,2,3,4,5,6,7,8,9,10)",$s:17}
A.dz.prototype={$r:"+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(1,2,3,4,5,6,7,8,9,10,11,12)",$s:18}
A.dA.prototype={$r:"+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13)",$s:19}
A.dB.prototype={$r:"+compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18)",$s:20}
A.U.prototype={$r:"+(1,2)",$s:2}
A.cw.prototype={$r:"+calls,copiedBytes(1,2)",$s:3}
A.dC.prototype={$r:"+lastTouch,requiredFrames(1,2)",$s:4}
A.aL.prototype={$r:"+(1,2,3)",$s:5}
A.dD.prototype={$r:"+contentKey,requestId(1,2,3)",$s:6}
A.cx.prototype={$r:"+entryKey,workerRamBytes(1,2,3)",$s:7}
A.c1.prototype={$r:"+message,requestId(1,2,3)",$s:8}
A.cy.prototype={$r:"+requestId,workerRamBytes(1,2,3)",$s:9}
A.bp.prototype={$r:"+(1,2,3,4)",$s:10}
A.cz.prototype={$r:"+aliased,entryDiskBytes,fpHi,fpLo(1,2,3,4)",$s:12}
A.c2.prototype={$r:"+bytes,contentKey,useSimd(1,2,3,4)",$s:11}
A.dE.prototype={$r:"+(1,2,3,4,5)",$s:13}
A.cA.prototype={$r:"+compressedBytes,crc31,entryDiskBytes,fpHi,fpLo(1,2,3,4,5)",$s:15}
A.dF.prototype={$r:"+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(1,2,3,4,5)",$s:14}
A.bF.prototype={$r:"+(1,2,3,4,5,6)",$s:16}
A.dq.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$ia5:1}
A.cM.prototype={
l(a,b){A.o(this).c.a(b)
A.mB()}}
A.S.prototype={
gp(a){return this.b},
gL(a){return this.b===0},
gG(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.dq(s,s.length,r.$ti.i("dq<1>"))},
bx(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.fm.prototype={
$0(){return B.c.aG(1000*this.a.now())},
$S:3}
A.da.prototype={}
A.fE.prototype={
ak(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.d6.prototype={
v(a){return"Null check operator used on a null value"}}
A.e8.prototype={
v(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.eu.prototype={
v(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fj.prototype={
v(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cO.prototype={}
A.dI.prototype={
v(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaV:1}
A.bt.prototype={
v(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.lP(r==null?"unknown":r)+"'"},
$ibQ:1,
gi0(){return this},
$C:"$1",
$R:1,
$D:null}
A.dW.prototype={$C:"$0",$R:0}
A.dX.prototype={$C:"$2",$R:2}
A.eq.prototype={}
A.em.prototype={
v(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.lP(s)+"'"}}
A.cd.prototype={
H(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cd))return!1
return this.$_target===b.$_target&&this.a===b.a},
gX(a){return(A.j0(this.a)^A.d7(this.$_target))>>>0},
v(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ei(this.a)+"'")}}
A.el.prototype={
v(a){return"RuntimeError: "+this.a}}
A.eM.prototype={
v(a){return"Assertion failed: Reached dead code"}}
A.bb.prototype={
gp(a){return this.a},
gL(a){return this.a===0},
gaI(a){return this.a!==0},
gad(){return new A.a3(this,A.o(this).i("a3<1>"))},
ge4(){return new A.bd(this,A.o(this).i("bd<1,2>"))},
aC(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.hv(a)},
hv(a){var s=this.d
if(s==null)return!1
return this.b3(this.d8(s,a),a)>=0},
ah(a,b){A.o(this).i("al<1,2>").a(b).aH(0,new A.f4(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.hw(b)},
hw(a){var s,r,q=this.d
if(q==null)return null
s=this.d8(q,a)
r=this.b3(s,a)
if(r<0)return null
return s[r].b},
n(a,b,c){var s,r,q,p,o,n,m=this,l=A.o(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.cR(s==null?m.b=m.c3():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.cR(r==null?m.c=m.c3():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.c3()
p=m.bI(b)
o=q[p]
if(o==null)q[p]=[m.bR(b,c)]
else{n=m.b3(o,b)
if(n>=0)o[n].b=c
else o.push(m.bR(b,c))}}},
hG(a,b){var s,r,q=this,p=A.o(q)
p.c.a(a)
p.i("2()").a(b)
if(q.aC(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.n(0,a,r)
return r},
D(a,b){var s=this
if(typeof b=="string")return s.cS(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.cS(s.c,b)
else return s.hx(b)},
hx(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bI(a)
r=n[s]
q=o.b3(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.cT(p)
if(r.length===0)delete n[s]
return p.b},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.bQ()}},
aH(a,b){var s,r,q=this
A.o(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.aR(q))
s=s.c}},
cR(a,b,c){var s,r=A.o(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bR(b,c)
else s.b=c},
cS(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cT(s)
delete a[b]
return s.b},
bQ(){this.r=this.r+1&1073741823},
bR(a,b){var s=this,r=A.o(s),q=new A.f8(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bQ()
return q},
cT(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bQ()},
bI(a){return J.az(a)&1073741823},
d8(a,b){return a[this.bI(b)]},
b3(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1},
v(a){return A.kF(this)},
c3(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ijs:1}
A.f4.prototype={
$2(a,b){var s=this.a,r=A.o(s)
s.n(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.o(this.a).i("~(1,2)")}}
A.f8.prototype={}
A.a3.prototype={
gp(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.cV(s,s.r,s.e,this.$ti.i("cV<1>"))}}
A.cV.prototype={
gC(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aR(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$ia5:1}
A.bS.prototype={
gp(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.as(s,s.r,s.e,this.$ti.i("as<1>"))}}
A.as.prototype={
gC(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aR(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$ia5:1}
A.bd.prototype={
gp(a){return this.a.a},
gL(a){return this.a.a===0},
gG(a){var s=this.a
return new A.cU(s,s.r,s.e,this.$ti.i("cU<1,2>"))}}
A.cU.prototype={
gC(){var s=this.d
s.toString
return s},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.aR(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aH(s.a,s.b,r.$ti.i("aH<1,2>"))
r.c=s.c
return!0}},
$ia5:1}
A.ah.prototype={
bI(a){return A.j0(a)&1073741823},
b3(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.iR.prototype={
$1(a){return this.a(a)},
$S:21}
A.iS.prototype={
$2(a,b){return this.a(a,b)},
$S:42}
A.iT.prototype={
$1(a){return this.a(A.D(a))},
$S:75}
A.J.prototype={
v(a){return this.dI(!1)},
dI(a){var s,r,q,p,o,n=this.fa(),m=this.aZ(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.kJ(o):l+A.A(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fa(){var s,r=this.$s
while($.hS.length<=r)B.a.l($.hS,null)
s=$.hS[r]
if(s==null){s=this.f_()
B.a.n($.hS,r,s)}return s},
f_(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.h(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.n(k,q,r[s])}}k=A.mT(k,!1,t.K)
k.$flags=3
return k}}
A.bE.prototype={
aZ(){return[this.a,this.b]},
H(a,b){if(b==null)return!1
return b instanceof A.bE&&this.$s===b.$s&&J.l(this.a,b.a)&&J.l(this.b,b.b)},
gX(a){return A.ef(this.$s,this.a,this.b,B.l)}}
A.cv.prototype={
aZ(){return[this.a]},
H(a,b){if(b==null)return!1
return b instanceof A.cv&&this.$s===b.$s&&J.l(this.a,b.a)},
gX(a){return A.ef(this.$s,this.a,B.l,B.l)}}
A.b3.prototype={
aZ(){return[this.a,this.b,this.c]},
H(a,b){var s=this
if(b==null)return!1
return b instanceof A.b3&&s.$s===b.$s&&J.l(s.a,b.a)&&J.l(s.b,b.b)&&J.l(s.c,b.c)},
gX(a){var s=this
return A.ef(s.$s,s.a,s.b,s.c)}}
A.an.prototype={
aZ(){return this.a},
H(a,b){if(b==null)return!1
return b instanceof A.an&&this.$s===b.$s&&A.nC(this.a,b.a)},
gX(a){return A.ef(this.$s,A.n0(this.a),B.l,B.l)}}
A.e7.prototype={
v(a){return"RegExp/"+this.a+"/"+this.b.flags},
gfo(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.kB(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
e7(a){var s=this.b.exec(a)
if(s==null)return null
return new A.ds(s)},
dR(a,b){return new A.ev(this,b,0)},
f9(a,b){var s,r=this.gfo()
if(r==null)r=A.b4(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.ds(s)},
$ifk:1,
$in7:1}
A.ds.prototype={
h(a,b){var s
A.j(b)
s=this.b
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
$iej:1}
A.ev.prototype={
gG(a){return new A.cq(this.a,this.b,this.c)}}
A.cq.prototype={
gC(){var s=this.d
return s==null?t.d.a(s):s},
u(){var s,r,q,p,o,n,m=this,l=m.b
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
$ia5:1}
A.fQ.prototype={
aP(){var s=this.b
if(s===this)throw A.f(new A.bc("Local '' has not been initialized."))
return s},
scu(a){if(this.b!==this)throw A.f(new A.bc("Local '' has already been initialized."))
this.b=a}}
A.bx.prototype={
gY(a){return B.aU},
dU(a,b,c){A.c5(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dT(a,b,c){A.c5(a,b,c)
if(c==null)c=B.b.O(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dS(a,b,c){A.c5(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iE:1,
$ibx:1}
A.ci.prototype={$ici:1}
A.d3.prototype={
gck(a){if(((a.$flags|0)&2)!==0)return new A.i2(a.buffer)
else return a.buffer},
fk(a,b,c,d){var s=A.at(b,0,c,d,null)
throw A.f(s)},
cZ(a,b,c,d){if(b>>>0!==b||b>c)this.fk(a,b,c,d)},
$iX:1}
A.i2.prototype={
dU(a,b,c){var s=A.jz(this.a,b,c)
s.$flags=3
return s},
dT(a,b,c){var s=A.jx(this.a,b,c)
s.$flags=3
return s},
dS(a,b,c){var s=A.mY(this.a,b,c)
s.$flags=3
return s}}
A.ea.prototype={
gY(a){return B.aV},
fR(a,b,c,d){return a.setUint32(b,c,d)},
eu(a,b,c,d){throw A.f(A.bV("Uint64 accessor not supported by dart2js."))},
$iE:1}
A.ai.prototype={
gp(a){return a.length},
dw(a,b,c,d,e){var s,r,q=a.length
this.cZ(a,b,q,"start")
this.cZ(a,c,q,"end")
if(b>c)throw A.f(A.at(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.aG(e,null))
r=d.length
if(r-e<s)throw A.f(A.aW("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaB:1}
A.d1.prototype={
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
n(a,b,c){A.Z(c)
a.$flags&2&&A.c(a)
A.br(b,a,a.length)
a[b]=c},
P(a,b,c,d,e){t.bE.a(d)
a.$flags&2&&A.c(a,5)
this.dw(a,b,c,d,e)
return},
A(a,b,c,d){return this.P(a,b,c,d,0)},
$iu:1,
$im:1,
$iy:1}
A.d2.prototype={
n(a,b,c){A.j(c)
a.$flags&2&&A.c(a)
A.br(b,a,a.length)
a[b]=c},
P(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.c(a,5)
this.dw(a,b,c,d,e)
return},
A(a,b,c,d){return this.P(a,b,c,d,0)},
$iu:1,
$im:1,
$iy:1}
A.cj.prototype={
gY(a){return B.aW},
$iE:1,
$icj:1,
$iaS:1}
A.cY.prototype={
gY(a){return B.aX},
$iE:1,
$if1:1}
A.ec.prototype={
gY(a){return B.aY},
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
$iE:1}
A.cZ.prototype={
gY(a){return B.aZ},
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
$iE:1,
$ijm:1}
A.d0.prototype={
gY(a){return B.b_},
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
$iE:1,
$ijn:1}
A.ee.prototype={
gY(a){return B.b1},
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
$iE:1,
$ijG:1}
A.d4.prototype={
gY(a){return B.b2},
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
$iE:1,
$ijH:1}
A.d5.prototype={
gY(a){return B.b3},
gp(a){return a.length},
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
$iE:1}
A.bf.prototype={
gY(a){return B.b4},
gp(a){return a.length},
h(a,b){A.j(b)
A.br(b,a,a.length)
return a[b]},
$iE:1,
$ibf:1,
$ib2:1}
A.ed.prototype={
v(a){return"V128"},
$imG:1}
A.dt.prototype={}
A.du.prototype={}
A.dv.prototype={}
A.dw.prototype={}
A.aU.prototype={
i(a){return A.dP(v.typeUniverse,this,a)},
S(a){return A.lb(v.typeUniverse,this,a)}}
A.eE.prototype={}
A.i0.prototype={
v(a){return A.au(this.a,null)}}
A.eB.prototype={
v(a){return this.a}}
A.cB.prototype={$ibj:1}
A.fL.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:8}
A.fK.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:33}
A.fM.prototype={
$0(){this.a.$0()},
$S:9}
A.fN.prototype={
$0(){this.a.$0()},
$S:9}
A.hY.prototype={
eD(a,b){if(self.setTimeout!=null)self.setTimeout(A.cI(new A.hZ(this,b),0),a)
else throw A.f(A.bV("`setTimeout()` not found."))}}
A.hZ.prototype={
$0(){this.b.$0()},
$S:0}
A.ew.prototype={}
A.ic.prototype={
$1(a){return this.a.$2(0,a)},
$S:6}
A.id.prototype={
$2(a,b){this.a.$2(1,new A.cO(a,t.l.a(b)))},
$S:29}
A.iK.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:31}
A.aA.prototype={
v(a){return A.A(this.a)},
$iQ:1,
gaY(){return this.b}}
A.ez.prototype={
e0(a){var s=this.a
if((s.a&30)!==0)throw A.f(A.aW("Future already completed"))
s.bf(A.oj(a,null))}}
A.dl.prototype={}
A.bl.prototype={
hE(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.br(s,t.al.a(this.d),a.a,t.y,t.K)},
hr(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.fO(l,q,m,a.b,o,n,t.l)
else p=l.br(l,t.v.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.eK.b(A.ao(s))){if((r.c&1)!==0)throw A.f(A.aG("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.aG("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.I.prototype={
cF(a,b,c){var s,r,q,p=this.$ti
p.S(c).i("1/(2)").a(a)
s=$.G
if(s===B.j){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.f(A.ji(b,"onError",u.c))}else{r=p.c
a=s.bp(s,c.i("@<0/>").S(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.oG(b,s)}q=new A.I(s,c.i("I<0>"))
r=b==null?1:3
this.be(new A.bl(q,r,a,b,p.i("@<1>").S(c).i("bl<1,2>")))
return q},
hS(a,b){return this.cF(a,null,b)},
dH(a,b,c){var s,r=this.$ti
r.S(c).i("1/(2)").a(a)
s=new A.I($.G,c.i("I<0>"))
this.be(new A.bl(s,19,a,b,r.i("@<1>").S(c).i("bl<1,2>")))
return s},
cH(a){var s,r,q
t.fO.a(a)
s=this.$ti
r=$.G
q=new A.I(r,s)
if(r!==B.j)a=r.bo(r,a,t.z)
this.be(new A.bl(q,8,a,null,s.i("bl<1,1>")))
return q},
fP(a){this.a=this.a&1|16
this.c=a},
bg(a){this.a=a.a&30|this.a&1
this.c=a.c},
be(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.be(a)
return}r.bg(s)}q=r.b
q.b1(q,new A.hs(r,a))}},
dq(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.dq(a)
return}m.bg(n)}l.a=m.bq(a)
s=m.b
s.b1(s,new A.hw(l,m))}},
b0(){var s=t.F.a(this.c)
this.c=null
return this.bq(s)},
bq(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
d0(a){var s,r=this
r.$ti.c.a(a)
s=r.b0()
r.a=8
r.c=a
A.bZ(r,s)},
eZ(a){var s=this.b0()
this.bg(a)
A.bZ(this,s)},
bh(a){var s=this.b0()
this.fP(a)
A.bZ(this,s)},
eY(a,b){A.b4(a)
t.l.a(b)
this.bh(new A.aA(a,b))},
bS(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("ar<1>").b(a)){this.cY(a)
return}this.eT(a)},
eT(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.b1(s,new A.hu(r,a))},
cY(a){A.jJ(this.$ti.i("ar<1>").a(a),this,!1)
return},
bf(a){var s
this.a^=2
s=this.b
s.b1(s,new A.ht(this,a))},
$iar:1}
A.hs.prototype={
$0(){A.bZ(this.a,this.b)},
$S:0}
A.hw.prototype={
$0(){A.bZ(this.b,this.a.a)},
$S:0}
A.hv.prototype={
$0(){A.jJ(this.a.a,this.b,!0)},
$S:0}
A.hu.prototype={
$0(){this.a.d0(this.b)},
$S:0}
A.ht.prototype={
$0(){this.a.bh(this.b)},
$S:0}
A.hz.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bs(p,t.fO.a(q.d),t.z)}catch(o){s=A.ao(o)
r=A.bs(o)
if(k.c&&t.u.a(k.b.a.c).a===s){q=k.a
q.c=t.u.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.jj(q)
n=k.a
n.c=new A.aA(q,p)
q=n}q.b=!0
return}if(j instanceof A.I&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.u.a(j.c)
q.b=!0}return}if(j instanceof A.I){m=k.b.a
l=new A.I(m.b,m.$ti)
j.cF(new A.hA(l,m),new A.hB(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.hA.prototype={
$1(a){this.a.eZ(this.b)},
$S:8}
A.hB.prototype={
$2(a,b){A.b4(a)
t.l.a(b)
this.a.bh(new A.aA(a,b))},
$S:36}
A.hy.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.br(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.ao(k)
r=A.bs(k)
q=s
p=r
if(p==null)p=A.jj(q)
o=this.a
o.c=new A.aA(q,p)
o.b=!0}},
$S:0}
A.hx.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.u.a(l.a.a.c)
p=l.b
if(p.a.hE(s)&&p.a.e!=null){p.c=p.a.hr(s)
p.b=!1}}catch(o){r=A.ao(o)
q=A.bs(o)
p=t.u.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.jj(p)
m=l.b
m.c=new A.aA(p,n)
p=m}p.b=!0}},
$S:0}
A.ex.prototype={}
A.dc.prototype={
gp(a){var s={},r=new A.I($.G,t.fJ)
s.a=0
this.ee(new A.fw(s,this),!0,new A.fx(s,r),r.geX())
return r}}
A.fw.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.i("~(1)")}}
A.fx.prototype={
$0(){var s=this.b,r=s.$ti,q=r.i("1/").a(this.a.a),p=s.b0()
r.c.a(q)
s.a=8
s.c=q
A.bZ(s,p)},
$S:0}
A.dJ.prototype={
gfw(){var s,r=this
if((r.b&8)===0)return A.o(r).i("aX<1>?").a(r.a)
s=A.o(r)
return s.i("aX<1>?").a(s.i("dK<1>").a(r.a).gcf())},
d5(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.aX(A.o(q).i("aX<1>"))
return A.o(q).i("aX<1>").a(s)}r=A.o(q)
s=r.i("dK<1>").a(q.a).gcf()
return r.i("aX<1>").a(s)},
gdF(){var s=this.a
if((this.b&8)!==0)s=t.fv.a(s).gcf()
return A.o(this).i("ct<1>").a(s)},
cX(){if((this.b&4)!==0)return new A.bz("Cannot add event after closing")
return new A.bz("Cannot add event while adding a stream")},
d4(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.kc():new A.I($.G,t.cd)
return s},
l(a,b){var s,r=this,q=A.o(r)
q.c.a(b)
s=r.b
if(s>=4)throw A.f(r.cX())
if((s&1)!==0)r.c9(b)
else if((s&3)===0)r.d5().l(0,new A.bX(b,q.i("bX<1>")))},
cl(){var s=this,r=s.b
if((r&4)!==0)return s.d4()
if(r>=4)throw A.f(s.cX())
r=s.b=r|4
if((r&1)!==0)s.ca()
else if((r&3)===0)s.d5().l(0,B.w)
return s.d4()},
fW(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.o(i)
h.i("~(1)?").a(a)
t.g5.a(c)
if((i.b&3)!==0)throw A.f(A.aW("Stream has already been listened to."))
s=h.c
r=$.G
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.bp(r,t.a7.S(s).i("1(2)").a(a),o,s)
A.no(r,b)
n=c==null?A.oV():c
m=t.O
l=new A.ct(i,s,r.bo(r,m.a(n),o),r,q|p,h.i("ct<1>"))
k=i.gfw()
if(((i.b|=1)&8)!==0){j=h.i("dK<1>").a(i.a)
j.scf(l)
j.hO()}else i.a=l
l.fQ(k)
h=m.a(new A.hV(i))
s=l.e
l.e=s|64
h.$0()
l.e&=4294967231
l.d_((s&4)!==0)
return l},
fG(a){var s,r,q,p,o,n,m,l,k=this,j=A.o(k)
j.i("en<1>").a(a)
s=null
if((k.b&8)!==0)s=j.i("dK<1>").a(k.a).i2()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.I)s=q}catch(n){p=A.ao(n)
o=A.bs(n)
m=new A.I($.G,t.cd)
j=A.b4(p)
l=t.l.a(o)
m.bf(new A.aA(j,l))
s=m}else s=s.cH(r)
j=new A.hU(k)
if(s!=null)s=s.cH(j)
else j.$0()
return s},
$ikN:1,
$il5:1,
$ibY:1}
A.hV.prototype={
$0(){A.jX(this.a.d)},
$S:0}
A.hU.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.bS(null)},
$S:0}
A.ey.prototype={
c9(a){var s=this.$ti
s.c.a(a)
this.gdF().cW(new A.bX(a,s.i("bX<1>")))},
ca(){this.gdF().cW(B.w)}}
A.cr.prototype={}
A.cs.prototype={
gX(a){return(A.d7(this.a)^892482866)>>>0},
H(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.cs&&b.a===this.a}}
A.ct.prototype={
dh(){return this.w.fG(this)},
di(){var s=this.w,r=A.o(s)
r.i("en<1>").a(this)
if((s.b&8)!==0)r.i("dK<1>").a(s.a).i6()
A.jX(s.e)},
dj(){var s=this.w,r=A.o(s)
r.i("en<1>").a(this)
if((s.b&8)!==0)r.i("dK<1>").a(s.a).hO()
A.jX(s.f)}}
A.dm.prototype={
fQ(a){var s=this
A.o(s).i("aX<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e|=128
a.bN(s)}},
di(){},
dj(){},
dh(){return null},
cW(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.aX(A.o(r).i("aX<1>"))
q.l(0,a)
s=r.e
if((s&128)===0){s|=128
r.e=s
if(s<256)q.bN(r)}},
c9(a){var s,r=this,q=A.o(r).c
q.a(a)
s=r.e
r.e=s|64
r.d.hQ(r.a,a,q)
r.e&=4294967231
r.d_((s&4)!==0)},
ca(){var s,r=this,q=new A.fO(r),p=r.e|=8
if((p&128)!==0){s=r.r
if(s.a===1)s.a=3}if((p&64)===0)r.r=null
p=r.f=r.dh()
r.e|=16
if(p!=null&&p!==$.kc())p.cH(q)
else q.$0()},
d_(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=p&4294967167
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p&=4294967291
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=p^64
if(r)q.di()
else q.dj()
p=q.e&=4294967231}if((p&128)!==0&&p<256)q.r.bN(q)},
$ien:1,
$ibY:1}
A.fO.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=r|74
s.d.hP(s.c)
s.e&=4294967231},
$S:0}
A.dL.prototype={
ee(a,b,c,d){var s=this.$ti
s.i("~(1)?").a(a)
t.g5.a(c)
return this.a.fW(s.i("~(1)?").a(a),d,c,b===!0)},
hB(a){return this.ee(a,null,null,null)}}
A.bC.prototype={
sb5(a){this.a=t.ev.a(a)},
gb5(){return this.a}}
A.bX.prototype={
eg(a){this.$ti.i("bY<1>").a(a).c9(this.b)}}
A.eA.prototype={
eg(a){a.ca()},
gb5(){return null},
sb5(a){throw A.f(A.aW("No events after a done."))},
$ibC:1}
A.aX.prototype={
bN(a){var s,r=this
r.$ti.i("bY<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.pm(new A.hQ(r,a))
r.a=1},
l(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sb5(b)
s.c=b}}}
A.hQ.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.i("bY<1>").a(this.b)
r=p.b
q=r.gb5()
p.b=q
if(q==null)p.c=null
r.eg(s)},
$S:0}
A.eJ.prototype={}
A.fI.prototype={
hP(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.bs(o,a,t.H)
return q}catch(p){s=A.ao(p)
r=A.bs(p)
o.b_(o,s,r)}},
hQ(a,b,c){var s,r,q,p,o=this
c.i("~(0)").a(a)
c.a(b)
try{q=o.br(o,a,b,t.H,c)
return q}catch(p){s=A.ao(p)
r=A.bs(p)
o.b_(o,s,r)}},
h7(a,b){return new A.fJ(this,this.bo(this,b.i("0()").a(a),b),b)},
h(a,b){var s
while(!1){s=null.gi5(null).h(0,b)
return s}return null},
b_(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.oI(b,c)
return}r=s.gcJ()
q=r.gi1()
p=$.G
try{$.G=q
s.hq(r,r.gc5(),a,b,c)
$.G=p}catch(m){o=A.ao(m)
n=A.bs(m)
$.G=p
l=b===o?c:n
q.b_(r,o,l)}},
bs(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.G
if(r===a)return b.$0()
s=r
$.G=a
try{r=b.$0()
return r}finally{$.G=s}q=null.gcJ()
return null.i3(q,q.gc5(),a,b)},
br(a,b,c,d,e){var s,r,q
d.i("@<0>").S(e).i("1(2)").a(b)
e.a(c)
r=$.G
if(r===a)return b.$1(c)
s=r
$.G=a
try{r=b.$1(c)
return r}finally{$.G=s}q=null.gcJ()
return null.hq(q,q.gc5(),a,b,c)},
fO(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").S(f).S(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.G
if(r===a)return b.$2(c,d)
s=r
$.G=a
try{r=b.$2(c,d)
return r}finally{$.G=s}q=null.gcJ()
return null.i4(q,q.gc5(),a,b,c,d)},
bo(a,b,c){c.i("0()").a(b)
return b},
bp(a,b,c,d){c.i("@<0>").S(d).i("1(2)").a(b)
return b},
c7(a,b,c,d,e){c.i("@<0>").S(d).S(e).i("1(2,3)").a(b)
return b},
f7(a,b,c){return null},
b1(a,b){A.jW(a,t.O.a(b))
return}}
A.fJ.prototype={
$0(){var s=this.a
return s.bs(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.it.prototype={
$0(){A.mD(this.a,this.b)},
$S:0}
A.bn.prototype={
gG(a){var s=this,r=new A.bo(s,s.r,A.o(s).i("bo<1>"))
r.c=s.e
return r},
gp(a){return this.a},
gL(a){return this.a===0},
bx(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.f0(b)},
f0(a){var s=this.d
if(s==null)return!1
return this.bm(s[this.bi(a)],a)>=0},
l(a,b){var s,r,q=this
A.o(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cV(s==null?q.b=A.jL():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cV(r==null?q.c=A.jL():r,b)}else return q.eP(b)},
eP(a){var s,r,q,p=this
A.o(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.jL()
r=p.bi(a)
q=s[r]
if(q==null)s[r]=[p.c4(a)]
else{if(p.bm(q,a)>=0)return!1
q.push(p.c4(a))}return!0},
D(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.ds(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.ds(s.c,b)
else return s.fJ(b)},
fJ(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.bi(a)
r=n[s]
q=o.bm(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.dK(p)
return!0},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.c1()}},
cV(a,b){A.o(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.c4(b)
return!0},
ds(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.dK(s)
delete a[b]
return!0},
c1(){this.r=this.r+1&1073741823},
c4(a){var s,r=this,q=new A.eH(A.o(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.c1()
return q},
dK(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.c1()},
bi(a){return J.az(a)&1073741823},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1}}
A.bD.prototype={
bi(a){return A.j0(a)&1073741823},
bm(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.eH.prototype={}
A.bo.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.aR(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$ia5:1}
A.L.prototype={
gG(a){return new A.bT(a,this.gp(a),A.c9(a).i("bT<L.E>"))},
aD(a,b){return this.h(a,b)},
gL(a){return this.gp(a)===0},
gaI(a){return!this.gL(a)},
ga2(a){if(this.gp(a)===0)throw A.f(A.aT())
return this.h(a,0)},
gae(a){if(this.gp(a)===0)throw A.f(A.aT())
return this.h(a,this.gp(a)-1)},
ga9(a){if(this.gp(a)===0)throw A.f(A.aT())
if(this.gp(a)>1)throw A.f(A.jo())
return this.h(a,0)},
ai(a,b){var s,r
A.c9(a).i("t(L.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gp(a))throw A.f(A.aR(a))}return!1},
aj(a,b,c,d){var s,r,q=A.c9(a)
q.i("L.E?").a(d)
s=d==null?q.i("L.E").a(d):d
A.bg(b,c,this.gp(a))
for(r=b;r<c;++r)this.n(a,r,s)},
v(a){return A.jp(a,"[","]")}}
A.z.prototype={
aH(a,b){var s,r,q,p=A.o(this)
p.i("~(z.K,z.V)").a(b)
for(s=this.gad(),s=s.gG(s),p=p.i("z.V");s.u();){r=s.gC()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
ah(a,b){A.o(this).i("al<z.K,z.V>").a(b).aH(0,new A.fa(this))},
ge4(){return this.gad().ef(0,new A.fb(this),A.o(this).i("aH<z.K,z.V>"))},
b6(a,b){var s,r,q,p,o,n=this,m=A.o(n)
m.i("t(z.K,z.V)").a(b)
s=A.h([],m.i("w<z.K>"))
for(r=n.gad(),r=r.gG(r),m=m.i("z.V");r.u();){q=r.gC()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.l(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.O)(s),++o)n.D(0,s[o])},
gp(a){var s=this.gad()
return s.gp(s)},
gL(a){var s=this.gad()
return s.gL(s)},
gaI(a){var s=this.gad()
return!s.gL(s)},
v(a){return A.kF(this)},
$ial:1}
A.fa.prototype={
$2(a,b){var s=this.a,r=A.o(s)
s.n(0,r.i("z.K").a(a),r.i("z.V").a(b))},
$S(){return A.o(this.a).i("~(z.K,z.V)")}}
A.fb.prototype={
$1(a){var s=this.a,r=A.o(s)
r.i("z.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("z.V").a(s)
return new A.aH(a,s,r.i("aH<z.K,z.V>"))},
$S(){return A.o(this.a).i("aH<z.K,z.V>(z.K)")}}
A.fc.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.A(a)
r.a=(r.a+=s)+": "
s=A.A(b)
r.a+=s},
$S:38}
A.bh.prototype={
gL(a){return this.gp(this)===0},
ah(a,b){var s
A.o(this).i("m<1>").a(b)
for(s=b.gG(b);s.u();)this.l(0,s.gC())},
v(a){return A.jp(this,"{","}")},
$iu:1,
$im:1,
$iby:1}
A.dG.prototype={}
A.eF.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.fz(b):s}},
gp(a){return this.b==null?this.c.a:this.aN().length},
gL(a){return this.gp(0)===0},
gaI(a){return this.gp(0)>0},
gad(){if(this.b==null){var s=this.c
return new A.a3(s,A.o(s).i("a3<1>"))}return new A.eG(this)},
n(a,b,c){var s,r,q=this
A.D(b)
if(q.b==null)q.c.n(0,b,c)
else if(q.aC(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.dL().n(0,b,c)},
ah(a,b){t.P.a(b).aH(0,new A.hI(this))},
aC(a){if(this.b==null)return this.c.aC(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
D(a,b){if(this.b!=null&&!this.aC(b))return null
return this.dL().D(0,b)},
j(a){var s,r=this
if(r.b==null)r.c.j(0)
else{if(r.c!=null)B.a.j(r.aN())
r.a=r.b=null
s=t.z
r.c=A.a_(s,s)}},
aH(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.aH(0,b)
s=o.aN()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.ig(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.f(A.aR(o))}},
aN(){var s=t.bG.a(this.c)
if(s==null)s=this.c=A.h(Object.keys(this.a),t.s)
return s},
dL(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a_(t.N,t.z)
r=n.aN()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.n(0,o,n.h(0,o))}if(p===0)B.a.l(r,"")
else B.a.j(r)
n.a=n.b=null
return n.c=s},
fz(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.ig(this.a[a])
return this.b[a]=s}}
A.hI.prototype={
$2(a,b){this.a.n(0,A.D(a),b)},
$S:40}
A.eG.prototype={
gp(a){return this.a.gp(0)},
aD(a,b){var s=this.a
if(s.b==null)s=s.gad().aD(0,b)
else{s=s.aN()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gG(a){var s=this.a
if(s.b==null){s=s.gad()
s=s.gG(s)}else{s=s.aN()
s=new J.bP(s,s.length,A.a4(s).i("bP<1>"))}return s}}
A.i4.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:11}
A.i3.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:11}
A.dY.prototype={}
A.e_.prototype={}
A.e9.prototype={
e1(a,b){var s=A.oC(a,this.ghd().a)
return s},
ghd(){return B.Z}}
A.f5.prototype={}
A.fH.prototype={
ha(a){var s,r,q,p,o=a.length,n=A.bg(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.i5(r)
if(q.fb(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.a(a,p)
q.ci()}return new Uint8Array(r.subarray(0,A.o1(0,q.b,s)))}}
A.i5.prototype={
ci(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
h4(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.ci()
return!1}},
fb(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.h4(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.ci()}else if(n<=2047){m=k.b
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
A.eN.prototype={
d1(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bg(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.nR(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.nQ(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.bU(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.nS(o)
l.b=0
throw A.f(A.F(m,a,p+l.c))}return n},
bU(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.b.O(b+c,2)
r=q.bU(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.bU(a,s,c,d)}return q.hc(a,b,c,d)},
hc(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.co(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.d8(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.d8(h)
e.a+=p
break
case 65:p=A.d8(h)
e.a+=p;--d
break
default:p=A.d8(h)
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
p=A.d8(a[l])
e.a+=p}else{p=A.eo(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.d8(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.Q.prototype={
gaY(){return A.n2(this)}}
A.cL.prototype={
v(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.f0(s)
return"Assertion failed"}}
A.bj.prototype={}
A.aQ.prototype={
gbW(){return"Invalid argument"+(!this.a?"(s)":"")},
gbV(){return""},
v(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.A(p),n=s.gbW()+q+o
if(!s.a)return n
return n+s.gbV()+": "+A.f0(s.gcv())},
gcv(){return this.b}}
A.cm.prototype={
gcv(){return A.lh(this.b)},
gbW(){return"RangeError"},
gbV(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.A(q):""
else if(q==null)s=": Not greater than or equal to "+A.A(r)
else if(q>r)s=": Not in inclusive range "+A.A(r)+".."+A.A(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.A(r)
return s}}
A.e3.prototype={
gcv(){return A.j(this.b)},
gbW(){return"RangeError"},
gbV(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.df.prototype={
v(a){return"Unsupported operation: "+this.a}}
A.et.prototype={
v(a){return"UnimplementedError: "+this.a}}
A.bz.prototype={
v(a){return"Bad state: "+this.a}}
A.dZ.prototype={
v(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.f0(s)+"."}}
A.eg.prototype={
v(a){return"Out of Memory"},
gaY(){return null},
$iQ:1}
A.db.prototype={
v(a){return"Stack Overflow"},
gaY(){return null},
$iQ:1}
A.ha.prototype={
v(a){return"Exception: "+this.a}}
A.ag.prototype={
v(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.n.bP(e,0,75)+"..."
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
k=""}return g+l+B.n.bP(e,i,j)+k+"\n"+B.n.W(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.A(f)+")"):g}}
A.m.prototype={
ef(a,b,c){var s=A.o(this)
return A.mX(this,s.S(c).i("1(m.E)").a(b),s.i("m.E"),c)},
ai(a,b){var s
A.o(this).i("t(m.E)").a(b)
for(s=this.gG(this);s.u();)if(b.$1(s.gC()))return!0
return!1},
gp(a){var s,r=this.gG(this)
for(s=0;r.u();)++s
return s},
gL(a){return!this.gG(this).u()},
gaI(a){return!this.gL(this)},
ga2(a){var s=this.gG(this)
if(!s.u())throw A.f(A.aT())
return s.gC()},
gae(a){var s,r=this.gG(this)
if(!r.u())throw A.f(A.aT())
do s=r.gC()
while(r.u())
return s},
ga9(a){var s,r=this.gG(this)
if(!r.u())throw A.f(A.aT())
s=r.gC()
if(r.u())throw A.f(A.jo())
return s},
aD(a,b){var s,r
A.kL(b,"index")
s=this.gG(this)
for(r=b;s.u();){if(r===0)return s.gC();--r}throw A.f(A.kz(b,b-r,this,"index"))},
v(a){return A.mH(this,"(",")")}}
A.aH.prototype={
v(a){return"MapEntry("+A.A(this.a)+": "+A.A(this.b)+")"}}
A.aj.prototype={
gX(a){return A.e.prototype.gX.call(this,0)},
v(a){return"null"}}
A.e.prototype={$ie:1,
H(a,b){return this===b},
gX(a){return A.d7(this)},
v(a){return"Instance of '"+A.ei(this)+"'"},
gY(a){return A.iQ(this)},
toString(){return this.v(this)}}
A.eK.prototype={
v(a){return""},
$iaV:1}
A.fv.prototype={
gcr(){var s,r=this.b
if(r==null)r=$.jB.$0()
s=r-this.a
if($.ke()===1e6)return s
return s*1000}}
A.co.prototype={
gp(a){return this.a.length},
v(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.e1.prototype={
h(a,b){var s=!0
if(typeof b!="number")s=typeof b=="string"
if(s)A.kw(b)
return this.a.get(b)},
v(a){return"Expando:"+this.b}}
A.fi.prototype={
v(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.j1.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.i("1/?").a(this.b.i("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.C(A.aW("Future already completed"))
s.bS(r.i("1/").a(a))
return null},
$S:6}
A.j2.prototype={
$1(a){if(a==null)return this.a.e0(new A.fi(a===undefined))
return this.a.e0(a)},
$S:6}
A.e0.prototype={}
A.hR.prototype={}
A.c0.prototype={}
A.eI.prototype={
b9(a){var s,r=this.c
if(r!=null){if(a>=0&&a<r.length){if(!(a>=0&&a<r.length))return A.a(r,a)
s=r[a]}else s=null
return s}return this.d.h(0,a)},
cN(a,b){var s,r,q,p,o=this,n=o.c
if(n!=null){if(a>=0&&a<n.length){B.a.n(n,a,b)
if(a<o.w)o.w=a
return}s=A.a_(t.S,t.W)
for(r=n.length,q=0;q<r;++q){p=n[q]
if(p!=null)s.n(0,q,p)}s.n(0,a,b)
o.c=null
o.d=s
return}o.d.n(0,a,b)},
ej(){var s,r,q,p,o=this,n=o.c
if(n!=null){for(s=o.w,r=n.length;s<r;++s){if(!(s>=0))return A.a(n,s)
q=n[s]
if(q!=null){o.w=s
return q}}o.w=r
return null}p=o.d
return p.a===0?null:new A.bS(p,A.o(p).i("bS<2>")).ga2(0)}}
A.f_.prototype={
hi(){var s=this,r=s.ay
if(r<=0)return;--r
s.ay=r
if(r>0)return
for(r=s.cx,r=new A.as(r,r.r,r.e,A.o(r).i("as<2>"));r.u();)s.d6(r.d)},
e9(a,b){var s,r,q
if(b<=0)return!1
s=this.y.h(0,a)
if(s!=null&&s.e>=b)return!0
r=this.cx.h(0,a)
if(r!=null)if(!(r.w&&b===1&&r.y>=1))q=r.x&&r.f===b&&r.y>=b
else q=!0
else q=!1
return q},
es(a){var s=a==null||a.length===0?null:a
if(s==this.a)return
this.cm()
this.a=s},
f6(a){var s=this.dx,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.dy=0
return this.dx=new Uint8Array(r)},
fH(a){var s=this,r=s.dx
if(r.length<=524288){s.dy=0
return}if(a<=65536){if(++s.dy>=16){s.dx=new Uint8Array(65536)
s.dy=0}}else s.dy=0},
cO(){this.dy=0
if(this.dx.length>65536)this.dx=new Uint8Array(65536)},
bL(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=this
k.CW=k.ch=0
s=g*d*4
if(c<0||c>=f||a.length<s)return!1
r=k.y.h(0,b)
q=r==null?null:r.b9(c)
if(q!=null){k.c_(q)
p=q.c.a
o=p.length
n=q.d
if(k.f2(p,0,o,n,a,s)){if(k.w){m=q.f
if(m===0&&q.r===0){l=A.kq(q.e,p,0,o,n)
o=q.f=l.a
q.r=l.b}else o=m
k.ch=o
k.CW=q.r}return!0}k.aQ(q)}return!1},
bO(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m,l,k,j,i=this,h=a0*c*4
if(b<0||b>=g||f.length<h)return new A.cA([0,0,0,0,0])
s=h+B.b.O(h,255)+16
r=e.hj(s)
if(h>0)$.jh()
q=A.mV(f,h,r,e.a,h)
p=q<0||q>=h
if(p){o=h
n=f}else{o=q
n=r}if(i.w){m=A.mr(n,o,p)
l=m.a
k=m.b
j=m.c}else{l=A.kp(n,0,o)
k=0
j=0}i.ch=k
i.CW=j
i.fE(n,l,a,k,j,b,p,o,0,g)
e.hL(s)
return new A.cA([o,l,0,k,j])},
he(a){var s,r=this.cx.D(0,a)
if(r!=null)try{r.c.cl()}catch(s){}return!1},
bu(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j=this
if(b<0||e<0||b>=f||e>=f)return new A.cz([!1,0,0,0])
s=j.y.h(0,a)
r=s==null?null:s.b9(b)
q=r!=null
p=0
o=0
if(q){j.c_(r)
if(j.w){n=r.f
if(n===0&&r.r===0){m=r.c.a
l=A.kq(r.e,m,0,m.length,r.d)
k=l.a
r.f=k
r.r=l.b
p=k}else p=n
o=r.r}j.fC(a,e,r,f)}if(q){j.ch=p
j.CW=o}return new A.cz([q,0,p,o])},
hl(a){var s,r,q,p=this
p.z.D(0,a)
s=p.y.D(0,a)
if(s==null)return
r=s.c
if(r!=null)r=new A.di(r,t.ay)
else{r=s.d
r.toString
r=new A.bS(r,A.o(r).i("bS<2>"))}r=r.gG(r)
while(r.u()){q=r.gC()
p.c0(q)
q=q.c
if(--q.b===0)p.at=p.at-q.a.length}},
cm(){var s,r,q,p
for(r=this.cx,q=new A.as(r,r.r,r.e,A.o(r).i("as<2>"));q.u();){s=q.d
this.d6(s)
try{s.c.cl()}catch(p){}}r.j(0)},
dY(){var s=this
s.y.j(0)
s.z.j(0)
s.as=s.Q=null
s.at=0
s.cO()},
f3(a,b,c,d,e,f,g){var s
$.jh()
if(g!=null&&A.kp(a,b,c)!==g)return!1
if(d){if(c!==f)return!1
B.h.P(e,0,f,a,b)
return!0}try{A.mW(a,b,c,e,f)
return!0}catch(s){if(A.ao(s) instanceof A.ag)return!1
else throw s}},
f2(a,b,c,d,e,f){return this.f3(a,b,c,d,e,f,null)},
bZ(a){var s=a.x=this.as
a.y=null
if(s!=null)s.y=a
else this.Q=a
this.as=a},
c0(a){var s=a.x,r=a.y
if(s!=null)s.y=r
else this.Q=r
if(r!=null)r.x=s
else this.as=s
a.y=a.x=null},
c_(a){var s=this;++s.ax
if(s.as===a)return
s.c0(a)
s.bZ(a)},
fC(a,b,c,d){var s,r,q,p,o=this,n=c.c,m=o.b
if(m<=0||n.a.length>m)return
m=o.y
s=m.h(0,a)
if(s==null){s=A.jM(a,d)
m.n(0,a,s)}else if(d>0)s.b=d
r=s.b9(b)
if(r!=null){if(r.c===n){o.c_(r)
return}o.aQ(r)
s=m.h(0,a)
if(s==null){s=A.jM(a,d)
m.n(0,a,s)}}++n.b
m=c.f
q=c.r;++o.ax
p=new A.c0(a,b,n,c.d,c.e,m,q)
s.cN(b,p);++s.e
o.bZ(p)
o.ce(s)},
fE(a,b,c,d,e,f,g,h,a0,a1){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i<=0||h>i)return
i=j.y
s=i.h(0,c)
if(s!=null){if(a1>0)s.b=a1
r=s.b9(f)
if(r!=null){j.aQ(r)
s=i.h(0,c)}}q=s==null
p=q?null:s.e
if(p==null)p=0
o=q?null:s.f
if(o==null)o=0
n=q?null:s.b
if(n==null)n=a1
q=j.z
if(j.dO(n,p+1,o+h)){q.l(0,c)
j.f8(h)
if(j.at+h>j.b)return}else{q.D(0,c)
j.de(h,c)}s=i.h(0,c)
if(s==null){s=A.jM(c,a1)
i.n(0,c,s)}if(a1>0)s.b=a1
m=new Uint8Array(h)
B.h.P(m,0,h,a,a0)
l=new A.hR(m)
l.b=1;++j.ax
k=new A.c0(c,f,l,g,b,d,e)
s.cN(f,k);++s.e
s.f+=h
j.at+=h
j.bZ(k)
j.ce(s)},
dO(a,b,c){var s,r
if(a>0&&b>=1&&b<a){s=B.b.a3(c*a,b)
r=this.b
return s>(b===1?B.b.O(r*5,4):r)}return!1},
ce(a){var s=this.z,r=a.a
if(this.dO(a.b,a.e,a.f))s.l(0,r)
else s.D(0,r)},
f8(a){var s,r,q,p,o,n=this,m=n.z,l=A.o(m),k=l.i("bo<1>"),j=n.y
l=l.c
for(;;){if(!(n.at+a>n.b&&m.a!==0))break
A:{r=new A.bo(m,m.r,k)
r.c=m.e
for(;;){if(!r.u()){s=null
break}q=r.d
p=j.h(0,q==null?l.a(q):q)
if(p!=null&&p.e>0){s=p
break}}if(s==null){m.j(0)
break}o=s.ej()
if(o==null){m.D(0,s.a)
break A}n.aQ(o)}}},
de(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=h.z,r=A.o(s),q=r.i("bo<1>"),p=h.y,r=r.c;h.at+a>h.b;){o=!1
if(s.a!==0){for(n=new A.bo(s,s.r,q),n.c=s.e,m=null;n.u();){l=n.d
if(l==null)l=r.a(l)
k=p.h(0,l)
if(k==null||k.e===0)continue
if(l!==b){m=k
break}if(m==null)m=k}if(m!=null){j=m.ej()
o=j!=null
if(o)h.aQ(j)
else s.D(0,m.a)}}if(o)continue
i=h.Q
if(i==null)break
h.aQ(i)}},
fn(a){return this.de(a,null)},
aQ(a){var s,r,q,p,o,n,m,l=this
l.c0(a)
s=l.y
r=a.a
q=s.h(0,r)
p=q!=null
if(p){o=a.b
n=q.c
if(n!=null){if(o>=0&&o<n.length)B.a.n(n,o,null)}else q.d.D(0,o);--q.e}o=a.c
if(--o.b===0){m=o.a.length
l.at-=m
if(p){o=q.f
q.f=o>m?o-m:0}}if(p)if(q.e<=0){s.D(0,r)
l.z.D(0,r)}else l.ce(q)},
d6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a.ax
if(c<0&&!a.ch){a.CW=!1
return}try{if(c>=0){s=c
r=a.ay
c=r
g=s
if(typeof c!=="number")return c.ac()
if(typeof g!=="number")return A.v(g)
q=c-g+1
if(J.l(q,1)){p=A.ce(d.db,0,null)
J.ko(p,0,a.Q.h(0,s),B.r)}else{c=q
if(typeof c!=="number")return c.W()
o=c*16
n=d.f6(o)
m=A.ce(n,0,o)
l=0
c=a.Q
for(;;){g=l
f=q
if(typeof g!=="number")return g.an()
if(typeof f!=="number")return A.v(f)
if(!(g<f))break
g=s
f=l
if(typeof g!=="number")return g.am()
if(typeof f!=="number")return A.v(f)
k=g+f
f=l
if(typeof f!=="number")return f.W()
j=f*16
J.ko(m,j,c.h(0,k),B.r)
g=l
if(typeof g!=="number")return g.am()
l=g+1}c=s
if(typeof c!=="number")return c.W()
a.c.hZ(36+c*16,n,0,o)
d.fH(o)}}if(a.ch){c=a.w?2:0
i=c|(a.x?1:0)
c=d.cy
h=A.ce(c,0,null)
g=h
f=A.j(i)
g.$flags&2&&A.c(g,11)
J.km(g,0,f,!0)
f=h
g=a.y
f.$flags&2&&A.c(f,11)
J.km(f,4,g,!0)
a.c.hZ(20,c,0,8)}}catch(e){++d.fr}finally{a.ay=a.ax=-1
a.CW=a.ch=!1}},
shF(a){this.d=A.j(a)},
sh9(a){this.w=A.ax(a)}}
A.f9.prototype={
hj(a){var s=this.b,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.c=0
return this.b=new Uint8Array(r)},
hL(a){var s=this,r=s.b
if(r.length<=524288){s.c=0
return}if(a<=131072){if(++s.c>=16){s.b=new Uint8Array(131072)
s.c=0}}else s.c=0}}
A.aC.prototype={
gL(a){var s=this
return s.a>=s.c||s.b>=s.d},
hu(a){var s=this
return new A.aC(s.a-a,s.b-a,s.c+a,s.d+a)},
bJ(a){var s=this
return new A.aC(Math.max(s.a,a.a),Math.max(s.b,a.b),Math.min(s.c,a.c),Math.min(s.d,a.d))}}
A.be.prototype={
bd(a){var s=$.k!=null
if(s)this.b=A.aO(a*4)
else this.c=new Int32Array(a)},
gt(){var s=this.b
if(s!=null)s=A.d_(t.a.a(A.p($.k.memory).buffer),s,this.a)
else{s=this.c
s.toString}return s},
al(a,b){var s,r,q,p,o=this,n=o.b
if(n!=null){s=A.aO(a*4)
r=A.d_(t.a.a(A.p($.k.memory).buffer),s,a)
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
a0(){var s=this.b
if(s!=null){$.k.free(s)
this.b=null}}}
A.b0.prototype={
gt(){var s=this.c
if(s!=null)s=A.jx(t.a.a(A.p($.k.memory).buffer),s,this.b)
else{s=this.d
s.toString}return s},
ev(a,b,c){var s,r,q,p,o=b+c
A.bg(b,o,this.b)
s=this.c
if(s!=null)return new A.b0(!1,c,s+b*4,null)
r=this.d
q=r.BYTES_PER_ELEMENT
p=(A.bg(b,o,B.b.a3(r.byteLength,q))-b)*q
if(B.b.Z(p,4)!==0)A.C(A.aG("The number of bytes to view must be a multiple of 4",null))
return new A.b0(!1,c,null,J.mh(B.k.gck(r),r.byteOffset+b*q,B.b.O(p,4)))},
al(a,b){var s,r,q,p,o,n=this
if(!n.a)throw A.f(A.aW("Cannot resize a borrowed pixel buffer"))
s=n.c
if(s!=null){r=A.aO(a*4)
q=A.jx(t.a.a(A.p($.k.memory).buffer),r,a)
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
a0(){var s,r,q=this
if(q.a&&q.c!=null){s=$.k
s.toString
r=q.c
r.toString
s.free(r)
q.c=null}}}
A.fd.prototype={
dM(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this;++k.f
$.cG=$.cG+(e*8+f*8)
m=k.c
if(e>m){if(m>0){$.k.free(k.r)
$.k.free(k.w)
k.c=k.w=k.r=0}s=e*2
m=s
if(typeof m!=="number")return m.W()
r=A.aO(m*4)
q=null
try{m=s
if(typeof m!=="number")return m.W()
q=A.aO(m*4)}catch(l){$.k.free(r)
throw l}k.r=r
k.w=q
k.c=s}m=k.d
if(f>m){if(m>0){$.k.free(k.x)
$.k.free(k.y)
k.d=k.y=k.x=0}p=f*2
m=p
if(typeof m!=="number")return m.W()
o=A.aO(m*4)
n=null
try{m=p
if(typeof m!=="number")return m.W()
n=A.aO(m*4)}catch(l){$.k.free(o)
throw l}k.x=o
k.y=n
k.d=p}m=t.a
B.d.A(A.jv(m.a(A.p($.k.memory).buffer),k.r,k.c),0,e,a)
B.d.A(A.jv(m.a(A.p($.k.memory).buffer),k.w,k.c),0,e,b)
B.e.A(A.d_(m.a(A.p($.k.memory).buffer),k.x,k.d),0,f,c)
B.e.A(A.d_(m.a(A.p($.k.memory).buffer),k.y,k.d),0,f,d)},
hH(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dM(a,b,c,d,e,f)
r=new A.fg(p,f,h,i,j,k,g,l)
q=r.$0()
while(q===-1){l.al(l.a*2,0)
q=r.$0()}return q},
hI(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2){var s,r,q,p=this,o=!0
if(e>=2)if(f>0)if(e<=a.length)if(e<=b.length)if(f<=c.length)if(f<=d.length)if(h>=0)if(i>=0)if(h<j)if(i<k)if(j<=65535)if(k<=65535)o=l!=null&&l.b==null||m.c==null||a1<=0||a2===0
if(o)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dM(a,b,c,d,e,f)
r=new A.ff(p,f,h,i,j,k,g,l,m,n,a0,a1,a2)
q=r.$0()
for(;;){if(!(l!=null&&q===-1))break
l.al(l.a*2,0)
q=r.$0()}return q},
h6(a,b,c,d,e,f,g,h,i,j,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k=this
if(b<=0||b>128||b>(a.length/6|0)||a1<0||a2<0||a1>=a3||a2>=a4||a3>65535||a4>65535||a5.c==null||a8<=0||a9===0)return-2
s=(a3-a1)*(a4-a2)
if(s>262144)return-2
if(s>k.e)k.e=s
r=b*6
q=k.Q
if(r>q){q=k.z
if(q!==0)$.k.free(q)
p=r<96?96:r*2
k.z=A.aO(p*4)
k.Q=p
q=p}B.d.A(A.jv(t.a.a(A.p($.k.memory).buffer),k.z,q),0,r,a)
$.cG=$.cG+r*4
$.a1=$.a1+1
q=$.k
q.toString
o=k.z
n=c?1:0
m=a0?1:0
l=a5.c
l.toString
return A.bJ(q,"fl_bezier_fill_solid",[k.a,o,b,n,d,e,f,g,h,i,j,m,a1,a2,a3,a4,l,a5.b,a6,a7,a8,a9],t.S)},
hM(){if($.fe!==this){this.a0()
return}var s=$.cX-1
$.cX=s
if(s>0)return
$.cX=0
$.fe=null
this.a0()},
a0(){var s=this,r=s.a
if(r!==0)$.k.fl_dense_free(r)
$.k.free(s.b)
if(s.c>0){$.k.free(s.r)
$.k.free(s.w)
s.w=s.r=s.c=0}if(s.d>0){$.k.free(s.x)
$.k.free(s.y)
s.y=s.x=s.d=0}r=s.z
if(r>0){$.k.free(r)
s.Q=s.z=0}}}
A.fg.prototype={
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
return A.bJ(s,"fl_dense_raster",[r.a,q,p,o,n,j.b,j.c,j.d,j.e,j.f,m,k,B.b.O(l.a,2),r.b],t.S)},
$S:3}
A.ff.prototype={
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
return A.bJ(s,"fl_dense_raster_solid",[r.a,q,p,o,n,h.b,h.c,h.d,h.e,h.f,m,j,l,r.b,i,k.b,h.y,h.z,h.Q,h.as],t.S)},
$S:3}
A.ij.prototype={
$8(a,b,c,d,e,f,g,h){this.a.U(g,h,a,b,c,d,e,f,this.b)},
$S:66}
A.hW.prototype={
hm(a,b,c,d,e,f,g){var s,r=!0
if(g.gL(0)){s=a.f
if(s!==0)if(s<=1024){r=a.r
r=r===0||r>128}}if(r)return!1
r=this.f
if(r==null)r=this.f=new A.bu(new Float64Array(256))
r.aE(a.f*4)
g.e3(a.r*2)
for(;;)return!1}}
A.fl.prototype={
f5(a){var s,r,q=this,p=q.a,o=p.length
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
B.a.j(o.as)}else for(r=o.as,q=r.length,p=0;p<r.length;r.length===q||(0,A.O)(r),++p)B.a.j(r[p])
if(!s||o.k4.length>2048)B.a.j(o.k4)
else for(s=o.k4,r=s.length,p=0;p<s.length;s.length===r||(0,A.O)(s),++p)B.a.j(s[p])}}
A.iv.prototype={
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
e=l+B.b.Z(g,k)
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
$S:73}
A.iw.prototype={
$2(a,b){var s,r,q,p,o,n
A.j(a)
A.j(b)
s=this.a
r=s.a
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
if(!(b>=0&&b<q))return A.a(r,b)
o=B.c.a5(p,r[b])
if(o!==0)return o
s=s.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
n=B.c.a5(q,s[b])
return n!==0?n:B.b.a5(a,b)},
$S:2}
A.iC.prototype={
$3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.c.M(a*399999.99999999994),b=B.c.M(a0*399999.99999999994)
for(s=d.b,r=d.c,q=d.a,p=-1;p<=1;++p){o=c+p
for(n=-1;n<=1;++n){m=q.h(0,A.jR(o,b+n))
if(m==null)continue
for(l=m.length,k=s.length,j=r.length,i=0;i<l;++i){h=m[i]
if(!(h>=0&&h<k))return A.a(s,h)
g=s[h]-a
if(!(h<j))return A.a(r,h)
f=r[h]-a0
if(g*g+f*f<=6250000000000001e-27){s=d.d
if(!(h<s.length))return A.a(s,h)
if(a1<s[h])B.a.n(s,h,a1)
return h}}}}h=s.length
B.a.l(s,a)
B.a.l(r,a0)
B.a.l(d.d,a1)
e=A.jR(c,b)
s=q.h(0,e)
if(s==null){s=A.h([],t.X)
q.n(0,e,s)}B.a.l(s,h)
return h},
$S:87}
A.ix.prototype={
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
return B.c.a5(p,s[r])},
$S:2}
A.iy.prototype={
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
return B.c.a5(p+l,r+s[n])},
$S:2}
A.iz.prototype={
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
return B.c.a5(k,Math.min(r,s[n]))},
$S:2}
A.iA.prototype={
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
return B.c.a5(p+l,r+s[n])},
$S:2}
A.iu.prototype={
$2(a,b){var s=this,r=s.a,q=r.length
B.a.l(r,a)
B.a.l(s.b,b)
B.a.l(s.c,!1)
r=s.d
if(!(a>=0&&a<r.length))return A.a(r,a)
B.a.l(r[a],q)},
$S:7}
A.iB.prototype={
$2(a,b){var s,r,q,p,o
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.c.a5(q,s[b])
if(p!==0)return p
s=this.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
o=B.c.a5(q,s[b])
if(o!==0)return o
s=this.c
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
return B.c.a5(q,s[b])},
$S:2}
A.cn.prototype={}
A.fo.prototype={
d2(a){if(this.ay!=null)B.a.l(this.at,a)
else a.a.a0()},
d3(){var s,r,q,p=this.at
if(p.length===0)return
for(s=0;s<p.length;++s){r=p[s].a
q=r.b
if(q!=null){$.k.free(q)
r.b=null}}B.a.j(p)},
gc2(){var s=this
if(!s.z&&s.b){s.z=!0
s.y=A.mZ()}return s.y},
aO(a,b,c,d,e,f,g){var s,r,q,p,o=this,n=o.gc2()
if(n!=null){s=a.f
if(s>4096||a.r>256)o.Q=!0
r=n.f
q=n.hH(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a)
o.f=o.f+(n.f-r)
if(q>=0){p=A.d_(t.a.a(A.p($.k.memory).buffer),n.b,4)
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
return}}s=o.ch;(s==null?o.ch=A.kx(256):s).hJ(a,b,c,d,e,f,g)},
fF(a,b,c,d,e,f,g,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.gc2()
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
k=h.hI(q,p,o,n,s,m,b,d,e,f,g,l?null:c.a,a0,a1,a2,a3,a4)
i.f=i.f+(h.f-r)
if(k<0)return!1
if(!l){j=A.d_(t.a.a(A.p($.k.memory).buffer),h.b,4)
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
eU(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1){var s=this.gc2()
if(s==null||a1===0)return!1
if(s.h6(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1)<0)return!1;++this.r;++this.w
return!0},
du(a,b,c,d,e,f,g,h,i,j,k){var s=this,r=s.as,q=r.D(0,a)
if(q==null)return null
if(q.b===b&&q.c===c&&q.d===d&&q.e===e&&q.f===f&&q.r===g&&q.w===h&&q.x===i&&q.y===j&&q.z===k){r.n(0,a,q)
return q.Q}s.ax=s.ax-q.as
s.d2(q.Q)
return null},
c8(a,b,c,d,e,f,g,h,i,a0,a1,a2){var s,r,q,p,o,n,m,l,k=this,j=96+a2.b*8
if(j>131072)return
s=k.as
r=s.$ti.i("a3<1>")
q=k.at
for(;;){if(!(k.ax+j>1048576||s.a>=256))break
p=new A.a3(s,r).gG(0)
if(!p.u())A.C(A.aT())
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
n=new A.be(q)
n.bd(q)
q=new A.av(n)
l=a2.b*2
if(n.gt().length<l)n.al(l,0)
B.e.A(n.gt(),0,l,a2.a.gt())
q.b=a2.b
q.c=a2.c
q.d=a2.d
q.e=a2.e
q.f=a2.f
s.n(0,a,new A.bW(r,b,c,d,e,f,g,h,i,a0,a1,q,j))
k.ax+=j},
dD(a,b){var s,r,q,p=this.bz,o=p.D(0,a)
if(o!=null){p.n(0,a,o)
return o.b}if(p.a>=512)p.D(0,new A.a3(p,p.$ti.i("a3<1>")).ga2(0))
s=this.fx
s.j(0)
A.ii(a,b,0.01,s)
r=s.dZ()
q=this.ay
q.toString
p.n(0,a,new A.af(q,r,t.e))
return r},
fV(a,b,c,d){var s,r,q,p,o=this.bz,n=o.D(0,a)
if(n!=null){o.n(0,a,n)
return n.b}s=A.cl(32,512)
A.lf(a,b,0.01,s,this,c,d)
r=s.dZ()
for(q=o.$ti.i("a3<1>");o.a>=512;){p=new A.a3(o,q).gG(0)
if(!p.u())A.C(A.aT())
o.D(0,p.gC())}q=this.ay
q.toString
o.n(0,a,new A.af(q,r,t.e))
return r},
ff(a){var s=this.bA,r=s.D(0,a)
if(r==null)return null
s.n(0,a,r)
return r.b},
gaR(){var s=this.CW
if(s==null){s=new A.be(2048)
s.bd(2048)
s=this.CW=new A.av(s)}return s},
gbT(){var s=this.cx
if(s==null){s=new A.be(2048)
s.bd(2048)
s=this.cx=new A.av(s)}return s},
gbn(){var s=this.cy
if(s==null){s=new A.be(2048)
s.bd(2048)
s=this.cy=new A.av(s)}return s},
gdE(){var s,r,q=this.ry
if(q==null){q=new Float64Array(256)
s=new Float64Array(256)
r=new Float64Array(256)
q=this.ry=new A.hW(this.rx,new A.bu(q),new A.bu(s),new A.bu(r),new A.bu(new Float64Array(256)))}return q},
fe(a,b,c,d){var s=this,r=s.p3,q=!1
if(a<r.length)if(r[a]===b){r=s.p4
if(!(a<r.length))return A.a(r,a)
if(r[a]===c){r=s.R8
if(!(a<r.length))return A.a(r,a)
r=r[a]===d}else r=q}else r=q
else r=q
if(r){r=s.p2
if(!(a<r.length))return A.a(r,a)
return r[a]}return null},
fD(a,b,c,d){var s,r,q
for(s=this.p3,r=this.p4,q=this.R8;s.length<=a;){B.a.l(s,null)
B.a.l(r,0/0)
B.a.l(q,0/0)}B.a.n(s,a,b)
B.a.n(r,a,c)
B.a.n(q,a,d)},
eM(a,b){var s,r,q,p
for(s=this.p2;s.length<=a;){r=Math.max(16,b)
B.a.l(s,new Float64Array(r))}q=s[a]
p=q.length
if(p<b){while(p<b)p*=2
q=new Float64Array(p)
B.a.n(s,a,q)}return q},
eO(a){var s,r,q,p,o
for(s=this.fy;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eN(a){var s,r,q,p,o
for(s=this.go;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
ap(a){var s,r,q
for(s=this.to;s.length<=a;){r=new A.be(2048)
q=$.k!=null
if(q)r.b=A.aO(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.av(r))}s=s[a]
s.j(0)
return s},
eK(a){var s,r,q,p,o
for(s=this.id;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eJ(a){var s,r,q,p,o
for(s=this.k1;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eL(a){var s,r,q,p,o
for(s=this.k2;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eI(a){var s,r,q,p,o
for(s=this.k4;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
da(a){var s
for(s=this.ok;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
eG(a){var s,r,q,p,o
for(s=this.x1;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eF(a){var s,r,q,p,o
for(s=this.x2;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a9(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eH(a){var s,r,q
for(s=this.xr;s.length<=a;){r=new A.be(2048)
q=$.k!=null
if(q)r.b=A.aO(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.av(r))}return s[a]},
eE(a){var s,r,q
for(s=this.y1;s.length<=a;){r=new A.be(2048)
q=$.k!=null
if(q)r.b=A.aO(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.av(r))}return s[a]},
fI(){var s,r,q,p,o
for(s=this.cs,r=new A.as(s,s.r,s.e,s.$ti.i("as<2>"));r.u();){q=r.d.b
if(q.a&&q.c!=null){p=$.k
p.toString
o=q.c
o.toString
p.free(o)
q.c=null}}s.j(0)},
fB(a){var s,r,q,p,o=this.e6++
for(s=this.hn;r=s.length,r<=o;){r=new Float64Array(0)
B.a.l(s,new A.dr(r,new Int32Array(0)))}if(!(o>=0))return A.a(s,o)
q=s[o]
q.c=++this.ho
if(q.b.length<a){p=Math.max(16,a)
q.a=new Float64Array(p*6)
q.b=new Int32Array(p)}return q},
cE(a){var s=this,r=a.a,q=s.p3
B.a.aj(q,0,q.length,null)
s.as.b6(0,new A.fp(s,r))
s.bz.b6(0,new A.fq(r))
s.bA.b6(0,new A.fr(r))
s.cs.b6(0,new A.fs(r))},
eh(){var s,r,q,p=this,o=p.p3
B.a.aj(o,0,o.length,null)
p.d3()
for(o=p.as,s=new A.as(o,o.r,o.e,o.$ti.i("as<2>"));s.u();){r=s.d.Q.a
q=r.b
if(q!=null){$.k.free(q)
r.b=null}}o.j(0)
p.ax=0
p.bz.j(0)
p.bA.j(0)
p.fI()},
a0(){var s,r,q,p,o,n,m=this
m.eh()
s=m.aV
if(s!=null)s.a0()
m.aV=null
s=m.y
if(s!=null)s.hM()
m.y=null
s=m.CW
if(s!=null)s.a.a0()
s=m.cx
if(s!=null)s.a.a0()
s=m.cy
if(s!=null)s.a.a0()
m.CW=m.cx=m.cy=null
for(s=m.xr,r=s.length,q=0;q<s.length;s.length===r||(0,A.O)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}for(r=m.y1,p=r.length,q=0;q<r.length;r.length===p||(0,A.O)(r),++q){o=r[q].a
n=o.b
if(n!=null){$.k.free(n)
o.b=null}}B.a.j(s)
B.a.j(r)
B.a.j(m.x1)
B.a.j(m.x2)
for(s=m.to,r=s.length,q=0;q<s.length;s.length===r||(0,A.O)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}B.a.j(s)
m.dr()
m.ch=null},
el(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.b2=0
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
if(r!=null)r.a0()
i.aV=null
i.dr()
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
B.a.j(i.e5)
i.ry=null}else{for(r=i.y2,q=t.a,p=0;o=r.length,p<o;++p){n=r[p]
if(n!=null)if(p<5){o=n.c
if(o!=null){m=q.a(A.p($.k.memory).buffer)
l=n.b
o=new Uint32Array(m,o,l)}else{o=n.d
o.toString}o=o.length>262144}else o=!0
else o=!1
if(o){if(n.a&&n.c!=null){o=$.k
o.toString
m=n.c
m.toString
o.free(m)
n.c=null}B.a.n(r,p,null)}}if(o>5)B.a.sp(r,5)
r=i.fy
q=r.length
B.a.aJ(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].af()
r=i.go
q=r.length
B.a.aJ(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].af()
r=i.id
q=r.length
B.a.aJ(r,Math.min(2,q),q)
q=i.k1
r=q.length
B.a.aJ(q,Math.min(2,r),r)
r=i.k2
q=r.length
B.a.aJ(r,Math.min(2,q),q)
q=i.k3
if(q!=null)q.N(!1)
r=i.k4
q=r.length
B.a.aJ(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].af()
r=i.p2
q=r.length
B.a.aJ(r,Math.min(2,q),q)
q=i.p3
B.a.aj(q,0,q.length,null)
for(p=0;p<r.length;++p)if(r[p].length>4096)B.a.n(r,p,new Float64Array(64))
r=i.ry
if(r!=null){r.b.af()
r.c.af()
r.d.af()
r.e.af()
r=r.f
if(r!=null)r.af()}}i.db.N(a)
i.dx.N(a)
i.dy.N(a)
i.fr.N(a)
i.fx.N(a)
for(r=i.id,p=0;p<r.length;++p)r[p].N(a)
for(r=i.k1,p=0;p<r.length;++p)r[p].N(a)
for(r=i.k2,p=0;p<r.length;++p)r[p].N(a)
if(a){for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k){o=r[k].a
m=o.b
if(m!=null){$.k.free(m)
o.b=null}}B.a.j(r)}else for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].af()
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
B.e.aj(o,0,q,-1)
r.b=o}if(r.c.length>32768){r.c=new Int32Array(8192)
r.d=new Int32Array(8192)
r.e=new Int32Array(8192)
r.f=new Int32Array(8192)}if(r.w.length>131072){r.w=new Int32Array(0)
r.x=null
r.Q=0
r.as=!1}}}i.RG.N(a)},
hX(){return this.el(!1)},
dr(){var s,r,q,p,o,n
for(s=this.y2,r=s.length,q=0;q<s.length;s.length===r||(0,A.O)(s),++q){p=s[q]
if(p!=null)if(p.a&&p.c!=null){o=$.k
o.toString
n=p.c
n.toString
o.free(n)
p.c=null}}B.a.j(s)},
au(a,b){var s,r,q
if(b>this.b2)this.b2=b
s=this.y2
if(s.length<=a)B.a.sp(s,a+1)
if(!(a<s.length))return A.a(s,a)
r=s[a]
if(r==null){q=A.fh(b)
B.a.n(s,a,q)
return q}if(r.gt().length<b)r.al(b,0)
return r},
dB(a){var s
for(s=this.e5;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
sfK(a){this.ay=t.g_.a(a)},
scU(a){this.aF=t.cw.a(a)}}
A.fp.prototype={
$2(a,b){var s
A.b4(a)
t.az.a(b)
if(b.a!==this.b)return!1
s=this.a
s.ax=s.ax-b.as
s.d2(b.Q)
return!0},
$S:22}
A.fq.prototype={
$2(a,b){A.b4(a)
return t.e.a(b).a===this.a},
$S:23}
A.fr.prototype={
$2(a,b){A.b4(a)
return t.b_.a(b).a===this.a},
$S:24}
A.fs.prototype={
$2(a,b){t.cK.a(a)
t.dL.a(b)
if(b.a!==this.a)return!1
b.b.a0()
return!0},
$S:25}
A.dr.prototype={}
A.af.prototype={}
A.bW.prototype={}
A.ie.prototype={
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
if(typeof p!=="number")return A.v(p)
p=q.$1((a>>>16&255)*(255-p))
if(typeof p!=="number")return p.aL()
m=q.$1(f.x*h)
if(typeof m!=="number")return A.v(m)
m=q.$1((a>>>8&255)*(255-m))
if(typeof m!=="number")return m.aL()
g=q.$1(f.y*h)
if(typeof g!=="number")return A.v(g)
g=q.$1((a&255)*(255-g))
if(typeof g!=="number")return A.v(g)
return(a&4278190080|p<<16|m<<8|g)>>>0},
$S:26}
A.ir.prototype={
$2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0.j(0)
s=a.b
s.j(0)
r=a.c
A.ii(a1.a,r,a.d,a0)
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
k.aO(s,!1,a2,j,i,h,g)
f=a1.e
if(f==null)e=null
else{r=f.m(r)
if(0>=r.length)return A.a(r,0)
r=r[0]
e=r}if(e==null)e=0
if(e!==0)r=a2.b===0&&e<0
else r=!0
if(r)return
d=k.fr
d.j(0)
A.oa(a0,e,a.ay,d,k.gdE())
s.j(0)
s.aa(d,q,p,o,n,m,l)
c=k.ap(3)
b=k.ap(4)
k.aO(s,!1,c,j,i,h,g)
a2.aM(b)
A.d9(b,c,a2,e>0?2:3)},
$S:27}
A.iq.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=A.dR(a),j=l.d,i=l.b,h=l.c,g=l.a.a
if(k)A.eR(a,i,g,h,!1,b,j,l.e+1)
else{k=g.a
s=k[0]
r=k[1]
q=k[2]
p=k[3]
o=k[4]
n=k[5]
m=j.dy
m.j(0)
A.bq(a,i,s,r,q,p,o,n,0.0625,m,j,0,0)
h=h.a
j.aO(m,!1,b,h[0],h[1],h[2],h[3])}},
$S:28}
A.d.prototype={
dP(a){var s,r,q=this.a
if(q==null){a.a+="$"
return}q.dP(a)
s=this.b
if(A.n(s))a.a+="["+A.A(s)+"]"
else{r="."+A.A(s)
a.a+=r}},
v(a){var s,r=new A.co("")
this.dP(r)
s=r.a
return s.charCodeAt(0)==0?s:s}}
A.bB.prototype={
gdV(){var s,r,q=this,p=q.r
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
q=p.hy(s,r)
p.Q!==$&&A.P()
p.Q=q
o=q}return o},
geb(){var s,r=this,q=r.as
if(q===$){s=B.a.ai(r.w,new A.h6())
r.as!==$&&A.P()
r.as=s
q=s}return q},
dW(a,b){var s,r,q=this
if(q.gB())return 0
if(a<=0||b<=1||b>8192)return a
s=q.ay
if(s==null||q.ax!==b){q.ax=b
s=q.ay=q.eV(b)}r=s.length
if(a<r){if(!(a>=0))return A.a(s,a)
r=s[a]}else r=a
return r},
eV(a){var s,r,q,p,o=new Uint8Array(a)
if(0>=a)return A.a(o,0)
o[0]=1
s=this.d
s===$&&A.ac()
A.lj(this,o,s,a,0,1,0,a)
r=new Uint16Array(a)
for(q=0,p=0;p<a;++p){if(o[p]!==0)q=p
if(!(p<a))return A.a(r,p)
r[p]=q}return r},
b4(a,b,c,d){return B.a.ab(this.w,new A.h7(a,b,d,c))},
hy(a,b){return this.b4(a,b,!1,!0)},
a8(a,b){var s=this,r="Composition exceeds command budget (200000)",q=s.x+=a,p=s.at
if(p!=null){B.a.n(p,0,p[0]+a)
if(p[0]>2e5)s.k(b,r)}else if(q>2e5)s.k(b,r)},
k(a,b){return A.C(new A.fG(b+" at "+a.v(0),null,null))},
ar(a,b,c){if(!t.P.b(b))this.k(c,"Expected object")
return b},
cD(a,b,c){var s
if(typeof a!="number"||!isFinite(a)){A:{if(A.n(c)){s=new A.d(b,c)
break A}if(typeof c=="string"){s=new A.d(b,c)
break A}s=b
break A}this.k(s,"Expected finite number")}return a},
V(a,b){return this.cD(a,b,null)},
bH(a,b,c){var s,r=this.cD(a,b,c)
if(Math.abs(r)>34028234663852886e22){A:{if(A.n(c)){s=new A.d(b,c)
break A}s=b
break A}this.k(s,"Number exceeds float32 range")}return r},
bG(a,b){return this.bH(a,b,null)},
R(a,b,c){var s,r
t.P.a(a)
t.G.a(c)
for(s=a.gad(),s=s.gG(s);s.u();){r=s.gC()
if(!c.bx(0,r))this.k(new A.d(b,r),"Unsupported field")}},
en(a,b,c){t.P.a(a)
if(a.h(0,b)!=null&&!J.l(a.h(0,b),0)&&!J.l(a.h(0,b),!1))this.k(new A.d(c,b),"Unsupported nonzero "+b)},
e_(g6,g7,g8,g9,h0,h1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2=this,f3=null,f4="ip",f5="op",f6="fr",f7="Expected object",f8="layers",f9="hasMask",g0="tp",g1="td",g2="masksProperties",g3="shapes",g4="refId",g5=t.P
g5.a(g6)
t.cq.a(g7)
t.G.a(h0)
t.g7.a(h1)
t.eg.a(g8)
if(g9==null){s=$.kj()
A.mE(g6)
s=s.a.get(g6)}else s=g9
r=s!==!1
f2.at=g8==null?A.h([1],t.X):g8
f2.R(g6,B.i,B.aG)
f2.en(g6,"ddd",B.i)
for(s=["fonts","chars","slots","props"],q=s.length,p=t.j,o=0;o<q;++o){n=s[o]
m=g6.h(0,n)
l=!1
if(m!=null)if(!(p.b(m)&&J.eZ(m)))l=!(m instanceof A.z&&m.gL(m))
if(l)f2.k(new A.d(B.i,n),"Unsupported "+n)}f2.b=f2.V(g6.h(0,"w"),new A.d(B.i,"w"))
f2.c=f2.V(g6.h(0,"h"),new A.d(B.i,"h"))
f2.d=f2.V(g6.h(0,f4),new A.d(B.i,f4))
f2.e=f2.V(g6.h(0,f5),new A.d(B.i,f5))
s=f2.f=f2.V(g6.h(0,f6),new A.d(B.i,f6))
k=f2.e-f2.d
if(f2.b<=0||f2.c<=0||s<0.001||s>1e4||k<=0||k>36e3)f2.k(B.i,"Invalid bounds/timing")
s=g7==null
j=s?A.a_(t.N,g5):g7
if(s)for(s=["assets","comps"],q=s.length,o=0;o<q;++o){i=s[o]
h=g6.h(0,i)
if(h==null)h=[]
if(!p.b(h))f2.k(new A.d(B.i,i),"Expected asset definitions")
for(l=J.bN(h);l.u();){g=l.gC()
if(!g5.b(g))f2.k(new A.d(B.i,i),f7)
f=g.h(0,"id")
if(typeof f!="string")f2.k(new A.d(B.i,i),"Expected asset id")
j.n(0,f,g)}}e=g6.h(0,f8)
if(!p.b(e))f2.k(B.m,"Expected layers")
d=h1==null?A.a_(t.gi,t.I):h1
c=new A.hT(f2,e,new A.ah(t.gt),new A.bD(t.ai))
s=t.S
q=t.C
b=A.a_(s,q)
a=A.a_(q,s)
s=A.h([],t.f)
a0=new A.hb(f2,s)
a1=A.a_(q,t.eG)
for(q=J.T(e),l=f2.w,a2=t.n,a3=t.r,a4=t.V,a5=t.c2,a6=f2.a,a7=t.N,a8=t.z,a9=0;a9<q.gp(e);++a9){b0=new A.d(B.m,a9)
f2.a8(1,b0)
b1=q.h(e,a9)
if(!g5.b(b1))f2.k(b0,f7)
f2.R(b1,b0,B.aF)
b2=b1.h(0,"bm")
if(b2==null)b3=0
else b3=A.n(b2)?b2:f3
if(b3==null||b3<0||b3>16)f2.k(new A.d(b0,"bm"),"Blend mode "+A.A(b1.h(0,"bm")))
for(b2=["ddd","ao"],b4=b2.length,o=0;o<b4;++o)f2.en(b1,b2[o],b0)
if(b1.h(0,f9)!=null&&!A.aP(b1.h(0,f9))&&!J.l(b1.h(0,f9),0)&&!J.l(b1.h(0,f9),1))f2.k(new A.d(b0,f9),"Expected boolean hasMask")
b2=b1.h(0,"tt")
if(b2==null)b5=0
else b5=A.n(b2)?b2:f3
if(b5==null||b5<0||b5>4)f2.k(new A.d(b0,"tt"),"Matte type")
if(b1.h(0,g0)!=null&&!J.l(b1.h(0,g0),0)){b2=!0
if(b5!==0)if(a9!==0){b2=b1.h(0,g0)
b4=a9-1
b6=J.V(q.h(e,b4),"ind")
b2=!J.l(b2,b6==null?b4:b6)}if(b2)f2.k(new A.d(b0,g0),"Unsupported nonzero tp")}if(b1.h(0,g1)!=null&&!J.l(b1.h(0,g1),0)&&!J.l(b1.h(0,g1),1))f2.k(new A.d(b0,g1),"Matte source flag")
b7=f2.eW(b1.h(0,g2),new A.d(b0,g2))
if(r){g5.a(b1)
a0.h3(b1,p.a(p.b(b1.h(0,g3))?b1.h(0,g3):B.y),b0,s)}b2=b1.h(0,"sr")
if(b2==null)b2=1
b8=f2.V(b2,new A.d(b0,"sr"))
if(b8===0)f2.k(new A.d(b0,"sr"),"Invalid zero time stretch")
b9=b1.h(0,"ty")
b2=J.aF(b9)
if(!b2.H(b9,4)&&!b2.H(b9,3)&&!b2.H(b9,0)&&!b2.H(b9,1))f2.k(new A.d(b0,"ty"),"Layer type "+A.A(b9))
c0=f2.f4(b1.h(0,"ef"),new A.d(b0,"ef"),e)
c1=c0.a
c2=c0.b
c3=f2.fj(b1.h(0,"sy"),new A.d(b0,"sy"))
if(c3!=null&&c1!=null)f2.k(new A.d(b0,"ef"),"Fill with Inner Shadow")
b4=c2==null
b6=!b4
if(b6)c4=!b2.H(b9,4)||b5!==0||b3!==0
else c4=!1
if(c4)f2.k(c2.b,"Set Matte requires a normal shape layer without a track matte")
c5=f2.dJ(b1.h(0,"ks"),new A.d(b0,"ks"))
if(b2.H(b9,4))c6=f2.fh(b1.h(0,g3),new A.d(b0,g3),c)
else if(b2.H(b9,1)){c4=b1.h(0,"sw")
if(c4==null)c4=0
c7=f2.V(c4,new A.d(b0,"sw"))
c4=b1.h(0,"sh")
if(c4==null)c4=0
c8=f2.V(c4,new A.d(b0,"sh"))
c9=b1.h(0,"sc")
if(typeof c9!="string"||!B.n.ex(c9,"#"))f2.k(new A.d(b0,"sc"),"Invalid solid color")
d0=A.pa(B.n.ez(c9,1),16)
c4=B.b.I(d0,16)
d1=B.b.I(d0,8)
d2=new Float32Array(A.b6(A.h([c7*0.5,c8*0.5],a2)))
d3=$.cb()
d4=new A.aK(!1,!1,new A.R(d2,f3,!1,d3,!1),new A.R(new Float32Array(A.b6(A.h([c7,c8],a2))),f3,!1,d3,!1),new A.R(new Float32Array(A.b6(A.h([0],a2))),f3,!1,d3,!1))
d5=new A.R(new Float32Array(A.b6(A.h([(c4&255)/255,(d1&255)/255,(d0&255)/255],a2))),f3,!1,d3,!1)
d5.f=!0
d6=$.eU()
d7=$.eW()
d3=A.h([d4],a3)
d1=A.h([d4],a3)
d3=A.h([new A.aD(d3,d5,d6,d7,!1,!1,1,1,4,f3,f3)],a4)
c4=$.eX()
c6=A.jK(d1,d3,new A.c3(c4,c4,$.eV(),$.cc(),d6,f3,f3,f3,f3))}else c6=f3
if(b2.H(b9,0)){f=b1.h(0,g4)
d8=j.h(0,f)
if(typeof f!="string"||d8==null||!p.b(d8.h(0,f8)))f2.k(new A.d(b0,g4),"Missing precomposition")
if(h0.bx(0,f))f2.k(new A.d(b0,g4),"Cyclic precomposition")
b2=b1.h(0,"w")
if(b2==null)b2=f2.b
d9=f2.V(b2,new A.d(b0,"w"))
b2=b1.h(0,"h")
if(b2==null)b2=f2.c
e0=f2.V(b2,new A.d(b0,"h"))
e1=d8.h(0,f4)!=null?f2.V(d8.h(0,f4),new A.d(b0,g4)):0
e2=d8.h(0,f5)!=null?f2.V(d8.h(0,f5),new A.d(b0,g4)):e1+(f2.e-f2.d)
e3=e2>e1?e2:e1+(f2.e-f2.d)
e4=d8.h(0,f6)!=null?f2.V(d8.h(0,f6),new A.d(b0,g4)):f2.f
if(e4<0.001||e4>1e4)f2.k(new A.d(b0,g4),"Invalid precomp frame rate")
e5=new A.dE([f,d9,e0,e1,e3])
e6=d.h(0,e5)
if(e6==null){e6=A.jI(a6)
b2=A.mR(["w",d9,"h",e0,"ip",e1,"op",e3,"fr",f2.f,"layers",d8.h(0,f8)],a7,a8)
c4=A.mS(a7)
c4.ah(0,h0)
c4.l(0,f)
e6.e_(b2,j,f2.at,r,c4,d)
d.n(0,e5,e6)
f2.x=f2.x+e6.x
e7=e6}else{f2.a8(e6.x,new A.d(b0,g4))
e7=new A.eD(new A.ah(a5)).cM(e6)}f2.y=B.x.cL(f2.y,e7.y)}else e7=f3
e8=b1.h(0,"tm")!=null?f2.K(b1.h(0,"tm"),new A.d(b0,"tm"),1,A.h([0],a2)):f3
b2=b1.h(0,f4)
if(b2==null)b2=f2.d
b2=f2.V(b2,new A.d(b0,f4))
c4=b1.h(0,f5)
if(c4==null)c4=f2.e
c4=f2.V(c4,new A.d(b0,f5))
d1=J.l(b1.h(0,"hd"),!0)
d2=b1.h(0,"st")
if(d2==null)d2=0
d2=f2.V(d2,new A.d(b0,"st"))
e9=A.l1(c5,c6,b2,c4,d1,b3,e7,c1,c3,b7,b4?b5:1,d2,b8,e8,b6)
if(b6)a1.n(0,e9,c2)
B.a.l(l,e9)
b2=b1.h(0,"ind")
if(b2==null)f=a9
else f=A.n(b2)?b2:f3
if(f==null||b.aC(f))f2.k(new A.d(b0,"ind"),"Invalid/duplicate layer id")
b.n(0,f,e9)
f0=b1.h(0,"parent")
if(f0!=null){f1=A.n(f0)?f0:f3
if(f1==null)f2.k(new A.d(b0,"parent"),"Invalid parent id")
a.n(0,e9,f1)}}f2.fl(e,b,a1)
f2.fm(b,a)
f2.fA()},
h8(a){var s=null
return this.e_(a,s,s,s,B.aL,s)},
eW(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="pt"
if(a==null)return g
if(!t.j.b(a))h.k(b,"Expected list")
s=J.T(a)
if(s.gL(a))return g
r=A.h([],t.bF)
for(q=t.n,p=t.P,o=0;o<s.gp(a);++o){n=new A.d(b,o)
m=s.h(a,o)
if(!p.b(m))h.k(n,"Expected object")
h.R(m,n,B.aE)
l=J.l(m.h(0,"inv"),!0)
k=A.i8(m.h(0,"mode"))
if(k==null)k="a"
if(!B.aM.bx(0,k))h.k(new A.d(n,"mode"),"Unsupported mask mode "+k)
if(m.h(0,f)==null)h.k(new A.d(n,f),"Missing mask path")
j=h.dk(m.h(0,f),new A.d(n,f))
i=m.h(0,"o")!=null?h.K(m.h(0,"o"),new A.d(n,"o"),1,A.h([100],q)):new A.R(new Float32Array(A.b6(A.h([100],q))),g,!1,$.cb(),!1)
B.a.l(r,new A.ae(j,k,i,l,m.h(0,"x")!=null?h.K(m.h(0,"x"),new A.d(n,"x"),1,A.h([0],q)):g))}return r},
fl(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this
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
i.a8(4,new A.d(new A.d(B.m,r),"tt"))}}for(p=new A.bd(c,A.o(c).i("bd<1,2>")).gG(0);p.u();){n=p.d
m=n.a
l=n.b
k=l.b
o=b.h(0,l.a)
j=!0
if(o!=null)if(o.b!=null)if(!o.e)j=o!==m&&o.y!==0
if(j)i.k(k,"Set Matte requires a visible shape source without its own matte")
m.ay=o
i.a8(4,k)}for(p=J.T(a),r=0;r<s.length;++r){if(J.l(J.V(p.h(a,r),"td"),1)){if(!(r<s.length))return A.a(s,r)
j=!s[r].ch}else j=!1
if(j)i.k(new A.d(new A.d(B.m,r),"td"),"Unpaired matte source")}},
fm(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.x.a(a)
t.gq.a(b)
s=new A.ah(t.fU)
for(r=new A.bd(b,A.o(b).i("bd<1,2>")).gG(0);r.u();){q=r.d
p=q.b
o=a.h(0,p)
if(o==null)h.k(B.m,"Missing parent "+p)
q.a.db=o
o.CW=!0
p=s.h(0,o)
n=(p==null?0:p)+1
s.n(0,o,n)
if(n>=2)h.z=!0}for(r=h.w,p=r.length,m=t.C,l=0;l<r.length;r.length===p||(0,A.O)(r),++l){k=r[l]
j=A.kD(m)
for(i=k;i!=null;i=i.db)if(!j.l(0,i))h.k(B.m,"Cyclic parenting")}},
fA(){var s,r,q
for(s=this.w,r=s.length-1;r>=0;--r){if(!(r<s.length))return A.a(s,r)
q=s[r]
if(q.e){q.ay=q.at=q.as=q.z=q.f=q.b=null
if(!q.CW&&!q.ch)B.a.hN(s,r)}}for(r=0;r<s.length;++r)s[r].cx=r},
ag(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.w,r=s.length-1,q=null;r>=0;--r){if(!(r<s.length))return A.a(s,r)
p=s[r]
if(!p.ch){if(!p.e)o=(p.b!=null||p.f!=null)&&a>=p.c&&a<p.d
else o=!1
o=!o}else o=!0
if(o)continue
o=p.a.e.m(a)
if(0>=o.length)return A.a(o,0)
if(B.c.M(B.b.F(B.c.J(255*A.b5(o[0])/100),0,255)*p.aX(a)/255)===0)continue
n=p.ay
m=p.ag(a)
if(m==null)continue
if(n!=null){o=p.y
l=o===2||o===4
if(!n.e)o=(n.b!=null||n.f!=null)&&a>=n.c&&a<n.d
else o=!1
if(o){o=n.a.e.m(a)
if(0>=o.length)return A.a(o,0)
k=B.c.M(B.b.F(B.c.J(255*A.b5(o[0])/100),0,255)*n.aX(a)/255)>0}else k=!1
if(!k){if(!l)continue}else if(!l){j=n.ag(a)
if(j==null)continue
m=m.bJ(j)
if(m.a>=m.c||m.b>=m.d)continue}}q=A.cF(q,m)}if(q==null)return null
i=q.bJ(this.gdV())
return i.gL(0)?null:i},
dJ(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h="p",g=a==null?A.a_(t.N,t.z):i.ar(0,a,b)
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
j=null}return A.jN(i.aB(g.h(0,"a"),new A.d(b,"a"),2,A.h([0,0],s),!0),i.aB(m,new A.d(b,h),2,A.h([0,0],s),!0),i.h_(g.h(0,"s"),new A.d(b,"s"),2,A.h([100,100],s),100),i.K(g.h(0,"r"),new A.d(b,"r"),1,A.h([0],s)),i.K(g.h(0,"o"),new A.d(b,"o"),1,A.h([100],s)),k,j,o,n)},
f4(b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5="Expected object",a6="ty",a7="mn",a8="en",a9="ef",b0=t.j
b0.a(b3)
if(b1==null)return B.aw
if(!b0.b(b1))a4.k(b2,"Expected effects array")
for(s=J.bK(b3),r=t.n,q=t.P,p=null,o=null,n=0;m=J.T(b1),n<m.gp(b1);++n){l=new A.d(b2,n)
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
e=new A.fU(a4,l,f,g)
d=new A.fV(a4,e,l)
if(k){for(m=[0,1,3,4,5],h=m.length,c=0;c<h;++c)d.$2(m[c],0)
p=new A.eC(e.$2$dimensions(2,3),e.$1(6))}else{for(m=[B.ar,B.as,B.at,B.au,B.av],h=m.length,c=0;c<h;++c){b=m[c]
d.$2(b.a,b.b)}a=e.$1(0)
m=a.m(0)
if(0>=m.length)return A.a(m,0)
a0=m[0]
a1=new A.d(new A.d(new A.d(l,a9),0),"v")
if(a.a==null||a0<=0||a0!==B.c.ei(a0))a4.k(a1,"Expected a static layer index")
o=new A.U(B.c.J(a0),a1)}continue}a2=m.h(0,a9)
if(!b0.b(a2)||J.ap(a2)!==1)a4.k(l,"Invalid layer control")
m=J.kn(a2)
if(!q.b(m))a4.k(new A.d(new A.d(l,a9),0),a5)
a4.R(m,new A.d(new A.d(l,a9),0),B.A)
if(!J.l(m.h(0,a6),10)||!J.l(m.h(0,a7),"ADBE Layer Control-0001"))a4.k(l,"Unsupported effect control")
a=a4.K(m.h(0,"v"),new A.d(new A.d(new A.d(l,a9),0),"v"),1,A.h([0],r))
a3=a.a
if(a3==null)a3=a.b.e
for(m=a3.length,c=0;c<m;++c){a0=a3[c]
if(a0===B.c.ei(a0))h=a0!==0&&!s.ai(b3,new A.fT(a0))
else h=!0
if(h)a4.k(l,"Missing layer control target")}}return new A.U(p,o)},
fj(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a!=null)s=t.j.b(a)&&J.eZ(a)
else s=!0
if(s)return null
if(!t.j.b(a)||J.ap(a)!==1)d.k(b,"Expected one Inner Shadow style")
r=new A.d(b,0)
q=d.ar(0,J.kn(a),r)
if(!J.l(q.h(0,"ty"),2))d.k(new A.d(r,"ty"),"Unsupported layer style")
d.R(q,r,B.aC)
p=new A.h_(d,q,r)
for(s=["s","ch","no"],o=s.length,n=0;n<o;++n){m=s[n]
if(!J.l(p.$2(m,0),0))d.k(new A.d(r,m),"Unsupported Inner Shadow parameter")}if(!J.l(p.$2("bm",1),1))d.k(new A.d(r,"bm"),"Inner Shadow requires Multiply")
l=d.K(q.h(0,"c"),new A.d(r,"c"),3,A.h([0,0,0],t.n))
if(l.a==null)d.k(new A.d(r,"c"),"Animated Inner Shadow")
k=l.m(0)
s=p.$2("o",100)
if(typeof s!=="number")return s.W()
j=B.b.F(B.c.M(s*255/100),0,255)
s=p.$2("a",0)
if(typeof s!=="number")return s.Z()
i=B.c.Z(s,360)*3.141592653589793/180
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
return A.l0(-s*h,o*h,(j<<24|f<<16|e<<8|B.b.F(B.c.M(k[2]*255),0,255))>>>0)},
dk(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=c.b=null
c.c=!1
s=this.h0(a,b,-1,A.h([],t.n),new A.h0(c),new A.h1(c,this,a))
r=A.h([],t.hg)
q=s.b
if(q!=null&&c.c){p=c.a
p.toString
o=q.a.length
n=A.jt(o,!1,!1,t.y)
m=c.b
m.toString
for(l=p.length,k=m,j=0;j<o;++j){m=j*2
i=m<l
h=i?p[m]:0
if(i){++m
if(!(m<l))return A.a(p,m)
g=p[m]}else g=0
B.a.n(n,j,h===0?k:h===1)
k=g===0?n[j]:g===1}for(m=o-1,i=q.d,f=i.length,j=0;j<o;++j){e=j*2
if(e<l){++e
if(!(e<l))return A.a(p,e)
g=p[e]}else g=0
e=n[j]
if(!(j<f))return A.a(i,j)
if((i[j]&1)!==0)d=e
else d=g!==0?g===1:B.a.h(n,Math.min(j+1,m))
B.a.l(r,new A.U(e,d))}}this.a8(s.gb7()/6|0,b)
p=c.b
return new A.am(s,p!==!1,r,!1)},
d9(d8,d9,e0,e1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this,d3=null,d4="d",d5="Path direction",d6="ks",d7="r"
if(e1>64)d2.k(d9,"Shape group nesting exceeds 64")
if(!t.j.b(d8))d2.k(d9,"Expected shape list")
s=t.r
r=A.h([],s)
q=A.h([],t.V)
for(p=t.P,o=t.aT,n=t.eU,m=n.i("m.E"),l=t.n,k=t.t,j=t.S,i=t.D,h=t.fq,g=t.bs,f=t.fP,e=e1+1,d=d3,c=0;b=J.T(d8),c<b.gp(d8);++c){a=new A.d(d9,c)
d2.a8(1,a)
a0=b.h(d8,c)
if(!p.b(a0))d2.k(a,"Expected object")
a1=a0.h(0,"ty")
a2=a0.h(0,"bm")
if(a2==null)a3=0
else a3=A.n(a2)?a2:d3
if(a3==null||a3<0||a3>16)d2.k(new A.d(a,"bm"),"Blend mode "+A.A(a0.h(0,"bm")))
a4=J.l(a0.h(0,"hd"),!0)
switch(a1){case"tr":if(d!=null||c!==b.gp(d8)-1)d2.k(a,"Transform must be last and unique")
d=d2.dJ(a0,a)
break
case"gr":d2.R(a0,a,B.aH)
a5=d2.d9(a0.h(0,"it"),new A.d(a,"it"),e0,e)
if(!a4){B.a.l(r,a5)
B.a.l(q,a5)}break
case"sh":d2.R(a0,a,B.aJ)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
if(a0.h(0,d6)==null)d2.k(new A.d(a,d6),"Missing path data")
a6=e0.cK(a0.h(0,d6),new A.d(a,d6))
if(J.l(a0.h(0,d4),3)&&!a6.w)a6=new A.am(a6.e,a6.f,a6.r,!0)
if(!a4)B.a.l(r,new A.M(a6))
break
case"rc":case"el":d2.R(a0,a,B.aP)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
a7=d2.aB(a0.h(0,"p"),new A.d(a,"p"),2,A.h([0,0],l),!0)
a8=d2.aB(a0.h(0,"s"),new A.d(a,"s"),2,A.h([0,0],l),!0)
a9=d2.K(a0.h(0,d7),new A.d(a,d7),1,A.h([0],l))
d2.a8(8,a)
if(!a4)B.a.l(r,new A.M(new A.aK(J.l(a1,"el"),J.l(a0.h(0,d4),3),a7,a8,a9)))
break
case"sr":d2.R(a0,a,B.aN)
b0=a0.h(0,"sy")
if(b0==null)b0=1
b=J.aF(b0)
if(!b.H(b0,1)&&!b.H(b0,2))d2.k(new A.d(a,"sy"),"PolyStar type "+A.A(b0))
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
b1=d2.K(a0.h(0,"pt"),new A.d(a,"pt"),1,A.h([5],l))
a7=d2.aB(a0.h(0,"p"),new A.d(a,"p"),2,A.h([0,0],l),!0)
b2=d2.K(a0.h(0,d7),new A.d(a,d7),1,A.h([0],l))
b3=d2.K(a0.h(0,"or"),new A.d(a,"or"),1,A.h([0],l))
b4=d2.K(a0.h(0,"os"),new A.d(a,"os"),1,A.h([0],l))
if(b.H(b0,1))b5=a0.h(0,"ir")!=null?d2.K(a0.h(0,"ir"),new A.d(a,"ir"),1,A.h([0],l)):$.cc()
else b5=d3
if(b.H(b0,1))b6=a0.h(0,"is")!=null?d2.K(a0.h(0,"is"),new A.d(a,"is"),1,A.h([0],l)):$.cc()
else b6=d3
d2.a8(12,a)
if(!a4)B.a.l(r,new A.M(new A.aY(b.H(b0,1),J.l(a0.h(0,d4),3),b1,a7,b2,b3,b4,b5,b6)))
break
case"tm":d2.R(a0,a,B.aR)
b7=a0.h(0,"m")
if(b7==null)b7=1
b=J.aF(b7)
if(!b.H(b7,1)&&!b.H(b7,2))d2.k(new A.d(a,"m"),"Trim mode")
a2=A.h([],s)
b8=new A.bG(a2,d2.K(a0.h(0,"s"),new A.d(a,"s"),1,A.h([0],l)),d2.K(a0.h(0,"e"),new A.d(a,"e"),1,A.h([100],l)),d2.K(a0.h(0,"o"),new A.d(a,"o"),1,A.h([0],l)),b.H(b7,2),A.a_(j,i))
if(!a4){b9=A.h([],h)
new A.fZ(d2,a,b9).$1(r)
B.a.ah(a2,new A.a0(b9,g.a(new A.fX()),f))
for(c0=0;c0<b9.length;++c0)b9[c0].a=new A.aM(b8,c0)}d2.a8(1,a)
break
case"fl":case"st":case"gf":case"gs":d2.R(a0,a,B.aA)
b=J.aF(a1)
c1=b.H(a1,"st")||b.H(a1,"gs")
if(c1)d2.y=!0
c2=c1?d2.f1(a0.h(0,d4),new A.d(a,d4)):d3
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
c7=d2.fZ(a0.h(0,"c"),new A.d(a,"c"),3,A.h([0,0,0],l),!1)
c7.f=!0
c8=d2.K(a0.h(0,"o"),new A.d(a,"o"),1,A.h([100],l))
c9=!c1&&a0.h(0,"w")==null?$.eW():d2.K(a0.h(0,"w"),new A.d(a,"w"),1,A.h([1],l))
if(!a4){d2.a8(r.length+2,a)
c4=A.bw(r,k)
a2=a2.H(c3,2)
d0=a0.h(0,"ml")
if(d0==null)d0=4
d0=d2.V(d0,new A.d(a,"ml"))
B.a.l(q,new A.aD(c4,c7,c8,c9,c1,a2,c5,c6,d0,b.H(a1,"gf")||b.H(a1,"gs")?d2.fg(a0,a):d3,c2))}else d2.a8(2,a)
break
case"mm":d2.R(a0,a,B.aK)
b=a0.h(0,"mm")
if(b==null)b7=1
else b7=A.n(b)?b:d3
if(b7==null||b7<1||b7>5)d2.k(new A.d(a,"mm"),"Shape op mm mode "+A.A(a0.h(0,"mm")))
if(!a4&&r.length!==0){d2.a8(r.length+1,a)
d1=A.bw(new A.dg(r,o.a(new A.fY()),n),m)
B.a.j(r)
b=d1.length
if(b===1){if(b7!==3)B.a.l(r,B.a.ga9(d1))}else if(b>1)B.a.l(r,new A.M(new A.aw(d1,b7)))}else{if(a4)B.a.j(r)
d2.a8(1,a)}break
default:d2.k(new A.d(a,"ty"),"Shape op "+A.A(a1))}}if(d==null){s=$.eX()
s=A.jN(s,s,$.eV(),$.cc(),$.eU(),d3,d3,d3,d3)}else s=d
a5=A.jK(r,q,s)
if(e1===0)A.np(a5)
return a5},
fh(a,b,c){return this.d9(a,b,c,0)},
f1(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(a==null)return null
if(!t.j.b(a))j.k(b,"Expected dash array")
s=A.h([],t.gC)
for(r=t.n,q=t.P,p=null,o=0;n=J.T(a),o<n.gp(a);++o){m=new A.d(b,o)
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
if((r&1)===1)B.a.l(s,B.a.gae(s))
return A.kY(s,p==null?$.cc():p)},
fg(a,b){var s,r,q,p,o,n,m,l,k=this
t.P.a(a)
s=k.ar(0,a.h(0,"g"),new A.d(b,"g"))
k.R(s,new A.d(b,"g"),B.aT)
r=s.h(0,"p")
r=A.n(r)?r:null
if(r==null||r<=0)k.k(new A.d(new A.d(b,"g"),"p"),"Invalid gradient stop count")
q=t.n
p=k.fY(s.h(0,"k"),new A.d(new A.d(b,"g"),"k"),-1,A.h([],q),new A.fW(k,r))
if(!J.l(a.h(0,"t"),1)&&!J.l(a.h(0,"t"),2))k.k(new A.d(b,"t"),"Gradient type")
o=k.aB(a.h(0,"s"),new A.d(b,"s"),2,A.h([0,0],q),!0)
n=k.aB(a.h(0,"e"),new A.d(b,"e"),2,A.h([0,0],q),!0)
m=J.l(a.h(0,"t"),2)
l=a.h(0,"h")==null?null:k.K(a.h(0,"h"),new A.d(b,"h"),1,A.h([0],q))
return A.l_(r,p,o,n,m,l,a.h(0,"a")==null?null:k.K(a.h(0,"a"),new A.d(b,"a"),1,A.h([0],q)))},
aS(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k=this
t.dg.a(d)
t.c.a(f)
t.gb.a(e)
if(a==null)return h?A.ni(d):A.kV(d)
s=k.ar(0,a,b)
k.R(s,b,B.B)
if(s.h(0,"a")!=null&&!J.l(s.h(0,"a"),0)&&!J.l(s.h(0,"a"),1))k.k(new A.d(b,"a"),"Invalid animated flag")
if(s.h(0,"x")!=null&&!J.l(s.h(0,"x"),""))k.k(new A.d(b,"x"),"Expressions")
r=new A.d(b,"k")
q=s.h(0,"k")
if(!J.l(s.h(0,"a"),1)){if(t.j.b(q)){p=J.T(q)
p=p.gaI(q)&&p.ga2(q) instanceof A.z&&J.V(p.ga2(q),"t")!=null}else p=!1
p=!p}else p=!1
if(p){o=k.bk(q,r,c,i,f,null,0,0)
if(h&&f==null){p=o.length
if(p===1){if(0>=p)return A.a(o,0)
n=o[0]
if(n===0)return $.cc()
if(n===1)return $.eW()
if(n===100)return $.eU()}else if(p===2){if(0>=p)return A.a(o,0)
m=o[0]
if(1>=p)return A.a(o,1)
l=o[1]
if(m===0&&l===0)return $.eX()
if(m===100&&l===100)return $.eV()}}return new A.R(o,null,!1,$.cb(),!1)}if(!t.j.b(q)||J.eZ(q))k.k(r,"Expected keyframes")
return k.eS(q,r,c,i,g,f,e)},
K(a,b,c,d){return this.aS(a,b,c,d,null,null,!1,!0,0)},
aB(a,b,c,d,e){return this.aS(a,b,c,d,null,null,e,!0,0)},
fZ(a,b,c,d,e){return this.aS(a,b,c,d,null,null,!1,e,0)},
fY(a,b,c,d,e){return this.aS(a,b,c,d,null,e,!1,!0,0)},
h0(a,b,c,d,e,f){return this.aS(a,b,c,d,e,f,!1,!0,0)},
h_(a,b,c,d,e){return this.aS(a,b,c,d,null,null,!1,!0,e)},
cb(a,b,c,d){var s
A.j(c)
if(b==null)return new Float32Array(c)
if(c!==d){s=a.a
s.toString
this.k(s,"Morph topology/component count changes")}return b},
bk(a,b,c,d,e,f,g,h){var s,r,q,p,o,n=this
t.c.a(e)
if(e!=null)return e.$5(a,b,f,g,h)
if(f==null)s=new Float32Array(c)
else s=f
if(t.j.b(a)){r=J.T(a)
if(r.gp(a)<c)n.k(b,"Expected "+c+" components")
for(q=0;q<c;++q){p=g+q
o=n.bH(r.h(a,q),b,q)
s.$flags&2&&A.c(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(c===2&&r.gp(a)>2&&n.V(r.h(a,2),b)!==d)n.k(b,"Non-planar component")}else{if(c!==1)n.k(b,"Expected "+c+" components")
r=n.bH(a,b,0)
s.$flags&2&&A.c(s)
if(!(g>=0&&g<s.length))return A.a(s,g)
s[g]=r}return s},
eS(f2,f3,f4,f5,f6,f7,f8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7=this,e8=null,e9="Expected object",f0={},f1=t.j
f1.a(f2)
t.c.a(f7)
t.gb.a(f8)
s=J.bK(f2)
r=s.gae(f2)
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
g=A.dn()
f=A.dn()
e=A.dn()
d=A.dn()
for(c=2*p,b=p-1,a=p+k,a0=e7.a.a,a1=f4===2,a2=p,a3=!1,a4=0,a5=0,a6=0;a6<s.gp(f2);++a6){a7=new A.d(f3,a6)
a8=s.h(f2,a6)
if(!q.b(a8))e7.k(a7,e9)
e7.R(a8,a7,B.aD)
a9=a8.h(0,"to")
b0=a8.h(0,"ti")
b1=a9==null
b2=!b1
if(b2)a3=e7.dQ(a9,"to",f4,a7,f0.a,a6*4,new A.fR(f0,p))?!0:a3
b3=b0==null
if(!b3)a3=e7.dQ(b0,"ti",f4,a7,f0.a,a6*4+2,new A.fS(f0,p))?!0:a3
if(b1!==b3)e7.k(a7,"Incomplete spatial tangents")
b4=e7.cD(a8.h(0,"t"),a7,"t")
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
if(f.b!==f)A.C(A.f7(""))
f.b=b7
if(e.b!==e)A.C(A.f7(""))
b1=e.b=b7.length
if(a0)b3=b1>=32
else b3=!1
if(b3)b1=(b1+3&4294967292)>>>0
if(d.b!==d)A.C(A.f7(""))
d.b=b1
b1=new Float32Array(a*b1)
if(g.b!==g)A.C(A.f7(""))
g.b=b1
b3=e.b
if(b3===e)A.C(A.a6(""))
B.d.A(b1,0,b3,b7)}else{b1=d.b
if(b1===d)A.C(A.a6(""))
if(typeof b1!=="number")return A.v(b1)
b8=a6*b1
if(b5==null){b1=g.b
if(b1===g)A.C(A.a6(""))
b3=e.b
if(b3===e)A.C(A.a6(""))
if(typeof b3!=="number")return A.v(b3)
J.mo(b1,b8,b8+b3,b1,a5)}else{b1=g.b
if(b1===g)A.C(A.a6(""))
b3=e.b
if(b3===e)A.C(A.a6(""))
e7.bk(b5,new A.d(a7,"s"),f4,f5,f7,b1,b8,b3)}}b9=J.l(a8.h(0,"h"),1)
c0=(b9?1:0)|8
if(b2)c0|=4
b1=d.b
if(b1===d)A.C(A.a6(""))
if(typeof b1!=="number")return A.v(b1)
a5=a6*b1
if(b6!=null){c1=a2+1
b8=a2*b1
b1=g.b
if(b1===g)A.C(A.a6(""))
b2=e.b
if(b2===e)A.C(A.a6(""))
e7.bk(b6,new A.d(a7,"e"),f4,f5,f7,b1,b8,b2)
B.e.n(m,p+a6,b8)
c0=(c0|2)>>>0
a5=b8
a2=c1}else{b2=Math.min(a6+1,b)
B.e.n(m,p+a6,b2*b1)}b1=c+a6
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
a8=Math.min(A.lG(a8),1)}d1=Math.min(A.lG(a8),d0)
c0=(c0|d1<<4)>>>0
for(a8=f1.b(c5),b1=f1.b(c4),b2=f1.b(c3),b3=f1.b(c2),d2=a4,d3=0;d3<d1;++d3){if(b3){d4=J.T(c2)
d4=d4.h(c2,d4.gp(c2)===1?0:d3)}else d4=c2
d5=B.c.F(A.dQ(d4),0,1)
if(b2){d4=J.T(c3)
d4=d4.h(c3,d4.gp(c3)===1?0:d3)}else d4=c3
A.dQ(d4)
if(b1){d6=J.T(c4)
d6=d6.h(c4,d6.gp(c4)===1?0:d3)}else d6=c4
d7=B.c.F(A.dQ(d6),0,1)
if(a8){d6=J.T(c5)
d6=d6.h(c5,d6.gp(c5)===1?0:d3)}else d6=c5
A.dQ(d6)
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
m[a6]=c0}if(p===1)return new A.R(f.aP(),e8,!1,$.cb(),!1)
if(!a3){f0.a=null
e1=f8==null?e8:f8.$0()
if(e1==null)e1=!0
for(e2=!1,a6=0;a6<p;++a6){if(!(a6<n))return A.a(m,a6)
m[a6]=(m[a6]&4294967291)>>>0
if(a6<b&&(m[a6]&1)===0){e3=!1
if(e1){f1=d.b
if(f1===d)A.C(A.a6(""))
if(typeof f1!=="number")return A.v(f1)
e4=a6*f1
f1=p+a6
if(!(f1<n))return A.a(m,f1)
e5=m[f1]
e6=0
for(;;){f1=e.b
if(f1===e)A.C(A.a6(""))
if(typeof f1!=="number")return A.v(f1)
if(!(e6<f1)){e3=!0
break}f1=g.b
if(f1===g)A.C(A.a6(""))
f1=J.V(f1,e4+e6)
s=g.b
if(s===g)A.C(A.a6(""))
if(f1!==J.V(s,e5+e6))break;++e6}}if(e3)m[a6]=(m[a6]|1)>>>0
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
c=A.mP(q)&&A.mO(n)
b=l==null||f1<2?e8:A.jt(p,e8,!1,t.cn)
return new A.R(e8,new A.f6(o,f1,s,m,q,n,l,b,c,e8),a0,new Float32Array(f1),!1)},
dQ(a,b,c,d,e,f,g){var s,r,q,p,o,n=this
t.bM.a(g)
if(!t.j.b(a)||J.ap(a)<2)n.k(new A.d(d,b),"Invalid spatial tangent")
if(c!==2&&J.mf(a,new A.h5()))n.k(new A.d(d,b),"Spatial tangent on non-position")
s=J.T(a)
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
if(!t.j.b(a)){this.V(a,b)
return 1}for(s=J.bK(a),r=s.gG(a);r.u();)this.V(r.gC(),b)
return s.gp(a)}}
A.h6.prototype={
$1(a){var s,r,q
t.C.a(a)
s=a.k1
if(s===$){if(a.Q===0){r=a.f
r=r==null?null:r.geb()
q=r===!0}else q=!0
a.k1!==$&&A.P()
s=a.k1=q}return s},
$S:12}
A.h7.prototype={
$1(a){var s=this
return t.C.a(a).b4(s.a,s.b,s.d,s.c)},
$S:12}
A.fU.prototype={
$2$dimensions(a,b){var s,r,q=this,p=new A.d(new A.d(q.b,"ef"),a),o=q.a,n=o.ar(0,J.V(q.c,a),p)
o.R(n,p,B.A)
s=n.h(0,"ty")
r=q.d
if(!(a>=0&&a<r.length))return A.a(r,a)
if(!J.l(s,r[a])||n.h(0,"v")==null)o.k(p,"Invalid effect parameter")
return o.K(n.h(0,"v"),new A.d(p,"v"),b,A.h([],t.n))},
$1(a){return this.$2$dimensions(a,1)},
$S:20}
A.fV.prototype={
$2(a,b){var s,r=this.b.$1(a)
if(r.a!=null){s=r.m(0)
if(0>=s.length)return A.a(s,0)
s=s[0]!==b}else s=!0
if(s)this.a.k(new A.d(new A.d(new A.d(this.c,"ef"),a),"v"),"Unsupported effect parameter value")},
$S:7}
A.fT.prototype={
$1(a){return J.l(J.V(a,"ind"),this.a)},
$S:13}
A.h_.prototype={
$2(a,b){var s=this.a,r=this.c,q=s.K(this.b.h(0,a),new A.d(r,a),1,A.h([b],t.n))
if(q.a==null)s.k(new A.d(r,a),"Animated Inner Shadow")
s=q.m(0)
if(0>=s.length)return A.a(s,0)
return s[0]},
$S:32}
A.h1.prototype={
$5(b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8="Invalid path topology",a9=t.j
if(a9.b(b0)){s=J.T(b0)
s=s.gp(b0)===1&&s.ga2(b0) instanceof A.z}else s=!1
if(s)b0=J.mm(b0)
s=this.b
r=s.ar(0,b0,b1)
s.R(r,b1,B.aB)
q=r.h(0,"c")
if(!A.aP(q))s.k(new A.d(b1,"c"),"Expected closed flag")
p=this.a
o=p.b
if(o==null){p.b=q
o=q}p.c=B.x.cL(p.c,q!==o)
o=b1.a
n=o==null?null:o.b
if(A.n(n)){m=p.a
if(m==null){o=J.ap(a9.a(J.V(this.c,"k")))
m=p.a=new Uint8Array(o*2)}p=b1.b==="e"?1:0
p=n*2+p
o=q?1:2
m.$flags&2&&A.c(m)
if(!(p>=0&&p<m.length))return A.a(m,p)
m[p]=o}l=r.h(0,"v")
k=r.h(0,"i")
j=r.h(0,"o")
if(l instanceof A.ck&&k instanceof A.ck&&j instanceof A.ck){i=l.b
if(i!==k.b||i!==j.b)s.k(b1,a8)
h=s.cb(b1,b2,i*6,b4)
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
if(a9.b(l))if(a9.b(k))if(a9.b(j)){a9=J.T(l)
a9=a9.gp(l)!==J.ap(k)||a9.gp(l)!==J.ap(j)}else a9=p
else a9=p
else a9=p
if(a9)s.k(b1,a8)
a9=J.T(l)
h=s.cb(b1,b2,a9.gp(l)*6,b4)
a7=new A.h2(s,b1,h)
for(d=0;d<a9.gp(l);++d){b=b3+d*6
a7.$2(a9.h(l,d),b)
a7.$2(J.V(k,d),b+2)
a7.$2(J.V(j,d),b+4)}return h},
$S:14}
A.h2.prototype={
$2(a,b){var s,r,q,p,o,n,m=this
if(!t.j.b(a)||J.ap(a)!==2)m.a.k(m.b,"Expected 2D path point")
s=m.c
r=m.a
q=J.T(a)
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
A.h0.prototype={
$0(){return!this.a.c},
$S:35}
A.fZ.prototype={
$1(a){var s,r,q,p,o,n,m=this
t.k.a(a)
for(s=a.length,r=m.a,q=m.b,p=m.c,o=0;o<a.length;a.length===s||(0,A.O)(a),++o){n=a[o]
r.a8(1,q)
if(n instanceof A.M)B.a.l(p,n)
if(n instanceof A.Y)m.$1(n.a)}},
$S:15}
A.fX.prototype={
$1(a){return t.bD.a(a).a},
$S:37}
A.fY.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.Y)||a.gec()},
$S:1}
A.h4.prototype={
$1(a){var s,r,q,p,o
t.k.a(a)
for(s=this.a,r=0;r<a.length;++r){q=a[r]
if(q instanceof A.M){p=q.a
while(p instanceof A.M)p=p.a
B.a.n(a,r,p)
q=p}o=s.b
if(o===s)A.C(A.a6(""))
o.$1(q)}},
$S:15}
A.h3.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this
t.t.a(a)
if(!i.a.l(0,a))return
A:{s=a instanceof A.Y
r=s?a:null
if(s){s=i.b
s.$1(r.a)
for(q=r.b,p=q.length,o=i.c,n=0;n<q.length;q.length===p||(0,A.O)(q),++n){m=q[n]
if(m instanceof A.aD)s.$1(m.a)
else if(m instanceof A.Y){l=o.b
if(l===o)A.C(A.a6(""))
l.$1(m)}}break A}s=a instanceof A.aw
k=s?a:null
if(s){i.b.$1(k.a)
break A}s=a instanceof A.aM
j=s?a:null
if(s)i.b.$1(j.a.a)}},
$S:39}
A.fW.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=this
if(t.j.b(a)){s=J.T(a)
r=k.b*4
s=s.gp(a)<r||(s.gp(a)-r&1)===1}else s=!0
if(s)k.a.k(b,"Invalid gradient stops")
s=k.a
r=J.T(a)
q=s.cb(b,c,r.gp(a),e)
for(p=k.b,o=0;o<r.gp(a);++o){n=s.bH(r.h(a,o),b,o)
if(o<p*4&&B.b.Z(o,4)!==0){m=A.aZ(n)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}l=d+o
q.$flags&2&&A.c(q)
if(!(l>=0&&l<q.length))return A.a(q,l)
q[l]=n}return q},
$S:14}
A.fR.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:16}
A.fS.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:16}
A.h5.prototype={
$1(a){return!J.l(a,0)},
$S:13}
A.io.prototype={
$1(a){var s=this,r=(s.a+a-s.b)/s.c
return r>=s.d&&r<s.e},
$S:41}
A.i7.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:17}
A.il.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:17}
A.im.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=B.c.M(m.a+a*m.b-m.c),k=Math.max(m.d,l-1),j=Math.min(m.e-1,l+1)
for(s=m.f,r=m.r,q=r.$flags|0,p=k;p<=j;++p){o=s.$1(p-1)
if(typeof o!=="number")return o.an()
n=s.$1(p)
if(typeof n!=="number")return n.an()
if(o<a!==n<a){q&2&&A.c(r)
if(!(p>=0&&p<r.length))return A.a(r,p)
r[p]=1}}},
$S:43}
A.hb.prototype={
cg(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h
t.ew.a(d)
t.be.a(e)
s=t.P
if(s.b(a)){r=a.h(0,"x")
if(typeof r=="string"&&r.length!==0){if(f){q=$.kh()
q=q.b.test(r)}else q=!1
if(q)return
for(q=d.length,p=c,o=0;o<q;++o){n=d[o]
p=A.n(n)?new A.d(p,n):new A.d(p,A.D(n))}if(this.fM(a,r,b,p,e==null?new A.bD(t.ao):e))return}for(q=a.gad(),q=q.gG(q),m=t.j,l=t.h;q.u();){k=q.gC()
if(k==="k")continue
j=a.h(0,k)
if(!s.b(j))i=!m.b(j)||l.b(j)
else i=!1
if(i)continue
B.a.l(d,k)
this.cg(j,b,c,d,e,k==="ks"&&J.l(a.h(0,"ty"),"sh"))
if(0>=d.length)return A.a(d,-1)
d.pop()}}else{q=t.j
if(q.b(a)&&!t.h.b(a))for(m=J.T(a),l=t.h,h=0;h<m.gp(a);++h){j=m.h(a,h)
if(!s.b(j))k=!q.b(j)||l.b(j)
else k=!1
if(k)continue
B.a.l(d,h)
this.dN(j,b,c,d,e)
if(0>=d.length)return A.a(d,-1)
d.pop()}}},
h3(a,b,c,d){return this.cg(a,b,c,d,null,!1)},
dN(a,b,c,d,e){return this.cg(a,b,c,d,e,!1)},
fM(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
t.P.a(a0)
t.bC.a(a4)
if(!a4.l(0,a0))b.a.k(a3,"Cyclic expression reference")
try{i=$.m9()
if(i.b.test(a1)){a0.D(0,"x")
return!0}s=new A.d(a3,"x")
r=$.m7().e7(a1)
if(r==null)b.a.k(s,"Unsupported expression syntax")
q=a2
p=null
i=$.ki()
h=r.b
if(1>=h.length)return A.a(h,1)
h=h[1]
h.toString
h=i.dR(0,h)
h=new A.cq(h.a,h.b,h.c)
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
d=$.m8()
c=A.D(n)
m=d.b.test(c)?B.v.e1('"'+A.A(n)+'"',a):n
p=b.cd(q,"nm",A.D(m))
if(p==null)f.k(s,"Missing/ambiguous content reference")
q=i.a(i.b(p.h(0,"it"))?p.h(0,"it"):B.y)}l=null
i=r.b
if(2>=i.length)return A.a(i,2)
switch(i[2]){case"transform.scale":i=b.cd(q,"ty","tr")
l=i==null?a:i.h(0,"s")
break
case"transform.rotation":i=b.cd(q,"ty","tr")
l=i==null?a:i.h(0,"r")
break
default:i=p
l=i==null?a:J.V(i,"o")
break}k=l
j=f.ar(0,k,s)
if(j===a0){a0.D(0,"x")
return!0}b.dN(j,a2,s,A.h([],t.f),a4)
a0.j(0)
a0.ah(0,j)
return!1}finally{a4.D(0,a0)}},
cd(a,b,c){var s,r,q,p
for(s=J.bN(a),r=t.P,q=null;s.u();){p=s.gC()
if(!r.b(p)||!J.l(p.h(0,b),c))continue
if(q!=null)return null
q=p}return q}}
A.hT.prototype={
cK(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.ar(0,a,b),i=l.c,h=i.h(0,j)
if(h!=null)return h
n=J.V(j,"x")
s=typeof n=="string"?$.kh().e7(n):null
if(s==null){k=k.dk(j,b)
i.n(0,j,k)
return k}r=new A.d(b,"x")
k.R(j,b,B.B)
if(J.V(j,"a")!=null&&!J.l(J.V(j,"a"),0)&&!J.l(J.V(j,"a"),1))k.k(new A.d(b,"a"),"Invalid animated flag")
m=l.d
if(!m.l(0,j))k.k(r,"Cyclic path reference")
try{q=null
p=null
o=l.fX(s,r)
q=o.a
p=o.b
k=l.cK(q,p)
i.n(0,j,k)
return k}finally{m.D(0,j)}},
fX(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=a.b
if(1>=i.length)return A.a(i,1)
s=i[1]
s.toString
r=j.dg(j.b,s,B.m,b,"layer")
q=r.a
if(!J.l(q.h(0,"ty"),4))j.a.k(b,"Path reference needs a shape layer")
p=q.h(0,"shapes")
o=new A.d(r.b,"shapes")
s=$.ki()
if(2>=i.length)return A.a(i,2)
i=i[2]
i.toString
i=s.dR(0,i)
i=new A.cq(i.a,i.b,i.c)
s=t.d
while(i.u()){n=i.d
m=(n==null?s.a(n):n).b
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
l=j.dg(p,m,o,b,"content")
q=l.a
o=l.b
p=J.l(q.h(0,"ty"),"gr")?q.h(0,"it"):null
if(p!=null)o=new A.d(o,"it")}k=q.h(0,"ks")
if(!J.l(q.h(0,"ty"),"sh")||!t.P.b(k))j.a.k(b,"Path reference needs a B\xe9zier path")
return new A.U(k,new A.d(o,"ks"))},
dg(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(t.j.b(a)){for(s=J.T(a),r=t.P,q=this.a,p="Ambiguous "+e+" reference: "+b,o=null,n=0,m=0;m<s.gp(a);++m){l=s.h(a,m)
if(r.b(l)&&J.l(l.h(0,"nm"),b)){if(o!=null)q.k(d,p)
n=m
o=l}}if(o!=null)return new A.U(o,new A.d(c,n))}this.a.k(d,"Missing "+e+" reference: "+b)}}
A.eD.prototype={
a_(a,b,c){var s
A.oY(c,t.K,"T","_copy")
s=c.a(this.b.hG(c.a(a),c.i("0()").a(b)))
return s},
E(a){var s=t.A
s.a(a)
if(a.a!=null)return a
return this.a_(a,new A.hp(a),s)},
ek(a){return this.a_(a,new A.hq(this,a),t.d1)},
cQ(a){var s=this,r=t.t
r.a(a)
if(a instanceof A.Y)return s.bM(a)
if(a instanceof A.M)return s.a_(a,new A.hj(s,a),r)
if(a instanceof A.aM)return s.a_(a,new A.hk(s,a),r)
if(a instanceof A.aw)return s.a_(a,new A.hl(s,a),r)
if(a instanceof A.am)return s.a_(a,new A.hm(s,a),r)
if(a instanceof A.aK)return s.a_(a,new A.hn(s,a),r)
if(a instanceof A.aY)return s.a_(a,new A.ho(s,a),r)
throw A.f(A.aW("Unknown compiled geometry"))},
hg(a){var s=t.h1
s.a(a)
if(a instanceof A.Y)return this.bM(a)
if(a instanceof A.aD)return this.a_(a,new A.hd(this,a),s)
throw A.f(A.aW("Unknown compiled paint"))},
bM(a){return this.a_(a,new A.hf(this,a),t.eV)},
ep(a){return this.a_(a,new A.he(this,a),t.cK)},
hW(a,b){return this.a_(b,new A.hr(this,b),t.e_)},
hb(a){return this.a_(a,new A.hc(this,a),t.bo)},
hD(a){var s=t.J
s.a(a)
return this.a_(a,new A.hh(this,a),s)},
cB(a){var s=t.C
s.a(a)
return this.a_(a,new A.hg(this,a),s)},
cM(a){return this.a_(a,new A.hi(this,a),t.I)}}
A.hp.prototype={
$0(){var s=this.a,r=s.d.length
if(r===0)r=$.cb()
else r=new Float32Array(r)
return new A.R(s.a,s.b,s.c,r,s.f)},
$S:49}
A.hq.prototype={
$0(){var s,r,q=null,p=this.a,o=this.b,n=p.E(o.a),m=p.E(o.b),l=p.E(o.c),k=p.E(o.d),j=p.E(o.e),i=o.f
i=i==null?q:p.E(i)
s=o.r
s=s==null?q:p.E(s)
r=o.w
r=r==null?q:p.E(r)
o=o.x
return A.jN(n,m,l,k,j,i,s,r,o==null?q:p.E(o))},
$S:50}
A.hj.prototype={
$0(){return new A.M(this.a.cQ(this.b.a))},
$S:51}
A.hk.prototype={
$0(){var s=this.b
return new A.aM(this.a.hW(0,s.a),s.b)},
$S:52}
A.hl.prototype={
$0(){var s=this.b,r=s.a,q=A.a4(r),p=q.i("a0<1,x>")
r=A.bw(new A.a0(r,q.i("x(1)").a(this.a.gbc()),p),p.i("ad.E"))
r.$flags=1
return A.nt(r,s.b)},
$S:53}
A.hm.prototype={
$0(){var s=this.b
return new A.am(this.a.E(s.e),s.f,s.r,s.w)},
$S:54}
A.hn.prototype={
$0(){var s=this.b,r=this.a
return new A.aK(s.e,s.f,r.E(s.r),r.E(s.w),r.E(s.x))},
$S:55}
A.ho.prototype={
$0(){var s,r=this.b,q=this.a,p=q.E(r.r),o=q.E(r.w),n=q.E(r.x),m=q.E(r.y),l=q.E(r.z),k=r.Q
k=k==null?null:q.E(k)
s=r.as
q=s==null?null:q.E(s)
return new A.aY(r.e,r.f,p,o,n,m,l,k,q)},
$S:56}
A.hd.prototype={
$0(){var s,r,q,p=this.b,o=p.a,n=this.a,m=A.a4(o),l=m.i("a0<1,x>")
o=A.bw(new A.a0(o,m.i("x(1)").a(n.gbc()),l),l.i("ad.E"))
o.$flags=1
m=n.E(p.b)
l=n.E(p.c)
s=n.E(p.d)
r=p.y
r=r==null?null:n.ep(r)
q=p.z
n=q==null?null:n.hb(q)
return A.nD(o,m,l,s,p.e,p.f,p.r,p.w,p.x,n,r)},
$S:57}
A.hf.prototype={
$0(){var s,r=this.b,q=r.a,p=this.a,o=A.a4(q),n=o.i("a0<1,x>")
q=A.bw(new A.a0(q,o.i("x(1)").a(p.gbc()),n),n.i("ad.E"))
q.$flags=1
o=r.b
n=A.a4(o)
s=n.i("a0<1,aJ>")
o=A.bw(new A.a0(o,n.i("aJ(1)").a(p.ghf()),s),s.i("ad.E"))
o.$flags=1
return A.jK(q,o,p.ek(r.c))},
$S:88}
A.he.prototype={
$0(){var s,r=this.b,q=this.a,p=q.E(r.c),o=q.E(r.d),n=q.E(r.e),m=r.f
m=m==null?null:q.E(m)
s=r.r
q=s==null?null:q.E(s)
return A.l_(r.a,p,o,n,r.w,m,q)},
$S:59}
A.hr.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a4(r),o=p.i("a0<1,x>")
r=A.bw(new A.a0(r,p.i("x(1)").a(q.gbc()),o),o.i("ad.E"))
return A.nF(r,q.E(s.b),q.E(s.c),q.E(s.d),s.e)},
$S:60}
A.hc.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a4(r),o=p.i("a0<1,R>")
r=A.bw(new A.a0(r,p.i("R(1)").a(q.ghT()),o),o.i("ad.E"))
return A.kY(r,q.E(s.b))},
$S:61}
A.hh.prototype={
$0(){var s=this.a,r=this.b,q=r.a,p=s.E(q.e),o=s.E(r.c),n=r.e
s=n==null?null:s.E(n)
return A.ns(new A.am(p,q.f,q.r,q.w),r.b,o,r.d,s)},
$S:62}
A.hg.prototype={
$0(){var s,r,q,p,o,n=null,m=this.a,l=this.b,k=m.ek(l.a),j=l.b
j=j==null?n:m.bM(j)
s=l.f
s=s==null?n:m.cM(s)
r=l.x
r=r==null?n:m.E(r)
q=l.z
if(q==null)q=n
else{p=A.a4(q)
o=p.i("a0<1,ae>")
q=A.bw(new A.a0(q,p.i("ae(1)").a(m.ghC()),o),o.i("ad.E"))}p=l.at
p=p==null?n:new A.eC(m.E(p.a),m.E(l.at.b))
o=l.as
o=o==null?n:A.l0(o.a,o.b,o.c)
r=A.l1(k,j,l.c,l.d,l.e,l.Q,s,p,o,q,l.y,l.r,l.w,r,l.ax)
k=l.db
r.db=k==null?n:m.cB(k)
r.ch=l.ch
return r},
$S:63}
A.hi.prototype={
$0(){var s,r,q,p,o=this.b,n=A.jI(o.a),m=o.b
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
B.a.ah(m,new A.a0(o,r.i("a7(1)").a(s.ghz()),r.i("a0<1,a7>")))
for(q=0;q<o.length;++q){p=o[q].ay
if(p!=null){if(!(q<m.length))return A.a(m,q)
m[q].ay=s.cB(p)}}return n},
$S:64}
A.bm.prototype={
ghs(){var s,r=!1
if(this.w){s=this.f
if(s!=null)if(s.a!=null){r=s.m(0)
if(0>=r.length)return A.a(r,0)
r=r[0]!==0}else r=!0}return r},
gB(){var s,r=this,q=!1
if(r.c.a!=null)if(r.d.a!=null)if(r.e.a!=null)if(r.w){s=r.f
s=s==null?null:s.a!=null
if(s!==!1){q=r.r
q=q==null?null:q.a!=null
q=q!==!1}}else q=!0
return q},
hp(a,b,c){var s,r,q,p,o=this.f
if(o==null)o=null
else{o=o.m(a)
if(0>=o.length)return A.a(o,0)
o=o[0]}s=(o==null?0:o)*0.01
if(s===0)return null
if(s<=-1)r=-0.99
else r=s>=1?0.99:s
o=Math.atan2(c,b)
q=this.r
if(q==null)q=null
else{q=q.m(a)
if(0>=q.length)return A.a(q,0)
q=q[0]}p=o+(q==null?0:q)*3.141592653589793/180
return new A.U(Math.cos(p)*r,Math.sin(p)*r)},
eR(a,b){var s,r,q,p,o,n,m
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
return q+(a[o]-q)*m}}return B.d.gae(a)}}
A.M.prototype={
gB(){return this.a.gB()},
ga6(){return this.a.ga6()},
a7(a){return this.a.a7(a)},
$ix:1}
A.aM.prototype={
gB(){return this.a.gB()},
ga6(){return this.a.gB()},
a7(a){var s=this.a.a,r=this.b
if(!(r<s.length))return A.a(s,r)
return s[r].a7(a)},
$ix:1}
A.bG.prototype={
gB(){var s,r=this,q=r.f
if(q===$){s=r.b.a!=null&&r.c.a!=null&&r.d.a!=null&&B.a.ab(r.a,new A.i_())
r.f!==$&&A.P()
q=r.f=s}return q}}
A.i_.prototype={
$1(a){return t.t.a(a).ga6()},
$S:1}
A.cu.prototype={
gB(){var s,r=this,q=r.e
if(q===$){s=r.b.a!=null&&B.a.ab(r.a,new A.h8())
r.e!==$&&A.P()
q=r.e=s}return q}}
A.h8.prototype={
$1(a){return t.A.a(a).a!=null},
$S:65}
A.c3.prototype={
gdf(){var s=this.y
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
if(q===$){s=A.jO(r.c,100,100)&&A.eL(r.d,0)&&A.eL(r.w,0)
r.ax!==$&&A.P()
q=r.ax=s}return q},
gaq(){var s,r,q=this,p=q.ay
if(p===$){s=!1
if(q.gbK())if(A.jO(q.a,0,0)){r=q.f
if(r==null&&q.r==null)r=A.jO(q.b,0,0)
else r=A.eL(r,0)&&A.eL(q.r,0)
s=r}q.ay!==$&&A.P()
p=q.ay=s}return p},
gB(){var s,r=this,q=r.ch
if(q===$){s=r.gaW()&&r.e.a!=null
r.ch!==$&&A.P()
q=r.ch=s}return q},
gcw(){var s,r=this,q=r.CW
if(q===$){s=A.eL(r.e,100)
r.CW!==$&&A.P()
r.CW=s
q=s}return q},
bX(a){var s,r,q,p,o=this
if(o.as!==a)s=o.gaW()&&!isNaN(o.as)
else s=!0
if(s)return
o.as=a
r=o.a.m(a)
s=o.f
q=s==null
p=q||o.r==null?o.b.m(a):null
if(q)s=null
else{s=s.m(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(0>=p.length)return A.a(p,0)
s=p[0]}q=r.length
if(0>=q)return A.a(r,0)
o.z=s-r[0]
s=o.r
if(s==null)s=null
else{s=s.m(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}if(1>=q)return A.a(r,1)
o.Q=s-r[1]},
cC(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null
if(a4.as!==a6)s=a4.gaW()&&!isNaN(a4.as)
else s=!0
if(s)return a4.gdf()
a4.as=a6
r=a4.gdf()
q=a4.a.m(a6)
p=a4.b.m(a6)
o=a4.c.m(a6)
s=a4.d.m(a6)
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
else{s=s.m(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]
i=s}if(i==null)i=0
if(i!==0){s=a4.x
if(s==null)s=a5
else{s=s.m(a6)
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
else{s=s.m(a6)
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
else{s=a3.m(a6)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null){if(1>=p.length)return A.a(p,1)
s=p[1]}r[13]=s-r[1]*q[0]-r[5]*q[1]
return r},
cG(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
if(b.gaq())return a
if(b.gbK()){b.bX(a0)
s=b.z
if(Math.abs(s)<0.00001&&Math.abs(b.Q)<0.00001)s=a
else{r=b.Q
r=new A.aC(a.a+s,a.b+r,a.c+s,a.d+r)
s=r}return s}q=b.cC(a0)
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
hU(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(c.gaq()){a3.$flags&2&&A.c(a3)
a3[0]=a
a3[1]=b
a3[2]=a0
a3[3]=a1
return}if(c.gbK()){c.bX(a2)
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
a3[3]=a1+r}return}p=c.cC(a2)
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
A.hG.prototype={
aU(a){var s=this.c
return 255-A.aI((255-(B.b.dA(s,a)&255))*(s>>>24))}}
A.eC.prototype={}
A.a7.prototype={
gcz(){var s,r,q=this,p=null,o=q.dx
if(o===$){s=!1
if(q.a.gB()){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.b
r=r==null?p:r.gB()
if(r!==!1){r=q.at
if(r==null)r=p
else r=r.a.a!=null&&r.b.a!=null
if(r!==!1){r=q.db
r=r==null?p:r.gcz()
if(r!==!1){r=q.z
r=r==null?p:B.a.ab(r,new A.hL())
r=r!==!1}else r=s}else r=s}else r=s
s=r}}q.dx!==$&&A.P()
o=q.dx=s}return o},
gB(){var s,r,q=this,p=q.dy
if(p===$){if(q.gcz()){s=q.f
s=s==null?null:s.gB()
r=s!==!1}else r=!1
q.dy!==$&&A.P()
p=q.dy=r}return p},
dX(a){var s,r=this,q=r.x
if(q!=null){q=q.m(a)
if(0>=q.length)return A.a(q,0)
q=q[0]
s=r.f.f
s===$&&A.ac()
s=q*s
q=s}else q=(a-r.r)/r.w
return q},
b4(a,b,c,d){var s,r,q,p,o,n=this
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
if(!n.gcz())return!1
s=n.f
if(s!=null){r=n.x
if(r!=null)return r.a!=null
r=n.w
if(r>0){o=n.r
return s.b4((a-o)/r,(b-o)/r,c,d)}o=n.r
return s.b4((b-o)/r,(a-o)/r,d,c)}return!0},
ge8(){var s,r=this,q=r.fr
if(q===$){s=r.z
s=s==null?null:B.a.ai(s,new A.hJ())
r.fr!==$&&A.P()
q=r.fr=s===!0}return q},
ght(){var s,r=this,q=r.fx
if(q===$){s=r.z
s=s==null?null:B.a.ab(s,new A.hK())
r.fx!==$&&A.P()
q=r.fx=s===!0}return q},
ged(){var s,r,q=this,p=q.go
if(p===$){if(q.a.gaW()){s=q.db
s=s==null?null:s.ged()
r=s!==!1}else r=!1
q.go!==$&&A.P()
p=q.go=r}return p},
gea(){var s,r,q=this,p=q.id
if(p===$){if(q.a.gaq()){s=q.db
s=s==null?null:s.gea()
r=s===!0}else r=!0
q.id!==$&&A.P()
p=q.id=r}return p},
ag(a){var s,r,q,p,o,n,m,l,k=this,j=null
if(!k.em(a))return j
if(k.f==null&&k.gB()&&!isNaN(k.k3))return k.k2
if(k.k3===a)return k.k2
k.k3=a
s=k.b
r=s==null?j:s.cp(a)
s=k.f
if(s!=null)r=A.cF(r,s.ag(k.dX(a)))
if(r==null)return k.k2=null
s=k.z
if(s!=null)if(!(s.length===1&&B.a.ga9(s).gbw())){s=k.z
s.toString
s=B.a.ab(s,new A.hM())}else s=!0
else s=!1
if(s){for(q=j,p=0;s=k.z,p<s.length;++p){o=s[p]
if(!o.d){s=o.b
s=s==="a"||s==="i"||s==="f"}else s=!1
if(s){s=o.a.a7(a)
if(s==null)n=j
else{m=o.e
if(m==null)m=j
else{m=m.m(a)
if(0>=m.length)return A.a(m,0)
m=m[0]}if(m==null)m=0
m=Math.max(0,m)
n=new A.aC(s.a-m,s.b-m,s.c+m,s.d+m)}if(n!=null)q=A.cF(q,n)}}if(q!=null){r=r.bJ(q)
if(r.gL(0))return k.k2=null}}for(l=k;l!=null;l=l.db)r=l.a.cG(r,a)
return k.k2=r},
em(a){var s,r=this
if(!r.e)s=(r.b!=null||r.f!=null)&&a>=r.c&&a<r.d
else s=!1
return s},
hA(a,b){var s=this.a.e.m(a)
if(0>=s.length)return A.a(s,0)
return B.b.F(B.c.J(b*A.b5(s[0])/100),0,255)},
aX(a){var s,r=this.z,q=!1
if(r!=null){s=r.length
if(s===1){if(0>=s)return A.a(r,0)
q=r[0].gbw()}}if(q){if(0>=r.length)return A.a(r,0)
q=r[0].c.m(a)
if(0>=q.length)return A.a(q,0)
return B.b.F(B.c.M(A.li(q[0])*255/100),0,255)}return 255},
fi(a){var s,r,q,p=this.z
if(p==null||p.length===0)return!1
s=p.length
if(s===1){if(0>=s)return A.a(p,0)
s=p[0].gbw()}else s=!1
if(s)return!1
for(r=0;r<p.length;++r){q=p[r]
if(q.b==="n")continue
s=q.c.m(a)
if(0>=s.length)return A.a(s,0)
if(A.b5(s[0])<100)return!0}return!1}}
A.hL.prototype={
$1(a){return t.J.a(a).gB()},
$S:4}
A.hJ.prototype={
$1(a){return t.J.a(a).b!=="n"},
$S:4}
A.hK.prototype={
$1(a){t.J.a(a)
return a.b==="n"||a.gB()},
$S:4}
A.hM.prototype={
$1(a){t.J.a(a)
return a.b==="a"&&!a.d},
$S:4}
A.Y.prototype={
gec(){var s,r=this,q=r.d
if(q===$){s=B.a.ai(r.a,new A.hC())
r.d!==$&&A.P()
r.d=s
q=s}return q},
gbb(){var s,r=this,q=r.e
if(q===$){s=r.fc()
r.e!==$&&A.P()
r.e=s
q=s}return q},
fc(){var s,r,q,p,o,n=this.b
if(n.length===1){s=B.a.ga9(n)
if(s instanceof A.Y){r=s.c
r=r.gaq()&&r.gcw()}else r=!1
return r?s.gbb():n}for(q=null,p=0;p<n.length;++p){o=n[p]
if(o instanceof A.Y){r=o.c
r=r.gaq()&&r.gcw()}else r=!1
if(r){if(q==null)q=B.a.ey(n,0,p)
B.a.ah(q,o.gbb())}else if(q!=null)B.a.l(q,o)}return q==null?n:q},
gcP(){var s,r,q,p=this,o=p.f
if(o===$){s=p.gbb()
r=null
if(!(s.length!==1)){q=B.a.ga9(s)
A:{if(q instanceof A.aD){s=q
break A}if(q instanceof A.Y){s=q.gcP()
break A}s=r
break A}r=s}p.f!==$&&A.P()
o=p.f=r}return o},
gB(){var s,r=this,q=r.ax
if(q===$){s=r.c.gB()&&B.a.ab(r.a,new A.hE())&&B.a.ab(r.b,new A.hF())
r.ax!==$&&A.P()
q=r.ax=s}return q},
ga6(){var s,r=this,q=r.ay
if(q===$){s=r.c.gaW()&&B.a.ab(r.a,new A.hD())
r.ay!==$&&A.P()
q=r.ay=s}return q},
a7(a){var s,r,q,p,o=this
if(o.ga6()&&!isNaN(o.as))return o.z
if(o.as===a)return o.z
o.as=a
for(s=o.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.O)(s),++p)q=A.cF(q,s[p].a7(a))
if(q==null)return o.z=null
return o.z=o.c.cG(q,a)},
cp(a){var s,r,q,p,o,n=this
if(n.gB()&&!isNaN(n.at))return n.Q
if(n.at===a)return n.Q
n.at=a
s=n.c
r=s.e.m(a)
if(0>=r.length)return A.a(r,0)
if(A.b5(r[0])<=0)return n.Q=null
for(r=n.b,q=r.length,p=null,o=0;o<r.length;r.length===q||(0,A.O)(r),++o)p=A.cF(p,r[o].cp(a))
if(p==null)return n.Q=null
return n.Q=s.cG(p,a)},
$iaJ:1,
$ix:1}
A.hC.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.Y)||a.gec()},
$S:1}
A.hE.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.hF.prototype={
$1(a){return t.h1.a(a).gB()},
$S:67}
A.hD.prototype={
$1(a){return t.t.a(a).ga6()},
$S:1}
A.aw.prototype={
gB(){var s,r=this,q=r.d
if(q===$){s=B.a.ab(r.a,new A.hP())
r.d!==$&&A.P()
r.d=s
q=s}return q},
ga6(){var s,r=this,q=r.e
if(q===$){s=B.a.ab(r.a,new A.hO())
r.e!==$&&A.P()
r.e=s
q=s}return q},
a7(a){var s,r,q,p,o,n,m,l=this
if(l.ga6()&&!isNaN(l.x))return l.w
if(l.x===a)return l.w
l.x=a
s=l.a
r=s.length
if(r===0)return l.w=null
if(r===1){q=l.b
if(q===3||q===4)s=null
else{if(0>=r)return A.a(s,0)
s=s[0].a7(a)}return l.w=s}q=l.b
if(q===3){if(0>=r)return A.a(s,0)
return l.w=s[0].a7(a)}if(q===4){if(0>=r)return A.a(s,0)
p=s[0].a7(a)
if(p==null)return l.w=null
for(o=1;o<s.length;++o){n=s[o].a7(a)
if(n==null)return l.w=null
p=p.bJ(n)
if(p.a>=p.c||p.b>=p.d)return l.w=null}return l.w=p}for(m=null,o=0;o<s.length;++o)m=A.cF(m,s[o].a7(a))
return l.w=m},
$ix:1}
A.hP.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.hO.prototype={
$1(a){return t.t.a(a).ga6()},
$S:1}
A.dp.prototype={
ga6(){return this.gB()},
i_(a,b){var s,r=this,q=r.c
if(q!=null)s=r.gB()&&!isNaN(r.d)||r.d===a
else s=!1
if(s){s=q.a
b.$flags&2&&A.c(b)
b[0]=s
b[1]=q.b
b[2]=q.c
b[3]=q.d
return!0}r.co(a,b)
return!0},
a7(a){var s=this
if(s.gB()&&!isNaN(s.d))return s.c
if(s.d===a)return s.c
s.d=a
return s.c=s.cn(a)},
$ix:1}
A.am.prototype={
gB(){return this.e.a!=null},
cn(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.m(a),f=g.length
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
co(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.m(a),f=g.length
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
A.aK.prototype={
gB(){return this.r.a!=null&&this.w.a!=null&&this.x.a!=null},
cn(a){var s,r,q,p=this.r.m(a),o=this.w.m(a),n=o.length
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
co(a,b){var s,r,q,p=this.r.m(a),o=this.w.m(a),n=o.length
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
A.aY.prototype={
gB(){var s,r=this,q=!1
if(r.r.a!=null)if(r.w.a!=null)if(r.x.a!=null)if(r.y.a!=null)if(r.z.a!=null){s=r.Q
s=s==null?null:s.a!=null
if(s!==!1){q=r.as
q=q==null?null:q.a!=null
q=q!==!1}}return q},
cn(a){var s,r,q,p=this,o=p.w.m(a),n=p.y.m(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.z.m(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.e){n=p.Q
if(n==null)n=null
else{n=n.m(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.as
if(s==null)s=null
else{s=s.m(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null)s=0
q=Math.abs(n)*(1+Math.abs(s)*0.01*0.5)
if(q>r)r=q}n=o.length
if(0>=n)return A.a(o,0)
s=o[0]
if(1>=n)return A.a(o,1)
n=o[1]
return new A.aC(s-r,n-r,s+r,n+r)},
co(a,b){var s,r,q,p=this,o=p.w.m(a),n=p.y.m(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.z.m(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.e){n=p.Q
if(n==null)n=null
else{n=n.m(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.as
if(s==null)s=null
else{s=s.m(a)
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
fd(d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=t.bp
d5.a(d7)
d5.a(d8)
t.fi.a(d9)
t.O.a(e0)
s=d4.w.m(d6)
d5=s.length
if(0>=d5)return A.a(s,0)
r=s[0]
if(1>=d5)return A.a(s,1)
q=s[1]
d5=d4.x.m(d6)
if(0>=d5.length)return A.a(d5,0)
p=d5[0]
d5=d4.y.m(d6)
if(0>=d5.length)return A.a(d5,0)
o=d5[0]
d5=d4.z.m(d6)
if(0>=d5.length)return A.a(d5,0)
n=d5[0]
d5=d4.r.m(d6)
if(0>=d5.length)return A.a(d5,0)
m=d5[0]
if(isFinite(m))l=B.c.F(m,1,1024)
else l=m>0?1024:1
if(d4.e){d5=d4.Q
if(d5==null)k=null
else{d5=d5.m(d6)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]
k=d5}if(k==null)k=0
d5=d4.as
if(d5==null)j=null
else{d5=d5.m(d6)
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
else{b9=A.ip(a,a0,a4)
c0=A.ip(b5,b6,b3)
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
b1=!b1}e0.$0()}else{d0=B.c.aG(l)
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
if(d5){d2=A.ip(a,a0,o)
d3=A.ip(b5,b6,o)
d9.$8(a2-d*d2.a,a3-d*d2.b,b7+d*d3.a,b8+d*d3.b,b7,b8,a2,a3)}else d8.$2(b7,b8)
i+=h}e0.$0()}}}
A.aD.prototype={
gbt(){var s,r=this,q=r.as
if(q===$){s=B.a.ab(r.a,new A.hX())
r.as!==$&&A.P()
r.as=s
q=s}return q},
gdC(){var s,r=this,q=r.ax
if(q===$){s=r.d7(0)
r.ax!==$&&A.P()
r.ax=s
q=s}return q},
fN(){var s,r=this
if(r.e||r.z!=null||r.a.length!==1)return null
s=B.a.ga9(r.a)
while(s instanceof A.M)s=s.a
if((s instanceof A.aK||s instanceof A.am||s instanceof A.aY)&&s.gB())return s
return null},
d7(a){var s,r,q,p
for(s=this.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.O)(s),++p)q=A.cF(q,s[p].a7(a))
return q},
gB(){var s,r=this,q=!1
if(r.gbt())if(r.b.a!=null)if(r.c.a!=null)if(r.d.a!=null){s=r.y
s=s==null?null:s.gB()
if(s!==!1){q=r.z
q=q==null?null:q.gB()
q=q!==!1}}return q},
cp(a){var s,r,q,p,o=this,n=o.c.m(a)
if(0>=n.length)return A.a(n,0)
if(A.b5(n[0])<=0)return null
if(o.e){n=o.d.m(a)
if(0>=n.length)return A.a(n,0)
s=n[0]
if(s<=0)return null
r=o.w===1?Math.max(1.42,o.x):1.42
q=s*0.5*r+1}else q=0
p=o.gbt()?o.gdC():o.d7(a)
if(p==null)return null
return q===0?p:p.hu(q)},
cI(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c.m(a)
if(0>=c.length)return A.a(c,0)
if(A.b5(c[0])<=0)return!1
if(d.e){c=d.d.m(a)
if(0>=c.length)return A.a(c,0)
s=c[0]
if(s<=0)return!1
r=d.w===1?Math.max(1.42,d.x):1.42
q=s*0.5*r+1}else q=0
if(d.gbt()){p=d.gdC()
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
if(!A.bI(c[0],a,b,a0))return!1
if(q!==0){c=b[0]
b.$flags&2&&A.c(b)
b[0]=c-q
b[1]=b[1]-q
b[2]=b[2]+q
b[3]=b[3]+q}return!0}for(n=!1,m=0,l=0,k=0,j=0,i=0;i<c.length;++i){if(!A.bI(c[i],a,b,a0))continue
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
$iaJ:1}
A.hX.prototype={
$1(a){return t.t.a(a).ga6()},
$S:1}
A.bu.prototype={
aE(a){var s=this.a,r=s.length
if(r>=a)return s
while(r<a)r*=2
return this.a=new Float64Array(r)},
N(a){var s=a?256:4096
if(this.a.length>s)this.a=new Float64Array(256)},
af(){return this.N(!1)}}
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
af(){return this.N(!1)},
dZ(){var s=this,r=Math.max(1,s.f),q=A.cl(Math.max(1,s.r),r)
B.d.A(q.a,0,s.f,s.a)
B.d.A(q.b,0,s.f,s.b)
B.e.A(q.c,0,s.r,s.c)
B.e.A(q.d,0,s.r,s.d)
B.h.A(q.e,0,s.r,s.e)
q.f=s.f
q.r=s.r
return q},
hk(a){while(this.a.length<a)this.dd()},
dd(){var s,r=this,q=r.a,p=q.length*2,o=new Float32Array(p)
B.d.A(o,0,r.f,q)
s=new Float32Array(p)
B.d.A(s,0,r.f,r.b)
r.a=o
r.b=s},
e3(a){while(this.c.length<a)this.dc()},
dc(){var s=this,r=s.c,q=r.length*2,p=new Int32Array(q)
B.e.A(p,0,s.r,r)
s.c=p
r=new Int32Array(q)
B.e.A(r,0,s.r,s.d)
s.d=r
r=new Uint8Array(q)
B.h.A(r,0,s.r,s.e)
s.e=r},
a4(a){var s,r,q,p=this
if(p.x)p.a1()
p.x=!0
p.w=p.f
if(p.r===p.c.length)p.dc()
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
if(Math.abs(a-p)+Math.abs(b-r[q])<1e-7)return}if(s===o.a.length)o.dd()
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
cj(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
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
a0.cj(a1,a2,m,l,g,f,c,b,a9,a)
a0.cj(c,b,e,d,i,h,a7,a8,a9,a)},
U(a,b,c,d,e,f,g,h,i){return this.cj(a,b,c,d,e,f,g,h,i,0)},
a1(){var s,r,q,p,o,n,m,l,k,j,i=this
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
aa(a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a9.r
if(a8===0||a9.f===0)return
a7.hk(a7.f+a9.f)
a7.e3(a7.r+a8)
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
a7.a4(m[e]===1)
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
a7.a1()}}}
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
if(this.a.gt().length>s*2)this.a.al(2048,0)},
af(){return this.N(!1)},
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
q.al(q.gt().length*2,f.b*2)}g=f.a.gt()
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
p&2&&A.c(s)
if(!(o<q))return A.a(s,o)
s[o]=m
o=j+1
s.$flags&2&&A.c(s)
if(!(j<q))return A.a(s,j)
s[j]=(l&4294967040|k-1)>>>0}i.b=B.b.O(o,2)}}
A.f2.prototype={
hJ(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
c.j(0)
if(a0>=a2||a1>=a3||a.r===0)return
s=d.b
r=s.length
q=r===0
if(q||a3>r){s=q?d.a:r*2
p=Math.max(a3,s)
s=new Int32Array(p)
B.e.aj(s,0,p,-1)
d.b=s}else{q=d.fy
o=d.fx
if(q>=o){n=Math.max(0,o)
m=Math.min(r,q+1)
if(m>n)B.e.aj(s,n,m,-1)}}if(d.c.length===0){d.c=new Int32Array(8192)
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
d.bY()
d.go=A.cP(g)
d.id=A.cP(f)
for(e=i+1;e<h;++e){if(!(e<s))return A.a(k,e)
q=k[e]
if(!(e<r))return A.a(j,e)
o=j[e]
d.dt(A.cP(q),A.cP(o))}d.dt(A.cP(g),A.cP(f))}d.eB(b,c)},
hK(a,b,c,d,e,f,g,h,i,j,k){if(k===0||c>=e||d>=f||a.r===0)return!0
return!1},
bY(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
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
dv(a,b){var s=this
if(s.ok){if(s.k1===a&&s.k2===b)return
s.bY()}s.k1=a
s.k2=b
s.k4=s.k3=0
s.ok=!0},
av(a,b,c,d,e){var s,r=this
if(e===0)return
s=r.ch
if(b<s){r.dv(s,a)
r.k3+=e
return}if(b>=r.cx)return
r.dv(b,a)
r.k3+=e
r.k4=r.k4+(c+d)*e},
aA(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=e-c
if(f===0||a<g.CW||a>=g.cy)return
s=B.b.aK(B.b.I(b,8),32)
r=B.b.aK(B.b.I(d,8),32)
q=s*256
p=r*256
if(s===r){g.av(a,s,b-q,d-q,f)
return}o=d-b
n=b-q
if(d>b){m=g.ch
if(s<m){if(r<m){g.av(a,m,0,0,f)
return}l=c+B.b.a3((g.db-b)*f,o)
g.av(a,m,0,0,l-c)
s=g.ch
k=l
n=0}else k=c
for(;;){if(!(s<r&&s<g.cx))break
j=s+1
i=c+B.b.a3((j*256-b)*f,o)
g.av(a,s,n,256,i-k)
k=i
s=j
n=0}if(s<g.cx)g.av(a,s,n,d-p,e-k)}else{m=g.cx
if(s>=m){if(r>=m)return
l=c+B.b.a3((g.dy-b)*f,o)
s=m-1
k=l
n=256}else k=c
for(;;){if(!(s>r&&s>=g.ch))break
i=c+B.b.a3((s*256-b)*f,o)
g.av(a,s,n,0,i-k);--s
k=i
n=256}m=g.ch
h=e-k
if(s<m)g.av(a,m,0,0,h)
else g.av(a,s,n,d-p,h)}},
dt(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.go,a=c.id
c.go=a0
c.id=a1
s=a0-b
r=a1-a
if(r===0)return
q=B.b.aK(B.b.I(a,8),32)
p=B.b.aK(B.b.I(a1,8),32)
o=c.CW
n=q<o
if(n&&p<o)return
m=c.cy
l=q>=m
if(l&&p>=m)return
if(q===p){k=q*256
c.aA(q,b,a-k,a0,a1-k)
return}if(r>0){if(n){j=c.dx
i=b+B.b.a3((j-a)*s,r)
h=j
q=o}else{h=a
i=b}for(;;){if(!(q<p&&q<c.cy))break
o=q+1
g=o*256
f=b+B.b.a3((g-a)*s,r)
c.aA(q,i,h-q*256,f,256)
h=g
i=f
q=o}if(q<c.cy){n=q*256
c.aA(q,i,h-n,a0,a1-n)}}else{if(l){j=c.fr
i=b+B.b.a3((j-a)*s,r)
q=m-1
h=j}else{h=a
i=b}if(q===p){if(q>=o){k=q*256
c.aA(q,i,h-k,a0,a1-k)}return}e=q*256
d=b+B.b.a3((e-a)*s,r)
if(q>=o)c.aA(q,i,h-e,d,0);--q
i=d
for(;;){if(!(q>p&&q>=c.CW))break
f=b+B.b.a3((q*256-a)*s,r)
c.aA(q,i,256,f,0);--q
i=f}if(q>=c.CW)c.aA(q,i,256,a0,a1-q*256)}},
eB(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.bY()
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
if(k>m&&l!==0){j=A.jl(l*512,a)
if(j>0)b.aT(o,m,k-m,j)}s=i.d
if(!(n<s.length))return A.a(s,n)
l+=s[n]
s=i.e
if(!(n<s.length))return A.a(s,n)
j=A.jl(l*512-s[n],a)
if(j>0)b.aT(o,k,1,j)
m=k+1
s=i.f
if(!(n<s.length))return A.a(s,n)
n=s[n]}if(l!==0&&m<i.cx){j=A.jl(l*512,a)
if(j>0)b.aT(o,m,i.cx-m,j)}}i.fy=i.CW-1
i.fx=i.cy}}
A.fB.prototype={
$3(a,b,c){A.kQ(this.a,this.b,this.c,b,c,a)},
$S:69}
A.fy.prototype={
$3(a,b,c){var s=this.a,r=this.b
return B.b.F(B.c.M((a*(255-s)+b*(255-r)+r*s*c)/255),0,this.c)},
$S:70}
A.fA.prototype={
$1(a){var s,r,q=this
a+=q.a
s=q.b
if(s<0){r=q.c
a=r+(a-r)*r/(r-s)}s=q.d
if(s>1){r=q.c
a=r+(a-r)*(1-r)/(s-r)}return a},
$S:71}
A.ck.prototype={
gp(a){return this.b}}
A.hN.prototype={
T(){var s,r,q=this,p=q.a,o=q.b,n=q.d
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.d=n},
c6(a){var s,r,q=this,p=null,o=q.d
if(o>=q.b)throw A.f(A.F("Unexpected end of JSON at "+o,p,p))
s=q.a
if(!(o>=0&&o<s.length))return A.a(s,o)
r=s[o]
if(r===123)return q.fu()
if(r===91)return q.fp(a)
if(r===34){if(q.c&&a==="nm"){q.fT()
return""}if(a==="ty"||a==="mode")return q.dn(!0,!0)
return q.dm(!1)}if(r===116){q.fv()
return!0}if(r===102){q.fq()
return!1}if(r===110)return q.fs()
if(r>=48&&r<=57||r===45)return q.ft()
throw A.f(A.F("Unexpected byte "+r+" at "+o,p,p))},
fu(){var s,r,q,p,o,n,m,l,k=this,j=null
if(++k.e>256)throw A.f(A.F("JSON nesting depth exceeds 256 at "+k.d,j,j));++k.d
k.T()
s=A.a_(t.N,t.z)
r=k.d
q=k.b
if(r<q){p=k.a
if(!(r>=0&&r<p.length))return A.a(p,r)
p=p[r]===125}else p=!1
if(p){k.d=r+1;--k.e
return s}for(r=k.a,p=r.length;;){o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==34}else n=!0
if(n)throw A.f(A.F("Expected object key at "+o,j,j))
m=k.dm(!0)
k.T()
o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==58}else n=!0
if(n)throw A.f(A.F('Expected ":" at '+o,j,j))
k.d=o+1
k.T()
s.n(0,m,k.c6(m))
k.T()
o=k.d
if(o>=q)throw A.f(A.F("Unterminated object at "+o,j,j))
if(!(o>=0&&o<p))return A.a(r,o)
l=r[o]
if(l===44){k.d=o+1
k.T()
continue}if(l===125){k.d=o+1;--k.e
return s}throw A.f(A.F('Expected "," or "}" at '+o,j,j))}},
fp(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(++i.e>256)throw A.f(A.F("JSON nesting depth exceeds 256 at "+i.d,h,h))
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
if(r){n=i.h2()
if(n!=null){--i.e
return n}i.d=s
i.T()}r=i.d
if(r<q){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
m=p[r]}else m=0
if(m>=48&&m<=57||m===45){l=i.h1(a==="k"||a==="s"||a==="e"||a==="to"||a==="ti")
if(l!=null){--i.e
return l}i.d=s
i.T()}k=[]
for(s=i.a,r=s.length;;){k.push(i.c6(h))
i.T()
p=i.d
if(p>=q)throw A.f(A.F("Unterminated array at "+p,h,h))
if(!(p>=0&&p<r))return A.a(s,p)
j=s[p]
if(j===44){i.d=p+1
i.T()
continue}if(j===93){i.d=p+1;--i.e
return k}throw A.f(A.F('Expected "," or "]" at '+p,h,h))}},
h2(){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.f,f=i.a,e=i.b
for(s=f.length,r=0;;){q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==91}else p=!0
if(p)return h
i.d=q+1
i.T()
o=i.cc()
if(o==null||Math.abs(o)>34028234663852886e22)return h
i.T()
q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==44}else p=!0
if(p)return h
i.d=q+1
i.T()
n=i.cc()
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
B.d.A(l,0,m,g)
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
B.d.A(j,0,s,g)
return new A.ck(j,r)}return h}},
h1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.r,f=h.a,e=h.b
for(s=f.length,r=0;;r=n){q=h.cc()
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
B.f.A(i,0,n,g)
return i}return null}},
cc(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=g.b,c=g.d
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
h=A.jA(A.eo(e,c,i))
if(h==null||!isFinite(h))return f
g.d=i
return h}if(k){h=A.jA(A.eo(e,c,q))
if(h==null||!isFinite(h))return f
g.d=q
return h}g.d=q
if(j===0)h=o
else{if(!(j<16))return A.a(B.p,j)
h=o/B.p[j]}return r?-h:h},
ft(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="Invalid number at ",b=null,a="Non-finite JSON number at ",a0=d.a,a1=d.b,a2=d.d,a3=a0.length
if(!(a2>=0&&a2<a3))return A.a(a0,a2)
s=a0[a2]===45
if(s){r=a2+1
if(r>=a1)throw A.f(A.F(c+a2,b,b))}else r=a2
if(!(r<a3))return A.a(a0,r)
q=a0[r]
if(q<48||q>57)throw A.f(A.F(c+a2,b,b))
p=0
o=0
if(q===48){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n>=48&&n<=57}else n=!1
if(n)throw A.f(A.F("Leading zero in number at "+a2,b,b))}else while(r<a1){if(!(r<a3))return A.a(a0,r)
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
if(o<15){p=p*10+m;++j}else l=!0;++o;++i}if(i===r)throw A.f(A.F("Invalid fraction at "+a2,b,b))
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
if(!n)break;++i}if(i===r)throw A.f(A.F("Invalid exponent at "+a2,b,b))
r=i
k=!0
l=!0}d.d=r
if(!k&&!l){if(s&&p===0)return-0.0
return s?-p:p}if(l){h=A.eo(a0,a2,r)
if(k){g=A.lI(h)
if(!isFinite(g))throw A.f(A.F(a+a2,b,b))
return g}f=A.kI(h,b)
if(f!=null)return f
e=A.lI(h)
if(!isFinite(e))throw A.f(A.F(a+a2,b,b))
return e}if(j===0)g=p
else{if(!(j<16))return A.a(B.p,j)
g=p/B.p[j]}return s?-g:g},
fT(){var s,r,q,p=this,o=null,n=p.a,m=p.b,l=++p.d
for(s=n.length,r=l;r<m;){if(!(r>=0&&r<s))return A.a(n,r)
q=n[r]
if(q===34){p.d=r+1
return}if(q===92){p.dl(l-1)
return}if(q<32)throw A.f(A.F(u.f+r,o,o));++r}throw A.f(A.F("Unterminated string at "+l,o,o))},
dn(a,b){var s,r,q,p,o,n,m=this,l=null,k=m.a,j=m.b,i=++m.d
for(s=k.length,r=i,q=!0;r<j;){if(!(r>=0&&r<s))return A.a(k,r)
p=k[r]
if(p===34){m.d=r+1
o=r-i
if(o===0)return""
if(a&&q){n=b?A.nr(k,i,o):A.nq(k,i,o)
if(n!=null)return n}if(q)return A.eo(k,i,r)
s=t.L.a(A.es(k,i,r))
return new A.eN(!1).d1(s,0,l,!0)}if(p===92)return m.dl(i-1)
if(p<32)throw A.f(A.F(u.f+r,l,l))
if(p>=128)q=!1;++r}throw A.f(A.F("Unterminated string at "+i,l,l))},
dm(a){return this.dn(a,!1)},
dl(a){var s,r,q=null,p=this.a,o=this.b,n=a+1
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r===92){n+=2
continue}if(r===34){s=n+1
this.d=s
s=t.L.a(A.es(p,a,s))
return A.D(B.v.e1(new A.eN(!1).d1(s,0,q,!0),q))}++n}throw A.f(A.F("Unterminated escaped string at "+a,q,q))},
fv(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===114){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}if(m){p.d=n
return!0}throw A.f(A.F("Invalid token at "+o,null,null))},
fq(){var s,r,q,p=this,o=p.d,n=o+5,m=!1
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
return!1}throw A.f(A.F("Invalid token at "+o,null,null))},
fs(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===108}}}if(m){p.d=n
return null}throw A.f(A.F("Invalid token at "+o,null,null))}}
A.fG.prototype={}
A.e2.prototype={
H(a,b){var s
if(b==null)return!1
if(this!==b)s=b instanceof A.e2&&A.iQ(b)===A.iQ(this)&&b.a===this.a
else s=!0
return s},
gX(a){return A.ef(A.iQ(this),this.a,B.l,B.l)}}
A.f6.prototype={
fU(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.w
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
if(p){B.a.n(b,a,$.kd())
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
p=A.dd(j+p)
h=m+1
if(!(h<q))return A.a(r,h)
h=A.dd(i+r[h])
if(!(n>=0&&n<k))return A.a(l,n)
g=l[n]
f=m+2
if(!(f<q))return A.a(r,f)
f=A.dd(g+r[f])
e=n+1
if(!(e<k))return A.a(l,e)
e=l[e]
k=m+3
if(!(k<q))return A.a(r,k)
e=new Float32Array(A.b6(A.h([j,i,p,h,f,A.dd(e+r[k]),g,e],t.n)))
q=new A.dH(e,new Float32Array(129))
q.eC(l,o,n,r,m)
B.a.n(b,a,q)
return q}B.a.n(b,a,$.kd())
return c},
cq(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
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
A.R.prototype={
gb7(){var s=this.a
s=s==null?null:s.length
return s==null?this.d.length:s},
m(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=b7.a
if(b8!=null)return b8
if(b9===b7.w)return b7.d
b7.w=b9
s=b7.b
r=s.a
q=s.e
p=s.c
b8=b7.d
o=b8.length
if(b9<B.f.ga2(r)){B.d.A(b8,0,o,q)
return b8}if(b9>=B.f.gae(r)){B.d.P(b8,0,o,q,(r.length-1)*p)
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
a3=s.fU(n)
if(m)n=a3==null&&a1>1
else n=!0
a4=n?a:s.cq(a0,a)
if(a3!=null)a3.eq(isNaN(a4)?0:B.c.F(a4,0,1),b8)
else if(b7.f){a5=isNaN(a4)?0:B.c.F(a4,0,1)
for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){k=h+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=$.lW()
k=B.b.F(B.c.M(k*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
a7=g[k]
k=d+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=B.b.F(B.c.M(q[k]*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
k=A.fD(a7+(g[k]-a7)*a5)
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
b8[a6]=b5+(k-b5)*a4}}else for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){b6=s.cq(a0+4*B.b.Z(a6,a1),a)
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
k=A.de(k,q[a9],a4)
m&2&&A.c(b8)
b8[a6]=k
k=b0+1
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+1
if(!(g<n))return A.a(q,g)
b8[a6+1]=A.de(k,q[g],a4)
g=b0+2
if(!(g<n))return A.a(q,g)
g=q[g]
k=a9+2
if(!(k<n))return A.a(q,k)
b8[a6+2]=A.de(g,q[k],a4)
k=b0+3
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+3
if(!(g<n))return A.a(q,g)
b8[a6+3]=A.de(k,q[g],a4)
a6+=4
b0+=4
a9+=4}for(;a6<o;++a6,++b0,++a9){if(!(b0>=0&&b0<n))return A.a(q,b0)
k=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=A.de(k,q[a9],a4)
m&2&&A.c(b8)
b8[a6]=k}}else for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){b6=s.cq(a0+4*B.b.Z(a6,a1),a)
k=h+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=d+a6
if(!(g>=0&&g<n))return A.a(q,g)
g=A.de(k,q[g],b6)
m&2&&A.c(b8)
b8[a6]=g}return b8}}
A.dH.prototype={
eC(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.length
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
j=A.dd(j+(isFinite(k)?k:0))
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
return A.dd(n*n*n*s+r*n*a*q+r*a*a*p+a*a*a*m[o])},
eq(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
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
o=B.d.gae(s)*a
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
A.dk.prototype={
e2(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=J.T(i)
switch(A.j(A.Z(h.h(i,0)))){case 0:s=h.h(i,1)==null?null:A.D(h.h(i,1))
r=A.j(A.Z(h.h(i,2)))
r=new A.dF([0,A.ax(h.h(i,3)),s,0,r])
i=r
break
case 1:s=A.D(h.h(i,1))
i=new A.c2([1,t.w.a(h.h(i,2)),s,A.ax(h.h(i,3))])
break
case 2:s=A.j(A.Z(h.h(i,1)))
r=A.D(h.h(i,2))
q=A.D(h.h(i,3))
p=A.Z(h.h(i,4))
o=A.j(A.Z(h.h(i,5)))
n=A.j(A.Z(h.h(i,6)))
m=A.j(A.Z(h.h(i,7)))
l=A.j(A.Z(h.h(i,8)))
n=new A.dy([2,q,r,p,o,m,A.ax(h.h(i,9)),s,l,n])
i=n
break
case 5:s=A.j(A.Z(h.h(i,1)))
r=A.D(h.h(i,2))
q=A.D(h.h(i,3))
p=A.j(A.Z(h.h(i,4)))
o=A.j(A.Z(h.h(i,5)))
n=A.Z(h.h(i,6))
m=A.Z(h.h(i,7))
l=A.j(A.Z(h.h(i,8)))
k=A.j(A.Z(h.h(i,9)))
j=A.j(A.Z(h.h(i,10)))
l=new A.dz([5,q,r,m,k,A.ax(h.h(i,11)),s,n,o,p,j,l])
i=l
break
case 4:i=B.ap
break
default:i=A.C(B.T)}return i}}
A.j6.prototype={
$3(a,b,c){var s=$.a1,r=$.cG
return new A.aL(this.a.gcr()-a,s-b.a-c,r-b.b)},
$S:72}
A.j5.prototype={
$1(a){var s,r=this.b
if(r.gt().length<a){s=Math.max(65536,r.gt().length)
while(s<a)s*=2
this.a.a=0
r.al(s,0)}},
$S:18}
A.j7.prototype={
$1(a){return A.es(this.a.gt(),0,a)},
$S:74}
A.j8.prototype={
$1(a){var s=this,r=s.b,q=r.gt()
if(q.length<=262144){s.a.a=0
return}if(a<=65536){q=s.a
if(++q.a>=16){q.a=0
r.al(65536,0)}}else s.a.a=0},
$S:18}
A.jf.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n=this.a,m=n.D(0,a)
if(m==null)return
n.n(0,a,m)
n=this.b
s=n.h(0,a)
r=(s==null?0:s)+1
n.n(0,a,r)
n=this.c
q=n.h(0,a)
if(q==null){q=A.a_(t.N,t.B)
n.n(0,a,q)}p=d?1:c
o=q.h(0,b)
q.n(0,b,new A.dC(r,o==null?p:Math.max(o.b,p)))
if(q.gp(q)>1)q.b6(0,new A.jg(b,r))},
$S:19}
A.jg.prototype={
$2(a,b){A.D(a)
t.B.a(b)
return a!==this.a&&this.b-b.a>32},
$S:76}
A.ja.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n,m=this,l=m.a
if(!l.aC(a))return
s=m.b
r=s.h(0,a)
if(r!=null&&r.gaI(r))for(q=r.ge4(),q=q.gG(q),p=m.c;q.u();){o=q.gC()
if(!p.e9(o.a,o.b.b))return}else{q=d?1:c
if(!m.c.e9(b,q))return}s.D(0,a)
m.d.D(0,a)
n=l.D(0,a)
if(n==null)return
m.e.cE(n)},
$S:19}
A.j9.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.D(0,a)
if(j!=null)l.b.cE(j)
s=l.c
s.D(0,a)
r=l.d
r.D(0,a)
l.e.D(0,a)
for(q=l.b,p=A.o(k).i("a3<1>");k.a>=24;){o=new A.a3(k,p).gG(0)
if(!o.u())A.C(A.aT())
n=o.gC()
m=k.D(0,n)
m.toString
s.D(0,n)
r.D(0,n)
q.cE(m)}k.n(0,a,b)},
$S:77}
A.je.prototype={
$2(a,b){var s=this.a.h(0,b),r=s==null?new A.dD(3,b,a):new A.c1(1,s,a)
this.b.ao(r)},
$S:78}
A.jb.prototype={
$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2=this,f3=null
try{c4={}
c5=f4>=0
if(c5&&0!==f5){f2.a.ao(new A.cy(5,g1,f2.b.at))
return}s=g3>1?1:0
c6=s
if(typeof c6!=="number")return A.v(c6)
r=g3*f9+(g3-1)*c6
c6=r
if(typeof c6!=="number")return A.v(c6)
q=g6*c6
p=g6*f9
o=null
n=null
o=null
n=null
f2.c.$1(q)
c6=s
if(typeof c6!=="number")return c6.ba()
if(c6>0){m=1
c6=f2.d
c7=t.a
for(;;){c8=m
if(typeof c8!=="number")return c8.an()
if(!(c8<g3))break
c8=m
c9=s
if(typeof c9!=="number")return A.v(c9)
if(typeof c8!=="number")return c8.W()
l=(c8*(f9+c9)-1)*g6
c8=c6.c
if(c8!=null){c9=c7.a(A.p($.k.memory).buffer)
d0=c6.b
c8=new Uint32Array(c9,c8,d0)}else{c8=c6.d
c8.toString}c9=l
if(typeof c9!=="number")return c9.am()
B.k.aj(c8,l,c9+g6,0)
c8=m
if(typeof c8!=="number")return c8.am()
m=c8+1}}k=0
c4.a=0
c4.b=-1
j=0
i=0
h=0
c6=f2.b
c4.c=c6.w
c4.d=2654435769
c4.e=2246822507
g=new A.jc(c4,g3)
f=null
e=null
f2.e.$4$poster(f6,f7,g5,g0);++c6.ay
try{d=0
c7=f2.x
c8=f2.y
c9=f2.z
d1=f2.Q
d2=!g0
d3=f2.r
d4=f2.d
d5=0!==f5
d6=t.a
d7=g5>1
d8=t.S
for(;;){d9=d
if(typeof d9!=="number")return d9.an()
if(!(d9<g3))break
A:{if(c5&&d5){f2.a.ao(new A.cy(5,g1,c6.at))
f2.f.$1(q)
return}d9=d
if(typeof d9!=="number")return A.v(d9)
c=A.pl(g4+d9,g5,f8)
d9=d
e0=s
if(typeof e0!=="number")return A.v(e0)
if(typeof d9!=="number")return d9.W()
b=d9*(f9+e0)
e0=b
if(typeof e0!=="number")return e0.W()
a=e0*g6
a0=d4.ev(0,a,p)
e0=a0
d9=e0.c
if(d9!=null){e1=d6.a(A.p($.k.memory).buffer)
d0=e0.b
d9=new Uint32Array(e1,d9,d0)}else{d9=e0.d
d9.toString}a1=A.es(d9,0,f3)
a2=c6.bL(a1,f7,c,f9,g0,g5,g6)
if(a2){++c4.a
g.$2(c6.ch,c6.CW)
break A}if(f==null)f=d3.D(0,f6)
if(f==null){f2.w.$2(g1,f6)
return}d3.n(0,f6,f)
e2=!1
if(d2)if(d7){d9=f.a.d
d9===$&&A.ac()
if(Math.abs(g2-d9)<1e-9){d9=c
if(typeof d9!=="number")return d9.b8()
if(d9>=0){d9=c
if(typeof d9!=="number")return d9.an()
d9=d9<g5}else d9=e2}else d9=e2
e2=d9}a3=e2
if(a3){d9=f
e0=A.j(c)
e3=d9.a.dW(e0,g5)}else e3=c
a4=e3
if(!J.l(a4,c)){a5=new A.jd(c4,c6,f7,g6,f9,g5,g0,a4,c,g,c7)
d9=e
a6=d9==null?f3:J.V(d9,a4)
if(a6!=null){d9=d4.c
if(d9!=null){e0=d6.a(A.p($.k.memory).buffer)
d0=d4.b
d9=new Uint32Array(e0,d9,d0)}else{d9=d4.d
d9.toString}e0=a
e1=p
if(typeof e0!=="number")return e0.am()
if(typeof e1!=="number")return A.v(e1)
e4=d4.c
if(e4!=null){e5=d6.a(A.p($.k.memory).buffer)
d0=d4.b
e4=new Uint32Array(e5,e4,d0)}else{e4=d4.d
e4.toString}B.k.P(d9,a,e0+e1,e4,a6)
a5.$1(a1)
break A}if(c6.bL(a1,f7,a4,f9,g0,g5,g6)){d9=e
if(d9==null){e6=A.a_(d8,d8)
e=e6
d9=e6}J.kl(d9,a4,a)
a5.$1(a1)
break A}}d9=a4
if(typeof d9!=="number")return A.v(d9)
a7=g2+d9
d9=a0
d9.toString
a8=d9
a9=c8.gcr()
b0=new A.cw($.a1,$.cG)
b1=0
A.lB(f.a,a7,a8,g6,f9,c9,f3)
b2=d1.$3(a9,b0,b1)
d9=j
e0=b2.a
if(typeof d9!=="number")return d9.am()
j=d9+e0
e0=i
d9=b2.b
if(typeof e0!=="number")return e0.am()
i=e0+d9
d9=h
e0=b2.c
if(typeof d9!=="number")return d9.am()
h=d9+e0
e0=k
if(typeof e0!=="number")return e0.am()
k=e0+1
b3=null
e0=a0
d9=e0.c
if(d9!=null){e1=d6.a(A.p($.k.memory).buffer)
d0=e0.b
d9=new Uint32Array(e1,d9,d0)}else{d9=e0.d
d9.toString}b3=A.es(d9,0,f3)
if(a3){d9=e
if(d9==null){e6=A.a_(d8,d8)
e=e6
d9=e6}J.kl(d9,a4,a)}b4=c6.bO(f7,a4,f9,g0,c7,b3,g5,g6)
if(b4.a[2]>c4.b)c4.b=b4.a[2]
if(!J.l(a4,c)){b5=c6.bu(f7,a4,f9,g0,c,g5,g6)
if(b5.a[1]>c4.b)c4.b=b5.a[1]}g.$2(b4.a[3],b4.a[4])}d9=d
if(typeof d9!=="number")return d9.am()
d=d9+1}}finally{c6.hi()}b6=null
b7=f2.as.$1(q)
b6=new Uint8Array(A.b6(b7))
b8=null
b9=null
if(!c4.c){b8=0
b9=0}else{e7=c4.d
e8=c4.e
if(g3===1){b8=e7
b9=e8}else{e9=e7^g3
f0=e8+A.K(g3,2654435761)>>>0
e9=A.K((e9^e9>>>15)>>>0,2246822519)
e9=(e9^e9>>>13)>>>0
f0=A.K((f0^f0>>>16)>>>0,3266489917)
f0=(f0^f0>>>15)>>>0
c0=new A.U(e9,e9===0&&f0===0?1:f0)
c1=null
c2=null
c1=c0.a
c2=c0.b
b8=c1
b9=c2}}c1=k
c2=c4.a
c5=c4.b
c6=c6.at
c7=j
c8=i
c9=h
d1=q
if(typeof d1!=="number")return d1.W()
f2.a.ao(new A.dB([4,c2,c5,f7,b8,b9,c9,c8,b6,c7,g1,g3,r,g4,g6,d1*4,c1,c6]))
f2.f.$1(q)
f2.at.$4$poster(f6,f7,g5,g0)}catch(f1){c3=A.ao(f1)
f2.a.ao(new A.c1(1,J.bO(c3),g1))}},
$S:79}
A.jc.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this.a
if(!l.c)return
if(this.b===1){l.d=a
l.e=b}else if(a===0&&b===0)l.c=!1
else{p=l.d
o=l.e
n=A.jk(A.K((p^a)>>>0,2246822519),13)
m=A.jk(A.K((o^b)>>>0,3266489917),17)
n=A.K(n+m>>>0,668265263)
s=new A.U(n,A.K((m^n>>>16)>>>0,374761393))
r=null
q=null
r=s.a
q=s.b
l.d=r
l.e=q}},
$S:7}
A.jd.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=r.f,l=r.r,k=r.x,j=q.bu(p,r.w,n,l,k,m,o)
if(j.a[0]){q=r.a
if(j.a[1]>q.b)q.b=j.a[1];++q.a
r.y.$2(j.a[2],j.a[3])}else{s=q.bO(p,k,n,l,r.z,a,m,o)
q=r.a
if(s.a[2]>q.b)q.b=s.a[2];++q.a
r.y.$2(s.a[3],s.a[4])}},
$S:80}
A.j3.prototype={
$1(i3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1=this,i2=null
A:{if(i3==null){b1=i1.b
b1.cm()
b1.dY()
i1.c.j(0)
i1.d.j(0)
i1.e.j(0)
i1.f.a0()
i1.r.a0()
b1=i1.a
b2=b1.d
if(b2!=null)b2.a0()
b1.d=null
i1.w.a.cl()
A.p(v.G.self).close()
return}b3=t.am.b(i3)
b4=i2
b5=i2
b6=i2
b7=i2
b1=!1
if(b3){b2=i3.a
b8=b2[0]
if(0===b8){b9=b2[2]
if(t.dk.b(b9)){A.i8(b9)
c0=b2[3]
if(A.n(c0)){A.j(c0)
c1=b2[4]
if(A.n(c1)){A.j(c1)
c2=b2[1]
b1=A.aP(c2)
if(b1){A.ax(c2)
b7=c2}b6=c1}b5=c0}b4=b9}}}else b8=i2
if(b1){b1=i1.b
b1.b=A.j(b6)
b1.fn(0)
b1.shF(b5)
b1.sh9(b7)
b1.es(b4)
break A}c3=t.hh.b(i3)
c4=i2
c5=i2
c6=!1
if(c3){if(b3)b1=b8
else{b8=A.N()
b1=b8
b3=!0}c4=1===b1
b1=c4
if(b1){c5=A.N()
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
c6=c7}s=A.D(b2)
b2=i3.a
c8=b2[1]
c9=t.p
if(c9.b(c8)){r=c9.a(c8)
d0=b2[3]
b1=A.aP(d0)
if(b1)q=A.ax(d0)}}}}if(b1){try{p=null
if(J.ap(r)>=2&&J.V(r,0)===31&&J.V(r,1)===139)throw A.f(B.N)
p=r
b1=s
b2=p
c9=A.jI(new A.e2(q))
d1=A.oJ(b2)
d2=new Float32Array(256)
d3=new Float64Array(64)
d4=b2.length
d5=new A.hN(b2,d4,!d1,d2,d3)
if(d4>=3&&b2[0]===239&&b2[1]===187&&b2[2]===191)d5.d=3
d5.T()
d6=d5.c6(i2)
d5.T()
b2=d5.d
if(b2!==d4)A.C(A.F("Unexpected trailing character at "+b2,i2,i2))
if(!t.P.b(d6))A.C(B.U)
b2=$.kj()
b2.$ti.i("1?").a(d1)
b2.a.set(d6,d1)
c9.h8(d6)
i1.x.$2(b1,new A.cn(c9))}catch(d7){o=A.ao(d7)
b1=i1.y
if(b1.a>=24)b1.D(0,new A.a3(b1,A.o(b1).i("a3<1>")).ga2(0))
b1.n(0,s,J.bO(o))}break A}d8={}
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
if(e1){A.j(d9)
d8.c=d9
e0=d4[2]
if(typeof e0=="string"){A.D(e0)
d8.b=e0
if(c6)b2=c5
else{c5=d4[1]
b2=c5
c6=c7}if(typeof b2=="string"){if(c6)b2=c5
else{c5=d4[1]
b2=c5
c6=c7}A.D(b2)
d8.a=b2
f1=d4[3]
if(typeof f1=="number"){n=A.Z(f1)
f2=d4[4]
e3=A.n(f2)
if(e3){m=A.j(f2)
e2=d4[9]
e5=A.n(e2)
if(e5){A.j(e2)
l=e2
e4=d4[5]
e7=A.n(e4)
if(e7){A.j(e4)
k=e4
e6=d4[8]
e9=A.n(e6)
if(e9){A.j(e6)
d8.e=e6
e8=d4[6]
b1=A.aP(e8)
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
if(typeof b1!=="number")return b1.W()
if(typeof d4!=="number")return A.v(d4)
j=b1*d4
d4=j
if(typeof d4!=="number")return d4.aL()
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
f=new A.j4(d8,i1.w,b1,i,i1.at,j,i1.ax)
if(g){f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(h,-1,b1.ch,b1.CW,0,0,0,!1)
return}b2=i1.c
e=b2.D(0,c9)
if(e==null){i1.ay.$2(d8.c,d8.a)
return}b2.n(0,d8.a,e)
f6=!1
if(!d8.d)if(d8.e>1){b2=e.a
if(b2.gB()||b2.ay!=null){b2=n
c9=m
if(typeof b2!=="number")return b2.ac()
if(typeof c9!=="number")return A.v(c9)
d2=e.a.d
d2===$&&A.ac()
if(Math.abs(b2-c9-d2)<1e-9){b2=m
if(typeof b2!=="number")return b2.b8()
if(b2>=0){b2=m
c9=d8.e
if(typeof b2!=="number")return b2.an()
c9=b2<c9
b2=c9}else b2=f6}else b2=f6}else b2=f6
f6=b2}d=f6
if(d){b2=m
c9=d8.e
A.j(b2)
f7=e.a.dW(b2,c9)}else f7=m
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
if(typeof c9!=="number")return A.v(c9)
f8=b2+c9}else f8=n
a1=f8
a2=i1.ch.gcr()
a3=new A.cw($.a1,$.cG)
a4=0
b2=l
c9=k
A.lB(e.a,a1,i1.r,b2,c9,i1.f,i2)
a5=i1.CW.$3(a2,a3,a4)
a6=null
a6=d4.$1(j)
d4=d8.b
c9=l
b2=k
d2=d8.e
a7=b1.bO(d4,c,b2,d8.d,i1.cx,a6,d2,c9)
a8=a7.a[2]
if(!J.l(c,m)){b2=d8.b
c9=l
d2=k
d3=d8.e
a9=b1.bu(b2,c,d2,d8.d,m,d3,c9)
b1=a9.a[1]
b2=a8
if(typeof b2!=="number")return A.v(b2)
if(b1>b2)a8=a9.a[1]}b1=a6
b2=a8
c9=a5.a
d2=a5.b
d3=a5.c
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a7.a[3],a7.a[4],d3,d2,c9,!0)}catch(d7){b0=A.ao(d7)
i1.w.ao(new A.c1(1,J.bO(b0),d8.c))}break A}f9=i2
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
f0=h5}A.j(b2)
if(e1)c9=e0
else{e0=i3.a[2]
c9=e0
e1=h6}if(typeof c9=="string"){if(e1)c9=e0
else{e0=i3.a[2]
c9=e0
e1=h6}A.D(c9)
if(c6)d2=c5
else{c5=i3.a[1]
d2=c5
c6=c7}g0=typeof d2=="string"
if(g0){if(c6)d2=c5
else{c5=i3.a[1]
d2=c5
c6=c7}A.D(d2)
d3=i3.a
f9=d3[9]
g2=A.n(f9)
if(g2){A.j(f9)
g1=d3[8]
g4=A.n(g1)
if(g4){A.j(g1)
g3=d3[7]
g6=typeof g3=="number"
if(g6){A.Z(g3)
g5=d3[3]
if(typeof g5=="number"){A.Z(g5)
if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}if(A.n(d4)){if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}A.j(d4)
if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}if(A.n(f3)){if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}A.j(f3)
if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}if(A.n(f4)){if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}A.j(f4)
if(e9)b1=e8
else{e8=d3[5]
b1=e8
e9=i0}b1=A.aP(b1)
if(b1){if(e9)d3=e8
else{e8=d3[5]
d3=e8
e9=i0}A.ax(d3)
h4=d3}h3=f4}k=f3}l=d4}h2=g5}h1=g3}h0=g1}g9=f9}s=d2}g8=c9}g7=b2}}}if(b1){i1.cy.$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(-1,0,s,g8,h2,k,h4,g7,h1,h0,g9,h3,l)
break A}if(t.bx.b(i3)){h6=!0
if(b3)b1=b8
else{b8=A.N()
b1=b8
b3=!0}if(6===b1){if(f0)b1=d9
else{d9=A.N()
b1=d9
f0=!0}if(A.n(b1)){A.j(f0?d9:A.N())
if(e1)b1=e0
else{e0=A.N()
b1=e0
e1=h6}if(typeof b1=="string"){if(e1)b1=e0
else{e0=A.N()
b1=e0
e1=h6}A.D(b1)
if(c6)b1=c5
else{c5=A.N()
b1=c5
c6=!0}if(typeof b1=="string"){A.D(c6?c5:A.N())
if(g0)b1=f9
else{f9=A.N()
b1=f9
g0=!0}if(A.n(b1)){A.j(g0?f9:A.N())
if(g2)b1=g1
else{g1=A.N()
b1=g1
g2=!0}if(A.n(b1)){A.j(g2?g1:A.N())
if(g4)b1=g3
else{g3=A.N()
b1=g3
g4=!0}if(typeof b1=="number"){A.Z(g4?g3:A.N())
if(g6)b1=g5
else{g5=A.N()
b1=g5
g6=!0}if(typeof b1=="number"){A.Z(g6?g5:A.N())
if(e3)b1=e2
else{e2=A.N()
b1=e2
e3=!0}if(A.n(b1)){A.j(e3?e2:A.N())
if(e5)b1=e4
else{e4=A.N()
b1=e4
e5=!0}if(A.n(b1)){A.j(e5?e4:A.N())
if(e7)b1=e6
else{e6=A.N()
b1=e6
e7=!0}if(A.n(b1)){A.j(e7?e6:A.N())
if(e9)b1=e8
else{e8=A.N()
b1=e8
e9=!0}if(A.aP(b1)){A.ax(e9?e8:A.N())
A.N()}}}}}}}}}}}}}g8=i2
b1=!1
if(t.bn.b(i3)){if(b3)b2=b8
else{b8=A.N()
b2=b8
b3=!0}if(3===b2){if(e1)b1=e0
else{e0=A.N()
b1=e0
e1=!0}b1=typeof b1=="string"
if(b1)g8=A.D(e1?e0:A.N())}}if(b1){b1=i1.b
b1.he(g8)
b1.hl(g8)
for(b2=i1.d,b2=new A.as(b2,b2.r,b2.e,A.o(b2).i("as<2>"));b2.u();)b2.d.D(0,g8)
i1.w.ao(new A.cx(2,g8,b1.at))
break A}if(t.dn.b(i3))b1=4===(b3?b8:i3.a)
else b1=!1
if(b1){b1=i1.b
b1.dY()
b1.cm()
b1.cO()
i1.c.j(0)
i1.d.j(0)
i1.e.j(0)
i1.y.j(0)
b2=i1.f
b2.eh()
b2.el(!0)
b2=i1.cx
b2.c=0
if(b2.b.length>131072)b2.b=new Uint8Array(131072)
i1.a.a=0
b2=i1.r
if(b2.gt().length>65536)b2.al(65536,0)
i1.w.ao(new A.cx(2,"",b1.at))}}},
$S:81}
A.j4.prototype={
$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(a,b,c,d,e,f,g,h){var s=this,r=new Uint8Array(A.b6(a)),q=s.c.at,p=s.a
s.b.ao(new A.dA([0,b,p.b,c,d,e,f,r,g,p.c,s.d,h,q]))
s.e.$1(s.f)
s.r.$4$poster(p.a,p.b,p.e,p.d)},
$S:82}
A.iY.prototype={
eo(b9){var s=0,r=A.ik(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$$1=A.iJ(function(c0,c1){if(c0===1){p.push(c1)
s=q}for(;;)switch(s){case 0:q=3
a7=o.a
s=!a7.a?6:8
break
case 6:a8=b9.a
a9=J.T(a8)
if(A.j(A.Z(a9.h(a8,0)))!==-1)throw A.f(B.M)
q=10
s=13
return A.c4(A.eT(A.p(A.p(v.G.self).fetch(A.D(a9.h(a8,1)))),t.m),$async$$1)
case 13:n=c1
s=A.ax(n.ok)?14:15
break
case 14:b7=A
b8=A
s=17
return A.c4(A.eT(A.p(n.arrayBuffer()),t.a),$async$$1)
case 17:s=16
return A.c4(b7.iU(b8.jz(c1,0,null)),$async$$1)
case 16:case 15:q=3
s=12
break
case 10:q=9
b4=p.pop()
s=12
break
case 9:s=3
break
case 12:A.po(o.b)
a7.a=!0
m=null
l=null
a7=$.k
k=A.iN([-2,a7!=null])
m=k.a
l=k.b
A.p(v.G.self).postMessage(m,l)
s=7
break
case 8:j=b9.e2()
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
a8=b1}b=A.D(a8)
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
a8=b3}if(A.aP(a8)){if(c)a7=d
else{c=!0
b3=i.a[3]
d=b3
a7=b3}a0=A.ax(a7)
a7=J.ap(a)>=2&&J.V(a,0)===31&&J.V(a,1)===139}}}}s=a7?18:19
break
case 18:q=21
s=24
return A.c4(A.eO(a,16777216),$async$$1)
case 24:a1=c1
j=new A.c2([1,a1,b,a0])
q=3
s=23
break
case 21:q=20
b5=p.pop()
a2=A.ao(b5)
j=new A.c2([1,new Uint8Array(A.b6(B.J.ha("!gzip:"+A.A(a2)))),b,a0])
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
a6=A.iN([-3,A.A(a3)])
a4=a6.a
a5=a6.b
A.p(v.G.self).postMessage(a4,a5)
s=5
break
case 2:s=1
break
case 5:return A.ia(null,r)
case 1:return A.i9(p.at(-1),r)}})
return A.ib($async$$1,r)},
$1(a){return this.eo(a)},
$S:83}
A.iX.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
A.p(a)
try{m=t.a6.a(a.data)
s=new A.dk(m)
l=this.a
k=!1
if(l.a)if(A.j(A.Z(J.V(s.a,0)))===1){j=t.w
if(j.a(J.V(s.a,2)).length>=2){i=j.a(J.V(s.a,2))
if(0>=i.length)return A.a(i,0)
if(i[0]===31){j=j.a(J.V(s.a,2))
if(1>=j.length)return A.a(j,1)
j=j[1]===139}else j=k}else j=k
k=j}r=k
if(!l.a||l.b>0||r){++l.b
l.c=l.c.hS(new A.iW(l,this.b,s),t.H)
return}this.c.a.l(0,s.e2())}catch(h){q=A.ao(h)
p=null
o=null
n=A.iN([-3,A.A(q)])
p=n.a
o=n.b
A.p(v.G.self).postMessage(p,o)}},
$S:84}
A.iW.prototype={
$1(a){var s=0,r=A.ik(t.H),q=1,p=[],o=[],n=this
var $async$$1=A.iJ(function(b,c){if(b===1){p.push(c)
s=q}for(;;)switch(s){case 0:q=2
s=5
return A.c4(n.b.$1(n.c),$async$$1)
case 5:o.push(4)
s=3
break
case 2:o=[1]
case 3:q=1;--n.a.b
s=o.pop()
break
case 4:return A.ia(null,r)
case 1:return A.i9(p.at(-1),r)}})
return A.ib($async$$1,r)},
$S:85}
A.h9.prototype={
ao(a){var s=A.p1(a)
A.p(v.G.self).postMessage(s.a,s.b)}};(function aliases(){var s=J.bv.prototype
s.eA=s.v})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u
s(J,"ok","mL",86)
r(A,"ox","n1",3)
q(A,"oS","nl",5)
q(A,"oT","nm",5)
q(A,"oU","nn",5)
r(A,"lF","oN",0)
s(A,"oW","oB",10)
r(A,"oV","oA",0)
p(A.I.prototype,"geX","eY",10)
q(A,"k9","dR",1)
var m
o(m=A.eD.prototype,"ghT","E",44)
o(m,"gbc","cQ",45)
o(m,"ghf","hg",46)
o(m,"ghC","hD",47)
o(m,"ghz","cB",48)
p(m=A.a9.prototype,"gh5","q",68)
n(m,"ghh","a1",0)
q(A,"pp","aI",58)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.e,null)
q(A.e,[A.jq,J.e4,A.da,J.bP,A.fP,A.Q,A.bt,A.fu,A.m,A.bT,A.cW,A.dh,A.dj,A.aq,A.J,A.dq,A.bh,A.fE,A.fj,A.cO,A.dI,A.z,A.f8,A.cV,A.as,A.cU,A.e7,A.ds,A.cq,A.fQ,A.i2,A.ed,A.aU,A.eE,A.i0,A.hY,A.ew,A.aA,A.ez,A.bl,A.I,A.ex,A.dc,A.dJ,A.ey,A.dm,A.bC,A.eA,A.aX,A.eJ,A.fI,A.eH,A.bo,A.L,A.dY,A.e_,A.i5,A.eN,A.eg,A.db,A.ha,A.ag,A.aH,A.aj,A.eK,A.fv,A.co,A.e1,A.fi,A.e0,A.hR,A.c0,A.eI,A.f_,A.f9,A.aC,A.be,A.b0,A.fd,A.hW,A.fl,A.cn,A.fo,A.dr,A.af,A.bW,A.d,A.bB,A.hb,A.hT,A.eD,A.bm,A.M,A.aM,A.bG,A.cu,A.c3,A.ae,A.hG,A.eC,A.a7,A.Y,A.aw,A.dp,A.aD,A.bu,A.a9,A.av,A.f2,A.ck,A.hN,A.e2,A.f6,A.R,A.dH,A.dk,A.h9])
q(J.e4,[J.cQ,J.cS,J.cT,J.cg,J.ch,J.cf,J.bR])
q(J.cT,[J.bv,J.w,A.bx,A.d3])
q(J.bv,[J.eh,J.cp,J.ba])
r(J.e5,A.da)
r(J.f3,J.w)
q(J.cf,[J.cR,J.e6])
q(A.Q,[A.bc,A.bj,A.e8,A.eu,A.el,A.cL,A.eB,A.aQ,A.df,A.et,A.bz,A.dZ])
q(A.bt,[A.dW,A.dX,A.eq,A.iR,A.iT,A.fL,A.fK,A.ic,A.hA,A.fw,A.fb,A.j1,A.j2,A.ij,A.iC,A.ie,A.h6,A.h7,A.fU,A.fT,A.h1,A.fZ,A.fX,A.fY,A.h4,A.h3,A.fW,A.h5,A.io,A.i7,A.il,A.im,A.i_,A.h8,A.hL,A.hJ,A.hK,A.hM,A.hC,A.hE,A.hF,A.hD,A.hP,A.hO,A.hX,A.fB,A.fy,A.fA,A.j6,A.j5,A.j7,A.j8,A.jf,A.ja,A.jb,A.jd,A.j3,A.j4,A.iY,A.iX,A.iW])
q(A.dW,[A.j_,A.fm,A.fM,A.fN,A.hZ,A.hs,A.hw,A.hv,A.hu,A.ht,A.hz,A.hy,A.hx,A.fx,A.hV,A.hU,A.fO,A.hQ,A.fJ,A.it,A.i4,A.i3,A.fg,A.ff,A.h0,A.fR,A.fS,A.hp,A.hq,A.hj,A.hk,A.hl,A.hm,A.hn,A.ho,A.hd,A.hf,A.he,A.hr,A.hc,A.hh,A.hg,A.hi])
q(A.m,[A.u,A.bU,A.dg,A.di,A.ev])
q(A.u,[A.ad,A.a3,A.bS,A.bd])
r(A.cN,A.bU)
q(A.ad,[A.a0,A.eG])
q(A.J,[A.cv,A.an,A.bE,A.b3])
r(A.dx,A.cv)
q(A.an,[A.dy,A.dz,A.dA,A.dB,A.bp,A.cz,A.c2,A.dE,A.cA,A.dF,A.bF])
q(A.bE,[A.U,A.cw,A.dC])
q(A.b3,[A.aL,A.dD,A.cx,A.c1,A.cy])
q(A.bh,[A.cM,A.dG])
r(A.S,A.cM)
r(A.d6,A.bj)
q(A.eq,[A.em,A.cd])
r(A.eM,A.cL)
q(A.z,[A.bb,A.eF])
q(A.dX,[A.f4,A.iS,A.id,A.iK,A.hB,A.fa,A.fc,A.hI,A.iv,A.iw,A.ix,A.iy,A.iz,A.iA,A.iu,A.iB,A.fp,A.fq,A.fr,A.fs,A.ir,A.iq,A.fV,A.h_,A.h2,A.jg,A.j9,A.je,A.jc])
r(A.ah,A.bb)
r(A.ci,A.bx)
q(A.d3,[A.ea,A.ai])
q(A.ai,[A.dt,A.dv])
r(A.du,A.dt)
r(A.d1,A.du)
r(A.dw,A.dv)
r(A.d2,A.dw)
q(A.d1,[A.cj,A.cY])
q(A.d2,[A.ec,A.cZ,A.d0,A.ee,A.d4,A.d5,A.bf])
r(A.cB,A.eB)
r(A.dl,A.ez)
r(A.cr,A.dJ)
r(A.dL,A.dc)
r(A.cs,A.dL)
r(A.ct,A.dm)
r(A.bX,A.bC)
r(A.bn,A.dG)
r(A.bD,A.bn)
r(A.e9,A.dY)
q(A.e_,[A.f5,A.fH])
q(A.aQ,[A.cm,A.e3])
q(A.dp,[A.am,A.aK,A.aY])
r(A.fG,A.ag)
s(A.dt,A.L)
s(A.du,A.aq)
s(A.dv,A.L)
s(A.dw,A.aq)
s(A.cr,A.ey)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",i:"double",ay:"num",q:"String",t:"bool",aj:"Null",y:"List",e:"Object",al:"Map",W:"JSObject"},mangledNames:{},types:["~()","t(x)","b(b,b)","b()","t(ae)","~(~())","~(@)","~(b,b)","aj(@)","aj()","~(e,aV)","@()","t(a7)","t(@)","aS(@,d,aS?,b,b)","~(y<x>)","aS()","i(b)","~(b)","~(q,q,b{poster!t})","R(b{dimensions:b})","@(@)","t(e,bW)","t(e,af<a9>)","t(e,af<i>)","t(bm,af<b0>)","b(b,b,b?,b?)","~(ae,av)","~(x,av)","aj(@,aV)","ar<~>()","~(b,@)","i(q,i)","aj(~())","~(@,b)","t()","aj(e,aV)","x(M)","~(e?,e?)","~(x)","~(q,@)","t(b)","@(@,q)","~(i)","R(R)","x(x)","aJ(aJ)","ae(ae)","a7(a7)","R()","c3()","M()","aM()","aw()","am()","aK()","aY()","aD()","b(b)","bm()","bG()","cu()","ae()","a7()","bB()","t(R)","~(i,i,i,i,i,i,i,i)","t(aJ)","~(i,i)","~(b,b,b)","b(b,b,i)","i(i)","+(b,b,b)(b,+calls,copiedBytes(b,b),b)","t(a9,b)","b2(b)","@(q)","t(q,+lastTouch,requiredFrames(b,b))","~(q,cn)","~(b,q)","~({cancelSlot!b,cancelToken!b,contentKey!q,entryKey!q,frameStep!i,height!b,poster!t,reqId!b,startFrame!i,stripCount!b,stripStart!b,totalFrames!b,width!b})","~(b2)","~(e?)","~({bytes!b2,entryDiskBytes!b,fpHi!b,fpLo!b,geometryCopyBytes!b,kernelCalls!b,renderMicros!b,vectorRendered!t})","ar<~>(dk)","aj(W)","ar<~>(~)","b(@,@)","b(i,i,i)","Y()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;":a=>b=>b instanceof A.dx&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.U&&a.b(c.a)&&b.b(c.b),"2;calls,copiedBytes":(a,b)=>c=>c instanceof A.cw&&a.b(c.a)&&b.b(c.b),"2;lastTouch,requiredFrames":(a,b)=>c=>c instanceof A.dC&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.aL&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;contentKey,requestId":(a,b,c)=>d=>d instanceof A.dD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;entryKey,workerRamBytes":(a,b,c)=>d=>d instanceof A.cx&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;message,requestId":(a,b,c)=>d=>d instanceof A.c1&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;requestId,workerRamBytes":(a,b,c)=>d=>d instanceof A.cy&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bp&&A.b8(a,b.a),"4;bytes,contentKey,useSimd":a=>b=>b instanceof A.c2&&A.b8(a,b.a),"4;aliased,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cz&&A.b8(a,b.a),"5;":a=>b=>b instanceof A.dE&&A.b8(a,b.a),"5;deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes":a=>b=>b instanceof A.dF&&A.b8(a,b.a),"5;compressedBytes,crc31,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cA&&A.b8(a,b.a),"6;":a=>b=>b instanceof A.bF&&A.b8(a,b.a),"10;contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width":a=>b=>b instanceof A.dy&&A.b8(a,b.a),"12;contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width":a=>b=>b instanceof A.dz&&A.b8(a,b.a),"13;entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes":a=>b=>b instanceof A.dA&&A.b8(a,b.a),"18;compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes":a=>b=>b instanceof A.dB&&A.b8(a,b.a)}}
A.nN(v.typeUniverse,JSON.parse('{"ba":"bv","eh":"bv","cp":"bv","pD":"bx","cQ":{"t":[],"E":[]},"cS":{"E":[]},"cT":{"W":[]},"bv":{"W":[]},"w":{"y":["1"],"u":["1"],"W":[],"m":["1"]},"e5":{"da":[]},"f3":{"w":["1"],"y":["1"],"u":["1"],"W":[],"m":["1"]},"bP":{"a5":["1"]},"cf":{"i":[],"ay":[],"b9":["ay"]},"cR":{"i":[],"b":[],"ay":[],"b9":["ay"],"E":[]},"e6":{"i":[],"ay":[],"b9":["ay"],"E":[]},"bR":{"q":[],"b9":["q"],"fk":[],"E":[]},"bc":{"Q":[]},"u":{"m":["1"]},"ad":{"u":["1"],"m":["1"]},"bT":{"a5":["1"]},"bU":{"m":["2"],"m.E":"2"},"cN":{"bU":["1","2"],"u":["2"],"m":["2"],"m.E":"2"},"cW":{"a5":["2"]},"a0":{"ad":["2"],"u":["2"],"m":["2"],"ad.E":"2","m.E":"2"},"dg":{"m":["1"],"m.E":"1"},"dh":{"a5":["1"]},"di":{"m":["1"],"m.E":"1"},"dj":{"a5":["1"]},"dx":{"cv":[],"J":[]},"dy":{"an":[],"J":[]},"dz":{"an":[],"J":[]},"dA":{"an":[],"J":[]},"dB":{"an":[],"J":[]},"U":{"bE":[],"J":[]},"cw":{"bE":[],"J":[]},"dC":{"bE":[],"J":[]},"aL":{"b3":[],"J":[]},"dD":{"b3":[],"J":[]},"cx":{"b3":[],"J":[]},"c1":{"b3":[],"J":[]},"cy":{"b3":[],"J":[]},"bp":{"an":[],"J":[]},"cz":{"an":[],"J":[]},"c2":{"an":[],"J":[]},"dE":{"an":[],"J":[]},"cA":{"an":[],"J":[]},"dF":{"an":[],"J":[]},"bF":{"an":[],"J":[]},"dq":{"a5":["1"]},"cM":{"bh":["1"],"by":["1"],"u":["1"],"m":["1"]},"S":{"cM":["1"],"bh":["1"],"by":["1"],"u":["1"],"m":["1"]},"d6":{"bj":[],"Q":[]},"e8":{"Q":[]},"eu":{"Q":[]},"dI":{"aV":[]},"bt":{"bQ":[]},"dW":{"bQ":[]},"dX":{"bQ":[]},"eq":{"bQ":[]},"em":{"bQ":[]},"cd":{"bQ":[]},"el":{"Q":[]},"eM":{"Q":[]},"bb":{"z":["1","2"],"js":["1","2"],"al":["1","2"],"z.K":"1","z.V":"2"},"a3":{"u":["1"],"m":["1"],"m.E":"1"},"cV":{"a5":["1"]},"bS":{"u":["1"],"m":["1"],"m.E":"1"},"as":{"a5":["1"]},"bd":{"u":["aH<1,2>"],"m":["aH<1,2>"],"m.E":"aH<1,2>"},"cU":{"a5":["aH<1,2>"]},"ah":{"bb":["1","2"],"z":["1","2"],"js":["1","2"],"al":["1","2"],"z.K":"1","z.V":"2"},"bE":{"J":[]},"cv":{"J":[]},"b3":{"J":[]},"an":{"J":[]},"e7":{"n7":[],"fk":[]},"ds":{"ej":[]},"ev":{"m":["ej"],"m.E":"ej"},"cq":{"a5":["ej"]},"ci":{"bx":[],"W":[],"E":[]},"bf":{"b2":[],"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"],"E":[],"L.E":"b"},"bx":{"W":[],"E":[]},"d3":{"W":[],"X":[]},"ea":{"W":[],"X":[],"E":[]},"ai":{"aB":["1"],"W":[],"X":[]},"d1":{"L":["i"],"ai":["i"],"y":["i"],"aB":["i"],"u":["i"],"W":[],"X":[],"m":["i"],"aq":["i"]},"d2":{"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"]},"cj":{"aS":[],"L":["i"],"ai":["i"],"y":["i"],"aB":["i"],"u":["i"],"W":[],"X":[],"m":["i"],"aq":["i"],"E":[],"L.E":"i"},"cY":{"f1":[],"L":["i"],"ai":["i"],"y":["i"],"aB":["i"],"u":["i"],"W":[],"X":[],"m":["i"],"aq":["i"],"E":[],"L.E":"i"},"ec":{"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"],"E":[],"L.E":"b"},"cZ":{"jm":[],"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"],"E":[],"L.E":"b"},"d0":{"jn":[],"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"],"E":[],"L.E":"b"},"ee":{"jG":[],"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"],"E":[],"L.E":"b"},"d4":{"jH":[],"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"],"E":[],"L.E":"b"},"d5":{"L":["b"],"ai":["b"],"y":["b"],"aB":["b"],"u":["b"],"W":[],"X":[],"m":["b"],"aq":["b"],"E":[],"L.E":"b"},"ed":{"mG":[]},"eB":{"Q":[]},"cB":{"bj":[],"Q":[]},"aA":{"Q":[]},"dl":{"ez":["1"]},"I":{"ar":["1"]},"dJ":{"kN":["1"],"l5":["1"],"bY":["1"]},"cr":{"ey":["1"],"dJ":["1"],"kN":["1"],"l5":["1"],"bY":["1"]},"cs":{"dL":["1"],"dc":["1"]},"ct":{"dm":["1"],"en":["1"],"bY":["1"]},"dm":{"en":["1"],"bY":["1"]},"dL":{"dc":["1"]},"bX":{"bC":["1"]},"eA":{"bC":["@"]},"bn":{"bh":["1"],"by":["1"],"u":["1"],"m":["1"]},"bD":{"bn":["1"],"bh":["1"],"by":["1"],"u":["1"],"m":["1"]},"bo":{"a5":["1"]},"z":{"al":["1","2"]},"bh":{"by":["1"],"u":["1"],"m":["1"]},"dG":{"bh":["1"],"by":["1"],"u":["1"],"m":["1"]},"eF":{"z":["q","@"],"al":["q","@"],"z.K":"q","z.V":"@"},"eG":{"ad":["q"],"u":["q"],"m":["q"],"ad.E":"q","m.E":"q"},"e9":{"dY":["e?","q"]},"i":{"ay":[],"b9":["ay"]},"b":{"ay":[],"b9":["ay"]},"y":{"u":["1"],"m":["1"]},"ay":{"b9":["ay"]},"q":{"b9":["q"],"fk":[]},"cL":{"Q":[]},"bj":{"Q":[]},"aQ":{"Q":[]},"cm":{"Q":[]},"e3":{"Q":[]},"df":{"Q":[]},"et":{"Q":[]},"bz":{"Q":[]},"dZ":{"Q":[]},"eg":{"Q":[]},"db":{"Q":[]},"eK":{"aV":[]},"mv":{"X":[]},"jn":{"y":["b"],"u":["b"],"X":[],"m":["b"]},"b2":{"y":["b"],"u":["b"],"X":[],"m":["b"]},"nj":{"y":["b"],"u":["b"],"X":[],"m":["b"]},"mF":{"y":["b"],"u":["b"],"X":[],"m":["b"]},"jG":{"y":["b"],"u":["b"],"X":[],"m":["b"]},"jm":{"y":["b"],"u":["b"],"X":[],"m":["b"]},"jH":{"y":["b"],"u":["b"],"X":[],"m":["b"]},"aS":{"y":["i"],"u":["i"],"X":[],"m":["i"]},"f1":{"y":["i"],"u":["i"],"X":[],"m":["i"]},"M":{"x":[]},"aM":{"x":[]},"Y":{"x":[],"aJ":[]},"aw":{"x":[]},"am":{"x":[]},"aK":{"x":[]},"aY":{"x":[]},"aD":{"aJ":[]},"dp":{"x":[]}}'))
A.nM(v.typeUniverse,JSON.parse('{"ai":1,"bC":1,"dG":1,"e_":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",f:"Unescaped control character in string at "}
var t=(function rtii(){var s=A.dU
return{a7:s("@<~>"),u:s("aA"),e8:s("b9<@>"),M:s("S<q>"),gw:s("u<@>"),R:s("Q"),bM:s("aS()"),Z:s("bQ"),bE:s("m<i>"),hf:s("m<@>"),hb:s("m<b>"),dh:s("w<f1>"),gy:s("w<y<i>>"),gL:s("w<y<b>>"),as:s("w<bf>"),f:s("w<e>"),fM:s("w<a9>"),hg:s("w<+(t,t)>"),bU:s("w<av>"),s:s("w<q>"),gC:s("w<R>"),gN:s("w<b2>"),V:s("w<aJ>"),ch:s("w<a7>"),bF:s("w<ae>"),a1:s("w<dr>"),r:s("w<x>"),fq:s("w<M>"),f7:s("w<t>"),n:s("w<i>"),o:s("w<@>"),X:s("w<b>"),a2:s("w<b0?>"),a6:s("w<e?>"),cU:s("w<a7?>"),by:s("w<bG?>"),T:s("cS"),m:s("W"),Y:s("ba"),aU:s("aB<@>"),c2:s("ah<e,e>"),el:s("ah<e,bW>"),fU:s("ah<a7,b>"),gt:s("ah<al<q,@>,am>"),gS:s("ah<e,af<a9>>"),fk:s("ah<e,af<i>>"),gj:s("ah<bm,af<b0>>"),ew:s("y<e>"),D:s("y<pE>"),k:s("y<x>"),dg:s("y<i>"),j:s("y<@>"),L:s("y<b>"),P:s("al<q,@>"),gq:s("al<a7,b>"),x:s("al<b,a7>"),ae:s("al<q,+lastTouch,requiredFrames(b,b)>"),aj:s("al<a7,+(b,d)>"),fP:s("a0<M,x>"),a:s("ci"),w:s("bf"),b:s("aj"),K:s("e"),fW:s("cn"),gT:s("pF"),bQ:s("+()"),eS:s("+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),a8:s("+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),e6:s("+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),bx:s("+cancelSlot,cancelToken,contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),f2:s("+compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),dn:s("+(e?)"),eG:s("+(b,d)"),B:s("+lastTouch,requiredFrames(b,b)"),bn:s("+entryKey(e?,e?)"),ca:s("+contentKey,requestId(e?,e?,e?)"),hh:s("+contentKey,scene(e?,e?,e?)"),dH:s("+entryKey,workerRamBytes(e?,e?,e?)"),bA:s("+message,requestId(e?,e?,e?)"),E:s("+bytes,contentKey,useSimd(e?,e?,e?,e?)"),gi:s("+(q,i,i,i,i)"),am:s("+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(e?,e?,e?,e?,e?)"),d:s("ej"),bC:s("by<e>"),G:s("by<q>"),l:s("aV"),N:s("q"),A:s("R"),dm:s("E"),eK:s("bj"),h:s("X"),p:s("b2"),ak:s("cp"),eU:s("dg<x>"),ay:s("di<c0>"),co:s("cr<e?>"),I:s("bB"),az:s("bW"),bo:s("cu"),h1:s("aJ"),_:s("I<@>"),fJ:s("I<b>"),cd:s("I<~>"),cK:s("bm"),eV:s("Y"),C:s("a7"),ai:s("bD<al<q,@>>"),ao:s("bD<e>"),J:s("ae"),eY:s("q5"),t:s("x"),bs:s("x(M)"),hd:s("eI"),W:s("c0"),dL:s("af<b0>"),e:s("af<a9>"),b_:s("af<i>"),bD:s("M"),fv:s("dK<e?>"),d1:s("c3"),e_:s("bG"),y:s("t"),al:s("t(e)"),aT:s("t(x)"),i:s("i"),z:s("@"),fO:s("@()"),v:s("@(e)"),Q:s("@(e,aV)"),S:s("b"),c:s("aS(@,d,aS?,b,b)?"),eH:s("ar<aj>?"),an:s("W?"),bG:s("y<@>?"),eg:s("y<b>?"),g7:s("al<+(q,i,i,i,i),bB>?"),cq:s("al<q,al<q,@>>?"),dE:s("bf?"),U:s("e?"),be:s("by<e>?"),dk:s("q?"),g_:s("bB?"),ev:s("bC<@>?"),F:s("bl<@,@>?"),g:s("eH?"),cw:s("dr?"),gY:s("c0?"),cn:s("dH?"),fQ:s("t?"),gb:s("t()?"),cD:s("i?"),h6:s("b?"),cg:s("ay?"),g5:s("~()?"),q:s("ay"),H:s("~"),O:s("~()"),d5:s("~(e)"),da:s("~(e,aV)"),cA:s("~(q,@)"),bp:s("~(i,i)"),fi:s("~(i,i,i,i,i,i,i,i)"),cl:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.W=J.e4.prototype
B.a=J.w.prototype
B.x=J.cQ.prototype
B.b=J.cR.prototype
B.c=J.cf.prototype
B.n=J.bR.prototype
B.X=J.ba.prototype
B.Y=J.cT.prototype
B.d=A.cj.prototype
B.f=A.cY.prototype
B.e=A.cZ.prototype
B.a2=A.d0.prototype
B.k=A.d4.prototype
B.h=A.bf.prototype
B.z=J.eh.prototype
B.q=J.cp.prototype
B.b5=new A.e0()
B.r=new A.e0()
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

B.v=new A.e9()
B.I=new A.eg()
B.l=new A.fu()
B.J=new A.fH()
B.j=new A.fI()
B.w=new A.eA()
B.o=new A.eK()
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
B.Z=new A.f5(null)
B.a_=s([10,7,2,7,0,0,0],t.X)
B.y=s([],t.o)
B.a0=s(["_initialize","malloc","free","fastlottie_clear_pixels","fastlottie_fill_solid_spans_v2","fastlottie_blend_rect","fastlottie_blend_solid_v2","fastlottie_inner_shadow","fastlottie_gradient_spans_v2","fastlottie_composite_matte","fl_dense_new","fl_dense_free","fl_dense_trim","fl_dense_raster","fl_dense_raster_solid","fl_bezier_fill_solid"],t.s)
B.a1=s([10,7,7,7,7,7],t.X)
B.p=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.n)
B.ap=new A.dx(4)
B.aq=new A.U(0,-1)
B.ar=new A.U(1,4)
B.as=new A.U(2,0)
B.at=new A.U(3,1)
B.au=new A.U(4,1)
B.av=new A.U(5,1)
B.aw=new A.U(null,null)
B.ax=new A.aL(0,0,0)
B.ay=new A.bp([0/0,0/0,0/0,0/0])
B.az=new A.aC(0,0,0,0)
B.ag={ty:0,nm:1,mn:2,ix:3,hd:4,c:5,o:6,r:7,w:8,lc:9,lj:10,ml:11,ml2:12,d:13,bm:14,g:15,s:16,e:17,t:18,h:19,a:20}
B.aA=new A.S(B.ag,21,t.M)
B.a4={v:0,i:1,o:2,c:3}
B.aB=new A.S(B.a4,4,t.M)
B.ai={ty:0,nm:1,mn:2,c:3,o:4,a:5,s:6,d:7,ch:8,bm:9,no:10}
B.aC=new A.S(B.ai,11,t.M)
B.a9={ty:0,nm:1,mn:2,ix:3,v:4}
B.A=new A.S(B.a9,5,t.M)
B.al={t:0,s:1,e:2,h:3,i:4,o:5,to:6,ti:7,n:8}
B.aD=new A.S(B.al,9,t.M)
B.ac={inv:0,mode:1,pt:2,o:3,x:4,nm:5}
B.aE=new A.S(B.ac,6,t.M)
B.aj={ddd:0,ind:1,ty:2,nm:3,sr:4,st:5,ip:6,op:7,ks:8,shapes:9,parent:10,ao:11,bm:12,tt:13,td:14,tp:15,masksProperties:16,hasMask:17,ef:18,hd:19,cl:20,ln:21,refId:22,w:23,h:24,ct:25,sw:26,sh:27,sc:28,tm:29,sy:30}
B.aF=new A.S(B.aj,31,t.M)
B.af={a:0,k:1,ix:2,x:3,l:4}
B.B=new A.S(B.af,5,t.M)
B.ao={v:0,fr:1,ip:2,op:3,w:4,h:5,nm:6,ddd:7,assets:8,layers:9,markers:10,meta:11,fonts:12,chars:13,slots:14,tgs:15,comps:16,fitz:17,props:18}
B.aG=new A.S(B.ao,19,t.M)
B.am={ty:0,nm:1,mn:2,ix:3,hd:4,it:5,np:6,cix:7,bm:8,cl:9}
B.aH=new A.S(B.am,10,t.M)
B.a8={s:0,x:1,y:2,ix:3}
B.aI=new A.S(B.a8,4,t.M)
B.a6={ty:0,nm:1,mn:2,ix:3,hd:4,ks:5,ind:6,d:7,bm:8}
B.aJ=new A.S(B.a6,9,t.M)
B.aa={ty:0,nm:1,mn:2,ix:3,hd:4,mm:5,bm:6,cix:7}
B.aK=new A.S(B.aa,8,t.M)
B.ah={}
B.aL=new A.S(B.ah,0,t.M)
B.a7={a:0,s:1,i:2,f:3,n:4}
B.aM=new A.S(B.a7,5,t.M)
B.an={ty:0,nm:1,mn:2,ix:3,hd:4,sy:5,pt:6,p:7,r:8,ir:9,is:10,or:11,os:12,d:13,bm:14}
B.aN=new A.S(B.an,15,t.M)
B.a3={ty:0,nm:1,np:2,mn:3,ix:4,en:5,ef:6}
B.aO=new A.S(B.a3,7,t.M)
B.a5={ty:0,nm:1,mn:2,ix:3,hd:4,p:5,s:6,r:7,d:8,bm:9}
B.aP=new A.S(B.a5,10,t.M)
B.ae={n:0,nm:1,v:2}
B.aQ=new A.S(B.ae,3,t.M)
B.ad={ty:0,nm:1,mn:2,ix:3,hd:4,s:5,e:6,o:7,m:8,bm:9}
B.aR=new A.S(B.ad,10,t.M)
B.ab={ty:0,nm:1,mn:2,ix:3,hd:4,a:5,p:6,s:7,r:8,o:9,sk:10,sa:11,rx:12,ry:13,rz:14,or:15}
B.aS=new A.S(B.ab,16,t.M)
B.ak={p:0,k:1}
B.aT=new A.S(B.ak,2,t.M)
B.aU=A.b_("pu")
B.aV=A.b_("mv")
B.aW=A.b_("aS")
B.aX=A.b_("f1")
B.aY=A.b_("mF")
B.aZ=A.b_("jm")
B.b_=A.b_("jn")
B.b0=A.b_("e")
B.b1=A.b_("jG")
B.b2=A.b_("jH")
B.b3=A.b_("nj")
B.b4=A.b_("b2")
B.i=new A.d(null,null)
B.m=new A.d(B.i,"layers")})();(function staticFields(){$.hH=null
$.aE=A.h([],t.f)
$.kH=null
$.fn=0
$.jB=A.ox()
$.kt=null
$.ks=null
$.lJ=null
$.lE=null
$.lN=null
$.iM=null
$.iV=null
$.k6=null
$.hS=A.h([],A.dU("w<y<e>?>"))
$.cD=null
$.dS=null
$.dT=null
$.jT=!1
$.G=B.j
$.k=null
$.a1=0
$.cG=0
$.fe=null
$.cX=0})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"pw","lQ",()=>A.iO("_$dart_dartClosure"))
s($,"pv","kb",()=>A.iO("_$dart_dartClosure_dartJSInterop"))
s($,"q1","m6",()=>A.jy(0))
s($,"qg","me",()=>B.j.bs(B.j,A.dU("ar<~>()").a(new A.j_()),A.dU("ar<~>")))
s($,"qd","md",()=>A.h([new J.e5()],A.dU("w<da>")))
s($,"pR","lX",()=>A.bk(A.fF({
toString:function(){return"$receiver$"}})))
s($,"pS","lY",()=>A.bk(A.fF({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"pT","lZ",()=>A.bk(A.fF(null)))
s($,"pU","m_",()=>A.bk(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pX","m2",()=>A.bk(A.fF(void 0)))
s($,"pY","m3",()=>A.bk(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pW","m1",()=>A.bk(A.kW(null)))
s($,"pV","m0",()=>A.bk(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"q_","m5",()=>A.bk(A.kW(void 0)))
s($,"pZ","m4",()=>A.bk(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"pC","lU",()=>A.jw(4))
s($,"q0","kg",()=>A.nk())
s($,"py","kc",()=>$.me())
s($,"q9","mc",()=>A.jy(4096))
s($,"q7","ma",()=>new A.i4().$0())
s($,"q8","mb",()=>new A.i3().$0())
s($,"qb","eY",()=>A.j0(B.b0))
s($,"pG","ke",()=>{A.n3()
return $.fn})
s($,"pt","jh",()=>A.mq())
s($,"ps","ka",()=>A.mp($.jh()))
s($,"pB","lT",()=>A.jy(65536))
s($,"pA","lS",()=>{var r=A.jw(16384)
B.e.aj(r,0,16384,-1)
return r})
s($,"qe","kk",()=>A.kG(16384))
s($,"qa","ki",()=>A.ek("content\\('([^']*)'\\)"))
s($,"q4","m9",()=>A.ek("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*transform\\.[xy]Position;\\s*$"))
s($,"q2","m7",()=>A.ek("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*((?:content\\('[^']*'\\)\\.)+)(transform\\.scale|transform\\.rotation|opacity);\\s*$"))
s($,"q3","m8",()=>A.ek('[\\\\"\\x00-\\x1f]'))
s($,"q6","kh",()=>A.ek("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*thisComp\\.layer\\('([^']*)'\\)\\.((?:content\\('[^']*'\\)\\.)+)path;\\s*$"))
s($,"px","lR",()=>A.jw(0))
s($,"pI","kf",()=>A.kG(16384))
s($,"qc","kj",()=>new A.e1(new WeakMap(),"lottieExprHint",A.dU("e1<t>")))
s($,"pz","kd",()=>new A.dH(A.ju(0),A.ju(0)))
s($,"pJ","cb",()=>A.ju(0))
s($,"pP","cc",()=>A.er(A.eb(A.h([0],t.n))))
s($,"pO","eW",()=>A.er(A.eb(A.h([1],t.n))))
s($,"pM","eU",()=>A.er(A.eb(A.h([100],t.n))))
s($,"pQ","eX",()=>A.er(A.eb(A.h([0,0],t.n))))
s($,"pN","eV",()=>A.er(A.eb(A.h([100,100],t.n))))
s($,"pL","lW",()=>A.nh())
s($,"pK","lV",()=>A.ng())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bx,ArrayBuffer:A.ci,ArrayBufferView:A.d3,DataView:A.ea,Float32Array:A.cj,Float64Array:A.cY,Int16Array:A.ec,Int32Array:A.cZ,Int8Array:A.d0,Uint16Array:A.ee,Uint32Array:A.d4,Uint8ClampedArray:A.d5,CanvasPixelArray:A.d5,Uint8Array:A.bf})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ai.$nativeSuperclassTag="ArrayBufferView"
A.dt.$nativeSuperclassTag="ArrayBufferView"
A.du.$nativeSuperclassTag="ArrayBufferView"
A.d1.$nativeSuperclassTag="ArrayBufferView"
A.dv.$nativeSuperclassTag="ArrayBufferView"
A.dw.$nativeSuperclassTag="ArrayBufferView"
A.d2.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.pd
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()