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
if(a[b]!==s){A.r2(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.l8(b)
return new s(c,this)}:function(){if(s===null)s=A.l8(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.l8(a).prototype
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
lc(a,b,c,d){return{i:a,p:b,e:c,x:d}},
jN(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.la==null){A.qK()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.b(A.m9("Return interceptor for "+A.E(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.iC
if(o==null)o=$.iC=A.jM(n)
p=q[o]}if(p!=null)return p
p=A.qP(a)
if(p!=null)return p
if(typeof a=="function")return B.a4
s=Object.getPrototypeOf(a)
if(s==null)return B.I
if(s===Object.prototype)return B.I
if(typeof q=="function"){o=$.iC
if(o==null)o=$.iC=A.jM(n)
Object.defineProperty(q,o,{value:B.x,enumerable:false,writable:true,configurable:true})
return B.x}return B.x},
o3(a,b){if(a<0||a>4294967295)throw A.b(A.ax(a,0,4294967295,"length",null))
return J.o5(new Array(a),b)},
o4(a,b){if(a<0)throw A.b(A.aQ("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.j("x<0>"))},
o5(a,b){var s=A.f(a,b.j("x<0>"))
s.$flags=1
return s},
o6(a,b){var s=t.bP
return J.nI(s.a(a),s.a(b))},
lG(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
o7(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.lG(r))break;++b}return b},
o8(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.lG(q))break}return b},
aD(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dl.prototype
return J.eG.prototype}if(typeof a=="string")return J.cc.prototype
if(a==null)return J.dm.prototype
if(typeof a=="boolean")return J.dk.prototype
if(Array.isArray(a))return J.x.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cG.prototype
if(typeof a=="bigint")return J.cF.prototype
return a}if(a instanceof A.h)return a
return J.jN(a)},
I(a){if(typeof a=="string")return J.cc.prototype
if(a==null)return a
if(Array.isArray(a))return J.x.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cG.prototype
if(typeof a=="bigint")return J.cF.prototype
return a}if(a instanceof A.h)return a
return J.jN(a)},
bc(a){if(a==null)return a
if(Array.isArray(a))return J.x.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cG.prototype
if(typeof a=="bigint")return J.cF.prototype
return a}if(a instanceof A.h)return a
return J.jN(a)},
qH(a){if(typeof a=="number")return J.cE.prototype
if(typeof a=="string")return J.cc.prototype
if(a==null)return a
if(!(a instanceof A.h))return J.cM.prototype
return a},
cy(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cG.prototype
if(typeof a=="bigint")return J.cF.prototype
return a}if(a instanceof A.h)return a
return J.jN(a)},
l(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aD(a).N(a,b)},
v(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.qO(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.I(a).h(a,b)},
aF(a,b,c){return J.bc(a).l(a,b,c)},
lo(a,b,c,d){return J.cy(a).iW(a,b,c,d)},
lp(a,b){return J.bc(a).i(a,b)},
nF(a,b){return J.bc(a).aV(a,b)},
nG(a,b,c){return J.cy(a).fJ(a,b,c)},
lq(a){return J.cy(a).fK(a)},
lr(a,b,c){return J.cy(a).cc(a,b,c)},
nH(a,b,c){return J.cy(a).fL(a,b,c)},
nI(a,b){return J.qH(a).ah(a,b)},
nJ(a,b){return J.bc(a).b5(a,b)},
dc(a,b,c,d){return J.bc(a).au(a,b,c,d)},
nK(a){return J.cy(a).gbo(a)},
nL(a){return J.bc(a).gab(a)},
aG(a){return J.aD(a).ga3(a)},
es(a){return J.I(a).gS(a)},
bK(a){return J.bc(a).gM(a)},
aa(a){return J.I(a).gp(a)},
nM(a){return J.aD(a).ga9(a)},
ls(a){return J.bc(a).gaL(a)},
nN(a,b,c){return J.bc(a).bJ(a,b,c)},
lt(a,b,c,d,e){return J.cy(a).V(a,b,c,d,e)},
lu(a,b,c,d){return J.cy(a).ho(a,b,c,d)},
c8(a){return J.aD(a).E(a)},
eE:function eE(){},
dk:function dk(){},
dm:function dm(){},
dn:function dn(){},
bM:function bM(){},
eQ:function eQ(){},
cM:function cM(){},
bq:function bq(){},
cF:function cF(){},
cG:function cG(){},
x:function x(a){this.$ti=a},
eF:function eF(){},
fH:function fH(a){this.$ti=a},
c9:function c9(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cE:function cE(){},
dl:function dl(){},
eG:function eG(){},
cc:function cc(){}},A={kt:function kt(){},
lK(a){return new A.bs("Field '"+a+"' has been assigned during initialization.")},
o9(a){return new A.bs("Field '"+a+"' has not been initialized.")},
t(a){return new A.bs("Local '"+a+"' has not been initialized.")},
eK(a){return new A.bs("Local '"+a+"' has already been initialized.")},
by(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hl(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
l7(a,b,c){return a},
lb(a){var s,r
for(s=$.aN.length,r=0;r<s;++r)if(a===$.aN[r])return!0
return!1},
oe(a,b,c,d){if(t.gt.b(a))return new A.dg(a,b,c.j("@<0>").W(d).j("dg<1,2>"))
return new A.cf(a,b,c.j("@<0>").W(d).j("cf<1,2>"))},
b1(){return new A.bR("No element")},
kr(){return new A.bR("Too many elements")},
hy:function hy(a){this.a=0
this.b=a},
bs:function bs(a){this.a=a},
jY:function jY(){},
hd:function hd(){},
A:function A(){},
al:function al(){},
ce:function ce(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cf:function cf(a,b,c){this.a=a
this.b=b
this.$ti=c},
dg:function dg(a,b,c){this.a=a
this.b=b
this.$ti=c},
dr:function dr(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
dP:function dP(a,b,c){this.a=a
this.b=b
this.$ti=c},
dQ:function dQ(a,b,c){this.a=a
this.b=b
this.$ti=c},
dR:function dR(a,b){this.a=a
this.$ti=b},
dS:function dS(a,b){this.a=a
this.$ti=b},
Z:function Z(){},
nX(){throw A.b(A.bV("Cannot modify constant Set"))},
nb(a){var s=A.na(a)
if(s!=null)return s
return"minified:"+a},
qO(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
E(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.c8(a)
return s},
dE(a){var s,r=$.lP
if(r==null)r=$.lP=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
oo(a){var s,r=$.lQ
if(r==null)r=$.lQ=new WeakMap()
s=r.get(a)
if(s==null){if(typeof a!="object"&&typeof a!="function")return 0
s=Math.random()*0x3fffffff|0
r.set(a,s)}return s},
lR(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.b(A.ax(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
eS(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.q.kq(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
eR(a){var s,r,q,p
if(a instanceof A.h)return A.az(A.bn(a),null)
s=J.aD(a)
if(s===B.a3||s===B.a5||t.cx.b(a)){r=B.A(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.az(A.bn(a),null)},
lS(a){var s,r,q
if(a==null||typeof a=="number"||A.bl(a))return J.c8(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bL)return a.E(0)
if(a instanceof A.M)return a.fs(!0)
s=$.nD()
for(r=0;r<1;++r){q=s[r].kt(a)
if(q!=null)return q}return"Instance of '"+A.eR(a)+"'"},
ol(){return Date.now()},
on(){var s,r
if($.h2!==0)return
$.h2=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.h2=1e6
$.kD=new A.h1(r)},
op(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dF(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.c.O(s,10)|55296)>>>0,s&1023|56320)}throw A.b(A.ax(a,0,1114111,null,null))},
om(a){var s=a.$thrownJsError
if(s==null)return null
return A.bI(s)},
oq(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a8(a,s)
a.$thrownJsError=s
s.stack=""}},
r(a){throw A.b(A.jI(a))},
a(a,b){if(a==null)J.aa(a)
throw A.b(A.fy(a,b))},
fy(a,b){var s,r="index"
if(!A.o(b))return new A.b_(!0,b,r,null)
s=A.j(J.aa(a))
if(b<0||b>=s)return A.lF(b,s,a,r)
return A.lT(b,r)},
qC(a,b,c){if(a>c)return A.ax(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ax(b,a,c,"end",null)
return new A.b_(!0,b,"end",null)},
jI(a){return new A.b_(!0,a,null,null)},
jJ(a){return a},
b(a){return A.a8(a,new Error())},
a8(a,b){var s
if(a==null)a=new A.bz()
b.dartException=a
s=A.r3
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
r3(){return J.c8(this.dartException)},
k(a,b){throw A.a8(a,b==null?new Error():b)},
d(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.k(A.pE(a,b,c),s)},
pE(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.dO("'"+s+"': Cannot "+o+" "+l+k+n)},
a4(a){throw A.b(A.b0(a))},
bA(a){var s,r,q,p,o,n
a=A.qX(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.hm(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
hn(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
m8(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ku(a,b){var s=b==null,r=s?null:b.method
return new A.eI(a,r,s?null:b.receiver)},
au(a){var s
if(a==null)return new A.fZ(a)
if(a instanceof A.dh){s=a.a
return A.c6(a,s==null?A.bj(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.c6(a,a.dartException)
return A.qs(a)},
c6(a,b){if(t.W.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
qs(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.O(r,16)&8191)===10)switch(q){case 438:return A.c6(a,A.ku(A.E(s)+" (Error "+q+")",null))
case 445:case 5007:A.E(s)
return A.c6(a,new A.dD())}}if(a instanceof TypeError){p=$.nm()
o=$.nn()
n=$.no()
m=$.np()
l=$.ns()
k=$.nt()
j=$.nr()
$.nq()
i=$.nv()
h=$.nu()
g=p.aI(s)
if(g!=null)return A.c6(a,A.ku(A.L(s),g))
else{g=o.aI(s)
if(g!=null){g.method="call"
return A.c6(a,A.ku(A.L(s),g))}else if(n.aI(s)!=null||m.aI(s)!=null||l.aI(s)!=null||k.aI(s)!=null||j.aI(s)!=null||m.aI(s)!=null||i.aI(s)!=null||h.aI(s)!=null){A.L(s)
return A.c6(a,new A.dD())}}return A.c6(a,new A.f2(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dK()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.c6(a,new A.b_(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dK()
return a},
bI(a){var s
if(a instanceof A.dh)return a.b
if(a==null)return new A.eg(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.eg(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jZ(a){if(a==null)return J.aG(a)
if(typeof a=="object")return A.dE(a)
return J.aG(a)},
qF(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.l(0,a[s],a[r])}return b},
qG(a,b){var s,r=a.length
for(s=0;s<r;++s)b.i(0,a[s])
return b},
pU(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.b(new A.hV("Unsupported number of arguments for wrapped closure"))},
da(a,b){var s=a.$identity
if(!!s)return s
s=A.qA(a,b)
a.$identity=s
return s},
qA(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.pU)},
nW(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.eY().constructor.prototype):Object.create(new A.cD(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.lB(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.nS(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.lB(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
nS(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.b("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.nQ)}throw A.b("Error in functionType of tearoff")},
nT(a,b,c,d){var s=A.lA
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
lB(a,b,c,d){if(c)return A.nV(a,b,d)
return A.nT(b.length,d,a,b)},
nU(a,b,c,d){var s=A.lA,r=A.nR
switch(b?-1:a){case 0:throw A.b(new A.eX("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
nV(a,b,c){var s,r
if($.ly==null)$.ly=A.lx("interceptor")
if($.lz==null)$.lz=A.lx("receiver")
s=b.length
r=A.nU(s,c,a,b)
return r},
l8(a){return A.nW(a)},
nQ(a,b){return A.en(v.typeUniverse,A.bn(a.a),b)},
lA(a){return a.a},
nR(a){return a.b},
lx(a){var s,r,q,p=new A.cD("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.b(A.aQ("Field name "+a+" not found.",null))},
jM(a){return v.getIsolateTag(a)},
V(){throw A.b(new A.fo(null))},
rX(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
qP(a){var s,r,q,p,o,n=A.L($.n3.$1(a)),m=$.jK[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jT[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.jb($.mZ.$2(a,n))
if(q!=null){m=$.jK[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jT[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.jX(s)
$.jK[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.jT[n]=s
return s}if(p==="-"){o=A.jX(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.n6(a,s)
if(p==="*")throw A.b(A.m9(n))
if(v.leafTags[n]===true){o=A.jX(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.n6(a,s)},
n6(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.lc(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
jX(a){return J.lc(a,!1,null,!!a.$iaI)},
qR(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.jX(s)
else return J.lc(s,c,null,null)},
qK(){if(!0===$.la)return
$.la=!0
A.qL()},
qL(){var s,r,q,p,o,n,m,l
$.jK=Object.create(null)
$.jT=Object.create(null)
A.qJ()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.n8.$1(o)
if(n!=null){m=A.qR(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
qJ(){var s,r,q,p,o,n,m=B.Q()
m=A.d9(B.R,A.d9(B.S,A.d9(B.B,A.d9(B.B,A.d9(B.T,A.d9(B.U,A.d9(B.V(B.A),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.n3=new A.jP(p)
$.mZ=new A.jQ(o)
$.n8=new A.jR(n)},
d9(a,b){return a(b)||b},
p9(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.l(r,b[s]))return!1}return!0},
qB(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
lH(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.b(A.p("Illegal RegExp pattern ("+String(o)+")",a,null))},
qX(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
e5:function e5(a){this.a=a},
e6:function e6(a){this.a=a},
e7:function e7(a){this.a=a},
e8:function e8(a){this.a=a},
T:function T(a,b){this.a=a
this.b=b},
bZ:function bZ(a){this.a=a},
cU:function cU(a,b){this.a=a
this.b=b},
e9:function e9(a,b){this.a=a
this.b=b},
bb:function bb(a,b,c){this.a=a
this.b=b
this.c=c},
ea:function ea(a,b,c){this.a=a
this.b=b
this.c=c},
cV:function cV(a,b,c){this.a=a
this.b=b
this.c=c},
eb:function eb(a,b,c){this.a=a
this.b=b
this.c=c},
cp:function cp(a,b,c){this.a=a
this.b=b
this.c=c},
cW:function cW(a,b,c){this.a=a
this.b=b
this.c=c},
bF:function bF(a){this.a=a},
cX:function cX(a){this.a=a},
cq:function cq(a){this.a=a},
ec:function ec(a){this.a=a},
cY:function cY(a){this.a=a},
cZ:function cZ(a){this.a=a},
ed:function ed(a){this.a=a},
bG:function bG(a){this.a=a},
c_:function c_(a){this.a=a},
c0:function c0(a){this.a=a},
dY:function dY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
de:function de(){},
W:function W(a,b,c){this.a=a
this.b=b
this.$ti=c},
h1:function h1(a){this.a=a},
dJ:function dJ(){},
hm:function hm(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dD:function dD(){},
eI:function eI(a,b,c){this.a=a
this.b=b
this.c=c},
f2:function f2(a){this.a=a},
fZ:function fZ(a){this.a=a},
dh:function dh(a,b){this.a=a
this.b=b},
eg:function eg(a){this.a=a
this.b=null},
bL:function bL(){},
eu:function eu(){},
ev:function ev(){},
f0:function f0(){},
eY:function eY(){},
cD:function cD(a,b){this.a=a
this.b=b},
eX:function eX(a){this.a=a},
fo:function fo(a){this.a=a},
br:function br(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fI:function fI(a){this.a=a},
fM:function fM(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a9:function a9(a,b){this.a=a
this.$ti=b},
dq:function dq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cd:function cd(a,b){this.a=a
this.$ti=b},
ae:function ae(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aJ:function aJ(a,b){this.a=a
this.$ti=b},
dp:function dp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ac:function ac(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jP:function jP(a){this.a=a},
jQ:function jQ(a){this.a=a},
jR:function jR(a){this.a=a},
M:function M(){},
bY:function bY(){},
cT:function cT(){},
ba:function ba(){},
ai:function ai(){},
eH:function eH(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
e0:function e0(a){this.b=a},
f3:function f3(a,b,c){this.a=a
this.b=b
this.c=c},
cN:function cN(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
r2(a){throw A.a8(A.lK(a),new Error())},
J(){throw A.a8(A.o9(""),new Error())},
at(){throw A.a8(A.lK(""),new Error())},
bh(){var s=new A.hz()
return s.b=s},
hz:function hz(){this.b=null},
cs(a,b,c){},
aj(a){return a},
of(a,b,c){A.cs(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
ky(a){return new Float32Array(a)},
dt(a){return new Float32Array(A.aj(a))},
kz(a,b,c){A.cs(a,b,c)
if(c==null)c=B.c.P(a.byteLength-b,4)
return new Float32Array(a,b,c)},
kA(a){return new Float64Array(a)},
lN(a){return new Int32Array(a)},
dw(a,b,c){A.cs(a,b,c)
if(c==null)c=B.c.P(a.byteLength-b,4)
return new Int32Array(a,b,c)},
fW(a){return new Uint32Array(a)},
kB(a,b,c){A.cs(a,b,c)
if(c==null)c=B.c.P(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fX(a){return new Uint8Array(a)},
kC(a,b,c){A.cs(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bH(a,b,c){if(a>>>0!==a||a>=c)throw A.b(A.fy(b,a))},
px(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.b(A.qC(a,b,c))
if(b==null)return c
return b},
bN:function bN(){},
cH:function cH(){},
dA:function dA(){},
j5:function j5(a){this.a=a},
eL:function eL(){},
ap:function ap(){},
dy:function dy(){},
dz:function dz(){},
cI:function cI(){},
du:function du(){},
eM:function eM(){},
dv:function dv(){},
dx:function dx(){},
eN:function eN(){},
dB:function dB(){},
dC:function dC(){},
bu:function bu(){},
e1:function e1(){},
e2:function e2(){},
e3:function e3(){},
e4:function e4(){},
kE(a,b){var s=b.c
return s==null?b.c=A.el(a,"av",[b.x]):s},
lZ(a){var s=a.w
if(s===6||s===7)return A.lZ(a.x)
return s===11||s===12},
oB(a){return a.as},
aO(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
er(a){return A.j4(v.typeUniverse,a,!1)},
cw(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cw(a1,s,a3,a4)
if(r===s)return a2
return A.mn(a1,r,!0)
case 7:s=a2.x
r=A.cw(a1,s,a3,a4)
if(r===s)return a2
return A.mm(a1,r,!0)
case 8:q=a2.y
p=A.d2(a1,q,a3,a4)
if(p===q)return a2
return A.el(a1,a2.x,p)
case 9:o=a2.x
n=A.cw(a1,o,a3,a4)
m=a2.y
l=A.d2(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.kV(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.d2(a1,j,a3,a4)
if(i===j)return a2
return A.mo(a1,k,i)
case 11:h=a2.x
g=A.cw(a1,h,a3,a4)
f=a2.y
e=A.qo(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.ml(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.d2(a1,d,a3,a4)
o=a2.x
n=A.cw(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.kW(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.b(A.et("Attempted to substitute unexpected RTI kind "+a0))}},
d2(a,b,c,d){var s,r,q,p,o=b.length,n=A.j9(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cw(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
qp(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.j9(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cw(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
qo(a,b,c,d){var s,r=b.a,q=A.d2(a,r,c,d),p=b.b,o=A.d2(a,p,c,d),n=b.c,m=A.qp(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fd()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
n0(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.qI(s)
return a.$S()}return null},
qM(a,b){var s
if(A.lZ(b))if(a instanceof A.bL){s=A.n0(a)
if(s!=null)return s}return A.bn(a)},
bn(a){if(a instanceof A.h)return A.u(a)
if(Array.isArray(a))return A.a6(a)
return A.kY(J.aD(a))},
a6(a){var s=a[v.arrayRti],r=t.q
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
u(a){var s=a.$ti
return s!=null?s:A.kY(a)},
kY(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.pR(a,s)},
pR(a,b){var s=a instanceof A.bL?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.pj(v.typeUniverse,s.name)
b.$ccache=r
return r},
qI(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.j4(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
jO(a){return A.cx(A.u(a))},
l6(a){var s
if(a instanceof A.M)return A.qE(a.$r,a.bv())
s=a instanceof A.bL?A.n0(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.nM(a).a
if(Array.isArray(a))return A.a6(a)
return A.bn(a)},
cx(a){var s=a.r
return s==null?a.r=new A.j3(a):s},
qE(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.en(v.typeUniverse,A.l6(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.mq(v.typeUniverse,s,A.l6(q[r]))}return A.en(v.typeUniverse,s,a)},
bd(a){return A.cx(A.j4(v.typeUniverse,a,!1))},
pQ(a){var s=this
s.b=A.qm(s)
return s.b(a)},
qm(a){var s,r,q,p,o
if(a===t.K)return A.q_
if(A.cz(a))return A.q3
s=a.w
if(s===6)return A.pO
if(s===1)return A.mM
if(s===7)return A.pV
r=A.ql(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cz)){a.f="$i"+q
if(q==="z")return A.pY
if(a===t.m)return A.pX
return A.q2}}else if(s===10){p=A.qB(a.x,a.y)
o=p==null?A.mM:p
return o==null?A.bj(o):o}return A.pM},
ql(a){if(a.w===8){if(a===t.S)return A.o
if(a===t.i||a===t.cZ)return A.pZ
if(a===t.N)return A.q1
if(a===t.y)return A.bl}return null},
pP(a){var s=this,r=A.pL
if(A.cz(s))r=A.pt
else if(s===t.K)r=A.bj
else if(A.db(s)){r=A.pN
if(s===t.aV)r=A.pr
else if(s===t.jv)r=A.jb
else if(s===t.fU)r=A.pp
else if(s===t.jh)r=A.mx
else if(s===t.jX)r=A.pq
else if(s===t.mU)r=A.ps}else if(s===t.S)r=A.j
else if(s===t.N)r=A.L
else if(s===t.y)r=A.aY
else if(s===t.cZ)r=A.eo
else if(s===t.i)r=A.U
else if(s===t.m)r=A.G
s.a=r
return s.a(a)},
pM(a){var s=this
if(a==null)return A.db(s)
return A.n4(v.typeUniverse,A.qM(a,s),s)},
pO(a){if(a==null)return!0
return this.x.b(a)},
q2(a){var s,r=this
if(a==null)return A.db(r)
s=r.f
if(a instanceof A.h)return!!a[s]
return!!J.aD(a)[s]},
pY(a){var s,r=this
if(a==null)return A.db(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.h)return!!a[s]
return!!J.aD(a)[s]},
pX(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.h)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
mL(a){if(typeof a=="object"){if(a instanceof A.h)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
pL(a){var s=this
if(a==null){if(A.db(s))return a}else if(s.b(a))return a
throw A.a8(A.mB(a,s),new Error())},
pN(a){var s=this
if(a==null||s.b(a))return a
throw A.a8(A.mB(a,s),new Error())},
mB(a,b){return new A.d_("TypeError: "+A.mb(a,A.az(b,null)))},
qz(a,b,c,d){if(A.n4(v.typeUniverse,a,b))return a
throw A.a8(A.pb("The type argument '"+A.az(a,null)+"' is not a subtype of the type variable bound '"+A.az(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
mb(a,b){return A.fE(a)+": type '"+A.az(A.l6(a),null)+"' is not a subtype of type '"+b+"'"},
pb(a){return new A.d_("TypeError: "+a)},
aW(a,b){return new A.d_("TypeError: "+A.mb(a,b))},
pV(a){var s=this
return s.x.b(a)||A.kE(v.typeUniverse,s).b(a)},
q_(a){return a!=null},
bj(a){if(a!=null)return a
throw A.a8(A.aW(a,"Object"),new Error())},
q3(a){return!0},
pt(a){return a},
mM(a){return!1},
bl(a){return!0===a||!1===a},
aY(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a8(A.aW(a,"bool"),new Error())},
pp(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a8(A.aW(a,"bool?"),new Error())},
U(a){if(typeof a=="number")return a
throw A.a8(A.aW(a,"double"),new Error())},
pq(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a8(A.aW(a,"double?"),new Error())},
o(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a8(A.aW(a,"int"),new Error())},
pr(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a8(A.aW(a,"int?"),new Error())},
pZ(a){return typeof a=="number"},
eo(a){if(typeof a=="number")return a
throw A.a8(A.aW(a,"num"),new Error())},
mx(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a8(A.aW(a,"num?"),new Error())},
q1(a){return typeof a=="string"},
L(a){if(typeof a=="string")return a
throw A.a8(A.aW(a,"String"),new Error())},
jb(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a8(A.aW(a,"String?"),new Error())},
G(a){if(A.mL(a))return a
throw A.a8(A.aW(a,"JSObject"),new Error())},
ps(a){if(a==null)return a
if(A.mL(a))return a
throw A.a8(A.aW(a,"JSObject?"),new Error())},
mW(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.az(a[q],b)
return s},
qf(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.mW(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.az(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
mI(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.i(a4,"T"+(r+q))
for(p=t.iD,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.az(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.az(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.az(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.az(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.az(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
az(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.az(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.az(a.x,b)+">"
if(l===8){p=A.qr(a.x)
o=a.y
return o.length>0?p+("<"+A.mW(o,b)+">"):p}if(l===10)return A.qf(a,b)
if(l===11)return A.mI(a,b,null)
if(l===12)return A.mI(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
qr(a){var s=A.na(a)
if(s!=null)return s
return"minified:"+a},
pk(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
pj(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.j4(a,b,!1)
else if(typeof m=="number"){s=m
r=A.em(a,5,"#")
q=A.j9(s)
for(p=0;p<s;++p)q[p]=r
o=A.el(a,b,q)
n[b]=o
return o}else return m},
pi(a,b){return A.ms(a.tR,b)},
ph(a,b){return A.ms(a.eT,b)},
j4(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.mp(a,null,b,!1)
r.set(b,s)
return s},
en(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.mp(a,b,c,!0)
q.set(c,r)
return r},
mq(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.kV(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
mp(a,b,c,d){return A.p7(A.p1(a,b,c,d))},
c2(a,b){b.a=A.pP
b.b=A.pQ
return b},
em(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b3(null,null)
s.w=b
s.as=c
r=A.c2(a,s)
a.eC.set(c,r)
return r},
mn(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.pf(a,b,r,c)
a.eC.set(r,s)
return s},
pf(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cz(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.db(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.b3(null,null)
q.w=6
q.x=b
q.as=c
return A.c2(a,q)},
mm(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.pd(a,b,r,c)
a.eC.set(r,s)
return s},
pd(a,b,c,d){var s,r
if(d){s=b.w
if(A.cz(b)||b===t.K)return b
else if(s===1)return A.el(a,"av",[b])
else if(b===t.b||b===t.T)return t.gK}r=new A.b3(null,null)
r.w=7
r.x=b
r.as=c
return A.c2(a,r)},
pg(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b3(null,null)
s.w=13
s.x=b
s.as=q
r=A.c2(a,s)
a.eC.set(q,r)
return r},
ek(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
pc(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
el(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ek(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b3(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.c2(a,r)
a.eC.set(p,q)
return q},
kV(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ek(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b3(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.c2(a,o)
a.eC.set(q,n)
return n},
mo(a,b,c){var s,r,q="+"+(b+"("+A.ek(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b3(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.c2(a,s)
a.eC.set(q,r)
return r},
ml(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ek(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ek(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.pc(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b3(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.c2(a,p)
a.eC.set(r,o)
return o},
kW(a,b,c,d){var s,r=b.as+("<"+A.ek(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.pe(a,b,c,r,d)
a.eC.set(r,s)
return s},
pe(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.j9(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cw(a,b,r,0)
m=A.d2(a,c,r,0)
return A.kW(a,n,m,c!==m)}}l=new A.b3(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.c2(a,l)},
p1(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
p7(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.p3(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.mh(a,r,l,k,!1)
else if(q===46)r=A.mh(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cn(a.u,a.e,k.pop()))
break
case 94:k.push(A.pg(a.u,k.pop()))
break
case 35:k.push(A.em(a.u,5,"#"))
break
case 64:k.push(A.em(a.u,2,"@"))
break
case 126:k.push(A.em(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.p5(a,k)
break
case 38:A.p4(a,k)
break
case 63:p=a.u
k.push(A.mn(p,A.cn(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.mm(p,A.cn(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.p2(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.mi(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.p8(a.u,a.e,o)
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
return A.cn(a.u,a.e,m)},
p3(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
mh(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.pk(s,o.x)[p]
if(n==null)A.k('No "'+p+'" in "'+A.oB(o)+'"')
d.push(A.en(s,o,n))}else d.push(p)
return m},
p5(a,b){var s,r=a.u,q=A.mg(a,b),p=b.pop()
if(typeof p=="string")b.push(A.el(r,p,q))
else{s=A.cn(r,a.e,p)
switch(s.w){case 11:b.push(A.kW(r,s,q,a.n))
break
default:b.push(A.kV(r,s,q))
break}}},
p2(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.mg(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cn(p,a.e,o)
q=new A.fd()
q.a=s
q.b=n
q.c=m
b.push(A.ml(p,r,q))
return
case-4:b.push(A.mo(p,b.pop(),s))
return
default:throw A.b(A.et("Unexpected state under `()`: "+A.E(o)))}},
p4(a,b){var s=b.pop()
if(0===s){b.push(A.em(a.u,1,"0&"))
return}if(1===s){b.push(A.em(a.u,4,"1&"))
return}throw A.b(A.et("Unexpected extended operation "+A.E(s)))},
mg(a,b){var s=b.splice(a.p)
A.mi(a.u,a.e,s)
a.p=b.pop()
return s},
cn(a,b,c){if(typeof c=="string")return A.el(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.p6(a,b,c)}else return c},
mi(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cn(a,b,c[s])},
p8(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cn(a,b,c[s])},
p6(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.b(A.et("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.b(A.et("Bad index "+c+" for "+b.E(0)))},
n4(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ad(a,b,null,c,null)
r.set(c,s)}return s},
ad(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cz(d))return!0
s=b.w
if(s===4)return!0
if(A.cz(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ad(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.ad(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ad(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ad(a,b.x,c,d,e))return!1
return A.ad(a,A.kE(a,b),c,d,e)}if(s===6)return A.ad(a,p,c,d,e)&&A.ad(a,b.x,c,d,e)
if(q===7){if(A.ad(a,b,c,d.x,e))return!0
return A.ad(a,b,c,A.kE(a,d),e)}if(q===6)return A.ad(a,b,c,p,e)||A.ad(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.lZ)return!0
if(q===12){if(b===t.dY)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.ad(a,j,c,i,e)||!A.ad(a,i,e,j,c))return!1}return A.mK(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.mK(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.pW(a,b,c,d,e)}if(o&&q===10)return A.q0(a,b,c,d,e)
return!1},
mK(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ad(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ad(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ad(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ad(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ad(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
pW(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.en(a,b,r[o])
return A.mw(a,p,null,c,d.y,e)}return A.mw(a,b.y,null,c,d.y,e)},
mw(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ad(a,b[s],d,e[s],f))return!1
return!0},
q0(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ad(a,r[s],c,q[s],e))return!1
return!0},
db(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.cz(a))if(s!==6)r=s===7&&A.db(a.x)
return r},
cz(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.iD},
ms(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
j9(a){return a>0?new Array(a):v.typeUniverse.sEA},
b3:function b3(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fd:function fd(){this.c=this.b=this.a=null},
j3:function j3(a){this.a=a},
fb:function fb(){},
d_:function d_(a){this.a=a},
oT(){var s,r,q
if(self.scheduleImmediate!=null)return A.qt()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.da(new A.hu(s),1)).observe(r,{childList:true})
return new A.ht(s,r,q)}else if(self.setImmediate!=null)return A.qu()
return A.qv()},
oU(a){self.scheduleImmediate(A.da(new A.hv(t.O.a(a)),0))},
oV(a){self.setImmediate(A.da(new A.hw(t.O.a(a)),0))},
oW(a){t.O.a(a)
A.pa(0,a)},
pa(a,b){var s=new A.j_()
s.hx(a,b)
return s},
jm(a){return new A.f4(new A.S($.Q,a.j("S<0>")),a.j("f4<0>"))},
je(a,b){a.$2(0,null)
b.b=!0
return b.a},
cr(a,b){A.pu(a,b)},
jd(a,b){var s,r=b.$ti
r.j("1/").a(a)
s=b.a
if(r.j("av<1>").b(a))s.er(a)
else s.ez(a)},
jc(a,b){var s=A.au(a),r=A.bI(a),q=A.mJ(s,r)
s=new A.aH(s,r)
r=b.b
q=b.a
if(r)q.bV(s)
else q.bT(s)},
pu(a,b){var s,r,q=new A.jf(b),p=new A.jg(b)
if(a instanceof A.S)a.fq(q,p,t.z)
else{s=t.z
if(a instanceof A.S)a.e6(q,p,s)
else{r=new A.S($.Q,t._)
r.a=8
r.c=a
r.fq(q,p,s)}}},
jG(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.Q
return r.da(r,t.lD.a(new A.jH(s)),t.H,t.S,t.z)},
km(a){var s
if(t.W.b(a)){s=a.gbu()
if(s!=null)return s}return B.u},
lE(a,b){var s
b.a(a)
s=new A.S($.Q,b.j("S<0>"))
s.cO(a)
return s},
mJ(a,b){var s=$.Q
if(s===B.l)return null
s.ic(s,a,b)
return null},
pS(a,b){if($.Q!==B.l)A.mJ(a,b)
if(t.W.b(a)){b=a.gbu()
if(b==null){A.oq(a,B.u)
b=B.u}}else b=B.u
return new A.aH(a,b)},
kL(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.oC()
b.bT(new A.aH(new A.b_(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.f8(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.bA()
b.bU(n.a)
A.cm(b,p)
return}b.a^=2
o=b.b
o.bB(o,new A.is(n,b))},
cm(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.bw(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.cm(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.Q
if(h!==i)$.Q=i
else h=null
d=d.c
if((d&15)===8)new A.iw(q,e,n).$0()
else if(o){if((d&1)!==0)new A.iv(q,j).$0()}else if((d&2)!==0)new A.iu(e,q).$0()
if(h!=null)$.Q=h
d=q.c
if(d instanceof A.S){p=q.a.$ti
p=p.j("av<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.c7(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.kL(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.c7(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
qg(a,b){var s=t.U
if(s.b(a))return b.da(b,s.a(a),t.z,t.K,t.l)
s=t.w
if(s.b(a))return b.c6(b,s.a(a),t.z,t.K)
throw A.b(A.kl(a,"onError",u.c))},
q8(){var s,r
for(s=$.d0;s!=null;s=$.d0){$.eq=null
r=s.b
$.d0=r
if(r==null)$.ep=null
s.a.$0()}},
qn(){$.kZ=!0
try{A.q8()}finally{$.eq=null
$.kZ=!1
if($.d0!=null)$.lj().$1(A.n_())}},
mX(a){var s=new A.f5(a),r=$.ep
if(r==null){$.d0=$.ep=s
if(!$.kZ)$.lj().$1(A.n_())}else $.ep=r.b=s},
qk(a){var s,r,q,p=$.d0
if(p==null){A.mX(a)
$.eq=$.ep
return}s=new A.f5(a)
r=$.eq
if(r==null){s.b=p
$.d0=$.eq=s}else{q=r.b
s.b=q
$.eq=r.b=s
if(q==null)$.ep=s}},
qZ(a){var s=$.Q
if(B.l===s){A.l2(B.l,a)
return}A.l2(s,s.c5(s,a,t.H))
return},
rn(a,b){A.l7(a,"stream",t.K)
return new A.fj(b.j("fj<0>"))},
l3(a){return},
oX(a,b){if(b==null)b=A.qx()
if(t.b9.b(b))return a.da(a,t.U.a(b),t.z,t.K,t.l)
if(t.i6.b(b))return a.c6(a,t.w.a(b),t.z,t.K)
throw A.b(A.aQ("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
qa(a,b){var s=$.Q
s.bw(s,a,b)},
q9(){},
qh(a,b){A.qk(new A.jv(a,b))},
l2(a,b){if(B.l!==a)b=a.jm(b,t.H)
A.mX(b)},
hu:function hu(a){this.a=a},
ht:function ht(a,b,c){this.a=a
this.b=b
this.c=c},
hv:function hv(a){this.a=a},
hw:function hw(a){this.a=a},
j_:function j_(){},
j0:function j0(a,b){this.a=a
this.b=b},
f4:function f4(a,b){this.a=a
this.b=!1
this.$ti=b},
jf:function jf(a){this.a=a},
jg:function jg(a){this.a=a},
jH:function jH(a){this.a=a},
aH:function aH(a,b){this.a=a
this.b=b},
f8:function f8(){},
dU:function dU(a,b){this.a=a
this.$ti=b},
bC:function bC(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
S:function S(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
ip:function ip(a,b){this.a=a
this.b=b},
it:function it(a,b){this.a=a
this.b=b},
is:function is(a,b){this.a=a
this.b=b},
ir:function ir(a,b){this.a=a
this.b=b},
iq:function iq(a,b){this.a=a
this.b=b},
iw:function iw(a,b,c){this.a=a
this.b=b
this.c=c},
ix:function ix(a,b){this.a=a
this.b=b},
iy:function iy(a){this.a=a},
iv:function iv(a,b){this.a=a
this.b=b},
iu:function iu(a,b){this.a=a
this.b=b},
f5:function f5(a){this.a=a
this.b=null},
dL:function dL(){},
hf:function hf(a,b){this.a=a
this.b=b},
hg:function hg(a,b){this.a=a
this.b=b},
eh:function eh(){},
iR:function iR(a){this.a=a},
iQ:function iQ(a){this.a=a},
f6:function f6(){},
cO:function cO(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
cP:function cP(a,b){this.a=a
this.$ti=b},
cQ:function cQ(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
dV:function dV(){},
hx:function hx(a){this.a=a},
ej:function ej(){},
bW:function bW(){},
cj:function cj(a,b){this.b=a
this.a=null
this.$ti=b},
f9:function f9(){},
b9:function b9(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
iM:function iM(a,b){this.a=a
this.b=b},
fj:function fj(a){this.$ti=a},
hr:function hr(){},
hs:function hs(a,b,c){this.a=a
this.b=b
this.c=c},
jv:function jv(a,b){this.a=a
this.b=b},
oa(a,b,c){return b.j("@<0>").W(c).j("kv<1,2>").a(A.qF(a,new A.br(b.j("@<0>").W(c).j("br<1,2>"))))},
B(a,b){return new A.br(a.j("@<0>").W(b).j("br<1,2>"))},
ob(a){return new A.b8(a.j("b8<0>"))},
kx(a){return new A.b8(a.j("b8<0>"))},
oc(a,b){return b.j("kw<0>").a(A.qG(a,new A.b8(b.j("b8<0>"))))},
kQ(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
lM(a){var s,r
if(A.lb(a))return"{...}"
s=new A.bx("")
try{r={}
B.a.i($.aN,a)
s.a+="{"
r.a=!0
a.b6(0,new A.fQ(r,s))
s.a+="}"}finally{if(0>=$.aN.length)return A.a($.aN,-1)
$.aN.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
b8:function b8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bX:function bX(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fg:function fg(a){this.a=a
this.c=this.b=null},
bE:function bE(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
P:function P(){},
C:function C(){},
fO:function fO(a){this.a=a},
fP:function fP(a){this.a=a},
fQ:function fQ(a,b){this.a=a
this.b=b},
bw:function bw(){},
ee:function ee(){},
qb(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.au(r)
q=A.p(String(s),null,null)
throw A.b(q)}q=A.ji(p)
return q},
ji(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.fe(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.ji(a[s])
return a},
pm(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.nC()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
pl(a,b,c,d){var s=a?$.nB():$.nA()
if(s==null)return null
if(0===c&&d===b.length)return A.mr(s,b)
return A.mr(s,b.subarray(c,d))},
mr(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
pn(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
fe:function fe(a,b){this.a=a
this.b=b
this.c=null},
iD:function iD(a){this.a=a},
ff:function ff(a){this.a=a},
j7:function j7(){},
j6:function j6(){},
ew:function ew(){},
ey:function ey(){},
eJ:function eJ(){},
fJ:function fJ(a){this.a=a},
hq:function hq(){},
j8:function j8(a){this.b=0
this.c=a},
fp:function fp(a){this.a=a
this.b=16
this.c=0},
o0(a){var s=!0
if(typeof a!="number")s=typeof a=="string"
if(s)A.lC(a)},
lC(a){throw A.b(A.kl(a,"object","Expandos are not allowed on strings, numbers, bools, records or null"))},
qN(a,b){var s=A.lR(a,b)
if(s!=null)return s
throw A.b(A.p(a,null,null))},
n1(a){var s=A.eS(a)
if(s!=null)return s
throw A.b(A.p("Invalid double",a,null))},
nZ(a,b){a=A.a8(a,new Error())
if(a==null)a=A.bj(a)
a.stack=b.E(0)
throw a},
aS(a,b,c,d){var s,r=c?J.o4(a,d):J.o3(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
od(a,b,c){var s,r,q=A.f([],c.j("x<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a4)(a),++r)B.a.i(q,c.a(a[r]))
q.$flags=1
return q},
af(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.j("x<0>"))
s=A.f([],b.j("x<0>"))
for(r=J.bK(a);r.B();)B.a.i(s,r.gH())
return s},
lL(a,b){var s=A.od(a,!1,b)
s.$flags=3
return s},
bS(a,b,c){var s,r
A.lU(b,"start")
s=c-b
if(s<0)throw A.b(A.ax(c,b,null,"end",null))
if(s===0)return""
r=A.oD(a,b,c)
return r},
oD(a,b,c){var s=a.length
if(b>=s)return""
return A.op(a,b,c==null||c>s?s:c)},
eU(a){return new A.eH(a,A.lH(a,!1,!0,!1,!1,""))},
m0(a,b,c){var s=J.bK(b)
if(!s.B())return a
if(c.length===0){do a+=A.E(s.gH())
while(s.B())}else{a+=A.E(s.gH())
while(s.B())a=a+c+A.E(s.gH())}return a},
oC(){return A.bI(new Error())},
fE(a){if(typeof a=="number"||A.bl(a)||a==null)return J.c8(a)
if(typeof a=="string")return JSON.stringify(a)
return A.lS(a)},
o_(a,b){A.l7(a,"error",t.K)
A.l7(b,"stackTrace",t.l)
A.nZ(a,b)},
et(a){return new A.dd(a)},
aQ(a,b){return new A.b_(!1,null,b,a)},
kl(a,b,c){return new A.b_(!0,a,b,c)},
lT(a,b){return new A.dH(null,null,!0,a,b,"Value not in range")},
ax(a,b,c,d,e){return new A.dH(b,c,!0,a,d,"Invalid value")},
bv(a,b,c){if(0>a||a>c)throw A.b(A.ax(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.b(A.ax(b,a,c,"end",null))
return b}return c},
lU(a,b){if(a<0)throw A.b(A.ax(a,0,null,b,null))
return a},
lF(a,b,c,d){return new A.eD(b,!0,a,d,"Index out of range")},
bV(a){return new A.dO(a)},
m9(a){return new A.f1(a)},
b5(a){return new A.bR(a)},
b0(a){return new A.ex(a)},
p(a,b,c){return new A.be(a,b,c)},
o2(a,b,c){var s,r
if(A.lb(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.a.i($.aN,a)
try{A.q4(a,s)}finally{if(0>=$.aN.length)return A.a($.aN,-1)
$.aN.pop()}r=A.m0(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ks(a,b,c){var s,r
if(A.lb(a))return b+"..."+c
s=new A.bx(b)
B.a.i($.aN,a)
try{r=s
r.a=A.m0(r.a,a,", ")}finally{if(0>=$.aN.length)return A.a($.aN,-1)
$.aN.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
q4(a,b){var s,r,q,p,o,n,m,l=a.gM(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.B())return
s=A.E(l.gH())
B.a.i(b,s)
k+=s.length+2;++j}if(!l.B()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gH();++j
if(!l.B()){if(j<=4){B.a.i(b,A.E(p))
return}r=A.E(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gH();++j
for(;l.B();p=o,o=n){n=l.gH();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.i(b,"...")
return}}q=A.E(p)
r=A.E(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.i(b,m)
B.a.i(b,q)
B.a.i(b,r)},
eO(a,b,c,d){var s
if(B.n===c){s=J.aG(a)
b=J.aG(b)
return A.hl(A.by(A.by($.fB(),s),b))}if(B.n===d){s=J.aG(a)
b=J.aG(b)
c=J.aG(c)
return A.hl(A.by(A.by(A.by($.fB(),s),b),c))}s=J.aG(a)
b=J.aG(b)
c=J.aG(c)
d=J.aG(d)
d=A.hl(A.by(A.by(A.by(A.by($.fB(),s),b),c),d))
return d},
oi(a){var s,r,q=$.fB()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a4)(a),++r)q=A.by(q,J.aG(a[r]))
return A.hl(q)},
hU:function hU(){},
X:function X(){},
dd:function dd(a){this.a=a},
bz:function bz(){},
b_:function b_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dH:function dH(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
eD:function eD(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dO:function dO(a){this.a=a},
f1:function f1(a){this.a=a},
bR:function bR(a){this.a=a},
ex:function ex(a){this.a=a},
eP:function eP(){},
dK:function dK(){},
hV:function hV(a){this.a=a},
be:function be(a,b,c){this.a=a
this.b=b
this.c=c},
q:function q(){},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
aq:function aq(){},
h:function h(){},
fm:function fm(){},
he:function he(){this.b=this.a=0},
bx:function bx(a){this.a=a},
eA:function eA(a,b,c){this.a=a
this.b=b
this.$ti=c},
fY:function fY(a){this.a=a},
pv(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
c5(a,b,c,d){return d.a(a[b].apply(a,c))},
fz(a,b){var s=new A.S($.Q,b.j("S<0>")),r=new A.dU(s,b.j("dU<0>"))
a.then(A.da(new A.k_(r,b),1),A.da(new A.k0(r),1))
return s},
k_:function k_(a,b){this.a=a
this.b=b},
k0:function k0(a){this.a=a},
ko(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bv(b,c,B.c.a8(a.byteLength,s))
return J.nG(B.m.gbo(a),a.byteOffset+b*s,(c-b)*s)},
ho(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bv(b,c,B.c.a8(a.byteLength,s))
return J.nH(J.nK(a),a.byteOffset+b*s,(c-b)*s)},
ez:function ez(){},
kR(a,b){var s=b>0&&b<=1024?A.aS(b,null,!1,t.l7):null
return new A.fh(a,b,s,b<=0||b>1024?A.B(t.S,t.nS):null)},
cC(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
lv(a,b){return(B.c.fj(a,b)|B.c.eg(a,32-b))>>>0},
fD(a,b,c,d){var s=A.lv(A.cC((a^c)>>>0,2246822519),13),r=A.lv(A.cC((b^d)>>>0,3266489917),17)
s=A.cC(s+r>>>0,668265263)
return new A.T(s,A.cC((r^s>>>16)>>>0,374761393))},
lw(a,b,c){var s=a^c,r=b+A.cC(c,2654435761)>>>0
s=A.cC((s^s>>>15)>>>0,2246822519)
s=(s^s>>>13)>>>0
r=A.cC((r^r>>>16)>>>0,3266489917)
r=(r^r>>>15)>>>0
return new A.T(s,s===0&&r===0?1:r)},
nO(a,b,c){var s,r,q,p,o,n,m,l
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
r&2&&A.d(c)
if(!(p<c.length))return A.a(c,p)
c[p]=(o|n<<8|m<<16|l<<24)>>>0
q+=4}},
nP(a,b,c){var s,r,q,p,o,n,m
for(s=a.length,r=c.$flags|0,q=0,p=0;p<b;++p){if(!(p<s))return A.a(a,p)
o=a[p]
r&2&&A.d(c)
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
cS:function cS(a,b){this.a=a
this.b=b},
iN:function iN(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=0},
dG:function dG(a){this.a=a},
co:function co(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=null},
fh:function fh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.f=_.e=0},
fC:function fC(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
fN:function fN(a,b){this.a=a
this.b=b
this.c=0},
ak(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
cv(a,b){return(B.c.fj(a,b)|B.c.eg(a,32-b))>>>0},
eW(a,b,c){var s,r,q,p,o,n
if(c<=0)return
if(c<=8){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.d(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=0}return}p=$.nj()
s=b+c
for(o=b;o<s;o=n){n=o+16384
B.k.v(a,o,n<s?n:s,p)}},
eV(a,b,c){var s,r,q,p,o,n
if(c<=0)return
if(c<=16){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.d(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=0}return}p=$.ni()
s=b+c
for(o=b;o<s;o=n){n=o+65536
B.m.v(a,o,n<s?n:s,p)}},
lY(a,b,c,d){var s,r,q,p,o,n,m
if(c<=12){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.d(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=d}return}a.$flags&2&&A.d(a)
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
B.k.V(a,r,r+m,a,b)
o+=m}},
lX(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=d&255,h=d>>>8&255,g=d>>>16&255,f=d>>>24&255,e=c<<2>>>0
if(c<=8){s=b+e
for(r=a.$flags|0,q=b;q<s;){r&2&&A.d(a)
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
r&2&&A.d(a)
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
B.m.V(a,r,r+j,a,b)
l+=j}},
ow(a,b,c){var s,r,q,p,o,n=c-3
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
ov(a,b,c,d){var s,r,q,p=c-3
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
ch(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m=3266489917,l=(h&65535|(i&65535)<<16)>>>0,k=A.ak(A.cv(((2654435761^(d&65535|(e&65535)<<16))>>>0)+A.ak(l,m)>>>0,13),668265263),j=A.ak(A.cv(((2246822519^(f&65535|(g&65535)<<16))>>>0)+A.ak(l,374761393)>>>0,17),2654435761)
if(a!=null&&h>0&&i>0)for(s=a.length,r=0;r<i;++r){q=b+(g+r)*c+f
p=q+h
for(o=q;o<p;++o){if(!(o>=0&&o<s))return A.a(a,o)
n=a[o]
k=A.ak(A.cv(k+A.ak(n,m)>>>0,17),668265263)
j=A.ak(A.cv((j^A.ak(n,374761393))>>>0,13),2246822507)}}return A.lW(k,j)},
lW(a,b){var s=3266489917
a=A.ak((a^a>>>15)>>>0,2246822519)
a=A.ak((a^a>>>13)>>>0,s)
a=(a^a>>>16)>>>0
b=A.ak((b^b>>>16)>>>0,s)
b=A.ak((b^b>>>13)>>>0,668265263)
b=(b^b>>>15)>>>0
return new A.T(a,a===0&&b===0?1:b)},
oz(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=3266489917,b5=c4*c5,b6=c7<b5?c7:b5
if(c8){s=(c4&65535|(c5&65535)<<16)>>>0
r=A.ak(A.cv(((2654435761^(c0&65535|(c1&65535)<<16))>>>0)+A.ak(s,b4)>>>0,13),668265263)
q=A.ak(A.cv(((2246822519^(c2&65535|(c3&65535)<<16))>>>0)+A.ak(s,374761393)>>>0,17),2654435761)}else{r=0
q=0}for(p=b7.length,o=c6.length,n=0,m=-1,l=-1,k=0,j=!1,i=0;i<c5;++i){h=b8+(c3+i)*b9+c2
g=h+c4
if(c8)for(f=h;f<g;++f){if(!(f>=0&&f<p))return A.a(b7,f)
e=b7[f]
r=A.ak(A.cv(r+A.ak(e,b4)>>>0,17),668265263)
q=A.ak(A.cv((q^A.ak(e,374761393))>>>0,13),2246822507)}if(!j){d={}
j=!0
c=h>=0&&g<=p
d.a=h
for(;;){b=d.a
if(!(b<g)){j=!1
break}A:{if(!(b>=0&&b<p))return A.a(b7,b)
a=b7[b]
if(a===0){a0=c?A.ow(b7,b+1,g):new A.ha(d,g,b7).$0()
b=d.a
a1=a0-b
if(a1<2)a2=m!==2&&a1>=1
else a2=!0
if(a2){if(m===0){if(!(l>=0&&l<o))return A.a(c6,l)
b=c6[l]
c6.$flags&2&&A.d(c6)
c6[l]=b+a1}else{a3=n+1
if(a3>=b6)break
c6.$flags&2&&A.d(c6)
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
if(a2){a0=c?A.ov(b7,b+3,g,a):new A.hb(d,g,b7,a).$0()
a1=a0-d.a
if(m===1&&k===a){if(!(l>=0&&l<o))return A.a(c6,l)
b=c6[l]
c6.$flags&2&&A.d(c6)
c6[l]=b+a1}else{if(n+2>=b6)break
a3=n+1
c6.$flags&2&&A.d(c6)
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
c6.$flags&2&&A.d(c6)
c6[l]=a2+b0
if(b0<=8)for(b1=0;b1<b0;++b1){a2=n+b1
a4=b+b1
if(!(a4>=0&&a4<p))return A.a(b7,a4)
a4=b7[a4]
if(!(a2>=0&&a2<o))return A.a(c6,a2)
c6[a2]=a4}else B.k.V(c6,n,a3,b7,b)
n=a3}else{a2=n+1
a3=a2+b0
if(a3>=b6)break
c6.$flags&2&&A.d(c6)
if(!(n>=0&&n<o))return A.a(c6,n)
c6[n]=(b0|2147483648)>>>0
if(b0<=8)for(b1=0;b1<b0;++b1){a4=a2+b1
a5=b+b1
if(!(a5>=0&&a5<p))return A.a(b7,a5)
a5=b7[a5]
if(!(a4>=0&&a4<o))return A.a(c6,a4)
c6[a4]=a5}else B.k.V(c6,a2,a3,b7,b)
l=n
n=a3
m=2}}}}}b2=c8?A.lW(r,q):B.J
b3=j||n>=b5?-1:n
return new A.eb(b2.a,b2.b,b3)},
ox(a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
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
if(k===0){if(p)A.eW(a8,i,j)
o=m}else if(k===1){if(m>=a7)return!1
o=m+1
if(!(m>=0&&m<q))return A.a(a6,m)
A.lY(a8,i,j,a6[m])}else if(k===2){if(j>a7-m)return!1
if(j<=8)for(h=a8.$flags|0,g=0;g<j;++g){f=i+g
e=m+g
if(!(e>=0&&e<q))return A.a(a6,e)
e=a6[e]
h&2&&A.d(a8)
if(!(f>=0&&f<a8.length))return A.a(a8,f)
a8[f]=e}else B.k.V(a8,i,i+j,a6,m)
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
b=a0}else{a1=B.c.a8(a0,b3)
a2=a0-a1*b3
i+=a+a1*d
b=a2}}else while(a>0){a3=b3-b
a4=a<a3?a:a3
A.eW(a8,i,a4)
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
A.lY(a8,i,a4,a5)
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
p&2&&A.d(a8)
if(!(h>=0&&h<a8.length))return A.a(a8,h)
a8[h]=f}else B.k.V(a8,i,i+a4,a6,o)
o+=a4
i+=a4
b+=a4
a-=a4
if(b===b3){i+=d
b=0}}}else return!1}return c===s},
oy(a,b,c,d,e,f,g,h,i,j,k,l){if(b<=0||b>a.length||f<0||h<=0||i<=0||e<f+h)return!1
if(d+(g+i-1)*e+f+h<<2>>>0>c.length)return!1
if(j&&l>0)A.eV(c,d<<2>>>0,l)
return A.ou(a,b,c,d,e,f,g,h,i,j||k)},
oA(a,b,c,d,e,f,g,h,i,a0){var s,r,q,p,o,n,m,l,k,j
if(i&&a0>0)A.eV(b,c<<2>>>0,a0)
for(s=a.length,r=b.$flags|0,q=0,p=0;p<h;++p){o=c+(f+p)*d+e<<2>>>0
for(n=0;n<g;++n,q=m){m=q+1
if(!(q>=0&&q<s))return A.a(a,q)
l=a[q]
r&2&&A.d(b)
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
ou(a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=b5*b6,a7=b1+b4*b2+b3
if(b3===0&&b2===b5){for(s=a8.length,r=!b7,q=b0.$flags|0,p=0,o=0;p<a9;){n=p+1
if(!(p>=0&&p<s))return A.a(a8,p)
m=a8[p]
l=m>>>30
k=m&1073741823
if(k<=0||k>a6-o)return!1
j=a7+o<<2>>>0
if(l===0){if(r)A.eV(b0,j,k<<2>>>0)
p=n}else if(l===1){if(n>=a9)return!1
p=n+1
if(!(n>=0&&n<s))return A.a(a8,n)
A.lX(b0,j,k,a8[n])}else if(l===2){if(k>a9-n)return!1
i=n+k
for(h=j,p=n;p<i;p=n){n=p+1
if(!(p>=0&&p<s))return A.a(a8,p)
g=a8[p]
q&2&&A.d(b0)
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
b=a0}else{a1=B.c.a8(a0,b5)
a2=a0-a1*b5
j+=q+a1*d
b=a2}}else while(a>0){a3=b5-b
a4=a<a3?a:a3
q=a4<<2>>>0
A.eV(b0,j,q)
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
A.lX(b0,j,a4,a5)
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
r&2&&A.d(b0)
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
ha:function ha(a,b,c){this.a=a
this.b=b
this.c=c},
hb:function hb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
py(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.k.v(a,0,b,$.ln())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.k.v(a,s,q,$.ln())}},
jS(a){var s=0,r=A.jm(t.H),q,p,o,n,m
var $async$jS=A.jG(function(b,c){if(b===1)return A.jc(c,r)
for(;;)switch(s){case 0:n=A
m=A
s=2
return A.cr(A.fz(A.G(v.G.WebAssembly.instantiate(a)),t.m),$async$jS)
case 2:o=n.G(m.G(c.instance).exports)
for(q=0;q<16;++q){p=B.ac[q]
if(!(typeof o[p]==="function"))throw A.b(A.b5("Missing FastLottie Wasm function: "+p))}o._initialize()
if(t.a.a(A.G(o.memory).buffer).byteLength===0)throw A.b(A.b5("FastLottie Wasm memory is empty"))
$.m=o
return A.jd(null,r)}})
return A.je($async$jS,r)},
aX(a){var s,r,q=$.m
q.toString
s=a===0?1:a
r=A.j(q.malloc(s))>>>0
if(r===0)throw A.b(A.b5("Could not allocate "+a+" Wasm bytes"))
B.m.au(A.kC(t.a.a(A.G($.m.memory).buffer),r,a),0,a,0)
return r},
fV(a){var s=new A.bf(!0,a,null,null),r=$.m!=null
if(r)s.c=A.aX(a*4)
else s.d=new Uint32Array(a)
return s},
c7(a,b){var s
if(b<=0)return
s=a.b
if(b>s)throw A.b(A.ax(b,0,s,"count",null))
s=a.c
if(s!=null){$.a7=$.a7+1
$.m.fastlottie_clear_pixels(s,b)}else A.py(a.gt(),b)},
r_(a,b,c,d,e,f,g){var s,r,q,p=a.c
if(p!=null&&e.b!=null&&d>0&&f>=0&&f*2<=e.a){if(f===0)return!0
$.a7=$.a7+1
s=$.m
s.toString
r=a.b
q=e.b
q.toString
A.c5(s,"fastlottie_fill_solid_spans_v2",[p,r,b,c,d,q,f,g],t.H)
return!0}return!1},
n5(a,b,c,d,e,f,g){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||c<=0||b<0||d.b<e*f||b+(f-1)*c+e>a.b)return!1
$.a7=$.a7+1
s=$.m
s.toString
A.c5(s,"fastlottie_blend_rect",[r,b,c,q,e,f,g],t.H)
return!0},
qS(a,b,c,d,e,f,g,h){if(h>=255)return A.n5(a,b,c,d,e,f,g)
return!1},
qT(a,b,c,d,e,f,g,h){var s,r=a.c,q=e.b
if(r==null||q==null||d<=0||f<0||f*2>e.a)return!1
if(f===0)return!0
$.a7=$.a7+1
s=$.m
s.toString
A.c5(s,"fastlottie_blend_solid_v2",[r,a.b,b,c,d,q,f,g,h],t.H)
return!0},
qW(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||i<=0||j<=0||c<=0||b<0||g<0||h<0||g+i>e||h+j>f||d.b<e*f||b+(j-1)*c+i>a.b)return!1
$.a7=$.a7+1
s=$.m
s.toString
A.c5(s,"fastlottie_inner_shadow",[r,b,c,q,e,f,g,h,i,j,k,l,m,n,o,p],t.H)
return!0},
qV(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2,a3,a4,a5){var s,r,q,p,o=a.c
if(o==null||e.b==null||g.c==null||d<=0||f<0||f*2>e.a||g.b<1024)return!1
if(f===0)return!0
$.a7=$.a7+1
s=$.m
s.toString
r=a.b
q=e.b
q.toString
p=g.c
p.toString
A.c5(s,"fastlottie_gradient_spans_v2",[o,r,b,c,d,q,f,p,h,i,j?1:0,k,l,m,n,a0,a1,a2,a3,a4,a5],t.H)
return!0},
qU(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q=a.c,p=e.c,o=f.c,n=!0
if(q!=null)if(p!=null)if(o!=null)if(g>0)if(h>0)if(d>0)if(i>=b)if(j>=c){n=g*h
n=e.b<n||f.b<n}if(n)return!1
n=i-b
if((j-c)*d+n<0||(j+h-1-c)*d+n+g>a.b)return!1
$.a7=$.a7+1
n=$.m
n.toString
s=a.b
r=k?1:0
A.c5(n,"fastlottie_composite_matte",[q,s,b,c,d,p,o,g,h,i,j,r,l?1:0],t.H)
return!0},
oh(){var s,r=$.m==null
if(r)return null
s=A.j($.m.fl_dense_new())
return s!==0?new A.fR(s,A.aX(16)):null},
og(){var s,r=$.fS
if(r!=null){$.ds=$.ds+1
return r}s=A.oh()
if(s==null)return null
$.fS=s
$.ds=1
return s},
bt:function bt(a){this.a=a
this.c=this.b=null},
bf:function bf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fR:function fR(a,b){var _=this
_.a=a
_.b=b
_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
fU:function fU(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fT:function fT(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
bi(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
while(a instanceof A.D)a=a.a
if(a instanceof A.O){s=a.c
if((s.y&8)===0){r=a8.eP(b0)
A.bk(s,b,a0,a1,a2,a3,a4,a5,r)
q=r[0]
p=r[1]
o=r[2]
n=r[3]
m=r[4]
l=r[5]}else{l=a5
m=a4
n=a3
o=a2
p=a1
q=a0}for(k=J.aa(a.gaD())-1,s=b0+1,j=t.n,i=t.o,h=t.j,g=t.u;k>=0;--k){f=a.a
A.bi(J.v(h.b(f)?g.a(f):A.f([j.a(f)],i),k),b,q,p,o,n,m,l,a6,a7,a8,a9,s)}return}if(a instanceof A.aM){e=A.pG(a.a,a.b,b,A.l_(a0,a1,a2,a3,a6),a8,a9,b0)
if(e!=null&&e.r>0)a7.ao(e,a0,a1,a2,a3,a4,a5)
return}if(a instanceof A.aB){s=a.a
j=s.length
if(j===0)return
i=a.b
if(i===1){for(k=0;k<s.length;++k)A.bi(s[k],b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0)
return}if(j===1){if(i===3||i===4)return
if(0>=j)return A.a(s,0)
A.bi(s[0],b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0)
return}if(a.gai())d=a8.j_(a,b,a9,b0)
else{d=a8.hD(b0)
A.mu(a,b,A.l_(a0,a1,a2,a3,a6),d,a8,a9,b0)}if(d.r>0)a7.ao(d,a0,a1,a2,a3,a4,a5)
return}if(a.gai()){a7.ao(a8.dh(a,b),a0,a1,a2,a3,a4,a5)
return}if(a0===1&&a1===0&&a2===0&&a3===1&&a4===0&&a5===0)A.jk(a,b,a6,a7)
else{c=a8.dG
c.k(0)
A.jk(a,b,A.l_(a0,a1,a2,a3,a6),c)
a7.ao(c,a0,a1,a2,a3,a4,a5)}},
l_(a,b,c,d,e){var s=Math.max(a*a+b*b,c*c+d*d)
return s<=1e-12?e:e/s},
mH(b9,c0,c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=b9.b,b6=b5.q(c0),b7=b6.length,b8=b7/6|0
if(b8===0)return
s=b9.c
r=b9.d
if(r.length!==0){q=b5.b
p=q.a.a
o=q.e
if(!(o>=0&&o<p.length))return A.a(p,o)
if(c0<=p[o]){n=B.a.gab(r).a
s=n}else if(c0>=q.ge0()){n=B.a.gaH(r).a
s=n}else{b5=b5.r
if(!(b5<r.length))return A.a(r,b5)
m=r[b5]
l=m.a
k=m.b
n=l&&k
s=l}}else n=s
c2.ag(s)
j=n?b8:b8-1
if(!b9.e)if(c3!=null){b5=c3.a
i=b5[0]
h=b5[1]
g=b5[2]
f=b5[3]
e=b5[4]
d=b5[5]
if(0>=b7)return A.a(b6,0)
c=b6[0]
if(1>=b7)return A.a(b6,1)
b=b6[1]
c2.u(i*c+g*b+e,h*c+f*b+d)
for(a=1;a<=j;++a,b=a7,c=a6){a0=(a-1)*6
a1=(a===b8?0:a)*6
b5=a0+4
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a2=b6[b5]
b5=a0+5
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a3=b6[b5]
b5=a1+2
if(!(b5<b7))return A.a(b6,b5)
a4=b6[b5]
b5=a1+3
if(!(b5<b7))return A.a(b6,b5)
a5=b6[b5]
if(!(a1<b7))return A.a(b6,a1)
a6=b6[a1]
b5=a1+1
if(!(b5<b7))return A.a(b6,b5)
a7=b6[b5]
b5=Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001&&Math.abs(a4)<=0.0001&&Math.abs(a5)<=0.0001
r=i*a6+g*a7
q=h*a6+f*a7
if(b5)c2.u(r+e,q+d)
else{if(!(a0>=0&&a0<b7))return A.a(b6,a0)
a8=b6[a0]+a2
b5=a0+1
if(!(b5<b7))return A.a(b6,b5)
a9=b6[b5]+a3
b0=a6+a4
b1=a7+a5
c2.a2(i*c+g*b+e,h*c+f*b+d,i*a8+g*a9+e,h*a8+f*a9+d,i*b0+g*b1+e,h*b0+f*b1+d,r+e,q+d,c1)}}}else{if(0>=b7)return A.a(b6,0)
c=b6[0]
if(1>=b7)return A.a(b6,1)
b=b6[1]
c2.u(c,b)
for(a=1;a<=j;++a,b=a7,c=a6){a0=(a-1)*6
a1=(a===b8?0:a)*6
b5=a0+4
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a2=b6[b5]
b5=a0+5
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a3=b6[b5]
b5=a1+2
if(!(b5<b7))return A.a(b6,b5)
a4=b6[b5]
b5=a1+3
if(!(b5<b7))return A.a(b6,b5)
a5=b6[b5]
if(!(a1<b7))return A.a(b6,a1)
a6=b6[a1]
b5=a1+1
if(!(b5<b7))return A.a(b6,b5)
a7=b6[b5]
if(Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001&&Math.abs(a4)<=0.0001&&Math.abs(a5)<=0.0001)c2.u(a6,a7)
else{if(!(a0>=0&&a0<b7))return A.a(b6,a0)
b5=b6[a0]
r=a0+1
if(!(r<b7))return A.a(b6,r)
c2.a2(c,b,b5+a2,b6[r]+a3,a6+a4,a7+a5,a6,a7,c1)}}}else{b5=(n?0:b8-1)*6
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
c=b6[b5];++b5
if(!(b5<b7))return A.a(b6,b5)
b=b6[b5]
c2.u(c,b)
for(a=1;a<=j;++a,b=a7,c=a6){b2=b8-a
if(n){b3=B.c.a7(b2+1,b8)
b4=B.c.a7(b2,b8)
b2=b3}else b4=b2-1
a0=b2*6
a1=b4*6
b5=a0+2
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a2=b6[b5]
b5=a0+3
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a3=b6[b5]
b5=a1+4
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a4=b6[b5]
b5=a1+5
if(!(b5>=0&&b5<b7))return A.a(b6,b5)
a5=b6[b5]
if(!(a1>=0&&a1<b7))return A.a(b6,a1)
a6=b6[a1]
b5=a1+1
if(!(b5<b7))return A.a(b6,b5)
a7=b6[b5]
if(Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001&&Math.abs(a4)<=0.0001&&Math.abs(a5)<=0.0001)c2.u(a6,a7)
else{if(!(a0>=0&&a0<b7))return A.a(b6,a0)
b5=b6[a0]
r=a0+1
if(!(r<b7))return A.a(b6,r)
c2.a2(c,b,b5+a2,b6[r]+a3,a6+a4,a7+a5,a6,a7,c1)}}}c2.ad()},
mu(a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a3.k(0)
s=a0.a
r=s.length
if(r===0)return
if(0>=r)return A.a(s,0)
r=a6+1
A.bi(s[0],a1,1,0,0,1,0,0,a2,a3,a4,a5,r)
if(s.length===1){s=a0.b
if(s===3||s===4)a3.k(0)
return}q=a4.hE(a6)
p=a4.hF(a6)
o=a4.ck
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
d=t.t
c=t.S
b=t.L
o=a4.ck=new A.h0(n,m,l,k,j,i,h,g,f,new Uint8Array(256),A.f([],e),A.f([],e),A.f([],t.iA),A.f([],d),A.f([],d),A.f([],d),A.B(c,b),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.B(c,b),A.f([],e),A.f([],e),A.f([],t.df),A.f([],t.fC),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],d),A.f([],d),A.f([],d),A.f([],e))}for(n=a0.b,m=n!==3,l=n===4,k=n!==2,j=n===5,a=1;a<s.length;++a){if(a3.r===0)i=!m||l
else i=!1
if(i)break
q.x=q.w=q.r=q.f=0
q.y=!1
A.bi(s[a],a1,1,0,0,1,0,0,a2,q,a4,a5,r)
p.x=p.w=p.r=p.f=0
p.y=!1
if(!A.qy(a3,q,n,p,o)){if(!k||j)a3.ao(q,1,0,0,1,0,0)
continue}a3.x=a3.w=a3.r=a3.f=0
a3.y=!1
a3.ao(p,1,0,0,1,0,0)}},
jk(a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(a3 instanceof A.ah){A.mH(a3,a4,a5,a6,null)
return}if(a3 instanceof A.aV){a6.ag(!0)
s=a6.gji()
a3.ik(a4,s,s,new A.jl(a6,a5),a6.gjB())
return}if(a3 instanceof A.aL){r=a3.d.q(a4)
q=a3.e.q(a4)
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
if(a3.b){l=n*0.5522847498307936
k=m*0.5522847498307936
a6.ag(!0)
s=o-m
a6.u(p,s)
j=p+l
i=p+n
h=o-k
g=o+k
f=o+m
e=p-l
d=p-n
if(!a3.c){a6.a2(p,s,j,s,i,h,i,o,a5)
a6.a2(i,o,i,g,j,f,p,f,a5)
a6.a2(p,f,e,f,d,g,d,o,a5)
a6.a2(d,o,d,h,e,s,p,s,a5)}else{a6.a2(p,s,e,s,d,h,d,o,a5)
a6.a2(d,o,d,g,e,f,p,f,a5)
a6.a2(p,f,j,f,i,g,i,o,a5)
a6.a2(i,o,i,h,j,s,p,s,a5)}a6.ad()
return}s=a3.f.q(a4)
if(0>=s.length)return A.a(s,0)
c=B.d.G(s[0],0,Math.min(Math.abs(n),Math.abs(m)))
if(c<=0.0001){a6.ag(!0)
s=p+n
j=o-m
a6.u(s,j)
i=o+m
h=p-n
if(!a3.c){a6.u(s,i)
a6.u(h,i)
a6.u(h,j)}else{a6.u(h,j)
a6.u(h,i)
a6.u(s,i)}a6.ad()
return}b=c*0.5522847498307936
a6.ag(!0)
s=p+n
j=o-m
i=j+c
a6.u(s,i)
h=o+m
g=s-c
f=p-n
e=i-b
d=h-c
a=g+b
a0=f+c
if(!a3.c){a6.u(s,d)
a1=d+b
a6.a2(s,d,s,a1,a,h,g,h,a5)
a6.u(a0,h)
a2=a0-b
a6.a2(a0,h,a2,h,f,a1,f,d,a5)
a6.u(f,i)
a6.a2(f,i,f,e,a2,j,a0,j,a5)
a6.u(g,j)
a6.a2(g,j,a,j,s,e,s,i,a5)}else{a6.a2(s,i,s,e,a,j,g,j,a5)
a6.u(a0,j)
a1=a0-b
a6.a2(a0,j,a1,j,f,e,f,i,a5)
a6.u(f,d)
i=d+b
a6.a2(f,d,f,i,a1,h,a0,h,a5)
a6.u(g,h)
a6.a2(g,h,a,h,s,i,s,d,a5)}a6.ad()}},
pG(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=c.length
if(a0>=b)return null
s=a.b.q(a1)
if(0>=s.length)return A.a(s,0)
r=B.d.G(s[0],0,100)/100
s=a.c.q(a1)
if(0>=s.length)return A.a(s,0)
q=B.d.G(s[0],0,100)/100
p=Math.abs(q-r)
if(p<0.000001)return null
if(!(a0<c.length))return A.a(c,a0)
o=c[a0]
n=a3.hI(a4)
s=a4+1
A.bi(o,a1,1,0,0,1,0,0,a2,n,a3,s,a5)
if(p>=0.999999)return n
m=Math.min(r,q)
l=a.d.q(a1)
if(0>=l.length)return A.a(l,0)
k=B.d.a7(m+l[0]/360,1)
j=k+p
if(!a.e){i=A.mP(o,a1,a2,a3,n,s,a5)
h=0}else{g=a3.il(a4,a,a1,a2)
if(g==null){g=a3.hG(a4,b+1)
g.$flags&2&&A.d(g)
m=g.length
if(0>=m)return A.a(g,0)
g[0]=0
for(f=0,e=0;e<b;){if(!(e<c.length))return A.a(c,e)
l=c[e]
f+=A.mP(l,a1,a2,a3,e===a0?n:null,s,a5);++e
if(!(e<m))return A.a(g,e)
g[e]=f}a3.iI(a4,a,a1,a2)}c=g.length
if(!(b<c))return A.a(g,b)
i=g[b]
if(!(a0<c))return A.a(g,a0)
h=g[a0]}d=a3.hH(a4)
c=a3.cm
A.mF(n,k*i-h,Math.min(j,1)*i-h,d,c)
if(j>1)A.mF(n,-h,(j-1)*i-h,d,c)
return d},
mP(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i,h
if(a.gai()){s=d.io(a)
if(s!=null)return s}r=A.bh()
if(e!=null)r.sdT(e)
else{r.sdT(d.hC(f))
A.bi(a,b,1,0,0,1,0,0,c,r.a1(),d,f,g)}q=0
p=0
for(;;){o=r.b
if(o===r)A.k(A.t(""))
if(!(p<o.r))break
A:{n=o.c
if(!(p<n.length))return A.a(n,p)
m=n[p]
o=o.d
if(!(p<o.length))return A.a(o,p)
l=o[p]
if(l-m<2)break A
for(k=m+1;k<l;++k){o=r.b
if(o===r)A.k(A.t(""))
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
if(o===r)A.k(A.t(""))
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
q+=Math.sqrt(n*n+o*o)}}++p}if(a.gai()){o=d.cr
o.J(0,a)
if(o.a>=256)o.J(0,new A.a9(o,o.$ti.j("a9<1>")).gab(0))
n=d.rx
n.toString
o.l(0,a,new A.ao(n,q,t.hN))}return q},
mF(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
k=a7.aX(l+1)
k.$flags&2&&A.d(k)
q=k.length
if(0>=q)return A.a(k,0)
k[0]=0
for(j=0;j<l;j=h){i=p+j
h=j+1
g=p+B.c.a7(h,n)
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
if(a1>a0+1e-7)if(m&&a0<=1e-7&&a1>=a-1e-7){a6.ag(!0)
for(a2=p;a2<o;++a2){q=a3.a
if(!(a2>=0&&a2<q.length))return A.a(q,a2)
q=q[a2]
f=a3.b
if(!(a2<f.length))return A.a(f,a2)
a6.u(q,f[a2])}a6.ad()}else A.mE(a3,p,n,m,k,l,a0,a1,a6)
s+=a
if(s>=a5)break}},
mE(a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5-1
for(s=a4.length,r=0;r<a;){q=B.c.O(r+a,1)
p=q+1
if(!(p<s))return A.a(a4,p)
if(a4[p]<=a6)r=p
else a=q}a8.ag(!1)
o=a1+r
p=r+1
n=a1+B.c.a7(p,a2)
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
a8.u(j+(p-j)*k,h+(m[n]-h)*k)
for(g=r;g<a5;g=f){f=g+1
if(!(f<s))return A.a(a4,f)
e=a4[f]
d=a1+g
c=a1+B.c.a7(f,a2)
if(a7<=e+1e-9){if(!(g<s))return A.a(a4,g)
p=a4[g]
b=e-p
s=b<=1e-12?0:B.d.G((a7-p)/b,0,1)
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
a8.u(j+(p-j)*s,h+(m[c]-h)*s)
break}p=a0.a
if(!(c>=0&&c<p.length))return A.a(p,c)
p=p[c]
m=a0.b
if(!(c<m.length))return A.a(m,c)
a8.u(p,m[c])}a8.ad()},
mv(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=b2.a,a9=a8.length,b0=b2.c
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
n=B.d.a7(a8[0],s)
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
f=b5.aX(g+1)
f.$flags&2&&A.d(f)
q=f.length
if(0>=q)return A.a(f,0)
f[0]=0
for(e=0;e<g;e=c){d=j+e
c=e+1
b=j+B.c.a7(c,i)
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
if((a5&1)===0&&a7>a6+1e-7)A.mE(b1,j,i,h,f,g,a6,a7,b4)
a5=(a5+1)%a9
if(!(a5<a8))return A.a(b0,a5)
a4=b0[a5]}}},
bm(a,b,c,d,e,f,g,h,i,j){var s,r,q=f+h,p=g+i,o=q*q+p*p
if(o>1e-12&&j<5){s=1/Math.sqrt(o)
q*=s
p*=s
if(b*(1-(f*q+g*p))>c){r=j+1
A.bm(a,b,c,d,e,f,g,q,p,r)
a.u(d+b*q,e+b*p)
A.bm(a,b,c,d,e,q,p,h,i,r)
return}}if(j===0)a.u(d+b*h,e+b*i)},
l5(a,b,c,d,e,f,g,h,i){A.bm(a,b,c,d,e,f,g,h,i,0)
a.u(d+b*h,e+b*i)},
jF(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a8?-1:1,d=b.length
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
if(Math.abs(k)<0.0001&&l>0){a.u((j+h)*0.5,(i+g)*0.5)
return}if(k>=0)d=!(k<0.0001&&l<-0.999)
else d=!1
if(d){a.u(j,i)
a.u(a6,a7)
a.u(h,g)
return}if(a3===1){d=1+l
d=d>0.000001&&2<=a1*d}else d=!1
if(d){f=a0/(1+l)
a.u(a6+(n+m)*f,a7+(s+p)*f)}else if(a3===2){a.u(j,i)
if(l<-0.999){A.l5(a,a0,a2,a6,a7,n,s,s,q)
A.l5(a,a0,a2,a6,a7,s,q,m,p)}else A.l5(a,a0,a2,a6,a7,n,s,m,p)}else{a.u(j,i)
a.u(h,g)}},
mD(e6,e7,e8,e9,f0,f1,f2,f3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5
if(e7<=0)return
if(f3.a&&f3.jF(e6,e7,e8,e9,f0,f1,f2))return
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
c=m.aX(e)
b=l.aX(e)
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
if(q){f2.ag(!0)
h=b3+e7
f2.u(h,b4)
A.bm(f2,e7,r,b3,b4,1,0,0,1,0)
a=b3+k
f2.u(a,b4+e7)
A.bm(f2,e7,r,b3,b4,0,1,-1,0,0)
a0=b4+k
f2.u(b3+j,a0)
A.bm(f2,e7,r,b3,b4,-1,0,0,-1,0)
f2.u(a,b4+j)
A.bm(f2,e7,r,b3,b4,0,-1,1,0,0)
f2.u(h,a0)
f2.ad()}else if(p){f2.ag(!0)
h=b3-e7
a=b4-e7
f2.u(h,a)
a0=b3+e7
f2.u(a0,a)
a=b4+e7
f2.u(a0,a)
f2.u(h,a)
f2.ad()}continue}b5=d?a7:a7-1
b6=o.aX(b5)
b7=n.aX(b5)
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
b7[b8]=0}}if(d){f2.ag(!0)
for(c4=b5-1,c5=0;c5<a7;++c5){c6=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.jF(f2,b6,b7,e7,s,r,e9,c6,c5,h,b[c5],!1)}f2.ad()
f2.ag(!0)
for(c5=a7-1;c5>=0;--c5){c7=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.jF(f2,b6,b7,e7,s,r,e9,c5,c7,h,b[c5],!0)}f2.ad()}else{f2.ag(!0)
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
if(p)f2.u(c8-a4,c9-e7*a0)
else f2.u(c8,c9)
for(h=a7-1,c5=1;c5<h;++c5){if(!(c5<a2))return A.a(c,c5)
a0=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.jF(f2,b6,b7,e7,s,r,e9,c5-1,c5,a0,b[c5],!1)}d0=b5-1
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
f2.u(d5+a0,d6+h)
f2.u(d7+a0,d8+h)}else if(q){f2.u(d5,d6)
A.bm(f2,e7,r,d1,d2,h,d3,d3,d4,0)
h=e7*d4
f2.u(d1+a0,d2+h)
a0=-d3
A.bm(f2,e7,r,d1,d2,d3,d4,d4,a0,0)
f2.u(d1+h,d2+e7*a0)}else{f2.u(d5,d6)
f2.u(d7,d8)}for(c5=a7-2;c5>=1;c5=d9){d9=c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.jF(f2,b6,b7,e7,s,r,e9,c5,d9,h,b[c5],!0)}e0=c[0]
e1=b[0]
e2=b6[0]
e3=b7[0]
h=-e3
a=e7*h
e4=e0-a
a0=e7*e2
e5=e1-a0
if(p)f2.u(e4-a0,e5-e7*e3)
else if(q){f2.u(e4,e5)
a1=-e2
A.bm(f2,e7,r,e0,e1,e3,a1,a1,h,0)
f2.u(e0+e7*a1,e1+a)
A.bm(f2,e7,r,e0,e1,a1,h,h,e2,0)
f2.u(e0+a,e1+a0)}else f2.u(e4,e5)
f2.ad()}}},
qy(a,b,c,d,e){var s,r,q,p,o
d.k(0)
if(c===1){d.ao(a,1,0,0,1,0,0)
d.ao(b,1,0,0,1,0,0)
return!0}s=A.mR(a)
r=s==null
if(!r&&!isFinite(s.a[0]))return!1
q=A.mR(b)
p=q==null
if(!p&&!isFinite(q.a[0]))return!1
if(r){if(c===3||c===4||p)return!0
return A.l4(a,b,c,d,e)}if(p){if(c===4)return!0
return A.l4(a,b,c,d,e)}r=s.a
p=r[2]
o=q.a
if((p<o[0]-0.000006||o[2]<r[0]-0.000006||r[3]<o[1]-0.000006||o[3]<r[1]-0.000006)&&c===4)return!0
return A.l4(a,b,c,d,e)},
mR(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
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
return new A.bF([j,i,h,g])},
l4(p2,p3,p4,p5,p6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1={}
p1.a=p1.b=0
s=p6.z
B.a.k(s)
r=new A.jx(p1,p6)
if(!r.$2(p2,1)||!r.$2(p3,0))return!1
if(p1.b===0)return!0
B.a.b0(s,new A.jy(p6))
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
a=B.d.G(0.0000025*b,1e-12,0.49)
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
c1=B.d.G(0.0000025*c0,1e-12,0.49)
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
B.a.i(p[m],d5)}}if(c6<=0.000006){d5=(c4*e+c5*d)*a2
if(d5>a&&d5<a3){++o
if(o>32768)return!1
if(!(m<p.length))return A.a(p,m)
B.a.i(p[m],d5)}}if(c9<=0.000006){d6=(c7*b7+c8*b8)*d4
if(d6>c1&&d6<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.i(p[a8],d6)}}if(d2<=0.000006){d6=(d0*b7+d1*b8)*d4
if(d6>c1&&d6<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.i(p[a8],d6)}}}if(!(d3&&c6<=0.000006))d7=c9<=0.000006&&d2<=0.000006
else d7=!0
if(d7||a7<=1e-13){a5=b1
continue}}d8=b4-k
d9=b5-j
e0=1/c2
d5=(d8*b8-d9*b7)*e0
d6=(d8*d-d9*e)*e0
e1=0.000006*c0
if(d5>=-a0&&d5<=a4&&d6>=-e1&&d6<=1+e1){e2=B.d.G(d5,0,1)
e3=B.d.G(d6,0,1)
a7=k+e2*e-(b4+e3*b7)
a9=j+e2*d-(b5+e3*b8)
if(a7*a7+a9*a9<=14400000000000002e-26){if(e2>a&&e2<a3){++o
if(o>32768)return!1
if(!(m<p.length))return A.a(p,m)
B.a.i(p[m],e2)}if(e3>c1&&e3<1-c1){++o
if(o>32768)return!1
if(a8>>>0!==a8||a8>=p.length)return A.a(p,a8)
B.a.i(p[a8],e3)}}}a5=b1}B.a.sp(q,a5)
B.a.i(q,m)}e4=p6.at
B.a.k(e4)
e5=p6.ax
B.a.k(e5)
e6=p6.ay
B.a.k(e6)
e7=p6.ch
e7.k(0)
e8=new A.jE(e7,e4,e5,e6)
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
if(g4.length!==0){B.a.ei(g4)
for(l=f6-f4,a1=f7-f5,g6=0,g7=0;g7<g4.length;++g7){d5=g4[g7]
if(d5-g6<=1e-9||1-d5<=1e-9)continue
g8=s?d5:1-d5
g9=e8.$3(f4+l*d5,f5+a1*d5,f9+g8)
if(g9!==g5){a3=g3?f8:0
if(!A.mt(g5,g9,a3,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1
g6=d5
g5=g9}}}h0=e8.$3(f6,f7,g2)
if(h0!==g5){s=g3?f8:0
if(!A.mt(g5,h0,s,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1}}h1=e9.length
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
if(h8>=Math.abs(s-e5[d6]))B.a.i(h4,h6)
else B.a.i(h5,h6)
if(h8>0)B.a.i(h2,h6)
s=e5.length
if(!(d6<s))return A.a(e5,d6)
p=e5[d6]
if(!(h7<s))return A.a(e5,h7)
if(p!==e5[h7])B.a.i(h3,h6)}if(h4.length===0&&h5.length===0)return!0
B.a.b0(h2,new A.jz(e4,e9))
B.a.b0(h4,new A.jA(e4,e9,f0))
B.a.b0(h3,new A.jB(e5,e9,f0))
B.a.b0(h5,new A.jC(e5,e9,f0))
h9=p6.k1
B.a.k(h9)
i0=p6.k2
B.a.k(i0)
i1=p6.k3
B.a.k(i1)
i2=p6.k4
for(s=t.X;i2.length<e4.length;)B.a.i(i2,A.f([],s))
for(m=0;m<e4.length;++m){if(!(m<i2.length))return A.a(i2,m)
B.a.k(i2[m])}i3=new A.jw(h9,i0,i1,i2)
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
B.a.i(i4,j1);++i6}for(j2=0,j3=0,a5=0,a6=0;a6<i4.length;++a6){j4=i4[a6]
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
j8=A.jj(j2!==0,j3!==0,p4)
j9=A.jj(j2+s!==0,j3+p!==0,p4)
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
B.a.i(k0,j1);++k2}for(k5=0,k6=0,a5=0,a6=0;a6<k0.length;++a6){j4=k0[a6]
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
l4=A.jj(k5!==0,k6!==0,p4)
if(l4===A.jj(k5-s*l3!==0,k6-p*l3!==0,p4))continue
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
for(m8=m5,m9=m6;n0=m8-1,n1=!1,m8>0;m8=n0,m9=n3){B.a.l(i1,m9,!0)
if(!(m9>=0&&m9<h9.length))return A.a(h9,m9)
d6=h9[m9]
if(!(m9<i0.length))return A.a(i0,m9)
h7=i0[m9]
B.a.i(l6,d6)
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
n3=j1}}}}if(!n1||l6.length<3){p5.x=p5.w=p5.r=p5.f=0
return p5.y=!1}o0=l6.length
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
o4=m}}B.a.i(m4,m4.length)
B.a.i(l8,l7.length)
B.a.aG(l7,l6)
B.a.i(l9,l7.length)
B.a.i(m0,o4)
B.a.i(m1,o1)
B.a.i(m2,o2)
B.a.i(m3,o3)}B.a.b0(m4,new A.jD(m1,m3,m2))
for(o9=0;o9<m4.length;++o9){p0=m4[o9]
if(!(p0<l8.length))return A.a(l8,p0)
s=l8[p0]
if(!(p0<l9.length))return A.a(l9,p0)
p=l9[p0]
if(!(p0<m0.length))return A.a(m0,p0)
A.pF(l7,s,p,m0[p0],e4,e5,p5)}return!0},
jj(a,b,c){var s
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
mQ(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
kX(a,b){var s=4294967296,r=B.c.P(a,s),q=B.c.P(b,s)
return(A.mQ((a>>>0^r>>>0)>>>0,73856093)^A.mQ((b>>>0^q>>>0)>>>0,19349663))&2147483647},
mt(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.length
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
k=b}j=A.kX(k,l)
i=a7.h(0,j)
if(i!=null)for(d=i.length,r=a3.length,h=a4.length,g=0;g<d;++g){f=i[g]
if(!(f>=0&&f<r))return A.a(a3,f)
if(a3[f]===k){if(!(f<h))return A.a(a4,f)
e=a4[f]===l}else e=!1
if(e){if(!(f<a5.length))return A.a(a5,f)
B.a.l(a5,f,a5[f]+m)
if(!(f<a6.length))return A.a(a6,f)
B.a.l(a6,f,a6[f]+n)
return!0}}d=a3.length
if(d>=32768)return!1
B.a.i(a3,k)
B.a.i(a4,l)
B.a.i(a5,m)
B.a.i(a6,n)
r=a7.h(0,j)
if(r==null){r=A.f([],t.X)
a7.l(0,j,r)}B.a.i(r,d)
return!0},
pF(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4-a3
a8.ag(!0)
for(s=0,r=0,q=0,p=0;p<a1;++p){o=a5+p
n=a3+B.c.a7(o,a1)
m=a2.length
if(!(n<m))return A.a(a2,n)
l=a2[n]
n=a6.length
if(!(l>=0&&l<n))return A.a(a6,l)
k=a6[l]
j=a7.length
if(!(l<j))return A.a(a7,l)
i=a7[l]
o=a3+B.c.a7(o+1,a1)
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
if((e*c+d*b)/o>0.999999&&Math.abs(e*b-d*c)/o<=0.000001)continue}}a8.u(k,i);++q
r=i
s=k}a8.ad()},
or(a,b,c){var s,r,q,p=A.f7(b)
p.jn(a,null)
if(!!0){s=[]
for(r=new A.aJ(null,A.a6(null).j("aJ<1,2>")).gM(0);r.B();){q=r.d
s.push(new A.eC(q.a,q.b))}A.lL(s,t.fn)}return new A.cg(p)},
os(a,b,c){var s,r,q,p,o,n,m=A.qq(a,b)
if(m!=null)return m
s=A.qi(a)
r=new Float32Array(256)
q=new Float64Array(64)
p=a.length
o=new A.iJ(a,p,!s,r,q,A.B(t.S,t.K),new DataView(new ArrayBuffer(8)))
if(p>=3&&a[0]===239&&a[1]===187&&a[2]===191)o.d=3
o.C()
n=o.aF(null)
o.C()
r=o.d
if(r!==p)A.k(A.p("Unexpected trailing character at "+r,null,null))
if(!t.P.b(n))A.k(B.a1)
r=$.lm()
r.$ti.j("1?").a(s)
r.a.set(n,s)
return A.or(n,b,!1)},
lV(a,b){var s,r=a*16777619,q=b.length
for(s=0;s<q;++s)r=(r*16777619^B.d.ga3(b[s]))&1073741823
return r},
mT(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Raster output is too small"
if(d<0||e<0||d>65535||e>65535)throw A.b(A.aQ("Raster dimensions "+d+"x"+e+" must be in 0..65535",h))
s=d
r=d*e
n=s
if(typeof n!=="number")return n.a6()
if(!(n<d))if(e>0){n=s
m=B.c.a8(c.gt().length,e)
if(typeof n!=="number")return n.aK()
m=n>m
n=m}else n=!1
else n=!0
if(n)throw A.b(A.aQ(g,h))
n=s
if(typeof n!=="number")return n.Z()
l=n*e
if(l>c.gt().length)throw A.b(A.aQ(g,h))
n=f.r
m=!1
if(n)if(f.b)if(d>0)if(e>0)if(d<=4096)if(e<=4096){k=a.b
k===$&&A.J()
if(k>0){m=a.c
m===$&&A.J()
m=m>0}}if(m)if(!f.CW&&n){f.CW=!0
f.gbj()
f.ay=null}if(f.b)A.c7(c,l)
else A.bT(c.gt(),l)
n=!0
if(d>0)if(e>0){m=a.b
m===$&&A.J()
if(!(m<=0)){n=a.c
n===$&&A.J()
n=n<=0}}if(n)return
n=a.b
n===$&&A.J()
q=d/n
n=a.c
n===$&&A.J()
p=e/n
o=f.rx
f.rx=a
f.i4(r)
try{A.jt(a,b,255,c,0,0,s,0,0,d,e,q,0,0,p,0,0,h,f,0,!0,f.b)
if(f.cx)f.ij()
j=Math.max(A.j(r),f.bD)
f.bD=0
i=j<=65536&&!f.k3
f.k3=!1
if(i){if(++f.cp>=16){f.cp=0
f.ks()}}else f.cp=0}finally{if(f.cx){f.cx=!1
f.dx=null}f.siQ(o)
if(o==null)f.eC()}},
jt(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
if(b9>=c1||c0>=c2||b4<=0)return
b=b2.fy
s=b==null?b2.fy=A.oY(b2):b
r=s.w
if(J.l(r,0))return
q=d3?b5:null
if((Math.abs(c4)>=1e-9||Math.abs(c5)>=1e-9)&&s.ay.length!==0){p=d0.ap
o=b2.z
if(o)d0.ap=d0.d7(b2.w.length)
else d0.ap=null
try{n=b2.w
m=J.aa(n)-1
for(;;){a=m
if(typeof a!=="number")return a.aB()
if(!(a>=0))break
A:{l=J.v(n,m)
if(!l.ch){a=l
if(!a.e)a=(a.b!=null||a.f!=null)&&b3>=a.c&&b3<a.d
else a=!1
a=!a}else a=!0
if(a)break A
A.l1(l,b3,b4,b5,q,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3)}a=m
if(typeof a!=="number")return a.bc()
m=a-1}}finally{if(o)--d0.cz
d0.sbR(p)}return}k=s.a>0
a0=k?d0.d7(s.a):null
j=d0.ap
i=s.db&&b2.z
if(i)d0.ap=d0.d7(b2.w.length)
else d0.ap=null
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
h=new A.ju(b3,b4,b9,c0,c1,c2,a1,a2,a3,a4,a5,d0.jH,a6,c3,c4,c5,c6,c7,c8,s,a0,d0.jG,d2,a9,b5,b6,b7,b8,c9,d0,d3,a7,a8,d0.jI,d0.jJ,d0.jK,s.cy,b0,q,d1)
try{if(s.dx.length>=3){g=s.jO(b3)
a=g
if(typeof a!=="number")return a.aB()
if(a>=0){f=B.f.h(s.dy,g)
a=s.dy
b1=g
if(typeof b1!=="number")return b1.T();++b1
if(b1>>>0!==b1||b1>=a.length)return A.a(a,b1)
e=a[b1]
d=s.fr
c=f
for(;;){a=c
b1=e
if(typeof a!=="number")return a.a6()
if(typeof b1!=="number")return A.r(b1)
if(!(a<b1))break
a=J.v(d,c)
b1=c
if(typeof b1!=="number")return b1.T()
h.$2(a,J.v(d,b1+1))
a=c
if(typeof a!=="number")return a.T()
c=a+2}return}}h.$2(0,r)}finally{if(i)--d0.cz
if(k)--d0.cz
d0.sbR(j)}},
l1(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
if(!b2.cF(b3))return
if(d1.cx&&b5===d1.dx)d1.aE()
if(b2.fY(b3,b4)===0)return
s=b2.ay
r=b2.Q
q=b2.y
p=q===2||q===4
o=b2.ax?255:b4
n=s!=null
m=n&&s.cF(b3)&&s.fY(b3,o)>0
if(n&&!m&&!p)return
if(!m){if(r===0)A.cu(b2,b3,b4,b5,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,0,!0,!1,!1,!1,!0)
else{l=b2.aA(b3)
if(l!=null){k=A.a1(A.d5(l,c4,c6,c8),c0,c2,-1)
j=A.a1(A.d6(l,c5,c7,c9),c1,c3,-1)
i=A.a0(A.d3(l,c4,c6,c8),c0,c2,1)
h=A.a0(A.d4(l,c5,c7,c9),c1,c3,1)
g=i-k
f=h-j
if(g>0&&f>0){if(b2.f==null){q=b2.b
e=q==null?b1:q.geh()}else e=b1
q=!1
if(e!=null){n=e.r
if(n!=null){if(b6!=null){q=$.m
q=q!=null&&!n.gdW()}}else q=!0}if(q){A.cu(b2,b3,b4,b5,b7,b8,b9,k,j,i,h,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,r,!0,!1,!1,!1,!0)
return}q=g*f
d=d1.aR(d2*3+2,q)
if(d4)A.c7(d,q)
else A.bT(d.gt(),q)
A.cu(b2,b3,b4,d,k,j,g,k,j,i,h,c4,c5,c6,c7,c8,c9,d0,d1,d2+1,d3,d4,0,!0,!0,!1,!1,!0)
if(!(b6!=null&&A.n5(b6,(j-b8)*b9+k-b7,b9,d,g,f,r)))A.m4(b5.gt(),k-b7,j-b8,b9,d.gt(),0,0,g,g,f,r,255)}}}return}c=q===3||q===4
b=b2.aA(b3)
if(b==null)return
a=A.a1(A.d5(b,c4,c6,c8),c0,c2,-1)
a0=A.a1(A.d6(b,c5,c7,c9),c1,c3,-1)
a1=A.a0(A.d3(b,c4,c6,c8),c0,c2,1)
a2=A.a0(A.d4(b,c5,c7,c9),c1,c3,1)
if(a>=a1||a0>=a2)return
a3=s.aA(b3)
if(a3!=null){a4=A.a1(A.d5(a3,c4,c6,c8),a,a1,-1)
a5=A.a1(A.d6(a3,c5,c7,c9),a0,a2,-1)
a6=A.a0(A.d3(a3,c4,c6,c8),a,a1,1)
a7=A.a0(A.d4(a3,c5,c7,c9),a0,a2,1)}else{a7=c1
a6=c0
a5=a7
a4=a6}a8=a4<a6&&a5<a7
if(!p&&!a8)return
if(p&&!a8&&r===0&&d0==null){A.cu(b2,b3,b4,b5,b7,b8,b9,a,a0,a1,a2,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,0,!0,!1,!1,!1,!0)
return}k=p?a:a4
j=p?a0:a5
i=p?a1:a6
h=p?a2:a7
g=i-k
f=h-j
a9=g*f
q=d2*3
d=d1.aR(q,a9)
if(d4)A.c7(d,a9)
else A.bT(d.gt(),a9)
n=d2+1
A.cu(b2,b3,b4,d,k,j,g,k,j,i,h,c4,c5,c6,c7,c8,c9,b1,d1,n,d3,d4,0,!0,!0,!1,!1,!0)
b0=d1.aR(q+1,a9)
if(d4)A.c7(b0,a9)
else A.bT(b0.gt(),a9)
if(a8)A.cu(s,b3,o,b0,k,j,g,a4,a5,a6,a7,c4,c5,c6,c7,c8,c9,b1,d1,n,d3,d4,0,!0,!0,!c,!1,!0)
if(d0!=null)A.pD(b5.gt(),b7,b8,b9,d.gt(),b0.gt(),g,f,k,j,p,c,r,d0)
else if(r===0&&d4&&A.qU(b5,b7,b8,b9,d,b0,g,f,k,j,p,c))++d1.at
else A.pC(b5.gt(),b7,b8,b9,d.gt(),b0.gt(),g,f,k,j,p,c,r)},
pD(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=c0+b8,a9=c1+b9,b0=c5.a.gt(),b1=c5.b*2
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
a6=a3===255?a0:A.R(a0,a3)
if(j)a6=A.ar(a6,e)
if(a6===0)continue
a7=c+b
if(r){if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.y(a6,b2[a7])}else{if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.bg(a6,b2[a7],c4)}b2.$flags&2&&A.d(b2)
if(!(a7>=0&&a7<s))return A.a(b2,a7)
b2[a7]=a}}},
pC(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
if(a7<=0||a8<=0)return
s=a9-a2
r=a7*a8
if((b0-a3)*a4+s<0||(b0+a8-1-a3)*a4+s+a7>a1.length||r>a5.length||r>a6.length)return
q=!b2
if(q&&b3===0){if(!b1){A.pA(a1,a3,a4,s,a5,a6,a7,a8,b0)
return}A.pB(a1,a3,a4,s,a5,a6,a7,a8,b0)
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
a=d===255?g:A.R(g,d)
a0=j+i
if(o){if(!(a0>=0&&a0<p))return A.a(a1,a0)
h=A.y(a,a1[a0])}else{if(!(a0>=0&&a0<p))return A.a(a1,a0)
h=A.bg(a,a1[a0],b3)}a1.$flags&2&&A.d(a1)
if(!(a0>=0&&a0<p))return A.a(a1,a0)
a1[a0]=h}}},
pA(b0,b1,b2,b3,b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=b6-3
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
if((d&c&b&a)>>>0>=4278190080){if((k&i&g&e)>>>0>=4278190080){b0.$flags&2&&A.d(b0)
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
j=A.y(k,b0[a0])
b0.$flags&2&&A.d(b0)
b0[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
i=A.y(i,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
g=A.y(g,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
e=A.y(e,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=e}}m+=4
continue}a1=d>>>24
if(k!==0&&a1!==0){a2=a1===255?k:A.R(k,a1)
if(!(a0>=0&&a0<q))return A.a(b0,a0)
j=A.y(a2,b0[a0])
b0.$flags&2&&A.d(b0)
b0[a0]=j}a3=c>>>24
if(i!==0&&a3!==0){a2=a3===255?i:A.R(i,a3)
j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.y(a2,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=h}a4=b>>>24
if(g!==0&&a4!==0){a2=a4===255?g:A.R(g,a4)
j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.y(a2,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=h}a5=a>>>24
if(e!==0&&a5!==0){a2=a5===255?e:A.R(e,a5)
j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.y(a2,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=h}m+=4}while(m<b6){j=o+m
if(!(j>=0&&j<s))return A.a(b4,j)
a6=b4[j]
if(a6!==0){if(!(j<r))return A.a(b5,j)
a7=b5[j]>>>24
if(a7!==0){a2=a7===255?a6:A.R(a6,a7)
a8=n+m
if(!(a8>=0&&a8<q))return A.a(b0,a8)
j=A.y(a2,b0[a8])
b0.$flags&2&&A.d(b0)
b0[a8]=j}}++m}}},
pB(b0,b1,b2,b3,b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=b6-3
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
if(((d|c|b|a)&4278190080)>>>0===0){if((k&i&g&e)>>>0>=4278190080){b0.$flags&2&&A.d(b0)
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
j=A.y(k,b0[a0])
b0.$flags&2&&A.d(b0)
b0[a0]=j}if(i!==0){j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
i=A.y(i,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=i}if(g!==0){j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
g=A.y(g,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=g}if(e!==0){j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
e=A.y(e,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=e}}m+=4
continue}a1=255-(d>>>24)
if(k!==0&&a1!==0){a2=a1===255?k:A.R(k,a1)
if(!(a0>=0&&a0<q))return A.a(b0,a0)
j=A.y(a2,b0[a0])
b0.$flags&2&&A.d(b0)
b0[a0]=j}a3=255-(c>>>24)
if(i!==0&&a3!==0){a2=a3===255?i:A.R(i,a3)
j=a0+1
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.y(a2,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=h}a4=255-(b>>>24)
if(g!==0&&a4!==0){a2=a4===255?g:A.R(g,a4)
j=a0+2
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.y(a2,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=h}a5=255-(a>>>24)
if(e!==0&&a5!==0){a2=a5===255?e:A.R(e,a5)
j=a0+3
if(!(j>=0&&j<q))return A.a(b0,j)
h=A.y(a2,b0[j])
b0.$flags&2&&A.d(b0)
b0[j]=h}m+=4}while(m<b6){j=o+m
if(!(j>=0&&j<s))return A.a(b4,j)
a6=b4[j]
if(a6!==0){if(!(j<r))return A.a(b5,j)
a7=255-(b5[j]>>>24)
if(a7!==0){a2=a7===255?a6:A.R(a6,a7)
a8=n+m
if(!(a8>=0&&a8<q))return A.a(b0,a8)
j=A.y(a2,b0[a8])
b0.$flags&2&&A.d(b0)
b0[a8]=j}}++m}}},
d5(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
d3(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
d6(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
d4(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
fw(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
fx(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
fu(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
fv(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
a1(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.d.aZ(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
a0(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.d.cd(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
bk(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k,j=a.y
if((j&8)!==0){i.$flags&2&&A.d(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g
i[5]=h
return}if((j&2)!==0){a.cX(b)
s=a.Q
r=a.as
i.$flags&2&&A.d(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g+c*s+e*r
i[5]=h+d*s+f*r
return}q=a.e2(b)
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
mA(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h=a.cx,g=h*6,f=a3.b
if(!(h<f.length))return A.a(f,h)
if(f[h]===a3.c)return g
s=a3.a
r=a.db
if(r==null){q=a2
p=a1
o=a0
n=e
m=d
l=c}else{k=A.mA(r,b,c,d,e,a0,a1,a2,a3,a4)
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
q=s[j]}A.bk(a.a,b,l,m,n,o,p,q,a4)
f=a4[0]
s.$flags&2&&A.d(s)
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
i.$flags&2&&A.d(i)
if(!(h<i.length))return A.a(i,h)
i[h]=f
return g},
cu(m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9=null
if(!m0.cF(m1))return
g=o1?m3:l9
f=o6?255:m0.h9(m1,m2)
e=o3?m0.bN(m1):255
if(f===0||e===0)return
if(!o6)d=o5&&f===255&&e===255
else d=!0
c=d?l9:m0.as
if(c!=null){b=m0.aA(m1)
if(b==null)return
d=m7-65537
a=m9+65537
a0=A.a1(A.d5(b,n1,n3,n5),d,a,-1)
a1=m8-65537
a2=n0+65537
a3=A.a1(A.d6(b,n2,n4,n6),a1,a2,-1)
a4=A.a0(A.d3(b,n1,n3,n5),d,a,1)
a5=A.a0(A.d4(b,n2,n4,n6),a1,a2,1)
a6=Math.max(a0,m7)
a7=Math.max(a3,m8)
a8=Math.min(a4,m9)
a9=Math.min(a5,n0)
if(a6>=a8||a7>=a9)return
d=c.a
a=c.b
b0=n1*d+n3*a
b1=n2*d+n4*a
b2=isFinite(b0)?B.d.G(b0,-65537,65537):0
b3=isFinite(b1)?B.d.G(b1,-65537,65537):0
b4=B.d.X(b2*256)
b5=B.d.X(b3*256)
d=-b4
b6=B.c.ba(B.c.O(d,8),32)
a=-b5
b7=B.c.ba(B.c.O(a,8),32)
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
m=o4&&n7==null&&J.l(s,0)&&J.l(r,0)&&c4===a6&&c5===a7&&c6===a8&&c7===a9
d=o
a=q
if(typeof d!=="number")return d.bc()
if(typeof a!=="number")return A.r(a)
c8=d-a
a=n
d=p
if(typeof a!=="number")return a.bc()
if(typeof d!=="number")return A.r(d)
c9=a-d
l=m?m3:n8.aR(n9*3+2,c8*c9)
k=m?m4:q
j=m?m5:p
d0=m?m4:c4
d1=m?m5:c5
i=m?m6:c8
if(!m){d=c8*c9
if(n8.b)A.c7(l,d)
else A.bT(l.gt(),d)}h=n8.ap
n8.ap=null
try{d=s
if(typeof d!=="number")return A.r(d)
a=r
if(typeof a!=="number")return A.r(a)
a1=m?n9:n9+1
a2=m?o1:n8.b
A.cu(m0,m1,255,l,k,j,i,q,p,o,n,n1,n2,n3,n4,n5+d,n6+a,l9,n8,a1,o0,a2,0,!1,!1,!1,!0,!0)}finally{n8.sbR(h)}d2=A.aU(f*e)
if(!o5)d3=b4===0&&b5===0
else d3=!0
d=!1
if(!d3)if(n7==null)if(o2===0)if(g!=null)if(J.l(i,c8))if(d0===c4)if(d1===c5)d=(!m||d2===255)&&A.qW(g,(a7-m5)*m6+a6-m4,m6,l,c8,c9,a6-c4,a7-c5,a8-a6,a9-a7,b6,b7,b8,b9,(255-c.bp(16)<<16|255-c.bp(8)<<8|255-c.bp(0))>>>0,d2)
if(d)return
A.pz(c,d2,o2,l.gt(),d0,d1,i,new A.bF([c4,c5,c6,c7]),m3.gt(),m4,m5,m6,new A.bF([a6,a7,a8,a9]),b6,b7,b8,b9,m,d3,n7)
return}d4=o7?m0.at:l9
if(d4==null)d5=l9
else{d6=d4.a.q(m1)
d=d4.b.q(m1)
if(0>=d.length)return A.a(d,0)
d=A.c3(d[0])
a=d6.length
if(0>=a)return A.a(d6,0)
a1=A.c3(d6[0])
if(1>=a)return A.a(d6,1)
a2=A.c3(d6[1])
if(2>=a)return A.a(d6,2)
d5=(d<<24|a1<<16|a2<<8|A.c3(d6[2]))>>>0}d7=o5&&d5!=null&&d5>>>24===255?l9:d5
if(e!==255||d7!=null){d=d7==null
d2=d?e:A.aU((d7>>>24)*e)
if(d2===0)return
b=m0.aA(m1)
if(b==null)return
a6=A.a1(A.d5(b,n1,n3,n5),m7,m9,-1)
a7=A.a1(A.d6(b,n2,n4,n6),m8,n0,-1)
a8=A.a0(A.d3(b,n1,n3,n5),m7,m9,1)
a9=A.a0(A.d4(b,n2,n4,n6),m8,n0,1)
c8=a8-a6
c9=a9-a7
if(c8<=0||c9<=0)return
a=c8*c9
l=n8.aR(n9*3+2,a)
if(o1)A.c7(l,a)
else A.bT(l.gt(),a)
A.cu(m0,m1,m2,l,a6,a7,c8,a6,a7,a8,a9,n1,n2,n3,n4,n5,n6,n7,n8,n9+1,o0,o1,0,!1,!1,o5,!1,!1)
d8=l.gt()
d9=m3.gt()
e0=(a7-m5)*m6+a6-m4
for(a=d9.length,a1=o2===0,a2=d8.length,e1=d9.$flags|0,e2=0;e2<c9;++e2,e0+=m6)for(e3=e2*c8,e4=0;e4<c8;++e4){e5=e3+e4
if(!(e5>=0&&e5<a2))return A.a(d8,e5)
e6=d8[e5]
if(e6===0)continue
if(d)e7=A.R(e6,d2)
else{e8=(e6>>>24)*d2+128
e7=A.R((d7&16777215|4278190080)>>>0,B.c.O(e8+B.c.O(e8,8),8))}e9=e0+e4
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.y(e7,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.bg(e7,d9[e9],o2)}e1&2&&A.d(d9)
if(!(e9>=0&&e9<a))return A.a(d9,e9)
d9[e9]=e5}return}if(m0.gdV()){f0=m0.db
f1=n8.fm(n9)
if(f0==null)A.bk(m0.a,m1,n1,n2,n3,n4,n5,n6,f1)
else{f2=n8.ap
if(f2!=null){f3=A.mA(f0,m1,n1,n2,n3,n4,n5,n6,f2,f1)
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
A.bk(m0.a,m1,a,a1,a2,e1,e3,f4[e5],f1)}else{for(e6=f0,f5=1;e6!=null;e6=e6.db)++f5
f6=n8.h0
while(f6.length<f5)B.a.i(f6,l9)
f7=f5-1
for(e6=m0;e6!=null;e6=e6.db,f7=f8){f8=f7-1
B.a.l(f6,f7,e6)}for(f9=n6,g0=n5,g1=n4,g2=n3,g3=n2,g4=n1,e9=0;e9<f5;++e9){if(!(e9<f6.length))return A.a(f6,e9)
A.bk(f6[e9].a,m1,g4,g3,g2,g1,g0,f9,f1)
B.a.l(f6,e9,l9)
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
g4=n1}g5=o0&&m0.gbG()
g6=m0.z
d=g6!=null
if(d&&m0.gdU()){g7=g5&&m0.gjT()
g8=g7?n8.fg(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0):l9
if(g8==null){g9=n8.hB(n9)
g9.k(0)
A.qe(g6,m1,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9,n8,n9)
if(g7)n8.dc(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9)}else g9=g8
if(g9.b===0)return
if(n7!=null){h0=n8.hy(n9)
A.hc(g9,n7,h0)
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
h8=a1}h9=!h8&&h1!=null&&d&&m0.gdU()&&m0.ir(m1)
if(h9){c8=h4-h2
d=c8*(h5-h3)
i0=n8.aR(n9*3+2,d)
if(o1)A.c7(i0,d)
else A.bT(i0.gt(),d)
i1=l9
i2=c8
j=h3
k=h2
i3=0}else{i1=h1
i3=o2
i2=m6
j=m5
k=m4
i0=m3}if(!a)A.mS(h6,m1,f,i0,k,j,i2,h2,h3,h4,h5,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1,i3)
if(h7!=null){i4=m0.fQ(m1)
d=h7.b
d===$&&A.J()
a=h7.c
a===$&&A.J()
i5=h7.gdX()
if(Math.abs(g3)<1e-9&&Math.abs(g2)<1e-9){i6=i5?h7.aA(i4):h7.gfM()
if(i6!=null){i7=i5?1:0
d=-i7
i8=A.a1(A.d5(i6,g4,g2,g0),h2,h4,d)
i9=A.a0(A.d3(i6,g4,g2,g0),h2,h4,i7)
j0=A.a1(A.d6(i6,g3,g1,f9),h3,h5,d)
j1=A.a0(A.d4(i6,g3,g1,f9),h3,h5,i7)
if(i8<i9&&j0<j1)if(!i5)A.jt(h7,i4,f,i0,k,j,i2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1)
else{j2=i9-i8
j3=j1-j0
j4=h9?n9+1:n9
d=j2*j3
j5=n8.aR(j4*3+2,d)
if(o1)A.c7(j5,d)
else A.bT(j5.gt(),d)
A.jt(h7,i4,255,j5,i8,j0,j2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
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
k8=e5?e6:A.ar(e6,k3)
if(a1)k8=A.R(k8,f)
if(k8===0)continue
e9=k5+k6
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.y(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.bg(k8,d9[e9],i3)}e3&2&&A.d(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=k7}}}else if(!o1||!A.qS(i0,(j0-j)*i2+(i8-k),i2,j5,j2,j3,i3,f))A.m4(i0.gt(),i8-k,j0-j,i2,j5.gt(),0,0,j2,j2,j3,i3,f)}}}else{i6=h7.aA(i4)
if(i6!=null){k9=A.a1(A.d5(i6,g4,g2,g0),h2,h4,-1)
l0=A.a1(A.d6(i6,g3,g1,f9),h3,h5,-1)
l1=A.a0(A.d3(i6,g4,g2,g0),h2,h4,1)
l2=A.a0(A.d4(i6,g3,g1,f9),h3,h5,1)
if(k9<l1&&l0<l2){j2=l1-k9
j4=h9?n9+1:n9
a1=j2*(l2-l0)
j5=n8.aR(j4*3+2,a1)
if(o1)A.c7(j5,a1)
else A.bT(j5.gt(),a1)
l3=i5?255:f
l4=i5?f:255
A.jt(h7,i4,l3,j5,k9,l0,j2,k9,l0,l1,l2,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
a1=n8.xr
a1.k(0)
a1.ag(!0)
a1.u(g0,f9)
a2=g4*d
d=g3*d
a1.u(a2+g0,d+f9)
e1=g2*a
a=g1*a
a1.u(a2+e1+g0,d+a+f9)
a1.u(e1+g0,a+f9)
a1.ad()
n8.bk(a1,!1,n8.gcP(),k9,l0,l1,l2)
l5=n8.gcP()
if(i1!=null){A.hc(n8.gcP(),i1,n8.gc4())
l5=n8.gc4()}j7=l5.b*2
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
if(e6!==0){k8=e5?e6:A.ar(e6,k3)
if(a2)k8=A.R(k8,l4)
if(k8===0)continue
e9=k5+l7
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.y(k8,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.bg(k8,d9[e9],i3)}e3&2&&A.d(d9)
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
k8=e3?e6:A.ar(e6,k3)
e9=k5+l7
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.y(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.bg(k8,d9[e9],o2)}e1&2&&A.d(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=e5}}}},
pz(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6={}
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
l=new A.jh(b6,d5,d0,c0,d2,d3,A.r1(),255-b7.bp(16),255-b7.bp(8),255-b7.bp(0))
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
if(h)b2=A.R(b2,b8)
if(b)b2=A.ar(b2,a3)
if(b2===0)continue
b3=a9+b0
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.y(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.bg(b2,c5[b3],b9)}c5.$flags&2&&A.d(c5)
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
c5[b3]=b2}else{if(h)b2=A.R(b2,b8)
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.y(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.bg(b2,c5[b3],b9)}c5.$flags&2&&A.d(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=f}}}if(d4&&h)for(c=o;c<m;++c){b4=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){i=b4+b0
if(!(i>=0&&i<s))return A.a(c5,i)
h=A.R(c5[i],b8)
c5.$flags&2&&A.d(c5)
c5[i]=h}}},
qe(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b1.hA(b2),e=Math.max(Math.sqrt(a0*a0+a1*a1),Math.sqrt(a2*a2+a3*a3)),d=e<=0.000001?0.25:B.d.G(0.25/e,0.005,1.5),c=new A.js(b1.hz(b2),f,b,d*d,a0,a1,a2,a3,a4,a5,b1,a6,a7,a8,a9,d)
if(a.length===1&&B.a.gaL(a).gce())c.$2(B.a.gaL(a),b0)
else{s=b1.aM(0)
r=b1.aM(1)
q=b1.aM(2)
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
i=B.c.G(B.d.X(A.my(j[0])*2.56),0,256)
if(i!==256)s.hm(i)
j=l.d
if(!j)h=!n&&k===3
else h=!0
if(h){if(q.b===0)for(g=a7;g<a9;++g)q.bn(g,a6,o,256)
if(j){s.bd(r)
A.dI(q,r,s,3)}}j=!n
if(j&&k!==3)b0.bd(s)
else if(j)A.dI(q,s,b0,k)
else{b0.bd(r)
A.dI(r,s,b0,k)}n=!0}}},
pH(a,b,c,d,e){var s,r,q,p
for(s=a.r,r=a.e,q=r.$flags|0,p=0;p<s;++p){q&2&&A.d(r)
if(!(p<r.length))return A.a(r,p)
r[p]=1}A.mD(a,Math.abs(b),2,2,4,c,d,e)},
mS(a,b,c,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.c,e=f.y
if((e&32)!==0)s=c
else{r=f.e.q(b)
if(0>=r.length)return A.a(r,0)
s=B.c.G(B.d.X(c*A.aC(r[0])/100),0,255)}if(s===0)return
if((e&8)===0){q=b4.fm(b5)
A.bk(f,b,a7,a8,a9,b0,b1,b2,q)
p=q[0]
o=q[1]
n=q[2]
m=q[3]
l=q[4]
k=q[5]}else{k=b2
l=b1
m=b0
n=a9
o=a8
p=a7}j=b6&&(e&1)!==0
i=a.gbO()
for(h=i.length-1,e=b5+1;h>=0;--h){if(!(h<i.length))return A.a(i,h)
g=i[h]
if(g instanceof A.O)A.mS(g,b,s,d,a0,a1,a2,a3,a4,a5,a6,p,o,n,m,l,k,b3,b4,e,j,b7,b8)
else if(g instanceof A.as)A.mU(g,b,s,d,a0,a1,a2,a3,a4,a5,a6,p,o,n,m,l,k,b3,b4,j,b7,b8)}},
mU(e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=e6.c.q(e7)
if(0>=e5.length)return A.a(e5,0)
s=B.c.G(B.d.X(e8*A.aC(e5[0])/100),0,255)
if(s===0)return
e5=g3==null
r=e5&&e6.r==null&&g7===0
q=!1
if(e5){p=e6.r
if(p!=null){if(!p.gdW())if(g7===0)p=$.m!=null
else p=q
else p=q
q=p}}if(g4.cx)o=(r||q)&&g6&&e9===g4.dx&&f0===0&&f1===0&&f3>=0&&f4>=0&&f5<=g4.fr&&f6<=g4.fx
else o=!1
n=!o&&g5&&e6.gh6()
e6.gh6()
if(n)m=g4.fg(e6,f7,f8,f9,g0,g1,g2,f3,f4,f5,f6)
else m=null
if(m==null){p=e6.e
if((p&1)===0){if((p&64)===0)e6.d_()
p=(e6.e&256)!==0}else p=!1
if(p){if(g4.cx&&e9===g4.dx)g4.aE()
l=g4.br
if(!e6.bM(e7,l,g4.bF))return
k=A.a1(A.fw(l,f7,f9,g1),f3,f5,-2)
j=A.a1(A.fx(l,f8,g0,g2),f4,f6,-2)
i=A.a0(A.fu(l,f7,f9,g1),f3,f5,2)
h=A.a0(A.fv(l,f8,g0,g2),f4,f6,2)
if(k>=i||j>=h)return
m=g4.gbl()
A.l0(e6.gaD(),0,e6.gaD().length,e7,new A.c_([f7,f8,f9,g0,g1,g2]),new A.bF([k,j,i,h]),(e6.e&2)!==0,m,g4,0)}else{g=o&&!n
if(g4.cx&&!g&&e9===g4.dx)g4.aE()
if(r&&g6&&!n){f=e6.gek()
if(f!=null){l=g4.br
if(!e6.bM(e7,l,g4.bF))return
e=A.a1(A.fw(l,f7,f9,g1),f3,f5,-2)
d=A.a1(A.fx(l,f8,g0,g2),f4,f6,-2)
c=A.a0(A.fu(l,f7,f9,g1),f3,f5,2)
b=A.a0(A.fv(l,f8,g0,g2),f4,f6,2)
if(e>=c||d>=b)return
a=g4.dh(f,e7)
if(a.r===0)return
a0=A.d1(e6,e7,s)
p=e6.e&2
if(g?g4.j7(a,f7,f8,f9,g0,g1,g2,p!==0,e,d,c,b,a0):g4.iL(a,f7,f8,f9,g0,g1,g2,p!==0,e,d,c,b,e9,f0,f1,f2,a0))return
if(g)g4.aE()}}a1=e6.gjA()
p=!1
if(a1!=null)if(r)if(g6)p=!n
if(p){p=a1.b
a2=p.q(e7)
a3=a2.length/6|0
if(a3>=1&&a3<=128&&e6.bM(e7,g4.br,g4.bF)){l=g4.br
e=A.a1(A.fw(l,f7,f9,g1),f3,f5,-2)
d=A.a1(A.fx(l,f8,g0,g2),f4,f6,-2)
c=A.a0(A.fu(l,f7,f9,g1),f3,f5,2)
b=A.a0(A.fv(l,f8,g0,g2),f4,f6,2)
if(e>=c||d>=b)return
a4=a1.c
a5=a1.d
if(a5.length!==0){a6=p.b
a7=a6.a.a
a8=a6.e
if(!(a8>=0&&a8<a7.length))return A.a(a7,a8)
if(e7<=a7[a8])a4=B.a.gab(a5).a
else if(e7>=a6.ge0())a4=B.a.gaH(a5).a
else{p=p.r
if(!(p<a5.length))return A.a(a5,p)
a9=a5[p]
b0=a9.b
a4=a9.a&&b0}}a0=A.d1(e6,e7,s)
p=e6.e&2
if(g?g4.j3(a2,a3,a4,f7,f8,f9,g0,g1,g2,0.0625,p!==0,e,d,c,b,a0):g4.hN(a2,a3,a4,f7,f8,f9,g0,g1,g2,0.0625,p!==0,e,d,c,b,e9,f0,f1,f2,a0))return
if(g)g4.aE()}}if((e6.e&1)!==0&&r&&g6&&!n&&g4.dM){p=e6.d.q(e7)
if(0>=p.length)return A.a(p,0)
b1=p[0]
if(b1<=0)return
b2=g4.br
if(!e6.bM(e7,b2,g4.bF))return
e=A.a1(A.fw(b2,f7,f9,g1),f3,f5,-2)
d=A.a1(A.fx(b2,f8,g0,g2),f4,f6,-2)
c=A.a0(A.fu(b2,f7,f9,g1),f3,f5,2)
b=A.a0(A.fv(b2,f8,g0,g2),f4,f6,2)
if(e>=c||d>=b)return
b3=Math.max(Math.sqrt(f7*f7+f8*f8),Math.sqrt(f9*f9+g0*g0))
b4=b3<=0.000001?0.25:B.d.G(0.25/b3,0.005,1.5)
b5=e6.gjl()
if(g&&b5!=null){p=b5.b
a2=p.q(e7)
a3=a2.length/6|0
if(a3>=1&&a3<=128){a4=b5.c
a5=b5.d
if(a5.length!==0){a6=p.b
a7=a6.a.a
a8=a6.e
if(!(a8>=0&&a8<a7.length))return A.a(a7,a8)
if(e7<=a7[a8])a4=B.a.gab(a5).a
else if(e7>=a6.ge0())a4=B.a.gaH(a5).a
else{p=p.r
if(!(p<a5.length))return A.a(a5,p)
b6=a5[p]
b0=b6.b
a4=b6.a&&b0}}a0=A.d1(e6,e7,s)
p=e6.e
if(g4.j4(a2,a3,a4,b1*0.5,p>>>2&3,p>>>4&3,e6.f,b4,f7,f8,f9,g0,g1,g2,e,d,c,b,a0))return}}b7=b4*b4
b8=g4.xr
b8.k(0)
for(b9=e6.gaC()-1,p=t.n,a5=t.j,a7=t.u;b9>=0;--b9){a8=e6.a
if(a5.b(a8)){a7.a(a8)
if(!(b9<a8.length))return A.a(a8,b9)
a8=a8[b9]}else p.a(a8)
A.bi(a8,e7,1,0,0,1,0,0,b7,b8,g4,0,0)}if(b8.r===0)return
c0=e6.w
if(c0!=null){c1=g4.y1
c1.k(0)
A.mv(b8,c0,e7,c1,g4.cm)
if(c1.r===0)return
c2=c1}else c2=b8
a0=A.d1(e6,e7,s)
p=e6.e
a5=e6.f
a7=b1*0.5
a8=p>>>2
p=p>>>4
if(g?g4.j8(c2,a7,a8&3,p&3,a5,b4,f7,f8,f9,g0,g1,g2,e,d,c,b,a0):g4.j0(c2,a7,a8&3,p&3,a5,b4,f7,f8,f9,g0,g1,g2,e,d,c,b,e9,f0,f1,f2,a0))return
if(g)g4.aE()}if(!A.qd(e6,e7,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g4))return
e=g4.ct
d=g4.cu
c=g4.cv
b=g4.cw
p=e6.e
c3=(p&1)===0&&(p&2)!==0
if(q&&g){p=e6.r
p.toString
c4=f7*g0-f8*f9
if(Math.abs(c4)<=1e-12)return
c5=1/c4
c6=A.mC(p,e7,g4)
c7=p.d.q(e7)
c8=p.e.q(e7)
a5=c7.length
if(0>=a5)return A.a(c7,0)
a7=c7[0]
if(1>=a5)return A.a(c7,1)
a5=c7[1]
a8=c8.length
if(0>=a8)return A.a(c8,0)
c9=c8[0]
if(1>=a8)return A.a(c8,1)
g4.j5(g4.y2,c3,e,d,c,b,c6,p.c.a!=null,s,p.w,g0*c5,-f8*c5,-f9*c5,f7*c5,(f9*g2-g0*g1)*c5,(f8*g1-f7*g2)*c5,a7,a5,c9,c8[1])
g4.aE()}if(r&&g6){a0=A.d1(e6,e7,s)
p=g4.y2
if(g)d0=g4.j6(p,c3,e,d,c,b,a0)
else d0=g4.iK(p,c3,n?g4.gbl():null,e,d,c,b,e9,f0,f1,f2,a0)
if(d0){if(n&&g4.gbl().b>0)g4.dc(e6,f7,f8,f9,g0,g1,g2,f3,f4,f5,f6,g4.gbl())
return}if(g)g4.aE()}else if(r&&!g6&&!n){a0=A.d1(e6,e7,s)
p=e9.gt()
a5=g4.ry
if(a5==null)a5=g4.ry=A.lD(256)
if(a5.kh(g4.y2,c3,e,d,c,b,p,f0,f1,f2,a0))return}g4.bk(g4.y2,c3,g4.gbl(),e,d,c,b)
m=g4.gbl()}if(n&&m.b>0)g4.dc(e6,f7,f8,f9,g0,g1,g2,f3,f4,f5,f6,m)}if(!e5){A.hc(m,g3,g4.gc4())
m=g4.gc4()}if(m.b===0)return
if(g4.cx&&e9===g4.dx)g4.aE()
d1=g6?e9:null
d2=e6.r
if(d2==null){a0=A.d1(e6,e7,s)
if(g7===0)A.m5(e9.gt(),f0,f1,f2,m,a0,d1)
else A.oK(e9.gt(),f0,f1,f2,m,a0,g7,d1)}else{c4=f7*g0-f8*f9
if(Math.abs(c4)<=1e-12)return
c5=1/c4
d3=g0*c5
d4=-f8*c5
d5=-f9*c5
d6=f7*c5
d7=(f9*g2-g0*g1)*c5
d8=(f8*g1-f7*g2)*c5
c6=A.mC(d2,e7,g4)
c7=d2.d.q(e7)
c8=d2.e.q(e7)
if(d2.gdW()){e5=c8.length
if(0>=e5)return A.a(c8,0)
p=c8[0]
a5=c7.length
if(0>=a5)return A.a(c7,0)
d9=p-c7[0]
if(1>=e5)return A.a(c8,1)
e5=c8[1]
if(1>=a5)return A.a(c7,1)
e0=e5-c7[1]
e1=d2.jP(e7,d9,e0)
e2=e1!=null
if(e2)A.pI(e9.gt(),f0,f1,f2,m,c6.gt(),s,g7,new A.c_([d3,d4,d5,d6,d7,d8]),c7[0],c7[1],Math.max(0.001,Math.sqrt(d9*d9+e0*e0)),e1)
e3=e2}else e3=!1
e5=!1
if(!e3)if(d1!=null){p=$.m
if(p!=null){e5=m.a
p=m.b
a5=d2.w
a7=c7.length
if(0>=a7)return A.a(c7,0)
a8=c7[0]
if(1>=a7)return A.a(c7,1)
a7=c7[1]
c9=c8.length
if(0>=c9)return A.a(c8,0)
e4=c8[0]
if(1>=c9)return A.a(c8,1)
e4=A.qV(d1,f0,f1,f2,e5,p,c6,s,g7,a5,d3,d4,d5,d6,d7,d8,a8,a7,e4,c8[1])
e5=e4}}if(!(e5?!0:e3)){e5=c7.length
p=c8.length
if(d2.w){a5=e9.gt()
a7=c6.gt()
if(0>=e5)return A.a(c7,0)
a8=c7[0]
if(1>=e5)return A.a(c7,1)
e5=c7[1]
if(0>=p)return A.a(c8,0)
c9=c8[0]
if(1>=p)return A.a(c8,1)
A.oM(a5,f0,f1,f2,m,a7,s,d3,d4,d5,d6,d7,d8,a8,e5,c9,c8[1])}else{a5=e9.gt()
a7=c6.gt()
if(0>=e5)return A.a(c7,0)
a8=c7[0]
if(1>=e5)return A.a(c7,1)
e5=c7[1]
if(0>=p)return A.a(c8,0)
c9=c8[0]
if(1>=p)return A.a(c8,1)
A.oL(a5,f0,f1,f2,m,a7,s,d3,d4,d5,d6,d7,d8,a8,e5,c9,c8[1])}}}},
pI(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=c4.a,a7=a6[0],a8=a6[1],a9=a6[2],b0=a6[3],b1=a6[4],b2=a6[5],b3=c8.a,b4=c8.b,b5=1-b3*b3-b4*b4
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
else a4=a3>=1?1023:B.d.D(a3*1023+0.5)
if(!(a4>=0&&a4<n))return A.a(c1,a4)
a5=c1[a4]
if(o)a5=A.R(a5,c2)
if(j)a5=A.ar(a5,f)
if(p){if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.y(a5,b6[a0])}else{if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.bg(a5,b6[a0],c3)}b6.$flags&2&&A.d(b6)
if(!(a0>=0&&a0<a6))return A.a(b6,a0)
b6[a0]=e}}},
ct(a){var s,r,q
t.n.a(a)
A:{if(a instanceof A.aB){s=a.c
if(s===$){r=a.b!==1||B.a.aV(a.a,A.qY())
a.c!==$&&A.at()
a.c=r
s=r}q=s
break A}if(a instanceof A.O){if((a.d&1)===0)a.bi()
q=(a.d&4)!==0
break A}if(a instanceof A.D){q=A.ct(a.a)
break A}q=!1
break A}return q},
l0(a,b,c,d,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(c-b===1&&A.ct(J.v(a,b))){A.ft(J.v(a,b),d,a0,a1,a2,a3,a4,a5)
return}s=a0.a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
n=s[4]
m=s[5]
l=a4.y2
l.k(0)
for(s=J.I(a),k=b;k<c;++k){j=s.h(a,k)
if(!A.ct(j))A.bi(j,d,r,q,p,o,n,m,0.0625,l,a4,0,0)}if(l.r===0)a3.k(0)
else{i=a1.a
a4.bk(l,a2,a3,i[0],i[1],i[2],i[3])}h=a5*2
for(i=a5+1,g=h+1,k=b,f=null,e=null;k<c;++k){j=s.h(a,k)
if(!A.ct(j))continue
if(a3.b===0)A.ft(j,d,a0,a1,a2,a3,a4,i)
else{if(f==null)f=a4.aM(h)
A.ft(j,d,a0,a1,a2,f,a4,i)
if(e==null)e=a4.aM(g)
e.bd(a3)
A.dI(e,f,a3,a2?5:2)}}},
ft(a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
a1.a=a4
A:{s=a2 instanceof A.O
r=s?a2:null
if(s){s=a4.a
q=s[0]
p=s[1]
o=s[2]
n=s[3]
m=s[4]
l=s[5]
s=r.c
if((s.y&8)===0){k=a8.eP(a9)
A.bk(s,a3,q,p,o,n,m,l,k)
s=a1.a=new A.c_([k[0],k[1],k[2],k[3],k[4],k[5]])}else s=a4
A.l0(r.gaD(),0,J.aa(r.gaD()),a3,s,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.D
j=s?a2:null
if(s){A.ft(j.a,a3,a4,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.aB
i=s?a2:null
if(s){h=i.a
s=i.b
if(s===1){A.l0(h,0,h.length,a3,a4,a5,a6,a7,a8,a9+1)
return}g=h.length
if(g===0){a7.k(0)
return}f=new A.jr(a1,a3,a5,a8,a9)
if(0>=g)return A.a(h,0)
f.$2(h[0],a7)
if(h.length===1){if(s===3||s===4)a7.k(0)
return}e=a9*2
d=a8.aM(e)
c=a8.aM(e+1)
for(g=s!==3,b=s===4,a=1;a<h.length;++a){if(a7.b===0)a0=!g||b
else a0=!1
if(a0)return
f.$2(h[a],c)
d.bd(a7)
A.dI(d,c,a7,s)}break A}throw A.b(A.b5("Expected a boolean path"))}},
qd(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
if((a5.e&1)!==0){s=a5.d.q(a6)
if(0>=s.length)return A.a(s,0)
r=s[0]
if(r<=0)return!1}else r=0
q=b7.br
if(!a5.bM(a6,q,b7.bF))return!1
p=A.a1(A.fw(q,b1,b3,b5),a7,a9,-2)
o=A.a1(A.fx(q,b2,b4,b6),a8,b0,-2)
n=A.a0(A.fu(q,b1,b3,b5),a7,a9,2)
m=A.a0(A.fv(q,b2,b4,b6),a8,b0,2)
if(p>=n||o>=m)return!1
l=a5.gek()
if(l!=null){k=b7.dh(l,a6)
if(k.r===0)return!1
s=b7.y2
s.k(0)
s.ao(k,b1,b2,b3,b4,b5,b6)
b7.ct=p
b7.cu=o
b7.cv=n
b7.cw=m
return!0}if((a5.e&1)===0&&a5.w==null&&a5.gaC()===1){j=a5.cJ(0)
while(j instanceof A.D)j=j.a
if(j instanceof A.ah&&!j.gI()){i=b7.y2
i.k(0)
A.mH(j,a6,0.0625,i,new A.c_([b1,b2,b3,b4,b5,b6]));++b7.Q
if(i.r===0)return!1
b7.ct=p
b7.cu=o
b7.cv=n
b7.cw=m
return!0}}h=Math.max(Math.sqrt(b1*b1+b2*b2),Math.sqrt(b3*b3+b4*b4))
g=h<=0.000001?0.25:B.d.G(0.25/h,0.005,1.5)
f=g*g
e=b7.xr
e.k(0)
for(d=a5.gaC()-1,s=t.n,c=t.j,b=t.u;d>=0;--d){a=a5.a
if(c.b(a)){b.a(a)
if(!(d<a.length))return A.a(a,d)
a=a[d]}else s.a(a)
A.bi(a,a6,1,0,0,1,0,0,f,e,b7,0,0)}if(e.r===0)return!1
a0=a5.w
if(a0!=null){a1=b7.y1
a1.k(0)
A.mv(e,a0,a6,a1,b7.cm)
if(a1.r===0)return!1
a2=a1}else a2=e
if((a5.e&1)!==0){a3=b7.cf
a3.k(0)
s=a5.e
A.mD(a2,r*0.5,s>>>2&3,s>>>4&3,a5.f,g,a3,b7.gdi())
if(a3.r===0)return!1
a2=a3}a4=b7.y2
a4.k(0)
a4.ao(a2,b1,b2,b3,b4,b5,b6)
b7.ct=p
b7.cu=o
b7.cv=n
b7.cw=m
return!0},
d1(a,b,c){var s,r,q=a.b.q(b),p=q.length
if(0>=p)return A.a(q,0)
s=A.c3(q[0])
if(1>=p)return A.a(q,1)
r=A.c3(q[1])
if(2>=p)return A.a(q,2)
return A.m6(c,s,r,A.c3(q[2]))},
mC(a,b,c){var s,r,q,p,o,n,m,l=a.c
if(l.a!=null){s=c.dS
r=s.h(0,a)
if(r!=null)return r.b
if(s.a>=256){if(c.cx)c.aE()
c.bx()
s.J(0,new A.a9(s,s.$ti.j("a9<1>")).gab(0)).b.al()}q=A.fV(1024)
p=c.rx
p.toString
s.l(0,a,new A.ao(p,q,t.oU))
A.mG(a,l.q(b),q.gt())
return q}o=l.q(b)
l=a.a
n=c.im(l,o)
if(n!=null)return n
if(c.bE>=128)c.fc()
q=A.fV(1024)
m=A.lV(l,o)
s=c.cs
p=s.h(0,m)
if(p==null){p=A.f([],t.dq)
s.l(0,m,p)
s=p}else s=p
p=c.rx
p.toString
J.lp(s,new A.ck(p,l,new Float32Array(A.aj(o)),q));++c.bE
A.mG(a,o,q.gt())
return q},
mG(c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=c9.a,c7=c9.x,c8=c9.y
for(s=d0.length,r=c8.length,q=0;q<c6;++q){p=4*q
o=3*q
n=p+1
if(!(n<s))return A.a(d0,n)
n=A.kI(d0[n])
c7.$flags&2&&A.d(c7)
m=c7.length
if(!(o<m))return A.a(c7,o)
c7[o]=n
n=o+1
l=p+2
if(!(l<s))return A.a(d0,l)
l=A.kI(d0[l])
c7.$flags&2&&A.d(c7)
if(!(n<m))return A.a(c7,n)
c7[n]=l
l=o+2
n=p+3
if(!(n<s))return A.a(d0,n)
n=A.kI(d0[n])
c7.$flags&2&&A.d(c7)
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
c8.$flags&2&&A.d(c8)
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
else b5=b2>=1?255:B.d.D(b2*255+0.5)
if(b3<=0)b6=0
else b6=b3>=1?255:B.d.D(b3*255+0.5)
if(b4<=0)b7=0
else b7=b4>=1?255:B.d.D(b4*255+0.5)
s&2&&A.d(d1)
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
else c5=c1>=1?255:B.d.D(c1*255+0.5)
if(b2<=0)b5=0
else b5=b2>=1?255:B.d.D(b2*255+0.5)
if(b3<=0)b6=0
else b6=b3>=1?255:B.d.D(b3*255+0.5)
if(b4<=0)b7=0
else b7=b4>=1?255:B.d.D(b4*255+0.5)
c0=A.m6(c5,b5,b6,b7)
d1.$flags&2&&A.d(d1)
if(!(a3<d1.length))return A.a(d1,a3)
d1[a3]=c0}},
mN(a){var s,r,q,p=a.h(0,"ty"),o=a.h(0,"mn")
A:{s=21===p
if(s){r="ADBE Fill"===o
q=o}else{q=null
r=!1}if(r){r=B.O
break A}if(28===p){if(s)r=q
else{r=o
q=r
s=!0}r="ADBE Set Matte3"===r}else r=!1
if(r){r=B.bi
break A}if(5===p)r="ADBE Layer Control"===(s?q:o)
else r=!1
if(r){r=B.P
break A}r=null
break A}return r},
md(a){var s,r,q=A.f([],t.fa),p=t.mr,o=A.f([],p),n=A.f([],t.aQ)
p=A.f([],p)
s=$.nf()
r=$.ne()
return new A.iE(new A.fK(s,r,$.ng(),r,a),q,o,n,p)},
kS(){return new A.fi(A.B(t.S,t.K),new Float32Array(1))},
f7(a){return new A.b6(a,A.f([],t.h))},
ma(a){var s=A.bh()
s.sdT(new A.hN(new A.bX(t.gF),s,new A.hO(s)))
s.a1().$1(a)},
mz(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a3>=a4)return
s=a.w
for(r=0;r<s.length;++r){q=s[r]
if(q.e){if(q.CW)A.fs(q.a,b,c,a0,a1,a2,0,a0)
continue}if(q.b==null&&q.f==null&&!q.CW)continue
p=q.c
o=q.d
A.q6(b,c,a0,a1,a2,p,o)
n=A.po(c,a0,a1,a2,p,o,a3,a4)
m=n.a
l=n.b
if(q.CW)A.fs(q.a,b,c,a0,a1,a2,0,a0)
else if(m<l)A.fs(q.a,b,c,a0,a1,a2,m,l)
if(m>=l)continue
k=q.z
if(k!=null)for(j=0;j<k.length;++j){i=k[j]
if(i.b==="n")continue
A.H(i.a.b,b,c,a0,a1,a2,m,l,!1)
A.H(i.c,b,c,a0,a1,a2,m,l,!1)
h=i.e
if(h!=null)A.H(h,b,c,a0,a1,a2,m,l,!1)}g=q.at
if(g!=null){A.H(g.a,b,c,a0,a1,a2,m,l,!1)
A.H(g.b,b,c,a0,a1,a2,m,l,!1)}f=q.b
if(f!=null)A.mO(f,b,c,a0,a1,a2,m,l)
e=q.f
if(e!=null){d=q.x
if(d!=null){if(d.a==null)A.H(d,b,c,a0,a1,a2,m,l,!1)}else A.mz(e,b,c,a0,a1+q.r*a2,a2*q.w,m,l)}}},
q6(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=new A.jp(b,d,e,f,g)
for(s=[f,g],r=s.length,q=c-1,p=0;p<r;++p){o=B.d.X(d+s[p]*e-b)
n=Math.max(1,o-1)
m=Math.min(q,o+1)
for(l=n;l<=m;++l)if(!J.l(k.$1(l-1),k.$1(l))){a.$flags&2&&A.d(a)
if(!(l>=0&&l<a.length))return A.a(a,l)
a[l]=1}}},
po(a,b,c,d,e,f,g,h){var s,r,q=new A.ja(a,c,d),p=c+e*d-a,o=c+f*d-a,n=Math.max(g,B.d.aZ(Math.min(p,o))-1),m=Math.min(h,B.d.cd(Math.max(p,o))+2)
if(n>=m)return new A.T(g,g)
while(n<m){s=q.$1(n)
if(s>=e&&s<f)break;++n}for(;m>n;m=r){r=m-1
s=q.$1(r)
if(s>=e&&s<f)break}return new A.T(n,m)},
fs(a,b,c,d,e,f,g,h){var s
if((a.y&16)!==0)return
A.H(a.a,b,c,d,e,f,g,h,!1)
A.H(a.b,b,c,d,e,f,g,h,!1)
A.H(a.c,b,c,d,e,f,g,h,!1)
A.H(a.d,b,c,d,e,f,g,h,!1)
A.H(a.e,b,c,d,e,f,g,h,!1)
s=a.f
if(s!=null)A.H(s,b,c,d,e,f,g,h,!1)
s=a.r
if(s!=null)A.H(s,b,c,d,e,f,g,h,!1)
s=a.w
if(s!=null)A.H(s,b,c,d,e,f,g,h,!1)
s=a.x
if(s!=null)A.H(s,b,c,d,e,f,g,h,!1)},
mO(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a.gI())return
A.fs(a.c,b,c,a0,a1,a2,a3,a4)
s=a.b
r=t.p
q=t.Q
p=t.j
o=p.b(s)
n=t.R
m=t.n
l=t.o
k=t.u
j=0
for(;;){if(!(j<(o?n.a(s):A.f([r.a(s)],q)).length))break
A:{i=o?n.a(s):A.f([r.a(s)],q)
if(!(j<i.length))return A.a(i,j)
h=i[j]
if(h.gI())break A
if(h instanceof A.O)A.mO(h,b,c,a0,a1,a2,a3,a4)
else if(h instanceof A.as){A.H(h.b,b,c,a0,a1,a2,a3,a4,!1)
A.H(h.c,b,c,a0,a1,a2,a3,a4,!1)
A.H(h.d,b,c,a0,a1,a2,a3,a4,!1)
g=h.r
if(g!=null&&!g.gI()){A.H(g.c,b,c,a0,a1,a2,a3,a4,!1)
A.H(g.d,b,c,a0,a1,a2,a3,a4,!1)
A.H(g.e,b,c,a0,a1,a2,a3,a4,!1)
i=g.f
if(i!=null)A.H(i,b,c,a0,a1,a2,a3,a4,!1)
i=g.r
if(i!=null)A.H(i,b,c,a0,a1,a2,a3,a4,!1)}f=h.w
if(f!=null&&!f.gI()){A.H(f.b,b,c,a0,a1,a2,a3,a4,!1)
for(i=f.a,e=i.length,d=0;d<i.length;i.length===e||(0,A.a4)(i),++d)A.H(i[d],b,c,a0,a1,a2,a3,a4,!1)}i=h.a
i=p.b(i)?k.a(i):A.f([m.a(i)],l)
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.a4)(i),++d)A.fr(i[d],b,c,a0,a1,a2,a3,a4)}}++j}},
fr(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=null
if(a.gI())return
A:{s=a instanceof A.D
r=s?a:i
if(s){A.fr(r.a,b,c,d,e,f,g,h)
break A}s=a instanceof A.O
q=s?a:i
if(s){A.fs(q.c,b,c,d,e,f,g,h)
for(s=J.bK(q.gaD());s.B();)A.fr(s.gH(),b,c,d,e,f,g,h)
break A}s=a instanceof A.aB
p=s?a:i
if(s){for(s=p.a,o=s.length,n=0;n<s.length;s.length===o||(0,A.a4)(s),++n)A.fr(s[n],b,c,d,e,f,g,h)
break A}s=a instanceof A.aM
m=s?a:i
if(s){l=m.a
A.H(l.b,b,c,d,e,f,g,h,!1)
A.H(l.c,b,c,d,e,f,g,h,!1)
A.H(l.d,b,c,d,e,f,g,h,!1)
for(s=l.a,o=s.length,n=0;n<s.length;s.length===o||(0,A.a4)(s),++n)A.fr(s[n],b,c,d,e,f,g,h)
break A}s=a instanceof A.ah
k=s?a:i
if(s){A.H(k.b,b,c,d,e,f,g,h,k.d.length!==0)
break A}s=a instanceof A.aL
j=s?a:i
if(s){A.H(j.d,b,c,d,e,f,g,h,!1)
A.H(j.e,b,c,d,e,f,g,h,!1)
A.H(j.f,b,c,d,e,f,g,h,!1)
break A}s=a instanceof A.aV
j=s?a:i
if(s){A.H(j.d,b,c,d,e,f,g,h,!1)
A.H(j.e,b,c,d,e,f,g,h,!1)
A.H(j.f,b,c,d,e,f,g,h,!1)
A.H(j.r,b,c,d,e,f,g,h,!1)
A.H(j.w,b,c,d,e,f,g,h,!1)
s=j.x
if(s!=null)A.H(s,b,c,d,e,f,g,h,!1)
s=j.y
if(s!=null)A.H(s,b,c,d,e,f,g,h,!1)}}},
H(b8,b9,c0,c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=b8.b
if(b7==null)return
s=b7.b
r=b7.a
q=r.a
p=b7.e
o=b7.f
n=Math.max(1,c4)
m=Math.min(c1,c5)
if(n>=m)return
l=new A.jn(c0,c2,c3)
k=new A.jo(c2,c3,c0,n,m,l,b9)
if(c6&&s>0){if(!(p>=0&&p<q.length))return A.a(q,p)
k.$1(q[p])}j=b7.x>=0
for(i=s-1,h=!j,g=b7.w,f=q.length,e=b7.d,d=b7.c,c=0;c<i;++c){b=p+c
if(!(b>=0&&b<f))return A.a(q,b)
a=q[b];++b
if(!(b<f))return A.a(q,b)
a0=q[b]
if(c>0)k.$1(a)
k.$1(a0)
b=r.c
a1=g+c
if(!(a1>=0&&a1<b.length))return A.a(b,a1)
if((b[a1]&1)!==0)continue
if(h){a2=o+c*e
a3=o+b7.dE(c)
b=r.b
a1=b.length
a5=0
for(;;){if(!(a5<d)){a4=!1
break}a6=a2+a5
if(!(a6>=0&&a6<a1))return A.a(b,a6)
a6=b[a6]
a7=a3+a5
if(!(a7>=0&&a7<a1))return A.a(b,a7)
if(a6!==b[a7]){a4=!0
break}++a5}}else a4=j
if(!a4)continue
a8=c2+a*c3-c0
a9=c2+a0*c3-c0
b0=Math.max(n,B.d.aZ(Math.min(a8,a9))-1)
b1=Math.min(m,B.d.cd(Math.max(a8,a9))+2)
for(b2=b0;b2<b1;++b2){b3=l.$1(b2-1)
b4=l.$1(b2)
b5=b3<b4?b3:b4
b6=b3>b4?b3:b4
if(b5<a0&&b6>a){b9.$flags&2&&A.d(b9)
if(!(b2>=0&&b2<b9.length))return A.a(b9,b2)
b9[b2]=1}}}},
oY(d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=t.X,b3=A.f([],b2),b4=A.f([],b2),b5=A.f([],b2),b6=t.t,b7=A.f([],b6),b8=A.f([],t.jf),b9=A.f([1,0],b6),c0=new Float64Array(6),c1=A.f([],b2),c2=A.f([],b2),c3=A.f([],b6),c4=A.f([],b6),c5=t.gP,c6=A.f([],c5),c7=A.f([],t.d),c8=A.f([],b6),c9=A.f([],c5),d0=A.f([],t.ml),d1=A.f([],t.h),d2=A.f([],t.dz),d3=A.f([],b2),d4=A.f([],b6),d5=A.f([],b6),d6=A.f([],b2),d7=A.f([],b2)
new A.i0(b4,b7,c0,new A.i_(b3,b4,b5,b7,b8),new A.i5(),new A.hY(b3,b4,b5,b7,b8),c7,new A.i4(c1,c2),d0,new A.i6(c2),c1,c3,c4,c6,c2,d4,d5,d6,d7,new A.hZ(b9),c9,c8,d1,d2,d3).$8(d8,-1,!0,0,1,0,0,!0)
s=new Float64Array(0)
r=new Int32Array(0)
q=new Int32Array(0)
if(d4.length>=24){b6=d8.e
b6===$&&A.J()
c5=d8.d
c5===$&&A.J()
c5=b6>c5
b6=c5}else b6=!1
if(b6){b6=d8.d
b6===$&&A.J()
c5=d8.e
c5===$&&A.J()
p=A.oc([b6,c5],t.i)
for(o=0;o<d4.length;++o){n=d4[o]
if(!(o<d5.length))return A.a(d5,o)
m=d5[o]
if(n>b6&&n<c5)p.i(0,n)
if(m>b6&&m<c5)p.i(0,m)}b6=p.a
if(b6>=3&&b6<=513){l=A.af(p,p.$ti.c)
B.a.ei(l)
k=l.length-1
b6=k+1
j=new Int32Array(b6)
i=A.f([],b2)
for(h=0;h<k;){b2=i.length
j.$flags&2&&A.d(j)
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
if(i.length!==0&&B.a.gaH(i)===f)B.a.l(i,i.length-1,e)
else{B.a.i(i,f)
B.a.i(i,e)}}}}b2=i.length
j.$flags&2&&A.d(j)
if(!(k>=0&&k<b6))return A.a(j,k)
j[k]=b2
s=new Float64Array(A.aj(l))
q=new Int32Array(A.aj(i))
r=j}}b2=b3.length
b6=new Int32Array(A.aj(b3))
c5=new Uint8Array(A.aj(b4))
d=new Uint16Array(A.aj(b5))
c=new Float64Array(A.aj(b7))
b=A.af(b8,t.iw)
b.$flags=1
a=new Float64Array(A.aj(b9))
a0=c1.length
a1=new Uint8Array(A.aj(c1))
a2=new Int32Array(A.aj(c2))
a3=new Float64Array(A.aj(c3))
a4=new Float64Array(A.aj(c4))
a5=t.mc
a6=A.af(c6,a5)
a6.$flags=1
a7=A.af(c7,t.A)
a7.$flags=1
a8=new Float64Array(A.aj(c8))
a5=A.af(c9,a5)
a5.$flags=1
a9=A.af(d0,t.fO)
a9.$flags=1
b0=A.af(d1,t.C)
b0.$flags=1
b1=A.af(d2,t.c)
b1.$flags=1
return new A.hX(b2,b6,c5,d,c,b,a,a0,a1,a2,a3,a4,a6,a7,a8,a5,a9,b0,new Int32Array(A.aj(d3)),d1.length!==0,s,r,q)},
kM(a,b,c,d,e,f,g){var s=a*4,r=Math.max(0,B.c.P(b.gbt()-s,2)),q=new Float32Array(a*3),p=new Float64Array(a),o=Math.max(0,B.c.P(b.gbt()-s,2))
new Float64Array(o)
o=Math.max(2,a+Math.max(0,B.c.P(b.gbt()-s,2)))
new Float64Array(o)
s=Math.max(2,a+Math.max(0,B.c.P(b.gbt()-s,2)))
new Uint32Array(s)
return new A.bD(a,r,b,c,d,f,g,e,q,p)},
mk(a,b,c,d,e){return new A.c1(a,b,c,d,e,A.B(t.S,t.h7))},
kK(a,b){var s=a.length
return new A.cR(a,b,new Float64Array(s))},
d7(a,b){var s,r,q,p,o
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
return new A.aK(s,r,q,p>o?p:o)},
my(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return a},
aC(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return B.d.X(a)},
c3(a){if(isNaN(a)||a<=0)return 0
if(a>=1)return 255
return B.d.D(a*255+0.5)},
j1(a,b,c,d,e,f,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=!1
if(a.a!=null)if(b.a!=null){if(c.a!=null)if(d.a!=null){s=a1==null?h:a1.a!=null
if(s!==!1){s=a2==null?h:a2.a!=null
if(s!==!1){s=f==null?h:f.a!=null
if(s!==!1){s=a0==null?h:a0.a!=null
s=s!==!1}else s=g}else s=g}else s=g}else s=g
else s=g
g=s}r=A.fn(d,0)&&A.fn(a1,0)
q=r&&A.kU(c,100,100)
p=!1
if(q)if(A.kU(a,0,0)){if(f==null&&a0==null)s=A.kU(b,0,0)
else s=A.fn(f,0)&&A.fn(a0,0)
p=s}o=g&&e.a!=null
n=A.fn(e,100)
s=g?1:0
m=q?2:0
l=r?4:0
k=p?8:0
j=o?16:0
i=n?32:0
return new A.ay(a,b,c,d,e,f,a0,a1,a2,s|m|l|k|j|i)},
kU(a,b,c){var s,r=a.a,q=!1
if(r!=null){s=r.length
if(0>=s)return A.a(r,0)
if(r[0]===b){if(1>=s)return A.a(r,1)
r=r[1]===c}else r=q}else r=q
return r},
fn(a,b){var s
if(a!=null){s=a.a
if(s!=null){if(0>=s.length)return A.a(s,0)
s=s[0]===b}else s=!1}else s=!0
return s},
p0(a,b,c,d,e){return new A.an(a,b,c,d,e)},
mc(a,b,c){return new A.iB(a,b,c)},
kP(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){return new A.a5(a,b,c,d,e,g,l,m,n,k,j,f,i,h,o)},
kO(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
s=a[0]}else if(s===0)s=B.w
else{s=A.af(a,t.n)
s.$flags=1
s=s}return s},
kN(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
s=a[0]}else if(s===0)s=B.G
else{s=A.af(a,t.p)
s.$flags=1
s=s}return s},
mf(a,b){return new A.aB(a,b)},
jq(a,b,c){if(c>0)return new A.T(a,-b)
if(c<0)return new A.T(-a,b)
return B.aD},
c4(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null
while(a0 instanceof A.D)a0=a0.a
s=a0 instanceof A.dX
r=s?a0:a
if(s){r.kv(a1,a2)
return!0}s=a0 instanceof A.aM
q=s?a0:a
if(s){s=q.a.a
p=q.b
if(!(p<s.length))return A.a(s,p)
return A.c4(s[p],a1,a2,a3)}s=a0 instanceof A.O
r=s?a0:a
if(s){o=r.gaD()
for(s=J.I(o),n=!1,m=0,q=0,l=0,k=0,j=0;j<s.gp(o);++j){if(!A.c4(s.h(o,j),a1,a3,a2))continue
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
r.c.kp(m,q,l,k,a1,a2)
return!0}s=a0 instanceof A.aB
e=s?a0:a
if(s){o=e.a
s=o.length
if(s===0)return!1
if(s===1){p=e.b
if(p===3||p===4)return!1
if(0>=s)return A.a(o,0)
return A.c4(o[0],a1,a2,a3)}p=e.b
if(p===3){if(0>=s)return A.a(o,0)
return A.c4(o[0],a1,a2,a3)}if(p===4){if(0>=s)return A.a(o,0)
if(!A.c4(o[0],a1,a3,a2))return!1
m=a3[0]
q=a3[1]
l=a3[2]
k=a3[3]
for(j=1;j<o.length;++j){if(!A.c4(o[j],a1,a3,a2))return!1
d=a3[0]
if(d>m)m=d
s=a3[1]
if(s>q)q=s
c=a3[2]
if(c<l)l=c
b=a3[3]
if(b<k)k=b
if(m>=l||q>=k)return!1}a2.$flags&2&&A.d(a2)
if(0>=4)return A.a(a2,0)
a2[0]=m
if(1>=4)return A.a(a2,1)
a2[1]=q
if(2>=4)return A.a(a2,2)
a2[2]=l
if(3>=4)return A.a(a2,3)
a2[3]=k
return!0}for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.c4(o[j],a1,a3,a2))continue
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
a2.$flags&2&&A.d(a2)
if(0>=4)return A.a(a2,0)
a2[0]=m
if(1>=4)return A.a(a2,1)
a2[1]=q
if(2>=4)return A.a(a2,2)
a2[2]=l
if(3>=4)return A.a(a2,3)
a2[3]=k
return!0}k=a0.aj(a1)
if(k==null)return!1
s=k.a
a2.$flags&2&&A.d(a2)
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
kT(a,b,c,d,e,f,g,h,i,j,k){var s,r=a.length
if(r===1){if(0>=r)return A.a(a,0)
r=a[0]}else if(r===0)r=B.w
else{r=A.af(a,t.n)
r.$flags=1
r=r}s=e?1:0
return new A.as(r,b,c,d,s|(f?2:0)|(g&3)<<2|(h&3)<<4,i,k,j)},
qq(a,b){var s,r,q,p,o,n,m,l,k,j,i,h
if(A.q7(a))return null
q=A.f([1],t.X)
p=new Int32Array(64)
o=new Float32Array(256)
n=new Float64Array(64)
m=new Float64Array(8)
l=new Float64Array(8)
k=new Float64Array(8)
j=new Float64Array(8)
i=t.N
s=new A.iS(a,a.length,b,q,p,o,n,m,l,k,j,new Float64Array(32),A.B(i,t.dd),A.B(t.ai,t.c),A.kx(i))
try{r=s.jo()
return new A.cg(r)}catch(h){q=A.au(h)
if(q instanceof A.fl)return null
else if(q instanceof A.be)return null
else throw h}},
q7(a){var s,r,q,p,o,n=a.length
for(s=n-3,r=0;r<s;++r)if(a[r]===34){q=r+1
p=a[q]
if(p===92)return!0
if(p===120){p=q+1
p=p<n&&a[p]===34}else p=!1
if(p){q+=2
for(;;){p=q<n
if(p){o=a[q]
o=o===32||o===9||o===10||o===13}else o=!1
if(!o)break;++q}if(p&&a[q]===58){++q
for(;;){p=q<n
if(p){o=a[q]
o=o===32||o===9||o===10||o===13}else o=!1
if(!o)break;++q}if(p&&a[q]===34)return!0}}}return!1},
jl:function jl(a,b){this.a=a
this.b=b},
iZ:function iZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
h0:function h0(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1){var _=this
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
jx:function jx(a,b){this.a=a
this.b=b},
jy:function jy(a){this.a=a},
jE:function jE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jz:function jz(a,b){this.a=a
this.b=b},
jA:function jA(a,b,c){this.a=a
this.b=b
this.c=c},
jB:function jB(a,b,c){this.a=a
this.b=b
this.c=c},
jC:function jC(a,b,c){this.a=a
this.b=b
this.c=c},
jw:function jw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jD:function jD(a,b,c){this.a=a
this.b=b
this.c=c},
cg:function cg(a){this.a=a},
h3:function h3(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var _=this
_.b=a
_.e=b
_.r=c
_.at=_.as=_.Q=_.z=_.y=0
_.ay=_.ax=null
_.db=_.cy=_.cx=_.CW=_.ch=!1
_.dx=null
_.fx=_.fr=_.dy=0
_.go=_.fy=null
_.k2=_.k1=_.id=0
_.k3=!1
_.k4=d
_.ok=e
_.p2=_.p1=0
_.p3=f
_.p4=!1
_.R8=g
_.RG=0
_.x2=_.x1=_.to=_.ry=_.rx=null
_.xr=h
_.y1=i
_.y2=j
_.cf=k
_.dG=l
_.dH=m
_.dI=n
_.cg=o
_.ci=p
_.cj=q
_.ck=null
_.dJ=r
_.h_=s
_.h0=a0
_.cl=a1
_.bq=a2
_.dK=a3
_.dL=a4
_.cm=a5
_.dM=a6
_.cn=null
_.co=a7
_.dN=a8
_.dO=a9
_.dP=b0
_.dQ=b1
_.dR=b2
_.cp=_.bD=0
_.cq=b3
_.cr=b4
_.dS=b5
_.cs=b6
_.bE=0
_.h1=null
_.h2=b7
_.br=b8
_.bF=b9
_.jG=c0
_.jH=c1
_.jI=c2
_.jJ=c3
_.jK=c4
_.cw=_.cv=_.cu=_.ct=0
_.jL=c5
_.jM=_.cz=0
_.ap=null},
h4:function h4(a,b){this.a=a
this.b=b},
h5:function h5(a,b){this.a=a
this.b=b},
h6:function h6(a){this.a=a},
h7:function h7(a){this.a=a},
h8:function h8(a,b){this.a=a
this.b=b},
h9:function h9(a,b){this.a=a
this.b=b},
e_:function e_(a,b){this.a=a
this.b=b
this.c=0},
ao:function ao(a,b,c){this.a=a
this.b=b
this.$ti=c},
ci:function ci(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
ck:function ck(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ju:function ju(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0){var _=this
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
jh:function jh(a,b,c,d,e,f,g,h,i,j){var _=this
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
js:function js(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
jr:function jr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e:function e(a,b){this.a=a
this.b=b},
dZ:function dZ(a,b){this.a=a
this.b=b},
fa:function fa(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
iE:function iE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.x=_.w=_.r=_.f=0},
fi:function fi(a,b){this.a=a
this.b=b
this.c=$},
b6:function b6(a,b){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$
_.w=b
_.x=1
_.z=_.y=!1
_.as=_.Q=$
_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=null
_.fr=-1
_.fy=_.fx=null},
hQ:function hQ(){},
hR:function hR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hD:function hD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hE:function hE(a,b,c){this.a=a
this.b=b
this.c=c},
hB:function hB(a){this.a=a},
hC:function hC(a){this.a=a},
hJ:function hJ(a,b,c){this.a=a
this.b=b
this.c=c},
hL:function hL(a,b,c){this.a=a
this.b=b
this.c=c},
hM:function hM(a,b,c){this.a=a
this.b=b
this.c=c},
hK:function hK(a){this.a=a},
hI:function hI(a,b,c){this.a=a
this.b=b
this.c=c},
hG:function hG(){},
hH:function hH(){},
hO:function hO(a){this.a=a},
hN:function hN(a,b,c){this.a=a
this.b=b
this.c=c},
hF:function hF(a,b){this.a=a
this.b=b},
hA:function hA(a,b,c){this.a=a
this.b=b
this.c=c},
hP:function hP(){},
jp:function jp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ja:function ja(a,b,c){this.a=a
this.b=b
this.c=c},
jn:function jn(a,b,c){this.a=a
this.b=b
this.c=c},
jo:function jo(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hW:function hW(a,b){this.a=a
this.b=b},
iP:function iP(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hX:function hX(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3){var _=this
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
hZ:function hZ(a){this.a=a},
i_:function i_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hY:function hY(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
i5:function i5(){},
i4:function i4(a,b){this.a=a
this.b=b},
i6:function i6(a){this.a=a},
i0:function i0(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5){var _=this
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
i3:function i3(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
i1:function i1(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
i2:function i2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dW:function dW(a){this.b=a},
il:function il(a){this.a=a},
im:function im(a,b){this.a=a
this.b=b},
ie:function ie(a,b){this.a=a
this.b=b},
ig:function ig(a,b){this.a=a
this.b=b},
ih:function ih(a,b){this.a=a
this.b=b},
ii:function ii(a,b){this.a=a
this.b=b},
ij:function ij(a,b){this.a=a
this.b=b},
ik:function ik(a,b){this.a=a
this.b=b},
i8:function i8(a,b){this.a=a
this.b=b},
ia:function ia(a,b){this.a=a
this.b=b},
i9:function i9(a,b){this.a=a
this.b=b},
io:function io(a,b){this.a=a
this.b=b},
i7:function i7(a,b){this.a=a
this.b=b},
ic:function ic(a,b){this.a=a
this.b=b},
ib:function ib(a,b){this.a=a
this.b=b},
id:function id(a,b){this.a=a
this.b=b},
bD:function bD(a,b,c,d,e,f,g,h,i,j){var _=this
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
D:function D(a){this.a=a},
aM:function aM(a,b){this.a=a
this.b=b},
c1:function c1(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.as=f},
j2:function j2(){},
cR:function cR(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=$},
hS:function hS(){},
ay:function ay(a,b,c,d,e,f,g,h,i,j){var _=this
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
_.z=null
_.as=_.Q=0
_.at=0/0},
an:function an(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
iB:function iB(a,b,c){this.a=a
this.b=b
this.c=c},
fc:function fc(a,b){this.a=a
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
iH:function iH(){},
iF:function iF(){},
iG:function iG(){},
iI:function iI(){},
iA:function iA(){var _=this
_.e=_.d=null
_.r=_.f=0/0},
O:function O(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0
_.r=_.f=_.e=null},
aB:function aB(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$
_.w=null
_.x=0/0},
iL:function iL(){},
iK:function iK(){},
iz:function iz(){this.c=null
this.d=0/0},
dX:function dX(){},
ah:function ah(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.a=null},
aL:function aL(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.a=null},
aV:function aV(a,b,c,d,e,f,g,h,i){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.a=null},
as:function as(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.z=_.y=null},
fl:function fl(){},
fk:function fk(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
iS:function iS(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.z=i
_.Q=j
_.as=k
_.at=l
_.ax=m
_.ay=n
_.ch=o
_.CW=null
_.cx=0},
iW:function iW(a){this.a=a},
iX:function iX(a){this.a=a},
iY:function iY(a,b){this.a=a
this.b=b},
iV:function iV(a){this.a=a},
iU:function iU(a){this.a=a},
iT:function iT(a,b){this.a=a
this.b=b},
cK(a,b){var s=new Float32Array(b),r=new Float32Array(b),q=new Int32Array(a),p=new Int32Array(a)
return new A.ag(s,r,q,p,new Uint8Array(a))},
ok(a,b,c,d,e,f,g,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h=f-3
for(s=a.length,r=c.$flags|0,q=b.length,p=d.$flags|0,o=g,n=e;n<h;){if(!(n>=0&&n<s))return A.a(a,n)
m=a[n]
r&2&&A.d(c)
l=c.length
if(!(o>=0&&o<l))return A.a(c,o)
c[o]=a0*m+a2
if(!(n<q))return A.a(b,n)
m=b[n]
p&2&&A.d(d)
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
r&2&&A.d(c)
if(!(o>=0&&o<c.length))return A.a(c,o)
c[o]=a0*m+a2
if(!(n<q))return A.a(b,n)
m=b[n]
p&2&&A.d(d)
if(!(o<d.length))return A.a(d,o)
d[o]=a1*m+a3;++n;++o}},
oj(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a6-3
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
q&2&&A.d(a3)
k=a3.length
if(!(o>=0&&o<k))return A.a(a3,o)
a3[o]=a8*m+b0*l+b2
p&2&&A.d(a4)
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
q&2&&A.d(a3)
if(!(o>=0&&o<a3.length))return A.a(a3,o)
a3[o]=a8*b+b0*a+b2
p&2&&A.d(a4)
if(!(o<a4.length))return A.a(a4,o)
a4[o]=a9*b+b1*a+b3;++n;++o}},
bp:function bp(a){this.a=a},
ag:function ag(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.x=_.w=_.r=_.f=0
_.y=!1},
dI(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=65536
if(a9===4){A.hc(a6,a7,a8)
return}a8.k(0)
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
break}if(a8.bn(f,c,a0-c,l)){l=a6.a
j=l.b
if(j!=null){a3=o.a(A.G($.m.memory).buffer)
a4=l.a
s=new Int32Array(a3,j,a4)}else{l=l.c
l.toString
s=l}l=a7.a
j=l.b
if(j!=null){a3=o.a(A.G($.m.memory).buffer)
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
hc(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
a7.k(0)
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
if(a3>0&&a7.bn(h,a1,a2-a1,a3)){l=a5.a
j=l.b
if(j!=null){d=s.a(A.G($.m.memory).buffer)
a4=l.a
p=new Int32Array(d,j,a4)}else{l=l.c
l.toString
p=l}l=a6.a
j=l.b
if(j!=null){d=s.a(A.G($.m.memory).buffer)
a4=l.a
o=new Int32Array(d,j,a4)}else{l=l.c
l.toString
o=l}}}if(a<=a0)n+=2
if(a0<=a)m+=2}}},
lD(a){var s=$.nd(),r=new Int32Array(0)
return new A.fF(Math.max(64,a),s,s,s,s,s,r)},
dj(a){if(a>=-1048576&&a<=1048576)return B.d.X(a*256)
if(!isFinite(a))return 0
return a>0?268435456:-268435456},
kp(a,b){var s=B.c.ba(B.c.O(a,9),32)
if(s<0)s=-s
if(!b)return s>=256?256:s
s&=511
return s>256?512-s:s},
aA:function aA(a){var _=this
_.a=a
_.b=0
_.d=_.c=2147483647
_.f=_.e=0},
fF:function fF(a,b,c,d,e,f,g){var _=this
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
bT(a,b){var s,r,q
if(b<=0)return
s=$.nk()
if(b<=16384){B.k.v(a,0,b,s)
return}for(r=0;r<b;r=q){q=r+16384
B.k.v(a,r,q<b?q:b,s)}},
m6(a,b,c,d){if(a===0)return 0
if(a===255)return(b<<16|c<<8|d|4278190080)>>>0
return(a<<24|B.c.P(b*a+127,255)<<16|B.c.P(c*a+127,255)<<8|B.c.P(d*a+127,255))>>>0},
ar(a,b){if(b>=256)return a
if(b<=0||a===0)return 0
return((a&16711935)*b+8388736>>>8&16711935|(a>>>8&16711935)*b+8388736&4278255360)>>>0},
y(a,b){var s,r,q,p
if(a===0)return b
s=a>>>24
if(s===255||b===0)return a
r=255-s
q=(b&16711935)*r+8388736
p=(b>>>8&16711935)*r+8388736
return a+((B.c.O(q+(B.c.O(q,8)&16711935),8)&16711935|p+(B.c.O(p,8)&16711935)&4278255360)>>>0)},
R(a,b){var s,r
if(b>=255)return a
if(b<=0||a===0)return 0
s=(a&16711935)*b+8388736
r=(a>>>8&16711935)*b+8388736
return(B.c.O(s+(B.c.O(s,8)&16711935),8)&16711935|r+(B.c.O(r,8)&16711935)&4278255360)>>>0},
m5(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k
if(f===0||e.b===0)return
if(g!=null&&A.r_(g,b,c,d,e.a,e.b,f))return
s=e.b*2
r=e.a.gt()
for(q=r.length,p=0;p<s;p+=2){if(!(p<q))return A.a(r,p)
o=r[p]
n=p+1
if(!(n<q))return A.a(r,n)
m=r[n]
l=(m&255)+1
k=l===256?f:A.ar(f,l)
if(k===0)continue
A.m2(a,null,null,((o>>>16)-c)*d+((o&65535)-b),m>>>8,k)}},
oH(a,b,c,d){var s,r,q,p,o,n=c-3
for(s=a.$flags|0,r=b;r<n;){s&2&&A.d(a)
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
s&2&&A.d(a)
if(!(r>=0&&r<a.length))return A.a(a,r)
a[r]=d}},
oF(a,b,c,d,e){var s,r,q,p
for(s=a.length,r=b;r<c;++r){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
p=q===0?d:A.oJ(d,q,e)
a.$flags&2&&A.d(a)
a[r]=p}},
m2(a,b,c,d,e,f){var s,r
if(f===0||e<=0)return
s=d+e
if(d<0||s>a.length)return
r=f>>>24
if(r===255)A.oH(a,d,s,f)
else A.oF(a,d,s,f,255-r)},
oJ(a,b,c){var s=(b&16711935)*c+8388736,r=(b>>>8&16711935)*c+8388736
return a+((B.c.O(s+(B.c.O(s,8)&16711935),8)&16711935|r+(B.c.O(r,8)&16711935)&4278255360)>>>0)},
oL(b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
if(b7===0||b5.b===0)return
s=c6-c4
r=c7-c5
q=s*s+r*r
if(q<=1e-12){if(0>=b6.length)return A.a(b6,0)
p=b6[0]
A.m5(b1,b2,b3,b4,b5,b7<255?A.R(p,b7):p,null)
return}o=1/q
n=(b8*s+b9*r)*o
m=b5.b*2
l=b5.a.gt()
k=b7>=255
j=b6.length
if(k){if(0>=j)return A.a(b6,0)
i=b6[0]}else{if(0>=j)return A.a(b6,0)
i=A.R(b6[0],b7)}if(k){if(1023>=j)return A.a(b6,1023)
h=b6[1023]}else{if(1023>=j)return A.a(b6,1023)
h=A.R(b6[1023],b7)}g=new A.hk(b1,null,null)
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
if(a8<=0&&e){g.$3(a5===256?i:A.ar(i,a5),a9,a4)
continue}if(a8>=1&&d){g.$3(a5===256?h:A.ar(h,a5),a9,a4)
continue}b0=a9+a4
if(a9<0||b0>c||j)continue
A.oG(b1,b6,a9,b0,a8,n,a5,b7,k)}},
oG(a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=1023,a4=b1===256
if(a4&&b3){s=a8-3
for(a4=a5.length,r=a6.length,q=a5.$flags|0,p=a7;p<s;a9=l){o=a9+b0
n=o+b0
m=n+b0
l=m+b0
k=a9>0
if(k&&a9<1&&m>0&&m<1){j=B.d.D(a9*1023+0.5)
i=B.d.D(o*1023+0.5)
h=B.d.D(n*1023+0.5)
g=B.d.D(m*1023+0.5)}else{if(!k)j=0
else j=a9>=1?a3:B.d.D(a9*1023+0.5)
if(!(o>0))i=0
else i=o>=1?a3:B.d.D(o*1023+0.5)
if(!(n>0))h=0
else h=n>=1?a3:B.d.D(n*1023+0.5)
if(!(m>0))g=0
else g=m>=1?a3:B.d.D(m*1023+0.5)}if(!(j>=0&&j<r))return A.a(a6,j)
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
if((f&e&d&c)>>>0>=4278190080){q&2&&A.d(a5)
if(!(p>=0&&p<a4))return A.a(a5,p)
a5[p]=f
if(!(k>=0&&k<a4))return A.a(a5,k)
a5[k]=e
if(!(b>=0&&b<a4))return A.a(a5,b)
a5[b]=d
if(!(a>=0&&a<a4))return A.a(a5,a)
a5[a]=c}else{if(!(p>=0&&p<a4))return A.a(a5,p)
a0=A.y(f,a5[p])
q&2&&A.d(a5)
a5[p]=a0
if(!(k>=0&&k<a4))return A.a(a5,k)
a5[k]=A.y(e,a5[k])
if(!(b>=0&&b<a4))return A.a(a5,b)
a5[b]=A.y(d,a5[b])
if(!(a>=0&&a<a4))return A.a(a5,a)
a5[a]=A.y(c,a5[a])}p+=4}while(p<a8){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.d.D(a9*1023+0.5)
if(!(a1>=0&&a1<r))return A.a(a6,a1)
l=a6[a1]
if(!(p>=0&&p<a4))return A.a(a5,p)
l=A.y(l,a5[p])
q&2&&A.d(a5)
a5[p]=l
a9+=b0;++p}}else if(b3)for(a4=a6.length,r=a5.length,q=a5.$flags|0,p=a7;p<a8;){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.d.D(a9*1023+0.5)
if(!(a1>=0&&a1<a4))return A.a(a6,a1)
l=A.ar(a6[a1],b1)
if(!(p>=0&&p<r))return A.a(a5,p)
l=A.y(l,a5[p])
q&2&&A.d(a5)
a5[p]=l
a9+=b0;++p}else if(a4)for(a4=a6.length,r=a5.length,q=a5.$flags|0,p=a7;p<a8;){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.d.D(a9*1023+0.5)
if(!(a1>=0&&a1<a4))return A.a(a6,a1)
l=A.R(a6[a1],b2)
if(!(p>=0&&p<r))return A.a(a5,p)
l=A.y(l,a5[p])
q&2&&A.d(a5)
a5[p]=l
a9+=b0;++p}else for(a4=a6.length,r=a5.length,q=a5.$flags|0,p=a7;p<a8;){if(!(a9>0))a1=0
else a1=a9>=1?a3:B.d.D(a9*1023+0.5)
if(!(a1>=0&&a1<a4))return A.a(a6,a1)
a2=A.ar(A.R(a6[a1],b2),b1)
if(!(p>=0&&p<r))return A.a(a5,p)
l=A.y(a2,a5[p])
q&2&&A.d(a5)
a5[p]=l
a9+=b0;++p}},
oM(a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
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
i=b2.a.gt()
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
A.oI(a8,b3,a6,a7,p*a5+n*a4+l,o*a5+m*a4+k,p,o,(a1&255)+1,b4,h,f,e)}},
oI(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=1023,a5=b5===256&&!b7,a6=b0-3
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
if(o>=1&&n>=1&&m>=1&&l>=1){if(b9){q&2&&A.d(a7)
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
k=A.y(b8,a7[p])
q&2&&A.d(a7)
a7[p]=k
k=p+1
if(!(k<a5))return A.a(a7,k)
a7[k]=A.y(b8,a7[k])
k=p+2
if(!(k<a5))return A.a(a7,k)
a7[k]=A.y(b8,a7[k])
k=p+3
if(!(k<a5))return A.a(a7,k)
a7[k]=A.y(b8,a7[k])}p+=4
continue}j=Math.sqrt(o)
i=Math.sqrt(n)
h=Math.sqrt(m)
g=Math.sqrt(l)
k=!(j<1)?a4:B.d.D(j*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
f=a8[k]
k=!(i<1)?a4:B.d.D(i*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
e=a8[k]
k=!(h<1)?a4:B.d.D(h*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
d=a8[k]
k=!(g<1)?a4:B.d.D(g*1023+0.5)
if(!(k>=0&&k<s))return A.a(a8,k)
c=a8[k]
k=p+1
b=p+2
a=p+3
if((f&e&d&c)>>>0>=4278190080){q&2&&A.d(a7)
if(!(p>=0&&p<a5))return A.a(a7,p)
a7[p]=f
if(!(k>=0&&k<a5))return A.a(a7,k)
a7[k]=e
if(!(b>=0&&b<a5))return A.a(a7,b)
a7[b]=d
if(!(a>=0&&a<a5))return A.a(a7,a)
a7[a]=c}else{if(!(p>=0&&p<a5))return A.a(a7,p)
a0=A.y(f,a7[p])
q&2&&A.d(a7)
a7[p]=a0
if(!(k>=0&&k<a5))return A.a(a7,k)
a7[k]=A.y(e,a7[k])
if(!(b>=0&&b<a5))return A.a(a7,b)
a7[b]=A.y(d,a7[b])
if(!(a>=0&&a<a5))return A.a(a7,a)
a7[a]=A.y(c,a7[a])}p+=4}while(p<b0){a1=b1*b1+b2*b2
a2=!(a1<1)?a4:B.d.D(Math.sqrt(a1)*1023+0.5)
if(!(a2>=0&&a2<s))return A.a(a8,a2)
r=a8[a2]
if(!(p>=0&&p<a5))return A.a(a7,p)
r=A.y(r,a7[p])
q&2&&A.d(a7)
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
k=!(j<1)?a4:B.d.D(j*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
f=a8[k]
k=!(i<1)?a4:B.d.D(i*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
e=a8[k]
k=!(h<1)?a4:B.d.D(h*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
d=a8[k]
k=!(g<1)?a4:B.d.D(g*1023+0.5)
if(!(k>=0&&k<r))return A.a(a8,k)
c=a8[k]}if(b7){f=A.R(f,b6)
e=A.R(e,b6)
d=A.R(d,b6)
c=A.R(c,b6)}if(s){f=A.ar(f,b5)
e=A.ar(e,b5)
d=A.ar(d,b5)
c=A.ar(c,b5)}if(!(p>=0&&p<a5))return A.a(a7,p)
k=A.y(f,a7[p])
q&2&&A.d(a7)
a7[p]=k
k=p+1
if(!(k<a5))return A.a(a7,k)
a7[k]=A.y(e,a7[k])
k=p+2
if(!(k<a5))return A.a(a7,k)
a7[k]=A.y(d,a7[k])
k=p+3
if(!(k<a5))return A.a(a7,k)
a7[k]=A.y(c,a7[k])
p+=4}while(p<b0){a1=b1*b1+b2*b2
a2=!(a1<1)?a4:B.d.D(Math.sqrt(a1)*1023+0.5)
if(!(a2>=0&&a2<r))return A.a(a8,a2)
a3=a8[a2]
if(b7)a3=A.R(a3,b6)
if(s)a3=A.ar(a3,b5)
if(!(p>=0&&p<a5))return A.a(a7,p)
k=A.y(a3,a7[p])
q&2&&A.d(a7)
a7[p]=k
b1+=b3
b2+=b4;++p}}},
aU(a){var s=A.j(a)+128
return B.c.O(s+B.c.O(s,8),8)},
kG(a,b,c,d,e){var s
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
break}return A.aU(a*(255-d)+b*(255-c)+s)},
bg(a,b,c){var s,r,q,p,o,n,m,l,k,j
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
k=s+r-A.aU(s*r)
j=!0
if(c!==6)if(c!==7)if(c!==9)j=c>=12&&c<=15
if(j)return A.oE(q,o,m,p,n,l,s,r,k,c)
if(c===2)return(k<<24|q+p-A.aU(q*p)<<16|o+n-A.aU(o*n)<<8|m+l-A.aU(m*l))>>>0
return(k<<24|A.kG(q,p,s,r,c)<<16|A.kG(o,n,s,r,c)<<8|A.kG(m,l,s,r,c))>>>0},
oE(a,b,c,d,e,f,g,h,i,j){var s=a/g,r=b/g,q=c/g,p=new A.bb(s,r,q),o=d/h,n=e/h,m=f/h,l=new A.bb(o,n,m)
switch(j){case 12:s=A.hi(A.m3(p,A.kH(l)),A.f_(l))
break
case 13:s=A.hi(A.m3(l,A.kH(p)),A.f_(l))
break
case 14:s=A.hi(p,A.f_(l))
break
case 15:s=A.hi(l,A.f_(p))
break
default:s=new A.bb(A.kF(o,s,j),A.kF(n,r,j),A.kF(m,q,j))
break}r=new A.hh(h,g,i)
q=r.$3(a,d,s.a)
if(typeof q!=="number")return q.aQ()
o=r.$3(b,e,s.b)
if(typeof o!=="number")return o.aQ()
s=r.$3(c,f,s.c)
if(typeof s!=="number")return A.r(s)
return(i<<24|q<<16|o<<8|s)>>>0},
kF(a,b,c){var s,r
if(c===6){if(a===0)s=0
else s=b===1?1:Math.min(1,a/(1-b))
return s}if(c===7){if(a===1)s=1
else s=b===0?0:1-Math.min(1,(1-a)/b)
return s}if(b<=0.5)return a-(1-2*b)*a*(1-a)
r=a<=0.25?((16*a-12)*a+4)*a:Math.sqrt(a)
return a+(2*b-1)*(r-a)},
f_(a){return 0.3*a.a+0.59*a.b+0.11*a.c},
kH(a){var s=a.a,r=a.b,q=a.c
return Math.max(s,Math.max(r,q))-Math.min(s,Math.min(r,q))},
m3(a,b){var s=a.a,r=a.b,q=a.c,p=Math.min(s,Math.min(r,q)),o=A.kH(a)
if(o===0)return B.aK
return new A.bb((s-p)*b/o,(r-p)*b/o,(q-p)*b/o)},
hi(a,b){var s=b-A.f_(a),r=a.a,q=a.b,p=a.c,o=new A.hj(s,Math.min(r,Math.min(q,p))+s,b,Math.max(r,Math.max(q,p))+s)
return new A.bb(o.$1(r),o.$1(q),o.$1(p))},
m1(a,b){var s,r,q,p,o,n,m,l,k,j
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
return(s+r-A.aU(s*r)<<24|A.aU(o*p+n*q+o*n)<<16|A.aU(m*p+l*q+m*l)<<8|A.aU(k*p+j*q+k*j))>>>0},
oK(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2===0)return
if(a4!=null&&A.qT(a4,b,c,a0,a1.a,a1.b,a2,a3))return
s=a1.a.gt()
r=a1.b*2
if(a3===1){for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ar(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.m1(h,d)
n=d
o=h}a.$flags&2&&A.d(a)
a[e]=m}}return}for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.ar(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.bg(h,d,a3)
n=d
o=h}a.$flags&2&&A.d(a)
a[e]=m}}},
m4(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(b0<=0)return
s=b0<255
r=a1*a2+a0
q=a5*a6+a4
for(p=a9===0,o=a.length,n=a3.length,m=a9===1,l=0,k=0,j=0,i=0,h=0,g=0;g<a8;++g,r+=a2,q+=a6)for(f=0;f<a7;++f){e=q+f
if(!(e>=0&&e<n))return A.a(a3,e)
d=a3[e]
if(d===0)continue
if(s){if(d!==l){k=A.R(d,b0)
l=d}if(k===0)continue
d=k}e=r+f
if(!(e>=0&&e<o))return A.a(a,e)
c=a[e]
if(c===0){a.$flags&2&&A.d(a)
a[e]=d
continue}if(p){b=A.y(d,c)
a.$flags&2&&A.d(a)
a[e]=b}else{if(d!==j||c!==i){h=m?A.m1(d,c):A.bg(d,c,a9)
i=c
j=d}a.$flags&2&&A.d(a)
a[e]=h}}},
hk:function hk(a,b,c){this.a=a
this.b=b
this.c=c},
hh:function hh(a,b,c){this.a=a
this.b=b
this.c=c},
hj:function hj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pw(a,b,c){var s,r,q=b+1,p=q+1,o=p<c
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
qj(a,b,c,d){var s,r
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.a(a,r)
if(a[r]===34&&A.pw(a,r,d))return!0}return!1},
qi(a){var s=a.length,r=s-4
if(r<=0)return!1
return A.qj(a,0,r,s)},
p_(a,b,c){var s,r,q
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
oZ(a,b,c){var s,r,q,p,o=null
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
aw:function aw(a,b,c){this.a=a
this.b=b
this.c=c},
cJ:function cJ(a,b,c){this.a=a
this.b=b
this.c=c},
b2:function b2(a,b){this.a=a
this.b=b},
bO:function bO(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
bP:function bP(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
iJ:function iJ(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0
_.f=d
_.r=e
_.w=null
_.x=0
_.y=null
_.Q=_.z=0
_.as=f
_.at=g},
hp:function hp(a,b,c){this.a=a
this.b=b
this.c=c},
eB:function eB(a,b){this.a=a
this.b=b},
eC:function eC(a,b){this.a=a
this.b=b},
ca:function ca(a,b){this.a=a
this.b=b},
nY(a){return new A.df(a)},
lI(a,b,c,d,e,f,g,h,i,j,k,l,m){var s,r,q,p
if(l)s=d
else s=!1
r=b?1:0
q=s?2:0
p=h<0||m<2?null:A.aS(c,null,!1,t.oi)
return new A.fL(a,c,m,g,i,k,j,e,h,r|q|0,p)},
lJ(a,b,c){var s,r,q,p,o,n,m,l,k,j=b+c,i=j-3
for(s=a.length,r=b;r<i;){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
p=r+1
if(!(p<s))return A.a(a,p)
o=a[p]
p=r+2
if(!(p<s))return A.a(a,p)
n=a[p]
p=r+3
if(!(p<s))return A.a(a,p)
m=a[p]
if(!isFinite(q)||Math.abs(q)>1e18||!isFinite(o)||Math.abs(o)>1e18||!isFinite(n)||Math.abs(n)>1e18||!isFinite(m)||Math.abs(m)>1e18)return!1
r+=4}for(;r<j;r=l){l=r+1
if(!(r>=0&&r<s))return A.a(a,r)
k=a[r]
if(!isFinite(k)||Math.abs(k)>1e18)return!1}return!0},
dN(a){if(a>34028234663852886e22)return 34028234663852886e22
if(a<-34028234663852886e22)return-34028234663852886e22
return isNaN(a)?0:a},
cL(a,b,c){var s
if(a===b)return a
s=a+(b-a)*c
if(s>34028234663852886e22)return 34028234663852886e22
if(s<-34028234663852886e22)return-34028234663852886e22
return isNaN(s)?a:s},
oR(a){var s,r,q,p=a.length
if(p===1){if(0>=p)return A.a(a,0)
s=a[0]
if(s===0)return $.Y()
if(s===100)return $.aP()
if(s===1)return $.cB()}else if(p===2){if(0>=p)return A.a(a,0)
r=a[0]
if(1>=p)return A.a(a,1)
q=a[1]
if(r===0&&q===0)return $.aZ()
if(r===100&&q===100)return $.cA()}return A.m7(a,!1)},
m7(a,b){return new A.K(new Float32Array(A.aj(a)),null,!1,b)},
dM(a,b){return new A.K(a,null,!1,b)},
oO(){var s,r,q,p=new Float32Array(256)
for(s=0;s<256;++s){r=s/255
q=r<=0.04045?r/12.92:Math.pow((r+0.055)/1.055,2.4)
if(!(s<256))return A.a(p,s)
p[s]=q}return p},
oN(){var s,r,q,p=new Float32Array(4097)
for(s=0;s<=4096;++s){r=s/4096
q=r<=0.0031308?r*12.92:Math.pow(r,0.4166666666666667)*1.055-0.055
if(!(s<4097))return A.a(p,s)
p[s]=q}return p},
kI(a){var s,r,q,p
if(a<=0)return 0
if(a>=1)return 1
if(a<=0.0031308)return a*12.92
s=a*4096
r=B.d.aZ(s)
if(r>=4096)return 1
q=$.li()
if(!(r>=0))return A.a(q,r)
p=q[r]
return p+(q[r+1]-p)*(s-r)},
oQ(a,b,c,d,e,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=e-3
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
r&2&&A.d(b)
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
r&2&&A.d(b)
if(!(o<b.length))return A.a(b,o)
b[o]=g+(m-g)*a0}},
oP(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=e-3
for(s=a.length,r=b.$flags|0,q=d,p=c,o=0;o<j;){if(!(p>=0&&p<s))return A.a(a,p)
n=a[p]
if(!(q>=0&&q<s))return A.a(a,q)
n=A.cL(n,a[q],f)
r&2&&A.d(b)
m=b.length
if(!(o<m))return A.a(b,o)
b[o]=n
n=o+1
l=p+1
if(!(l<s))return A.a(a,l)
l=a[l]
k=q+1
if(!(k<s))return A.a(a,k)
k=A.cL(l,a[k],f)
if(!(n<m))return A.a(b,n)
b[n]=k
k=o+2
n=p+2
if(!(n<s))return A.a(a,n)
n=a[n]
l=q+2
if(!(l<s))return A.a(a,l)
l=A.cL(n,a[l],f)
if(!(k<m))return A.a(b,k)
b[k]=l
l=o+3
k=p+3
if(!(k<s))return A.a(a,k)
k=a[k]
n=q+3
if(!(n<s))return A.a(a,n)
n=A.cL(k,a[n],f)
if(!(l<m))return A.a(b,l)
b[l]=n
o+=4
p+=4
q+=4}for(;o<e;++o,++p,++q){if(!(p>=0&&p<s))return A.a(a,p)
n=a[p]
if(!(q>=0&&q<s))return A.a(a,q)
n=A.cL(n,a[q],f)
r&2&&A.d(b)
if(!(o<b.length))return A.a(b,o)
b[o]=n}},
df:function df(a){this.a=a},
fK:function fK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
fL:function fL(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
K:function K(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=null
_.f=d
_.r=0
_.w=0/0},
ef:function ef(a,b){this.a=a
this.b=b},
jL(a){var s,r,q,p,o,n,m=[],l=[]
for(s=a.length,r=t.D,q=t.a,p=0;p<a.length;a.length===s||(0,A.a4)(a),++p){o=a[p]
A:{if(r.b(o)){m.push(q.a(o.buffer))
n=o
break A}if(A.o(o)){n=o
break A}if(typeof o=="number"){n=o
break A}if(typeof o=="string"){n=o
break A}if(A.bl(o)){n=o
break A}if(o==null){n=null
break A}n=A.k(A.aQ("Unsupported raster worker field",null))}l.push(n)}return new A.T(l,m)},
qD(f5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4=null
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
p=A.o(r)
if(p){A.j(r)
q=b5[2]
n=typeof q=="string"
if(n){A.L(q)
o=b5[7]
b8=t.D
if(b8.b(o)){b8.a(o)
b9=b5[11]
l=A.bl(b9)
if(l){A.aY(b9)
m=b5[1]
j=A.o(m)
if(j){A.j(m)
k=b5[12]
h=A.o(k)
if(h){A.j(k)
i=b5[8]
f=A.o(i)
if(f){A.j(i)
g=b5[6]
d=A.o(g)
if(d){A.j(g)
e=b5[5]
b=A.o(e)
if(b){A.j(e)
c=b5[10]
a0=A.o(c)
if(a0){A.j(c)
a=b5[3]
a2=A.o(a)
if(a2){A.j(a)
a1=b5[4]
b4=A.o(a1)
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
b7=d3}if(A.o(b5)){if(b7)b5=r
else{r=f5.a[14]
b5=r
b7=d3}A.j(b5)
if(p)b8=q
else{q=f5.a[7]
b8=q
p=d4}if(typeof b8=="string"){if(p)b8=q
else{q=f5.a[7]
b8=q
p=d4}A.L(b8)
d6=f5.a
d7=d6[18]
if(A.o(d7)){A.j(d7)
d8=d6[16]
if(A.o(d8)){A.j(d8)
if(n)d9=o
else{o=d6[12]
d9=o
n=!0}e0=t.D
if(e0.b(d9)){a5=e0.a(n?o:d6[12])
e1=d6[22]
if(A.o(e1)){A.j(e1)
e2=d6[1]
if(A.o(e2)){A.j(e2)
if(l)d9=m
else{m=d6[6]
d9=m
l=!0}if(A.o(d9)){a7=A.j(l?m:d6[6])
if(j)d9=k
else{k=d6[23]
d9=k
j=d5}if(A.o(d9)){if(j)d9=k
else{k=d6[23]
d9=k
j=d5}A.j(d9)
e3=d6[19]
if(A.o(e3)){A.j(e3)
e4=d6[17]
if(A.o(e4)){A.j(e4)
if(h)e0=i
else{i=d6[13]
e0=i
h=!0}if(A.o(e0)){a9=A.j(h?i:d6[13])
if(f)e0=g
else{g=d6[11]
e0=g
f=!0}if(A.o(e0)){b0=A.j(f?g:d6[11])
if(d)e0=e
else{e=d6[10]
e0=e
d=!0}if(A.o(e0)){b1=A.j(d?e:d6[10])
if(b)e0=c
else{c=d6[20]
e0=c
b=!0}if(A.o(e0)){b2=A.j(b?c:d6[20])
if(a0)e0=a
else{a=d6[8]
e0=a
a0=!0}if(A.o(e0)){b3=A.j(a0?a:d6[8])
if(a2)e0=a1
else{a1=d6[9]
e0=a1
a2=!0}if(A.o(e0)){c7=A.j(a2?a1:d6[9])
e5=d6[4]
if(A.o(e5)){A.j(e5)
e6=d6[5]
if(A.o(e6)){A.j(e6)
e7=d6[3]
if(A.o(e7)){A.j(e7)
e8=d6[2]
if(A.o(e8)){A.j(e8)
e9=d6[21]
c1=A.o(e9)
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
b7=d3}f1=A.o(b5)
if(f1){if(b7)b5=r
else{r=f5.c
b5=r
b7=d3}A.j(b5)
f0=f5.b
b4=typeof f0=="string"
a3=b5}}}if(b4){b4=[1,a3,A.L(f1?f0:f5.b)]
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
b7=!0}f3=A.o(b5)
if(f3){a3=A.j(b7?r:f5.c)
f2=f5.b
b4=typeof f2=="string"}}}if(b4){b4=[3,a3,A.L(f3?f2:f5.b)]
break A}a4=f4
b4=!1
if(t.b1.b(f5))if(2===(s?b6:f5.a)){if(p)b5=q
else{q=f5.b
b5=q
p=!0}if(typeof b5=="string"){a4=A.L(p?q:f5.b)
if(j)b4=k
else{k=f5.c
b4=k
j=!0}b4=A.o(b4)}}if(b4){b4=[2,a4,A.j(j?k:f5.c)]
break A}b4=A.k(A.aQ("Unsupported raster worker reply",f4))}return A.jL(b4)},
dT:function dT(a){this.a=a},
n9(a,b,c){var s
if(c<=0||b<=1)return 0
s=b-1
return B.c.G(B.d.aZ(Math.min(a*c,s)),0,s)},
mY(a,b,c,d,e,f){var s=Math.max(0,c-1),r=Math.max(0,d-1),q=Math.min(a,e+2),p=Math.min(b,f+2),o=a<=64?8:16,n=b<=64?8:16,m=Math.min(a,B.c.a8(q-s+o-1,o)*o),l=Math.min(b,B.c.a8(p-r+n-1,n)*n)
return new A.ec([l,m,Math.min(s,a-m),Math.min(r,b-l)])},
r0(c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4={},a5=t.S,a6=t.fK,a7=A.f([],a6),a8=A.cK(32,512),a9=A.cK(32,512),b0=A.cK(32,512),b1=A.cK(32,512),b2=A.cK(32,512),b3=t.hL,b4=A.f([],b3),b5=A.f([],b3),b6=A.f([],b3),b7=A.f([],b3),b8=A.f([],b3),b9=A.f([],b3),c0=t.fa,c1=A.f([],c0),c2=A.f([],t.n1),c3=A.f([],c0),c4=A.f([],t.fe),c5=t.t,c6=A.f([],c5)
c5=A.f([],c5)
s=new Float64Array(256)
r=A.f([],a6)
q=A.f([],b3)
b3=A.f([],b3)
p=A.f([],a6)
a6=A.f([],a6)
o=A.f([],t.dI)
c0=A.f([],c0)
n=new Float64Array(4)
m=new Float64Array(4)
l=new Float64Array(6)
k=new Int32Array(64)
j=new Float64Array(32)
i=new Int32Array(32)
h=new Int32Array(128)
g=A.f([],t.gs)
f=$.m!=null
e=new A.h3(f,null,!1,new A.ac(t.ng),A.B(a5,t.fd),4194304,a7,a8,a9,b0,b1,b2,b4,b5,b6,b7,b8,b9,c1,c2,c3,c4,c6,c5,new A.bp(s),!1,r,q,b3,p,a6,o,new A.ac(t.hf),new A.ac(t.dl),new A.ac(t.eG),A.B(a5,t.pi),c0,n,m,l,k,j,i,h,g)
a6=t.N
d=A.B(a6,a6)
a7=new Uint8Array(36)
a8=new Uint8Array(16)
a9=new Uint8Array(65536)
b0=new Uint32Array(0)
b1=new Uint8Array(0)
b2=new Uint32Array(0)
b3=new Uint8Array(0)
c=new A.fC(null,2,A.B(a6,t.aP),A.kx(a6),A.B(a6,t.bQ),a7,a8,a9,b0,b1,b2,b3)
a7=new Int32Array(16384)
b=new A.fN(a7,new Uint8Array(131072))
a=A.B(a6,t.fE)
a0=A.B(a6,t.hs)
a1=A.B(a6,a5)
a2=new A.he()
$.lh()
a5=$.kD.$0()
a2.a=a5
a2.b=null
a3=A.fV(65536)
a4.a=new Uint32Array(0)
a4.b=0
a4.c=new Uint8Array(0)
a4.d=new Uint32Array(0)
a4.e=null
a5=new A.k5(a2)
a6=new A.k4(a4,a3)
a7=new A.k7(a3)
a8=new A.k8(a4,a3)
a9=new A.kh(a,a1,a0)
b0=new A.ka(a,a0,c,a1,e)
b1=new A.kg(d,c7)
b2=c7.a
new A.cP(b2,A.u(b2).j("cP<1>")).k5(new A.k1(a4,c,a,a0,a1,e,a3,c7,new A.k9(a,e,a0,a1,d),d,a9,a6,a7,a8,b0,b1,a2,a5,b,new A.kb(c7,c,new A.k3(),new A.k6(),a8,b0,a6,a3,a9,a,b1,b,a2,e,a5,a7)))},
k5:function k5(a){this.a=a},
k4:function k4(a,b){this.a=a
this.b=b},
k7:function k7(a){this.a=a},
k3:function k3(){},
k6:function k6(){},
k8:function k8(a,b){this.a=a
this.b=b},
kh:function kh(a,b,c){this.a=a
this.b=b
this.c=c},
ki:function ki(a,b){this.a=a
this.b=b},
ka:function ka(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
k9:function k9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kg:function kg(a,b){this.a=a
this.b=b},
kb:function kb(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
kf:function kf(a){this.a=a},
kd:function kd(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
kc:function kc(a,b,c,d,e,f,g,h,i,j){var _=this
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
ke:function ke(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
k1:function k1(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){var _=this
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
k2:function k2(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
fq(a,b){var s=0,r=A.jm(t.D),q,p,o,n,m,l,k,j
var $async$fq=A.jG(function(c,d){if(c===1)return A.jc(d,r)
for(;;)switch(s){case 0:l=v.G
k=A.G(A.G(A.G(A.G(new l.Blob(A.f([a],t.aA))).stream()).pipeThrough(A.G(new l.DecompressionStream("gzip")))).getReader())
j=new A.hy(A.f([],t.bs))
l=t.eo,p=t.m,o=0
case 3:s=5
return A.cr(A.fz(A.G(k.read()),p),$async$fq)
case 5:n=d
if(A.aY(n.done)){s=4
break}m=l.a(n.value)
if(m==null)m=null
if(m==null||m.length===0){s=3
break}o+=m.length
s=o>b?6:7
break
case 6:s=8
return A.cr(A.fz(A.G(k.cancel()),t.iD),$async$fq)
case 8:throw A.b(B.a2)
case 7:j.i(0,m)
s=3
break
case 4:q=j.km()
s=1
break
case 1:return A.jd(q,r)}})
return A.je($async$fq,r)},
qQ(){var s,r,q=null,p={},o=new A.hT(new A.cO(q,q,q,q,t.cI))
p.a=!1
p.b=0
p.c=A.lE(q,t.H)
s=A.G(v.G.self)
p=new A.jV(p,new A.jW(p,o),o)
if(typeof p=="function")A.k(A.aQ("Attempting to rewrap a JS function.",q))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.pv,p)
r[$.le()]=p
s.onmessage=r},
jW:function jW(a,b){this.a=a
this.b=b},
jV:function jV(a,b,c){this.a=a
this.b=b
this.c=c},
jU:function jU(a,b,c){this.a=a
this.b=b
this.c=c},
hT:function hT(a){this.a=a},
na(a){return v.mangledGlobalNames[a]},
mV(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=c-7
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
pK(a,b,c){var s,r,q,p,o,n,m,l=c-3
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
pJ(a,b,c,d){var s,r,q,p,o,n,m=c-1,l=d+3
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
n2(a,b,c,d){var s,r,q,p,o,n,m
if(b<=0||c<=0||d<0||d+b*c>a.length)return new A.bG([!0,0,0,0,0])
for(s=0;s<c;){r=d+s*b
if(A.mV(a,r,r+b))break;++s}if(s===c)return new A.bG([!0,0,0,0,0])
q=c-1
while(q>s){r=d+q*b
if(A.mV(a,r,r+b))break;--q}p=b-1
o=s
n=p
m=0
for(;;){if(!(o<=q)){p=n
break}r=d+o*b
if(n>0)n=A.pK(a,r,n)
if(m<p)m=A.pJ(a,r,b,m)
if(n===0&&m===p){p=n
break}++o}return new A.bG([!1,m,q,p,s])},
l9(a,b,c,d,e,f,g,h,i,j){var s,r
for(s=0;s<j;++s){r=e+s*f
B.k.V(d,r,r+i,a,b+(h+s)*c+g)}},
qc(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
n7(a,b,c,d,e){if(e<=0)return!0
if(b<0||d<0||b+e>a.length||d+e>c.length)return!1
return A.qc(a,b,c,d,e)}},B={}
var w=[A,J,B]
var $={}
A.kt.prototype={}
J.eE.prototype={
N(a,b){return a===b},
ga3(a){return A.dE(a)},
E(a){return"Instance of '"+A.eR(a)+"'"},
ga9(a){return A.cx(A.kY(this))}}
J.dk.prototype={
E(a){return String(a)},
ed(a,b){return b||a},
ga3(a){return a?519018:218159},
ga9(a){return A.cx(t.y)},
$iN:1,
$in:1}
J.dm.prototype={
N(a,b){return null==b},
E(a){return"null"},
ga3(a){return 0},
$iN:1}
J.dn.prototype={$ia2:1}
J.bM.prototype={
ga3(a){return A.oo(a)},
E(a){return String(a)}}
J.eQ.prototype={}
J.cM.prototype={}
J.bq.prototype={
E(a){var s=a[$.nc()]
if(s==null)s=a[$.le()]
if(s==null)return this.hu(a)
return"JavaScript function for "+J.c8(s)},
$icb:1}
J.cF.prototype={
ga3(a){return 0},
E(a){return String(a)}}
J.cG.prototype={
ga3(a){return 0},
E(a){return String(a)}}
J.x.prototype={
i(a,b){A.a6(a).c.a(b)
a.$flags&1&&A.d(a,29)
a.push(b)},
bL(a,b){a.$flags&1&&A.d(a,"removeAt",1)
if(b<0||b>=a.length)throw A.b(A.lT(b,null))
return a.splice(b,1)[0]},
aG(a,b){var s
A.a6(a).j("q<1>").a(b)
a.$flags&1&&A.d(a,"addAll",2)
if(Array.isArray(b)){this.hK(a,b)
return}for(s=J.bK(b);s.B();)a.push(s.gH())},
hK(a,b){var s,r
t.q.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.b(A.b0(a))
for(r=0;r<s;++r)a.push(b[r])},
k(a){a.$flags&1&&A.d(a,"clear","clear")
a.length=0},
bJ(a,b,c){var s=A.a6(a)
return new A.a_(a,s.W(c).j("1(2)").a(b),s.j("@<1>").W(c).j("a_<1,2>"))},
b5(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
hs(a,b,c){var s=a.length
if(b>s)throw A.b(A.ax(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.b(A.ax(c,b,s,"end",null))
if(b===c)return A.f([],A.a6(a))
return A.f(a.slice(b,c),A.a6(a))},
gab(a){if(a.length>0)return a[0]
throw A.b(A.b1())},
gaH(a){var s=a.length
if(s>0)return a[s-1]
throw A.b(A.b1())},
gaL(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.b(A.b1())
throw A.b(A.kr())},
b8(a,b,c){a.$flags&1&&A.d(a,18)
A.bv(b,c,a.length)
a.splice(b,c-b)},
au(a,b,c,d){var s
a.$flags&2&&A.d(a,"fillRange")
A.bv(b,c,a.length)
A.a6(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
aV(a,b){var s,r
A.a6(a).j("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.b(A.b0(a))}return!1},
aY(a,b){var s,r
A.a6(a).j("n(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.b(A.b0(a))}return!0},
b0(a,b){var s,r,q,p,o,n=A.a6(a)
n.j("c(1,1)?").a(b)
a.$flags&2&&A.d(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.pT()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aK()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.da(b,2))
if(p>0)this.iR(a,p)},
ei(a){return this.b0(a,null)},
iR(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
gS(a){return a.length===0},
gb7(a){return a.length!==0},
E(a){return A.ks(a,"[","]")},
gM(a){return new J.c9(a,a.length,A.a6(a).j("c9<1>"))},
ga3(a){return A.dE(a)},
gp(a){return a.length},
sp(a,b){a.$flags&1&&A.d(a,"set length","change the length of")
if(b<0)throw A.b(A.ax(b,0,null,"newLength",null))
if(b>a.length)A.a6(a).c.a(null)
a.length=b},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.b(A.fy(a,b))
return a[b]},
l(a,b,c){A.a6(a).c.a(c)
a.$flags&2&&A.d(a)
if(!(b>=0&&b<a.length))throw A.b(A.fy(a,b))
a[b]=c},
$iA:1,
$iq:1,
$iz:1}
J.eF.prototype={
kt(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.eR(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.fH.prototype={}
J.c9.prototype={
gH(){var s=this.d
return s==null?this.$ti.c.a(s):s},
B(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a4(q)
throw A.b(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iab:1}
J.cE.prototype={
ah(a,b){var s
A.eo(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.ge_(b)
if(this.ge_(a)===s)return 0
if(this.ge_(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
ge_(a){return a===0?1/a<0:a<0},
D(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.b(A.bV(""+a+".toInt()"))},
cd(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.b(A.bV(""+a+".ceil()"))},
aZ(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.b(A.bV(""+a+".floor()"))},
X(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.b(A.bV(""+a+".round()"))},
e5(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
G(a,b,c){if(this.ah(b,c)>0)throw A.b(A.jI(b))
if(this.ah(a,b)<0)return b
if(this.ah(a,c)>0)return c
return a},
E(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
ga3(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a7(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a8(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.fp(a,b)},
P(a,b){return(a|0)===a?a/b|0:this.fp(a,b)},
fp(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.b(A.bV("Result of truncating division is "+A.E(s)+": "+A.E(a)+" ~/ "+b))},
aQ(a,b){if(b<0)throw A.b(A.jI(b))
return b>31?0:a<<b>>>0},
fj(a,b){return b>31?0:a<<b>>>0},
O(a,b){var s
if(a>0)s=this.iX(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
iX(a,b){return b>31?0:a>>>b},
eg(a,b){if(b<0)throw A.b(A.jI(b))
return this.fk(a,b)},
fk(a,b){if(b>31)return 0
return a>>>b},
ga9(a){return A.cx(t.cZ)},
$ibo:1,
$ii:1,
$iaE:1}
J.dl.prototype={
ba(a,b){var s=this.aQ(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
ga9(a){return A.cx(t.S)},
$iN:1,
$ic:1}
J.eG.prototype={
ga9(a){return A.cx(t.i)},
$iN:1}
J.cc.prototype={
hq(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
cL(a,b,c){return a.substring(b,A.bv(b,c,a.length))},
ht(a,b){return this.cL(a,b,null)},
kq(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.o7(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.o8(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
Z(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.b(B.W)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
ah(a,b){var s
A.L(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
E(a){return a},
ga3(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga9(a){return A.cx(t.N)},
gp(a){return a.length},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.b(A.fy(a,b))
return a[b]},
$iN:1,
$ibo:1,
$ih_:1,
$iw:1}
A.hy.prototype={
i(a,b){t.L.a(b)
B.a.i(this.b,b)
this.a=this.a+b.length},
km(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.nw()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.k(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.a4)(s),++o,p=m){n=s[o]
m=p+n.length
B.m.v(q,p,m,n)}l.a=0
B.a.k(s)
return q},
gp(a){return this.a}}
A.bs.prototype={
E(a){return"LateInitializationError: "+this.a}}
A.jY.prototype={
$0(){return A.lE(null,t.H)},
$S:34}
A.hd.prototype={}
A.A.prototype={}
A.al.prototype={
gM(a){var s=this
return new A.ce(s,s.gp(s),A.u(s).j("ce<al.E>"))},
gS(a){return this.gp(this)===0},
bJ(a,b,c){var s=A.u(this)
return new A.a_(this,s.W(c).j("1(al.E)").a(b),s.j("@<al.E>").W(c).j("a_<1,2>"))}}
A.ce.prototype={
gH(){var s=this.d
return s==null?this.$ti.c.a(s):s},
B(){var s,r=this,q=r.a,p=J.I(q),o=p.gp(q)
if(r.b!==o)throw A.b(A.b0(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.b5(q,s);++r.c
return!0},
$iab:1}
A.cf.prototype={
gM(a){return new A.dr(J.bK(this.a),this.b,A.u(this).j("dr<1,2>"))},
gp(a){return J.aa(this.a)},
gS(a){return J.es(this.a)}}
A.dg.prototype={$iA:1}
A.dr.prototype={
B(){var s=this,r=s.b
if(r.B()){s.a=s.c.$1(r.gH())
return!0}s.a=null
return!1},
gH(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iab:1}
A.a_.prototype={
gp(a){return J.aa(this.a)},
b5(a,b){return this.b.$1(J.nJ(this.a,b))}}
A.dP.prototype={
gM(a){return new A.dQ(J.bK(this.a),this.b,this.$ti.j("dQ<1>"))}}
A.dQ.prototype={
B(){var s,r
for(s=this.a,r=this.b;s.B();)if(r.$1(s.gH()))return!0
return!1},
gH(){return this.a.gH()},
$iab:1}
A.dR.prototype={
gM(a){return new A.dS(J.bK(this.a),this.$ti.j("dS<1>"))}}
A.dS.prototype={
B(){var s,r
for(s=this.a,r=this.$ti.c;s.B();)if(r.b(s.gH()))return!0
return!1},
gH(){return this.$ti.c.a(this.a.gH())},
$iab:1}
A.Z.prototype={
dm(a,b){return A.k(A.bV("Cannot "+b+" a fixed-length list"))},
sp(a,b){this.dm(a,"change the length of")},
i(a,b){A.bn(a).j("Z.E").a(b)
return this.dm(a,"add to")},
bL(a,b){return this.dm(a,"remove from")}}
A.e5.prototype={$r:"+(1)",$s:1}
A.e6.prototype={$r:"+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(1,2,3,4,5,6,7,8,9,10)",$s:22}
A.e7.prototype={$r:"+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(1,2,3,4,5,6,7,8,9,10,11,12)",$s:23}
A.e8.prototype={$r:"+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13)",$s:24}
A.T.prototype={$r:"+(1,2)",$s:2}
A.bZ.prototype={$r:"+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24)",$s:25}
A.cU.prototype={$r:"+calls,copiedBytes(1,2)",$s:3}
A.e9.prototype={$r:"+lastTouch,requiredFrames(1,2)",$s:5}
A.bb.prototype={$r:"+(1,2,3)",$s:6}
A.ea.prototype={$r:"+contentKey,requestId(1,2,3)",$s:7}
A.cV.prototype={$r:"+entryKey,workerRamBytes(1,2,3)",$s:8}
A.eb.prototype={$r:"+fpHi,fpLo,writtenWords(1,2,3)",$s:11}
A.cp.prototype={$r:"+message,requestId(1,2,3)",$s:9}
A.cW.prototype={$r:"+requestId,workerRamBytes(1,2,3)",$s:10}
A.bF.prototype={$r:"+(1,2,3,4)",$s:12}
A.cX.prototype={$r:"+aliased,entryDiskBytes,fpHi,fpLo(1,2,3,4)",$s:14}
A.cq.prototype={$r:"+bytes,contentKey,options(1,2,3,4)",$s:13}
A.ec.prototype={$r:"+height,width,x,y(1,2,3,4)",$s:15}
A.cY.prototype={$r:"+(1,2,3,4,5)",$s:16}
A.cZ.prototype={$r:"+compressedBytes,crc31,entryDiskBytes,fpHi,fpLo(1,2,3,4,5)",$s:18}
A.ed.prototype={$r:"+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(1,2,3,4,5)",$s:17}
A.bG.prototype={$r:"+isEmpty,maxX,maxY,minX,minY(1,2,3,4,5)",$s:19}
A.c_.prototype={$r:"+(1,2,3,4,5,6)",$s:20}
A.c0.prototype={$r:"+bytes,codec,fpHi,fpLo,maxX,maxY,minX,minY,words(1,2,3,4,5,6,7,8,9)",$s:21}
A.dY.prototype={
gH(){var s=this.d
return s==null?this.$ti.c.a(s):s},
B(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iab:1}
A.de.prototype={
i(a,b){A.u(this).c.a(b)
A.nX()}}
A.W.prototype={
gp(a){return this.b},
gS(a){return this.b===0},
gM(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.dY(s,s.length,r.$ti.j("dY<1>"))},
b4(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.h1.prototype={
$0(){return B.d.aZ(1000*this.a.now())},
$S:1}
A.dJ.prototype={}
A.hm.prototype={
aI(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.dD.prototype={
E(a){return"Null check operator used on a null value"}}
A.eI.prototype={
E(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.f2.prototype={
E(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fZ.prototype={
E(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dh.prototype={}
A.eg.prototype={
E(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ib4:1}
A.bL.prototype={
E(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.nb(r==null?"unknown":r)+"'"},
$icb:1,
gkw(){return this},
$C:"$1",
$R:1,
$D:null}
A.eu.prototype={$C:"$0",$R:0}
A.ev.prototype={$C:"$2",$R:2}
A.f0.prototype={}
A.eY.prototype={
E(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.nb(s)+"'"}}
A.cD.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cD))return!1
return this.$_target===b.$_target&&this.a===b.a},
ga3(a){return(A.jZ(this.a)^A.dE(this.$_target))>>>0},
E(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.eR(this.a)+"'")}}
A.eX.prototype={
E(a){return"RuntimeError: "+this.a}}
A.fo.prototype={
E(a){return"Assertion failed: Reached dead code"}}
A.br.prototype={
gp(a){return this.a},
gS(a){return this.a===0},
gb7(a){return this.a!==0},
gaw(){return new A.a9(this,A.u(this).j("a9<1>"))},
gfZ(){return new A.aJ(this,A.u(this).j("aJ<1,2>"))},
aW(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.jW(a)},
jW(a){var s=this.d
if(s==null)return!1
return this.bH(this.eN(s,a),a)>=0},
aG(a,b){A.u(this).j("am<1,2>").a(b).b6(0,new A.fI(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.jX(b)},
jX(a){var s,r,q=this.d
if(q==null)return null
s=this.eN(q,a)
r=this.bH(s,a)
if(r<0)return null
return s[r].b},
l(a,b,c){var s,r,q,p,o,n,m=this,l=A.u(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.el(s==null?m.b=m.d3():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.el(r==null?m.c=m.d3():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.d3()
p=m.cD(b)
o=q[p]
if(o==null)q[p]=[m.cN(b,c)]
else{n=m.bH(o,b)
if(n>=0)o[n].b=c
else o.push(m.cN(b,c))}}},
kd(a,b){var s,r,q=this,p=A.u(q)
p.c.a(a)
p.j("2()").a(b)
if(q.aW(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.l(0,a,r)
return r},
J(a,b){var s=this
if(typeof b=="string")return s.em(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.em(s.c,b)
else return s.jY(b)},
jY(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cD(a)
r=n[s]
q=o.bH(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.en(p)
if(r.length===0)delete n[s]
return p.b},
k(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.cM()}},
b6(a,b){var s,r,q=this
A.u(q).j("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.b(A.b0(q))
s=s.c}},
el(a,b,c){var s,r=A.u(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.cN(b,c)
else s.b=c},
em(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.en(s)
delete a[b]
return s.b},
cM(){this.r=this.r+1&1073741823},
cN(a,b){var s=this,r=A.u(s),q=new A.fM(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.cM()
return q},
en(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.cM()},
cD(a){return J.aG(a)&1073741823},
eN(a,b){return a[this.cD(b)]},
bH(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1},
E(a){return A.lM(this)},
d3(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ikv:1}
A.fI.prototype={
$2(a,b){var s=this.a,r=A.u(s)
s.l(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.u(this.a).j("~(1,2)")}}
A.fM.prototype={}
A.a9.prototype={
gp(a){return this.a.a},
gS(a){return this.a.a===0},
gM(a){var s=this.a
return new A.dq(s,s.r,s.e,this.$ti.j("dq<1>"))}}
A.dq.prototype={
gH(){return this.d},
B(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.b0(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iab:1}
A.cd.prototype={
gp(a){return this.a.a},
gS(a){return this.a.a===0},
gM(a){var s=this.a
return new A.ae(s,s.r,s.e,this.$ti.j("ae<1>"))}}
A.ae.prototype={
gH(){return this.d},
B(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.b0(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iab:1}
A.aJ.prototype={
gp(a){return this.a.a},
gS(a){return this.a.a===0},
gM(a){var s=this.a
return new A.dp(s,s.r,s.e,this.$ti.j("dp<1,2>"))}}
A.dp.prototype={
gH(){var s=this.d
s.toString
return s},
B(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.b0(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aT(s.a,s.b,r.$ti.j("aT<1,2>"))
r.c=s.c
return!0}},
$iab:1}
A.ac.prototype={
cD(a){return A.jZ(a)&1073741823},
bH(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.jP.prototype={
$1(a){return this.a(a)},
$S:94}
A.jQ.prototype={
$2(a,b){return this.a(a,b)},
$S:42}
A.jR.prototype={
$1(a){return this.a(A.L(a))},
$S:84}
A.M.prototype={
E(a){return this.fs(!1)},
fs(a){var s,r,q,p,o,n=this.ih(),m=this.bv(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.lS(o):l+A.E(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
ih(){var s,r=this.$s
while($.iO.length<=r)B.a.i($.iO,null)
s=$.iO[r]
if(s==null){s=this.i3()
B.a.l($.iO,r,s)}return s},
i3(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.f(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.l(k,q,r[s])}}return A.lL(k,t.K)}}
A.bY.prototype={
bv(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.bY&&this.$s===b.$s&&J.l(this.a,b.a)&&J.l(this.b,b.b)},
ga3(a){return A.eO(this.$s,this.a,this.b,B.n)}}
A.cT.prototype={
bv(){return[this.a]},
N(a,b){if(b==null)return!1
return b instanceof A.cT&&this.$s===b.$s&&J.l(this.a,b.a)},
ga3(a){return A.eO(this.$s,this.a,B.n,B.n)}}
A.ba.prototype={
bv(){return[this.a,this.b,this.c]},
N(a,b){var s=this
if(b==null)return!1
return b instanceof A.ba&&s.$s===b.$s&&J.l(s.a,b.a)&&J.l(s.b,b.b)&&J.l(s.c,b.c)},
ga3(a){var s=this
return A.eO(s.$s,s.a,s.b,s.c)}}
A.ai.prototype={
bv(){return this.a},
N(a,b){if(b==null)return!1
return b instanceof A.ai&&this.$s===b.$s&&A.p9(this.a,b.a)},
ga3(a){return A.eO(this.$s,A.oi(this.a),B.n,B.n)}}
A.eH.prototype={
E(a){return"RegExp/"+this.a+"/"+this.b.flags},
giy(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.lH(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
h3(a){var s=this.b.exec(a)
if(s==null)return null
return new A.e0(s)},
jj(a,b,c){var s=b.length
if(c>s)throw A.b(A.ax(c,0,s,null,null))
return new A.f3(this,b,c)},
fD(a,b){return this.jj(0,b,0)},
ig(a,b){var s,r=this.giy()
if(r==null)r=A.bj(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.e0(s)},
$ih_:1,
$iot:1}
A.e0.prototype={
h(a,b){var s
A.j(b)
s=this.b
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
$ieT:1}
A.f3.prototype={
gM(a){return new A.cN(this.a,this.b,this.c)}}
A.cN.prototype={
gH(){var s=this.d
return s==null?t.r.a(s):s},
B(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.ig(l,s)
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
$iab:1}
A.hz.prototype={
a1(){var s=this.b
if(s===this)throw A.b(new A.bs("Local '' has not been initialized."))
return s},
sdT(a){if(this.b!==this)throw A.b(new A.bs("Local '' has already been initialized."))
this.b=a}}
A.bN.prototype={
ga9(a){return B.b5},
fL(a,b,c){A.cs(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cc(a,b,c){A.cs(a,b,c)
if(c==null)c=B.c.P(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fK(a){return this.cc(a,0,null)},
fJ(a,b,c){A.cs(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iN:1,
$ibN:1}
A.cH.prototype={$icH:1}
A.dA.prototype={
gbo(a){if(((a.$flags|0)&2)!==0)return new A.j5(a.buffer)
else return a.buffer},
iu(a,b,c,d){var s=A.ax(b,0,c,d,null)
throw A.b(s)},
es(a,b,c,d){if(b>>>0!==b||b>c)this.iu(a,b,c,d)},
$ia3:1}
A.j5.prototype={
fL(a,b,c){var s=A.kC(this.a,b,c)
s.$flags=3
return s},
cc(a,b,c){var s=A.kB(this.a,b,c)
s.$flags=3
return s},
fK(a){return this.cc(0,0,null)},
fJ(a,b,c){var s=A.of(this.a,b,c)
s.$flags=3
return s}}
A.eL.prototype={
ga9(a){return B.b6},
iW(a,b,c,d){return a.setUint32(b,c,d)},
ho(a,b,c,d){throw A.b(A.bV("Uint64 accessor not supported by dart2js."))},
$iN:1,
$ikn:1}
A.ap.prototype={
gp(a){return a.length},
fi(a,b,c,d,e){var s,r,q=a.length
this.es(a,b,q,"start")
this.es(a,c,q,"end")
if(b>c)throw A.b(A.ax(b,0,c,null,null))
s=c-b
if(e<0)throw A.b(A.aQ(e,null))
r=d.length
if(r-e<s)throw A.b(A.b5("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaI:1}
A.dy.prototype={
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
l(a,b,c){A.U(c)
a.$flags&2&&A.d(a)
A.bH(b,a,a.length)
a[b]=c},
V(a,b,c,d,e){t.id.a(d)
a.$flags&2&&A.d(a,5)
this.fi(a,b,c,d,e)
return},
v(a,b,c,d){return this.V(a,b,c,d,0)},
$iA:1,
$iq:1,
$iz:1}
A.dz.prototype={
l(a,b,c){A.j(c)
a.$flags&2&&A.d(a)
A.bH(b,a,a.length)
a[b]=c},
V(a,b,c,d,e){t.fm.a(d)
a.$flags&2&&A.d(a,5)
this.fi(a,b,c,d,e)
return},
v(a,b,c,d){return this.V(a,b,c,d,0)},
$iA:1,
$iq:1,
$iz:1}
A.cI.prototype={
ga9(a){return B.b7},
$iN:1,
$icI:1,
$iaR:1}
A.du.prototype={
ga9(a){return B.b8},
$iN:1,
$idi:1}
A.eM.prototype={
ga9(a){return B.b9},
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
$iN:1}
A.dv.prototype={
ga9(a){return B.ba},
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
$iN:1,
$ifG:1}
A.dx.prototype={
ga9(a){return B.bb},
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
$iN:1,
$ikq:1}
A.eN.prototype={
ga9(a){return B.bd},
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
$iN:1,
$ikJ:1}
A.dB.prototype={
ga9(a){return B.be},
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
$iN:1,
$ibU:1}
A.dC.prototype={
ga9(a){return B.bf},
gp(a){return a.length},
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
$iN:1}
A.bu.prototype={
ga9(a){return B.bg},
gp(a){return a.length},
h(a,b){A.j(b)
A.bH(b,a,a.length)
return a[b]},
$iN:1,
$ibu:1,
$ibB:1}
A.e1.prototype={}
A.e2.prototype={}
A.e3.prototype={}
A.e4.prototype={}
A.b3.prototype={
j(a){return A.en(v.typeUniverse,this,a)},
W(a){return A.mq(v.typeUniverse,this,a)}}
A.fd.prototype={}
A.j3.prototype={
E(a){return A.az(this.a,null)}}
A.fb.prototype={
E(a){return this.a}}
A.d_.prototype={$ibz:1}
A.hu.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:11}
A.ht.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:35}
A.hv.prototype={
$0(){this.a.$0()},
$S:12}
A.hw.prototype={
$0(){this.a.$0()},
$S:12}
A.j_.prototype={
hx(a,b){if(self.setTimeout!=null)self.setTimeout(A.da(new A.j0(this,b),0),a)
else throw A.b(A.bV("`setTimeout()` not found."))}}
A.j0.prototype={
$0(){this.b.$0()},
$S:0}
A.f4.prototype={}
A.jf.prototype={
$1(a){return this.a.$2(0,a)},
$S:7}
A.jg.prototype={
$2(a,b){this.a.$2(1,new A.dh(a,t.l.a(b)))},
$S:31}
A.jH.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:33}
A.aH.prototype={
E(a){return A.E(this.a)},
$iX:1,
gbu(){return this.b}}
A.f8.prototype={
fU(a){var s=this.a
if((s.a&30)!==0)throw A.b(A.b5("Future already completed"))
s.bT(A.pS(a,null))}}
A.dU.prototype={}
A.bC.prototype={
k9(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.c8(s,t.iW.a(this.d),a.a,t.y,t.K)},
jR(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.U.b(q))p=l.iT(l,q,m,a.b,o,n,t.l)
else p=l.c8(l,t.w.a(q),m,o,n)
try{o=r.$ti.j("2/").a(p)
return o}catch(s){if(t.do.b(A.au(s))){if((r.c&1)!==0)throw A.b(A.aQ("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.b(A.aQ("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.S.prototype={
e6(a,b,c){var s,r,q,p=this.$ti
p.W(c).j("1/(2)").a(a)
s=$.Q
if(s===B.l){if(b!=null&&!t.U.b(b)&&!t.w.b(b))throw A.b(A.kl(b,"onError",u.c))}else{r=p.c
a=s.c6(s,c.j("@<0/>").W(r).j("1(2)").a(a),c.j("0/"),r)
if(b!=null)b=A.qg(b,s)}q=new A.S(s,c.j("S<0>"))
r=b==null?1:3
this.bS(new A.bC(q,r,a,b,p.j("@<1>").W(c).j("bC<1,2>")))
return q},
kn(a,b){return this.e6(a,null,b)},
fq(a,b,c){var s,r=this.$ti
r.W(c).j("1/(2)").a(a)
s=new A.S($.Q,c.j("S<0>"))
this.bS(new A.bC(s,19,a,b,r.j("@<1>").W(c).j("bC<1,2>")))
return s},
ea(a){var s,r,q
t.mY.a(a)
s=this.$ti
r=$.Q
q=new A.S(r,s)
if(r!==B.l)a=r.c5(r,a,t.z)
this.bS(new A.bC(q,8,a,null,s.j("bC<1,1>")))
return q},
iU(a){this.a=this.a&1|16
this.c=a},
bU(a){this.a=a.a&30|this.a&1
this.c=a.c},
bS(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bS(a)
return}r.bU(s)}q=r.b
q.bB(q,new A.ip(r,a))}},
f8(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.f8(a)
return}m.bU(n)}l.a=m.c7(a)
s=m.b
s.bB(s,new A.it(l,m))}},
bA(){var s=t.F.a(this.c)
this.c=null
return this.c7(s)},
c7(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
ez(a){var s,r=this
r.$ti.c.a(a)
s=r.bA()
r.a=8
r.c=a
A.cm(r,s)},
i2(a){var s=this.bA()
this.bU(a)
A.cm(this,s)},
bV(a){var s=this.bA()
this.iU(a)
A.cm(this,s)},
i1(a,b){A.bj(a)
t.l.a(b)
this.bV(new A.aH(a,b))},
cO(a){var s=this.$ti
s.j("1/").a(a)
if(s.j("av<1>").b(a)){this.er(a)
return}this.hM(a)},
hM(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bB(s,new A.ir(r,a))},
er(a){A.kL(this.$ti.j("av<1>").a(a),this,!1)
return},
bT(a){var s
this.a^=2
s=this.b
s.bB(s,new A.iq(this,a))},
$iav:1}
A.ip.prototype={
$0(){A.cm(this.a,this.b)},
$S:0}
A.it.prototype={
$0(){A.cm(this.b,this.a.a)},
$S:0}
A.is.prototype={
$0(){A.kL(this.a.a,this.b,!0)},
$S:0}
A.ir.prototype={
$0(){this.a.ez(this.b)},
$S:0}
A.iq.prototype={
$0(){this.a.bV(this.b)},
$S:0}
A.iw.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.c9(p,t.mY.a(q.d),t.z)}catch(o){s=A.au(o)
r=A.bI(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.km(q)
n=k.a
n.c=new A.aH(q,p)
q=n}q.b=!0
return}if(j instanceof A.S&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.S){m=k.b.a
l=new A.S(m.b,m.$ti)
j.e6(new A.ix(l,m),new A.iy(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.ix.prototype={
$1(a){this.a.i2(this.b)},
$S:11}
A.iy.prototype={
$2(a,b){A.bj(a)
t.l.a(b)
this.a.bV(new A.aH(a,b))},
$S:37}
A.iv.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.c8(l,o.j("2/(1)").a(p.d),m,o.j("2/"),n)}catch(k){s=A.au(k)
r=A.bI(k)
q=s
p=r
if(p==null)p=A.km(q)
o=this.a
o.c=new A.aH(q,p)
o.b=!0}},
$S:0}
A.iu.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.k9(s)&&p.a.e!=null){p.c=p.a.jR(s)
p.b=!1}}catch(o){r=A.au(o)
q=A.bI(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.km(p)
m=l.b
m.c=new A.aH(p,n)
p=m}p.b=!0}},
$S:0}
A.f5.prototype={}
A.dL.prototype={
gp(a){var s={},r=new A.S($.Q,t.hy)
s.a=0
this.ha(new A.hf(s,this),!0,new A.hg(s,r),r.gi0())
return r}}
A.hf.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.j("~(1)")}}
A.hg.prototype={
$0(){var s=this.b,r=s.$ti,q=r.j("1/").a(this.a.a),p=s.bA()
r.c.a(q)
s.a=8
s.c=q
A.cm(s,p)},
$S:0}
A.eh.prototype={
giF(){var s,r=this
if((r.b&8)===0)return A.u(r).j("b9<1>?").a(r.a)
s=A.u(r)
return s.j("b9<1>?").a(s.j("ei<1>").a(r.a).gdq())},
eG(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.b9(A.u(q).j("b9<1>"))
return A.u(q).j("b9<1>").a(s)}r=A.u(q)
s=r.j("ei<1>").a(q.a).gdq()
return r.j("b9<1>").a(s)},
gfo(){var s=this.a
if((this.b&8)!==0)s=t.gL.a(s).gdq()
return A.u(this).j("cQ<1>").a(s)},
eq(){if((this.b&4)!==0)return new A.bR("Cannot add event after closing")
return new A.bR("Cannot add event while adding a stream")},
eF(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.lf():new A.S($.Q,t.cU)
return s},
i(a,b){var s,r=this,q=A.u(r)
q.c.a(b)
s=r.b
if(s>=4)throw A.b(r.eq())
if((s&1)!==0)r.dd(b)
else if((s&3)===0)r.eG().i(0,new A.cj(b,q.j("cj<1>")))},
du(){var s=this,r=s.b
if((r&4)!==0)return s.eF()
if(r>=4)throw A.b(s.eq())
r=s.b=r|4
if((r&1)!==0)s.de()
else if((r&3)===0)s.eG().i(0,B.D)
return s.eF()},
j1(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.u(i)
h.j("~(1)?").a(a)
t.jE.a(c)
if((i.b&3)!==0)throw A.b(A.b5("Stream has already been listened to."))
s=h.c
r=$.Q
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.c6(r,t.bm.W(s).j("1(2)").a(a),o,s)
A.oX(r,b)
n=c==null?A.qw():c
m=t.O
l=new A.cQ(i,s,r.c5(r,m.a(n),o),r,q|p,h.j("cQ<1>"))
k=i.giF()
if(((i.b|=1)&8)!==0){j=h.j("ei<1>").a(i.a)
j.sdq(l)
j.kj()}else i.a=l
l.iV(k)
h=m.a(new A.iR(i))
s=l.e
l.e=s|64
h.$0()
l.e&=4294967231
l.eu((s&4)!==0)
return l},
iM(a){var s,r,q,p,o,n,m,l,k=this,j=A.u(k)
j.j("eZ<1>").a(a)
s=null
if((k.b&8)!==0)s=j.j("ei<1>").a(k.a).ky()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.S)s=q}catch(n){p=A.au(n)
o=A.bI(n)
m=new A.S($.Q,t.cU)
j=A.bj(p)
l=t.l.a(o)
m.bT(new A.aH(j,l))
s=m}else s=s.ea(r)
j=new A.iQ(k)
if(s!=null)s=s.ea(j)
else j.$0()
return s},
$im_:1,
$imj:1,
$icl:1}
A.iR.prototype={
$0(){A.l3(this.a.d)},
$S:0}
A.iQ.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.cO(null)},
$S:0}
A.f6.prototype={
dd(a){var s=this.$ti
s.c.a(a)
this.gfo().ep(new A.cj(a,s.j("cj<1>")))},
de(){this.gfo().ep(B.D)}}
A.cO.prototype={}
A.cP.prototype={
ga3(a){return(A.dE(this.a)^892482866)>>>0},
N(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.cP&&b.a===this.a}}
A.cQ.prototype={
eX(){return this.w.iM(this)},
eY(){var s=this.w,r=A.u(s)
r.j("eZ<1>").a(this)
if((s.b&8)!==0)r.j("ei<1>").a(s.a).kC()
A.l3(s.e)},
eZ(){var s=this.w,r=A.u(s)
r.j("eZ<1>").a(this)
if((s.b&8)!==0)r.j("ei<1>").a(s.a).kj()
A.l3(s.f)}}
A.dV.prototype={
iV(a){var s=this
A.u(s).j("b9<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e|=128
a.cI(s)}},
eY(){},
eZ(){},
eX(){return null},
ep(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.b9(A.u(r).j("b9<1>"))
q.i(0,a)
s=r.e
if((s&128)===0){s|=128
r.e=s
if(s<256)q.cI(r)}},
dd(a){var s,r=this,q=A.u(r).c
q.a(a)
s=r.e
r.e=s|64
r.d.kl(r.a,a,q)
r.e&=4294967231
r.eu((s&4)!==0)},
de(){var s,r=this,q=new A.hx(r),p=r.e|=8
if((p&128)!==0){s=r.r
if(s.a===1)s.a=3}if((p&64)===0)r.r=null
p=r.f=r.eX()
r.e|=16
if(p!=null&&p!==$.lf())p.ea(q)
else q.$0()},
eu(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=p&4294967167
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p&=4294967291
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=p^64
if(r)q.eY()
else q.eZ()
p=q.e&=4294967231}if((p&128)!==0&&p<256)q.r.cI(q)},
$ieZ:1,
$icl:1}
A.hx.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=r|74
s.d.kk(s.c)
s.e&=4294967231},
$S:0}
A.ej.prototype={
ha(a,b,c,d){var s=this.$ti
s.j("~(1)?").a(a)
t.jE.a(c)
return this.a.j1(s.j("~(1)?").a(a),d,c,b===!0)},
k5(a){return this.ha(a,null,null,null)}}
A.bW.prototype={
sbK(a){this.a=t.lT.a(a)},
gbK(){return this.a}}
A.cj.prototype={
hb(a){this.$ti.j("cl<1>").a(a).dd(this.b)}}
A.f9.prototype={
hb(a){a.de()},
gbK(){return null},
sbK(a){throw A.b(A.b5("No events after a done."))},
$ibW:1}
A.b9.prototype={
cI(a){var s,r=this
r.$ti.j("cl<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.qZ(new A.iM(r,a))
r.a=1},
i(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sbK(b)
s.c=b}}}
A.iM.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.j("cl<1>").a(this.b)
r=p.b
q=r.gbK()
p.b=q
if(q==null)p.c=null
r.hb(s)},
$S:0}
A.fj.prototype={}
A.hr.prototype={
kk(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.c9(o,a,t.H)
return q}catch(p){s=A.au(p)
r=A.bI(p)
o.bw(o,s,r)}},
kl(a,b,c){var s,r,q,p,o=this
c.j("~(0)").a(a)
c.a(b)
try{q=o.c8(o,a,b,t.H,c)
return q}catch(p){s=A.au(p)
r=A.bI(p)
o.bw(o,s,r)}},
jm(a,b){return new A.hs(this,this.c5(this,b.j("0()").a(a),b),b)},
h(a,b){var s
while(!1){s=null.gkB(null).h(0,b)
return s}return null},
bw(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.qh(b,c)
return}r=s.geb()
q=r.gkx()
p=$.Q
try{$.Q=q
s.jQ(r,r.gd5(),a,b,c)
$.Q=p}catch(m){o=A.au(m)
n=A.bI(m)
$.Q=p
l=b===o?c:n
q.bw(r,o,l)}},
c9(a,b,c){var s,r,q
c.j("0()").a(b)
r=$.Q
if(r===a)return b.$0()
s=r
$.Q=a
try{r=b.$0()
return r}finally{$.Q=s}q=null.geb()
return null.kz(q,q.gd5(),a,b)},
c8(a,b,c,d,e){var s,r,q
d.j("@<0>").W(e).j("1(2)").a(b)
e.a(c)
r=$.Q
if(r===a)return b.$1(c)
s=r
$.Q=a
try{r=b.$1(c)
return r}finally{$.Q=s}q=null.geb()
return null.jQ(q,q.gd5(),a,b,c)},
iT(a,b,c,d,e,f,g){var s,r,q
e.j("@<0>").W(f).W(g).j("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.Q
if(r===a)return b.$2(c,d)
s=r
$.Q=a
try{r=b.$2(c,d)
return r}finally{$.Q=s}q=null.geb()
return null.kA(q,q.gd5(),a,b,c,d)},
c5(a,b,c){c.j("0()").a(b)
return b},
c6(a,b,c,d){c.j("@<0>").W(d).j("1(2)").a(b)
return b},
da(a,b,c,d,e){c.j("@<0>").W(d).W(e).j("1(2,3)").a(b)
return b},
ic(a,b,c){return null},
bB(a,b){A.l2(a,t.O.a(b))
return}}
A.hs.prototype={
$0(){var s=this.a
return s.c9(s,this.b,this.c)},
$S(){return this.c.j("0()")}}
A.jv.prototype={
$0(){A.o_(this.a,this.b)},
$S:0}
A.b8.prototype={
gM(a){var s=this,r=new A.bE(s,s.r,A.u(s).j("bE<1>"))
r.c=s.e
return r},
gp(a){return this.a},
gS(a){return this.a===0},
b4(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.i5(b)},
i5(a){var s=this.d
if(s==null)return!1
return this.c2(s[this.bW(a)],a)>=0},
i(a,b){var s,r,q=this
A.u(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.eo(s==null?q.b=A.kQ():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.eo(r==null?q.c=A.kQ():r,b)}else return q.hJ(b)},
hJ(a){var s,r,q,p=this
A.u(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.kQ()
r=p.bW(a)
q=s[r]
if(q==null)s[r]=[p.d4(a)]
else{if(p.c2(q,a)>=0)return!1
q.push(p.d4(a))}return!0},
J(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.fe(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.fe(s.c,b)
else return s.iP(b)},
iP(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.bW(a)
r=n[s]
q=o.c2(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.fv(p)
return!0},
k(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.d2()}},
eo(a,b){A.u(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.d4(b)
return!0},
fe(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.fv(s)
delete a[b]
return!0},
d2(){this.r=this.r+1&1073741823},
d4(a){var s,r=this,q=new A.fg(A.u(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.d2()
return q},
fv(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.d2()},
bW(a){return J.aG(a)&1073741823},
c2(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1},
$ikw:1}
A.bX.prototype={
bW(a){return A.jZ(a)&1073741823},
c2(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.fg.prototype={}
A.bE.prototype={
gH(){var s=this.d
return s==null?this.$ti.c.a(s):s},
B(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.b(A.b0(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.j("1?").a(r.a)
s.c=r.b
return!0}},
$iab:1}
A.P.prototype={
gM(a){return new A.ce(a,this.gp(a),A.bn(a).j("ce<P.E>"))},
b5(a,b){return this.h(a,b)},
gS(a){return this.gp(a)===0},
gb7(a){return!this.gS(a)},
gab(a){if(this.gp(a)===0)throw A.b(A.b1())
return this.h(a,0)},
gaH(a){if(this.gp(a)===0)throw A.b(A.b1())
return this.h(a,this.gp(a)-1)},
gaL(a){if(this.gp(a)===0)throw A.b(A.b1())
if(this.gp(a)>1)throw A.b(A.kr())
return this.h(a,0)},
aV(a,b){var s,r
A.bn(a).j("n(P.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gp(a))throw A.b(A.b0(a))}return!1},
bJ(a,b,c){var s=A.bn(a)
return new A.a_(a,s.W(c).j("1(P.E)").a(b),s.j("@<P.E>").W(c).j("a_<1,2>"))},
i(a,b){var s
A.bn(a).j("P.E").a(b)
s=this.gp(a)
this.sp(a,s+1)
this.l(a,s,b)},
hP(a,b,c){var s,r=this,q=r.gp(a),p=c-b
for(s=c;s<q;++s)r.l(a,s-p,r.h(a,s))
r.sp(a,q-p)},
au(a,b,c,d){var s,r,q=A.bn(a)
q.j("P.E?").a(d)
s=d==null?q.j("P.E").a(d):d
A.bv(b,c,this.gp(a))
for(r=b;r<c;++r)this.l(a,r,s)},
bL(a,b){var s=this.h(a,b)
this.hP(a,b,b+1)
return s},
E(a){return A.ks(a,"[","]")}}
A.C.prototype={
b6(a,b){var s,r,q,p=A.u(this)
p.j("~(C.K,C.V)").a(b)
for(s=this.gaw(),s=s.gM(s),p=p.j("C.V");s.B();){r=s.gH()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
aG(a,b){A.u(this).j("am<C.K,C.V>").a(b).b6(0,new A.fO(this))},
gfZ(){return this.gaw().bJ(0,new A.fP(this),A.u(this).j("aT<C.K,C.V>"))},
b9(a,b){var s,r,q,p,o,n=this,m=A.u(n)
m.j("n(C.K,C.V)").a(b)
s=A.f([],m.j("x<C.K>"))
for(r=n.gaw(),r=r.gM(r),m=m.j("C.V");r.B();){q=r.gH()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.i(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.a4)(s),++o)n.J(0,s[o])},
gp(a){var s=this.gaw()
return s.gp(s)},
gS(a){var s=this.gaw()
return s.gS(s)},
gb7(a){var s=this.gaw()
return!s.gS(s)},
E(a){return A.lM(this)},
$iam:1}
A.fO.prototype={
$2(a,b){var s=this.a,r=A.u(s)
s.l(0,r.j("C.K").a(a),r.j("C.V").a(b))},
$S(){return A.u(this.a).j("~(C.K,C.V)")}}
A.fP.prototype={
$1(a){var s=this.a,r=A.u(s)
r.j("C.K").a(a)
s=s.h(0,a)
if(s==null)s=r.j("C.V").a(s)
return new A.aT(a,s,r.j("aT<C.K,C.V>"))},
$S(){return A.u(this.a).j("aT<C.K,C.V>(C.K)")}}
A.fQ.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.E(a)
r.a=(r.a+=s)+": "
s=A.E(b)
r.a+=s},
$S:38}
A.bw.prototype={
gS(a){return this.gp(this)===0},
aG(a,b){var s
A.u(this).j("q<1>").a(b)
for(s=b.gM(b);s.B();)this.i(0,s.gH())},
E(a){return A.ks(this,"{","}")},
$iA:1,
$iq:1,
$ibQ:1}
A.ee.prototype={}
A.fe.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.iG(b):s}},
gp(a){return this.b==null?this.c.a:this.bg().length},
gS(a){return this.gp(0)===0},
gb7(a){return this.gp(0)>0},
gaw(){if(this.b==null){var s=this.c
return new A.a9(s,A.u(s).j("a9<1>"))}return new A.ff(this)},
l(a,b,c){var s,r,q=this
A.L(b)
if(q.b==null)q.c.l(0,b,c)
else if(q.aW(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.fw().l(0,b,c)},
aG(a,b){t.P.a(b).b6(0,new A.iD(this))},
aW(a){if(this.b==null)return this.c.aW(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
J(a,b){if(this.b!=null&&!this.aW(b))return null
return this.fw().J(0,b)},
k(a){var s,r=this
if(r.b==null)r.c.k(0)
else{if(r.c!=null)B.a.k(r.bg())
r.a=r.b=null
s=t.z
r.c=A.B(s,s)}},
b6(a,b){var s,r,q,p,o=this
t.lc.a(b)
if(o.b==null)return o.c.b6(0,b)
s=o.bg()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.ji(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.b(A.b0(o))}},
bg(){var s=t.lH.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
fw(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.B(t.N,t.z)
r=n.bg()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.l(0,o,n.h(0,o))}if(p===0)B.a.i(r,"")
else B.a.k(r)
n.a=n.b=null
return n.c=s},
iG(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.ji(this.a[a])
return this.b[a]=s}}
A.iD.prototype={
$2(a,b){this.a.l(0,A.L(a),b)},
$S:40}
A.ff.prototype={
gp(a){return this.a.gp(0)},
b5(a,b){var s=this.a
if(s.b==null)s=s.gaw().b5(0,b)
else{s=s.bg()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gM(a){var s=this.a
if(s.b==null){s=s.gaw()
s=s.gM(s)}else{s=s.bg()
s=new J.c9(s,s.length,A.a6(s).j("c9<1>"))}return s}}
A.j7.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:14}
A.j6.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:14}
A.ew.prototype={}
A.ey.prototype={}
A.eJ.prototype={
fV(a,b){var s=A.qb(a,this.gjv().a)
return s},
gjv(){return B.a6}}
A.fJ.prototype={}
A.hq.prototype={
jq(a){var s,r,q,p,o=a.length,n=A.bv(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.j8(r)
if(q.ii(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.a(a,p)
q.ds()}return new Uint8Array(r.subarray(0,A.px(0,q.b,s)))}}
A.j8.prototype={
ds(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
jh(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.d(r)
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
return!0}else{n.ds()
return!1}},
ii(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.d(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.jh(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.ds()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.d(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.d(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.fp.prototype={
eA(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bv(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.pm(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.pl(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.cS(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.pn(o)
l.b=0
throw A.b(A.p(m,a,p+l.c))}return n},
cS(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.c.P(b+c,2)
r=q.cS(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.cS(a,s,c,d)}return q.jt(a,b,c,d)},
jt(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.bx(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.dF(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.dF(h)
e.a+=p
break
case 65:p=A.dF(h)
e.a+=p;--d
break
default:p=A.dF(h)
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
p=A.dF(a[l])
e.a+=p}else{p=A.bS(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.dF(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.hU.prototype={
E(a){return this.cU()}}
A.X.prototype={
gbu(){return A.om(this)}}
A.dd.prototype={
E(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.fE(s)
return"Assertion failed"}}
A.bz.prototype={}
A.b_.prototype={
gcW(){return"Invalid argument"+(!this.a?"(s)":"")},
gcV(){return""},
E(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.E(p),n=s.gcW()+q+o
if(!s.a)return n
return n+s.gcV()+": "+A.fE(s.gdY())},
gdY(){return this.b}}
A.dH.prototype={
gdY(){return A.mx(this.b)},
gcW(){return"RangeError"},
gcV(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.E(q):""
else if(q==null)s=": Not greater than or equal to "+A.E(r)
else if(q>r)s=": Not in inclusive range "+A.E(r)+".."+A.E(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.E(r)
return s}}
A.eD.prototype={
gdY(){return A.j(this.b)},
gcW(){return"RangeError"},
gcV(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.dO.prototype={
E(a){return"Unsupported operation: "+this.a}}
A.f1.prototype={
E(a){return"UnimplementedError: "+this.a}}
A.bR.prototype={
E(a){return"Bad state: "+this.a}}
A.ex.prototype={
E(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.fE(s)+"."}}
A.eP.prototype={
E(a){return"Out of Memory"},
gbu(){return null},
$iX:1}
A.dK.prototype={
E(a){return"Stack Overflow"},
gbu(){return null},
$iX:1}
A.hV.prototype={
E(a){return"Exception: "+this.a}}
A.be.prototype={
E(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.q.cL(e,0,75)+"..."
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
k=""}return g+l+B.q.cL(e,i,j)+k+"\n"+B.q.Z(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.E(f)+")"):g}}
A.q.prototype={
bJ(a,b,c){var s=A.u(this)
return A.oe(this,s.W(c).j("1(q.E)").a(b),s.j("q.E"),c)},
aV(a,b){var s
A.u(this).j("n(q.E)").a(b)
for(s=this.gM(this);s.B();)if(b.$1(s.gH()))return!0
return!1},
gp(a){var s,r=this.gM(this)
for(s=0;r.B();)++s
return s},
gS(a){return!this.gM(this).B()},
gb7(a){return!this.gS(this)},
gab(a){var s=this.gM(this)
if(!s.B())throw A.b(A.b1())
return s.gH()},
gaH(a){var s,r=this.gM(this)
if(!r.B())throw A.b(A.b1())
do s=r.gH()
while(r.B())
return s},
gaL(a){var s,r=this.gM(this)
if(!r.B())throw A.b(A.b1())
s=r.gH()
if(r.B())throw A.b(A.kr())
return s},
b5(a,b){var s,r
A.lU(b,"index")
s=this.gM(this)
for(r=b;s.B();){if(r===0)return s.gH();--r}throw A.b(A.lF(b,b-r,this,"index"))},
E(a){return A.o2(this,"(",")")}}
A.aT.prototype={
E(a){return"MapEntry("+A.E(this.a)+": "+A.E(this.b)+")"}}
A.aq.prototype={
ga3(a){return A.h.prototype.ga3.call(this,0)},
E(a){return"null"}}
A.h.prototype={$ih:1,
N(a,b){return this===b},
ga3(a){return A.dE(this)},
E(a){return"Instance of '"+A.eR(this)+"'"},
ga9(a){return A.jO(this)},
toString(){return this.E(this)}}
A.fm.prototype={
E(a){return""},
$ib4:1}
A.he.prototype={
gdD(){var s,r=this.b
if(r==null)r=$.kD.$0()
s=r-this.a
if($.lh()===1e6)return s
return s*1000}}
A.bx.prototype={
gp(a){return this.a.length},
E(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.eA.prototype={
h(a,b){var s=!0
if(typeof b!="number")s=typeof b=="string"
if(s)A.lC(b)
return this.a.get(b)},
E(a){return"Expando:"+this.b}}
A.fY.prototype={
E(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.k_.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.j("1/?").a(this.b.j("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.k(A.b5("Future already completed"))
s.cO(r.j("1/").a(a))
return null},
$S:7}
A.k0.prototype={
$1(a){if(a==null)return this.a.fU(new A.fY(a===undefined))
return this.a.fU(a)},
$S:7}
A.ez.prototype={}
A.cS.prototype={
cU(){return"_RamCodec."+this.b}}
A.iN.prototype={
gar(){return this.a===B.h?0:this.f-this.d+1},
gaq(){return this.a===B.h?0:this.r-this.e+1},
gfN(a){return this.a===B.t?0:this.b.length<<2>>>0}}
A.dG.prototype={
kb(a){var s,r,q,p=this.a.c,o=a.a.c
if(p===o)return!0
s=p.a
if(s!==o.a||p.d!==o.d||p.e!==o.e||p.f!==o.f||p.r!==o.r)return!1
if(s===B.h)return!0
s=p.b
r=s.length
q=o.b
if(r!==q.length)return!1
return A.n7(s,0,q,0,r)}}
A.co.prototype={}
A.fh.prototype={
bb(a){var s,r=this.c
if(r!=null){if(a>=0&&a<r.length){if(!(a>=0&&a<r.length))return A.a(r,a)
s=r[a]}else s=null
return s}return this.d.h(0,a)},
ee(a,b){var s,r,q,p,o=this,n=o.c
if(n!=null){if(a>=0&&a<n.length){B.a.l(n,a,b)
if(a<o.w)o.w=a
return}s=A.B(t.S,t.nS)
for(r=n.length,q=0;q<r;++q){p=n[q]
if(p!=null)s.l(0,q,p)}s.l(0,a,b)
o.c=null
o.d=s
return}o.d.l(0,a,b)},
hd(){var s,r,q,p,o=this,n=o.c
if(n!=null){for(s=o.w,r=n.length;s<r;++s){if(!(s>=0))return A.a(n,s)
q=n[s]
if(q!=null){o.w=s
return q}}o.w=r
return null}p=o.d
return p.a===0?null:new A.cd(p,A.u(p).j("cd<2>")).gab(0)}}
A.fC.prototype={
jC(){var s=this,r=s.ay
if(r<=0)return;--r
s.ay=r
if(r>0)return
for(r=s.fx,r=new A.ae(r,r.r,r.e,A.u(r).j("ae<2>"));r.B();)s.eL(r.d)},
h4(a,b){var s,r,q
if(b<=0)return!1
s=this.y.h(0,a)
if(s!=null&&s.e>=b)return!0
r=this.fx.h(0,a)
if(r!=null)if(!(r.w&&b===1&&r.y>=1))q=r.x&&r.f===b&&r.y>=b
else q=!0
else q=!1
return q},
hn(a){var s=a==null||a.length===0?null:a
if(s==this.a)return
this.dv()
this.a=s},
ia(a){var s=this.id,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.ok=0
return this.id=new Uint8Array(r)},
iN(a){var s=this,r=s.id
if(r.length<=524288){s.ok=0
return}if(a<=65536){if(++s.ok>=16){s.id=new Uint8Array(65536)
s.ok=0}}else s.ok=0},
ib(a){var s,r=this.k1,q=r.length
if(q>=a)return r
s=Math.max(16384,q)
while(s<a)s*=2
return this.k1=new Uint32Array(s)},
cT(a){var s,r=this.k3,q=r.length
if(q>=a)return r
s=Math.max(16384,q)
while(s<a)s*=2
return this.k3=new Uint32Array(s)},
ef(){var s=this
s.ok=0
if(s.id.length>65536)s.id=new Uint8Array(65536)
if(s.k1.length>16384)s.k1=new Uint32Array(0)
if(s.k3.length>16384)s.k3=new Uint32Array(0)},
kc(a,b){var s=this.y.h(0,a),r=s==null?null:s.bb(b)
if(r==null)return null
if(this.w&&r.d===0&&r.e===0)return null
return new A.dG(r)},
ju(a,b,c,d,e,f,g){var s,r,q=this,p=a.a
q.by(p)
s=p.c
if(q.cR(s,b,c,d,e,f,g)){r=q.w
q.ch=r?p.d:0
q.CW=r?p.e:0
q.cy=s.a===B.h
q.db=s.d
q.dx=s.e
q.dy=s.f
q.fr=s.r
return!0}q.aT(p)
return!1},
cR(a,b,c,d,e,f,g){var s,r,q,p,o=a.a
if(o===B.h)return!0
s=a.gar()
r=a.gaq()
if(o===B.y){o=e===0&&d===s
q=a.b
p=c+f*d
if(o)B.k.v(b,p,p+q.length,q)
else A.l9(q,0,s,b,p+e,d,0,0,s,r)
return!0}o=a.b
return A.ox(o,o.length,b,c,d,e,f,s,r,g)},
i8(a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.a
if(a0[0]){s=a.w?A.ch(null,0,0,a5,a2,0,0,0,0):B.J
a0=$.ld()
return new A.c0([$.fA(),B.h,s.a,s.b,0,0,0,0,a0])}r=a0[3]
q=a0[4]
p=a0[1]-r+1
o=a0[2]-q+1
n=p*o
if(a.b<=0){if(a.w){m=A.ch(a4,a3,a5,a5,a2,r,q,p,o)
l=m.a
k=m.b}else{l=0
k=0}j=$.ld()
i=$.fA()
h=a0[3]
g=a0[4]
return new A.c0([i,B.h,l,k,a0[1],a0[2],h,g,j])}f=a.ib(n)
e=A.oz(a4,a3,a5,a5,a2,r,q,p,o,f,n,a.w)
d=e.c
l=e.a
k=e.b
if(d>0&&d<n){c=new Uint32Array(d)
B.k.v(c,0,d,f)
j=$.fA()
i=a0[3]
h=a0[4]
return new A.c0([j,B.bj,l,k,a0[1],a0[2],i,h,c])}b=new Uint32Array(n)
A.l9(a4,a3,a5,b,0,p,r,q,p,o)
j=$.fA()
i=a0[3]
h=a0[4]
return new A.c0([j,B.y,l,k,a0[1],a0[2],i,h,b])},
e8(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=this
i.CW=i.ch=0
i.cy=!1
i.fr=i.dy=i.dx=i.db=0
s=h*e
if(d<0||d>=g||a<0||a+s>b.length)return!1
r=i.y.h(0,c)
q=r==null?null:r.bb(d)
if(q!=null){i.by(q)
p=q.c
o=p.a===B.h
n=o||p.gar()<h||p.gaq()<e
if(n)A.eW(b,a,s)
m=p.d
l=p.e
if(i.cR(p,b,a,h,m,l,n)){if(i.w){k=q.d
if(k===0&&q.e===0){if(o)j=A.ch(null,0,0,h,e,0,0,0,0)
else{p.gar()
p.gaq()
j=A.ch(b,a,h,h,e,m,l,p.gar(),p.gaq())}k=q.d=j.a
q.e=j.b}i.ch=k
i.CW=q.e}i.cy=o
i.db=m
i.dx=l
i.dy=p.f
i.fr=p.r
return!0}i.aT(q)}return!1},
hh(a,b,c,d,e,f,g){return this.e8(0,a,b,c,d,e,f,g)},
hg(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j=this,i=g*d,h=i<<2>>>0
if(c<0||c>=f||a.length<h){j.CW=j.ch=0
return!1}s=a.byteOffset
if((s&3)===0)return j.hh(J.lr(B.m.gbo(a),a.byteOffset,i),b,c,d,e,f,g)
r=j.y.h(0,b)
q=r==null?null:r.bb(c)
if(q!=null&&q.c.a!==B.t){j.by(q)
p=q.c
s=p.a
o=s===B.h
n=o||p.gar()<g||p.gaq()<d
m=!0
if(o)A.eV(a,0,h)
else if(s===B.y)A.oA(p.b,a,0,g,p.d,p.e,p.gar(),p.gaq(),n,h)
else{s=p.b
m=A.oy(s,s.length,a,0,g,p.d,p.e,p.gar(),p.gaq(),n,n,h)}if(m){if(j.w){s=q.d
if(s===0&&q.e===0){l=j.cT(i)
A.nO(a,i,l)
k=o?A.ch(null,0,0,g,d,0,0,0,0):A.ch(l,0,g,g,d,p.d,p.e,p.gar(),p.gaq())
s=q.d=k.a
q.e=k.b}j.ch=s
j.CW=q.e}j.cy=o
j.db=p.d
j.dx=p.e
j.dy=p.f
j.fr=p.r
return!0}j.aT(q)}l=j.cT(i)
m=j.hh(l,b,c,d,e,f,g)
if(m)A.nP(l,i,a)
return m},
cK(a,b,c,d,e,f,g,h,i,a0){var s,r,q,p,o,n,m,l,k,j=this
if(c<0||c>=i||g<0||g+a0*d>h.length)return new A.cZ([0,0,0,0,0])
s=a==null?A.n2(h,a0,d,g):a
r=j.i8(s,d,g,h,a0).a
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
j.iJ(m,o,b,q,p,c,r[4],r[5],l,k,i,n)}q=r[1]===B.t?0:r[8].length<<2>>>0
return new A.cZ([q,0,0,r[2],r[3]])},
hr(a,b,c,d,e,f,g,h){return this.cK(null,a,b,c,d,e,0,f,g,h)},
jw(a){var s,r=this.fx.J(0,a)
if(r!=null)try{r.c.du()}catch(s){}return!1},
cb(a,b,c,d,e,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a1*c
if(b<0||e<0||b>=a0||e>=a0)return new A.cX([!1,0,0,0])
s=g.y.h(0,a)
r=s==null?null:s.bb(b)
q=r!=null
p=0
o=0
if(q){g.by(r)
if(g.w){if(r.d===0&&r.e===0){n=r.c
if(n.a===B.h){m=A.ch(null,0,0,a1,c,0,0,0,0)
r.d=m.a
r.e=m.b}else{l=g.cT(f)
k=n.gar()<a1||n.gaq()<c
if(k)A.eW(l,0,f)
j=n.d
i=n.e
if(g.cR(n,l,0,a1,j,i,k)){n.gar()
n.gaq()
h=A.ch(l,0,a1,a1,c,j,i,n.gar(),n.gaq())
r.d=h.a
r.e=h.b}}}p=r.d
o=r.e}g.iH(a,e,r,a0)
j=r.c
g.cy=j.a===B.h
g.db=j.d
g.dx=j.e
g.dy=j.f
g.fr=j.r}if(q){g.ch=p
g.CW=o}return new A.cX([q,0,p,o])},
jE(a){var s,r,q,p,o=this
o.z.J(0,a)
s=o.y.J(0,a)
if(s==null)return
r=s.c
if(r!=null)r=new A.dR(r,t.o_)
else{r=s.d
r.toString
r=new A.cd(r,A.u(r).j("cd<2>"))}r=r.gM(r)
while(r.B()){q=r.gH()
o.d1(q)
q=q.c
if(--q.w===0){p=o.at
o.at=p-(q.a===B.t?0:q.b.length<<2>>>0)}}},
dv(){var s,r,q,p
for(r=this.fx,q=new A.ae(r,r.r,r.e,A.u(r).j("ae<2>"));q.B();){s=q.d
this.eL(s)
try{s.c.du()}catch(p){}}r.k(0)},
fR(){var s=this
s.y.k(0)
s.z.k(0)
s.as=s.Q=null
s.at=0
s.ef()},
d0(a){var s=a.r=this.as
a.w=null
if(s!=null)s.w=a
else this.Q=a
this.as=a},
d1(a){var s=a.r,r=a.w
if(s!=null)s.w=r
else this.Q=r
if(r!=null)r.r=s
else this.as=s
a.w=a.r=null},
by(a){var s=this;++s.ax
if(s.as===a)return
s.d1(a)
s.d0(a)},
iH(a,b,c,d){var s,r,q,p,o=this,n=c.c,m=o.b
if(m<=0||n.gfN(0)>m)return
m=o.y
s=m.h(0,a)
if(s==null){s=A.kR(a,d)
m.l(0,a,s)}else if(d>0)s.b=d
r=s.bb(b)
if(r!=null){if(r.c===n){o.by(r)
return}o.aT(r)
s=m.h(0,a)
if(s==null){s=A.kR(a,d)
m.l(0,a,s)}}++n.w
m=c.d
q=c.e;++o.ax
p=new A.co(a,b,n,m,q)
s.ee(b,p);++s.e
o.d0(p)
o.dn(s)},
iJ(a,b,c,d,e,f,g,h,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k=this,j=b===B.t?0:a3.length<<2>>>0,i=k.b
if(i<=0||j>i)return
i=k.y
s=i.h(0,c)
if(s!=null){if(a2>0)s.b=a2
r=s.bb(f)
if(r!=null){k.aT(r)
s=i.h(0,c)}}q=s==null
p=q?null:s.e
if(p==null)p=0
o=q?null:s.f
if(o==null)o=0
n=q?null:s.b
if(n==null)n=a2
q=k.z
if(k.fB(n,p+1,o+j)){q.i(0,c)
k.ie(j)
if(k.at+j>k.b)return}else{q.J(0,c)
k.eU(j,c)}s=i.h(0,c)
if(s==null){s=A.kR(c,a2)
i.l(0,c,s)}if(a2>0)s.b=a2
m=new A.iN(b,a3,a,a0,a1,g,h)
m.w=1;++k.ax
l=new A.co(c,f,m,d,e)
s.ee(f,l);++s.e
s.f+=j
k.at+=j
k.d0(l)
k.dn(s)},
fB(a,b,c){var s,r
if(a>0&&b>=1&&b<a){s=B.c.a8(c*a,b)
r=this.b
return s>(b===1?B.c.P(r*5,4):r)}return!1},
dn(a){var s=this.z,r=a.a
if(this.fB(a.b,a.e,a.f))s.i(0,r)
else s.J(0,r)},
ie(a){var s,r,q,p,o,n=this,m=n.z,l=A.u(m),k=l.j("bE<1>"),j=n.y
l=l.c
for(;;){if(!(n.at+a>n.b&&m.a!==0))break
A:{r=new A.bE(m,m.r,k)
r.c=m.e
for(;;){if(!r.B()){s=null
break}q=r.d
p=j.h(0,q==null?l.a(q):q)
if(p!=null&&p.e>0){s=p
break}}if(s==null){m.k(0)
break}o=s.hd()
if(o==null){m.J(0,s.a)
break A}n.aT(o)}}},
eU(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=h.z,r=A.u(s),q=r.j("bE<1>"),p=h.y,r=r.c;h.at+a>h.b;){o=!1
if(s.a!==0){for(n=new A.bE(s,s.r,q),n.c=s.e,m=null;n.B();){l=n.d
if(l==null)l=r.a(l)
k=p.h(0,l)
if(k==null||k.e===0)continue
if(l!==b){m=k
break}if(m==null)m=k}if(m!=null){j=m.hd()
o=j!=null
if(o)h.aT(j)
else s.J(0,m.a)}}if(o)continue
i=h.Q
if(i==null)break
h.aT(i)}},
ix(a){return this.eU(a,null)},
aT(a){var s,r,q,p,o,n,m,l=this
l.d1(a)
s=l.y
r=a.a
q=s.h(0,r)
p=q!=null
if(p){o=a.b
n=q.c
if(n!=null){if(o>=0&&o<n.length)B.a.l(n,o,null)}else q.d.J(0,o);--q.e}o=a.c
if(--o.w===0){m=o.gfN(0)
l.at-=m
if(p){o=q.f
q.f=o>m?o-m:0}}if(p)if(q.e<=0){s.J(0,r)
l.z.J(0,r)}else l.dn(q)},
eL(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a.ax
if(c<0&&!a.ch){a.CW=!1
return}try{if(c>=0){s=c
r=a.ay
c=r
g=s
if(typeof c!=="number")return c.bc()
if(typeof g!=="number")return A.r(g)
q=c-g+1
if(J.l(q,1)){p=A.ko(d.go,0,null)
J.lu(p,0,a.Q.h(0,s),B.z)}else{c=q
if(typeof c!=="number")return c.Z()
o=c*16
n=d.ia(o)
m=A.ko(n,0,o)
l=0
c=a.Q
for(;;){g=l
f=q
if(typeof g!=="number")return g.a6()
if(typeof f!=="number")return A.r(f)
if(!(g<f))break
g=s
f=l
if(typeof g!=="number")return g.T()
if(typeof f!=="number")return A.r(f)
k=g+f
f=l
if(typeof f!=="number")return f.Z()
j=f*16
J.lu(m,j,c.h(0,k),B.z)
g=l
if(typeof g!=="number")return g.T()
l=g+1}c=s
if(typeof c!=="number")return c.Z()
a.c.ku(36+c*16,n,0,o)
d.iN(o)}}if(a.ch){c=a.w?2:0
i=c|(a.x?1:0)
c=d.fy
h=A.ko(c,0,null)
g=h
f=A.j(i)
g.$flags&2&&A.d(g,11)
J.lo(g,0,f,!0)
f=h
g=a.y
f.$flags&2&&A.d(f,11)
J.lo(f,4,g,!0)
a.c.ku(20,c,0,8)}}catch(e){++d.p1}finally{a.ay=a.ax=-1
a.CW=a.ch=!1}},
ska(a){this.d=A.j(a)},
sjp(a){this.w=A.aY(a)}}
A.fN.prototype={}
A.ha.prototype={
$0(){var s,r=this.a.a+1,q=this.b,p=this.c,o=p.length
for(;;){if(r<q){if(!(r>=0&&r<o))return A.a(p,r)
s=p[r]===0}else s=!1
if(!s)break;++r}return r},
$S:1}
A.hb.prototype={
$0(){var s,r=this,q=r.a.a+3,p=r.b,o=r.c,n=o.length,m=r.d
for(;;){if(q<p){if(!(q>=0&&q<n))return A.a(o,q)
s=o[q]===m}else s=!1
if(!s)break;++q}return q},
$S:1}
A.aK.prototype={
gS(a){var s=this
return s.a>=s.c||s.b>=s.d},
jU(a){var s=this
return new A.aK(s.a-a,s.b-a,s.c+a,s.d+a)},
cE(a){var s=this
return new A.aK(Math.max(s.a,a.a),Math.max(s.b,a.b),Math.min(s.c,a.c),Math.min(s.d,a.d))}}
A.bt.prototype={
bQ(a){var s=$.m!=null
if(s)this.b=A.aX(a*4)
else this.c=new Int32Array(a)},
gt(){var s=this.b
if(s!=null)s=A.dw(t.a.a(A.G($.m.memory).buffer),s,this.a)
else{s=this.c
s.toString}return s},
aJ(a,b){var s,r,q,p,o=this,n=o.b
if(n!=null){s=A.aX(a*4)
r=A.dw(t.a.a(A.G($.m.memory).buffer),s,a)
if(b>0)B.f.v(r,0,b,o.gt())
n=$.m
n.toString
q=o.b
q.toString
n.free(q)
o.b=s
o.a=a}else{p=new Int32Array(a)
if(b>0){n=o.c
n.toString
B.f.v(p,0,b,n)}o.c=p
o.a=a}},
al(){var s=this.b
if(s!=null){$.m.free(s)
this.b=null}}}
A.bf.prototype={
gt(){var s=this.c
if(s!=null)s=A.kB(t.a.a(A.G($.m.memory).buffer),s,this.b)
else{s=this.d
s.toString}return s},
hp(a,b,c){var s,r,q,p,o=b+c
A.bv(b,o,this.b)
s=this.c
if(s!=null)return new A.bf(!1,c,s+b*4,null)
r=this.d
q=r.BYTES_PER_ELEMENT
p=(A.bv(b,o,B.c.a8(r.byteLength,q))-b)*q
if(B.c.a7(p,4)!==0)A.k(A.aQ("The number of bytes to view must be a multiple of 4",null))
return new A.bf(!1,c,null,J.lr(B.k.gbo(r),r.byteOffset+b*q,B.c.P(p,4)))},
aJ(a,b){var s,r,q,p,o,n=this
if(!n.a)throw A.b(A.b5("Cannot resize a borrowed pixel buffer"))
s=n.c
if(s!=null){r=A.aX(a*4)
q=A.kB(t.a.a(A.G($.m.memory).buffer),r,a)
if(b>0)B.k.v(q,0,b,n.gt())
s=$.m
s.toString
p=n.c
p.toString
s.free(p)
n.c=r
n.b=a}else{o=new Uint32Array(a)
if(b>0){s=n.d
s.toString
B.k.v(o,0,b,s)}n.d=o
n.b=a}},
al(){var s,r,q=this
if(q.a&&q.c!=null){s=$.m
s.toString
r=q.c
r.toString
s.free(r)
q.c=null}}}
A.fR.prototype={
fz(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this;++k.f
$.d8=$.d8+(e*8+f*8)
m=k.c
if(e>m){if(m>0){$.m.free(k.r)
$.m.free(k.w)
k.c=k.w=k.r=0}s=e*2
m=s
if(typeof m!=="number")return m.Z()
r=A.aX(m*4)
q=null
try{m=s
if(typeof m!=="number")return m.Z()
q=A.aX(m*4)}catch(l){$.m.free(r)
throw l}k.r=r
k.w=q
k.c=s}m=k.d
if(f>m){if(m>0){$.m.free(k.x)
$.m.free(k.y)
k.d=k.y=k.x=0}p=f*2
m=p
if(typeof m!=="number")return m.Z()
o=A.aX(m*4)
n=null
try{m=p
if(typeof m!=="number")return m.Z()
n=A.aX(m*4)}catch(l){$.m.free(o)
throw l}k.x=o
k.y=n
k.d=p}m=t.a
B.e.v(A.kz(m.a(A.G($.m.memory).buffer),k.r,k.c),0,e,a)
B.e.v(A.kz(m.a(A.G($.m.memory).buffer),k.w,k.c),0,e,b)
B.f.v(A.dw(m.a(A.G($.m.memory).buffer),k.x,k.d),0,f,c)
B.f.v(A.dw(m.a(A.G($.m.memory).buffer),k.y,k.d),0,f,d)},
ke(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.fz(a,b,c,d,e,f)
r=new A.fU(p,f,h,i,j,k,g,l)
q=r.$0()
while(q===-1){l.aJ(l.a*2,0)
q=r.$0()}return q},
kf(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2){var s,r,q,p=this,o=!0
if(e>=2)if(f>0)if(e<=a.length)if(e<=b.length)if(f<=c.length)if(f<=d.length)if(h>=0)if(i>=0)if(h<j)if(i<k)if(j<=65535)if(k<=65535)o=l!=null&&l.b==null||m.c==null||a1<=0||a2===0
if(o)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.fz(a,b,c,d,e,f)
r=new A.fT(p,f,h,i,j,k,g,l,m,n,a0,a1,a2)
q=r.$0()
for(;;){if(!(l!=null&&q===-1))break
l.aJ(l.a*2,0)
q=r.$0()}return q},
jk(a,b,c,d,e,f,g,h,i,j,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k=this
if(b<=0||b>128||b>(a.length/6|0)||a1<0||a2<0||a1>=a3||a2>=a4||a3>65535||a4>65535||a5.c==null||a8<=0||a9===0)return-2
s=(a3-a1)*(a4-a2)
if(s>262144)return-2
if(s>k.e)k.e=s
r=b*6
q=k.Q
if(r>q){q=k.z
if(q!==0)$.m.free(q)
p=r<96?96:r*2
k.z=A.aX(p*4)
k.Q=p
q=p}B.e.v(A.kz(t.a.a(A.G($.m.memory).buffer),k.z,q),0,r,a)
$.d8=$.d8+r*4
$.a7=$.a7+1
q=$.m
q.toString
o=k.z
n=c?1:0
m=a0?1:0
l=a5.c
l.toString
return A.c5(q,"fl_bezier_fill_solid",[k.a,o,b,n,d,e,f,g,h,i,j,m,a1,a2,a3,a4,l,a5.b,a6,a7,a8,a9],t.S)},
ki(){if($.fS!==this){this.al()
return}var s=$.ds-1
$.ds=s
if(s>0)return
$.ds=0
$.fS=null
this.al()},
al(){var s=this,r=s.a
if(r!==0)$.m.fl_dense_free(r)
$.m.free(s.b)
if(s.c>0){$.m.free(s.r)
$.m.free(s.w)
s.w=s.r=s.c=0}if(s.d>0){$.m.free(s.x)
$.m.free(s.y)
s.y=s.x=s.d=0}r=s.z
if(r>0){$.m.free(r)
s.Q=s.z=0}}}
A.fU.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this
$.a7=$.a7+1
s=$.m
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
return A.c5(s,"fl_dense_raster",[r.a,q,p,o,n,j.b,j.c,j.d,j.e,j.f,m,k,B.c.P(l.a,2),r.b],t.S)},
$S:1}
A.fT.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h=this
$.a7=$.a7+1
s=$.m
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
l=k?0:B.c.P(l.a,2)
k=h.x
i=k.c
i.toString
return A.c5(s,"fl_dense_raster_solid",[r.a,q,p,o,n,h.b,h.c,h.d,h.e,h.f,m,j,l,r.b,i,k.b,h.y,h.z,h.Q,h.as],t.S)},
$S:1}
A.jl.prototype={
$8(a,b,c,d,e,f,g,h){this.a.a2(g,h,a,b,c,d,e,f,this.b)},
$S:44}
A.iZ.prototype={
jF(a,b,c,d,e,f,g){var s,r=!0
if(g.gS(0)){s=a.f
if(s!==0)if(s<=1024){r=a.r
r=r===0||r>128}}if(r)return!1
r=this.f
if(r==null)r=this.f=new A.bp(new Float64Array(256))
r.aX(a.f*4)
g.dF(a.r*2)
for(;;)return!1}}
A.h0.prototype={
i9(a){var s,r,q=this,p=q.a,o=p.length
if(o>=a)return
for(s=o;s<a;)s*=2
r=new Float64Array(s)
B.i.v(r,0,o,p)
q.a=r
p=new Float64Array(s)
r=q.b
B.i.v(p,0,r.length,r)
q.b=p
p=new Float64Array(s)
r=q.c
B.i.v(p,0,r.length,r)
q.c=p
p=new Float64Array(s)
r=q.d
B.i.v(p,0,r.length,r)
q.d=p
p=new Float64Array(s)
r=q.e
B.i.v(p,0,r.length,r)
q.e=p
p=new Float64Array(s)
r=q.f
B.i.v(p,0,r.length,r)
q.f=p
p=new Float64Array(s)
r=q.r
B.i.v(p,0,r.length,r)
q.r=p
p=new Float64Array(s)
r=q.w
B.i.v(p,0,r.length,r)
q.w=p
p=new Int8Array(s)
r=q.x
B.ae.v(p,0,r.length,r)
q.x=p
p=new Uint8Array(s)
r=q.y
B.m.v(p,0,r.length,r)
q.y=p},
Y(a){var s,r,q,p,o=this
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
B.a.k(o.as)}else for(r=o.as,q=r.length,p=0;p<r.length;r.length===q||(0,A.a4)(r),++p)B.a.k(r[p])
if(!s||o.k4.length>2048)B.a.k(o.k4)
else for(s=o.k4,r=s.length,p=0;p<s.length;s.length===r||(0,A.a4)(s),++p)B.a.k(s[p])}}
A.jx.prototype={
$2(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
for(s=this.a,r=this.b,q=r.z,p=r.as,o=t.t,n=0;n<b3.r;++n){m=b3.c
if(!(n<m.length))return A.a(m,n)
l=m[n]
m=b3.d
if(!(n<m.length))return A.a(m,n)
k=m[n]-l
if(k<3)continue
j=s.b
i=s.a
for(h=0,g=0;g<k;){f=l+g;++g
e=l+B.c.a7(g,k)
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
r.i9(m+1)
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
if(p.length<=m)B.a.i(p,A.f([],o))
else B.a.k(p[m])
B.a.i(q,s.b);++s.b}m=s.b
if(m>j){d=r.w;--m
d.$flags&2&&A.d(d)
if(!(m<d.length))return A.a(d,m)
d[m]=i
s.a=s.a+(h+1)}}return!0},
$S:76}
A.jy.prototype={
$2(a,b){var s,r,q,p,o,n
A.j(a)
A.j(b)
s=this.a
r=s.a
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
if(!(b>=0&&b<q))return A.a(r,b)
o=B.d.ah(p,r[b])
if(o!==0)return o
s=s.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
n=B.d.ah(q,s[b])
return n!==0?n:B.c.ah(a,b)},
$S:2}
A.jE.prototype={
$3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.d.X(a*399999.99999999994),b=B.d.X(a0*399999.99999999994)
for(s=d.b,r=d.c,q=d.a,p=-1;p<=1;++p){o=c+p
for(n=-1;n<=1;++n){m=q.h(0,A.kX(o,b+n))
if(m==null)continue
for(l=m.length,k=s.length,j=r.length,i=0;i<l;++i){h=m[i]
if(!(h>=0&&h<k))return A.a(s,h)
g=s[h]-a
if(!(h<j))return A.a(r,h)
f=r[h]-a0
if(g*g+f*f<=6250000000000001e-27){s=d.d
if(!(h<s.length))return A.a(s,h)
if(a1<s[h])B.a.l(s,h,a1)
return h}}}}h=s.length
B.a.i(s,a)
B.a.i(r,a0)
B.a.i(d.d,a1)
e=A.kX(c,b)
s=q.h(0,e)
if(s==null){s=A.f([],t.X)
q.l(0,e,s)}B.a.i(s,h)
return h},
$S:88}
A.jz.prototype={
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
return B.d.ah(p,s[r])},
$S:2}
A.jA.prototype={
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
return B.d.ah(p+l,r+s[n])},
$S:2}
A.jB.prototype={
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
return B.d.ah(k,Math.min(r,s[n]))},
$S:2}
A.jC.prototype={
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
return B.d.ah(p+l,r+s[n])},
$S:2}
A.jw.prototype={
$2(a,b){var s=this,r=s.a,q=r.length
B.a.i(r,a)
B.a.i(s.b,b)
B.a.i(s.c,!1)
r=s.d
if(!(a>=0&&a<r.length))return A.a(r,a)
B.a.i(r[a],q)},
$S:4}
A.jD.prototype={
$2(a,b){var s,r,q,p,o
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.d.ah(q,s[b])
if(p!==0)return p
s=this.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
o=B.d.ah(q,s[b])
if(o!==0)return o
s=this.c
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
return B.d.ah(q,s[b])},
$S:2}
A.cg.prototype={}
A.h3.prototype={
i4(a){return},
eB(a){if(this.rx!=null)B.a.i(this.R8,a)
else a.a.al()},
eC(){var s,r,q,p=this.R8
if(p.length===0)return
for(s=0;s<p.length;++s){r=p[s].a
q=r.b
if(q!=null){$.m.free(q)
r.b=null}}B.a.k(p)},
gbj(){var s=this
if(!s.ch&&s.b){s.ch=!0
s.ax=A.og()}return s.ax},
bx(){var s=this
s.go=s.fy=null
s.k2=s.k1=s.id=0},
aE(){if(!this.cx)return
return},
ij(){if(!this.cx)return
this.cx=!1
this.dx=null
return},
j7(a,b,c,d,e,f,g,h,i,j,k,l,m){return!1},
j3(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){return!1},
j4(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return!1},
j6(a,b,c,d,e,f,g){return!1},
j8(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){return!1},
j5(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){return!1},
bk(a,b,c,d,e,f,g){var s,r,q,p,o=this,n=o.gbj()
if(n!=null){s=a.f
if(s>4096||a.r>256)o.k3=!0
r=n.f
q=n.ke(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a)
o.z=o.z+(n.f-r)
if(q>=0){p=A.dw(t.a.a(A.G($.m.memory).buffer),n.b,4)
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
return}}s=o.ry;(s==null?o.ry=A.lD(256):s).kg(a,b,c,d,e,f,g)},
iK(a,b,c,d,e,f,g,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.gbj()
if(h==null||a4===0)return!1
s=a.f
if(s>4096||a.r>256)i.k3=!0
r=h.f
q=a.a
p=a.b
o=a.c
n=a.d
m=a.r
l=c==null
k=h.kf(q,p,o,n,s,m,b,d,e,f,g,l?null:c.a,a0,a1,a2,a3,a4)
i.z=i.z+(h.f-r)
if(k<0)return!1
if(!l){j=A.dw(t.a.a(A.G($.m.memory).buffer),h.b,4)
c.b=k
s=j.length
if(0>=s)return A.a(j,0)
c.c=j[0]
if(1>=s)return A.a(j,1)
c.d=j[1]
if(2>=s)return A.a(j,2)
c.e=j[2]
if(3>=s)return A.a(j,3)
c.f=j[3]}++i.as
return!0},
iL(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){if(this.gbj()==null||a.r===0||q===0)return!1
return!1},
hN(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1){var s=this.gbj()
if(s==null||a1===0)return!1
if(s.jk(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1)<0)return!1;++this.Q;++this.as
return!0},
j0(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,a0,a1,a2,a3,a4,a5){var s,r,q=this,p=!0
if(q.gbj()!=null)if(q.dM)if(a5!==0){s=a.f
if(s!==0)if(s<=1024){p=a.r
p=p===0||p>128}}if(p)return!1
p=q.gdi()
s=p.f
if(s==null)p=p.f=new A.bp(new Float64Array(256))
else p=s
p.aX(a.f*4)
r=q.cf
r.k(0)
r.dF(a.r*2)
for(;;)return!1},
fg(a,b,c,d,e,f,g,h,i,j,k){var s=this,r=s.k4,q=r.J(0,a)
if(q==null)return null
if(q.b===b&&q.c===c&&q.d===d&&q.e===e&&q.f===f&&q.r===g&&q.w===h&&q.x===i&&q.y===j&&q.z===k){r.l(0,a,q)
return q.Q}s.RG=s.RG-q.as
s.eB(q.Q)
return null},
dc(a,b,c,d,e,f,g,h,i,j,a0,a1){var s,r,q,p,o,n,m,l=this,k=96+a1.b*8
if(k>131072)return
s=l.k4
r=s.$ti.j("a9<1>")
q=l.R8
for(;;){if(!(l.RG+k>1048576||s.a>=256))break
p=new A.a9(s,r).gM(0)
if(!p.B())A.k(A.b1())
o=s.J(0,p.gH())
l.RG=l.RG-o.as
n=o.Q
if(l.rx!=null)B.a.i(q,n)
else{n=n.a
m=n.b
if(m!=null){$.m.free(m)
n.b=null}}}r=l.rx
r.toString
s.l(0,a,new A.ci(r,b,c,d,e,f,g,h,i,j,a0,a1.jr(),k))
l.RG+=k},
dh(a,b){var s,r,q,p=this.cq,o=p.h(0,a)
if(o!=null)return o.b
if(p.a>=512)p.J(0,new A.a9(p,p.$ti.j("a9<1>")).gab(0))
s=this.dG
s.k(0)
A.jk(a,b,0.01,s)
r=s.fS()
q=this.rx
q.toString
p.l(0,a,new A.ao(q,r,t.G))
return r},
j_(a,b,c,d){var s,r,q,p,o=this.cq,n=o.h(0,a)
if(n!=null)return n.b
s=A.cK(32,512)
A.mu(a,b,0.01,s,this,c,d)
r=s.fS()
for(q=o.$ti.j("a9<1>");o.a>=512;){p=new A.a9(o,q).gM(0)
if(!p.B())A.k(A.b1())
o.J(0,p.gH())}q=this.rx
q.toString
o.l(0,a,new A.ao(q,r,t.G))
return r},
io(a){var s=this.cr,r=s.J(0,a)
if(r==null)return null
s.l(0,a,r)
return r.b},
gbl(){var s=this.to
if(s==null){s=new A.bt(2048)
s.bQ(2048)
s=this.to=new A.aA(s)}return s},
gcP(){var s=this.x1
if(s==null){s=new A.bt(2048)
s.bQ(2048)
s=this.x1=new A.aA(s)}return s},
gc4(){var s=this.x2
if(s==null){s=new A.bt(2048)
s.bQ(2048)
s=this.x2=new A.aA(s)}return s},
gdi(){var s,r,q=this.cn
if(q==null){q=new Float64Array(256)
s=new Float64Array(256)
r=new Float64Array(256)
q=this.cn=new A.iZ(this.dM,new A.bp(q),new A.bp(s),new A.bp(r),new A.bp(new Float64Array(256)))}return q},
il(a,b,c,d){var s=this,r=s.bq,q=!1
if(a<r.length)if(r[a]===b){r=s.dK
if(!(a<r.length))return A.a(r,a)
if(r[a]===c){r=s.dL
if(!(a<r.length))return A.a(r,a)
r=r[a]===d}else r=q}else r=q
else r=q
if(r){r=s.cl
if(!(a<r.length))return A.a(r,a)
return r[a]}return null},
iI(a,b,c,d){var s,r,q
for(s=this.bq,r=this.dK,q=this.dL;s.length<=a;){B.a.i(s,null)
B.a.i(r,0/0)
B.a.i(q,0/0)}B.a.l(s,a,b)
B.a.l(r,a,c)
B.a.l(q,a,d)},
hG(a,b){var s,r,q,p
for(s=this.cl;s.length<=a;){r=Math.max(16,b)
B.a.i(s,new Float64Array(r))}q=s[a]
p=q.length
if(p<b){while(p<b)p*=2
q=new Float64Array(p)
B.a.l(s,a,q)}return q},
hI(a){var s,r,q,p,o
for(s=this.dH;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
hH(a){var s,r,q,p,o
for(s=this.dI;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
aM(a){var s,r,q
for(s=this.co;s.length<=a;){r=new A.bt(2048)
q=$.m!=null
if(q)r.b=A.aX(8192)
else r.c=new Int32Array(2048)
B.a.i(s,new A.aA(r))}s=s[a]
s.k(0)
return s},
hE(a){var s,r,q,p,o
for(s=this.cg;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
hD(a){var s,r,q,p,o
for(s=this.ci;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
hF(a){var s,r,q,p,o
for(s=this.cj;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
hC(a){var s,r,q,p,o
for(s=this.dJ;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
eP(a){var s
for(s=this.h_;s.length<=a;)B.a.i(s,new Float64Array(6))
return s[a]},
hA(a){var s,r,q,p,o
for(s=this.dN;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
hz(a){var s,r,q,p,o
for(s=this.dO;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.i(s,new A.ag(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.k(0)
return s},
hB(a){var s,r,q
for(s=this.dP;s.length<=a;){r=new A.bt(2048)
q=$.m!=null
if(q)r.b=A.aX(8192)
else r.c=new Int32Array(2048)
B.a.i(s,new A.aA(r))}return s[a]},
hy(a){var s,r,q
for(s=this.dQ;s.length<=a;){r=new A.bt(2048)
q=$.m!=null
if(q)r.b=A.aX(8192)
else r.c=new Int32Array(2048)
B.a.i(s,new A.aA(r))}return s[a]},
im(a,b){var s,r,q,p
if(this.bE===0)return null
s=this.cs.h(0,A.lV(a,b))
if(s==null)return null
for(r=J.I(s),q=0;q<r.gp(s);++q){p=r.h(s,q)
if(p.k8(a,b))return p.d}return null},
fc(){var s,r,q,p,o,n,m,l
for(s=this.cs,r=new A.ae(s,s.r,s.e,A.u(s).j("ae<2>"));r.B();){q=r.d
for(p=J.I(q),o=0;o<p.gp(q);++o){n=p.h(q,o).d
if(n.a&&n.c!=null){m=$.m
m.toString
l=n.c
l.toString
m.free(l)
n.c=null}}}s.k(0)
this.bE=0},
iO(){var s,r,q,p,o
for(s=this.dS,r=new A.ae(s,s.r,s.e,s.$ti.j("ae<2>"));r.B();){q=r.d.b
if(q.a&&q.c!=null){p=$.m
p.toString
o=q.c
o.toString
p.free(o)
q.c=null}}s.k(0)
this.fc()},
d7(a){var s,r,q,p,o=this.cz++
for(s=this.jL;r=s.length,r<=o;){r=new Float64Array(0)
B.a.i(s,new A.e_(r,new Int32Array(0)))}if(!(o>=0))return A.a(s,o)
q=s[o]
q.c=++this.jM
if(q.b.length<a){p=Math.max(16,a)
q.a=new Float64Array(p*6)
q.b=new Int32Array(p)}return q},
e4(a){var s,r=this,q={},p=a.a
if(r.fy===p)r.bx()
s=r.bq
B.a.au(s,0,s.length,null)
r.k4.b9(0,new A.h4(r,p))
r.ok.b9(0,new A.h5(r,p))
if(r.p1<r.p3&&r.p2<4096)r.p4=!1
r.cq.b9(0,new A.h6(p))
r.cr.b9(0,new A.h7(p))
q.a=!1
r.dS.b9(0,new A.h8(q,p))
if(q.a)r.bx()
r.cs.b9(0,new A.h9(r,p))},
hc(){var s,r,q,p,o,n,m,l=this
l.bx()
s=l.bq
B.a.au(s,0,s.length,null)
l.eC()
for(s=l.k4,r=new A.ae(s,s.r,s.e,s.$ti.j("ae<2>"));r.B();){q=r.d.Q.a
p=q.b
if(p!=null){$.m.free(p)
q.b=null}}s.k(0)
l.RG=0
for(s=l.ok,r=new A.ae(s,s.r,s.e,A.u(s).j("ae<2>"));r.B();){q=r.d
for(p=J.I(q),o=0;o<p.gp(q);++o){n=p.h(q,o).at.a
m=n.b
if(m!=null){$.m.free(m)
n.b=null}}}s.k(0)
l.p2=l.p1=0
l.p4=!1
l.cq.k(0)
l.cr.k(0)
l.iO()},
al(){var s,r,q,p,o,n,m=this
m.hc()
m.h1=null
s=m.ax
if(s!=null)s.ki()
m.ax=null
m.ay=null
m.CW=!1
s=m.to
if(s!=null)s.a.al()
s=m.x1
if(s!=null)s.a.al()
s=m.x2
if(s!=null)s.a.al()
m.to=m.x1=m.x2=null
for(s=m.dP,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.m.free(o)
p.b=null}}for(r=m.dQ,p=r.length,q=0;q<r.length;r.length===p||(0,A.a4)(r),++q){o=r[q].a
n=o.b
if(n!=null){$.m.free(n)
o.b=null}}B.a.k(s)
B.a.k(r)
B.a.k(m.dN)
B.a.k(m.dO)
for(s=m.co,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.m.free(o)
p.b=null}}B.a.k(s)
m.fd()
m.ry=null},
hf(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.bD=0
if(a){i.bx()
i.cp=0
i.k3=!1}s=i.ax
if(s!=null)r=a||s.e>65536||s.c>8192||s.d>512
else r=!1
if(r){if(s.e>65536){$.m.fl_dense_trim(s.a,65536)
s.e=0}if(s.c>8192){$.m.free(s.r)
$.m.free(s.w)
s.w=s.r=s.c=0}if(s.d>512){$.m.free(s.x)
$.m.free(s.y)
s.y=s.x=s.d=0}if(s.Q>2048){$.m.free(s.z)
s.Q=s.z=0}}if(a){i.h1=null
i.fd()
B.a.k(i.dH)
B.a.k(i.dI)
B.a.k(i.cg)
B.a.k(i.ci)
B.a.k(i.cj)
r=i.ck
if(r!=null)r.Y(!0)
B.a.k(i.dJ)
B.a.k(i.cl)
B.a.k(i.bq)
B.a.k(i.dK)
B.a.k(i.dL)
B.a.k(i.h_)
B.a.k(i.h0)
B.a.k(i.h2)
i.cn=null}else{for(r=i.dR,q=t.a,p=0;o=r.length,p<o;++p){n=r[p]
if(n!=null)if(p<5){o=n.c
if(o!=null){m=q.a(A.G($.m.memory).buffer)
l=n.b
o=new Uint32Array(m,o,l)}else{o=n.d
o.toString}o=o.length>262144}else o=!0
else o=!1
if(o){if(n.a&&n.c!=null){o=$.m
o.toString
m=n.c
m.toString
o.free(m)
n.c=null}B.a.l(r,p,null)}}if(o>5)B.a.sp(r,5)
r=i.dH
q=r.length
B.a.b8(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].az()
r=i.dI
q=r.length
B.a.b8(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].az()
r=i.cg
q=r.length
B.a.b8(r,Math.min(2,q),q)
q=i.ci
r=q.length
B.a.b8(q,Math.min(2,r),r)
r=i.cj
q=r.length
B.a.b8(r,Math.min(2,q),q)
q=i.ck
if(q!=null)q.Y(!1)
r=i.dJ
q=r.length
B.a.b8(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].az()
r=i.cl
q=r.length
B.a.b8(r,Math.min(2,q),q)
q=i.bq
B.a.au(q,0,q.length,null)
for(p=0;p<r.length;++p)if(r[p].length>4096)B.a.l(r,p,new Float64Array(64))
r=i.cn
if(r!=null){r.b.az()
r.c.az()
r.d.az()
r.e.az()
r=r.f
if(r!=null)r.az()}}i.xr.Y(a)
i.y1.Y(a)
i.y2.Y(a)
i.cf.Y(a)
i.dG.Y(a)
for(r=i.cg,p=0;p<r.length;++p)r[p].Y(a)
for(r=i.ci,p=0;p<r.length;++p)r[p].Y(a)
for(r=i.cj,p=0;p<r.length;++p)r[p].Y(a)
if(a){for(r=i.co,q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k){o=r[k].a
m=o.b
if(m!=null){$.m.free(m)
o.b=null}}B.a.k(r)}else for(r=i.co,q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].az()
r=i.to
if(r!=null)r.Y(a)
r=i.x1
if(r!=null)r.Y(a)
r=i.x2
if(r!=null)r.Y(a)
for(r=i.dN,p=0;p<r.length;++p)r[p].Y(a)
for(r=i.dO,p=0;p<r.length;++p)r[p].Y(a)
for(r=i.dP,p=0;p<r.length;++p)r[p].Y(a)
for(r=i.dQ,p=0;p<r.length;++p)r[p].Y(a)
if(a)i.ry=null
else{r=i.ry
if(r!=null){r.r=0
r.ok=!1
r.fy=-1
r.fx=0
q=r.a
j=Math.max(q,2048)
if(r.b.length>j){o=new Int32Array(q)
B.f.au(o,0,q,-1)
r.b=o}if(r.c.length>32768){r.c=new Int32Array(8192)
r.d=new Int32Array(8192)
r.e=new Int32Array(8192)
r.f=new Int32Array(8192)}if(r.w.length>131072){r.w=new Int32Array(0)
r.x=null
r.Q=0
r.as=!1}}}i.cm.Y(a)},
ks(){return this.hf(!1)},
fd(){var s,r,q,p,o,n
for(s=this.dR,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q]
if(p!=null)if(p.a&&p.c!=null){o=$.m
o.toString
n=p.c
n.toString
o.free(n)
p.c=null}}B.a.k(s)},
aR(a,b){var s,r,q
if(b>this.bD)this.bD=b
s=this.dR
if(s.length<=a)B.a.sp(s,a+1)
if(!(a<s.length))return A.a(s,a)
r=s[a]
if(r==null){q=A.fV(b)
B.a.l(s,a,q)
return q}if(r.gt().length<b)r.aJ(b,0)
return r},
fm(a){var s
for(s=this.h2;s.length<=a;)B.a.i(s,new Float64Array(6))
return s[a]},
siQ(a){this.rx=t.aw.a(a)},
sbR(a){this.ap=t.jl.a(a)}}
A.h4.prototype={
$2(a,b){var s
A.bj(a)
t.iQ.a(b)
if(b.a!==this.b)return!1
s=this.a
s.RG=s.RG-b.as
s.eB(b.Q)
return!0},
$S:102}
A.h5.prototype={
$2(a,b){var s,r,q,p,o,n,m,l
A.j(a)
t.fd.a(b)
for(s=J.I(b),r=s.gp(b)-1,q=this.b,p=this.a,o=p.R8;r>=0;--r){n=s.h(b,r)
if(n.a===q){p.p1=p.p1-n.ax;--p.p2
m=n.at
if(p.rx!=null)B.a.i(o,m)
else{m=m.a
l=m.b
if(l!=null){$.m.free(l)
m.b=null}}s.bL(b,r)}}return s.gS(b)},
$S:23}
A.h6.prototype={
$2(a,b){A.bj(a)
return t.G.a(b).a===this.a},
$S:24}
A.h7.prototype={
$2(a,b){A.bj(a)
return t.hN.a(b).a===this.a},
$S:25}
A.h8.prototype={
$2(a,b){t.iB.a(a)
t.oU.a(b)
if(b.a!==this.b)return!1
this.a.a=!0
b.b.al()
return!0},
$S:26}
A.h9.prototype={
$2(a,b){var s,r,q,p,o,n,m
A.j(a)
t.pi.a(b)
for(s=J.I(b),r=s.gp(b)-1,q=this.b,p=this.a;r>=0;--r)if(s.h(b,r).a===q){o=s.h(b,r).d
if(o.a&&o.c!=null){n=$.m
n.toString
m=o.c
m.toString
n.free(m)
o.c=null}s.bL(b,r);--p.bE}return s.gS(b)},
$S:27}
A.e_.prototype={}
A.ao.prototype={}
A.ci.prototype={}
A.ck.prototype={
k8(a,b){var s,r,q,p,o
if(this.b!==a||this.c.length!==b.length)return!1
for(s=this.c,r=s.length,q=b.length,p=0;p<r;++p){o=s[p]
if(!(p<q))return A.a(b,p)
if(o!==b[p])return!1}return!0}}
A.ju.prototype={
$2(j4,j5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5=this,i6=i5.a,i7=i6,i8=i5.b,i9=i8,j0=i5.c,j1=i5.d,j2=i5.e,j3=i5.f
A:for(n=i5.r,m=n.length,l=i5.R8,k=i5.fx,j=i5.RG,i=i5.fy,h=i5.go,g=i5.id,f=i5.at,e=i5.ax,d=i5.ay,c=i5.ch,b=i5.CW,a=i5.cx,a0=i5.k1,a1=i5.k2,a2=i5.rx,a3=i5.dy,a4=i5.k3,a5=i5.w,a6=a5.length,a7=i5.p4,a8=a2+1,a9=i5.cy,b0=i5.db,b1=i5.dx,b2=a9.c,b3=i5.p1,b4=i5.p2,b5=i5.p3,b6=i5.k4,b7=b6.length,b8=i5.ok,b9=b8.length,c0=i5.fr,c1=c0.length,c2=i5.Q,c3=c2.$flags|0,c4=i5.as,c5=c4.length,c6=i5.x,c7=c6.length,c8=i5.y,c9=c8.length,d0=i5.z,d1=d0.length,d2=j4,d3=i8;d2<j5;){if(!(d2>=0&&d2<m))return A.a(n,d2)
d4=d2*4
switch(n[d2]){case 0:if(!(d4>=0&&d4<a6))return A.a(a5,d4)
d5=a5[d4]
d6=i7
if(!(d5>=0&&d5<c7))return A.a(c6,d5)
d7=c6[d5]
if(typeof d6!=="number")return d6.a6()
if(!(d6<d7)){d6=i7
if(!(d5<c9))return A.a(c8,d5)
d7=c8[d5]
if(typeof d6!=="number")return d6.aB()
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
d6=d6.q(A.U(i7))
if(0>=d6.length)return A.a(d6,0)
d8=A.aC(d6[0])
d6=i9
if(typeof d6!=="number")return d6.Z()
d3=B.c.G(B.d.D(d6*d8/100),0,255)}else{d6=d4+2
if(!(d6<a6))return A.a(a5,d6)
d9=a5[d6]
if(d9===255)d3=i9
else{d6=i9
if(typeof d6!=="number")return d6.Z()
d3=B.c.G(B.d.D(d6*d9/255),0,255)}}if(d3===0){d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}++d2
break
case 1:d6=d4+2
if(!(d6>=0&&d6<a6))return A.a(a5,d6)
e0=a5[d6]
c3&2&&A.d(c2)
if(!(e0>=0&&e0<64))return A.a(c2,e0)
c2[e0]=d3
if(!(d4>=0&&d4<a6))return A.a(a5,d4)
d6=a5[d4]
if(!(d6>=0&&d6<c5))return A.a(c4,d6)
d6=c4[d6].q(A.U(i7))
if(0>=d6.length)return A.a(d6,0)
d3=B.c.G(B.d.X(d3*A.aC(d6[0])/100),0,255)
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
e1=B.c.O(e2+B.c.O(e2,8),8)}if(e1!==0){d6=d4+1
if(!(d6>=0&&d6<a6))return A.a(a5,d6)
e3=a5[d6]
if(e3<0){e4=a
e5=b
e6=c
e7=d
e8=e
e9=f}else{b0.toString
f0=a9.c1(e3,i6,f,e,d,c,b,a,b0,b1)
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
A.mU(c0[d6],i7,e1,k,i,h,g,j0,j1,j2,j3,e9,e8,e7,e6,e5,e4,a0,a1,f2,a4,0)}++d2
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
if(typeof d6!=="number")return d6.a6()
if(!(d6<f4)){d6=i7
if(typeof d6!=="number")return d6.aB()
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
d6=d6.q(A.U(i7))
if(0>=d6.length)return A.a(d6,0)
d8=A.aC(d6[0])
d6=i9
if(typeof d6!=="number")return d6.Z()
f8=B.c.G(B.d.D(d6*d8/100),0,255)}else if(d9===255)f8=i9
else{d6=i9
if(typeof d6!=="number")return d6.Z()
f8=B.c.G(B.d.D(d6*d9/255),0,255)}if(f8===0){d6=d4+1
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
f0=a9.c1(e3,i6,f,e,d,c,b,a,b0,b1)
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
g9=A.a1(g5,j0,j2,0)
h0=A.a0(g6,j0,j2,0)
h1=A.a1(g7,j1,j3,0)
h2=A.a0(g8,j1,j3,0)
if(g9>=h0||h1>=h2){d6=d4+1
if(!(d6<a6))return A.a(a5,d6)
d2=a5[d6]
continue A}B.i.l(b3,f7,i7)
B.f.l(b4,f7,i9)
h3=f7*4
B.f.l(b5,h3,j0)
B.f.l(b5,h3+1,j1)
B.f.l(b5,h3+2,j2)
B.f.l(b5,h3+3,j3)
j0=g9
j1=h1
j2=h0
j3=h2
d6=i7
d7=f3+2
if(!(d7<b7))return A.a(b6,d7)
d7=b6[d7]
if(typeof d6!=="number")return d6.bc()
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
r=B.f.h(a7,s)
d6=r
if(typeof d6!=="number")return d6.aB()
if(d6>=0){b0.toString
q=a9.c1(r,i6,f,e,d,c,b,a,b0,b1)
p=b0.a
o=a1.ap
a1.ap=null
try{d6=B.a.h(l,s)
d7=i7
h4=i9
h5=j0
h6=j1
h7=j2
h8=j3
h9=J.v(p,q)
i0=q
if(typeof i0!=="number")return i0.T()
i0=J.v(p,i0+1)
i1=q
if(typeof i1!=="number")return i1.T()
i1=J.v(p,i1+2)
i2=q
if(typeof i2!=="number")return i2.T()
i2=J.v(p,i2+3)
i3=q
if(typeof i3!=="number")return i3.T()
i3=J.v(p,i3+4)
i4=q
if(typeof i4!=="number")return i4.T()
i4=J.v(p,i4+5)
A.l1(d6,d7,h4,k,j,i,h,g,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,a0,a1,a8,a3&&(B.m.h(b2,r)&2)!==0,a4)}finally{a1.sbR(o)}}else A.l1(B.a.h(l,s),i7,i9,k,j,i,h,g,j0,j1,j2,j3,f,e,d,c,b,a,a0,a1,a2,a3,a4);++d2
break
default:++d2}}},
$S:4}
A.jh.prototype={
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
if(typeof p!=="number")return p.aQ()
m=q.$1(f.x*h)
if(typeof m!=="number")return A.r(m)
m=q.$1((a>>>8&255)*(255-m))
if(typeof m!=="number")return m.aQ()
g=q.$1(f.y*h)
if(typeof g!=="number")return A.r(g)
g=q.$1((a&255)*(255-g))
if(typeof g!=="number")return A.r(g)
return(a&4278190080|p<<16|m<<8|g)>>>0},
$S:28}
A.js.prototype={
$2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0.k(0)
s=a.b
s.k(0)
r=a.c
A.jk(a1.a,r,a.d,a0)
q=a.e
p=a.f
o=a.r
n=a.w
m=a.x
l=a.y
s.ao(a0,q,p,o,n,m,l)
k=a.z
j=a.Q
i=a.as
h=a.at
g=a.ax
k.bk(s,!1,a2,j,i,h,g)
f=a1.e
if(f==null)e=null
else{r=f.q(r)
if(0>=r.length)return A.a(r,0)
r=r[0]
e=r}if(e==null)e=0
if(e!==0)r=a2.b===0&&e<0
else r=!0
if(r)return
d=k.cf
d.k(0)
A.pH(a0,e,a.ay,d,k.gdi())
s.k(0)
s.ao(d,q,p,o,n,m,l)
c=k.aM(3)
b=k.aM(4)
k.bk(s,!1,c,j,i,h,g)
a2.bd(b)
A.dI(b,c,a2,e>0?2:3)},
$S:29}
A.jr.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=A.ct(a),j=l.d,i=l.b,h=l.c,g=l.a.a
if(k)A.ft(a,i,g,h,!1,b,j,l.e+1)
else{k=g.a
s=k[0]
r=k[1]
q=k[2]
p=k[3]
o=k[4]
n=k[5]
m=j.y2
m.k(0)
A.bi(a,i,s,r,q,p,o,n,0.0625,m,j,0,0)
h=h.a
j.bk(m,!1,b,h[0],h[1],h[2],h[3])}},
$S:30}
A.e.prototype={
bC(a){var s,r,q=this.a
if(q==null){a.a+="$"
return}q.bC(a)
s=this.b
if(A.o(s))a.a+="["+A.E(s)+"]"
else{r="."+A.E(s)
a.a+=r}},
E(a){var s,r=new A.bx("")
this.bC(r)
s=r.a
return s.charCodeAt(0)==0?s:s}}
A.dZ.prototype={
cU(){return"_LayerEffect."+this.b}}
A.fa.prototype={
c3(a){var s=this.c,r=a===0?0:a
s.$flags&2&&A.d(s,13)
s.setFloat64(0,r,!0)
return(s.getUint32(0,!0)*2654435761^s.getUint32(4,!0))>>>0},
eE(a){var s,r,q=this.a,p=q.a,o=p.length
if(a<=o)return
s=o<64?64:o*2
while(s<a)s*=2
r=new Float64Array(s)
B.i.v(r,0,this.d,p)
q.a=r},
h8(a,b,c,d){var s,r,q,p,o,n,m,l=this,k=(((((l.c3(a)*16777619^l.c3(b))>>>0)*16777619^l.c3(c))>>>0)*16777619^l.c3(d))>>>0,j=l.a,i=j.a,h=l.b,g=h.h(0,k),f=A.o(g)
if(f){s=i.length
if(g>>>0!==g||g>=s)return A.a(i,g)
r=!1
if(i[g]===a){q=g+1
if(!(q<s))return A.a(i,q)
if(i[q]===b){q=g+2
if(!(q<s))return A.a(i,q)
if(i[q]===c){r=g+3
if(!(r<s))return A.a(i,r)
r=i[r]===d
s=r}else s=r}else s=r}else s=r
if(s)return g}else if(t.L.b(g))for(s=g.length,r=i.length,p=0;p<s;++p){o=g[p]
if(!(o>=0&&o<r))return A.a(i,o)
q=!1
if(i[o]===a){n=o+1
if(!(n<r))return A.a(i,n)
if(i[n]===b){n=o+2
if(!(n<r))return A.a(i,n)
if(i[n]===c){q=o+3
if(!(q<r))return A.a(i,q)
q=i[q]===d}}}if(q)return o}o=l.d
s=o+4
l.eE(s)
m=j.a
m.$flags&2&&A.d(m)
j=m.length
if(!(o>=0&&o<j))return A.a(m,o)
m[o]=a
r=o+1
if(!(r<j))return A.a(m,r)
m[r]=b
r=o+2
if(!(r<j))return A.a(m,r)
m[r]=c
r=o+3
if(!(r<j))return A.a(m,r)
m[r]=d
l.d=s
if(g==null)h.l(0,k,o)
else if(f)h.l(0,k,A.f([g,o],t.X))
else B.a.i(t.L.a(g),o)
return o},
fF(a,b){var s=this,r=s.d,q=r+b
s.eE(q)
B.i.v(s.a.a,r,q,a)
s.d=q
return r}}
A.iE.prototype={
fH(a,b){var s,r,q,p,o,n,m,l=this.f
for(s=this.b,r=l,q=b,p=0;q>0;){o=B.c.P(r,512)
n=r-o*512
if(o===s.length)B.a.i(s,new Float64Array(512))
m=Math.min(q,512-n)
if(!(o>=0&&o<s.length))return A.a(s,o)
B.i.V(s[o],n,n+m,a,p)
r=this.f+=m
p+=m
q-=m}return l},
fI(a,b,c){var s,r,q,p,o,n,m,l,k,j=this
if(c){s=j.r
r=((s+3&4294967292)>>>0)-s
if(r>0){j.r=s+r
for(s=j.c;B.c.P(j.r+2048-1,2048)>s.length;)B.a.i(s,new Float32Array(2048))}}q=j.r
for(s=j.c,p=q,o=b,n=0;o>0;){m=B.c.P(p,2048)
l=p-m*2048
if(m===s.length)B.a.i(s,new Float32Array(2048))
k=Math.min(o,2048-l)
if(!(m>=0&&m<s.length))return A.a(s,m)
B.e.V(s[m],l,l+k,a,n)
p=j.r+=k
n+=k
o-=k}return q},
fE(a,b){var s,r,q,p,o,n,m,l=this.w
for(s=this.d,r=l,q=b,p=0;q>0;){o=B.c.P(r,1024)
n=r-o*1024
if(o===s.length)B.a.i(s,new Int32Array(1024))
m=Math.min(q,1024-n)
if(!(o>=0&&o<s.length))return A.a(s,o)
B.f.V(s[o],n,n+m,a,p)
r=this.w+=m
p+=m
q-=m}return l},
fG(a,b){var s,r,q,p,o,n,m,l=this.x
for(s=this.e,r=l,q=b,p=0;q>0;){o=B.c.P(r,2048)
n=r-o*2048
if(o===s.length)B.a.i(s,new Float32Array(2048))
m=Math.min(q,2048-n)
if(!(o>=0&&o<s.length))return A.a(s,o)
B.e.V(s[o],n,n+m,a,p)
r=this.x+=m
p+=m
q-=m}return l},
jN(a){var s,r,q,p,o,n,m=this,l=m.a
l.e=a
s=m.f
if(s>0){r=new Float64Array(s)
s=m.b
q=0
p=0
for(;;){o=s.length
if(!(p<o&&q<m.f))break
n=q+Math.min(512,m.f-q)
if(!(p<o))return A.a(s,p)
B.i.v(r,q,n,s[p]);++p
q=n}l.a=r}B.a.k(m.b)
s=m.r
if(s>0){r=new Float32Array(s)
s=m.c
q=0
p=0
for(;;){o=s.length
if(!(p<o&&q<m.r))break
n=q+Math.min(2048,m.r-q)
if(!(p<o))return A.a(s,p)
B.e.v(r,q,n,s[p]);++p
q=n}l.b=r}B.a.k(m.c)
l.f=null
s=m.w
if(s>0){r=new Int32Array(s)
s=m.d
q=0
p=0
for(;;){o=s.length
if(!(p<o&&q<m.w))break
n=q+Math.min(1024,m.w-q)
if(!(p<o))return A.a(s,p)
B.f.v(r,q,n,s[p]);++p
q=n}l.c=r}B.a.k(m.d)
s=m.x
if(s>0){r=new Float32Array(s)
s=m.e
q=0
p=0
for(;;){o=s.length
if(!(p<o&&q<m.x))break
n=q+Math.min(2048,m.x-q)
if(!(p<o))return A.a(s,p)
B.e.v(r,q,n,s[p]);++p
q=n}l.d=r}B.a.k(m.e)}}
A.fi.prototype={
gdk(){var s,r=this,q=r.c
if(q===$){s=J.lq(B.e.gbo(r.b))
r.c!==$&&A.at()
r.c=s
q=s}return q},
an(a){var s,r,q=this,p=q.b
p.$flags&2&&A.d(p)
p[0]=a
s=q.c
if(s===$){r=J.lq(B.e.gbo(p))
q.c!==$&&A.at()
q.c=r
s=r}if(0>=s.length)return A.a(s,0)
return s[0]},
bs(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(!b){if(a===0)return $.Y()
if(a===1)return $.cB()
if(a===100)return $.aP()}s=h.an(a)
r=((b?16:1)*16777619^s)>>>0
q=h.a.h(0,r)
if(q instanceof A.K){p=q.a
p.toString
o=!1
if(q.f===b){n=p.length
if(n===1){if(0>=n)return A.a(p,0)
p=h.an(p[0])===s}else p=o}else p=o
if(p)return q}else if(t.x.b(q))for(p=h.b,o=p.$flags|0,m=0;m<q.length;++m){l=q[m]
n=l.a
n.toString
k=!1
if(l.f===b){j=n.length
if(j===1){if(0>=j)return A.a(n,0)
n=n[0]
o&2&&A.d(p)
p[0]=n
n=h.gdk()
if(0>=n.length)return A.a(n,0)
n=n[0]===s}else n=k}else n=k
if(n)return l}p=new Float32Array(1)
p[0]=a
i=new A.K(p,null,!1,b)
h.d8(r,q,i)
return i},
jV(a){return this.bs(a,!1)},
cB(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(!c){if(a===0&&b===0)return $.aZ()
if(a===100&&b===100)return $.cA()}s=e.an(a)
r=e.an(b)
q=((((c?32:2)*16777619^s)>>>0)*16777619^r)>>>0
p=e.a.h(0,q)
if(p instanceof A.K){o=p.a
o.toString
n=!1
if(p.f===c){m=o.length
if(m===2){if(0>=m)return A.a(o,0)
if(e.an(o[0])===s){if(1>=m)return A.a(o,1)
o=e.an(o[1])===r}else o=n}else o=n}else o=n
if(o)return p}else if(t.x.b(p))for(o=e.b,n=o.$flags|0,l=0;l<p.length;++l){k=p[l]
m=k.a
m.toString
j=!1
if(k.f===c){i=m.length
if(i===2){if(0>=i)return A.a(m,0)
h=m[0]
n&2&&A.d(o)
o[0]=h
h=e.gdk()
if(0>=h.length)return A.a(h,0)
if(h[0]===s){if(1>=i)return A.a(m,1)
o[0]=m[1]
m=h[0]===r}else m=j}else m=j}else m=j
if(m)return k}g=new Float32Array(2)
g[0]=a
g[1]=b
f=new A.K(g,null,!1,c)
e.d8(q,p,f)
return f},
h7(a,b){return this.cB(a,b,!1)},
cC(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.an(a),g=i.an(b),f=i.an(c),e=((((((a0?48:3)*16777619^h)>>>0)*16777619^g)>>>0)*16777619^f)>>>0,d=i.a.h(0,e)
if(d instanceof A.K){s=d.a
s.toString
r=!1
if(d.f===a0){q=s.length
if(q===3){if(0>=q)return A.a(s,0)
if(i.an(s[0])===h){if(1>=q)return A.a(s,1)
if(i.an(s[1])===g){if(2>=q)return A.a(s,2)
s=i.an(s[2])===f}else s=r}else s=r}else s=r}else s=r
if(s)return d}else if(t.x.b(d))for(s=i.b,r=s.$flags|0,p=0;p<d.length;++p){o=d[p]
q=o.a
q.toString
n=!1
if(o.f===a0){m=q.length
if(m===3){if(0>=m)return A.a(q,0)
l=q[0]
r&2&&A.d(s)
s[0]=l
l=i.gdk()
if(0>=l.length)return A.a(l,0)
if(l[0]===h){if(1>=m)return A.a(q,1)
s[0]=q[1]
if(l[0]===g){if(2>=m)return A.a(q,2)
s[0]=q[2]
q=l[0]===f}else q=n}else q=n}else q=n}else q=n
if(q)return o}k=new Float32Array(3)
k[0]=a
k[1]=b
k[2]=c
j=new A.K(k,null,!1,a0)
i.d8(e,d,j)
return j},
d8(a,b,c){if(b==null)this.a.l(0,a,c)
else if(b instanceof A.K)this.a.l(0,a,A.f([b,c],t.d))
else B.a.i(t.x.a(b),c)}}
A.b6.prototype={
gfM(){var s,r,q=this,p=q.r
if(p===$){s=q.b
s===$&&A.J()
r=q.c
r===$&&A.J()
p=q.r=new A.aK(0,0,0+s,0+r)}return p},
gI(){var s,r,q,p=this,o=p.Q
if(o===$){s=p.d
s===$&&A.J()
r=p.e
r===$&&A.J()
q=p.k_(s,r)
p.Q!==$&&A.at()
p.Q=q
o=q}return o},
gdX(){var s,r=this,q=r.as
if(q===$){s=B.a.aV(r.w,new A.hQ())
r.as!==$&&A.at()
r.as=s
q=s}return q},
eJ(){var s,r,q,p,o,n=this,m=n.ay
if(m!=null){s=m.d
if(s===0)m.a.a=$.nh()
else{r=m.a
q=r.a
if(s<q.length){p=new Float64Array(s)
B.i.v(p,0,s,q)
r.a=p}}m.b.k(0)}m=n.ay
o=m==null?null:m.a
if(o==null)o=$.kj()
m=n.ch
if(m!=null)m.jN(o)
n.at=n.dy=n.dx=n.db=n.cy=n.cx=n.CW=n.ch=n.ay=null},
fO(a,b){var s,r,q=this
if(q.gI())return 0
if(a<=0||b<=1||b>8192)return a
s=q.fx
if(s==null||q.fr!==b){q.fr=b
s=q.fx=q.hO(b)}r=s.length
if(a<r){if(!(a>=0))return A.a(s,a)
r=s[a]}else r=a
return r},
hO(a){var s,r,q,p,o=new Uint8Array(a)
if(0>=a)return A.a(o,0)
o[0]=1
s=this.d
s===$&&A.J()
A.mz(this,o,s,a,0,1,0,a)
r=new Uint16Array(a)
for(q=0,p=0;p<a;++p){if(o[p]!==0)q=p
if(!(p<a))return A.a(r,p)
r[p]=q}return r},
bI(a,b,c,d){return B.a.aY(this.w,new A.hR(a,b,d,c))},
k_(a,b){return this.bI(a,b,!1,!0)},
ak(a,b){var s=this,r="Composition exceeds command budget (200000)",q=s.x+=a,p=s.at
if(p!=null){B.a.l(p,0,p[0]+a)
if(p[0]>2e5)s.m(b,r)}else if(q>2e5)s.m(b,r)},
m(a,b){return A.k(new A.hp(b+" at "+a.E(0),null,null))},
aP(a,b,c){if(!t.P.b(b))this.m(c,"Expected object")
return b},
e3(a,b,c){var s
if(typeof a!="number"||!isFinite(a)){A:{if(A.o(c)){s=new A.e(b,c)
break A}if(typeof c=="string"){s=new A.e(b,c)
break A}s=b
break A}this.m(s,"Expected finite number")}return a},
a0(a,b){return this.e3(a,b,null)},
av(a,b,c){var s,r=this.e3(a,b,c)
if(Math.abs(r)>34028234663852886e22){A:{if(A.o(c)){s=new A.e(b,c)
break A}s=b
break A}this.m(s,"Number exceeds float32 range")}return r},
cA(a,b){return this.av(a,b,null)},
fP(a,b,c,d){var s,r,q,p,o,n
t.P.a(a)
s=t.gi
s.a(c)
s.a(d)
for(s=a.gaw(),s=s.gM(s),r=this.a.b===B.p,q=b!==B.j;s.B();){p=s.gH()
if(c.b4(0,p))continue
if(r)o=!q||d.b4(0,p)
else o=!1
if(o){o=this.ax
if(o!=null){n=new A.bx("")
new A.e(b,p).bC(n)
p=n.a
o.l(0,p.charCodeAt(0)==0?p:p,"Ignored extra metadata")}}else this.m(new A.e(b,p),"Unsupported field")}},
a_(a,b,c){return this.fP(a,b,c,B.N)},
hi(a,b,c){t.P.a(a)
if(a.h(0,b)!=null&&!J.l(a.h(0,b),0)&&!J.l(a.h(0,b),!1))this.m(new A.e(c,b),"Unsupported nonzero "+b)},
fT(g9,h0,h1,h2,h3,h4,h5,h6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5=this,f6="layers",f7=null,f8="ip",f9="op",g0="fr",g1="Expected object",g2="hasMask",g3="tp",g4="td",g5="masksProperties",g6="shapes",g7="refId",g8=t.P
g8.a(g9)
t.jg.a(h0)
t.gi.a(h4)
t.lx.a(h5)
t.f8.a(h1)
t.lG.a(h6)
f5.ax=h6
s=h2===B.j?B.bh:new A.e(h2,f6)
if(h3==null){r=$.lm()
A.o0(g9)
r=r.a.get(g9)}else r=h3
q=r!==!1
f5.at=h1==null?A.f([1],t.X):h1
f5.a_(g9,B.j,B.aT)
f5.hi(g9,"ddd",B.j)
for(r=["fonts","chars","slots","props"],p=r.length,o=f5.a,n=o.b===B.p,m=t.j,l=0;l<p;++l){k=r[l]
if(n&&k==="fonts"){j=g9.h(0,k)
if(j instanceof A.C&&j.gp(j)===1&&m.b(j.h(0,"list"))&&J.es(m.a(j.h(0,"list")))){i=f5.ax
if(i!=null){h=new A.bx("")
new A.e(B.j,k).bC(h)
g=h.a
i.l(0,g.charCodeAt(0)==0?g:g,"Ignored empty font list")}continue}}f=g9.h(0,k)
i=!1
if(f!=null)if(!(m.b(f)&&J.es(f)))i=!(f instanceof A.C&&f.gS(f))
if(i)f5.m(new A.e(B.j,k),"Unsupported "+k)}f5.b=f5.a0(g9.h(0,"w"),new A.e(B.j,"w"))
f5.c=f5.a0(g9.h(0,"h"),new A.e(B.j,"h"))
f5.d=f5.a0(g9.h(0,f8),new A.e(B.j,f8))
f5.e=f5.a0(g9.h(0,f9),new A.e(B.j,f9))
r=f5.f=f5.a0(g9.h(0,g0),new A.e(B.j,g0))
e=f5.e-f5.d
if(f5.b<=0||f5.c<=0||r<0.001||r>1e4||e<=0||e>36e3)f5.m(B.j,"Invalid bounds/timing")
r=h0==null
d=r?A.B(t.N,t.km):h0
if(r)for(r=["assets","comps"],p=r.length,l=0;l<p;++l){c=r[l]
b=g9.h(0,c)
if(b==null)b=[]
if(!m.b(b))f5.m(new A.e(B.j,c),"Expected asset definitions")
for(a=0;n=J.I(b),a<n.gp(b);++a){a0=new A.e(new A.e(B.j,c),a)
n=n.h(b,a)
if(!g8.b(n))f5.m(a0,g1)
a1=n.h(0,"id")
if(typeof a1!="string")f5.m(new A.e(B.j,c),"Expected asset id")
d.l(0,a1,new A.T(n,a0))}}a2=g9.h(0,f6)
if(!m.b(a2))f5.m(s,"Expected layers")
a3=h5==null?A.B(t.ai,t.c):h5
a4=new A.iP(f5,a2,s,new A.ac(t.eB),new A.bX(t.bY))
r=t.S
p=t.C
a5=A.B(r,p)
a6=A.B(p,r)
n=A.f([],t.f)
a7=new A.hW(f5,n)
a8=A.B(p,t.bj)
for(p=J.I(a2),i=f5.w,g=t.K,a9=t.pg,b0=t.N,b1=t.z,a=0;a<p.gp(a2);++a){b2=new A.e(s,a)
f5.ak(1,b2)
b3=p.h(a2,a)
if(!g8.b(b3))f5.m(b2,g1)
f5.fP(b3,b2,B.aS,B.M)
b4=b3.h(0,"bm")
if(b4==null)b5=0
else b5=A.o(b4)?b4:f7
if(b5==null||b5<0||b5>16)f5.m(new A.e(b2,"bm"),"Blend mode "+A.E(b3.h(0,"bm")))
for(b4=["ddd","ao"],b6=b4.length,l=0;l<b6;++l)f5.hi(b3,b4[l],b2)
if(b3.h(0,g2)!=null&&!A.bl(b3.h(0,g2))&&!J.l(b3.h(0,g2),0)&&!J.l(b3.h(0,g2),1))f5.m(new A.e(b2,g2),"Expected boolean hasMask")
b4=b3.h(0,"tt")
if(b4==null)b7=0
else b7=A.o(b4)?b4:f7
if(b7==null||b7<0||b7>4)f5.m(new A.e(b2,"tt"),"Matte type")
if(b3.h(0,g3)!=null&&!J.l(b3.h(0,g3),0)){b4=!0
if(b7!==0)if(a!==0){b4=b3.h(0,g3)
b6=a-1
b8=J.v(p.h(a2,b6),"ind")
b4=!J.l(b4,b8==null?b6:b8)}if(b4)f5.m(new A.e(b2,g3),"Unsupported nonzero tp")}if(b3.h(0,g4)!=null&&!J.l(b3.h(0,g4),0)&&!J.l(b3.h(0,g4),1))f5.m(new A.e(b2,g4),"Matte source flag")
b9=f5.hU(b3.h(0,g5),new A.e(b2,g5))
if(q){g8.a(b3)
a7.jg(b3,m.a(m.b(b3.h(0,g6))?b3.h(0,g6):B.H),b2,n)}b4=b3.h(0,"sr")
if(b4==null)b4=1
c0=f5.a0(b4,new A.e(b2,"sr"))
if(c0===0)f5.m(new A.e(b2,"sr"),"Invalid zero time stretch")
c1=b3.h(0,"ty")
b4=J.aD(c1)
if(!b4.N(c1,4)&&!b4.N(c1,3)&&!b4.N(c1,0)&&!b4.N(c1,1))f5.m(new A.e(b2,"ty"),"Layer type "+A.E(c1))
c2=f5.i7(b3.h(0,"ef"),new A.e(b2,"ef"),a2)
c3=c2.a
c4=c2.b
c5=f5.is(b3.h(0,"sy"),new A.e(b2,"sy"))
if(c5!=null&&c3!=null)f5.m(new A.e(b2,"ef"),"Fill with Inner Shadow")
b6=c4==null
b8=!b6
if(b8)c6=!b4.N(c1,4)||b7!==0||b5!==0
else c6=!1
if(c6)f5.m(c4.b,"Set Matte requires a normal shape layer without a track matte")
c7=f5.ft(b3.h(0,"ks"),new A.e(b2,"ks"))
if(b4.N(c1,4))c8=f5.iq(b3.h(0,g6),new A.e(b2,g6),a4)
else if(b4.N(c1,1)){c6=b3.h(0,"sw")
if(c6==null)c6=0
c9=f5.a0(c6,new A.e(b2,"sw"))
c6=b3.h(0,"sh")
if(c6==null)c6=0
d0=f5.a0(c6,new A.e(b2,"sh"))
d1=b3.h(0,"sc")
if(typeof d1!="string"||!B.q.hq(d1,"#"))f5.m(new A.e(b2,"sc"),"Invalid solid color")
d2=A.qN(B.q.ht(d1,1),16)
c6=B.c.O(d2,16)
d3=B.c.O(d2,8)
d4=f5.CW
if(d4==null)d4=f5.CW=new A.fi(A.B(r,g),new Float32Array(1))
d5=new A.aL(!1,!1,d4.h7(c9*0.5,d0*0.5),f5.CW.h7(c9,d0),$.Y())
d6=f5.CW.cC((c6&255)/255,(d3&255)/255,(d2&255)/255,!0)
d7=$.aP()
d8=$.cB()
c6=[d5][0]
d3=$.bJ()
d4=[d5][0]
c6=[new A.as(c6,d6,d7,d8,20,4,f7,f7)][0]
c8=new A.O(d4,c6,d3)}else c8=f7
if(b4.N(c1,0)){a1=b3.h(0,g7)
d9=d.h(0,a1)
if(typeof a1!="string"||d9==null||!m.b(d9.a.h(0,f6)))f5.m(new A.e(b2,g7),"Missing precomposition")
e0=d9.a
e1=d9.b
if(h4.b4(0,a1))f5.m(new A.e(b2,g7),"Cyclic precomposition")
b4=b3.h(0,"w")
if(b4==null)b4=f5.b
e2=f5.a0(b4,new A.e(b2,"w"))
b4=b3.h(0,"h")
if(b4==null)b4=f5.c
e3=f5.a0(b4,new A.e(b2,"h"))
e4=e0.h(0,f8)!=null?f5.a0(e0.h(0,f8),new A.e(b2,g7)):0
e5=e0.h(0,f9)!=null?f5.a0(e0.h(0,f9),new A.e(b2,g7)):e4+(f5.e-f5.d)
e6=e5>e4?e5:e4+(f5.e-f5.d)
e7=e0.h(0,g0)!=null?f5.a0(e0.h(0,g0),new A.e(b2,g7)):f5.f
if(e7<0.001||e7>1e4)f5.m(new A.e(b2,g7),"Invalid precomp frame rate")
e8=new A.cY([a1,e2,e3,e4,e6])
e9=a3.h(0,e8)
if(e9==null){e9=A.f7(o)
b4=A.oa(["w",e2,"h",e3,"ip",e4,"op",e6,"fr",f5.f,"layers",e0.h(0,f6)],b0,b1)
c6=A.ob(b0)
c6.aG(0,h4)
c6.i(0,a1)
e9.fT(b4,d,f5.at,e1,q,c6,a3,h6)
a3.l(0,e8,e9)
f5.x=f5.x+e9.x
f0=e9}else{f5.ak(e9.x,new A.e(b2,g7))
f0=new A.dW(new A.ac(a9)).cH(e9)}f5.y=B.E.ed(f5.y,f0.y)}else f0=f7
f1=b3.h(0,"tm")!=null?f5.R(b3.h(0,"tm"),new A.e(b2,"tm"),1,B.o):f7
b4=b3.h(0,f8)
if(b4==null)b4=f5.d
b4=f5.a0(b4,new A.e(b2,f8))
c6=b3.h(0,f9)
if(c6==null)c6=f5.e
c6=f5.a0(c6,new A.e(b2,f9))
d3=J.l(b3.h(0,"hd"),!0)
d4=b3.h(0,"st")
if(d4==null)d4=0
d4=f5.a0(d4,new A.e(b2,"st"))
f2=A.kP(c7,c8,b4,c6,d3,b5,f0,c3,c5,b9,b6?b7:1,d4,c0,f1,b8)
if(b8)a8.l(0,f2,c4)
B.a.i(i,f2)
b4=b3.h(0,"ind")
if(b4==null)a1=a
else a1=A.o(b4)?b4:f7
if(a1==null||a5.aW(a1))f5.m(new A.e(b2,"ind"),"Invalid/duplicate layer id")
a5.l(0,a1,f2)
f3=b3.h(0,"parent")
if(f3!=null){f4=A.o(f3)?f3:f7
if(f4==null)f5.m(new A.e(b2,"parent"),"Invalid parent id")
a6.l(0,f2,f4)}}f5.iv(a2,a5,a8,s)
f5.iw(a5,a6,s)
f5.f9()
f5.eJ()
f5.ax=null},
jn(a,b){var s=null
return this.fT(a,s,s,B.j,s,B.N,s,b)},
hU(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h="pt"
if(a==null)return null
if(!t.j.b(a))i.m(b,"Expected list")
s=J.I(a)
if(s.gS(a))return null
r=A.f([],t.hi)
for(q=t.P,p=0;p<s.gp(a);++p){o=new A.e(b,p)
n=s.h(a,p)
if(!q.b(n))i.m(o,"Expected object")
i.a_(n,o,B.aR)
m=J.l(n.h(0,"inv"),!0)
l=A.jb(n.h(0,"mode"))
if(l==null)l="a"
if(!B.aY.b4(0,l))i.m(new A.e(o,"mode"),"Unsupported mask mode "+l)
if(n.h(0,h)==null)i.m(new A.e(o,h),"Missing mask path")
k=i.d6(n.h(0,h),new A.e(o,h))
j=n.h(0,"o")!=null?i.R(n.h(0,"o"),new A.e(o,"o"),1,B.v):$.aP()
B.a.i(r,new A.an(k,l,j,m,n.h(0,"x")!=null?i.R(n.h(0,"x"),new A.e(o,"x"),1,B.o):null))}return r},
iv(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this
t.j.a(a)
t.B.a(b)
t.ly.a(c)
for(s=i.w,r=0;r<s.length;++r){q=s[r]
if(q.y!==0&&!q.ax){if(r===0)i.m(new A.e(new A.e(d,r),"tt"),"Missing preceding matte source")
p=r-1
if(!(p>=0&&p<s.length))return A.a(s,p)
o=s[p]
if(o.y!==0)i.m(new A.e(new A.e(d,r),"tt"),"Chained matte")
q.ay=o
o.ch=!0
i.ak(4,new A.e(new A.e(d,r),"tt"))}}for(p=new A.aJ(c,A.u(c).j("aJ<1,2>")).gM(0);p.B();){n=p.d
m=n.a
l=n.b
k=l.b
o=b.h(0,l.a)
j=!0
if(o!=null)if(o.b!=null)if(!o.e)j=o!==m&&o.y!==0
if(j)i.m(k,"Set Matte requires a visible shape source without its own matte")
m.ay=o
i.ak(4,k)}for(p=J.I(a),r=0;r<s.length;++r){if(J.l(J.v(p.h(a,r),"td"),1)){if(!(r<s.length))return A.a(s,r)
j=!s[r].ch}else j=!1
if(j)i.m(new A.e(new A.e(d,r),"td"),"Unpaired matte source")}},
iw(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.B.a(a)
t.ac.a(b)
s=new A.ac(t.k)
for(r=new A.aJ(b,A.u(b).j("aJ<1,2>")).gM(0);r.B();){q=r.d
p=q.b
o=a.h(0,p)
if(o==null)h.m(c,"Missing parent "+p)
q.a.db=o
o.CW=!0
p=s.h(0,o)
n=(p==null?0:p)+1
s.l(0,o,n)
if(n>=2)h.z=!0}for(r=h.w,p=r.length,m=t.C,l=0;l<r.length;r.length===p||(0,A.a4)(r),++l){k=r[l]
j=A.kx(m)
for(i=k;i!=null;i=i.db)if(!j.i(0,i))h.m(c,"Cyclic parenting")}},
f9(){var s,r,q
for(s=this.w,r=s.length-1;r>=0;--r){if(!(r<s.length))return A.a(s,r)
q=s[r]
if(q.e){q.ay=q.at=q.as=q.z=q.f=q.b=null
if(!q.CW&&!q.ch)B.a.bL(s,r)}}for(r=0;r<s.length;++r)s[r].cx=r},
aA(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.w,r=s.length-1,q=null;r>=0;--r){if(!(r<s.length))return A.a(s,r)
p=s[r]
if(!p.ch){if(!p.e)o=(p.b!=null||p.f!=null)&&a>=p.c&&a<p.d
else o=!1
o=!o}else o=!0
if(o)continue
o=p.a.e.q(a)
if(0>=o.length)return A.a(o,0)
if(B.d.X(B.c.G(B.d.D(255*A.aC(o[0])/100),0,255)*p.bN(a)/255)===0)continue
n=p.ay
m=p.aA(a)
if(m==null)continue
if(n!=null){o=p.y
l=o===2||o===4
if(!n.e)o=(n.b!=null||n.f!=null)&&a>=n.c&&a<n.d
else o=!1
if(o){o=n.a.e.q(a)
if(0>=o.length)return A.a(o,0)
k=B.d.X(B.c.G(B.d.D(255*A.aC(o[0])/100),0,255)*n.bN(a)/255)>0}else k=!1
if(!k){if(!l)continue}else if(!l){j=n.aA(a)
if(j==null)continue
m=m.cE(j)
if(m.a>=m.c||m.b>=m.d)continue}}q=A.d7(q,m)}if(q==null)return null
i=q.cE(this.gfM())
return i.gS(0)?null:i},
ft(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null,a6="3D transform",a7=a8==null?A.B(t.N,t.z):a4.aP(0,a8,a9)
a4.a_(a7,a9,B.b3)
if(a7.h(0,"rx")!=null)a4.m(new A.e(a9,"rx"),a6)
if(a7.h(0,"ry")!=null)a4.m(new A.e(a9,"ry"),a6)
if(a7.h(0,"rz")!=null)a4.m(new A.e(a9,"rz"),a6)
if(a7.h(0,"or")!=null)a4.m(new A.e(a9,"or"),a6)
s=a7.h(0,"sk")
r=s==null?$.Y():a4.R(s,new A.e(a9,"sk"),1,B.o)
q=a7.h(0,"sa")
p=q==null?$.Y():a4.R(q,new A.e(a9,"sa"),1,B.o)
o=a7.h(0,"p")
if(o instanceof A.C&&J.l(o.h(0,"s"),!0)){n=new A.e(a9,"p")
m=a4.aP(0,o,n)
a4.a_(m,n,B.aV)
l=m.h(0,"x")==null?$.Y():a4.R(m.h(0,"x"),new A.e(n,"x"),1,B.o)
k=m.h(0,"y")==null?$.Y():a4.R(m.h(0,"y"),new A.e(n,"y"),1,B.o)
o=a5}else{k=a5
l=k}j=a7.h(0,"a")
i=j==null?$.aZ():a4.b3(j,new A.e(a9,"a"),2,B.F,!0)
h=o==null?$.aZ():a4.b3(o,new A.e(a9,"p"),2,B.F,!0)
g=a7.h(0,"s")
f=g==null?$.cA():a4.jb(g,new A.e(a9,"s"),2,B.a9,100)
e=a7.h(0,"r")
d=e==null?$.Y():a4.R(e,new A.e(a9,"r"),1,B.o)
c=a7.h(0,"o")
b=c==null?$.aP():a4.R(c,new A.e(a9,"o"),1,B.v)
a=$.Y()
a0=r===a?a5:r
a1=p===a?a5:p
a2=$.aZ()
if(i===a2&&h===a2&&f===$.cA()&&d===a&&b===$.aP()&&l==null&&k==null&&a0==null&&a1==null)return $.bJ()
a3=A.j1(i,h,f,d,b,l,k,a0,a1)
return(a3.y&40)===40?$.bJ():a3},
i7(b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0="Expected object",b1="en",b2="ef",b3="Missing layer control target",b4=t.j
b4.a(b7)
if(b5==null)return B.aJ
if(!b4.b(b5))a9.m(b6,"Expected effects array")
for(s=J.bc(b7),r=t.t,q=t.P,p=a9.a.b===B.p,o=null,n=null,m=0;l=J.I(b5),m<l.gp(b5);++m){k=new A.e(b6,m)
l=l.h(b5,m)
if(!q.b(l))a9.m(new A.e(b6,m),b0)
j=A.mN(l)
i=j==null
if(i&&p&&A.o(l.h(0,"ty"))){l=a9.ax
if(l!=null){h=new A.bx("")
k.bC(h)
i=h.a
l.l(0,i.charCodeAt(0)==0?i:i,"Ignored unsupported visual effect")}continue}a9.a_(l,k,B.b_)
if(i)a9.m(k,"Unsupported visual effect")
if(J.l(l.h(0,b1),0)||J.l(l.h(0,b1),!1))continue
if(l.h(0,b1)!=null&&!J.l(l.h(0,b1),1)&&!J.l(l.h(0,b1),!0))a9.m(new A.e(k,b1),"Invalid effect enabled flag")
if(j!==B.P){g=j===B.O
if(o!=null||n!=null)a9.m(k,"Multiple visual effects")
f=g?B.aa:B.ad
e=l.h(0,b2)
if(!b4.b(e)||J.aa(e)!==f.length)a9.m(new A.e(k,b2),"Invalid effect parameters")
d=new A.hD(a9,k,e,f)
c=new A.hE(a9,d,k)
if(g){for(l=[0,1,3,4,5],i=l.length,b=0;b<i;++b)c.$2(l[b],0)
o=new A.fc(d.$2$dimensions(2,3),d.$1(6))}else{for(l=[B.aE,B.aF,B.aG,B.aH,B.aI],i=l.length,b=0;b<i;++b){a=l[b]
c.$2(a.a,a.b)}a0=d.$1(0)
l=a0.q(0)
if(0>=l.length)return A.a(l,0)
a1=l[0]
a2=new A.e(new A.e(new A.e(k,b2),0),"v")
if(a0.a==null||a1<=0||a1!==B.d.e5(a1))a9.m(a2,"Expected a static layer index")
n=new A.T(B.d.D(a1),a2)}continue}a3=l.h(0,b2)
if(!b4.b(a3)||J.aa(a3)!==1)a9.m(k,"Invalid layer control")
l=J.ls(a3)
if(!q.b(l))a9.m(new A.e(new A.e(k,b2),0),b0)
a9.a_(l,new A.e(new A.e(k,b2),0),B.K)
if(!J.l(l.h(0,"ty"),10)||!J.l(l.h(0,"mn"),"ADBE Layer Control-0001"))a9.m(k,"Unsupported effect control")
a0=a9.R(l.h(0,"v"),new A.e(new A.e(new A.e(k,b2),0),"v"),1,A.f([0],r))
a4=a0.a
if(a4!=null)for(l=a4.length,b=0;b<l;++b){a1=a4[b]
if(a1===B.d.e5(a1))i=a1!==0&&!s.aV(b7,new A.hB(a1))
else i=!0
if(i)a9.m(k,b3)}else{l=a0.b
l.toString
a5=l.f
a6=a5+l.r
for(l=a9.ch.c,a7=a5;a7<a6;++a7){a8=B.c.P(a7,2048)
if(!(a8>=0&&a8<l.length))return A.a(l,a8)
i=l[a8]
a=a7-a8*2048
if(!(a>=0&&a<2048))return A.a(i,a)
a1=i[a]
if(a1===B.d.e5(a1))i=a1!==0&&!s.aV(b7,new A.hC(a1))
else i=!0
if(i)a9.m(k,b3)}}}return new A.T(o,n)},
is(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a!=null)s=t.j.b(a)&&J.es(a)
else s=!0
if(s)return null
if(!t.j.b(a)||J.aa(a)!==1)d.m(b,"Expected one Inner Shadow style")
r=new A.e(b,0)
q=d.aP(0,J.ls(a),r)
if(!J.l(q.h(0,"ty"),2))d.m(new A.e(r,"ty"),"Unsupported layer style")
d.a_(q,r,B.aP)
p=new A.hJ(d,q,r)
for(s=["s","ch","no"],o=s.length,n=0;n<o;++n){m=s[n]
if(!J.l(p.$2(m,0),0))d.m(new A.e(r,m),"Unsupported Inner Shadow parameter")}if(!J.l(p.$2("bm",1),1))d.m(new A.e(r,"bm"),"Inner Shadow requires Multiply")
l=d.R(q.h(0,"c"),new A.e(r,"c"),3,A.f([0,0,0],t.t))
if(l.a==null)d.m(new A.e(r,"c"),"Animated Inner Shadow")
k=l.q(0)
s=p.$2("o",100)
if(typeof s!=="number")return s.Z()
j=B.c.G(B.d.X(s*255/100),0,255)
s=p.$2("a",0)
if(typeof s!=="number")return s.a7()
i=B.d.a7(s,360)*3.141592653589793/180
h=p.$2("d",0)
if(h<0)d.m(new A.e(r,"d"),"Negative Inner Shadow distance")
if(h===0||j===0)return null
s=Math.cos(i)
o=Math.sin(i)
g=k.length
if(0>=g)return A.a(k,0)
f=B.c.G(B.d.X(k[0]*255),0,255)
if(1>=g)return A.a(k,1)
e=B.c.G(B.d.X(k[1]*255),0,255)
if(2>=g)return A.a(k,2)
return A.mc(-s*h,o*h,(j<<24|f<<16|e<<8|B.c.G(B.d.X(k[2]*255),0,255))>>>0)},
d6(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0={}
a0.a=a0.b=null
a0.c=!1
s=a.jc(a1,a2,-1,A.f([],t.t),new A.hK(a0),new A.hL(a0,a,a1))
r=A.f([],t.I)
q=s.b
if(q!=null&&a0.c){p=a0.a
p.toString
o=q.b
n=A.aS(o,!1,!1,t.y)
m=a0.b
m.toString
for(l=p.length,k=m,j=0;j<o;++j){m=j*2
i=m<l
h=i?p[m]:0
if(i){++m
if(!(m<l))return A.a(p,m)
g=p[m]}else g=0
B.a.l(n,j,h===0?k:h===1)
k=g===0?n[j]:g===1}f=a.ch
for(m=o-1,i=q.w,e=f.d,j=0;j<o;++j){d=j*2
if(d<l){++d
if(!(d<l))return A.a(p,d)
g=p[d]}else g=0
d=i+j
c=B.c.P(d,1024)
if(!(c>=0&&c<e.length))return A.a(e,c)
b=e[c]
d-=c*1024
if(!(d>=0&&d<1024))return A.a(b,d)
d=b[d]
b=n[j]
if((d&1)!==0)d=b
else d=g!==0?g===1:B.a.h(n,Math.min(j+1,m))
B.a.i(r,new A.T(b,d))}}a.ak(B.c.P(s.gbt(),6),a2)
p=a0.b
return new A.ah(s,p!==!1,r,!1)},
eO(d8,d9,e0,e1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this,d3=null,d4="d",d5="Path direction",d6="ks",d7="r"
if(e1>64)d2.m(d9,"Shape group nesting exceeds 64")
if(!t.j.b(d8))d2.m(d9,"Expected shape list")
s=t.o
r=A.f([],s)
q=A.f([],t.Q)
for(p=t.P,o=t.iv,n=t.aO,m=n.j("q.E"),l=t.n,k=t.t,j=t.S,i=t.h7,h=t.lQ,g=t.kF,f=t.lU,e=e1+1,d=d3,c=0;b=J.I(d8),c<b.gp(d8);++c){a=new A.e(d9,c)
d2.ak(1,a)
a0=b.h(d8,c)
if(!p.b(a0))d2.m(a,"Expected object")
a1=a0.h(0,"ty")
a2=a0.h(0,"bm")
if(a2==null)a3=0
else a3=A.o(a2)?a2:d3
if(a3==null||a3<0||a3>16)d2.m(new A.e(a,"bm"),"Blend mode "+A.E(a0.h(0,"bm")))
a4=J.l(a0.h(0,"hd"),!0)
switch(a1){case"tr":if(d!=null||c!==b.gp(d8)-1)d2.m(a,"Transform must be last and unique")
d=d2.ft(a0,a)
break
case"gr":d2.a_(a0,a,B.aU)
a5=d2.eO(a0.h(0,"it"),new A.e(a,"it"),e0,e)
if(!a4){B.a.i(r,a5)
B.a.i(q,a5)}break
case"sh":d2.a_(a0,a,B.aW)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.m(new A.e(a,d4),d5)
if(a0.h(0,d6)==null)d2.m(new A.e(a,d6),"Missing path data")
a6=e0.ec(a0.h(0,d6),new A.e(a,d6))
if(J.l(a0.h(0,d4),3)&&!a6.e)a6=new A.ah(a6.b,a6.c,a6.d,!0)
if(!a4)B.a.i(r,new A.D(a6))
break
case"rc":case"el":d2.a_(a0,a,B.b0)
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.m(new A.e(a,d4),d5)
a7=d2.b3(a0.h(0,"p"),new A.e(a,"p"),2,A.f([0,0],k),!0)
a8=d2.b3(a0.h(0,"s"),new A.e(a,"s"),2,A.f([0,0],k),!0)
a9=d2.R(a0.h(0,d7),new A.e(a,d7),1,A.f([0],k))
d2.ak(8,a)
if(!a4)B.a.i(r,new A.D(new A.aL(J.l(a1,"el"),J.l(a0.h(0,d4),3),a7,a8,a9)))
break
case"sr":d2.a_(a0,a,B.aZ)
b0=a0.h(0,"sy")
if(b0==null)b0=1
b=J.aD(b0)
if(!b.N(b0,1)&&!b.N(b0,2))d2.m(new A.e(a,"sy"),"PolyStar type "+A.E(b0))
if(a0.h(0,d4)!=null&&!J.l(a0.h(0,d4),1)&&!J.l(a0.h(0,d4),2)&&!J.l(a0.h(0,d4),3))d2.m(new A.e(a,d4),d5)
b1=d2.R(a0.h(0,"pt"),new A.e(a,"pt"),1,A.f([5],k))
a7=d2.b3(a0.h(0,"p"),new A.e(a,"p"),2,A.f([0,0],k),!0)
b2=d2.R(a0.h(0,d7),new A.e(a,d7),1,A.f([0],k))
b3=d2.R(a0.h(0,"or"),new A.e(a,"or"),1,A.f([0],k))
b4=d2.R(a0.h(0,"os"),new A.e(a,"os"),1,A.f([0],k))
if(b.N(b0,1))b5=a0.h(0,"ir")!=null?d2.R(a0.h(0,"ir"),new A.e(a,"ir"),1,A.f([0],k)):$.Y()
else b5=d3
if(b.N(b0,1))b6=a0.h(0,"is")!=null?d2.R(a0.h(0,"is"),new A.e(a,"is"),1,A.f([0],k)):$.Y()
else b6=d3
d2.ak(12,a)
if(!a4)B.a.i(r,new A.D(new A.aV(b.N(b0,1),J.l(a0.h(0,d4),3),b1,a7,b2,b3,b4,b5,b6)))
break
case"tm":d2.a_(a0,a,B.b2)
b7=a0.h(0,"m")
if(b7==null)b7=1
b=J.aD(b7)
if(!b.N(b7,1)&&!b.N(b7,2))d2.m(new A.e(a,"m"),"Trim mode")
a2=A.f([],s)
b8=new A.c1(a2,d2.R(a0.h(0,"s"),new A.e(a,"s"),1,A.f([0],k)),d2.R(a0.h(0,"e"),new A.e(a,"e"),1,A.f([100],k)),d2.R(a0.h(0,"o"),new A.e(a,"o"),1,A.f([0],k)),b.N(b7,2),A.B(j,i))
if(!a4){b9=A.f([],h)
new A.hI(d2,a,b9).$1(r)
B.a.aG(a2,new A.a_(b9,g.a(new A.hG()),f))
for(c0=0;c0<b9.length;++c0)b9[c0].a=new A.aM(b8,c0)}d2.ak(1,a)
break
case"fl":case"st":case"gf":case"gs":d2.a_(a0,a,B.aN)
b=J.aD(a1)
c1=b.N(a1,"st")||b.N(a1,"gs")
if(c1)d2.y=!0
c2=c1?d2.i6(a0.h(0,d4),new A.e(a,d4)):d3
c3=a0.h(0,d7)
if(c3==null)c3=1
a2=J.aD(c3)
if(!a2.N(c3,1)&&!a2.N(c3,2))d2.m(new A.e(a,d7),"Fill rule")
c4=a0.h(0,"lc")
if(c4==null)c5=1
else c5=A.o(c4)?c4:d3
c4=a0.h(0,"lj")
if(c4==null)c6=1
else c6=A.o(c4)?c4:d3
if(c5==null||c5<1||c5>3||c6==null||c6<1||c6>3)d2.m(a,"Stroke cap/join")
c7=a0.h(0,"c")==null?$.kk():d2.ja(a0.h(0,"c"),new A.e(a,"c"),3,B.a7,!0)
c8=a0.h(0,"o")==null?$.aP():d2.R(a0.h(0,"o"),new A.e(a,"o"),1,B.v)
if(!c1&&a0.h(0,"w")==null)c9=$.cB()
else c9=a0.h(0,"w")==null?$.cB():d2.R(a0.h(0,"w"),new A.e(a,"w"),1,B.a8)
if(!a4){d2.ak(r.length+2,a)
a2=a2.N(c3,2)
c4=a0.h(0,"ml")
if(c4==null)c4=4
c4=d2.a0(c4,new A.e(a,"ml"))
b=b.N(a1,"gf")||b.N(a1,"gs")?d2.ip(a0,a):d3
a0=r.length
if(a0===1){if(0>=a0)return A.a(r,0)
a0=r[0]}else if(a0===0)a0=B.w
else{a0=A.af(r,l)
a0.$flags=1
a0=a0}d0=c1?1:0
B.a.i(q,new A.as(a0,c7,c8,c9,d0|(a2?2:0)|(c5&3)<<2|(c6&3)<<4,c4,b,c2))}else d2.ak(2,a)
break
case"mm":d2.a_(a0,a,B.aX)
b=a0.h(0,"mm")
if(b==null)b7=1
else b7=A.o(b)?b:d3
if(b7==null||b7<1||b7>5)d2.m(new A.e(a,"mm"),"Shape op mm mode "+A.E(a0.h(0,"mm")))
if(!a4&&r.length!==0){d2.ak(r.length+1,a)
d1=A.af(new A.dP(r,o.a(new A.hH()),n),m)
B.a.k(r)
b=d1.length
if(b===1){if(b7!==3)B.a.i(r,B.a.gaL(d1))}else if(b>1)B.a.i(r,new A.D(new A.aB(d1,b7)))}else{if(a4)B.a.k(r)
d2.ak(1,a)}break
default:d2.m(new A.e(a,"ty"),"Shape op "+A.E(a1))}}s=d==null?$.bJ():d
a5=new A.O(A.kO(r),A.kN(q),s)
if(e1===0)A.ma(a5)
return a5},
iq(a,b,c){return this.eO(a,b,c,0)},
i6(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(a==null)return null
if(!t.j.b(a))j.m(b,"Expected dash array")
s=A.f([],t.d)
for(r=t.t,q=t.P,p=null,o=0;n=J.I(a),o<n.gp(a);++o){m=new A.e(b,o)
n=n.h(a,o)
if(!q.b(n))j.m(new A.e(b,o),"Expected object")
j.a_(n,m,B.b1)
l=j.R(n.h(0,"v"),new A.e(m,"v"),1,A.f([0],r))
k=n.h(0,"n")
n=J.aD(k)
if(n.N(k,"o")){if(p!=null)j.m(m,"Duplicate dash offset")
p=l}else if(n.N(k,(s.length&1)===0?"d":"g"))B.a.i(s,l)
else j.m(new A.e(m,"n"),"Expected alternating dash/gap")}r=s.length
if(r===0)return null
if((r&1)===1)B.a.i(s,B.a.gaH(s))
return A.kK(s,p==null?$.Y():p)},
ip(a,b){var s,r,q,p,o,n,m,l,k=this
t.P.a(a)
s=k.aP(0,a.h(0,"g"),new A.e(b,"g"))
k.a_(s,new A.e(b,"g"),B.b4)
r=s.h(0,"p")
r=A.o(r)?r:null
if(r==null||r<=0)k.m(new A.e(new A.e(b,"g"),"p"),"Invalid gradient stop count")
q=t.t
p=k.j9(s.h(0,"k"),new A.e(new A.e(b,"g"),"k"),-1,A.f([],q),new A.hF(k,r))
if(!J.l(a.h(0,"t"),1)&&!J.l(a.h(0,"t"),2))k.m(new A.e(b,"t"),"Gradient type")
o=k.b3(a.h(0,"s"),new A.e(b,"s"),2,A.f([0,0],q),!0)
n=k.b3(a.h(0,"e"),new A.e(b,"e"),2,A.f([0,0],q),!0)
m=J.l(a.h(0,"t"),2)
l=a.h(0,"h")==null?null:k.R(a.h(0,"h"),new A.e(b,"h"),1,A.f([0],q))
return A.kM(r,p,o,n,m,l,a.h(0,"a")==null?null:k.R(a.h(0,"a"),new A.e(b,"a"),1,A.f([0],q)))},
bm(a,b,c,d,e,f,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.bd.a(d)
t.Y.a(f)
t.e.a(e)
if(a==null){s=g.CW
if(s!=null){r=d.length
if(r===1){if(0>=r)return A.a(d,0)
return s.bs(d[0],a0)}if(r===2){if(0>=r)return A.a(d,0)
q=d[0]
if(1>=r)return A.a(d,1)
return s.cB(q,d[1],a0)}if(r===3){if(0>=r)return A.a(d,0)
q=d[0]
if(1>=r)return A.a(d,1)
p=d[1]
if(2>=r)return A.a(d,2)
return s.cC(q,p,d[2],a0)}}return a0?A.m7(d,!0):A.oR(d)}if(a instanceof A.cJ){o=a.a
n=a.c
m=a.b}else{l=g.aP(0,a,b)
g.a_(l,b,B.L)
o=l.h(0,"a")
n=l.h(0,"x")
m=l.h(0,"k")}if(o!=null){r=J.aD(o)
r=!r.N(o,0)&&!r.N(o,1)}else r=!1
if(r)g.m(new A.e(b,"a"),"Invalid animated flag")
if(n!=null&&!J.l(n,""))g.m(new A.e(b,"x"),"Expressions")
k=new A.e(b,"k")
r=t.j.b(m)
j=!1
if(r){q=J.I(m)
if(q.gb7(m)){if(!(q.gab(m) instanceof A.bP&&t.a8.a(q.gab(m)).a!=null))q=q.gab(m) instanceof A.C&&J.v(q.gab(m),"t")!=null
else q=!0
j=q}}if(!J.l(o,1)&&!j){if(f==null&&c<=3){s=g.CW
if(s==null)s=g.CW=A.kS()
if(r){r=J.I(m)
if(r.gp(m)<c)g.m(k,"Expected "+c+" components")
if(c===1){r=s.bs(g.av(r.h(m,0),k,0),a0)
return r}else if(c===2){i=g.av(r.h(m,0),k,0)
h=g.av(r.h(m,1),k,1)
if(r.gp(m)>2&&g.a0(r.h(m,2),k)!==a2)g.m(k,"Non-planar component")
r=s.cB(i,h,a0)
return r}else{r=s.cC(g.av(r.h(m,0),k,0),g.av(r.h(m,1),k,1),g.av(r.h(m,2),k,2),a0)
return r}}else{if(c!==1)g.m(k,"Expected "+c+" components")
r=s.bs(g.av(m,k,0),a0)
return r}}return new A.K(g.c_(m,k,c,a2,f,null,0,0),null,!1,a0)}if(!r||J.es(m))g.m(k,"Expected keyframes")
return g.hL(m,k,c,a2,a1,f,e,a0)},
R(a,b,c,d){return this.bm(a,b,c,d,null,null,!1,!1,0)},
b3(a,b,c,d,e){return this.bm(a,b,c,d,null,null,!1,e,0)},
ja(a,b,c,d,e){return this.bm(a,b,c,d,null,null,e,!1,0)},
j9(a,b,c,d,e){return this.bm(a,b,c,d,null,e,!1,!1,0)},
jc(a,b,c,d,e,f){return this.bm(a,b,c,d,e,f,!1,!1,0)},
jb(a,b,c,d,e){return this.bm(a,b,c,d,null,null,!1,!1,e)},
ca(a,b,c,d){var s
A.j(c)
if(b==null)return new Float32Array(c)
if(c!==d){s=a.a
s.toString
this.m(s,"Morph topology/component count changes")}return b},
c_(a,b,c,d,e,f,g,h){var s,r,q,p,o,n=this
t.Y.a(e)
if(e!=null)return e.$5(a,b,f,g,h)
if(f==null)s=new Float32Array(c)
else s=f
if(t.j.b(a)){r=J.I(a)
if(r.gp(a)<c)n.m(b,"Expected "+c+" components")
for(q=0;q<c;++q){p=g+q
o=n.av(r.h(a,q),b,q)
s.$flags&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(c===2&&r.gp(a)>2&&n.a0(r.h(a,2),b)!==d)n.m(b,"Non-planar component")}else{if(c!==1)n.m(b,"Expected "+c+" components")
r=n.av(a,b,0)
s.$flags&2&&A.d(s)
if(!(g>=0&&g<s.length))return A.a(s,g)
s[g]=r}return s},
hL(i4,i5,i6,i7,i8,i9,j0,j1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7=this,h8=null,h9="e",i0="Missing terminal keyframe",i1="Expected object",i2={},i3=t.j
i3.a(i4)
t.Y.a(i9)
t.e.a(j0)
s=J.bc(i4)
r=s.gaH(i4)
if(r instanceof A.bP){if(r.c!=null&&!J.l(r.d,1))h7.m(new A.e(new A.e(i5,s.gp(i4)-1),h9),i0)}else if(t.P.b(r)&&r.h(0,h9)!=null&&!J.l(r.h(0,"h"),1))h7.m(new A.e(new A.e(i5,s.gp(i4)-1),h9),i0)
q=s.gp(i4)
p=h7.cy
if(p==null||p.length<q){o=Math.max(16,q)
p=h7.cy=new Float64Array(o)}n=h7.db
m=q*3
if(n==null||n.length<m){o=Math.max(48,m)
n=h7.db=new Int32Array(o)}for(o=s.gM(i4),l=t.P,k=0;o.B();){j=o.gH()
if(j instanceof A.bP){if(j.c!=null)++k}else if(l.b(j))k=j.h(0,h9)!=null?k+1:k}i2.a=null
i=A.bh()
h=A.bh()
g=A.bh()
f=A.bh()
e=A.bh()
d=new A.hA(i2,h7,q)
for(o=2*q,c=n.$flags|0,b=q-1,a=p.$flags|0,a0=p.length,a1=q+k,a2=h7.a.a,a3=i6===2,a4=t.S,a5=t.K,a6=q,a7=!1,a8=0,a9=!1,b0=!0,b1=0,b2=0,b3=0;b3<s.gp(i4);++b3){b4=new A.e(i5,b3)
b5=s.h(i4,b3)
if(b5 instanceof A.bP){b6=b5.w
b7=b5.r
b8=b5.a
b9=b5.b
c0=b5.c
c1=b5.d
c2=b5.f
c3=b5.e}else{if(!l.b(b5))h7.m(b4,i1)
h7.a_(b5,b4,B.aQ)
b6=b5.h(0,"to")
b7=b5.h(0,"ti")
b8=b5.h(0,"t")
b9=b5.h(0,"s")
c0=b5.h(0,h9)
c1=b5.h(0,"h")
c2=b5.h(0,"o")
c3=b5.h(0,"i")}c4=b6==null
c5=!c4
if(c5)a7=h7.fC(b6,"to",i6,b4,i2.a,b3*4,d)?!0:a7
c6=b7==null
if(!c6)a7=h7.fC(b7,"ti",i6,b4,i2.a,b3*4+2,d)?!0:a7
if(c4!==c6)h7.m(b4,"Incomplete spatial tangents")
c7=h7.e3(b8,b4,"t")
c4=b3===0
if(!c4){c6=b3-1
if(!(c6>=0&&c6<a0))return A.a(p,c6)
c6=c7<=p[c6]}else c6=!1
if(c6)h7.m(b4,"Keyframe times must increase")
a&2&&A.d(p)
if(!(b3<a0))return A.a(p,b3)
p[b3]=c7
if(c4){if(b9==null)h7.m(b4,"Missing initial keyframe value")
c8=h7.c_(b9,new A.e(b4,"s"),i6,i7,i9,h8,0,0)
if(g.b!==g)A.k(A.eK(""))
g.b=c8
if(f.b!==f)A.k(A.eK(""))
c4=f.b=c8.length
if(a2)c6=c4>=32
else c6=!1
if(c6)c4=(c4+3&4294967292)>>>0
if(e.b!==e)A.k(A.eK(""))
e.b=c4
if(h.b!==h)A.k(A.eK(""))
c4=h.b=a1*c4
c9=h7.dx
if(c9!=null){c6=c9.length
c6=c6<c4}else c6=!0
if(c6){c4=Math.max(256,c4)
c9=h7.dx=new Float32Array(c4)}if(i.b!==i)A.k(A.eK(""))
i.b=c9
c4=f.b
if(c4===f)A.k(A.t(""))
B.e.v(c9,0,c4,c8)
c4=e.b
if(c4===e)A.k(A.t(""))
c6=f.b
if(c6===f)A.k(A.t(""))
if(typeof c4!=="number")return c4.aK()
if(typeof c6!=="number")return A.r(c6)
if(c4>c6){d0=i.b
if(d0===i)A.k(A.t(""))
J.dc(d0,c6,c4,0)}}else{c4=e.b
if(c4===e)A.k(A.t(""))
if(typeof c4!=="number")return A.r(c4)
d1=b3*c4
if(b9==null){c4=i.b
if(c4===i)A.k(A.t(""))
c6=f.b
if(c6===f)A.k(A.t(""))
if(typeof c6!=="number")return A.r(c6)
J.lt(c4,d1,d1+c6,c4,a8)}else{c4=i.b
if(c4===i)A.k(A.t(""))
c6=f.b
if(c6===f)A.k(A.t(""))
h7.c_(b9,new A.e(b4,"s"),i6,i7,i9,c4,d1,c6)}c4=e.b
if(c4===e)A.k(A.t(""))
c6=f.b
if(c6===f)A.k(A.t(""))
if(typeof c4!=="number")return c4.aK()
if(typeof c6!=="number")return A.r(c6)
if(c4>c6){d0=i.b
if(d0===i)A.k(A.t(""))
J.dc(d0,d1+c6,d1+c4,0)}}d2=J.l(c1,1)
d3=(d2?1:0)|8
if(c5)d3|=4
c4=e.b
if(c4===e)A.k(A.t(""))
if(typeof c4!=="number")return A.r(c4)
a8=b3*c4
if(c0!=null){d4=a6+1
d1=a6*c4
c4=i.b
if(c4===i)A.k(A.t(""))
c5=f.b
if(c5===f)A.k(A.t(""))
h7.c_(c0,new A.e(b4,h9),i6,i7,i9,c4,d1,c5)
c4=e.b
if(c4===e)A.k(A.t(""))
c5=f.b
if(c5===f)A.k(A.t(""))
if(typeof c4!=="number")return c4.aK()
if(typeof c5!=="number")return A.r(c5)
if(c4>c5){c6=i.b
if(c6===i)A.k(A.t(""))
J.dc(c6,d1+c5,d1+c4,0)}B.f.l(n,q+b3,d1)
d3=(d3|2)>>>0
a8=d1
a6=d4}else{c5=Math.min(b3+1,b)
B.f.l(n,q+b3,c5*c4)}c4=o+b3
c&2&&A.d(n)
c5=n.length
if(!(c4>=0&&c4<c5))return A.a(n,c4)
n[c4]=0
if(!d2&&c2!=null&&c3!=null){if(c2 instanceof A.b2){d5=c2.a
d6=c2.b}else{if(!l.b(c2))h7.m(new A.e(b4,"o"),i1)
d5=c2.h(0,"x")
d6=c2.h(0,"y")}if(c3 instanceof A.b2){d7=c3.a
d8=c3.b}else{if(!l.b(c3))h7.m(new A.e(b4,"i"),i1)
d7=c3.h(0,"x")
d8=c3.h(0,"y")}d9=h7.c0(d5,b4)
e0=h7.c0(d6,b4)
e1=h7.c0(d7,b4)
e2=h7.c0(d8,b4)
e3=Math.max(Math.max(d9,e0),Math.max(e1,e2))
c6=!1
if(e3!==1){d0=f.b
if(d0===f)A.k(A.t(""))
if(e3!==d0)c6=!(a3&&e3===3)}if(c6)h7.m(b4,"Easing component count")
c6=!0
if(d9===1||d9===e3)if(e0===1||e0===e3)if(e1===1||e1===e3)c6=!(e2===1||e2===e3)
if(c6)h7.m(b4,"Easing component mismatch")
if(i8){c6=f.b
if(c6===f)A.k(A.t(""))}else{c6=f.b
if(c6===f)A.k(A.t(""))
c6=Math.min(A.jJ(c6),1)}e4=Math.min(A.jJ(c6),e3)
e5=h7.cx
if(e5==null||e5.length<e4*4){c6=Math.max(8,e4*4)
e5=h7.cx=new Float64Array(c6)}for(c6=e5.$flags|0,d0=i3.b(d8),e6=i3.b(d7),e7=i3.b(d6),e8=i3.b(d5),e9=0;e9<e4;++e9){if(e8){f0=J.I(d5)
f0=f0.h(d5,f0.gp(d5)===1?0:e9)}else f0=d5
f1=B.d.G(A.eo(f0),0,1)
if(e7){f0=J.I(d6)
f0=f0.h(d6,f0.gp(d6)===1?0:e9)}else f0=d6
A.eo(f0)
if(e6){f2=J.I(d7)
f2=f2.h(d7,f2.gp(d7)===1?0:e9)}else f2=d7
f3=B.d.G(A.eo(f2),0,1)
if(d0){f2=J.I(d8)
f2=f2.h(d8,f2.gp(d8)===1?0:e9)}else f2=d8
A.eo(f2)
f4=e9*4
c6&2&&A.d(e5)
f5=e5.length
if(!(f4<f5))return A.a(e5,f4)
e5[f4]=f1
f6=f4+1
if(!(f6<f5))return A.a(e5,f6)
e5[f6]=f0
f6=f4+2
if(!(f6<f5))return A.a(e5,f6)
e5[f6]=f3
f6=f4+3
if(!(f6<f5))return A.a(e5,f6)
e5[f6]=f2
if(f1!==f0||f3!==f2)d3=(d3&4294967287)>>>0}if((d3&8)===0){if(e4>1){c6=e5.length
e9=1
for(;;){if(!(e9<e4)){f7=!0
break}f4=e9*4
if(!(f4<c6))return A.a(e5,f4)
d0=e5[f4]
if(0>=c6)return A.a(e5,0)
e6=!0
if(d0===e5[0]){d0=f4+1
if(!(d0<c6))return A.a(e5,d0)
d0=e5[d0]
if(1>=c6)return A.a(e5,1)
if(d0===e5[1]){d0=f4+2
if(!(d0<c6))return A.a(e5,d0)
d0=e5[d0]
if(2>=c6)return A.a(e5,2)
if(d0===e5[2]){d0=f4+3
if(!(d0<c6))return A.a(e5,d0)
d0=e5[d0]
if(3>=c6)return A.a(e5,3)
d0=d0!==e5[3]}else d0=e6}else d0=e6}else d0=e6
if(d0){f7=!1
break}++e9}if(f7)e4=1}for(c6=e5.length,e9=0;e9<e4;++e9){d0=e9*4
e6=d0+1
if(!(e6<c6))return A.a(e5,e6)
f8=e5[e6]
d0+=3
if(!(d0<c6))return A.a(e5,d0)
f9=e5[d0]
if(!isFinite(f8)||Math.abs(f8)>1e15||!isFinite(f9)||Math.abs(f9)>1e15)b0=!1}g0=h7.ay
if(g0==null){d0=new Float64Array(64)
g0=h7.ay=new A.fa(new A.df(d0),A.B(a4,a5),new DataView(new ArrayBuffer(8)))}if(e4===1){if(0>=c6)return A.a(e5,0)
d0=e5[0]
if(1>=c6)return A.a(e5,1)
e6=e5[1]
if(2>=c6)return A.a(e5,2)
e7=e5[2]
if(3>=c6)return A.a(e5,3)
g1=g0.h8(d0,e6,e7,e5[3])}else g1=g0.fF(e5,e4*4)
n[c4]=g1
d3=(d3|e4<<4)>>>0
if(e4>b1)b1=e4
if(g1>b2)b2=g1
a9=!0}}if(!(b3<c5))return A.a(n,b3)
n[b3]=d3}if(q===1)return new A.K(g.a1(),h8,!1,j1)
if(!a7){i2.a=null
g2=j0==null?h8:j0.$0()
if(g2==null)g2=!0
for(i3=n.length,g3=!1,b3=0;b3<q;++b3){if(!(b3<i3))return A.a(n,b3)
s=n[b3]
c&2&&A.d(n)
n[b3]=(s&4294967291)>>>0
if(b3<b&&(n[b3]&1)===0){g4=!1
if(g2){s=e.b
if(s===e)A.k(A.t(""))
if(typeof s!=="number")return A.r(s)
g5=b3*s
s=q+b3
if(!(s<i3))return A.a(n,s)
g6=n[s]
g7=0
for(;;){s=f.b
if(s===f)A.k(A.t(""))
if(typeof s!=="number")return A.r(s)
if(!(g7<s)){g4=!0
break}s=i.b
if(s===i)A.k(A.t(""))
s=J.v(s,g5+g7)
l=i.b
if(l===i)A.k(A.t(""))
if(s!==J.v(l,g6+g7))break;++g7}}if(g4)n[b3]=(n[b3]|1)>>>0
else g3=!0}}if(!g3){for(b3=0;b3<q;++b3){if(!(b3<i3))return A.a(n,b3)
s=n[b3]
c&2&&A.d(n)
n[b3]=s&15
s=o+b3
if(!(s>=0&&s<i3))return A.a(n,s)
n[s]=0}a9=!1
b0=!0
b1=0
b2=0}}g8=k===0&&b1<16&&B.c.O(b2,2)<8388608
if(g8){for(i3=n.length,b3=0;b3<q;++b3){if(!(b3<i3))return A.a(n,b3)
s=n[b3]
l=o+b3
if(!(l>=0&&l<i3))return A.a(n,l)
l=B.c.O(n[l],2)
c&2&&A.d(n)
n[b3]=(s&255|l<<8)>>>0}g9=q}else g9=m
h0=a9?h7.ay.a:$.kj()
h1=h7.ch
if(h1==null)h1=h7.ch=A.md(h0)
h2=h1.fH(p,q)
i3=i.a1()
s=h.a1()
if(a2){o=f.a1()
if(typeof o!=="number")return o.aB()
o=o>=32}else o=!1
h3=h1.fI(i3,s,o)
h4=h1.fE(n,g9)
i3=i2.a
h5=i3!=null?h1.fG(i3,q*4):-1
h6=A.lJ(i.a1(),0,h.a1())
i3=f.a1()
return new A.K(h8,A.lI(h1.a,g8,q,b0,h4,a2,e.a1(),h5,h2,h.a1(),h3,h6,i3),a2,j1)},
fC(a,b,c,d,e,f,g){var s,r,q,p,o,n=this
t.kj.a(g)
if(!t.j.b(a)||J.aa(a)<2)n.m(new A.e(d,b),"Invalid spatial tangent")
if(c!==2&&J.nF(a,new A.hP()))n.m(new A.e(d,b),"Spatial tangent on non-position")
s=J.I(a)
r=n.cA(s.h(a,0),d)
q=n.cA(s.h(a,1),d)
if(r===0&&q===0)return!1
p=e==null?g.$0():e
p.$flags&2&&A.d(p)
s=p.length
if(!(f<s))return A.a(p,f)
p[f]=r
o=f+1
if(!(o<s))return A.a(p,o)
p[o]=q
return!0},
c0(a,b){var s,r
if(!t.j.b(a)){this.a0(a,b)
return 1}for(s=J.bc(a),r=s.gM(a);r.B();)this.a0(r.gH(),b)
return s.gp(a)}}
A.hQ.prototype={
$1(a){var s,r,q
t.C.a(a)
s=a.k2
if(s===$){if(a.Q===0){r=a.f
r=r==null?null:r.gdX()
q=r===!0}else q=!0
a.k2!==$&&A.at()
s=a.k2=q}return s},
$S:15}
A.hR.prototype={
$1(a){var s=this
return t.C.a(a).bI(s.a,s.b,s.d,s.c)},
$S:15}
A.hD.prototype={
$2$dimensions(a,b){var s,r,q=this,p=new A.e(new A.e(q.b,"ef"),a),o=q.a,n=o.aP(0,J.v(q.c,a),p)
o.a_(n,p,B.K)
s=n.h(0,"ty")
r=q.d
if(!(a>=0&&a<r.length))return A.a(r,a)
if(!J.l(s,r[a])||n.h(0,"v")==null)o.m(p,"Invalid effect parameter")
return o.R(n.h(0,"v"),new A.e(p,"v"),b,A.f([],t.t))},
$1(a){return this.$2$dimensions(a,1)},
$S:32}
A.hE.prototype={
$2(a,b){var s,r=this.b.$1(a)
if(r.a!=null){s=r.q(0)
if(0>=s.length)return A.a(s,0)
s=s[0]!==b}else s=!0
if(s)this.a.m(new A.e(new A.e(new A.e(this.c,"ef"),a),"v"),"Unsupported effect parameter value")},
$S:4}
A.hB.prototype={
$1(a){return J.l(J.v(a,"ind"),this.a)},
$S:8}
A.hC.prototype={
$1(a){return J.l(J.v(a,"ind"),this.a)},
$S:8}
A.hJ.prototype={
$2(a,b){var s=this.a,r=this.c,q=s.R(this.b.h(0,a),new A.e(r,a),1,A.f([b],t.t))
if(q.a==null)s.m(new A.e(r,a),"Animated Inner Shadow")
s=q.q(0)
if(0>=s.length)return A.a(s,0)
return s[0]},
$S:22}
A.hL.prototype={
$5(c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this,b7="Number exceeds float32 range",b8="Invalid path topology",b9=t.j,c0=!1
if(b9.b(c1)){s=J.I(c1)
if(s.gp(c1)===1)c0=s.gab(c1) instanceof A.bO||s.gab(c1) instanceof A.C}if(c0)c1=J.nL(c1)
c0=c1 instanceof A.bO
if(c0){r=c1.a
q=c1.b
p=c1.c
o=c1.d}else{s=b6.b
n=s.aP(0,c1,c2)
s.a_(n,c2,B.aO)
r=n.h(0,"c")
q=n.h(0,"v")
p=n.h(0,"i")
o=n.h(0,"o")}if(!A.bl(r))b6.b.m(new A.e(c2,"c"),"Expected closed flag")
s=b6.a
m=s.b
if(m==null){s.b=r
m=r}if(r!==m)s.c=!0
m=c2.a
l=m==null?null:m.b
if(A.o(l))m=s.c||s.a!=null
else m=!1
if(m){m=b6.c
k=m instanceof A.cJ?b9.a(m.b):b9.a(J.v(m,"k"))
j=s.a
if(j==null){m=J.aa(k)*2
i=s.a=new Uint8Array(m)
s=s.b
s.toString
h=s?1:2
for(g=0;g<l;++g){s=g*2
if(!(s<m))return A.a(i,s)
i[s]=h}if(c2.b==="e"){s=l*2
if(!(s>=0&&s<m))return A.a(i,s)
i[s]=h}j=i}s=c2.b==="e"?1:0
s=l*2+s
m=r?1:2
j.$flags&2&&A.d(j)
if(!(s>=0&&s<j.length))return A.a(j,s)
j[s]=m}if(c0&&c1.z>=0){f=c1.z
b9=b6.b
e=b9.ca(c2,c3,f*6,c5)
c0=c1.e
c0.toString
s=c1.r
s.toString
d=c1.x
c=c1.f
b=c1.w
a=c1.y
for(m=c0.length,a0=s.length,a1=d.length,a2=0;a2<f;++a2){a3=a2*2
a4=c4+a2*6
a5=c+a3
if(!(a5<m))return A.a(c0,a5)
a6=c0[a5];++a5
if(!(a5<m))return A.a(c0,a5)
a7=c0[a5]
a5=b+a3
if(!(a5<a0))return A.a(s,a5)
a8=s[a5];++a5
if(!(a5<a0))return A.a(s,a5)
a9=s[a5]
a5=a+a3
if(!(a5<a1))return A.a(d,a5)
b0=d[a5];++a5
if(!(a5<a1))return A.a(d,a5)
b1=d[a5]
if(!isFinite(a6)||!isFinite(a7)||!isFinite(a8)||!isFinite(a9)||!isFinite(b0)||!isFinite(b1))b9.m(c2,b7)
e.$flags&2&&A.d(e)
a5=e.length
if(!(a4>=0&&a4<a5))return A.a(e,a4)
e[a4]=a6
b2=a4+1
if(!(b2<a5))return A.a(e,b2)
e[b2]=a7
b2=a4+2
if(!(b2<a5))return A.a(e,b2)
e[b2]=a8
b2=a4+3
if(!(b2<a5))return A.a(e,b2)
e[b2]=a9
b2=a4+4
if(!(b2<a5))return A.a(e,b2)
e[b2]=b0
b2=a4+5
if(!(b2<a5))return A.a(e,b2)
e[b2]=b1}return e}if(q instanceof A.aw&&p instanceof A.aw&&o instanceof A.aw){f=q.c
if(f!==p.c||f!==o.c)b6.b.m(c2,b8)
b9=b6.b
e=b9.ca(c2,c3,f*6,c5)
b3=q.a
b4=p.a
d=o.a
c=q.b
b=p.b
a=o.b
for(c0=b3.length,s=b4.length,m=d.length,a2=0;a2<f;++a2){a3=a2*2
a4=c4+a2*6
a0=c+a3
if(!(a0<c0))return A.a(b3,a0)
a6=b3[a0];++a0
if(!(a0<c0))return A.a(b3,a0)
a7=b3[a0]
a0=b+a3
if(!(a0<s))return A.a(b4,a0)
a8=b4[a0];++a0
if(!(a0<s))return A.a(b4,a0)
a9=b4[a0]
a0=a+a3
if(!(a0<m))return A.a(d,a0)
b0=d[a0];++a0
if(!(a0<m))return A.a(d,a0)
b1=d[a0]
if(!isFinite(a6)||!isFinite(a7)||!isFinite(a8)||!isFinite(a9)||!isFinite(b0)||!isFinite(b1))b9.m(c2,b7)
e.$flags&2&&A.d(e)
a0=e.length
if(!(a4>=0&&a4<a0))return A.a(e,a4)
e[a4]=a6
a1=a4+1
if(!(a1<a0))return A.a(e,a1)
e[a1]=a7
a1=a4+2
if(!(a1<a0))return A.a(e,a1)
e[a1]=a8
a1=a4+3
if(!(a1<a0))return A.a(e,a1)
e[a1]=a9
a1=a4+4
if(!(a1<a0))return A.a(e,a1)
e[a1]=b0
a1=a4+5
if(!(a1<a0))return A.a(e,a1)
e[a1]=b1}return e}c0=!0
if(b9.b(q))if(b9.b(p))if(b9.b(o)){b9=J.I(q)
b9=b9.gp(q)!==J.aa(p)||b9.gp(q)!==J.aa(o)}else b9=c0
else b9=c0
else b9=c0
if(b9)b6.b.m(c2,b8)
b9=J.I(q)
c0=b6.b
e=c0.ca(c2,c3,b9.gp(q)*6,c5)
b5=new A.hM(c0,c2,e)
for(a2=0;a2<b9.gp(q);++a2){a4=c4+a2*6
b5.$2(b9.h(q,a2),a4)
b5.$2(J.v(p,a2),a4+2)
b5.$2(J.v(o,a2),a4+4)}return e},
$S:16}
A.hM.prototype={
$2(a,b){var s,r,q,p,o,n,m=this
if(!t.j.b(a)||J.aa(a)!==2)m.a.m(m.b,"Expected 2D path point")
s=m.c
r=m.a
q=J.I(a)
p=m.b
o=r.cA(q.h(a,0),p)
s.$flags&2&&A.d(s)
n=s.length
if(!(b>=0&&b<n))return A.a(s,b)
s[b]=o
o=b+1
p=r.cA(q.h(a,1),p)
if(!(o<n))return A.a(s,o)
s[o]=p},
$S:36}
A.hK.prototype={
$0(){return!this.a.c},
$S:9}
A.hI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this,j=t.u
for(s=J.bK(j.a(a)),r=k.a,q=k.b,p=k.c,o=t.n,n=t.o,m=t.j;s.B();){l=s.gH()
r.ak(1,q)
if(l instanceof A.D)B.a.i(p,l)
if(l instanceof A.O){l=l.a
k.$1(m.b(l)?j.a(l):A.f([o.a(l)],n))}}},
$S:10}
A.hG.prototype={
$1(a){return t.kx.a(a).a},
$S:39}
A.hH.prototype={
$1(a){t.n.a(a)
return!(a instanceof A.O)||a.gjS()},
$S:3}
A.hO.prototype={
$1(a){var s,r,q,p,o
t.u.a(a)
for(s=this.a,r=0;r<a.length;++r){q=a[r]
if(q instanceof A.D){p=q.a
while(p instanceof A.D)p=p.a
B.a.l(a,r,p)
q=p}o=s.b
if(o===s)A.k(A.t(""))
o.$1(q)}},
$S:10}
A.hN.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.n.a(a)
if(!h.a.i(0,a))return
A:{s=a instanceof A.O
r=s?a:null
if(s){s=h.b
r.e9(s.a1())
q=t.p
p=r.b
o=t.j.b(p)
n=t.R
m=0
for(;;){if(!(m<(o?p.length:1)))break
if(o){n.a(p)
if(!(m<p.length))return A.a(p,m)
l=p[m]}else{q.a(p)
l=p}if(l instanceof A.as){k=s.b
if(k===s)A.k(A.t(""))
l.e9(k)}else if(l instanceof A.O){k=s.b
if(k===s)A.k(A.t(""))
k.$1(l)}++m}break A}s=a instanceof A.aB
j=s?a:null
if(s){h.c.$1(j.a)
break A}s=a instanceof A.aM
i=s?a:null
if(s)h.c.$1(i.a.a)}},
$S:41}
A.hF.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=this
if(t.j.b(a)){s=J.I(a)
r=k.b*4
s=s.gp(a)<r||(s.gp(a)-r&1)===1}else s=!0
if(s)k.a.m(b,"Invalid gradient stops")
s=k.a
r=J.I(a)
q=s.ca(b,c,r.gp(a),e)
for(p=k.b,o=0;o<r.gp(a);++o){n=s.av(r.h(a,o),b,o)
if(o<p*4&&B.c.a7(o,4)!==0){m=A.c3(n)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}l=d+o
q.$flags&2&&A.d(q)
if(!(l>=0&&l<q.length))return A.a(q,l)
q[l]=n}return q},
$S:16}
A.hA.prototype={
$0(){var s,r=this.b,q=r.dy,p=this.c*4
if(q==null||q.length<p){s=Math.max(64,p)
q=r.dy=new Float32Array(s)}else B.e.au(q,0,p,0)
return this.a.a=q},
$S:17}
A.hP.prototype={
$1(a){return!J.l(a,0)},
$S:8}
A.jp.prototype={
$1(a){var s=this,r=(s.a+a-s.b)/s.c
return r>=s.d&&r<s.e},
$S:43}
A.ja.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:18}
A.jn.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:18}
A.jo.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=B.d.X(m.a+a*m.b-m.c),k=Math.max(m.d,l-1),j=Math.min(m.e-1,l+1)
for(s=m.f,r=m.r,q=r.$flags|0,p=k;p<=j;++p){o=s.$1(p-1)
if(typeof o!=="number")return o.a6()
n=s.$1(p)
if(typeof n!=="number")return n.a6()
if(o<a!==n<a){q&2&&A.d(r)
if(!(p>=0&&p<r.length))return A.a(r,p)
r[p]=1}}},
$S:45}
A.hW.prototype={
dr(a,b,c,d,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
t.ez.a(d)
t.ja.a(a0)
s=t.P
if(s.b(a)){r=a.h(0,"x")
if(typeof r=="string"&&r.length!==0){if(a1){q=$.lk()
q=q.b.test(r)}else q=!1
if(q)return
for(q=d.length,p=c,o=0;o<q;++o){n=d[o]
p=A.o(n)?new A.e(p,n):new A.e(p,A.L(n))}if(e.iS(a,r,b,p,a0==null?new A.bX(t.gF):a0))return}for(q=a.gaw(),q=q.gM(q),m=e.a.a.b===B.p,l=t.j,k=t.E;q.B();){j=q.gH()
if(j!=="k")i=m&&d.length===0&&B.M.b4(0,j)
else i=!0
if(i)continue
h=a.h(0,j)
if(!s.b(h))i=!l.b(h)||k.b(h)
else i=!1
if(i)continue
B.a.i(d,j)
e.dr(h,b,c,d,a0,j==="ks"&&J.l(a.h(0,"ty"),"sh"))
if(0>=d.length)return A.a(d,-1)
d.pop()}}else{q=t.j
if(q.b(a)&&!t.E.b(a)){g=e.a.a.b===B.p&&d.length===1&&B.a.gaL(d)==="ef"
for(m=J.I(a),l=t.E,f=0;f<m.gp(a);++f){h=m.h(a,f)
if(g&&s.b(h)&&A.o(h.h(0,"ty"))&&A.mN(h)==null)continue
if(!s.b(h))k=!q.b(h)||l.b(h)
else k=!1
if(k)continue
B.a.i(d,f)
e.fA(h,b,c,d,a0)
if(0>=d.length)return A.a(d,-1)
d.pop()}}}},
jg(a,b,c,d){return this.dr(a,b,c,d,null,!1)},
fA(a,b,c,d,e){return this.dr(a,b,c,d,e,!1)},
iS(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
t.P.a(a0)
t.bF.a(a4)
if(!a4.i(0,a0))b.a.m(a3,"Cyclic expression reference")
try{i=$.nz()
if(i.b.test(a1)){a0.J(0,"x")
return!0}s=new A.e(a3,"x")
r=$.nx().h3(a1)
if(r==null)b.a.m(s,"Unsupported expression syntax")
q=a2
p=null
i=$.ll()
h=r.b
if(1>=h.length)return A.a(h,1)
h=h[1]
h.toString
h=i.fD(0,h)
h=new A.cN(h.a,h.b,h.c)
i=t.j
g=t.r
f=b.a
while(h.B()){e=h.d
o=e==null?g.a(e):e
d=o.b
if(1>=d.length)return A.a(d,1)
d=d[1]
d.toString
n=d
d=$.ny()
c=A.L(n)
m=d.b.test(c)?B.C.fV('"'+A.E(n)+'"',a):n
p=b.dl(q,"nm",A.L(m))
if(p==null)f.m(s,"Missing/ambiguous content reference")
q=i.a(i.b(p.h(0,"it"))?p.h(0,"it"):B.H)}l=null
i=r.b
if(2>=i.length)return A.a(i,2)
switch(i[2]){case"transform.scale":i=b.dl(q,"ty","tr")
l=i==null?a:i.h(0,"s")
break
case"transform.rotation":i=b.dl(q,"ty","tr")
l=i==null?a:i.h(0,"r")
break
default:i=p
l=i==null?a:J.v(i,"o")
break}k=l
j=f.aP(0,k,s)
if(j===a0){a0.J(0,"x")
return!0}b.fA(j,a2,s,A.f([],t.f),a4)
a0.k(0)
a0.aG(0,j)
return!1}finally{a4.J(0,a0)}},
dl(a,b,c){var s,r,q,p
for(s=J.bK(a),r=t.P,q=null;s.B();){p=s.gH()
if(!r.b(p)||!J.l(p.h(0,b),c))continue
if(q!=null)return null
q=p}return q}}
A.iP.prototype={
ec(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(a instanceof A.cJ)return h.a.d6(a,b)
m=h.a
s=m.aP(0,a,b)
l=h.d
k=l.h(0,s)
if(k!=null)return k
j=J.v(s,"x")
r=typeof j=="string"?$.lk().h3(j):null
if(r==null){m=m.d6(s,b)
l.l(0,s,m)
return m}q=new A.e(b,"x")
m.a_(s,b,B.L)
if(J.v(s,"a")!=null&&!J.l(J.v(s,"a"),0)&&!J.l(J.v(s,"a"),1))m.m(new A.e(b,"a"),"Invalid animated flag")
i=h.e
if(!i.i(0,s))m.m(q,"Cyclic path reference")
try{p=null
o=null
n=h.j2(r,q)
p=n.a
o=n.b
m=h.ec(p,o)
l.l(0,s,m)
return m}finally{i.J(0,s)}},
j2(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=a.b
if(1>=i.length)return A.a(i,1)
s=i[1]
s.toString
r=j.eW(j.b,s,j.c,b,"layer")
q=r.a
if(!J.l(q.h(0,"ty"),4))j.a.m(b,"Path reference needs a shape layer")
p=q.h(0,"shapes")
o=new A.e(r.b,"shapes")
s=$.ll()
if(2>=i.length)return A.a(i,2)
i=i[2]
i.toString
i=s.fD(0,i)
i=new A.cN(i.a,i.b,i.c)
s=t.r
while(i.B()){n=i.d
m=(n==null?s.a(n):n).b
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
l=j.eW(p,m,o,b,"content")
q=l.a
o=l.b
p=J.l(q.h(0,"ty"),"gr")?q.h(0,"it"):null
if(p!=null)o=new A.e(o,"it")}k=q.h(0,"ks")
if(!J.l(q.h(0,"ty"),"sh")||!t.P.b(k))j.a.m(b,"Path reference needs a B\xe9zier path")
return new A.T(k,new A.e(o,"ks"))},
eW(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(t.j.b(a)){for(s=J.I(a),r=t.P,q=this.a,p="Ambiguous "+e+" reference: "+b,o=null,n=0,m=0;m<s.gp(a);++m){l=s.h(a,m)
if(r.b(l)&&J.l(l.h(0,"nm"),b)){if(o!=null)q.m(d,p)
n=m
o=l}}if(o!=null)return new A.T(o,new A.e(c,n))}this.a.m(d,"Missing "+e+" reference: "+b)}}
A.hX.prototype={
jO(a){var s,r,q,p,o,n,m=this,l=m.dx,k=l.length,j=k-1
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
c1(b1,b2,b3,b4,b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=b1*6,b0=b9.b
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
l=b3}else{k=a8.c1(r,b2,b3,b4,b5,b6,b7,b8,b9,c0)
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
d&2&&A.d(s)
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
d&2&&A.d(s)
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
A.bk(b0,a7,l,m,n,o,p,q,c0)
b0=c0[0]
s.$flags&2&&A.d(s)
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
b0.$flags&2&&A.d(b0)
if(!(b1<b0.length))return A.a(b0,b1)
b0[b1]=j
return a9}}
A.hZ.prototype={
$2(a,b){var s,r
if(Math.abs(a-1)<1e-12&&Math.abs(b)<1e-12)return 0
s=this.a
r=s.length/2|0
if(r>=65535)return-1
B.a.i(s,a)
B.a.i(s,b)
return r},
$S:46}
A.i_.prototype={
$8(a,b,c,d,e,f,g,h){var s,r,q,p=this,o=Math.abs(c-1)<1e-12
if(o&&Math.abs(d)<1e-12&&Math.abs(e)<1e-12&&Math.abs(f-1)<1e-12&&Math.abs(g)<1e-12&&Math.abs(h)<1e-12)return a
s=o&&Math.abs(d)<1e-12&&Math.abs(e)<1e-12&&Math.abs(f-1)<1e-12
o=p.a
r=o.length
B.a.i(o,a)
q=b?3:1
if(s)q|=4
B.a.i(p.b,q)
B.a.i(p.c,0)
o=p.d
B.a.i(o,c)
B.a.i(o,d)
B.a.i(o,e)
B.a.i(o,f)
B.a.i(o,g)
B.a.i(o,h)
B.a.i(p.e,null)
return r},
$S:47}
A.hY.prototype={
$3(a,b,c){var s=this,r=s.a,q=r.length
B.a.i(r,a)
r=(b.y&2)!==0?4:0
B.a.i(s.b,r)
B.a.i(s.c,c)
r=s.d
B.a.i(r,1)
B.a.i(r,0)
B.a.i(r,0)
B.a.i(r,1)
B.a.i(r,0)
B.a.i(r,0)
B.a.i(s.e,b)
return q},
$S:48}
A.i5.prototype={
$2(a,b){A.bk(a,0,1,0,0,1,0,0,b)},
$S:49}
A.i4.prototype={
$5(a,b,c,d,e){var s=this.a,r=s.length
B.a.i(s,a)
s=this.b
B.a.i(s,b)
B.a.i(s,c)
B.a.i(s,d)
B.a.i(s,e)
return r},
$S:50}
A.i6.prototype={
$2(a,b){B.a.l(this.a,a*4+1,b)},
$S:4}
A.i0.prototype={
$8(c8,c9,d0,d1,d2,d3,d4,d5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=b5.a,b7=b5.b,b8=b5.c,b9=b5.d,c0=b5.e,c1=b5.f,c2=new A.i3(new A.ac(t.k),c9,b6,b7,b8,b9,c0,c1,d1),c3=b5.w,c4=b5.y,c5=b5.z,c6=new A.i1(b5.r,c3,b8,c0,b6,b7,b9,c1,d1,b5.x,c4,c5),c7=c8.w
for(s=c7.length-1,b6=b5.dy,b7=b5.fr,b8=b5.fx,b9=d4<16,c0=b5.cy,c1=b5.ay,r=b5.ch,q=b5.CW,p=b5.cx,o=d4+1,n=d4<<1,m=b5.db,l=b5.dx,k=b5.ax,j=b5.Q,i=b5.as,h=b5.at;s>=0;--s){if(!(s<c7.length))return A.a(c7,s)
g=c7[s]
f=!0
if(!g.e)if(!g.ch)f=g.b==null&&g.f==null
if(f)continue
e=c5.length
d=g.ay==null&&!g.gdU()&&g.Q===0&&g.as==null&&g.at==null
if(d&&g.f==null&&g.b!=null){f=g.a
c=f.e
b=255
if((f.y&32)===0){a=c.a==null
if(!a){f=c.q(0)
if(0>=f.length)return A.a(f,0)
b=B.c.G(B.d.D(A.aC(f[0])*255/100),0,255)
if(b===0)continue}}else a=!1
a0=j.length
f=g.c
B.a.i(j,f)
a1=g.d
B.a.i(i,a1)
B.a.i(h,a?c:null)
a2=c3.$5(0,a0,0,b,a?1:0)
a3=c2.$1(g)
a4=c5.length
a5=g.b
a5.toString
c6.$12(a5,a3,!1,1,0,0,1,0,0,1,0,d0&&g.gbG())
a5=c5.length
if(a5===a4){if(0>=a5)return A.a(c5,-1)
c5.pop()
B.a.sp(k,k.length-4)
if(0>=j.length)return A.a(j,-1)
j.pop()
if(0>=i.length)return A.a(i,-1)
i.pop()
if(0>=h.length)return A.a(h,-1)
h.pop()
continue}c4.$2(a2,a5)
if(d5){B.a.i(c1,f)
B.a.i(r,a1)
B.a.i(q,e)
B.a.i(p,c5.length)}continue}a6=g.f
if(d&&a6!=null&&g.b==null&&b9&&g.x==null&&g.w!==0&&!a6.gdX()&&g.gh5()){a7=1/g.w
a8=d2*a7
f=g.r
a9=(d3-f)*a7
b0=c0.$2(a8,a9)
if(b0>=0){a1=g.a
c=a1.e
b=255
if((a1.y&32)===0){a=c.a==null
if(!a){a1=c.q(0)
if(0>=a1.length)return A.a(a1,0)
b=B.c.G(B.d.D(A.aC(a1[0])*255/100),0,255)
if(b===0)continue}}else a=!1
a3=c2.$1(g)
b1=m.length
a1=g.c
B.a.i(l,a1)
a5=g.d
B.a.i(l,a5)
B.a.i(l,f)
B.a.i(l,a7)
f=a6.b
f===$&&A.J()
B.a.i(l,f)
f=a6.c
f===$&&A.J()
B.a.i(l,f)
B.a.i(m,a?c:null)
f=a?1:0
b2=c3.$5(5,b1,0,a3,(b<<8|n|f)>>>0)
b3=c5.length
b5.$8(a6,a3,d0&&g.gbG(),b0,a8,a9,o,!1)
f=c5.length
if(f===b3){if(0>=f)return A.a(c5,-1)
c5.pop()
B.a.sp(k,k.length-4)
B.a.sp(l,l.length-6)
if(0>=m.length)return A.a(m,-1)
m.pop()
continue}c3.$5(6,d4,0,0,0)
c4.$2(b2,c5.length)
if(d5){B.a.i(c1,a1)
B.a.i(r,a5)
B.a.i(q,e)
B.a.i(p,c5.length)}continue}}b4=b6.length
B.a.i(b6,g)
B.a.i(b7,c8)
B.a.i(b8,c9)
c3.$5(4,b4,0,0,0)
if(d5){B.a.i(c1,g.c)
B.a.i(r,g.d)
B.a.i(q,e)
B.a.i(p,c5.length)}}},
$S:51}
A.i3.prototype={
$1(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.a,b3=b2.h(0,b4)
if(b3!=null)return b3
if(!b4.gdV()){s=b1.b
b2.l(0,b4,s)
return s}r=b1.b
s=r!==-1
if(s){q=b1.c
if(!(r>=0&&r<q.length))return A.a(q,r)
p=(q[r]&2)!==0}else p=!0
if(b4.gbG()&&p){o=A.f([],t.h)
for(n=b4;n!=null;n=n.db)B.a.i(o,n)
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
if((d.y&8)===0){A.bk(d,0,l,j,i,h,g,f,s)
l=s[0]
j=s[1]
i=s[2]
h=s[3]
g=s[4]
f=s[5]}}s=b1.f.$8(-1,!0,l,j,i,h,g,f)
b2.l(0,b4,s)
return s}s=b4.db
r=s==null?r:b1.$1(s)
d=b4.a
s=d.y
if((s&8)!==0){b2.l(0,b4,r)
return r}if((s&1)!==0){s=b1.e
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
b2.l(0,b4,s)
return s}s=b1.f.$8(r,c,s[0],s[1],s[2],s[3],s[4],s[5])
b2.l(0,b4,s)
return s}s=b1.w.$3(r,d,b1.x)
b2.l(0,b4,s)
return s},
$S:52}
A.i1.prototype={
$12(a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5={},a6=a9.c,a7=a6.y,a8=-1
if((a7&32)===0){s=a6.e
if(s.a!=null){s=s.q(0)
if(0>=s.length)return A.a(s,0)
r=A.aC(s[0])
if(r<=0)return
q=b8*(r/100)
p=b9}else{o=a4.a
n=o.length
B.a.i(o,s)
a8=a4.b.$5(1,n,0,b9,0)
p=b9+1
q=b8}}else{p=b9
q=b8}a5.a=b0
a5.b=b1
a5.c=b2
a5.d=b3
a5.e=b4
a5.f=b5
a5.r=b6
a5.w=b7
m=c0&&(a7&1)!==0
if((a7&8)===0)if((a7&1)!==0){a7=a4.c
if(b1){A.bk(a6,0,b2,b3,b4,b5,b6,b7,a7)
a5.c=a7[0]
a5.d=a7[1]
a5.e=a7[2]
a5.f=a7[3]
a5.r=a7[4]
a5.w=a7[5]}else{a4.d.$2(a6,a7)
a5.c=a7[0]
a5.d=a7[1]
a5.e=a7[2]
a5.f=a7[3]
a5.r=a7[4]
a5.w=a7[5]
a5.b=!0}}else{if(b1){a7=b0!==-1
if(a7){s=a4.e
if(!(b0>=0&&b0<s.length))return A.a(s,b0)
l=(s[b0]&2)!==0}else l=!0
a7=l&&a7
s=a4.r
if(a7){k=b0*6
a7=a4.f
o=a7.length
if(!(k>=0&&k<o))return A.a(a7,k)
j=a7[k]
i=k+1
if(!(i<o))return A.a(a7,i)
h=a7[i]
i=k+2
if(!(i<o))return A.a(a7,i)
g=a7[i]
i=k+3
if(!(i<o))return A.a(a7,i)
f=a7[i]
i=k+4
if(!(i<o))return A.a(a7,i)
e=a7[i]
i=k+5
if(!(i<o))return A.a(a7,i)
d=s.$8(-1,!0,j*b2+g*b3,h*b2+f*b3,j*b4+g*b5,h*b4+f*b5,j*b6+g*b7+e,h*b6+f*b7+a7[i])
a5.a=d
a7=d}else{d=s.$8(b0,l,b2,b3,b4,b5,b6,b7)
a5.a=d
a7=d}a5.b=!1
a5.c=1
a5.e=a5.d=0
a5.f=1
a5.w=a5.r=0}else a7=b0
a5.a=a4.w.$3(a7,a6,a4.x)}a5.x=-2
c=new A.i2(a5,a4.e,a4.f,a4.r)
b=a9.gbO()
for(a=b.length-1,a7=a4.y,s=a4.b,o=q*255;a>=0;--a){if(!(a<b.length))return A.a(b,a)
a0=b[a]
if(a0 instanceof A.O)a4.$12(a0,a5.a,a5.b,a5.c,a5.d,a5.e,a5.f,a5.r,a5.w,q,p,m)
else if(a0 instanceof A.as){a1=B.c.G(B.d.X(o),0,255)
if(a1===0)continue
a2=a7.length
B.a.i(a7,a0)
a3=c.$0()
s.$5(3,a2,a3,a1,m?1:0)}}if(a8!==-1){s.$5(2,b9,0,0,0)
a4.z.$2(a8,a4.Q.length)}},
$S:53}
A.i2.prototype={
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
$S:1}
A.dW.prototype={
ac(a,b,c){var s
A.qz(c,t.K,"T","_copy")
s=c.a(this.b.kd(c.a(a),c.j("0()").a(b)))
return s},
L(a){var s=t.A
s.a(a)
if(a.a!=null)return a
return this.ac(a,new A.il(a),s)},
he(a){return(a.y&40)===40?$.bJ():this.ac(a,new A.im(this,a),t.cl)},
ej(a){var s=this,r=t.n
r.a(a)
if(a instanceof A.O)return s.cG(a)
if(a instanceof A.D)return s.ac(a,new A.ie(s,a),r)
if(a instanceof A.aM)return s.ac(a,new A.ig(s,a),r)
if(a instanceof A.aB)return s.ac(a,new A.ih(s,a),r)
if(a instanceof A.ah)return s.ac(a,new A.ii(s,a),r)
if(a instanceof A.aL)return s.ac(a,new A.ij(s,a),r)
if(a instanceof A.aV)return s.ac(a,new A.ik(s,a),r)
throw A.b(A.b5("Unknown compiled geometry"))},
jy(a){var s=t.p
s.a(a)
if(a instanceof A.O)return this.cG(a)
if(a instanceof A.as)return this.ac(a,new A.i8(this,a),s)
throw A.b(A.b5("Unknown compiled paint"))},
cG(a){return this.ac(a,new A.ia(this,a),t.ct)},
hk(a){return this.ac(a,new A.i9(this,a),t.iB)},
kr(a,b){return this.ac(b,new A.io(this,b),t.a9)},
js(a){return this.ac(a,new A.i7(this,a),t.oh)},
k7(a){var s=t.J
s.a(a)
return this.ac(a,new A.ic(this,a),s)},
e1(a){var s=t.C
s.a(a)
return this.ac(a,new A.ib(this,a),s)},
cH(a){return this.ac(a,new A.id(this,a),t.c)}}
A.il.prototype={
$0(){var s=this.a
return new A.K(s.a,s.b,s.c,s.f)},
$S:59}
A.im.prototype={
$0(){var s,r,q=null,p=this.a,o=this.b,n=p.L(o.a),m=p.L(o.b),l=p.L(o.c),k=p.L(o.d),j=p.L(o.e),i=o.f
i=i==null?q:p.L(i)
s=o.r
s=s==null?q:p.L(s)
r=o.w
r=r==null?q:p.L(r)
o=o.x
return A.j1(n,m,l,k,j,i,s,r,o==null?q:p.L(o))},
$S:60}
A.ie.prototype={
$0(){return new A.D(this.a.ej(this.b.a))},
$S:61}
A.ig.prototype={
$0(){var s=this.b
return new A.aM(this.a.kr(0,s.a),s.b)},
$S:62}
A.ih.prototype={
$0(){var s=this.b,r=s.a,q=A.a6(r),p=q.j("a_<1,F>")
r=A.af(new A.a_(r,q.j("F(1)").a(this.a.gbP()),p),p.j("al.E"))
r.$flags=1
return A.mf(r,s.b)},
$S:63}
A.ii.prototype={
$0(){var s=this.b
return new A.ah(this.a.L(s.b),s.c,s.d,s.e)},
$S:64}
A.ij.prototype={
$0(){var s=this.b,r=this.a
return new A.aL(s.b,s.c,r.L(s.d),r.L(s.e),r.L(s.f))},
$S:65}
A.ik.prototype={
$0(){var s,r=this.b,q=this.a,p=q.L(r.d),o=q.L(r.e),n=q.L(r.f),m=q.L(r.r),l=q.L(r.w),k=r.x
k=k==null?null:q.L(k)
s=r.y
q=s==null?null:q.L(s)
return new A.aV(r.b,r.c,p,o,n,m,l,k,q)},
$S:66}
A.i8.prototype={
$0(){var s,r,q,p,o=this.b,n=o.gaD(),m=this.a,l=A.a6(n),k=l.j("a_<1,F>")
n=A.af(new A.a_(n,l.j("F(1)").a(m.gbP()),k),k.j("al.E"))
n.$flags=1
l=m.L(o.b)
k=m.L(o.c)
s=m.L(o.d)
r=o.e
q=o.r
q=q==null?null:m.hk(q)
p=o.w
m=p==null?null:m.js(p)
return A.kT(n,l,k,s,(r&1)!==0,(r&2)!==0,r>>>2&3,r>>>4&3,o.f,m,q)},
$S:67}
A.ia.prototype={
$0(){var s,r,q,p=this.b,o=this.a,n=J.nN(p.gaD(),o.gbP(),t.n)
n=A.af(n,n.$ti.j("al.E"))
n.$flags=1
s=p.gfX()
r=A.a6(s)
q=r.j("a_<1,b7>")
s=A.af(new A.a_(s,r.j("b7(1)").a(o.gjx()),q),q.j("al.E"))
s.$flags=1
p=o.he(p.c)
return new A.O(A.kO(n),A.kN(s),p)},
$S:103}
A.i9.prototype={
$0(){var s,r=this.b,q=this.a,p=q.L(r.c),o=q.L(r.d),n=q.L(r.e),m=r.f
m=m==null?null:q.L(m)
s=r.r
q=s==null?null:q.L(s)
return A.kM(r.a,p,o,n,r.w,m,q)},
$S:69}
A.io.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a6(r),o=p.j("a_<1,F>")
r=A.af(new A.a_(r,p.j("F(1)").a(q.gbP()),o),o.j("al.E"))
return A.mk(r,q.L(s.b),q.L(s.c),q.L(s.d),s.e)},
$S:70}
A.i7.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a6(r),o=p.j("a_<1,K>")
r=A.af(new A.a_(r,p.j("K(1)").a(q.gko()),o),o.j("al.E"))
return A.kK(r,q.L(s.b))},
$S:71}
A.ic.prototype={
$0(){var s=this.a,r=this.b,q=r.a,p=s.L(q.b),o=s.L(r.c),n=r.e
s=n==null?null:s.L(n)
return A.p0(new A.ah(p,q.c,q.d,q.e),r.b,o,r.d,s)},
$S:72}
A.ib.prototype={
$0(){var s,r,q,p,o,n=null,m=this.a,l=this.b,k=m.he(l.a),j=l.b
j=j==null?n:m.cG(j)
s=l.f
s=s==null?n:m.cH(s)
r=l.x
r=r==null?n:m.L(r)
q=l.z
if(q==null)q=n
else{p=A.a6(q)
o=p.j("a_<1,an>")
q=A.af(new A.a_(q,p.j("an(1)").a(m.gk6()),o),o.j("al.E"))}p=l.at
p=p==null?n:new A.fc(m.L(p.a),m.L(l.at.b))
o=l.as
o=o==null?n:A.mc(o.a,o.b,o.c)
r=A.kP(k,j,l.c,l.d,l.e,l.Q,s,p,o,q,l.y,l.r,l.w,r,l.ax)
k=l.db
r.db=k==null?n:m.e1(k)
r.ch=l.ch
return r},
$S:73}
A.id.prototype={
$0(){var s,r,q,p,o=this.b,n=A.f7(o.a),m=o.b
m===$&&A.J()
n.b=m
m=o.c
m===$&&A.J()
n.c=m
m=o.d
m===$&&A.J()
n.d=m
m=o.e
m===$&&A.J()
n.e=m
m=o.f
m===$&&A.J()
n.f=m
n.x=o.x
n.y=o.y
m=n.w
o=o.w
s=this.a
r=A.a6(o)
B.a.aG(m,new A.a_(o,r.j("a5(1)").a(s.gk0()),r.j("a_<1,a5>")))
for(q=0;q<o.length;++q){p=o[q].ay
if(p!=null){if(!(q<m.length))return A.a(m,q)
m[q].ay=s.e1(p)}}return n},
$S:74}
A.bD.prototype={
gdW(){var s,r=!1
if(this.w){s=this.f
if(s!=null)if(s.a!=null){r=s.q(0)
if(0>=r.length)return A.a(r,0)
r=r[0]!==0}else r=!0}return r},
gI(){var s,r=this,q=!1
if(r.c.a!=null)if(r.d.a!=null)if(r.e.a!=null)if(r.w){s=r.f
s=s==null?null:s.a!=null
if(s!==!1){q=r.r
q=q==null?null:q.a!=null
q=q!==!1}}else q=!0
return q},
jP(a,b,c){var s,r,q,p,o=this.f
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
return new A.T(Math.cos(p)*r,Math.sin(p)*r)}}
A.D.prototype={
gI(){return this.a.gI()},
gai(){return this.a.gai()},
aj(a){return this.a.aj(a)},
$iF:1}
A.aM.prototype={
gI(){return this.a.gI()},
gai(){return this.a.gI()},
aj(a){var s=this.a.a,r=this.b
if(!(r<s.length))return A.a(s,r)
return s[r].aj(a)},
$iF:1}
A.c1.prototype={
gI(){var s,r=this,q=r.f
if(q===$){s=r.b.a!=null&&r.c.a!=null&&r.d.a!=null&&B.a.aY(r.a,new A.j2())
r.f!==$&&A.at()
q=r.f=s}return q}}
A.j2.prototype={
$1(a){return t.n.a(a).gai()},
$S:3}
A.cR.prototype={
gI(){var s,r=this,q=r.e
if(q===$){s=r.b.a!=null&&B.a.aY(r.a,new A.hS())
r.e!==$&&A.at()
q=r.e=s}return q}}
A.hS.prototype={
$1(a){return t.A.a(a).a!=null},
$S:75}
A.ay.prototype={
geV(){var s=this.z
if(s==null){s=new Float64Array(16)
s[10]=1
s[15]=1
this.z=s}return s},
cX(a){var s,r,q,p=this,o=p.at
if(o!==a)o=(p.y&1)!==0&&!isNaN(o)
else o=!0
if(o)return
p.at=a
s=p.a.q(a)
o=p.f
r=o==null
q=r||p.r==null?p.b.q(a):null
if(r)o=null
else{o=o.q(a)
if(0>=o.length)return A.a(o,0)
o=o[0]}if(o==null){if(0>=q.length)return A.a(q,0)
o=q[0]}r=s.length
if(0>=r)return A.a(s,0)
p.Q=o-s[0]
o=p.r
if(o==null)o=null
else{o=o.q(a)
if(0>=o.length)return A.a(o,0)
o=o[0]}if(o==null){if(1>=q.length)return A.a(q,1)
o=q[1]}if(1>=r)return A.a(s,1)
p.as=o-s[1]},
e2(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=null,a5=a3.at
if(a5!==a6)a5=(a3.y&1)!==0&&!isNaN(a5)
else a5=!0
if(a5)return a3.geV()
a3.at=a6
s=a3.geV()
r=a3.a.q(a6)
q=a3.b.q(a6)
p=a3.c.q(a6)
a5=a3.d.q(a6)
if(0>=a5.length)return A.a(a5,0)
o=a5[0]
a5=Math.abs(o)<0.00001
n=a5?1:Math.cos(o*3.141592653589793/180)
m=a5?0:Math.sin(o*3.141592653589793/180)
a5=p.length
if(0>=a5)return A.a(p,0)
l=p[0]/100
if(1>=a5)return A.a(p,1)
k=p[1]/100
s.$flags&2&&A.d(s)
s[0]=n*l
s[1]=m*l
s[4]=-m*k
s[5]=n*k
a5=a3.w
if(a5==null)j=a4
else{a5=a5.q(a6)
if(0>=a5.length)return A.a(a5,0)
a5=a5[0]
j=a5}if(j==null)j=0
if(j!==0){a5=a3.x
if(a5==null)a5=a4
else{a5=a5.q(a6)
if(0>=a5.length)return A.a(a5,0)
a5=a5[0]}i=(90-(a5==null?0:a5))*3.141592653589793/180
h=Math.cos(i)
g=Math.sin(i)
f=Math.tan(j*3.141592653589793/180)
a5=f*h
e=a5*g
d=1+e
c=-f*g*g
b=a5*h
a=1-e
s[0]=(n*d-m*c)*l
s[1]=(m*d+n*c)*l
s[4]=(n*b-m*a)*k
s[5]=(m*b+n*a)*k}a5=a3.f
if(a5==null)a5=a4
else{a5=a5.q(a6)
if(0>=a5.length)return A.a(a5,0)
a5=a5[0]}if(a5==null){if(0>=q.length)return A.a(q,0)
a5=q[0]}e=s[0]
a0=r.length
if(0>=a0)return A.a(r,0)
a1=r[0]
a2=s[4]
if(1>=a0)return A.a(r,1)
s[12]=a5-e*a1-a2*r[1]
a2=a3.r
if(a2==null)a5=a4
else{a5=a2.q(a6)
if(0>=a5.length)return A.a(a5,0)
a5=a5[0]}if(a5==null){if(1>=q.length)return A.a(q,1)
a5=q[1]}s[13]=a5-s[1]*r[0]-s[5]*r[1]
return s},
e7(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.y
if((b&8)!==0)return a
if((b&2)!==0){c.cX(a0)
b=c.Q
if(Math.abs(b)<0.00001&&Math.abs(c.as)<0.00001)b=a
else{s=c.as
s=new A.aK(a.a+b,a.b+s,a.c+b,a.d+s)
b=s}return b}r=c.e2(a0)
q=r[0]
p=r[1]
o=r[4]
n=r[5]
b=a.a
s=a.c
m=(b+s)*0.5
l=a.b
k=a.d
j=(l+k)*0.5
i=(s-b)*0.5
h=(k-l)*0.5
g=q*m+o*j+r[12]
f=p*m+n*j+r[13]
e=Math.abs(q)*i+Math.abs(o)*h
d=Math.abs(p)*i+Math.abs(n)*h
return new A.aK(g-e,f-d,g+e,f+d)},
kp(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.y
if((c&8)!==0){a3.$flags&2&&A.d(a3)
a3[0]=a
a3[1]=b
a3[2]=a0
a3[3]=a1
return}if((c&2)!==0){d.cX(a2)
c=d.Q
s=Math.abs(c)<0.00001&&Math.abs(d.as)<0.00001
r=a3.$flags|0
if(s){r&2&&A.d(a3)
a3[0]=a
a3[1]=b
a3[2]=a0
a3[3]=a1}else{r&2&&A.d(a3)
a3[0]=a+c
s=d.as
a3[1]=b+s
a3[2]=a0+c
a3[3]=a1+s}return}q=d.e2(a2)
p=q[0]
o=q[1]
n=q[4]
m=q[5]
l=(a+a0)*0.5
k=(b+a1)*0.5
j=(a0-a)*0.5
i=(a1-b)*0.5
h=p*l+n*k+q[12]
g=o*l+m*k+q[13]
f=Math.abs(p)*j+Math.abs(n)*i
e=Math.abs(o)*j+Math.abs(m)*i
a3.$flags&2&&A.d(a3)
a3[0]=h-f
a3[1]=g-e
a3[2]=h+f
a3[3]=g+e}}
A.an.prototype={
gI(){var s,r,q=this,p=q.f
if(p===$){s=!1
if(q.a.b.a!=null)if(q.c.a!=null){r=q.e
r=r==null?null:r.a!=null
r=r!==!1
s=r}p=q.f=s}return p},
gce(){if(!this.d){var s=this.b
s=s==="a"||s==="i"||s==="f"}else s=!1
return s}}
A.iB.prototype={
bp(a){var s=this.c
return 255-A.aU((255-(B.c.fk(s,a)&255))*(s>>>24))}}
A.fc.prototype={}
A.a5.prototype={
gdZ(){var s,r,q=this,p=null,o=q.dx
if(o===$){s=!1
if((q.a.y&16)!==0){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.b
r=r==null?p:r.gI()
if(r!==!1){r=q.at
if(r==null)r=p
else r=r.a.a!=null&&r.b.a!=null
if(r!==!1){r=q.db
r=r==null?p:r.gdZ()
if(r!==!1){r=q.z
r=r==null?p:B.a.aY(r,new A.iH())
r=r!==!1}else r=s}else r=s}else r=s
s=r}}q.dx!==$&&A.at()
o=q.dx=s}return o},
gI(){var s,r,q=this,p=q.dy
if(p===$){if(q.gdZ()){s=q.f
s=s==null?null:s.gI()
r=s!==!1}else r=!1
q.dy!==$&&A.at()
p=q.dy=r}return p},
fQ(a){var s,r=this,q=r.x
if(q!=null){q=q.q(a)
if(0>=q.length)return A.a(q,0)
q=q[0]
s=r.f.f
s===$&&A.J()
s=q*s
q=s}else q=(a-r.r)/r.w
return q},
bI(a,b,c,d){var s,r,q,p,o,n=this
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
if(!n.gdZ())return!1
s=n.f
if(s!=null){r=n.x
if(r!=null)return r.a!=null
r=n.w
if(r>0){o=n.r
return s.bI((a-o)/r,(b-o)/r,c,d)}o=n.r
return s.bI((b-o)/r,(a-o)/r,d,c)}return!0},
gdU(){var s,r=this,q=r.fr
if(q===$){s=r.z
s=s==null?null:B.a.aV(s,new A.iF())
r.fr!==$&&A.at()
q=r.fr=s===!0}return q},
gjT(){var s,r=this,q=r.fx
if(q===$){s=r.z
s=s==null?null:B.a.aY(s,new A.iG())
r.fx!==$&&A.at()
q=r.fx=s===!0}return q},
gbG(){var s,r,q=this,p=q.go
if(p===$){if((q.a.y&1)!==0){s=q.db
s=s==null?null:s.gbG()
r=s!==!1}else r=!1
q.go!==$&&A.at()
p=q.go=r}return p},
gh5(){var s,r,q=this,p=q.id
if(p===$){if((q.a.y&4)!==0){s=q.db
s=s==null?null:s.gh5()
r=s!==!1}else r=!1
q.id!==$&&A.at()
p=q.id=r}return p},
gdV(){var s,r,q=this,p=q.k1
if(p===$){if((q.a.y&8)!==0){s=q.db
s=s==null?null:s.gdV()
r=s===!0}else r=!0
q.k1!==$&&A.at()
p=q.k1=r}return p},
aA(a){var s,r,q,p,o,n,m,l,k=this,j=null
if(!k.cF(a))return j
if(k.f==null&&k.gI()&&!isNaN(k.k4))return k.k3
if(k.k4===a)return k.k3
k.k4=a
s=k.b
r=s==null?j:s.dA(a)
s=k.f
if(s!=null)r=A.d7(r,s.aA(k.fQ(a)))
if(r==null)return k.k3=null
s=k.z
if(s!=null)if(!(s.length===1&&B.a.gaL(s).gce())){s=k.z
s.toString
s=B.a.aY(s,new A.iI())}else s=!0
else s=!1
if(s){for(q=j,p=0;s=k.z,p<s.length;++p){o=s[p]
if(!o.d){s=o.b
s=s==="a"||s==="i"||s==="f"}else s=!1
if(s){s=o.a.aj(a)
if(s==null)n=j
else{m=o.e
if(m==null)m=j
else{m=m.q(a)
if(0>=m.length)return A.a(m,0)
m=m[0]}if(m==null)m=0
m=Math.max(0,m)
n=new A.aK(s.a-m,s.b-m,s.c+m,s.d+m)}if(n!=null)q=A.d7(q,n)}}if(q!=null){r=r.cE(q)
if(r.gS(0))return k.k3=null}}for(l=k;l!=null;l=l.db)r=l.a.e7(r,a)
return k.k3=r},
cF(a){var s,r=this
if(!r.e)s=(r.b!=null||r.f!=null)&&a>=r.c&&a<r.d
else s=!1
return s},
h9(a,b){var s=this.a.e.q(a)
if(0>=s.length)return A.a(s,0)
return B.c.G(B.d.D(b*A.aC(s[0])/100),0,255)},
bN(a){var s,r=this.z,q=!1
if(r!=null){s=r.length
if(s===1){if(0>=s)return A.a(r,0)
q=r[0].gce()}}if(q){if(0>=r.length)return A.a(r,0)
q=r[0].c.q(a)
if(0>=q.length)return A.a(q,0)
return B.c.G(B.d.X(A.my(q[0])*255/100),0,255)}return 255},
fY(a,b){return B.d.X(this.h9(a,b)*this.bN(a)/255)},
ir(a){var s,r,q,p=this.z
if(p==null||p.length===0)return!1
s=p.length
if(s===1){if(0>=s)return A.a(p,0)
s=p[0].gce()}else s=!1
if(s)return!1
for(r=0;r<p.length;++r){q=p[r]
if(q.b==="n")continue
s=q.c.q(a)
if(0>=s.length)return A.a(s,0)
if(A.aC(s[0])<100)return!0}return!1}}
A.iH.prototype={
$1(a){return t.J.a(a).gI()},
$S:5}
A.iF.prototype={
$1(a){return t.J.a(a).b!=="n"},
$S:5}
A.iG.prototype={
$1(a){t.J.a(a)
return a.b==="n"||a.gI()},
$S:5}
A.iI.prototype={
$1(a){t.J.a(a)
return a.b==="a"&&!a.d},
$S:5}
A.iA.prototype={}
A.O.prototype={
gaC(){var s=this.a
return t.j.b(s)?J.aa(s):1},
gaD(){var s=this.a
return t.j.b(s)?t.u.a(s):A.f([t.n.a(s)],t.o)},
gdB(){var s=this.b
return t.j.b(s)?s.length:1},
jz(a){var s=this.b
if(t.j.b(s)){t.R.a(s)
if(!(a<s.length))return A.a(s,a)
s=s[a]}else t.p.a(s)
return s},
gfX(){var s=this.b
return t.j.b(s)?t.R.a(s):A.f([t.p.a(s)],t.Q)},
e9(a){var s,r,q,p,o
t.oI.a(a)
s=this.a
if(t.j.b(s)){t.u.a(s)
for(r=J.I(s),q=0;q<r.gp(s);++q){p=r.h(s,q)
if(p instanceof A.D){o=p.a
while(o instanceof A.D)o=o.a
r.l(s,q,o)
p=o}a.$1(p)}}else{t.n.a(s)
if(s instanceof A.D){o=s.a
while(o instanceof A.D)o=o.a
this.a=o
p=o}else p=s
a.$1(p)}},
bi(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.gaC()
for(s=t.n,r=t.j,q=t.u,p=!1,o=!1,n=!0,m=!0,l=0;l<d;++l){k=e.a
j=r.b(k)?J.v(q.a(k),l):s.a(k)
if(!p)if(j instanceof A.O){if((j.d&1)===0)j.bi()
k=(j.d&2)!==0}else k=!0
else k=!1
if(k)p=!0
if(!o&&A.ct(j))o=!0
if(n&&!j.gI())n=!1
if(m&&!j.gai())m=!1}i=n&&(e.c.y&16)!==0
if(i){h=e.gdB()
s=e.b
q=t.p
r=r.b(s)
k=t.R
l=0
for(;;){if(!(l<h)){i=!0
break}if(r){k.a(s)
if(!(l<s.length))return A.a(s,l)
g=s[l]}else{q.a(s)
g=s}if(!g.gI()){i=!1
break}++l}}f=p?3:1
if(o)f|=4
if(i)f|=8
if(m&&(e.c.y&1)!==0)f|=16
e.d|=f},
gjS(){if((this.d&1)===0)this.bi()
return(this.d&2)!==0},
gI(){if((this.d&1)===0)this.bi()
return(this.d&8)!==0},
gai(){if((this.d&1)===0)this.bi()
return(this.d&16)!==0},
gbO(){var s=this.e
return s==null?this.e=this.eK():s},
eK(){var s,r,q,p,o,n,m,l=this,k=l.gdB()
if(k===0)return B.G
if(k===1){s=l.jz(0)
return s instanceof A.O&&(s.c.y&40)===40?s.gbO():l.gfX()}r=t.R.a(l.b)
for(q=r.length,p=null,o=0;o<k;++o){if(!(o<q))return A.a(r,o)
n=r[o]
if(n instanceof A.O&&(n.c.y&40)===40){if(p==null)p=B.a.hs(r,0,o)
m=n.e
B.a.aG(p,m==null?n.e=n.eK():m)}else if(p!=null)B.a.i(p,n)}return p==null?r:p},
geh(){var s,r,q=this,p=q.d
if((p&32)!==0)return q.f
q.d=p|32
s=q.gbO()
if(s.length!==1)return q.f=null
r=B.a.gaL(s)
A:{if(r instanceof A.as){p=r
break A}if(r instanceof A.O){p=r.geh()
break A}p=null
break A}return q.f=p},
eD(){var s=this.r
return s==null?this.r=new A.iA():s},
aj(a){var s,r,q,p,o,n,m,l=this,k=l.eD()
if(l.gai()&&!isNaN(k.f))return k.d
if(k.f===a)return k.d
k.f=a
s=l.gaC()
for(r=t.n,q=t.j,p=t.u,o=null,n=0;n<s;++n){m=l.a
o=A.d7(o,(q.b(m)?J.v(p.a(m),n):r.a(m)).aj(a))}if(o==null)return k.d=null
return k.d=l.c.e7(o,a)},
dA(a){var s,r,q,p,o,n,m,l,k,j=this,i=j.eD()
if(j.gI()&&!isNaN(i.r))return i.e
if(i.r===a)return i.e
i.r=a
s=j.c
r=s.e.q(a)
if(0>=r.length)return A.a(r,0)
if(A.aC(r[0])<=0)return i.e=null
q=j.gdB()
for(r=j.b,p=t.p,o=t.j.b(r),n=t.R,m=null,l=0;l<q;++l){if(o){n.a(r)
if(!(l<r.length))return A.a(r,l)
k=r[l]}else{p.a(r)
k=r}m=A.d7(m,k.dA(a))}if(m==null)return i.e=null
return i.e=s.e7(m,a)},
$ib7:1,
$iF:1}
A.aB.prototype={
gI(){var s,r=this,q=r.d
if(q===$){s=B.a.aY(r.a,new A.iL())
r.d!==$&&A.at()
r.d=s
q=s}return q},
gai(){var s,r=this,q=r.e
if(q===$){s=B.a.aY(r.a,new A.iK())
r.e!==$&&A.at()
r.e=s
q=s}return q},
aj(a){var s,r,q,p,o,n,m,l=this
if(l.gai()&&!isNaN(l.x))return l.w
if(l.x===a)return l.w
l.x=a
s=l.a
r=s.length
if(r===0)return l.w=null
if(r===1){q=l.b
if(q===3||q===4)s=null
else{if(0>=r)return A.a(s,0)
s=s[0].aj(a)}return l.w=s}q=l.b
if(q===3){if(0>=r)return A.a(s,0)
return l.w=s[0].aj(a)}if(q===4){if(0>=r)return A.a(s,0)
p=s[0].aj(a)
if(p==null)return l.w=null
for(o=1;o<s.length;++o){n=s[o].aj(a)
if(n==null)return l.w=null
p=p.cE(n)
if(p.a>=p.c||p.b>=p.d)return l.w=null}return l.w=p}for(m=null,o=0;o<s.length;++o)m=A.d7(m,s[o].aj(a))
return l.w=m},
$iF:1}
A.iL.prototype={
$1(a){return t.n.a(a).gI()},
$S:3}
A.iK.prototype={
$1(a){return t.n.a(a).gai()},
$S:3}
A.iz.prototype={}
A.dX.prototype={
gai(){return this.gI()},
kv(a,b){var s,r,q=this.a
if(q!=null){s=q.c
if(s!=null)r=this.gI()&&!isNaN(q.d)||q.d===a
else r=!1
if(r){r=s.a
b.$flags&2&&A.d(b)
b[0]=r
b[1]=s.b
b[2]=s.c
b[3]=s.d
return!0}}this.dz(a,b)
return!0},
aj(a){var s=this,r=s.a
if(r==null)r=s.a=new A.iz()
if(s.gI()&&!isNaN(r.d))return r.c
if(r.d===a)return r.c
r.d=a
return r.c=s.dw(a)},
$iF:1}
A.ah.prototype={
gI(){return this.b.a!=null},
dw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.b.q(a),f=g.length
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
if(h>q)q=h}return new A.aK(s,r,p,q)},
dz(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.b.q(a),f=g.length
if(f===0){b.$flags&2&&A.d(b)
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
if(h>q)q=h}b.$flags&2&&A.d(b)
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
gI(){return this.d.a!=null&&this.e.a!=null&&this.f.a!=null},
dw(a){var s,r,q,p=this.d.q(a),o=this.e.q(a),n=o.length
if(0>=n)return A.a(o,0)
s=Math.abs(o[0]*0.5)
if(1>=n)return A.a(o,1)
r=Math.abs(o[1]*0.5)
n=p.length
if(0>=n)return A.a(p,0)
q=p[0]
if(1>=n)return A.a(p,1)
n=p[1]
return new A.aK(q-s,n-r,q+s,n+r)},
dz(a,b){var s,r,q,p=this.d.q(a),o=this.e.q(a),n=o.length
if(0>=n)return A.a(o,0)
s=Math.abs(o[0]*0.5)
if(1>=n)return A.a(o,1)
r=Math.abs(o[1]*0.5)
n=p.length
if(0>=n)return A.a(p,0)
q=p[0]
b.$flags&2&&A.d(b)
b[0]=q-s
if(1>=n)return A.a(p,1)
b[1]=p[1]-r
b[2]=p[0]+s
b[3]=p[1]+r
return!0}}
A.aV.prototype={
gI(){var s,r=this,q=!1
if(r.d.a!=null)if(r.e.a!=null)if(r.f.a!=null)if(r.r.a!=null)if(r.w.a!=null){s=r.x
s=s==null?null:s.a!=null
if(s!==!1){q=r.y
q=q==null?null:q.a!=null
q=q!==!1}}return q},
dw(a){var s,r,q,p=this,o=p.e.q(a),n=p.r.q(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.w.q(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.b){n=p.x
if(n==null)n=null
else{n=n.q(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.y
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
return new A.aK(s-r,n-r,s+r,n+r)},
dz(a,b){var s,r,q,p=this,o=p.e.q(a),n=p.r.q(a)
if(0>=n.length)return A.a(n,0)
n=n[0]
s=p.w.q(a)
if(0>=s.length)return A.a(s,0)
r=Math.abs(n)*(1+Math.abs(s[0]*0.01)*0.5)
if(p.b){n=p.x
if(n==null)n=null
else{n=n.q(a)
if(0>=n.length)return A.a(n,0)
n=n[0]}if(n==null)n=0
s=p.y
if(s==null)s=null
else{s=s.q(a)
if(0>=s.length)return A.a(s,0)
s=s[0]}if(s==null)s=0
q=Math.abs(n)*(1+Math.abs(s)*0.01*0.5)
if(q>r)r=q}n=o.length
if(0>=n)return A.a(o,0)
s=o[0]
b.$flags&2&&A.d(b)
b[0]=s-r
if(1>=n)return A.a(o,1)
b[1]=o[1]-r
b[2]=o[0]+r
b[3]=o[1]+r
return!0},
ik(d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=t.gJ
d5.a(d7)
d5.a(d8)
t.n0.a(d9)
t.O.a(e0)
s=d4.e.q(d6)
d5=s.length
if(0>=d5)return A.a(s,0)
r=s[0]
if(1>=d5)return A.a(s,1)
q=s[1]
d5=d4.f.q(d6)
if(0>=d5.length)return A.a(d5,0)
p=d5[0]
d5=d4.r.q(d6)
if(0>=d5.length)return A.a(d5,0)
o=d5[0]
d5=d4.w.q(d6)
if(0>=d5.length)return A.a(d5,0)
n=d5[0]
d5=d4.d.q(d6)
if(0>=d5.length)return A.a(d5,0)
m=d5[0]
if(isFinite(m))l=B.d.G(m,1,1024)
else l=m>0?1024:1
if(d4.b){d5=d4.x
if(d5==null)k=null
else{d5=d5.q(d6)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]
k=d5}if(k==null)k=0
d5=d4.y
if(d5==null)j=null
else{d5=d5.q(d6)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]
j=d5}if(j==null)j=0
i=(p-90)*3.141592653589793/180
h=6.283185307179586/l
if(d4.c)h*=-1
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
a5=B.d.cd(l)*2
for(d5=Math.abs(c)<=0.0001,a6=a1!==0,a7=a5-2,a8=h*e/2,a9=a5-1,b0=Math.abs(b)<=0.0001,b1=!1,b2=0;b2<a5;++b2,a4=b3,a0=b6,a=b5,a3=b8,a2=b7){b3=b1?o:k
b4=a6&&b2===a7?a8:g
if(a6&&b2===a9)b3=a1
b5=Math.sin(i)
b6=Math.cos(i)
b7=r+b3*b6
b8=q+b3*b5
if(d5&&b0)d8.$2(b7,b8)
else{b9=A.jq(a,a0,a4)
c0=A.jq(b5,b6,b3)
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
b1=!b1}e0.$0()}else{d0=B.d.aZ(l)
i=(p-90)*3.141592653589793/180
h=6.283185307179586/d0
if(d4.c)h*=-1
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
if(d5){d2=A.jq(a,a0,o)
d3=A.jq(b5,b6,o)
d9.$8(a2-d*d2.a,a3-d*d2.b,b7+d*d3.a,b8+d*d3.b,b7,b8,a2,a3)}else d8.$2(b7,b8)
i+=h}e0.$0()}}}
A.as.prototype={
gaC(){var s=this.a
return t.j.b(s)?s.length:1},
cJ(a){var s=this.a
if(t.j.b(s)){t.u.a(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else t.n.a(s)
return s},
gaD(){var s=this.a
return t.j.b(s)?t.u.a(s):A.f([t.n.a(s)],t.o)},
e9(a){var s,r,q,p,o
t.oI.a(a)
s=this.a
if(t.j.b(s)){t.u.a(s)
for(r=s.length,q=0;q<r;++q){p=s[q]
if(p instanceof A.D){o=p.a
while(o instanceof A.D)o=o.a
B.a.l(s,q,o)
p=o}a.$1(p)}}else{t.n.a(s)
if(s instanceof A.D){o=s.a
while(o instanceof A.D)o=o.a
this.a=o
p=o}else p=s
a.$1(p)}},
d_(){var s,r,q,p,o,n,m,l,k,j=this,i=j.gaC()
for(s=t.n,r=t.j,q=t.u,p=!0,o=!1,n=0;n<i;++n){m=j.a
if(r.b(m)){q.a(m)
if(!(n<m.length))return A.a(m,n)
l=m[n]}else{s.a(m)
l=m}if(p&&!l.gai())p=!1
if(!o&&A.ct(l))o=!0}k=p?192:64
if(o)k|=256
s=!1
if(p)if((j.e&1)===0||j.d.a!=null){s=j.w
s=s==null?null:s.gI()
s=s!==!1}if(s)k|=512
j.e=(j.e|k)>>>0},
gdg(){if((this.e&64)===0)this.d_()
return(this.e&128)!==0},
gh6(){if((this.e&64)===0)this.d_()
return(this.e&512)!==0},
gfn(){var s=this,r=s.e
if((r&1024)!==0)return s.y
s.e=(r|1024)>>>0
return s.y=s.eM(0)},
cZ(){var s,r=this
r.e=(r.e|2048)>>>0
if(r.w!=null||r.gaC()!==1)return
s=r.cJ(0)
while(s instanceof A.D)s=s.a
if((r.e&1)!==0){if(s instanceof A.ah&&!s.gI()&&!s.e)r.z=s
return}if(s instanceof A.ah){if(s.gI()||!s.e)r.z=s}else if((s instanceof A.aL||s instanceof A.aV)&&s.gI())r.z=s},
gek(){var s,r=this.e
if((r&1)!==0)return null
if((r&2048)===0)this.cZ()
s=this.z
return s!=null&&s.gI()?s:null},
gjA(){var s,r=this.e
if((r&1)!==0)return null
if((r&2048)===0)this.cZ()
s=this.z
return s instanceof A.ah&&!s.gI()?s:null},
gjl(){var s,r=this.e
if((r&1)===0)return null
if((r&2048)===0)this.cZ()
s=this.z
return s instanceof A.ah?s:null},
eM(a){var s,r,q,p,o,n,m=this.gaC()
for(s=t.n,r=t.j,q=t.u,p=null,o=0;o<m;++o){n=this.a
if(r.b(n)){q.a(n)
if(!(o<n.length))return A.a(n,o)
n=n[o]}else s.a(n)
p=A.d7(p,n.aj(a))}return p},
gI(){var s,r=this,q=!1
if(r.gdg())if(r.b.a!=null)if(r.c.a!=null)if(r.d.a!=null){s=r.r
s=s==null?null:s.gI()
if(s!==!1){q=r.w
q=q==null?null:q.gI()
q=q!==!1}}return q},
dA(a){var s,r,q,p,o=this,n=o.c.q(a)
if(0>=n.length)return A.a(n,0)
if(A.aC(n[0])<=0)return null
if((o.e&1)!==0){n=o.d.q(a)
if(0>=n.length)return A.a(n,0)
s=n[0]
if(s<=0)return null
r=(o.e>>>4&3)===1?Math.max(1.42,o.f):1.42
q=s*0.5*r+1}else q=0
p=o.gdg()?o.gfn():o.eM(a)
if(p==null)return null
return q===0?p:p.jU(q)},
bM(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.c.q(a1)
if(0>=a0.length)return A.a(a0,0)
if(A.aC(a0[0])<=0)return!1
if((a.e&1)!==0){a0=a.d.q(a1)
if(0>=a0.length)return A.a(a0,0)
s=a0[0]
if(s<=0)return!1
r=(a.e>>>4&3)===1?Math.max(1.42,a.f):1.42
q=s*0.5*r+1}else q=0
if(a.gdg()){p=a.gfn()
if(p==null)return!1
a0=p.a
a2.$flags&2&&A.d(a2)
a2[0]=a0-q
a2[1]=p.b-q
a2[2]=p.c+q
a2[3]=p.d+q
return!0}o=a.gaC()
if(o===1){if(!A.c4(a.cJ(0),a1,a2,a3))return!1
if(q!==0){a0=a2[0]
a2.$flags&2&&A.d(a2)
a2[0]=a0-q
a2[1]=a2[1]-q
a2[2]=a2[2]+q
a2[3]=a2[3]+q}return!0}for(a0=t.n,n=t.j,m=t.u,l=!1,k=0,j=0,i=0,h=0,g=0;g<o;++g){f=a.a
if(n.b(f)){m.a(f)
if(!(g<f.length))return A.a(f,g)
f=f[g]}else a0.a(f)
if(!A.c4(f,a1,a2,a3))continue
e=a2[0]
d=a2[1]
c=a2[2]
b=a2[3]
if(!l){h=b
i=c
j=d
k=e
l=!0}else{if(e<k)k=e
if(d<j)j=d
if(c>i)i=c
if(b>h)h=b}}if(!l)return!1
a2.$flags&2&&A.d(a2)
if(0>=4)return A.a(a2,0)
a2[0]=k-q
if(1>=4)return A.a(a2,1)
a2[1]=j-q
if(2>=4)return A.a(a2,2)
a2[2]=i+q
if(3>=4)return A.a(a2,3)
a2[3]=h+q
return!0},
$ib7:1}
A.fl.prototype={}
A.fk.prototype={}
A.iS.prototype={
ae(a){var s
this.CW.x+=a
s=this.f
B.a.l(s,0,s[0]+a)
if(s[0]>2e5)throw A.b(B.b)},
n(){var s,r,q=this,p=q.a,o=q.b,n=q.d
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.d=n},
F(a){var s,r=this,q=r.d
if(q<r.b){s=r.a
if(!(q>=0&&q<s.length))return A.a(s,q)
s=s[q]!==a}else s=!0
if(s)throw A.b(B.b)
r.d=q+1},
fl(){var s,r,q,p=this,o=p.a,n=p.b,m=p.d
if(m<n){if(!(m>=0&&m<o.length))return A.a(o,m)
s=o[m]!==34}else s=!0
if(s)throw A.b(B.b);++m
for(s=o.length;m<n;){r=m+1
if(!(m>=0&&m<s))return A.a(o,m)
q=o[m]
if(q===34){p.d=r
return}if(q===92){if(r>=n)throw A.b(B.b)
m=r+1}else{if(q<32)throw A.b(B.b)
m=r}}throw A.b(B.b)},
a5(){var s,r=this.a,q=this.d
if(q<this.b){if(!(q>=0&&q<r.length))return A.a(r,q)
s=r[q]!==34}else s=!0
if(s)throw A.b(B.b)
return q+1},
a4(a){var s,r,q,p=this.a,o=this.b
for(s=p.length,r=a;r<o;){if(!(r>=0&&r<s))return A.a(p,r)
q=p[r]
if(q===34){this.d=r+1
return r}if(q===92||q<32)throw A.b(B.b);++r}throw A.b(B.b)},
aN(a,b,c,d,e){var s,r,q,p=!1
if(b-a===3){s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
if(s[a]===c){q=a+1
if(!(q<r))return A.a(s,q)
if(s[q]===d){p=a+2
if(!(p<r))return A.a(s,p)
p=s[p]===e}}}return p},
aa(a,b,c){var s,r,q,p,o=c.length
if(b-a!==o)return!1
s=this.a
for(r=s.length,q=0;q<o;++q){p=a+q
if(!(p>=0&&p<r))return A.a(s,p)
if(s[p]!==c.charCodeAt(q))return!1}return!0},
b1(){var s,r,q,p=this,o=p.d,n=o+4,m=p.b,l=!1
if(n<=m){s=p.a
r=s.length
if(!(o>=0&&o<r))return A.a(s,o)
if(s[o]===116){q=o+1
if(!(q<r))return A.a(s,q)
if(s[q]===114){q=o+2
if(!(q<r))return A.a(s,q)
if(s[q]===117){l=o+3
if(!(l<r))return A.a(s,l)
l=s[l]===101}}}}if(l){p.d=n
return!0}l=o+5
s=!1
if(l<=m){m=p.a
r=m.length
if(!(o>=0&&o<r))return A.a(m,o)
if(m[o]===102){q=o+1
if(!(q<r))return A.a(m,q)
if(m[q]===97){q=o+2
if(!(q<r))return A.a(m,q)
if(m[q]===108){o+=3
if(!(o<r))return A.a(m,o)
if(m[o]===115){if(!(n>=0&&n<r))return A.a(m,n)
o=m[n]===101}else o=s}else o=s}else o=s}else o=s}else o=s
if(o){p.d=l
return!1}throw A.b(B.b)},
af(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=s.length
if(!(o>=0&&o<r))return A.a(s,o)
if(s[o]===110){q=o+1
if(!(q<r))return A.a(s,q)
if(s[q]===117){q=o+2
if(!(q<r))return A.a(s,q)
if(s[q]===108){o+=3
if(!(o<r))return A.a(s,o)
o=s[o]===108}else o=m}else o=m}else o=m}else o=m
if(o){p.d=n
return!0}return!1},
K(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=h.b,e=h.d
if(e>=f)throw A.b(B.b)
s=g.length
if(!(e>=0&&e<s))return A.a(g,e)
r=g[e]===45
if(r){q=e+1
if(q>=f)throw A.b(B.b)}else q=e
if(!(q<s))return A.a(g,q)
p=g[q]
if(p<48||p>57)throw A.b(B.b)
o=0
n=0
if(p===48){++q
if(q<f){if(!(q<s))return A.a(g,q)
m=g[q]
m=m>=48&&m<=57}else m=!1
if(m)throw A.b(B.b)}else while(q<f){if(!(q<s))return A.a(g,q)
l=g[q]-48
if(l<0||l>9)break
if(n<15)o=o*10+l;++n;++q}if(q<f){if(!(q<s))return A.a(g,q)
m=g[q]===46}else m=!1
k=0
if(m){++q
if(q<f){if(!(q<s))return A.a(g,q)
m=g[q]
m=m<48||m>57}else m=!0
if(m)throw A.b(B.b)
while(q<f){if(!(q<s))return A.a(g,q)
l=g[q]-48
if(l<0||l>9)break
if(n<15){o=o*10+l;++k}++n;++q}}if(q<f){if(!(q<s))return A.a(g,q)
m=g[q]
m=m===101||m===69}else m=!1
if(m){++q
if(q<f){if(!(q<s))return A.a(g,q)
m=g[q]
m=m===43||m===45}else m=!1
if(m)++q
if(q<f){if(!(q<s))return A.a(g,q)
m=g[q]
m=m<48||m>57}else m=!0
if(m)throw A.b(B.b)
for(;;){if(q<f){if(!(q<s))return A.a(g,q)
m=g[q]
m=m>=48&&m<=57}else m=!1
if(!m)break;++q}j=A.eS(A.bS(g,e,q))
if(j==null||!isFinite(j))throw A.b(B.b)
h.d=q
return j}if(n>15){j=A.eS(A.bS(g,e,q))
if(j==null||!isFinite(j))throw A.b(B.b)
h.d=q
return j}h.d=q
if(k===0)i=o
else{if(!(k<16))return A.a(B.r,k)
i=o/B.r[k]}return r?-i:i},
fb(){var s=this.K()
if(Math.abs(s)>34028234663852886e22)throw A.b(B.b)
return s},
iY(){var s,r,q,p=this,o=p.a,n=p.b,m=p.d
if(m<n){if(!(m>=0&&m<o.length))return A.a(o,m)
s=o[m]===45}else s=!1
if(s)++m
if(m<n){if(!(m>=0&&m<o.length))return A.a(o,m)
s=o[m]
s=s<48||s>57}else s=!0
if(s)throw A.b(B.b)
s=o.length
for(;;){r=m<n
if(r){if(!(m>=0&&m<s))return A.a(o,m)
q=o[m]
q=q>=48&&q<=57}else q=!1
if(!q)break;++m}if(r){if(!(m>=0&&m<s))return A.a(o,m)
r=o[m]===46}else r=!1
if(r){++m
if(m<n){if(!(m>=0&&m<s))return A.a(o,m)
r=o[m]
r=r<48||r>57}else r=!0
if(r)throw A.b(B.b)
for(;;){if(m<n){if(!(m>=0&&m<s))return A.a(o,m)
r=o[m]
r=r>=48&&r<=57}else r=!1
if(!r)break;++m}}if(m<n){if(!(m>=0&&m<s))return A.a(o,m)
r=o[m]
r=r===101||r===69}else r=!1
if(r){++m
if(m<n){if(!(m>=0&&m<s))return A.a(o,m)
r=o[m]
r=r===43||r===45}else r=!1
if(r)++m
if(m<n){if(!(m>=0&&m<s))return A.a(o,m)
r=o[m]
r=r<48||r>57}else r=!0
if(r)throw A.b(B.b)
for(;;){if(m<n){if(!(m>=0&&m<s))return A.a(o,m)
r=o[m]
r=r>=48&&r<=57}else r=!1
if(!r)break;++m}}p.d=m},
A(){var s,r,q,p,o,n=this,m=n.d,l=n.b
if(m>=l)throw A.b(B.b)
s=n.a
r=s.length
if(!(m>=0&&m<r))return A.a(s,m)
q=s[m]
if(q===34){n.fl()
return}if(q>=48&&q<=57||q===45){n.iY()
return}if(q===116){n.b1()
return}if(q===102){n.b1()
return}if(q===110){if(!n.af())throw A.b(B.b)
return}if(q===91){if(++n.e>256)throw A.b(B.b)
n.d=m+1
n.n()
m=n.d
if(m<l){if(!(m>=0&&m<r))return A.a(s,m)
p=s[m]===93}else p=!1
if(p){n.d=m+1;--n.e
return}for(;;){n.A()
n.n()
m=n.d
if(m>=l)throw A.b(B.b)
if(!(m>=0&&m<r))return A.a(s,m)
o=s[m]
if(o===44){n.d=m+1
n.n()
continue}if(o===93){n.d=m+1;--n.e
return}throw A.b(B.b)}}if(q===123){if(++n.e>256)throw A.b(B.b);++n.d
n.n()
m=n.d
if(m<l){if(!(m>=0&&m<r))return A.a(s,m)
p=s[m]===125}else p=!1
if(p){n.d=m+1;--n.e
return}for(;;){n.fl()
n.n()
n.F(58)
n.n()
n.A()
n.n()
m=n.d
if(m>=l)throw A.b(B.b)
if(!(m>=0&&m<r))return A.a(s,m)
o=s[m]
if(o===44){n.d=m+1
n.n()
continue}if(o===125){n.d=m+1;--n.e
return}throw A.b(B.b)}}throw A.b(B.b)},
eH(){var s,r=this,q=r.a,p=r.d
if(!(p>=0&&p<q.length))return A.a(q,p)
s=q[p]
if(s===110){if(!r.af())throw A.b(B.b)
return}if(s===91){r.d=p+1
r.n()
r.F(93)
return}if(s===123){r.d=p+1
r.n()
r.F(125)
return}if(s===34){r.d=p+1
r.F(34)
return}throw A.b(B.b)},
eI(){var s,r,q=this
if(q.af())return
s=q.a
r=q.d
if(!(r>=0&&r<s.length))return A.a(s,r)
if(s[r]===102){q.b1()
return}if(q.K()!==0)throw A.b(B.b)},
jo(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null,a0=b.b,a1=!1
if(a0>=3){s=b.a
r=s.length
if(0>=r)return A.a(s,0)
if(s[0]===239){if(1>=r)return A.a(s,1)
if(s[1]===187){if(2>=r)return A.a(s,2)
a1=s[2]===191}}}if(a1)b.d=3
b.n()
b.F(123)
b.n()
a1=b.d
if(a1<a0){s=b.a
if(!(a1>=0&&a1<s.length))return A.a(s,a1)
a1=s[a1]!==125}else a1=!1
q=a
p=a
o=a
n=a
m=a
l=-1
k=-1
j=-1
if(a1)for(a1=b.a,s=a1.length;;){i=b.a5()
h=b.a4(i)
b.n()
b.F(58)
b.n()
r=h-i
g=r===1
if(g){if(!(i>=0&&i<s))return A.a(a1,i)
f=a1[i]===119}else f=!1
if(f)q=b.K()
else{if(g){if(!(i>=0&&i<s))return A.a(a1,i)
f=a1[i]===104}else f=!1
if(f)p=b.K()
else{r=r===2
f=!1
if(r){if(!(i>=0&&i<s))return A.a(a1,i)
if(a1[i]===105){f=i+1
if(!(f<s))return A.a(a1,f)
f=a1[f]===112}}if(f)o=b.K()
else{f=!1
if(r){if(!(i>=0&&i<s))return A.a(a1,i)
if(a1[i]===111){f=i+1
if(!(f<s))return A.a(a1,f)
f=a1[f]===112}}if(f)n=b.K()
else{f=!1
if(r){if(!(i>=0&&i<s))return A.a(a1,i)
if(a1[i]===102){f=i+1
if(!(f<s))return A.a(a1,f)
f=a1[f]===114}}if(f)m=b.K()
else if(b.aN(i,h,100,100,100))b.eI()
else if(b.aa(i,h,"layers")){j=b.d
b.A()}else if(b.aa(i,h,"assets")){l=b.d
b.A()}else if(b.aa(i,h,"comps")){k=b.d
b.A()}else if(b.aa(i,h,"fonts")||b.aa(i,h,"chars")||b.aa(i,h,"slots")||b.aa(i,h,"props"))b.eH()
else{if(g){if(!(i>=0&&i<s))return A.a(a1,i)
g=a1[i]===118}else g=!1
if(!g){g=!1
if(r){if(!(i>=0&&i<s))return A.a(a1,i)
if(a1[i]===110){r=i+1
if(!(r<s))return A.a(a1,r)
r=a1[r]===109}else r=g}else r=g
r=r||b.aN(i,h,116,103,115)||b.aa(i,h,"markers")||b.aa(i,h,"meta")||b.aa(i,h,"metadata")||b.aa(i,h,"fitz")}else r=!0
if(r)b.A()
else throw A.b(B.b)}}}}}b.n()
r=b.d
if(r>=a0)throw A.b(B.b)
if(!(r>=0&&r<s))return A.a(a1,r)
e=a1[r]
if(e===44){b.d=r+1
b.n()
continue}if(e===125){b.d=r+1
break}throw A.b(B.b)}else b.F(125)
b.n()
if(b.d!==a0)throw A.b(B.b)
if(q==null||p==null||o==null||n==null||m==null)throw A.b(B.b)
if(j<0)throw A.b(B.b)
d=n-o
if(q<=0||p<=0||m<0.001||m>1e4||d<=0||d>36e3)throw A.b(B.b)
if(l>=0)b.eS(l)
if(k>=0)b.eS(k)
c=A.f7(b.c)
b.ev(c,q,p,o,n,m,j)
return c},
eS(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
a.d=a0
a.F(91)
a.n()
s=a.d
r=a.b
if(s<r){q=a.a
if(!(s>=0&&s<q.length))return A.a(q,s)
q=q[s]===93}else q=!1
if(q){a.d=s+1
return}for(s=a.ax,q=a.a,p=q.length;;){a.F(123)
a.n()
o=a.d
if(o<r){if(!(o>=0&&o<p))return A.a(q,o)
o=q[o]!==125}else o=!1
n=null
m=-1
l=0
k=0
j=0
i=!1
h=!1
g=!1
if(o)for(;;){f=a.a5()
e=a.a4(f)
a.n()
a.F(58)
a.n()
o=e-f===2
d=!1
if(o){if(!(f>=0&&f<p))return A.a(q,f)
if(q[f]===105){d=f+1
if(!(d<p))return A.a(q,d)
d=q[d]===100}}if(d){c=a.a5()
n=A.bS(q,c,a.a4(c))}else if(a.aa(f,e,"layers")){m=a.d
a.A()}else{d=!1
if(o){if(!(f>=0&&f<p))return A.a(q,f)
if(q[f]===105){d=f+1
if(!(d<p))return A.a(q,d)
d=q[d]===112}}if(d){l=a.K()
i=!0}else{d=!1
if(o){if(!(f>=0&&f<p))return A.a(q,f)
if(q[f]===111){d=f+1
if(!(d<p))return A.a(q,d)
d=q[d]===112}}if(d){k=a.K()
h=!0}else{d=!1
if(o){if(!(f>=0&&f<p))return A.a(q,f)
if(q[f]===102){o=f+1
if(!(o<p))return A.a(q,o)
o=q[o]===114}else o=d}else o=d
if(o){j=a.K()
g=!0}else a.A()}}}a.n()
o=a.d
if(!(o>=0&&o<p))return A.a(q,o)
b=q[o]
if(b===44){a.d=o+1
a.n()
continue}if(b===125){a.d=o+1
break}throw A.b(B.b)}else a.F(125)
if(n==null)throw A.b(B.b)
s.l(0,n,new A.fk(m,l,k,j,i,h,g))
a.n()
o=a.d
if(!(o>=0&&o<p))return A.a(q,o)
b=q[o]
if(b===44){a.d=o+1
a.n()
continue}if(b===93){a.d=o+1
return}throw A.b(B.b)}},
ev(a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.CW
b.CW=a0
a0.b=a1
a0.c=a2
a0.d=a3
a0.e=a4
a0.f=a5
s=t.S
r=t.C
q=A.B(s,r)
p=A.B(r,s)
b.d=a6
b.F(91)
b.n()
s=b.d
if(s<b.b){r=b.a
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]!==93}else s=!1
if(s)for(s=b.a,r=s.length,o=0;;){b.ae(1)
b.hT(b.d,o,q,p);++o
b.n()
n=b.d
if(!(n>=0&&n<r))return A.a(s,n)
m=s[n]
if(m===44){b.d=n+1
b.n()
continue}if(m===93){b.d=n+1
break}throw A.b(B.b)}else b.F(93)
l=a0.w
for(k=0;s=l.length,k<s;++k){j=l[k]
if(j.y!==0){if(k===0)throw A.b(B.b)
r=k-1
if(!(r>=0))return A.a(l,r)
i=l[r]
if(i.y!==0)throw A.b(B.b)
j.ay=i
i.ch=!0
b.ae(4)}}if(p.a!==0){h=new A.ac(t.k)
for(s=new A.aJ(p,p.$ti.j("aJ<1,2>")).gM(0);s.B();){g=s.d
f=q.h(0,g.b)
if(f==null)throw A.b(B.b)
g.a.db=f
f.CW=!0
r=h.h(0,f)
e=(r==null?0:r)+1
h.l(0,f,e)
if(e>1)a0.z=!0}for(s=l.length,k=0;k<s;++k){j=l[k]
d=j.db
c=d==null?null:d.db
while(c!=null){if(d===c||c===j)throw A.b(B.b)
d=d==null?null:d.db
r=c.db
c=r==null?null:r.db}}}a0.f9()
a0.eJ()
b.CW=a},
hT(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null
t.B.a(c7)
t.ac.a(c8)
c3.d=c5
c3.F(123)
c3.n()
s=c3.CW
r=s.d
r===$&&A.J()
s=s.e
s===$&&A.J()
q=c3.d
if(q<c3.b){p=c3.a
if(!(q>=0&&q<p.length))return A.a(p,q)
q=p[q]!==125}else q=!1
o=c4
n=c4
m=c4
l=0
k=0
j=!1
i=0
h=1
g=c4
f=c4
e=c4
d=-1
c=-1
b=-1
if(q)for(q=c3.a,p=q.length,a=s,a0=r;;){a1=c3.a5()
a2=c3.a4(a1)
c3.n()
c3.F(58)
c3.n()
s=a2-a1
r=s===2
a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===116){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===121}}if(a3){a4=c3.K()
a5=B.d.D(a4)
if(a5!==a4)A.k(B.b)
o=a5}else if(c3.aN(a1,a2,105,110,100)){a4=c3.K()
a5=B.d.D(a4)
if(a5!==a4)A.k(B.b)
n=a5}else if(c3.aa(a1,a2,"parent")){a4=c3.K()
a5=B.d.D(a4)
if(a5!==a4)A.k(B.b)
m=a5}else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===107){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===115}}if(a3){d=c3.d
c3.A()}else if(c3.aa(a1,a2,"shapes")){c=c3.d
c3.A()}else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===105){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===112}}if(a3)a0=c3.K()
else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===111){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===112}}if(a3)a=c3.K()
else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===115){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===116}}if(a3)i=c3.K()
else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===115){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===114}}if(a3)h=c3.K()
else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===98){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===109}}if(a3){a4=c3.K()
a5=B.d.D(a4)
if(a5!==a4)A.k(B.b)
if(a5<0||a5>16)throw A.b(B.b)
l=a5}else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===116){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===116}}if(a3){a4=c3.K()
a5=B.d.D(a4)
if(a5!==a4)A.k(B.b)
if(a5<0||a5>4)throw A.b(B.b)
k=a5}else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===104){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===100}}if(a3)j=c3.b1()
else{a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===116){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===109}}if(a3){if(!c3.af()){b=c3.d
c3.A()}}else{s=s===1
if(s){if(!(a1>=0&&a1<p))return A.a(q,a1)
a3=q[a1]===119}else a3=!1
if(a3)g=c3.K()
else{if(s){if(!(a1>=0&&a1<p))return A.a(q,a1)
s=q[a1]===104}else s=!1
if(s)f=c3.K()
else if(c3.aa(a1,a2,"refId")){a6=c3.a5()
e=A.bS(q,a6,c3.a4(a6))}else{if(!c3.aN(a1,a2,100,100,100)){s=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===97){s=a1+1
if(!(s<p))return A.a(q,s)
s=q[s]===111}}}else s=!0
if(s)c3.eI()
else if(c3.aa(a1,a2,"hasMask")){s=c3.d
if(!(s>=0&&s<p))return A.a(q,s)
if(q[s]===116)throw A.b(B.b)
c3.A()}else{s=!0
if(!c3.aa(a1,a2,"masksProperties")){a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===101){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===102}}if(!a3){a3=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===115){a3=a1+1
if(!(a3<p))return A.a(q,a3)
a3=q[a3]===121}}if(!a3)if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===116){s=a1+1
if(!(s<p))return A.a(q,s)
s=q[s]===112}else s=!1}else s=!1}}if(s)c3.eH()
else{s=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===110){s=a1+1
if(!(s<p))return A.a(q,s)
s=q[s]===109}}a3=!0
if(!s){s=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===116){s=a1+1
if(!(s<p))return A.a(q,s)
s=q[s]===100}}if(!s){s=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===99){s=a1+1
if(!(s<p))return A.a(q,s)
s=q[s]===108}}if(!s){s=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===108){s=a1+1
if(!(s<p))return A.a(q,s)
s=q[s]===110}}if(!s){s=!1
if(r){if(!(a1>=0&&a1<p))return A.a(q,a1)
if(q[a1]===99){s=a1+1
if(!(s<p))return A.a(q,s)
s=q[s]===116}}s=s||c3.aN(a1,a2,104,105,120)}else s=a3}else s=a3}else s=a3}else s=a3
if(s)c3.A()
else throw A.b(B.b)}}}}}}}}}}}}}}c3.n()
s=c3.d
if(!(s>=0&&s<p))return A.a(q,s)
a7=q[s]
if(a7===44){c3.d=s+1
c3.n()
continue}if(a7===125){c3.d=s+1
break}throw A.b(B.b)}else{c3.F(125)
a=s
a0=r}a8=c3.d
if(h<=0)throw A.b(B.b)
s=o===0
if(!s&&o!==3&&o!==4)throw A.b(B.b)
a9=d>=0?c3.ey(d):$.bJ()
b0=c4
if(o===4){if(c<0)throw A.b(B.b)
b1=c3.ex(c,0)}else{if(s){if(e==null)throw A.b(B.b)
b2=c3.ax.h(0,e)
if(b2==null||b2.a<0)throw A.b(B.b)
s=c3.ch
if(s.b4(0,e))throw A.b(B.b)
if(g==null){r=c3.CW.b
r===$&&A.J()
b3=r}else b3=g
if(f==null){r=c3.CW.c
r===$&&A.J()
b4=r}else b4=f
b5=b2.e?b2.b:0
if(b2.f)b6=b2.c
else{r=c3.CW
q=r.e
q===$&&A.J()
r=r.d
r===$&&A.J()
b6=b5+(q-r)}if(b6>b5)b7=b6
else{r=c3.CW
q=r.e
q===$&&A.J()
r=r.d
r===$&&A.J()
b7=b5+(q-r)}if(b2.r)b8=b2.d
else{r=c3.CW.f
r===$&&A.J()
b8=r}if(b8<0.001||b8>1e4)throw A.b(B.b)
b9=new A.cY([e,b3,b4,b5,b7])
r=c3.ay
c0=r.h(0,b9)
if(c0==null){s.i(0,e)
c0=A.f7(c3.c)
q=c3.CW.f
q===$&&A.J()
c3.ev(c0,b3,b4,b5,b7,q,b2.a)
s.J(0,e)
r.l(0,b9,c0)
r=c3.CW
r.x=r.x+c0.x
b0=c0}else{c3.ae(c0.x)
b0=new A.dW(new A.ac(t.pg)).cH(c0)}s=c3.CW
s.y=B.E.ed(s.y,b0.y)}b1=c4}c1=A.kP(a9,b1,a0,a,j,l,b0,c4,c4,c4,k,i,h,b>=0?c3.U(b,1):c4,!1)
B.a.i(c3.CW.w,c1)
c2=n==null?c6:n
if(c7.aW(c2))throw A.b(B.b)
c7.l(0,c2,c1)
if(m!=null)c8.l(0,c1,m)
c3.d=a8},
ey(b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null
b0.d=b2
b0.F(123)
b0.n()
s=b0.d
if(s<b0.b){r=b0.a
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]!==125}else s=!1
q=-1
p=-1
o=-1
n=-1
m=-1
l=-1
k=-1
if(s)for(s=b0.a,r=s.length;;){j=b0.a5()
i=b0.a4(j)
b0.n()
b0.F(58)
b0.n()
h=i-j
g=h===1
if(g){if(!(j>=0&&j<r))return A.a(s,j)
f=s[j]===97}else f=!1
if(f){q=b0.d
b0.A()}else{if(g){if(!(j>=0&&j<r))return A.a(s,j)
f=s[j]===112}else f=!1
if(f){p=b0.d
b0.A()}else{if(g){if(!(j>=0&&j<r))return A.a(s,j)
f=s[j]===115}else f=!1
if(f){o=b0.d
b0.A()}else{if(g){if(!(j>=0&&j<r))return A.a(s,j)
f=s[j]===114}else f=!1
if(f){n=b0.d
b0.A()}else{if(g){if(!(j>=0&&j<r))return A.a(s,j)
g=s[j]===111}else g=!1
if(g){m=b0.d
b0.A()}else{h=h===2
g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===115){g=j+1
if(!(g<r))return A.a(s,g)
g=s[g]===107}}if(g){l=b0.d
b0.A()}else{g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===115){g=j+1
if(!(g<r))return A.a(s,g)
g=s[g]===97}}if(g){k=b0.d
b0.A()}else{g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===116){g=j+1
if(!(g<r))return A.a(s,g)
g=s[g]===121}}f=!0
if(!g){g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===110){g=j+1
if(!(g<r))return A.a(s,g)
g=s[g]===109}}if(!g){g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===109){g=j+1
if(!(g<r))return A.a(s,g)
g=s[g]===110}}if(!g){g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===105){g=j+1
if(!(g<r))return A.a(s,g)
g=s[g]===120}}if(!g){g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===104){g=j+1
if(!(g<r))return A.a(s,g)
g=s[g]===100}}if(!g){g=!1
if(h){if(!(j>=0&&j<r))return A.a(s,j)
if(s[j]===98){h=j+1
if(!(h<r))return A.a(s,h)
h=s[h]===109}else h=g}else h=g
h=h||b0.aN(j,i,99,105,120)}else h=f}else h=f}else h=f}else h=f}else h=f
if(h)b0.A()
else throw A.b(B.b)}}}}}}}b0.n()
h=b0.d
if(!(h>=0&&h<r))return A.a(s,h)
e=s[h]
if(e===44){b0.d=h+1
b0.n()
continue}if(e===125){b0.d=h+1
break}throw A.b(B.b)}else b0.F(125)
d=l<0?$.Y():b0.U(l,1)
c=k<0?$.Y():b0.U(k,1)
b=$.aZ()
a=b1
a0=b1
if(p>=0){a1=b0.jd(p)
if(a1!=null){a=a1.a
a0=a1.b
a2=b}else a2=b0.be(p,2,!0)}else a2=b
a3=q<0?b:b0.be(q,2,!0)
a4=o<0?$.cA():b0.hZ(o,2,100)
a5=n<0?$.Y():b0.U(n,1)
a6=m<0?$.aP():b0.U(m,1)
s=$.Y()
a7=d===s?b1:d
a8=c===s?b1:c
if(a3===b&&a2===b&&a4===$.cA()&&a5===s&&a6===$.aP()&&a==null&&a0==null&&a7==null&&a8==null)return $.bJ()
a9=A.j1(a3,a2,a4,a5,a6,a,a0,a7,a8)
return(a9.y&40)===40?$.bJ():a9},
jd(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
g.d=a
s=g.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
if(s[a]!==123)return f
g.d=a+1
g.n()
q=g.d
if(q<g.b){if(!(q>=0&&q<r))return A.a(s,q)
q=s[q]!==125}else q=!1
p=!1
o=-1
n=-1
if(q)for(;;){m=g.a5()
l=g.a4(m)
g.n()
g.F(58)
g.n()
q=l-m
k=q===1
if(k){if(!(m>=0&&m<r))return A.a(s,m)
j=s[m]===115}else j=!1
if(j){q=g.d
if(!(q>=0&&q<r))return A.a(s,q)
if(s[q]===116)p=g.b1()
else return f}else{if(k){if(!(m>=0&&m<r))return A.a(s,m)
j=s[m]===120}else j=!1
if(j){o=g.d
g.A()}else{if(k){if(!(m>=0&&m<r))return A.a(s,m)
k=s[m]===121}else k=!1
if(k){n=g.d
g.A()}else{k=!1
if(q===2){if(!(m>=0&&m<r))return A.a(s,m)
if(s[m]===105){q=m+1
if(!(q<r))return A.a(s,q)
q=s[q]===120}else q=k}else q=k
if(q)g.A()
else return f}}}g.n()
q=g.d
if(!(q>=0&&q<r))return A.a(s,q)
i=s[q]
if(i===44){g.d=q+1
g.n()
continue}if(i===125){g.d=q+1
break}throw A.b(B.b)}if(!p)return f
h=o<0?$.Y():g.U(o,1)
return new A.T(h,n<0?$.Y():g.U(n,1))},
ex(a,b){var s,r,q,p,o,n,m,l=this,k={}
if(b>64)throw A.b(B.b)
l.d=a
l.F(91)
l.n()
s=A.f([],t.o)
r=A.f([],t.Q)
k.a=null
q=l.d
if(q<l.b){p=l.a
if(!(q>=0&&q<p.length))return A.a(p,q)
q=p[q]!==93}else q=!1
if(q)for(q=l.a,p=q.length;;){l.ae(1)
l.d=l.hV(l.d,b,s,r,new A.iW(k),new A.iX(k))
l.n()
o=l.d
if(!(o>=0&&o<p))return A.a(q,o)
n=q[o]
if(n===44){l.d=o+1
l.n()
continue}if(n===93){l.d=o+1
break}throw A.b(B.b)}else l.F(93)
q=k.a
if(q==null)q=$.bJ()
m=new A.O(A.kO(s),A.kN(r),q)
if(b===0)A.ma(m)
return m},
hV(f4,f5,f6,f7,f8,f9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2=this,f3=null
t.u.a(f6)
t.R.a(f7)
t.d8.a(f8)
t.g9.a(f9)
f2.d=f4
f2.F(123)
f2.n()
s=f2.d
r=f2.b
if(s<r){q=f2.a
if(!(s>=0&&s<q.length))return A.a(q,s)
s=q[s]!==125}else s=!1
p=-1
o=-1
n=!1
m=0
l=1
k=1
j=1
i=4
h=1
g=1
f=1
e=1
d=-1
c=-1
b=-1
a=-1
a0=-1
a1=-1
a2=-1
a3=-1
a4=-1
a5=-1
a6=-1
a7=-1
a8=-1
a9=-1
b0=-1
b1=-1
b2=-1
b3=-1
if(s)for(s=f2.a,q=s.length;;){b4=f2.a5()
b5=f2.a4(b4)
f2.n()
f2.F(58)
f2.n()
b6=b5-b4
b7=b6===2
b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===116){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===121}}if(b8){p=f2.a5()
o=f2.a4(p)}else{b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===104){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===100}}if(b8)n=f2.b1()
else{b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===98){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===109}}if(b8){b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
if(c0<0||c0>16)throw A.b(B.b)}else{b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===107){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===115}}if(b8){d=f2.d
f2.A()}else{b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===105){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===116}}if(b8){c=f2.d
f2.A()}else{b6=b6===1
if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===99}else b8=!1
if(b8){b=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===111}else b8=!1
if(b8){a=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===119}else b8=!1
if(b8){a0=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===112}else b8=!1
if(b8){a1=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===115}else b8=!1
if(b8){a2=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===114}else b8=!1
if(b8){b6=f2.d
if(!(b6>=0&&b6<q))return A.a(s,b6)
if(s[b6]===123){f2.A()
a3=b6}else{b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
l=c0}}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===101}else b8=!1
if(b8){a4=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===103}else b8=!1
if(b8){a5=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===104}else b8=!1
if(b8){a6=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===97}else b8=!1
if(b8){a7=f2.d
f2.A()}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===100}else b8=!1
if(b8){b6=f2.d
if(!(b6>=0&&b6<q))return A.a(s,b6)
if(s[b6]===91){f2.A()
a8=b6}else{b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
m=c0}}else{b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===108){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===99}}if(b8){b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
k=c0}else{b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===108){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===106}}if(b8){b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
j=c0}else{b8=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===109){b8=b4+1
if(!(b8<q))return A.a(s,b8)
b8=s[b8]===108}}if(b8)i=f2.K()
else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b8=s[b4]===116}else b8=!1
if(b8){b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
h=c0}else{if(b6){if(!(b4>=0&&b4<q))return A.a(s,b4)
b6=s[b4]===109}else b6=!1
if(b6){b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
g=c0}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===109){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===109}}if(b6){b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
f=c0}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===115){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===121}}if(b6){b9=f2.K()
c0=B.d.D(b9)
if(c0!==b9)A.k(B.b)
e=c0}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===112){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===116}}if(b6){a9=f2.d
f2.A()}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===111){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===114}}if(b6){b0=f2.d
f2.A()}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===111){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===115}}if(b6){b1=f2.d
f2.A()}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===105){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===114}}if(b6){b2=f2.d
f2.A()}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===105){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===115}}if(b6){b3=f2.d
f2.A()}else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===110){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===109}}b8=!0
if(!b6){b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===109){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===110}}if(!b6){b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===105){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===120}}if(!b6){b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===110){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===112}}if(!b6)if(!f2.aN(b4,b5,99,105,120))if(!f2.aN(b4,b5,105,110,100)){b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===109){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===108}}b6=b6||f2.aN(b4,b5,115,107,0)}else b6=b8
else b6=b8
else b6=b8}else b6=b8}else b6=b8}else b6=b8
if(b6)f2.A()
else{b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===115){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===107}}if(!b6){b6=!1
if(b7){if(!(b4>=0&&b4<q))return A.a(s,b4)
if(s[b4]===115){b6=b4+1
if(!(b6<q))return A.a(s,b6)
b6=s[b6]===97}}}else b6=!0
if(b6)f2.A()
else throw A.b(B.b)}}}}}}}}}}}}}}}}}}}}}}}}}}}}}f2.n()
b6=f2.d
if(!(b6>=0&&b6<q))return A.a(s,b6)
c1=s[b6]
if(c1===44){f2.d=b6+1
f2.n()
continue}if(c1===125){f2.d=b6+1
break}throw A.b(B.b)}else f2.F(125)
c2=f2.d
if(p<0||o-p!==2)throw A.b(B.b)
s=f2.a
q=s.length
if(!(p>=0&&p<q))return A.a(s,p)
c3=s[p]
b6=p+1
if(!(b6<q))return A.a(s,b6)
c4=s[b6]
b6=c3===116
if(b6&&c4===114){if(f8.$0())throw A.b(B.b)
f2.n()
b6=f2.d
if(b6<r){if(!(b6>=0&&b6<q))return A.a(s,b6)
s=s[b6]!==93}else s=!0
if(s)throw A.b(B.b)
f9.$1(f2.ey(f4))
return c2}s=c3===103
if(s&&c4===114){if(c<0)throw A.b(B.b)
c5=f2.ex(c,f5+1)
if(!n){B.a.i(f6,c5)
B.a.i(f7,c5)}return c2}r=c3===115
if(r&&c4===104){if(d<0)throw A.b(B.b)
c6=f2.hR(d,m===3)
if(!n)B.a.i(f6,new A.D(c6))
return c2}if(!(c3===102&&c4===108))q=r&&c4===116
else q=!0
if(q){if(r)f2.CW.y=!0
if(k<1||k>3||j<1||j>3)throw A.b(B.b)
c7=b<0?$.kk():f2.hX(b,3,!0)
c8=a<0?$.aP():f2.U(a,1)
c9=!r&&a0<0||a0<0?$.cB():f2.U(a0,1)
d0=r&&a8>=0?f2.ew(a8):f3
if(!n){f2.ae(f6.length+2)
B.a.i(f7,A.kT(f6,c7,c8,c9,r,l===2,k,j,i,d0,f3))}else f2.ae(2)
return c2}if(s)s=c4===102||c4===115
else s=!1
if(s){d1=c4===115
if(d1)f2.CW.y=!0
if(k<1||k>3||j<1||j>3)throw A.b(B.b)
if(a5<0)throw A.b(B.b)
d2=f2.hS(h,a5,a2,a4,a6,a7)
c8=a<0?$.aP():f2.U(a,1)
c9=!d1&&a0<0||a0<0?$.cB():f2.U(a0,1)
d0=d1&&a8>=0?f2.ew(a8):f3
if(!n){f2.ae(f6.length+2)
B.a.i(f7,A.kT(f6,$.kk(),c8,c9,d1,l===2,k,j,i,d0,d2))}else f2.ae(2)
return c2}if(!(c3===114&&c4===99))s=c3===101&&c4===108
else s=!0
if(s){d3=c3===101
d4=a1<0?$.aZ():f2.be(a1,2,!0)
d5=a2<0?$.aZ():f2.U(a2,2)
d6=d3||a3<0?$.Y():f2.U(a3,1)
if(!n){f2.ae(8)
B.a.i(f6,new A.D(new A.aL(d3,m===3,d4,d5,d6)))}return c2}if(r&&c4===114){d7=e!==2
if(a9<0){s=f2.CW
r=s.CW
d8=(r==null?s.CW=A.kS():r).jV(5)}else d8=f2.U(a9,1)
d4=a1<0?$.aZ():f2.be(a1,2,!0)
d9=a3<0?$.Y():f2.U(a3,1)
e0=b0<0?$.Y():f2.U(b0,1)
e1=b1<0?$.Y():f2.U(b1,1)
e2=d7&&b2>=0?f2.U(b2,1):f3
e3=d7&&b3>=0?f2.U(b3,1):f3
if(!n){f2.ae(12)
B.a.i(f6,new A.D(new A.aV(d7,m===3,d8,d4,d9,e0,e1,e2,e3)))}return c2}if(b6&&c4===109){if(g!==1&&g!==2)throw A.b(B.b)
e4=a2<0?$.Y():f2.U(a2,1)
e5=a4<0?$.aP():f2.U(a4,1)
e6=a<0?$.Y():f2.U(a,1)
if(!n&&f6.length!==0){e7=A.f([],t.lQ)
new A.iY(f2,e7).$1(f6)
if(e7.length!==0){s=A.f([],t.o)
for(r=e7.length,e8=0;q=e7.length,e8<q;e7.length===r||(0,A.a4)(e7),++e8)s.push(e7[e8].a)
e9=A.mk(s,e4,e5,e6,g===2)
for(c0=0;c0<q;++c0)e7[c0].a=new A.aM(e9,c0)}}f2.ae(1)
return c2}if(c3===109&&c4===109){if(f<1||f>5)throw A.b(B.b)
if(!n&&f6.length!==0){f2.ae(f6.length+1)
f0=A.f([],t.o)
for(c0=0;c0<f6.length;++c0){f1=f6[c0]
if(f1 instanceof A.O){if((f1.d&1)===0)f1.bi()
s=(f1.d&2)!==0}else s=!0
if(s)B.a.i(f0,f1)}B.a.k(f6)
s=f0.length
if(s===1){if(f!==3){if(0>=s)return A.a(f0,0)
B.a.i(f6,f0[0])}}else if(s>1)B.a.i(f6,new A.D(A.mf(f0,f)))}else{if(n)B.a.k(f6)
f2.ae(1)}return c2}throw A.b(B.b)},
ew(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
c.d=a
c.F(91)
c.n()
s=c.d
r=c.b
if(s<r){q=c.a
if(!(s>=0&&s<q.length))return A.a(q,s)
q=q[s]===93}else q=!1
if(q){c.d=s+1
return null}p=A.f([],t.d)
for(s=c.a,q=s.length,o=null;;){c.F(123)
c.n()
n=c.d
if(n<r){if(!(n>=0&&n<q))return A.a(s,n)
n=s[n]!==125}else n=!1
m=-1
l=-1
if(n)for(;;){k=c.a5()
j=c.a4(k)
c.n()
c.F(58)
c.n()
n=j-k
i=n===1
if(i){if(!(k>=0&&k<q))return A.a(s,k)
h=s[k]===110}else h=!1
if(h){g=c.a5()
if(c.a4(g)-g!==1)throw A.b(B.b)
if(!(g>=0&&g<q))return A.a(s,g)
m=s[g]}else{if(i){if(!(k>=0&&k<q))return A.a(s,k)
i=s[k]===118}else i=!1
if(i){l=c.d
c.A()}else{i=!1
if(n===2){if(!(k>=0&&k<q))return A.a(s,k)
if(s[k]===110){n=k+1
if(!(n<q))return A.a(s,n)
n=s[n]===109}else n=i}else n=i
if(n)c.A()
else throw A.b(B.b)}}c.n()
n=c.d
if(!(n>=0&&n<q))return A.a(s,n)
f=s[n]
if(f===44){c.d=n+1
c.n()
continue}if(f===125){c.d=n+1
break}throw A.b(B.b)}else c.F(125)
e=c.d
d=l<0?$.Y():c.U(l,1)
c.d=e
if(m===111){if(o!=null)throw A.b(B.b)
o=d}else if(m===((p.length&1)===0?100:103))B.a.i(p,d)
else throw A.b(B.b)
c.n()
n=c.d
if(!(n>=0&&n<q))return A.a(s,n)
f=s[n]
if(f===44){c.d=n+1
c.n()
continue}if(f===93){c.d=n+1
break}throw A.b(B.b)}s=p.length
if(s===0)return null
if((s&1)===1)B.a.i(p,B.a.gaH(p))
return A.kK(p,o==null?$.Y():o)},
hS(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(a!==1&&a!==2)throw A.b(B.b)
c.d=b
c.F(123)
c.n()
s=c.d
if(s<c.b){r=c.a
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]!==125}else s=!1
q=null
p=-1
if(s)for(s=c.a,r=s.length;;){o=c.a5()
n=c.a4(o)
c.n()
c.F(58)
c.n()
m=n-o===1
if(m){if(!(o>=0&&o<r))return A.a(s,o)
l=s[o]===112}else l=!1
if(l){k=c.K()
j=B.d.D(k)
if(j!==k)A.k(B.b)
q=j}else{if(m){if(!(o>=0&&o<r))return A.a(s,o)
m=s[o]===107}else m=!1
if(m){p=c.d
c.A()}else throw A.b(B.b)}c.n()
m=c.d
if(!(m>=0&&m<r))return A.a(s,m)
i=s[m]
if(i===44){c.d=m+1
c.n()
continue}if(i===125){c.d=m+1
break}throw A.b(B.b)}else c.F(125)
if(q==null||q<=0||p<0)throw A.b(B.b)
h=c.hY(p,-1,q)
g=a0<0?$.aZ():c.be(a0,2,!0)
f=a1<0?$.aZ():c.be(a1,2,!0)
e=a2<0?null:c.U(a2,1)
d=a3<0?null:c.U(a3,1)
return A.kM(q,h,g,f,a===2,e,d)},
hR(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a={}
a.a=!0
a.b=a.c=!1
a.d=null
s=this.i_(a0,0,new A.iU(a),!0,new A.iV(a))
r=A.f([],t.I)
q=s.b
if(a.b&&q!=null){p=a.d
p.toString
o=q.b
n=A.aS(o,!1,!1,t.y)
m=a.a
for(l=p.length,k=0;k<o;++k){j=k*2
i=j<l
h=i?p[j]:0
if(i){++j
if(!(j<l))return A.a(p,j)
g=p[j]}else g=0
B.a.l(n,k,h===0?m:h===1)
m=g===0?n[k]:g===1}f=this.CW.ch
for(j=o-1,i=q.w,e=f.d,k=0;k<o;++k){d=k*2
if(d<l){++d
if(!(d<l))return A.a(p,d)
g=p[d]}else g=0
d=i+k
c=B.c.P(d,1024)
if(!(c>=0&&c<e.length))return A.a(e,c)
b=e[c]
d-=c*1024
if(!(d>=0&&d<1024))return A.a(b,d)
d=b[d]
b=n[k]
if((d&1)!==0)d=b
else d=g!==0?g===1:B.a.h(n,Math.min(k+1,j))
B.a.i(r,new A.T(b,d))}}this.ae(B.c.P(s.gbt(),6))
p=!a.c||a.a
return new A.ah(s,p,r.length===0?B.ab:r,a1)},
bf(a,b,c,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
t.V.a(a3)
t.e.a(c)
d.d=a
d.F(123)
d.n()
s=d.d
r=d.b
if(s<r){q=d.a
if(!(s>=0&&s<q.length))return A.a(q,s)
s=q[s]!==125}else s=!1
p=null
o=-1
if(s)for(s=d.a,q=s.length;;){n=d.a5()
m=d.a4(n)
d.n()
d.F(58)
d.n()
l=m-n
k=l===1
if(k){if(!(n>=0&&n<q))return A.a(s,n)
j=s[n]===97}else j=!1
if(j){i=d.K()
h=B.d.D(i)
if(h!==i)A.k(B.b)
if(h!==0&&h!==1)throw A.b(B.b)
p=h}else{if(k){if(!(n>=0&&n<q))return A.a(s,n)
j=s[n]===107}else j=!1
if(j){o=d.d
d.A()}else{if(k){if(!(n>=0&&n<q))return A.a(s,n)
j=s[n]===120}else j=!1
if(j){l=d.d
if(!(l>=0&&l<q))return A.a(s,l)
if(s[l]===34){g=d.a5()
if(d.a4(g)!==g)throw A.b(B.b)}else if(!d.af())throw A.b(B.b)}else{j=!1
if(l===2){if(!(n>=0&&n<q))return A.a(s,n)
if(s[n]===105){l=n+1
if(!(l<q))return A.a(s,l)
l=s[l]===120}else l=j}else l=j
if(!l)if(k){if(!(n>=0&&n<q))return A.a(s,n)
l=s[n]===108}else l=!1
else l=!0
if(l)d.A()
else throw A.b(B.b)}}}d.n()
l=d.d
if(!(l>=0&&l<q))return A.a(s,l)
f=s[l]
if(f===44){d.d=l+1
d.n()
continue}if(f===125){d.d=l+1
break}throw A.b(B.b)}else d.F(125)
if(o<0)throw A.b(B.b)
d.d=o
s=d.a
q=s.length
if(!(o<q))return A.a(s,o)
e=!1
if(s[o]===91){d.d=o+1
d.n()
l=d.d
if(l<r){if(!(l>=0&&l<q))return A.a(s,l)
s=s[l]===123}else s=!1
if(s)e=p===1||d.iz(l)
else if(p===1)throw A.b(B.b)}else if(p===1)throw A.b(B.b)
if(!e)return d.hW(o,b,a0,a1,a2,a3,a5)
return d.hQ(o,b,c,a0,a1,a2,a3,a4,a5)},
U(a,b){return this.bf(a,b,null,!1,0,!1,null,!1,0)},
hX(a,b,c){return this.bf(a,b,null,c,0,!1,null,!1,0)},
be(a,b,c){return this.bf(a,b,null,!1,0,!1,null,c,0)},
hY(a,b,c){return this.bf(a,b,null,!1,c,!1,null,!1,0)},
i_(a,b,c,d,e){return this.bf(a,b,c,!1,0,d,e,!1,0)},
hZ(a,b,c){return this.bf(a,b,null,!1,0,!1,null,!1,c)},
iz(a){var s,r,q,p,o,n,m=this,l=m.d
m.d=a+1
m.n()
s=m.d
r=m.b
if(s<r){q=m.a
if(!(s>=0&&s<q.length))return A.a(q,s)
s=q[s]===125}else s=!1
if(s){m.d=l
return!1}for(s=m.a,q=s.length;m.d<r;){p=m.a5()
o=m.a4(p)
m.n()
m.F(58)
m.n()
if(o-p===1){if(!(p>=0&&p<q))return A.a(s,p)
n=s[p]===116}else n=!1
if(n){s=m.af()
m.d=l
return!s}m.A()
m.n()
n=m.d
if(n>=r)break
if(!(n>=0&&n<q))return A.a(s,n)
if(s[n]===44){m.d=n+1
m.n()
continue}break}m.d=l
return!1},
hW(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=this,j=null
t.V.a(f)
k.d=a
if(e){s=k.bY(a,j,0,-1,-1,!1,0,f)
r=new Float32Array(s)
B.e.v(r,0,s,k.w)
return new A.K(r,j,!1,c)}if(d>0){s=k.bZ(a,d,j,0)
r=new Float32Array(s)
B.e.v(r,0,s,k.w)
return new A.K(r,j,!1,c)}q=k.CW
p=q.CW
if(p==null)p=q.CW=A.kS()
q=k.a
if(!(a>=0&&a<q.length))return A.a(q,a)
if(q[a]===91){o=k.bz()
if(o<b)throw A.b(B.b)
if(b===1){q=k.w
if(0>=q.length)return A.a(q,0)
return p.bs(q[0],c)}if(b===2){if(o>2){q=k.x
if(2>=q.length)return A.a(q,2)
q=q[2]!==g}else q=!1
if(q)throw A.b(B.b)
q=k.w
n=q.length
if(0>=n)return A.a(q,0)
m=q[0]
if(1>=n)return A.a(q,1)
return p.cB(m,q[1],c)}q=k.w
n=q.length
if(0>=n)return A.a(q,0)
m=q[0]
if(1>=n)return A.a(q,1)
l=q[1]
if(2>=n)return A.a(q,2)
return p.cC(m,l,q[2],c)}else{if(b!==1)throw A.b(B.b)
return p.bs(k.fb(),c)}},
bz(){var s,r,q,p,o,n,m,l,k,j=this
j.F(91)
j.n()
s=j.d
if(s<j.b){r=j.a
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]===93}else r=!1
if(r){j.d=s+1
return 0}for(s=j.a,r=s.length,q=0;;){p=j.K()
if(Math.abs(p)>34028234663852886e22)throw A.b(B.b)
o=j.w
n=o.length
if(q>=n){m=new Float32Array(n*2)
B.e.v(m,0,q,o)
j.w=m}o=j.x
n=o.length
if(q>=n){l=new Float64Array(n*2)
B.i.v(l,0,q,o)
j.x=l
o=l}n=j.w
n.$flags&2&&A.d(n)
if(!(q<n.length))return A.a(n,q)
n[q]=p
o.$flags&2&&A.d(o)
if(!(q<o.length))return A.a(o,q)
o[q]=p;++q
j.n()
o=j.d
if(!(o>=0&&o<r))return A.a(s,o)
k=s[o]
if(k===44){j.d=o+1
j.n()
continue}if(k===93){j.d=o+1
return q}throw A.b(B.b)}},
bY(a,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
t.V.a(a6)
b.d=a
s=b.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]===91
if(q){b.d=a+1
b.n()}b.F(123)
b.n()
p=b.d
if(p<b.b){if(!(p>=0&&p<r))return A.a(s,p)
p=s[p]!==125}else p=!1
o=null
n=-1
m=-1
l=-1
if(p)for(;;){k=b.a5()
j=b.a4(k)
b.n()
b.F(58)
b.n()
p=j-k===1
if(p){if(!(k>=0&&k<r))return A.a(s,k)
i=s[k]===99}else i=!1
if(i)o=b.b1()
else{if(p){if(!(k>=0&&k<r))return A.a(s,k)
i=s[k]===118}else i=!1
if(i){n=b.d
b.A()}else{if(p){if(!(k>=0&&k<r))return A.a(s,k)
i=s[k]===105}else i=!1
if(i){m=b.d
b.A()}else{if(p){if(!(k>=0&&k<r))return A.a(s,k)
p=s[k]===111}else p=!1
if(p){l=b.d
b.A()}else throw A.b(B.b)}}}b.n()
p=b.d
if(!(p>=0&&p<r))return A.a(s,p)
h=s[p]
if(h===44){b.d=p+1
b.n()
continue}if(h===125){b.d=p+1
break}throw A.b(B.b)}else b.F(125)
if(q){b.n()
b.F(93)}if(o==null||n<0||m<0||l<0)throw A.b(B.b)
if(a6!=null)a6.$4(a3,a4,a5,o)
g=b.d9(n,a0,a1,0,a2)
f=g*6
if(a2>=0&&f!==a2)throw A.b(B.b)
e=a0==null?b.w:a0
d=b.d9(m,e,a1,2,f)
c=b.d9(l,e,a1,4,f)
if(d!==g||c!==g)throw A.b(B.b)
return f},
d9(a,b,c,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
d.d=a
d.F(91)
d.n()
s=d.d
if(s<d.b){r=d.a
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]===93}else r=!1
if(r){d.d=s+1
return 0}s=b==null
q=s?d.w:b
p=a1>=0?B.c.P(a1,6):-1
for(r=d.a,o=r.length,n=p>=0,m=0;;){d.F(91)
d.n()
l=d.K()
if(Math.abs(l)>34028234663852886e22)A.k(B.b)
d.n()
d.F(44)
d.n()
k=d.K()
if(Math.abs(k)>34028234663852886e22)A.k(B.b)
d.n()
d.F(93)
if(n&&m>=p)throw A.b(B.b)
j=c+m*6+a0
if(s&&j+6>q.length){i=q.length
h=i*2
for(g=j+6;h<g;)h*=2
f=new Float32Array(h)
B.e.v(f,0,i,q)
d.w=f
q=f}q.$flags&2&&A.d(q)
i=q.length
if(!(j>=0&&j<i))return A.a(q,j)
q[j]=l
g=j+1
if(!(g<i))return A.a(q,g)
q[g]=k;++m
d.n()
g=d.d
if(!(g>=0&&g<o))return A.a(r,g)
e=r[g]
if(e===44){d.d=g+1
d.n()
continue}if(e===93){d.d=g+1
return m}throw A.b(B.b)}},
bZ(a,b,c,d){var s,r,q,p,o,n,m,l=this
l.d=a
s=l.bz()
r=b*4
if(s<r||(s-r&1)===1)throw A.b(B.b)
q=c==null?l.w:c
for(p=0;p<s;++p){o=l.w
if(!(p<o.length))return A.a(o,p)
n=o[p]
if(p<r&&B.c.a7(p,4)!==0){m=A.c3(n)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}o=d+p
q.$flags&2&&A.d(q)
if(!(o>=0&&o<q.length))return A.a(q,o)
q[o]=n}return s},
cQ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this
k.d=a
s=e==null?k.w:e
r=k.a
if(!(a>=0&&a<r.length))return A.a(r,a)
if(r[a]===91){q=k.bz()
if(q<b)throw A.b(B.b)
r=!1
if(b===2)if(q>2){r=k.x
if(2>=r.length)return A.a(r,2)
r=r[2]!==c}if(r)throw A.b(B.b)
for(r=k.w,p=r.length,o=s.$flags|0,n=0;n<b;++n){m=f+n
if(!(n<p))return A.a(r,n)
l=r[n]
o&2&&A.d(s)
if(!(m>=0&&m<s.length))return A.a(s,m)
s[m]=l}return b}else{if(b!==1)throw A.b(B.b)
r=k.fb()
s.$flags&2&&A.d(s)
if(!(f>=0&&f<s.length))return A.a(s,f)
s[f]=r
return 1}},
fa(a,b){var s,r,q,p,o,n,m,l=this
l.d=a
s=l.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
if(s[a]===91){l.d=a+1
l.n()
q=l.d
if(q<l.b){if(!(q>=0&&q<r))return A.a(s,q)
q=s[q]===93}else q=!1
if(q)throw A.b(B.b)
for(p=0;;p=n){o=l.K()
if(p>=8)throw A.b(B.b)
n=p+1
b.$flags&2&&A.d(b)
if(!(p<8))return A.a(b,p)
b[p]=o
l.n()
q=l.d
if(!(q>=0&&q<r))return A.a(s,q)
m=s[q]
if(m===44){l.d=q+1
l.n()
continue}if(m===93){l.d=q+1
return n}throw A.b(B.b)}}else{s=l.K()
b.$flags&2&&A.d(b)
b[0]=s
return 1}},
hQ(h9,i0,i1,i2,i3,i4,i5,i6,i7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6=this,h7=null,h8={}
t.V.a(i5)
t.e.a(i1)
h6.d=h9
h6.F(91)
h6.n()
s=h6.d
r=h6.b
if(s<r){q=h6.a
if(!(s>=0&&s<q.length))return A.a(q,s)
s=q[s]===93}else s=!1
if(s)throw A.b(B.b)
h8.a=0
for(s=h6.a,q=s.length;;){p=h8.a
o=h6.r
n=o.length
if(p>=n){m=new Int32Array(n*2)
B.f.v(m,0,p,o)
h6.r=m
p=m}else p=o
o=h8.a++
n=h6.d
p.$flags&2&&A.d(p)
if(!(o<p.length))return A.a(p,o)
p[o]=n
h6.A()
h6.n()
n=h6.d
if(!(n>=0&&n<q))return A.a(s,n)
l=s[n]
if(l===44){h6.d=n+1
h6.n()
continue}if(l===93){h6.d=n+1
break}throw A.b(B.b)}for(k=0,j=0;p=h8.a,j<p;++j){p=h6.r
if(!(j<p.length))return A.a(p,j)
h6.d=p[j]
h6.F(123)
h6.n()
p=h6.d
if(p<r){if(!(p>=0&&p<q))return A.a(s,p)
p=s[p]!==125}else p=!1
i=!1
h=!1
if(p)for(;;){g=h6.a5()
f=h6.a4(g)
h6.n()
h6.F(58)
h6.n()
p=f-g===1
if(p){if(!(g>=0&&g<q))return A.a(s,g)
o=s[g]===101}else o=!1
if(o){if(!h6.af()){h6.A()
i=!0}}else{if(p){if(!(g>=0&&g<q))return A.a(s,g)
p=s[g]===104}else p=!1
if(p){if(!h6.af())h=h6.K()===1}else h6.A()}h6.n()
p=h6.d
if(!(p>=0&&p<q))return A.a(s,p)
l=s[p]
if(l===44){h6.d=p+1
h6.n()
continue}if(l===125){h6.d=p+1
break}throw A.b(B.b)}if(i){if(j===h8.a-1&&!h)throw A.b(B.b);++k}}o=h6.CW
e=o.cy
if(e==null||e.length<p){n=Math.max(16,p)
e=o.cy=new Float64Array(n)}d=o.db
c=p*3
if(d==null||d.length<c){p=Math.max(48,c)
d=o.db=new Int32Array(p)}h8.b=null
b=A.bh()
a=A.bh()
a0=A.bh()
a1=A.bh()
a2=h8.a
a3=new A.iT(h8,h6)
for(p=d.$flags|0,o=i3>0,n=e.$flags|0,a4=e.length,a5=i0===2,a6=!a5,a7=h6.c.a,a8=h6.as,a9=h6.Q,b0=h6.z,b1=h6.y,b2=t.S,b3=t.K,b4=!1,b5=0,b6=!1,b7=!0,b8=0,b9=0,j=0;j<h8.a;++j){c0=h6.r
if(!(j<c0.length))return A.a(c0,j)
h6.d=c0[j]
h6.F(123)
h6.n()
c0=h6.d
if(c0<r){if(!(c0>=0&&c0<q))return A.a(s,c0)
c0=s[c0]!==125}else c0=!1
c1=h7
c2=-1
c3=-1
c4=-1
c5=-1
c6=-1
c7=-1
c8=!1
if(c0)for(;;){g=h6.a5()
f=h6.a4(g)
h6.n()
h6.F(58)
h6.n()
c0=f-g
c9=c0===1
if(c9){if(!(g>=0&&g<q))return A.a(s,g)
d0=s[g]===116}else d0=!1
if(d0)c1=h6.K()
else{if(c9){if(!(g>=0&&g<q))return A.a(s,g)
d0=s[g]===115}else d0=!1
if(d0){if(!h6.af()){c2=h6.d
h6.A()}}else{if(c9){if(!(g>=0&&g<q))return A.a(s,g)
d0=s[g]===101}else d0=!1
if(d0){if(!h6.af()){c3=h6.d
h6.A()}}else{if(c9){if(!(g>=0&&g<q))return A.a(s,g)
d0=s[g]===104}else d0=!1
if(d0){if(!h6.af())c8=h6.K()===1}else{if(c9){if(!(g>=0&&g<q))return A.a(s,g)
d0=s[g]===111}else d0=!1
if(d0){if(!h6.af()){c4=h6.d
h6.A()}}else{if(c9){if(!(g>=0&&g<q))return A.a(s,g)
d0=s[g]===105}else d0=!1
if(d0){if(!h6.af()){c5=h6.d
h6.A()}}else{c0=c0===2
d0=!1
if(c0){if(!(g>=0&&g<q))return A.a(s,g)
if(s[g]===116){d0=g+1
if(!(d0<q))return A.a(s,d0)
d0=s[d0]===111}}if(d0){if(!h6.af()){c6=h6.d
h6.A()}}else{d0=!1
if(c0){if(!(g>=0&&g<q))return A.a(s,g)
if(s[g]===116){c0=g+1
if(!(c0<q))return A.a(s,c0)
c0=s[c0]===105}else c0=d0}else c0=d0
if(c0){if(!h6.af()){c7=h6.d
h6.A()}}else{if(c9){if(!(g>=0&&g<q))return A.a(s,g)
c0=s[g]===110}else c0=!1
if(c0)h6.A()
else throw A.b(B.b)}}}}}}}}h6.n()
c0=h6.d
if(!(c0>=0&&c0<q))return A.a(s,c0)
l=s[c0]
if(l===44){h6.d=c0+1
h6.n()
continue}if(l===125){h6.d=c0+1
break}throw A.b(B.b)}if(c1==null)throw A.b(B.b)
c0=j===0
if(!c0){c9=j-1
if(!(c9>=0&&c9<a4))return A.a(e,c9)
c9=c1<=e[c9]}else c9=!1
if(c9)throw A.b(B.b)
n&2&&A.d(e)
if(!(j<a4))return A.a(e,j)
e[j]=c1
if(c6<0!==c7<0)throw A.b(B.b)
c9=c6>=0
if(c9){h6.d=c6
d1=h6.bz()
if(d1<2)throw A.b(B.b)
if(a6)for(d0=h6.w,d2=d0.length,d3=0;d3<d1;++d3){if(!(d3<d2))return A.a(d0,d3)
if(d0[d3]!==0)throw A.b(B.b)}d0=h6.w
d2=d0.length
if(0>=d2)return A.a(d0,0)
d4=d0[0]
if(1>=d2)return A.a(d0,1)
d5=d0[1]
if(d4!==0||d5!==0){d6=h8.b
if(d6==null)d6=a3.$0()
d0=j*4
d6.$flags&2&&A.d(d6)
d2=d6.length
if(!(d0<d2))return A.a(d6,d0)
d6[d0]=d4;++d0
if(!(d0<d2))return A.a(d6,d0)
d6[d0]=d5
b4=!0}}if(c7>=0){h6.d=c7
d1=h6.bz()
if(d1<2)throw A.b(B.b)
if(a6)for(d0=h6.w,d2=d0.length,d3=0;d3<d1;++d3){if(!(d3<d2))return A.a(d0,d3)
if(d0[d3]!==0)throw A.b(B.b)}d0=h6.w
d2=d0.length
if(0>=d2)return A.a(d0,0)
d4=d0[0]
if(1>=d2)return A.a(d0,1)
d5=d0[1]
if(d4!==0||d5!==0){d6=h8.b
if(d6==null)d6=a3.$0()
d0=j*4
d2=d0+2
d6.$flags&2&&A.d(d6)
d7=d6.length
if(!(d2<d7))return A.a(d6,d2)
d6[d2]=d4
d0+=3
if(!(d0<d7))return A.a(d6,d0)
d6[d0]=d5
b4=!0}}if(c0){if(c2<0)throw A.b(B.b)
if(i4){c0=h6.bY(c2,h7,0,-1,0,!1,h8.a,i5)
a.b=c0}else if(o){c0=h6.bZ(c2,i3,h7,0)
a.b=c0}else{c0=h6.cQ(c2,i0,i7,i2,h7,0)
a.b=c0}d0=h8.a
if(d0===1){d8=new Float32Array(c0)
B.e.v(d8,0,c0,h6.w)
return new A.K(d8,h7,!1,i2)}if(a7)d2=c0>=32
else d2=!1
if(d2)c0=(c0+3&4294967292)>>>0
a0.b=c0
c0=a1.b=(d0+k)*c0
d0=h6.CW
d9=d0.dx
if(d9!=null){d2=d9.length
d2=d2<c0}else d2=!0
if(d2){c0=Math.max(256,c0)
d9=d0.dx=new Float32Array(c0)}b.b=d9
c0=a.b
if(c0===a)A.k(A.t(""))
B.e.v(d9,0,c0,h6.w)
c0=a0.b
if(c0===a0)A.k(A.t(""))
d0=a.b
if(d0===a)A.k(A.t(""))
if(typeof c0!=="number")return c0.aK()
if(typeof d0!=="number")return A.r(d0)
if(c0>d0){d2=b.b
if(d2===b)A.k(A.t(""))
J.dc(d2,d0,c0,0)}}else{c0=a0.b
if(c0===a0)A.k(A.t(""))
if(typeof c0!=="number")return A.r(c0)
e0=j*c0
if(c2<0){c0=b.b
if(c0===b)A.k(A.t(""))
d0=a.b
if(d0===a)A.k(A.t(""))
if(typeof d0!=="number")return A.r(d0)
J.lt(c0,e0,e0+d0,c0,b5)}else if(i4){c0=b.b
if(c0===b)A.k(A.t(""))
d0=a.b
if(d0===a)A.k(A.t(""))
h6.bY(c2,c0,e0,d0,j,!1,h8.a,i5)}else if(o){c0=b.b
if(c0===b)A.k(A.t(""))
e1=h6.bZ(c2,i3,c0,e0)
c0=a.b
if(c0===a)A.k(A.t(""))
if(e1!==c0)throw A.b(B.b)}else{c0=b.b
if(c0===b)A.k(A.t(""))
h6.cQ(c2,i0,i7,i2,c0,e0)}c0=a0.b
if(c0===a0)A.k(A.t(""))
d0=a.b
if(d0===a)A.k(A.t(""))
if(typeof c0!=="number")return c0.aK()
if(typeof d0!=="number")return A.r(d0)
if(c0>d0){d2=b.b
if(d2===b)A.k(A.t(""))
J.dc(d2,e0+d0,e0+c0,0)}}e2=(c8?1:0)|8
if(c9)e2|=4
c0=a0.b
if(c0===a0)A.k(A.t(""))
if(typeof c0!=="number")return A.r(c0)
b5=j*c0
if(c3>=0){e3=a2+1
e0=a2*c0
if(i4){c0=b.b
if(c0===b)A.k(A.t(""))
c9=a.b
if(c9===a)A.k(A.t(""))
h6.bY(c3,c0,e0,c9,j,!0,h8.a,i5)}else if(o){c0=b.b
if(c0===b)A.k(A.t(""))
e1=h6.bZ(c3,i3,c0,e0)
c0=a.b
if(c0===a)A.k(A.t(""))
if(e1!==c0)throw A.b(B.b)}else{c0=b.b
if(c0===b)A.k(A.t(""))
h6.cQ(c3,i0,i7,i2,c0,e0)}c0=a0.b
if(c0===a0)A.k(A.t(""))
c9=a.b
if(c9===a)A.k(A.t(""))
if(typeof c0!=="number")return c0.aK()
if(typeof c9!=="number")return A.r(c9)
if(c0>c9){d0=b.b
if(d0===b)A.k(A.t(""))
J.dc(d0,e0+c9,e0+c0,0)}B.f.l(d,h8.a+j,e0)
e2=(e2|2)>>>0
b5=e0
a2=e3}else{c9=h8.a
d0=Math.min(j+1,c9-1)
B.f.l(d,c9+j,d0*c0)}c0=2*h8.a+j
p&2&&A.d(d)
c9=d.length
if(!(c0<c9))return A.a(d,c0)
d[c0]=0
if(!c8&&c4>=0&&c5>=0){e4=h6.f0(c4,b1,b0)
e5=h6.cx
e6=h6.f0(c5,a9,a8)
e7=h6.cx
e8=Math.max(Math.max(e4,e5),Math.max(e6,e7))
c0=!1
if(e8!==1){d0=a.b
if(d0===a)A.k(A.t(""))
if(e8!==d0)c0=!(a5&&e8===3)}if(c0)throw A.b(B.b)
c0=e4===1
d0=!0
if(!(!c0&&e4!==e8))if(!(e5!==1&&e5!==e8))if(!(e6!==1&&e6!==e8))d0=e7!==1&&e7!==e8
if(d0)throw A.b(B.b)
if(i6){d0=a.b
if(d0===a)A.k(A.t(""))}else{d0=a.b
if(d0===a)A.k(A.t(""))
d0=Math.min(A.jJ(d0),1)}d1=Math.min(A.jJ(d0),e8)
d0=h6.at
d2=d1*4
if(d0.length<d2){d0=Math.max(8,d2)
d0=new Float64Array(d0)
h6.at=d0}for(d2=e7===1,d7=e6===1,e9=e5===1,f0=0;f0<d1;++f0){d0=c0?0:f0
if(!(d0<8))return A.a(b1,d0)
f1=B.d.G(b1[d0],0,1)
d0=e9?0:f0
if(!(d0<8))return A.a(b0,d0)
f2=b0[d0]
d0=d7?0:f0
if(!(d0<8))return A.a(a9,d0)
f3=B.d.G(a9[d0],0,1)
d0=d2?0:f0
if(!(d0<8))return A.a(a8,d0)
f4=a8[d0]
f5=f0*4
d0=h6.at
d0.$flags&2&&A.d(d0)
f6=d0.length
if(!(f5<f6))return A.a(d0,f5)
d0[f5]=f1
f7=f5+1
if(!(f7<f6))return A.a(d0,f7)
d0[f7]=f2
f7=f5+2
if(!(f7<f6))return A.a(d0,f7)
d0[f7]=f3
f7=f5+3
if(!(f7<f6))return A.a(d0,f7)
d0[f7]=f4
if(f1!==f2||f3!==f4)e2=(e2&4294967287)>>>0}if((e2&8)===0){if(d1>1){c0=d0.length
f0=1
for(;;){if(!(f0<d1)){f8=!0
break}f5=f0*4
if(!(f5<c0))return A.a(d0,f5)
d2=d0[f5]
if(0>=c0)return A.a(d0,0)
d7=!0
if(d2===d0[0]){d2=f5+1
if(!(d2<c0))return A.a(d0,d2)
d2=d0[d2]
if(1>=c0)return A.a(d0,1)
if(d2===d0[1]){d2=f5+2
if(!(d2<c0))return A.a(d0,d2)
d2=d0[d2]
if(2>=c0)return A.a(d0,2)
if(d2===d0[2]){d2=f5+3
if(!(d2<c0))return A.a(d0,d2)
d2=d0[d2]
if(3>=c0)return A.a(d0,3)
d2=d2!==d0[3]}else d2=d7}else d2=d7}else d2=d7
if(d2){f8=!1
break}++f0}if(f8)d1=1}for(c0=h6.at,d0=c0.length,f0=0;f0<d1;++f0){d2=f0*4
d7=d2+1
if(!(d7<d0))return A.a(c0,d7)
f2=c0[d7]
d2+=3
if(!(d2<d0))return A.a(c0,d2)
f4=c0[d2]
if(!isFinite(f2)||Math.abs(f2)>1e15||!isFinite(f4)||Math.abs(f4)>1e15)b7=!1}c0=h6.CW
f9=c0.ay
if(f9==null){d0=new Float64Array(64)
f9=c0.ay=new A.fa(new A.df(d0),A.B(b2,b3),new DataView(new ArrayBuffer(8)))}c0=h6.at
if(d1===1){d0=c0.length
if(0>=d0)return A.a(c0,0)
d2=c0[0]
if(1>=d0)return A.a(c0,1)
d7=c0[1]
if(2>=d0)return A.a(c0,2)
e9=c0[2]
if(3>=d0)return A.a(c0,3)
g0=f9.h8(d2,d7,e9,c0[3])}else g0=f9.fF(c0,d1*4)
c0=2*h8.a+j
if(!(c0<c9))return A.a(d,c0)
d[c0]=g0
e2=(e2|d1<<4)>>>0
if(d1>b8)b8=d1
if(g0>b9)b9=g0
b6=!0}}if(!(j<c9))return A.a(d,j)
d[j]=e2}if(!b4){h8.b=null
g1=i1==null?h7:i1.$0()
if(g1==null)g1=!0
for(s=d.length,g2=!1,j=0;r=h8.a,j<r;++j){if(!(j<s))return A.a(d,j)
q=d[j]
p&2&&A.d(d)
d[j]=(q&4294967291)>>>0
if(j<r-1&&(d[j]&1)===0){g3=!1
if(g1){q=a0.b
if(q===a0)A.k(A.t(""))
if(typeof q!=="number")return A.r(q)
g4=j*q
r+=j
if(!(r<s))return A.a(d,r)
g5=d[r]
g6=0
for(;;){r=a.b
if(r===a)A.k(A.t(""))
if(typeof r!=="number")return A.r(r)
if(!(g6<r)){g3=!0
break}r=b.b
if(r===b)A.k(A.t(""))
r=J.v(r,g4+g6)
q=b.b
if(q===b)A.k(A.t(""))
if(r!==J.v(q,g5+g6))break;++g6}}if(g3)d[j]=(d[j]|1)>>>0
else g2=!0}}if(!g2){for(q=2*r,j=0;j<r;++j){if(!(j<s))return A.a(d,j)
o=d[j]
p&2&&A.d(d)
d[j]=o&15
o=q+j
if(!(o<s))return A.a(d,o)
d[o]=0}b6=!1
b7=!0
b8=0
b9=0}}g7=k===0&&b8<16&&B.c.O(b9,2)<8388608
g8=h8.a
if(g7)for(s=d.length,r=2*g8,j=0;j<g8;++j){if(!(j<s))return A.a(d,j)
q=d[j]
o=r+j
if(!(o<s))return A.a(d,o)
o=B.c.O(d[o],2)
p&2&&A.d(d)
d[j]=(q&255|o<<8)>>>0}else g8*=3
g9=b6?h6.CW.ay.a:$.kj()
s=h6.CW
h0=s.ch
if(h0==null)h0=s.ch=A.md(g9)
h1=h0.fH(e,h8.a)
s=b.a1()
r=a1.a1()
if(a7){q=a.a1()
if(typeof q!=="number")return q.aB()
q=q>=32}else q=!1
h2=h0.fI(s,r,q)
h3=h0.fE(d,g8)
s=h8.b
h4=s!=null?h0.fG(s,h8.a*4):-1
h5=A.lJ(b.a1(),0,a1.a1())
s=h8.a
r=a.a1()
return new A.K(h7,A.lI(h0.a,g7,s,b7,h3,a7,a0.a1(),h4,h1,a1.a1(),h2,h5,r),a7,i2)},
f0(a,b,c){var s,r,q,p,o,n,m,l,k,j=this
j.d=a
j.F(123)
j.n()
s=j.d
if(s<j.b){r=j.a
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]!==125}else s=!1
q=-1
p=-1
if(s)for(s=j.a,r=s.length;;){o=j.a5()
n=j.a4(o)
j.n()
j.F(58)
j.n()
m=n-o===1
if(m){if(!(o>=0&&o<r))return A.a(s,o)
l=s[o]===120}else l=!1
if(l)q=j.fa(j.d,b)
else{if(m){if(!(o>=0&&o<r))return A.a(s,o)
m=s[o]===121}else m=!1
if(m)p=j.fa(j.d,c)
else throw A.b(B.b)}j.n()
m=j.d
if(!(m>=0&&m<r))return A.a(s,m)
k=s[m]
if(k===44){j.d=m+1
j.n()
continue}if(k===125){j.d=m+1
break}throw A.b(B.b)}if(q<=0||p<=0)throw A.b(B.b)
j.cx=p
return q}}
A.iW.prototype={
$0(){return this.a.a!=null},
$S:9}
A.iX.prototype={
$1(a){return this.a.a=a},
$S:77}
A.iY.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=t.u
j.a(a)
for(s=J.I(a),r=t.n,q=t.o,p=t.j,o=this.b,n=this.a,m=0;m<s.gp(a);++m){l=s.h(a,m)
if(l instanceof A.D){B.a.i(o,l)
n.ae(1)}else if(l instanceof A.O){k=l.a
this.$1(p.b(k)?j.a(k):A.f([r.a(k)],q))}}},
$S:10}
A.iV.prototype={
$4(a,b,c,d){var s,r,q,p,o,n,m=this.a
if(!m.c){s=m.a=d
m.c=!0}else{s=m.a
if(d!==s)m.b=!0}if(a>=0)r=m.b||m.d!=null
else r=!1
if(r){q=m.d
if(q==null){r=c*2
p=m.d=new Uint8Array(r)
o=s?1:2
for(n=0;n<a;++n){m=n*2
if(!(m<r))return A.a(p,m)
p[m]=o}if(b){m=a*2
if(!(m>=0&&m<r))return A.a(p,m)
p[m]=o}q=p}m=b?1:0
m=a*2+m
s=d?1:2
q.$flags&2&&A.d(q)
if(!(m>=0&&m<q.length))return A.a(q,m)
q[m]=s}},
$S:78}
A.iU.prototype={
$0(){return!this.a.b},
$S:9}
A.iT.prototype={
$0(){var s,r=this.b.CW,q=r.dy,p=this.a,o=p.a*4
if(q==null||q.length<o){s=Math.max(64,o)
q=r.dy=new Float32Array(s)}else B.e.au(q,0,o,0)
return p.b=q},
$S:17}
A.bp.prototype={
aX(a){var s=this.a,r=s.length
if(r>=a)return s
while(r<a)r*=2
return this.a=new Float64Array(r)},
Y(a){var s=a?256:4096
if(this.a.length>s)this.a=new Float64Array(256)},
az(){return this.Y(!1)}}
A.ag.prototype={
gS(a){return this.f===0&&this.r===0&&!this.y},
k(a){var s=this
s.x=s.w=s.r=s.f=0
s.y=!1},
Y(a){var s,r,q=this
q.k(0)
s=a?512:8192
if(q.a.length>s){q.a=new Float32Array(512)
q.b=new Float32Array(512)}r=a?32:512
if(q.c.length>r){q.c=new Int32Array(32)
q.d=new Int32Array(32)
q.e=new Uint8Array(32)}},
az(){return this.Y(!1)},
fS(){var s=this,r=Math.max(1,s.f),q=A.cK(Math.max(1,s.r),r)
B.e.v(q.a,0,s.f,s.a)
B.e.v(q.b,0,s.f,s.b)
B.f.v(q.c,0,s.r,s.c)
B.f.v(q.d,0,s.r,s.d)
B.m.v(q.e,0,s.r,s.e)
q.f=s.f
q.r=s.r
r=$.lO
$.lO=r+1
q.w=r
return q},
jD(a){while(this.a.length<a)this.eR()},
eR(){var s,r=this,q=r.a,p=q.length*2,o=new Float32Array(p)
B.e.v(o,0,r.f,q)
s=new Float32Array(p)
B.e.v(s,0,r.f,r.b)
r.a=o
r.b=s},
dF(a){while(this.c.length<a)this.eQ()},
eQ(){var s=this,r=s.c,q=r.length*2,p=new Int32Array(q)
B.f.v(p,0,s.r,r)
s.c=p
r=new Int32Array(q)
B.f.v(r,0,s.r,s.d)
s.d=r
r=new Uint8Array(q)
B.m.v(r,0,s.r,s.e)
s.e=r},
ag(a){var s,r,q,p=this
if(p.y)p.ad()
p.y=!0
p.x=p.f
if(p.r===p.c.length)p.eQ()
s=p.c
r=p.r
q=p.x
s.$flags&2&&A.d(s)
if(!(r<s.length))return A.a(s,r)
s[r]=q
q=p.e
s=a?1:0
q.$flags&2&&A.d(q)
if(!(r<q.length))return A.a(q,r)
q[r]=s},
u(a,b){var s,r,q,p,o=this
if(!(isFinite(a)&&isFinite(b)))return
s=o.f
if(s>o.x){r=o.a
q=s-1
if(!(q>=0&&q<r.length))return A.a(r,q)
p=r[q]
r=o.b
if(!(q<r.length))return A.a(r,q)
if(Math.abs(a-p)+Math.abs(b-r[q])<1e-7)return}if(s===o.a.length)o.eR()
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
dt(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this
if(c7>0&&c8===0){s=b9-2*c1+c3
r=c0-2*c2+c4
q=c1-2*c3+c5
p=c2-2*c4+c6
o=s*s+r*r
n=q*q+p*p
m=o>n?o:n
l=m*(0.5625/c7)
if(isFinite(l)&&l<=16777216){if(l<=1){if(isFinite(c5)&&isFinite(c6))b8.u(c5,c6)
return}k=B.d.D(Math.sqrt(Math.sqrt(l)))+1
if(k<2)k=2
if(k>64)k=64
j=q-s
i=p-r
h=3*s
g=3*r
f=3*(c1-b9)
e=3*(c2-c0)
d=1/k
for(c=1;c<k;++c){b=c*d
b8.u(((j*b+h)*b+f)*b+b9,((i*b+g)*b+e)*b+c0)}if(isFinite(c5)&&isFinite(c6))b8.u(c5,c6)
return}}if(c8>=10){if(isFinite(c5)&&isFinite(c6))b8.u(c5,c6)
return}a=3*c1-(2*b9+c5)
a0=3*c2-(2*c0+c6)
a1=3*c3-(b9+2*c5)
a2=3*c4-(c0+2*c6)
a3=a*a+a0*a0
a4=a1*a1+a2*a2
if(!(isFinite(a3)&&isFinite(a4))){if(isFinite(c5)&&isFinite(c6))b8.u(c5,c6)
return}if(a3*0.0625<=c7&&a4*0.0625<=c7){b8.u(c5,c6)
return}a5=(b9+c1)*0.5
a6=(c0+c2)*0.5
a7=(c1+c3)*0.5
a8=(c2+c4)*0.5
a9=(c3+c5)*0.5
b0=(c4+c6)*0.5
b1=(a5+a7)*0.5
b2=(a6+a8)*0.5
b3=(a7+a9)*0.5
b4=(a8+b0)*0.5
b5=(b1+b3)*0.5
b6=(b2+b4)*0.5
b7=c8+1
b8.dt(b9,c0,a5,a6,b1,b2,b5,b6,c7,b7)
b8.dt(b5,b6,b3,b4,a9,b0,c5,c6,c7,b7)},
a2(a,b,c,d,e,f,g,h,i){return this.dt(a,b,c,d,e,f,g,h,i,0)},
ad(){var s,r,q,p,o,n,m,l,k,j,i=this
if(!i.y)return
s=i.y=!1
r=i.f
q=i.e
p=i.r
if(!(p<q.length))return A.a(q,p)
if(q[p]===1?r-i.x>1:s){s=i.a
q=i.x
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
r=q}}if(r<=i.x)return
s=i.d
s.$flags&2&&A.d(s)
if(!(p<s.length))return A.a(s,p)
s[p]=r
i.r=p+1},
ao(a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a6.r
if(a5===0||a6.f===0)return
a4.jD(a4.f+a6.f)
a4.dF(a4.r+a5)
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
a4.ag(m[c]===1)
a1=a4.f
if(k){a2=a1+a0
B.e.V(s,a1,a2,q,b)
B.e.V(r,a1,a2,p,b)
a1=a2}else{a3=!1
if(b>=0)if(a<=g)if(a<=f)if(a1>=0){a3=a1+a0
a3=a3<=e&&a3<=d}if(a3){if(l)A.ok(q,p,s,r,b,a,a1,a7,b0,b1,b2)
else A.oj(q,p,s,r,b,a,a1,a7,a8,a9,b0,b1,b2)
a1+=a0}}a4.f=a1
a4.ad()}}}
A.aA.prototype={
k(a){var s=this
s.b=0
s.d=s.c=2147483647
s.f=s.e=0},
bd(a){var s=this,r=[s.a,s.b,s.c,s.d,s.e,s.f],q=r[0],p=r[1],o=r[2],n=r[3],m=r[4],l=r[5]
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
Y(a){var s
this.k(0)
s=a?1024:16384
if(this.a.gt().length>s*2)this.a.aJ(2048,0)},
az(){return this.Y(!1)},
jr(){var s,r=this,q=Math.max(1,r.b)*2,p=new A.bt(q)
p.bQ(q)
q=new A.aA(p)
s=r.b*2
if(p.gt().length<s)p.aJ(s,0)
B.f.v(p.gt(),0,s,r.a.gt())
q.b=r.b
q.c=r.c
q.d=r.d
q.e=r.e
q.f=r.f
return q},
bn(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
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
q.aJ(q.gt().length*2,f.b*2)}g=f.a.gt()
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
hm(a){var s,r,q,p,o,n,m,l,k,j,i=this
if(a===0){i.k(0)
return}s=i.a.gt()
for(r=i.b*2,q=s.length,p=s.$flags|0,o=0,n=0;n<r;n+=2){m=n+1
if(!(m<q))return A.a(s,m)
l=s[m]
k=B.c.O(((l&255)+1)*a+128,8)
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
s[j]=(l&4294967040|k-1)>>>0}i.b=B.c.P(o,2)}}
A.fF.prototype={
kg(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
c.k(0)
if(a0>=a2||a1>=a3||a.r===0)return
s=d.b
r=s.length
q=r===0
if(q||a3>r){s=q?d.a:r*2
p=Math.max(a3,s)
s=new Int32Array(p)
B.f.au(s,0,p,-1)
d.b=s}else{q=d.fy
o=d.fx
if(q>=o){n=Math.max(0,o)
m=Math.min(r,q+1)
if(m>n)B.f.au(s,n,m,-1)}}if(d.c.length===0){d.c=new Int32Array(8192)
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
d.cY()
d.go=A.dj(g)
d.id=A.dj(f)
for(e=i+1;e<h;++e){if(!(e<s))return A.a(k,e)
q=k[e]
if(!(e<r))return A.a(j,e)
o=j[e]
d.ff(A.dj(q),A.dj(o))}d.ff(A.dj(g),A.dj(f))}d.hv(b,c)},
kh(a,b,c,d,e,f,g,h,i,j,k){if(k===0||c>=e||d>=f||a.r===0)return!0
return!1},
cY(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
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
B.f.v(k,0,q,j)
d.c=k
q=new Int32Array(e)
B.f.v(q,0,d.r,d.d)
d.d=q
q=new Int32Array(e)
B.f.v(q,0,d.r,d.e)
d.e=q
q=new Int32Array(e)
B.f.v(q,0,d.r,d.f)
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
fh(a,b){var s=this
if(s.ok){if(s.k1===a&&s.k2===b)return
s.cY()}s.k1=a
s.k2=b
s.k4=s.k3=0
s.ok=!0},
aS(a,b,c,d,e){var s,r=this
if(e===0)return
s=r.ch
if(b<s){r.fh(s,a)
r.k3+=e
return}if(b>=r.cx)return
r.fh(b,a)
r.k3+=e
r.k4=r.k4+(c+d)*e},
b2(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=e-c
if(f===0||a<g.CW||a>=g.cy)return
s=B.c.ba(B.c.O(b,8),32)
r=B.c.ba(B.c.O(d,8),32)
q=s*256
p=r*256
if(s===r){g.aS(a,s,b-q,d-q,f)
return}o=d-b
n=b-q
if(d>b){m=g.ch
if(s<m){if(r<m){g.aS(a,m,0,0,f)
return}l=c+B.c.a8((g.db-b)*f,o)
g.aS(a,m,0,0,l-c)
s=g.ch
k=l
n=0}else k=c
for(;;){if(!(s<r&&s<g.cx))break
j=s+1
i=c+B.c.a8((j*256-b)*f,o)
g.aS(a,s,n,256,i-k)
k=i
s=j
n=0}if(s<g.cx)g.aS(a,s,n,d-p,e-k)}else{m=g.cx
if(s>=m){if(r>=m)return
l=c+B.c.a8((g.dy-b)*f,o)
s=m-1
k=l
n=256}else k=c
for(;;){if(!(s>r&&s>=g.ch))break
i=c+B.c.a8((s*256-b)*f,o)
g.aS(a,s,n,0,i-k);--s
k=i
n=256}m=g.ch
h=e-k
if(s<m)g.aS(a,m,0,0,h)
else g.aS(a,s,n,d-p,h)}},
ff(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.go,a=c.id
c.go=a0
c.id=a1
s=a0-b
r=a1-a
if(r===0)return
q=B.c.ba(B.c.O(a,8),32)
p=B.c.ba(B.c.O(a1,8),32)
o=c.CW
n=q<o
if(n&&p<o)return
m=c.cy
l=q>=m
if(l&&p>=m)return
if(q===p){k=q*256
c.b2(q,b,a-k,a0,a1-k)
return}if(r>0){if(n){j=c.dx
i=b+B.c.a8((j-a)*s,r)
h=j
q=o}else{h=a
i=b}for(;;){if(!(q<p&&q<c.cy))break
o=q+1
g=o*256
f=b+B.c.a8((g-a)*s,r)
c.b2(q,i,h-q*256,f,256)
h=g
i=f
q=o}if(q<c.cy){n=q*256
c.b2(q,i,h-n,a0,a1-n)}}else{if(l){j=c.fr
i=b+B.c.a8((j-a)*s,r)
q=m-1
h=j}else{h=a
i=b}if(q===p){if(q>=o){k=q*256
c.b2(q,i,h-k,a0,a1-k)}return}e=q*256
d=b+B.c.a8((e-a)*s,r)
if(q>=o)c.b2(q,i,h-e,d,0);--q
i=d
for(;;){if(!(q>p&&q>=c.CW))break
f=b+B.c.a8((q*256-a)*s,r)
c.b2(q,i,256,f,0);--q
i=f}if(q>=c.CW)c.b2(q,i,256,a0,a1-q*256)}},
hv(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.cY()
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
if(k>m&&l!==0){j=A.kp(l*512,a)
if(j>0)b.bn(o,m,k-m,j)}s=i.d
if(!(n<s.length))return A.a(s,n)
l+=s[n]
s=i.e
if(!(n<s.length))return A.a(s,n)
j=A.kp(l*512-s[n],a)
if(j>0)b.bn(o,k,1,j)
m=k+1
s=i.f
if(!(n<s.length))return A.a(s,n)
n=s[n]}if(l!==0&&m<i.cx){j=A.kp(l*512,a)
if(j>0)b.bn(o,m,i.cx-m,j)}}i.fy=i.CW-1
i.fx=i.cy}}
A.hk.prototype={
$3(a,b,c){A.m2(this.a,this.b,this.c,b,c,a)},
$S:80}
A.hh.prototype={
$3(a,b,c){var s=this.a,r=this.b
return B.c.G(B.d.X((a*(255-s)+b*(255-r)+r*s*c)/255),0,this.c)},
$S:81}
A.hj.prototype={
$1(a){var s,r,q=this
a+=q.a
s=q.b
if(s<0){r=q.c
a=r+(a-r)*r/(r-s)}s=q.d
if(s>1){r=q.c
a=r+(a-r)*(1-r)/(s-r)}return a},
$S:82}
A.aw.prototype={
gp(a){return this.c}}
A.cJ.prototype={}
A.b2.prototype={}
A.bO.prototype={}
A.bP.prototype={}
A.iJ.prototype={
eT(a){var s=this.at,r=a===0?0:a
s.$flags&2&&A.d(s,13)
s.setFloat64(0,r,!0)
return(s.getUint32(0,!0)*2654435761^s.getUint32(4,!0))>>>0},
it(a,b){var s,r,q,p,o,n
if(typeof a=="number"&&typeof b=="number"){s=(this.eT(a)*16777619^this.eT(b))>>>0
r=this.as
q=r.h(0,s)
if(q instanceof A.b2){if(J.l(q.a,a)&&J.l(q.b,b))return q
p=new A.b2(a,b)
r.l(0,s,A.f([q,p],t.b3))
return p}else if(t.c_.b(q)){for(o=0;o<q.length;++o){n=q[o]
if(J.l(n.a,a)&&J.l(n.b,b))return n}p=new A.b2(a,b)
B.a.i(q,p)
return p}p=new A.b2(a,b)
r.l(0,s,p)
return p}return new A.b2(a,b)},
C(){var s,r,q=this,p=q.a,o=q.b,n=q.d
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.d=n},
aF(a){var s,r,q=this,p=null,o=q.d
if(o>=q.b)throw A.b(A.p("Unexpected end of JSON at "+o,p,p))
s=q.a
if(!(o>=0&&o<s.length))return A.a(s,o)
r=s[o]
if(r===123)return q.iE(a)
if(r===91)return q.iA(a)
if(r===34){if(q.c&&a==="nm"){q.df()
return""}if(a==="ty"||a==="mode")return q.f6(!0,!0)
return q.aO(!1)}if(r===116){q.f7()
return!0}if(r===102){q.f2()
return!1}if(r===110)return q.f3()
if(r>=48&&r<=57||r===45)return q.f4()
throw A.b(A.p("Unexpected byte "+r+" at "+o,p,p))},
aU(){var s,r,q,p,o,n=this,m=null,l="JSON nesting depth exceeds 256 at ",k=n.d,j=n.b
if(k>=j)throw A.b(A.p("Unexpected end of JSON at "+k,m,m))
s=n.a
r=s.length
if(!(k>=0&&k<r))return A.a(s,k)
q=s[k]
if(q===34){n.df()
return}if(q>=48&&q<=57||q===45){n.f4()
return}if(q===116){n.f7()
return}if(q===102){n.f2()
return}if(q===110){n.f3()
return}if(q===91){if(++n.e>256)throw A.b(A.p(l+k,m,m))
n.d=k+1
n.C()
k=n.d
if(k<j){if(!(k>=0&&k<r))return A.a(s,k)
p=s[k]===93}else p=!1
if(p){n.d=k+1;--n.e
return}for(;;){n.aU()
n.C()
k=n.d
if(k>=j)throw A.b(A.p("Unterminated array at "+k,m,m))
if(!(k>=0&&k<r))return A.a(s,k)
o=s[k]
if(o===44){n.d=k+1
n.C()
continue}if(o===93){n.d=k+1;--n.e
return}throw A.b(A.p('Expected "," or "]" at '+k,m,m))}}if(q===123){if(++n.e>256)throw A.b(A.p(l+n.d,m,m));++n.d
n.C()
k=n.d
if(k<j){if(!(k>=0&&k<r))return A.a(s,k)
p=s[k]===125}else p=!1
if(p){n.d=k+1;--n.e
return}for(;;){k=n.d
if(k<j){if(!(k>=0&&k<r))return A.a(s,k)
p=s[k]!==34}else p=!0
if(p)throw A.b(A.p("Expected object key at "+k,m,m))
n.df()
n.C()
k=n.d
if(k<j){if(!(k>=0&&k<r))return A.a(s,k)
p=s[k]!==58}else p=!0
if(p)throw A.b(A.p('Expected ":" at '+k,m,m))
n.d=k+1
n.C()
n.aU()
n.C()
k=n.d
if(k>=j)throw A.b(A.p("Unterminated object at "+k,m,m))
if(!(k>=0&&k<r))return A.a(s,k)
o=s[k]
if(o===44){n.d=k+1
n.C()
continue}if(o===125){n.d=k+1;--n.e
return}throw A.b(A.p('Expected "," or "}" at '+k,m,m))}}throw A.b(A.p("Unexpected byte "+q+" at "+n.d,m,m))},
bh(a){var s,r,q,p,o,n,m,l,k=this,j=null
t.P.a(a)
for(s=k.c,r=k.b,q=k.a,p=q.length;;){o=k.d
if(o>=r)throw A.b(A.p("Unterminated object at "+o,j,j))
if(!(o>=0&&o<p))return A.a(q,o)
n=q[o]
if(n===125){k.d=o+1;--k.e
return a}if(n!==44)throw A.b(A.p('Expected "," or "}" at '+o,j,j))
k.d=o+1
k.C()
o=k.d
if(o<r){if(!(o>=0&&o<p))return A.a(q,o)
m=q[o]!==34}else m=!0
if(m)throw A.b(A.p("Expected object key at "+o,j,j))
l=k.aO(!0)
k.C()
o=k.d
if(o<r){if(!(o>=0&&o<p))return A.a(q,o)
m=q[o]!==58}else m=!0
if(m)throw A.b(A.p('Expected ":" at '+o,j,j))
k.d=o+1
k.C()
if(s)o=l==="nm"||l==="ix"||l==="np"||l==="cix"
else o=!1
if(o)k.aU()
else a.l(0,l,k.aF(l))
k.C()}},
iC(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
for(s=f.a,r=s.length,q=f.b,p=e,o=p,n=!1,m=!1;;){l=f.d
if(l<q){if(!(l>=0&&l<r))return A.a(s,l)
k=s[l]!==34}else k=!0
if(k)throw A.b(A.p("Expected object key at "+l,e,e))
j=f.aO(!0)
f.C()
l=f.d
if(l<q){if(!(l>=0&&l<r))return A.a(s,l)
k=s[l]!==58}else k=!0
if(k)throw A.b(A.p('Expected ":" at '+l,e,e))
f.d=l+1
f.C()
l=j==="x"
i=f.aF(l||j==="y"?"_easeXY":j)
f.C()
if(l){o=i
n=!0}else{if(j!=="y"){h=A.B(t.N,t.z)
if(n)h.l(0,"x",o)
if(m)h.l(0,"y",p)
h.l(0,j,i)
return f.bh(h)}p=i
m=!0}l=f.d
if(l>=q)throw A.b(A.p("Unterminated object at "+l,e,e))
if(!(l>=0&&l<r))return A.a(s,l)
g=s[l]
if(g===44){f.d=l+1
f.C()
continue}if(g===125){f.d=l+1;--f.e
return f.it(o,p)}throw A.b(A.p('Expected "," or "}" at '+l,e,e))}},
f_(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="Unterminated object at ",b8='Expected "," or "}" at '
for(s=b5.a,r=s.length,q=b5.b,p=b9,o=b6,n=o,m=n,l=m,k=l,j=k,i=j,h=0,g=0,f=0,e=-1,d=-1,c=-1,b=!1,a=!1,a0=!1,a1=!1;;){if(p!=null){a2=p
p=b6}else{a3=b5.d
if(a3<q){if(!(a3>=0&&a3<r))return A.a(s,a3)
a4=s[a3]!==34}else a4=!0
if(a4)throw A.b(A.p("Expected object key at "+a3,b6,b6))
a2=b5.aO(!0)}b5.C()
a3=b5.d
if(a3<q){if(!(a3>=0&&a3<r))return A.a(s,a3)
a4=s[a3]!==58}else a4=!0
if(a4)throw A.b(A.p('Expected ":" at '+a3,b6,b6))
b5.d=a3+1
b5.C()
a3=a2==="v"
a4=!1
if(a3||a2==="i"||a2==="o"){a5=b5.d
if(a5<q){if(!(a5>=0&&a5<r))return A.a(s,a5)
a4=s[a5]===91}}a6=!0
a7=!0
a8=!0
if(a4){a9=b5.d
if(++b5.e>256)throw A.b(A.p("JSON nesting depth exceeds 256 at "+a9,b6,b6))
b5.d=a9+1
b5.C()
a4=b5.d
if(a4<q){if(!(a4>=0&&a4<r))return A.a(s,a4)
a4=s[a4]===91}else a4=!1
if(a4)if(b5.fu()){--b5.e
a4=b5.y
a4.toString
b0=b5.z
b1=b5.Q
if(a3){a=a6
e=b1
h=b0
m=a4}else if(a2==="i"){a0=a7
d=b1
g=b0
n=a4}else{a1=a8
c=b1
f=b0
o=a4}b5.C()
a3=b5.d
if(a3>=q)throw A.b(A.p(b7+a3,b6,b6))
if(!(a3>=0&&a3<r))return A.a(s,a3)
b2=s[a3]
if(b2===44){b5.d=a3+1
b5.C()
continue}if(b2===125){b5.d=a3+1;--b5.e
s=m!=null
if(s&&n!=null&&o!=null&&e===d&&e===c)return new A.bO(i,b6,b6,b6,m,h,n,g,o,f,e)
if(j==null)s=s?new A.aw(m,h,e):b6
else s=j
if(k==null)r=n!=null?new A.aw(n,g,d):b6
else r=k
if(l==null)q=o!=null?new A.aw(o,f,c):b6
else q=l
return new A.bO(i,s,r,q,b6,0,b6,0,b6,0,-1)}throw A.b(A.p(b8+a3,b6,b6))}--b5.e
b5.d=a9}b3=b5.aF(a2)
b5.C()
if(a2==="c"){i=b3
b=!0}else if(a3){a=a6
j=b3}else if(a2==="i"){a0=a7
k=b3}else{if(a2!=="o"){b4=A.B(t.N,t.z)
if(b)b4.l(0,"c",i)
if(a){if(j==null)s=m!=null?new A.aw(m,h,e):b6
else s=j
b4.l(0,"v",s)}if(a0){if(k==null)s=n!=null?new A.aw(n,g,d):b6
else s=k
b4.l(0,"i",s)}if(a1){if(l==null)s=o!=null?new A.aw(o,f,c):b6
else s=l
b4.l(0,"o",s)}b4.l(0,a2,b3)
return b5.bh(b4)}a1=a8
l=b3}a3=b5.d
if(a3>=q)throw A.b(A.p(b7+a3,b6,b6))
if(!(a3>=0&&a3<r))return A.a(s,a3)
b2=s[a3]
if(b2===44){b5.d=a3+1
b5.C()
continue}if(b2===125){b5.d=a3+1;--b5.e
s=m!=null
if(s&&n!=null&&o!=null&&e===d&&e===c)return new A.bO(i,b6,b6,b6,m,h,n,g,o,f,e)
if(j==null)s=s?new A.aw(m,h,e):b6
else s=j
if(k==null)r=n!=null?new A.aw(n,g,d):b6
else r=k
if(l==null)q=o!=null?new A.aw(o,f,c):b6
else q=l
return new A.bO(i,s,r,q,b6,0,b6,0,b6,0,-1)}throw A.b(A.p(b8+a3,b6,b6))}},
iB(){return this.f_(null)},
iD(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=null
for(s=a6.a,r=s.length,q=a6.b,p=a7,o=p,n=o,m=n,l=m,k=l,j=k,i=j,h=!1,g=!1,f=!1,e=!1,d=!1,c=!1,b=!1,a=!1;;){a0=a6.d
if(a0<q){if(!(a0>=0&&a0<r))return A.a(s,a0)
a1=s[a0]!==34}else a1=!0
if(a1)throw A.b(A.p("Expected object key at "+a0,a7,a7))
a2=a6.aO(!0)
a6.C()
a0=a6.d
if(a0<q){if(!(a0>=0&&a0<r))return A.a(s,a0)
a1=s[a0]!==58}else a1=!0
if(a1)throw A.b(A.p('Expected ":" at '+a0,a7,a7))
a6.d=a0+1
a6.C()
if(a2==="n")a6.aU()
else{a0=a2==="i"
a3=a6.aF(a0||a2==="o"?"_ease":a2)
if(a2==="t"){i=a3
h=!0}else if(a2==="s"){j=a3
g=!0}else if(a2==="e"){k=a3
f=!0}else if(a2==="h"){l=a3
e=!0}else if(a0){m=a3
d=!0}else if(a2==="o"){n=a3
c=!0}else if(a2==="ti"){o=a3
b=!0}else{if(a2!=="to"){a4=A.B(t.N,t.z)
if(h)a4.l(0,"t",i)
if(g)a4.l(0,"s",j)
if(f)a4.l(0,"e",k)
if(e)a4.l(0,"h",l)
if(d)a4.l(0,"i",m)
if(c)a4.l(0,"o",n)
if(b)a4.l(0,"ti",o)
if(a)a4.l(0,"to",p)
a4.l(0,a2,a3)
a6.C()
return a6.bh(a4)}p=a3
a=!0}}a6.C()
a0=a6.d
if(a0>=q)throw A.b(A.p("Unterminated object at "+a0,a7,a7))
if(!(a0>=0&&a0<r))return A.a(s,a0)
a5=s[a0]
if(a5===44){a6.d=a0+1
a6.C()
continue}if(a5===125){a6.d=a0+1;--a6.e
return new A.bP(i,j,k,l,m,n,o,p)}throw A.b(A.p('Expected "," or "}" at '+a0,a7,a7))}},
f5(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
for(s=b.b,r=b.a,q=r.length,p=a0,o=a,n=o,m=n,l=m,k=!1,j=!1,i=!1,h=!1;;){b.C()
g=b.d
if(g<s){if(!(g>=0&&g<q))return A.a(r,g)
f=r[g]!==58}else f=!0
if(f)throw A.b(A.p('Expected ":" at '+g,a,a))
b.d=g+1
b.C()
if(p==="ix")b.aU()
else{e=b.aF(p)
if(p==="a"){l=e
k=!0}else if(p==="k"){m=e
j=!0}else if(p==="x"){n=e
i=!0}else{if(p!=="l"){d=A.B(t.N,t.z)
if(k)d.l(0,"a",l)
if(j)d.l(0,"k",m)
if(i)d.l(0,"x",n)
if(h)d.l(0,"l",o)
if(b.c)s=p==="nm"||p==="np"||p==="cix"
else s=!1
if(!s)d.l(0,p,e)
b.C()
return b.bh(d)}o=e
h=!0}}b.C()
g=b.d
if(g>=s)throw A.b(A.p("Unterminated object at "+g,a,a))
if(!(g>=0&&g<q))return A.a(r,g)
c=r[g]
if(c===44){b.d=g+1
b.C()
g=b.d
if(g<s){if(!(g>=0&&g<q))return A.a(r,g)
f=r[g]!==34}else f=!0
if(f)throw A.b(A.p("Expected object key at "+g,a,a))
p=b.aO(!0)
continue}if(c===125){b.d=g+1;--b.e
if(j)return new A.cJ(l,m,n)
d=A.B(t.N,t.z)
if(k)d.l(0,"a",l)
if(i)d.l(0,"x",n)
if(h)d.l(0,"l",o)
return d}throw A.b(A.p('Expected "," or "}" at '+g,a,a))}},
iE(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Expected object key at ",f='Expected ":" at '
if(++i.e>256)throw A.b(A.p("JSON nesting depth exceeds 256 at "+i.d,h,h));++i.d
i.C()
s=i.d
r=i.b
if(s<r){q=i.a
if(!(s>=0&&s<q.length))return A.a(q,s)
q=q[s]===125}else q=!1
if(q){i.d=s+1;--i.e
return A.B(t.N,t.z)}q=i.c
if(q){if(a==="_kf")return i.iD()
if(a==="_bez")return i.iB()
if(a==="_ease")return i.iC()
if(a==="k"){if(s<r){q=i.a
if(!(s>=0&&s<q.length))return A.a(q,s)
q=q[s]!==34}else q=!0
if(q)throw A.b(A.p(g+s,h,h))
p=i.aO(!0)
if(p==="a"||p==="k"||p==="ix"||p==="l")return i.f5(p)
if(p==="c"||p==="v"||p==="i"||p==="o")return i.f_(p)
i.C()
s=i.d
if(s<r){r=i.a
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]!==58}else r=!0
if(r)throw A.b(A.p(f+s,h,h))
i.d=s+1
i.C()
o=A.B(t.N,t.z)
if(p==="nm"||p==="np"||p==="cix")i.aU()
else o.l(0,p,i.aF(p))
i.C()
return i.bh(o)}if(a!=null){if(s<r){q=i.a
if(!(s>=0&&s<q.length))return A.a(q,s)
q=q[s]!==34}else q=!0
if(q)throw A.b(A.p(g+s,h,h))
p=i.aO(!0)
if(p==="a"||p==="k"||p==="ix"||p==="l")return i.f5(p)
i.C()
s=i.d
if(s<r){r=i.a
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]!==58}else r=!0
if(r)throw A.b(A.p(f+s,h,h))
i.d=s+1
i.C()
o=A.B(t.N,t.z)
if(p==="nm"||p==="np"||p==="cix")i.aU()
else o.l(0,p,i.aF(p))
i.C()
return i.bh(o)}}o=A.B(t.N,t.z)
for(s=i.a,n=s.length;;){m=i.d
if(m<r){if(!(m>=0&&m<n))return A.a(s,m)
l=s[m]!==34}else l=!0
if(l)throw A.b(A.p(g+m,h,h))
k=i.aO(!0)
i.C()
m=i.d
if(m<r){if(!(m>=0&&m<n))return A.a(s,m)
l=s[m]!==58}else l=!0
if(l)throw A.b(A.p(f+m,h,h))
i.d=m+1
i.C()
if(q)m=k==="nm"||k==="ix"||k==="np"||k==="cix"
else m=!1
if(m)i.aU()
else o.l(0,k,i.aF(k))
i.C()
m=i.d
if(m>=r)throw A.b(A.p("Unterminated object at "+m,h,h))
if(!(m>=0&&m<n))return A.a(s,m)
j=s[m]
if(j===44){i.d=m+1
i.C()
continue}if(j===125){i.d=m+1;--i.e
return o}throw A.b(A.p('Expected "," or "}" at '+m,h,h))}},
iA(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
if(++h.e>256)throw A.b(A.p("JSON nesting depth exceeds 256 at "+h.d,g,g))
s=++h.d
h.C()
r=h.d
q=h.b
p=r<q
if(p){o=h.a
if(!(r>=0&&r<o.length))return A.a(o,r)
o=o[r]===93}else o=!1
if(o){h.d=r+1;--h.e
return[]}o=!1
if(a==="v"||a==="i"||a==="o")if(p){p=h.a
if(!(r>=0&&r<p.length))return A.a(p,r)
r=p[r]===91}else r=o
else r=o
if(r){n=h.jf()
if(n!=null){--h.e
return n}h.d=s
h.C()}r=h.d
if(r<q){p=h.a
if(!(r>=0&&r<p.length))return A.a(p,r)
m=p[r]}else m=0
if(m>=48&&m<=57||m===45){r=a==="k"||a==="s"||a==="e"||a==="to"||a==="ti"
l=h.je(r,a==="_easeXY")
if(l!=null){--h.e
return l}h.d=s
h.C()}if(a==="k")k="_kf"
else k=a==="s"||a==="e"?"_bez":g
j=[]
for(s=h.a,r=s.length;;){j.push(h.aF(k))
h.C()
p=h.d
if(p>=q)throw A.b(A.p("Unterminated array at "+p,g,g))
if(!(p>=0&&p<r))return A.a(s,p)
i=s[p]
if(i===44){h.d=p+1
h.C()
continue}if(i===93){h.d=p+1;--h.e
return j}throw A.b(A.p('Expected "," or "]" at '+p,g,g))}},
fu(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.f,d=f.a,c=f.b
for(s=d.length,r=0;;){q=f.d
if(q<c){if(!(q>=0&&q<s))return A.a(d,q)
p=d[q]!==91}else p=!0
if(p)return!1
f.d=q+1
f.C()
o=f.dj()
if(o==null||Math.abs(o)>34028234663852886e22)return!1
f.C()
q=f.d
if(q<c){if(!(q>=0&&q<s))return A.a(d,q)
p=d[q]!==44}else p=!0
if(p)return!1
f.d=q+1
f.C()
n=f.dj()
if(n==null||Math.abs(n)>34028234663852886e22)return!1
f.C()
q=f.d
if(q<c){if(!(q>=0&&q<s))return A.a(d,q)
p=d[q]!==93}else p=!0
if(p)return!1
f.d=q+1
m=r*2
q=e.length
if(m+2>q){l=new Float32Array(q*2)
B.e.v(l,0,m,e)
f.f=l
e=l}e.$flags&2&&A.d(e)
q=e.length
if(!(m<q))return A.a(e,m)
e[m]=o
p=m+1
if(!(p<q))return A.a(e,p)
e[p]=n;++r
f.C()
q=f.d
if(q>=c)return!1
if(!(q>=0&&q<s))return A.a(d,q)
k=d[q]
if(k===44){f.d=q+1
f.C()
continue}if(k===93){f.d=q+1
j=r*2
if(j<=2048){i=f.w
if(i==null||f.x+j>2048){i=f.w=new Float32Array(2048)
f.x=0}h=f.x
s=h+j
B.e.v(i,h,s,e)
f.x=s
f.y=i
f.z=h
f.Q=r
return!0}g=new Float32Array(j)
B.e.v(g,0,j,e)
f.y=g
f.z=0
f.Q=r
return!0}return!1}},
jf(){var s,r=this
if(!r.fu())return null
s=r.y
s.toString
return new A.aw(s,r.z,r.Q)},
je(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.r,f=h.a,e=h.b
for(s=f.length,r=0;;r=n){q=h.dj()
if(q==null)return null
p=g.length
if(r>=p){o=new Float64Array(p*2)
B.i.v(o,0,r,g)
h.r=o
g=o}n=r+1
g.$flags&2&&A.d(g)
p=g.length
if(!(r<p))return A.a(g,r)
g[r]=q
h.C()
m=h.d
if(m>=e)return null
if(!(m>=0&&m<s))return A.a(f,m)
l=f[m]
if(l===44){h.d=m+1
h.C()
continue}if(l===93){h.d=m+1
if(b&&n===1){if(0>=p)return A.a(g,0)
return g[0]}if(a){j=0
for(;;){if(!(j<n)){k=!0
break}if(!(j<p))return A.a(g,j)
if(Math.abs(g[j])>34028234663852886e22){k=!1
break}++j}if(k){i=new Float32Array(n)
for(j=0;j<n;++j){if(!(j<p))return A.a(g,j)
s=g[j]
if(!(j<n))return A.a(i,j)
i[j]=s}return i}}i=new Float64Array(n)
B.i.v(i,0,n,g)
return i}return null}},
dj(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=g.b,c=g.d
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
h=A.eS(A.bS(e,c,i))
if(h==null||!isFinite(h))return f
g.d=i
return h}if(k){h=A.eS(A.bS(e,c,q))
if(h==null||!isFinite(h))return f
g.d=q
return h}g.d=q
if(j===0)h=o
else{if(!(j<16))return A.a(B.r,j)
h=o/B.r[j]}return r?-h:h},
f4(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="Invalid number at ",b=null,a="Non-finite JSON number at ",a0=d.a,a1=d.b,a2=d.d,a3=a0.length
if(!(a2>=0&&a2<a3))return A.a(a0,a2)
s=a0[a2]===45
if(s){r=a2+1
if(r>=a1)throw A.b(A.p(c+a2,b,b))}else r=a2
if(!(r<a3))return A.a(a0,r)
q=a0[r]
if(q<48||q>57)throw A.b(A.p(c+a2,b,b))
p=0
o=0
if(q===48){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n>=48&&n<=57}else n=!1
if(n)throw A.b(A.p("Leading zero in number at "+a2,b,b))}else while(r<a1){if(!(r<a3))return A.a(a0,r)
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
if(o<15){p=p*10+m;++j}else l=!0;++o;++i}if(i===r)throw A.b(A.p("Invalid fraction at "+a2,b,b))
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
if(!n)break;++i}if(i===r)throw A.b(A.p("Invalid exponent at "+a2,b,b))
r=i
k=!0
l=!0}d.d=r
if(!k&&!l){if(s&&p===0)return-0.0
return s?-p:p}if(l){h=A.bS(a0,a2,r)
if(k){g=A.n1(h)
if(!isFinite(g))throw A.b(A.p(a+a2,b,b))
return g}f=A.lR(h,b)
if(f!=null)return f
e=A.n1(h)
if(!isFinite(e))throw A.b(A.p(a+a2,b,b))
return e}if(j===0)g=p
else{if(!(j<16))return A.a(B.r,j)
g=p/B.r[j]}return s?-g:g},
df(){var s,r,q,p=this,o=null,n=p.a,m=p.b,l=++p.d
for(s=n.length,r=l;r<m;){if(!(r>=0&&r<s))return A.a(n,r)
q=n[r]
if(q===34){p.d=r+1
return}if(q===92){p.f1(l-1)
return}if(q<32)throw A.b(A.p(u.f+r,o,o));++r}throw A.b(A.p("Unterminated string at "+l,o,o))},
f6(a,b){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=l.b,h=++l.d
for(s=j.length,r=h,q=0;r<i;){if(!(r>=0&&r<s))return A.a(j,r)
p=j[r]
if(p===34){l.d=r+1
o=r-h
if(o===0)return""
n=(q&128)===0
if(a&&n){m=b?A.p_(j,h,o):A.oZ(j,h,o)
if(m!=null)return m}if(n)return A.bS(j,h,r)
s=t.L.a(A.ho(j,h,r))
return new A.fp(!1).eA(s,0,k,!0)}if(p===92)return l.f1(h-1)
if(p<32)throw A.b(A.p(u.f+r,k,k))
q|=p;++r}throw A.b(A.p("Unterminated string at "+h,k,k))},
aO(a){return this.f6(a,!1)},
f1(a){var s,r,q=null,p=this.a,o=this.b,n=a+1
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r===92){n+=2
continue}if(r===34){s=n+1
this.d=s
s=t.L.a(A.ho(p,a,s))
return A.L(B.C.fV(new A.fp(!1).eA(s,0,q,!0),q))}++n}throw A.b(A.p("Unterminated escaped string at "+a,q,q))},
f7(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===114){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}if(m){p.d=n
return!0}throw A.b(A.p("Invalid token at "+o,null,null))},
f2(){var s,r,q,p=this,o=p.d,n=o+5,m=!1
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
return!1}throw A.b(A.p("Invalid token at "+o,null,null))},
f3(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===108}}}if(m){p.d=n
return null}throw A.b(A.p("Invalid token at "+o,null,null))}}
A.hp.prototype={}
A.eB.prototype={
cU(){return"FastLottieCompliance."+this.b}}
A.eC.prototype={
E(a){return this.b+" at "+this.a}}
A.ca.prototype={
N(a,b){var s,r=this
if(b==null)return!1
if(r!==b)s=b instanceof A.ca&&A.jO(b)===A.jO(r)&&b.a===r.a&&b.b===r.b
else s=!0
return s},
ga3(a){return A.eO(A.jO(this),this.a,this.b,B.n)}}
A.df.prototype={}
A.fK.prototype={}
A.fL.prototype={
iZ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.z
if(b==null)return c
if(!(a<b.length))return A.a(b,a)
s=b[a]
if(s!=null)return s.b.length===0?c:s
r=d.x
q=!0
if(r>=0)if(a<d.b-1)if(!d.jZ(a)){q=d.a.c
p=d.w+a
if(!(p>=0&&p<q.length))return A.a(q,p)
p=(q[p]&4)===0
q=p}if(q){B.a.l(b,a,$.lg())
return c}q=d.a
o=q.d
p=d.f
n=p+a*d.d
m=p+d.dE(a)
l=r+a*4
r=o.length
if(!(l>=0&&l<r))return A.a(o,l)
p=o[l]
k=!0
if(p===0){j=l+1
if(!(j<r))return A.a(o,j)
if(o[j]===0){j=l+2
if(!(j<r))return A.a(o,j)
if(o[j]===0){k=l+3
if(!(k<r))return A.a(o,k)
k=o[k]!==0}}}if(k){q=q.b
k=q.length
if(!(n>=0&&n<k))return A.a(q,n)
j=q[n]
i=n+1
if(!(i<k))return A.a(q,i)
i=q[i]
p=A.dN(j+p)
h=l+1
if(!(h<r))return A.a(o,h)
h=A.dN(i+o[h])
if(!(m>=0&&m<k))return A.a(q,m)
g=q[m]
f=l+2
if(!(f<r))return A.a(o,f)
f=A.dN(g+o[f])
e=m+1
if(!(e<k))return A.a(q,e)
e=q[e]
k=l+3
if(!(k<r))return A.a(o,k)
e=new Float32Array(A.aj(A.f([j,i,p,h,f,A.dN(e+o[k]),g,e],t.t)))
r=new A.ef(e,new Float32Array(129))
r.hw(q,n,m,o,l)
B.a.l(b,a,r)
return r}B.a.l(b,a,$.lg())
return c},
ge0(){var s=this.a.a,r=this.e+this.b-1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
jZ(a){var s=this.a.c,r=this.w+a
if(!(r>=0&&r<s.length))return A.a(s,r)
return(s[r]&1)!==0},
dE(a){var s,r,q,p=this
if((p.y&1)!==0){s=a+1
r=p.b
r=s<r?s:r-1
return r*p.d}r=p.a.c
q=p.w+p.b+a
if(!(q>=0&&q<r.length))return A.a(r,q)
return r[q]},
dC(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(a0<=0)return 0
if(a0>=1)return 1
s=this.a.e.a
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
A.K.prototype={
gbt(){var s=this.a
s=s==null?null:s.length
return s==null?this.b.c:s},
q(c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=this,c2=c1.a
if(c2!=null)return c2
if(c3===c1.w){c2=c1.d
c2.toString
return c2}c1.w=c3
s=c1.b
c2=s.a
r=c2.a
q=s.e
p=s.b
o=c2.b
n=s.f
m=s.d
l=s.c
k=c1.d
if(k==null)k=c1.d=new Float32Array(l)
j=r.length
if(!(q>=0&&q<j))return A.a(r,q)
if(c3<r[q]){B.e.V(k,0,l,o,n)
return k}i=q+p-1
if(!(i>=0&&i<j))return A.a(r,i)
if(c3>=r[i]){B.e.V(k,0,l,o,n+(p-1)*m)
return k}i=c1.r
h=p-1
g=!0
if(i<h){f=q+i
if(!(f<j))return A.a(r,f)
if(!(c3<r[f])){g=f+1
if(!(g<j))return A.a(r,g)
g=c3>=r[g]}}if(g){for(e=0;e+1<h;){d=B.c.O(e+h,1)
i=q+d
if(!(i<j))return A.a(r,i)
if(r[i]<=c3)e=d
else h=d}c1.r=e
i=e}c=n+i*m
g=c2.c
f=s.w
b=f+i
if(!(b>=0&&b<g.length))return A.a(g,b)
a=g[b]
if((a&1)!==0){B.e.V(k,0,l,o,c)
return k}a0=n+s.dE(i)
g=q+i
if(!(g>=0&&g<j))return A.a(r,g)
a1=r[g];++g
if(!(g<j))return A.a(r,g)
a2=r[g]-a1
a3=a2<=0?0:B.d.G((c3-a1)/a2,0,1)
if(a3<=0){B.e.V(k,0,l,o,c)
return k}if(a3>=1){B.e.V(k,0,l,o,a0)
return k}j=s.y
g=(j&1)!==0
c2=c2.c
a4=c2.length
if(g){if(!(b<a4))return A.a(c2,b)
a5=c2[b]>>>8<<2>>>0}else{f=f+2*p+i
if(!(f>=0&&f<a4))return A.a(c2,f)
a5=c2[f]}if(g){if(!(b<a4))return A.a(c2,b)
a6=B.c.O(c2[b],4)&15}else{if(!(b<a4))return A.a(c2,b)
a6=B.c.O(c2[b],4)}c2=(a&8)===0
a7=!c2
a8=s.iZ(i)
if(c2)i=a8==null&&a6>1
else i=!0
a9=i?a3:s.dC(a5,a3)
if(a8!=null)a8.hl(isNaN(a9)?0:B.d.G(a9,0,1),k)
else if(c1.f){b0=isNaN(a9)?0:B.d.G(a9,0,1)
b1=$.nl()
b2=$.li()
for(c2=o.length,j=k.$flags|0,b3=0;b3<l;++b3){i=c+b3
if(!(i>=0&&i<c2))return A.a(o,i)
i=B.c.G(B.d.X(o[i]*255),0,255)
if(!(i>=0&&i<256))return A.a(b1,i)
b4=b1[i]
i=a0+b3
if(!(i>=0&&i<c2))return A.a(o,i)
i=B.c.G(B.d.X(o[i]*255),0,255)
if(!(i>=0&&i<256))return A.a(b1,i)
b5=b4+(b1[i]-b4)*b0
if(b5<=0){j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=0}else if(b5>=1){j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=1}else if(b5<=0.0031308){j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=b5*12.92}else{b6=b5*4096
b7=B.d.aZ(b6)
if(b7>=4096){j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=1}else{if(!(b7>=0))return A.a(b2,b7)
b8=b2[b7]
i=b2[b7+1]
j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=b8+(i-b8)*(b6-b7)}}}}else if((j&2)!==0)if(a6<=1||a7){if(c2){if(a9===0){B.e.V(k,0,l,o,c)
return k}if(a9===1){B.e.V(k,0,l,o,a0)
return k}}c2=!1
if(c>=0)if(a0>=0){c2=o.length
c2=c+l<=c2&&a0+l<=c2}if(c2)A.oQ(o,k,c,a0,l,a9)
else for(c2=o.length,j=k.$flags|0,b3=0;b3<l;++b3){i=c+b3
if(!(i>=0&&i<c2))return A.a(o,i)
b9=o[i]
i=a0+b3
if(!(i>=0&&i<c2))return A.a(o,i)
i=o[i]
j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=b9+(i-b9)*a9}}else for(c2=o.length,j=k.$flags|0,b3=0;b3<l;++b3){c0=s.dC(a5+4*B.c.a7(b3,a6),a3)
i=c+b3
if(!(i>=0&&i<c2))return A.a(o,i)
b9=o[i]
i=a0+b3
if(!(i>=0&&i<c2))return A.a(o,i)
i=o[i]
j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=b9+(i-b9)*c0}else if(a6<=1||a7){c2=!1
if(c>=0)if(a0>=0){c2=o.length
c2=c+l<=c2&&a0+l<=c2}if(c2)A.oP(o,k,c,a0,l,a9)
else for(c2=o.length,j=k.$flags|0,b3=0;b3<l;++b3){i=c+b3
if(!(i>=0&&i<c2))return A.a(o,i)
i=o[i]
g=a0+b3
if(!(g>=0&&g<c2))return A.a(o,g)
g=A.cL(i,o[g],a9)
j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=g}}else for(c2=o.length,j=k.$flags|0,b3=0;b3<l;++b3){c0=s.dC(a5+4*B.c.a7(b3,a6),a3)
i=c+b3
if(!(i>=0&&i<c2))return A.a(o,i)
i=o[i]
g=a0+b3
if(!(g>=0&&g<c2))return A.a(o,g)
g=A.cL(i,o[g],c0)
j&2&&A.d(k)
if(!(b3<k.length))return A.a(k,b3)
k[b3]=g}return k}}
A.ef.prototype={
hw(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.length
if(0>=g)return A.a(h,0)
s=h[0]
if(1>=g)return A.a(h,1)
r=h[1]
for(h=i.b,g=h.length,q=g-1,p=1;p<g;++p,r=n,s=o){e=p/q
o=i.bX(e,0)
n=i.bX(e,1)
m=o-s
l=n-r
k=Math.sqrt(m*m+l*l)
j=h[p-1]
j=A.dN(j+(isFinite(k)?k:0))
h.$flags&2&&A.d(h)
h[p]=j}},
bX(a,b){var s,r,q,p,o,n=1-a,m=this.a,l=m.length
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
return A.dN(n*n*n*s+r*n*a*q+r*a*a*p+a*a*a*m[o])},
hl(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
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
o=B.e.gaH(s)*a
r=s.length
n=r-1
for(m=n,l=0;l+1<m;){k=B.c.O(l+m,1)
if(!(k<r))return A.a(s,k)
if(s[k]<=o)l=k
else m=k}if(!(m>=0&&m<r))return A.a(s,m)
q=s[m]
if(!(l>=0&&l<r))return A.a(s,l)
s=s[l]
j=q-s
i=(l+(j===0?0:(o-s)/j))/n
s=h.bX(i,0)
b.$flags&2&&A.d(b)
r=b.length
if(0>=r)return A.a(b,0)
b[0]=s
s=h.bX(i,1)
b.$flags&2&&A.d(b)
if(1>=r)return A.a(b,1)
b[1]=s}}
A.dT.prototype={
fW(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=J.I(i),g=A.j(A.U(h.h(i,0)))
A:{if(0===g){s=h.h(i,1)==null?null:A.L(h.h(i,1))
r=A.j(A.U(h.h(i,2)))
r=new A.ed([0,A.aY(h.h(i,3)),s,0,r])
i=r
break A}if(1===g||7===g){s=A.L(h.h(i,1))
r=t.hD.a(h.h(i,2))
q=A.aY(h.h(i,3))
s=new A.cq([1,r,s,new A.ca(q,A.j(A.U(h.h(i,0)))===7?B.p:B.Y)])
i=s
break A}if(2===g){s=A.j(A.U(h.h(i,1)))
r=A.L(h.h(i,2))
q=A.L(h.h(i,3))
p=A.U(h.h(i,4))
o=A.j(A.U(h.h(i,5)))
n=A.j(A.U(h.h(i,6)))
m=A.j(A.U(h.h(i,7)))
l=A.j(A.U(h.h(i,8)))
n=new A.e6([2,q,r,p,o,m,A.aY(h.h(i,9)),s,l,n])
i=n
break A}if(5===g){s=A.j(A.U(h.h(i,1)))
r=A.L(h.h(i,2))
q=A.L(h.h(i,3))
p=A.j(A.U(h.h(i,4)))
o=A.j(A.U(h.h(i,5)))
n=A.U(h.h(i,6))
m=A.U(h.h(i,7))
l=A.j(A.U(h.h(i,8)))
k=A.j(A.U(h.h(i,9)))
j=A.j(A.U(h.h(i,10)))
l=new A.e7([5,q,r,m,k,A.aY(h.h(i,11)),s,n,o,p,j,l])
i=l
break A}if(4===g){i=B.aC
break A}i=A.k(B.a0)}return i}}
A.k5.prototype={
$3(a,b,c){var s=$.a7,r=$.d8
return new A.bb(this.a.gdD()-a,s-b.a-c,r-b.b)},
$S:83}
A.k4.prototype={
$1(a){var s,r=this.b
if(r.gt().length<a){s=Math.max(65536,r.gt().length)
while(s<a)s*=2
this.a.b=0
r.aJ(s,0)}},
$S:19}
A.k7.prototype={
$1(a){return A.ho(this.a.gt(),0,a)},
$S:85}
A.k3.prototype={
$1(a){return new Uint32Array(a)},
$S:86}
A.k6.prototype={
$2(a,b){return A.ho(a,0,b)},
$S:87}
A.k8.prototype={
$1(a){var s,r=this,q=r.b,p=q.gt().length>262144||r.a.a.length>262144
if(!p){r.a.b=0
return}if(a<=65536){s=r.a
if(++s.b>=16){s.b=0
if(q.gt().length>262144)q.aJ(65536,0)
if(s.a.length>262144)s.a=new Uint32Array(65536)}}else r.a.b=0},
$S:19}
A.kh.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n=this.a,m=n.J(0,a)
if(m==null)return
n.l(0,a,m)
n=this.b
s=n.h(0,a)
r=(s==null?0:s)+1
n.l(0,a,r)
n=this.c
q=n.h(0,a)
if(q==null){q=A.B(t.N,t.oQ)
n.l(0,a,q)}p=d?1:c
o=q.h(0,b)
q.l(0,b,new A.e9(r,o==null?p:Math.max(o.b,p)))
if(q.gp(q)>1)q.b9(0,new A.ki(b,r))},
$S:20}
A.ki.prototype={
$2(a,b){A.L(a)
t.oQ.a(b)
return a!==this.a&&this.b-b.a>32},
$S:89}
A.ka.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n,m=this,l=m.a
if(!l.aW(a))return
s=m.b
r=s.h(0,a)
if(r!=null&&r.gb7(r))for(q=r.gfZ(),q=q.gM(q),p=m.c;q.B();){o=q.gH()
if(!p.h4(o.a,o.b.b))return}else{q=d?1:c
if(!m.c.h4(b,q))return}s.J(0,a)
m.d.J(0,a)
n=l.J(0,a)
if(n==null)return
m.e.e4(n)},
$S:20}
A.k9.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.J(0,a)
if(j!=null)l.b.e4(j)
s=l.c
s.J(0,a)
r=l.d
r.J(0,a)
l.e.J(0,a)
for(q=l.b,p=A.u(k).j("a9<1>");k.a>=24;){o=new A.a9(k,p).gM(0)
if(!o.B())A.k(A.b1())
n=o.gH()
m=k.J(0,n)
m.toString
s.J(0,n)
r.J(0,n)
q.e4(m)}k.l(0,a,b)},
$S:90}
A.kg.prototype={
$2(a,b){var s=this.a.h(0,b),r=s==null?new A.ea(3,b,a):new A.cp(1,s,a)
this.b.am(r)},
$S:91}
A.kb.prototype={
$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(o3,o4,o5,o6,o7,o8,o9,p0,p1,p2,p3,p4,p5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1=this,o2=null
try{m0={}
m1=o3>=0
if(m1&&0!==o4){o1.a.am(new A.cW(5,p0,o1.b.at))
return}s=A.aS(p2,o2,!1,t.bT)
r=!0
q=0
m2=o1.b
for(;;){m3=q
if(typeof m3!=="number")return m3.a6()
if(!(m3<p2))break
m3=q
if(typeof m3!=="number")return A.r(m3)
p=A.n9(p3+m3,p4,o7)
o=m2.kc(o6,p)
if(o==null){r=!1
break}J.aF(s,q,o)
m3=q
if(typeof m3!=="number")return m3.T()
q=m3+1}if(r){n=new Uint8Array(p2)
m=A.f([],t.p9)
l=!1
k=p5
j=o8
i=-1
h=-1
g=0
for(;;){m3=g
if(typeof m3!=="number")return m3.a6()
if(!(m3<p2))break
m3=J.v(s,g)
m3.toString
f=m3
e=-1
d=0
for(;;){m3=d
m4=J.aa(m)
if(typeof m3!=="number")return m3.a6()
if(!(m3<m4))break
c=J.v(m,d)
m3=!0
if(c.a.c!==f.a.c)if(!(c.a.c.a===B.h&&f.a.c.a===B.h))m3=(f.a.d!==0||f.a.e!==0)&&c.a.d===f.a.d&&c.a.e===f.a.e&&c.kb(f)
if(m3){e=d
break}m3=d
if(typeof m3!=="number")return m3.T()
d=m3+1}m3=e
if(typeof m3!=="number")return m3.aB()
if(m3>=0)J.aF(n,g,e)
else{b=J.aa(m)
J.lp(m,f)
J.aF(n,g,b)
if(f.a.c.a!==B.h){l=!0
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
if(typeof m3!=="number")return m3.T()
g=m3+1}if(!l){o1.a.am(new A.bZ([4,p2,0,0,0,0,-1,o6,0,0,0,0,new Uint8Array(0),0,p0,null,p2,0,p3,0,0,0,0,m2.at]))
return}a=null
a0=null
a1=null
a2=null
a3=A.mY(p5,o8,k,j,i,h)
a=a3.a[2]
a0=a3.a[3]
a1=a3.a[1]
a2=a3.a[0]
a4=J.aa(m)
m3=a4
if(typeof m3!=="number")return m3.aK()
a5=m3>1?1:0
m4=a4
m5=a2
if(typeof m4!=="number")return m4.Z()
if(typeof m5!=="number")return A.r(m5)
m6=a4
if(typeof m6!=="number")return m6.bc()
m7=a5
if(typeof m7!=="number")return A.r(m7)
a6=m4*m5+(m6-1)*m7
m7=a1
m6=a6
if(typeof m7!=="number")return m7.Z()
if(typeof m6!=="number")return A.r(m6)
a7=m7*m6
m6=a7
if(typeof m6!=="number")return m6.aQ()
a8=m6<<2>>>0
a9=!0
b0=null
b1=o1.c.$1(a7)
b2=0
for(;;){m3=b2
m4=a4
if(typeof m3!=="number")return m3.a6()
if(typeof m4!=="number")return A.r(m4)
if(!(m3<m4))break
b3=J.v(m,b2)
m3=b2
m4=a2
m5=a5
if(typeof m4!=="number")return m4.T()
if(typeof m5!=="number")return A.r(m5)
if(typeof m3!=="number")return m3.Z()
m6=a1
if(typeof m6!=="number")return A.r(m6)
b4=m3*(m4+m5)*m6
m8=!0
if(b3.a.c.a!==B.h){m3=b3.a.c
m3=m3.a===B.h?0:m3.f-m3.d+1
m4=a1
if(typeof m4!=="number")return A.r(m4)
if(!(m3<m4)){m3=b3.a.c
m3=m3.a===B.h?0:m3.r-m3.e+1
m4=a2
if(typeof m4!=="number")return A.r(m4)
m4=m3<m4
m8=m4}}b5=m8
m3=a1
if(b3.a.c.a===B.h)m4=0
else{m4=b3.a
m5=a
if(typeof m5!=="number")return A.r(m5)
m5=m4.c.d-m5
m4=m5}if(b3.a.c.a===B.h)m5=0
else{m5=b3.a
m6=a0
if(typeof m6!=="number")return A.r(m6)
m6=m5.c.e-m6
m5=m6}b6=m2.ju(b3,b1,b4,m3,m4,m5,!0)
if(!b6){a9=!1
break}m3=b2
if(typeof m3!=="number")return m3.T()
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
if(typeof k9!=="number")return k9.a6()
if(typeof l0!=="number")return A.r(l0)
if(!(k9<l0))break
c2=J.v(m,c1).a.d
c3=J.v(m,c1).a.e
if(J.l(c2,0)&&J.l(c3,0)){b8=!1
break}c4=A.fD(b9,c0,c2,c3)
c5=null
c6=null
c5=c4.a
c6=c4.b
b9=c5
c0=c6
k9=c1
if(typeof k9!=="number")return k9.T()
c1=k9+1}}c7=null
c8=null
if(!b8){c7=0
c8=0}else{c5=b9
c6=c0
k9=a
if(typeof k9!=="number")return k9.b_()
l0=a0
if(typeof l0!=="number")return l0.b_()
l4=a1
if(typeof l4!=="number")return l4.b_()
l5=a2
if(typeof l5!=="number")return l5.b_()
c9=A.fD(c5,c6,(k9&65535|(l0&65535)<<16)>>>0,(l4&65535|(l5&65535)<<16)>>>0)
d0=null
d1=null
d0=c9.a
d1=c9.b
b9=d0
c0=d1
d2=A.lw(b9,c0,a4)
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
l0=J.l(a4,p2)?o2:n
o1.a.am(new A.bZ([4,p2,c6,d0,d1,d3,-1,o6,d4,k9,0,0,b7,0,p0,l0,p2,a6,p3,a1,a8,a4,0,c5]))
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
d9=new A.kf(c5)
e0=0
m0.a=0
m0.b=-1
e1=0
e2=0
e3=0
e4=new Uint8Array(p2)
c6=t.S
e5=A.aS(p2,0,!1,c6)
e6=A.aS(p2,0,!1,c6)
e7=A.aS(p2,0,!1,c6)
e8=A.aS(p2,!1,!1,t.y)
e9=A.aS(p2,0,!1,c6)
f0=A.aS(p2,0,!1,c6)
f1=A.aS(p2,0,!1,c6)
f2=A.aS(p2,0,!1,c6)
m0.c=0
m0.d=-1
m0.e=!1
m0.f=p5
m0.r=o8
m0.w=m0.x=-1
f3=new A.kd(m0,e8,e6,e7,e9,f0,f1,f2,e5,d9,d8)
f4=new A.kc(m0,f3,e5,e6,e7,e8,e9,f0,f1,f2)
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
if(typeof m9!=="number")return m9.a6()
if(!(m9<p2))break
A:{if(m1&&m5){o1.a.am(new A.cW(5,p0,m2.at))
o1.e.$1(d7)
return}m9=f8
if(typeof m9!=="number")return A.r(m9)
f9=A.n9(p3+m9,p4,o7)
m9=f6
g0=m9==null?o2:J.v(m9,f9)
if(g0!=null){J.aF(e4,f8,g0);++m0.a
break A}m9=m0.c
n0=d5
if(typeof n0!=="number")return A.r(n0)
g1=m9*(o8+n0)
n0=g1
if(typeof n0!=="number")return n0.Z()
g2=n0*p5
g3=m2.e8(g2,d9.$0(),o6,f9,o8,o9,p4,p5)
if(g3){++m0.a
m9=m2.ch
n0=m2.CW
n1=m2.cy
n2=m2.db
n3=m2.dx
g4=f4.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(m9,n0,g2,n1,m2.dy,m2.fr,n2,n3)
J.aF(e4,f8,g4)
n3=f6
if(n3==null){n4=A.B(c6,c6)
f6=n4
m9=n4}else m9=n3
J.aF(m9,f9,g4)
break A}if(f5==null)f5=m4.J(0,o5)
if(f5==null){o1.z.$2(p0,o5)
return}m4.l(0,o5,f5)
n5=!1
if(m3)if(m6){m9=f5.a.d
m9===$&&A.J()
if(Math.abs(p1-m9)<1e-9){m9=f9
if(typeof m9!=="number")return m9.aB()
if(m9>=0){m9=f9
if(typeof m9!=="number")return m9.a6()
m9=m9<p4}else m9=n5}else m9=n5
n5=m9}g5=n5
if(g5){m9=f5
n0=A.j(f9)
n6=m9.a.fO(n0,p4)}else n6=f9
g6=n6
if(!J.l(g6,f9)){g7=new A.ke(m0,m2,o6,p5,o8,p4,o9,g6,f9,d9,d0)
m9=f7
n7=m9==null?o2:J.v(m9,g6)
if(n7==null){m9=f6
n7=m9==null?o2:J.v(m9,g6)}g8=n7
if(g8!=null){g9=J.v(e5,g8)
m9=J.v(e8,g8)
n0=J.v(e9,g8)
n1=J.v(f0,g8)
g7.$2(g9,new A.bG([m9,J.v(f1,g8),J.v(f2,g8),n0,n1]))
J.aF(e4,f8,g8)
n1=f6
if(n1==null){n4=A.B(c6,c6)
f6=n4
m9=n4}else m9=n1
J.aF(m9,f9,g8)
break A}if(m2.e8(g2,d9.$0(),o6,g6,o8,o9,p4,p5)){h0=m2.ch
h1=m2.CW
m9=m2.cy
n0=m2.db
n1=m2.dx
h2=new A.bG([m9,m2.dy,m2.fr,n0,n1])
g7.$2(g2,h2)
n1=h2.a[0]
n0=h2.a[3]
m9=h2.a[4]
h3=f4.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(h0,h1,g2,n1,h2.a[1],h2.a[2],n0,m9)
J.aF(e4,f8,h3)
m9=f6
if(m9==null){n4=A.B(c6,c6)
f6=n4
m9=n4}J.aF(m9,f9,h3)
m9=f7
if(m9==null){n8=A.B(c6,c6)
f7=n8
m9=n8}J.aF(m9,g6,h3)
break A}}m9=g6
if(typeof m9!=="number")return A.r(m9)
h4=p1+m9
h5=c5.hp(0,g2,d8)
h6=d1.gdD()
h7=new A.cU($.a7,$.d8)
h8=0
A.mT(f5.a,h4,h5,p5,o8,d3,o2)
h9=d4.$3(h6,h7,h8)
m9=e1
n0=h9.a
if(typeof m9!=="number")return m9.T()
e1=m9+n0
n0=e2
m9=h9.b
if(typeof n0!=="number")return n0.T()
e2=n0+m9
m9=e3
n0=h9.c
if(typeof m9!=="number")return m9.T()
e3=m9+n0
n0=e0
if(typeof n0!=="number")return n0.T()
e0=n0+1
n0=h5
m9=n0.c
if(m9!=null){n1=m7.a(A.G($.m.memory).buffer)
n9=n0.b
m9=new Uint32Array(n1,m9,n9)}else{m9=n0.d
m9.toString}i0=A.n2(m9,p5,o8,0)
i1=m2.cK(i0,o6,g6,o8,o9,d0,g2,d9.$0(),p4,p5)
if(i1.a[2]>m0.b)m0.b=i1.a[2]
if(!J.l(g6,f9)){i2=m2.cb(o6,g6,o8,o9,f9,p4,p5)
if(i2.a[1]>m0.b)m0.b=i2.a[1]}m9=i1.a[3]
n0=i1.a[4]
n1=i0.a[0]
n2=i0.a[3]
n3=i0.a[4]
i3=f4.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(m9,n0,g2,n1,i0.a[1],i0.a[2],n2,n3)
J.aF(e4,f8,i3)
n3=f6
if(n3==null){n4=A.B(c6,c6)
f6=n4
m9=n4}else m9=n3
J.aF(m9,f9,i3)
if(g5){m9=f7
if(m9==null){n8=A.B(c6,c6)
f7=n8
m9=n8}J.aF(m9,g6,i3)}}m9=f8
if(typeof m9!=="number")return m9.T()
f8=m9+1}}finally{m2.jC()}if(!m0.e){c5=new Uint8Array(0)
c6=e0
d0=m0.a
d1=m0.b
m2=m2.at
d3=e1
d4=e2
o1.a.am(new A.bZ([4,d0,0,0,0,0,d1,o6,0,0,e3,d4,c5,d3,p0,null,p2,0,p3,0,0,0,c6,m2]))
o1.e.$1(d7)
o1.f.$4$poster(o5,o6,p4,o9)
return}i4=null
i5=null
i6=null
i7=null
i8=A.mY(p5,o8,m0.f,m0.r,m0.x,m0.w)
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
if(typeof d0!=="number")return d0.Z()
if(typeof c6!=="number")return A.r(c6)
j1=d0*c6
c6=j1
if(typeof c6!=="number")return c6.aQ()
j2=c6<<2>>>0
j3=c5===p2?o2:e4
j4=J.l(i4,0)&&J.l(i5,0)&&J.l(i6,p5)&&J.l(i7,o8)&&m0.c===p2
j5=d9.$0()
j6=null
if(j4){c5=i9
if(typeof c5!=="number")return c5.aK()
if(c5>0){j7=1
for(;;){c5=j7
c6=m0.c
if(typeof c5!=="number")return c5.a6()
if(!(c5<c6))break
c5=j7
c6=i9
if(typeof c6!=="number")return A.r(c6)
if(typeof c5!=="number")return c5.Z()
j8=(c5*(o8+c6)-1)*p5
A.eW(j5,j8,p5)
c5=j7
if(typeof c5!=="number")return c5.T()
j7=c5+1}}j6=new Uint8Array(A.aj(o1.ay.$1(j1)))}else{j9=o1.c.$1(j1)
k0=0
for(;;){c5=k0
c6=m0.c
if(typeof c5!=="number")return c5.a6()
if(!(c5<c6))break
c5=k0
c6=i7
d0=i9
if(typeof c6!=="number")return c6.T()
if(typeof d0!=="number")return A.r(d0)
if(typeof c5!=="number")return c5.Z()
d1=i6
if(typeof d1!=="number")return A.r(d1)
k1=c5*(c6+d0)*d1
A.l9(j5,J.v(e5,k0),p5,j9,k1,i6,i4,i5,i6,i7)
c5=k0
if(typeof c5!=="number")return c5.T()
k0=c5+1}j6=o1.d.$2(j9,j1)}k2=m2.w
k3=2654435769
k4=2246822507
if(k2){k5=0
for(;;){c5=k5
c6=m0.c
if(typeof c5!=="number")return c5.a6()
if(!(c5<c6))break
k6=J.v(e6,k5)
k7=J.v(e7,k5)
if(J.l(k6,0)&&J.l(k7,0)){k2=!1
break}k8=A.fD(k3,k4,k6,k7)
k9=null
l0=null
k9=k8.a
l0=k8.b
k3=k9
k4=l0
c5=k5
if(typeof c5!=="number")return c5.T()
k5=c5+1}}l1=null
l2=null
if(!k2){l1=0
l2=0}else{c5=k3
c6=k4
d0=i4
if(typeof d0!=="number")return d0.b_()
d1=i5
if(typeof d1!=="number")return d1.b_()
d3=i6
if(typeof d3!=="number")return d3.b_()
d4=i7
if(typeof d4!=="number")return d4.b_()
l3=A.fD(c5,c6,(d0&65535|(d1&65535)<<16)>>>0,(d3&65535|(d4&65535)<<16)>>>0)
l4=null
l5=null
l4=l3.a
l5=l3.b
k3=l4
k4=l5
l6=A.lw(k3,k4,m0.c)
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
o1.a.am(new A.bZ([4,c6,i7,i6,i4,i5,d0,o6,l1,l2,d4,d3,j6,d1,p0,j3,p2,j0,p3,i6,j2,k9,c5,m2]))
o1.e.$1(d7)
o1.f.$4$poster(o5,o6,p4,o9)}catch(o0){l9=A.au(o0)
o1.a.am(new A.cp(1,J.c8(l9),p0))}},
$S:92}
A.kf.prototype={
$0(){return this.a.gt()},
$S:93}
A.kd.prototype={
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
if(typeof e!=="number")return e.a6()
if(!(e<d))break
A:{if(B.a.h(l,s)||B.a.h(k,s)!==a||B.a.h(j,s)!==b||B.a.h(i,s)!==a4||B.a.h(h,s)!==a5||B.a.h(g,s)!==a2||B.a.h(f,s)!==a3)break A
r=B.a.h(n,s)
q=m.$0()
if(A.n7(q,r,q,a0,o))return s}e=s
if(typeof e!=="number")return e.T()
s=e+1}return-1},
$S:21}
A.kc.prototype={
$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h){var s,r=this,q=r.b.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h),p=q
if(typeof p!=="number")return p.aB()
if(p>=0)return q
p=r.a
s=p.c++
B.a.l(r.c,s,c)
B.a.l(r.d,s,a)
B.a.l(r.e,s,b)
B.a.l(r.f,s,d)
B.a.l(r.r,s,g)
B.a.l(r.w,s,h)
B.a.l(r.x,s,e)
B.a.l(r.y,s,f)
if(d){if(p.d<0)p.d=s}else{p.e=!0
if(g<p.f)p.f=g
if(h<p.r)p.r=h
if(e>p.x)p.x=e
if(f>p.w)p.w=f}return s},
$S:21}
A.ke.prototype={
$2(a,b){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=r.f,l=r.r,k=r.x,j=q.cb(p,r.w,n,l,k,m,o)
if(j.a[0]){q=r.a
if(j.a[1]>q.b)q.b=j.a[1];++q.a}else{s=q.cK(b,p,k,n,l,r.z,a,r.y.$0(),m,o)
q=r.a
if(s.a[2]>q.b)q.b=s.a[2];++q.a}},
$S:95}
A.k1.prototype={
$1(i0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8=this,h9=null
A:{if(i0==null){b1=h8.b
b1.dv()
b1.fR()
h8.c.k(0)
h8.d.k(0)
h8.e.k(0)
h8.f.al()
h8.r.al()
b1=h8.a
b1.a=new Uint32Array(0)
b2=b1.e
if(b2!=null)b2.al()
b1.e=null
h8.w.a.du()
A.G(v.G.self).close()
return}b3=t.fA.b(i0)
b4=h9
b5=h9
b6=h9
b7=h9
b1=!1
if(b3){b2=i0.a
b8=b2[0]
if(0===b8){b9=b2[2]
if(t.jv.b(b9)){A.jb(b9)
c0=b2[3]
if(A.o(c0)){A.j(c0)
c1=b2[4]
if(A.o(c1)){A.j(c1)
c2=b2[1]
b1=A.bl(c2)
if(b1){A.aY(c2)
b7=c2}b6=c1}b5=c0}b4=b9}}}else b8=h9
if(b1){b1=h8.b
b1.b=A.j(b6)
b1.ix(0)
b1.ska(b5)
b1.sjp(b7)
b1.hn(b4)
break A}c3=t.gx.b(i0)
c4=h9
c5=h9
c6=!1
if(c3){if(b3)b1=b8
else{b8=A.V()
b1=b8
b3=!0}c4=1===b1
b1=c4
if(b1){c5=A.V()
c6=!0}}s=null
r=null
q=null
b1=!1
if(t.aK.b(i0)){c7=!0
if(c3)b2=c4
else{if(b3)b2=b8
else{b8=i0.a[0]
b2=b8
b3=!0}c4=1===b2
b2=c4}if(b2){if(c6)b2=c5
else{c5=i0.a[2]
b2=c5
c6=c7}if(typeof b2=="string"){if(c6)b2=c5
else{c5=i0.a[2]
b2=c5
c6=c7}s=A.L(b2)
b2=i0.a
c8=b2[1]
c9=t.D
if(c9.b(c8)){r=c9.a(c8)
d0=b2[3]
b1=d0 instanceof A.ca
if(b1)q=t.mC.a(d0)}}}}if(b1){try{p=null
if(J.aa(r)>=2&&J.v(r,0)===31&&J.v(r,1)===139)throw A.b(B.a_)
p=r
h8.x.$2(s,A.os(p,q,!1))}catch(d1){o=A.au(d1)
b1=h8.y
if(b1.a>=24)b1.J(0,new A.a9(b1,A.u(b1).j("a9<1>")).gab(0))
b1.l(0,s,J.c8(o))}break A}d2={}
d2.a=d2.b=d2.c=null
n=null
m=null
l=null
k=null
d2.d=d2.e=null
d3=h9
d4=h9
d5=!1
d6=h9
d7=!1
d8=h9
d9=!1
e0=h9
e1=!1
e2=h9
e3=!1
b1=!1
b2=h9
c9=h9
e4=h9
e5=h9
if(t.kE.b(i0)){c7=!0
if(b3)e6=b8
else{b8=i0.a[0]
e6=b8
b3=!0}e7=2===e6
if(e7){e6=i0.a
d3=e6[7]
d5=A.o(d3)
if(d5){A.j(d3)
d2.c=d3
d4=e6[2]
if(typeof d4=="string"){A.L(d4)
d2.b=d4
if(c6)b2=c5
else{c5=e6[1]
b2=c5
c6=c7}if(typeof b2=="string"){if(c6)b2=c5
else{c5=e6[1]
b2=c5
c6=c7}A.L(b2)
d2.a=b2
e8=e6[3]
if(typeof e8=="number"){n=A.U(e8)
e9=e6[4]
d7=A.o(e9)
if(d7){m=A.j(e9)
d6=e6[9]
d9=A.o(d6)
if(d9){A.j(d6)
l=d6
d8=e6[5]
e1=A.o(d8)
if(e1){A.j(d8)
k=d8
e0=e6[8]
e3=A.o(e0)
if(e3){A.j(e0)
d2.e=e0
e2=e6[6]
b1=A.bl(e2)
if(b1){A.aY(e2)
d2.d=e2
c9=e2}else c9=e5
e4=c9
c9=e0}else{c9=e4
e4=e5}}else{c9=e4
e4=e5}}else{c9=e4
e4=e5}}else{c9=e4
e4=e5}}else{c9=e4
e4=e5}}else{b2=c9
c9=e4
e4=e5}e5=e4
e4=c9
c9=b2
b2=d4}}}}else e7=!1
if(b1){try{h8.z.$4$poster(c9,b2,e4,e5)
b1=l
e6=k
if(typeof b1!=="number")return b1.Z()
if(typeof e6!=="number")return A.r(e6)
j=b1*e6
e6=j
if(typeof e6!=="number")return e6.aQ()
i=e6<<2>>>0
h=null
h8.Q.$1(j)
e6=h8.as
h=e6.$1(j)
b1=h8.b
f0=l
f1=k
f2=m
g=b1.hg(h,b2,f2,f1,e5,e4,f0)
f=new A.k2(d2,h8.w,b1,i,h8.at,j,h8.ax)
if(g){f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(h,-1,b1.ch,b1.CW,0,0,0,!1)
return}b2=h8.c
e=b2.J(0,c9)
if(e==null){h8.ay.$2(d2.c,d2.a)
return}b2.l(0,d2.a,e)
f3=!1
if(!d2.d)if(d2.e>1){b2=e.a
if(b2.gI()||b2.fx!=null){b2=n
c9=m
if(typeof b2!=="number")return b2.bc()
if(typeof c9!=="number")return A.r(c9)
e4=e.a.d
e4===$&&A.J()
if(Math.abs(b2-c9-e4)<1e-9){b2=m
if(typeof b2!=="number")return b2.aB()
if(b2>=0){b2=m
c9=d2.e
if(typeof b2!=="number")return b2.a6()
c9=b2<c9
b2=c9}else b2=f3}else b2=f3}else b2=f3
f3=b2}d=f3
if(d){b2=m
c9=d2.e
A.j(b2)
f4=e.a.fO(b2,c9)}else f4=m
c=f4
if(!J.l(c,m)){b2=d2.b
c9=l
e4=k
e5=d2.e
f0=d2.d
c9=b1.hg(h,b2,c,e4,f0,e5,c9)
b2=c9}else b2=!1
if(b2){b2=d2.b
c9=l
e4=k
e5=d2.e
b=b1.cb(b2,c,e4,d2.d,m,e5,c9)
a=b.a[0]?b.a[2]:b1.ch
a0=b.a[0]?b.a[3]:b1.CW
b1=h
b2=b.a[1]>0?b.a[1]:-1
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a,a0,0,0,0,!1)
return}if(!J.l(c,m)){b2=e.a.d
b2===$&&A.J()
c9=c
if(typeof c9!=="number")return A.r(c9)
f5=b2+c9}else f5=n
a1=f5
a2=h8.ch.gdD()
a3=new A.cU($.a7,$.d8)
a4=0
b2=h8.r
c9=l
e4=k
A.mT(e.a,a1,b2,c9,e4,h8.f,h9)
a5=h8.CW.$3(a2,a3,a4)
e4=d2.b
c9=l
e5=k
f0=d2.e
a6=b1.hr(e4,c,e5,d2.d,h8.cx,b2.gt(),f0,c9)
a7=a6.a[2]
if(!J.l(c,m)){b2=d2.b
c9=l
e4=k
e5=d2.e
a8=b1.cb(b2,c,e4,d2.d,m,e5,c9)
b1=a8.a[1]
b2=a7
if(typeof b2!=="number")return A.r(b2)
if(b1>b2)a7=a8.a[1]}a9=null
a9=e6.$1(j)
b1=a9
b2=a7
c9=a5.a
e4=a5.b
e5=a5.c
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a6.a[3],a6.a[4],e5,e4,c9,!0)}catch(d1){b0=A.au(d1)
h8.w.am(new A.cp(1,J.c8(b0),d2.c))}break A}f6=h9
f7=!1
f8=h9
f9=!1
g0=h9
g1=!1
g2=h9
g3=!1
g4=h9
g5=h9
s=h9
g6=h9
g7=h9
g8=h9
g9=h9
l=h9
k=h9
h0=h9
h1=h9
b1=!1
if(t.om.b(i0)){c7=!0
h2=!0
h3=!0
h4=!0
h5=!0
h6=!0
h7=!0
if(b3)b2=b8
else{b8=i0.a[0]
b2=b8
b3=!0}if(5===b2){if(e7)b2=d3
else{d3=i0.a[6]
b2=d3
e7=h2}if(A.o(b2)){if(e7)b2=d3
else{d3=i0.a[6]
b2=d3
e7=h2}A.j(b2)
if(d5)c9=d4
else{d4=i0.a[2]
c9=d4
d5=h3}if(typeof c9=="string"){if(d5)c9=d4
else{d4=i0.a[2]
c9=d4
d5=h3}A.L(c9)
if(c6)e4=c5
else{c5=i0.a[1]
e4=c5
c6=c7}f7=typeof e4=="string"
if(f7){if(c6)e4=c5
else{c5=i0.a[1]
e4=c5
c6=c7}A.L(e4)
e5=i0.a
f6=e5[9]
f9=A.o(f6)
if(f9){A.j(f6)
f8=e5[8]
g1=A.o(f8)
if(g1){A.j(f8)
g0=e5[7]
g3=typeof g0=="number"
if(g3){A.U(g0)
g2=e5[3]
if(typeof g2=="number"){A.U(g2)
if(d7)e6=d6
else{d6=e5[11]
e6=d6
d7=h4}if(A.o(e6)){if(d7)e6=d6
else{d6=e5[11]
e6=d6
d7=h4}A.j(e6)
if(d9)f0=d8
else{d8=e5[4]
f0=d8
d9=h5}if(A.o(f0)){if(d9)f0=d8
else{d8=e5[4]
f0=d8
d9=h5}A.j(f0)
if(e1)f1=e0
else{e0=e5[10]
f1=e0
e1=h6}if(A.o(f1)){if(e1)f1=e0
else{e0=e5[10]
f1=e0
e1=h6}A.j(f1)
if(e3)b1=e2
else{e2=e5[5]
b1=e2
e3=h7}b1=A.bl(b1)
if(b1){if(e3)e5=e2
else{e2=e5[5]
e5=e2
e3=h7}A.aY(e5)
h1=e5}h0=f1}k=f0}l=e6}g9=g2}g8=g0}g7=f8}g6=f6}s=e4}g5=c9}g4=b2}}}if(b1){h8.cy.$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(-1,0,s,g5,g9,k,h1,g4,g8,g7,g6,h0,l)
break A}if(t.cY.b(i0)){h3=!0
if(b3)b1=b8
else{b8=A.V()
b1=b8
b3=!0}if(6===b1){if(e7)b1=d3
else{d3=A.V()
b1=d3
e7=!0}if(A.o(b1)){A.j(e7?d3:A.V())
if(d5)b1=d4
else{d4=A.V()
b1=d4
d5=h3}if(typeof b1=="string"){if(d5)b1=d4
else{d4=A.V()
b1=d4
d5=h3}A.L(b1)
if(c6)b1=c5
else{c5=A.V()
b1=c5
c6=!0}if(typeof b1=="string"){A.L(c6?c5:A.V())
if(f7)b1=f6
else{f6=A.V()
b1=f6
f7=!0}if(A.o(b1)){A.j(f7?f6:A.V())
if(f9)b1=f8
else{f8=A.V()
b1=f8
f9=!0}if(A.o(b1)){A.j(f9?f8:A.V())
if(g1)b1=g0
else{g0=A.V()
b1=g0
g1=!0}if(typeof b1=="number"){A.U(g1?g0:A.V())
if(g3)b1=g2
else{g2=A.V()
b1=g2
g3=!0}if(typeof b1=="number"){A.U(g3?g2:A.V())
if(d7)b1=d6
else{d6=A.V()
b1=d6
d7=!0}if(A.o(b1)){A.j(d7?d6:A.V())
if(d9)b1=d8
else{d8=A.V()
b1=d8
d9=!0}if(A.o(b1)){A.j(d9?d8:A.V())
if(e1)b1=e0
else{e0=A.V()
b1=e0
e1=!0}if(A.o(b1)){A.j(e1?e0:A.V())
if(e3)b1=e2
else{e2=A.V()
b1=e2
e3=!0}if(A.bl(b1)){A.aY(e3?e2:A.V())
A.V()}}}}}}}}}}}}}g5=h9
b1=!1
if(t.nH.b(i0)){if(b3)b2=b8
else{b8=A.V()
b2=b8
b3=!0}if(3===b2){if(d5)b1=d4
else{d4=A.V()
b1=d4
d5=!0}b1=typeof b1=="string"
if(b1)g5=A.L(d5?d4:A.V())}}if(b1){b1=h8.b
b1.jw(g5)
b1.jE(g5)
for(b2=h8.d,b2=new A.ae(b2,b2.r,b2.e,A.u(b2).j("ae<2>"));b2.B();)b2.d.J(0,g5)
h8.w.am(new A.cV(2,g5,b1.at))
break A}if(t.nt.b(i0))b1=4===(b3?b8:i0.a)
else b1=!1
if(b1){b1=h8.b
b1.fR()
b1.dv()
b1.ef()
h8.c.k(0)
h8.d.k(0)
h8.e.k(0)
h8.y.k(0)
b2=h8.f
b2.hc()
b2.hf(!0)
b2=h8.cx
b2.c=0
if(b2.b.length>131072)b2.b=new Uint8Array(131072)
b2=h8.a
b2.b=0
c9=h8.r
if(c9.gt().length>65536)c9.aJ(65536,0)
b2.a=new Uint32Array(0)
h8.w.am(new A.cV(2,"",b1.at))}}},
$S:96}
A.k2.prototype={
$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(a,b,c,d,e,f,g,h){var s=this,r=new Uint8Array(A.aj(a)),q=s.c.at,p=s.a
s.b.am(new A.e8([0,b,p.b,c,d,e,f,r,g,p.c,s.d,h,q]))
s.e.$1(s.f)
s.r.$4$poster(p.a,p.b,p.e,p.d)},
$S:97}
A.jW.prototype={
hj(b9){var s=0,r=A.jm(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$$1=A.jG(function(c0,c1){if(c0===1){p.push(c1)
s=q}for(;;)switch(s){case 0:q=3
a7=o.a
s=!a7.a?6:8
break
case 6:a8=b9.a
a9=J.I(a8)
if(A.j(A.U(a9.h(a8,0)))!==-1)throw A.b(B.Z)
q=10
s=13
return A.cr(A.fz(A.G(A.G(v.G.self).fetch(A.L(a9.h(a8,1)))),t.m),$async$$1)
case 13:n=c1
s=A.aY(n.ok)?14:15
break
case 14:b7=A
b8=A
s=17
return A.cr(A.fz(A.G(n.arrayBuffer()),t.a),$async$$1)
case 17:s=16
return A.cr(b7.jS(b8.kC(c1,0,null)),$async$$1)
case 16:case 15:q=3
s=12
break
case 10:q=9
b4=p.pop()
s=12
break
case 9:s=3
break
case 12:A.r0(o.b)
a7.a=!0
m=null
l=null
a7=$.m
k=A.jL([-2,a7!=null])
m=k.a
l=k.b
A.G(v.G.self).postMessage(m,l)
s=7
break
case 8:j=b9.fW()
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
if(t.aK.b(i))if(1===i.a[0]){if(g)a8=h
else{g=!0
b1=i.a[2]
h=b1
a8=b1}if(typeof a8=="string"){if(g)a8=h
else{g=!0
b1=i.a[2]
h=b1
a8=b1}b=A.L(a8)
if(e)a8=f
else{e=!0
b2=i.a[1]
f=b2
a8=b2}a9=t.D
if(a9.b(a8)){if(e)a8=f
else{e=!0
b2=i.a[1]
f=b2
a8=b2}a=a9.a(a8)
if(c)a8=d
else{c=!0
b3=i.a[3]
d=b3
a8=b3}if(a8 instanceof A.ca){if(c)a7=d
else{c=!0
b3=i.a[3]
d=b3
a7=b3}a0=t.mC.a(a7)
a7=J.aa(a)>=2&&J.v(a,0)===31&&J.v(a,1)===139}}}}s=a7?18:19
break
case 18:q=21
s=24
return A.cr(A.fq(a,16777216),$async$$1)
case 24:a1=c1
j=new A.cq([1,a1,b,a0])
q=3
s=23
break
case 21:q=20
b5=p.pop()
a2=A.au(b5)
j=new A.cq([1,new Uint8Array(A.aj(B.X.jq("!gzip:"+A.E(a2)))),b,a0])
s=23
break
case 20:s=3
break
case 23:case 19:o.b.a.i(0,j)
case 7:q=1
s=5
break
case 3:q=2
b6=p.pop()
a3=A.au(b6)
a4=null
a5=null
a6=A.jL([-3,A.E(a3)])
a4=a6.a
a5=a6.b
A.G(v.G.self).postMessage(a4,a5)
s=5
break
case 2:s=1
break
case 5:return A.jd(null,r)
case 1:return A.jc(p.at(-1),r)}})
return A.je($async$$1,r)},
$1(a){return this.hj(a)},
$S:98}
A.jV.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
A.G(a)
try{m=t.dM.a(a.data)
s=new A.dT(m)
l=this.a
k=!1
if(l.a){j=s.a
i=J.I(j)
if(A.j(A.U(i.h(j,0)))===1||A.j(A.U(i.h(j,0)))===7){j=t.hD
if(j.a(J.v(s.a,2)).length>=2){i=j.a(J.v(s.a,2))
if(0>=i.length)return A.a(i,0)
if(i[0]===31){j=j.a(J.v(s.a,2))
if(1>=j.length)return A.a(j,1)
j=j[1]===139}else j=k}else j=k
k=j}}r=k
if(!l.a||l.b>0||r){++l.b
l.c=l.c.kn(new A.jU(l,this.b,s),t.H)
return}this.c.a.i(0,s.fW())}catch(h){q=A.au(h)
p=null
o=null
n=A.jL([-3,A.E(q)])
p=n.a
o=n.b
A.G(v.G.self).postMessage(p,o)}},
$S:99}
A.jU.prototype={
$1(a){var s=0,r=A.jm(t.H),q=1,p=[],o=[],n=this
var $async$$1=A.jG(function(b,c){if(b===1){p.push(c)
s=q}for(;;)switch(s){case 0:q=2
s=5
return A.cr(n.b.$1(n.c),$async$$1)
case 5:o.push(4)
s=3
break
case 2:o=[1]
case 3:q=1;--n.a.b
s=o.pop()
break
case 4:return A.jd(null,r)
case 1:return A.jc(p.at(-1),r)}})
return A.je($async$$1,r)},
$S:100}
A.hT.prototype={
am(a){var s=A.qD(a)
A.G(v.G.self).postMessage(s.a,s.b)}};(function aliases(){var s=J.bM.prototype
s.hu=s.E})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u
s(J,"pT","o6",101)
r(A,"q5","ol",1)
q(A,"qt","oU",6)
q(A,"qu","oV",6)
q(A,"qv","oW",6)
r(A,"n_","qn",0)
s(A,"qx","qa",13)
r(A,"qw","q9",0)
p(A.S.prototype,"gi0","i1",13)
q(A,"qY","ct",3)
var m
o(m=A.dW.prototype,"gko","L",54)
o(m,"gbP","ej",55)
o(m,"gjx","jy",56)
o(m,"gk6","k7",57)
o(m,"gk0","e1",58)
p(m=A.ag.prototype,"gji","u",79)
n(m,"gjB","ad",0)
q(A,"r1","aU",68)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.h,null)
q(A.h,[A.kt,J.eE,A.dJ,J.c9,A.hy,A.X,A.bL,A.hd,A.q,A.ce,A.dr,A.dQ,A.dS,A.Z,A.M,A.dY,A.bw,A.hm,A.fZ,A.dh,A.eg,A.C,A.fM,A.dq,A.ae,A.dp,A.eH,A.e0,A.cN,A.hz,A.j5,A.b3,A.fd,A.j3,A.j_,A.f4,A.aH,A.f8,A.bC,A.S,A.f5,A.dL,A.eh,A.f6,A.dV,A.bW,A.f9,A.b9,A.fj,A.hr,A.fg,A.bE,A.P,A.ew,A.ey,A.j8,A.fp,A.hU,A.eP,A.dK,A.hV,A.be,A.aT,A.aq,A.fm,A.he,A.bx,A.eA,A.fY,A.ez,A.iN,A.dG,A.co,A.fh,A.fC,A.fN,A.aK,A.bt,A.bf,A.fR,A.iZ,A.h0,A.cg,A.h3,A.e_,A.ao,A.ci,A.ck,A.e,A.fa,A.iE,A.fi,A.b6,A.hW,A.iP,A.hX,A.dW,A.bD,A.D,A.aM,A.c1,A.cR,A.ay,A.an,A.iB,A.fc,A.a5,A.iA,A.O,A.aB,A.iz,A.dX,A.as,A.fl,A.fk,A.iS,A.bp,A.ag,A.aA,A.fF,A.aw,A.cJ,A.b2,A.bO,A.bP,A.iJ,A.eC,A.ca,A.df,A.fK,A.fL,A.K,A.ef,A.dT,A.hT])
q(J.eE,[J.dk,J.dm,J.dn,J.cF,J.cG,J.cE,J.cc])
q(J.dn,[J.bM,J.x,A.bN,A.dA])
q(J.bM,[J.eQ,J.cM,J.bq])
r(J.eF,A.dJ)
r(J.fH,J.x)
q(J.cE,[J.dl,J.eG])
q(A.X,[A.bs,A.bz,A.eI,A.f2,A.eX,A.dd,A.fb,A.b_,A.dO,A.f1,A.bR,A.ex])
q(A.bL,[A.eu,A.ev,A.f0,A.jP,A.jR,A.hu,A.ht,A.jf,A.ix,A.hf,A.fP,A.k_,A.k0,A.jl,A.jE,A.jh,A.hQ,A.hR,A.hD,A.hB,A.hC,A.hL,A.hI,A.hG,A.hH,A.hO,A.hN,A.hF,A.hP,A.jp,A.ja,A.jn,A.jo,A.i_,A.hY,A.i4,A.i0,A.i3,A.i1,A.j2,A.hS,A.iH,A.iF,A.iG,A.iI,A.iL,A.iK,A.iX,A.iY,A.iV,A.hk,A.hh,A.hj,A.k5,A.k4,A.k7,A.k3,A.k8,A.kh,A.ka,A.kb,A.kd,A.kc,A.k1,A.k2,A.jW,A.jV,A.jU])
q(A.eu,[A.jY,A.h1,A.hv,A.hw,A.j0,A.ip,A.it,A.is,A.ir,A.iq,A.iw,A.iv,A.iu,A.hg,A.iR,A.iQ,A.hx,A.iM,A.hs,A.jv,A.j7,A.j6,A.ha,A.hb,A.fU,A.fT,A.hK,A.hA,A.i2,A.il,A.im,A.ie,A.ig,A.ih,A.ii,A.ij,A.ik,A.i8,A.ia,A.i9,A.io,A.i7,A.ic,A.ib,A.id,A.iW,A.iU,A.iT,A.kf])
q(A.q,[A.A,A.cf,A.dP,A.dR,A.f3])
q(A.A,[A.al,A.a9,A.cd,A.aJ])
r(A.dg,A.cf)
q(A.al,[A.a_,A.ff])
q(A.M,[A.cT,A.ai,A.bY,A.ba])
r(A.e5,A.cT)
q(A.ai,[A.e6,A.e7,A.e8,A.bZ,A.bF,A.cX,A.cq,A.ec,A.cY,A.cZ,A.ed,A.bG,A.c_,A.c0])
q(A.bY,[A.T,A.cU,A.e9])
q(A.ba,[A.bb,A.ea,A.cV,A.eb,A.cp,A.cW])
q(A.bw,[A.de,A.ee])
r(A.W,A.de)
r(A.dD,A.bz)
q(A.f0,[A.eY,A.cD])
r(A.fo,A.dd)
q(A.C,[A.br,A.fe])
q(A.ev,[A.fI,A.jQ,A.jg,A.jH,A.iy,A.fO,A.fQ,A.iD,A.jx,A.jy,A.jz,A.jA,A.jB,A.jC,A.jw,A.jD,A.h4,A.h5,A.h6,A.h7,A.h8,A.h9,A.ju,A.js,A.jr,A.hE,A.hJ,A.hM,A.hZ,A.i5,A.i6,A.k6,A.ki,A.k9,A.kg,A.ke])
r(A.ac,A.br)
r(A.cH,A.bN)
q(A.dA,[A.eL,A.ap])
q(A.ap,[A.e1,A.e3])
r(A.e2,A.e1)
r(A.dy,A.e2)
r(A.e4,A.e3)
r(A.dz,A.e4)
q(A.dy,[A.cI,A.du])
q(A.dz,[A.eM,A.dv,A.dx,A.eN,A.dB,A.dC,A.bu])
r(A.d_,A.fb)
r(A.dU,A.f8)
r(A.cO,A.eh)
r(A.ej,A.dL)
r(A.cP,A.ej)
r(A.cQ,A.dV)
r(A.cj,A.bW)
r(A.b8,A.ee)
r(A.bX,A.b8)
r(A.eJ,A.ew)
q(A.ey,[A.fJ,A.hq])
q(A.b_,[A.dH,A.eD])
q(A.hU,[A.cS,A.dZ,A.eB])
q(A.dX,[A.ah,A.aL,A.aV])
r(A.hp,A.be)
s(A.e1,A.P)
s(A.e2,A.Z)
s(A.e3,A.P)
s(A.e4,A.Z)
s(A.cO,A.f6)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",i:"double",aE:"num",w:"String",n:"bool",aq:"Null",z:"List",h:"Object",am:"Map",a2:"JSObject"},mangledNames:{},types:["~()","c()","c(c,c)","n(F)","~(c,c)","n(an)","~(~())","~(@)","n(@)","n()","~(z<F>)","aq(@)","aq()","~(h,b4)","@()","n(a5)","aR(@,e,aR?,c,c)","aR()","i(c)","~(c)","~(w,w,c{poster!n})","c({curFpHi!c,curFpLo!c,curSlotPxOffset!c,isEmpty!n,maxX!c,maxY!c,minX!c,minY!c})","i(w,i)","n(c,z<me>)","n(h,ao<ag>)","n(h,ao<i>)","n(bD,ao<bf>)","n(c,z<ck>)","c(c,c,c?,c?)","~(an,aA)","~(F,aA)","aq(@,b4)","K(c{dimensions:c})","~(c,@)","av<~>()","aq(~())","~(@,c)","aq(h,b4)","~(h?,h?)","F(D)","~(w,@)","~(F)","@(@,w)","n(c)","~(i,i,i,i,i,i,i,i)","~(i)","c(i,i)","c(c,n,i,i,i,i,i,i)","c(c,ay,c)","~(ay,di)","c(c,c,c,c,c)","~(b6,c,n,c,i,i,c,n)","c(a5)","~(O,c,n,i,i,i,i,i,i,i,c,n)","K(K)","F(F)","b7(b7)","an(an)","a5(a5)","K()","ay()","D()","aM()","aB()","ah()","aL()","aV()","as()","c(c)","bD()","c1()","cR()","an()","a5()","b6()","n(K)","n(ag,c)","~(ay)","~(c,n,c,n)","~(i,i)","~(c,c,c)","c(c,c,i)","i(i)","+(c,c,c)(c,+calls,copiedBytes(c,c),c)","@(w)","bB(c)","bU(c)","h(bU,c)","c(i,i,i)","n(w,+lastTouch,requiredFrames(c,c))","~(w,cg)","~(c,w)","~({cancelSlot!c,cancelToken!c,contentKey!w,entryKey!w,frameStep!i,height!c,poster!n,reqId!c,startFrame!i,stripCount!c,stripStart!c,totalFrames!c,width!c})","bU()","@(@)","~(c,+isEmpty,maxX,maxY,minX,minY(n,c,c,c,c))","~(h?)","~({bytes!bB,entryDiskBytes!c,fpHi!c,fpLo!c,geometryCopyBytes!c,kernelCalls!c,renderMicros!c,vectorRendered!n})","av<~>(dT)","aq(a2)","av<~>(~)","c(@,@)","n(h,ci)","O()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;":a=>b=>b instanceof A.e5&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.T&&a.b(c.a)&&b.b(c.b),"2;calls,copiedBytes":(a,b)=>c=>c instanceof A.cU&&a.b(c.a)&&b.b(c.b),"2;lastTouch,requiredFrames":(a,b)=>c=>c instanceof A.e9&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bb&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;contentKey,requestId":(a,b,c)=>d=>d instanceof A.ea&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;entryKey,workerRamBytes":(a,b,c)=>d=>d instanceof A.cV&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;message,requestId":(a,b,c)=>d=>d instanceof A.cp&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;requestId,workerRamBytes":(a,b,c)=>d=>d instanceof A.cW&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;fpHi,fpLo,writtenWords":(a,b,c)=>d=>d instanceof A.eb&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bF&&A.aO(a,b.a),"4;bytes,contentKey,options":a=>b=>b instanceof A.cq&&A.aO(a,b.a),"4;aliased,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cX&&A.aO(a,b.a),"4;height,width,x,y":a=>b=>b instanceof A.ec&&A.aO(a,b.a),"5;":a=>b=>b instanceof A.cY&&A.aO(a,b.a),"5;deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes":a=>b=>b instanceof A.ed&&A.aO(a,b.a),"5;compressedBytes,crc31,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cZ&&A.aO(a,b.a),"5;isEmpty,maxX,maxY,minX,minY":a=>b=>b instanceof A.bG&&A.aO(a,b.a),"6;":a=>b=>b instanceof A.c_&&A.aO(a,b.a),"9;bytes,codec,fpHi,fpLo,maxX,maxY,minX,minY,words":a=>b=>b instanceof A.c0&&A.aO(a,b.a),"10;contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width":a=>b=>b instanceof A.e6&&A.aO(a,b.a),"12;contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width":a=>b=>b instanceof A.e7&&A.aO(a,b.a),"13;entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes":a=>b=>b instanceof A.e8&&A.aO(a,b.a),"24;compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes":a=>b=>b instanceof A.bZ&&A.aO(a,b.a)}}
A.pi(v.typeUniverse,JSON.parse('{"bq":"bM","eQ":"bM","cM":"bM","rh":"bN","dk":{"n":[],"N":[]},"dm":{"N":[]},"dn":{"a2":[]},"bM":{"a2":[]},"x":{"z":["1"],"A":["1"],"a2":[],"q":["1"]},"eF":{"dJ":[]},"fH":{"x":["1"],"z":["1"],"A":["1"],"a2":[],"q":["1"]},"c9":{"ab":["1"]},"cE":{"i":[],"aE":[],"bo":["aE"]},"dl":{"i":[],"c":[],"aE":[],"bo":["aE"],"N":[]},"eG":{"i":[],"aE":[],"bo":["aE"],"N":[]},"cc":{"w":[],"bo":["w"],"h_":[],"N":[]},"bs":{"X":[]},"A":{"q":["1"]},"al":{"A":["1"],"q":["1"]},"ce":{"ab":["1"]},"cf":{"q":["2"],"q.E":"2"},"dg":{"cf":["1","2"],"A":["2"],"q":["2"],"q.E":"2"},"dr":{"ab":["2"]},"a_":{"al":["2"],"A":["2"],"q":["2"],"al.E":"2","q.E":"2"},"dP":{"q":["1"],"q.E":"1"},"dQ":{"ab":["1"]},"dR":{"q":["1"],"q.E":"1"},"dS":{"ab":["1"]},"e5":{"cT":[],"M":[]},"e6":{"ai":[],"M":[]},"e7":{"ai":[],"M":[]},"e8":{"ai":[],"M":[]},"T":{"bY":[],"M":[]},"bZ":{"ai":[],"M":[]},"cU":{"bY":[],"M":[]},"e9":{"bY":[],"M":[]},"bb":{"ba":[],"M":[]},"ea":{"ba":[],"M":[]},"cV":{"ba":[],"M":[]},"eb":{"ba":[],"M":[]},"cp":{"ba":[],"M":[]},"cW":{"ba":[],"M":[]},"bF":{"ai":[],"M":[]},"cX":{"ai":[],"M":[]},"cq":{"ai":[],"M":[]},"ec":{"ai":[],"M":[]},"cY":{"ai":[],"M":[]},"cZ":{"ai":[],"M":[]},"ed":{"ai":[],"M":[]},"bG":{"ai":[],"M":[]},"c_":{"ai":[],"M":[]},"c0":{"ai":[],"M":[]},"dY":{"ab":["1"]},"de":{"bw":["1"],"bQ":["1"],"A":["1"],"q":["1"]},"W":{"de":["1"],"bw":["1"],"bQ":["1"],"A":["1"],"q":["1"]},"dD":{"bz":[],"X":[]},"eI":{"X":[]},"f2":{"X":[]},"eg":{"b4":[]},"bL":{"cb":[]},"eu":{"cb":[]},"ev":{"cb":[]},"f0":{"cb":[]},"eY":{"cb":[]},"cD":{"cb":[]},"eX":{"X":[]},"fo":{"X":[]},"br":{"C":["1","2"],"kv":["1","2"],"am":["1","2"],"C.K":"1","C.V":"2"},"a9":{"A":["1"],"q":["1"],"q.E":"1"},"dq":{"ab":["1"]},"cd":{"A":["1"],"q":["1"],"q.E":"1"},"ae":{"ab":["1"]},"aJ":{"A":["aT<1,2>"],"q":["aT<1,2>"],"q.E":"aT<1,2>"},"dp":{"ab":["aT<1,2>"]},"ac":{"br":["1","2"],"C":["1","2"],"kv":["1","2"],"am":["1","2"],"C.K":"1","C.V":"2"},"bY":{"M":[]},"cT":{"M":[]},"ba":{"M":[]},"ai":{"M":[]},"eH":{"ot":[],"h_":[]},"e0":{"eT":[]},"f3":{"q":["eT"],"q.E":"eT"},"cN":{"ab":["eT"]},"cH":{"bN":[],"a2":[],"N":[]},"bu":{"bB":[],"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"],"N":[],"P.E":"c","Z.E":"c"},"bN":{"a2":[],"N":[]},"dA":{"a2":[],"a3":[]},"eL":{"kn":[],"a2":[],"a3":[],"N":[]},"ap":{"aI":["1"],"a2":[],"a3":[]},"dy":{"P":["i"],"ap":["i"],"z":["i"],"aI":["i"],"A":["i"],"a2":[],"a3":[],"q":["i"],"Z":["i"]},"dz":{"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"]},"cI":{"aR":[],"P":["i"],"ap":["i"],"z":["i"],"aI":["i"],"A":["i"],"a2":[],"a3":[],"q":["i"],"Z":["i"],"N":[],"P.E":"i","Z.E":"i"},"du":{"di":[],"P":["i"],"ap":["i"],"z":["i"],"aI":["i"],"A":["i"],"a2":[],"a3":[],"q":["i"],"Z":["i"],"N":[],"P.E":"i","Z.E":"i"},"eM":{"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"],"N":[],"P.E":"c","Z.E":"c"},"dv":{"fG":[],"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"],"N":[],"P.E":"c","Z.E":"c"},"dx":{"kq":[],"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"],"N":[],"P.E":"c","Z.E":"c"},"eN":{"kJ":[],"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"],"N":[],"P.E":"c","Z.E":"c"},"dB":{"bU":[],"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"],"N":[],"P.E":"c","Z.E":"c"},"dC":{"P":["c"],"ap":["c"],"z":["c"],"aI":["c"],"A":["c"],"a2":[],"a3":[],"q":["c"],"Z":["c"],"N":[],"P.E":"c","Z.E":"c"},"fb":{"X":[]},"d_":{"bz":[],"X":[]},"aH":{"X":[]},"dU":{"f8":["1"]},"S":{"av":["1"]},"eh":{"m_":["1"],"mj":["1"],"cl":["1"]},"cO":{"f6":["1"],"eh":["1"],"m_":["1"],"mj":["1"],"cl":["1"]},"cP":{"ej":["1"],"dL":["1"]},"cQ":{"dV":["1"],"eZ":["1"],"cl":["1"]},"dV":{"eZ":["1"],"cl":["1"]},"ej":{"dL":["1"]},"cj":{"bW":["1"]},"f9":{"bW":["@"]},"b8":{"bw":["1"],"kw":["1"],"bQ":["1"],"A":["1"],"q":["1"]},"bX":{"b8":["1"],"bw":["1"],"kw":["1"],"bQ":["1"],"A":["1"],"q":["1"]},"bE":{"ab":["1"]},"C":{"am":["1","2"]},"bw":{"bQ":["1"],"A":["1"],"q":["1"]},"ee":{"bw":["1"],"bQ":["1"],"A":["1"],"q":["1"]},"fe":{"C":["w","@"],"am":["w","@"],"C.K":"w","C.V":"@"},"ff":{"al":["w"],"A":["w"],"q":["w"],"al.E":"w","q.E":"w"},"eJ":{"ew":["h?","w"]},"i":{"aE":[],"bo":["aE"]},"c":{"aE":[],"bo":["aE"]},"z":{"A":["1"],"q":["1"]},"aE":{"bo":["aE"]},"w":{"bo":["w"],"h_":[]},"dd":{"X":[]},"bz":{"X":[]},"b_":{"X":[]},"dH":{"X":[]},"eD":{"X":[]},"dO":{"X":[]},"f1":{"X":[]},"bR":{"X":[]},"ex":{"X":[]},"eP":{"X":[]},"dK":{"X":[]},"fm":{"b4":[]},"kn":{"a3":[]},"kq":{"z":["c"],"A":["c"],"a3":[],"q":["c"]},"bB":{"z":["c"],"A":["c"],"a3":[],"q":["c"]},"oS":{"z":["c"],"A":["c"],"a3":[],"q":["c"]},"o1":{"z":["c"],"A":["c"],"a3":[],"q":["c"]},"kJ":{"z":["c"],"A":["c"],"a3":[],"q":["c"]},"fG":{"z":["c"],"A":["c"],"a3":[],"q":["c"]},"bU":{"z":["c"],"A":["c"],"a3":[],"q":["c"]},"aR":{"z":["i"],"A":["i"],"a3":[],"q":["i"]},"di":{"z":["i"],"A":["i"],"a3":[],"q":["i"]},"D":{"F":[]},"aM":{"F":[]},"O":{"F":[],"b7":[]},"aB":{"F":[]},"ah":{"F":[]},"aL":{"F":[]},"aV":{"F":[]},"as":{"b7":[]},"dX":{"F":[]}}'))
A.ph(v.typeUniverse,JSON.parse('{"ap":1,"bW":1,"ee":1,"ey":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",f:"Unescaped control character in string at "}
var t=(function rtii(){var s=A.er
return{bm:s("@<~>"),v:s("aH"),bP:s("bo<@>"),M:s("W<w>"),gt:s("A<@>"),W:s("X"),mC:s("ca"),fn:s("eC"),kj:s("aR()"),Z:s("cb"),id:s("q<i>"),e7:s("q<@>"),fm:s("q<c>"),mr:s("x<aR>"),fa:s("x<di>"),aQ:s("x<fG>"),iA:s("x<z<i>>"),fC:s("x<z<c>>"),aA:s("x<bu>"),f:s("x<h>"),b3:s("x<b2>"),hL:s("x<ag>"),p9:s("x<dG>"),I:s("x<+(n,n)>"),fK:s("x<aA>"),s:s("x<w>"),d:s("x<K>"),bs:s("x<bB>"),dz:s("x<b6>"),Q:s("x<b7>"),dq:s("x<ck>"),h:s("x<a5>"),hi:s("x<an>"),gs:s("x<e_>"),o:s("x<F>"),lQ:s("x<D>"),ml:s("x<as>"),df:s("x<n>"),t:s("x<i>"),q:s("x<@>"),X:s("x<c>"),dI:s("x<bf?>"),dM:s("x<h?>"),gP:s("x<K?>"),n1:s("x<a5?>"),jf:s("x<ay?>"),fe:s("x<c1?>"),T:s("dm"),m:s("a2"),dY:s("bq"),dX:s("aI<@>"),pg:s("ac<h,h>"),ng:s("ac<h,ci>"),k:s("ac<a5,c>"),eB:s("ac<am<w,@>,ah>"),hf:s("ac<h,ao<ag>>"),dl:s("ac<h,ao<i>>"),eG:s("ac<bD,ao<bf>>"),ez:s("z<h>"),c_:s("z<b2>"),h7:s("z<ri>"),x:s("z<K>"),R:s("z<b7>"),pi:s("z<ck>"),fd:s("z<me>"),u:s("z<F>"),bd:s("z<i>"),j:s("z<@>"),L:s("z<c>"),P:s("am<w,@>"),ac:s("am<a5,c>"),B:s("am<c,a5>"),hs:s("am<w,+lastTouch,requiredFrames(c,c)>"),ly:s("am<a5,+(c,e)>"),lU:s("a_<D,F>"),a:s("cH"),hD:s("bu"),b:s("aq"),K:s("h"),a8:s("bP"),fE:s("cg"),lZ:s("rj"),dN:s("+()"),kE:s("+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(h?,h?,h?,h?,h?,h?,h?,h?,h?,h?)"),om:s("+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?)"),iK:s("+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?)"),cY:s("+cancelSlot,cancelToken,contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?)"),nt:s("+(h?)"),es:s("+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?,h?)"),km:s("+(am<w,@>,e)"),bj:s("+(c,e)"),oQ:s("+lastTouch,requiredFrames(c,c)"),nH:s("+entryKey(h?,h?)"),c6:s("+contentKey,requestId(h?,h?,h?)"),gx:s("+contentKey,scene(h?,h?,h?)"),b1:s("+entryKey,workerRamBytes(h?,h?,h?)"),k2:s("+message,requestId(h?,h?,h?)"),aK:s("+bytes,contentKey,options(h?,h?,h?,h?)"),ai:s("+(w,i,i,i,i)"),fA:s("+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(h?,h?,h?,h?,h?)"),r:s("eT"),bF:s("bQ<h>"),gi:s("bQ<w>"),l:s("b4"),N:s("w"),A:s("K"),aJ:s("N"),do:s("bz"),E:s("a3"),D:s("bB"),cx:s("cM"),aO:s("dP<F>"),o_:s("dR<co>"),cI:s("cO<h?>"),c:s("b6"),iQ:s("ci"),oh:s("cR"),p:s("b7"),_:s("S<@>"),hy:s("S<c>"),cU:s("S<~>"),iB:s("bD"),ct:s("O"),C:s("a5"),bY:s("bX<am<w,@>>"),gF:s("bX<h>"),J:s("an"),bQ:s("rM"),n:s("F"),kF:s("F(D)"),aP:s("fh"),nS:s("co"),oU:s("ao<bf>"),G:s("ao<ag>"),hN:s("ao<i>"),kx:s("D"),gL:s("ei<h?>"),dd:s("fk"),fO:s("as"),cl:s("ay"),a9:s("c1"),y:s("n"),d8:s("n()"),iW:s("n(h)"),iv:s("n(F)"),i:s("i"),z:s("@"),mY:s("@()"),w:s("@(h)"),U:s("@(h,b4)"),S:s("c"),Y:s("aR(@,e,aR?,c,c)?"),gK:s("av<aq>?"),mU:s("a2?"),lH:s("z<@>?"),f8:s("z<c>?"),lG:s("am<w,w>?"),lx:s("am<+(w,i,i,i,i),b6>?"),jg:s("am<w,+(am<w,@>,e)>?"),eo:s("bu?"),iD:s("h?"),bT:s("dG?"),ja:s("bQ<h>?"),jv:s("w?"),mc:s("K?"),nh:s("bB?"),aw:s("b6?"),lT:s("bW<@>?"),F:s("bC<@,@>?"),g:s("fg?"),jl:s("e_?"),l7:s("co?"),oi:s("ef?"),iw:s("ay?"),fU:s("n?"),e:s("n()?"),jX:s("i?"),aV:s("c?"),jh:s("aE?"),jE:s("~()?"),V:s("~(c,n,c,n)?"),cZ:s("aE"),H:s("~"),O:s("~()"),i6:s("~(h)"),b9:s("~(h,b4)"),lc:s("~(w,@)"),oI:s("~(F)"),g9:s("~(ay)"),gJ:s("~(i,i)"),n0:s("~(i,i,i,i,i,i,i,i)"),lD:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a3=J.eE.prototype
B.a=J.x.prototype
B.E=J.dk.prototype
B.c=J.dl.prototype
B.d=J.cE.prototype
B.q=J.cc.prototype
B.a4=J.bq.prototype
B.a5=J.dn.prototype
B.e=A.cI.prototype
B.i=A.du.prototype
B.f=A.dv.prototype
B.ae=A.dx.prototype
B.k=A.dB.prototype
B.m=A.bu.prototype
B.I=J.eQ.prototype
B.x=J.cM.prototype
B.bk=new A.ez()
B.z=new A.ez()
B.A=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.Q=function() {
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
B.V=function(getTagFallback) {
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
B.R=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.U=function(hooks) {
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
B.T=function(hooks) {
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
B.S=function(hooks) {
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
B.B=function(hooks) { return hooks; }

B.C=new A.eJ()
B.W=new A.eP()
B.n=new A.hd()
B.X=new A.hq()
B.l=new A.hr()
B.D=new A.f9()
B.b=new A.fl()
B.u=new A.fm()
B.Y=new A.eB(0,"strict")
B.p=new A.eB(1,"lenient")
B.Z=new A.be("Incompatible FastLottie worker host",null,null)
B.a_=new A.be("Compressed scene payload must be decoded before worker registration",null,null)
B.a0=new A.be("Invalid raster worker request",null,null)
B.a1=new A.be("Expected JSON object at root",null,null)
B.a2=new A.be("Lottie gzip payload exceeds decode budget",null,null)
B.a6=new A.fJ(null)
B.o=s([0],t.t)
B.F=s([0,0],t.t)
B.a7=s([0,0,0],t.t)
B.a8=s([1],t.t)
B.v=s([100],t.t)
B.a9=s([100,100],t.t)
B.aa=s([10,7,2,7,0,0,0],t.X)
B.G=s([],t.Q)
B.w=s([],t.o)
B.H=s([],t.q)
B.ab=s([],t.I)
B.ac=s(["_initialize","malloc","free","fastlottie_clear_pixels","fastlottie_fill_solid_spans_v2","fastlottie_blend_rect","fastlottie_blend_solid_v2","fastlottie_inner_shadow","fastlottie_gradient_spans_v2","fastlottie_composite_matte","fl_dense_new","fl_dense_free","fl_dense_trim","fl_dense_raster","fl_dense_raster_solid","fl_bezier_fill_solid"],t.s)
B.ad=s([10,7,7,7,7,7],t.X)
B.r=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.t)
B.aC=new A.e5(4)
B.J=new A.T(0,0)
B.aD=new A.T(0,-1)
B.aE=new A.T(1,4)
B.aF=new A.T(2,0)
B.aG=new A.T(3,1)
B.aH=new A.T(4,1)
B.aI=new A.T(5,1)
B.aJ=new A.T(null,null)
B.aK=new A.bb(0,0,0)
B.aL=new A.bF([0/0,0/0,0/0,0/0])
B.aM=new A.aK(0,0,0,0)
B.as={ty:0,nm:1,mn:2,ix:3,hd:4,c:5,o:6,r:7,w:8,lc:9,lj:10,ml:11,ml2:12,d:13,bm:14,g:15,s:16,e:17,t:18,h:19,a:20}
B.aN=new A.W(B.as,21,t.M)
B.ag={v:0,i:1,o:2,c:3}
B.aO=new A.W(B.ag,4,t.M)
B.au={ty:0,nm:1,mn:2,c:3,o:4,a:5,s:6,d:7,ch:8,bm:9,no:10}
B.aP=new A.W(B.au,11,t.M)
B.al={ty:0,nm:1,mn:2,ix:3,v:4}
B.K=new A.W(B.al,5,t.M)
B.ay={t:0,s:1,e:2,h:3,i:4,o:5,to:6,ti:7,n:8}
B.aQ=new A.W(B.ay,9,t.M)
B.ao={inv:0,mode:1,pt:2,o:3,x:4,nm:5}
B.aR=new A.W(B.ao,6,t.M)
B.aw={ddd:0,ind:1,ty:2,nm:3,sr:4,st:5,ip:6,op:7,ks:8,shapes:9,parent:10,ao:11,bm:12,tt:13,td:14,tp:15,masksProperties:16,hasMask:17,ef:18,hd:19,cl:20,ln:21,refId:22,w:23,h:24,ct:25,sw:26,sh:27,sc:28,tm:29,sy:30}
B.aS=new A.W(B.aw,31,t.M)
B.ar={a:0,k:1,ix:2,x:3,l:4}
B.L=new A.W(B.ar,5,t.M)
B.aB={v:0,fr:1,ip:2,op:3,w:4,h:5,nm:6,ddd:7,assets:8,layers:9,markers:10,meta:11,fonts:12,chars:13,slots:14,tgs:15,comps:16,fitz:17,props:18}
B.aT=new A.W(B.aB,19,t.M)
B.az={ty:0,nm:1,mn:2,ix:3,hd:4,it:5,np:6,cix:7,bm:8,cl:9}
B.aU=new A.W(B.az,10,t.M)
B.av={hix:0}
B.M=new A.W(B.av,1,t.M)
B.ak={s:0,x:1,y:2,ix:3}
B.aV=new A.W(B.ak,4,t.M)
B.ai={ty:0,nm:1,mn:2,ix:3,hd:4,ks:5,ind:6,d:7,bm:8}
B.aW=new A.W(B.ai,9,t.M)
B.am={ty:0,nm:1,mn:2,ix:3,hd:4,mm:5,bm:6,cix:7}
B.aX=new A.W(B.am,8,t.M)
B.at={}
B.N=new A.W(B.at,0,t.M)
B.aj={a:0,s:1,i:2,f:3,n:4}
B.aY=new A.W(B.aj,5,t.M)
B.aA={ty:0,nm:1,mn:2,ix:3,hd:4,sy:5,pt:6,p:7,r:8,ir:9,is:10,or:11,os:12,d:13,bm:14}
B.aZ=new A.W(B.aA,15,t.M)
B.af={ty:0,nm:1,np:2,mn:3,ix:4,en:5,ef:6}
B.b_=new A.W(B.af,7,t.M)
B.ah={ty:0,nm:1,mn:2,ix:3,hd:4,p:5,s:6,r:7,d:8,bm:9}
B.b0=new A.W(B.ah,10,t.M)
B.aq={n:0,nm:1,v:2}
B.b1=new A.W(B.aq,3,t.M)
B.ap={ty:0,nm:1,mn:2,ix:3,hd:4,s:5,e:6,o:7,m:8,bm:9}
B.b2=new A.W(B.ap,10,t.M)
B.an={ty:0,nm:1,mn:2,ix:3,hd:4,a:5,p:6,s:7,r:8,o:9,sk:10,sa:11,rx:12,ry:13,rz:14,or:15}
B.b3=new A.W(B.an,16,t.M)
B.ax={p:0,k:1}
B.b4=new A.W(B.ax,2,t.M)
B.b5=A.bd("r6")
B.b6=A.bd("kn")
B.b7=A.bd("aR")
B.b8=A.bd("di")
B.b9=A.bd("o1")
B.ba=A.bd("fG")
B.bb=A.bd("kq")
B.bc=A.bd("h")
B.bd=A.bd("kJ")
B.be=A.bd("bU")
B.bf=A.bd("oS")
B.bg=A.bd("bB")
B.j=new A.e(null,null)
B.bh=new A.e(B.j,"layers")
B.O=new A.dZ(0,"fill")
B.bi=new A.dZ(1,"setMatte")
B.P=new A.dZ(2,"control")
B.h=new A.cS(0,"empty")
B.t=new A.cS(1,"flq")
B.bj=new A.cS(2,"rle32")
B.y=new A.cS(3,"rawU32")})();(function staticFields(){$.iC=null
$.aN=A.f([],t.f)
$.lP=null
$.lQ=null
$.h2=0
$.kD=A.q5()
$.lz=null
$.ly=null
$.n3=null
$.mZ=null
$.n8=null
$.jK=null
$.jT=null
$.la=null
$.iO=A.f([],A.er("x<z<h>?>"))
$.d0=null
$.ep=null
$.eq=null
$.kZ=!1
$.Q=B.l
$.m=null
$.a7=0
$.d8=0
$.fS=null
$.ds=0
$.lO=1})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"r8","nc",()=>A.jM("_$dart_dartClosure"))
s($,"r7","le",()=>A.jM("_$dart_dartClosure_dartJSInterop"))
s($,"rI","nw",()=>A.fX(0))
s($,"rY","nE",()=>B.l.c9(B.l,A.er("av<~>()").a(new A.jY()),A.er("av<~>")))
s($,"rV","nD",()=>A.f([new J.eF()],A.er("x<dJ>")))
s($,"rx","nm",()=>A.bA(A.hn({
toString:function(){return"$receiver$"}})))
s($,"ry","nn",()=>A.bA(A.hn({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"rz","no",()=>A.bA(A.hn(null)))
s($,"rA","np",()=>A.bA(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"rD","ns",()=>A.bA(A.hn(void 0)))
s($,"rE","nt",()=>A.bA(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"rC","nr",()=>A.bA(A.m8(null)))
s($,"rB","nq",()=>A.bA(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"rG","nv",()=>A.bA(A.m8(void 0)))
s($,"rF","nu",()=>A.bA(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"rH","lj",()=>A.oT())
s($,"rb","lf",()=>$.nE())
s($,"rR","nC",()=>A.fX(4096))
s($,"rP","nA",()=>new A.j7().$0())
s($,"rQ","nB",()=>new A.j6().$0())
s($,"rT","fB",()=>A.jZ(B.bc))
s($,"rm","lh",()=>{A.on()
return $.h2})
s($,"r5","ld",()=>A.fW(0))
s($,"r4","fA",()=>A.fX(0))
s($,"rl","nj",()=>A.fW(16384))
s($,"rk","ni",()=>A.fX(65536))
s($,"rW","ln",()=>A.fW(16384))
s($,"rS","ll",()=>A.eU("content\\('([^']*)'\\)"))
s($,"rL","nz",()=>A.eU("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*transform\\.[xy]Position;\\s*$"))
s($,"rJ","nx",()=>A.eU("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*((?:content\\('[^']*'\\)\\.)+)(transform\\.scale|transform\\.rotation|opacity);\\s*$"))
s($,"rK","ny",()=>A.eU('[\\\\"\\x00-\\x1f]'))
s($,"rN","lk",()=>A.eU("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*thisComp\\.layer\\('([^']*)'\\)\\.((?:content\\('[^']*'\\)\\.)+)path;\\s*$"))
s($,"rO","bJ",()=>{var r=null,q=$.aZ()
return A.j1(q,q,$.cA(),$.Y(),$.aP(),r,r,r,r)})
s($,"ra","nd",()=>A.lN(0))
s($,"ro","nk",()=>A.fW(16384))
s($,"rU","lm",()=>new A.eA(new WeakMap(),"lottieExprHint",A.er("eA<n>")))
s($,"r9","kj",()=>A.nY(A.kA(0)))
s($,"rd","nf",()=>A.kA(0))
s($,"rc","ne",()=>A.ky(0))
s($,"re","ng",()=>A.lN(0))
s($,"rf","lg",()=>new A.ef(A.ky(0),A.ky(0)))
s($,"rg","nh",()=>A.kA(0))
s($,"ru","Y",()=>A.dM(A.dt(A.f([0],t.t)),!1))
s($,"rt","cB",()=>A.dM(A.dt(A.f([1],t.t)),!1))
s($,"rr","aP",()=>A.dM(A.dt(A.f([100],t.t)),!1))
s($,"rv","aZ",()=>A.dM(A.dt(A.f([0,0],t.t)),!1))
s($,"rs","cA",()=>A.dM(A.dt(A.f([100,100],t.t)),!1))
s($,"rw","kk",()=>A.dM(A.dt(A.f([0,0,0],t.t)),!0))
s($,"rq","nl",()=>A.oO())
s($,"rp","li",()=>A.oN())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bN,ArrayBuffer:A.cH,ArrayBufferView:A.dA,DataView:A.eL,Float32Array:A.cI,Float64Array:A.du,Int16Array:A.eM,Int32Array:A.dv,Int8Array:A.dx,Uint16Array:A.eN,Uint32Array:A.dB,Uint8ClampedArray:A.dC,CanvasPixelArray:A.dC,Uint8Array:A.bu})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ap.$nativeSuperclassTag="ArrayBufferView"
A.e1.$nativeSuperclassTag="ArrayBufferView"
A.e2.$nativeSuperclassTag="ArrayBufferView"
A.dy.$nativeSuperclassTag="ArrayBufferView"
A.e3.$nativeSuperclassTag="ArrayBufferView"
A.e4.$nativeSuperclassTag="ArrayBufferView"
A.dz.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.qQ
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()