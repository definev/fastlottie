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
if(a[b]!==s){A.pM(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.km(b)
return new s(c,this)}:function(){if(s===null)s=A.km(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.km(a).prototype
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
kq(a,b,c,d){return{i:a,p:b,e:c,x:d}},
j6(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ko==null){A.pu()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.h(A.lg("Return interceptor for "+A.B(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.hZ
if(o==null)o=$.hZ=A.j5(n)
p=q[o]}if(p!=null)return p
p=A.pz(a)
if(p!=null)return p
if(typeof a=="function")return B.U
s=Object.getPrototypeOf(a)
if(s==null)return B.C
if(s===Object.prototype)return B.C
if(typeof q=="function"){o=$.hZ
if(o==null)o=$.hZ=A.j5(n)
Object.defineProperty(q,o,{value:B.t,enumerable:false,writable:true,configurable:true})
return B.t}return B.t},
n2(a,b){if(a<0||a>4294967295)throw A.h(A.at(a,0,4294967295,"length",null))
return J.n4(new Array(a),b)},
n3(a,b){if(a<0)throw A.h(A.aG("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("w<0>"))},
n4(a,b){var s=A.f(a,b.i("w<0>"))
s.$flags=1
return s},
n5(a,b){var s=t.e8
return J.mG(s.a(a),s.a(b))},
kS(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
n6(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.kS(r))break;++b}return b},
n7(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.kS(q))break}return b},
aF(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.d_.prototype
return J.eh.prototype}if(typeof a=="string")return J.bX.prototype
if(a==null)return J.d0.prototype
if(typeof a=="boolean")return J.cZ.prototype
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bb.prototype
if(typeof a=="symbol")return J.cq.prototype
if(typeof a=="bigint")return J.cp.prototype
return a}if(a instanceof A.e)return a
return J.j6(a)},
V(a){if(typeof a=="string")return J.bX.prototype
if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bb.prototype
if(typeof a=="symbol")return J.cq.prototype
if(typeof a=="bigint")return J.cp.prototype
return a}if(a instanceof A.e)return a
return J.j6(a)},
bw(a){if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bb.prototype
if(typeof a=="symbol")return J.cq.prototype
if(typeof a=="bigint")return J.cp.prototype
return a}if(a instanceof A.e)return a
return J.j6(a)},
pr(a){if(typeof a=="number")return J.co.prototype
if(typeof a=="string")return J.bX.prototype
if(a==null)return a
if(!(a instanceof A.e))return J.cy.prototype
return a},
cS(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bb.prototype
if(typeof a=="symbol")return J.cq.prototype
if(typeof a=="bigint")return J.cp.prototype
return a}if(a instanceof A.e)return a
return J.j6(a)},
k(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aF(a).H(a,b)},
x(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.py(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.V(a).h(a,b)},
ay(a,b,c){return J.bw(a).m(a,b,c)},
kD(a,b,c,d){return J.cS(a).h1(a,b,c,d)},
mC(a,b){return J.bw(a).l(a,b)},
mD(a,b){return J.bw(a).an(a,b)},
mE(a,b,c){return J.cS(a).dY(a,b,c)},
jC(a,b,c){return J.cS(a).dZ(a,b,c)},
mF(a,b,c){return J.cS(a).e_(a,b,c)},
mG(a,b){return J.pr(a).a7(a,b)},
mH(a,b){return J.bw(a).aI(a,b)},
mI(a){return J.cS(a).gb8(a)},
mJ(a){return J.bw(a).ga5(a)},
az(a){return J.aF(a).ga_(a)},
fb(a){return J.V(a).gN(a)},
bT(a){return J.bw(a).gG(a)},
ad(a){return J.V(a).gp(a)},
mK(a){return J.aF(a).ga0(a)},
kE(a){return J.bw(a).gad(a)},
mL(a,b,c,d,e){return J.cS(a).T(a,b,c,d,e)},
kF(a,b,c,d){return J.cS(a).eD(a,b,c,d)},
bU(a){return J.aF(a).u(a)},
ef:function ef(){},
cZ:function cZ(){},
d0:function d0(){},
d1:function d1(){},
bA:function bA(){},
es:function es(){},
cy:function cy(){},
bb:function bb(){},
cp:function cp(){},
cq:function cq(){},
w:function w(a){this.$ti=a},
eg:function eg(){},
fi:function fi(a){this.$ti=a},
bV:function bV(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
co:function co(){},
d_:function d_(){},
eh:function eh(){},
bX:function bX(){}},A={jL:function jL(){},
kU(a){return new A.bd("Field '"+a+"' has been assigned during initialization.")},
na(a){return new A.bd("Field '"+a+"' has not been initialized.")},
a5(a){return new A.bd("Local '"+a+"' has not been initialized.")},
fm(a){return new A.bd("Local '"+a+"' has already been initialized.")},
bk(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fT(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
kl(a,b,c){return a},
kp(a){var s,r
for(s=$.aE.length,r=0;r<s;++r)if(a===$.aE[r])return!0
return!1},
ne(a,b,c,d){if(t.gw.b(a))return new A.cW(a,b,c.i("@<0>").U(d).i("cW<1,2>"))
return new A.c_(a,b,c.i("@<0>").U(d).i("c_<1,2>"))},
aU(){return new A.bE("No element")},
jJ(){return new A.bE("Too many elements")},
h5:function h5(a){this.a=0
this.b=a},
bd:function bd(a){this.a=a},
jh:function jh(){},
fL:function fL(){},
v:function v(){},
ae:function ae(){},
bZ:function bZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c_:function c_(a,b,c){this.a=a
this.b=b
this.$ti=c},
cW:function cW(a,b,c){this.a=a
this.b=b
this.$ti=c},
d4:function d4(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
ds:function ds(a,b,c){this.a=a
this.b=b
this.$ti=c},
dt:function dt(a,b,c){this.a=a
this.b=b
this.$ti=c},
du:function du(a,b){this.a=a
this.$ti=b},
dv:function dv(a,b){this.a=a
this.$ti=b},
ao:function ao(){},
mV(){throw A.h(A.c1("Cannot modify constant Set"))},
mb(a){var s=A.ma(a)
if(s!=null)return s
return"minified:"+a},
py(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
B(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bU(a)
return s},
dg(a){var s,r=$.kY
if(r==null)r=$.kY=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
kZ(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.h(A.at(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
jS(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.p.i6(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
et(a){var s,r,q,p
if(a instanceof A.e)return A.ar(A.ci(a),null)
s=J.aF(a)
if(s===B.T||s===B.V||t.ak.b(a)){r=B.w(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ar(A.ci(a),null)},
l_(a){var s,r,q
if(a==null||typeof a=="number"||A.aP(a))return J.bU(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.by)return a.u(0)
if(a instanceof A.G)return a.dO(!0)
s=$.mA()
for(r=0;r<1;++r){q=s[r].i9(a)
if(q!=null)return q}return"Instance of '"+A.et(a)+"'"},
nj(){return Date.now()},
nl(){var s,r
if($.fE!==0)return
$.fE=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.fE=1e6
$.jT=new A.fD(r)},
nm(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dh(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.J(s,10)|55296)>>>0,s&1023|56320)}throw A.h(A.at(a,0,1114111,null,null))},
nk(a){var s=a.$thrownJsError
if(s==null)return null
return A.bx(s)},
nn(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a1(a,s)
a.$thrownJsError=s
s.stack=""}},
l(a){throw A.h(A.j2(a))},
a(a,b){if(a==null)J.ad(a)
throw A.h(A.f3(a,b))},
f3(a,b){var s,r="index"
if(!A.o(b))return new A.aR(!0,b,r,null)
s=A.i(J.ad(a))
if(b<0||b>=s)return A.kR(b,s,a,r)
return A.l0(b,r)},
pn(a,b,c){if(a>c)return A.at(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.at(b,a,c,"end",null)
return new A.aR(!0,b,"end",null)},
j2(a){return new A.aR(!0,a,null,null)},
m_(a){return a},
h(a){return A.a1(a,new Error())},
a1(a,b){var s
if(a==null)a=new A.bl()
b.dartException=a
s=A.pN
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
pN(){return J.bU(this.dartException)},
D(a,b){throw A.a1(a,b==null?new Error():b)},
c(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.D(A.os(a,b,c),s)},
os(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.dr("'"+s+"': Cannot "+o+" "+l+k+n)},
O(a){throw A.h(A.aS(a))},
bm(a){var s,r,q,p,o,n
a=A.pH(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fV(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fW(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
lf(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
jM(a,b){var s=b==null,r=s?null:b.method
return new A.ej(a,r,s?null:b.receiver)},
as(a){var s
if(a==null)return new A.fA(a)
if(a instanceof A.cX){s=a.a
return A.bR(a,s==null?A.b6(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bR(a,a.dartException)
return A.pc(a)},
bR(a,b){if(t.R.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
pc(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.J(r,16)&8191)===10)switch(q){case 438:return A.bR(a,A.jM(A.B(s)+" (Error "+q+")",null))
case 445:case 5007:A.B(s)
return A.bR(a,new A.df())}}if(a instanceof TypeError){p=$.mj()
o=$.mk()
n=$.ml()
m=$.mm()
l=$.mp()
k=$.mq()
j=$.mo()
$.mn()
i=$.ms()
h=$.mr()
g=p.ao(s)
if(g!=null)return A.bR(a,A.jM(A.E(s),g))
else{g=o.ao(s)
if(g!=null){g.method="call"
return A.bR(a,A.jM(A.E(s),g))}else if(n.ao(s)!=null||m.ao(s)!=null||l.ao(s)!=null||k.ao(s)!=null||j.ao(s)!=null||m.ao(s)!=null||i.ao(s)!=null||h.ao(s)!=null){A.E(s)
return A.bR(a,new A.df())}}return A.bR(a,new A.eG(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dm()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bR(a,new A.aR(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dm()
return a},
bx(a){var s
if(a instanceof A.cX)return a.b
if(a==null)return new A.dT(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dT(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
ji(a){if(a==null)return J.az(a)
if(typeof a=="object")return A.dg(a)
return J.az(a)},
pq(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
oH(a,b,c,d,e,f){t.Z.a(a)
switch(A.i(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.hs("Unsupported number of arguments for wrapped closure"))},
cR(a,b){var s=a.$identity
if(!!s)return s
s=A.pl(a,b)
a.$identity=s
return s},
pl(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.oH)},
mU(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ey().constructor.prototype):Object.create(new A.cn(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.kN(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.mQ(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.kN(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
mQ(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.mN)}throw A.h("Error in functionType of tearoff")},
mR(a,b,c,d){var s=A.kM
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
kN(a,b,c,d){if(c)return A.mT(a,b,d)
return A.mR(b.length,d,a,b)},
mS(a,b,c,d){var s=A.kM,r=A.mO
switch(b?-1:a){case 0:throw A.h(new A.ex("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
mT(a,b,c){var s,r
if($.kK==null)$.kK=A.kJ("interceptor")
if($.kL==null)$.kL=A.kJ("receiver")
s=b.length
r=A.mS(s,c,a,b)
return r},
km(a){return A.mU(a)},
mN(a,b){return A.e_(v.typeUniverse,A.ci(a.a),b)},
kM(a){return a.a},
mO(a){return a.b},
kJ(a){var s,r,q,p=new A.cn("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.h(A.aG("Field name "+a+" not found.",null))},
j5(a){return v.getIsolateTag(a)},
N(){throw A.h(new A.eY(null))},
qB(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
pz(a){var s,r,q,p,o,n=A.E($.m3.$1(a)),m=$.j3[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jc[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.is($.lY.$2(a,n))
if(q!=null){m=$.j3[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jc[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.jg(s)
$.j3[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.jc[n]=s
return s}if(p==="-"){o=A.jg(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.m6(a,s)
if(p==="*")throw A.h(A.lg(n))
if(v.leafTags[n]===true){o=A.jg(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.m6(a,s)},
m6(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.kq(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
jg(a){return J.kq(a,!1,null,!!a.$iaB)},
pB(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.jg(s)
else return J.kq(s,c,null,null)},
pu(){if(!0===$.ko)return
$.ko=!0
A.pv()},
pv(){var s,r,q,p,o,n,m,l
$.j3=Object.create(null)
$.jc=Object.create(null)
A.pt()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.m8.$1(o)
if(n!=null){m=A.pB(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
pt(){var s,r,q,p,o,n,m=B.G()
m=A.cQ(B.H,A.cQ(B.I,A.cQ(B.x,A.cQ(B.x,A.cQ(B.J,A.cQ(B.K,A.cQ(B.L(B.w),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.m3=new A.j8(p)
$.lY=new A.j9(o)
$.m8=new A.ja(n)},
cQ(a,b){return a(b)||b},
nY(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.k(r,b[s]))return!1}return!0},
pm(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
kT(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.h(A.I("Illegal RegExp pattern ("+String(o)+")",a,null))},
pH(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dI:function dI(a){this.a=a},
dJ:function dJ(a){this.a=a},
dK:function dK(a){this.a=a},
dL:function dL(a){this.a=a},
U:function U(a,b){this.a=a
this.b=b},
bK:function bK(a){this.a=a},
cG:function cG(a,b){this.a=a
this.b=b},
dM:function dM(a,b){this.a=a
this.b=b},
b1:function b1(a,b,c){this.a=a
this.b=b
this.c=c},
dN:function dN(a,b,c){this.a=a
this.b=b
this.c=c},
cH:function cH(a,b,c){this.a=a
this.b=b
this.c=c},
dO:function dO(a,b,c){this.a=a
this.b=b
this.c=c},
c8:function c8(a,b,c){this.a=a
this.b=b
this.c=c},
cI:function cI(a,b,c){this.a=a
this.b=b
this.c=c},
bs:function bs(a){this.a=a},
cJ:function cJ(a){this.a=a},
c9:function c9(a){this.a=a},
dP:function dP(a){this.a=a},
ca:function ca(a){this.a=a},
dQ:function dQ(a){this.a=a},
bt:function bt(a){this.a=a},
bL:function bL(a){this.a=a},
bM:function bM(a){this.a=a},
dB:function dB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cV:function cV(){},
T:function T(a,b,c){this.a=a
this.b=b
this.$ti=c},
fD:function fD(a){this.a=a},
dl:function dl(){},
fV:function fV(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
df:function df(){},
ej:function ej(a,b,c){this.a=a
this.b=b
this.c=c},
eG:function eG(a){this.a=a},
fA:function fA(a){this.a=a},
cX:function cX(a,b){this.a=a
this.b=b},
dT:function dT(a){this.a=a
this.b=null},
by:function by(){},
e6:function e6(){},
e7:function e7(){},
eC:function eC(){},
ey:function ey(){},
cn:function cn(a,b){this.a=a
this.b=b},
ex:function ex(a){this.a=a},
eY:function eY(a){this.a=a},
bc:function bc(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fj:function fj(a){this.a=a},
fn:function fn(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a2:function a2(a,b){this.a=a
this.$ti=b},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bY:function bY(a,b){this.a=a
this.$ti=b},
aq:function aq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
be:function be(a,b){this.a=a
this.$ti=b},
d2:function d2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ai:function ai(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
j8:function j8(a){this.a=a},
j9:function j9(a){this.a=a},
ja:function ja(a){this.a=a},
G:function G(){},
bJ:function bJ(){},
cF:function cF(){},
b0:function b0(){},
ag:function ag(){},
ei:function ei(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
dD:function dD(a){this.b=a},
eH:function eH(a,b,c){this.a=a
this.b=b
this.c=c},
cz:function cz(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
pM(a){throw A.a1(A.kU(a),new Error())},
ac(){throw A.a1(A.na(""),new Error())},
P(){throw A.a1(A.kU(""),new Error())},
dz(){var s=new A.h6()
return s.b=s},
h6:function h6(){this.b=null},
cd(a,b,c){},
aO(a){return a},
nf(a,b,c){A.cd(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
jO(a){return new Float32Array(a)},
em(a){return new Float32Array(A.aO(a))},
jP(a,b,c){A.cd(a,b,c)
if(c==null)c=B.b.Z(a.byteLength-b,4)
return new Float32Array(a,b,c)},
kX(a){return new Int32Array(a)},
d8(a,b,c){A.cd(a,b,c)
if(c==null)c=B.b.Z(a.byteLength-b,4)
return new Int32Array(a,b,c)},
fx(a){return new Uint32Array(a)},
jQ(a,b,c){A.cd(a,b,c)
if(c==null)c=B.b.Z(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fy(a){return new Uint8Array(a)},
jR(a,b,c){A.cd(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bv(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.f3(b,a))},
on(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.h(A.pn(a,b,c))
if(b==null)return c
return b},
bC:function bC(){},
cr:function cr(){},
dc:function dc(){},
il:function il(a){this.a=a},
el:function el(){},
aj:function aj(){},
da:function da(){},
db:function db(){},
cs:function cs(){},
d6:function d6(){},
en:function en(){},
d7:function d7(){},
d9:function d9(){},
ep:function ep(){},
dd:function dd(){},
de:function de(){},
bg:function bg(){},
eo:function eo(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dE:function dE(){},
dF:function dF(){},
dG:function dG(){},
dH:function dH(){},
jU(a,b){var s=b.c
return s==null?b.c=A.dY(a,"ap",[b.x]):s},
l5(a){var s=a.w
if(s===6||s===7)return A.l5(a.x)
return s===11||s===12},
nu(a){return a.as},
aQ(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
e4(a){return A.ik(v.typeUniverse,a,!1)},
cg(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cg(a1,s,a3,a4)
if(r===s)return a2
return A.ls(a1,r,!0)
case 7:s=a2.x
r=A.cg(a1,s,a3,a4)
if(r===s)return a2
return A.lr(a1,r,!0)
case 8:q=a2.y
p=A.cN(a1,q,a3,a4)
if(p===q)return a2
return A.dY(a1,a2.x,p)
case 9:o=a2.x
n=A.cg(a1,o,a3,a4)
m=a2.y
l=A.cN(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.k5(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cN(a1,j,a3,a4)
if(i===j)return a2
return A.lt(a1,k,i)
case 11:h=a2.x
g=A.cg(a1,h,a3,a4)
f=a2.y
e=A.p9(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.lq(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cN(a1,d,a3,a4)
o=a2.x
n=A.cg(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.k6(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.h(A.e5("Attempted to substitute unexpected RTI kind "+a0))}},
cN(a,b,c,d){var s,r,q,p,o=b.length,n=A.iq(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cg(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
pa(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.iq(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cg(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
p9(a,b,c,d){var s,r=b.a,q=A.cN(a,r,c,d),p=b.b,o=A.cN(a,p,c,d),n=b.c,m=A.pa(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.eQ()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
m0(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.ps(s)
return a.$S()}return null},
pw(a,b){var s
if(A.l5(b))if(a instanceof A.by){s=A.m0(a)
if(s!=null)return s}return A.ci(a)},
ci(a){if(a instanceof A.e)return A.p(a)
if(Array.isArray(a))return A.a3(a)
return A.k8(J.aF(a))},
a3(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
p(a){var s=a.$ti
return s!=null?s:A.k8(a)},
k8(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.oE(a,s)},
oE(a,b){var s=a instanceof A.by?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.o9(v.typeUniverse,s.name)
b.$ccache=r
return r},
ps(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.ik(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
j7(a){return A.ch(A.p(a))},
kg(a){var s
if(a instanceof A.G)return A.pp(a.$r,a.b3())
s=a instanceof A.by?A.m0(a):null
if(s!=null)return s
if(t.dm.b(a))return J.mK(a).a
if(Array.isArray(a))return A.a3(a)
return A.ci(a)},
ch(a){var s=a.r
return s==null?a.r=new A.ij(a):s},
pp(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.e_(v.typeUniverse,A.kg(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.lv(v.typeUniverse,s,A.kg(q[r]))}return A.e_(v.typeUniverse,s,a)},
b3(a){return A.ch(A.ik(v.typeUniverse,a,!1))},
oD(a){var s=this
s.b=A.p7(s)
return s.b(a)},
p7(a){var s,r,q,p,o
if(a===t.K)return A.oN
if(A.cj(a))return A.oR
s=a.w
if(s===6)return A.oB
if(s===1)return A.lP
if(s===7)return A.oI
r=A.p6(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cj)){a.f="$i"+q
if(q==="z")return A.oL
if(a===t.m)return A.oK
return A.oQ}}else if(s===10){p=A.pm(a.x,a.y)
o=p==null?A.lP:p
return o==null?A.b6(o):o}return A.oz},
p6(a){if(a.w===8){if(a===t.S)return A.o
if(a===t.i||a===t.q)return A.oM
if(a===t.N)return A.oP
if(a===t.y)return A.aP}return null},
oC(a){var s=this,r=A.oy
if(A.cj(s))r=A.ok
else if(s===t.K)r=A.b6
else if(A.cT(s)){r=A.oA
if(s===t.h6)r=A.oi
else if(s===t.dk)r=A.is
else if(s===t.fQ)r=A.og
else if(s===t.cg)r=A.lB
else if(s===t.cD)r=A.oh
else if(s===t.an)r=A.oj}else if(s===t.S)r=A.i
else if(s===t.N)r=A.E
else if(s===t.y)r=A.aw
else if(s===t.q)r=A.e0
else if(s===t.i)r=A.Z
else if(s===t.m)r=A.r
s.a=r
return s.a(a)},
oz(a){var s=this
if(a==null)return A.cT(s)
return A.m4(v.typeUniverse,A.pw(a,s),s)},
oB(a){if(a==null)return!0
return this.x.b(a)},
oQ(a){var s,r=this
if(a==null)return A.cT(r)
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aF(a)[s]},
oL(a){var s,r=this
if(a==null)return A.cT(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aF(a)[s]},
oK(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.e)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
lO(a){if(typeof a=="object"){if(a instanceof A.e)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
oy(a){var s=this
if(a==null){if(A.cT(s))return a}else if(s.b(a))return a
throw A.a1(A.lF(a,s),new Error())},
oA(a){var s=this
if(a==null||s.b(a))return a
throw A.a1(A.lF(a,s),new Error())},
lF(a,b){return new A.cK("TypeError: "+A.li(a,A.ar(b,null)))},
pk(a,b,c,d){if(A.m4(v.typeUniverse,a,b))return a
throw A.a1(A.o1("The type argument '"+A.ar(a,null)+"' is not a subtype of the type variable bound '"+A.ar(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
li(a,b){return A.fe(a)+": type '"+A.ar(A.kg(a),null)+"' is not a subtype of type '"+b+"'"},
o1(a){return new A.cK("TypeError: "+a)},
aM(a,b){return new A.cK("TypeError: "+A.li(a,b))},
oI(a){var s=this
return s.x.b(a)||A.jU(v.typeUniverse,s).b(a)},
oN(a){return a!=null},
b6(a){if(a!=null)return a
throw A.a1(A.aM(a,"Object"),new Error())},
oR(a){return!0},
ok(a){return a},
lP(a){return!1},
aP(a){return!0===a||!1===a},
aw(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.aM(a,"bool"),new Error())},
og(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.aM(a,"bool?"),new Error())},
Z(a){if(typeof a=="number")return a
throw A.a1(A.aM(a,"double"),new Error())},
oh(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aM(a,"double?"),new Error())},
o(a){return typeof a=="number"&&Math.floor(a)===a},
i(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.aM(a,"int"),new Error())},
oi(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.aM(a,"int?"),new Error())},
oM(a){return typeof a=="number"},
e0(a){if(typeof a=="number")return a
throw A.a1(A.aM(a,"num"),new Error())},
lB(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aM(a,"num?"),new Error())},
oP(a){return typeof a=="string"},
E(a){if(typeof a=="string")return a
throw A.a1(A.aM(a,"String"),new Error())},
is(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.aM(a,"String?"),new Error())},
r(a){if(A.lO(a))return a
throw A.a1(A.aM(a,"JSObject"),new Error())},
oj(a){if(a==null)return a
if(A.lO(a))return a
throw A.a1(A.aM(a,"JSObject?"),new Error())},
lW(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ar(a[q],b)
return s},
p0(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.lW(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ar(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
lL(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.l(a4,"T"+(r+q))
for(p=t.U,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.ar(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.ar(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.ar(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.ar(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.ar(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
ar(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.ar(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.ar(a.x,b)+">"
if(l===8){p=A.pb(a.x)
o=a.y
return o.length>0?p+("<"+A.lW(o,b)+">"):p}if(l===10)return A.p0(a,b)
if(l===11)return A.lL(a,b,null)
if(l===12)return A.lL(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
pb(a){var s=A.ma(a)
if(s!=null)return s
return"minified:"+a},
oa(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
o9(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.ik(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dZ(a,5,"#")
q=A.iq(s)
for(p=0;p<s;++p)q[p]=r
o=A.dY(a,b,q)
n[b]=o
return o}else return m},
o8(a,b){return A.lx(a.tR,b)},
o7(a,b){return A.lx(a.eT,b)},
ik(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.lu(a,null,b,!1)
r.set(b,s)
return s},
e_(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.lu(a,b,c,!0)
q.set(c,r)
return r},
lv(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.k5(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
lu(a,b,c,d){return A.nW(A.nQ(a,b,c,d))},
bO(a,b){b.a=A.oC
b.b=A.oD
return b},
dZ(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aW(null,null)
s.w=b
s.as=c
r=A.bO(a,s)
a.eC.set(c,r)
return r},
ls(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.o5(a,b,r,c)
a.eC.set(r,s)
return s},
o5(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cj(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.cT(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.aW(null,null)
q.w=6
q.x=b
q.as=c
return A.bO(a,q)},
lr(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.o3(a,b,r,c)
a.eC.set(r,s)
return s},
o3(a,b,c,d){var s,r
if(d){s=b.w
if(A.cj(b)||b===t.K)return b
else if(s===1)return A.dY(a,"ap",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.aW(null,null)
r.w=7
r.x=b
r.as=c
return A.bO(a,r)},
o6(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aW(null,null)
s.w=13
s.x=b
s.as=q
r=A.bO(a,s)
a.eC.set(q,r)
return r},
dX(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
o2(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dY(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dX(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aW(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bO(a,r)
a.eC.set(p,q)
return q},
k5(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dX(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aW(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bO(a,o)
a.eC.set(q,n)
return n},
lt(a,b,c){var s,r,q="+"+(b+"("+A.dX(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aW(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bO(a,s)
a.eC.set(q,r)
return r},
lq(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dX(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dX(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.o2(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aW(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bO(a,p)
a.eC.set(r,o)
return o},
k6(a,b,c,d){var s,r=b.as+("<"+A.dX(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.o4(a,b,c,r,d)
a.eC.set(r,s)
return s},
o4(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.iq(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cg(a,b,r,0)
m=A.cN(a,c,r,0)
return A.k6(a,n,m,c!==m)}}l=new A.aW(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bO(a,l)},
nQ(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
nW(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.nS(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.ln(a,r,l,k,!1)
else if(q===46)r=A.ln(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.c6(a.u,a.e,k.pop()))
break
case 94:k.push(A.o6(a.u,k.pop()))
break
case 35:k.push(A.dZ(a.u,5,"#"))
break
case 64:k.push(A.dZ(a.u,2,"@"))
break
case 126:k.push(A.dZ(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.nU(a,k)
break
case 38:A.nT(a,k)
break
case 63:p=a.u
k.push(A.ls(p,A.c6(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.lr(p,A.c6(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.nR(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.lo(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.nX(a.u,a.e,o)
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
return A.c6(a.u,a.e,m)},
nS(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
ln(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.oa(s,o.x)[p]
if(n==null)A.D('No "'+p+'" in "'+A.nu(o)+'"')
d.push(A.e_(s,o,n))}else d.push(p)
return m},
nU(a,b){var s,r=a.u,q=A.lm(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dY(r,p,q))
else{s=A.c6(r,a.e,p)
switch(s.w){case 11:b.push(A.k6(r,s,q,a.n))
break
default:b.push(A.k5(r,s,q))
break}}},
nR(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.lm(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.c6(p,a.e,o)
q=new A.eQ()
q.a=s
q.b=n
q.c=m
b.push(A.lq(p,r,q))
return
case-4:b.push(A.lt(p,b.pop(),s))
return
default:throw A.h(A.e5("Unexpected state under `()`: "+A.B(o)))}},
nT(a,b){var s=b.pop()
if(0===s){b.push(A.dZ(a.u,1,"0&"))
return}if(1===s){b.push(A.dZ(a.u,4,"1&"))
return}throw A.h(A.e5("Unexpected extended operation "+A.B(s)))},
lm(a,b){var s=b.splice(a.p)
A.lo(a.u,a.e,s)
a.p=b.pop()
return s},
c6(a,b,c){if(typeof c=="string")return A.dY(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.nV(a,b,c)}else return c},
lo(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.c6(a,b,c[s])},
nX(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.c6(a,b,c[s])},
nV(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.h(A.e5("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.h(A.e5("Bad index "+c+" for "+b.u(0)))},
m4(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a7(a,b,null,c,null)
r.set(c,s)}return s},
a7(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cj(d))return!0
s=b.w
if(s===4)return!0
if(A.cj(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a7(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.a7(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a7(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a7(a,b.x,c,d,e))return!1
return A.a7(a,A.jU(a,b),c,d,e)}if(s===6)return A.a7(a,p,c,d,e)&&A.a7(a,b.x,c,d,e)
if(q===7){if(A.a7(a,b,c,d.x,e))return!0
return A.a7(a,b,c,A.jU(a,d),e)}if(q===6)return A.a7(a,b,c,p,e)||A.a7(a,b,c,d.x,e)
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
if(!A.a7(a,j,c,i,e)||!A.a7(a,i,e,j,c))return!1}return A.lN(a,b.x,c,d.x,e)}if(q===11){if(b===t.Y)return!0
if(p)return!1
return A.lN(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.oJ(a,b,c,d,e)}if(o&&q===10)return A.oO(a,b,c,d,e)
return!1},
lN(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a7(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.a7(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a7(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a7(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.a7(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
oJ(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.e_(a,b,r[o])
return A.lA(a,p,null,c,d.y,e)}return A.lA(a,b.y,null,c,d.y,e)},
lA(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a7(a,b[s],d,e[s],f))return!1
return!0},
oO(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a7(a,r[s],c,q[s],e))return!1
return!0},
cT(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.cj(a))if(s!==6)r=s===7&&A.cT(a.x)
return r},
cj(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.U},
lx(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
iq(a){return a>0?new Array(a):v.typeUniverse.sEA},
aW:function aW(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eQ:function eQ(){this.c=this.b=this.a=null},
ij:function ij(a){this.a=a},
eN:function eN(){},
cK:function cK(a){this.a=a},
nG(){var s,r,q
if(self.scheduleImmediate!=null)return A.pd()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cR(new A.h1(s),1)).observe(r,{childList:true})
return new A.h0(s,r,q)}else if(self.setImmediate!=null)return A.pe()
return A.pf()},
nH(a){self.scheduleImmediate(A.cR(new A.h2(t.O.a(a)),0))},
nI(a){self.setImmediate(A.cR(new A.h3(t.O.a(a)),0))},
nJ(a){t.O.a(a)
A.o_(0,a)},
o_(a,b){var s=new A.ig()
s.eN(a,b)
return s},
iD(a){return new A.eI(new A.K($.H,a.i("K<0>")),a.i("eI<0>"))},
iv(a,b){a.$2(0,null)
b.b=!0
return b.a},
cc(a,b){A.ol(a,b)},
iu(a,b){var s,r=b.$ti
r.i("1/").a(a)
s=b.a
if(r.i("ap<1>").b(a))s.d3(a)
else s.d6(a)},
it(a,b){var s=A.as(a),r=A.bx(a),q=A.lM(s,r)
s=new A.aA(s,r)
r=b.b
q=b.a
if(r)q.bl(s)
else q.bj(s)},
ol(a,b){var s,r,q=new A.iw(b),p=new A.ix(b)
if(a instanceof A.K)a.dN(q,p,t.z)
else{s=t.z
if(a instanceof A.K)a.cI(q,p,s)
else{r=new A.K($.H,t._)
r.a=8
r.c=a
r.dN(q,p,s)}}},
j0(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.H
return r.cb(r,t.cl.a(new A.j1(s)),t.H,t.S,t.z)},
jE(a){var s
if(t.R.b(a)){s=a.gb2()
if(s!=null)return s}return B.q},
kQ(a,b){var s
b.a(a)
s=new A.K($.H,b.i("K<0>"))
s.bW(a)
return s},
lM(a,b){var s=$.H
if(s===B.k)return null
s.fi(s,a,b)
return null},
oF(a,b){if($.H!==B.k)A.lM(a,b)
if(t.R.b(a)){b=a.gb2()
if(b==null){A.nn(a,B.q)
b=B.q}}else b=B.q
return new A.aA(a,b)},
k_(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.nv()
b.bj(new A.aA(new A.aR(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.dw(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b6()
b.bk(n.a)
A.c5(b,p)
return}b.a^=2
o=b.b
o.b7(o,new A.hN(n,b))},
c5(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.u,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.b4(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.c5(e.a,d)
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
if((d&15)===8)new A.hR(q,e,n).$0()
else if(o){if((d&1)!==0)new A.hQ(q,j).$0()}else if((d&2)!==0)new A.hP(e,q).$0()
if(h!=null)$.H=h
d=q.c
if(d instanceof A.K){p=q.a.$ti
p=p.i("ap<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bv(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.k_(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bv(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
p1(a,b){var s=t.Q
if(s.b(a))return b.cb(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.bu(b,s.a(a),t.z,t.K)
throw A.h(A.jD(a,"onError",u.c))},
oV(){var s,r
for(s=$.cM;s!=null;s=$.cM){$.e3=null
r=s.b
$.cM=r
if(r==null)$.e2=null
s.a.$0()}},
p8(){$.k9=!0
try{A.oV()}finally{$.e3=null
$.k9=!1
if($.cM!=null)$.ky().$1(A.lZ())}},
lX(a){var s=new A.eJ(a),r=$.e2
if(r==null){$.cM=$.e2=s
if(!$.k9)$.ky().$1(A.lZ())}else $.e2=r.b=s},
p5(a){var s,r,q,p=$.cM
if(p==null){A.lX(a)
$.e3=$.e2
return}s=new A.eJ(a)
r=$.e3
if(r==null){s.b=p
$.cM=$.e3=s}else{q=r.b
s.b=q
$.e3=r.b=s
if(q==null)$.e2=s}},
pI(a){var s=$.H
if(B.k===s){A.kc(B.k,a)
return}A.kc(s,s.bt(s,a,t.H))
return},
q2(a,b){A.kl(a,"stream",t.K)
return new A.eV(b.i("eV<0>"))},
kd(a){return},
nK(a,b){if(b==null)b=A.ph()
if(t.da.b(b))return a.cb(a,t.Q.a(b),t.z,t.K,t.l)
if(t.d5.b(b))return a.bu(a,t.v.a(b),t.z,t.K)
throw A.h(A.aG("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
oX(a,b){var s=$.H
s.b4(s,a,b)},
oW(){},
p3(a,b){A.p5(new A.iL(a,b))},
kc(a,b){if(B.k!==a)b=a.hi(b,t.H)
A.lX(b)},
h1:function h1(a){this.a=a},
h0:function h0(a,b,c){this.a=a
this.b=b
this.c=c},
h2:function h2(a){this.a=a},
h3:function h3(a){this.a=a},
ig:function ig(){},
ih:function ih(a,b){this.a=a
this.b=b},
eI:function eI(a,b){this.a=a
this.b=!1
this.$ti=b},
iw:function iw(a){this.a=a},
ix:function ix(a){this.a=a},
j1:function j1(a){this.a=a},
aA:function aA(a,b){this.a=a
this.b=b},
eL:function eL(){},
dx:function dx(a,b){this.a=a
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
hK:function hK(a,b){this.a=a
this.b=b},
hO:function hO(a,b){this.a=a
this.b=b},
hN:function hN(a,b){this.a=a
this.b=b},
hM:function hM(a,b){this.a=a
this.b=b},
hL:function hL(a,b){this.a=a
this.b=b},
hR:function hR(a,b,c){this.a=a
this.b=b
this.c=c},
hS:function hS(a,b){this.a=a
this.b=b},
hT:function hT(a){this.a=a},
hQ:function hQ(a,b){this.a=a
this.b=b},
hP:function hP(a,b){this.a=a
this.b=b},
eJ:function eJ(a){this.a=a
this.b=null},
dn:function dn(){},
fN:function fN(a,b){this.a=a
this.b=b},
fO:function fO(a,b){this.a=a
this.b=b},
dU:function dU(){},
ic:function ic(a){this.a=a},
ib:function ib(a){this.a=a},
eK:function eK(){},
cA:function cA(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
cB:function cB(a,b){this.a=a
this.$ti=b},
cC:function cC(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
dy:function dy(){},
h4:function h4(a){this.a=a},
dW:function dW(){},
bH:function bH(){},
c3:function c3(a,b){this.b=a
this.a=null
this.$ti=b},
eM:function eM(){},
aZ:function aZ(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
i7:function i7(a,b){this.a=a
this.b=b},
eV:function eV(a){this.$ti=a},
fZ:function fZ(){},
h_:function h_(a,b,c){this.a=a
this.b=b
this.c=c},
iL:function iL(a,b){this.a=a
this.b=b},
nb(a,b,c){return b.i("@<0>").U(c).i("jN<1,2>").a(A.pq(a,new A.bc(b.i("@<0>").U(c).i("bc<1,2>"))))},
R(a,b){return new A.bc(a.i("@<0>").U(b).i("bc<1,2>"))},
nc(a){return new A.bq(a.i("bq<0>"))},
kV(a){return new A.bq(a.i("bq<0>"))},
k1(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
kW(a){var s,r
if(A.kp(a))return"{...}"
s=new A.cw("")
try{r={}
B.a.l($.aE,a)
s.a+="{"
r.a=!0
a.aM(0,new A.fr(r,s))
s.a+="}"}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bq:function bq(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bI:function bI(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eT:function eT(a){this.a=a
this.c=this.b=null},
br:function br(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
L:function L(){},
A:function A(){},
fp:function fp(a){this.a=a},
fq:function fq(a){this.a=a},
fr:function fr(a,b){this.a=a
this.b=b},
bj:function bj(){},
dR:function dR(){},
oY(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.as(r)
q=A.I(String(s),null,null)
throw A.h(q)}q=A.iz(p)
return q},
iz(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.eR(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.iz(a[s])
return a},
oc(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.mz()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
ob(a,b,c,d){var s=a?$.my():$.mx()
if(s==null)return null
if(0===c&&d===b.length)return A.lw(s,b)
return A.lw(s,b.subarray(c,d))},
lw(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
od(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
eR:function eR(a,b){this.a=a
this.b=b
this.c=null},
i_:function i_(a){this.a=a},
eS:function eS(a){this.a=a},
io:function io(){},
im:function im(){},
e8:function e8(){},
ea:function ea(){},
ek:function ek(){},
fk:function fk(a){this.a=a},
fY:function fY(){},
ip:function ip(a){this.b=0
this.c=a},
eZ:function eZ(a){this.a=a
this.b=16
this.c=0},
mY(a){var s=!0
if(typeof a!="number")s=typeof a=="string"
if(s)A.kO(a)},
kO(a){throw A.h(A.jD(a,"object","Expandos are not allowed on strings, numbers, bools, records or null"))},
px(a,b){var s=A.kZ(a,b)
if(s!=null)return s
throw A.h(A.I(a,null,null))},
m1(a){var s=A.jS(a)
if(s!=null)return s
throw A.h(A.I("Invalid double",a,null))},
mW(a,b){a=A.a1(a,new Error())
if(a==null)a=A.b6(a)
a.stack=b.u(0)
throw a},
aV(a,b,c,d){var s,r=c?J.n3(a,d):J.n2(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
nd(a,b,c){var s,r,q=A.f([],c.i("w<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.O)(a),++r)B.a.l(q,c.a(a[r]))
q.$flags=1
return q},
bB(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.i("w<0>"))
s=A.f([],b.i("w<0>"))
for(r=J.bT(a);r.v();)B.a.l(s,r.gC())
return s},
eA(a,b,c){var s,r
A.l1(b,"start")
s=c-b
if(s<0)throw A.h(A.at(c,b,null,"end",null))
if(s===0)return""
r=A.nw(a,b,c)
return r},
nw(a,b,c){var s=a.length
if(b>=s)return""
return A.nm(a,b,c==null||c>s?s:c)},
ev(a){return new A.ei(a,A.kT(a,!1,!0,!1,!1,""))},
l7(a,b,c){var s=J.bT(b)
if(!s.v())return a
if(c.length===0){do a+=A.B(s.gC())
while(s.v())}else{a+=A.B(s.gC())
while(s.v())a=a+c+A.B(s.gC())}return a},
nv(){return A.bx(new Error())},
fe(a){if(typeof a=="number"||A.aP(a)||a==null)return J.bU(a)
if(typeof a=="string")return JSON.stringify(a)
return A.l_(a)},
mX(a,b){A.kl(a,"error",t.K)
A.kl(b,"stackTrace",t.l)
A.mW(a,b)},
e5(a){return new A.cU(a)},
aG(a,b){return new A.aR(!1,null,b,a)},
jD(a,b,c){return new A.aR(!0,a,b,c)},
l0(a,b){return new A.dj(null,null,!0,a,b,"Value not in range")},
at(a,b,c,d,e){return new A.dj(b,c,!0,a,d,"Invalid value")},
bh(a,b,c){if(0>a||a>c)throw A.h(A.at(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.at(b,a,c,"end",null))
return b}return c},
l1(a,b){if(a<0)throw A.h(A.at(a,0,null,b,null))
return a},
kR(a,b,c,d){return new A.ee(b,!0,a,d,"Index out of range")},
c1(a){return new A.dr(a)},
lg(a){return new A.eF(a)},
aY(a){return new A.bE(a)},
aS(a){return new A.e9(a)},
I(a,b,c){return new A.ba(a,b,c)},
n1(a,b,c){var s,r
if(A.kp(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.a.l($.aE,a)
try{A.oS(a,s)}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}r=A.l7(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
jK(a,b,c){var s,r
if(A.kp(a))return b+"..."+c
s=new A.cw(b)
B.a.l($.aE,a)
try{r=s
r.a=A.l7(r.a,a,", ")}finally{if(0>=$.aE.length)return A.a($.aE,-1)
$.aE.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
oS(a,b){var s,r,q,p,o,n,m,l=a.gG(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.v())return
s=A.B(l.gC())
B.a.l(b,s)
k+=s.length+2;++j}if(!l.v()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gC();++j
if(!l.v()){if(j<=4){B.a.l(b,A.B(p))
return}r=A.B(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gC();++j
for(;l.v();p=o,o=n){n=l.gC();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.l(b,"...")
return}}q=A.B(p)
r=A.B(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.l(b,m)
B.a.l(b,q)
B.a.l(b,r)},
eq(a,b,c,d){var s
if(B.m===c){s=J.az(a)
b=J.az(b)
return A.fT(A.bk(A.bk($.fa(),s),b))}if(B.m===d){s=J.az(a)
b=J.az(b)
c=J.az(c)
return A.fT(A.bk(A.bk(A.bk($.fa(),s),b),c))}s=J.az(a)
b=J.az(b)
c=J.az(c)
d=J.az(d)
d=A.fT(A.bk(A.bk(A.bk(A.bk($.fa(),s),b),c),d))
return d},
ni(a){var s,r,q=$.fa()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.O)(a),++r)q=A.bk(q,J.az(a[r]))
return A.fT(q)},
hr:function hr(){},
Q:function Q(){},
cU:function cU(a){this.a=a},
bl:function bl(){},
aR:function aR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dj:function dj(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
ee:function ee(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dr:function dr(a){this.a=a},
eF:function eF(a){this.a=a},
bE:function bE(a){this.a=a},
e9:function e9(a){this.a=a},
er:function er(){},
dm:function dm(){},
hs:function hs(a){this.a=a},
ba:function ba(a,b,c){this.a=a
this.b=b
this.c=c},
n:function n(){},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
ak:function ak(){},
e:function e(){},
eW:function eW(){},
fM:function fM(){this.b=this.a=0},
cw:function cw(a){this.a=a},
ec:function ec(a,b,c){this.a=a
this.b=b
this.$ti=c},
fz:function fz(a){this.a=a},
om(a,b,c){t.Z.a(a)
if(A.i(c)>=1)return a.$1(b)
return a.$0()},
bQ(a,b,c,d){return d.a(a[b].apply(a,c))},
f4(a,b){var s=new A.K($.H,b.i("K<0>")),r=new A.dx(s,b.i("dx<0>"))
a.then(A.cR(new A.jj(r,b),1),A.cR(new A.jk(r),1))
return s},
jj:function jj(a,b){this.a=a
this.b=b},
jk:function jk(a){this.a=a},
jF(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bh(b,c,B.b.R(a.byteLength,s))
return J.mE(B.l.gb8(a),a.byteOffset+b*s,(c-b)*s)},
eE(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bh(b,c,B.b.R(a.byteLength,s))
return J.mF(J.mI(a),a.byteOffset+b*s,(c-b)*s)},
eb:function eb(){},
k2(a,b){var s=b>0&&b<=1024?A.aV(b,null,!1,t.gY):null
return new A.eU(a,b,s,b<=0||b>1024?A.R(t.S,t.W):null)},
cm(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
kH(a,b){return(B.b.dF(a,b)|B.b.cT(a,32-b))>>>0},
fd(a,b,c,d){var s=A.kH(A.cm((a^c)>>>0,2246822519),13),r=A.kH(A.cm((b^d)>>>0,3266489917),17)
s=A.cm(s+r>>>0,668265263)
return new A.U(s,A.cm((r^s>>>16)>>>0,374761393))},
kI(a,b,c){var s=a^c,r=b+A.cm(c,2654435761)>>>0
s=A.cm((s^s>>>15)>>>0,2246822519)
s=(s^s>>>13)>>>0
r=A.cm((r^r>>>16)>>>0,3266489917)
r=(r^r>>>15)>>>0
return new A.U(s,s===0&&r===0?1:r)},
kG(a,b,c){var s,r,q,p,o,n,m,l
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
mM(a,b,c){var s,r,q,p,o,n,m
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
cE:function cE(a,b){this.a=a
this.b=b},
i8:function i8(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=0},
di:function di(a){this.a=a},
c7:function c7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=null},
eU:function eU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.f=_.e=0},
fc:function fc(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
fo:function fo(a,b){this.a=a
this.b=b
this.c=0},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oo(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.i.A(a,0,b,$.kC())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.i.A(a,s,q,$.kC())}},
jb(a){var s=0,r=A.iD(t.H),q,p,o,n,m
var $async$jb=A.j0(function(b,c){if(b===1)return A.it(c,r)
for(;;)switch(s){case 0:n=A
m=A
s=2
return A.cc(A.f4(A.r(v.G.WebAssembly.instantiate(a)),t.m),$async$jb)
case 2:o=n.r(m.r(c.instance).exports)
for(q=0;q<16;++q){p=B.Y[q]
if(!(typeof o[p]==="function"))throw A.h(A.aY("Missing FastLottie Wasm function: "+p))}o._initialize()
if(t.a.a(A.r(o.memory).buffer).byteLength===0)throw A.h(A.aY("FastLottie Wasm memory is empty"))
$.m=o
return A.iu(null,r)}})
return A.iv($async$jb,r)},
aN(a){var s,r,q=$.m
q.toString
s=a===0?1:a
r=A.i(q.malloc(s))>>>0
if(r===0)throw A.h(A.aY("Could not allocate "+a+" Wasm bytes"))
B.l.aB(A.jR(t.a.a(A.r($.m.memory).buffer),r,a),0,a,0)
return r},
fw(a){var s=new A.b4(!0,a,null,null),r=$.m!=null
if(r)s.c=A.aN(a*4)
else s.d=new Uint32Array(a)
return s},
bS(a,b){var s
if(b<=0)return
s=a.b
if(b>s)throw A.h(A.at(b,0,s,"count",null))
s=a.c
if(s!=null){$.a0=$.a0+1
$.m.fastlottie_clear_pixels(s,b)}else A.oo(a.gt(),b)},
pJ(a,b,c,d,e,f,g){var s,r,q,p=a.c
if(p!=null&&e.b!=null&&d>0&&f>=0&&f*2<=e.a){if(f===0)return!0
$.a0=$.a0+1
s=$.m
s.toString
r=a.b
q=e.b
q.toString
A.bQ(s,"fastlottie_fill_solid_spans_v2",[p,r,b,c,d,q,f,g],t.H)
return!0}return!1},
m5(a,b,c,d,e,f,g){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||c<=0||b<0||d.b<e*f||b+(f-1)*c+e>a.b)return!1
$.a0=$.a0+1
s=$.m
s.toString
A.bQ(s,"fastlottie_blend_rect",[r,b,c,q,e,f,g],t.H)
return!0},
pC(a,b,c,d,e,f,g,h){if(h>=255)return A.m5(a,b,c,d,e,f,g)
return!1},
pD(a,b,c,d,e,f,g,h){var s,r=a.c,q=e.b
if(r==null||q==null||d<=0||f<0||f*2>e.a)return!1
if(f===0)return!0
$.a0=$.a0+1
s=$.m
s.toString
A.bQ(s,"fastlottie_blend_solid_v2",[r,a.b,b,c,d,q,f,g,h],t.H)
return!0},
pG(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var s,r=a.c,q=d.c
if(r==null||q==null||e<=0||f<=0||i<=0||j<=0||c<=0||b<0||g<0||h<0||g+i>e||h+j>f||d.b<e*f||b+(j-1)*c+i>a.b)return!1
$.a0=$.a0+1
s=$.m
s.toString
A.bQ(s,"fastlottie_inner_shadow",[r,b,c,q,e,f,g,h,i,j,k,l,m,n,o,p],t.H)
return!0},
pF(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2,a3,a4,a5){var s,r,q,p,o=a.c
if(o==null||e.b==null||g.c==null||d<=0||f<0||f*2>e.a||g.b<1024)return!1
if(f===0)return!0
$.a0=$.a0+1
s=$.m
s.toString
r=a.b
q=e.b
q.toString
p=g.c
p.toString
A.bQ(s,"fastlottie_gradient_spans_v2",[o,r,b,c,d,q,f,p,h,i,j?1:0,k,l,m,n,a0,a1,a2,a3,a4,a5],t.H)
return!0},
pE(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q=a.c,p=e.c,o=f.c,n=!0
if(q!=null)if(p!=null)if(o!=null)if(g>0)if(h>0)if(d>0)if(i>=b)if(j>=c){n=g*h
n=e.b<n||f.b<n}if(n)return!1
n=i-b
if((j-c)*d+n<0||(j+h-1-c)*d+n+g>a.b)return!1
$.a0=$.a0+1
n=$.m
n.toString
s=a.b
r=k?1:0
A.bQ(n,"fastlottie_composite_matte",[q,s,b,c,d,p,o,g,h,i,j,r,l?1:0],t.H)
return!0},
nh(){var s,r=$.m==null
if(r)return null
s=A.i($.m.fl_dense_new())
return s!==0?new A.fs(s,A.aN(16)):null},
ng(){var s,r=$.ft
if(r!=null){$.d5=$.d5+1
return r}s=A.nh()
if(s==null)return null
$.ft=s
$.d5=1
return s},
bf:function bf(a){this.a=a
this.c=this.b=null},
b4:function b4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fs:function fs(a,b){var _=this
_.a=a
_.b=b
_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
fv:function fv(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fu:function fu(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
bu(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
while(a instanceof A.M)a=a.a
if(a instanceof A.Y){s=a.c
if(!s.gar()){r=a5.dh(a7)
A.cL(s,b,c,d,e,a0,a1,a2,r)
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
A.bu(s[k],b,q,p,o,n,m,l,a3,a4,a5,a6,j)}return}if(a instanceof A.aL){i=A.ov(a.a,a.b,b,A.ka(c,d,e,a0,a3),a5,a6,a7)
if(i!=null&&i.r>0)a4.ae(i,c,d,e,a0,a1,a2)
return}if(a instanceof A.av){s=a.a
j=s.length
if(j===0)return
h=a.b
if(h===1){for(k=0;k<s.length;++k)A.bu(s[k],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(j===1){if(h===3||h===4)return
if(0>=j)return A.a(s,0)
A.bu(s[0],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(a.ga8())g=a5.h5(a,b,a6,a7)
else{g=a5.eT(a7)
A.lz(a,b,A.ka(c,d,e,a0,a3),g,a5,a6,a7)}if(g.r>0)a4.ae(g,c,d,e,a0,a1,a2)
return}if(a.ga8()){a4.ae(a5.dJ(a,b),c,d,e,a0,a1,a2)
return}if(c===1&&d===0&&e===0&&a0===1&&a1===0&&a2===0)A.iB(a,b,a3,a4)
else{f=a5.fx
f.j(0)
A.iB(a,b,A.ka(c,d,e,a0,a3),f)
a4.ae(f,c,d,e,a0,a1,a2)}},
ka(a,b,c,d,e){var s=Math.max(a*a+b*b,c*c+d*d)
return s<=1e-12?e:e/s},
lK(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b7.e,b4=b3.n(b8),b5=b4.length,b6=b5/6|0
if(b6===0)return
s=b7.f
r=b7.r
if(r.length!==0){q=b3.b.a
if(b8<=B.h.ga5(q)){p=B.a.ga5(r).a
s=p}else if(b8>=B.h.gaj(q)){p=B.a.gaj(r).a
s=p}else{b3=b3.r
if(!(b3<r.length))return A.a(r,b3)
o=r[b3]
n=o.a
m=o.b
p=n&&m
s=n}}else p=s
c0.a6(s)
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
if(Math.abs(a0)<=0.0001&&Math.abs(a1)<=0.0001&&Math.abs(a2)<=0.0001&&Math.abs(a3)<=0.0001)c0.q(a4,a5)
else{if(!(b>=0&&b<b5))return A.a(b4,b)
b3=b4[b]
r=b+1
if(!(r<b5))return A.a(b4,r)
c0.W(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}c0.a4()},
lz(a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a3.j(0)
s=a0.a
r=s.length
if(r===0)return
if(0>=r)return A.a(s,0)
r=a6+1
A.bu(s[0],a1,1,0,0,1,0,0,a2,a3,a4,a5,r)
if(s.length===1){s=a0.b
if(s===3||s===4)a3.j(0)
return}q=a4.eU(a6)
p=a4.eV(a6)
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
o=a4.k3=new A.fC(n,m,l,k,j,i,h,g,f,new Uint8Array(256),A.f([],e),A.f([],e),A.f([],t.gy),A.f([],d),A.f([],d),A.f([],d),A.R(c,b),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.R(c,b),A.f([],e),A.f([],e),A.f([],t.f7),A.f([],t.gL),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],e),A.f([],d),A.f([],d),A.f([],d),A.f([],e))}for(n=a0.b,m=n!==3,l=n===4,k=n!==2,j=n===5,a=1;a<s.length;++a){if(a3.r===0)i=!m||l
else i=!1
if(i)break
q.w=q.r=q.f=0
q.x=!1
A.bu(s[a],a1,1,0,0,1,0,0,a2,q,a4,a5,r)
p.w=p.r=p.f=0
p.x=!1
if(!A.pi(a3,q,n,p,o)){if(!k||j)a3.ae(q,1,0,0,1,0,0)
continue}a3.w=a3.r=a3.f=0
a3.x=!1
a3.ae(p,1,0,0,1,0,0)}},
iB(a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(a3 instanceof A.an){A.lK(a3,a4,a5,a6,null)
return}if(a3 instanceof A.b_){a6.a6(!0)
s=a6.ghg()
a3.fo(a4,s,s,new A.iC(a6,a5),a6.ght())
return}if(a3 instanceof A.aK){r=a3.r.n(a4)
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
a6.a6(!0)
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
a6.W(i,o,i,h,j,s,p,s,a5)}a6.a4()
return}s=a3.x.n(a4)
if(0>=s.length)return A.a(s,0)
c=B.c.F(s[0],0,Math.min(Math.abs(n),Math.abs(m)))
if(c<=0.0001){a6.a6(!0)
s=p+n
j=o-m
a6.q(s,j)
i=o+m
h=p-n
if(!a3.f){a6.q(s,i)
a6.q(h,i)
a6.q(h,j)}else{a6.q(h,j)
a6.q(h,i)
a6.q(s,i)}a6.a4()
return}b=c*0.5522847498307936
a6.a6(!0)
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
a6.W(g,h,a,h,s,i,s,d,a5)}a6.a4()}},
ov(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=c.length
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
n=a3.eY(a4)
s=a4+1
A.bu(o,a1,1,0,0,1,0,0,a2,n,a3,s,a5)
if(p>=0.999999)return n
m=Math.min(r,q)
l=a.d.n(a1)
if(0>=l.length)return A.a(l,0)
k=B.c.a1(m+l[0]/360,1)
j=k+p
if(!a.e){i=A.lR(o,a1,a2,a3,n,s,a5)
h=0}else{g=a3.fp(a4,a,a1,a2)
if(g==null){g=a3.eW(a4,b+1)
g.$flags&2&&A.c(g)
m=g.length
if(0>=m)return A.a(g,0)
g[0]=0
for(f=0,e=0;e<b;){if(!(e<c.length))return A.a(c,e)
l=c[e]
f+=A.lR(l,a1,a2,a3,e===a0?n:null,s,a5);++e
if(!(e<m))return A.a(g,e)
g[e]=f}a3.fO(a4,a,a1,a2)}c=g.length
if(!(b<c))return A.a(g,b)
i=g[b]
if(!(a0<c))return A.a(g,a0)
h=g[a0]}d=a3.eX(a4)
c=a3.RG
A.lI(n,k*i-h,Math.min(j,1)*i-h,d,c)
if(j>1)A.lI(n,-h,(j-1)*i-h,d,c)
return d},
lR(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i,h
if(a.ga8()){s=d.fq(a)
if(s!=null)return s}r=A.dz()
if(e!=null)r.scz(e)
else{r.scz(d.eS(f))
A.bu(a,b,1,0,0,1,0,0,c,r.aV(),d,f,g)}q=0
p=0
for(;;){o=r.b
if(o===r)A.D(A.a5(""))
if(!(p<o.r))break
A:{n=o.c
if(!(p<n.length))return A.a(n,p)
m=n[p]
o=o.d
if(!(p<o.length))return A.a(o,p)
l=o[p]
if(l-m<2)break A
for(k=m+1;k<l;++k){o=r.b
if(o===r)A.D(A.a5(""))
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
if(o===r)A.D(A.a5(""))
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
q+=Math.sqrt(n*n+o*o)}}++p}if(a.ga8()){o=d.bF
o.D(0,a)
if(o.a>=256)o.D(0,new A.a2(o,o.$ti.i("a2<1>")).ga5(0))
n=d.ay
n.toString
o.m(0,a,new A.ah(n,q,t.b_))}return q},
lI(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
k=a7.aJ(l+1)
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
if(a1>a0+1e-7)if(m&&a0<=1e-7&&a1>=a-1e-7){a6.a6(!0)
for(a2=p;a2<o;++a2){q=a3.a
if(!(a2>=0&&a2<q.length))return A.a(q,a2)
q=q[a2]
f=a3.b
if(!(a2<f.length))return A.a(f,a2)
a6.q(q,f[a2])}a6.a4()}else A.lH(a3,p,n,m,k,l,a0,a1,a6)
s+=a
if(s>=a5)break}},
lH(a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5-1
for(s=a4.length,r=0;r<a;){q=B.b.J(r+a,1)
p=q+1
if(!(p<s))return A.a(a4,p)
if(a4[p]<=a6)r=p
else a=q}a8.a6(!1)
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
a8.q(j+(p-j)*k,h+(m[n]-h)*k)
for(g=r;g<a5;g=f){f=g+1
if(!(f<s))return A.a(a4,f)
e=a4[f]
d=a1+g
c=a1+B.b.a1(f,a2)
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
a8.q(p,m[c])}a8.a4()},
of(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=b2.a,a9=a8.length,b0=b2.c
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
f=b5.aJ(g+1)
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
if((a5&1)===0&&a7>a6+1e-7)A.lH(b1,j,i,h,f,g,a6,a7,b4)
a5=(a5+1)%a9
if(!(a5<a8))return A.a(b0,a5)
a4=b0[a5]}}},
b8(a,b,c,d,e,f,g,h,i,j){var s,r,q=f+h,p=g+i,o=q*q+p*p
if(o>1e-12&&j<5){s=1/Math.sqrt(o)
q*=s
p*=s
if(j<2||b*(1-(f*q+g*p))>c){r=j+1
A.b8(a,b,c,d,e,f,g,q,p,r)
a.q(d+b*q,e+b*p)
A.b8(a,b,c,d,e,q,p,h,i,r)
return}}if(j===0)a.q(d+b*h,e+b*i)},
kf(a,b,c,d,e,f,g,h,i){A.b8(a,b,c,d,e,f,g,h,i,0)
a.q(d+b*h,e+b*i)},
iV(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a8?-1:1,d=b.length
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
if(l<-0.999){A.kf(a,a0,a2,a6,a7,n,s,s,q)
A.kf(a,a0,a2,a6,a7,s,q,m,p)}else A.kf(a,a0,a2,a6,a7,n,s,m,p)}else{a.q(j,i)
a.q(h,g)}},
lG(e6,e7,e8,e9,f0,f1,f2,f3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5
if(e7<=0)return
if(f3.a&&f3.hx(e6,e7,e8,e9,f0,f1,f2))return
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
c=m.aJ(e)
b=l.aJ(e)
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
if(q){f2.a6(!0)
h=b3+e7
f2.q(h,b4)
A.b8(f2,e7,r,b3,b4,1,0,0,1,0)
a=b3+k
f2.q(a,b4+e7)
A.b8(f2,e7,r,b3,b4,0,1,-1,0,0)
a0=b4+k
f2.q(b3+j,a0)
A.b8(f2,e7,r,b3,b4,-1,0,0,-1,0)
f2.q(a,b4+j)
A.b8(f2,e7,r,b3,b4,0,-1,1,0,0)
f2.q(h,a0)
f2.a4()}else if(p){f2.a6(!0)
h=b3-e7
a=b4-e7
f2.q(h,a)
a0=b3+e7
f2.q(a0,a)
a=b4+e7
f2.q(a0,a)
f2.q(h,a)
f2.a4()}continue}b5=d?a7:a7-1
b6=o.aJ(b5)
b7=n.aJ(b5)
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
b7[b8]=0}}if(d){f2.a6(!0)
for(c4=b5-1,c5=0;c5<a7;++c5){c6=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iV(f2,b6,b7,e7,s,r,e9,c6,c5,h,b[c5],!1)}f2.a4()
f2.a6(!0)
for(c5=a7-1;c5>=0;--c5){c7=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iV(f2,b6,b7,e7,s,r,e9,c5,c7,h,b[c5],!0)}f2.a4()}else{f2.a6(!0)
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
A.iV(f2,b6,b7,e7,s,r,e9,c5-1,c5,a0,b[c5],!1)}d0=b5-1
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
A.b8(f2,e7,r,d1,d2,h,d3,d3,d4,0)
h=e7*d4
f2.q(d1+a0,d2+h)
a0=-d3
A.b8(f2,e7,r,d1,d2,d3,d4,d4,a0,0)
f2.q(d1+h,d2+e7*a0)}else{f2.q(d5,d6)
f2.q(d7,d8)}for(c5=a7-2;c5>=1;c5=d9){d9=c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iV(f2,b6,b7,e7,s,r,e9,c5,d9,h,b[c5],!0)}e0=c[0]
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
A.b8(f2,e7,r,e0,e1,e3,a1,a1,h,0)
f2.q(e0+e7*a1,e1+a)
A.b8(f2,e7,r,e0,e1,a1,h,h,e2,0)
f2.q(e0+a,e1+a0)}else f2.q(e4,e5)
f2.a4()}}},
pi(a,b,c,d,e){var s,r,q,p,o
d.j(0)
if(c===1){d.ae(a,1,0,0,1,0,0)
d.ae(b,1,0,0,1,0,0)
return!0}s=A.lT(a)
r=s==null
if(!r&&!isFinite(s.a[0]))return!1
q=A.lT(b)
p=q==null
if(!p&&!isFinite(q.a[0]))return!1
if(r){if(c===3||c===4||p)return!0
return A.ke(a,b,c,d,e)}if(p){if(c===4)return!0
return A.ke(a,b,c,d,e)}r=s.a
p=r[2]
o=q.a
if((p<o[0]-0.000006||o[2]<r[0]-0.000006||r[3]<o[1]-0.000006||o[3]<r[1]-0.000006)&&c===4)return!0
return A.ke(a,b,c,d,e)},
lT(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
for(s=a1.r,r=a1.a,q=r.length,p=a1.b,o=p.length,n=a1.c,m=n.length,l=a1.d,k=l.length,j=1/0,i=1/0,h=-1/0,g=-1/0,f=0,e=0;e<s;++e){if(!(e<m))return A.a(n,e)
d=n[e]
if(!(e<k))return A.a(l,e)
c=l[e]
if(c-d<3)continue;++f
for(b=d;b<c;++b){if(!(b>=0&&b<q))return A.a(r,b)
a=r[b]
if(!(b<o))return A.a(p,b)
a0=p[b]
if(!isFinite(a)||!isFinite(a0)||Math.abs(a)>1e7||Math.abs(a0)>1e7)return B.av
if(a<j)j=a
if(a0<i)i=a0
if(a>h)h=a
if(a0>g)g=a0}}if(f===0||!isFinite(j))return null
return new A.bs([j,i,h,g])},
ke(p2,p3,p4,p5,p6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1={}
p1.a=p1.b=0
s=p6.z
B.a.j(s)
r=new A.iN(p1,p6)
if(!r.$2(p2,1)||!r.$2(p3,0))return!1
if(p1.b===0)return!0
B.a.aE(s,new A.iO(p6))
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
e8=new A.iU(e7,e4,e5,e6)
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
if(g4.length!==0){B.a.eF(g4)
for(l=f6-f4,a1=f7-f5,g6=0,g7=0;g7<g4.length;++g7){d5=g4[g7]
if(d5-g6<=1e-9||1-d5<=1e-9)continue
g8=s?d5:1-d5
g9=e8.$3(f4+l*d5,f5+a1*d5,f9+g8)
if(g9!==g5){a3=g3?f8:0
if(!A.ly(g5,g9,a3,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1
g6=d5
g5=g9}}}h0=e8.$3(f6,f7,g2)
if(h0!==g5){s=g3?f8:0
if(!A.ly(g5,h0,s,g3?0:f8,e4,e5,e9,f0,f1,f2,f3))return!1}}h1=e9.length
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
B.a.aE(h2,new A.iP(e4,e9))
B.a.aE(h4,new A.iQ(e4,e9,f0))
B.a.aE(h3,new A.iR(e5,e9,f0))
B.a.aE(h5,new A.iS(e5,e9,f0))
h9=p6.k1
B.a.j(h9)
i0=p6.k2
B.a.j(i0)
i1=p6.k3
B.a.j(i1)
i2=p6.k4
for(s=t.X;i2.length<e4.length;)B.a.l(i2,A.f([],s))
for(m=0;m<e4.length;++m){if(!(m<i2.length))return A.a(i2,m)
B.a.j(i2[m])}i3=new A.iM(h9,i0,i1,i2)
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
j8=A.iA(j2!==0,j3!==0,p4)
j9=A.iA(j2+s!==0,j3+p!==0,p4)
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
l4=A.iA(k5!==0,k6!==0,p4)
if(l4===A.iA(k5-s*l3!==0,k6-p*l3!==0,p4))continue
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
B.a.l(m3,o3)}B.a.aE(m4,new A.iT(m1,m3,m2))
for(o9=0;o9<m4.length;++o9){p0=m4[o9]
if(!(p0<l8.length))return A.a(l8,p0)
s=l8[p0]
if(!(p0<l9.length))return A.a(l9,p0)
p=l9[p0]
if(!(p0<m0.length))return A.a(m0,p0)
A.ot(l7,s,p,m0[p0],e4,e5,p5)}return!0},
iA(a,b,c){var s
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
lS(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
k7(a,b){var s=4294967296,r=B.b.Z(a,s),q=B.b.Z(b,s)
return(A.lS((a>>>0^r>>>0)>>>0,73856093)^A.lS((b>>>0^q>>>0)>>>0,19349663))&2147483647},
ly(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.length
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
k=b}j=A.k7(k,l)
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
if(r==null){r=A.f([],t.X)
a7.m(0,j,r)}B.a.l(r,d)
return!0},
ot(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4-a3
a8.a6(!0)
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
if((e*c+d*b)/o>0.999999&&Math.abs(e*b-d*c)/o<=0.000001)continue}}a8.q(k,i);++q
r=i
s=k}a8.a4()},
lV(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Raster output is too small"
if(d<0||e<0||d>65535||e>65535)throw A.h(A.aG("Raster dimensions "+d+"x"+e+" must be in 0..65535",h))
s=d
r=d*e
n=s
if(typeof n!=="number")return n.Y()
if(!(n<d))if(e>0){n=s
m=B.b.R(c.gt().length,e)
if(typeof n!=="number")return n.aD()
m=n>m
n=m}else n=!1
else n=!0
if(n)throw A.h(A.aG(g,h))
n=s
if(typeof n!=="number")return n.M()
l=n*e
if(l>c.gt().length)throw A.h(A.aG(g,h))
n=f.b
if(n)A.bS(c,l)
else A.bF(c.gt(),l)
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
try{A.iK(a,b,255,c,0,0,s,0,0,d,e,q,0,0,p,0,0,h,f,0,!0,n)
j=Math.max(A.i(r),f.b9)
f.b9=0
i=j<=65536&&!f.Q
f.Q=!1
if(i){if(++f.bD>=16){f.bD=0
f.i8()}}else f.bD=0}finally{f.sfV(o)
if(o==null)f.d9()}},
iK(e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6=null
if(f4>=f6||f5>=f7||e9<=0)return
s=g8?f0:e6
r=e7.w
q=g5.aK
p=e7.z
if(p)g5.aK=g5.fM(J.ad(r))
else g5.aK=null
try{o=J.ad(r)-1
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
if(typeof d5!=="number")return d5.aQ()
if(!(d5>=0))break
A:{n=J.x(r,o)
if(!n.ch){d5=n
if(!d5.e)d5=(d5.b!=null||d5.f!=null)&&e8>=d5.c&&e8<d5.d
else d5=!1
d5=!d5}else d5=!0
if(d5)break A
d5=n
d6=d5.a.e.n(e8)
if(0>=d6.length)return A.a(d6,0)
m=B.c.O(B.b.F(B.c.K(e9*A.b7(d6[0])/100),0,255)*d5.b1(e8)/255)
if(J.k(m,0))break A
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
d5=B.c.O(B.b.F(B.c.K(d6*A.b7(d8[0])/100),0,255)*d5.b1(e8)/255)>0
d7=d5}}h=d7
if(l!=null&&!h&&!j)break A
if(!h){if(J.k(k,0))A.ce(n,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,0,!0,!1,!1,!1,!0)
else{g=n.al(e8)
if(g!=null){d5=g
d6=d2?d5.a:d5.c
d5=d1?d5.b:d5.d
f=A.aa(f8*d6+g0*d5+g2,f4,f6,-1)
d5=g
d6=d0?d5.a:d5.c
d5=c9?d5.b:d5.d
e=A.aa(f9*d6+g1*d5+g3,f5,f7,-1)
d5=g
d6=d2?d5.c:d5.a
d5=d1?d5.d:d5.b
d=A.a9(f8*d6+g0*d5+g2,f4,f6,1)
d5=g
d6=d0?d5.c:d5.a
d5=c9?d5.d:d5.b
c=A.a9(f9*d6+g1*d5+g3,f5,f7,1)
d5=d
d6=f
if(typeof d5!=="number")return d5.aa()
if(typeof d6!=="number")return A.l(d6)
b=d5-d6
d6=c
d5=e
if(typeof d6!=="number")return d6.aa()
if(typeof d5!=="number")return A.l(d5)
a=d6-d5
d5=b
if(typeof d5!=="number")return d5.aD()
if(d5>0){d5=a
if(typeof d5!=="number")return d5.aD()
d5=d5>0}else d5=!1
if(d5){if(n.f==null){d5=n.b
d9=d5==null?e6:d5.gcU()}else d9=e6
a0=d9
d5=!1
if(a0!=null)if(a0.y!=null){if(s!=null){d6=$.m
if(d6!=null){d5=a0.y
d6=!1
if(d5.w){d5=d5.f
if(d5!=null)if(d5.a!=null){d5=d5.n(0)
if(0>=d5.length)return A.a(d5,0)
d5=d5[0]!==0}else d5=!0
else d5=d6}else d5=d6
d5=!d5}}}else d5=!0
if(d5){A.ce(n,e8,e9,f0,f1,f2,f3,f,e,d,c,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,k,!0,!1,!1,!1,!0)
break A}d5=b
d6=a
if(typeof d5!=="number")return d5.M()
if(typeof d6!=="number")return A.l(d6)
a1=g5.aw(d4,d5*d6)
if(g8){d5=b
d6=a
if(typeof d5!=="number")return d5.M()
if(typeof d6!=="number")return A.l(d6)
A.bS(a1,d5*d6)}else{d5=a1
d6=d5.c
if(d6!=null){d8=d3.a(A.r($.m.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}d6=b
d8=a
if(typeof d6!=="number")return d6.M()
if(typeof d8!=="number")return A.l(d8)
A.bF(d5,d6*d8)}A.ce(n,e8,e9,a1,f,e,b,f,e,d,c,f8,f9,g0,g1,g2,g3,g4,g5,c6,g7,g8,0,!0,!0,!1,!1,!0)
if(s!=null){d5=e
if(typeof d5!=="number")return d5.aa()
d6=f
if(typeof d6!=="number")return A.l(d6)
e1=A.m5(s,(d5-f2)*f3+d6-f1,f3,a1,b,a,k)}else e1=!1
a2=e1
if(!a2){d5=f0.c
if(d5!=null){d6=d3.a(A.r($.m.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=f
if(typeof d6!=="number")return d6.aa()
d8=e
if(typeof d8!=="number")return d8.aa()
e2=a1
e3=e2.c
if(e3!=null){e4=d3.a(A.r($.m.memory).buffer)
e0=e2.b
e2=new Uint32Array(e4,e3,e0)}else{e2=e2.d
e2.toString}A.lb(d5,d6-f1,d8-f2,f3,e2,0,0,b,b,a,k,255)}}}}break A}a3=n.y===3||n.y===4
a4=n.al(e8)
if(a4==null)break A
d5=a4
d6=d2?d5.a:d5.c
d5=d1?d5.b:d5.d
a5=A.aa(f8*d6+g0*d5+g2,f4,f6,-1)
d5=a4
d6=d0?d5.a:d5.c
d5=c9?d5.b:d5.d
a6=A.aa(f9*d6+g1*d5+g3,f5,f7,-1)
d5=a4
d6=d2?d5.c:d5.a
d5=d1?d5.d:d5.b
a7=A.a9(f8*d6+g0*d5+g2,f4,f6,1)
d5=a4
d6=d0?d5.c:d5.a
d5=c9?d5.d:d5.b
a8=A.a9(f9*d6+g1*d5+g3,f5,f7,1)
d5=a5
d6=a7
if(typeof d5!=="number")return d5.aQ()
if(typeof d6!=="number")return A.l(d6)
if(!(d5>=d6)){d5=a6
d6=a8
if(typeof d5!=="number")return d5.aQ()
if(typeof d6!=="number")return A.l(d6)
d6=d5>=d6
d5=d6}else d5=!0
if(d5)break A
a9=l.al(e8)
b0=f4
b1=f5
b2=f4
b3=f5
if(a9!=null){d5=a9
d6=d2?d5.a:d5.c
d5=d1?d5.b:d5.d
b0=A.aa(f8*d6+g0*d5+g2,a5,a7,-1)
d5=a9
d6=d0?d5.a:d5.c
d5=c9?d5.b:d5.d
b1=A.aa(f9*d6+g1*d5+g3,a6,a8,-1)
d5=a9
d6=d2?d5.c:d5.a
d5=d1?d5.d:d5.b
b2=A.a9(f8*d6+g0*d5+g2,a5,a7,1)
d5=a9
d6=d0?d5.c:d5.a
d5=c9?d5.d:d5.b
b3=A.a9(f9*d6+g1*d5+g3,a6,a8,1)}d5=b0
d6=b2
if(typeof d5!=="number")return d5.Y()
if(typeof d6!=="number")return A.l(d6)
if(d5<d6){d5=b1
d6=b3
if(typeof d5!=="number")return d5.Y()
if(typeof d6!=="number")return A.l(d6)
e5=d5<d6}else e5=!1
b4=e5
if(!j&&!b4)break A
if(j&&!b4&&J.k(k,0)&&c4){A.ce(n,e8,e9,f0,f1,f2,f3,a5,a6,a7,a8,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,0,!0,!1,!1,!1,!0)
break A}b5=j?a5:b0
b6=j?a6:b1
b7=j?a7:b2
b8=j?a8:b3
d5=b7
d6=b5
if(typeof d5!=="number")return d5.aa()
if(typeof d6!=="number")return A.l(d6)
b9=d5-d6
d6=b8
d5=b6
if(typeof d6!=="number")return d6.aa()
if(typeof d5!=="number")return A.l(d5)
c0=d6-d5
d5=b9
d6=c0
if(typeof d5!=="number")return d5.M()
if(typeof d6!=="number")return A.l(d6)
c1=d5*d6
c2=g5.aw(c7,c1)
if(g8)A.bS(c2,c1)
else{d5=c2
d6=d5.c
if(d6!=null){d8=d3.a(A.r($.m.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}A.bF(d5,c1)}A.ce(n,e8,e9,c2,b5,b6,b9,b5,b6,b7,b8,f8,f9,g0,g1,g2,g3,e6,g5,c6,g7,g8,0,!0,!0,!1,!1,!0)
c3=g5.aw(c8,c1)
if(g8)A.bS(c3,c1)
else{d5=c3
d6=d5.c
if(d6!=null){d8=d3.a(A.r($.m.memory).buffer)
e0=d5.b
d5=new Uint32Array(d8,d6,e0)}else{d5=d5.d
d5.toString}A.bF(d5,c1)}if(b4)A.ce(l,e8,i,c3,b5,b6,b9,b0,b1,b2,b3,f8,f9,g0,g1,g2,g3,e6,g5,c6,g7,g8,0,!0,!0,!a3,!1,!0)
if(c5){d5=f0.c
if(d5!=null){d6=d3.a(A.r($.m.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=c2
d8=d6.c
if(d8!=null){e2=d3.a(A.r($.m.memory).buffer)
e0=d6.b
d6=new Uint32Array(e2,d8,e0)}else{d6=d6.d
d6.toString}d8=c3
e2=d8.c
if(e2!=null){e3=d3.a(A.r($.m.memory).buffer)
e0=d8.b
d8=new Uint32Array(e3,e2,e0)}else{d8=d8.d
d8.toString}A.or(d5,f1,f2,f3,d6,d8,b9,c0,b5,b6,j,a3,k,g4)
break A}if(J.k(k,0)&&g8&&A.pE(f0,f1,f2,f3,c2,c3,b9,c0,b5,b6,j,a3)){++g5.x
break A}d5=f0.c
if(d5!=null){d6=d3.a(A.r($.m.memory).buffer)
e0=f0.b
d5=new Uint32Array(d6,d5,e0)}else{d5=f0.d
d5.toString}d6=c2
d8=d6.c
if(d8!=null){e2=d3.a(A.r($.m.memory).buffer)
e0=d6.b
d6=new Uint32Array(e2,d8,e0)}else{d6=d6.d
d6.toString}d8=c3
e2=d8.c
if(e2!=null){e3=d3.a(A.r($.m.memory).buffer)
e0=d8.b
d8=new Uint32Array(e3,e2,e0)}else{d8=d8.d
d8.toString}A.oq(d5,f1,f2,f3,d6,d8,b9,c0,b5,b6,j,a3,k)}d5=o
if(typeof d5!=="number")return d5.aa()
o=d5-1}}finally{if(p)--g5.ed
g5.sd_(q)}},
or(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=c0+b8,a9=c1+b9,b0=c5.a.gt(),b1=c5.b*2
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
a6=a3===255?a0:A.J(a0,a3)
if(j)a6=A.al(a6,e)
if(a6===0)continue
a7=c+b
if(r){if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.u(a6,b2[a7])}else{if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.b5(a6,b2[a7],c4)}b2.$flags&2&&A.c(b2)
if(!(a7>=0&&a7<s))return A.a(b2,a7)
b2[a7]=a}}},
oq(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=c7-c0,b8=!d0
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
if(k!==0&&a1!==0){a2=a1===255?k:A.J(k,a1)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.u(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}a3=c>>>24
if(i!==0&&a3!==0){a2=a3===255?i:A.J(i,a3)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a4=b>>>24
if(g!==0&&a4!==0){a2=a4===255?g:A.J(g,a4)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a5=a>>>24
if(e!==0&&a5!==0){a2=a5===255?e:A.J(e,a5)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
a7=c4[j]>>>24
if(a7!==0){a2=a7===255?a6:A.J(a6,a7)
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
if(k!==0&&a9!==0){a2=a9===255?k:A.J(k,a9)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.u(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}b0=255-(c>>>24)
if(i!==0&&b0!==0){a2=b0===255?i:A.J(i,b0)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b1=255-(b>>>24)
if(g!==0&&b1!==0){a2=b1===255?g:A.J(g,b1)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b2=255-(a>>>24)
if(e!==0&&b2!==0){a2=b2===255?e:A.J(e,b2)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.u(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
b3=255-(c4[j]>>>24)
if(b3!==0){a2=b3===255?a6:A.J(a6,b3)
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
a2=b3===255?a6:A.J(a6,b3)
a8=n+m
if(r){if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.u(a2,b9[a8])}else{if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.b5(a2,b9[a8],d1)}b9.$flags&2&&A.c(b9)
if(!(a8>=0&&a8<s))return A.a(b9,a8)
b9[a8]=f}}},
iZ(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
iX(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
j_(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
iY(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
kj(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
kk(a,b,c,d){var s=b>=0?a[0]:a[2],r=c>=0?a[1]:a[3]
return b*s+c*r+d},
kh(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
ki(a,b,c,d){var s=b>=0?a[2]:a[0],r=c>=0?a[3]:a[1]
return b*s+c*r+d},
aa(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.aL(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
a9(a,b,c,d){var s,r
if(isNaN(a)||a<=b-d)return b
if(a>=c-d)return c
s=B.c.bA(a)+d
if(s<b)r=b
else r=s>c?c:s
return r},
cL(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k
if(a.gar()){i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g
i[5]=h
return}if(a.gbP()){a.c1(b)
s=a.z
r=a.Q
i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g+c*s+e*r
i[5]=h+d*s+f*r
return}q=a.cF(b)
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
lE(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h=a.cx,g=h*6,f=a3.b
if(!(h<f.length))return A.a(f,h)
if(f[h]===a3.c)return g
s=a3.a
r=a.db
if(r==null){q=a2
p=a1
o=a0
n=e
m=d
l=c}else{k=A.lE(r,b,c,d,e,a0,a1,a2,a3,a4)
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
q=s[j]}A.cL(a.a,b,l,m,n,o,p,q,a4)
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
ce(m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9=null
if(!m0.ew(m1))return
g=o1?m3:l9
f=o6?255:m0.hL(m1,m2)
e=o3?m0.b1(m1):255
if(f===0||e===0)return
if(!o6)d=o5&&f===255&&e===255
else d=!0
c=d?l9:m0.as
if(c!=null){b=m0.al(m1)
if(b==null)return
d=m7-65537
a=m9+65537
a0=A.aa(A.iZ(b,n1,n3,n5),d,a,-1)
a1=m8-65537
a2=n0+65537
a3=A.aa(A.j_(b,n2,n4,n6),a1,a2,-1)
a4=A.a9(A.iX(b,n1,n3,n5),d,a,1)
a5=A.a9(A.iY(b,n2,n4,n6),a1,a2,1)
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
b4=B.c.O(b2*256)
b5=B.c.O(b3*256)
d=-b4
b6=B.b.aP(B.b.J(d,8),32)
a=-b5
b7=B.b.aP(B.b.J(a,8),32)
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
if(typeof d!=="number")return A.l(d)
q=c4+d
d=r
if(typeof d!=="number")return A.l(d)
p=c5+d
d=s
if(typeof d!=="number")return A.l(d)
o=c6+d
d=r
if(typeof d!=="number")return A.l(d)
n=c7+d
m=o4&&n7==null&&J.k(s,0)&&J.k(r,0)&&c4===a6&&c5===a7&&c6===a8&&c7===a9
d=o
a=q
if(typeof d!=="number")return d.aa()
if(typeof a!=="number")return A.l(a)
c8=d-a
a=n
d=p
if(typeof a!=="number")return a.aa()
if(typeof d!=="number")return A.l(d)
c9=a-d
l=m?m3:n8.aw(n9*3+2,c8*c9)
k=m?m4:q
j=m?m5:p
d0=m?m4:c4
d1=m?m5:c5
i=m?m6:c8
if(!m){d=c8*c9
if(n8.b)A.bS(l,d)
else A.bF(l.gt(),d)}h=n8.aK
n8.aK=null
try{d=s
if(typeof d!=="number")return A.l(d)
a=r
if(typeof a!=="number")return A.l(a)
a1=m?n9:n9+1
a2=m?o1:n8.b
A.ce(m0,m1,255,l,k,j,i,q,p,o,n,n1,n2,n3,n4,n5+d,n6+a,l9,n8,a1,o0,a2,0,!1,!1,!1,!0,!0)}finally{n8.sd_(h)}d2=A.aI(f*e)
if(!o5)d3=b4===0&&b5===0
else d3=!0
d=!1
if(!d3)if(n7==null)if(o2===0)if(g!=null)if(J.k(i,c8))if(d0===c4)if(d1===c5)d=(!m||d2===255)&&A.pG(g,(a7-m5)*m6+a6-m4,m6,l,c8,c9,a6-c4,a7-c5,a8-a6,a9-a7,b6,b7,b8,b9,(255-c.aZ(16)<<16|255-c.aZ(8)<<8|255-c.aZ(0))>>>0,d2)
if(d)return
A.op(c,d2,o2,l.gt(),d0,d1,i,new A.bs([c4,c5,c6,c7]),m3.gt(),m4,m5,m6,new A.bs([a6,a7,a8,a9]),b6,b7,b8,b9,m,d3,n7)
return}d4=o7?m0.at:l9
if(d4==null)d5=l9
else{d6=d4.a.n(m1)
d=d4.b.n(m1)
if(0>=d.length)return A.a(d,0)
d=A.b2(d[0])
a=d6.length
if(0>=a)return A.a(d6,0)
a1=A.b2(d6[0])
if(1>=a)return A.a(d6,1)
a2=A.b2(d6[1])
if(2>=a)return A.a(d6,2)
d5=(d<<24|a1<<16|a2<<8|A.b2(d6[2]))>>>0}d7=o5&&d5!=null&&d5>>>24===255?l9:d5
if(e!==255||d7!=null){d=d7==null
d2=d?e:A.aI((d7>>>24)*e)
if(d2===0)return
b=m0.al(m1)
if(b==null)return
a6=A.aa(A.iZ(b,n1,n3,n5),m7,m9,-1)
a7=A.aa(A.j_(b,n2,n4,n6),m8,n0,-1)
a8=A.a9(A.iX(b,n1,n3,n5),m7,m9,1)
a9=A.a9(A.iY(b,n2,n4,n6),m8,n0,1)
c8=a8-a6
c9=a9-a7
if(c8<=0||c9<=0)return
a=c8*c9
l=n8.aw(n9*3+2,a)
if(o1)A.bS(l,a)
else A.bF(l.gt(),a)
A.ce(m0,m1,m2,l,a6,a7,c8,a6,a7,a8,a9,n1,n2,n3,n4,n5,n6,n7,n8,n9+1,o0,o1,0,!1,!1,o5,!1,!1)
d8=l.gt()
d9=m3.gt()
e0=(a7-m5)*m6+a6-m4
for(a=d9.length,a1=o2===0,a2=d8.length,e1=d9.$flags|0,e2=0;e2<c9;++e2,e0+=m6)for(e3=e2*c8,e4=0;e4<c8;++e4){e5=e3+e4
if(!(e5>=0&&e5<a2))return A.a(d8,e5)
e6=d8[e5]
if(e6===0)continue
if(d)e7=A.J(e6,d2)
else{e8=(e6>>>24)*d2+128
e7=A.J((d7&16777215|4278190080)>>>0,B.b.J(e8+B.b.J(e8,8),8))}e9=e0+e4
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.u(e7,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
e5=A.b5(e7,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<a))return A.a(d9,e9)
d9[e9]=e5}return}if(m0.geh()){f0=m0.db
f1=n8.dH(n9)
if(f0==null)A.cL(m0.a,m1,n1,n2,n3,n4,n5,n6,f1)
else{f2=n8.aK
if(f2!=null){f3=A.lE(f0,m1,n1,n2,n3,n4,n5,n6,f2,f1)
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
A.cL(m0.a,m1,a,a1,a2,e1,e3,f4[e5],f1)}else{for(e6=f0,f5=1;e6!=null;e6=e6.db)++f5
f6=n8.p1
while(f6.length<f5)B.a.l(f6,l9)
f7=f5-1
for(e6=m0;e6!=null;e6=e6.db,f7=f8){f8=f7-1
B.a.m(f6,f7,e6)}for(f9=n6,g0=n5,g1=n4,g2=n3,g3=n2,g4=n1,e9=0;e9<f5;++e9){if(!(e9<f6.length))return A.a(f6,e9)
A.cL(f6[e9].a,m1,g4,g3,g2,g1,g0,f9,f1)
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
g4=n1}g5=o0&&m0.gek()
g6=m0.z
d=g6!=null
if(d&&m0.gef()){g7=g5&&m0.ghE()
g8=g7?n8.dC(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0):l9
if(g8==null){g9=n8.eR(n9)
g9.j(0)
A.p_(g6,m1,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9,n8,n9)
if(g7)n8.cc(m0,g4,g3,g2,g1,g0,f9,m7,m8,m9,n0,g9)}else g9=g8
if(g9.b===0)return
if(n7!=null){h0=n8.eO(n9)
A.fK(g9,n7,h0)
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
h8=a1}h9=!h8&&h1!=null&&d&&m0.gef()&&m0.fu(m1)
if(h9){c8=h4-h2
d=c8*(h5-h3)
i0=n8.aw(n9*3+2,d)
if(o1)A.bS(i0,d)
else A.bF(i0.gt(),d)
i1=l9
i2=c8
j=h3
k=h2
i3=0}else{i1=h1
i3=o2
i2=m6
j=m5
k=m4
i0=m3}if(!a)A.lU(h6,m1,f,i0,k,j,i2,h2,h3,h4,h5,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1,i3)
if(h7!=null){i4=m0.e3(m1)
d=h7.b
d===$&&A.ac()
a=h7.c
a===$&&A.ac()
i5=h7.gei()
if(Math.abs(g3)<1e-9&&Math.abs(g2)<1e-9){i6=i5?h7.al(i4):h7.ge0()
if(i6!=null){i7=i5?1:0
d=-i7
i8=A.aa(A.iZ(i6,g4,g2,g0),h2,h4,d)
i9=A.a9(A.iX(i6,g4,g2,g0),h2,h4,i7)
j0=A.aa(A.j_(i6,g3,g1,f9),h3,h5,d)
j1=A.a9(A.iY(i6,g3,g1,f9),h3,h5,i7)
if(i8<i9&&j0<j1)if(!i5)A.iK(h7,i4,f,i0,k,j,i2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,i1,n8,n9+1,g5,o1)
else{j2=i9-i8
j3=j1-j0
j4=h9?n9+1:n9
d=j2*j3
j5=n8.aw(j4*3+2,d)
if(o1)A.bS(j5,d)
else A.bF(j5.gt(),d)
A.iK(h7,i4,255,j5,i8,j0,j2,i8,j0,i9,j1,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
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
k8=e5?e6:A.al(e6,k3)
if(a1)k8=A.J(k8,f)
if(k8===0)continue
e9=k5+k6
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.u(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
k7=A.b5(k8,d9[e9],i3)}e3&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=k7}}}else if(!o1||!A.pC(i0,(j0-j)*i2+(i8-k),i2,j5,j2,j3,i3,f))A.lb(i0.gt(),i8-k,j0-j,i2,j5.gt(),0,0,j2,j2,j3,i3,f)}}}else{i6=h7.al(i4)
if(i6!=null){k9=A.aa(A.iZ(i6,g4,g2,g0),h2,h4,-1)
l0=A.aa(A.j_(i6,g3,g1,f9),h3,h5,-1)
l1=A.a9(A.iX(i6,g4,g2,g0),h2,h4,1)
l2=A.a9(A.iY(i6,g3,g1,f9),h3,h5,1)
if(k9<l1&&l0<l2){j2=l1-k9
j4=h9?n9+1:n9
a1=j2*(l2-l0)
j5=n8.aw(j4*3+2,a1)
if(o1)A.bS(j5,a1)
else A.bF(j5.gt(),a1)
l3=i5?255:f
l4=i5?f:255
A.iK(h7,i4,l3,j5,k9,l0,j2,k9,l0,l1,l2,g4,g3,g2,g1,g0,f9,l9,n8,j4+1,g5,o1)
a1=n8.db
a1.j(0)
a1.a6(!0)
a1.q(g0,f9)
a2=g4*d
d=g3*d
a1.q(a2+g0,d+f9)
e1=g2*a
a=g1*a
a1.q(a2+e1+g0,d+a+f9)
a1.q(e1+g0,a+f9)
a1.a4()
n8.aU(a1,!1,n8.gbX(),k9,l0,l1,l2)
l5=n8.gbX()
if(i1!=null){A.fK(n8.gbX(),i1,n8.gbs())
l5=n8.gbs()}j7=l5.b*2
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
if(e6!==0){k8=e5?e6:A.al(e6,k3)
if(a2)k8=A.J(k8,l4)
if(k8===0)continue
e9=k5+l7
if(a1){if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.u(k8,d9[e9])}else{if(!(e9>=0&&e9<a))return A.a(d9,e9)
k7=A.b5(k8,d9[e9],i3)}e3&2&&A.c(d9)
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
k8=e3?e6:A.al(e6,k3)
e9=k5+l7
if(a){if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.u(k8,d9[e9])}else{if(!(e9>=0&&e9<d))return A.a(d9,e9)
e5=A.b5(k8,d9[e9],o2)}e1&2&&A.c(d9)
if(!(e9>=0&&e9<d))return A.a(d9,e9)
d9[e9]=e5}}}},
op(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6={}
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
l=new A.iy(b6,d5,d0,c0,d2,d3,A.pL(),255-b7.aZ(16),255-b7.aZ(8),255-b7.aZ(0))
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
if(h)b2=A.J(b2,b8)
if(b)b2=A.al(b2,a3)
if(b2===0)continue
b3=a9+b0
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.u(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.b5(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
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
c5[b3]=b2}else{if(h)b2=A.J(b2,b8)
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.u(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.b5(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=f}}}if(d4&&h)for(c=o;c<m;++c){b4=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){i=b4+b0
if(!(i>=0&&i<s))return A.a(c5,i)
h=A.J(c5[i],b8)
c5.$flags&2&&A.c(c5)
c5[i]=h}}},
p_(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b1.eQ(b2),e=Math.max(Math.sqrt(a0*a0+a1*a1),Math.sqrt(a2*a2+a3*a3)),d=e<=0.000001?0.25:B.c.F(0.25/e,0.005,1.5),c=new A.iJ(b1.eP(b2),f,b,d*d,a0,a1,a2,a3,a4,a5,b1,a6,a7,a8,a9,d)
if(a.length===1&&B.a.gad(a).gbB())c.$2(B.a.gad(a),b0)
else{s=b1.aq(0)
r=b1.aq(1)
q=b1.aq(2)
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
j=l.c.n(b)
if(0>=j.length)return A.a(j,0)
i=B.b.F(B.c.O(A.lC(j[0])*2.56),0,256)
if(i!==256)s.eB(i)
j=l.d
if(!j)h=!n&&k===3
else h=!0
if(h){if(q.b===0)for(g=a7;g<a9;++g)q.aY(g,a6,o,256)
if(j){s.aS(r)
A.dk(q,r,s,3)}}j=!n
if(j&&k!==3)b0.aS(s)
else if(j)A.dk(q,s,b0,k)
else{b0.aS(r)
A.dk(r,s,b0,k)}n=!0}}},
ow(a,b,c,d,e){var s,r,q,p
for(s=a.r,r=a.e,q=r.$flags|0,p=0;p<s;++p){q&2&&A.c(r)
if(!(p<r.length))return A.a(r,p)
r[p]=1}A.lG(a,Math.abs(b),2,2,4,c,d,e)},
lU(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.c
if(f.gcB())s=c
else{r=f.e.n(b)
if(0>=r.length)return A.a(r,0)
s=B.b.F(B.c.O(c*A.b7(r[0])/100),0,255)}if(s===0)return
if(!f.gar()){q=b3.dH(b4)
A.cL(f,b,a6,a7,a8,a9,b0,b1,q)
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
p=a6}j=b5&&f.gb0()
i=a.gbf()
for(h=i.length-1,r=b4+1;h>=0;--h){if(!(h<i.length))return A.a(i,h)
g=i[h]
if(g instanceof A.Y)A.lU(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,r,j,b6,b7)
else if(g instanceof A.aD)A.p2(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,j,b6,b7)}},
p2(c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8=c9.c.n(d0)
if(0>=c8.length)return A.a(c8,0)
s=B.b.F(B.c.O(d1*A.b7(c8[0])/100),0,255)
if(s===0)return
r=!1
if(e8){q=c9.ch
if(q===$){if(c9.gby())if(!c9.e||c9.d.a!=null){c8=c9.z
c8=c8==null?c7:c8.gB()
c8=c8!==!1
p=c8}else p=r
else p=r
c9.ch!==$&&A.P()
c9.ch=p
q=p}r=q}o=r?e7.dC(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9):c7
if(o==null){c8=!c9.e
if(c8){q=c9.at
if(q===$){p=B.a.an(c9.a,A.kr())
c9.at!==$&&A.P()
c9.at=p
q=p}n=q}else n=!1
if(n){m=e7.bG
if(!c9.cM(d0,m,e7.cw))return
l=A.aa(A.kj(m,e0,e2,e4),d6,d8,-2)
k=A.aa(A.kk(m,e1,e3,e5),d7,d9,-2)
j=A.a9(A.kh(m,e0,e2,e4),d6,d8,2)
i=A.a9(A.ki(m,e1,e3,e5),d7,d9,2)
if(l>=j||k>=i)return
o=e7.gaW()
c8=c9.a
A.kb(c8,0,c8.length,d0,new A.bL([e0,e1,e2,e3,e4,e5]),new A.bs([l,k,j,i]),c9.f,o,e7,0)}else{h=e6==null&&c9.y==null&&f0===0
if(h&&e9&&!r&&c8&&c9.z==null&&c9.a.length===1){g=B.a.gad(c9.a)
while(g instanceof A.M)g=g.a
if(g instanceof A.an&&!g.gB()&&!g.w){n=g.e
f=n.n(d0)
e=f.length/6|0
if(e>=1&&e<=128&&c9.cM(d0,e7.bG,e7.cw)){m=e7.bG
d=A.aa(A.kj(m,e0,e2,e4),d6,d8,-2)
c=A.aa(A.kk(m,e1,e3,e5),d7,d9,-2)
b=A.a9(A.kh(m,e0,e2,e4),d6,d8,2)
a=A.a9(A.ki(m,e1,e3,e5),d7,d9,2)
if(d>=b||c>=a)return
a0=g.f
a1=g.r
if(a1.length!==0){a2=n.b.a
if(d0<=B.h.ga5(a2))a0=B.a.ga5(a1).a
else if(d0>=B.h.gaj(a2))a0=B.a.gaj(a1).a
else{n=n.r
if(!(n<a1.length))return A.a(a1,n)
a3=a1[n]
a4=a3.b
a0=a3.a&&a4}}if(e7.f3(f,e,a0,e0,e1,e2,e3,e4,e5,0.0625,c9.f,d,c,b,a,d2,d3,d4,d5,A.iW(c9,d0,s)))return}}}if(!A.oZ(c9,d0,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e7))return
d=e7.bH
c=e7.bI
b=e7.bJ
a=e7.bK
a5=c8&&c9.f
if(h&&e9){a6=A.iW(c9,d0,s)
c8=r?e7.gaW():c7
if(e7.fQ(e7.dy,a5,c8,d,c,b,a,d2,d3,d4,d5,a6)){if(r&&e7.gaW().b>0)e7.cc(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,e7.gaW())
return}}else if(h&&!e9&&!r){a6=A.iW(c9,d0,s)
c8=d2.gt()
n=e7.ch
if(n==null)n=e7.ch=A.kP(256)
if(n.hX(e7.dy,a5,d,c,b,a,c8,d3,d4,d5,a6))return}e7.aU(e7.dy,a5,e7.gaW(),d,c,b,a)
o=e7.gaW()}if(r&&o.b>0)e7.cc(c9,e0,e1,e2,e3,e4,e5,d6,d7,d8,d9,o)}if(e6!=null){A.fK(o,e6,e7.gbs())
o=e7.gbs()}if(o.b===0)return
a7=e9?d2:c7
a8=c9.y
if(a8==null){a6=A.iW(c9,d0,s)
if(f0===0)A.lc(d2.gt(),d3,d4,d5,o,a6,a7)
else A.nz(d2.gt(),d3,d4,d5,o,a6,f0,a7)}else{a9=e0*e3-e1*e2
if(Math.abs(a9)<=1e-12)return
b0=1/a9
b1=e3*b0
b2=-e1*b0
b3=-e2*b0
b4=e0*b0
b5=(e2*e5-e3*e4)*b0
b6=(e1*e4-e0*e5)*b0
b7=A.ou(a8,d0,e7)
b8=a8.d.n(d0)
b9=a8.e.n(d0)
if(a8.ghD()){c8=b9.length
if(0>=c8)return A.a(b9,0)
n=b9[0]
a1=b8.length
if(0>=a1)return A.a(b8,0)
c0=n-b8[0]
if(1>=c8)return A.a(b9,1)
c8=b9[1]
if(1>=a1)return A.a(b8,1)
c1=c8-b8[1]
c2=a8.hA(d0,c0,c1)
if(c2!=null){A.ox(d2.gt(),d3,d4,d5,o,b7.gt(),s,f0,new A.bL([b1,b2,b3,b4,b5,b6]),b8[0],b8[1],Math.max(0.001,Math.sqrt(c0*c0+c1*c1)),c2)
return}}c8=!1
if(a7!=null){n=$.m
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
c6=A.pF(a7,d3,d4,d5,c8,n,b7,s,f0,a1,b1,b2,b3,b4,b5,b6,c4,c3,c6,b9[1])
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
A.nB(a1,d3,d4,d5,o,c3,s,b1,b2,b3,b4,b5,b6,c4,c8,c5,b9[1])}else{a1=d2.gt()
c3=b7.gt()
if(0>=c8)return A.a(b8,0)
c4=b8[0]
if(1>=c8)return A.a(b8,1)
c8=b8[1]
if(0>=n)return A.a(b9,0)
c5=b9[0]
if(1>=n)return A.a(b9,1)
A.nA(a1,d3,d4,d5,o,c3,s,b1,b2,b3,b4,b5,b6,c4,c8,c5,b9[1])}}},
ox(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=c4.a,a7=a6[0],a8=a6[1],a9=a6[2],b0=a6[3],b1=a6[4],b2=a6[5],b3=c8.a,b4=c8.b,b5=1-b3*b3-b4*b4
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
if(o)a5=A.J(a5,c2)
if(j)a5=A.al(a5,f)
if(p){if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.u(a5,b6[a0])}else{if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.b5(a5,b6[a0],c3)}b6.$flags&2&&A.c(b6)
if(!(a0>=0&&a0<a6))return A.a(b6,a0)
b6[a0]=e}}},
e1(a){var s,r,q
t.t.a(a)
A:{if(a instanceof A.av){s=a.c
if(s===$){r=a.b!==1||B.a.an(a.a,A.kr())
a.c!==$&&A.P()
a.c=r
s=r}q=s
break A}if(a instanceof A.Y){s=a.r
if(s===$){r=B.a.an(a.a,A.kr())
a.r!==$&&A.P()
a.r=r
s=r}q=s
break A}if(a instanceof A.M){q=A.e1(a.a)
break A}q=!1
break A}return q},
kb(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(c-b===1){if(!(b<a.length))return A.a(a,b)
s=A.e1(a[b])}else s=!1
if(s){if(!(b<a.length))return A.a(a,b)
A.f2(a[b],d,e,a0,a1,a2,a3,a4)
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
if(!A.e1(j))A.bu(j,d,r,q,p,o,n,m,0.0625,l,a3,0,0)}if(l.r===0)a2.j(0)
else{s=a0.a
a3.aU(l,a1,a2,s[0],s[1],s[2],s[3])}i=a4*2
for(s=a4+1,h=i+1,k=b,g=null,f=null;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.e1(j))continue
if(a2.b===0)A.f2(j,d,e,a0,a1,a2,a3,s)
else{if(g==null)g=a3.aq(i)
A.f2(j,d,e,a0,a1,g,a3,s)
if(f==null)f=a3.aq(h)
f.aS(a2)
A.dk(f,g,a2,a1?5:2)}}},
f2(a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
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
if(!s.gar()){k=a8.dh(a9)
A.cL(s,a3,q,p,o,n,m,l,k)
s=a1.a=new A.bL([k[0],k[1],k[2],k[3],k[4],k[5]])}else s=a4
j=r.a
A.kb(j,0,j.length,a3,s,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.M
i=s?a2:null
if(s){A.f2(i.a,a3,a4,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.av
h=s?a2:null
if(s){g=h.a
s=h.b
if(s===1){A.kb(g,0,g.length,a3,a4,a5,a6,a7,a8,a9+1)
return}j=g.length
if(j===0){a7.j(0)
return}f=new A.iI(a1,a3,a5,a8,a9)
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
d.aS(a7)
A.dk(d,c,a7,s)}break A}throw A.h(A.aY("Expected a boolean path"))}},
oZ(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a5.e
if(a4){s=a5.d.n(a6)
if(0>=s.length)return A.a(s,0)
r=s[0]
if(r<=0)return!1}else r=0
q=b7.bG
if(!a5.cM(a6,q,b7.cw))return!1
p=A.aa(A.kj(q,b1,b3,b5),a7,a9,-2)
o=A.aa(A.kk(q,b2,b4,b6),a8,b0,-2)
n=A.a9(A.kh(q,b1,b3,b5),a7,a9,2)
m=A.a9(A.ki(q,b2,b4,b6),a8,b0,2)
if(p>=n||o>=m)return!1
l=a5.ay
if(l===$){k=a5.fY()
a5.ay!==$&&A.P()
a5.ay=k
l=k}if(l!=null){j=b7.dJ(l,a6)
if(j.r===0)return!1
a4=b7.dy
a4.j(0)
a4.ae(j,b1,b2,b3,b4,b5,b6)
b7.bH=p
b7.bI=o
b7.bJ=n
b7.bK=m
return!0}if(!a4&&a5.z==null&&a5.a.length===1){i=B.a.gad(a5.a)
while(i instanceof A.M)i=i.a
if(i instanceof A.an&&!i.gB()){h=b7.dy
h.j(0)
A.lK(i,a6,0.0625,h,new A.bL([b1,b2,b3,b4,b5,b6]));++b7.r
if(h.r===0)return!1
b7.bH=p
b7.bI=o
b7.bJ=n
b7.bK=m
return!0}}g=Math.max(Math.sqrt(b1*b1+b2*b2),Math.sqrt(b3*b3+b4*b4))
f=g<=0.000001?0.25:B.c.F(0.25/g,0.005,1.5)
e=f*f
d=b7.db
d.j(0)
c=a5.a
for(b=c.length-1;b>=0;--b){if(!(b<c.length))return A.a(c,b)
A.bu(c[b],a6,1,0,0,1,0,0,e,d,b7,0,0)}if(d.r===0)return!1
a=a5.z
if(a!=null){a0=b7.dx
a0.j(0)
A.of(d,a,a6,a0,b7.RG)
if(a0.r===0)return!1
a1=a0}else a1=d
if(a4){a2=b7.fr
a2.j(0)
A.lG(a1,r*0.5,a5.r,a5.w,a5.x,f,a2,b7.gdK())
if(a2.r===0)return!1
a1=a2}a3=b7.dy
a3.j(0)
a3.ae(a1,b1,b2,b3,b4,b5,b6)
b7.bH=p
b7.bI=o
b7.bJ=n
b7.bK=m
return!0},
iW(a,b,c){var s,r,q=a.b.n(b),p=q.length
if(0>=p)return A.a(q,0)
s=A.b2(q[0])
if(1>=p)return A.a(q,1)
r=A.b2(q[1])
if(2>=p)return A.a(q,2)
return A.ld(c,s,r,A.b2(q[2]))},
ou(a,b,c){var s,r,q,p
if(a.c.a!=null){s=c.cv
r=s.h(0,a)
if(r!=null)return r.b
if(s.a>=256)s.D(0,new A.a2(s,s.$ti.i("a2<1>")).ga5(0)).b.a3()
q=A.fw(1024)
p=c.ay
p.toString
s.m(0,a,new A.ah(p,q,t.dL))
A.lJ(a,b,q.gt())
return q}q=c.b_
if(q==null)q=c.b_=A.fw(1024)
A.lJ(a,b,q.gt())
return q},
lJ(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a8.c.n(a9),a5=a8.a,a6=a8.x,a7=a8.y
for(s=a4.length,r=a7.length,q=0;q<a5;++q){p=4*q
o=3*q
n=p+1
if(!(n<s))return A.a(a4,n)
n=A.fU(a4[n])
a6.$flags&2&&A.c(a6)
m=a6.length
if(!(o<m))return A.a(a6,o)
a6[o]=n
n=o+1
l=p+2
if(!(l<s))return A.a(a4,l)
l=A.fU(a4[l])
a6.$flags&2&&A.c(a6)
if(!(n<m))return A.a(a6,n)
a6[n]=l
l=o+2
n=p+3
if(!(n<s))return A.a(a4,n)
n=A.fU(a4[n])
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
a2=A.ld(A.b2(a8.f0(a4,h)),A.b2(m+(l-m)*c),A.b2(a0+(a1-a0)*c),A.b2(a2+(a3-a2)*c))
b0.$flags&2&&A.c(b0)
if(!(i<b0.length))return A.a(b0,i)
b0[i]=a2}},
jZ(a){return new A.bG(a,A.f([],t.ch))},
nL(a){var s=A.dz()
s.scz(new A.hk(new A.bI(t.ao),new A.hl(s),s))
s.aV().$1(a)},
lD(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a3>=a4)return
s=a.w
for(r=0;r<s.length;++r){q=s[r]
if(q.e){if(q.CW)A.f1(q.a,b,c,a0,a1,a2,0,a0)
continue}if(q.b==null&&q.f==null&&!q.CW)continue
p=q.c
o=q.d
A.oU(b,c,a0,a1,a2,p,o)
n=A.oe(c,a0,a1,a2,p,o,a3,a4)
m=n.a
l=n.b
if(q.CW)A.f1(q.a,b,c,a0,a1,a2,0,a0)
else if(m<l)A.f1(q.a,b,c,a0,a1,a2,m,l)
if(m>=l)continue
k=q.z
if(k!=null)for(j=0;j<k.length;++j){i=k[j]
if(i.b==="n")continue
A.C(i.a.e,b,c,a0,a1,a2,m,l,!1)
A.C(i.c,b,c,a0,a1,a2,m,l,!1)
h=i.e
if(h!=null)A.C(h,b,c,a0,a1,a2,m,l,!1)}g=q.at
if(g!=null){A.C(g.a,b,c,a0,a1,a2,m,l,!1)
A.C(g.b,b,c,a0,a1,a2,m,l,!1)}f=q.b
if(f!=null)A.lQ(f,b,c,a0,a1,a2,m,l)
e=q.f
if(e!=null){d=q.x
if(d!=null){if(d.a==null)A.C(d,b,c,a0,a1,a2,m,l,!1)}else A.lD(e,b,c,a0,a1+q.r*a2,a2*q.w,m,l)}}},
oU(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=new A.iG(b,d,e,f,g)
for(s=[f,g],r=s.length,q=c-1,p=0;p<r;++p){o=B.c.O(d+s[p]*e-b)
n=Math.max(1,o-1)
m=Math.min(q,o+1)
for(l=n;l<=m;++l)if(!J.k(k.$1(l-1),k.$1(l))){a.$flags&2&&A.c(a)
if(!(l>=0&&l<a.length))return A.a(a,l)
a[l]=1}}},
oe(a,b,c,d,e,f,g,h){var s,r,q=new A.ir(a,c,d),p=c+e*d-a,o=c+f*d-a,n=Math.max(g,B.c.aL(Math.min(p,o))-1),m=Math.min(h,B.c.bA(Math.max(p,o))+2)
if(n>=m)return new A.U(g,g)
while(n<m){s=q.$1(n)
if(s>=e&&s<f)break;++n}for(;m>n;m=r){r=m-1
s=q.$1(r)
if(s>=e&&s<f)break}return new A.U(n,m)},
f1(a,b,c,d,e,f,g,h){var s
if(a.gB())return
A.C(a.a,b,c,d,e,f,g,h,!1)
A.C(a.b,b,c,d,e,f,g,h,!1)
A.C(a.c,b,c,d,e,f,g,h,!1)
A.C(a.d,b,c,d,e,f,g,h,!1)
A.C(a.e,b,c,d,e,f,g,h,!1)
s=a.f
if(s!=null)A.C(s,b,c,d,e,f,g,h,!1)
s=a.r
if(s!=null)A.C(s,b,c,d,e,f,g,h,!1)
s=a.w
if(s!=null)A.C(s,b,c,d,e,f,g,h,!1)
s=a.x
if(s!=null)A.C(s,b,c,d,e,f,g,h,!1)},
lQ(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l
if(a.gB())return
A.f1(a.c,b,c,d,e,f,g,h)
for(s=a.b,r=0;r<s.length;++r){q=s[r]
if(q.gB())continue
if(q instanceof A.Y)A.lQ(q,b,c,d,e,f,g,h)
else if(q instanceof A.aD){A.C(q.b,b,c,d,e,f,g,h,!1)
A.C(q.c,b,c,d,e,f,g,h,!1)
A.C(q.d,b,c,d,e,f,g,h,!1)
p=q.y
if(p!=null&&!p.gB()){A.C(p.c,b,c,d,e,f,g,h,!1)
A.C(p.d,b,c,d,e,f,g,h,!1)
A.C(p.e,b,c,d,e,f,g,h,!1)
o=p.f
if(o!=null)A.C(o,b,c,d,e,f,g,h,!1)
o=p.r
if(o!=null)A.C(o,b,c,d,e,f,g,h,!1)}n=q.z
if(n!=null&&!n.gB()){A.C(n.b,b,c,d,e,f,g,h,!1)
for(o=n.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.O)(o),++l)A.C(o[l],b,c,d,e,f,g,h,!1)}for(o=q.a,m=o.length,l=0;l<o.length;o.length===m||(0,A.O)(o),++l)A.f0(o[l],b,c,d,e,f,g,h)}}},
f0(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=null
if(a.gB())return
A:{s=a instanceof A.M
r=s?a:i
if(s){A.f0(r.a,b,c,d,e,f,g,h)
break A}s=a instanceof A.Y
q=s?a:i
if(s){A.f1(q.c,b,c,d,e,f,g,h)
for(s=q.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.O)(s),++o)A.f0(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.av
n=s?a:i
if(s){for(s=n.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.O)(s),++o)A.f0(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.aL
m=s?a:i
if(s){l=m.a
A.C(l.b,b,c,d,e,f,g,h,!1)
A.C(l.c,b,c,d,e,f,g,h,!1)
A.C(l.d,b,c,d,e,f,g,h,!1)
for(s=l.a,p=s.length,o=0;o<s.length;s.length===p||(0,A.O)(s),++o)A.f0(s[o],b,c,d,e,f,g,h)
break A}s=a instanceof A.an
k=s?a:i
if(s){A.C(k.e,b,c,d,e,f,g,h,k.r.length!==0)
break A}s=a instanceof A.aK
j=s?a:i
if(s){A.C(j.r,b,c,d,e,f,g,h,!1)
A.C(j.w,b,c,d,e,f,g,h,!1)
A.C(j.x,b,c,d,e,f,g,h,!1)
break A}s=a instanceof A.b_
j=s?a:i
if(s){A.C(j.r,b,c,d,e,f,g,h,!1)
A.C(j.w,b,c,d,e,f,g,h,!1)
A.C(j.x,b,c,d,e,f,g,h,!1)
A.C(j.y,b,c,d,e,f,g,h,!1)
A.C(j.z,b,c,d,e,f,g,h,!1)
s=j.Q
if(s!=null)A.C(s,b,c,d,e,f,g,h,!1)
s=j.as
if(s!=null)A.C(s,b,c,d,e,f,g,h,!1)}}},
C(b5,b6,b7,b8,b9,c0,c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=b5.b
if(b4==null)return
s=b4.a
r=s.length
q=Math.max(1,c1)
p=Math.min(b8,c2)
if(q>=p)return
o=new A.iE(b7,b9,c0)
n=new A.iF(b9,c0,b7,q,p,o,b6)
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
a7=Math.max(q,B.c.aL(Math.min(a5,a6))-1)
a8=Math.min(p,B.c.bA(Math.max(a5,a6))+2)
for(a9=a7;a9<a8;++a9){b0=o.$1(a9-1)
b1=o.$1(a9)
b2=b0<b1?b0:b1
b3=b0>b1?b0:b1
if(b2<b&&b3>d){b6.$flags&2&&A.c(b6)
if(!(a9>=0&&a9<b6.length))return A.a(b6,a9)
b6[a9]=1}}}},
lj(a,b,c,d,e,f,g){var s=a*4,r=Math.max(0,B.b.Z(b.gbe()-s,2)),q=new Float32Array(a*3),p=new Float64Array(a),o=Math.max(0,B.b.Z(b.gbe()-s,2))
new Float64Array(o)
o=Math.max(2,a+Math.max(0,B.b.Z(b.gbe()-s,2)))
new Float64Array(o)
s=Math.max(2,a+Math.max(0,B.b.Z(b.gbe()-s,2)))
new Uint32Array(s)
return new A.bp(a,r,b,c,d,f,g,e,q,p)},
o0(a,b,c,d,e){return new A.bN(a,b,c,d,e,A.R(t.S,t.D))},
lh(a,b){var s=a.length
return new A.cD(a,b,new Float64Array(s))},
cO(a,b){var s,r,q,p,o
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
lC(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return a},
b7(a){if(isNaN(a)||a<=0)return 0
if(a>=100)return 100
return B.c.O(a)},
b2(a){if(isNaN(a)||a<=0)return 0
if(a>=1)return 255
return B.c.O(a*255)},
k3(a,b,c,d,e,f,g,h,i){return new A.cb(a,b,c,d,e,f,g,h,i)},
k4(a,b,c){var s,r=a.a,q=!1
if(r!=null){s=r.length
if(0>=s)return A.a(r,0)
if(r[0]===b){if(1>=s)return A.a(r,1)
r=r[1]===c}else r=q}else r=q
return r},
eX(a,b){var s
if(a!=null){s=a.a
if(s!=null){if(0>=s.length)return A.a(s,0)
s=s[0]===b}else s=!1}else s=!0
return s},
nO(a,b,c,d,e){return new A.af(a,b,c,d,e)},
lk(a,b,c){return new A.hY(a,b,c)},
ll(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){return new A.a6(a,b,c,d,e,g,l,m,n,k,j,f,i,h,o)},
k0(a,b,c){return new A.Y(a,b,c)},
nP(a,b){return new A.av(a,b)},
iH(a,b,c){if(c>0)return new A.U(a,-b)
if(c<0)return new A.U(-a,b)
return B.an},
bP(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null
while(a0 instanceof A.M)a0=a0.a
s=a0 instanceof A.dA
r=s?a0:a
if(s){r.ib(a1,a2)
return!0}s=a0 instanceof A.aL
q=s?a0:a
if(s){s=q.a.a
p=q.b
if(!(p<s.length))return A.a(s,p)
return A.bP(s[p],a1,a2,a3)}s=a0 instanceof A.Y
r=s?a0:a
if(s){o=r.a
for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bP(o[j],a1,a3,a2))continue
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
r.c.i5(m,q,l,k,a1,a2)
return!0}s=a0 instanceof A.av
e=s?a0:a
if(s){o=e.a
s=o.length
if(s===0)return!1
if(s===1){p=e.b
if(p===3||p===4)return!1
if(0>=s)return A.a(o,0)
return A.bP(o[0],a1,a2,a3)}p=e.b
if(p===3){if(0>=s)return A.a(o,0)
return A.bP(o[0],a1,a2,a3)}if(p===4){if(0>=s)return A.a(o,0)
if(!A.bP(o[0],a1,a3,a2))return!1
m=a3[0]
q=a3[1]
l=a3[2]
k=a3[3]
for(j=1;j<o.length;++j){if(!A.bP(o[j],a1,a3,a2))return!1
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
return!0}for(n=!1,m=0,q=0,l=0,k=0,j=0;j<o.length;++j){if(!A.bP(o[j],a1,a3,a2))continue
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
return!0}k=a0.a9(a1)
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
nZ(a,b,c,d,e,f,g,h,i,j,k){return new A.aD(a,b,c,d,e,f,g,h,i,k,j)},
iC:function iC(a,b){this.a=a
this.b=b},
id:function id(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
fC:function fC(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1){var _=this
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
iN:function iN(a,b){this.a=a
this.b=b},
iO:function iO(a){this.a=a},
iU:function iU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iP:function iP(a,b){this.a=a
this.b=b},
iQ:function iQ(a,b,c){this.a=a
this.b=b
this.c=c},
iR:function iR(a,b,c){this.a=a
this.b=b
this.c=c},
iS:function iS(a,b,c){this.a=a
this.b=b
this.c=c},
iM:function iM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iT:function iT(a,b,c){this.a=a
this.b=b
this.c=c},
cv:function cv(a){this.a=a},
fF:function fF(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var _=this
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
_.bD=_.b9=0
_.bE=a9
_.bF=b0
_.cv=b1
_.b_=null
_.ec=b2
_.bG=b3
_.cw=b4
_.bK=_.bJ=_.bI=_.bH=0
_.hy=b5
_.hz=_.ed=0
_.aK=null},
fG:function fG(a,b){this.a=a
this.b=b},
fH:function fH(a){this.a=a},
fI:function fI(a){this.a=a},
fJ:function fJ(a){this.a=a},
dC:function dC(a,b){this.a=a
this.b=b
this.c=0},
ah:function ah(a,b,c){this.a=a
this.b=b
this.$ti=c},
c2:function c2(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
iy:function iy(a,b,c,d,e,f,g,h,i,j){var _=this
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
iJ:function iJ(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
iI:function iI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
d:function d(a,b){this.a=a
this.b=b},
bG:function bG(a,b){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$
_.w=b
_.x=1
_.z=_.y=!1
_.as=_.Q=$
_.at=null
_.ax=-1
_.ay=null},
hn:function hn(){},
ho:function ho(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ha:function ha(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hb:function hb(a,b,c){this.a=a
this.b=b
this.c=c},
h9:function h9(a){this.a=a},
hg:function hg(a,b,c){this.a=a
this.b=b
this.c=c},
hi:function hi(a,b,c){this.a=a
this.b=b
this.c=c},
hj:function hj(a,b,c){this.a=a
this.b=b
this.c=c},
hh:function hh(a){this.a=a},
hf:function hf(a,b,c){this.a=a
this.b=b
this.c=c},
hd:function hd(){},
he:function he(){},
hl:function hl(a){this.a=a},
hk:function hk(a,b,c){this.a=a
this.b=b
this.c=c},
hc:function hc(a,b){this.a=a
this.b=b},
h7:function h7(a,b){this.a=a
this.b=b},
h8:function h8(a,b){this.a=a
this.b=b},
hm:function hm(){},
iG:function iG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ir:function ir(a,b,c){this.a=a
this.b=b
this.c=c},
iE:function iE(a,b,c){this.a=a
this.b=b
this.c=c},
iF:function iF(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
ht:function ht(a,b){this.a=a
this.b=b},
ia:function ia(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eP:function eP(a){this.b=a},
hH:function hH(a){this.a=a},
hI:function hI(a,b){this.a=a
this.b=b},
hB:function hB(a,b){this.a=a
this.b=b},
hC:function hC(a,b){this.a=a
this.b=b},
hD:function hD(a,b){this.a=a
this.b=b},
hE:function hE(a,b){this.a=a
this.b=b},
hF:function hF(a,b){this.a=a
this.b=b},
hG:function hG(a,b){this.a=a
this.b=b},
hv:function hv(a,b){this.a=a
this.b=b},
hx:function hx(a,b){this.a=a
this.b=b},
hw:function hw(a,b){this.a=a
this.b=b},
hJ:function hJ(a,b){this.a=a
this.b=b},
hu:function hu(a,b){this.a=a
this.b=b},
hz:function hz(a,b){this.a=a
this.b=b},
hy:function hy(a,b){this.a=a
this.b=b},
hA:function hA(a,b){this.a=a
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
M:function M(a){this.a=a},
aL:function aL(a,b){this.a=a
this.b=b},
bN:function bN(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.as=f},
ii:function ii(){},
cD:function cD(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=$},
hp:function hp(){},
cb:function cb(a,b,c,d,e,f,g,h,i){var _=this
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
af:function af(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
hY:function hY(a,b,c){this.a=a
this.b=b
this.c=c},
eO:function eO(a,b){this.a=a
this.b=b},
a6:function a6(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
i2:function i2(){},
i0:function i0(){},
i1:function i1(){},
i3:function i3(){},
Y:function Y(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=$
_.Q=_.z=null
_.at=_.as=0/0
_.ay=_.ax=$},
hU:function hU(){},
hW:function hW(){},
hX:function hX(){},
hV:function hV(){},
av:function av(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$
_.w=null
_.x=0/0},
i6:function i6(){},
i5:function i5(){},
dA:function dA(){},
an:function an(a,b,c,d){var _=this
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
b_:function b_(a,b,c,d,e,f,g,h,i){var _=this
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
ie:function ie(){},
cu(a,b){var s=new Float32Array(b),r=new Float32Array(b),q=new Int32Array(a),p=new Int32Array(a)
return new A.a8(s,r,q,p,new Uint8Array(a))},
bz:function bz(a){this.a=a},
a8:function a8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=_.f=0
_.x=!1},
dk(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=65536
if(a9===4){A.fK(a6,a7,a8)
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
break}if(a8.aY(f,c,a0-c,l)){l=a6.a
j=l.b
if(j!=null){a3=o.a(A.r($.m.memory).buffer)
a4=l.a
s=new Int32Array(a3,j,a4)}else{l=l.c
l.toString
s=l}l=a7.a
j=l.b
if(j!=null){a3=o.a(A.r($.m.memory).buffer)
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
fK(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
if(a3>0&&a7.aY(h,a1,a2-a1,a3)){l=a5.a
j=l.b
if(j!=null){d=s.a(A.r($.m.memory).buffer)
a4=l.a
p=new Int32Array(d,j,a4)}else{l=l.c
l.toString
p=l}l=a6.a
j=l.b
if(j!=null){d=s.a(A.r($.m.memory).buffer)
a4=l.a
o=new Int32Array(d,j,a4)}else{l=l.c
l.toString
o=l}}}if(a<=a0)n+=2
if(a0<=a)m+=2}}},
kP(a){var s=$.md(),r=new Int32Array(0)
return new A.fh(Math.max(64,a),s,s,s,s,s,r)},
cY(a){if(a>=-1048576&&a<=1048576)return B.c.O(a*256)
if(!isFinite(a))return 0
return a>0?268435456:-268435456},
jG(a,b){var s=B.b.aP(B.b.J(a,9),32)
if(s<0)s=-s
if(!b)return s>=256?256:s
s&=511
return s>256?512-s:s},
au:function au(a){var _=this
_.a=a
_.b=0
_.d=_.c=2147483647
_.f=_.e=0},
fh:function fh(a,b,c,d,e,f,g){var _=this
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
bF(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.i.A(a,0,b,$.kx())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.i.A(a,s,q,$.kx())}},
ld(a,b,c,d){if(a===0)return 0
if(a===255)return(b<<16|c<<8|d|4278190080)>>>0
return(a<<24|B.b.Z(b*a+127,255)<<16|B.b.Z(c*a+127,255)<<8|B.b.Z(d*a+127,255))>>>0},
al(a,b){if(b>=256)return a
if(b<=0||a===0)return 0
return((a&16711935)*b+8388736>>>8&16711935|(a>>>8&16711935)*b+8388736&4278255360)>>>0},
u(a,b){var s,r,q,p
if(a===0)return b
s=a>>>24
if(s===255||b===0)return a
r=255-s
q=(b&16711935)*r+8388736
p=(b>>>8&16711935)*r+8388736
return a+((B.b.J(q+(B.b.J(q,8)&16711935),8)&16711935|p+(B.b.J(p,8)&16711935)&4278255360)>>>0)},
J(a,b){var s,r
if(b>=255)return a
if(b<=0||a===0)return 0
s=(a&16711935)*b+8388736
r=(a>>>8&16711935)*b+8388736
return(B.b.J(s+(B.b.J(s,8)&16711935),8)&16711935|r+(B.b.J(r,8)&16711935)&4278255360)>>>0},
lc(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(f===0||e.b===0)return
if(a0!=null&&A.pJ(a0,b,c,d,e.a,e.b,f))return
s=e.b*2
r=e.a.gt()
for(q=r.length,p=a.length,o=p>>>1,p=p>>>2,n=null,m=null,l=0;l<s;l+=2){if(!(l<q))return A.a(r,l)
k=r[l]
j=l+1
if(!(j<q))return A.a(r,j)
i=r[j]
h=(i&255)+1
g=h===256?f:A.al(f,h)
if(g===0)continue
j=g>>>24===255
j
!j
A.l9(a,n,m,((k>>>16)-c)*d+((k&65535)-b),i>>>8,g)}},
l9(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
if(a3===0||a2<=0)return
s=a1+a2
r=a3>>>24
if(r===255)if(b!=null&&a2>=8){q=(a1+3&4294967292)>>>0
for(p=a.$flags|0,o=a1;o<q;o=n){n=o+1
p&2&&A.c(a)
if(!(o>=0&&o<a.length))return A.a(a,o)
a[o]=a3}m=o>>>2
l=s>>>2
k=$.me()
k.$flags&2&&A.c(k)
k[0]=a3
j=k[0]
k[0]=a3
i=k[0]
k[0]=a3
h=k[0]
k[0]=a3
g=new A.eo(j,i,h,k[0])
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
j=c===0?a3:A.ny(a3,c,d)
k&2&&A.c(a)
a[o]=j}}},
ny(a,b,c){var s=(b&16711935)*c+8388736,r=(b>>>8&16711935)*c+8388736
return a+((B.b.J(s+(B.b.J(s,8)&16711935),8)&16711935|r+(B.b.J(r,8)&16711935)&4278255360)>>>0)},
nA(d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=1023
if(d6===0||d4.b===0)return
s=e5-e3
r=e6-e4
q=s*s+r*r
if(q<=1e-12){if(0>=d5.length)return A.a(d5,0)
p=d5[0]
A.lc(d0,d1,d2,d3,d4,d6<255?A.J(p,d6):p,null)
return}o=1/q
n=(d7*s+d8*r)*o
m=d4.b*2
l=d4.a.gt()
k=d6>=255
j=d5.length
if(k){if(0>=j)return A.a(d5,0)
i=d5[0]}else{if(0>=j)return A.a(d5,0)
i=A.J(d5[0],d6)}if(k){if(1023>=j)return A.a(d5,1023)
h=d5[1023]}else{if(1023>=j)return A.a(d5,1023)
h=A.J(d5[1023],d6)}g=new A.fS(d0,null,null)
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
if(a9<=0&&d){g.$3(a6===256?i:A.al(i,a6),b0,a5)
continue}if(a9>=1&&c){g.$3(a6===256?h:A.al(h,a6),b0,a5)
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
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=d5[c8]
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}}else if(k)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.al(d5[c8],a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}else if(a1)for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
a1=A.J(d5[c8],d6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(a1,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}else for(b3=b0;b3<b1;){if(!(a9>0))c8=0
else c8=a9>=1?c9:B.c.K(a9*1023+0.5)
if(!(c8>=0&&c8<j))return A.a(d5,c8)
p=A.al(A.J(d5[c8],d6),a6)
if(!(b3>=0&&b3<f))return A.a(d0,b3)
a1=A.u(p,d0[b3])
b&2&&A.c(d0)
d0[b3]=a1
a9+=n;++b3}}},
nB(d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=1023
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
d1=!(d0<1)?d3:B.c.K(Math.sqrt(d0)*1023+0.5)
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
c7=d9[c8]}if(h){c4=A.J(c4,e0)
c5=A.J(c5,e0)
c6=A.J(c6,e0)
c7=A.J(c7,e0)}if(a3){c4=A.al(c4,a7)
c5=A.al(c5,a7)
c6=A.al(c6,a7)
c7=A.al(c7,a7)}if(!(b5>=0&&b5<d))return A.a(d4,b5)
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
d1=!(d0<1)?d3:B.c.K(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
d2=d9[d1]
if(h)d2=A.J(d2,e0)
if(a3)d2=A.al(d2,a7)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.u(d2,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c8
b0+=p
b1+=o;++b5}}}},
aI(a){var s=A.i(a)+128
return B.b.J(s+B.b.J(s,8),8)},
jW(a,b,c,d,e){var s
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
b5(a,b,c){var s,r,q,p,o,n,m,l,k,j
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
if(j)return A.nx(q,o,m,p,n,l,s,r,k,c)
if(c===2)return(k<<24|q+p-A.aI(q*p)<<16|o+n-A.aI(o*n)<<8|m+l-A.aI(m*l))>>>0
return(k<<24|A.jW(q,p,s,r,c)<<16|A.jW(o,n,s,r,c)<<8|A.jW(m,l,s,r,c))>>>0},
nx(a,b,c,d,e,f,g,h,i,j){var s=a/g,r=b/g,q=c/g,p=new A.b1(s,r,q),o=d/h,n=e/h,m=f/h,l=new A.b1(o,n,m)
switch(j){case 12:s=A.fQ(A.la(p,A.jX(l)),A.eB(l))
break
case 13:s=A.fQ(A.la(l,A.jX(p)),A.eB(l))
break
case 14:s=A.fQ(p,A.eB(l))
break
case 15:s=A.fQ(l,A.eB(p))
break
default:s=new A.b1(A.jV(o,s,j),A.jV(n,r,j),A.jV(m,q,j))
break}r=new A.fP(h,g,i)
q=r.$3(a,d,s.a)
if(typeof q!=="number")return q.av()
o=r.$3(b,e,s.b)
if(typeof o!=="number")return o.av()
s=r.$3(c,f,s.c)
if(typeof s!=="number")return A.l(s)
return(i<<24|q<<16|o<<8|s)>>>0},
jV(a,b,c){var s,r
if(c===6){if(a===0)s=0
else s=b===1?1:Math.min(1,a/(1-b))
return s}if(c===7){if(a===1)s=1
else s=b===0?0:1-Math.min(1,(1-a)/b)
return s}if(b<=0.5)return a-(1-2*b)*a*(1-a)
r=a<=0.25?((16*a-12)*a+4)*a:Math.sqrt(a)
return a+(2*b-1)*(r-a)},
eB(a){return 0.3*a.a+0.59*a.b+0.11*a.c},
jX(a){var s=a.a,r=a.b,q=a.c
return Math.max(s,Math.max(r,q))-Math.min(s,Math.min(r,q))},
la(a,b){var s=a.a,r=a.b,q=a.c,p=Math.min(s,Math.min(r,q)),o=A.jX(a)
if(o===0)return B.au
return new A.b1((s-p)*b/o,(r-p)*b/o,(q-p)*b/o)},
fQ(a,b){var s=b-A.eB(a),r=a.a,q=a.b,p=a.c,o=new A.fR(s,Math.min(r,Math.min(q,p))+s,b,Math.max(r,Math.max(q,p))+s)
return new A.b1(o.$1(r),o.$1(q),o.$1(p))},
l8(a,b){var s,r,q,p,o,n,m,l,k,j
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
nz(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2===0)return
if(a4!=null&&A.pD(a4,b,c,a0,a1.a,a1.b,a2,a3))return
s=a1.a.gt()
r=a1.b*2
if(a3===1){for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.al(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.l8(h,d)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}return}for(q=a.length,p=s.length,o=0,n=0,m=0,l=0;l<r;l+=2){if(!(l<p))return A.a(s,l)
k=s[l]
j=l+1
if(!(j<p))return A.a(s,j)
i=s[j]
h=A.al(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<q))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.b5(h,d,a3)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}},
lb(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(b0<=0)return
s=b0<255
r=a1*a2+a0
q=a5*a6+a4
for(p=a9===0,o=a.length,n=a3.length,m=a9===1,l=0,k=0,j=0,i=0,h=0,g=0;g<a8;++g,r+=a2,q+=a6)for(f=0;f<a7;++f){e=q+f
if(!(e>=0&&e<n))return A.a(a3,e)
d=a3[e]
if(d===0)continue
if(s){if(d!==l){k=A.J(d,b0)
l=d}if(k===0)continue
d=k}e=r+f
if(!(e>=0&&e<o))return A.a(a,e)
c=a[e]
if(c===0){a.$flags&2&&A.c(a)
a[e]=d
continue}if(p){b=A.u(d,c)
a.$flags&2&&A.c(a)
a[e]=b}else{if(d!==j||c!==i){h=m?A.l8(d,c):A.b5(d,c,a9)
i=c
j=d}a.$flags&2&&A.c(a)
a[e]=h}}},
fS:function fS(a,b,c){this.a=a
this.b=b
this.c=c},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
fR:function fR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p4(a){var s,r,q,p,o,n=a.length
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
nN(a,b,c){var s,r,q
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
nM(a,b,c){var s,r,q,p,o=null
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
ct:function ct(a,b){this.a=a
this.b=b},
i4:function i4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0
_.f=d
_.r=e},
fX:function fX(a,b,c){this.a=a
this.b=b
this.c=c},
ed:function ed(a){this.a=a},
n9(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!isFinite(q)||Math.abs(q)>1e18)return!1}return!0},
n8(a){var s,r,q
for(s=a.length,r=1;r<s;r+=2){q=a[r]
if(!isFinite(q)||Math.abs(q)>1e15)return!1}return!0},
dp(a){if(a>34028234663852886e22)return 34028234663852886e22
if(a<-34028234663852886e22)return-34028234663852886e22
return isNaN(a)?0:a},
dq(a,b,c){var s
if(a===b)return a
s=a+(b-a)*c
if(s>34028234663852886e22)return 34028234663852886e22
if(s<-34028234663852886e22)return-34028234663852886e22
return isNaN(s)?a:s},
nE(a){var s,r,q,p=a.length
if(p===1){if(0>=p)return A.a(a,0)
s=a[0]
if(s===0)return $.cl()
if(s===100)return $.f6()
if(s===1)return $.f8()}else if(p===2){if(0>=p)return A.a(a,0)
r=a[0]
if(1>=p)return A.a(a,1)
q=a[1]
if(r===0&&q===0)return $.f9()
if(r===100&&q===100)return $.f7()}return A.le(a)},
le(a){return new A.S(new Float32Array(A.aO(a)),null,!1,$.ck(),!1)},
eD(a){return new A.S(a,null,!1,$.ck(),!1)},
nD(){var s,r,q,p=new Float32Array(256)
for(s=0;s<256;++s){r=s/255
q=r<=0.04045?r/12.92:Math.pow((r+0.055)/1.055,2.4)
if(!(s<256))return A.a(p,s)
p[s]=q}return p},
nC(){var s,r,q,p=new Float32Array(4097)
for(s=0;s<=4096;++s){r=s/4096
q=r<=0.0031308?r*12.92:Math.pow(r,0.4166666666666667)*1.055-0.055
if(!(s<4097))return A.a(p,s)
p[s]=q}return p},
fU(a){var s,r,q,p
if(a<=0)return 0
if(a>=1)return 1
if(a<=0.0031308)return a*12.92
s=a*4096
r=B.c.aL(s)
if(r>=4096)return 1
q=$.mh()
if(!(r>=0))return A.a(q,r)
p=q[r]
return p+(q[r+1]-p)*(s-r)},
fl:function fl(a,b,c,d,e,f,g,h,i,j){var _=this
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
S:function S(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e
_.r=0
_.w=0/0},
dS:function dS(a,b){this.a=a
this.b=b},
j4(a){var s,r,q,p,o,n,m=[],l=[]
for(s=a.length,r=t.p,q=t.a,p=0;p<a.length;a.length===s||(0,A.O)(a),++p){o=a[p]
A:{if(r.b(o)){m.push(q.a(o.buffer))
n=o
break A}if(A.o(o)){n=o
break A}if(typeof o=="number"){n=o
break A}if(typeof o=="string"){n=o
break A}if(A.aP(o)){n=o
break A}if(o==null){n=null
break A}n=A.D(A.aG("Unsupported raster worker field",null))}l.push(n)}return new A.U(l,m)},
po(f5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4=null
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
p=A.o(r)
if(p){A.i(r)
q=b5[2]
n=typeof q=="string"
if(n){A.E(q)
o=b5[7]
b8=t.p
if(b8.b(o)){b8.a(o)
b9=b5[11]
l=A.aP(b9)
if(l){A.aw(b9)
m=b5[1]
j=A.o(m)
if(j){A.i(m)
k=b5[12]
h=A.o(k)
if(h){A.i(k)
i=b5[8]
f=A.o(i)
if(f){A.i(i)
g=b5[6]
d=A.o(g)
if(d){A.i(g)
e=b5[5]
b=A.o(e)
if(b){A.i(e)
c=b5[10]
a0=A.o(c)
if(a0){A.i(c)
a=b5[3]
a2=A.o(a)
if(a2){A.i(a)
a1=b5[4]
b4=A.o(a1)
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
b7=d3}if(A.o(b5)){if(b7)b5=r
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
if(A.o(d7)){A.i(d7)
d8=d6[16]
if(A.o(d8)){A.i(d8)
if(n)d9=o
else{o=d6[12]
d9=o
n=!0}e0=t.p
if(e0.b(d9)){a5=e0.a(n?o:d6[12])
e1=d6[22]
if(A.o(e1)){A.i(e1)
e2=d6[1]
if(A.o(e2)){A.i(e2)
if(l)d9=m
else{m=d6[6]
d9=m
l=!0}if(A.o(d9)){a7=A.i(l?m:d6[6])
if(j)d9=k
else{k=d6[23]
d9=k
j=d5}if(A.o(d9)){if(j)d9=k
else{k=d6[23]
d9=k
j=d5}A.i(d9)
e3=d6[19]
if(A.o(e3)){A.i(e3)
e4=d6[17]
if(A.o(e4)){A.i(e4)
if(h)e0=i
else{i=d6[13]
e0=i
h=!0}if(A.o(e0)){a9=A.i(h?i:d6[13])
if(f)e0=g
else{g=d6[11]
e0=g
f=!0}if(A.o(e0)){b0=A.i(f?g:d6[11])
if(d)e0=e
else{e=d6[10]
e0=e
d=!0}if(A.o(e0)){b1=A.i(d?e:d6[10])
if(b)e0=c
else{c=d6[20]
e0=c
b=!0}if(A.o(e0)){b2=A.i(b?c:d6[20])
if(a0)e0=a
else{a=d6[8]
e0=a
a0=!0}if(A.o(e0)){b3=A.i(a0?a:d6[8])
if(a2)e0=a1
else{a1=d6[9]
e0=a1
a2=!0}if(A.o(e0)){c7=A.i(a2?a1:d6[9])
e5=d6[4]
if(A.o(e5)){A.i(e5)
e6=d6[5]
if(A.o(e6)){A.i(e6)
e7=d6[3]
if(A.o(e7)){A.i(e7)
e8=d6[2]
if(A.o(e8)){A.i(e8)
e9=d6[21]
c1=A.o(e9)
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
b7=d3}f1=A.o(b5)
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
b7=!0}f3=A.o(b5)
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
j=!0}b4=A.o(b4)}}if(b4){b4=[2,a4,A.i(j?k:f5.c)]
break A}b4=A.D(A.aG("Unsupported raster worker reply",f4))}return A.j4(b4)},
dw:function dw(a){this.a=a},
m9(a,b,c){var s
if(c<=0||b<=1)return 0
s=b-1
return B.b.F(B.c.aL(Math.min(a*c,s)),0,s)},
pK(c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a={},a0=t.bU,a1=A.f([],a0),a2=A.cu(32,512),a3=A.cu(32,512),a4=A.cu(32,512),a5=A.cu(32,512),a6=A.cu(32,512),a7=t.fM,a8=A.f([],a7),a9=A.f([],a7),b0=A.f([],a7),b1=A.f([],a7),b2=A.f([],a7),b3=A.f([],a7),b4=t.dh,b5=A.f([],b4),b6=A.f([],t.cU),b7=A.f([],b4),b8=A.f([],t.by),b9=t.n,c0=A.f([],b9)
b9=A.f([],b9)
s=new Float64Array(256)
r=A.f([],a0)
q=A.f([],a7)
a7=A.f([],a7)
p=A.f([],a0)
a0=A.f([],a0)
o=A.f([],t.a2)
b4=A.f([],b4)
n=new Float64Array(4)
m=new Float64Array(4)
l=A.f([],t.a1)
k=$.m!=null
j=new A.fF(k,new A.ai(t.el),a1,a2,a3,a4,a5,a6,a8,a9,b0,b1,b2,b3,b5,b6,b7,b8,c0,b9,new A.bz(s),!1,r,q,a7,p,a0,o,new A.ai(t.gS),new A.ai(t.fk),new A.ai(t.gj),b4,n,m,l)
a0=t.N
i=A.R(a0,a0)
a1=new Uint8Array(36)
a2=new Uint8Array(16)
a3=new Uint8Array(65536)
a4=new Uint32Array(0)
a5=new Uint8Array(0)
a6=new Uint32Array(0)
a7=new Uint8Array(0)
h=new A.fc(null,2,A.R(a0,t.hd),A.kV(a0),A.R(a0,t.eY),a1,a2,a3,a4,a5,a6,a7)
a1=new Int32Array(16384)
g=new A.fo(a1,new Uint8Array(131072))
f=A.R(a0,t.fW)
e=A.R(a0,t.ae)
d=A.R(a0,t.S)
c=new A.fM()
$.kw()
a0=$.jT.$0()
c.a=a0
c.b=null
b=A.fw(65536)
a.a=new Uint32Array(0)
a.b=0
a.c=new Uint8Array(0)
a.d=new Uint32Array(0)
a.e=null
a0=new A.jp(c)
a1=new A.jo(a,b)
a2=new A.jq(b)
a3=new A.jr(a,b)
a4=new A.jA(f,d,e)
a5=new A.jt(f,e,h,d,j)
a6=new A.jz(i,c1)
a7=c1.a
new A.cB(a7,A.p(a7).i("cB<1>")).hM(new A.jl(a,h,f,e,d,j,b,c1,new A.js(f,j,e,d,i),i,a4,a1,a2,a3,a5,a6,c,a0,g,new A.ju(c1,h,new A.jn(a),a3,a5,a1,b,a4,f,a6,g,c,j,a0,a2)))},
jn:function jn(a){this.a=a},
jp:function jp(a){this.a=a},
jo:function jo(a,b){this.a=a
this.b=b},
jq:function jq(a){this.a=a},
jr:function jr(a,b){this.a=a
this.b=b},
jA:function jA(a,b,c){this.a=a
this.b=b
this.c=c},
jB:function jB(a,b){this.a=a
this.b=b},
jt:function jt(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
js:function js(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jz:function jz(a,b){this.a=a
this.b=b},
ju:function ju(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
jy:function jy(a){this.a=a},
jw:function jw(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
jv:function jv(a,b,c,d,e,f,g,h,i,j){var _=this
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
jx:function jx(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
jl:function jl(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){var _=this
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
jm:function jm(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
f_(a,b){var s=0,r=A.iD(t.p),q,p,o,n,m,l,k,j
var $async$f_=A.j0(function(c,d){if(c===1)return A.it(d,r)
for(;;)switch(s){case 0:l=v.G
k=A.r(A.r(A.r(A.r(new l.Blob(A.f([a],t.as))).stream()).pipeThrough(A.r(new l.DecompressionStream("gzip")))).getReader())
j=new A.h5(A.f([],t.gN))
l=t.dE,p=t.m,o=0
case 3:s=5
return A.cc(A.f4(A.r(k.read()),p),$async$f_)
case 5:n=d
if(A.aw(n.done)){s=4
break}m=l.a(n.value)
if(m==null)m=null
if(m==null||m.length===0){s=3
break}o+=m.length
s=o>b?6:7
break
case 6:s=8
return A.cc(A.f4(A.r(k.cancel()),t.U),$async$f_)
case 8:throw A.h(B.S)
case 7:j.l(0,m)
s=3
break
case 4:q=j.i2()
s=1
break
case 1:return A.iu(q,r)}})
return A.iv($async$f_,r)},
pA(){var s,r,q=null,p={},o=new A.hq(new A.cA(q,q,q,q,t.co))
p.a=!1
p.b=0
p.c=A.kQ(q,t.H)
s=A.r(v.G.self)
p=new A.je(p,new A.jf(p,o),o)
if(typeof p=="function")A.D(A.aG("Attempting to rewrap a JS function.",q))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.om,p)
r[$.kt()]=p
s.onmessage=r},
jf:function jf(a,b){this.a=a
this.b=b},
je:function je(a,b,c){this.a=a
this.b=b
this.c=c},
jd:function jd(a,b,c){this.a=a
this.b=b
this.c=c},
hq:function hq(a){this.a=a},
ma(a){return v.mangledGlobalNames[a]},
m2(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(b<=0||c<=0||d<0||d+b*c>a.length)return new A.bt([!0,0,0,0,0])
for(s=a.length,r=0;r<c;){q=d+r*b
p=q+b
n=q
for(;;){if(!(n<p)){o=!1
break}if(!(n>=0&&n<s))return A.a(a,n)
if(a[n]!==0){o=!0
break}++n}if(o)break;++r}if(r===c)return new A.bt([!0,0,0,0,0])
m=c-1
while(m>r){q=d+m*b
p=q+b
n=q
for(;;){if(!(n<p)){o=!1
break}if(!(n>=0&&n<s))return A.a(a,n)
if(a[n]!==0){o=!0
break}++n}if(o)break;--m}l=b-1
k=r
j=l
i=0
for(;;){if(!(k<=m)){l=j
break}q=d+k*b
for(h=0;h<j;++h){g=q+h
if(!(g>=0&&g<s))return A.a(a,g)
if(a[g]!==0){j=h
break}}for(h=l;h>i;--h){g=q+h
if(!(g>=0&&g<s))return A.a(a,g)
if(a[g]!==0){i=h
break}}if(j===0&&i===l){l=j
break}++k}return new A.bt([!1,i,m,l,r])},
kn(a,b,c,d,e,f,g,h,i,j){var s,r
for(s=0;s<j;++s){r=e+s*f
B.i.T(d,r,r+i,a,b+(h+s)*c+g)}},
m7(a,b,c,d,e){var s,r,q,p,o
for(s=a.length,r=c.length,q=0;q<e;++q){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
p=a[p]
o=d+q
if(!(o>=0&&o<r))return A.a(c,o)
if(p!==c[o])return!1}return!0},
pj(a,b,c){if(c<=0)return!0
return!1},
fg(a){return(a&255)*3+(a>>>8&255)*5+(a>>>16&255)*7+(a>>>24)*11&63},
mZ(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
if(a8<=0||a8>0||b0<0||b2<0||b3<0||b4<=0||b5<=0||b1<b2+b4||b0+(b3+b5-1)*b1+b2+b4>a9.length)return!1
s=b4*b5
r=new Uint32Array(64)
q=b0+b3*b1+b2
p=b1-b4
for(o=a9.length,n=a9.$flags|0,m=0,l=0,k=0,j=0;l<a8;){i=l+1
if(!(l<0))return A.a(a7,l)
h=a7[l]
g=0
if(h<64){if(k>=s)return!1
m=r[h]
f=q+1
n&2&&A.c(a9)
if(!(q>=0&&q<o))return A.a(a9,q)
a9[q]=m;++k;++j
if(j===b4){q=f+p
j=g}else q=f
l=i}else if(h<128){if(k>=s)return!1
m=(m&4278190080|((m>>>16&255)+((h>>>4&3)-2)&255)<<16|((m>>>8&255)+((h>>>2&3)-2)&255)<<8|(m&255)+((h&3)-2)&255)>>>0
e=A.fg(m)
if(!(e<64))return A.a(r,e)
r[e]=m
f=q+1
n&2&&A.c(a9)
if(!(q>=0&&q<o))return A.a(a9,q)
a9[q]=m;++k;++j
if(j===b4){q=f+p
j=g}else q=f
l=i}else if(h<192){if(i>=a8||k>=s)return!1
l=i+1
return A.a(a7,i)
d=a7[i]
c=(h&63)-32
m=(m&4278190080|((m>>>16&255)+(c+(d>>>4)-8)&255)<<16|((m>>>8&255)+c&255)<<8|(m&255)+(c+(d&15)-8)&255)>>>0
e=A.fg(m)
if(!(e<64))return A.a(r,e)
r[e]=m
f=q+1
n&2&&A.c(a9)
if(!(q>=0&&q<o))return A.a(a9,q)
a9[q]=m;++k;++j
if(j===b4){q=f+p
j=g}else q=f}else if(h<224){if(h<222){b=h-192+1
l=i}else if(h===222){if(i>=a8)return!1
l=i+1
return A.a(a7,i)
b=a7[i]+31}else{l=i+2
if(l>a8)return!1
return A.a(a7,i)
e=a7[i]
a=i+1
return A.a(a7,a)
b=((e|a7[a]<<8)>>>0)+287}if(b>s-k)return!1
k+=b
e=m===0
if(e&&b6){a0=j+b
if(a0<b4){q+=b
j=a0}else{a1=B.b.R(a0,b4)
j=a0-a1*b4
q+=b+a1*p}}else while(b>0){a2=b4-j
a3=b<a2?b:a2
if(e)A.bi(a9,q,a3)
else for(a4=0;a4<a3;++a4){a=q+a4
n&2&&A.c(a9)
if(!(a>=0&&a<o))return A.a(a9,a)
a9[a]=m}q+=a3
j+=a3
b-=a3
if(j===b4){q+=p
j=0}}}else if(h<240){if(h<238){b=h-224+2
l=i}else if(h===238){if(i>=a8)return!1
l=i+1
return A.a(a7,i)
b=a7[i]+16}else{l=i+2
if(l>a8)return!1
return A.a(a7,i)
e=a7[i]
a=i+1
return A.a(a7,a)
b=((e|a7[a]<<8)>>>0)+272}if(k>=b4)e=b>s-k
else e=!0
if(e)return!1
k+=b
while(b>0){a2=b4-j
a3=b<a2?b:a2
f=q+a3
B.i.T(a9,q,f,a9,q-b1)
e=f-1
if(!(e>=0&&e<o))return A.a(a9,e)
m=a9[e]
j+=a3
b-=a3
if(j===b4){q=f+p
j=0}else q=f}}else if(h<254){if(h<252){b=h-240+1
l=i}else if(h===252){if(i>=a8)return!1
l=i+1
return A.a(a7,i)
b=a7[i]+13}else{l=i+2
if(l>a8)return!1
return A.a(a7,i)
e=a7[i]
a=i+1
return A.a(a7,a)
b=((e|a7[a]<<8)>>>0)+269}if(b>s-k)return!1
k+=b
if(b6){a0=j+b
if(a0<b4){q+=b
j=a0}else{a1=B.b.R(a0,b4)
j=a0-a1*b4
q+=b+a1*p}}else while(b>0){a2=b4-j
a3=b<a2?b:a2
A.bi(a9,q,a3)
q+=a3
j+=a3
b-=a3
if(j===b4){q+=p
j=0}}m=0}else if(h===254){l=i+3
if(l>a8||k>=s)return!1
return A.a(a7,i)
e=a7[i]
a=i+1
return A.a(a7,a)
a=a7[a]
a5=i+2
return A.a(a7,a5)
m=(m&4278190080|e|a<<8|a7[a5]<<16)>>>0
a5=A.fg(m)
if(!(a5<64))return A.a(r,a5)
r[a5]=m
f=q+1
n&2&&A.c(a9)
if(!(q>=0&&q<o))return A.a(a9,q)
a9[q]=m;++k;++j
if(j===b4){q=f+p
j=g}else q=f}else{l=i+4
if(l>a8||k>=s)return!1
return A.a(a7,i)
e=a7[i]
a=i+1
return A.a(a7,a)
a=a7[a]
a5=i+2
return A.a(a7,a5)
a5=a7[a5]
a6=i+3
return A.a(a7,a6)
m=(e|a<<8|a5<<16|a7[a6]<<24)>>>0
a6=A.fg(m)
if(!(a6<64))return A.a(r,a6)
r[a6]=m
f=q+1
n&2&&A.c(a9)
if(!(q>=0&&q<o))return A.a(a9,q)
a9[q]=m;++k;++j
if(j===b4){q=f+p
j=g}else q=f}}return k===s},
ab(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
cf(a,b){return(B.b.dF(a,b)|B.b.cT(a,32-b))>>>0},
bi(a,b,c){var s,r,q,p,o
if(c<=0)return
if(c<=8){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.c(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=0}return}s=b+c
for(p=b;p<s;p=o){o=p+16384
r=o<s?o:s
B.i.A(a,p,r,$.mg())}},
ew(a,b,c){var s,r,q,p,o
if(c<=0)return
if(c<=16){s=b+c
for(r=a.$flags|0,q=b;q<s;++q){r&2&&A.c(a)
if(!(q>=0&&q<a.length))return A.a(a,q)
a[q]=0}return}s=b+c
for(p=b;p<s;p=o){o=p+65536
r=o<s?o:s
B.l.A(a,p,r,$.mf())}},
l4(a,b,c,d){var s,r,q,p,o,n,m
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
B.i.T(a,r,r+m,a,b)
o+=m}},
l3(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=d&255,h=d>>>8&255,g=d>>>16&255,f=d>>>24&255,e=c<<2>>>0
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
B.l.T(a,r,r+j,a,b)
l+=j}},
c0(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m=3266489917,l=(h&65535|(i&65535)<<16)>>>0,k=A.ab(A.cf(((2654435761^(d&65535|(e&65535)<<16))>>>0)+A.ab(l,m)>>>0,13),668265263),j=A.ab(A.cf(((2246822519^(f&65535|(g&65535)<<16))>>>0)+A.ab(l,374761393)>>>0,17),2654435761)
if(a!=null&&h>0&&i>0)for(s=a.length,r=0;r<i;++r){q=b+(g+r)*c+f
p=q+h
for(o=q;o<p;++o){if(!(o>=0&&o<s))return A.a(a,o)
n=a[o]
k=A.ab(A.cf(k+A.ab(n,m)>>>0,17),668265263)
j=A.ab(A.cf((j^A.ab(n,374761393))>>>0,13),2246822507)}}return A.l2(k,j)},
l2(a,b){var s=3266489917
a=A.ab((a^a>>>15)>>>0,2246822519)
a=A.ab((a^a>>>13)>>>0,s)
a=(a^a>>>16)>>>0
b=A.ab((b^b>>>16)>>>0,s)
b=A.ab((b^b>>>13)>>>0,668265263)
b=(b^b>>>15)>>>0
return new A.U(a,a===0&&b===0?1:b)},
ns(b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=3266489917,b2=c1*c2,b3=c4<b2?c4:b2
if(c5){s=(c1&65535|(c2&65535)<<16)>>>0
r=A.ab(A.cf(((2654435761^(b7&65535|(b8&65535)<<16))>>>0)+A.ab(s,b1)>>>0,13),668265263)
q=A.ab(A.cf(((2246822519^(b9&65535|(c0&65535)<<16))>>>0)+A.ab(s,374761393)>>>0,17),2654435761)}else{r=0
q=0}for(p=b4.length,o=c3.length,n=0,m=-1,l=-1,k=0,j=!1,i=0;i<c2;++i){h=b5+(c0+i)*b6+b9
g=h+c1
if(c5)for(f=h;f<g;++f){if(!(f>=0&&f<p))return A.a(b4,f)
e=b4[f]
r=A.ab(A.cf(r+A.ab(e,b1)>>>0,17),668265263)
q=A.ab(A.cf((q^A.ab(e,374761393))>>>0,13),2246822507)}if(!j){d=h
for(;;){j=!0
if(!(d<g)){j=!1
break}A:{if(!(d>=0&&d<p))return A.a(b4,d)
c=b4[d]
if(c===0){b=d+1
for(;;){if(b<g){if(!(b<p))return A.a(b4,b)
a=b4[b]===0}else a=!1
if(!a)break;++b}a0=b-d
if(a0<2)a=m!==2&&a0>=1
else a=!0
if(a){if(m===0){if(!(l>=0&&l<o))return A.a(c3,l)
a=c3[l]
c3.$flags&2&&A.c(c3)
c3[l]=a+a0}else{a1=n+1
if(a1>=b3)break
c3.$flags&2&&A.c(c3)
if(!(n>=0&&n<o))return A.a(c3,n)
c3[n]=a0
l=n
n=a1
m=0}d=b
break A}}else{a=d+2
a2=!1
if(a<g){a3=d+1
if(!(a3<p))return A.a(b4,a3)
if(b4[a3]===c){if(!(a<p))return A.a(b4,a)
a=b4[a]===c}else a=a2}else a=a2
if(a){b=d+3
for(;;){if(b<g){if(!(b<p))return A.a(b4,b)
a=b4[b]===c}else a=!1
if(!a)break;++b}a0=b-d
if(m===1&&k===c){if(!(l>=0&&l<o))return A.a(c3,l)
a=c3[l]
c3.$flags&2&&A.c(c3)
c3[l]=a+a0}else{if(n+2>=b3)break
a1=n+1
c3.$flags&2&&A.c(c3)
if(!(n>=0&&n<o))return A.a(c3,n)
c3[n]=(a0|1073741824)>>>0
a4=a1+1
if(!(a1>=0&&a1<o))return A.a(c3,a1)
c3[a1]=c
k=c
l=n
n=a4
m=1}d=b
break A}}a5=d+1
while(a5<g){if(!(a5<p))return A.a(b4,a5)
a6=b4[a5]
if(a6===0){a=a5+1
if(a<g){if(!(a<p))return A.a(b4,a)
a=b4[a]===0}else a=!1
if(a)break}else{a=a5+2
a2=!1
if(a<g){a3=a5+1
if(!(a3<p))return A.a(b4,a3)
if(b4[a3]===a6){if(!(a<p))return A.a(b4,a)
a=b4[a]===a6}else a=a2}else a=a2
if(a)break}++a5}a7=a5-d
if(m===2){a1=n+a7
if(a1>=b3)break
if(!(l>=0&&l<o))return A.a(c3,l)
a=c3[l]
c3.$flags&2&&A.c(c3)
c3[l]=a+a7
if(a7<=8)for(a8=0;a8<a7;++a8){a=n+a8
a2=d+a8
if(!(a2<p))return A.a(b4,a2)
a2=b4[a2]
if(!(a>=0&&a<o))return A.a(c3,a)
c3[a]=a2}else B.i.T(c3,n,a1,b4,d)
n=a1}else{a=n+1
a1=a+a7
if(a1>=b3)break
c3.$flags&2&&A.c(c3)
if(!(n>=0&&n<o))return A.a(c3,n)
c3[n]=(a7|2147483648)>>>0
if(a7<=8)for(a8=0;a8<a7;++a8){a2=a+a8
a3=d+a8
if(!(a3<p))return A.a(b4,a3)
a3=b4[a3]
if(!(a2>=0&&a2<o))return A.a(c3,a2)
c3[a2]=a3}else B.i.T(c3,a,a1,b4,d)
l=n
n=a1
m=2}d=a5}}}}a9=c5?A.l2(r,q):B.D
b0=j||n>=b2?-1:n
return new A.dO(a9.a,a9.b,b0)},
nq(a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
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
if(k===0){if(p)A.bi(a8,i,j)
o=m}else if(k===1){if(m>=a7)return!1
o=m+1
if(!(m>=0&&m<q))return A.a(a6,m)
A.l4(a8,i,j,a6[m])}else if(k===2){if(j>a7-m)return!1
if(j<=8)for(h=a8.$flags|0,g=0;g<j;++g){f=i+g
e=m+g
if(!(e>=0&&e<q))return A.a(a6,e)
e=a6[e]
h&2&&A.c(a8)
if(!(f>=0&&f<a8.length))return A.a(a8,f)
a8[f]=e}else B.i.T(a8,i,i+j,a6,m)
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
b=a0}else{a1=B.b.R(a0,b3)
a2=a0-a1*b3
i+=a+a1*d
b=a2}}else while(a>0){a3=b3-b
a4=a<a3?a:a3
A.bi(a8,i,a4)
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
A.l4(a8,i,a4,a5)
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
a8[h]=f}else B.i.T(a8,i,i+a4,a6,o)
o+=a4
i+=a4
b+=a4
a-=a4
if(b===b3){i+=d
b=0}}}else return!1}return c===s},
nr(a,b,c,d,e,f,g,h,i,j,k,l){if(b<=0||b>a.length||f<0||h<=0||i<=0||e<f+h)return!1
if(d+(g+i-1)*e+f+h<<2>>>0>c.length)return!1
if(j&&l>0)A.ew(c,d<<2>>>0,l)
return A.np(a,b,c,d,e,f,g,h,i,j||k)},
nt(a,b,c,d,e,f,g,h,i,a0){var s,r,q,p,o,n,m,l,k,j
if(i&&a0>0)A.ew(b,c<<2>>>0,a0)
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
np(a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=b5*b6,a7=b1+b4*b2+b3
if(b3===0&&b2===b5){for(s=a8.length,r=!b7,q=b0.$flags|0,p=0,o=0;p<a9;){n=p+1
if(!(p>=0&&p<s))return A.a(a8,p)
m=a8[p]
l=m>>>30
k=m&1073741823
if(k<=0||k>a6-o)return!1
j=a7+o<<2>>>0
if(l===0){if(r)A.ew(b0,j,k<<2>>>0)
p=n}else if(l===1){if(n>=a9)return!1
p=n+1
if(!(n>=0&&n<s))return A.a(a8,n)
A.l3(b0,j,k,a8[n])}else if(l===2){if(k>a9-n)return!1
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
b=a0}else{a1=B.b.R(a0,b5)
a2=a0-a1*b5
j+=q+a1*d
b=a2}}else while(a>0){a3=b5-b
a4=a<a3?a:a3
q=a4<<2>>>0
A.ew(b0,j,q)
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
A.l3(b0,j,a4,a5)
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
b=0}}}else return!1}return c===a6}},B={}
var w=[A,J,B]
var $={}
A.jL.prototype={}
J.ef.prototype={
H(a,b){return a===b},
ga_(a){return A.dg(a)},
u(a){return"Instance of '"+A.et(a)+"'"},
ga0(a){return A.ch(A.k8(this))}}
J.cZ.prototype={
u(a){return String(a)},
cP(a,b){return b||a},
ga_(a){return a?519018:218159},
ga0(a){return A.ch(t.y)},
$iF:1,
$iq:1}
J.d0.prototype={
H(a,b){return null==b},
u(a){return"null"},
ga_(a){return 0},
$iF:1}
J.d1.prototype={$iW:1}
J.bA.prototype={
ga_(a){return 0},
u(a){return String(a)}}
J.es.prototype={}
J.cy.prototype={}
J.bb.prototype={
u(a){var s=a[$.mc()]
if(s==null)s=a[$.kt()]
if(s==null)return this.eK(a)
return"JavaScript function for "+J.bU(s)},
$ibW:1}
J.cp.prototype={
ga_(a){return 0},
u(a){return String(a)}}
J.cq.prototype={
ga_(a){return 0},
u(a){return String(a)}}
J.w.prototype={
l(a,b){A.a3(a).c.a(b)
a.$flags&1&&A.c(a,29)
a.push(b)},
hZ(a,b){a.$flags&1&&A.c(a,"removeAt",1)
if(b<0||b>=a.length)throw A.h(A.l0(b,null))
return a.splice(b,1)[0]},
am(a,b){var s
A.a3(a).i("n<1>").a(b)
a.$flags&1&&A.c(a,"addAll",2)
if(Array.isArray(b)){this.f_(a,b)
return}for(s=J.bT(b);s.v();)a.push(s.gC())},
f_(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.h(A.aS(a))
for(r=0;r<s;++r)a.push(b[r])},
j(a){a.$flags&1&&A.c(a,"clear","clear")
a.length=0},
aI(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
eI(a,b,c){var s=a.length
if(b>s)throw A.h(A.at(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.h(A.at(c,b,s,"end",null))
if(b===c)return A.f([],A.a3(a))
return A.f(a.slice(b,c),A.a3(a))},
ga5(a){if(a.length>0)return a[0]
throw A.h(A.aU())},
gaj(a){var s=a.length
if(s>0)return a[s-1]
throw A.h(A.aU())},
gad(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.h(A.aU())
throw A.h(A.jJ())},
aO(a,b,c){a.$flags&1&&A.c(a,18)
A.bh(b,c,a.length)
a.splice(b,c-b)},
aB(a,b,c,d){var s
a.$flags&2&&A.c(a,"fillRange")
A.bh(b,c,a.length)
A.a3(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
an(a,b){var s,r
A.a3(a).i("q(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.h(A.aS(a))}return!1},
af(a,b){var s,r
A.a3(a).i("q(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.h(A.aS(a))}return!0},
aE(a,b){var s,r,q,p,o,n=A.a3(a)
n.i("b(1,1)?").a(b)
a.$flags&2&&A.c(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.oG()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aD()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cR(b,2))
if(p>0)this.fW(a,p)},
eF(a){return this.aE(a,null)},
fW(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
gN(a){return a.length===0},
gaN(a){return a.length!==0},
u(a){return A.jK(a,"[","]")},
gG(a){return new J.bV(a,a.length,A.a3(a).i("bV<1>"))},
ga_(a){return A.dg(a)},
gp(a){return a.length},
sp(a,b){a.$flags&1&&A.c(a,"set length","change the length of")
if(b<0)throw A.h(A.at(b,0,null,"newLength",null))
if(b>a.length)A.a3(a).c.a(null)
a.length=b},
h(a,b){A.i(b)
if(!(b>=0&&b<a.length))throw A.h(A.f3(a,b))
return a[b]},
m(a,b,c){A.a3(a).c.a(c)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))throw A.h(A.f3(a,b))
a[b]=c},
$iv:1,
$in:1,
$iz:1}
J.eg.prototype={
i9(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.et(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.fi.prototype={}
J.bV.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.O(q)
throw A.h(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$ia4:1}
J.co.prototype={
a7(a,b){var s
A.e0(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcD(b)
if(this.gcD(a)===s)return 0
if(this.gcD(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcD(a){return a===0?1/a<0:a<0},
K(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.h(A.c1(""+a+".toInt()"))},
bA(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.h(A.c1(""+a+".ceil()"))},
aL(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.h(A.c1(""+a+".floor()"))},
O(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.h(A.c1(""+a+".round()"))},
ep(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
F(a,b,c){if(this.a7(b,c)>0)throw A.h(A.j2(b))
if(this.a7(a,b)<0)return b
if(this.a7(a,c)>0)return c
return a},
u(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
ga_(a){var s,r,q,p,o=a|0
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
R(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dM(a,b)},
Z(a,b){return(a|0)===a?a/b|0:this.dM(a,b)},
dM(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.h(A.c1("Result of truncating division is "+A.B(s)+": "+A.B(a)+" ~/ "+b))},
av(a,b){if(b<0)throw A.h(A.j2(b))
return b>31?0:a<<b>>>0},
dF(a,b){return b>31?0:a<<b>>>0},
J(a,b){var s
if(a>0)s=this.h2(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
h2(a,b){return b>31?0:a>>>b},
cT(a,b){if(b<0)throw A.h(A.j2(b))
return this.dG(a,b)},
dG(a,b){if(b>31)return 0
return a>>>b},
ga0(a){return A.ch(t.q)},
$ib9:1,
$ij:1,
$iax:1}
J.d_.prototype={
aP(a,b){var s=this.av(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
ga0(a){return A.ch(t.S)},
$iF:1,
$ib:1}
J.eh.prototype={
ga0(a){return A.ch(t.i)},
$iF:1}
J.bX.prototype={
eG(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bT(a,b,c){return a.substring(b,A.bh(b,c,a.length))},
eJ(a,b){return this.bT(a,b,null)},
i6(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.n6(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.n7(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
M(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.h(B.M)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
a7(a,b){var s
A.E(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
u(a){return a},
ga_(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga0(a){return A.ch(t.N)},
gp(a){return a.length},
h(a,b){A.i(b)
if(!(b>=0&&b<a.length))throw A.h(A.f3(a,b))
return a[b]},
$iF:1,
$ib9:1,
$ifB:1,
$it:1}
A.h5.prototype={
l(a,b){t.L.a(b)
B.a.l(this.b,b)
this.a=this.a+b.length},
i2(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.mt()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.j(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.O)(s),++o,p=m){n=s[o]
m=p+n.length
B.l.A(q,p,m,n)}l.a=0
B.a.j(s)
return q},
gp(a){return this.a}}
A.bd.prototype={
u(a){return"LateInitializationError: "+this.a}}
A.jh.prototype={
$0(){return A.kQ(null,t.H)},
$S:30}
A.fL.prototype={}
A.v.prototype={}
A.ae.prototype={
gG(a){var s=this
return new A.bZ(s,s.gp(s),A.p(s).i("bZ<ae.E>"))},
gN(a){return this.gp(this)===0},
em(a,b,c){var s=A.p(this)
return new A.a_(this,s.U(c).i("1(ae.E)").a(b),s.i("@<ae.E>").U(c).i("a_<1,2>"))}}
A.bZ.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s,r=this,q=r.a,p=J.V(q),o=p.gp(q)
if(r.b!==o)throw A.h(A.aS(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.aI(q,s);++r.c
return!0},
$ia4:1}
A.c_.prototype={
gG(a){return new A.d4(J.bT(this.a),this.b,A.p(this).i("d4<1,2>"))},
gp(a){return J.ad(this.a)},
gN(a){return J.fb(this.a)}}
A.cW.prototype={$iv:1}
A.d4.prototype={
v(){var s=this,r=s.b
if(r.v()){s.a=s.c.$1(r.gC())
return!0}s.a=null
return!1},
gC(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$ia4:1}
A.a_.prototype={
gp(a){return J.ad(this.a)},
aI(a,b){return this.b.$1(J.mH(this.a,b))}}
A.ds.prototype={
gG(a){return new A.dt(J.bT(this.a),this.b,this.$ti.i("dt<1>"))}}
A.dt.prototype={
v(){var s,r
for(s=this.a,r=this.b;s.v();)if(r.$1(s.gC()))return!0
return!1},
gC(){return this.a.gC()},
$ia4:1}
A.du.prototype={
gG(a){return new A.dv(J.bT(this.a),this.$ti.i("dv<1>"))}}
A.dv.prototype={
v(){var s,r
for(s=this.a,r=this.$ti.c;s.v();)if(r.b(s.gC()))return!0
return!1},
gC(){return this.$ti.c.a(this.a.gC())},
$ia4:1}
A.ao.prototype={}
A.dI.prototype={$r:"+(1)",$s:1}
A.dJ.prototype={$r:"+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(1,2,3,4,5,6,7,8,9,10)",$s:21}
A.dK.prototype={$r:"+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(1,2,3,4,5,6,7,8,9,10,11,12)",$s:22}
A.dL.prototype={$r:"+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13)",$s:23}
A.U.prototype={$r:"+(1,2)",$s:2}
A.bK.prototype={$r:"+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24)",$s:24}
A.cG.prototype={$r:"+calls,copiedBytes(1,2)",$s:3}
A.dM.prototype={$r:"+lastTouch,requiredFrames(1,2)",$s:5}
A.b1.prototype={$r:"+(1,2,3)",$s:6}
A.dN.prototype={$r:"+contentKey,requestId(1,2,3)",$s:7}
A.cH.prototype={$r:"+entryKey,workerRamBytes(1,2,3)",$s:8}
A.dO.prototype={$r:"+fpHi,fpLo,writtenWords(1,2,3)",$s:11}
A.c8.prototype={$r:"+message,requestId(1,2,3)",$s:9}
A.cI.prototype={$r:"+requestId,workerRamBytes(1,2,3)",$s:10}
A.bs.prototype={$r:"+(1,2,3,4)",$s:12}
A.cJ.prototype={$r:"+aliased,entryDiskBytes,fpHi,fpLo(1,2,3,4)",$s:14}
A.c9.prototype={$r:"+bytes,contentKey,useSimd(1,2,3,4)",$s:13}
A.dP.prototype={$r:"+(1,2,3,4,5)",$s:15}
A.ca.prototype={$r:"+compressedBytes,crc31,entryDiskBytes,fpHi,fpLo(1,2,3,4,5)",$s:17}
A.dQ.prototype={$r:"+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(1,2,3,4,5)",$s:16}
A.bt.prototype={$r:"+isEmpty,maxX,maxY,minX,minY(1,2,3,4,5)",$s:18}
A.bL.prototype={$r:"+(1,2,3,4,5,6)",$s:19}
A.bM.prototype={$r:"+bytes,codec,fpHi,fpLo,maxX,maxY,minX,minY,words(1,2,3,4,5,6,7,8,9)",$s:20}
A.dB.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$ia4:1}
A.cV.prototype={
l(a,b){A.p(this).c.a(b)
A.mV()}}
A.T.prototype={
gp(a){return this.b},
gN(a){return this.b===0},
gG(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.dB(s,s.length,r.$ti.i("dB<1>"))},
bC(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.fD.prototype={
$0(){return B.c.aL(1000*this.a.now())},
$S:3}
A.dl.prototype={}
A.fV.prototype={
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
A.df.prototype={
u(a){return"Null check operator used on a null value"}}
A.ej.prototype={
u(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.eG.prototype={
u(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fA.prototype={
u(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cX.prototype={}
A.dT.prototype={
u(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaX:1}
A.by.prototype={
u(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.mb(r==null?"unknown":r)+"'"},
$ibW:1,
gic(){return this},
$C:"$1",
$R:1,
$D:null}
A.e6.prototype={$C:"$0",$R:0}
A.e7.prototype={$C:"$2",$R:2}
A.eC.prototype={}
A.ey.prototype={
u(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.mb(s)+"'"}}
A.cn.prototype={
H(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cn))return!1
return this.$_target===b.$_target&&this.a===b.a},
ga_(a){return(A.ji(this.a)^A.dg(this.$_target))>>>0},
u(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.et(this.a)+"'")}}
A.ex.prototype={
u(a){return"RuntimeError: "+this.a}}
A.eY.prototype={
u(a){return"Assertion failed: Reached dead code"}}
A.bc.prototype={
gp(a){return this.a},
gN(a){return this.a===0},
gaN(a){return this.a!==0},
gai(){return new A.a2(this,A.p(this).i("a2<1>"))},
geb(){return new A.be(this,A.p(this).i("be<1,2>"))},
aH(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.hG(a)},
hG(a){var s=this.d
if(s==null)return!1
return this.ba(this.df(s,a),a)>=0},
am(a,b){A.p(this).i("am<1,2>").a(b).aM(0,new A.fj(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.hH(b)},
hH(a){var s,r,q=this.d
if(q==null)return null
s=this.df(q,a)
r=this.ba(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q,p,o,n,m=this,l=A.p(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.cX(s==null?m.b=m.c7():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.cX(r==null?m.c=m.c7():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.c7()
p=m.bN(b)
o=q[p]
if(o==null)q[p]=[m.bV(b,c)]
else{n=m.ba(o,b)
if(n>=0)o[n].b=c
else o.push(m.bV(b,c))}}},
hT(a,b){var s,r,q=this,p=A.p(q)
p.c.a(a)
p.i("2()").a(b)
if(q.aH(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.m(0,a,r)
return r},
D(a,b){var s=this
if(typeof b=="string")return s.cY(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.cY(s.c,b)
else return s.hI(b)},
hI(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bN(a)
r=n[s]
q=o.ba(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.cZ(p)
if(r.length===0)delete n[s]
return p.b},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.bU()}},
aM(a,b){var s,r,q=this
A.p(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.h(A.aS(q))
s=s.c}},
cX(a,b,c){var s,r=A.p(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bV(b,c)
else s.b=c},
cY(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cZ(s)
delete a[b]
return s.b},
bU(){this.r=this.r+1&1073741823},
bV(a,b){var s=this,r=A.p(s),q=new A.fn(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bU()
return q},
cZ(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bU()},
bN(a){return J.az(a)&1073741823},
df(a,b){return a[this.bN(b)]},
ba(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.k(a[r].a,b))return r
return-1},
u(a){return A.kW(this)},
c7(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ijN:1}
A.fj.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.p(this.a).i("~(1,2)")}}
A.fn.prototype={}
A.a2.prototype={
gp(a){return this.a.a},
gN(a){return this.a.a===0},
gG(a){var s=this.a
return new A.d3(s,s.r,s.e,this.$ti.i("d3<1>"))}}
A.d3.prototype={
gC(){return this.d},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.aS(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$ia4:1}
A.bY.prototype={
gp(a){return this.a.a},
gN(a){return this.a.a===0},
gG(a){var s=this.a
return new A.aq(s,s.r,s.e,this.$ti.i("aq<1>"))}}
A.aq.prototype={
gC(){return this.d},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.aS(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$ia4:1}
A.be.prototype={
gp(a){return this.a.a},
gN(a){return this.a.a===0},
gG(a){var s=this.a
return new A.d2(s,s.r,s.e,this.$ti.i("d2<1,2>"))}}
A.d2.prototype={
gC(){var s=this.d
s.toString
return s},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.aS(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aH(s.a,s.b,r.$ti.i("aH<1,2>"))
r.c=s.c
return!0}},
$ia4:1}
A.ai.prototype={
bN(a){return A.ji(a)&1073741823},
ba(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.j8.prototype={
$1(a){return this.a(a)},
$S:74}
A.j9.prototype={
$2(a,b){return this.a(a,b)},
$S:38}
A.ja.prototype={
$1(a){return this.a(A.E(a))},
$S:40}
A.G.prototype={
u(a){return this.dO(!1)},
dO(a){var s,r,q,p,o,n=this.fl(),m=this.b3(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.l_(o):l+A.B(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fl(){var s,r=this.$s
while($.i9.length<=r)B.a.l($.i9,null)
s=$.i9[r]
if(s==null){s=this.f9()
B.a.m($.i9,r,s)}return s},
f9(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.f(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(k,q,r[s])}}k=A.nd(k,!1,t.K)
k.$flags=3
return k}}
A.bJ.prototype={
b3(){return[this.a,this.b]},
H(a,b){if(b==null)return!1
return b instanceof A.bJ&&this.$s===b.$s&&J.k(this.a,b.a)&&J.k(this.b,b.b)},
ga_(a){return A.eq(this.$s,this.a,this.b,B.m)}}
A.cF.prototype={
b3(){return[this.a]},
H(a,b){if(b==null)return!1
return b instanceof A.cF&&this.$s===b.$s&&J.k(this.a,b.a)},
ga_(a){return A.eq(this.$s,this.a,B.m,B.m)}}
A.b0.prototype={
b3(){return[this.a,this.b,this.c]},
H(a,b){var s=this
if(b==null)return!1
return b instanceof A.b0&&s.$s===b.$s&&J.k(s.a,b.a)&&J.k(s.b,b.b)&&J.k(s.c,b.c)},
ga_(a){var s=this
return A.eq(s.$s,s.a,s.b,s.c)}}
A.ag.prototype={
b3(){return this.a},
H(a,b){if(b==null)return!1
return b instanceof A.ag&&this.$s===b.$s&&A.nY(this.a,b.a)},
ga_(a){return A.eq(this.$s,A.ni(this.a),B.m,B.m)}}
A.ei.prototype={
u(a){return"RegExp/"+this.a+"/"+this.b.flags},
gfC(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.kT(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
ee(a){var s=this.b.exec(a)
if(s==null)return null
return new A.dD(s)},
dX(a,b){return new A.eH(this,b,0)},
fk(a,b){var s,r=this.gfC()
if(r==null)r=A.b6(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.dD(s)},
$ifB:1,
$ino:1}
A.dD.prototype={
h(a,b){var s
A.i(b)
s=this.b
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
$ieu:1}
A.eH.prototype={
gG(a){return new A.cz(this.a,this.b,this.c)}}
A.cz.prototype={
gC(){var s=this.d
return s==null?t.d.a(s):s},
v(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.fk(l,s)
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
$ia4:1}
A.h6.prototype={
aV(){var s=this.b
if(s===this)throw A.h(new A.bd("Local '' has not been initialized."))
return s},
scz(a){if(this.b!==this)throw A.h(new A.bd("Local '' has already been initialized."))
this.b=a}}
A.bC.prototype={
ga0(a){return B.aR},
e_(a,b,c){A.cd(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dZ(a,b,c){A.cd(a,b,c)
if(c==null)c=B.b.Z(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dY(a,b,c){A.cd(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iF:1,
$ibC:1}
A.cr.prototype={$icr:1}
A.dc.prototype={
gb8(a){if(((a.$flags|0)&2)!==0)return new A.il(a.buffer)
else return a.buffer},
fw(a,b,c,d){var s=A.at(b,0,c,d,null)
throw A.h(s)},
d4(a,b,c,d){if(b>>>0!==b||b>c)this.fw(a,b,c,d)},
$iX:1}
A.il.prototype={
e_(a,b,c){var s=A.jR(this.a,b,c)
s.$flags=3
return s},
dZ(a,b,c){var s=A.jQ(this.a,b,c)
s.$flags=3
return s},
dY(a,b,c){var s=A.nf(this.a,b,c)
s.$flags=3
return s}}
A.el.prototype={
ga0(a){return B.aS},
h1(a,b,c,d){return a.setUint32(b,c,d)},
eD(a,b,c,d){throw A.h(A.c1("Uint64 accessor not supported by dart2js."))},
$iF:1}
A.aj.prototype={
gp(a){return a.length},
dE(a,b,c,d,e){var s,r,q=a.length
this.d4(a,b,q,"start")
this.d4(a,c,q,"end")
if(b>c)throw A.h(A.at(b,0,c,null,null))
s=c-b
if(e<0)throw A.h(A.aG(e,null))
r=d.length
if(r-e<s)throw A.h(A.aY("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaB:1}
A.da.prototype={
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
m(a,b,c){A.Z(c)
a.$flags&2&&A.c(a)
A.bv(b,a,a.length)
a[b]=c},
T(a,b,c,d,e){t.bE.a(d)
a.$flags&2&&A.c(a,5)
this.dE(a,b,c,d,e)
return},
A(a,b,c,d){return this.T(a,b,c,d,0)},
$iv:1,
$in:1,
$iz:1}
A.db.prototype={
m(a,b,c){A.i(c)
a.$flags&2&&A.c(a)
A.bv(b,a,a.length)
a[b]=c},
T(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.c(a,5)
this.dE(a,b,c,d,e)
return},
A(a,b,c,d){return this.T(a,b,c,d,0)},
$iv:1,
$in:1,
$iz:1}
A.cs.prototype={
ga0(a){return B.aT},
$iF:1,
$ics:1,
$iaT:1}
A.d6.prototype={
ga0(a){return B.aU},
$iF:1,
$iff:1}
A.en.prototype={
ga0(a){return B.aV},
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
$iF:1}
A.d7.prototype={
ga0(a){return B.aW},
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
$iF:1,
$ijH:1}
A.d9.prototype={
ga0(a){return B.aX},
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
$iF:1,
$ijI:1}
A.ep.prototype={
ga0(a){return B.aZ},
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
$iF:1,
$ijY:1}
A.dd.prototype={
ga0(a){return B.b_},
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
$iF:1,
$icx:1}
A.de.prototype={
ga0(a){return B.b0},
gp(a){return a.length},
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
$iF:1}
A.bg.prototype={
ga0(a){return B.b1},
gp(a){return a.length},
h(a,b){A.i(b)
A.bv(b,a,a.length)
return a[b]},
$iF:1,
$ibg:1,
$ibn:1}
A.eo.prototype={
u(a){return"V128"},
$in0:1}
A.dE.prototype={}
A.dF.prototype={}
A.dG.prototype={}
A.dH.prototype={}
A.aW.prototype={
i(a){return A.e_(v.typeUniverse,this,a)},
U(a){return A.lv(v.typeUniverse,this,a)}}
A.eQ.prototype={}
A.ij.prototype={
u(a){return A.ar(this.a,null)}}
A.eN.prototype={
u(a){return this.a}}
A.cK.prototype={$ibl:1}
A.h1.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:7}
A.h0.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:31}
A.h2.prototype={
$0(){this.a.$0()},
$S:8}
A.h3.prototype={
$0(){this.a.$0()},
$S:8}
A.ig.prototype={
eN(a,b){if(self.setTimeout!=null)self.setTimeout(A.cR(new A.ih(this,b),0),a)
else throw A.h(A.c1("`setTimeout()` not found."))}}
A.ih.prototype={
$0(){this.b.$0()},
$S:0}
A.eI.prototype={}
A.iw.prototype={
$1(a){return this.a.$2(0,a)},
$S:6}
A.ix.prototype={
$2(a,b){this.a.$2(1,new A.cX(a,t.l.a(b)))},
$S:90}
A.j1.prototype={
$2(a,b){this.a(A.i(a),b)},
$S:29}
A.aA.prototype={
u(a){return A.B(this.a)},
$iQ:1,
gb2(){return this.b}}
A.eL.prototype={
e7(a){var s=this.a
if((s.a&30)!==0)throw A.h(A.aY("Future already completed"))
s.bj(A.oF(a,null))}}
A.dx.prototype={}
A.bo.prototype={
hP(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.bw(s,t.al.a(this.d),a.a,t.y,t.K)},
hC(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.fZ(l,q,m,a.b,o,n,t.l)
else p=l.bw(l,t.v.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.eK.b(A.as(s))){if((r.c&1)!==0)throw A.h(A.aG("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.h(A.aG("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.K.prototype={
cI(a,b,c){var s,r,q,p=this.$ti
p.U(c).i("1/(2)").a(a)
s=$.H
if(s===B.k){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.h(A.jD(b,"onError",u.c))}else{r=p.c
a=s.bu(s,c.i("@<0/>").U(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.p1(b,s)}q=new A.K(s,c.i("K<0>"))
r=b==null?1:3
this.bi(new A.bo(q,r,a,b,p.i("@<1>").U(c).i("bo<1,2>")))
return q},
i3(a,b){return this.cI(a,null,b)},
dN(a,b,c){var s,r=this.$ti
r.U(c).i("1/(2)").a(a)
s=new A.K($.H,c.i("K<0>"))
this.bi(new A.bo(s,19,a,b,r.i("@<1>").U(c).i("bo<1,2>")))
return s},
cL(a){var s,r,q
t.fO.a(a)
s=this.$ti
r=$.H
q=new A.K(r,s)
if(r!==B.k)a=r.bt(r,a,t.z)
this.bi(new A.bo(q,8,a,null,s.i("bo<1,1>")))
return q},
h_(a){this.a=this.a&1|16
this.c=a},
bk(a){this.a=a.a&30|this.a&1
this.c=a.c},
bi(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bi(a)
return}r.bk(s)}q=r.b
q.b7(q,new A.hK(r,a))}},
dw(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.dw(a)
return}m.bk(n)}l.a=m.bv(a)
s=m.b
s.b7(s,new A.hO(l,m))}},
b6(){var s=t.F.a(this.c)
this.c=null
return this.bv(s)},
bv(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
d6(a){var s,r=this
r.$ti.c.a(a)
s=r.b6()
r.a=8
r.c=a
A.c5(r,s)},
f8(a){var s=this.b6()
this.bk(a)
A.c5(this,s)},
bl(a){var s=this.b6()
this.h_(a)
A.c5(this,s)},
f7(a,b){A.b6(a)
t.l.a(b)
this.bl(new A.aA(a,b))},
bW(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("ap<1>").b(a)){this.d3(a)
return}this.f2(a)},
f2(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.b7(s,new A.hM(r,a))},
d3(a){A.k_(this.$ti.i("ap<1>").a(a),this,!1)
return},
bj(a){var s
this.a^=2
s=this.b
s.b7(s,new A.hL(this,a))},
$iap:1}
A.hK.prototype={
$0(){A.c5(this.a,this.b)},
$S:0}
A.hO.prototype={
$0(){A.c5(this.b,this.a.a)},
$S:0}
A.hN.prototype={
$0(){A.k_(this.a.a,this.b,!0)},
$S:0}
A.hM.prototype={
$0(){this.a.d6(this.b)},
$S:0}
A.hL.prototype={
$0(){this.a.bl(this.b)},
$S:0}
A.hR.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bx(p,t.fO.a(q.d),t.z)}catch(o){s=A.as(o)
r=A.bx(o)
if(k.c&&t.u.a(k.b.a.c).a===s){q=k.a
q.c=t.u.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.jE(q)
n=k.a
n.c=new A.aA(q,p)
q=n}q.b=!0
return}if(j instanceof A.K&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.u.a(j.c)
q.b=!0}return}if(j instanceof A.K){m=k.b.a
l=new A.K(m.b,m.$ti)
j.cI(new A.hS(l,m),new A.hT(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.hS.prototype={
$1(a){this.a.f8(this.b)},
$S:7}
A.hT.prototype={
$2(a,b){A.b6(a)
t.l.a(b)
this.a.bl(new A.aA(a,b))},
$S:33}
A.hQ.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.bw(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.as(k)
r=A.bx(k)
q=s
p=r
if(p==null)p=A.jE(q)
o=this.a
o.c=new A.aA(q,p)
o.b=!0}},
$S:0}
A.hP.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.u.a(l.a.a.c)
p=l.b
if(p.a.hP(s)&&p.a.e!=null){p.c=p.a.hC(s)
p.b=!1}}catch(o){r=A.as(o)
q=A.bx(o)
p=t.u.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.jE(p)
m=l.b
m.c=new A.aA(p,n)
p=m}p.b=!0}},
$S:0}
A.eJ.prototype={}
A.dn.prototype={
gp(a){var s={},r=new A.K($.H,t.fJ)
s.a=0
this.el(new A.fN(s,this),!0,new A.fO(s,r),r.gf6())
return r}}
A.fN.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.i("~(1)")}}
A.fO.prototype={
$0(){var s=this.b,r=s.$ti,q=r.i("1/").a(this.a.a),p=s.b6()
r.c.a(q)
s.a=8
s.c=q
A.c5(s,p)},
$S:0}
A.dU.prototype={
gfJ(){var s,r=this
if((r.b&8)===0)return A.p(r).i("aZ<1>?").a(r.a)
s=A.p(r)
return s.i("aZ<1>?").a(s.i("dV<1>").a(r.a).gck())},
dc(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.aZ(A.p(q).i("aZ<1>"))
return A.p(q).i("aZ<1>").a(s)}r=A.p(q)
s=r.i("dV<1>").a(q.a).gck()
return r.i("aZ<1>").a(s)},
gdL(){var s=this.a
if((this.b&8)!==0)s=t.fv.a(s).gck()
return A.p(this).i("cC<1>").a(s)},
d2(){if((this.b&4)!==0)return new A.bE("Cannot add event after closing")
return new A.bE("Cannot add event while adding a stream")},
da(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.ku():new A.K($.H,t.cd)
return s},
l(a,b){var s,r=this,q=A.p(r)
q.c.a(b)
s=r.b
if(s>=4)throw A.h(r.d2())
if((s&1)!==0)r.cd(b)
else if((s&3)===0)r.dc().l(0,new A.c3(b,q.i("c3<1>")))},
co(){var s=this,r=s.b
if((r&4)!==0)return s.da()
if(r>=4)throw A.h(s.d2())
r=s.b=r|4
if((r&1)!==0)s.ce()
else if((r&3)===0)s.dc().l(0,B.z)
return s.da()},
h6(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.p(i)
h.i("~(1)?").a(a)
t.g5.a(c)
if((i.b&3)!==0)throw A.h(A.aY("Stream has already been listened to."))
s=h.c
r=$.H
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.bu(r,t.a7.U(s).i("1(2)").a(a),o,s)
A.nK(r,b)
n=c==null?A.pg():c
m=t.O
l=new A.cC(i,s,r.bt(r,m.a(n),o),r,q|p,h.i("cC<1>"))
k=i.gfJ()
if(((i.b|=1)&8)!==0){j=h.i("dV<1>").a(i.a)
j.sck(l)
j.i_()}else i.a=l
l.h0(k)
h=m.a(new A.ic(i))
s=l.e
l.e=s|64
h.$0()
l.e&=4294967231
l.d5((s&4)!==0)
return l},
fR(a){var s,r,q,p,o,n,m,l,k=this,j=A.p(k)
j.i("ez<1>").a(a)
s=null
if((k.b&8)!==0)s=j.i("dV<1>").a(k.a).ig()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.K)s=q}catch(n){p=A.as(n)
o=A.bx(n)
m=new A.K($.H,t.cd)
j=A.b6(p)
l=t.l.a(o)
m.bj(new A.aA(j,l))
s=m}else s=s.cL(r)
j=new A.ib(k)
if(s!=null)s=s.cL(j)
else j.$0()
return s},
$il6:1,
$ilp:1,
$ic4:1}
A.ic.prototype={
$0(){A.kd(this.a.d)},
$S:0}
A.ib.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.bW(null)},
$S:0}
A.eK.prototype={
cd(a){var s=this.$ti
s.c.a(a)
this.gdL().d1(new A.c3(a,s.i("c3<1>")))},
ce(){this.gdL().d1(B.z)}}
A.cA.prototype={}
A.cB.prototype={
ga_(a){return(A.dg(this.a)^892482866)>>>0},
H(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.cB&&b.a===this.a}}
A.cC.prototype={
dn(){return this.w.fR(this)},
dq(){var s=this.w,r=A.p(s)
r.i("ez<1>").a(this)
if((s.b&8)!==0)r.i("dV<1>").a(s.a).ik()
A.kd(s.e)},
dr(){var s=this.w,r=A.p(s)
r.i("ez<1>").a(this)
if((s.b&8)!==0)r.i("dV<1>").a(s.a).i_()
A.kd(s.f)}}
A.dy.prototype={
h0(a){var s=this
A.p(s).i("aZ<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e|=128
a.bR(s)}},
dq(){},
dr(){},
dn(){return null},
d1(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.aZ(A.p(r).i("aZ<1>"))
q.l(0,a)
s=r.e
if((s&128)===0){s|=128
r.e=s
if(s<256)q.bR(r)}},
cd(a){var s,r=this,q=A.p(r).c
q.a(a)
s=r.e
r.e=s|64
r.d.i1(r.a,a,q)
r.e&=4294967231
r.d5((s&4)!==0)},
ce(){var s,r=this,q=new A.h4(r),p=r.e|=8
if((p&128)!==0){s=r.r
if(s.a===1)s.a=3}if((p&64)===0)r.r=null
p=r.f=r.dn()
r.e|=16
if(p!=null&&p!==$.ku())p.cL(q)
else q.$0()},
d5(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=p&4294967167
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p&=4294967291
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=p^64
if(r)q.dq()
else q.dr()
p=q.e&=4294967231}if((p&128)!==0&&p<256)q.r.bR(q)},
$iez:1,
$ic4:1}
A.h4.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=r|74
s.d.i0(s.c)
s.e&=4294967231},
$S:0}
A.dW.prototype={
el(a,b,c,d){var s=this.$ti
s.i("~(1)?").a(a)
t.g5.a(c)
return this.a.h6(s.i("~(1)?").a(a),d,c,b===!0)},
hM(a){return this.el(a,null,null,null)}}
A.bH.prototype={
sbc(a){this.a=t.ev.a(a)},
gbc(){return this.a}}
A.c3.prototype={
en(a){this.$ti.i("c4<1>").a(a).cd(this.b)}}
A.eM.prototype={
en(a){a.ce()},
gbc(){return null},
sbc(a){throw A.h(A.aY("No events after a done."))},
$ibH:1}
A.aZ.prototype={
bR(a){var s,r=this
r.$ti.i("c4<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.pI(new A.i7(r,a))
r.a=1},
l(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sbc(b)
s.c=b}}}
A.i7.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.i("c4<1>").a(this.b)
r=p.b
q=r.gbc()
p.b=q
if(q==null)p.c=null
r.en(s)},
$S:0}
A.eV.prototype={}
A.fZ.prototype={
i0(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.bx(o,a,t.H)
return q}catch(p){s=A.as(p)
r=A.bx(p)
o.b4(o,s,r)}},
i1(a,b,c){var s,r,q,p,o=this
c.i("~(0)").a(a)
c.a(b)
try{q=o.bw(o,a,b,t.H,c)
return q}catch(p){s=A.as(p)
r=A.bx(p)
o.b4(o,s,r)}},
hi(a,b){return new A.h_(this,this.bt(this,b.i("0()").a(a),b),b)},
h(a,b){var s
while(!1){s=null.gij(null).h(0,b)
return s}return null},
b4(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.p3(b,c)
return}r=s.gcN()
q=r.gie()
p=$.H
try{$.H=q
s.hB(r,r.gc9(),a,b,c)
$.H=p}catch(m){o=A.as(m)
n=A.bx(m)
$.H=p
l=b===o?c:n
q.b4(r,o,l)}},
bx(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.H
if(r===a)return b.$0()
s=r
$.H=a
try{r=b.$0()
return r}finally{$.H=s}q=null.gcN()
return null.ih(q,q.gc9(),a,b)},
bw(a,b,c,d,e){var s,r,q
d.i("@<0>").U(e).i("1(2)").a(b)
e.a(c)
r=$.H
if(r===a)return b.$1(c)
s=r
$.H=a
try{r=b.$1(c)
return r}finally{$.H=s}q=null.gcN()
return null.hB(q,q.gc9(),a,b,c)},
fZ(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").U(f).U(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.H
if(r===a)return b.$2(c,d)
s=r
$.H=a
try{r=b.$2(c,d)
return r}finally{$.H=s}q=null.gcN()
return null.ii(q,q.gc9(),a,b,c,d)},
bt(a,b,c){c.i("0()").a(b)
return b},
bu(a,b,c,d){c.i("@<0>").U(d).i("1(2)").a(b)
return b},
cb(a,b,c,d,e){c.i("@<0>").U(d).U(e).i("1(2,3)").a(b)
return b},
fi(a,b,c){return null},
b7(a,b){A.kc(a,t.O.a(b))
return}}
A.h_.prototype={
$0(){var s=this.a
return s.bx(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.iL.prototype={
$0(){A.mX(this.a,this.b)},
$S:0}
A.bq.prototype={
gG(a){var s=this,r=new A.br(s,s.r,A.p(s).i("br<1>"))
r.c=s.e
return r},
gp(a){return this.a},
gN(a){return this.a===0},
bC(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.fa(b)},
fa(a){var s=this.d
if(s==null)return!1
return this.br(s[this.bm(a)],a)>=0},
l(a,b){var s,r,q=this
A.p(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.d0(s==null?q.b=A.k1():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.d0(r==null?q.c=A.k1():r,b)}else return q.eZ(b)},
eZ(a){var s,r,q,p=this
A.p(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.k1()
r=p.bm(a)
q=s[r]
if(q==null)s[r]=[p.c8(a)]
else{if(p.br(q,a)>=0)return!1
q.push(p.c8(a))}return!0},
D(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.dA(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.dA(s.c,b)
else return s.fU(b)},
fU(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.bm(a)
r=n[s]
q=o.br(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.dQ(p)
return!0},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.c5()}},
d0(a,b){A.p(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.c8(b)
return!0},
dA(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.dQ(s)
delete a[b]
return!0},
c5(){this.r=this.r+1&1073741823},
c8(a){var s,r=this,q=new A.eT(A.p(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.c5()
return q},
dQ(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.c5()},
bm(a){return J.az(a)&1073741823},
br(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.k(a[r].a,b))return r
return-1}}
A.bI.prototype={
bm(a){return A.ji(a)&1073741823},
br(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.eT.prototype={}
A.br.prototype={
gC(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.h(A.aS(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$ia4:1}
A.L.prototype={
gG(a){return new A.bZ(a,this.gp(a),A.ci(a).i("bZ<L.E>"))},
aI(a,b){return this.h(a,b)},
gN(a){return this.gp(a)===0},
gaN(a){return!this.gN(a)},
ga5(a){if(this.gp(a)===0)throw A.h(A.aU())
return this.h(a,0)},
gaj(a){if(this.gp(a)===0)throw A.h(A.aU())
return this.h(a,this.gp(a)-1)},
gad(a){if(this.gp(a)===0)throw A.h(A.aU())
if(this.gp(a)>1)throw A.h(A.jJ())
return this.h(a,0)},
an(a,b){var s,r
A.ci(a).i("q(L.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gp(a))throw A.h(A.aS(a))}return!1},
aB(a,b,c,d){var s,r,q=A.ci(a)
q.i("L.E?").a(d)
s=d==null?q.i("L.E").a(d):d
A.bh(b,c,this.gp(a))
for(r=b;r<c;++r)this.m(a,r,s)},
u(a){return A.jK(a,"[","]")}}
A.A.prototype={
aM(a,b){var s,r,q,p=A.p(this)
p.i("~(A.K,A.V)").a(b)
for(s=this.gai(),s=s.gG(s),p=p.i("A.V");s.v();){r=s.gC()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
am(a,b){A.p(this).i("am<A.K,A.V>").a(b).aM(0,new A.fp(this))},
geb(){return this.gai().em(0,new A.fq(this),A.p(this).i("aH<A.K,A.V>"))},
bd(a,b){var s,r,q,p,o,n=this,m=A.p(n)
m.i("q(A.K,A.V)").a(b)
s=A.f([],m.i("w<A.K>"))
for(r=n.gai(),r=r.gG(r),m=m.i("A.V");r.v();){q=r.gC()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.l(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.O)(s),++o)n.D(0,s[o])},
gp(a){var s=this.gai()
return s.gp(s)},
gN(a){var s=this.gai()
return s.gN(s)},
gaN(a){var s=this.gai()
return!s.gN(s)},
u(a){return A.kW(this)},
$iam:1}
A.fp.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.m(0,r.i("A.K").a(a),r.i("A.V").a(b))},
$S(){return A.p(this.a).i("~(A.K,A.V)")}}
A.fq.prototype={
$1(a){var s=this.a,r=A.p(s)
r.i("A.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("A.V").a(s)
return new A.aH(a,s,r.i("aH<A.K,A.V>"))},
$S(){return A.p(this.a).i("aH<A.K,A.V>(A.K)")}}
A.fr.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.B(a)
r.a=(r.a+=s)+": "
s=A.B(b)
r.a+=s},
$S:36}
A.bj.prototype={
gN(a){return this.gp(this)===0},
am(a,b){var s
A.p(this).i("n<1>").a(b)
for(s=b.gG(b);s.v();)this.l(0,s.gC())},
u(a){return A.jK(this,"{","}")},
$iv:1,
$in:1,
$ibD:1}
A.dR.prototype={}
A.eR.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.fK(b):s}},
gp(a){return this.b==null?this.c.a:this.aT().length},
gN(a){return this.gp(0)===0},
gaN(a){return this.gp(0)>0},
gai(){if(this.b==null){var s=this.c
return new A.a2(s,A.p(s).i("a2<1>"))}return new A.eS(this)},
m(a,b,c){var s,r,q=this
A.E(b)
if(q.b==null)q.c.m(0,b,c)
else if(q.aH(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.dR().m(0,b,c)},
am(a,b){t.P.a(b).aM(0,new A.i_(this))},
aH(a){if(this.b==null)return this.c.aH(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
D(a,b){if(this.b!=null&&!this.aH(b))return null
return this.dR().D(0,b)},
j(a){var s,r=this
if(r.b==null)r.c.j(0)
else{if(r.c!=null)B.a.j(r.aT())
r.a=r.b=null
s=t.z
r.c=A.R(s,s)}},
aM(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.aM(0,b)
s=o.aT()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.iz(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.h(A.aS(o))}},
aT(){var s=t.bG.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
dR(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.R(t.N,t.z)
r=n.aT()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.m(0,o,n.h(0,o))}if(p===0)B.a.l(r,"")
else B.a.j(r)
n.a=n.b=null
return n.c=s},
fK(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.iz(this.a[a])
return this.b[a]=s}}
A.i_.prototype={
$2(a,b){this.a.m(0,A.E(a),b)},
$S:91}
A.eS.prototype={
gp(a){return this.a.gp(0)},
aI(a,b){var s=this.a
if(s.b==null)s=s.gai().aI(0,b)
else{s=s.aT()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gG(a){var s=this.a
if(s.b==null){s=s.gai()
s=s.gG(s)}else{s=s.aT()
s=new J.bV(s,s.length,A.a3(s).i("bV<1>"))}return s}}
A.io.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:11}
A.im.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:11}
A.e8.prototype={}
A.ea.prototype={}
A.ek.prototype={
e8(a,b){var s=A.oY(a,this.ghp().a)
return s},
ghp(){return B.W}}
A.fk.prototype={}
A.fY.prototype={
hl(a){var s,r,q,p,o=a.length,n=A.bh(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.ip(r)
if(q.fm(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.a(a,p)
q.cm()}return new Uint8Array(r.subarray(0,A.on(0,q.b,s)))}}
A.ip.prototype={
cm(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
hf(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.cm()
return!1}},
fm(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.hf(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cm()}else if(n<=2047){m=k.b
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
A.eZ.prototype={
d7(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bh(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.oc(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.ob(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.bZ(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.od(o)
l.b=0
throw A.h(A.I(m,a,p+l.c))}return n},
bZ(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.b.Z(b+c,2)
r=q.bZ(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.bZ(a,s,c,d)}return q.hn(a,b,c,d)},
hn(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.cw(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.dh(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.dh(h)
e.a+=p
break
case 65:p=A.dh(h)
e.a+=p;--d
break
default:p=A.dh(h)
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
p=A.dh(a[l])
e.a+=p}else{p=A.eA(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.dh(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.hr.prototype={
u(a){return this.fh()}}
A.Q.prototype={
gb2(){return A.nk(this)}}
A.cU.prototype={
u(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.fe(s)
return"Assertion failed"}}
A.bl.prototype={}
A.aR.prototype={
gc0(){return"Invalid argument"+(!this.a?"(s)":"")},
gc_(){return""},
u(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.B(p),n=s.gc0()+q+o
if(!s.a)return n
return n+s.gc_()+": "+A.fe(s.gcA())},
gcA(){return this.b}}
A.dj.prototype={
gcA(){return A.lB(this.b)},
gc0(){return"RangeError"},
gc_(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.B(q):""
else if(q==null)s=": Not greater than or equal to "+A.B(r)
else if(q>r)s=": Not in inclusive range "+A.B(r)+".."+A.B(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.B(r)
return s}}
A.ee.prototype={
gcA(){return A.i(this.b)},
gc0(){return"RangeError"},
gc_(){if(A.i(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.dr.prototype={
u(a){return"Unsupported operation: "+this.a}}
A.eF.prototype={
u(a){return"UnimplementedError: "+this.a}}
A.bE.prototype={
u(a){return"Bad state: "+this.a}}
A.e9.prototype={
u(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.fe(s)+"."}}
A.er.prototype={
u(a){return"Out of Memory"},
gb2(){return null},
$iQ:1}
A.dm.prototype={
u(a){return"Stack Overflow"},
gb2(){return null},
$iQ:1}
A.hs.prototype={
u(a){return"Exception: "+this.a}}
A.ba.prototype={
u(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.p.bT(e,0,75)+"..."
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
k=""}return g+l+B.p.bT(e,i,j)+k+"\n"+B.p.M(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.B(f)+")"):g}}
A.n.prototype={
em(a,b,c){var s=A.p(this)
return A.ne(this,s.U(c).i("1(n.E)").a(b),s.i("n.E"),c)},
an(a,b){var s
A.p(this).i("q(n.E)").a(b)
for(s=this.gG(this);s.v();)if(b.$1(s.gC()))return!0
return!1},
gp(a){var s,r=this.gG(this)
for(s=0;r.v();)++s
return s},
gN(a){return!this.gG(this).v()},
gaN(a){return!this.gN(this)},
ga5(a){var s=this.gG(this)
if(!s.v())throw A.h(A.aU())
return s.gC()},
gaj(a){var s,r=this.gG(this)
if(!r.v())throw A.h(A.aU())
do s=r.gC()
while(r.v())
return s},
gad(a){var s,r=this.gG(this)
if(!r.v())throw A.h(A.aU())
s=r.gC()
if(r.v())throw A.h(A.jJ())
return s},
aI(a,b){var s,r
A.l1(b,"index")
s=this.gG(this)
for(r=b;s.v();){if(r===0)return s.gC();--r}throw A.h(A.kR(b,b-r,this,"index"))},
u(a){return A.n1(this,"(",")")}}
A.aH.prototype={
u(a){return"MapEntry("+A.B(this.a)+": "+A.B(this.b)+")"}}
A.ak.prototype={
ga_(a){return A.e.prototype.ga_.call(this,0)},
u(a){return"null"}}
A.e.prototype={$ie:1,
H(a,b){return this===b},
ga_(a){return A.dg(this)},
u(a){return"Instance of '"+A.et(this)+"'"},
ga0(a){return A.j7(this)},
toString(){return this.u(this)}}
A.eW.prototype={
u(a){return""},
$iaX:1}
A.fM.prototype={
gcu(){var s,r=this.b
if(r==null)r=$.jT.$0()
s=r-this.a
if($.kw()===1e6)return s
return s*1000}}
A.cw.prototype={
gp(a){return this.a.length},
u(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.ec.prototype={
h(a,b){var s=!0
if(typeof b!="number")s=typeof b=="string"
if(s)A.kO(b)
return this.a.get(b)},
u(a){return"Expando:"+this.b}}
A.fz.prototype={
u(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.jj.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.i("1/?").a(this.b.i("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.D(A.aY("Future already completed"))
s.bW(r.i("1/").a(a))
return null},
$S:6}
A.jk.prototype={
$1(a){if(a==null)return this.a.e7(new A.fz(a===undefined))
return this.a.e7(a)},
$S:6}
A.eb.prototype={}
A.cE.prototype={
fh(){return"_RamCodec."+this.b}}
A.i8.prototype={
gah(){return this.a===B.e?0:this.f-this.d+1},
gag(){return this.a===B.e?0:this.r-this.e+1},
ge1(a){return this.a===B.o?0:this.b.length<<2>>>0}}
A.di.prototype={
hR(a){var s,r,q,p=this.a.c,o=a.a.c
if(p===o)return!0
s=p.a
if(s!==o.a||p.d!==o.d||p.e!==o.e||p.f!==o.f||p.r!==o.r)return!1
if(s===B.e)return!0
if(s===B.o)return A.pj(p.c,o.c,0)
s=p.b
r=s.length
q=o.b
if(r!==q.length)return!1
return A.m7(s,0,q,0,r)}}
A.c7.prototype={}
A.eU.prototype={
aR(a){var s,r=this.c
if(r!=null){if(a>=0&&a<r.length){if(!(a>=0&&a<r.length))return A.a(r,a)
s=r[a]}else s=null
return s}return this.d.h(0,a)},
cR(a,b){var s,r,q,p,o=this,n=o.c
if(n!=null){if(a>=0&&a<n.length){B.a.m(n,a,b)
if(a<o.w)o.w=a
return}s=A.R(t.S,t.W)
for(r=n.length,q=0;q<r;++q){p=n[q]
if(p!=null)s.m(0,q,p)}s.m(0,a,b)
o.c=null
o.d=s
return}o.d.m(0,a,b)},
eq(){var s,r,q,p,o=this,n=o.c
if(n!=null){for(s=o.w,r=n.length;s<r;++s){if(!(s>=0))return A.a(n,s)
q=n[s]
if(q!=null){o.w=s
return q}}o.w=r
return null}p=o.d
return p.a===0?null:new A.bY(p,A.p(p).i("bY<2>")).ga5(0)}}
A.fc.prototype={
hu(){var s=this,r=s.ay
if(r<=0)return;--r
s.ay=r
if(r>0)return
for(r=s.fx,r=new A.aq(r,r.r,r.e,A.p(r).i("aq<2>"));r.v();)s.dd(r.d)},
eg(a,b){var s,r,q
if(b<=0)return!1
s=this.y.h(0,a)
if(s!=null&&s.e>=b)return!0
r=this.fx.h(0,a)
if(r!=null)if(!(r.w&&b===1&&r.y>=1))q=r.x&&r.f===b&&r.y>=b
else q=!0
else q=!1
return q},
eC(a){var s=a==null||a.length===0?null:a
if(s==this.a)return
this.cp()
this.a=s},
ff(a){var s=this.id,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.ok=0
return this.id=new Uint8Array(r)},
fS(a){var s=this,r=s.id
if(r.length<=524288){s.ok=0
return}if(a<=65536){if(++s.ok>=16){s.id=new Uint8Array(65536)
s.ok=0}}else s.ok=0},
fg(a){var s,r=this.k1,q=r.length
if(q>=a)return r
s=Math.max(16384,q)
while(s<a)s*=2
return this.k1=new Uint32Array(s)},
bq(a){var s,r=this.k3,q=r.length
if(q>=a)return r
s=Math.max(16384,q)
while(s<a)s*=2
return this.k3=new Uint32Array(s)},
cS(){var s=this
s.ok=0
if(s.id.length>65536)s.id=new Uint8Array(65536)
if(s.k1.length>16384)s.k1=new Uint32Array(0)
if(s.k3.length>16384)s.k3=new Uint32Array(0)},
hS(a,b){var s=this.y.h(0,a),r=s==null?null:s.aR(b)
if(r==null)return null
if(this.w&&r.d===0&&r.e===0)return null
return new A.di(r)},
ho(a,b,c,d,e,f,g){var s,r,q=this,p=a.a
q.b5(p)
s=p.c
if(q.bY(s,b,c,d,e,f,g)){r=q.w
q.ch=r?p.d:0
q.CW=r?p.e:0
q.cy=s.a===B.e
q.db=s.d
q.dx=s.e
q.dy=s.f
q.fr=s.r
return!0}q.aA(p)
return!1},
bY(a,b,c,d,e,f,g){var s,r,q,p,o=a.a
if(o===B.e)return!0
s=a.gah()
r=a.gag()
if(o===B.u){o=e===0&&d===s
q=a.b
p=c+f*d
if(o)B.i.A(b,p,p+q.length,q)
else A.kn(q,0,s,b,p+e,d,0,0,s,r)
return!0}if(o===B.o)return A.mZ(a.c,0,b,c,d,e,f,s,r,g)
o=a.b
return A.nq(o,o.length,b,c,d,e,f,s,r,g)},
fd(a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.a
if(a0[0]){s=a.w?A.c0(null,0,0,a5,a2,0,0,0,0):B.D
a0=$.ks()
return new A.bM([$.f5(),B.e,s.a,s.b,0,0,0,0,a0])}r=a0[3]
q=a0[4]
p=a0[1]-r+1
o=a0[2]-q+1
n=p*o
if(a.b<=0){if(a.w){m=A.c0(a4,a3,a5,a5,a2,r,q,p,o)
l=m.a
k=m.b}else{l=0
k=0}j=$.ks()
i=$.f5()
h=a0[3]
g=a0[4]
return new A.bM([i,B.e,l,k,a0[1],a0[2],h,g,j])}f=a.fg(n)
e=A.ns(a4,a3,a5,a5,a2,r,q,p,o,f,n,a.w)
d=e.c
l=e.a
k=e.b
if(d>0&&d<n){c=new Uint32Array(d)
B.i.A(c,0,d,f)
j=$.f5()
i=a0[3]
h=a0[4]
return new A.bM([j,B.b2,l,k,a0[1],a0[2],i,h,c])}b=new Uint32Array(n)
A.kn(a4,a3,a5,b,0,p,r,q,p,o)
j=$.f5()
i=a0[3]
h=a0[4]
return new A.bM([j,B.u,l,k,a0[1],a0[2],i,h,b])},
cK(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l,k,j,i=this
i.CW=i.ch=0
i.cy=!1
i.fr=i.dy=i.dx=i.db=0
s=h*e
if(d<0||d>=g||a<0||a+s>b.length)return!1
r=i.y.h(0,c)
q=r==null?null:r.aR(d)
if(q!=null){i.b5(q)
p=q.c
o=p.a===B.e
n=o||p.gah()<h||p.gag()<e
if(n)A.bi(b,a,s)
m=p.d
l=p.e
if(i.bY(p,b,a,h,m,l,n)){if(i.w){k=q.d
if(k===0&&q.e===0){if(o)j=A.c0(null,0,0,h,e,0,0,0,0)
else{p.gah()
p.gag()
j=A.c0(b,a,h,h,e,m,l,p.gah(),p.gag())}k=q.d=j.a
q.e=j.b}i.ch=k
i.CW=q.e}i.cy=o
i.db=m
i.dx=l
i.dy=p.f
i.fr=p.r
return!0}i.aA(q)}return!1},
ev(a,b,c,d,e,f,g){return this.cK(0,a,b,c,d,e,f,g)},
eu(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j=this,i=g*d,h=i<<2>>>0
if(c<0||c>=f||a.length<h){j.CW=j.ch=0
return!1}s=a.byteOffset
if((s&3)===0)return j.ev(J.jC(B.l.gb8(a),a.byteOffset,i),b,c,d,e,f,g)
r=j.y.h(0,b)
q=r==null?null:r.aR(c)
if(q!=null&&q.c.a!==B.o){j.b5(q)
p=q.c
s=p.a
o=s===B.e
n=o||p.gah()<g||p.gag()<d
m=!0
if(o)A.ew(a,0,h)
else if(s===B.u)A.nt(p.b,a,0,g,p.d,p.e,p.gah(),p.gag(),n,h)
else{s=p.b
m=A.nr(s,s.length,a,0,g,p.d,p.e,p.gah(),p.gag(),n,n,h)}if(m){if(j.w){s=q.d
if(s===0&&q.e===0){l=j.bq(i)
A.kG(a,i,l)
k=o?A.c0(null,0,0,g,d,0,0,0,0):A.c0(l,0,g,g,d,p.d,p.e,p.gah(),p.gag())
s=q.d=k.a
q.e=k.b}j.ch=s
j.CW=q.e}j.cy=o
j.db=p.d
j.dx=p.e
j.dy=p.f
j.fr=p.r
return!0}j.aA(q)}l=j.bq(i)
m=j.ev(l,b,c,d,e,f,g)
if(m)A.mM(l,i,a)
return m},
bS(a,b,c,d,e,f,g,h,i,a0){var s,r,q,p,o,n,m,l,k,j=this
if(c<0||c>=i||g<0||g+a0*d>h.length)return new A.ca([0,0,0,0,0])
s=a==null?A.m2(h,a0,d,g):a
r=j.fd(s,d,g,h,a0).a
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
j.fP(m,o,b,q,p,c,r[4],r[5],l,k,i,n)}q=r[1]===B.o?0:r[8].length<<2>>>0
return new A.ca([q,0,0,r[2],r[3]])},
cW(a,b,c,d,e,f,g,h,i){return this.bS(a,b,c,d,e,f,0,g,h,i)},
eH(a,b,c,d,e,f,g,h){var s,r,q=h*c
if(b<0||b>=g||f.length<q<<2>>>0)return new A.ca([0,0,0,0,0])
s=f.byteOffset
if((s&3)===0)return this.cW(null,a,b,c,d,e,J.jC(B.l.gb8(f),f.byteOffset,q),g,h)
r=this.bq(q)
A.kG(f,q,r)
return this.cW(null,a,b,c,d,e,r,g,h)},
hq(a){var s,r=this.fx.D(0,a)
if(r!=null)try{r.c.co()}catch(s){}return!1},
bz(a,b,c,d,e,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a1*c
if(b<0||e<0||b>=a0||e>=a0)return new A.cJ([!1,0,0,0])
s=g.y.h(0,a)
r=s==null?null:s.aR(b)
q=r!=null
p=0
o=0
if(q){g.b5(r)
if(g.w){if(r.d===0&&r.e===0){n=r.c
if(n.a===B.e){m=A.c0(null,0,0,a1,c,0,0,0,0)
r.d=m.a
r.e=m.b}else{l=g.bq(f)
k=n.gah()<a1||n.gag()<c
if(k)A.bi(l,0,f)
j=n.d
i=n.e
if(g.bY(n,l,0,a1,j,i,k)){n.gah()
n.gag()
h=A.c0(l,0,a1,a1,c,j,i,n.gah(),n.gag())
r.d=h.a
r.e=h.b}}}p=r.d
o=r.e}g.fN(a,e,r,a0)
j=r.c
g.cy=j.a===B.e
g.db=j.d
g.dx=j.e
g.dy=j.f
g.fr=j.r}if(q){g.ch=p
g.CW=o}return new A.cJ([q,0,p,o])},
hw(a){var s,r,q,p,o=this
o.z.D(0,a)
s=o.y.D(0,a)
if(s==null)return
r=s.c
if(r!=null)r=new A.du(r,t.ay)
else{r=s.d
r.toString
r=new A.bY(r,A.p(r).i("bY<2>"))}r=r.gG(r)
while(r.v()){q=r.gC()
o.c4(q)
q=q.c
if(--q.w===0){p=o.at
o.at=p-(q.a===B.o?0:q.b.length<<2>>>0)}}},
cp(){var s,r,q,p
for(r=this.fx,q=new A.aq(r,r.r,r.e,A.p(r).i("aq<2>"));q.v();){s=q.d
this.dd(s)
try{s.c.co()}catch(p){}}r.j(0)},
e4(){var s=this
s.y.j(0)
s.z.j(0)
s.as=s.Q=null
s.at=0
s.cS()},
c3(a){var s=a.r=this.as
a.w=null
if(s!=null)s.w=a
else this.Q=a
this.as=a},
c4(a){var s=a.r,r=a.w
if(s!=null)s.w=r
else this.Q=r
if(r!=null)r.r=s
else this.as=s
a.w=a.r=null},
b5(a){var s=this;++s.ax
if(s.as===a)return
s.c4(a)
s.c3(a)},
fN(a,b,c,d){var s,r,q,p,o=this,n=c.c,m=o.b
if(m<=0||n.ge1(0)>m)return
m=o.y
s=m.h(0,a)
if(s==null){s=A.k2(a,d)
m.m(0,a,s)}else if(d>0)s.b=d
r=s.aR(b)
if(r!=null){if(r.c===n){o.b5(r)
return}o.aA(r)
s=m.h(0,a)
if(s==null){s=A.k2(a,d)
m.m(0,a,s)}}++n.w
m=c.d
q=c.e;++o.ax
p=new A.c7(a,b,n,m,q)
s.cR(b,p);++s.e
o.c3(p)
o.cj(s)},
fP(a,b,c,d,e,f,g,h,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k=this,j=b===B.o?0:a3.length<<2>>>0,i=k.b
if(i<=0||j>i)return
i=k.y
s=i.h(0,c)
if(s!=null){if(a2>0)s.b=a2
r=s.aR(f)
if(r!=null){k.aA(r)
s=i.h(0,c)}}q=s==null
p=q?null:s.e
if(p==null)p=0
o=q?null:s.f
if(o==null)o=0
n=q?null:s.b
if(n==null)n=a2
q=k.z
if(k.dU(n,p+1,o+j)){q.l(0,c)
k.fj(j)
if(k.at+j>k.b)return}else{q.D(0,c)
k.dk(j,c)}s=i.h(0,c)
if(s==null){s=A.k2(c,a2)
i.m(0,c,s)}if(a2>0)s.b=a2
m=new A.i8(b,a3,a,a0,a1,g,h)
m.w=1;++k.ax
l=new A.c7(c,f,m,d,e)
s.cR(f,l);++s.e
s.f+=j
k.at+=j
k.c3(l)
k.cj(s)},
dU(a,b,c){var s,r
if(a>0&&b>=1&&b<a){s=B.b.R(c*a,b)
r=this.b
return s>(b===1?B.b.Z(r*5,4):r)}return!1},
cj(a){var s=this.z,r=a.a
if(this.dU(a.b,a.e,a.f))s.l(0,r)
else s.D(0,r)},
fj(a){var s,r,q,p,o,n=this,m=n.z,l=A.p(m),k=l.i("br<1>"),j=n.y
l=l.c
for(;;){if(!(n.at+a>n.b&&m.a!==0))break
A:{r=new A.br(m,m.r,k)
r.c=m.e
for(;;){if(!r.v()){s=null
break}q=r.d
p=j.h(0,q==null?l.a(q):q)
if(p!=null&&p.e>0){s=p
break}}if(s==null){m.j(0)
break}o=s.eq()
if(o==null){m.D(0,s.a)
break A}n.aA(o)}}},
dk(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=h.z,r=A.p(s),q=r.i("br<1>"),p=h.y,r=r.c;h.at+a>h.b;){o=!1
if(s.a!==0){for(n=new A.br(s,s.r,q),n.c=s.e,m=null;n.v();){l=n.d
if(l==null)l=r.a(l)
k=p.h(0,l)
if(k==null||k.e===0)continue
if(l!==b){m=k
break}if(m==null)m=k}if(m!=null){j=m.eq()
o=j!=null
if(o)h.aA(j)
else s.D(0,m.a)}}if(o)continue
i=h.Q
if(i==null)break
h.aA(i)}},
fB(a){return this.dk(a,null)},
aA(a){var s,r,q,p,o,n,m,l=this
l.c4(a)
s=l.y
r=a.a
q=s.h(0,r)
p=q!=null
if(p){o=a.b
n=q.c
if(n!=null){if(o>=0&&o<n.length)B.a.m(n,o,null)}else q.d.D(0,o);--q.e}o=a.c
if(--o.w===0){m=o.ge1(0)
l.at-=m
if(p){o=q.f
q.f=o>m?o-m:0}}if(p)if(q.e<=0){s.D(0,r)
l.z.D(0,r)}else l.cj(q)},
dd(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a.ax
if(c<0&&!a.ch){a.CW=!1
return}try{if(c>=0){s=c
r=a.ay
c=r
g=s
if(typeof c!=="number")return c.aa()
if(typeof g!=="number")return A.l(g)
q=c-g+1
if(J.k(q,1)){p=A.jF(d.go,0,null)
J.kF(p,0,a.Q.h(0,s),B.v)}else{c=q
if(typeof c!=="number")return c.M()
o=c*16
n=d.ff(o)
m=A.jF(n,0,o)
l=0
c=a.Q
for(;;){g=l
f=q
if(typeof g!=="number")return g.Y()
if(typeof f!=="number")return A.l(f)
if(!(g<f))break
g=s
f=l
if(typeof g!=="number")return g.I()
if(typeof f!=="number")return A.l(f)
k=g+f
f=l
if(typeof f!=="number")return f.M()
j=f*16
J.kF(m,j,c.h(0,k),B.v)
g=l
if(typeof g!=="number")return g.I()
l=g+1}c=s
if(typeof c!=="number")return c.M()
a.c.ia(36+c*16,n,0,o)
d.fS(o)}}if(a.ch){c=a.w?2:0
i=c|(a.x?1:0)
c=d.fy
h=A.jF(c,0,null)
g=h
f=A.i(i)
g.$flags&2&&A.c(g,11)
J.kD(g,0,f,!0)
f=h
g=a.y
f.$flags&2&&A.c(f,11)
J.kD(f,4,g,!0)
a.c.ia(20,c,0,8)}}catch(e){++d.p1}finally{a.ay=a.ax=-1
a.CW=a.ch=!1}},
shQ(a){this.d=A.i(a)},
shk(a){this.w=A.aw(a)}}
A.fo.prototype={}
A.aC.prototype={
gN(a){var s=this
return s.a>=s.c||s.b>=s.d},
hF(a){var s=this
return new A.aC(s.a-a,s.b-a,s.c+a,s.d+a)},
bO(a){var s=this
return new A.aC(Math.max(s.a,a.a),Math.max(s.b,a.b),Math.min(s.c,a.c),Math.min(s.d,a.d))}}
A.bf.prototype={
bh(a){var s=$.m!=null
if(s)this.b=A.aN(a*4)
else this.c=new Int32Array(a)},
gt(){var s=this.b
if(s!=null)s=A.d8(t.a.a(A.r($.m.memory).buffer),s,this.a)
else{s=this.c
s.toString}return s},
ap(a,b){var s,r,q,p,o=this,n=o.b
if(n!=null){s=A.aN(a*4)
r=A.d8(t.a.a(A.r($.m.memory).buffer),s,a)
if(b>0)B.f.A(r,0,b,o.gt())
n=$.m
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
a3(){var s=this.b
if(s!=null){$.m.free(s)
this.b=null}}}
A.b4.prototype={
gt(){var s=this.c
if(s!=null)s=A.jQ(t.a.a(A.r($.m.memory).buffer),s,this.b)
else{s=this.d
s.toString}return s},
eE(a,b,c){var s,r,q,p,o=b+c
A.bh(b,o,this.b)
s=this.c
if(s!=null)return new A.b4(!1,c,s+b*4,null)
r=this.d
q=r.BYTES_PER_ELEMENT
p=(A.bh(b,o,B.b.R(r.byteLength,q))-b)*q
if(B.b.a1(p,4)!==0)A.D(A.aG("The number of bytes to view must be a multiple of 4",null))
return new A.b4(!1,c,null,J.jC(B.i.gb8(r),r.byteOffset+b*q,B.b.Z(p,4)))},
ap(a,b){var s,r,q,p,o,n=this
if(!n.a)throw A.h(A.aY("Cannot resize a borrowed pixel buffer"))
s=n.c
if(s!=null){r=A.aN(a*4)
q=A.jQ(t.a.a(A.r($.m.memory).buffer),r,a)
if(b>0)B.i.A(q,0,b,n.gt())
s=$.m
s.toString
p=n.c
p.toString
s.free(p)
n.c=r
n.b=a}else{o=new Uint32Array(a)
if(b>0){s=n.d
s.toString
B.i.A(o,0,b,s)}n.d=o
n.b=a}},
a3(){var s,r,q=this
if(q.a&&q.c!=null){s=$.m
s.toString
r=q.c
r.toString
s.free(r)
q.c=null}}}
A.fs.prototype={
dS(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this;++k.f
$.cP=$.cP+(e*8+f*8)
m=k.c
if(e>m){if(m>0){$.m.free(k.r)
$.m.free(k.w)
k.c=k.w=k.r=0}s=e*2
m=s
if(typeof m!=="number")return m.M()
r=A.aN(m*4)
q=null
try{m=s
if(typeof m!=="number")return m.M()
q=A.aN(m*4)}catch(l){$.m.free(r)
throw l}k.r=r
k.w=q
k.c=s}m=k.d
if(f>m){if(m>0){$.m.free(k.x)
$.m.free(k.y)
k.d=k.y=k.x=0}p=f*2
m=p
if(typeof m!=="number")return m.M()
o=A.aN(m*4)
n=null
try{m=p
if(typeof m!=="number")return m.M()
n=A.aN(m*4)}catch(l){$.m.free(o)
throw l}k.x=o
k.y=n
k.d=p}m=t.a
B.d.A(A.jP(m.a(A.r($.m.memory).buffer),k.r,k.c),0,e,a)
B.d.A(A.jP(m.a(A.r($.m.memory).buffer),k.w,k.c),0,e,b)
B.f.A(A.d8(m.a(A.r($.m.memory).buffer),k.x,k.d),0,f,c)
B.f.A(A.d8(m.a(A.r($.m.memory).buffer),k.y,k.d),0,f,d)},
hU(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dS(a,b,c,d,e,f)
r=new A.fv(p,f,h,i,j,k,g,l)
q=r.$0()
while(q===-1){l.ap(l.a*2,0)
q=r.$0()}return q},
hV(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2){var s,r,q,p=this,o=!0
if(e>=2)if(f>0)if(e<=a.length)if(e<=b.length)if(f<=c.length)if(f<=d.length)if(h>=0)if(i>=0)if(h<j)if(i<k)if(j<=65535)if(k<=65535)o=l!=null&&l.b==null||m.c==null||a1<=0||a2===0
if(o)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dS(a,b,c,d,e,f)
r=new A.fu(p,f,h,i,j,k,g,l,m,n,a0,a1,a2)
q=r.$0()
for(;;){if(!(l!=null&&q===-1))break
l.ap(l.a*2,0)
q=r.$0()}return q},
hh(a,b,c,d,e,f,g,h,i,j,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k=this
if(b<=0||b>128||b>(a.length/6|0)||a1<0||a2<0||a1>=a3||a2>=a4||a3>65535||a4>65535||a5.c==null||a8<=0||a9===0)return-2
s=(a3-a1)*(a4-a2)
if(s>262144)return-2
if(s>k.e)k.e=s
r=b*6
q=k.Q
if(r>q){q=k.z
if(q!==0)$.m.free(q)
p=r<96?96:r*2
k.z=A.aN(p*4)
k.Q=p
q=p}B.d.A(A.jP(t.a.a(A.r($.m.memory).buffer),k.z,q),0,r,a)
$.cP=$.cP+r*4
$.a0=$.a0+1
q=$.m
q.toString
o=k.z
n=c?1:0
m=a0?1:0
l=a5.c
l.toString
return A.bQ(q,"fl_bezier_fill_solid",[k.a,o,b,n,d,e,f,g,h,i,j,m,a1,a2,a3,a4,l,a5.b,a6,a7,a8,a9],t.S)},
hY(){if($.ft!==this){this.a3()
return}var s=$.d5-1
$.d5=s
if(s>0)return
$.d5=0
$.ft=null
this.a3()},
a3(){var s=this,r=s.a
if(r!==0)$.m.fl_dense_free(r)
$.m.free(s.b)
if(s.c>0){$.m.free(s.r)
$.m.free(s.w)
s.w=s.r=s.c=0}if(s.d>0){$.m.free(s.x)
$.m.free(s.y)
s.y=s.x=s.d=0}r=s.z
if(r>0){$.m.free(r)
s.Q=s.z=0}}}
A.fv.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this
$.a0=$.a0+1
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
return A.bQ(s,"fl_dense_raster",[r.a,q,p,o,n,j.b,j.c,j.d,j.e,j.f,m,k,B.b.Z(l.a,2),r.b],t.S)},
$S:3}
A.fu.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h=this
$.a0=$.a0+1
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
l=k?0:B.b.Z(l.a,2)
k=h.x
i=k.c
i.toString
return A.bQ(s,"fl_dense_raster_solid",[r.a,q,p,o,n,h.b,h.c,h.d,h.e,h.f,m,j,l,r.b,i,k.b,h.y,h.z,h.Q,h.as],t.S)},
$S:3}
A.iC.prototype={
$8(a,b,c,d,e,f,g,h){this.a.W(g,h,a,b,c,d,e,f,this.b)},
$S:42}
A.id.prototype={
hx(a,b,c,d,e,f,g){var s,r=!0
if(g.gN(0)){s=a.f
if(s!==0)if(s<=1024){r=a.r
r=r===0||r>128}}if(r)return!1
r=this.f
if(r==null)r=this.f=new A.bz(new Float64Array(256))
r.aJ(a.f*4)
g.ea(a.r*2)
for(;;)return!1}}
A.fC.prototype={
fe(a){var s,r,q=this,p=q.a,o=p.length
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
B.a_.A(p,0,r.length,r)
q.x=p
p=new Uint8Array(s)
r=q.y
B.l.A(p,0,r.length,r)
q.y=p},
P(a){var s,r,q,p,o=this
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
A.iN.prototype={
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
r.fe(m+1)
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
if(p.length<=m)B.a.l(p,A.f([],o))
else B.a.j(p[m])
B.a.l(q,s.b);++s.b}m=s.b
if(m>j){d=r.w;--m
d.$flags&2&&A.c(d)
if(!(m<d.length))return A.a(d,m)
d[m]=i
s.a=s.a+(h+1)}}return!0},
$S:66}
A.iO.prototype={
$2(a,b){var s,r,q,p,o,n
A.i(a)
A.i(b)
s=this.a
r=s.a
q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
p=r[a]
if(!(b>=0&&b<q))return A.a(r,b)
o=B.c.a7(p,r[b])
if(o!==0)return o
s=s.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
n=B.c.a7(q,s[b])
return n!==0?n:B.b.a7(a,b)},
$S:2}
A.iU.prototype={
$3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.c.O(a*399999.99999999994),b=B.c.O(a0*399999.99999999994)
for(s=d.b,r=d.c,q=d.a,p=-1;p<=1;++p){o=c+p
for(n=-1;n<=1;++n){m=q.h(0,A.k7(o,b+n))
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
e=A.k7(c,b)
s=q.h(0,e)
if(s==null){s=A.f([],t.X)
q.m(0,e,s)}B.a.l(s,h)
return h},
$S:82}
A.iP.prototype={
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
return B.c.a7(p,s[r])},
$S:2}
A.iQ.prototype={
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
return B.c.a7(p+l,r+s[n])},
$S:2}
A.iR.prototype={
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
return B.c.a7(k,Math.min(r,s[n]))},
$S:2}
A.iS.prototype={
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
return B.c.a7(p+l,r+s[n])},
$S:2}
A.iM.prototype={
$2(a,b){var s=this,r=s.a,q=r.length
B.a.l(r,a)
B.a.l(s.b,b)
B.a.l(s.c,!1)
r=s.d
if(!(a>=0&&a<r.length))return A.a(r,a)
B.a.l(r[a],q)},
$S:12}
A.iT.prototype={
$2(a,b){var s,r,q,p,o
A.i(a)
A.i(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.c.a7(q,s[b])
if(p!==0)return p
s=this.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
o=B.c.a7(q,s[b])
if(o!==0)return o
s=this.c
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
return B.c.a7(q,s[b])},
$S:2}
A.cv.prototype={}
A.fF.prototype={
d8(a){if(this.ay!=null)B.a.l(this.at,a)
else a.a.a3()},
d9(){var s,r,q,p=this.at
if(p.length===0)return
for(s=0;s<p.length;++s){r=p[s].a
q=r.b
if(q!=null){$.m.free(q)
r.b=null}}B.a.j(p)},
gc6(){var s=this
if(!s.z&&s.b){s.z=!0
s.y=A.ng()}return s.y},
aU(a,b,c,d,e,f,g){var s,r,q,p,o=this,n=o.gc6()
if(n!=null){s=a.f
if(s>4096||a.r>256)o.Q=!0
r=n.f
q=n.hU(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a)
o.f=o.f+(n.f-r)
if(q>=0){p=A.d8(t.a.a(A.r($.m.memory).buffer),n.b,4)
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
return}}s=o.ch;(s==null?o.ch=A.kP(256):s).hW(a,b,c,d,e,f,g)},
fQ(a,b,c,d,e,f,g,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.gc6()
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
k=h.hV(q,p,o,n,s,m,b,d,e,f,g,l?null:c.a,a0,a1,a2,a3,a4)
i.f=i.f+(h.f-r)
if(k<0)return!1
if(!l){j=A.d8(t.a.a(A.r($.m.memory).buffer),h.b,4)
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
f3(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1){var s=this.gc6()
if(s==null||a1===0)return!1
if(s.hh(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1)<0)return!1;++this.r;++this.w
return!0},
dC(a,b,c,d,e,f,g,h,i,j,k){var s=this,r=s.as,q=r.D(0,a)
if(q==null)return null
if(q.b===b&&q.c===c&&q.d===d&&q.e===e&&q.f===f&&q.r===g&&q.w===h&&q.x===i&&q.y===j&&q.z===k){r.m(0,a,q)
return q.Q}s.ax=s.ax-q.as
s.d8(q.Q)
return null},
cc(a,b,c,d,e,f,g,h,i,a0,a1,a2){var s,r,q,p,o,n,m,l,k=this,j=96+a2.b*8
if(j>131072)return
s=k.as
r=s.$ti.i("a2<1>")
q=k.at
for(;;){if(!(k.ax+j>1048576||s.a>=256))break
p=new A.a2(s,r).gG(0)
if(!p.v())A.D(A.aU())
o=s.D(0,p.gC())
k.ax=k.ax-o.as
n=o.Q
if(k.ay!=null)B.a.l(q,n)
else{n=n.a
m=n.b
if(m!=null){$.m.free(m)
n.b=null}}}r=k.ay
r.toString
q=Math.max(1,a2.b)*2
n=new A.bf(q)
n.bh(q)
q=new A.au(n)
l=a2.b*2
if(n.gt().length<l)n.ap(l,0)
B.f.A(n.gt(),0,l,a2.a.gt())
q.b=a2.b
q.c=a2.c
q.d=a2.d
q.e=a2.e
q.f=a2.f
s.m(0,a,new A.c2(r,b,c,d,e,f,g,h,i,a0,a1,q,j))
k.ax+=j},
dJ(a,b){var s,r,q,p=this.bE,o=p.D(0,a)
if(o!=null){p.m(0,a,o)
return o.b}if(p.a>=512)p.D(0,new A.a2(p,p.$ti.i("a2<1>")).ga5(0))
s=this.fx
s.j(0)
A.iB(a,b,0.01,s)
r=s.e5()
q=this.ay
q.toString
p.m(0,a,new A.ah(q,r,t.e))
return r},
h5(a,b,c,d){var s,r,q,p,o=this.bE,n=o.D(0,a)
if(n!=null){o.m(0,a,n)
return n.b}s=A.cu(32,512)
A.lz(a,b,0.01,s,this,c,d)
r=s.e5()
for(q=o.$ti.i("a2<1>");o.a>=512;){p=new A.a2(o,q).gG(0)
if(!p.v())A.D(A.aU())
o.D(0,p.gC())}q=this.ay
q.toString
o.m(0,a,new A.ah(q,r,t.e))
return r},
fq(a){var s=this.bF,r=s.D(0,a)
if(r==null)return null
s.m(0,a,r)
return r.b},
gaW(){var s=this.CW
if(s==null){s=new A.bf(2048)
s.bh(2048)
s=this.CW=new A.au(s)}return s},
gbX(){var s=this.cx
if(s==null){s=new A.bf(2048)
s.bh(2048)
s=this.cx=new A.au(s)}return s},
gbs(){var s=this.cy
if(s==null){s=new A.bf(2048)
s.bh(2048)
s=this.cy=new A.au(s)}return s},
gdK(){var s,r,q=this.ry
if(q==null){q=new Float64Array(256)
s=new Float64Array(256)
r=new Float64Array(256)
q=this.ry=new A.id(this.rx,new A.bz(q),new A.bz(s),new A.bz(r),new A.bz(new Float64Array(256)))}return q},
fp(a,b,c,d){var s=this,r=s.p3,q=!1
if(a<r.length)if(r[a]===b){r=s.p4
if(!(a<r.length))return A.a(r,a)
if(r[a]===c){r=s.R8
if(!(a<r.length))return A.a(r,a)
r=r[a]===d}else r=q}else r=q
else r=q
if(r){r=s.p2
if(!(a<r.length))return A.a(r,a)
return r[a]}return null},
fO(a,b,c,d){var s,r,q
for(s=this.p3,r=this.p4,q=this.R8;s.length<=a;){B.a.l(s,null)
B.a.l(r,0/0)
B.a.l(q,0/0)}B.a.m(s,a,b)
B.a.m(r,a,c)
B.a.m(q,a,d)},
eW(a,b){var s,r,q,p
for(s=this.p2;s.length<=a;){r=Math.max(16,b)
B.a.l(s,new Float64Array(r))}q=s[a]
p=q.length
if(p<b){while(p<b)p*=2
q=new Float64Array(p)
B.a.m(s,a,q)}return q},
eY(a){var s,r,q,p,o
for(s=this.fy;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eX(a){var s,r,q,p,o
for(s=this.go;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
aq(a){var s,r,q
for(s=this.to;s.length<=a;){r=new A.bf(2048)
q=$.m!=null
if(q)r.b=A.aN(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.au(r))}s=s[a]
s.j(0)
return s},
eU(a){var s,r,q,p,o
for(s=this.id;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eT(a){var s,r,q,p,o
for(s=this.k1;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eV(a){var s,r,q,p,o
for(s=this.k2;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eS(a){var s,r,q,p,o
for(s=this.k4;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
dh(a){var s
for(s=this.ok;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
eQ(a){var s,r,q,p,o
for(s=this.x1;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eP(a){var s,r,q,p,o
for(s=this.x2;s.length<=a;){r=new Float32Array(512)
q=new Float32Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a8(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eR(a){var s,r,q
for(s=this.xr;s.length<=a;){r=new A.bf(2048)
q=$.m!=null
if(q)r.b=A.aN(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.au(r))}return s[a]},
eO(a){var s,r,q
for(s=this.y1;s.length<=a;){r=new A.bf(2048)
q=$.m!=null
if(q)r.b=A.aN(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.au(r))}return s[a]},
fT(){var s,r,q,p,o
for(s=this.cv,r=new A.aq(s,s.r,s.e,s.$ti.i("aq<2>"));r.v();){q=r.d.b
if(q.a&&q.c!=null){p=$.m
p.toString
o=q.c
o.toString
p.free(o)
q.c=null}}s.j(0)},
fM(a){var s,r,q,p,o=this.ed++
for(s=this.hy;r=s.length,r<=o;){r=new Float64Array(0)
B.a.l(s,new A.dC(r,new Int32Array(0)))}if(!(o>=0))return A.a(s,o)
q=s[o]
q.c=++this.hz
if(q.b.length<a){p=Math.max(16,a)
q.a=new Float64Array(p*6)
q.b=new Int32Array(p)}return q},
cH(a){var s=this,r=a.a,q=s.p3
B.a.aB(q,0,q.length,null)
s.as.bd(0,new A.fG(s,r))
s.bE.bd(0,new A.fH(r))
s.bF.bd(0,new A.fI(r))
s.cv.bd(0,new A.fJ(r))},
eo(){var s,r,q,p=this,o=p.p3
B.a.aB(o,0,o.length,null)
p.d9()
for(o=p.as,s=new A.aq(o,o.r,o.e,o.$ti.i("aq<2>"));s.v();){r=s.d.Q.a
q=r.b
if(q!=null){$.m.free(q)
r.b=null}}o.j(0)
p.ax=0
p.bE.j(0)
p.bF.j(0)
p.fT()},
a3(){var s,r,q,p,o,n,m=this
m.eo()
s=m.b_
if(s!=null)s.a3()
m.b_=null
s=m.y
if(s!=null)s.hY()
m.y=null
s=m.CW
if(s!=null)s.a.a3()
s=m.cx
if(s!=null)s.a.a3()
s=m.cy
if(s!=null)s.a.a3()
m.CW=m.cx=m.cy=null
for(s=m.xr,r=s.length,q=0;q<s.length;s.length===r||(0,A.O)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.m.free(o)
p.b=null}}for(r=m.y1,p=r.length,q=0;q<r.length;r.length===p||(0,A.O)(r),++q){o=r[q].a
n=o.b
if(n!=null){$.m.free(n)
o.b=null}}B.a.j(s)
B.a.j(r)
B.a.j(m.x1)
B.a.j(m.x2)
for(s=m.to,r=s.length,q=0;q<s.length;s.length===r||(0,A.O)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.m.free(o)
p.b=null}}B.a.j(s)
m.dz()
m.ch=null},
es(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.b9=0
if(a){i.bD=0
i.Q=!1}s=i.y
if(s!=null)r=a||s.e>65536||s.c>8192||s.d>512
else r=!1
if(r){if(s.e>65536){$.m.fl_dense_trim(s.a,65536)
s.e=0}if(s.c>8192){$.m.free(s.r)
$.m.free(s.w)
s.w=s.r=s.c=0}if(s.d>512){$.m.free(s.x)
$.m.free(s.y)
s.y=s.x=s.d=0}if(s.Q>2048){$.m.free(s.z)
s.Q=s.z=0}}if(a){r=i.b_
if(r!=null)r.a3()
i.b_=null
i.dz()
B.a.j(i.fy)
B.a.j(i.go)
B.a.j(i.id)
B.a.j(i.k1)
B.a.j(i.k2)
r=i.k3
if(r!=null)r.P(!0)
B.a.j(i.k4)
B.a.j(i.p2)
B.a.j(i.p3)
B.a.j(i.p4)
B.a.j(i.R8)
B.a.j(i.ok)
B.a.j(i.p1)
B.a.j(i.ec)
i.ry=null}else{for(r=i.y2,q=t.a,p=0;o=r.length,p<o;++p){n=r[p]
if(n!=null)if(p<5){o=n.c
if(o!=null){m=q.a(A.r($.m.memory).buffer)
l=n.b
o=new Uint32Array(m,o,l)}else{o=n.d
o.toString}o=o.length>262144}else o=!0
else o=!1
if(o){if(n.a&&n.c!=null){o=$.m
o.toString
m=n.c
m.toString
o.free(m)
n.c=null}B.a.m(r,p,null)}}if(o>5)B.a.sp(r,5)
r=i.fy
q=r.length
B.a.aO(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].ak()
r=i.go
q=r.length
B.a.aO(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].ak()
r=i.id
q=r.length
B.a.aO(r,Math.min(2,q),q)
q=i.k1
r=q.length
B.a.aO(q,Math.min(2,r),r)
r=i.k2
q=r.length
B.a.aO(r,Math.min(2,q),q)
q=i.k3
if(q!=null)q.P(!1)
r=i.k4
q=r.length
B.a.aO(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].ak()
r=i.p2
q=r.length
B.a.aO(r,Math.min(2,q),q)
q=i.p3
B.a.aB(q,0,q.length,null)
for(p=0;p<r.length;++p)if(r[p].length>4096)B.a.m(r,p,new Float64Array(64))
r=i.ry
if(r!=null){r.b.ak()
r.c.ak()
r.d.ak()
r.e.ak()
r=r.f
if(r!=null)r.ak()}}i.db.P(a)
i.dx.P(a)
i.dy.P(a)
i.fr.P(a)
i.fx.P(a)
for(r=i.id,p=0;p<r.length;++p)r[p].P(a)
for(r=i.k1,p=0;p<r.length;++p)r[p].P(a)
for(r=i.k2,p=0;p<r.length;++p)r[p].P(a)
if(a){for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k){o=r[k].a
m=o.b
if(m!=null){$.m.free(m)
o.b=null}}B.a.j(r)}else for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.O)(r),++k)r[k].ak()
r=i.CW
if(r!=null)r.P(a)
r=i.cx
if(r!=null)r.P(a)
r=i.cy
if(r!=null)r.P(a)
for(r=i.x1,p=0;p<r.length;++p)r[p].P(a)
for(r=i.x2,p=0;p<r.length;++p)r[p].P(a)
for(r=i.xr,p=0;p<r.length;++p)r[p].P(a)
for(r=i.y1,p=0;p<r.length;++p)r[p].P(a)
if(a)i.ch=null
else{r=i.ch
if(r!=null){r.r=0
r.ok=!1
r.fy=-1
r.fx=0
q=r.a
j=Math.max(q,2048)
if(r.b.length>j){o=new Int32Array(q)
B.f.aB(o,0,q,-1)
r.b=o}if(r.c.length>32768){r.c=new Int32Array(8192)
r.d=new Int32Array(8192)
r.e=new Int32Array(8192)
r.f=new Int32Array(8192)}if(r.w.length>131072){r.w=new Int32Array(0)
r.x=null
r.Q=0
r.as=!1}}}i.RG.P(a)},
i8(){return this.es(!1)},
dz(){var s,r,q,p,o,n
for(s=this.y2,r=s.length,q=0;q<s.length;s.length===r||(0,A.O)(s),++q){p=s[q]
if(p!=null)if(p.a&&p.c!=null){o=$.m
o.toString
n=p.c
n.toString
o.free(n)
p.c=null}}B.a.j(s)},
aw(a,b){var s,r,q
if(b>this.b9)this.b9=b
s=this.y2
if(s.length<=a)B.a.sp(s,a+1)
if(!(a<s.length))return A.a(s,a)
r=s[a]
if(r==null){q=A.fw(b)
B.a.m(s,a,q)
return q}if(r.gt().length<b)r.ap(b,0)
return r},
dH(a){var s
for(s=this.ec;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
sfV(a){this.ay=t.g_.a(a)},
sd_(a){this.aK=t.cw.a(a)}}
A.fG.prototype={
$2(a,b){var s
A.b6(a)
t.az.a(b)
if(b.a!==this.b)return!1
s=this.a
s.ax=s.ax-b.as
s.d8(b.Q)
return!0},
$S:22}
A.fH.prototype={
$2(a,b){A.b6(a)
return t.e.a(b).a===this.a},
$S:23}
A.fI.prototype={
$2(a,b){A.b6(a)
return t.b_.a(b).a===this.a},
$S:24}
A.fJ.prototype={
$2(a,b){t.cK.a(a)
t.dL.a(b)
if(b.a!==this.a)return!1
b.b.a3()
return!0},
$S:25}
A.dC.prototype={}
A.ah.prototype={}
A.c2.prototype={}
A.iy.prototype={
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
if(typeof p!=="number")return A.l(p)
p=q.$1((a>>>16&255)*(255-p))
if(typeof p!=="number")return p.av()
m=q.$1(f.x*h)
if(typeof m!=="number")return A.l(m)
m=q.$1((a>>>8&255)*(255-m))
if(typeof m!=="number")return m.av()
g=q.$1(f.y*h)
if(typeof g!=="number")return A.l(g)
g=q.$1((a&255)*(255-g))
if(typeof g!=="number")return A.l(g)
return(a&4278190080|p<<16|m<<8|g)>>>0},
$S:26}
A.iJ.prototype={
$2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0.j(0)
s=a.b
s.j(0)
r=a.c
A.iB(a1.a,r,a.d,a0)
q=a.e
p=a.f
o=a.r
n=a.w
m=a.x
l=a.y
s.ae(a0,q,p,o,n,m,l)
k=a.z
j=a.Q
i=a.as
h=a.at
g=a.ax
k.aU(s,!1,a2,j,i,h,g)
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
A.ow(a0,e,a.ay,d,k.gdK())
s.j(0)
s.ae(d,q,p,o,n,m,l)
c=k.aq(3)
b=k.aq(4)
k.aU(s,!1,c,j,i,h,g)
a2.aS(b)
A.dk(b,c,a2,e>0?2:3)},
$S:27}
A.iI.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=A.e1(a),j=l.d,i=l.b,h=l.c,g=l.a.a
if(k)A.f2(a,i,g,h,!1,b,j,l.e+1)
else{k=g.a
s=k[0]
r=k[1]
q=k[2]
p=k[3]
o=k[4]
n=k[5]
m=j.dy
m.j(0)
A.bu(a,i,s,r,q,p,o,n,0.0625,m,j,0,0)
h=h.a
j.aU(m,!1,b,h[0],h[1],h[2],h[3])}},
$S:28}
A.d.prototype={
dV(a){var s,r,q=this.a
if(q==null){a.a+="$"
return}q.dV(a)
s=this.b
if(A.o(s))a.a+="["+A.B(s)+"]"
else{r="."+A.B(s)
a.a+=r}},
u(a){var s,r=new A.cw("")
this.dV(r)
s=r.a
return s.charCodeAt(0)==0?s:s}}
A.bG.prototype={
ge0(){var s,r,q=this,p=q.r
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
q=p.hJ(s,r)
p.Q!==$&&A.P()
p.Q=q
o=q}return o},
gei(){var s,r=this,q=r.as
if(q===$){s=B.a.an(r.w,new A.hn())
r.as!==$&&A.P()
r.as=s
q=s}return q},
e2(a,b){var s,r,q=this
if(q.gB())return 0
if(a<=0||b<=1||b>8192)return a
s=q.ay
if(s==null||q.ax!==b){q.ax=b
s=q.ay=q.f4(b)}r=s.length
if(a<r){if(!(a>=0))return A.a(s,a)
r=s[a]}else r=a
return r},
f4(a){var s,r,q,p,o=new Uint8Array(a)
if(0>=a)return A.a(o,0)
o[0]=1
s=this.d
s===$&&A.ac()
A.lD(this,o,s,a,0,1,0,a)
r=new Uint16Array(a)
for(q=0,p=0;p<a;++p){if(o[p]!==0)q=p
if(!(p<a))return A.a(r,p)
r[p]=q}return r},
bb(a,b,c,d){return B.a.af(this.w,new A.ho(a,b,d,c))},
hJ(a,b){return this.bb(a,b,!1,!0)},
ab(a,b){var s=this,r="Composition exceeds command budget (200000)",q=s.x+=a,p=s.at
if(p!=null){B.a.m(p,0,p[0]+a)
if(p[0]>2e5)s.k(b,r)}else if(q>2e5)s.k(b,r)},
k(a,b){return A.D(new A.fX(b+" at "+a.u(0),null,null))},
au(a,b,c){if(!t.P.b(b))this.k(c,"Expected object")
return b},
cG(a,b,c){var s
if(typeof a!="number"||!isFinite(a)){A:{if(A.o(c)){s=new A.d(b,c)
break A}if(typeof c=="string"){s=new A.d(b,c)
break A}s=b
break A}this.k(s,"Expected finite number")}return a},
X(a,b){return this.cG(a,b,null)},
bM(a,b,c){var s,r=this.cG(a,b,c)
if(Math.abs(r)>34028234663852886e22){A:{if(A.o(c)){s=new A.d(b,c)
break A}s=b
break A}this.k(s,"Number exceeds float32 range")}return r},
bL(a,b){return this.bM(a,b,null)},
S(a,b,c){var s,r
t.P.a(a)
t.G.a(c)
for(s=a.gai(),s=s.gG(s);s.v();){r=s.gC()
if(!c.bC(0,r))this.k(new A.d(b,r),"Unsupported field")}},
ex(a,b,c){t.P.a(a)
if(a.h(0,b)!=null&&!J.k(a.h(0,b),0)&&!J.k(a.h(0,b),!1))this.k(new A.d(c,b),"Unsupported nonzero "+b)},
e6(g6,g7,g8,g9,h0,h1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2=this,f3=null,f4="ip",f5="op",f6="fr",f7="Expected object",f8="layers",f9="hasMask",g0="tp",g1="td",g2="masksProperties",g3="shapes",g4="refId",g5=t.P
g5.a(g6)
t.cq.a(g7)
t.G.a(h0)
t.g7.a(h1)
t.eg.a(g8)
if(g9==null){s=$.kB()
A.mY(g6)
s=s.a.get(g6)}else s=g9
r=s!==!1
f2.at=g8==null?A.f([1],t.X):g8
f2.S(g6,B.j,B.aD)
f2.ex(g6,"ddd",B.j)
for(s=["fonts","chars","slots","props"],q=s.length,p=t.j,o=0;o<q;++o){n=s[o]
m=g6.h(0,n)
l=!1
if(m!=null)if(!(p.b(m)&&J.fb(m)))l=!(m instanceof A.A&&m.gN(m))
if(l)f2.k(new A.d(B.j,n),"Unsupported "+n)}f2.b=f2.X(g6.h(0,"w"),new A.d(B.j,"w"))
f2.c=f2.X(g6.h(0,"h"),new A.d(B.j,"h"))
f2.d=f2.X(g6.h(0,f4),new A.d(B.j,f4))
f2.e=f2.X(g6.h(0,f5),new A.d(B.j,f5))
s=f2.f=f2.X(g6.h(0,f6),new A.d(B.j,f6))
k=f2.e-f2.d
if(f2.b<=0||f2.c<=0||s<0.001||s>1e4||k<=0||k>36e3)f2.k(B.j,"Invalid bounds/timing")
s=g7==null
j=s?A.R(t.N,g5):g7
if(s)for(s=["assets","comps"],q=s.length,o=0;o<q;++o){i=s[o]
h=g6.h(0,i)
if(h==null)h=[]
if(!p.b(h))f2.k(new A.d(B.j,i),"Expected asset definitions")
for(l=J.bT(h);l.v();){g=l.gC()
if(!g5.b(g))f2.k(new A.d(B.j,i),f7)
f=g.h(0,"id")
if(typeof f!="string")f2.k(new A.d(B.j,i),"Expected asset id")
j.m(0,f,g)}}e=g6.h(0,f8)
if(!p.b(e))f2.k(B.n,"Expected layers")
d=h1==null?A.R(t.gi,t.I):h1
c=new A.ia(f2,e,new A.ai(t.gt),new A.bI(t.ai))
s=t.S
q=t.C
b=A.R(s,q)
a=A.R(q,s)
s=A.f([],t.f)
a0=new A.ht(f2,s)
a1=A.R(q,t.eG)
for(q=J.V(e),l=f2.w,a2=t.n,a3=t.r,a4=t.V,a5=t.c2,a6=f2.a,a7=t.N,a8=t.z,a9=0;a9<q.gp(e);++a9){b0=new A.d(B.n,a9)
f2.ab(1,b0)
b1=q.h(e,a9)
if(!g5.b(b1))f2.k(b0,f7)
f2.S(b1,b0,B.aC)
b2=b1.h(0,"bm")
if(b2==null)b3=0
else b3=A.o(b2)?b2:f3
if(b3==null||b3<0||b3>16)f2.k(new A.d(b0,"bm"),"Blend mode "+A.B(b1.h(0,"bm")))
for(b2=["ddd","ao"],b4=b2.length,o=0;o<b4;++o)f2.ex(b1,b2[o],b0)
if(b1.h(0,f9)!=null&&!A.aP(b1.h(0,f9))&&!J.k(b1.h(0,f9),0)&&!J.k(b1.h(0,f9),1))f2.k(new A.d(b0,f9),"Expected boolean hasMask")
b2=b1.h(0,"tt")
if(b2==null)b5=0
else b5=A.o(b2)?b2:f3
if(b5==null||b5<0||b5>4)f2.k(new A.d(b0,"tt"),"Matte type")
if(b1.h(0,g0)!=null&&!J.k(b1.h(0,g0),0)){b2=!0
if(b5!==0)if(a9!==0){b2=b1.h(0,g0)
b4=a9-1
b6=J.x(q.h(e,b4),"ind")
b2=!J.k(b2,b6==null?b4:b6)}if(b2)f2.k(new A.d(b0,g0),"Unsupported nonzero tp")}if(b1.h(0,g1)!=null&&!J.k(b1.h(0,g1),0)&&!J.k(b1.h(0,g1),1))f2.k(new A.d(b0,g1),"Matte source flag")
b7=f2.f5(b1.h(0,g2),new A.d(b0,g2))
if(r){g5.a(b1)
a0.he(b1,p.a(p.b(b1.h(0,g3))?b1.h(0,g3):B.B),b0,s)}b2=b1.h(0,"sr")
if(b2==null)b2=1
b8=f2.X(b2,new A.d(b0,"sr"))
if(b8===0)f2.k(new A.d(b0,"sr"),"Invalid zero time stretch")
b9=b1.h(0,"ty")
b2=J.aF(b9)
if(!b2.H(b9,4)&&!b2.H(b9,3)&&!b2.H(b9,0)&&!b2.H(b9,1))f2.k(new A.d(b0,"ty"),"Layer type "+A.B(b9))
c0=f2.fc(b1.h(0,"ef"),new A.d(b0,"ef"),e)
c1=c0.a
c2=c0.b
c3=f2.fv(b1.h(0,"sy"),new A.d(b0,"sy"))
if(c3!=null&&c1!=null)f2.k(new A.d(b0,"ef"),"Fill with Inner Shadow")
b4=c2==null
b6=!b4
if(b6)c4=!b2.H(b9,4)||b5!==0||b3!==0
else c4=!1
if(c4)f2.k(c2.b,"Set Matte requires a normal shape layer without a track matte")
c5=f2.dP(b1.h(0,"ks"),new A.d(b0,"ks"))
if(b2.H(b9,4))c6=f2.ft(b1.h(0,g3),new A.d(b0,g3),c)
else if(b2.H(b9,1)){c4=b1.h(0,"sw")
if(c4==null)c4=0
c7=f2.X(c4,new A.d(b0,"sw"))
c4=b1.h(0,"sh")
if(c4==null)c4=0
c8=f2.X(c4,new A.d(b0,"sh"))
c9=b1.h(0,"sc")
if(typeof c9!="string"||!B.p.eG(c9,"#"))f2.k(new A.d(b0,"sc"),"Invalid solid color")
d0=A.px(B.p.eJ(c9,1),16)
c4=B.b.J(d0,16)
d1=B.b.J(d0,8)
d2=new Float32Array(A.aO(A.f([c7*0.5,c8*0.5],a2)))
d3=$.ck()
d4=new A.aK(!1,!1,new A.S(d2,f3,!1,d3,!1),new A.S(new Float32Array(A.aO(A.f([c7,c8],a2))),f3,!1,d3,!1),new A.S(new Float32Array(A.aO(A.f([0],a2))),f3,!1,d3,!1))
d5=new A.S(new Float32Array(A.aO(A.f([(c4&255)/255,(d1&255)/255,(d0&255)/255],a2))),f3,!1,d3,!1)
d5.f=!0
d6=$.f6()
d7=$.f8()
d3=A.f([d4],a3)
d1=A.f([d4],a3)
d3=A.f([new A.aD(d3,d5,d6,d7,!1,!1,1,1,4,f3,f3)],a4)
c4=$.f9()
c6=A.k0(d1,d3,new A.cb(c4,c4,$.f7(),$.cl(),d6,f3,f3,f3,f3))}else c6=f3
if(b2.H(b9,0)){f=b1.h(0,g4)
d8=j.h(0,f)
if(typeof f!="string"||d8==null||!p.b(d8.h(0,f8)))f2.k(new A.d(b0,g4),"Missing precomposition")
if(h0.bC(0,f))f2.k(new A.d(b0,g4),"Cyclic precomposition")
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
e5=new A.dP([f,d9,e0,e1,e3])
e6=d.h(0,e5)
if(e6==null){e6=A.jZ(a6)
b2=A.nb(["w",d9,"h",e0,"ip",e1,"op",e3,"fr",f2.f,"layers",d8.h(0,f8)],a7,a8)
c4=A.nc(a7)
c4.am(0,h0)
c4.l(0,f)
e6.e6(b2,j,f2.at,r,c4,d)
d.m(0,e5,e6)
f2.x=f2.x+e6.x
e7=e6}else{f2.ab(e6.x,new A.d(b0,g4))
e7=new A.eP(new A.ai(a5)).cQ(e6)}f2.y=B.A.cP(f2.y,e7.y)}else e7=f3
e8=b1.h(0,"tm")!=null?f2.L(b1.h(0,"tm"),new A.d(b0,"tm"),1,A.f([0],a2)):f3
b2=b1.h(0,f4)
if(b2==null)b2=f2.d
b2=f2.X(b2,new A.d(b0,f4))
c4=b1.h(0,f5)
if(c4==null)c4=f2.e
c4=f2.X(c4,new A.d(b0,f5))
d1=J.k(b1.h(0,"hd"),!0)
d2=b1.h(0,"st")
if(d2==null)d2=0
d2=f2.X(d2,new A.d(b0,"st"))
e9=A.ll(c5,c6,b2,c4,d1,b3,e7,c1,c3,b7,b4?b5:1,d2,b8,e8,b6)
if(b6)a1.m(0,e9,c2)
B.a.l(l,e9)
b2=b1.h(0,"ind")
if(b2==null)f=a9
else f=A.o(b2)?b2:f3
if(f==null||b.aH(f))f2.k(new A.d(b0,"ind"),"Invalid/duplicate layer id")
b.m(0,f,e9)
f0=b1.h(0,"parent")
if(f0!=null){f1=A.o(f0)?f0:f3
if(f1==null)f2.k(new A.d(b0,"parent"),"Invalid parent id")
a.m(0,e9,f1)}}f2.fz(e,b,a1)
f2.fA(b,a)
f2.fL()},
hj(a){var s=null
return this.e6(a,s,s,s,B.aI,s)},
f5(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="pt"
if(a==null)return g
if(!t.j.b(a))h.k(b,"Expected list")
s=J.V(a)
if(s.gN(a))return g
r=A.f([],t.bF)
for(q=t.n,p=t.P,o=0;o<s.gp(a);++o){n=new A.d(b,o)
m=s.h(a,o)
if(!p.b(m))h.k(n,"Expected object")
h.S(m,n,B.aB)
l=J.k(m.h(0,"inv"),!0)
k=A.is(m.h(0,"mode"))
if(k==null)k="a"
if(!B.aJ.bC(0,k))h.k(new A.d(n,"mode"),"Unsupported mask mode "+k)
if(m.h(0,f)==null)h.k(new A.d(n,f),"Missing mask path")
j=h.ds(m.h(0,f),new A.d(n,f))
i=m.h(0,"o")!=null?h.L(m.h(0,"o"),new A.d(n,"o"),1,A.f([100],q)):new A.S(new Float32Array(A.aO(A.f([100],q))),g,!1,$.ck(),!1)
B.a.l(r,new A.af(j,k,i,l,m.h(0,"x")!=null?h.L(m.h(0,"x"),new A.d(n,"x"),1,A.f([0],q)):g))}return r},
fz(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this
t.j.a(a)
t.x.a(b)
t.aj.a(c)
for(s=i.w,r=0;r<s.length;++r){q=s[r]
if(q.y!==0&&!q.ax){if(r===0)i.k(new A.d(new A.d(B.n,r),"tt"),"Missing preceding matte source")
p=r-1
if(!(p>=0&&p<s.length))return A.a(s,p)
o=s[p]
if(o.y!==0)i.k(new A.d(new A.d(B.n,r),"tt"),"Chained matte")
q.ay=o
o.ch=!0
i.ab(4,new A.d(new A.d(B.n,r),"tt"))}}for(p=new A.be(c,A.p(c).i("be<1,2>")).gG(0);p.v();){n=p.d
m=n.a
l=n.b
k=l.b
o=b.h(0,l.a)
j=!0
if(o!=null)if(o.b!=null)if(!o.e)j=o!==m&&o.y!==0
if(j)i.k(k,"Set Matte requires a visible shape source without its own matte")
m.ay=o
i.ab(4,k)}for(p=J.V(a),r=0;r<s.length;++r){if(J.k(J.x(p.h(a,r),"td"),1)){if(!(r<s.length))return A.a(s,r)
j=!s[r].ch}else j=!1
if(j)i.k(new A.d(new A.d(B.n,r),"td"),"Unpaired matte source")}},
fA(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.x.a(a)
t.gq.a(b)
s=new A.ai(t.fU)
for(r=new A.be(b,A.p(b).i("be<1,2>")).gG(0);r.v();){q=r.d
p=q.b
o=a.h(0,p)
if(o==null)h.k(B.n,"Missing parent "+p)
q.a.db=o
o.CW=!0
p=s.h(0,o)
n=(p==null?0:p)+1
s.m(0,o,n)
if(n>=2)h.z=!0}for(r=h.w,p=r.length,m=t.C,l=0;l<r.length;r.length===p||(0,A.O)(r),++l){k=r[l]
j=A.kV(m)
for(i=k;i!=null;i=i.db)if(!j.l(0,i))h.k(B.n,"Cyclic parenting")}},
fL(){var s,r,q
for(s=this.w,r=s.length-1;r>=0;--r){if(!(r<s.length))return A.a(s,r)
q=s[r]
if(q.e){q.ay=q.at=q.as=q.z=q.f=q.b=null
if(!q.CW&&!q.ch)B.a.hZ(s,r)}}for(r=0;r<s.length;++r)s[r].cx=r},
al(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.w,r=s.length-1,q=null;r>=0;--r){if(!(r<s.length))return A.a(s,r)
p=s[r]
if(!p.ch){if(!p.e)o=(p.b!=null||p.f!=null)&&a>=p.c&&a<p.d
else o=!1
o=!o}else o=!0
if(o)continue
o=p.a.e.n(a)
if(0>=o.length)return A.a(o,0)
if(B.c.O(B.b.F(B.c.K(255*A.b7(o[0])/100),0,255)*p.b1(a)/255)===0)continue
n=p.ay
m=p.al(a)
if(m==null)continue
if(n!=null){o=p.y
l=o===2||o===4
if(!n.e)o=(n.b!=null||n.f!=null)&&a>=n.c&&a<n.d
else o=!1
if(o){o=n.a.e.n(a)
if(0>=o.length)return A.a(o,0)
k=B.c.O(B.b.F(B.c.K(255*A.b7(o[0])/100),0,255)*n.b1(a)/255)>0}else k=!1
if(!k){if(!l)continue}else if(!l){j=n.al(a)
if(j==null)continue
m=m.bO(j)
if(m.a>=m.c||m.b>=m.d)continue}}q=A.cO(q,m)}if(q==null)return null
i=q.bO(this.ge0())
return i.gN(0)?null:i},
dP(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h="p",g=a==null?A.R(t.N,t.z):i.au(0,a,b)
i.S(g,b,B.aP)
for(s=["rx","ry","rz","or"],r=s.length,q=0;q<r;++q){p=s[q]
if(g.h(0,p)!=null)i.k(new A.d(b,p),"3D transform")}s=t.n
o=i.L(g.h(0,"sk"),new A.d(b,"sk"),1,A.f([0],s))
n=i.L(g.h(0,"sa"),new A.d(b,"sa"),1,A.f([0],s))
m=g.h(0,h)
if(m instanceof A.A&&J.k(m.h(0,"s"),!0)){l=i.au(0,m,new A.d(b,h))
i.S(l,new A.d(b,h),B.aF)
k=i.L(l.h(0,"x"),new A.d(new A.d(b,h),"x"),1,A.f([0],s))
j=i.L(l.h(0,"y"),new A.d(new A.d(b,h),"y"),1,A.f([0],s))
m=null}else{k=null
j=null}return A.k3(i.aG(g.h(0,"a"),new A.d(b,"a"),2,A.f([0,0],s),!0),i.aG(m,new A.d(b,h),2,A.f([0,0],s),!0),i.ha(g.h(0,"s"),new A.d(b,"s"),2,A.f([100,100],s),100),i.L(g.h(0,"r"),new A.d(b,"r"),1,A.f([0],s)),i.L(g.h(0,"o"),new A.d(b,"o"),1,A.f([100],s)),k,j,o,n)},
fc(b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5="Expected object",a6="ty",a7="mn",a8="en",a9="ef",b0=t.j
b0.a(b3)
if(b1==null)return B.at
if(!b0.b(b1))a4.k(b2,"Expected effects array")
for(s=J.bw(b3),r=t.n,q=t.P,p=null,o=null,n=0;m=J.V(b1),n<m.gp(b1);++n){l=new A.d(b2,n)
m=m.h(b1,n)
if(!q.b(m))a4.k(new A.d(b2,n),a5)
a4.S(m,l,B.aL)
k=J.k(m.h(0,a6),21)&&J.k(m.h(0,a7),"ADBE Fill")
j=J.k(m.h(0,a6),28)&&J.k(m.h(0,a7),"ADBE Set Matte3")
i=J.k(m.h(0,a6),5)&&J.k(m.h(0,a7),"ADBE Layer Control")
h=!k
if(h&&!j&&!i)a4.k(l,"Unsupported visual effect")
if(J.k(m.h(0,a8),0)||J.k(m.h(0,a8),!1))continue
if(m.h(0,a8)!=null&&!J.k(m.h(0,a8),1)&&!J.k(m.h(0,a8),!0))a4.k(new A.d(l,a8),"Invalid effect enabled flag")
if(!h||j){if(p!=null||o!=null)a4.k(l,"Multiple visual effects")
g=k?B.X:B.Z
f=m.h(0,a9)
if(!b0.b(f)||J.ad(f)!==g.length)a4.k(new A.d(l,a9),"Invalid effect parameters")
e=new A.ha(a4,l,f,g)
d=new A.hb(a4,e,l)
if(k){for(m=[0,1,3,4,5],h=m.length,c=0;c<h;++c)d.$2(m[c],0)
p=new A.eO(e.$2$dimensions(2,3),e.$1(6))}else{for(m=[B.ao,B.ap,B.aq,B.ar,B.as],h=m.length,c=0;c<h;++c){b=m[c]
d.$2(b.a,b.b)}a=e.$1(0)
m=a.n(0)
if(0>=m.length)return A.a(m,0)
a0=m[0]
a1=new A.d(new A.d(new A.d(l,a9),0),"v")
if(a.a==null||a0<=0||a0!==B.c.ep(a0))a4.k(a1,"Expected a static layer index")
o=new A.U(B.c.K(a0),a1)}continue}a2=m.h(0,a9)
if(!b0.b(a2)||J.ad(a2)!==1)a4.k(l,"Invalid layer control")
m=J.kE(a2)
if(!q.b(m))a4.k(new A.d(new A.d(l,a9),0),a5)
a4.S(m,new A.d(new A.d(l,a9),0),B.E)
if(!J.k(m.h(0,a6),10)||!J.k(m.h(0,a7),"ADBE Layer Control-0001"))a4.k(l,"Unsupported effect control")
a=a4.L(m.h(0,"v"),new A.d(new A.d(new A.d(l,a9),0),"v"),1,A.f([0],r))
a3=a.a
if(a3==null)a3=a.b.e
for(m=a3.length,c=0;c<m;++c){a0=a3[c]
if(a0===B.c.ep(a0))h=a0!==0&&!s.an(b3,new A.h9(a0))
else h=!0
if(h)a4.k(l,"Missing layer control target")}}return new A.U(p,o)},
fv(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a!=null)s=t.j.b(a)&&J.fb(a)
else s=!0
if(s)return null
if(!t.j.b(a)||J.ad(a)!==1)d.k(b,"Expected one Inner Shadow style")
r=new A.d(b,0)
q=d.au(0,J.kE(a),r)
if(!J.k(q.h(0,"ty"),2))d.k(new A.d(r,"ty"),"Unsupported layer style")
d.S(q,r,B.az)
p=new A.hg(d,q,r)
for(s=["s","ch","no"],o=s.length,n=0;n<o;++n){m=s[n]
if(!J.k(p.$2(m,0),0))d.k(new A.d(r,m),"Unsupported Inner Shadow parameter")}if(!J.k(p.$2("bm",1),1))d.k(new A.d(r,"bm"),"Inner Shadow requires Multiply")
l=d.L(q.h(0,"c"),new A.d(r,"c"),3,A.f([0,0,0],t.n))
if(l.a==null)d.k(new A.d(r,"c"),"Animated Inner Shadow")
k=l.n(0)
s=p.$2("o",100)
if(typeof s!=="number")return s.M()
j=B.b.F(B.c.O(s*255/100),0,255)
s=p.$2("a",0)
if(typeof s!=="number")return s.a1()
i=B.c.a1(s,360)*3.141592653589793/180
h=p.$2("d",0)
if(h<0)d.k(new A.d(r,"d"),"Negative Inner Shadow distance")
if(h===0||j===0)return null
s=Math.cos(i)
o=Math.sin(i)
g=k.length
if(0>=g)return A.a(k,0)
f=B.b.F(B.c.O(k[0]*255),0,255)
if(1>=g)return A.a(k,1)
e=B.b.F(B.c.O(k[1]*255),0,255)
if(2>=g)return A.a(k,2)
return A.lk(-s*h,o*h,(j<<24|f<<16|e<<8|B.b.F(B.c.O(k[2]*255),0,255))>>>0)},
ds(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=c.b=null
c.c=!1
s=this.hb(a,b,-1,A.f([],t.n),new A.hh(c),new A.hi(c,this,a))
r=A.f([],t.hg)
q=s.b
if(q!=null&&c.c){p=c.a
p.toString
o=q.a.length
n=A.aV(o,!1,!1,t.y)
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
B.a.l(r,new A.U(e,d))}}this.ab(s.gbe()/6|0,b)
p=c.b
return new A.an(s,p!==!1,r,!1)},
dg(d8,d9,e0,e1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this,d3=null,d4="d",d5="Path direction",d6="ks",d7="r"
if(e1>64)d2.k(d9,"Shape group nesting exceeds 64")
if(!t.j.b(d8))d2.k(d9,"Expected shape list")
s=t.r
r=A.f([],s)
q=A.f([],t.V)
for(p=t.P,o=t.aT,n=t.eU,m=n.i("n.E"),l=t.n,k=t.t,j=t.S,i=t.D,h=t.fq,g=t.bs,f=t.fP,e=e1+1,d=d3,c=0;b=J.V(d8),c<b.gp(d8);++c){a=new A.d(d9,c)
d2.ab(1,a)
a0=b.h(d8,c)
if(!p.b(a0))d2.k(a,"Expected object")
a1=a0.h(0,"ty")
a2=a0.h(0,"bm")
if(a2==null)a3=0
else a3=A.o(a2)?a2:d3
if(a3==null||a3<0||a3>16)d2.k(new A.d(a,"bm"),"Blend mode "+A.B(a0.h(0,"bm")))
a4=J.k(a0.h(0,"hd"),!0)
switch(a1){case"tr":if(d!=null||c!==b.gp(d8)-1)d2.k(a,"Transform must be last and unique")
d=d2.dP(a0,a)
break
case"gr":d2.S(a0,a,B.aE)
a5=d2.dg(a0.h(0,"it"),new A.d(a,"it"),e0,e)
if(!a4){B.a.l(r,a5)
B.a.l(q,a5)}break
case"sh":d2.S(a0,a,B.aG)
if(a0.h(0,d4)!=null&&!J.k(a0.h(0,d4),1)&&!J.k(a0.h(0,d4),2)&&!J.k(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
if(a0.h(0,d6)==null)d2.k(new A.d(a,d6),"Missing path data")
a6=e0.cO(a0.h(0,d6),new A.d(a,d6))
if(J.k(a0.h(0,d4),3)&&!a6.w)a6=new A.an(a6.e,a6.f,a6.r,!0)
if(!a4)B.a.l(r,new A.M(a6))
break
case"rc":case"el":d2.S(a0,a,B.aM)
if(a0.h(0,d4)!=null&&!J.k(a0.h(0,d4),1)&&!J.k(a0.h(0,d4),2)&&!J.k(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
a7=d2.aG(a0.h(0,"p"),new A.d(a,"p"),2,A.f([0,0],l),!0)
a8=d2.aG(a0.h(0,"s"),new A.d(a,"s"),2,A.f([0,0],l),!0)
a9=d2.L(a0.h(0,d7),new A.d(a,d7),1,A.f([0],l))
d2.ab(8,a)
if(!a4)B.a.l(r,new A.M(new A.aK(J.k(a1,"el"),J.k(a0.h(0,d4),3),a7,a8,a9)))
break
case"sr":d2.S(a0,a,B.aK)
b0=a0.h(0,"sy")
if(b0==null)b0=1
b=J.aF(b0)
if(!b.H(b0,1)&&!b.H(b0,2))d2.k(new A.d(a,"sy"),"PolyStar type "+A.B(b0))
if(a0.h(0,d4)!=null&&!J.k(a0.h(0,d4),1)&&!J.k(a0.h(0,d4),2)&&!J.k(a0.h(0,d4),3))d2.k(new A.d(a,d4),d5)
b1=d2.L(a0.h(0,"pt"),new A.d(a,"pt"),1,A.f([5],l))
a7=d2.aG(a0.h(0,"p"),new A.d(a,"p"),2,A.f([0,0],l),!0)
b2=d2.L(a0.h(0,d7),new A.d(a,d7),1,A.f([0],l))
b3=d2.L(a0.h(0,"or"),new A.d(a,"or"),1,A.f([0],l))
b4=d2.L(a0.h(0,"os"),new A.d(a,"os"),1,A.f([0],l))
if(b.H(b0,1))b5=a0.h(0,"ir")!=null?d2.L(a0.h(0,"ir"),new A.d(a,"ir"),1,A.f([0],l)):$.cl()
else b5=d3
if(b.H(b0,1))b6=a0.h(0,"is")!=null?d2.L(a0.h(0,"is"),new A.d(a,"is"),1,A.f([0],l)):$.cl()
else b6=d3
d2.ab(12,a)
if(!a4)B.a.l(r,new A.M(new A.b_(b.H(b0,1),J.k(a0.h(0,d4),3),b1,a7,b2,b3,b4,b5,b6)))
break
case"tm":d2.S(a0,a,B.aO)
b7=a0.h(0,"m")
if(b7==null)b7=1
b=J.aF(b7)
if(!b.H(b7,1)&&!b.H(b7,2))d2.k(new A.d(a,"m"),"Trim mode")
a2=A.f([],s)
b8=new A.bN(a2,d2.L(a0.h(0,"s"),new A.d(a,"s"),1,A.f([0],l)),d2.L(a0.h(0,"e"),new A.d(a,"e"),1,A.f([100],l)),d2.L(a0.h(0,"o"),new A.d(a,"o"),1,A.f([0],l)),b.H(b7,2),A.R(j,i))
if(!a4){b9=A.f([],h)
new A.hf(d2,a,b9).$1(r)
B.a.am(a2,new A.a_(b9,g.a(new A.hd()),f))
for(c0=0;c0<b9.length;++c0)b9[c0].a=new A.aL(b8,c0)}d2.ab(1,a)
break
case"fl":case"st":case"gf":case"gs":d2.S(a0,a,B.ax)
b=J.aF(a1)
c1=b.H(a1,"st")||b.H(a1,"gs")
if(c1)d2.y=!0
c2=c1?d2.fb(a0.h(0,d4),new A.d(a,d4)):d3
c3=a0.h(0,d7)
if(c3==null)c3=1
a2=J.aF(c3)
if(!a2.H(c3,1)&&!a2.H(c3,2))d2.k(new A.d(a,d7),"Fill rule")
c4=a0.h(0,"lc")
if(c4==null)c5=1
else c5=A.o(c4)?c4:d3
c4=a0.h(0,"lj")
if(c4==null)c6=1
else c6=A.o(c4)?c4:d3
if(c5==null||c5<1||c5>3||c6==null||c6<1||c6>3)d2.k(a,"Stroke cap/join")
c7=d2.h9(a0.h(0,"c"),new A.d(a,"c"),3,A.f([0,0,0],l),!1)
c7.f=!0
c8=d2.L(a0.h(0,"o"),new A.d(a,"o"),1,A.f([100],l))
c9=!c1&&a0.h(0,"w")==null?$.f8():d2.L(a0.h(0,"w"),new A.d(a,"w"),1,A.f([1],l))
if(!a4){d2.ab(r.length+2,a)
c4=A.bB(r,k)
a2=a2.H(c3,2)
d0=a0.h(0,"ml")
if(d0==null)d0=4
d0=d2.X(d0,new A.d(a,"ml"))
B.a.l(q,new A.aD(c4,c7,c8,c9,c1,a2,c5,c6,d0,b.H(a1,"gf")||b.H(a1,"gs")?d2.fs(a0,a):d3,c2))}else d2.ab(2,a)
break
case"mm":d2.S(a0,a,B.aH)
b=a0.h(0,"mm")
if(b==null)b7=1
else b7=A.o(b)?b:d3
if(b7==null||b7<1||b7>5)d2.k(new A.d(a,"mm"),"Shape op mm mode "+A.B(a0.h(0,"mm")))
if(!a4&&r.length!==0){d2.ab(r.length+1,a)
d1=A.bB(new A.ds(r,o.a(new A.he()),n),m)
B.a.j(r)
b=d1.length
if(b===1){if(b7!==3)B.a.l(r,B.a.gad(d1))}else if(b>1)B.a.l(r,new A.M(new A.av(d1,b7)))}else{if(a4)B.a.j(r)
d2.ab(1,a)}break
default:d2.k(new A.d(a,"ty"),"Shape op "+A.B(a1))}}if(d==null){s=$.f9()
s=A.k3(s,s,$.f7(),$.cl(),$.f6(),d3,d3,d3,d3)}else s=d
a5=A.k0(r,q,s)
if(e1===0)A.nL(a5)
return a5},
ft(a,b,c){return this.dg(a,b,c,0)},
fb(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(a==null)return null
if(!t.j.b(a))j.k(b,"Expected dash array")
s=A.f([],t.gC)
for(r=t.n,q=t.P,p=null,o=0;n=J.V(a),o<n.gp(a);++o){m=new A.d(b,o)
n=n.h(a,o)
if(!q.b(n))j.k(new A.d(b,o),"Expected object")
j.S(n,m,B.aN)
l=j.L(n.h(0,"v"),new A.d(m,"v"),1,A.f([0],r))
k=n.h(0,"n")
n=J.aF(k)
if(n.H(k,"o")){if(p!=null)j.k(m,"Duplicate dash offset")
p=l}else if(n.H(k,(s.length&1)===0?"d":"g"))B.a.l(s,l)
else j.k(new A.d(m,"n"),"Expected alternating dash/gap")}r=s.length
if(r===0)return null
if((r&1)===1)B.a.l(s,B.a.gaj(s))
return A.lh(s,p==null?$.cl():p)},
fs(a,b){var s,r,q,p,o,n,m,l,k=this
t.P.a(a)
s=k.au(0,a.h(0,"g"),new A.d(b,"g"))
k.S(s,new A.d(b,"g"),B.aQ)
r=s.h(0,"p")
r=A.o(r)?r:null
if(r==null||r<=0)k.k(new A.d(new A.d(b,"g"),"p"),"Invalid gradient stop count")
q=t.n
p=k.h8(s.h(0,"k"),new A.d(new A.d(b,"g"),"k"),-1,A.f([],q),new A.hc(k,r))
if(!J.k(a.h(0,"t"),1)&&!J.k(a.h(0,"t"),2))k.k(new A.d(b,"t"),"Gradient type")
o=k.aG(a.h(0,"s"),new A.d(b,"s"),2,A.f([0,0],q),!0)
n=k.aG(a.h(0,"e"),new A.d(b,"e"),2,A.f([0,0],q),!0)
m=J.k(a.h(0,"t"),2)
l=a.h(0,"h")==null?null:k.L(a.h(0,"h"),new A.d(b,"h"),1,A.f([0],q))
return A.lj(r,p,o,n,m,l,a.h(0,"a")==null?null:k.L(a.h(0,"a"),new A.d(b,"a"),1,A.f([0],q)))},
aX(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k=this
t.dg.a(d)
t.c.a(f)
t.gb.a(e)
if(a==null)return h?A.nE(d):A.le(d)
s=k.au(0,a,b)
k.S(s,b,B.F)
if(s.h(0,"a")!=null&&!J.k(s.h(0,"a"),0)&&!J.k(s.h(0,"a"),1))k.k(new A.d(b,"a"),"Invalid animated flag")
if(s.h(0,"x")!=null&&!J.k(s.h(0,"x"),""))k.k(new A.d(b,"x"),"Expressions")
r=new A.d(b,"k")
q=s.h(0,"k")
if(!J.k(s.h(0,"a"),1)){if(t.j.b(q)){p=J.V(q)
p=p.gaN(q)&&p.ga5(q) instanceof A.A&&J.x(p.ga5(q),"t")!=null}else p=!1
p=!p}else p=!1
if(p){o=k.bo(q,r,c,i,f,null,0,0)
if(h&&f==null){p=o.length
if(p===1){if(0>=p)return A.a(o,0)
n=o[0]
if(n===0)return $.cl()
if(n===1)return $.f8()
if(n===100)return $.f6()}else if(p===2){if(0>=p)return A.a(o,0)
m=o[0]
if(1>=p)return A.a(o,1)
l=o[1]
if(m===0&&l===0)return $.f9()
if(m===100&&l===100)return $.f7()}}return new A.S(o,null,!1,$.ck(),!1)}if(!t.j.b(q)||J.fb(q))k.k(r,"Expected keyframes")
return k.f1(q,r,c,i,g,f,e)},
L(a,b,c,d){return this.aX(a,b,c,d,null,null,!1,!0,0)},
aG(a,b,c,d,e){return this.aX(a,b,c,d,null,null,e,!0,0)},
h9(a,b,c,d,e){return this.aX(a,b,c,d,null,null,!1,e,0)},
h8(a,b,c,d,e){return this.aX(a,b,c,d,null,e,!1,!0,0)},
hb(a,b,c,d,e,f){return this.aX(a,b,c,d,e,f,!1,!0,0)},
ha(a,b,c,d,e){return this.aX(a,b,c,d,null,null,!1,!0,e)},
cf(a,b,c,d){var s
A.i(c)
if(b==null)return new Float32Array(c)
if(c!==d){s=a.a
s.toString
this.k(s,"Morph topology/component count changes")}return b},
bo(a,b,c,d,e,f,g,h){var s,r,q,p,o,n=this
t.c.a(e)
if(e!=null)return e.$5(a,b,f,g,h)
if(f==null)s=new Float32Array(c)
else s=f
if(t.j.b(a)){r=J.V(a)
if(r.gp(a)<c)n.k(b,"Expected "+c+" components")
for(q=0;q<c;++q){p=g+q
o=n.bM(r.h(a,q),b,q)
s.$flags&2&&A.c(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(c===2&&r.gp(a)>2&&n.X(r.h(a,2),b)!==d)n.k(b,"Non-planar component")}else{if(c!==1)n.k(b,"Expected "+c+" components")
r=n.bM(a,b,0)
s.$flags&2&&A.c(s)
if(!(g>=0&&g<s.length))return A.a(s,g)
s[g]=r}return s},
f1(f2,f3,f4,f5,f6,f7,f8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7=this,e8=null,e9="Expected object",f0={},f1=t.j
f1.a(f2)
t.c.a(f7)
t.gb.a(f8)
s=J.bw(f2)
r=s.gaj(f2)
q=t.P
if(q.b(r)&&r.h(0,"e")!=null&&!J.k(r.h(0,"h"),1))e7.k(new A.d(new A.d(f3,s.gp(f2)-1),"e"),"Missing terminal keyframe")
p=s.gp(f2)
o=new Float64Array(p)
n=p*3
m=new Int32Array(n)
for(l=s.gG(f2),k=0,j=0;l.v();){i=l.gC()
if(!q.b(i))continue
if(i.h(0,"e")!=null)++k
if(i.h(0,"i")!=null&&i.h(0,"o")!=null&&!J.k(i.h(0,"h"),1))++j}l=j*(f6?8:4)
h=new Float64Array(l)
f0.a=null
g=A.dz()
f=A.dz()
e=A.dz()
d=A.dz()
for(c=2*p,b=p-1,a=p+k,a0=e7.a.a,a1=f4===2,a2=p,a3=!1,a4=0,a5=0,a6=0;a6<s.gp(f2);++a6){a7=new A.d(f3,a6)
a8=s.h(f2,a6)
if(!q.b(a8))e7.k(a7,e9)
e7.S(a8,a7,B.aA)
a9=a8.h(0,"to")
b0=a8.h(0,"ti")
b1=a9==null
b2=!b1
if(b2)a3=e7.dW(a9,"to",f4,a7,f0.a,a6*4,new A.h7(f0,p))?!0:a3
b3=b0==null
if(!b3)a3=e7.dW(b0,"ti",f4,a7,f0.a,a6*4+2,new A.h8(f0,p))?!0:a3
if(b1!==b3)e7.k(a7,"Incomplete spatial tangents")
b4=e7.cG(a8.h(0,"t"),a7,"t")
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
b7=e7.bo(b5,new A.d(a7,"s"),f4,f5,f7,e8,0,0)
if(f.b!==f)A.D(A.fm(""))
f.b=b7
if(e.b!==e)A.D(A.fm(""))
b1=e.b=b7.length
if(a0)b3=b1>=32
else b3=!1
if(b3)b1=(b1+3&4294967292)>>>0
if(d.b!==d)A.D(A.fm(""))
d.b=b1
b1=new Float32Array(a*b1)
if(g.b!==g)A.D(A.fm(""))
g.b=b1
b3=e.b
if(b3===e)A.D(A.a5(""))
B.d.A(b1,0,b3,b7)}else{b1=d.b
if(b1===d)A.D(A.a5(""))
if(typeof b1!=="number")return A.l(b1)
b8=a6*b1
if(b5==null){b1=g.b
if(b1===g)A.D(A.a5(""))
b3=e.b
if(b3===e)A.D(A.a5(""))
if(typeof b3!=="number")return A.l(b3)
J.mL(b1,b8,b8+b3,b1,a5)}else{b1=g.b
if(b1===g)A.D(A.a5(""))
b3=e.b
if(b3===e)A.D(A.a5(""))
e7.bo(b5,new A.d(a7,"s"),f4,f5,f7,b1,b8,b3)}}b9=J.k(a8.h(0,"h"),1)
c0=(b9?1:0)|8
if(b2)c0|=4
b1=d.b
if(b1===d)A.D(A.a5(""))
if(typeof b1!=="number")return A.l(b1)
a5=a6*b1
if(b6!=null){c1=a2+1
b8=a2*b1
b1=g.b
if(b1===g)A.D(A.a5(""))
b2=e.b
if(b2===e)A.D(A.a5(""))
e7.bo(b6,new A.d(a7,"e"),f4,f5,f7,b1,b8,b2)
B.f.m(m,p+a6,b8)
c0=(c0|2)>>>0
a5=b8
a2=c1}else{b2=Math.min(a6+1,b)
B.f.m(m,p+a6,b2*b1)}b1=c+a6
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
c6=e7.bp(c2,a7)
c7=e7.bp(c3,a7)
c8=e7.bp(c4,a7)
c9=e7.bp(c5,a7)
d0=Math.max(Math.max(c6,c7),Math.max(c8,c9))
a8=!1
if(d0!==1){b1=e.b
if(b1===e)A.D(A.a5(""))
if(d0!==b1)a8=!(a1&&d0===3)}if(a8)e7.k(a7,"Easing component count")
a8=!0
if(c6===1||c6===d0)if(c7===1||c7===d0)if(c8===1||c8===d0)a8=!(c9===1||c9===d0)
if(a8)e7.k(a7,"Easing component mismatch")
if(f6){a8=e.b
if(a8===e)A.D(A.a5(""))}else{a8=e.b
if(a8===e)A.D(A.a5(""))
a8=Math.min(A.m_(a8),1)}d1=Math.min(A.m_(a8),d0)
c0=(c0|d1<<4)>>>0
for(a8=f1.b(c5),b1=f1.b(c4),b2=f1.b(c3),b3=f1.b(c2),d2=a4,d3=0;d3<d1;++d3){if(b3){d4=J.V(c2)
d4=d4.h(c2,d4.gp(c2)===1?0:d3)}else d4=c2
d5=B.c.F(A.e0(d4),0,1)
if(b2){d4=J.V(c3)
d4=d4.h(c3,d4.gp(c3)===1?0:d3)}else d4=c3
A.e0(d4)
if(b1){d6=J.V(c4)
d6=d6.h(c4,d6.gp(c4)===1?0:d3)}else d6=c4
d7=B.c.F(A.e0(d6),0,1)
if(a8){d6=J.V(c5)
d6=d6.h(c5,d6.gp(c5)===1?0:d3)}else d6=c5
A.e0(d6)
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
m[a6]=c0}if(p===1)return new A.S(f.aV(),e8,!1,$.ck(),!1)
if(!a3){f0.a=null
e1=f8==null?e8:f8.$0()
if(e1==null)e1=!0
for(e2=!1,a6=0;a6<p;++a6){if(!(a6<n))return A.a(m,a6)
m[a6]=(m[a6]&4294967291)>>>0
if(a6<b&&(m[a6]&1)===0){e3=!1
if(e1){f1=d.b
if(f1===d)A.D(A.a5(""))
if(typeof f1!=="number")return A.l(f1)
e4=a6*f1
f1=p+a6
if(!(f1<n))return A.a(m,f1)
e5=m[f1]
e6=0
for(;;){f1=e.b
if(f1===e)A.D(A.a5(""))
if(typeof f1!=="number")return A.l(f1)
if(!(e6<f1)){e3=!0
break}f1=g.b
if(f1===g)A.D(A.a5(""))
f1=J.x(f1,e4+e6)
s=g.b
if(s===g)A.D(A.a5(""))
if(f1!==J.x(s,e5+e6))break;++e6}}if(e3)m[a6]=(m[a6]|1)>>>0
else e2=!0}}if(!e2){for(a6=0;a6<p;++a6){if(!(a6<n))return A.a(m,a6)
m[a6]=m[a6]&15
f1=c+a6
if(!(f1>=0&&f1<n))return A.a(m,f1)
m[f1]=0}a4=0}}f1=e.aV()
s=d.aV()
q=g.aV()
if(a4===l)n=h
else{n=new Float64Array(a4)
B.h.A(n,0,a4,h)}l=f0.a
c=A.n9(q)&&A.n8(n)
b=l==null||f1<2?e8:A.aV(p,e8,!1,t.cn)
return new A.S(e8,new A.fl(o,f1,s,m,q,n,l,b,c,e8),a0,new Float32Array(f1),!1)},
dW(a,b,c,d,e,f,g){var s,r,q,p,o,n=this
t.bM.a(g)
if(!t.j.b(a)||J.ad(a)<2)n.k(new A.d(d,b),"Invalid spatial tangent")
if(c!==2&&J.mD(a,new A.hm()))n.k(new A.d(d,b),"Spatial tangent on non-position")
s=J.V(a)
r=n.bL(s.h(a,0),d)
q=n.bL(s.h(a,1),d)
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
bp(a,b){var s,r
if(!t.j.b(a)){this.X(a,b)
return 1}for(s=J.bw(a),r=s.gG(a);r.v();)this.X(r.gC(),b)
return s.gp(a)}}
A.hn.prototype={
$1(a){var s,r,q
t.C.a(a)
s=a.k1
if(s===$){if(a.Q===0){r=a.f
r=r==null?null:r.gei()
q=r===!0}else q=!0
a.k1!==$&&A.P()
s=a.k1=q}return s},
$S:13}
A.ho.prototype={
$1(a){var s=this
return t.C.a(a).bb(s.a,s.b,s.d,s.c)},
$S:13}
A.ha.prototype={
$2$dimensions(a,b){var s,r,q=this,p=new A.d(new A.d(q.b,"ef"),a),o=q.a,n=o.au(0,J.x(q.c,a),p)
o.S(n,p,B.E)
s=n.h(0,"ty")
r=q.d
if(!(a>=0&&a<r.length))return A.a(r,a)
if(!J.k(s,r[a])||n.h(0,"v")==null)o.k(p,"Invalid effect parameter")
return o.L(n.h(0,"v"),new A.d(p,"v"),b,A.f([],t.n))},
$1(a){return this.$2$dimensions(a,1)},
$S:21}
A.hb.prototype={
$2(a,b){var s,r=this.b.$1(a)
if(r.a!=null){s=r.n(0)
if(0>=s.length)return A.a(s,0)
s=s[0]!==b}else s=!0
if(s)this.a.k(new A.d(new A.d(new A.d(this.c,"ef"),a),"v"),"Unsupported effect parameter value")},
$S:12}
A.h9.prototype={
$1(a){return J.k(J.x(a,"ind"),this.a)},
$S:14}
A.hg.prototype={
$2(a,b){var s=this.a,r=this.c,q=s.L(this.b.h(0,a),new A.d(r,a),1,A.f([b],t.n))
if(q.a==null)s.k(new A.d(r,a),"Animated Inner Shadow")
s=q.n(0)
if(0>=s.length)return A.a(s,0)
return s[0]},
$S:32}
A.hi.prototype={
$5(b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8="Invalid path topology",a9=t.j
if(a9.b(b0)){s=J.V(b0)
s=s.gp(b0)===1&&s.ga5(b0) instanceof A.A}else s=!1
if(s)b0=J.mJ(b0)
s=this.b
r=s.au(0,b0,b1)
s.S(r,b1,B.ay)
q=r.h(0,"c")
if(!A.aP(q))s.k(new A.d(b1,"c"),"Expected closed flag")
p=this.a
o=p.b
if(o==null){p.b=q
o=q}p.c=B.A.cP(p.c,q!==o)
o=b1.a
n=o==null?null:o.b
if(A.o(n)){m=p.a
if(m==null){o=J.ad(a9.a(J.x(this.c,"k")))
m=p.a=new Uint8Array(o*2)}p=b1.b==="e"?1:0
p=n*2+p
o=q?1:2
m.$flags&2&&A.c(m)
if(!(p>=0&&p<m.length))return A.a(m,p)
m[p]=o}l=r.h(0,"v")
k=r.h(0,"i")
j=r.h(0,"o")
if(l instanceof A.ct&&k instanceof A.ct&&j instanceof A.ct){i=l.b
if(i!==k.b||i!==j.b)s.k(b1,a8)
h=s.cf(b1,b2,i*6,b4)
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
a9=a9.gp(l)!==J.ad(k)||a9.gp(l)!==J.ad(j)}else a9=p
else a9=p
else a9=p
if(a9)s.k(b1,a8)
a9=J.V(l)
h=s.cf(b1,b2,a9.gp(l)*6,b4)
a7=new A.hj(s,b1,h)
for(d=0;d<a9.gp(l);++d){b=b3+d*6
a7.$2(a9.h(l,d),b)
a7.$2(J.x(k,d),b+2)
a7.$2(J.x(j,d),b+4)}return h},
$S:15}
A.hj.prototype={
$2(a,b){var s,r,q,p,o,n,m=this
if(!t.j.b(a)||J.ad(a)!==2)m.a.k(m.b,"Expected 2D path point")
s=m.c
r=m.a
q=J.V(a)
p=m.b
o=r.bL(q.h(a,0),p)
s.$flags&2&&A.c(s)
n=s.length
if(!(b>=0&&b<n))return A.a(s,b)
s[b]=o
o=b+1
p=r.bL(q.h(a,1),p)
if(!(o<n))return A.a(s,o)
s[o]=p},
$S:34}
A.hh.prototype={
$0(){return!this.a.c},
$S:35}
A.hf.prototype={
$1(a){var s,r,q,p,o,n,m=this
t.k.a(a)
for(s=a.length,r=m.a,q=m.b,p=m.c,o=0;o<a.length;a.length===s||(0,A.O)(a),++o){n=a[o]
r.ab(1,q)
if(n instanceof A.M)B.a.l(p,n)
if(n instanceof A.Y)m.$1(n.a)}},
$S:16}
A.hd.prototype={
$1(a){return t.bD.a(a).a},
$S:37}
A.he.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.Y)||a.gej()},
$S:1}
A.hl.prototype={
$1(a){var s,r,q,p,o
t.k.a(a)
for(s=this.a,r=0;r<a.length;++r){q=a[r]
if(q instanceof A.M){p=q.a
while(p instanceof A.M)p=p.a
B.a.m(a,r,p)
q=p}o=s.b
if(o===s)A.D(A.a5(""))
o.$1(q)}},
$S:16}
A.hk.prototype={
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
if(l===o)A.D(A.a5(""))
l.$1(m)}}break A}s=a instanceof A.av
k=s?a:null
if(s){i.b.$1(k.a)
break A}s=a instanceof A.aL
j=s?a:null
if(s)i.b.$1(j.a.a)}},
$S:39}
A.hc.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=this
if(t.j.b(a)){s=J.V(a)
r=k.b*4
s=s.gp(a)<r||(s.gp(a)-r&1)===1}else s=!0
if(s)k.a.k(b,"Invalid gradient stops")
s=k.a
r=J.V(a)
q=s.cf(b,c,r.gp(a),e)
for(p=k.b,o=0;o<r.gp(a);++o){n=s.bM(r.h(a,o),b,o)
if(o<p*4&&B.b.a1(o,4)!==0){m=A.b2(n)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}l=d+o
q.$flags&2&&A.c(q)
if(!(l>=0&&l<q.length))return A.a(q,l)
q[l]=n}return q},
$S:15}
A.h7.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:17}
A.h8.prototype={
$0(){var s=this.a,r=s.a
if(r==null)s=s.a=new Float32Array(this.b*4)
else s=r
return s},
$S:17}
A.hm.prototype={
$1(a){return!J.k(a,0)},
$S:14}
A.iG.prototype={
$1(a){var s=this,r=(s.a+a-s.b)/s.c
return r>=s.d&&r<s.e},
$S:41}
A.ir.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:18}
A.iE.prototype={
$1(a){return(this.a+a-this.b)/this.c},
$S:18}
A.iF.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=B.c.O(m.a+a*m.b-m.c),k=Math.max(m.d,l-1),j=Math.min(m.e-1,l+1)
for(s=m.f,r=m.r,q=r.$flags|0,p=k;p<=j;++p){o=s.$1(p-1)
if(typeof o!=="number")return o.Y()
n=s.$1(p)
if(typeof n!=="number")return n.Y()
if(o<a!==n<a){q&2&&A.c(r)
if(!(p>=0&&p<r.length))return A.a(r,p)
r[p]=1}}},
$S:43}
A.ht.prototype={
cl(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h
t.ew.a(d)
t.be.a(e)
s=t.P
if(s.b(a)){r=a.h(0,"x")
if(typeof r=="string"&&r.length!==0){if(f){q=$.kz()
q=q.b.test(r)}else q=!1
if(q)return
for(q=d.length,p=c,o=0;o<q;++o){n=d[o]
p=A.o(n)?new A.d(p,n):new A.d(p,A.E(n))}if(this.fX(a,r,b,p,e==null?new A.bI(t.ao):e))return}for(q=a.gai(),q=q.gG(q),m=t.j,l=t.h;q.v();){k=q.gC()
if(k==="k")continue
j=a.h(0,k)
if(!s.b(j))i=!m.b(j)||l.b(j)
else i=!1
if(i)continue
B.a.l(d,k)
this.cl(j,b,c,d,e,k==="ks"&&J.k(a.h(0,"ty"),"sh"))
if(0>=d.length)return A.a(d,-1)
d.pop()}}else{q=t.j
if(q.b(a)&&!t.h.b(a))for(m=J.V(a),l=t.h,h=0;h<m.gp(a);++h){j=m.h(a,h)
if(!s.b(j))k=!q.b(j)||l.b(j)
else k=!1
if(k)continue
B.a.l(d,h)
this.dT(j,b,c,d,e)
if(0>=d.length)return A.a(d,-1)
d.pop()}}},
he(a,b,c,d){return this.cl(a,b,c,d,null,!1)},
dT(a,b,c,d,e){return this.cl(a,b,c,d,e,!1)},
fX(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
t.P.a(a0)
t.bC.a(a4)
if(!a4.l(0,a0))b.a.k(a3,"Cyclic expression reference")
try{i=$.mw()
if(i.b.test(a1)){a0.D(0,"x")
return!0}s=new A.d(a3,"x")
r=$.mu().ee(a1)
if(r==null)b.a.k(s,"Unsupported expression syntax")
q=a2
p=null
i=$.kA()
h=r.b
if(1>=h.length)return A.a(h,1)
h=h[1]
h.toString
h=i.dX(0,h)
h=new A.cz(h.a,h.b,h.c)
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
d=$.mv()
c=A.E(n)
m=d.b.test(c)?B.y.e8('"'+A.B(n)+'"',a):n
p=b.ci(q,"nm",A.E(m))
if(p==null)f.k(s,"Missing/ambiguous content reference")
q=i.a(i.b(p.h(0,"it"))?p.h(0,"it"):B.B)}l=null
i=r.b
if(2>=i.length)return A.a(i,2)
switch(i[2]){case"transform.scale":i=b.ci(q,"ty","tr")
l=i==null?a:i.h(0,"s")
break
case"transform.rotation":i=b.ci(q,"ty","tr")
l=i==null?a:i.h(0,"r")
break
default:i=p
l=i==null?a:J.x(i,"o")
break}k=l
j=f.au(0,k,s)
if(j===a0){a0.D(0,"x")
return!0}b.dT(j,a2,s,A.f([],t.f),a4)
a0.j(0)
a0.am(0,j)
return!1}finally{a4.D(0,a0)}},
ci(a,b,c){var s,r,q,p
for(s=J.bT(a),r=t.P,q=null;s.v();){p=s.gC()
if(!r.b(p)||!J.k(p.h(0,b),c))continue
if(q!=null)return null
q=p}return q}}
A.ia.prototype={
cO(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.au(0,a,b),i=l.c,h=i.h(0,j)
if(h!=null)return h
n=J.x(j,"x")
s=typeof n=="string"?$.kz().ee(n):null
if(s==null){k=k.ds(j,b)
i.m(0,j,k)
return k}r=new A.d(b,"x")
k.S(j,b,B.F)
if(J.x(j,"a")!=null&&!J.k(J.x(j,"a"),0)&&!J.k(J.x(j,"a"),1))k.k(new A.d(b,"a"),"Invalid animated flag")
m=l.d
if(!m.l(0,j))k.k(r,"Cyclic path reference")
try{q=null
p=null
o=l.h7(s,r)
q=o.a
p=o.b
k=l.cO(q,p)
i.m(0,j,k)
return k}finally{m.D(0,j)}},
h7(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=a.b
if(1>=i.length)return A.a(i,1)
s=i[1]
s.toString
r=j.dm(j.b,s,B.n,b,"layer")
q=r.a
if(!J.k(q.h(0,"ty"),4))j.a.k(b,"Path reference needs a shape layer")
p=q.h(0,"shapes")
o=new A.d(r.b,"shapes")
s=$.kA()
if(2>=i.length)return A.a(i,2)
i=i[2]
i.toString
i=s.dX(0,i)
i=new A.cz(i.a,i.b,i.c)
s=t.d
while(i.v()){n=i.d
m=(n==null?s.a(n):n).b
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
l=j.dm(p,m,o,b,"content")
q=l.a
o=l.b
p=J.k(q.h(0,"ty"),"gr")?q.h(0,"it"):null
if(p!=null)o=new A.d(o,"it")}k=q.h(0,"ks")
if(!J.k(q.h(0,"ty"),"sh")||!t.P.b(k))j.a.k(b,"Path reference needs a B\xe9zier path")
return new A.U(k,new A.d(o,"ks"))},
dm(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(t.j.b(a)){for(s=J.V(a),r=t.P,q=this.a,p="Ambiguous "+e+" reference: "+b,o=null,n=0,m=0;m<s.gp(a);++m){l=s.h(a,m)
if(r.b(l)&&J.k(l.h(0,"nm"),b)){if(o!=null)q.k(d,p)
n=m
o=l}}if(o!=null)return new A.U(o,new A.d(c,n))}this.a.k(d,"Missing "+e+" reference: "+b)}}
A.eP.prototype={
a2(a,b,c){var s
A.pk(c,t.K,"T","_copy")
s=c.a(this.b.hT(c.a(a),c.i("0()").a(b)))
return s},
E(a){var s=t.A
s.a(a)
if(a.a!=null)return a
return this.a2(a,new A.hH(a),s)},
er(a){return this.a2(a,new A.hI(this,a),t.d1)},
cV(a){var s=this,r=t.t
r.a(a)
if(a instanceof A.Y)return s.bQ(a)
if(a instanceof A.M)return s.a2(a,new A.hB(s,a),r)
if(a instanceof A.aL)return s.a2(a,new A.hC(s,a),r)
if(a instanceof A.av)return s.a2(a,new A.hD(s,a),r)
if(a instanceof A.an)return s.a2(a,new A.hE(s,a),r)
if(a instanceof A.aK)return s.a2(a,new A.hF(s,a),r)
if(a instanceof A.b_)return s.a2(a,new A.hG(s,a),r)
throw A.h(A.aY("Unknown compiled geometry"))},
hs(a){var s=t.h1
s.a(a)
if(a instanceof A.Y)return this.bQ(a)
if(a instanceof A.aD)return this.a2(a,new A.hv(this,a),s)
throw A.h(A.aY("Unknown compiled paint"))},
bQ(a){return this.a2(a,new A.hx(this,a),t.eV)},
ez(a){return this.a2(a,new A.hw(this,a),t.cK)},
i7(a,b){return this.a2(b,new A.hJ(this,b),t.e_)},
hm(a){return this.a2(a,new A.hu(this,a),t.bo)},
hO(a){var s=t.J
s.a(a)
return this.a2(a,new A.hz(this,a),s)},
cE(a){var s=t.C
s.a(a)
return this.a2(a,new A.hy(this,a),s)},
cQ(a){return this.a2(a,new A.hA(this,a),t.I)}}
A.hH.prototype={
$0(){var s=this.a,r=s.d.length
if(r===0)r=$.ck()
else r=new Float32Array(r)
return new A.S(s.a,s.b,s.c,r,s.f)},
$S:49}
A.hI.prototype={
$0(){var s,r,q=null,p=this.a,o=this.b,n=p.E(o.a),m=p.E(o.b),l=p.E(o.c),k=p.E(o.d),j=p.E(o.e),i=o.f
i=i==null?q:p.E(i)
s=o.r
s=s==null?q:p.E(s)
r=o.w
r=r==null?q:p.E(r)
o=o.x
return A.k3(n,m,l,k,j,i,s,r,o==null?q:p.E(o))},
$S:50}
A.hB.prototype={
$0(){return new A.M(this.a.cV(this.b.a))},
$S:51}
A.hC.prototype={
$0(){var s=this.b
return new A.aL(this.a.i7(0,s.a),s.b)},
$S:52}
A.hD.prototype={
$0(){var s=this.b,r=s.a,q=A.a3(r),p=q.i("a_<1,y>")
r=A.bB(new A.a_(r,q.i("y(1)").a(this.a.gbg()),p),p.i("ae.E"))
r.$flags=1
return A.nP(r,s.b)},
$S:53}
A.hE.prototype={
$0(){var s=this.b
return new A.an(this.a.E(s.e),s.f,s.r,s.w)},
$S:54}
A.hF.prototype={
$0(){var s=this.b,r=this.a
return new A.aK(s.e,s.f,r.E(s.r),r.E(s.w),r.E(s.x))},
$S:55}
A.hG.prototype={
$0(){var s,r=this.b,q=this.a,p=q.E(r.r),o=q.E(r.w),n=q.E(r.x),m=q.E(r.y),l=q.E(r.z),k=r.Q
k=k==null?null:q.E(k)
s=r.as
q=s==null?null:q.E(s)
return new A.b_(r.e,r.f,p,o,n,m,l,k,q)},
$S:56}
A.hv.prototype={
$0(){var s,r,q,p=this.b,o=p.a,n=this.a,m=A.a3(o),l=m.i("a_<1,y>")
o=A.bB(new A.a_(o,m.i("y(1)").a(n.gbg()),l),l.i("ae.E"))
o.$flags=1
m=n.E(p.b)
l=n.E(p.c)
s=n.E(p.d)
r=p.y
r=r==null?null:n.ez(r)
q=p.z
n=q==null?null:n.hm(q)
return A.nZ(o,m,l,s,p.e,p.f,p.r,p.w,p.x,n,r)},
$S:57}
A.hx.prototype={
$0(){var s,r=this.b,q=r.a,p=this.a,o=A.a3(q),n=o.i("a_<1,y>")
q=A.bB(new A.a_(q,o.i("y(1)").a(p.gbg()),n),n.i("ae.E"))
q.$flags=1
o=r.b
n=A.a3(o)
s=n.i("a_<1,aJ>")
o=A.bB(new A.a_(o,n.i("aJ(1)").a(p.ghr()),s),s.i("ae.E"))
o.$flags=1
return A.k0(q,o,p.er(r.c))},
$S:58}
A.hw.prototype={
$0(){var s,r=this.b,q=this.a,p=q.E(r.c),o=q.E(r.d),n=q.E(r.e),m=r.f
m=m==null?null:q.E(m)
s=r.r
q=s==null?null:q.E(s)
return A.lj(r.a,p,o,n,r.w,m,q)},
$S:59}
A.hJ.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a3(r),o=p.i("a_<1,y>")
r=A.bB(new A.a_(r,p.i("y(1)").a(q.gbg()),o),o.i("ae.E"))
return A.o0(r,q.E(s.b),q.E(s.c),q.E(s.d),s.e)},
$S:76}
A.hu.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a3(r),o=p.i("a_<1,S>")
r=A.bB(new A.a_(r,p.i("S(1)").a(q.gi4()),o),o.i("ae.E"))
return A.lh(r,q.E(s.b))},
$S:61}
A.hz.prototype={
$0(){var s=this.a,r=this.b,q=r.a,p=s.E(q.e),o=s.E(r.c),n=r.e
s=n==null?null:s.E(n)
return A.nO(new A.an(p,q.f,q.r,q.w),r.b,o,r.d,s)},
$S:62}
A.hy.prototype={
$0(){var s,r,q,p,o,n=null,m=this.a,l=this.b,k=m.er(l.a),j=l.b
j=j==null?n:m.bQ(j)
s=l.f
s=s==null?n:m.cQ(s)
r=l.x
r=r==null?n:m.E(r)
q=l.z
if(q==null)q=n
else{p=A.a3(q)
o=p.i("a_<1,af>")
q=A.bB(new A.a_(q,p.i("af(1)").a(m.ghN()),o),o.i("ae.E"))}p=l.at
p=p==null?n:new A.eO(m.E(p.a),m.E(l.at.b))
o=l.as
o=o==null?n:A.lk(o.a,o.b,o.c)
r=A.ll(k,j,l.c,l.d,l.e,l.Q,s,p,o,q,l.y,l.r,l.w,r,l.ax)
k=l.db
r.db=k==null?n:m.cE(k)
r.ch=l.ch
return r},
$S:63}
A.hA.prototype={
$0(){var s,r,q,p,o=this.b,n=A.jZ(o.a),m=o.b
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
r=A.a3(o)
B.a.am(m,new A.a_(o,r.i("a6(1)").a(s.ghK()),r.i("a_<1,a6>")))
for(q=0;q<o.length;++q){p=o[q].ay
if(p!=null){if(!(q<m.length))return A.a(m,q)
m[q].ay=s.cE(p)}}return n},
$S:64}
A.bp.prototype={
ghD(){var s,r=!1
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
hA(a,b,c){var s,r,q,p,o=this.f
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
return new A.U(Math.cos(p)*r,Math.sin(p)*r)},
f0(a,b){var s,r,q,p,o,n,m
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
return q+(a[o]-q)*m}}return B.d.gaj(a)}}
A.M.prototype={
gB(){return this.a.gB()},
ga8(){return this.a.ga8()},
a9(a){return this.a.a9(a)},
$iy:1}
A.aL.prototype={
gB(){return this.a.gB()},
ga8(){return this.a.gB()},
a9(a){var s=this.a.a,r=this.b
if(!(r<s.length))return A.a(s,r)
return s[r].a9(a)},
$iy:1}
A.bN.prototype={
gB(){var s,r=this,q=r.f
if(q===$){s=r.b.a!=null&&r.c.a!=null&&r.d.a!=null&&B.a.af(r.a,new A.ii())
r.f!==$&&A.P()
q=r.f=s}return q}}
A.ii.prototype={
$1(a){return t.t.a(a).ga8()},
$S:1}
A.cD.prototype={
gB(){var s,r=this,q=r.e
if(q===$){s=r.b.a!=null&&B.a.af(r.a,new A.hp())
r.e!==$&&A.P()
q=r.e=s}return q}}
A.hp.prototype={
$1(a){return t.A.a(a).a!=null},
$S:65}
A.cb.prototype={
gdl(){var s=this.y
if(s==null){s=new Float64Array(16)
s[10]=1
s[15]=1
this.y=s}return s},
gb0(){var s,r,q=this,p=null,o=q.at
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
gbP(){var s,r=this,q=r.ax
if(q===$){s=A.k4(r.c,100,100)&&A.eX(r.d,0)&&A.eX(r.w,0)
r.ax!==$&&A.P()
q=r.ax=s}return q},
gar(){var s,r,q=this,p=q.ay
if(p===$){s=!1
if(q.gbP())if(A.k4(q.a,0,0)){r=q.f
if(r==null&&q.r==null)r=A.k4(q.b,0,0)
else r=A.eX(r,0)&&A.eX(q.r,0)
s=r}q.ay!==$&&A.P()
p=q.ay=s}return p},
gB(){var s,r=this,q=r.ch
if(q===$){s=r.gb0()&&r.e.a!=null
r.ch!==$&&A.P()
q=r.ch=s}return q},
gcB(){var s,r=this,q=r.CW
if(q===$){s=A.eX(r.e,100)
r.CW!==$&&A.P()
r.CW=s
q=s}return q},
c1(a){var s,r,q,p,o=this
if(o.as!==a)s=o.gb0()&&!isNaN(o.as)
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
cF(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null
if(a4.as!==a6)s=a4.gb0()&&!isNaN(a4.as)
else s=!0
if(s)return a4.gdl()
a4.as=a6
r=a4.gdl()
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
cJ(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
if(b.gar())return a
if(b.gbP()){b.c1(a0)
s=b.z
if(Math.abs(s)<0.00001&&Math.abs(b.Q)<0.00001)s=a
else{r=b.Q
r=new A.aC(a.a+s,a.b+r,a.c+s,a.d+r)
s=r}return s}q=b.cF(a0)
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
i5(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(c.gar()){a3.$flags&2&&A.c(a3)
a3[0]=a
a3[1]=b
a3[2]=a0
a3[3]=a1
return}if(c.gbP()){c.c1(a2)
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
a3[3]=a1+r}return}p=c.cF(a2)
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
A.af.prototype={
gB(){var s,r,q=this,p=q.f
if(p===$){s=!1
if(q.a.e.a!=null)if(q.c.a!=null){r=q.e
r=r==null?null:r.a!=null
r=r!==!1
s=r}p=q.f=s}return p},
gbB(){if(!this.d){var s=this.b
s=s==="a"||s==="i"||s==="f"}else s=!1
return s}}
A.hY.prototype={
aZ(a){var s=this.c
return 255-A.aI((255-(B.b.dG(s,a)&255))*(s>>>24))}}
A.eO.prototype={}
A.a6.prototype={
gcC(){var s,r,q=this,p=null,o=q.dx
if(o===$){s=!1
if(q.a.gB()){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.b
r=r==null?p:r.gB()
if(r!==!1){r=q.at
if(r==null)r=p
else r=r.a.a!=null&&r.b.a!=null
if(r!==!1){r=q.db
r=r==null?p:r.gcC()
if(r!==!1){r=q.z
r=r==null?p:B.a.af(r,new A.i2())
r=r!==!1}else r=s}else r=s}else r=s
s=r}}q.dx!==$&&A.P()
o=q.dx=s}return o},
gB(){var s,r,q=this,p=q.dy
if(p===$){if(q.gcC()){s=q.f
s=s==null?null:s.gB()
r=s!==!1}else r=!1
q.dy!==$&&A.P()
p=q.dy=r}return p},
e3(a){var s,r=this,q=r.x
if(q!=null){q=q.n(a)
if(0>=q.length)return A.a(q,0)
q=q[0]
s=r.f.f
s===$&&A.ac()
s=q*s
q=s}else q=(a-r.r)/r.w
return q},
bb(a,b,c,d){var s,r,q,p,o,n=this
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
if(!n.gcC())return!1
s=n.f
if(s!=null){r=n.x
if(r!=null)return r.a!=null
r=n.w
if(r>0){o=n.r
return s.bb((a-o)/r,(b-o)/r,c,d)}o=n.r
return s.bb((b-o)/r,(a-o)/r,d,c)}return!0},
gef(){var s,r=this,q=r.fr
if(q===$){s=r.z
s=s==null?null:B.a.an(s,new A.i0())
r.fr!==$&&A.P()
q=r.fr=s===!0}return q},
ghE(){var s,r=this,q=r.fx
if(q===$){s=r.z
s=s==null?null:B.a.af(s,new A.i1())
r.fx!==$&&A.P()
q=r.fx=s===!0}return q},
gek(){var s,r,q=this,p=q.go
if(p===$){if(q.a.gb0()){s=q.db
s=s==null?null:s.gek()
r=s!==!1}else r=!1
q.go!==$&&A.P()
p=q.go=r}return p},
geh(){var s,r,q=this,p=q.id
if(p===$){if(q.a.gar()){s=q.db
s=s==null?null:s.geh()
r=s===!0}else r=!0
q.id!==$&&A.P()
p=q.id=r}return p},
al(a){var s,r,q,p,o,n,m,l,k=this,j=null
if(!k.ew(a))return j
if(k.f==null&&k.gB()&&!isNaN(k.k3))return k.k2
if(k.k3===a)return k.k2
k.k3=a
s=k.b
r=s==null?j:s.cs(a)
s=k.f
if(s!=null)r=A.cO(r,s.al(k.e3(a)))
if(r==null)return k.k2=null
s=k.z
if(s!=null)if(!(s.length===1&&B.a.gad(s).gbB())){s=k.z
s.toString
s=B.a.af(s,new A.i3())}else s=!0
else s=!1
if(s){for(q=j,p=0;s=k.z,p<s.length;++p){o=s[p]
if(!o.d){s=o.b
s=s==="a"||s==="i"||s==="f"}else s=!1
if(s){s=o.a.a9(a)
if(s==null)n=j
else{m=o.e
if(m==null)m=j
else{m=m.n(a)
if(0>=m.length)return A.a(m,0)
m=m[0]}if(m==null)m=0
m=Math.max(0,m)
n=new A.aC(s.a-m,s.b-m,s.c+m,s.d+m)}if(n!=null)q=A.cO(q,n)}}if(q!=null){r=r.bO(q)
if(r.gN(0))return k.k2=null}}for(l=k;l!=null;l=l.db)r=l.a.cJ(r,a)
return k.k2=r},
ew(a){var s,r=this
if(!r.e)s=(r.b!=null||r.f!=null)&&a>=r.c&&a<r.d
else s=!1
return s},
hL(a,b){var s=this.a.e.n(a)
if(0>=s.length)return A.a(s,0)
return B.b.F(B.c.K(b*A.b7(s[0])/100),0,255)},
b1(a){var s,r=this.z,q=!1
if(r!=null){s=r.length
if(s===1){if(0>=s)return A.a(r,0)
q=r[0].gbB()}}if(q){if(0>=r.length)return A.a(r,0)
q=r[0].c.n(a)
if(0>=q.length)return A.a(q,0)
return B.b.F(B.c.O(A.lC(q[0])*255/100),0,255)}return 255},
fu(a){var s,r,q,p=this.z
if(p==null||p.length===0)return!1
s=p.length
if(s===1){if(0>=s)return A.a(p,0)
s=p[0].gbB()}else s=!1
if(s)return!1
for(r=0;r<p.length;++r){q=p[r]
if(q.b==="n")continue
s=q.c.n(a)
if(0>=s.length)return A.a(s,0)
if(A.b7(s[0])<100)return!0}return!1}}
A.i2.prototype={
$1(a){return t.J.a(a).gB()},
$S:4}
A.i0.prototype={
$1(a){return t.J.a(a).b!=="n"},
$S:4}
A.i1.prototype={
$1(a){t.J.a(a)
return a.b==="n"||a.gB()},
$S:4}
A.i3.prototype={
$1(a){t.J.a(a)
return a.b==="a"&&!a.d},
$S:4}
A.Y.prototype={
gej(){var s,r=this,q=r.d
if(q===$){s=B.a.an(r.a,new A.hU())
r.d!==$&&A.P()
r.d=s
q=s}return q},
gbf(){var s,r=this,q=r.e
if(q===$){s=r.fn()
r.e!==$&&A.P()
r.e=s
q=s}return q},
fn(){var s,r,q,p,o,n=this.b
if(n.length===1){s=B.a.gad(n)
if(s instanceof A.Y){r=s.c
r=r.gar()&&r.gcB()}else r=!1
return r?s.gbf():n}for(q=null,p=0;p<n.length;++p){o=n[p]
if(o instanceof A.Y){r=o.c
r=r.gar()&&r.gcB()}else r=!1
if(r){if(q==null)q=B.a.eI(n,0,p)
B.a.am(q,o.gbf())}else if(q!=null)B.a.l(q,o)}return q==null?n:q},
gcU(){var s,r,q,p=this,o=p.f
if(o===$){s=p.gbf()
r=null
if(!(s.length!==1)){q=B.a.gad(s)
A:{if(q instanceof A.aD){s=q
break A}if(q instanceof A.Y){s=q.gcU()
break A}s=r
break A}r=s}p.f!==$&&A.P()
o=p.f=r}return o},
gB(){var s,r=this,q=r.ax
if(q===$){s=r.c.gB()&&B.a.af(r.a,new A.hW())&&B.a.af(r.b,new A.hX())
r.ax!==$&&A.P()
q=r.ax=s}return q},
ga8(){var s,r=this,q=r.ay
if(q===$){s=r.c.gb0()&&B.a.af(r.a,new A.hV())
r.ay!==$&&A.P()
q=r.ay=s}return q},
a9(a){var s,r,q,p,o=this
if(o.ga8()&&!isNaN(o.as))return o.z
if(o.as===a)return o.z
o.as=a
for(s=o.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.O)(s),++p)q=A.cO(q,s[p].a9(a))
if(q==null)return o.z=null
return o.z=o.c.cJ(q,a)},
cs(a){var s,r,q,p,o,n=this
if(n.gB()&&!isNaN(n.at))return n.Q
if(n.at===a)return n.Q
n.at=a
s=n.c
r=s.e.n(a)
if(0>=r.length)return A.a(r,0)
if(A.b7(r[0])<=0)return n.Q=null
for(r=n.b,q=r.length,p=null,o=0;o<r.length;r.length===q||(0,A.O)(r),++o)p=A.cO(p,r[o].cs(a))
if(p==null)return n.Q=null
return n.Q=s.cJ(p,a)},
$iaJ:1,
$iy:1}
A.hU.prototype={
$1(a){t.t.a(a)
return!(a instanceof A.Y)||a.gej()},
$S:1}
A.hW.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.hX.prototype={
$1(a){return t.h1.a(a).gB()},
$S:67}
A.hV.prototype={
$1(a){return t.t.a(a).ga8()},
$S:1}
A.av.prototype={
gB(){var s,r=this,q=r.d
if(q===$){s=B.a.af(r.a,new A.i6())
r.d!==$&&A.P()
r.d=s
q=s}return q},
ga8(){var s,r=this,q=r.e
if(q===$){s=B.a.af(r.a,new A.i5())
r.e!==$&&A.P()
r.e=s
q=s}return q},
a9(a){var s,r,q,p,o,n,m,l=this
if(l.ga8()&&!isNaN(l.x))return l.w
if(l.x===a)return l.w
l.x=a
s=l.a
r=s.length
if(r===0)return l.w=null
if(r===1){q=l.b
if(q===3||q===4)s=null
else{if(0>=r)return A.a(s,0)
s=s[0].a9(a)}return l.w=s}q=l.b
if(q===3){if(0>=r)return A.a(s,0)
return l.w=s[0].a9(a)}if(q===4){if(0>=r)return A.a(s,0)
p=s[0].a9(a)
if(p==null)return l.w=null
for(o=1;o<s.length;++o){n=s[o].a9(a)
if(n==null)return l.w=null
p=p.bO(n)
if(p.a>=p.c||p.b>=p.d)return l.w=null}return l.w=p}for(m=null,o=0;o<s.length;++o)m=A.cO(m,s[o].a9(a))
return l.w=m},
$iy:1}
A.i6.prototype={
$1(a){return t.t.a(a).gB()},
$S:1}
A.i5.prototype={
$1(a){return t.t.a(a).ga8()},
$S:1}
A.dA.prototype={
ga8(){return this.gB()},
ib(a,b){var s,r=this,q=r.c
if(q!=null)s=r.gB()&&!isNaN(r.d)||r.d===a
else s=!1
if(s){s=q.a
b.$flags&2&&A.c(b)
b[0]=s
b[1]=q.b
b[2]=q.c
b[3]=q.d
return!0}r.cr(a,b)
return!0},
a9(a){var s=this
if(s.gB()&&!isNaN(s.d))return s.c
if(s.d===a)return s.c
s.d=a
return s.c=s.cq(a)},
$iy:1}
A.an.prototype={
gB(){return this.e.a!=null},
cq(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.n(a),f=g.length
if(f===0)return B.aw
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
cr(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.n(a),f=g.length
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
cq(a){var s,r,q,p=this.r.n(a),o=this.w.n(a),n=o.length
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
cr(a,b){var s,r,q,p=this.r.n(a),o=this.w.n(a),n=o.length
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
A.b_.prototype={
gB(){var s,r=this,q=!1
if(r.r.a!=null)if(r.w.a!=null)if(r.x.a!=null)if(r.y.a!=null)if(r.z.a!=null){s=r.Q
s=s==null?null:s.a!=null
if(s!==!1){q=r.as
q=q==null?null:q.a!=null
q=q!==!1}}return q},
cq(a){var s,r,q,p=this,o=p.w.n(a),n=p.y.n(a)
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
cr(a,b){var s,r,q,p=this,o=p.w.n(a),n=p.y.n(a)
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
fo(d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=t.bp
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
a5=B.c.bA(l)*2
for(d5=Math.abs(c)<=0.0001,a6=a1!==0,a7=a5-2,a8=h*e/2,a9=a5-1,b0=Math.abs(b)<=0.0001,b1=!1,b2=0;b2<a5;++b2,a4=b3,a0=b6,a=b5,a3=b8,a2=b7){b3=b1?o:k
b4=a6&&b2===a7?a8:g
if(a6&&b2===a9)b3=a1
b5=Math.sin(i)
b6=Math.cos(i)
b7=r+b3*b6
b8=q+b3*b5
if(d5&&b0)d8.$2(b7,b8)
else{b9=A.iH(a,a0,a4)
c0=A.iH(b5,b6,b3)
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
b1=!b1}e0.$0()}else{d0=B.c.aL(l)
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
if(d5){d2=A.iH(a,a0,o)
d3=A.iH(b5,b6,o)
d9.$8(a2-d*d2.a,a3-d*d2.b,b7+d*d3.a,b8+d*d3.b,b7,b8,a2,a3)}else d8.$2(b7,b8)
i+=h}e0.$0()}}}
A.aD.prototype={
gby(){var s,r=this,q=r.as
if(q===$){s=B.a.af(r.a,new A.ie())
r.as!==$&&A.P()
r.as=s
q=s}return q},
gdI(){var s,r=this,q=r.ax
if(q===$){s=r.de(0)
r.ax!==$&&A.P()
r.ax=s
q=s}return q},
fY(){var s,r=this
if(r.e||r.z!=null||r.a.length!==1)return null
s=B.a.gad(r.a)
while(s instanceof A.M)s=s.a
if((s instanceof A.aK||s instanceof A.an||s instanceof A.b_)&&s.gB())return s
return null},
de(a){var s,r,q,p
for(s=this.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.O)(s),++p)q=A.cO(q,s[p].a9(a))
return q},
gB(){var s,r=this,q=!1
if(r.gby())if(r.b.a!=null)if(r.c.a!=null)if(r.d.a!=null){s=r.y
s=s==null?null:s.gB()
if(s!==!1){q=r.z
q=q==null?null:q.gB()
q=q!==!1}}return q},
cs(a){var s,r,q,p,o=this,n=o.c.n(a)
if(0>=n.length)return A.a(n,0)
if(A.b7(n[0])<=0)return null
if(o.e){n=o.d.n(a)
if(0>=n.length)return A.a(n,0)
s=n[0]
if(s<=0)return null
r=o.w===1?Math.max(1.42,o.x):1.42
q=s*0.5*r+1}else q=0
p=o.gby()?o.gdI():o.de(a)
if(p==null)return null
return q===0?p:p.hF(q)},
cM(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c.n(a)
if(0>=c.length)return A.a(c,0)
if(A.b7(c[0])<=0)return!1
if(d.e){c=d.d.n(a)
if(0>=c.length)return A.a(c,0)
s=c[0]
if(s<=0)return!1
r=d.w===1?Math.max(1.42,d.x):1.42
q=s*0.5*r+1}else q=0
if(d.gby()){p=d.gdI()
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
if(!A.bP(c[0],a,b,a0))return!1
if(q!==0){c=b[0]
b.$flags&2&&A.c(b)
b[0]=c-q
b[1]=b[1]-q
b[2]=b[2]+q
b[3]=b[3]+q}return!0}for(n=!1,m=0,l=0,k=0,j=0,i=0;i<c.length;++i){if(!A.bP(c[i],a,b,a0))continue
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
A.ie.prototype={
$1(a){return t.t.a(a).ga8()},
$S:1}
A.bz.prototype={
aJ(a){var s=this.a,r=s.length
if(r>=a)return s
while(r<a)r*=2
return this.a=new Float64Array(r)},
P(a){var s=a?256:4096
if(this.a.length>s)this.a=new Float64Array(256)},
ak(){return this.P(!1)}}
A.a8.prototype={
gN(a){return this.f===0&&this.r===0&&!this.x},
j(a){var s=this
s.w=s.r=s.f=0
s.x=!1},
P(a){var s,r,q=this
q.j(0)
s=a?512:8192
if(q.a.length>s){q.a=new Float32Array(512)
q.b=new Float32Array(512)}r=a?32:512
if(q.c.length>r){q.c=new Int32Array(32)
q.d=new Int32Array(32)
q.e=new Uint8Array(32)}},
ak(){return this.P(!1)},
e5(){var s=this,r=Math.max(1,s.f),q=A.cu(Math.max(1,s.r),r)
B.d.A(q.a,0,s.f,s.a)
B.d.A(q.b,0,s.f,s.b)
B.f.A(q.c,0,s.r,s.c)
B.f.A(q.d,0,s.r,s.d)
B.l.A(q.e,0,s.r,s.e)
q.f=s.f
q.r=s.r
return q},
hv(a){while(this.a.length<a)this.dj()},
dj(){var s,r=this,q=r.a,p=q.length*2,o=new Float32Array(p)
B.d.A(o,0,r.f,q)
s=new Float32Array(p)
B.d.A(s,0,r.f,r.b)
r.a=o
r.b=s},
ea(a){while(this.c.length<a)this.di()},
di(){var s=this,r=s.c,q=r.length*2,p=new Int32Array(q)
B.f.A(p,0,s.r,r)
s.c=p
r=new Int32Array(q)
B.f.A(r,0,s.r,s.d)
s.d=r
r=new Uint8Array(q)
B.l.A(r,0,s.r,s.e)
s.e=r},
a6(a){var s,r,q,p=this
if(p.x)p.a4()
p.x=!0
p.w=p.f
if(p.r===p.c.length)p.di()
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
if(Math.abs(a-p)+Math.abs(b-r[q])<1e-7)return}if(s===o.a.length)o.dj()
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
cn(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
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
a0.cn(a1,a2,m,l,g,f,c,b,a9,a)
a0.cn(c,b,e,d,i,h,a7,a8,a9,a)},
W(a,b,c,d,e,f,g,h,i){return this.cn(a,b,c,d,e,f,g,h,i,0)},
a4(){var s,r,q,p,o,n,m,l,k,j,i=this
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
ae(a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a9.r
if(a8===0||a9.f===0)return
a7.hv(a7.f+a9.f)
a7.ea(a7.r+a8)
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
a7.a6(m[e]===1)
a=a7.f
if(k){a0=a+b
B.d.T(s,a,a0,q,d)
B.d.T(r,a,a0,p,d)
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
a7.a4()}}}
A.au.prototype={
j(a){var s=this
s.b=0
s.d=s.c=2147483647
s.f=s.e=0},
aS(a){var s=this,r=[s.a,s.b,s.c,s.d,s.e,s.f],q=r[0],p=r[1],o=r[2],n=r[3],m=r[4],l=r[5]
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
P(a){var s
this.j(0)
s=a?1024:16384
if(this.a.gt().length>s*2)this.a.ap(2048,0)},
ak(){return this.P(!1)},
aY(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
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
q.ap(q.gt().length*2,f.b*2)}g=f.a.gt()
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
eB(a){var s,r,q,p,o,n,m,l,k,j,i=this
if(a===0){i.j(0)
return}s=i.a.gt()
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
s[j]=(l&4294967040|k-1)>>>0}i.b=B.b.Z(o,2)}}
A.fh.prototype={
hW(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
c.j(0)
if(a0>=a2||a1>=a3||a.r===0)return
s=d.b
r=s.length
q=r===0
if(q||a3>r){s=q?d.a:r*2
p=Math.max(a3,s)
s=new Int32Array(p)
B.f.aB(s,0,p,-1)
d.b=s}else{q=d.fy
o=d.fx
if(q>=o){n=Math.max(0,o)
m=Math.min(r,q+1)
if(m>n)B.f.aB(s,n,m,-1)}}if(d.c.length===0){d.c=new Int32Array(8192)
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
d.c2()
d.go=A.cY(g)
d.id=A.cY(f)
for(e=i+1;e<h;++e){if(!(e<s))return A.a(k,e)
q=k[e]
if(!(e<r))return A.a(j,e)
o=j[e]
d.dB(A.cY(q),A.cY(o))}d.dB(A.cY(g),A.cY(f))}d.eL(b,c)},
hX(a,b,c,d,e,f,g,h,i,j,k){if(k===0||c>=e||d>=f||a.r===0)return!0
return!1},
c2(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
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
dD(a,b){var s=this
if(s.ok){if(s.k1===a&&s.k2===b)return
s.c2()}s.k1=a
s.k2=b
s.k4=s.k3=0
s.ok=!0},
az(a,b,c,d,e){var s,r=this
if(e===0)return
s=r.ch
if(b<s){r.dD(s,a)
r.k3+=e
return}if(b>=r.cx)return
r.dD(b,a)
r.k3+=e
r.k4=r.k4+(c+d)*e},
aF(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=e-c
if(f===0||a<g.CW||a>=g.cy)return
s=B.b.aP(B.b.J(b,8),32)
r=B.b.aP(B.b.J(d,8),32)
q=s*256
p=r*256
if(s===r){g.az(a,s,b-q,d-q,f)
return}o=d-b
n=b-q
if(d>b){m=g.ch
if(s<m){if(r<m){g.az(a,m,0,0,f)
return}l=c+B.b.R((g.db-b)*f,o)
g.az(a,m,0,0,l-c)
s=g.ch
k=l
n=0}else k=c
for(;;){if(!(s<r&&s<g.cx))break
j=s+1
i=c+B.b.R((j*256-b)*f,o)
g.az(a,s,n,256,i-k)
k=i
s=j
n=0}if(s<g.cx)g.az(a,s,n,d-p,e-k)}else{m=g.cx
if(s>=m){if(r>=m)return
l=c+B.b.R((g.dy-b)*f,o)
s=m-1
k=l
n=256}else k=c
for(;;){if(!(s>r&&s>=g.ch))break
i=c+B.b.R((s*256-b)*f,o)
g.az(a,s,n,0,i-k);--s
k=i
n=256}m=g.ch
h=e-k
if(s<m)g.az(a,m,0,0,h)
else g.az(a,s,n,d-p,h)}},
dB(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.go,a=c.id
c.go=a0
c.id=a1
s=a0-b
r=a1-a
if(r===0)return
q=B.b.aP(B.b.J(a,8),32)
p=B.b.aP(B.b.J(a1,8),32)
o=c.CW
n=q<o
if(n&&p<o)return
m=c.cy
l=q>=m
if(l&&p>=m)return
if(q===p){k=q*256
c.aF(q,b,a-k,a0,a1-k)
return}if(r>0){if(n){j=c.dx
i=b+B.b.R((j-a)*s,r)
h=j
q=o}else{h=a
i=b}for(;;){if(!(q<p&&q<c.cy))break
o=q+1
g=o*256
f=b+B.b.R((g-a)*s,r)
c.aF(q,i,h-q*256,f,256)
h=g
i=f
q=o}if(q<c.cy){n=q*256
c.aF(q,i,h-n,a0,a1-n)}}else{if(l){j=c.fr
i=b+B.b.R((j-a)*s,r)
q=m-1
h=j}else{h=a
i=b}if(q===p){if(q>=o){k=q*256
c.aF(q,i,h-k,a0,a1-k)}return}e=q*256
d=b+B.b.R((e-a)*s,r)
if(q>=o)c.aF(q,i,h-e,d,0);--q
i=d
for(;;){if(!(q>p&&q>=c.CW))break
f=b+B.b.R((q*256-a)*s,r)
c.aF(q,i,256,f,0);--q
i=f}if(q>=c.CW)c.aF(q,i,256,a0,a1-q*256)}},
eL(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.c2()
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
if(k>m&&l!==0){j=A.jG(l*512,a)
if(j>0)b.aY(o,m,k-m,j)}s=i.d
if(!(n<s.length))return A.a(s,n)
l+=s[n]
s=i.e
if(!(n<s.length))return A.a(s,n)
j=A.jG(l*512-s[n],a)
if(j>0)b.aY(o,k,1,j)
m=k+1
s=i.f
if(!(n<s.length))return A.a(s,n)
n=s[n]}if(l!==0&&m<i.cx){j=A.jG(l*512,a)
if(j>0)b.aY(o,m,i.cx-m,j)}}i.fy=i.CW-1
i.fx=i.cy}}
A.fS.prototype={
$3(a,b,c){A.l9(this.a,this.b,this.c,b,c,a)},
$S:69}
A.fP.prototype={
$3(a,b,c){var s=this.a,r=this.b
return B.b.F(B.c.O((a*(255-s)+b*(255-r)+r*s*c)/255),0,this.c)},
$S:70}
A.fR.prototype={
$1(a){var s,r,q=this
a+=q.a
s=q.b
if(s<0){r=q.c
a=r+(a-r)*r/(r-s)}s=q.d
if(s>1){r=q.c
a=r+(a-r)*(1-r)/(s-r)}return a},
$S:71}
A.ct.prototype={
gp(a){return this.b}}
A.i4.prototype={
V(){var s,r,q=this,p=q.a,o=q.b,n=q.d
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.d=n},
ca(a){var s,r,q=this,p=null,o=q.d
if(o>=q.b)throw A.h(A.I("Unexpected end of JSON at "+o,p,p))
s=q.a
if(!(o>=0&&o<s.length))return A.a(s,o)
r=s[o]
if(r===123)return q.fH()
if(r===91)return q.fD(a)
if(r===34){if(q.c&&a==="nm"){q.h3()
return""}if(a==="ty"||a==="mode")return q.dv(!0,!0)
return q.du(!1)}if(r===116){q.fI()
return!0}if(r===102){q.fE()
return!1}if(r===110)return q.fF()
if(r>=48&&r<=57||r===45)return q.fG()
throw A.h(A.I("Unexpected byte "+r+" at "+o,p,p))},
fH(){var s,r,q,p,o,n,m,l,k=this,j=null
if(++k.e>256)throw A.h(A.I("JSON nesting depth exceeds 256 at "+k.d,j,j));++k.d
k.V()
s=A.R(t.N,t.z)
r=k.d
q=k.b
if(r<q){p=k.a
if(!(r>=0&&r<p.length))return A.a(p,r)
p=p[r]===125}else p=!1
if(p){k.d=r+1;--k.e
return s}for(r=k.a,p=r.length;;){o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==34}else n=!0
if(n)throw A.h(A.I("Expected object key at "+o,j,j))
m=k.du(!0)
k.V()
o=k.d
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==58}else n=!0
if(n)throw A.h(A.I('Expected ":" at '+o,j,j))
k.d=o+1
k.V()
s.m(0,m,k.ca(m))
k.V()
o=k.d
if(o>=q)throw A.h(A.I("Unterminated object at "+o,j,j))
if(!(o>=0&&o<p))return A.a(r,o)
l=r[o]
if(l===44){k.d=o+1
k.V()
continue}if(l===125){k.d=o+1;--k.e
return s}throw A.h(A.I('Expected "," or "}" at '+o,j,j))}},
fD(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(++i.e>256)throw A.h(A.I("JSON nesting depth exceeds 256 at "+i.d,h,h))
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
if(r){n=i.hd()
if(n!=null){--i.e
return n}i.d=s
i.V()}r=i.d
if(r<q){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
m=p[r]}else m=0
if(m>=48&&m<=57||m===45){l=i.hc(a==="k"||a==="s"||a==="e"||a==="to"||a==="ti")
if(l!=null){--i.e
return l}i.d=s
i.V()}k=[]
for(s=i.a,r=s.length;;){k.push(i.ca(h))
i.V()
p=i.d
if(p>=q)throw A.h(A.I("Unterminated array at "+p,h,h))
if(!(p>=0&&p<r))return A.a(s,p)
j=s[p]
if(j===44){i.d=p+1
i.V()
continue}if(j===93){i.d=p+1;--i.e
return k}throw A.h(A.I('Expected "," or "]" at '+p,h,h))}},
hd(){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.f,f=i.a,e=i.b
for(s=f.length,r=0;;){q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==91}else p=!0
if(p)return h
i.d=q+1
i.V()
o=i.cg()
if(o==null||Math.abs(o)>34028234663852886e22)return h
i.V()
q=i.d
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==44}else p=!0
if(p)return h
i.d=q+1
i.V()
n=i.cg()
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
return new A.ct(j,r)}return h}},
hc(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.r,f=h.a,e=h.b
for(s=f.length,r=0;;r=n){q=h.cg()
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
B.h.A(i,0,n,g)
return i}return null}},
cg(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=g.b,c=g.d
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
h=A.jS(A.eA(e,c,i))
if(h==null||!isFinite(h))return f
g.d=i
return h}if(k){h=A.jS(A.eA(e,c,q))
if(h==null||!isFinite(h))return f
g.d=q
return h}g.d=q
if(j===0)h=o
else{if(!(j<16))return A.a(B.r,j)
h=o/B.r[j]}return r?-h:h},
fG(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="Invalid number at ",b=null,a="Non-finite JSON number at ",a0=d.a,a1=d.b,a2=d.d,a3=a0.length
if(!(a2>=0&&a2<a3))return A.a(a0,a2)
s=a0[a2]===45
if(s){r=a2+1
if(r>=a1)throw A.h(A.I(c+a2,b,b))}else r=a2
if(!(r<a3))return A.a(a0,r)
q=a0[r]
if(q<48||q>57)throw A.h(A.I(c+a2,b,b))
p=0
o=0
if(q===48){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n>=48&&n<=57}else n=!1
if(n)throw A.h(A.I("Leading zero in number at "+a2,b,b))}else while(r<a1){if(!(r<a3))return A.a(a0,r)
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
if(o<15){p=p*10+m;++j}else l=!0;++o;++i}if(i===r)throw A.h(A.I("Invalid fraction at "+a2,b,b))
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
if(!n)break;++i}if(i===r)throw A.h(A.I("Invalid exponent at "+a2,b,b))
r=i
k=!0
l=!0}d.d=r
if(!k&&!l){if(s&&p===0)return-0.0
return s?-p:p}if(l){h=A.eA(a0,a2,r)
if(k){g=A.m1(h)
if(!isFinite(g))throw A.h(A.I(a+a2,b,b))
return g}f=A.kZ(h,b)
if(f!=null)return f
e=A.m1(h)
if(!isFinite(e))throw A.h(A.I(a+a2,b,b))
return e}if(j===0)g=p
else{if(!(j<16))return A.a(B.r,j)
g=p/B.r[j]}return s?-g:g},
h3(){var s,r,q,p=this,o=null,n=p.a,m=p.b,l=++p.d
for(s=n.length,r=l;r<m;){if(!(r>=0&&r<s))return A.a(n,r)
q=n[r]
if(q===34){p.d=r+1
return}if(q===92){p.dt(l-1)
return}if(q<32)throw A.h(A.I(u.f+r,o,o));++r}throw A.h(A.I("Unterminated string at "+l,o,o))},
dv(a,b){var s,r,q,p,o,n,m=this,l=null,k=m.a,j=m.b,i=++m.d
for(s=k.length,r=i,q=!0;r<j;){if(!(r>=0&&r<s))return A.a(k,r)
p=k[r]
if(p===34){m.d=r+1
o=r-i
if(o===0)return""
if(a&&q){n=b?A.nN(k,i,o):A.nM(k,i,o)
if(n!=null)return n}if(q)return A.eA(k,i,r)
s=t.L.a(A.eE(k,i,r))
return new A.eZ(!1).d7(s,0,l,!0)}if(p===92)return m.dt(i-1)
if(p<32)throw A.h(A.I(u.f+r,l,l))
if(p>=128)q=!1;++r}throw A.h(A.I("Unterminated string at "+i,l,l))},
du(a){return this.dv(a,!1)},
dt(a){var s,r,q=null,p=this.a,o=this.b,n=a+1
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r===92){n+=2
continue}if(r===34){s=n+1
this.d=s
s=t.L.a(A.eE(p,a,s))
return A.E(B.y.e8(new A.eZ(!1).d7(s,0,q,!0),q))}++n}throw A.h(A.I("Unterminated escaped string at "+a,q,q))},
fI(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===114){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}if(m){p.d=n
return!0}throw A.h(A.I("Invalid token at "+o,null,null))},
fE(){var s,r,q,p=this,o=p.d,n=o+5,m=!1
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
return!1}throw A.h(A.I("Invalid token at "+o,null,null))},
fF(){var s,r,q,p=this,o=p.d,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===108}}}if(m){p.d=n
return null}throw A.h(A.I("Invalid token at "+o,null,null))}}
A.fX.prototype={}
A.ed.prototype={
H(a,b){var s
if(b==null)return!1
if(this!==b)s=b instanceof A.ed&&A.j7(b)===A.j7(this)&&b.a===this.a
else s=!0
return s},
ga_(a){return A.eq(A.j7(this),this.a,B.m,B.m)}}
A.fl.prototype={
h4(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.w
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
if(p){B.a.m(b,a,$.kv())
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
p=A.dp(j+p)
h=m+1
if(!(h<q))return A.a(r,h)
h=A.dp(i+r[h])
if(!(n>=0&&n<k))return A.a(l,n)
g=l[n]
f=m+2
if(!(f<q))return A.a(r,f)
f=A.dp(g+r[f])
e=n+1
if(!(e<k))return A.a(l,e)
e=l[e]
k=m+3
if(!(k<q))return A.a(r,k)
e=new Float32Array(A.aO(A.f([j,i,p,h,f,A.dp(e+r[k]),g,e],t.n)))
q=new A.dS(e,new Float32Array(129))
q.eM(l,o,n,r,m)
B.a.m(b,a,q)
return q}B.a.m(b,a,$.kv())
return c},
ct(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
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
A.S.prototype={
gbe(){var s=this.a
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
if(b9<B.h.ga5(r)){B.d.A(b8,0,o,q)
return b8}if(b9>=B.h.gaj(r)){B.d.T(b8,0,o,q,(r.length-1)*p)
return b8}n=b7.r
m=r.length
l=m-1
k=!0
if(n<l){if(!(n<m))return A.a(r,n)
if(!(b9<r[n])){k=n+1
if(!(k<m))return A.a(r,k)
k=b9>=r[k]}}if(k){for(j=0;j+1<l;){i=B.b.J(j+l,1)
if(!(i<m))return A.a(r,i)
if(r[i]<=b9)j=i
else l=i}b7.r=j
n=j}h=n*p
k=s.d
g=k.length
if(!(n>=0&&n<g))return A.a(k,n)
f=k[n]
if((f&1)!==0){B.d.T(b8,0,o,q,h)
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
if(a<=0){B.d.T(b8,0,o,q,h)
return b8}if(a>=1){B.d.T(b8,0,o,q,d)
return b8}m=2*m+n
if(!(m<g))return A.a(k,m)
a0=k[m]
a1=B.b.J(f,4)
m=(f&8)===0
a2=!m
a3=s.h4(n)
if(m)n=a3==null&&a1>1
else n=!0
a4=n?a:s.ct(a0,a)
if(a3!=null)a3.eA(isNaN(a4)?0:B.c.F(a4,0,1),b8)
else if(b7.f){a5=isNaN(a4)?0:B.c.F(a4,0,1)
for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){k=h+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=$.mi()
k=B.b.F(B.c.O(k*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
a7=g[k]
k=d+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=B.b.F(B.c.O(q[k]*255),0,255)
if(!(k>=0&&k<256))return A.a(g,k)
k=A.fU(a7+(g[k]-a7)*a5)
m&2&&A.c(b8)
b8[a6]=k}}else if(s.x)if(a1<=1||a2){if(m){if(a4===0){B.d.T(b8,0,o,q,h)
return b8}if(a4===1){B.d.T(b8,0,o,q,d)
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
b8[a6]=b5+(k-b5)*a4}}else for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){b6=s.ct(a0+4*B.b.a1(a6,a1),a)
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
k=A.dq(k,q[a9],a4)
m&2&&A.c(b8)
b8[a6]=k
k=b0+1
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+1
if(!(g<n))return A.a(q,g)
b8[a6+1]=A.dq(k,q[g],a4)
g=b0+2
if(!(g<n))return A.a(q,g)
g=q[g]
k=a9+2
if(!(k<n))return A.a(q,k)
b8[a6+2]=A.dq(g,q[k],a4)
k=b0+3
if(!(k<n))return A.a(q,k)
k=q[k]
g=a9+3
if(!(g<n))return A.a(q,g)
b8[a6+3]=A.dq(k,q[g],a4)
a6+=4
b0+=4
a9+=4}for(;a6<o;++a6,++b0,++a9){if(!(b0>=0&&b0<n))return A.a(q,b0)
k=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
k=A.dq(k,q[a9],a4)
m&2&&A.c(b8)
b8[a6]=k}}else for(n=q.length,m=b8.$flags|0,a6=0;a6<o;++a6){b6=s.ct(a0+4*B.b.a1(a6,a1),a)
k=h+a6
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
g=d+a6
if(!(g>=0&&g<n))return A.a(q,g)
g=A.dq(k,q[g],b6)
m&2&&A.c(b8)
b8[a6]=g}return b8}}
A.dS.prototype={
eM(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.length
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
j=A.dp(j+(isFinite(k)?k:0))
h.$flags&2&&A.c(h)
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
return A.dp(n*n*n*s+r*n*a*q+r*a*a*p+a*a*a*m[o])},
eA(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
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
o=B.d.gaj(s)*a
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
s=h.bn(i,0)
b.$flags&2&&A.c(b)
r=b.length
if(0>=r)return A.a(b,0)
b[0]=s
s=h.bn(i,1)
b.$flags&2&&A.c(b)
if(1>=r)return A.a(b,1)
b[1]=s}}
A.dw.prototype={
e9(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=J.V(i)
switch(A.i(A.Z(h.h(i,0)))){case 0:s=h.h(i,1)==null?null:A.E(h.h(i,1))
r=A.i(A.Z(h.h(i,2)))
r=new A.dQ([0,A.aw(h.h(i,3)),s,0,r])
i=r
break
case 1:s=A.E(h.h(i,1))
i=new A.c9([1,t.w.a(h.h(i,2)),s,A.aw(h.h(i,3))])
break
case 2:s=A.i(A.Z(h.h(i,1)))
r=A.E(h.h(i,2))
q=A.E(h.h(i,3))
p=A.Z(h.h(i,4))
o=A.i(A.Z(h.h(i,5)))
n=A.i(A.Z(h.h(i,6)))
m=A.i(A.Z(h.h(i,7)))
l=A.i(A.Z(h.h(i,8)))
n=new A.dJ([2,q,r,p,o,m,A.aw(h.h(i,9)),s,l,n])
i=n
break
case 5:s=A.i(A.Z(h.h(i,1)))
r=A.E(h.h(i,2))
q=A.E(h.h(i,3))
p=A.i(A.Z(h.h(i,4)))
o=A.i(A.Z(h.h(i,5)))
n=A.Z(h.h(i,6))
m=A.Z(h.h(i,7))
l=A.i(A.Z(h.h(i,8)))
k=A.i(A.Z(h.h(i,9)))
j=A.i(A.Z(h.h(i,10)))
l=new A.dK([5,q,r,m,k,A.aw(h.h(i,11)),s,n,o,p,j,l])
i=l
break
case 4:i=B.am
break
default:i=A.D(B.Q)}return i}}
A.jn.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.length
if(p<a){s=Math.max(65536,p)
while(s<a)s*=2
r.b=0
r=r.a=new Uint32Array(s)}else r=q
return r},
$S:72}
A.jp.prototype={
$3(a,b,c){var s=$.a0,r=$.cP
return new A.b1(this.a.gcu()-a,s-b.a-c,r-b.b)},
$S:73}
A.jo.prototype={
$1(a){var s,r=this.b
if(r.gt().length<a){s=Math.max(65536,r.gt().length)
while(s<a)s*=2
this.a.b=0
r.ap(s,0)}},
$S:19}
A.jq.prototype={
$1(a){return A.eE(this.a.gt(),0,a)},
$S:75}
A.jr.prototype={
$1(a){var s,r=this,q=r.b,p=q.gt().length>262144||r.a.a.length>262144
if(!p){r.a.b=0
return}if(a<=65536){s=r.a
if(++s.b>=16){s.b=0
if(q.gt().length>262144)q.ap(65536,0)
if(s.a.length>262144)s.a=new Uint32Array(65536)}}else r.a.b=0},
$S:19}
A.jA.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n=this.a,m=n.D(0,a)
if(m==null)return
n.m(0,a,m)
n=this.b
s=n.h(0,a)
r=(s==null?0:s)+1
n.m(0,a,r)
n=this.c
q=n.h(0,a)
if(q==null){q=A.R(t.N,t.B)
n.m(0,a,q)}p=d?1:c
o=q.h(0,b)
q.m(0,b,new A.dM(r,o==null?p:Math.max(o.b,p)))
if(q.gp(q)>1)q.bd(0,new A.jB(b,r))},
$S:10}
A.jB.prototype={
$2(a,b){A.E(a)
t.B.a(b)
return a!==this.a&&this.b-b.a>32},
$S:77}
A.jt.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n,m=this,l=m.a
if(!l.aH(a))return
s=m.b
r=s.h(0,a)
if(r!=null&&r.gaN(r))for(q=r.geb(),q=q.gG(q),p=m.c;q.v();){o=q.gC()
if(!p.eg(o.a,o.b.b))return}else{q=d?1:c
if(!m.c.eg(b,q))return}s.D(0,a)
m.d.D(0,a)
n=l.D(0,a)
if(n==null)return
m.e.cH(n)},
$S:10}
A.js.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.D(0,a)
if(j!=null)l.b.cH(j)
s=l.c
s.D(0,a)
r=l.d
r.D(0,a)
l.e.D(0,a)
for(q=l.b,p=A.p(k).i("a2<1>");k.a>=24;){o=new A.a2(k,p).gG(0)
if(!o.v())A.D(A.aU())
n=o.gC()
m=k.D(0,n)
m.toString
s.D(0,n)
r.D(0,n)
q.cH(m)}k.m(0,a,b)},
$S:78}
A.jz.prototype={
$2(a,b){var s=this.a.h(0,b),r=s==null?new A.dN(3,b,a):new A.c8(1,s,a)
this.b.ac(r)},
$S:79}
A.ju.prototype={
$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(p5,p6,p7,p8,p9,q0,q1,q2,q3,q4,q5,q6,q7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1,p2,p3=this,p4=null
try{n2={}
n3=p5>=0
if(n3&&0!==p6){p3.a.ac(new A.cI(5,q2,p3.b.at))
return}s=A.aV(q4,p4,!1,t.fX)
r=!0
q=0
n4=p3.b
for(;;){n5=q
if(typeof n5!=="number")return n5.Y()
if(!(n5<q4))break
n5=q
if(typeof n5!=="number")return A.l(n5)
p=A.m9(q5+n5,q6,p9)
o=n4.hS(p8,p)
if(o==null){r=!1
break}J.ay(s,q,o)
n5=q
if(typeof n5!=="number")return n5.I()
q=n5+1}if(r){n=new Uint8Array(q4)
m=A.f([],t.cF)
l=!1
k=q7
j=q0
i=-1
h=-1
g=0
for(;;){n5=g
if(typeof n5!=="number")return n5.Y()
if(!(n5<q4))break
n5=J.x(s,g)
n5.toString
f=n5
e=-1
d=0
for(;;){n5=d
n6=J.ad(m)
if(typeof n5!=="number")return n5.Y()
if(!(n5<n6))break
c=J.x(m,d)
n5=!0
if(c.a.c!==f.a.c)if(!(c.a.c.a===B.e&&f.a.c.a===B.e))n5=(f.a.d!==0||f.a.e!==0)&&c.a.d===f.a.d&&c.a.e===f.a.e&&c.hR(f)
if(n5){e=d
break}n5=d
if(typeof n5!=="number")return n5.I()
d=n5+1}n5=e
if(typeof n5!=="number")return n5.aQ()
if(n5>=0)J.ay(n,g,e)
else{b=J.ad(m)
J.mC(m,f)
J.ay(n,g,b)
if(f.a.c.a!==B.e){l=!0
n5=f.a
n6=k
if(typeof n6!=="number")return A.l(n6)
if(n5.c.d<n6)k=f.a.c.d
n5=f.a
n6=j
if(typeof n6!=="number")return A.l(n6)
if(n5.c.e<n6)j=f.a.c.e
n5=f.a
n6=i
if(typeof n6!=="number")return A.l(n6)
if(n5.c.f>n6)i=f.a.c.f
n5=f.a
n6=h
if(typeof n6!=="number")return A.l(n6)
if(n5.c.r>n6)h=f.a.c.r}}n5=g
if(typeof n5!=="number")return n5.I()
g=n5+1}if(!l){p3.a.ac(new A.bK([4,q4,0,0,0,0,-1,p8,0,0,0,0,new Uint8Array(0),0,q2,null,q4,0,q5,0,0,0,0,n4.at]))
return}n5=k
if(typeof n5!=="number")return n5.aa()
a=Math.max(0,n5-1)
n5=j
if(typeof n5!=="number")return n5.aa()
a0=Math.max(0,n5-1)
n5=i
if(typeof n5!=="number")return n5.I()
n5=Math.min(q7,n5+2)
n6=a
if(typeof n6!=="number")return A.l(n6)
a1=n5-n6
n6=h
if(typeof n6!=="number")return n6.I()
n6=Math.min(q0,n6+2)
n5=a0
if(typeof n5!=="number")return A.l(n5)
a2=n6-n5
a3=q7<=64?8:16
a4=q0<=64?8:16
n5=a1
n6=a3
if(typeof n5!=="number")return n5.I()
if(typeof n6!=="number")return A.l(n6)
n7=a3
if(typeof n7!=="number")return A.l(n7)
n7=B.c.R(n5+n6-1,n7)
n6=a3
if(typeof n6!=="number")return A.l(n6)
a5=Math.min(q7,n7*n6)
n6=a2
n7=a4
if(typeof n6!=="number")return n6.I()
if(typeof n7!=="number")return A.l(n7)
n5=a4
if(typeof n5!=="number")return A.l(n5)
n5=B.c.R(n6+n7-1,n5)
n7=a4
if(typeof n7!=="number")return A.l(n7)
a6=Math.min(q0,n5*n7)
n5=a
n6=a5
if(typeof n5!=="number")return n5.I()
if(typeof n6!=="number")return A.l(n6)
if(n5+n6>q7){n5=a5
if(typeof n5!=="number")return A.l(n5)
a=q7-n5}n5=a0
n6=a6
if(typeof n5!=="number")return n5.I()
if(typeof n6!=="number")return A.l(n6)
if(n5+n6>q0){n5=a6
if(typeof n5!=="number")return A.l(n5)
a0=q0-n5}a7=J.ad(m)
n5=a7
if(typeof n5!=="number")return n5.aD()
a8=n5>1?1:0
n6=a7
n7=a6
if(typeof n6!=="number")return n6.M()
if(typeof n7!=="number")return A.l(n7)
n8=a7
if(typeof n8!=="number")return n8.aa()
n9=a8
if(typeof n9!=="number")return A.l(n9)
a9=n6*n7+(n8-1)*n9
n9=a5
n8=a9
if(typeof n9!=="number")return n9.M()
if(typeof n8!=="number")return A.l(n8)
b0=n9*n8
n8=b0
if(typeof n8!=="number")return n8.av()
b1=n8<<2>>>0
b2=!0
b3=null
b4=p3.c.$1(b0)
b5=0
for(;;){n5=b5
n6=a7
if(typeof n5!=="number")return n5.Y()
if(typeof n6!=="number")return A.l(n6)
if(!(n5<n6))break
b6=J.x(m,b5)
n5=b5
n6=a6
n7=a8
if(typeof n6!=="number")return n6.I()
if(typeof n7!=="number")return A.l(n7)
if(typeof n5!=="number")return n5.M()
n8=a5
if(typeof n8!=="number")return A.l(n8)
b7=n5*(n6+n7)*n8
o0=!0
if(b6.a.c.a!==B.e){n5=b6.a.c
n5=n5.a===B.e?0:n5.f-n5.d+1
n6=a5
if(typeof n6!=="number")return A.l(n6)
if(!(n5<n6)){n5=b6.a.c
n5=n5.a===B.e?0:n5.r-n5.e+1
n6=a6
if(typeof n6!=="number")return A.l(n6)
n6=n5<n6
o0=n6}}b8=o0
if(b8){n5=a5
n6=a6
if(typeof n5!=="number")return n5.M()
if(typeof n6!=="number")return A.l(n6)
A.bi(b4,b7,n5*n6)}if(b6.a.c.a===B.e)n5=0
else{n5=b6.a
n6=a
if(typeof n6!=="number")return A.l(n6)
n6=n5.c.d-n6
n5=n6}if(b6.a.c.a===B.e)n6=0
else{n6=b6.a
n7=a0
if(typeof n7!=="number")return A.l(n7)
n7=n6.c.e-n7
n6=n7}b9=n4.ho(b6,b4,b7,a5,n5,n6,b8)
if(!b9){b2=!1
break}n5=a8
if(typeof n5!=="number")return n5.aD()
if(n5>0){n5=b5
if(typeof n5!=="number")return n5.I()
n6=a7
if(typeof n6!=="number")return A.l(n6)
n6=n5+1<n6
n5=n6}else n5=!1
if(n5){n5=b7
n6=a6
n7=a5
if(typeof n6!=="number")return n6.M()
if(typeof n7!=="number")return A.l(n7)
if(typeof n5!=="number")return n5.I()
c0=n5+n6*n7
A.bi(b4,c0,a5)}n5=b5
if(typeof n5!=="number")return n5.I()
b5=n5+1}b3=b4
if(b2){c1=J.k(a7,q4)
if(c1){c2=0
for(;;){m1=c2
if(typeof m1!=="number")return m1.Y()
if(!(m1<q4))break
if(J.x(n,c2)!==c2){c1=!1
break}m1=c2
if(typeof m1!=="number")return m1.I()
c2=m1+1}}m1=b3
m1.toString
c3=new Uint8Array(A.aO(A.eE(m1,0,b0)))
c4=n4.w
c5=2654435769
c6=2246822507
if(c4){c7=0
for(;;){m1=c7
m2=a7
if(typeof m1!=="number")return m1.Y()
if(typeof m2!=="number")return A.l(m2)
if(!(m1<m2))break
c8=J.x(m,c7).a.d
c9=J.x(m,c7).a.e
if(J.k(c8,0)&&J.k(c9,0)){c4=!1
break}d0=A.fd(c5,c6,c8,c9)
d1=null
d2=null
d1=d0.a
d2=d0.b
c5=d1
c6=d2
m1=c7
if(typeof m1!=="number")return m1.I()
c7=m1+1}}d3=null
d4=null
if(!c4){d3=0
d4=0}else{d1=c5
d2=c6
m1=a
if(typeof m1!=="number")return m1.aC()
m2=a0
if(typeof m2!=="number")return m2.aC()
m6=a5
if(typeof m6!=="number")return m6.aC()
m7=a6
if(typeof m7!=="number")return m7.aC()
d5=A.fd(d1,d2,(m1&65535|(m2&65535)<<16)>>>0,(m6&65535|(m7&65535)<<16)>>>0)
d6=null
d7=null
d6=d5.a
d7=d5.b
c5=d6
c6=d7
d8=A.kI(c5,c6,a7)
d9=null
e0=null
d9=d8.a
e0=d8.b
d3=d9
d4=e0}d1=n4.at
d2=a
d6=a0
d7=d3
d9=d4
e0=c1?p4:n
p3.a.ac(new A.bK([4,q4,a6,a5,d2,d6,-1,p8,d7,d9,0,0,c3,0,q2,e0,q4,a9,q5,a5,b1,a7,0,d1]))
p3.d.$1(b0)
p3.e.$4$poster(p7,p8,q6,q1)
return}}e1=q4>1?1:0
d1=e1
if(typeof d1!=="number")return A.l(d1)
e2=q4*q0+(q4-1)*d1
d1=e2
if(typeof d1!=="number")return A.l(d1)
e3=q7*d1
e4=q7*q0
p3.f.$1(e3)
d1=p3.r
e5=new A.jy(d1)
e6=0
n2.a=0
n2.b=-1
e7=0
e8=0
e9=0
f0=new Uint8Array(q4)
d2=t.S
f1=A.aV(q4,0,!1,d2)
f2=A.aV(q4,0,!1,d2)
f3=A.aV(q4,0,!1,d2)
f4=A.aV(q4,!1,!1,t.y)
f5=A.aV(q4,0,!1,d2)
f6=A.aV(q4,0,!1,d2)
f7=A.aV(q4,0,!1,d2)
f8=A.aV(q4,0,!1,d2)
n2.c=0
n2.d=-1
n2.e=!1
n2.f=q7
n2.r=q0
n2.w=n2.x=-1
f9=new A.jw(n2,f4,f2,f3,f5,f6,f7,f8,f1,e5,e4)
g0=new A.jv(n2,f9,f1,f2,f3,f4,f5,f6,f7,f8)
g1=null
g2=null
g3=null
p3.w.$4$poster(p7,p8,q6,q1);++n4.ay
try{g4=0
d6=p3.z
d7=p3.Q
d9=p3.as
e0=p3.at
n5=!q1
n6=p3.x
n7=0!==p6
n8=q6>1
n9=t.a
for(;;){o1=g4
if(typeof o1!=="number")return o1.Y()
if(!(o1<q4))break
A:{if(n3&&n7){p3.a.ac(new A.cI(5,q2,n4.at))
p3.d.$1(e3)
return}o1=g4
if(typeof o1!=="number")return A.l(o1)
g5=A.m9(q5+o1,q6,p9)
o1=g2
g6=o1==null?p4:J.x(o1,g5)
if(g6!=null){J.ay(f0,g4,g6);++n2.a
break A}o1=n2.c
o2=e1
if(typeof o2!=="number")return A.l(o2)
g7=o1*(q0+o2)
o2=g7
if(typeof o2!=="number")return o2.M()
g8=o2*q7
g9=n4.cK(g8,e5.$0(),p8,g5,q0,q1,q6,q7)
if(g9){++n2.a
o1=n4.ch
o2=n4.CW
o3=n4.cy
o4=n4.db
o5=n4.dx
h0=g0.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(o1,o2,g8,o3,n4.dy,n4.fr,o4,o5)
J.ay(f0,g4,h0)
o5=g2
if(o5==null){o6=A.R(d2,d2)
g2=o6
o1=o6}else o1=o5
J.ay(o1,g5,h0)
break A}if(g1==null)g1=n6.D(0,p7)
if(g1==null){p3.y.$2(q2,p7)
return}n6.m(0,p7,g1)
o7=!1
if(n5)if(n8){o1=g1.a.d
o1===$&&A.ac()
if(Math.abs(q3-o1)<1e-9){o1=g5
if(typeof o1!=="number")return o1.aQ()
if(o1>=0){o1=g5
if(typeof o1!=="number")return o1.Y()
o1=o1<q6}else o1=o7}else o1=o7
o7=o1}h1=o7
if(h1){o1=g1
o2=A.i(g5)
o8=o1.a.e2(o2,q6)}else o8=g5
h2=o8
if(!J.k(h2,g5)){h3=new A.jx(n2,n4,p8,q7,q0,q6,q1,h2,g5,e5,d6)
o1=g3
o9=o1==null?p4:J.x(o1,h2)
if(o9==null){o1=g2
o9=o1==null?p4:J.x(o1,h2)}h4=o9
if(h4!=null){h5=J.x(f1,h4)
o1=J.x(f4,h4)
o2=J.x(f5,h4)
o3=J.x(f6,h4)
h3.$2(h5,new A.bt([o1,J.x(f7,h4),J.x(f8,h4),o2,o3]))
J.ay(f0,g4,h4)
o3=g2
if(o3==null){o6=A.R(d2,d2)
g2=o6
o1=o6}else o1=o3
J.ay(o1,g5,h4)
break A}if(n4.cK(g8,e5.$0(),p8,h2,q0,q1,q6,q7)){h6=n4.ch
h7=n4.CW
o1=n4.cy
o2=n4.db
o3=n4.dx
h8=new A.bt([o1,n4.dy,n4.fr,o2,o3])
h3.$2(g8,h8)
o3=h8.a[0]
o2=h8.a[3]
o1=h8.a[4]
h9=g0.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(h6,h7,g8,o3,h8.a[1],h8.a[2],o2,o1)
J.ay(f0,g4,h9)
o1=g2
if(o1==null){o6=A.R(d2,d2)
g2=o6
o1=o6}J.ay(o1,g5,h9)
o1=g3
if(o1==null){p0=A.R(d2,d2)
g3=p0
o1=p0}J.ay(o1,h2,h9)
break A}}o1=h2
if(typeof o1!=="number")return A.l(o1)
i0=q3+o1
i1=d1.eE(0,g8,e4)
i2=d7.gcu()
i3=new A.cG($.a0,$.cP)
i4=0
A.lV(g1.a,i0,i1,q7,q0,d9,p4)
i5=e0.$3(i2,i3,i4)
o1=e7
o2=i5.a
if(typeof o1!=="number")return o1.I()
e7=o1+o2
o2=e8
o1=i5.b
if(typeof o2!=="number")return o2.I()
e8=o2+o1
o1=e9
o2=i5.c
if(typeof o1!=="number")return o1.I()
e9=o1+o2
o2=e6
if(typeof o2!=="number")return o2.I()
e6=o2+1
o2=i1
o1=o2.c
if(o1!=null){o3=n9.a(A.r($.m.memory).buffer)
p1=o2.b
o1=new Uint32Array(o3,o1,p1)}else{o1=o2.d
o1.toString}i6=A.m2(o1,q7,q0,0)
i7=n4.bS(i6,p8,h2,q0,q1,d6,g8,e5.$0(),q6,q7)
if(i7.a[2]>n2.b)n2.b=i7.a[2]
if(!J.k(h2,g5)){i8=n4.bz(p8,h2,q0,q1,g5,q6,q7)
if(i8.a[1]>n2.b)n2.b=i8.a[1]}o1=i7.a[3]
o2=i7.a[4]
o3=i6.a[0]
o4=i6.a[3]
o5=i6.a[4]
i9=g0.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(o1,o2,g8,o3,i6.a[1],i6.a[2],o4,o5)
J.ay(f0,g4,i9)
o5=g2
if(o5==null){o6=A.R(d2,d2)
g2=o6
o1=o6}else o1=o5
J.ay(o1,g5,i9)
if(h1){o1=g3
if(o1==null){p0=A.R(d2,d2)
g3=p0
o1=p0}J.ay(o1,h2,i9)}}o1=g4
if(typeof o1!=="number")return o1.I()
g4=o1+1}}finally{n4.hu()}if(!n2.e){d1=new Uint8Array(0)
d2=e6
d6=n2.a
d7=n2.b
n4=n4.at
d9=e7
e0=e8
p3.a.ac(new A.bK([4,d6,0,0,0,0,d7,p8,0,0,e9,e0,d1,d9,q2,null,q4,0,q5,0,0,0,d2,n4]))
p3.d.$1(e3)
p3.e.$4$poster(p7,p8,q6,q1)
return}j0=Math.max(0,n2.f-1)
j1=Math.max(0,n2.r-1)
d1=Math.min(q7,n2.x+2)
d2=j0
if(typeof d2!=="number")return A.l(d2)
j2=d1-d2
d2=Math.min(q0,n2.w+2)
d1=j1
if(typeof d1!=="number")return A.l(d1)
j3=d2-d1
j4=q7<=64?8:16
j5=q0<=64?8:16
d1=j2
d2=j4
if(typeof d1!=="number")return d1.I()
if(typeof d2!=="number")return A.l(d2)
d6=j4
if(typeof d6!=="number")return A.l(d6)
d6=B.c.R(d1+d2-1,d6)
d2=j4
if(typeof d2!=="number")return A.l(d2)
j6=Math.min(q7,d6*d2)
d2=j3
d6=j5
if(typeof d2!=="number")return d2.I()
if(typeof d6!=="number")return A.l(d6)
d1=j5
if(typeof d1!=="number")return A.l(d1)
d1=B.c.R(d2+d6-1,d1)
d6=j5
if(typeof d6!=="number")return A.l(d6)
j7=Math.min(q0,d1*d6)
d1=j0
d2=j6
if(typeof d1!=="number")return d1.I()
if(typeof d2!=="number")return A.l(d2)
if(d1+d2>q7){d1=j6
if(typeof d1!=="number")return A.l(d1)
j0=q7-d1}d1=j1
d2=j7
if(typeof d1!=="number")return d1.I()
if(typeof d2!=="number")return A.l(d2)
if(d1+d2>q0){d1=j7
if(typeof d1!=="number")return A.l(d1)
j1=q0-d1}d1=n2.c
j8=d1>1?1:0
d2=j7
if(typeof d2!=="number")return A.l(d2)
d6=j8
if(typeof d6!=="number")return A.l(d6)
j9=d1*d2+(d1-1)*d6
d6=j6
d2=j9
if(typeof d6!=="number")return d6.M()
if(typeof d2!=="number")return A.l(d2)
k0=d6*d2
d2=k0
if(typeof d2!=="number")return d2.av()
k1=d2<<2>>>0
k2=d1===q4
if(k2){k3=0
for(;;){d1=k3
if(typeof d1!=="number")return d1.Y()
if(!(d1<q4))break
if(J.x(f0,k3)!==k3){k2=!1
break}d1=k3
if(typeof d1!=="number")return d1.I()
k3=d1+1}}k4=k2?p4:f0
k5=J.k(j0,0)&&J.k(j1,0)&&J.k(j6,q7)&&J.k(j7,q0)&&n2.c===q4
k6=e5.$0()
k7=null
if(k5){d1=j8
if(typeof d1!=="number")return d1.aD()
if(d1>0){k8=1
for(;;){d1=k8
d2=n2.c
if(typeof d1!=="number")return d1.Y()
if(!(d1<d2))break
d1=k8
d2=j8
if(typeof d2!=="number")return A.l(d2)
if(typeof d1!=="number")return d1.M()
k9=(d1*(q0+d2)-1)*q7
A.bi(k6,k9,q7)
d1=k8
if(typeof d1!=="number")return d1.I()
k8=d1+1}}k7=new Uint8Array(A.aO(p3.ax.$1(k0)))}else{l0=p3.c.$1(k0)
l1=0
for(;;){d1=l1
d2=n2.c
if(typeof d1!=="number")return d1.Y()
if(!(d1<d2))break
d1=l1
d2=j7
d6=j8
if(typeof d2!=="number")return d2.I()
if(typeof d6!=="number")return A.l(d6)
if(typeof d1!=="number")return d1.M()
d7=j6
if(typeof d7!=="number")return A.l(d7)
l2=d1*(d2+d6)*d7
A.kn(k6,J.x(f1,l1),q7,l0,l2,j6,j0,j1,j6,j7)
d1=j8
if(typeof d1!=="number")return d1.aD()
if(d1>0){d1=l1
if(typeof d1!=="number")return d1.I()
d1=d1+1<n2.c}else d1=!1
if(d1){d1=l2
d2=j7
d6=j6
if(typeof d2!=="number")return d2.M()
if(typeof d6!=="number")return A.l(d6)
if(typeof d1!=="number")return d1.I()
l3=d1+d2*d6
A.bi(l0,l3,j6)}d1=l1
if(typeof d1!=="number")return d1.I()
l1=d1+1}k7=new Uint8Array(A.aO(A.eE(l0,0,k0)))}l4=n4.w
l5=2654435769
l6=2246822507
if(l4){l7=0
for(;;){d1=l7
d2=n2.c
if(typeof d1!=="number")return d1.Y()
if(!(d1<d2))break
l8=J.x(f2,l7)
l9=J.x(f3,l7)
if(J.k(l8,0)&&J.k(l9,0)){l4=!1
break}m0=A.fd(l5,l6,l8,l9)
m1=null
m2=null
m1=m0.a
m2=m0.b
l5=m1
l6=m2
d1=l7
if(typeof d1!=="number")return d1.I()
l7=d1+1}}m3=null
m4=null
if(!l4){m3=0
m4=0}else{d1=l5
d2=l6
d6=j0
if(typeof d6!=="number")return d6.aC()
d7=j1
if(typeof d7!=="number")return d7.aC()
d9=j6
if(typeof d9!=="number")return d9.aC()
e0=j7
if(typeof e0!=="number")return e0.aC()
m5=A.fd(d1,d2,(d6&65535|(d7&65535)<<16)>>>0,(d9&65535|(e0&65535)<<16)>>>0)
m6=null
m7=null
m6=m5.a
m7=m5.b
l5=m6
l6=m7
m8=A.kI(l5,l6,n2.c)
m9=null
n0=null
m9=m8.a
n0=m8.b
m3=m9
m4=n0}d1=e6
d2=n2.a
d6=n2.b
n4=n4.at
d7=e7
d9=e8
e0=e9
m1=j0
m2=j1
m6=n2.c
p3.a.ac(new A.bK([4,d2,j7,j6,m1,m2,d6,p8,m3,m4,e0,d9,k7,d7,q2,k4,q4,j9,q5,j6,k1,m6,d1,n4]))
p3.d.$1(e3)
p3.e.$4$poster(p7,p8,q6,q1)}catch(p2){n1=A.as(p2)
p3.a.ac(new A.c8(1,J.bU(n1),q2))}},
$S:80}
A.jy.prototype={
$0(){return this.a.gt()},
$S:81}
A.jw.prototype={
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
if(typeof e!=="number")return e.Y()
if(!(e<d))break
A:{if(B.a.h(l,s)||B.a.h(k,s)!==a||B.a.h(j,s)!==b||B.a.h(i,s)!==a4||B.a.h(h,s)!==a5||B.a.h(g,s)!==a2||B.a.h(f,s)!==a3)break A
r=B.a.h(n,s)
q=m.$0()
if(A.m7(q,r,q,a0,o))return s}e=s
if(typeof e!=="number")return e.I()
s=e+1}return-1},
$S:20}
A.jv.prototype={
$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h){var s,r=this,q=r.b.$8$curFpHi$curFpLo$curSlotPxOffset$isEmpty$maxX$maxY$minX$minY(a,b,c,d,e,f,g,h),p=q
if(typeof p!=="number")return p.aQ()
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
A.jx.prototype={
$2(a,b){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=r.f,l=r.r,k=r.x,j=q.bz(p,r.w,n,l,k,m,o)
if(j.a[0]){q=r.a
if(j.a[1]>q.b)q.b=j.a[1];++q.a}else{s=q.bS(b,p,k,n,l,r.z,a,r.y.$0(),m,o)
q=r.a
if(s.a[2]>q.b)q.b=s.a[2];++q.a}},
$S:83}
A.jl.prototype={
$1(i3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1=this,i2=null
A:{if(i3==null){b1=i1.b
b1.cp()
b1.e4()
i1.c.j(0)
i1.d.j(0)
i1.e.j(0)
i1.f.a3()
i1.r.a3()
b1=i1.a
b1.a=new Uint32Array(0)
b2=b1.e
if(b2!=null)b2.a3()
b1.e=null
i1.w.a.co()
A.r(v.G.self).close()
return}b3=t.am.b(i3)
b4=i2
b5=i2
b6=i2
b7=i2
b1=!1
if(b3){b2=i3.a
b8=b2[0]
if(0===b8){b9=b2[2]
if(t.dk.b(b9)){A.is(b9)
c0=b2[3]
if(A.o(c0)){A.i(c0)
c1=b2[4]
if(A.o(c1)){A.i(c1)
c2=b2[1]
b1=A.aP(c2)
if(b1){A.aw(c2)
b7=c2}b6=c1}b5=c0}b4=b9}}}else b8=i2
if(b1){b1=i1.b
b1.b=A.i(b6)
b1.fB(0)
b1.shQ(b5)
b1.shk(b7)
b1.eC(b4)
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
c6=c7}s=A.E(b2)
b2=i3.a
c8=b2[1]
c9=t.p
if(c9.b(c8)){r=c9.a(c8)
d0=b2[3]
b1=A.aP(d0)
if(b1)q=A.aw(d0)}}}}if(b1){try{p=null
if(J.ad(r)>=2&&J.x(r,0)===31&&J.x(r,1)===139)throw A.h(B.P)
p=r
b1=s
b2=p
c9=A.jZ(new A.ed(q))
d1=A.p4(b2)
d2=new Float32Array(256)
d3=new Float64Array(64)
d4=b2.length
d5=new A.i4(b2,d4,!d1,d2,d3)
if(d4>=3&&b2[0]===239&&b2[1]===187&&b2[2]===191)d5.d=3
d5.V()
d6=d5.ca(i2)
d5.V()
b2=d5.d
if(b2!==d4)A.D(A.I("Unexpected trailing character at "+b2,i2,i2))
if(!t.P.b(d6))A.D(B.R)
b2=$.kB()
b2.$ti.i("1?").a(d1)
b2.a.set(d6,d1)
c9.hj(d6)
i1.x.$2(b1,new A.cv(c9))}catch(d7){o=A.as(d7)
b1=i1.y
if(b1.a>=24)b1.D(0,new A.a2(b1,A.p(b1).i("a2<1>")).ga5(0))
b1.m(0,s,J.bU(o))}break A}d8={}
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
e1=A.o(d9)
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
if(typeof f1=="number"){n=A.Z(f1)
f2=d4[4]
e3=A.o(f2)
if(e3){m=A.i(f2)
e2=d4[9]
e5=A.o(e2)
if(e5){A.i(e2)
l=e2
e4=d4[5]
e7=A.o(e4)
if(e7){A.i(e4)
k=e4
e6=d4[8]
e9=A.o(e6)
if(e9){A.i(e6)
d8.e=e6
e8=d4[6]
b1=A.aP(e8)
if(b1){A.aw(e8)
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
if(typeof b1!=="number")return b1.M()
if(typeof d4!=="number")return A.l(d4)
j=b1*d4
d4=j
if(typeof d4!=="number")return d4.av()
i=d4<<2>>>0
h=null
i1.Q.$1(j)
d4=i1.as
h=d4.$1(j)
b1=i1.b
f3=l
f4=k
f5=m
g=b1.eu(h,b2,f5,f4,d3,d2,f3)
f=new A.jm(d8,i1.w,b1,i,i1.at,j,i1.ax)
if(g){f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(h,-1,b1.ch,b1.CW,0,0,0,!1)
return}b2=i1.c
e=b2.D(0,c9)
if(e==null){i1.ay.$2(d8.c,d8.a)
return}b2.m(0,d8.a,e)
f6=!1
if(!d8.d)if(d8.e>1){b2=e.a
if(b2.gB()||b2.ay!=null){b2=n
c9=m
if(typeof b2!=="number")return b2.aa()
if(typeof c9!=="number")return A.l(c9)
d2=e.a.d
d2===$&&A.ac()
if(Math.abs(b2-c9-d2)<1e-9){b2=m
if(typeof b2!=="number")return b2.aQ()
if(b2>=0){b2=m
c9=d8.e
if(typeof b2!=="number")return b2.Y()
c9=b2<c9
b2=c9}else b2=f6}else b2=f6}else b2=f6
f6=b2}d=f6
if(d){b2=m
c9=d8.e
A.i(b2)
f7=e.a.e2(b2,c9)}else f7=m
c=f7
if(!J.k(c,m)){b2=d8.b
c9=l
d2=k
d3=d8.e
f3=d8.d
c9=b1.eu(h,b2,c,d2,f3,d3,c9)
b2=c9}else b2=!1
if(b2){b2=d8.b
c9=l
d2=k
d3=d8.e
b=b1.bz(b2,c,d2,d8.d,m,d3,c9)
a=b.a[0]?b.a[2]:b1.ch
a0=b.a[0]?b.a[3]:b1.CW
b1=h
b2=b.a[1]>0?b.a[1]:-1
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a,a0,0,0,0,!1)
return}if(!J.k(c,m)){b2=e.a.d
b2===$&&A.ac()
c9=c
if(typeof c9!=="number")return A.l(c9)
f8=b2+c9}else f8=n
a1=f8
a2=i1.ch.gcu()
a3=new A.cG($.a0,$.cP)
a4=0
b2=l
c9=k
A.lV(e.a,a1,i1.r,b2,c9,i1.f,i2)
a5=i1.CW.$3(a2,a3,a4)
a6=null
a6=d4.$1(j)
d4=d8.b
c9=l
b2=k
d2=d8.e
a7=b1.eH(d4,c,b2,d8.d,i1.cx,a6,d2,c9)
a8=a7.a[2]
if(!J.k(c,m)){b2=d8.b
c9=l
d2=k
d3=d8.e
a9=b1.bz(b2,c,d2,d8.d,m,d3,c9)
b1=a9.a[1]
b2=a8
if(typeof b2!=="number")return A.l(b2)
if(b1>b2)a8=a9.a[1]}b1=a6
b2=a8
c9=a5.a
d2=a5.b
d3=a5.c
f.$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(b1,b2,a7.a[3],a7.a[4],d3,d2,c9,!0)}catch(d7){b0=A.as(d7)
i1.w.ac(new A.c8(1,J.bU(b0),d8.c))}break A}f9=i2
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
f0=h5}if(A.o(b2)){if(f0)b2=d9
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
g2=A.o(f9)
if(g2){A.i(f9)
g1=d3[8]
g4=A.o(g1)
if(g4){A.i(g1)
g3=d3[7]
g6=typeof g3=="number"
if(g6){A.Z(g3)
g5=d3[3]
if(typeof g5=="number"){A.Z(g5)
if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}if(A.o(d4)){if(e3)d4=e2
else{e2=d3[11]
d4=e2
e3=h7}A.i(d4)
if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}if(A.o(f3)){if(e5)f3=e4
else{e4=d3[4]
f3=e4
e5=h8}A.i(f3)
if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}if(A.o(f4)){if(e7)f4=e6
else{e6=d3[10]
f4=e6
e7=h9}A.i(f4)
if(e9)b1=e8
else{e8=d3[5]
b1=e8
e9=i0}b1=A.aP(b1)
if(b1){if(e9)d3=e8
else{e8=d3[5]
d3=e8
e9=i0}A.aw(d3)
h4=d3}h3=f4}k=f3}l=d4}h2=g5}h1=g3}h0=g1}g9=f9}s=d2}g8=c9}g7=b2}}}if(b1){i1.cy.$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(-1,0,s,g8,h2,k,h4,g7,h1,h0,g9,h3,l)
break A}if(t.bx.b(i3)){h6=!0
if(b3)b1=b8
else{b8=A.N()
b1=b8
b3=!0}if(6===b1){if(f0)b1=d9
else{d9=A.N()
b1=d9
f0=!0}if(A.o(b1)){A.i(f0?d9:A.N())
if(e1)b1=e0
else{e0=A.N()
b1=e0
e1=h6}if(typeof b1=="string"){if(e1)b1=e0
else{e0=A.N()
b1=e0
e1=h6}A.E(b1)
if(c6)b1=c5
else{c5=A.N()
b1=c5
c6=!0}if(typeof b1=="string"){A.E(c6?c5:A.N())
if(g0)b1=f9
else{f9=A.N()
b1=f9
g0=!0}if(A.o(b1)){A.i(g0?f9:A.N())
if(g2)b1=g1
else{g1=A.N()
b1=g1
g2=!0}if(A.o(b1)){A.i(g2?g1:A.N())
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
e3=!0}if(A.o(b1)){A.i(e3?e2:A.N())
if(e5)b1=e4
else{e4=A.N()
b1=e4
e5=!0}if(A.o(b1)){A.i(e5?e4:A.N())
if(e7)b1=e6
else{e6=A.N()
b1=e6
e7=!0}if(A.o(b1)){A.i(e7?e6:A.N())
if(e9)b1=e8
else{e8=A.N()
b1=e8
e9=!0}if(A.aP(b1)){A.aw(e9?e8:A.N())
A.N()}}}}}}}}}}}}}g8=i2
b1=!1
if(t.bn.b(i3)){if(b3)b2=b8
else{b8=A.N()
b2=b8
b3=!0}if(3===b2){if(e1)b1=e0
else{e0=A.N()
b1=e0
e1=!0}b1=typeof b1=="string"
if(b1)g8=A.E(e1?e0:A.N())}}if(b1){b1=i1.b
b1.hq(g8)
b1.hw(g8)
for(b2=i1.d,b2=new A.aq(b2,b2.r,b2.e,A.p(b2).i("aq<2>"));b2.v();)b2.d.D(0,g8)
i1.w.ac(new A.cH(2,g8,b1.at))
break A}if(t.dn.b(i3))b1=4===(b3?b8:i3.a)
else b1=!1
if(b1){b1=i1.b
b1.e4()
b1.cp()
b1.cS()
i1.c.j(0)
i1.d.j(0)
i1.e.j(0)
i1.y.j(0)
b2=i1.f
b2.eo()
b2.es(!0)
b2=i1.cx
b2.c=0
if(b2.b.length>131072)b2.b=new Uint8Array(131072)
b2=i1.a
b2.b=0
c9=i1.r
if(c9.gt().length>65536)c9.ap(65536,0)
b2.a=new Uint32Array(0)
i1.w.ac(new A.cH(2,"",b1.at))}}},
$S:84}
A.jm.prototype={
$8$bytes$entryDiskBytes$fpHi$fpLo$geometryCopyBytes$kernelCalls$renderMicros$vectorRendered(a,b,c,d,e,f,g,h){var s=this,r=new Uint8Array(A.aO(a)),q=s.c.at,p=s.a
s.b.ac(new A.dL([0,b,p.b,c,d,e,f,r,g,p.c,s.d,h,q]))
s.e.$1(s.f)
s.r.$4$poster(p.a,p.b,p.e,p.d)},
$S:85}
A.jf.prototype={
ey(b9){var s=0,r=A.iD(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$$1=A.j0(function(c0,c1){if(c0===1){p.push(c1)
s=q}for(;;)switch(s){case 0:q=3
a7=o.a
s=!a7.a?6:8
break
case 6:a8=b9.a
a9=J.V(a8)
if(A.i(A.Z(a9.h(a8,0)))!==-1)throw A.h(B.O)
q=10
s=13
return A.cc(A.f4(A.r(A.r(v.G.self).fetch(A.E(a9.h(a8,1)))),t.m),$async$$1)
case 13:n=c1
s=A.aw(n.ok)?14:15
break
case 14:b7=A
b8=A
s=17
return A.cc(A.f4(A.r(n.arrayBuffer()),t.a),$async$$1)
case 17:s=16
return A.cc(b7.jb(b8.jR(c1,0,null)),$async$$1)
case 16:case 15:q=3
s=12
break
case 10:q=9
b4=p.pop()
s=12
break
case 9:s=3
break
case 12:A.pK(o.b)
a7.a=!0
m=null
l=null
a7=$.m
k=A.j4([-2,a7!=null])
m=k.a
l=k.b
A.r(v.G.self).postMessage(m,l)
s=7
break
case 8:j=b9.e9()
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
a8=b3}if(A.aP(a8)){if(c)a7=d
else{c=!0
b3=i.a[3]
d=b3
a7=b3}a0=A.aw(a7)
a7=J.ad(a)>=2&&J.x(a,0)===31&&J.x(a,1)===139}}}}s=a7?18:19
break
case 18:q=21
s=24
return A.cc(A.f_(a,16777216),$async$$1)
case 24:a1=c1
j=new A.c9([1,a1,b,a0])
q=3
s=23
break
case 21:q=20
b5=p.pop()
a2=A.as(b5)
j=new A.c9([1,new Uint8Array(A.aO(B.N.hl("!gzip:"+A.B(a2)))),b,a0])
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
a3=A.as(b6)
a4=null
a5=null
a6=A.j4([-3,A.B(a3)])
a4=a6.a
a5=a6.b
A.r(v.G.self).postMessage(a4,a5)
s=5
break
case 2:s=1
break
case 5:return A.iu(null,r)
case 1:return A.it(p.at(-1),r)}})
return A.iv($async$$1,r)},
$1(a){return this.ey(a)},
$S:86}
A.je.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
A.r(a)
try{m=t.a6.a(a.data)
s=new A.dw(m)
l=this.a
k=!1
if(l.a)if(A.i(A.Z(J.x(s.a,0)))===1){j=t.w
if(j.a(J.x(s.a,2)).length>=2){i=j.a(J.x(s.a,2))
if(0>=i.length)return A.a(i,0)
if(i[0]===31){j=j.a(J.x(s.a,2))
if(1>=j.length)return A.a(j,1)
j=j[1]===139}else j=k}else j=k
k=j}r=k
if(!l.a||l.b>0||r){++l.b
l.c=l.c.i3(new A.jd(l,this.b,s),t.H)
return}this.c.a.l(0,s.e9())}catch(h){q=A.as(h)
p=null
o=null
n=A.j4([-3,A.B(q)])
p=n.a
o=n.b
A.r(v.G.self).postMessage(p,o)}},
$S:87}
A.jd.prototype={
$1(a){var s=0,r=A.iD(t.H),q=1,p=[],o=[],n=this
var $async$$1=A.j0(function(b,c){if(b===1){p.push(c)
s=q}for(;;)switch(s){case 0:q=2
s=5
return A.cc(n.b.$1(n.c),$async$$1)
case 5:o.push(4)
s=3
break
case 2:o=[1]
case 3:q=1;--n.a.b
s=o.pop()
break
case 4:return A.iu(null,r)
case 1:return A.it(p.at(-1),r)}})
return A.iv($async$$1,r)},
$S:88}
A.hq.prototype={
ac(a){var s=A.po(a)
A.r(v.G.self).postMessage(s.a,s.b)}};(function aliases(){var s=J.bA.prototype
s.eK=s.u})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u
s(J,"oG","n5",89)
r(A,"oT","nj",3)
q(A,"pd","nH",5)
q(A,"pe","nI",5)
q(A,"pf","nJ",5)
r(A,"lZ","p8",0)
s(A,"ph","oX",9)
r(A,"pg","oW",0)
p(A.K.prototype,"gf6","f7",9)
q(A,"kr","e1",1)
var m
o(m=A.eP.prototype,"gi4","E",44)
o(m,"gbg","cV",45)
o(m,"ghr","hs",46)
o(m,"ghN","hO",47)
o(m,"ghK","cE",48)
p(m=A.a8.prototype,"ghg","q",68)
n(m,"ght","a4",0)
q(A,"pL","aI",60)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.e,null)
q(A.e,[A.jL,J.ef,A.dl,J.bV,A.h5,A.Q,A.by,A.fL,A.n,A.bZ,A.d4,A.dt,A.dv,A.ao,A.G,A.dB,A.bj,A.fV,A.fA,A.cX,A.dT,A.A,A.fn,A.d3,A.aq,A.d2,A.ei,A.dD,A.cz,A.h6,A.il,A.eo,A.aW,A.eQ,A.ij,A.ig,A.eI,A.aA,A.eL,A.bo,A.K,A.eJ,A.dn,A.dU,A.eK,A.dy,A.bH,A.eM,A.aZ,A.eV,A.fZ,A.eT,A.br,A.L,A.e8,A.ea,A.ip,A.eZ,A.hr,A.er,A.dm,A.hs,A.ba,A.aH,A.ak,A.eW,A.fM,A.cw,A.ec,A.fz,A.eb,A.i8,A.di,A.c7,A.eU,A.fc,A.fo,A.aC,A.bf,A.b4,A.fs,A.id,A.fC,A.cv,A.fF,A.dC,A.ah,A.c2,A.d,A.bG,A.ht,A.ia,A.eP,A.bp,A.M,A.aL,A.bN,A.cD,A.cb,A.af,A.hY,A.eO,A.a6,A.Y,A.av,A.dA,A.aD,A.bz,A.a8,A.au,A.fh,A.ct,A.i4,A.ed,A.fl,A.S,A.dS,A.dw,A.hq])
q(J.ef,[J.cZ,J.d0,J.d1,J.cp,J.cq,J.co,J.bX])
q(J.d1,[J.bA,J.w,A.bC,A.dc])
q(J.bA,[J.es,J.cy,J.bb])
r(J.eg,A.dl)
r(J.fi,J.w)
q(J.co,[J.d_,J.eh])
q(A.Q,[A.bd,A.bl,A.ej,A.eG,A.ex,A.cU,A.eN,A.aR,A.dr,A.eF,A.bE,A.e9])
q(A.by,[A.e6,A.e7,A.eC,A.j8,A.ja,A.h1,A.h0,A.iw,A.hS,A.fN,A.fq,A.jj,A.jk,A.iC,A.iU,A.iy,A.hn,A.ho,A.ha,A.h9,A.hi,A.hf,A.hd,A.he,A.hl,A.hk,A.hc,A.hm,A.iG,A.ir,A.iE,A.iF,A.ii,A.hp,A.i2,A.i0,A.i1,A.i3,A.hU,A.hW,A.hX,A.hV,A.i6,A.i5,A.ie,A.fS,A.fP,A.fR,A.jn,A.jp,A.jo,A.jq,A.jr,A.jA,A.jt,A.ju,A.jw,A.jv,A.jl,A.jm,A.jf,A.je,A.jd])
q(A.e6,[A.jh,A.fD,A.h2,A.h3,A.ih,A.hK,A.hO,A.hN,A.hM,A.hL,A.hR,A.hQ,A.hP,A.fO,A.ic,A.ib,A.h4,A.i7,A.h_,A.iL,A.io,A.im,A.fv,A.fu,A.hh,A.h7,A.h8,A.hH,A.hI,A.hB,A.hC,A.hD,A.hE,A.hF,A.hG,A.hv,A.hx,A.hw,A.hJ,A.hu,A.hz,A.hy,A.hA,A.jy])
q(A.n,[A.v,A.c_,A.ds,A.du,A.eH])
q(A.v,[A.ae,A.a2,A.bY,A.be])
r(A.cW,A.c_)
q(A.ae,[A.a_,A.eS])
q(A.G,[A.cF,A.ag,A.bJ,A.b0])
r(A.dI,A.cF)
q(A.ag,[A.dJ,A.dK,A.dL,A.bK,A.bs,A.cJ,A.c9,A.dP,A.ca,A.dQ,A.bt,A.bL,A.bM])
q(A.bJ,[A.U,A.cG,A.dM])
q(A.b0,[A.b1,A.dN,A.cH,A.dO,A.c8,A.cI])
q(A.bj,[A.cV,A.dR])
r(A.T,A.cV)
r(A.df,A.bl)
q(A.eC,[A.ey,A.cn])
r(A.eY,A.cU)
q(A.A,[A.bc,A.eR])
q(A.e7,[A.fj,A.j9,A.ix,A.j1,A.hT,A.fp,A.fr,A.i_,A.iN,A.iO,A.iP,A.iQ,A.iR,A.iS,A.iM,A.iT,A.fG,A.fH,A.fI,A.fJ,A.iJ,A.iI,A.hb,A.hg,A.hj,A.jB,A.js,A.jz,A.jx])
r(A.ai,A.bc)
r(A.cr,A.bC)
q(A.dc,[A.el,A.aj])
q(A.aj,[A.dE,A.dG])
r(A.dF,A.dE)
r(A.da,A.dF)
r(A.dH,A.dG)
r(A.db,A.dH)
q(A.da,[A.cs,A.d6])
q(A.db,[A.en,A.d7,A.d9,A.ep,A.dd,A.de,A.bg])
r(A.cK,A.eN)
r(A.dx,A.eL)
r(A.cA,A.dU)
r(A.dW,A.dn)
r(A.cB,A.dW)
r(A.cC,A.dy)
r(A.c3,A.bH)
r(A.bq,A.dR)
r(A.bI,A.bq)
r(A.ek,A.e8)
q(A.ea,[A.fk,A.fY])
q(A.aR,[A.dj,A.ee])
r(A.cE,A.hr)
q(A.dA,[A.an,A.aK,A.b_])
r(A.fX,A.ba)
s(A.dE,A.L)
s(A.dF,A.ao)
s(A.dG,A.L)
s(A.dH,A.ao)
s(A.cA,A.eK)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",j:"double",ax:"num",t:"String",q:"bool",ak:"Null",z:"List",e:"Object",am:"Map",W:"JSObject"},mangledNames:{},types:["~()","q(y)","b(b,b)","b()","q(af)","~(~())","~(@)","ak(@)","ak()","~(e,aX)","~(t,t,b{poster!q})","@()","~(b,b)","q(a6)","q(@)","aT(@,d,aT?,b,b)","~(z<y>)","aT()","j(b)","~(b)","b({curFpHi!b,curFpLo!b,curSlotPxOffset!b,isEmpty!q,maxX!b,maxY!b,minX!b,minY!b})","S(b{dimensions:b})","q(e,c2)","q(e,ah<a8>)","q(e,ah<j>)","q(bp,ah<b4>)","b(b,b,b?,b?)","~(af,au)","~(y,au)","~(b,@)","ap<~>()","ak(~())","j(t,j)","ak(e,aX)","~(@,b)","q()","~(e?,e?)","y(M)","@(@,t)","~(y)","@(t)","q(b)","~(j,j,j,j,j,j,j,j)","~(j)","S(S)","y(y)","aJ(aJ)","af(af)","a6(a6)","S()","cb()","M()","aL()","av()","an()","aK()","b_()","aD()","Y()","bp()","b(b)","cD()","af()","a6()","bG()","q(S)","q(a8,b)","q(aJ)","~(j,j)","~(b,b,b)","b(b,b,j)","j(j)","cx(b)","+(b,b,b)(b,+calls,copiedBytes(b,b),b)","@(@)","bn(b)","bN()","q(t,+lastTouch,requiredFrames(b,b))","~(t,cv)","~(b,t)","~({cancelSlot!b,cancelToken!b,contentKey!t,entryKey!t,frameStep!j,height!b,poster!q,reqId!b,startFrame!j,stripCount!b,stripStart!b,totalFrames!b,width!b})","cx()","b(j,j,j)","~(b,+isEmpty,maxX,maxY,minX,minY(q,b,b,b,b))","~(e?)","~({bytes!bn,entryDiskBytes!b,fpHi!b,fpLo!b,geometryCopyBytes!b,kernelCalls!b,renderMicros!b,vectorRendered!q})","ap<~>(dw)","ak(W)","ap<~>(~)","b(@,@)","ak(@,aX)","~(t,@)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;":a=>b=>b instanceof A.dI&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.U&&a.b(c.a)&&b.b(c.b),"2;calls,copiedBytes":(a,b)=>c=>c instanceof A.cG&&a.b(c.a)&&b.b(c.b),"2;lastTouch,requiredFrames":(a,b)=>c=>c instanceof A.dM&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.b1&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;contentKey,requestId":(a,b,c)=>d=>d instanceof A.dN&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;entryKey,workerRamBytes":(a,b,c)=>d=>d instanceof A.cH&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;message,requestId":(a,b,c)=>d=>d instanceof A.c8&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;requestId,workerRamBytes":(a,b,c)=>d=>d instanceof A.cI&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;fpHi,fpLo,writtenWords":(a,b,c)=>d=>d instanceof A.dO&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bs&&A.aQ(a,b.a),"4;bytes,contentKey,useSimd":a=>b=>b instanceof A.c9&&A.aQ(a,b.a),"4;aliased,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cJ&&A.aQ(a,b.a),"5;":a=>b=>b instanceof A.dP&&A.aQ(a,b.a),"5;deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes":a=>b=>b instanceof A.dQ&&A.aQ(a,b.a),"5;compressedBytes,crc31,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.ca&&A.aQ(a,b.a),"5;isEmpty,maxX,maxY,minX,minY":a=>b=>b instanceof A.bt&&A.aQ(a,b.a),"6;":a=>b=>b instanceof A.bL&&A.aQ(a,b.a),"9;bytes,codec,fpHi,fpLo,maxX,maxY,minX,minY,words":a=>b=>b instanceof A.bM&&A.aQ(a,b.a),"10;contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width":a=>b=>b instanceof A.dJ&&A.aQ(a,b.a),"12;contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width":a=>b=>b instanceof A.dK&&A.aQ(a,b.a),"13;entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes":a=>b=>b instanceof A.dL&&A.aQ(a,b.a),"24;compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes":a=>b=>b instanceof A.bK&&A.aQ(a,b.a)}}
A.o8(v.typeUniverse,JSON.parse('{"bb":"bA","es":"bA","cy":"bA","pX":"bC","cZ":{"q":[],"F":[]},"d0":{"F":[]},"d1":{"W":[]},"bA":{"W":[]},"w":{"z":["1"],"v":["1"],"W":[],"n":["1"]},"eg":{"dl":[]},"fi":{"w":["1"],"z":["1"],"v":["1"],"W":[],"n":["1"]},"bV":{"a4":["1"]},"co":{"j":[],"ax":[],"b9":["ax"]},"d_":{"j":[],"b":[],"ax":[],"b9":["ax"],"F":[]},"eh":{"j":[],"ax":[],"b9":["ax"],"F":[]},"bX":{"t":[],"b9":["t"],"fB":[],"F":[]},"bd":{"Q":[]},"v":{"n":["1"]},"ae":{"v":["1"],"n":["1"]},"bZ":{"a4":["1"]},"c_":{"n":["2"],"n.E":"2"},"cW":{"c_":["1","2"],"v":["2"],"n":["2"],"n.E":"2"},"d4":{"a4":["2"]},"a_":{"ae":["2"],"v":["2"],"n":["2"],"ae.E":"2","n.E":"2"},"ds":{"n":["1"],"n.E":"1"},"dt":{"a4":["1"]},"du":{"n":["1"],"n.E":"1"},"dv":{"a4":["1"]},"dI":{"cF":[],"G":[]},"dJ":{"ag":[],"G":[]},"dK":{"ag":[],"G":[]},"dL":{"ag":[],"G":[]},"U":{"bJ":[],"G":[]},"bK":{"ag":[],"G":[]},"cG":{"bJ":[],"G":[]},"dM":{"bJ":[],"G":[]},"b1":{"b0":[],"G":[]},"dN":{"b0":[],"G":[]},"cH":{"b0":[],"G":[]},"dO":{"b0":[],"G":[]},"c8":{"b0":[],"G":[]},"cI":{"b0":[],"G":[]},"bs":{"ag":[],"G":[]},"cJ":{"ag":[],"G":[]},"c9":{"ag":[],"G":[]},"dP":{"ag":[],"G":[]},"ca":{"ag":[],"G":[]},"dQ":{"ag":[],"G":[]},"bt":{"ag":[],"G":[]},"bL":{"ag":[],"G":[]},"bM":{"ag":[],"G":[]},"dB":{"a4":["1"]},"cV":{"bj":["1"],"bD":["1"],"v":["1"],"n":["1"]},"T":{"cV":["1"],"bj":["1"],"bD":["1"],"v":["1"],"n":["1"]},"df":{"bl":[],"Q":[]},"ej":{"Q":[]},"eG":{"Q":[]},"dT":{"aX":[]},"by":{"bW":[]},"e6":{"bW":[]},"e7":{"bW":[]},"eC":{"bW":[]},"ey":{"bW":[]},"cn":{"bW":[]},"ex":{"Q":[]},"eY":{"Q":[]},"bc":{"A":["1","2"],"jN":["1","2"],"am":["1","2"],"A.K":"1","A.V":"2"},"a2":{"v":["1"],"n":["1"],"n.E":"1"},"d3":{"a4":["1"]},"bY":{"v":["1"],"n":["1"],"n.E":"1"},"aq":{"a4":["1"]},"be":{"v":["aH<1,2>"],"n":["aH<1,2>"],"n.E":"aH<1,2>"},"d2":{"a4":["aH<1,2>"]},"ai":{"bc":["1","2"],"A":["1","2"],"jN":["1","2"],"am":["1","2"],"A.K":"1","A.V":"2"},"bJ":{"G":[]},"cF":{"G":[]},"b0":{"G":[]},"ag":{"G":[]},"ei":{"no":[],"fB":[]},"dD":{"eu":[]},"eH":{"n":["eu"],"n.E":"eu"},"cz":{"a4":["eu"]},"cr":{"bC":[],"W":[],"F":[]},"bg":{"bn":[],"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"],"F":[],"L.E":"b"},"bC":{"W":[],"F":[]},"dc":{"W":[],"X":[]},"el":{"W":[],"X":[],"F":[]},"aj":{"aB":["1"],"W":[],"X":[]},"da":{"L":["j"],"aj":["j"],"z":["j"],"aB":["j"],"v":["j"],"W":[],"X":[],"n":["j"],"ao":["j"]},"db":{"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"]},"cs":{"aT":[],"L":["j"],"aj":["j"],"z":["j"],"aB":["j"],"v":["j"],"W":[],"X":[],"n":["j"],"ao":["j"],"F":[],"L.E":"j"},"d6":{"ff":[],"L":["j"],"aj":["j"],"z":["j"],"aB":["j"],"v":["j"],"W":[],"X":[],"n":["j"],"ao":["j"],"F":[],"L.E":"j"},"en":{"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"],"F":[],"L.E":"b"},"d7":{"jH":[],"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"],"F":[],"L.E":"b"},"d9":{"jI":[],"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"],"F":[],"L.E":"b"},"ep":{"jY":[],"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"],"F":[],"L.E":"b"},"dd":{"cx":[],"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"],"F":[],"L.E":"b"},"de":{"L":["b"],"aj":["b"],"z":["b"],"aB":["b"],"v":["b"],"W":[],"X":[],"n":["b"],"ao":["b"],"F":[],"L.E":"b"},"eo":{"n0":[]},"eN":{"Q":[]},"cK":{"bl":[],"Q":[]},"aA":{"Q":[]},"dx":{"eL":["1"]},"K":{"ap":["1"]},"dU":{"l6":["1"],"lp":["1"],"c4":["1"]},"cA":{"eK":["1"],"dU":["1"],"l6":["1"],"lp":["1"],"c4":["1"]},"cB":{"dW":["1"],"dn":["1"]},"cC":{"dy":["1"],"ez":["1"],"c4":["1"]},"dy":{"ez":["1"],"c4":["1"]},"dW":{"dn":["1"]},"c3":{"bH":["1"]},"eM":{"bH":["@"]},"bq":{"bj":["1"],"bD":["1"],"v":["1"],"n":["1"]},"bI":{"bq":["1"],"bj":["1"],"bD":["1"],"v":["1"],"n":["1"]},"br":{"a4":["1"]},"A":{"am":["1","2"]},"bj":{"bD":["1"],"v":["1"],"n":["1"]},"dR":{"bj":["1"],"bD":["1"],"v":["1"],"n":["1"]},"eR":{"A":["t","@"],"am":["t","@"],"A.K":"t","A.V":"@"},"eS":{"ae":["t"],"v":["t"],"n":["t"],"ae.E":"t","n.E":"t"},"ek":{"e8":["e?","t"]},"j":{"ax":[],"b9":["ax"]},"b":{"ax":[],"b9":["ax"]},"z":{"v":["1"],"n":["1"]},"ax":{"b9":["ax"]},"t":{"b9":["t"],"fB":[]},"cU":{"Q":[]},"bl":{"Q":[]},"aR":{"Q":[]},"dj":{"Q":[]},"ee":{"Q":[]},"dr":{"Q":[]},"eF":{"Q":[]},"bE":{"Q":[]},"e9":{"Q":[]},"er":{"Q":[]},"dm":{"Q":[]},"eW":{"aX":[]},"mP":{"X":[]},"jI":{"z":["b"],"v":["b"],"X":[],"n":["b"]},"bn":{"z":["b"],"v":["b"],"X":[],"n":["b"]},"nF":{"z":["b"],"v":["b"],"X":[],"n":["b"]},"n_":{"z":["b"],"v":["b"],"X":[],"n":["b"]},"jY":{"z":["b"],"v":["b"],"X":[],"n":["b"]},"jH":{"z":["b"],"v":["b"],"X":[],"n":["b"]},"cx":{"z":["b"],"v":["b"],"X":[],"n":["b"]},"aT":{"z":["j"],"v":["j"],"X":[],"n":["j"]},"ff":{"z":["j"],"v":["j"],"X":[],"n":["j"]},"M":{"y":[]},"aL":{"y":[]},"Y":{"y":[],"aJ":[]},"av":{"y":[]},"an":{"y":[]},"aK":{"y":[]},"b_":{"y":[]},"aD":{"aJ":[]},"dA":{"y":[]}}'))
A.o7(v.typeUniverse,JSON.parse('{"aj":1,"bH":1,"dR":1,"ea":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",f:"Unescaped control character in string at "}
var t=(function rtii(){var s=A.e4
return{a7:s("@<~>"),u:s("aA"),e8:s("b9<@>"),M:s("T<t>"),gw:s("v<@>"),R:s("Q"),bM:s("aT()"),Z:s("bW"),bE:s("n<j>"),hf:s("n<@>"),hb:s("n<b>"),dh:s("w<ff>"),gy:s("w<z<j>>"),gL:s("w<z<b>>"),as:s("w<bg>"),f:s("w<e>"),fM:s("w<a8>"),cF:s("w<di>"),hg:s("w<+(q,q)>"),bU:s("w<au>"),s:s("w<t>"),gC:s("w<S>"),gN:s("w<bn>"),V:s("w<aJ>"),ch:s("w<a6>"),bF:s("w<af>"),a1:s("w<dC>"),r:s("w<y>"),fq:s("w<M>"),f7:s("w<q>"),n:s("w<j>"),o:s("w<@>"),X:s("w<b>"),a2:s("w<b4?>"),a6:s("w<e?>"),cU:s("w<a6?>"),by:s("w<bN?>"),T:s("d0"),m:s("W"),Y:s("bb"),aU:s("aB<@>"),c2:s("ai<e,e>"),el:s("ai<e,c2>"),fU:s("ai<a6,b>"),gt:s("ai<am<t,@>,an>"),gS:s("ai<e,ah<a8>>"),fk:s("ai<e,ah<j>>"),gj:s("ai<bp,ah<b4>>"),ew:s("z<e>"),D:s("z<pY>"),k:s("z<y>"),dg:s("z<j>"),j:s("z<@>"),L:s("z<b>"),P:s("am<t,@>"),gq:s("am<a6,b>"),x:s("am<b,a6>"),ae:s("am<t,+lastTouch,requiredFrames(b,b)>"),aj:s("am<a6,+(b,d)>"),fP:s("a_<M,y>"),a:s("cr"),w:s("bg"),b:s("ak"),K:s("e"),fW:s("cv"),gT:s("pZ"),bQ:s("+()"),eS:s("+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),a8:s("+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),e6:s("+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),bx:s("+cancelSlot,cancelToken,contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),dn:s("+(e?)"),e0:s("+compressedCount,cropH,cropW,cropX,cropY,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,slotMap,stripCount,stripHeight,stripStart,stripWidth,transferBytes,uniqueCount,vectorCount,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),eG:s("+(b,d)"),B:s("+lastTouch,requiredFrames(b,b)"),bn:s("+entryKey(e?,e?)"),ca:s("+contentKey,requestId(e?,e?,e?)"),hh:s("+contentKey,scene(e?,e?,e?)"),dH:s("+entryKey,workerRamBytes(e?,e?,e?)"),bA:s("+message,requestId(e?,e?,e?)"),E:s("+bytes,contentKey,useSimd(e?,e?,e?,e?)"),gi:s("+(t,j,j,j,j)"),am:s("+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(e?,e?,e?,e?,e?)"),d:s("eu"),bC:s("bD<e>"),G:s("bD<t>"),l:s("aX"),N:s("t"),A:s("S"),dm:s("F"),eK:s("bl"),h:s("X"),p:s("bn"),ak:s("cy"),eU:s("ds<y>"),ay:s("du<c7>"),co:s("cA<e?>"),I:s("bG"),az:s("c2"),bo:s("cD"),h1:s("aJ"),_:s("K<@>"),fJ:s("K<b>"),cd:s("K<~>"),cK:s("bp"),eV:s("Y"),C:s("a6"),ai:s("bI<am<t,@>>"),ao:s("bI<e>"),J:s("af"),eY:s("qr"),t:s("y"),bs:s("y(M)"),hd:s("eU"),W:s("c7"),dL:s("ah<b4>"),e:s("ah<a8>"),b_:s("ah<j>"),bD:s("M"),fv:s("dV<e?>"),d1:s("cb"),e_:s("bN"),y:s("q"),al:s("q(e)"),aT:s("q(y)"),i:s("j"),z:s("@"),fO:s("@()"),v:s("@(e)"),Q:s("@(e,aX)"),S:s("b"),c:s("aT(@,d,aT?,b,b)?"),eH:s("ap<ak>?"),an:s("W?"),bG:s("z<@>?"),eg:s("z<b>?"),g7:s("am<+(t,j,j,j,j),bG>?"),cq:s("am<t,am<t,@>>?"),dE:s("bg?"),U:s("e?"),fX:s("di?"),be:s("bD<e>?"),dk:s("t?"),aD:s("bn?"),g_:s("bG?"),ev:s("bH<@>?"),F:s("bo<@,@>?"),g:s("eT?"),cw:s("dC?"),gY:s("c7?"),cn:s("dS?"),fQ:s("q?"),gb:s("q()?"),cD:s("j?"),h6:s("b?"),cg:s("ax?"),g5:s("~()?"),q:s("ax"),H:s("~"),O:s("~()"),d5:s("~(e)"),da:s("~(e,aX)"),cA:s("~(t,@)"),bp:s("~(j,j)"),fi:s("~(j,j,j,j,j,j,j,j)"),cl:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.T=J.ef.prototype
B.a=J.w.prototype
B.A=J.cZ.prototype
B.b=J.d_.prototype
B.c=J.co.prototype
B.p=J.bX.prototype
B.U=J.bb.prototype
B.V=J.d1.prototype
B.d=A.cs.prototype
B.h=A.d6.prototype
B.f=A.d7.prototype
B.a_=A.d9.prototype
B.i=A.dd.prototype
B.l=A.bg.prototype
B.C=J.es.prototype
B.t=J.cy.prototype
B.b3=new A.eb()
B.v=new A.eb()
B.w=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.G=function() {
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
B.L=function(getTagFallback) {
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
B.H=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.K=function(hooks) {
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
B.J=function(hooks) {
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
B.I=function(hooks) {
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

B.y=new A.ek()
B.M=new A.er()
B.m=new A.fL()
B.N=new A.fY()
B.k=new A.fZ()
B.z=new A.eM()
B.q=new A.eW()
B.O=new A.ba("Incompatible FastLottie worker host",null,null)
B.P=new A.ba("Compressed scene payload must be decoded before worker registration",null,null)
B.Q=new A.ba("Invalid raster worker request",null,null)
B.R=new A.ba("Expected JSON object at root",null,null)
B.S=new A.ba("Lottie gzip payload exceeds decode budget",null,null)
B.W=new A.fk(null)
B.X=s([10,7,2,7,0,0,0],t.X)
B.B=s([],t.o)
B.Y=s(["_initialize","malloc","free","fastlottie_clear_pixels","fastlottie_fill_solid_spans_v2","fastlottie_blend_rect","fastlottie_blend_solid_v2","fastlottie_inner_shadow","fastlottie_gradient_spans_v2","fastlottie_composite_matte","fl_dense_new","fl_dense_free","fl_dense_trim","fl_dense_raster","fl_dense_raster_solid","fl_bezier_fill_solid"],t.s)
B.Z=s([10,7,7,7,7,7],t.X)
B.r=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.n)
B.am=new A.dI(4)
B.D=new A.U(0,0)
B.an=new A.U(0,-1)
B.ao=new A.U(1,4)
B.ap=new A.U(2,0)
B.aq=new A.U(3,1)
B.ar=new A.U(4,1)
B.as=new A.U(5,1)
B.at=new A.U(null,null)
B.au=new A.b1(0,0,0)
B.av=new A.bs([0/0,0/0,0/0,0/0])
B.aw=new A.aC(0,0,0,0)
B.ad={ty:0,nm:1,mn:2,ix:3,hd:4,c:5,o:6,r:7,w:8,lc:9,lj:10,ml:11,ml2:12,d:13,bm:14,g:15,s:16,e:17,t:18,h:19,a:20}
B.ax=new A.T(B.ad,21,t.M)
B.a1={v:0,i:1,o:2,c:3}
B.ay=new A.T(B.a1,4,t.M)
B.af={ty:0,nm:1,mn:2,c:3,o:4,a:5,s:6,d:7,ch:8,bm:9,no:10}
B.az=new A.T(B.af,11,t.M)
B.a6={ty:0,nm:1,mn:2,ix:3,v:4}
B.E=new A.T(B.a6,5,t.M)
B.ai={t:0,s:1,e:2,h:3,i:4,o:5,to:6,ti:7,n:8}
B.aA=new A.T(B.ai,9,t.M)
B.a9={inv:0,mode:1,pt:2,o:3,x:4,nm:5}
B.aB=new A.T(B.a9,6,t.M)
B.ag={ddd:0,ind:1,ty:2,nm:3,sr:4,st:5,ip:6,op:7,ks:8,shapes:9,parent:10,ao:11,bm:12,tt:13,td:14,tp:15,masksProperties:16,hasMask:17,ef:18,hd:19,cl:20,ln:21,refId:22,w:23,h:24,ct:25,sw:26,sh:27,sc:28,tm:29,sy:30}
B.aC=new A.T(B.ag,31,t.M)
B.ac={a:0,k:1,ix:2,x:3,l:4}
B.F=new A.T(B.ac,5,t.M)
B.al={v:0,fr:1,ip:2,op:3,w:4,h:5,nm:6,ddd:7,assets:8,layers:9,markers:10,meta:11,fonts:12,chars:13,slots:14,tgs:15,comps:16,fitz:17,props:18}
B.aD=new A.T(B.al,19,t.M)
B.aj={ty:0,nm:1,mn:2,ix:3,hd:4,it:5,np:6,cix:7,bm:8,cl:9}
B.aE=new A.T(B.aj,10,t.M)
B.a5={s:0,x:1,y:2,ix:3}
B.aF=new A.T(B.a5,4,t.M)
B.a3={ty:0,nm:1,mn:2,ix:3,hd:4,ks:5,ind:6,d:7,bm:8}
B.aG=new A.T(B.a3,9,t.M)
B.a7={ty:0,nm:1,mn:2,ix:3,hd:4,mm:5,bm:6,cix:7}
B.aH=new A.T(B.a7,8,t.M)
B.ae={}
B.aI=new A.T(B.ae,0,t.M)
B.a4={a:0,s:1,i:2,f:3,n:4}
B.aJ=new A.T(B.a4,5,t.M)
B.ak={ty:0,nm:1,mn:2,ix:3,hd:4,sy:5,pt:6,p:7,r:8,ir:9,is:10,or:11,os:12,d:13,bm:14}
B.aK=new A.T(B.ak,15,t.M)
B.a0={ty:0,nm:1,np:2,mn:3,ix:4,en:5,ef:6}
B.aL=new A.T(B.a0,7,t.M)
B.a2={ty:0,nm:1,mn:2,ix:3,hd:4,p:5,s:6,r:7,d:8,bm:9}
B.aM=new A.T(B.a2,10,t.M)
B.ab={n:0,nm:1,v:2}
B.aN=new A.T(B.ab,3,t.M)
B.aa={ty:0,nm:1,mn:2,ix:3,hd:4,s:5,e:6,o:7,m:8,bm:9}
B.aO=new A.T(B.aa,10,t.M)
B.a8={ty:0,nm:1,mn:2,ix:3,hd:4,a:5,p:6,s:7,r:8,o:9,sk:10,sa:11,rx:12,ry:13,rz:14,or:15}
B.aP=new A.T(B.a8,16,t.M)
B.ah={p:0,k:1}
B.aQ=new A.T(B.ah,2,t.M)
B.aR=A.b3("pQ")
B.aS=A.b3("mP")
B.aT=A.b3("aT")
B.aU=A.b3("ff")
B.aV=A.b3("n_")
B.aW=A.b3("jH")
B.aX=A.b3("jI")
B.aY=A.b3("e")
B.aZ=A.b3("jY")
B.b_=A.b3("cx")
B.b0=A.b3("nF")
B.b1=A.b3("bn")
B.j=new A.d(null,null)
B.n=new A.d(B.j,"layers")
B.e=new A.cE(0,"empty")
B.o=new A.cE(1,"flq")
B.b2=new A.cE(2,"rle32")
B.u=new A.cE(3,"rawU32")})();(function staticFields(){$.hZ=null
$.aE=A.f([],t.f)
$.kY=null
$.fE=0
$.jT=A.oT()
$.kL=null
$.kK=null
$.m3=null
$.lY=null
$.m8=null
$.j3=null
$.jc=null
$.ko=null
$.i9=A.f([],A.e4("w<z<e>?>"))
$.cM=null
$.e2=null
$.e3=null
$.k9=!1
$.H=B.k
$.m=null
$.a0=0
$.cP=0
$.ft=null
$.d5=0})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"pS","mc",()=>A.j5("_$dart_dartClosure"))
s($,"pR","kt",()=>A.j5("_$dart_dartClosure_dartJSInterop"))
s($,"qn","mt",()=>A.fy(0))
s($,"qC","mB",()=>B.k.bx(B.k,A.e4("ap<~>()").a(new A.jh()),A.e4("ap<~>")))
s($,"qz","mA",()=>A.f([new J.eg()],A.e4("w<dl>")))
s($,"qc","mj",()=>A.bm(A.fW({
toString:function(){return"$receiver$"}})))
s($,"qd","mk",()=>A.bm(A.fW({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"qe","ml",()=>A.bm(A.fW(null)))
s($,"qf","mm",()=>A.bm(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"qi","mp",()=>A.bm(A.fW(void 0)))
s($,"qj","mq",()=>A.bm(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"qh","mo",()=>A.bm(A.lf(null)))
s($,"qg","mn",()=>A.bm(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"ql","ms",()=>A.bm(A.lf(void 0)))
s($,"qk","mr",()=>A.bm(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"pW","me",()=>A.kX(4))
s($,"qm","ky",()=>A.nG())
s($,"pU","ku",()=>$.mB())
s($,"qv","mz",()=>A.fy(4096))
s($,"qt","mx",()=>new A.io().$0())
s($,"qu","my",()=>new A.im().$0())
s($,"qx","fa",()=>A.ji(B.aY))
s($,"q1","kw",()=>{A.nl()
return $.fE})
s($,"pP","ks",()=>A.fx(0))
s($,"pO","f5",()=>A.fy(0))
s($,"q0","mg",()=>A.fx(16384))
s($,"q_","mf",()=>A.fy(65536))
s($,"qA","kC",()=>A.fx(16384))
s($,"qw","kA",()=>A.ev("content\\('([^']*)'\\)"))
s($,"qq","mw",()=>A.ev("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*transform\\.[xy]Position;\\s*$"))
s($,"qo","mu",()=>A.ev("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*((?:content\\('[^']*'\\)\\.)+)(transform\\.scale|transform\\.rotation|opacity);\\s*$"))
s($,"qp","mv",()=>A.ev('[\\\\"\\x00-\\x1f]'))
s($,"qs","kz",()=>A.ev("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*thisComp\\.layer\\('([^']*)'\\)\\.((?:content\\('[^']*'\\)\\.)+)path;\\s*$"))
s($,"pT","md",()=>A.kX(0))
s($,"q3","kx",()=>A.fx(16384))
s($,"qy","kB",()=>new A.ec(new WeakMap(),"lottieExprHint",A.e4("ec<q>")))
s($,"pV","kv",()=>new A.dS(A.jO(0),A.jO(0)))
s($,"q4","ck",()=>A.jO(0))
s($,"qa","cl",()=>A.eD(A.em(A.f([0],t.n))))
s($,"q9","f8",()=>A.eD(A.em(A.f([1],t.n))))
s($,"q7","f6",()=>A.eD(A.em(A.f([100],t.n))))
s($,"qb","f9",()=>A.eD(A.em(A.f([0,0],t.n))))
s($,"q8","f7",()=>A.eD(A.em(A.f([100,100],t.n))))
s($,"q6","mi",()=>A.nD())
s($,"q5","mh",()=>A.nC())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bC,ArrayBuffer:A.cr,ArrayBufferView:A.dc,DataView:A.el,Float32Array:A.cs,Float64Array:A.d6,Int16Array:A.en,Int32Array:A.d7,Int8Array:A.d9,Uint16Array:A.ep,Uint32Array:A.dd,Uint8ClampedArray:A.de,CanvasPixelArray:A.de,Uint8Array:A.bg})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aj.$nativeSuperclassTag="ArrayBufferView"
A.dE.$nativeSuperclassTag="ArrayBufferView"
A.dF.$nativeSuperclassTag="ArrayBufferView"
A.da.$nativeSuperclassTag="ArrayBufferView"
A.dG.$nativeSuperclassTag="ArrayBufferView"
A.dH.$nativeSuperclassTag="ArrayBufferView"
A.db.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.pA
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()