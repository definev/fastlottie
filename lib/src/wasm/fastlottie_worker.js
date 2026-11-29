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
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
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
iE(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.k1==null){A.p7()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.h(A.kP("Return interceptor for "+A.y(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.hI
if(o==null)o=$.hI=A.iD(n)
p=q[o]}if(p!=null)return p
p=A.pc(a)
if(p!=null)return p
if(typeof a=="function")return B.a5
s=Object.getPrototypeOf(a)
if(s==null)return B.E
if(s===Object.prototype)return B.E
if(typeof q=="function"){o=$.hI
if(o==null)o=$.hI=A.iD(n)
Object.defineProperty(q,o,{value:B.v,enumerable:false,writable:true,configurable:true})
return B.v}return B.v},
mC(a,b){if(a<0||a>4294967295)throw A.h(A.ar(a,0,4294967295,"length",null))
return J.mE(new Array(a),b)},
mD(a,b){if(a<0)throw A.h(A.aw("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("w<0>"))},
mE(a,b){var s=A.f(a,b.i("w<0>"))
s.$flags=1
return s},
mF(a,b){var s=t.e8
return J.me(s.a(a),s.a(b))},
ks(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
mG(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.ks(r))break;++b}return b},
mH(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.ks(q))break}return b},
aG(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cO.prototype
return J.dV.prototype}if(typeof a=="string")return J.bL.prototype
if(a==null)return J.cP.prototype
if(typeof a=="boolean")return J.cN.prototype
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.az.prototype
if(typeof a=="symbol")return J.bN.prototype
if(typeof a=="bigint")return J.bM.prototype
return a}if(a instanceof A.e)return a
return J.iE(a)},
U(a){if(typeof a=="string")return J.bL.prototype
if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.az.prototype
if(typeof a=="symbol")return J.bN.prototype
if(typeof a=="bigint")return J.bM.prototype
return a}if(a instanceof A.e)return a
return J.iE(a)},
c7(a){if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.az.prototype
if(typeof a=="symbol")return J.bN.prototype
if(typeof a=="bigint")return J.bM.prototype
return a}if(a instanceof A.e)return a
return J.iE(a)},
p4(a){if(typeof a=="number")return J.cf.prototype
if(typeof a=="string")return J.bL.prototype
if(a==null)return a
if(!(a instanceof A.e))return J.cm.prototype
return a},
eP(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.az.prototype
if(typeof a=="symbol")return J.bN.prototype
if(typeof a=="bigint")return J.bM.prototype
return a}if(a instanceof A.e)return a
return J.iE(a)},
l(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aG(a).G(a,b)},
ap(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.pb(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.U(a).h(a,b)},
mc(a,b){return J.c7(a).aw(a,b)},
kf(a,b,c){return J.eP(a).dO(a,b,c)},
md(a,b,c){return J.eP(a).dP(a,b,c)},
cb(a,b,c){return J.eP(a).dQ(a,b,c)},
me(a,b){return J.p4(a).a6(a,b)},
mf(a,b){return J.c7(a).aL(a,b)},
mg(a){return J.eP(a).gan(a)},
mh(a){return J.c7(a).gab(a)},
av(a){return J.aG(a).gZ(a)},
eR(a){return J.U(a).gM(a)},
cc(a){return J.c7(a).gH(a)},
aH(a){return J.U(a).gm(a)},
mi(a){return J.aG(a).ga_(a)},
kg(a){return J.c7(a).gah(a)},
kh(a,b,c,d,e){return J.eP(a).R(a,b,c,d,e)},
bI(a){return J.aG(a).u(a)},
B:function B(){},
cN:function cN(){},
cP:function cP(){},
T:function T(){},
bt:function bt(){},
e5:function e5(){},
cm:function cm(){},
az:function az(){},
bM:function bM(){},
bN:function bN(){},
w:function w(a){this.$ti=a},
dU:function dU(){},
f2:function f2(a){this.$ti=a},
bJ:function bJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cf:function cf(){},
cO:function cO(){},
dV:function dV(){},
bL:function bL(){}},A={jk:function jk(){},
ku(a){return new A.b7("Field '"+a+"' has been assigned during initialization.")},
mJ(a){return new A.b7("Field '"+a+"' has not been initialized.")},
aq(a){return new A.b7("Local '"+a+"' has not been initialized.")},
f7(a){return new A.b7("Local '"+a+"' has already been initialized.")},
bd(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fD(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
jZ(a,b,c){return a},
k2(a){var s,r
for(s=$.aF.length,r=0;r<s;++r)if(a===$.aF[r])return!0
return!1},
mP(a,b,c,d){if(t.gw.b(a))return new A.cK(a,b,c.i("@<0>").W(d).i("cK<1,2>"))
return new A.bP(a,b,c.i("@<0>").W(d).i("bP<1,2>"))},
aI(){return new A.by("No element")},
ji(){return new A.by("Too many elements")},
b7:function b7(a){this.a=a},
iO:function iO(){},
fv:function fv(){},
q:function q(){},
ab:function ab(){},
bO:function bO(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
cK:function cK(a,b,c){this.a=a
this.b=b
this.$ti=c},
cS:function cS(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
Z:function Z(a,b,c){this.a=a
this.b=b
this.$ti=c},
da:function da(a,b,c){this.a=a
this.b=b
this.$ti=c},
db:function db(a,b,c){this.a=a
this.b=b
this.$ti=c},
am:function am(){},
mw(){throw A.h(A.bT("Cannot modify constant Set"))},
lL(a){var s=A.lK(a)
if(s!=null)return s
return"minified:"+a},
pb(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
y(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bI(a)
return s},
d3(a){var s,r=$.kB
if(r==null)r=$.kB=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
kC(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.h(A.ar(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
js(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.p.hS(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
e6(a){var s,r,q,p
if(a instanceof A.e)return A.ao(A.c8(a),null)
s=J.aG(a)
if(s===B.a4||s===B.a6||t.ak.b(a)){r=B.w(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ao(A.c8(a),null)},
kD(a){var s,r,q
if(a==null||typeof a=="number"||A.aW(a))return J.bI(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bq)return a.u(0)
if(a instanceof A.I)return a.dE(!0)
s=$.ma()
for(r=0;r<1;++r){q=s[r].hV(a)
if(q!=null)return q}return"Instance of '"+A.e6(a)+"'"},
mV(){return Date.now()},
mX(){var s,r
if($.fo!==0)return
$.fo=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.fo=1e6
$.jt=new A.fn(r)},
mY(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
d4(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.c.I(s,10)|55296)>>>0,s&1023|56320)}throw A.h(A.ar(a,0,1114111,null,null))},
mW(a){var s=a.$thrownJsError
if(s==null)return null
return A.bo(s)},
mZ(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a0(a,s)
a.$thrownJsError=s
s.stack=""}},
ah(a){throw A.h(A.iB(a))},
a(a,b){if(a==null)J.aH(a)
throw A.h(A.eN(a,b))},
eN(a,b){var s,r="index"
if(!A.n(b))return new A.aY(!0,b,r,null)
s=A.j(J.aH(a))
if(b<0||b>=s)return A.kr(b,s,a,r)
return A.n0(b,r)},
iB(a){return new A.aY(!0,a,null,null)},
lB(a){return a},
h(a){return A.a0(a,new Error())},
a0(a,b){var s
if(a==null)a=new A.be()
b.dartException=a
s=A.pr
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
pr(){return J.bI(this.dartException)},
z(a,b){throw A.a0(a,b==null?new Error():b)},
c(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.z(A.o1(a,b,c),s)},
o1(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.d9("'"+s+"': Cannot "+o+" "+l+k+n)},
a4(a){throw A.h(A.aP(a))},
bf(a){var s,r,q,p,o,n
a=A.pk(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fF(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fG(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
kO(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
jl(a,b){var s=b==null,r=s?null:b.method
return new A.dX(a,r,s?null:b.receiver)},
al(a){var s
if(a==null)return new A.fk(a)
if(a instanceof A.cL){s=a.a
return A.bH(a,s==null?A.aV(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bH(a,a.dartException)
return A.oO(a)},
bH(a,b){if(t.R.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
oO(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.I(r,16)&8191)===10)switch(q){case 438:return A.bH(a,A.jl(A.y(s)+" (Error "+q+")",null))
case 445:case 5007:A.y(s)
return A.bH(a,new A.d2())}}if(a instanceof TypeError){p=$.lU()
o=$.lV()
n=$.lW()
m=$.lX()
l=$.m_()
k=$.m0()
j=$.lZ()
$.lY()
i=$.m2()
h=$.m1()
g=p.ao(s)
if(g!=null)return A.bH(a,A.jl(A.C(s),g))
else{g=o.ao(s)
if(g!=null){g.method="call"
return A.bH(a,A.jl(A.C(s),g))}else if(n.ao(s)!=null||m.ao(s)!=null||l.ao(s)!=null||k.ao(s)!=null||j.ao(s)!=null||m.ao(s)!=null||i.ao(s)!=null||h.ao(s)!=null){A.C(s)
return A.bH(a,new A.d2())}}return A.bH(a,new A.ei(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.d7()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bH(a,new A.aY(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.d7()
return a},
bo(a){var s
if(a instanceof A.cL)return a.b
if(a==null)return new A.dw(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dw(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
iP(a){if(a==null)return J.av(a)
if(typeof a=="object")return A.d3(a)
return J.av(a)},
p2(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.p(0,a[s],a[r])}return b},
oi(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.h7("Unsupported number of arguments for wrapped closure"))},
cE(a,b){var s=a.$identity
if(!!s)return s
s=A.oX(a,b)
a.$identity=s
return s},
oX(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.oi)},
mv(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.eb().constructor.prototype):Object.create(new A.ce(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.kp(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.mr(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.kp(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
mr(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.mo)}throw A.h("Error in functionType of tearoff")},
ms(a,b,c,d){var s=A.ko
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
kp(a,b,c,d){if(c)return A.mu(a,b,d)
return A.ms(b.length,d,a,b)},
mt(a,b,c,d){var s=A.ko,r=A.mp
switch(b?-1:a){case 0:throw A.h(new A.e9("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
mu(a,b,c){var s,r
if($.km==null)$.km=A.kl("interceptor")
if($.kn==null)$.kn=A.kl("receiver")
s=b.length
r=A.mt(s,c,a,b)
return r},
k_(a){return A.mv(a)},
mo(a,b){return A.dD(v.typeUniverse,A.c8(a.a),b)},
ko(a){return a.a},
mp(a){return a.b},
kl(a){var s,r,q,p=new A.ce("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.h(A.aw("Field name "+a+" not found.",null))},
iD(a){return v.getIsolateTag(a)},
O(){throw A.h(new A.eD(null))},
qe(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
pc(a){var s,r,q,p,o,n=A.C($.lF.$1(a)),m=$.iC[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iK[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.i8($.lz.$2(a,n))
if(q!=null){m=$.iC[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.iK[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.iN(s)
$.iC[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.iK[n]=s
return s}if(p==="-"){o=A.iN(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.lI(a,s)
if(p==="*")throw A.h(A.kP(n))
if(v.leafTags[n]===true){o=A.iN(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.lI(a,s)},
lI(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.k3(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
iN(a){return J.k3(a,!1,null,!!a.$iaA)},
pe(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.iN(s)
else return J.k3(s,c,null,null)},
p7(){if(!0===$.k1)return
$.k1=!0
A.p8()},
p8(){var s,r,q,p,o,n,m,l
$.iC=Object.create(null)
$.iK=Object.create(null)
A.p6()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.lJ.$1(o)
if(n!=null){m=A.pe(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
p6(){var s,r,q,p,o,n,m=B.I()
m=A.cD(B.J,A.cD(B.K,A.cD(B.x,A.cD(B.x,A.cD(B.L,A.cD(B.M,A.cD(B.N(B.w),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.lF=new A.iG(p)
$.lz=new A.iH(o)
$.lJ=new A.iI(n)},
cD(a,b){return a(b)||b},
nv(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.l(r,b[s]))return!1}return!0},
oY(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
kt(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.h(A.H("Illegal RegExp pattern ("+String(o)+")",a,null))},
pk(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dk:function dk(a){this.a=a},
ct:function ct(a){this.a=a},
dl:function dl(a){this.a=a},
dm:function dm(a){this.a=a},
cu:function cu(a){this.a=a},
dn:function dn(a){this.a=a},
N:function N(a,b){this.a=a
this.b=b},
cv:function cv(a,b){this.a=a
this.b=b},
dp:function dp(a,b){this.a=a
this.b=b},
aL:function aL(a,b,c){this.a=a
this.b=b
this.c=c},
dq:function dq(a,b,c){this.a=a
this.b=b
this.c=c},
cw:function cw(a,b,c){this.a=a
this.b=b
this.c=c},
c_:function c_(a,b,c){this.a=a
this.b=b
this.c=c},
cx:function cx(a,b,c){this.a=a
this.b=b
this.c=c},
aM:function aM(a){this.a=a},
dr:function dr(a){this.a=a},
ds:function ds(a){this.a=a},
cy:function cy(a){this.a=a},
dt:function dt(a){this.a=a},
bE:function bE(a){this.a=a},
de:function de(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cJ:function cJ(){},
R:function R(a,b,c){this.a=a
this.b=b
this.$ti=c},
fn:function fn(a){this.a=a},
d6:function d6(){},
fF:function fF(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
d2:function d2(){},
dX:function dX(a,b,c){this.a=a
this.b=b
this.c=c},
ei:function ei(a){this.a=a},
fk:function fk(a){this.a=a},
cL:function cL(a,b){this.a=a
this.b=b},
dw:function dw(a){this.a=a
this.b=null},
bq:function bq(){},
dK:function dK(){},
dL:function dL(){},
ef:function ef(){},
eb:function eb(){},
ce:function ce(a,b){this.a=a
this.b=b},
e9:function e9(a){this.a=a},
eD:function eD(a){this.a=a},
b6:function b6(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f3:function f3(a){this.a=a},
f8:function f8(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
X:function X(a,b){this.a=a
this.$ti=b},
cR:function cR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
f9:function f9(a,b){this.a=a
this.$ti=b},
aB:function aB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b8:function b8(a,b){this.a=a
this.$ti=b},
cQ:function cQ(a,b,c,d){var _=this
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
iG:function iG(a){this.a=a},
iH:function iH(a){this.a=a},
iI:function iI(a){this.a=a},
I:function I(){},
bD:function bD(){},
cs:function cs(){},
b2:function b2(){},
ak:function ak(){},
dW:function dW(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
df:function df(a){this.b=a},
ek:function ek(a,b,c){this.a=a
this.b=b
this.c=c},
cn:function cn(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
pq(a){throw A.a0(A.ku(a),new Error())},
G(){throw A.a0(A.mJ(""),new Error())},
S(){throw A.a0(A.ku(""),new Error())},
eo(){var s=new A.fR()
return s.b=s},
fR:function fR(){this.b=null},
c1(a,b,c){},
ae(a){return a},
mQ(a,b,c){A.c1(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
jo(a){return new Float32Array(a)},
e0(a){return new Float32Array(A.ae(a))},
ky(a,b,c){A.c1(a,b,c)
if(c==null)c=B.c.S(a.byteLength-b,8)
return new Float64Array(a,b,c)},
mT(a){return new Int32Array(a)},
cW(a,b,c){A.c1(a,b,c)
if(c==null)c=B.c.S(a.byteLength-b,4)
return new Int32Array(a,b,c)},
kz(a){return new Uint32Array(a)},
jp(a,b,c){A.c1(a,b,c)
if(c==null)c=B.c.S(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
kA(a){return new Uint8Array(a)},
jq(a,b,c){A.c1(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bn(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.eN(b,a))},
bv:function bv(){},
cg:function cg(){},
d_:function d_(){},
i2:function i2(a){this.a=a},
e_:function e_(){},
af:function af(){},
cY:function cY(){},
cZ:function cZ(){},
ch:function ch(){},
cU:function cU(){},
e1:function e1(){},
cV:function cV(){},
cX:function cX(){},
e2:function e2(){},
d0:function d0(){},
d1:function d1(){},
bQ:function bQ(){},
dg:function dg(){},
dh:function dh(){},
di:function di(){},
dj:function dj(){},
jv(a,b){var s=b.c
return s==null?b.c=A.dB(a,"ay",[b.x]):s},
kE(a){var s=a.w
if(s===6||s===7)return A.kE(a.x)
return s===11||s===12},
n2(a){return a.as},
b4(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
eO(a){return A.i1(v.typeUniverse,a,!1)},
c4(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.c4(a1,s,a3,a4)
if(r===s)return a2
return A.l0(a1,r,!0)
case 7:s=a2.x
r=A.c4(a1,s,a3,a4)
if(r===s)return a2
return A.l_(a1,r,!0)
case 8:q=a2.y
p=A.cB(a1,q,a3,a4)
if(p===q)return a2
return A.dB(a1,a2.x,p)
case 9:o=a2.x
n=A.c4(a1,o,a3,a4)
m=a2.y
l=A.cB(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.jJ(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cB(a1,j,a3,a4)
if(i===j)return a2
return A.l1(a1,k,i)
case 11:h=a2.x
g=A.c4(a1,h,a3,a4)
f=a2.y
e=A.oL(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.kZ(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cB(a1,d,a3,a4)
o=a2.x
n=A.c4(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.jK(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.h(A.dJ("Attempted to substitute unexpected RTI kind "+a0))}},
cB(a,b,c,d){var s,r,q,p,o=b.length,n=A.i5(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.c4(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
oM(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.i5(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.c4(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
oL(a,b,c,d){var s,r=b.a,q=A.cB(a,r,c,d),p=b.b,o=A.cB(a,p,c,d),n=b.c,m=A.oM(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.eu()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
lC(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.p5(s)
return a.$S()}return null},
p9(a,b){var s
if(A.kE(b))if(a instanceof A.bq){s=A.lC(a)
if(s!=null)return s}return A.c8(a)},
c8(a){if(a instanceof A.e)return A.o(a)
if(Array.isArray(a))return A.a3(a)
return A.jN(J.aG(a))},
a3(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
o(a){var s=a.$ti
return s!=null?s:A.jN(a)},
jN(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.of(a,s)},
of(a,b){var s=a instanceof A.bq?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.nG(v.typeUniverse,s.name)
b.$ccache=r
return r},
p5(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.i1(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
iF(a){return A.c6(A.o(a))},
jX(a){var s
if(a instanceof A.I)return A.p1(a.$r,a.b1())
s=a instanceof A.bq?A.lC(a):null
if(s!=null)return s
if(t.dm.b(a))return J.mi(a).a
if(Array.isArray(a))return A.a3(a)
return A.c8(a)},
c6(a){var s=a.r
return s==null?a.r=new A.i0(a):s},
p1(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.dD(v.typeUniverse,A.jX(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.l3(v.typeUniverse,s,A.jX(q[r]))}return A.dD(v.typeUniverse,s,a)},
aX(a){return A.c6(A.i1(v.typeUniverse,a,!1))},
oe(a){var s=this
s.b=A.oI(s)
return s.b(a)},
oI(a){var s,r,q,p,o
if(a===t.K)return A.oo
if(A.c9(a))return A.os
s=a.w
if(s===6)return A.oa
if(s===1)return A.lo
if(s===7)return A.oj
r=A.oG(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.c9)){a.f="$i"+q
if(q==="v")return A.om
if(a===t.m)return A.ol
return A.or}}else if(s===10){p=A.oY(a.x,a.y)
o=p==null?A.lo:p
return o==null?A.aV(o):o}return A.o8},
oG(a){if(a.w===8){if(a===t.S)return A.n
if(a===t.i||a===t.q)return A.on
if(a===t.N)return A.oq
if(a===t.y)return A.aW}return null},
od(a){var s=this,r=A.o7
if(A.c9(s))r=A.nR
else if(s===t.K)r=A.aV
else if(A.cF(s)){r=A.o9
if(s===t.h6)r=A.nP
else if(s===t.dk)r=A.i8
else if(s===t.fQ)r=A.nN
else if(s===t.cg)r=A.l8
else if(s===t.cD)r=A.nO
else if(s===t.an)r=A.nQ}else if(s===t.S)r=A.j
else if(s===t.N)r=A.C
else if(s===t.y)r=A.aO
else if(s===t.q)r=A.dE
else if(s===t.i)r=A.a_
else if(s===t.m)r=A.u
s.a=r
return s.a(a)},
o8(a){var s=this
if(a==null)return A.cF(s)
return A.lH(v.typeUniverse,A.p9(a,s),s)},
oa(a){if(a==null)return!0
return this.x.b(a)},
or(a){var s,r=this
if(a==null)return A.cF(r)
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aG(a)[s]},
om(a){var s,r=this
if(a==null)return A.cF(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.e)return!!a[s]
return!!J.aG(a)[s]},
ol(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.e)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ln(a){if(typeof a=="object"){if(a instanceof A.e)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
o7(a){var s=this
if(a==null){if(A.cF(s))return a}else if(s.b(a))return a
throw A.a0(A.lc(a,s),new Error())},
o9(a){var s=this
if(a==null||s.b(a))return a
throw A.a0(A.lc(a,s),new Error())},
lc(a,b){return new A.cz("TypeError: "+A.kR(a,A.ao(b,null)))},
oW(a,b,c,d){if(A.lH(v.typeUniverse,a,b))return a
throw A.a0(A.ny("The type argument '"+A.ao(a,null)+"' is not a subtype of the type variable bound '"+A.ao(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
kR(a,b){return A.eU(a)+": type '"+A.ao(A.jX(a),null)+"' is not a subtype of type '"+b+"'"},
ny(a){return new A.cz("TypeError: "+a)},
aN(a,b){return new A.cz("TypeError: "+A.kR(a,b))},
oj(a){var s=this
return s.x.b(a)||A.jv(v.typeUniverse,s).b(a)},
oo(a){return a!=null},
aV(a){if(a!=null)return a
throw A.a0(A.aN(a,"Object"),new Error())},
os(a){return!0},
nR(a){return a},
lo(a){return!1},
aW(a){return!0===a||!1===a},
aO(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a0(A.aN(a,"bool"),new Error())},
nN(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a0(A.aN(a,"bool?"),new Error())},
a_(a){if(typeof a=="number")return a
throw A.a0(A.aN(a,"double"),new Error())},
nO(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aN(a,"double?"),new Error())},
n(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a0(A.aN(a,"int"),new Error())},
nP(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a0(A.aN(a,"int?"),new Error())},
on(a){return typeof a=="number"},
dE(a){if(typeof a=="number")return a
throw A.a0(A.aN(a,"num"),new Error())},
l8(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aN(a,"num?"),new Error())},
oq(a){return typeof a=="string"},
C(a){if(typeof a=="string")return a
throw A.a0(A.aN(a,"String"),new Error())},
i8(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a0(A.aN(a,"String?"),new Error())},
u(a){if(A.ln(a))return a
throw A.a0(A.aN(a,"JSObject"),new Error())},
nQ(a){if(a==null)return a
if(A.ln(a))return a
throw A.a0(A.aN(a,"JSObject?"),new Error())},
lv(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ao(a[q],b)
return s},
oB(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.lv(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ao(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
li(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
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
if(l===8){p=A.oN(a.x)
o=a.y
return o.length>0?p+("<"+A.lv(o,b)+">"):p}if(l===10)return A.oB(a,b)
if(l===11)return A.li(a,b,null)
if(l===12)return A.li(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
oN(a){var s=A.lK(a)
if(s!=null)return s
return"minified:"+a},
nH(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
nG(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.i1(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dC(a,5,"#")
q=A.i5(s)
for(p=0;p<s;++p)q[p]=r
o=A.dB(a,b,q)
n[b]=o
return o}else return m},
nF(a,b){return A.l5(a.tR,b)},
nE(a,b){return A.l5(a.eT,b)},
i1(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.l2(a,null,b,!1)
r.set(b,s)
return s},
dD(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.l2(a,b,c,!0)
q.set(c,r)
return r},
l3(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.jJ(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
l2(a,b,c,d){return A.nt(A.nn(a,b,c,d))},
bG(a,b){b.a=A.od
b.b=A.oe
return b},
dC(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aQ(null,null)
s.w=b
s.as=c
r=A.bG(a,s)
a.eC.set(c,r)
return r},
l0(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.nC(a,b,r,c)
a.eC.set(r,s)
return s},
nC(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.c9(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.cF(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.aQ(null,null)
q.w=6
q.x=b
q.as=c
return A.bG(a,q)},
l_(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.nA(a,b,r,c)
a.eC.set(r,s)
return s},
nA(a,b,c,d){var s,r
if(d){s=b.w
if(A.c9(b)||b===t.K)return b
else if(s===1)return A.dB(a,"ay",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.aQ(null,null)
r.w=7
r.x=b
r.as=c
return A.bG(a,r)},
nD(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aQ(null,null)
s.w=13
s.x=b
s.as=q
r=A.bG(a,s)
a.eC.set(q,r)
return r},
dA(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
nz(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dB(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dA(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aQ(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bG(a,r)
a.eC.set(p,q)
return q},
jJ(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dA(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aQ(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bG(a,o)
a.eC.set(q,n)
return n},
l1(a,b,c){var s,r,q="+"+(b+"("+A.dA(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aQ(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bG(a,s)
a.eC.set(q,r)
return r},
kZ(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dA(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dA(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.nz(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aQ(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bG(a,p)
a.eC.set(r,o)
return o},
jK(a,b,c,d){var s,r=b.as+("<"+A.dA(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.nB(a,b,c,r,d)
a.eC.set(r,s)
return s},
nB(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.i5(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.c4(a,b,r,0)
m=A.cB(a,c,r,0)
return A.jK(a,n,m,c!==m)}}l=new A.aQ(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bG(a,l)},
nn(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
nt(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.np(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.kW(a,r,l,k,!1)
else if(q===46)r=A.kW(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bZ(a.u,a.e,k.pop()))
break
case 94:k.push(A.nD(a.u,k.pop()))
break
case 35:k.push(A.dC(a.u,5,"#"))
break
case 64:k.push(A.dC(a.u,2,"@"))
break
case 126:k.push(A.dC(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.nr(a,k)
break
case 38:A.nq(a,k)
break
case 63:p=a.u
k.push(A.l0(p,A.bZ(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.l_(p,A.bZ(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.no(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.kX(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.nu(a.u,a.e,o)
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
return A.bZ(a.u,a.e,m)},
np(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
kW(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.nH(s,o.x)[p]
if(n==null)A.z('No "'+p+'" in "'+A.n2(o)+'"')
d.push(A.dD(s,o,n))}else d.push(p)
return m},
nr(a,b){var s,r=a.u,q=A.kV(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dB(r,p,q))
else{s=A.bZ(r,a.e,p)
switch(s.w){case 11:b.push(A.jK(r,s,q,a.n))
break
default:b.push(A.jJ(r,s,q))
break}}},
no(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.kV(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bZ(p,a.e,o)
q=new A.eu()
q.a=s
q.b=n
q.c=m
b.push(A.kZ(p,r,q))
return
case-4:b.push(A.l1(p,b.pop(),s))
return
default:throw A.h(A.dJ("Unexpected state under `()`: "+A.y(o)))}},
nq(a,b){var s=b.pop()
if(0===s){b.push(A.dC(a.u,1,"0&"))
return}if(1===s){b.push(A.dC(a.u,4,"1&"))
return}throw A.h(A.dJ("Unexpected extended operation "+A.y(s)))},
kV(a,b){var s=b.splice(a.p)
A.kX(a.u,a.e,s)
a.p=b.pop()
return s},
bZ(a,b,c){if(typeof c=="string")return A.dB(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.ns(a,b,c)}else return c},
kX(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bZ(a,b,c[s])},
nu(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bZ(a,b,c[s])},
ns(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.h(A.dJ("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.h(A.dJ("Bad index "+c+" for "+b.u(0)))},
lH(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a5(a,b,null,c,null)
r.set(c,s)}return s},
a5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.c9(d))return!0
s=b.w
if(s===4)return!0
if(A.c9(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a5(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.a5(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a5(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a5(a,b.x,c,d,e))return!1
return A.a5(a,A.jv(a,b),c,d,e)}if(s===6)return A.a5(a,p,c,d,e)&&A.a5(a,b.x,c,d,e)
if(q===7){if(A.a5(a,b,c,d.x,e))return!0
return A.a5(a,b,c,A.jv(a,d),e)}if(q===6)return A.a5(a,b,c,p,e)||A.a5(a,b,c,d.x,e)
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
if(!A.a5(a,j,c,i,e)||!A.a5(a,i,e,j,c))return!1}return A.lm(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.lm(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.ok(a,b,c,d,e)}if(o&&q===10)return A.op(a,b,c,d,e)
return!1},
lm(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
ok(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.dD(a,b,r[o])
return A.l7(a,p,null,c,d.y,e)}return A.l7(a,b.y,null,c,d.y,e)},
l7(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a5(a,b[s],d,e[s],f))return!1
return!0},
op(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a5(a,r[s],c,q[s],e))return!1
return!0},
cF(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.c9(a))if(s!==6)r=s===7&&A.cF(a.x)
return r},
c9(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
l5(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
i5(a){return a>0?new Array(a):v.typeUniverse.sEA},
aQ:function aQ(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eu:function eu(){this.c=this.b=this.a=null},
i0:function i0(a){this.a=a},
er:function er(){},
cz:function cz(a){this.a=a},
nf(){var s,r,q
if(self.scheduleImmediate!=null)return A.oP()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cE(new A.fN(s),1)).observe(r,{childList:true})
return new A.fM(s,r,q)}else if(self.setImmediate!=null)return A.oQ()
return A.oR()},
ng(a){self.scheduleImmediate(A.cE(new A.fO(t.O.a(a)),0))},
nh(a){self.setImmediate(A.cE(new A.fP(t.O.a(a)),0))},
ni(a){t.O.a(a)
A.nw(0,a)},
nw(a,b){var s=new A.hY()
s.eC(a,b)
return s},
lp(a){return new A.el(new A.M($.F,a.i("M<0>")),a.i("el<0>"))},
lb(a,b){a.$2(0,null)
b.b=!0
return b.a},
i9(a,b){A.nS(a,b)},
la(a,b){var s,r=b.$ti
r.i("1/").a(a)
s=b.a
if(r.i("ay<1>").b(a))s.cT(a)
else s.cW(a)},
l9(a,b){var s=A.al(a),r=A.bo(a),q=A.ll(s,r)
s=new A.ax(s,r)
r=b.b
q=b.a
if(r)q.bp(s)
else q.bn(s)},
nS(a,b){var s,r,q=new A.ia(b),p=new A.ib(b)
if(a instanceof A.M)a.dD(q,p,t.z)
else{s=t.z
if(a instanceof A.M)a.cA(q,p,s)
else{r=new A.M($.F,t._)
r.a=8
r.c=a
r.dD(q,p,s)}}},
ly(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.F
return r.c6(r,t.as.a(new A.iA(s)),t.H,t.S,t.z)},
jb(a){var s
if(t.R.b(a)){s=a.gb0()
if(s!=null)return s}return B.q},
ll(a,b){var s=$.F
if(s===B.i)return null
s.f6(s,a,b)
return null},
og(a,b){if($.F!==B.i)A.ll(a,b)
if(t.R.b(a)){b=a.gb0()
if(b==null){A.mZ(a,B.q)
b=B.q}}else b=B.q
return new A.ax(a,b)},
jD(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.n3()
b.bn(new A.ax(new A.aY(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.dj(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b3()
b.bo(n.a)
A.bX(b,p)
return}b.a^=2
o=b.b
o.b5(o,new A.ht(n,b))},
bX(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.b2(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bX(e.a,d)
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
if((d&15)===8)new A.hx(q,e,n).$0()
else if(o){if((d&1)!==0)new A.hw(q,j).$0()}else if((d&2)!==0)new A.hv(e,q).$0()
if(h!=null)$.F=h
d=q.c
if(d instanceof A.M){p=q.a.$ti
p=p.i("ay<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bA(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.jD(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bA(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
oC(a,b){var s=t.C
if(s.b(a))return b.c6(b,s.a(a),t.z,t.K,t.l)
s=t.w
if(s.b(a))return b.bz(b,s.a(a),t.z,t.K)
throw A.h(A.ki(a,"onError",u.c))},
ov(){var s,r
for(s=$.cA;s!=null;s=$.cA){$.dH=null
r=s.b
$.cA=r
if(r==null)$.dG=null
s.a.$0()}},
oK(){$.jP=!0
try{A.ov()}finally{$.dH=null
$.jP=!1
if($.cA!=null)$.kb().$1(A.lA())}},
lw(a){var s=new A.em(a),r=$.dG
if(r==null){$.cA=$.dG=s
if(!$.jP)$.kb().$1(A.lA())}else $.dG=r.b=s},
oF(a){var s,r,q,p=$.cA
if(p==null){A.lw(a)
$.dH=$.dG
return}s=new A.em(a)
r=$.dH
if(r==null){s.b=p
$.cA=$.dH=s}else{q=r.b
s.b=q
$.dH=r.b=s
if(q==null)$.dG=s}},
pm(a){var s=$.F
if(B.i===s){A.jT(B.i,a)
return}A.jT(s,s.by(s,a,t.H))
return},
pH(a,b){A.jZ(a,"stream",t.K)
return new A.eA(b.i("eA<0>"))},
jU(a){return},
nj(a,b){if(b==null)b=A.oT()
if(t.da.b(b))return a.c6(a,t.C.a(b),t.z,t.K,t.l)
if(t.d5.b(b))return a.bz(a,t.w.a(b),t.z,t.K)
throw A.h(A.aw("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
ox(a,b){var s=$.F
s.b2(s,a,b)},
ow(){},
oE(a,b){A.oF(new A.im(a,b))},
jT(a,b){if(B.i!==a)b=a.h4(b,t.H)
A.lw(b)},
fN:function fN(a){this.a=a},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
fO:function fO(a){this.a=a},
fP:function fP(a){this.a=a},
hY:function hY(){},
hZ:function hZ(a,b){this.a=a
this.b=b},
el:function el(a,b){this.a=a
this.b=!1
this.$ti=b},
ia:function ia(a){this.a=a},
ib:function ib(a){this.a=a},
iA:function iA(a){this.a=a},
ax:function ax(a,b){this.a=a
this.b=b},
ep:function ep(){},
dc:function dc(a,b){this.a=a
this.$ti=b},
bg:function bg(a,b,c,d,e){var _=this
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
hq:function hq(a,b){this.a=a
this.b=b},
hu:function hu(a,b){this.a=a
this.b=b},
ht:function ht(a,b){this.a=a
this.b=b},
hs:function hs(a,b){this.a=a
this.b=b},
hr:function hr(a,b){this.a=a
this.b=b},
hx:function hx(a,b,c){this.a=a
this.b=b
this.c=c},
hy:function hy(a,b){this.a=a
this.b=b},
hz:function hz(a){this.a=a},
hw:function hw(a,b){this.a=a
this.b=b},
hv:function hv(a,b){this.a=a
this.b=b},
em:function em(a){this.a=a
this.b=null},
d8:function d8(){},
fy:function fy(a,b){this.a=a
this.b=b},
fz:function fz(a,b){this.a=a
this.b=b},
dx:function dx(){},
hV:function hV(a){this.a=a},
hU:function hU(a){this.a=a},
en:function en(){},
co:function co(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
cp:function cp(a,b){this.a=a
this.$ti=b},
cq:function cq(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
dd:function dd(){},
fQ:function fQ(a){this.a=a},
dz:function dz(){},
bC:function bC(){},
bV:function bV(a,b){this.b=a
this.a=null
this.$ti=b},
eq:function eq(){},
aS:function aS(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
hR:function hR(a,b){this.a=a
this.b=b},
eA:function eA(a){this.$ti=a},
fK:function fK(){},
fL:function fL(a,b,c){this.a=a
this.b=b
this.c=c},
im:function im(a,b){this.a=a
this.b=b},
mK(a,b,c){return b.i("@<0>").W(c).i("jm<1,2>").a(A.p2(a,new A.b6(b.i("@<0>").W(c).i("b6<1,2>"))))},
Y(a,b){return new A.b6(a.i("@<0>").W(b).i("b6<1,2>"))},
mL(a){return new A.bi(a.i("bi<0>"))},
jn(a){return new A.bi(a.i("bi<0>"))},
jF(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
kx(a){var s,r
if(A.k2(a))return"{...}"
s=new A.cl("")
try{r={}
B.a.l($.aF,a)
s.a+="{"
r.a=!0
a.aO(0,new A.fd(r,s))
s.a+="}"}finally{if(0>=$.aF.length)return A.a($.aF,-1)
$.aF.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bi:function bi(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bY:function bY(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ey:function ey(a){this.a=a
this.c=this.b=null},
bj:function bj(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
L:function L(){},
x:function x(){},
fb:function fb(a){this.a=a},
fc:function fc(a){this.a=a},
fd:function fd(a,b){this.a=a
this.b=b},
bb:function bb(){},
du:function du(){},
oy(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.al(r)
q=A.H(String(s),null,null)
throw A.h(q)}q=A.id(p)
return q},
id(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.ew(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.id(a[s])
return a},
nJ(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.m8()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
nI(a,b,c,d){var s=a?$.m7():$.m6()
if(s==null)return null
if(0===c&&d===b.length)return A.l4(s,b)
return A.l4(s,b.subarray(c,d))},
l4(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
nK(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
ew:function ew(a,b){this.a=a
this.b=b
this.c=null},
hJ:function hJ(a){this.a=a},
ex:function ex(a){this.a=a},
i4:function i4(){},
i3:function i3(){},
dM:function dM(){},
dO:function dO(){},
dY:function dY(){},
f4:function f4(a){this.a=a},
eE:function eE(a){this.a=a
this.b=16
this.c=0},
pa(a,b){var s=A.kC(a,b)
if(s!=null)return s
throw A.h(A.H(a,null,null))},
lD(a){var s=A.js(a)
if(s!=null)return s
throw A.h(A.H("Invalid double",a,null))},
mx(a,b){a=A.a0(a,new Error())
if(a==null)a=A.aV(a)
a.stack=b.u(0)
throw a},
kv(a,b,c,d){var s,r=c?J.mD(a,d):J.mC(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
mM(a,b,c){var s,r,q=A.f([],c.i("w<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a4)(a),++r)B.a.l(q,c.a(a[r]))
q.$flags=1
return q},
bu(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.i("w<0>"))
s=A.f([],b.i("w<0>"))
for(r=J.cc(a);r.v();)B.a.l(s,r.gD())
return s},
ed(a,b,c){var s,r
A.ju(b,"start")
s=c-b
if(s<0)throw A.h(A.ar(c,b,null,"end",null))
if(s===0)return""
r=A.n4(a,b,c)
return r},
n4(a,b,c){var s=a.length
if(b>=s)return""
return A.mY(a,b,c==null||c>s?s:c)},
e8(a){return new A.dW(a,A.kt(a,!1,!0,!1,!1,""))},
kG(a,b,c){var s=J.cc(b)
if(!s.v())return a
if(c.length===0){do a+=A.y(s.gD())
while(s.v())}else{a+=A.y(s.gD())
while(s.v())a=a+c+A.y(s.gD())}return a},
n3(){return A.bo(new Error())},
eU(a){if(typeof a=="number"||A.aW(a)||a==null)return J.bI(a)
if(typeof a=="string")return JSON.stringify(a)
return A.kD(a)},
my(a,b){A.jZ(a,"error",t.K)
A.jZ(b,"stackTrace",t.l)
A.mx(a,b)},
dJ(a){return new A.cH(a)},
aw(a,b){return new A.aY(!1,null,b,a)},
ki(a,b,c){return new A.aY(!0,a,b,c)},
n_(a){var s=null
return new A.ba(s,s,!1,s,s,a)},
n0(a,b){return new A.ba(null,null,!0,a,b,"Value not in range")},
ar(a,b,c,d,e){return new A.ba(b,c,!0,a,d,"Invalid value")},
bx(a,b,c){if(0>a||a>c)throw A.h(A.ar(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.ar(b,a,c,"end",null))
return b}return c},
ju(a,b){if(a<0)throw A.h(A.ar(a,0,null,b,null))
return a},
kr(a,b,c,d){return new A.dQ(b,!0,a,d,"Index out of range")},
bT(a){return new A.d9(a)},
kP(a){return new A.eh(a)},
aE(a){return new A.by(a)},
aP(a){return new A.dN(a)},
H(a,b,c){return new A.a1(a,b,c)},
mB(a,b,c){var s,r
if(A.k2(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.a.l($.aF,a)
try{A.ot(a,s)}finally{if(0>=$.aF.length)return A.a($.aF,-1)
$.aF.pop()}r=A.kG(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
jj(a,b,c){var s,r
if(A.k2(a))return b+"..."+c
s=new A.cl(b)
B.a.l($.aF,a)
try{r=s
r.a=A.kG(r.a,a,", ")}finally{if(0>=$.aF.length)return A.a($.aF,-1)
$.aF.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
ot(a,b){var s,r,q,p,o,n,m,l=a.gH(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.v())return
s=A.y(l.gD())
B.a.l(b,s)
k+=s.length+2;++j}if(!l.v()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gD();++j
if(!l.v()){if(j<=4){B.a.l(b,A.y(p))
return}r=A.y(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gD();++j
for(;l.v();p=o,o=n){n=l.gD();++j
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
e3(a,b,c,d){var s
if(B.l===c){s=J.av(a)
b=J.av(b)
return A.fD(A.bd(A.bd($.eQ(),s),b))}if(B.l===d){s=J.av(a)
b=J.av(b)
c=J.av(c)
return A.fD(A.bd(A.bd(A.bd($.eQ(),s),b),c))}s=J.av(a)
b=J.av(b)
c=J.av(c)
d=J.av(d)
d=A.fD(A.bd(A.bd(A.bd(A.bd($.eQ(),s),b),c),d))
return d},
mU(a){var s,r,q=$.eQ()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a4)(a),++r)q=A.bd(q,J.av(a[r]))
return A.fD(q)},
h6:function h6(){},
P:function P(){},
cH:function cH(a){this.a=a},
be:function be(){},
aY:function aY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ba:function ba(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dQ:function dQ(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
d9:function d9(a){this.a=a},
eh:function eh(a){this.a=a},
by:function by(a){this.a=a},
dN:function dN(a){this.a=a},
e4:function e4(){},
d7:function d7(){},
h7:function h7(a){this.a=a},
a1:function a1(a,b,c){this.a=a
this.b=b
this.c=c},
m:function m(){},
aJ:function aJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
a2:function a2(){},
e:function e(){},
eB:function eB(){},
fx:function fx(){this.b=this.a=0},
cl:function cl(a){this.a=a},
o_(a,b){var s,r,q
if(t.gd.b(a))return a
s=t.g.a(v.G.Error)
r=A.y(a)
r=A.oV(s,["Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+r],t.m)
if(t.aX.b(a))A.z("Attempting to box non-Dart object.")
q={}
q[$.m9()]=a
r.error=q
r.stack=b.u(0)
return r},
mz(a,b){var s,r=v.G.Promise,q=new A.eZ(a)
if(typeof q=="function")A.z(A.aw("Attempting to rewrap a JS function.",null))
s=function(c,d){return function(e,f){return c(d,e,f,arguments.length)}}(A.nV,q)
s[$.j3()]=q
return A.u(new r(s))},
fj:function fj(a){this.a=a},
eZ:function eZ(a){this.a=a},
eX:function eX(a){this.a=a},
eY:function eY(a){this.a=a},
nU(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
nV(a,b,c,d){t.Z.a(a)
A.j(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
c5(a,b,c,d){return d.a(a[b].apply(a,c))},
oV(a,b,c){var s,r
if(b==null)return c.a(new a())
if(b instanceof Array)switch(b.length){case 0:return c.a(new a())
case 1:return c.a(new a(b[0]))
case 2:return c.a(new a(b[0],b[1]))
case 3:return c.a(new a(b[0],b[1],b[2]))
case 4:return c.a(new a(b[0],b[1],b[2],b[3]))}s=[null]
B.a.a4(s,b)
r=a.bind.apply(a,s)
String(r)
return c.a(new r())},
k4(a,b){var s=new A.M($.F,b.i("M<0>")),r=new A.dc(s,b.i("dc<0>"))
a.then(A.cE(new A.iQ(r,b),1),A.cE(new A.iR(r),1))
return s},
iQ:function iQ(a,b){this.a=a
this.b=b},
iR:function iR(a){this.a=a},
f_:function f_(){},
f0:function f0(a,b,c){this.a=a
this.b=b
this.c=c},
hA:function hA(){},
hC:function hC(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hB:function hB(a){this.a=a},
je(a,b){var s=new A.f1()
s.eA(a,b)
return s},
f1:function f1(){this.a=$
this.b=0
this.c=2147483647},
fJ:function fJ(){},
i6:function i6(){},
i7:function i7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ej:function ej(a){this.a=a
this.c=this.b=0},
dR:function dR(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.w=_.r=0},
oZ(a,b,c){var s,r="The decoded data is larger than the ",q=new A.dZ(a,b,a.a),p=null
try{p=c.$1(q)}catch(s){if(q.e)throw A.h(A.ja(r+b+" bytes allowed"))
throw s}if(q.e)throw A.h(A.ja(r+b+" bytes allowed"))
return p},
dZ:function dZ(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
j9(a){return new A.cd(a,null,null)},
j8(a){return new A.cG(a,null,null)},
ja(a){return new A.dI(a,null,null)},
cd:function cd(a,b,c){this.a=a
this.b=b
this.c=c},
cG:function cG(a,b,c){this.a=a
this.b=b
this.c=c},
dI:function dI(a,b,c){this.a=a
this.b=b
this.c=c},
cI:function cI(a,b){this.a=a
this.b=b},
ea:function ea(a,b,c){var _=this
_.b=a
_.c=0
_.e=b
_.f=0
_.r=null
_.a=c},
lG(a,b,c,d){var s,r,q,p=c,o=new A.h4($.jL)
$.jL=o
try{if(d.$0())return!0
if(p){r=A.j9("Invalid "+a+" data")
throw A.h(r)}return!1}catch(q){s=A.al(q)
r=s
if(!(r instanceof A.cd||r instanceof A.cG||r instanceof A.a1||t.b8.b(r)||t.k.b(r)))throw q
r=s instanceof A.dI
if(r)throw q
if(s instanceof A.cG){if(b&&c)throw q
if(c){r=A.j9(s.a)
throw A.h(r)}return!1}if(s instanceof A.cd){if(p)throw q
return!1}if(p){r=A.j9("Invalid "+a+" data: "+A.y(s))
throw A.h(r)}return!1}finally{$.jL=o.a}},
h4:function h4(a){this.a=a},
jf(a,b,c,d){var s,r,q,p,o=new A.dS(b)
if(d==null)d=0
A.ju(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.ae(a))
p=J.cb(B.d.gan(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
dS:function dS(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
dT:function dT(){},
jr(a){var s=a==null?32768:a
return new A.bR(new Uint8Array(s),B.o)},
bR:function bR(a,b){this.b=0
this.c=a
this.a=b},
bw:function bw(){},
mk(){var s,r,q,p,o=new Uint32Array(256)
for(s=0;s<256;++s){for(r=s,q=0;q<8;++q){p=r>>>1
r=(r&1)!==0?(3988292384^p)>>>0:p}o[s]=r}return o},
mj(a){var s,r,q,p,o=new Uint32Array(2048)
B.m.A(o,0,256,a)
for(s=0;s<256;++s){r=a[s]
for(q=1;q<8;++q){r=(a[r&255]^r>>>8)>>>0
p=(q<<8|s)>>>0
if(!(p<2048))return A.a(o,p)
o[p]=r}}return o},
kj(a,b,c){var s,r,q,p,o,n,m,l,k=$.k6(),j=b+c,i=4294967295
if(c>=16){s=A.eT(a,b,j)
r=(c&4294967288)>>>0
for(q=0;q<r;){p=s.getUint32(q,!0)^i
o=s.getUint32(q+4,!0)
i=k[1792+(p&255)]^k[1536+(p>>>8&255)]^k[1280+(p>>>16&255)]^k[1024+(p>>>24&255)]^k[768+(o&255)]^k[512+(o>>>8&255)]^k[256+(o>>>16&255)]^k[o>>>24&255]
q+=8}n=b+q}else n=b
for(m=a.length;n<j;n=l){l=n+1
if(!(n<m))return A.a(a,n)
i=k[(i^a[n])&255]^i>>>8}return(i^4294967295)&2147483647},
J(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jc(a,b){return(B.c.ds(a,b)|B.c.er(a,32-b))>>>0},
mm(a,b,c,d){var s,r,q,p,o,n,m,l=3266489917,k=d?1367130551:0,j=(2654435761^c^k)>>>0,i=b+c,h=(c&4294967292)>>>0
if(c>=16){s=A.eT(a,b,i)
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
ml(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=2654435761,b=3266489917,a=668265263,a0=a7?1367130551:0,a1=(2654435761^a6^a0)>>>0,a2=$.k6(),a3=(a6&4294967288)>>>0,a4=4294967295
if(a6>=16){s=A.eT(a5,0,a6)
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
a1=A.J(A.jc(a1+A.J(m,b)>>>0,17),a)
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
return new A.aL(e,d,d===0&&a1===0?1:a1)},
mn(a,b,c,d,e){var s=e?2147483648:0,r=(a&2147483647|s)>>>0,q=A.mm(b,c,d,e)
return new A.N(r,r===0&&q===0?1:q)},
kk(a,b,c,d){var s=A.jc(A.J((a^c)>>>0,2246822519),13),r=A.jc(A.J((b^d)>>>0,3266489917),17)
s=A.J(s+r>>>0,668265263)
return new A.N(s,A.J((r^s>>>16)>>>0,374761393))},
ez:function ez(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eS:function eS(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=4194304
_.d=134217728
_.r=!0
_.x=b
_.y=c
_.z=d
_.Q=e
_.as=f
_.ch=_.ay=_.ax=_.at=0
_.CW=g
_.cx=h
_.cy=i
_.db=j
_.dy=_.dx=0},
kw(a,b,c){var s,r,q
for(s=b;s<c;s=r){r=s+65536
q=r<c?r:c
B.d.A(a,s,q,$.lQ())}},
mN(b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
if(b6<0||b6>b5.length)throw A.h(A.ar(b6,0,b5.length,"srcLength",null))
if(b6===0)return 0
s=b9>=0?b9:b7.length
r=0
q=0
if(b6>=13){B.f.A(b8,0,16384,$.lP())
p=A.eT(b5,0,b6)
o=b6-12
n=b6-5
m=n-4
l=p.getUint32(0,!0)*2654435761>>>0>>>18
b8.$flags&2&&A.c(b8)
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
if(a3+B.c.S(a2,255)+1+a2+2>s)return-1
a0=a2>=15
a4=(a0?15:a2)<<4
if(a0){a5=a2-15
for(;a5>=255;a3=a6){a6=a3+1
i&2&&A.c(b7)
if(!(a3>=0&&a3<b7.length))return A.a(b7,a3)
b7[a3]=255
a5-=255}a6=a3+1
i&2&&A.c(b7)
if(!(a3>=0&&a3<b7.length))return A.a(b7,a3)
b7[a3]=a5
a3=a6}if(a2>=8){a6=a3+a2
B.d.R(b7,a3,a6,b5,q)
a3=a6}else for(a7=0;a7<a2;++a7,a3=a6){a6=a3+1
a0=q+a7
if(!(a0>=0&&a0<l))return A.a(b5,a0)
a0=b5[a0]
i&2&&A.c(b7)
if(!(a3>=0&&a3<b7.length))return A.a(b7,a3)
b7[a3]=a0}a8=h-a
a6=a3+1
i&2&&A.c(b7)
a0=b7.length
if(!(a3>=0&&a3<a0))return A.a(b7,a3)
b7[a3]=a8&255
a3=a6+1
a1=B.c.I(a8,8)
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
if(a3+(B.c.S(a5,255)+1)>=s)return-1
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
i=r+(1+(l?B.c.S(b4-15,255)+1:0)+b4)
if(i>s||i>b7.length)return-1
a3=r+1
i=b7.$flags|0
if(l){i&2&&A.c(b7)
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
r=a3}else{i&2&&A.c(b7)
if(!(r>=0&&r<b7.length))return A.a(b7,r)
b7[r]=b4<<4>>>0
r=a3}l=r+b4
B.d.R(b7,r,l,b5,q)
return l},
mO(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
if(b3<0||b2+b3>b1.length||b5<0||b5>b4.length)throw A.h(A.n_("Invalid LZ4 slice bounds"))
if(b3===0){if(b5!==0)throw A.h(B.W)
return 0}s=b2+b3
for(r=b4.length,q=b4.$flags|0,p=b1.length,o=b2,n=0;o<s;){m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
l=b1[o]
k=l>>>4
if(k===15)for(o=m;;o=m){if(o>=s)throw A.h(B.X)
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
j=b1[o]
k+=j
if(j!==255){o=m
break}}else o=m
m=o+k
if(m>s||n+k>b5)throw A.h(B.V)
i=n+k
if(k>=8){B.d.R(b4,n,i,b1,o)
n=i
o=m}else for(;n<i;n=h,o=m){h=n+1
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
g=b1[o]
q&2&&A.c(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}if(o>=s)break
m=o+2
if(m>s)throw A.h(B.R)
if(!(o>=0&&o<p))return A.a(b1,o)
g=b1[o]
f=o+1
if(!(f<p))return A.a(b1,f)
e=(g|b1[f]<<8)>>>0
if(e<=0||e>n)throw A.h(B.T)
g=l&15
d=g+4
if(g===15)for(o=m;;o=m){if(o>=s)throw A.h(B.Y)
m=o+1
if(!(o>=0&&o<p))return A.a(b1,o)
j=b1[o]
d+=j
if(j!==255){o=m
break}}else o=m
i=n+d
if(i>b5)throw A.h(B.a_)
c=n-e
if(e>=d){if(d>=8)B.d.R(b4,n,i,b4,c)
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
if((a|a0|a1|a2)===0){A.kw(b4,n,i)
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
B.d.R(b4,g,g+a7,b4,n)
a5+=a7}n=i}}else if(e===1){if(!(c>=0&&c<r))return A.a(b4,c)
a8=b4[c]
if(a8===0){A.kw(b4,n,i)
n=i}else if(d<=32)for(;n<i;n=h){h=n+1
q&2&&A.c(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=a8}else{for(b=0;b<16;++b){g=n+b
q&2&&A.c(b4)
if(!(g>=0&&g<r))return A.a(b4,g)
b4[g]=a8}for(a5=16;a5<d;){a6=d-a5
a7=a5<a6?a5:a6
g=n+a5
B.d.R(b4,g,g+a7,b4,n)
a5+=a7}n=i}}else if(d>32){a9=e>=16?e:B.c.a3(16+e-1,e)*e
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
B.d.R(b4,g,g+a7,b4,n)
a5+=a7}n=i}else for(;n<i;c=a4,n=h){h=n+1
a4=c+1
if(!(c>=0&&c<r))return A.a(b4,c)
g=b4[c]
q&2&&A.c(b4)
if(!(n>=0&&n<r))return A.a(b4,n)
b4[n]=g}}if(n!==b5)throw A.h(A.H("LZ4 decoded "+n+" bytes, expected "+b5,null,null))
return n},
fa:function fa(a,b){this.a=a
this.b=b
this.c=0},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nW(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.m.A(a,0,b,$.ke())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.m.A(a,s,q,$.ke())}},
iJ(a){var s=0,r=A.lp(t.H),q,p,o,n,m
var $async$iJ=A.ly(function(b,c){if(b===1)return A.l9(c,r)
for(;;)switch(s){case 0:n=A
m=A
s=2
return A.i9(A.k4(A.u(v.G.WebAssembly.instantiate(a)),t.m),$async$iJ)
case 2:o=n.u(m.u(c.instance).exports)
for(q=0;q<13;++q){p=B.a8[q]
if(!(typeof o[p]==="function"))throw A.h(A.aE("Missing FastLottie Wasm function: "+p))}o._initialize()
if(t.a.a(A.u(o.memory).buffer).byteLength===0)throw A.h(A.aE("FastLottie Wasm memory is empty"))
$.lj=typeof o.fastlottie_composite_matte==="function"
$.lk=typeof o.fl_dense_raster_solid==="function"
$.k=o
return A.la(null,r)}})
return A.lb($async$iJ,r)},
aU(a){var s,r,q=$.k
q.toString
s=a===0?1:a
r=A.j(q.malloc(s))>>>0
if(r===0)throw A.h(A.aE("Could not allocate "+a+" Wasm bytes"))
B.d.ai(A.jq(t.a.a(A.u($.k.memory).buffer),r,a),0,a,0)
return r},
fi(a){var s=new A.aZ(!0,a,null,null),r=$.k!=null
if(r)s.c=A.aU(a*4)
else s.d=new Uint32Array(a)
return s},
ca(a,b){var s
if(b<=0)return
s=a.b
if(b>s)throw A.h(A.ar(b,0,s,"count",null))
s=a.c
if(s!=null){$.a6=$.a6+1
$.k.fastlottie_clear_pixels(s,b)}else A.nW(a.gt(),b)},
pn(a,b,c,d,e,f,g){var s,r,q,p=a.c
if(p!=null&&e.b!=null&&d>0&&f>=0&&f*2<=e.a){if(f===0)return!0
$.a6=$.a6+1
s=$.k
s.toString
r=a.b
q=e.b
q.toString
A.c5(s,"fastlottie_fill_solid_spans_v2",[p,r,b,c,d,q,f,g],t.H)
return!0}return!1},
pf(a,b,c,d,e,f,g){var s,r,q=a.c,p=d.c
if(q==null||p==null||e<=0||f<=0||c<=0||b<0||d.b<e*f||b+(f-1)*c+e>a.b)return!1
try{$.a6=$.a6+1
s=$.k
s.toString
A.c5(s,"fastlottie_blend_rect",[q,b,c,p,e,f,g],t.H)
return!0}catch(r){return!1}},
pg(a,b,c,d,e,f,g,h){var s,r,q=a.c,p=e.b
if(q==null||p==null||d<=0||f<0||f*2>e.a)return!1
if(f===0)return!0
try{$.a6=$.a6+1
s=$.k
s.toString
A.c5(s,"fastlottie_blend_solid_v2",[q,a.b,b,c,d,p,f,g,h],t.H)
return!0}catch(r){return!1}},
pj(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,a0){var s,r,q=a.c,p=d.c
if(q==null||p==null||e<=0||f<=0||i<=0||j<=0||c<=0||b<0||g<0||h<0||g+i>e||h+j>f||d.b<e*f||b+(j-1)*c+i>a.b)return!1
try{$.a6=$.a6+1
s=$.k
s.toString
A.c5(s,"fastlottie_inner_shadow",[q,b,c,p,e,f,g,h,i,j,k,l,m,n,o,a0],t.H)
return!0}catch(r){return!1}},
pi(a,b,c,d,e,f,g,h,i,j,k,l,m,n,a0,a1,a2,a3,a4,a5){var s,r,q,p,o=a.c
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
A.c5(s,"fastlottie_gradient_spans_v2",[o,r,b,c,d,q,f,p,h,i,j?1:0,k,l,m,n,a0,a1,a2,a3,a4,a5],t.H)
return!0},
ph(a,b,c,d,e,f,g,h,i,j,k,a0){var s,r,q,p,o,n,m,l=$.lj
if(!l)return!1
s=a.c
r=e.c
q=f.c
l=!0
if(s!=null)if(r!=null)if(q!=null)if(g>0)if(h>0)if(d>0)if(i>=b)if(j>=c){l=g*h
l=e.b<l||f.b<l}if(l)return!1
l=i-b
if((j-c)*d+l<0||(j+h-1-c)*d+l+g>a.b)return!1
try{$.a6=$.a6+1
l=$.k
l.toString
p=a.b
o=k?1:0
n=a0?1:0
A.c5(l,"fastlottie_composite_matte",[s,p,b,c,d,r,q,g,h,i,j,o,n],t.H)
return!0}catch(m){return!1}},
mS(){var s,r,q=$.k==null
if(q)return null
try{s=A.j($.k.fl_dense_new())
if(!J.l(s,0)){q=A.aU(16)
return new A.fe(s,q)}}catch(r){}return null},
mR(){var s,r=$.ff
if(r!=null){$.cT=$.cT+1
return r}s=A.mS()
if(s==null)return null
$.ff=s
$.cT=1
return s},
b9:function b9(a){this.a=a
this.c=this.b=null},
aZ:function aZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fe:function fe(a,b){var _=this
_.a=a
_.b=b
_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
fh:function fh(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fg:function fg(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
bm(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
while(a instanceof A.W)a=a.a
if(a instanceof A.a8){s=a.c
if(!s.gaF()){r=a5.d4(a7)
A.eG(s,b,c,d,e,a0,a1,a2,r)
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
A.bm(s[k],b,q,p,o,n,m,l,a3,a4,a5,a6,j)}return}if(a instanceof A.bl){i=A.o4(a.a,a.b,b,A.jQ(c,d,e,a0,a3),a5,a6,a7)
if(i!=null&&i.r>0)a4.ae(i,c,d,e,a0,a1,a2)
return}if(a instanceof A.aR){s=a.a
j=s.length
if(j===0)return
h=a.b
if(h===1){for(k=0;k<s.length;++k)A.bm(s[k],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(j===1){if(h===3||h===4)return
if(0>=j)return A.a(s,0)
A.bm(s[0],b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7)
return}if(a.ga7())g=a5.fU(a,b,a6,a7)
else{g=a5.eI(a7)
A.l6(a,b,A.jQ(c,d,e,a0,a3),g,a5,a6,a7)}if(g.r>0)a4.ae(g,c,d,e,a0,a1,a2)
return}if(a.ga7()){a4.ae(a5.dv(a,b),c,d,e,a0,a1,a2)
return}if(c===1&&d===0&&e===0&&a0===1&&a1===0&&a2===0)A.ig(a,b,a3,a4)
else{f=a5.fx
f.j(0)
A.ig(a,b,A.jQ(c,d,e,a0,a3),f)
a4.ae(f,c,d,e,a0,a1,a2)}},
jQ(a,b,c,d,e){var s=Math.max(a*a+b*b,c*c+d*d)
return s<=1e-12?e:e/s},
lh(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b7.e,b4=b3.q(b8),b5=b4.length,b6=b5/6|0
if(b6===0)return
s=b7.f
r=b7.r
if(r.length!==0){q=b3.b.a
if(b8<=B.e.gab(q)){p=B.a.gab(r).a
s=p}else if(b8>=B.e.gaz(q)){p=B.a.gaz(r).a
s=p}else{b3=b3.r
if(!(b3<r.length))return A.a(r,b3)
o=r[b3]
n=o.a
m=o.b
p=n&&m
s=n}}else p=s
c0.a5(s)
b3=!b7.w
if(b3)for(;;)break
l=p?b6:b6-1
if(b3)if(c1!=null){b3=c1.a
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
if(c1!=null){r=c1.a
k=r[0]
j=r[1]
i=r[2]
h=r[3]
g=r[4]
f=r[5]
if(!(b3>=0&&b3<b5))return A.a(b4,b3)
e=b4[b3];++b3
if(!(b3<b5))return A.a(b4,b3)
d=b4[b3]
c0.n(k*e+i*d+g,j*e+h*d+f)
for(c=1;c<=l;++c,d=a5,e=a4){b0=b6-c
if(p){b1=B.c.P(b0+1,b6)
b2=B.c.P(b0,b6)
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
c0.V(k*e+i*d+g,j*e+h*d+f,k*a6+i*a7+g,j*a6+h*a7+f,k*a8+i*a9+g,j*a8+h*a9+f,r+g,q+f,b9)}}}else{if(!(b3>=0&&b3<b5))return A.a(b4,b3)
e=b4[b3];++b3
if(!(b3<b5))return A.a(b4,b3)
d=b4[b3]
c0.n(e,d)
for(c=1;c<=l;++c,d=a5,e=a4){b0=b6-c
if(p){b1=B.c.P(b0+1,b6)
b2=B.c.P(b0,b6)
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
c0.V(e,d,b3+a0,b4[r]+a1,a4+a2,a5+a3,a4,a5,b9)}}}}c0.a2()},
l6(a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
a4.j(0)
s=a1.a
r=s.length
if(r===0)return
if(0>=r)return A.a(s,0)
r=a7+1
A.bm(s[0],a2,1,0,0,1,0,0,a3,a4,a5,a6,r)
if(s.length===1){s=a1.b
if(s===3||s===4)a4.j(0)
return}q=a5.eJ(a7)
p=a5.eK(a7)
o=a5.k3
if(o==null){n=new Float64Array(256)
m=new Float64Array(256)
l=new Float64Array(256)
k=new Float64Array(256)
j=new Float64Array(256)
i=new Float64Array(256)
h=new Float64Array(256)
g=new Float64Array(256)
f=new Int8Array(256)
e=new Uint8Array(256)
d=t.t
c=t.n
b=t.S
a=t.L
o=a5.k3=new A.fm(n,m,l,k,j,i,h,g,f,e,new Int32Array(256),A.f([],d),A.f([],t.gy),A.f([],c),A.f([],c),A.f([],c),A.Y(b,a),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.Y(b,a),A.f([],d),A.f([],d),A.f([],d),A.Y(b,a),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],t.f7),A.f([],t.gL),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],d),A.f([],c),A.f([],c),A.f([],c),A.f([],d))}for(n=a1.b,m=n!==3,l=n===4,k=n!==2,j=n===5,a0=1;a0<s.length;++a0){if(a4.r===0)i=!m||l
else i=!1
if(i)break
q.w=q.r=q.f=0
q.x=!1
A.bm(s[a0],a2,1,0,0,1,0,0,a3,q,a5,a6,r)
p.w=p.r=p.f=0
p.x=!1
if(!A.oU(a4,q,n,p,o)){if(!k||j)a4.ae(q,1,0,0,1,0,0)
continue}a4.w=a4.r=a4.f=0
a4.x=!1
a4.ae(p,1,0,0,1,0,0)}},
ig(a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(a3 instanceof A.at){A.lh(a3,a4,a5,a6,null)
return}if(a3 instanceof A.b1){a6.a5(!0)
s=a6.gh2()
a3.fc(a4,s,s,new A.ih(a6,a5),a6.ghj())
return}if(a3 instanceof A.aT){r=a3.r.q(a4)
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
a6.a5(!0)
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
a6.V(i,o,i,h,j,s,p,s,a5)}a6.a2()
return}s=a3.x.q(a4)
if(0>=s.length)return A.a(s,0)
c=B.b.C(s[0],0,Math.min(Math.abs(n),Math.abs(m)))
if(c<=0.0001){a6.a5(!0)
s=p+n
j=o-m
a6.n(s,j)
i=o+m
h=p-n
if(!a3.f){a6.n(s,i)
a6.n(h,i)
a6.n(h,j)}else{a6.n(h,j)
a6.n(h,i)
a6.n(s,i)}a6.a2()
return}b=c*0.5522847498307936
a6.a5(!0)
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
a6.V(g,h,a,h,s,i,s,d,a5)}a6.a2()}},
o4(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=c.length
if(a0>=b)return null
s=a.b.q(a1)
if(0>=s.length)return A.a(s,0)
r=B.b.C(s[0],0,100)/100
s=a.c.q(a1)
if(0>=s.length)return A.a(s,0)
q=B.b.C(s[0],0,100)/100
p=Math.abs(q-r)
if(p<0.000001)return null
if(!(a0<c.length))return A.a(c,a0)
o=c[a0]
n=a3.eN(a4)
s=a4+1
A.bm(o,a1,1,0,0,1,0,0,a2,n,a3,s,a5)
if(p>=0.999999)return n
m=Math.min(r,q)
l=a.d.q(a1)
if(0>=l.length)return A.a(l,0)
k=B.b.P(m+l[0]/360,1)
j=k+p
if(!a.e){i=A.lq(o,a1,a2,a3,n,s,a5)
h=0}else{g=a3.fd(a4,a,a1,a2)
if(g==null){g=a3.eL(a4,b+1)
g.$flags&2&&A.c(g)
m=g.length
if(0>=m)return A.a(g,0)
g[0]=0
for(f=0,e=0;e<b;){if(!(e<c.length))return A.a(c,e)
l=c[e]
f+=A.lq(l,a1,a2,a3,e===a0?n:null,s,a5);++e
if(!(e<m))return A.a(g,e)
g[e]=f}a3.fE(a4,a,a1,a2)}c=g.length
if(!(b<c))return A.a(g,b)
i=g[b]
if(!(a0<c))return A.a(g,a0)
h=g[a0]}d=a3.eM(a4)
c=a3.RG
A.lf(n,k*i-h,Math.min(j,1)*i-h,d,c)
if(j>1)A.lf(n,-h,(j-1)*i-h,d,c)
return d},
lq(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j,i,h
if(a.ga7()){s=d.fe(a)
if(s!=null)return s}r=A.eo()
if(e!=null)r.se2(e)
else{r.se2(d.eH(f))
A.bm(a,b,1,0,0,1,0,0,c,r.av(),d,f,g)}q=0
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
q+=Math.sqrt(n*n+o*o)}}++p}if(a.ga7()){o=d.bF
o.B(0,a)
if(o.a>=256)o.B(0,new A.X(o,o.$ti.i("X<1>")).gab(0))
n=d.ay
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
k=a7.aM(l+1)
k.$flags&2&&A.c(k)
q=k.length
if(0>=q)return A.a(k,0)
k[0]=0
for(j=0;j<l;j=h){i=p+j
h=j+1
g=p+B.c.P(h,n)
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
a6.n(q,f[a2])}a6.a2()}else A.le(a3,p,n,m,k,l,a0,a1,a6)
s+=a
if(s>=a5)break}},
le(a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5-1
for(s=a4.length,r=0;r<a;){q=B.c.I(r+a,1)
p=q+1
if(!(p<s))return A.a(a4,p)
if(a4[p]<=a6)r=p
else a=q}a8.a5(!1)
o=a1+r
p=r+1
n=a1+B.c.P(p,a2)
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
c=a1+B.c.P(f,a2)
if(a7<=e+1e-9){if(!(g<s))return A.a(a4,g)
p=a4[g]
b=e-p
s=b<=1e-12?0:B.b.C((a7-p)/b,0,1)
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
a8.n(p,m[c])}a8.a2()},
nM(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=b2.a,a9=a8.length,b0=b2.c
for(s=0,r=0;r<a9;++r){q=(r&1)===0?0.01:0.1
if(!(r<a8.length))return A.a(a8,r)
p=a8[r].q(b3)
if(0>=p.length)return A.a(p,0)
o=Math.max(q,p[0])
b0.$flags&2&&A.c(b0)
if(!(r<b0.length))return A.a(b0,r)
b0[r]=o
s+=o}if(s<=0)return
a8=b2.b.q(b3)
if(0>=a8.length)return A.a(a8,0)
n=B.b.P(a8[0],s)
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
f=b5.aM(g+1)
f.$flags&2&&A.c(f)
q=f.length
if(0>=q)return A.a(f,0)
f[0]=0
for(e=0;e<g;e=c){d=j+e
c=e+1
b=j+B.c.P(c,i)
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
if((a5&1)===0&&a7>a6+1e-7)A.le(b1,j,i,h,f,g,a6,a7,b4)
a5=(a5+1)%a9
if(!(a5<a8))return A.a(b0,a5)
a4=b0[a5]}}},
b3(a,b,c,d,e,f,g,h,i,j){var s,r,q=f+h,p=g+i,o=q*q+p*p
if(o>1e-12&&j<5){s=1/Math.sqrt(o)
q*=s
p*=s
if(j<2||b*(1-(f*q+g*p))>c){r=j+1
A.b3(a,b,c,d,e,f,g,q,p,r)
a.n(d+b*q,e+b*p)
A.b3(a,b,c,d,e,q,p,h,i,r)
return}}if(j===0)a.n(d+b*h,e+b*i)},
jW(a,b,c,d,e,f,g,h,i){A.b3(a,b,c,d,e,f,g,h,i,0)
a.n(d+b*h,e+b*i)},
iz(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a8?-1:1,d=b.length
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
if(f3.a&&f3.hn(e6,e7,e8,e9,f0,f1,f2))return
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
c=m.aM(e)
b=l.aM(e)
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
f2.n(h,b4)
A.b3(f2,e7,r,b3,b4,1,0,0,1,0)
a=b3+k
f2.n(a,b4+e7)
A.b3(f2,e7,r,b3,b4,0,1,-1,0,0)
a0=b4+k
f2.n(b3+j,a0)
A.b3(f2,e7,r,b3,b4,-1,0,0,-1,0)
f2.n(a,b4+j)
A.b3(f2,e7,r,b3,b4,0,-1,1,0,0)
f2.n(h,a0)
f2.a2()}else if(p){f2.a5(!0)
h=b3-e7
a=b4-e7
f2.n(h,a)
a0=b3+e7
f2.n(a0,a)
a=b4+e7
f2.n(a0,a)
f2.n(h,a)
f2.a2()}continue}b5=d?a7:a7-1
b6=o.aM(b5)
b7=n.aM(b5)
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
A.iz(f2,b6,b7,e7,s,r,e9,c6,c5,h,b[c5],!1)}f2.a2()
f2.a5(!0)
for(c5=a7-1;c5>=0;--c5){c7=c5===0?c4:c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iz(f2,b6,b7,e7,s,r,e9,c5,c7,h,b[c5],!0)}f2.a2()}else{f2.a5(!0)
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
A.iz(f2,b6,b7,e7,s,r,e9,c5-1,c5,a0,b[c5],!1)}d0=b5-1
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
A.b3(f2,e7,r,d1,d2,h,d3,d3,d4,0)
h=e7*d4
f2.n(d1+a0,d2+h)
a0=-d3
A.b3(f2,e7,r,d1,d2,d3,d4,d4,a0,0)
f2.n(d1+h,d2+e7*a0)}else{f2.n(d5,d6)
f2.n(d7,d8)}for(c5=a7-2;c5>=1;c5=d9){d9=c5-1
if(!(c5<a2))return A.a(c,c5)
h=c[c5]
if(!(c5<a3))return A.a(b,c5)
A.iz(f2,b6,b7,e7,s,r,e9,c5,d9,h,b[c5],!0)}e0=c[0]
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
A.b3(f2,e7,r,e0,e1,e3,a1,a1,h,0)
f2.n(e0+e7*a1,e1+a)
A.b3(f2,e7,r,e0,e1,a1,h,h,e2,0)
f2.n(e0+a,e1+a0)}else f2.n(e4,e5)
f2.a2()}}},
oU(a,b,c,d,e){var s,r,q,p,o
d.j(0)
if(c===1){d.ae(a,1,0,0,1,0,0)
d.ae(b,1,0,0,1,0,0)
return!0}s=A.ls(a)
r=s==null
if(!r&&!isFinite(s.a[0]))return!1
q=A.ls(b)
p=q==null
if(!p&&!isFinite(q.a[0]))return!1
if(r){if(c===3||c===4||p)return!0
return A.jV(a,b,c,d,e)}if(p){if(c===4)return!0
return A.jV(a,b,c,d,e)}r=s.a
p=r[2]
o=q.a
if((p<o[0]-0.000006||o[2]<r[0]-0.000006||r[3]<o[1]-0.000006||o[3]<r[1]-0.000006)&&c===4)return!0
return A.jV(a,b,c,d,e)},
ls(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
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
return new A.aM([j,i,h,g])},
jV(p3,p4,p5,p6,p7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1,p2={}
p2.a=p2.b=0
s=new A.ip(p2,p7)
if(!s.$2(p3,1)||!s.$2(p4,0))return!1
r=p2.b
if(r===0)return!0
q=p7.z
A.oH(q,p7.a,p7.b,r)
p=p7.Q
B.a.j(p)
for(r=p7.as,o=q.length,n=0,m=0;m<p2.b;++m){if(!(m<o))return A.a(q,m)
l=q[m]
k=p7.a
if(!(l>=0&&l<k.length))return A.a(k,l)
j=k[l]
k=p7.b
if(!(l<k.length))return A.a(k,l)
i=k[l]
k=p7.c
if(!(l<k.length))return A.a(k,l)
h=k[l]
k=p7.d
if(!(l<k.length))return A.a(k,l)
g=k[l]
k=p7.e
if(!(l<k.length))return A.a(k,l)
f=k[l]
k=p7.f
if(!(l<k.length))return A.a(k,l)
e=k[l]
d=h-j
c=g-i
b=d*d+c*c
a=1/Math.sqrt(b)
a0=B.b.C(0.0000025*a,1e-12,0.49)
for(a1=0.000006*a,k=f-0.000006,a2=j-0.000006,a3=1/b,a4=1-a0,a5=1+a1,a6=0,a7=0;a8=p.length,a7<a8;++a7){a9=p[a7]
b0=p7.c
if(a9>>>0!==a9||a9>=b0.length)return A.a(b0,a9)
b1=b0[a9]
if(b1<a2)continue
b2=a6+1
if(!(a6<a8))return A.a(p,a6)
p[a6]=a9
a8=p7.f
if(a9>>>0!==a9||a9>=a8.length)return A.a(a8,a9)
b3=a8[a9]
a8=p7.e
if(a9>>>0!==a9||a9>=a8.length)return A.a(a8,a9)
b4=a8[a9]
if(b3<k||e<b4-0.000006){a6=b2
continue}a8=p7.a
if(a9>>>0!==a9||a9>=a8.length)return A.a(a8,a9)
b5=a8[a9]
a8=p7.b
if(a9>>>0!==a9||a9>=a8.length)return A.a(a8,a9)
b6=a8[a9]
a8=p7.d
if(a9>>>0!==a9||a9>=a8.length)return A.a(a8,a9)
b7=a8[a9]
b8=b1-b5
b9=b7-b6
c0=b8*b8+b9*b9
c1=1/Math.sqrt(c0)
c2=B.b.C(0.0000025*c1,1e-12,0.49)
c3=d*b9-c*b8
a8=Math.abs(c3*a*c1)
if(a8<=0.000001){b0=b5-j
c4=b6-i
c5=b1-j
c6=b7-i
c7=Math.abs(c5*c-c6*d)*a
c8=j-b5
c9=i-b6
d0=Math.abs(c8*b9-c9*b8)*c1
d1=h-b5
d2=g-b6
d3=Math.abs(d1*b9-d2*b8)*c1
d4=Math.abs(b0*c-c4*d)*a<=0.000006
if(d4||c7<=0.000006||d0<=0.000006||d3<=0.000006){d5=1/c0
if(d4){d6=(b0*d+c4*c)*a3
if(d6>a0&&d6<a4){++n
if(n>32768)return!1
if(!(l<r.length))return A.a(r,l)
B.a.l(r[l],d6)}}if(c7<=0.000006){d6=(c5*d+c6*c)*a3
if(d6>a0&&d6<a4){++n
if(n>32768)return!1
if(!(l<r.length))return A.a(r,l)
B.a.l(r[l],d6)}}if(d0<=0.000006){d7=(c8*b8+c9*b9)*d5
if(d7>c2&&d7<1-c2){++n
if(n>32768)return!1
if(a9>>>0!==a9||a9>=r.length)return A.a(r,a9)
B.a.l(r[a9],d7)}}if(d3<=0.000006){d7=(d1*b8+d2*b9)*d5
if(d7>c2&&d7<1-c2){++n
if(n>32768)return!1
if(a9>>>0!==a9||a9>=r.length)return A.a(r,a9)
B.a.l(r[a9],d7)}}}if(!(d4&&c7<=0.000006))d8=d0<=0.000006&&d3<=0.000006
else d8=!0
if(d8||a8<=1e-13){a6=b2
continue}}d9=b5-j
e0=b6-i
e1=1/c3
d6=(d9*b9-e0*b8)*e1
d7=(d9*c-e0*d)*e1
e2=0.000006*c1
if(d6>=-a1&&d6<=a5&&d7>=-e2&&d7<=1+e2){e3=B.b.C(d6,0,1)
e4=B.b.C(d7,0,1)
a8=j+e3*d-(b5+e4*b8)
b0=i+e3*c-(b6+e4*b9)
if(a8*a8+b0*b0<=14400000000000002e-26){if(e3>a0&&e3<a4){++n
if(n>32768)return!1
if(!(l<r.length))return A.a(r,l)
B.a.l(r[l],e3)}if(e4>c2&&e4<1-c2){++n
if(n>32768)return!1
if(a9>>>0!==a9||a9>=r.length)return A.a(r,a9)
B.a.l(r[a9],e4)}}}a6=b2}B.a.sm(p,a6)
B.a.l(p,l)}e5=p7.at
B.a.j(e5)
e6=p7.ax
B.a.j(e6)
e7=p7.ay
B.a.j(e7)
e8=p7.ch
e8.j(0)
e9=new A.iv(e8,e5,e6,e7)
f0=p7.CW
B.a.j(f0)
f1=p7.cx
B.a.j(f1)
f2=p7.cy
B.a.j(f2)
f3=p7.db
B.a.j(f3)
f4=p7.id
f4.j(0)
for(l=0;l<p2.b;++l){o=p7.a
if(!(l<o.length))return A.a(o,l)
f5=o[l]
o=p7.b
if(!(l<o.length))return A.a(o,l)
f6=o[l]
o=p7.c
if(!(l<o.length))return A.a(o,l)
f7=o[l]
o=p7.d
if(!(l<o.length))return A.a(o,l)
f8=o[l]
o=p7.x
if(!(l<o.length))return A.a(o,l)
f9=o[l]
o=p7.r
if(!(l<o.length))return A.a(o,l)
g0=o[l]
o=p7.w
if(!(l<o.length))return A.a(o,l)
g1=o[l]
o=f9===1
g2=o?g0:g1
g3=o?g1:g0
k=p7.y
if(!(l<k.length))return A.a(k,l)
g4=k[l]!==0
if(!(l<r.length))return A.a(r,l)
g5=r[l]
g6=e9.$3(f5,f6,g2)
if(g5.length!==0){B.a.eu(g5)
for(k=f7-f5,a2=f8-f6,g7=0,g8=0;g8<g5.length;++g8){d6=g5[g8]
if(d6-g7<=1e-9||1-d6<=1e-9)continue
g9=o?d6:1-d6
h0=e9.$3(f5+k*d6,f6+a2*d6,g0+g9)
if(h0!==g6){a4=g4?f9:0
if(!A.eF(g6,h0,a4,g4?0:f9,e5,e6,f0,f1,f2,f3,f4))return!1
g7=d6
g6=h0}}}h1=e9.$3(f7,f8,g3)
if(h1!==g6){o=g4?f9:0
if(!A.eF(g6,h1,o,g4?0:f9,e5,e6,f0,f1,f2,f3,f4))return!1}}if(f0.length!==0&&!A.oJ(e5,e6,f0,f1,f2,f3,f4,p7))return!1
h2=f0.length
if(h2===0)return!0
h3=p7.dx
B.a.j(h3)
h4=p7.dy
B.a.j(h4)
h5=p7.fr
B.a.j(h5)
h6=p7.fx
B.a.j(h6)
for(h7=0;h7<h2;++h7){if(!(h7<f2.length))return A.a(f2,h7)
if(f2[h7]===0){if(!(h7<f3.length))return A.a(f3,h7)
r=f3[h7]===0}else r=!1
if(r)continue
if(!(h7<f0.length))return A.a(f0,h7)
d7=f0[h7]
if(!(h7<f1.length))return A.a(f1,h7)
h8=f1[h7]
r=e5.length
if(!(h8>=0&&h8<r))return A.a(e5,h8)
o=e5[h8]
if(!(d7>=0&&d7<r))return A.a(e5,d7)
h9=o-e5[d7]
o=e6.length
if(!(h8<o))return A.a(e6,h8)
r=e6[h8]
if(!(d7<o))return A.a(e6,d7)
if(h9>=Math.abs(r-e6[d7]))B.a.l(h5,h7)
else B.a.l(h6,h7)
if(h9>0)B.a.l(h3,h7)
r=e6.length
if(!(d7<r))return A.a(e6,d7)
o=e6[d7]
if(!(h8<r))return A.a(e6,h8)
if(o!==e6[h8])B.a.l(h4,h7)}if(h5.length===0&&h6.length===0)return!0
B.a.ar(h3,new A.iq(e5,f0))
B.a.ar(h5,new A.ir(e5,f0,f1))
B.a.ar(h4,new A.is(e6,f0,f1))
B.a.ar(h6,new A.it(e6,f0,f1))
i0=p7.p4
B.a.j(i0)
i1=p7.R8
B.a.j(i1)
i2=p7.RG
B.a.j(i2)
i3=p7.rx
for(r=t.t;i3.length<e5.length;)B.a.l(i3,A.f([],r))
for(l=0;l<e5.length;++l){if(!(l<i3.length))return A.a(i3,l)
B.a.j(i3[l])}i4=new A.io(i0,i1,i2,i3)
i5=p7.fy
B.a.j(i5)
i6=h3.length
for(i7=0,m=0;m<h5.length;++m){h7=h5[m]
if(!(h7<f0.length))return A.a(f0,h7)
d7=f0[h7]
if(!(h7<f1.length))return A.a(f1,h7)
h8=f1[h7]
r=e5.length
if(!(d7>=0&&d7<r))return A.a(e5,d7)
i8=e5[d7]
if(!(h8>=0&&h8<r))return A.a(e5,h8)
d9=e5[h8]
r=e6.length
if(!(d7<r))return A.a(e6,d7)
i9=e6[d7]
if(!(h8<r))return A.a(e6,h8)
j0=0.5*(i8+d9)
j1=0.5*(i9+e6[h8])
while(i7<i6){if(!(i7>=0&&i7<h3.length))return A.a(h3,i7)
j2=h3[i7]
if(!(j2<f0.length))return A.a(f0,j2)
r=f0[j2]
if(!(r>=0&&r<e5.length))return A.a(e5,r)
if(e5[r]>j0)break
B.a.l(i5,j2);++i7}for(j3=0,j4=0,a6=0,a7=0;a7<i5.length;++a7){j5=i5[a7]
r=B.a.h(f0,j5)
if(!(r>=0&&r<e5.length))return A.a(e5,r)
j6=e5[r]
r=B.a.h(f1,j5)
if(!(r>=0&&r<e5.length))return A.a(e5,r)
j7=e5[r]
if(j7<=j0)continue
b2=a6+1
if(!(a6<i5.length))return A.a(i5,a6)
i5[a6]=j5
if(j5===h7){a6=b2
continue}r=B.a.h(f0,j5)
if(!(r>=0&&r<e6.length))return A.a(e6,r)
j8=e6[r]
r=B.a.h(f1,j5)
if(!(r>=0&&r<e6.length))return A.a(e6,r)
if((j0-j6)*(e6[r]-j8)<(j1-j8)*(j7-j6)){j3+=B.a.h(f2,j5)
j4+=B.a.h(f3,j5)}a6=b2}B.a.sm(i5,a6)
if(!(h7<f2.length))return A.a(f2,h7)
r=f2[h7]
if(!(h7<f3.length))return A.a(f3,h7)
o=f3[h7]
j9=A.ie(j3!==0,j4!==0,p5)
k0=A.ie(j3+r!==0,j4+o!==0,p5)
if(j9===k0)continue
if(k0)i4.$2(d7,h8)
else i4.$2(h8,d7)}k1=p7.go
B.a.j(k1)
k2=h4.length
for(k3=0,m=0;m<h6.length;++m){h7=h6[m]
if(!(h7<f0.length))return A.a(f0,h7)
d7=f0[h7]
if(!(h7<f1.length))return A.a(f1,h7)
h8=f1[h7]
r=e5.length
if(!(d7>=0&&d7<r))return A.a(e5,d7)
i8=e5[d7]
if(!(h8>=0&&h8<r))return A.a(e5,h8)
d9=e5[h8]
r=e6.length
if(!(d7<r))return A.a(e6,d7)
i9=e6[d7]
if(!(h8<r))return A.a(e6,h8)
e0=e6[h8]
j0=0.5*(i8+d9)
j1=0.5*(i9+e0)
while(k3<k2){if(!(k3>=0&&k3<h4.length))return A.a(h4,k3)
j2=h4[k3]
if(!(j2<f0.length))return A.a(f0,j2)
k4=f0[j2]
if(!(j2<f1.length))return A.a(f1,j2)
k5=f1[j2]
r=e6.length
if(!(k4>=0&&k4<r))return A.a(e6,k4)
o=e6[k4]
if(!(k5>=0&&k5<r))return A.a(e6,k5)
if(Math.min(o,e6[k5])>j1)break
B.a.l(k1,j2);++k3}for(k6=0,k7=0,a6=0,a7=0;a7<k1.length;++a7){j5=k1[a7]
k8=B.a.h(f0,j5)
k9=B.a.h(f1,j5)
r=e6.length
if(!(k8>=0&&k8<r))return A.a(e6,k8)
j8=e6[k8]
if(!(k9>=0&&k9<r))return A.a(e6,k9)
l0=e6[k9]
if((j8>l0?j8:l0)<=j1)continue
b2=a6+1
if(!(a6<k1.length))return A.a(k1,a6)
k1[a6]=j5
if(j5===h7){a6=b2
continue}r=e5.length
if(!(k8<r))return A.a(e5,k8)
j6=e5[k8]
if(!(k9<r))return A.a(e5,k9)
j7=e5[k9]
l1=j8<l0?1:-1
l2=(j1-j8)*(j7-j6)
l3=(j0-j6)*(l0-j8)
if(l1===1?l2<l3:l2>l3){k6-=B.a.h(f2,j5)*l1
k7-=B.a.h(f3,j5)*l1}a6=b2}B.a.sm(k1,a6)
l4=i9<e0?1:-1
if(!(h7<f2.length))return A.a(f2,h7)
r=f2[h7]
if(!(h7<f3.length))return A.a(f3,h7)
o=f3[h7]
l5=A.ie(k6!==0,k7!==0,p5)
if(l5===A.ie(k6-r*l4!==0,k7-o*l4!==0,p5))continue
if(l5===(l4===1))i4.$2(d7,h8)
else i4.$2(h8,d7)}l6=i0.length
l7=p7.ry
l8=p7.to
B.a.j(l8)
l9=p7.x1
B.a.j(l9)
m0=p7.x2
B.a.j(m0)
m1=p7.xr
B.a.j(m1)
m2=p7.y1
B.a.j(m2)
m3=p7.y2
B.a.j(m3)
m4=p7.aE
B.a.j(m4)
m5=p7.aN
B.a.j(m5)
for(m6=l6+1,m7=0;m7<l6;++m7){if(!(m7<i2.length))return A.a(i2,m7)
if(i2[m7])continue
B.a.j(l7)
if(!(m7<i0.length))return A.a(i0,m7)
m8=i0[m7]
for(m9=m6,n0=m7;n1=m9-1,n2=!1,m9>0;m9=n1,n0=n4){B.a.p(i2,n0,!0)
if(!(n0>=0&&n0<i0.length))return A.a(i0,n0)
d7=i0[n0]
if(!(n0<i1.length))return A.a(i1,n0)
h8=i1[n0]
B.a.l(l7,d7)
if(h8===m8){n2=!0
break}if(!(h8>=0&&h8<i3.length))return A.a(i3,h8)
n3=i3[h8]
for(r=n3.length,o=i2.length,n4=-1,n5=0,n6=0;n6<r;++n6){j2=n3[n6]
if(!(j2>=0&&j2<o))return A.a(i2,j2)
if(!i2[j2]){++n5
n4=j2}}if(n5===0)break
if(n5>1){r=e6.length
if(!(d7>=0&&d7<r))return A.a(e6,d7)
o=e6[d7]
if(!(h8<r))return A.a(e6,h8)
r=e6[h8]
k=e5.length
if(!(d7<k))return A.a(e5,d7)
a2=e5[d7]
if(!(h8<k))return A.a(e5,h8)
n7=Math.atan2(o-r,a2-e5[h8])
for(n8=1/0,n6=0;n6<n3.length;++n6){j2=n3[n6]
if(!(j2>=0&&j2<i2.length))return A.a(i2,j2)
if(i2[j2])continue
if(!(j2<i1.length))return A.a(i1,j2)
n9=i1[j2]
r=e6.length
if(!(n9>=0&&n9<r))return A.a(e6,n9)
o=e6[n9]
if(!(h8<r))return A.a(e6,h8)
r=e6[h8]
k=e5.length
if(!(n9<k))return A.a(e5,n9)
a2=e5[n9]
if(!(h8<k))return A.a(e5,h8)
o0=n7-Math.atan2(o-r,a2-e5[h8])
while(o0<=0)o0+=6.283185307179586
if(o0<n8){n8=o0
n4=j2}}}}if(!n2||l7.length<3){p6.w=p6.r=p6.f=0
return p6.x=!1}o1=l7.length
if(0>=o1)return A.a(l7,0)
r=l7[0]
o=e7.length
if(!(r>=0&&r<o))return A.a(e7,r)
o2=e7[r]
k=e5.length
if(!(r<k))return A.a(e5,r)
o3=e5[r]
a2=e6.length
if(!(r<a2))return A.a(e6,r)
o4=e6[r]
for(o5=0,l=1;l<o1;++l){o6=l7[l]
if(!(o6>=0&&o6<o))return A.a(e7,o6)
o7=e7[o6]
if(!(o6<k))return A.a(e5,o6)
o8=e5[o6]
if(!(o6<a2))return A.a(e6,o6)
o9=e6[o6]
r=!0
if(!(o7<o2))if(o7===o2){if(!(o9<o4))r=o9===o4&&o8<o3}else r=!1
if(r){o4=o9
o3=o8
o2=o7
o5=l}}B.a.l(m5,m5.length)
B.a.l(l9,l8.length)
B.a.a4(l8,l7)
B.a.l(m0,l8.length)
B.a.l(m1,o5)
B.a.l(m2,o2)
B.a.l(m3,o3)
B.a.l(m4,o4)}B.a.ar(m5,new A.iu(m2,m4,m3))
for(p0=0;p0<m5.length;++p0){p1=m5[p0]
if(!(p1<l9.length))return A.a(l9,p1)
r=l9[p1]
if(!(p1<m0.length))return A.a(m0,p1)
o=m0[p1]
if(!(p1<m1.length))return A.a(m1,p1)
A.o2(l8,r,o,m1[p1],e5,e6,p6)}return!0},
ie(a,b,c){var s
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
lr(a,b){return(a&65535)*b+(((a>>>16)*b&65535)<<16>>>0)>>>0},
jM(a,b){var s=4294967296,r=B.c.S(a,s),q=B.c.S(b,s)
return(A.lr((a>>>0^r>>>0)>>>0,73856093)^A.lr((b>>>0^q>>>0)>>>0,19349663))&2147483647},
oJ(c5,c6,c7,c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=c7.length,c4=d2.k2
B.a.j(c4)
for(s=0;s<c3;++s){if(!(s<c9.length))return A.a(c9,s)
if(c9[s]===0){if(!(s<d0.length))return A.a(d0,s)
r=d0[s]!==0}else r=!0
if(r)B.a.l(c4,s)}if(c4.length===0)return!0
B.a.ar(c4,new A.iw(c5,c7))
q=c5.length
p=d2.k1
B.a.j(p)
for(o=0;o<q;++o)B.a.l(p,o)
B.a.ar(p,new A.ix(c5))
n=d2.k3
B.a.j(n)
m=d2.k4
m.j(0)
l=c4.length
for(r=t.t,k=0,j=0;j<q;++j){if(!(j<p.length))return A.a(p,j)
i=p[j]
if(!(i<c5.length))return A.a(c5,i)
h=c5[i]
if(!(i<c6.length))return A.a(c6,i)
g=c6[i]
for(f=h+0.0000025;k<l;){if(!(k>=0&&k<c4.length))return A.a(c4,k)
e=c4[k]
if(!(e<c7.length))return A.a(c7,e)
d=c7[e]
if(!(d>=0&&d<c5.length))return A.a(c5,d)
if(c5[d]>f)break
B.a.l(n,e);++k}for(f=h-0.0000025,c=0,b=0;b<n.length;++b){s=n[b]
a=B.a.h(c7,s)
o=B.a.h(c8,s)
d=c5.length
if(!(o>=0&&o<d))return A.a(c5,o)
a0=c5[o]
if(a0<f)continue
a1=c+1
if(!(c<n.length))return A.a(n,c)
n[c]=s
if(i===a||i===o){c=a1
continue}a2=c6.length
if(!(a>=0&&a<a2))return A.a(c6,a)
a3=c6[a]
if(!(o<a2))return A.a(c6,o)
a4=c6[o]
a5=a3<a4?a3:a4
a6=a3>a4?a3:a4
if(g<a5-0.0000025||g>a6+0.0000025){c=a1
continue}if(!(a<d))return A.a(c5,a)
a7=c5[a]
a8=a0-a7
a9=a4-a3
b0=a8*a8+a9*a9
if(b0<=1e-24){c=a1
continue}d=h-a7
a2=g-a3
b1=d*a8+a2*a9
if(b1<=0||b1>=b0){c=a1
continue}b2=d*a9-a2*a8
if(b2*b2<=6250000000000001e-27*b0){d=m.h(0,s)
if(d==null){d=A.f([],r)
m.p(0,s,d)}B.a.l(d,i)}c=a1}B.a.sm(n,c)}if(m.a===0)return!0
b3=d2.ok
B.a.j(b3)
B.a.a4(b3,c7)
b4=d2.p1
B.a.j(b4)
B.a.a4(b4,c8)
b5=d2.p2
B.a.j(b5)
B.a.a4(b5,c9)
b6=d2.p3
B.a.j(b6)
B.a.a4(b6,d0)
B.a.j(c7)
B.a.j(c8)
B.a.j(c9)
B.a.j(d0)
d1.j(0)
for(s=0;s<c3;++s){if(!(s<b5.length))return A.a(b5,s)
b7=b5[s]
if(!(s<b6.length))return A.a(b6,s)
b8=b6[s]
if(b7===0&&b8===0)continue
if(!(s<b3.length))return A.a(b3,s)
a=b3[s]
if(!(s<b4.length))return A.a(b4,s)
o=b4[s]
b9=m.h(0,s)
if(b9==null){if(!A.eF(a,o,b7,b8,c5,c6,c7,c8,c9,d0,d1))return!1
continue}r=c5.length
if(!(a>=0&&a<r))return A.a(c5,a)
a7=c5[a]
f=c6.length
if(!(a<f))return A.a(c6,a)
a3=c6[a]
if(!(o>=0&&o<r))return A.a(c5,o)
r=c5[o]
if(!(o<f))return A.a(c6,o)
f=c6[o]
if(b9.length>1)B.a.ar(b9,new A.iy(c5,a7,r-a7,c6,a3,f-a3))
for(c0=a,c1=0;c1<b9.length;++c1){c2=b9[c1]
if(c2===c0||c2===o)continue
if(!A.eF(c0,c2,b7,b8,c5,c6,c7,c8,c9,d0,d1))return!1
c0=c2}if(c0!==o)if(!A.eF(c0,o,b7,b8,c5,c6,c7,c8,c9,d0,d1))return!1}return!0},
eF(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.length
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
k=b}j=A.jM(k,l)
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
if(r==null){r=A.f([],t.t)
a7.p(0,j,r)}B.a.l(r,d)
return!0},
o2(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a4-a3
a8.a5(!0)
for(s=0,r=0,q=0,p=0;p<a1;++p){o=a5+p
n=a3+B.c.P(o,a1)
m=a2.length
if(!(n<m))return A.a(a2,n)
l=a2[n]
n=a6.length
if(!(l>=0&&l<n))return A.a(a6,l)
k=a6[l]
j=a7.length
if(!(l<j))return A.a(a7,l)
i=a7[l]
o=a3+B.c.P(o+1,a1)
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
s=k}a8.a2()},
oH(a,b,c,d){var s,r
if(d<=1)return
for(s=d,r=0;s>1;s=s>>>1)r+=2
A.jO(a,b,c,0,d-1,r)},
c2(a,b,c,d){var s,r,q,p,o=c.length
if(!(a>=0&&a<o))return A.a(c,a)
s=c[a]
if(!(b>=0&&b<o))return A.a(c,b)
r=c[b]
if(s!==r)return s<r
o=d.length
if(!(a<o))return A.a(d,a)
q=d[a]
if(!(b<o))return A.a(d,b)
p=d[b]
if(q!==p)return q<p
return a<b},
oc(a,b,c,d,e){var s,r,q,p,o,n,m
for(s=d+1,r=a.$flags|0,q=a.length;s<=e;++s){if(!(s>=0&&s<q))return A.a(a,s)
p=a[s]
o=s-1
for(;;){if(o>=d){if(!(o>=0&&o<q))return A.a(a,o)
n=A.c2(p,a[o],b,c)}else n=!1
if(!n)break
n=o+1
if(!(o>=0&&o<q))return A.a(a,o)
m=a[o]
r&2&&A.c(a)
if(!(n>=0&&n<q))return A.a(a,n)
a[n]=m;--o}n=o+1
r&2&&A.c(a)
if(!(n>=0&&n<q))return A.a(a,n)
a[n]=p}},
ob(a,b,c,d,e){var s,r,q,p,o,n,m,l=e-d+1,k=new A.ii(a,d,b,c)
for(s=B.c.I(l-2,1),r=l-1;s>=0;--s)k.$2(s,r)
for(q=a.length,p=a.$flags|0;r>0;){o=d+r
if(!(o>=0&&o<q))return A.a(a,o)
n=a[o]
if(!(d>=0&&d<q))return A.a(a,d)
m=a[d]
p&2&&A.c(a)
a[o]=m
a[d]=n;--r
k.$2(0,r)}},
jO(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k
for(s=a.length,r=a.$flags|0;q=e-d,q>16;){if(f===0){A.ob(a,b,c,d,e)
return}--f
p=d+B.c.I(q,1)
if(!(p>=0&&p<s))return A.a(a,p)
q=a[p]
if(!(d>=0&&d<s))return A.a(a,d)
if(A.c2(q,a[d],b,c)){o=a[d]
q=a[p]
r&2&&A.c(a)
a[d]=q
a[p]=o}if(!(e>=0&&e<s))return A.a(a,e)
if(A.c2(a[e],a[d],b,c)){o=a[d]
q=a[e]
r&2&&A.c(a)
a[d]=q
a[e]=o}if(A.c2(a[e],a[p],b,c)){o=a[p]
q=a[e]
r&2&&A.c(a)
a[p]=q
a[e]=o}n=a[p]
m=d-1
l=e+1
for(;;){do{++m
if(!(m>=0&&m<s))return A.a(a,m)}while(A.c2(a[m],n,b,c))
do{--l
if(!(l>=0&&l<s))return A.a(a,l)}while(A.c2(n,a[l],b,c))
if(m>=l)break
o=a[m]
q=a[l]
r&2&&A.c(a)
a[m]=q
a[l]=o}k=l+1
if(l-d<e-l){A.jO(a,b,c,d,l,f)
d=k}else{A.jO(a,b,c,k,e,f)
e=l}}A.oc(a,b,c,d,e)},
lu(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Raster output is too small"
if(d<0||e<0||d>65535||e>65535)throw A.h(A.aw("Raster dimensions "+d+"x"+e+" must be in 0..65535",h))
s=d
r=d*e
n=s
if(typeof n!=="number")return n.cG()
if(!(n<d))if(e>0){n=s
m=B.c.a3(c.gt().length,e)
if(typeof n!=="number")return n.cF()
m=n>m
n=m}else n=!1
else n=!0
if(n)throw A.h(A.aw(g,h))
n=s
if(typeof n!=="number")return n.ac()
l=n*e
if(l>c.gt().length)throw A.h(A.aw(g,h))
n=f.b
if(n)A.ca(c,l)
else A.bS(c.gt(),l)
m=!0
if(d>0)if(e>0){k=a.b
k===$&&A.G()
if(!(k<=0)){m=a.c
m===$&&A.G()
m=m<=0}}if(m)return
m=a.b
m===$&&A.G()
q=d/m
m=a.c
m===$&&A.G()
p=e/m
o=f.ay
f.ay=a
try{A.jS(a,b,255,c,0,0,s,0,0,d,e,q,0,0,p,0,0,h,f,0,!0,n)
j=Math.max(A.j(r),f.aE)
f.aE=0
i=j<=65536&&!f.as
f.as=!1
if(i){if(++f.aN>=16){f.aN=0
f.hU()}}else f.aN=0}finally{f.sfM(o)}},
jS(d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=null
if(d7>=d9||d8>=e0||d2<=0)return
s=f1?d3:c9
r=d0.w
for(q=r.length-1,p=e9+1,o=e9*3,n=o+1,m=e4>=0,l=e2>=0,k=e3>=0,j=e1>=0,i=t.a,h=s!=null,g=o+2;q>=0;--q){if(!(q<r.length))return A.a(r,q)
f=r[q]
if(!f.ch){if(!f.e)e=(f.b!=null||f.f!=null)&&d1>=f.c&&d1<f.d
else e=!1
e=!e}else e=!0
if(e)continue
e=f.a.e.q(d1)
if(0>=e.length)return A.a(e,0)
if(B.b.E(B.c.C(B.b.K(d2*B.b.E(e[0])/100),0,255)*f.b_(d1)/255)===0)continue
d=f.ay
c=f.Q
e=f.y
b=e===2||e===4
a=f.ax?255:d2
a0=d!=null
a1=!1
if(a0){if(!d.e)a2=(d.b!=null||d.f!=null)&&d1>=d.c&&d1<d.d
else a2=!1
if(a2){a2=d.a.e.q(d1)
if(0>=a2.length)return A.a(a2,0)
a2=B.b.E(B.c.C(B.b.K(a*B.b.E(a2[0])/100),0,255)*d.b_(d1)/255)>0
a1=a2}}if(a0&&!a1&&!b)continue
if(!a1){if(c===0)A.c3(f,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,0,!0,!1,!1,!1,!0)
else{a3=f.aB(d1)
if(a3!=null){e=j?a3.a:a3.c
a0=k?a3.b:a3.d
a4=B.b.U(e1*e+e3*a0+e5)-1
e=l?a3.a:a3.c
a0=m?a3.b:a3.d
a5=B.b.U(e2*e+e4*a0+e6)-1
e=j?a3.c:a3.a
a0=k?a3.d:a3.b
a6=B.b.Y(e1*e+e3*a0+e5)+1
e=l?a3.c:a3.a
a0=m?a3.d:a3.b
a7=B.b.Y(e2*e+e4*a0+e6)+1
if(a4<d7)a4=d7
if(a5<d8)a5=d8
if(a6>d9)a6=d9
if(a7>e0)a7=e0
a8=a6-a4
a9=a7-a5
if(a8>0&&a9>0){if(f.f==null){e=f.b
b0=e==null?c9:e.gcJ()}else b0=c9
e=!1
if(b0!=null){a0=b0.y
if(a0!=null){if(h){a2=$.k
if(a2!=null){a2=!0
if(c!==6)if(c!==7)if(c!==9)a2=c>=12&&c<=15
a2
e=!1
if(a0.w){a0=a0.f
if(a0!=null)if(a0.a!=null){e=a0.q(0)
if(0>=e.length)return A.a(e,0)
e=e[0]!==0}else e=!0}e=!e}}}else e=!0}if(e){A.c3(f,d1,d2,d3,d4,d5,d6,a4,a5,a6,a7,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,c,!0,!1,!1,!1,!0)
continue}e=a8*a9
b1=e8.aH(g,e)
if(f1)A.ca(b1,e)
else{a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}A.bS(a0,e)}A.c3(f,d1,d2,b1,a4,a5,a8,a4,a5,a6,a7,e1,e2,e3,e4,e5,e6,e7,e8,p,f0,f1,0,!0,!0,!1,!1,!0)
if(h){e=!0
if(c!==6)if(c!==7)if(c!==9)e=c>=12&&c<=15
if(e)e=$.k!=null
else e=!0
b3=e&&A.pf(s,(a5-d5)*d6+a4-d4,d6,b1,a8,a9,c)}else b3=!1
if(!b3){e=d3.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=d3.b
e=new Uint32Array(a0,e,b2)}else{e=d3.d
e.toString}a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}A.n7(e,a4-d4,a5-d5,d6,a0,0,0,a8,a8,a9,c)}}}}continue}b4=e===3||e===4
b5=f.aB(d1)
if(b5==null)continue
e=j?b5.a:b5.c
a0=k?b5.b:b5.d
b6=B.b.U(e1*e+e3*a0+e5)-1
e=l?b5.a:b5.c
a0=m?b5.b:b5.d
b7=B.b.U(e2*e+e4*a0+e6)-1
e=j?b5.c:b5.a
a0=k?b5.d:b5.b
b8=B.b.Y(e1*e+e3*a0+e5)+1
e=l?b5.c:b5.a
a0=m?b5.d:b5.b
b9=B.b.Y(e2*e+e4*a0+e6)+1
if(b6<d7)b6=d7
if(b7<d8)b7=d8
if(b8>d9)b8=d9
if(b9>e0)b9=e0
if(b6>=b8||b7>=b9)continue
c0=d.aB(d1)
if(c0!=null){e=j?c0.a:c0.c
a0=k?c0.b:c0.d
c1=Math.max(b6,B.b.U(e1*e+e3*a0+e5)-1)
e=l?c0.a:c0.c
a0=m?c0.b:c0.d
c2=Math.max(b7,B.b.U(e2*e+e4*a0+e6)-1)
e=j?c0.c:c0.a
a0=k?c0.d:c0.b
c3=Math.min(b8,B.b.Y(e1*e+e3*a0+e5)+1)
e=l?c0.c:c0.a
a0=m?c0.d:c0.b
c4=Math.min(b9,B.b.Y(e2*e+e4*a0+e6)+1)}else{c4=d8
c3=d7
c2=c4
c1=c3}c5=c1<c3&&c2<c4
if(!b&&!c5)continue
if(b&&!c5&&c===0&&e7==null){A.c3(f,d1,d2,d3,d4,d5,d6,b6,b7,b8,b9,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,0,!0,!1,!1,!1,!0)
continue}a4=b?b6:c1
a5=b?b7:c2
a6=b?b8:c3
a7=b?b9:c4
a8=a6-a4
a9=a7-a5
c6=a8*a9
b1=e8.aH(o,c6)
if(f1)A.ca(b1,c6)
else{e=b1.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=b1.b
e=new Uint32Array(a0,e,b2)}else{e=b1.d
e.toString}A.bS(e,c6)}A.c3(f,d1,d2,b1,a4,a5,a8,a4,a5,a6,a7,e1,e2,e3,e4,e5,e6,c9,e8,p,f0,f1,0,!0,!0,!1,!1,!0)
c7=e8.aH(n,c6)
if(f1)A.ca(c7,c6)
else{e=c7.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=c7.b
e=new Uint32Array(a0,e,b2)}else{e=c7.d
e.toString}A.bS(e,c6)}if(c5)A.c3(d,d1,a,c7,a4,a5,a8,c1,c2,c3,c4,e1,e2,e3,e4,e5,e6,c9,e8,p,f0,f1,0,!0,!0,!b4,!1,!0)
if(e7!=null){e=d3.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=d3.b
e=new Uint32Array(a0,e,b2)}else{e=d3.d
e.toString}a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}a2=c7.c
if(a2!=null){c8=i.a(A.u($.k.memory).buffer)
b2=c7.b
a2=new Uint32Array(c8,a2,b2)}else{a2=c7.d
a2.toString}A.nZ(e,d4,d5,d6,a0,a2,a8,a9,a4,a5,b,b4,c,e7)
continue}if(c===0&&f1&&A.ph(d3,d4,d5,d6,b1,c7,a8,a9,a4,a5,b,b4)){++e8.y
continue}e=d3.c
if(e!=null){a0=i.a(A.u($.k.memory).buffer)
b2=d3.b
e=new Uint32Array(a0,e,b2)}else{e=d3.d
e.toString}a0=b1.c
if(a0!=null){a2=i.a(A.u($.k.memory).buffer)
b2=b1.b
a0=new Uint32Array(a2,a0,b2)}else{a0=b1.d
a0.toString}a2=c7.c
if(a2!=null){c8=i.a(A.u($.k.memory).buffer)
b2=c7.b
a2=new Uint32Array(c8,a2,b2)}else{a2=c7.d
a2.toString}A.nY(e,d4,d5,d6,a0,a2,a8,a9,a4,a5,b,b4,c)}},
nZ(b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=c0+b8,a9=c1+b9,b0=c5.a.gt(),b1=c5.b*2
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
a6=a3===255?a0:A.Q(a0,a3)
if(j)a6=A.ag(a6,e)
if(a6===0)continue
a7=c+b
if(r){if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.r(a6,b2[a7])}else{if(!(a7>=0&&a7<s))return A.a(b2,a7)
a=A.bc(a6,b2[a7],c4)}b2.$flags&2&&A.c(b2)
if(!(a7>=0&&a7<s))return A.a(b2,a7)
b2[a7]=a}}},
nY(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=c7-c0,b8=!d0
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
if(k!==0&&a1!==0){a2=a1===255?k:A.Q(k,a1)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.r(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}a3=c>>>24
if(i!==0&&a3!==0){a2=a3===255?i:A.Q(i,a3)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a4=b>>>24
if(g!==0&&a4!==0){a2=a4===255?g:A.Q(g,a4)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}a5=a>>>24
if(e!==0&&a5!==0){a2=a5===255?e:A.Q(e,a5)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
a7=c4[j]>>>24
if(a7!==0){a2=a7===255?a6:A.Q(a6,a7)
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
if(k!==0&&a9!==0){a2=a9===255?k:A.Q(k,a9)
if(!(a0>=0&&a0<r))return A.a(b9,a0)
j=A.r(a2,b9[a0])
b9.$flags&2&&A.c(b9)
b9[a0]=j}b0=255-(c>>>24)
if(i!==0&&b0!==0){a2=b0===255?i:A.Q(i,b0)
j=a0+1
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b1=255-(b>>>24)
if(g!==0&&b1!==0){a2=b1===255?g:A.Q(g,b1)
j=a0+2
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}b2=255-(a>>>24)
if(e!==0&&b2!==0){a2=b2===255?e:A.Q(e,b2)
j=a0+3
if(!(j>=0&&j<r))return A.a(b9,j)
h=A.r(a2,b9[j])
b9.$flags&2&&A.c(b9)
b9[j]=h}m+=4}while(m<c5){j=o+m
if(!(j>=0&&j<b8))return A.a(c3,j)
a6=c3[j]
if(a6!==0){if(!(j<s))return A.a(c4,j)
b3=255-(c4[j]>>>24)
if(b3!==0){a2=b3===255?a6:A.Q(a6,b3)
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
a2=b3===255?a6:A.Q(a6,b3)
a8=n+m
if(r){if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.r(a2,b9[a8])}else{if(!(a8>=0&&a8<s))return A.a(b9,a8)
f=A.bc(a2,b9[a8],d1)}b9.$flags&2&&A.c(b9)
if(!(a8>=0&&a8<s))return A.a(b9,a8)
b9[a8]=f}}},
eK(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
eI(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
eL(a,b,c,d){var s=b>=0?a.a:a.c,r=c>=0?a.b:a.d
return b*s+c*r+d},
eJ(a,b,c,d){var s=b>=0?a.c:a.a,r=c>=0?a.d:a.b
return b*s+c*r+d},
eG(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k
if(a.gaF()){i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g
i[5]=h
return}if(a.gcv()){a.d0(b)
s=a.z
r=a.Q
i.$flags&2&&A.c(i)
i[0]=c
i[1]=d
i[2]=e
i[3]=f
i[4]=g+c*s+e*r
i[5]=h+d*s+f*r
return}q=a.ec(b)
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
c3(k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null
if(!k5.ek(k6))return
s=m6?k8:k4
r=n1?255:k5.hz(k6,k7)
q=m8?k5.b_(k6):255
if(r===0||q===0)return
if(!n1)p=n0&&r===255&&q===255
else p=!0
o=p?k4:k5.as
if(o!=null){n=k5.aB(k6)
if(n==null)return
m=B.b.U(A.eK(n,l6,l8,m0))-1
l=B.b.U(A.eL(n,l7,l9,m1))-1
k=B.b.Y(A.eI(n,l6,l8,m0))+1
j=B.b.Y(A.eJ(n,l7,l9,m1))+1
i=Math.max(m,l2)
h=Math.max(l,l3)
g=Math.min(k,l4)
f=Math.min(j,l5)
if(i>=g||h>=f)return
p=o.a
e=o.b
d=l6*p+l8*e
c=l7*p+l9*e
b=isFinite(d)?B.b.C(d,-65537,65537):0
a=isFinite(c)?B.b.C(c,-65537,65537):0
a0=B.b.E(b*256)
a1=B.b.E(a*256)
p=-a0
a2=B.c.aR(B.c.I(p,8),32)
e=-a1
a3=B.c.aR(B.c.I(e,8),32)
a4=p&255
a5=e&255
a6=Math.min(i,i+a2)
a7=Math.min(h,h+a3)
p=a4===0?0:1
a8=Math.max(g,g+a2+p)
p=a5===0?0:1
a9=Math.max(f,f+a3+p)
b0=Math.min(i,Math.max(m,a6))
b1=Math.min(h,Math.max(l,a7))
b2=Math.max(g,Math.min(k,a8))
b3=Math.max(f,Math.min(j,a9))
if(b2-b0>65535){b0=Math.max(b0,g-65535)
b2=Math.min(b2,b0+65535)}if(b3-b1>65535){b1=Math.max(b1,f-65535)
b3=Math.min(b3,b1+65535)}if(b0>=0&&b2>65535)b2=65535
if(b1>=0&&b3>65535)b3=65535
if((b2-b0)*(b3-b1)>16777216){b3=f
b2=g
b1=h
b0=i}b4=b0<0?-b0:0
b5=b1<0?-b1:0
b6=b0+b4
b7=b1+b5
b8=b2+b4
b9=b3+b5
c0=m9&&m2==null&&b4===0&&b5===0&&b0===i&&b1===h&&b2===g&&b3===f
c1=b8-b6
c2=b9-b7
c3=c0?k8:m3.aH(m4*3+2,c1*c2)
c4=c0?k9:b6
c5=c0?l0:b7
c6=c0?k9:b0
c7=c0?l0:b1
c8=c0?l1:c1
if(!c0){p=c1*c2
if(m3.b)A.ca(c3,p)
else A.bS(c3.gt(),p)}p=c0?m4:m4+1
e=c0?m6:m3.b
A.c3(k5,k6,255,c3,c4,c5,c8,b6,b7,b8,b9,l6,l7,l8,l9,m0+b4,m1+b5,k4,m3,p,m5,e,0,!1,!1,!1,!0,!0)
c9=A.aj(r*q)
if(!n0)d0=a0===0&&a1===0
else d0=!0
p=!1
if(!d0)if(m2==null)if(m7===0)if(s!=null)if(c8===c1)if(c6===b0)if(c7===b1)p=(!c0||c9===255)&&A.pj(s,(h-l0)*l1+i-k9,l1,c3,c1,c2,i-b0,h-b1,g-i,f-h,a2,a3,a4,a5,(255-o.aW(16)<<16|255-o.aW(8)<<8|255-o.aW(0))>>>0,c9)
if(p)return
A.nX(o,c9,m7,c3.gt(),c6,c7,c8,new A.aM([b0,b1,b2,b3]),k8.gt(),k9,l0,l1,new A.aM([i,h,g,f]),a2,a3,a4,a5,c0,d0,m2)
return}d1=n2?k5.at:k4
d2=d1==null?k4:d1.h3(k6)
d3=n0&&d2!=null&&d2>>>24===255?k4:d2
if(q!==255||d3!=null){p=d3==null
c9=p?q:A.aj((d3>>>24)*q)
if(c9===0)return
n=k5.aB(k6)
if(n==null)return
i=Math.max(l2,B.b.U(A.eK(n,l6,l8,m0))-1)
h=Math.max(l3,B.b.U(A.eL(n,l7,l9,m1))-1)
g=Math.min(l4,B.b.Y(A.eI(n,l6,l8,m0))+1)
f=Math.min(l5,B.b.Y(A.eJ(n,l7,l9,m1))+1)
c1=g-i
c2=f-h
if(c1<=0||c2<=0)return
e=c1*c2
c3=m3.aH(m4*3+2,e)
if(m6)A.ca(c3,e)
else A.bS(c3.gt(),e)
A.c3(k5,k6,k7,c3,i,h,c1,i,h,g,f,l6,l7,l8,l9,m0,m1,m2,m3,m4+1,m5,m6,0,!1,!1,n0,!1,!1)
d4=c3.gt()
d5=k8.gt()
d6=(h-l0)*l1+i-k9
for(e=d5.length,d7=m7===0,d8=d4.length,d9=d5.$flags|0,e0=0;e0<c2;++e0,d6+=l1)for(e1=e0*c1,e2=0;e2<c1;++e2){e3=e1+e2
if(!(e3>=0&&e3<d8))return A.a(d4,e3)
e4=d4[e3]
if(e4===0)continue
if(p)e5=A.Q(e4,c9)
else{e6=(e4>>>24)*c9+128
e5=A.Q((d3&16777215|4278190080)>>>0,B.c.I(e6+B.c.I(e6,8),8))}e7=d6+e2
if(d7){if(!(e7>=0&&e7<e))return A.a(d5,e7)
e3=A.r(e5,d5[e7])}else{if(!(e7>=0&&e7<e))return A.a(d5,e7)
e3=A.bc(e5,d5[e7],m7)}d9&2&&A.c(d5)
if(!(e7>=0&&e7<e))return A.a(d5,e7)
d5[e7]=e3}return}if(k5.ge7()){for(e4=k5,e8=0;e4!=null;e4=e4.db)++e8
if(e8===1){e9=m3.cb(m4)
A.eG(k5.a,k6,l6,l7,l8,l9,m0,m1,e9)
f0=e9[0]
f1=e9[1]
f2=e9[2]
f3=e9[3]
f4=e9[4]
f5=e9[5]}else{f6=m3.p1
while(f6.length<e8)B.a.l(f6,k4)
f7=e8-1
for(e4=k5;e4!=null;e4=e4.db,f7=f8){f8=f7-1
B.a.p(f6,f7,e4)}e9=m3.cb(m4)
for(f5=m1,f4=m0,f3=l9,f2=l8,f1=l7,f0=l6,e7=0;e7<e8;++e7){if(!(e7<f6.length))return A.a(f6,e7)
A.eG(f6[e7].a,k6,f0,f1,f2,f3,f4,f5,e9)
B.a.p(f6,e7,k4)
f0=e9[0]
f1=e9[1]
f2=e9[2]
f3=e9[3]
f4=e9[4]
f5=e9[5]}}}else{f5=m1
f4=m0
f3=l9
f2=l8
f1=l7
f0=l6}f9=m5&&k5.ge9()
g0=k5.z
p=g0!=null
if(p&&k5.ge5()){g1=f9&&k5.ghs()?new A.ct([f0,f1,f2,f3,f4,f5,l2,l3,l4,l5]):k4
e=g1==null
g2=e?k4:m3.dn(k5,g1)
if(g2==null){g3=m3.cP(m4)
g3.j(0)
A.oA(g0,k6,f0,f1,f2,f3,f4,f5,l2,l3,l4,l5,g3,m3,m4)
if(!e)m3.c7(k5,g1,g3)}else if(m2==null&&g2.b!==0){g3=m3.cP(m4)
g3.dY(g2)}else g3=g2
if(g3.b===0)return
if(m2!=null){g4=m3.eE(m4)
A.fu(g3,m2,g4)
if(g4.b===0)return
g5=g4}else g5=g3
g6=Math.max(l2,g5.c)
g7=Math.max(l3,g5.d)
g8=Math.min(l4,g5.e)
g9=Math.min(l5,g5.f)
if(g6>=g8||g7>=g9)return}else{g9=l5
g8=l4
g7=l3
g6=l2
g5=m2}h0=k5.b
h1=k5.f
e=h0==null
h2=!1
if(e)if(h1!=null){d7=!(Math.abs(f1)<1e-9&&Math.abs(f2)<1e-9)
h2=d7}h3=!h2&&g5!=null&&p&&k5.ge5()&&k5.fh(k6)
if(h3){c1=g8-g6
p=c1*(g9-g7)
h4=m3.aH(m4*3+2,p)
if(m6)A.ca(h4,p)
else A.bS(h4.gt(),p)
h5=k4
h6=c1
c5=g7
c4=g6
h7=0}else{h5=g5
h7=m7
h6=l1
c5=l0
c4=k9
h4=k8}if(!e)A.lt(h0,k6,r,h4,c4,c5,h6,g6,g7,g8,g9,f0,f1,f2,f3,f4,f5,h5,m3,m4+1,f9,m6,h7)
if(h1!=null){h8=k5.dT(k6)
p=h1.b
p===$&&A.G()
e=h1.c
e===$&&A.G()
if(Math.abs(f1)<1e-9&&Math.abs(f2)<1e-9){d7=f0>=0
i=B.b.U(f4+(d7?0:f0*p))
g=B.b.Y(f4+(d7?f0*p:0))
p=f3>=0
h=B.b.U(f5+(p?0:f3*e))
f=B.b.Y(f5+(p?f3*e:0))
h9=Math.max(g6,i)
i0=Math.max(g7,h)
i1=Math.min(g8,g)
i2=Math.min(g9,f)
if(h9<i1&&i0<i2)A.jS(h1,h8,r,h4,c4,c5,h6,h9,i0,i1,i2,f0,f1,f2,f3,f4,f5,h5,m3,m4+1,f9,m6)}else{i3=h1.gdR()
i4=Math.max(g6,B.b.U(A.eK(i3,f0,f2,f4))-1)
i5=Math.max(g7,B.b.U(A.eL(i3,f1,f3,f5))-1)
i6=Math.min(g8,B.b.Y(A.eI(i3,f0,f2,f4))+1)
i7=Math.min(g9,B.b.Y(A.eJ(i3,f1,f3,f5))+1)
if(i4<i6&&i5<i7){i8=i6-i4
i9=h3?m4+1:m4
d7=i8*(i7-i5)
j0=m3.aH(i9*3+2,d7)
if(m6)A.ca(j0,d7)
else A.bS(j0.gt(),d7)
A.jS(h1,h8,r,j0,i4,i5,i8,i4,i5,i6,i7,f0,f1,f2,f3,f4,f5,k4,m3,i9+1,f9,m6)
d7=m3.db
d7.j(0)
d7.a5(!0)
d7.n(f4,f5)
d8=f0*p
p=f1*p
d7.n(d8+f4,p+f5)
d9=f2*e
e=f3*e
d7.n(d8+d9+f4,p+e+f5)
d7.n(d9+f4,e+f5)
d7.a2()
m3.aU(d7,!1,m3.gbV(),i4,i5,i6,i7)
j1=m3.gbV()
if(h5!=null){A.fu(m3.gbV(),h5,m3.gbx())
j1=m3.gbx()}j2=j1.b*2
j3=j1.a.gt()
j4=j0.gt()
d5=h4.gt()
for(p=j4.length,e=d5.length,d7=h7===0,d8=j3.length,d9=d5.$flags|0,f7=0;f7<j2;f7+=2){if(!(f7<d8))return A.a(j3,f7)
j5=j3[f7]
e1=f7+1
if(!(e1<d8))return A.a(j3,e1)
j6=j3[e1]
e0=j5>>>16
e2=j5&65535
j7=j6>>>8
j8=(j6&255)+1
j9=(e0-i5)*i8+(e2-i4)
k0=(e0-c5)*h6+(e2-c4)
for(e1=j8===256,k1=0;k1<j7;++k1){e3=j9+k1
if(!(e3>=0&&e3<p))return A.a(j4,e3)
e4=j4[e3]
if(e4!==0){k2=e1?e4:A.ag(e4,j8)
e7=k0+k1
if(d7){if(!(e7>=0&&e7<e))return A.a(d5,e7)
e3=A.r(k2,d5[e7])}else{if(!(e7>=0&&e7<e))return A.a(d5,e7)
e3=A.bc(k2,d5[e7],h7)}d9&2&&A.c(d5)
if(!(e7>=0&&e7<e))return A.a(d5,e7)
d5[e7]=e3}}}}}}if(h3){j3=g5.a.gt()
j2=g5.b*2
k3=h4.gt()
d5=k8.gt()
for(p=d5.length,e=m7===0,d7=k3.length,d8=j3.length,d9=d5.$flags|0,f7=0;f7<j2;f7+=2){if(!(f7<d8))return A.a(j3,f7)
j5=j3[f7]
e1=f7+1
if(!(e1<d8))return A.a(j3,e1)
j6=j3[e1]
e0=j5>>>16
e2=j5&65535
j7=j6>>>8
j8=(j6&255)+1
j9=(e0-c5)*h6+(e2-c4)
k0=(e0-l0)*l1+(e2-k9)
for(e1=j8===256,k1=0;k1<j7;++k1){e3=j9+k1
if(!(e3>=0&&e3<d7))return A.a(k3,e3)
e4=k3[e3]
if(e4===0)continue
k2=e1?e4:A.ag(e4,j8)
e7=k0+k1
if(e){if(!(e7>=0&&e7<p))return A.a(d5,e7)
e3=A.r(k2,d5[e7])}else{if(!(e7>=0&&e7<p))return A.a(d5,e7)
e3=A.bc(k2,d5[e7],m7)}d9&2&&A.c(d5)
if(!(e7>=0&&e7<p))return A.a(d5,e7)
d5[e7]=e3}}}},
nX(b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6={}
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
l=new A.ic(b6,d5,d0,c0,d2,d3,A.pp(),255-b7.aW(16),255-b7.aW(8),255-b7.aW(0))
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
if(h)b2=A.Q(b2,b8)
if(b)b2=A.ag(b2,a3)
if(b2===0)continue
b3=a9+b0
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.r(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
b1=A.bc(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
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
c5[b3]=b2}else{if(h)b2=A.Q(b2,b8)
if(i){if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.r(b2,c5[b3])}else{if(!(b3>=0&&b3<s))return A.a(c5,b3)
f=A.bc(b2,c5[b3],b9)}c5.$flags&2&&A.c(c5)
if(!(b3>=0&&b3<s))return A.a(c5,b3)
c5[b3]=f}}}if(d4&&h)for(c=o;c<m;++c){b4=(c-c7)*c8-c6
for(b0=p;b0<n;++b0){i=b4+b0
if(!(i>=0&&i<s))return A.a(c5,i)
h=A.Q(c5[i],b8)
c5.$flags&2&&A.c(c5)
c5[i]=h}}},
oA(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b1.eG(b2),e=Math.max(Math.sqrt(a0*a0+a1*a1),Math.sqrt(a2*a2+a3*a3)),d=e<=0.000001?0.25:B.b.C(0.25/e,0.005,1.5),c=new A.il(b1.eF(b2),f,b,d*d,a0,a1,a2,a3,a4,a5,b1,a6,a7,a8,a9,d)
if(a.length===1&&B.a.gah(a).gbD())c.$2(B.a.gah(a),b0)
else{s=b1.au(0)
r=b1.au(1)
q=b1.au(2)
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
i=B.c.C(B.b.E(j[0]*2.56),0,256)
if(i!==256)s.ep(i)
j=l.d
if(!j)h=!n&&k===3
else h=!0
if(h){if(q.b===0)for(g=a7;g<a9;++g)q.aV(g,a6,o,256)
if(j){s.aS(r)
A.d5(q,r,s,3)}}j=!n
if(j&&k!==3)b0.aS(s)
else if(j)A.d5(q,s,b0,k)
else{b0.aS(r)
A.d5(r,s,b0,k)}n=!0}}},
o5(a,b,c,d,e){var s,r,q,p
for(s=a.r,r=a.e,q=r.$flags|0,p=0;p<s;++p){q&2&&A.c(r)
if(!(p<r.length))return A.a(r,p)
r[p]=1}A.ld(a,Math.abs(b),2,2,4,c,d,e)},
lt(a,b,c,d,e,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.c
if(f.gcs())s=c
else{r=f.e.q(b)
if(0>=r.length)return A.a(r,0)
s=B.c.C(B.b.E(c*B.b.E(r[0])/100),0,255)}if(s===0)return
if(!f.gaF()){q=b3.cb(b4)
A.eG(f,b,a6,a7,a8,a9,b0,b1,q)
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
p=a6}j=b5&&f.gaY()
i=a.gbh()
for(h=i.length-1,r=b4+1;h>=0;--h){if(!(h<i.length))return A.a(i,h)
g=i[h]
if(g instanceof A.a8)A.lt(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,r,j,b6,b7)
else if(g instanceof A.bk)A.oD(g,b,s,d,e,a0,a1,a2,a3,a4,a5,p,o,n,m,l,k,b2,b3,j,b6,b7)}},
oD(b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=b8.c.q(b9)
if(0>=b7.length)return A.a(b7,0)
s=B.c.C(B.b.E(c0*B.b.E(b7[0])/100),0,255)
if(s===0)return
r=!1
if(d7){q=b8.id
if(q===$){if(b8.gcc())if(!b8.e||b8.d.a!=null){b7=b8.z
b7=b7==null?b6:b7.gJ()
b7=b7!==!1
r=b7}b8.id!==$&&A.S()
b8.id=r
q=r}b7=q}else b7=r
p=b7?new A.ct([c9,d0,d1,d2,d3,d4,c5,c6,c7,c8]):b6
b7=p==null
o=b7?b6:d6.dn(b8,p)
if(o==null){n=!b8.e
if(n){q=b8.fx
if(q===$){r=B.a.aw(b8.a,A.k5())
b8.fx!==$&&A.S()
b8.fx=r
q=r}m=q}else m=!1
if(m){l=b8.b9(b9)
if(l==null)return
n=[Math.max(c5,B.b.U(A.eK(l,c9,d1,d3))-2),Math.max(c6,B.b.U(A.eL(l,d0,d2,d4))-2),Math.min(c7,B.b.Y(A.eI(l,c9,d1,d3))+2),Math.min(c8,B.b.Y(A.eJ(l,d0,d2,d4))+2)]
if(n[0]>=n[2]||n[1]>=n[3])return
o=d6.gb6()
m=b8.a
A.jR(m,0,m.length,b9,new A.bE([c9,d0,d1,d2,d3,d4]),new A.aM(n),b8.f,o,d6,0)}else{l=A.oz(b8,b9,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d6)
if(l==null)return
m=l.a
k=m[0]
j=m[1]
i=m[2]
h=m[3]
g=n&&b8.f
f=d5==null&&b8.y==null&&d9===0
if(f&&d8){e=A.jY(b8,b9,s)
if(d6.fG(d6.dy,g,d6.gb6(),k,j,i,h,c1,c2,c3,c4,e)){o=d6.gb6()
if(!b7&&o.b>0)d6.c7(b8,p,o)
return}}else if(f&&!d8&&b7){e=A.jY(b8,b9,s)
n=c1.gt()
m=d6.ch
if(m==null)m=d6.ch=A.kq(256)
if(m.hJ(d6.dy,g,k,j,i,h,n,c2,c3,c4,e))return}d6.aU(d6.dy,g,d6.gb6(),k,j,i,h)
o=d6.gb6()}if(!b7&&o.b>0)d6.c7(b8,p,o)}if(d5!=null){A.fu(o,d5,d6.gbx())
o=d6.gbx()}if(o.b===0)return
d=d8?c1:b6
c=b8.y
if(c==null){e=A.jY(b8,b9,s)
if(d9===0)A.kL(c1.gt(),c2,c3,c4,o,e,d)
else A.n6(c1.gt(),c2,c3,c4,o,e,d9,d)}else{b=c9*d2-d0*d1
if(Math.abs(b)<=1e-12)return
a=1/b
a0=d2*a
a1=-d0*a
a2=-d1*a
a3=c9*a
a4=(d1*d4-d2*d3)*a
a5=(d0*d3-c9*d4)*a
a6=A.o3(c,b9,d6)
a7=c.d.q(b9)
a8=c.e.q(b9)
if(c.ghr()){b7=a8.length
if(0>=b7)return A.a(a8,0)
n=a8[0]
m=a7.length
if(0>=m)return A.a(a7,0)
a9=n-a7[0]
if(1>=b7)return A.a(a8,1)
b7=a8[1]
if(1>=m)return A.a(a7,1)
b0=b7-a7[1]
b1=c.ho(b9,a9,b0)
if(b1!=null){A.o6(c1.gt(),c2,c3,c4,o,a6.gt(),s,d9,new A.bE([a0,a1,a2,a3,a4,a5]),a7[0],a7[1],Math.max(0.001,Math.sqrt(a9*a9+b0*b0)),b1)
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
b5=A.pi(d,c2,c3,c4,b7,n,a6,s,d9,m,a0,a1,a2,a3,a4,a5,b3,b2,b5,a8[1])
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
A.n9(m,c2,c3,c4,o,b2,s,a0,a1,a2,a3,a4,a5,b3,b7,b4,a8[1])}else{m=c1.gt()
b2=a6.gt()
if(0>=b7)return A.a(a7,0)
b3=a7[0]
if(1>=b7)return A.a(a7,1)
b7=a7[1]
if(0>=n)return A.a(a8,0)
b4=a8[0]
if(1>=n)return A.a(a8,1)
A.n8(m,c2,c3,c4,o,b2,s,a0,a1,a2,a3,a4,a5,b3,b7,b4,a8[1])}}},
o6(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=c4.a,a7=a6[0],a8=a6[1],a9=a6[2],b0=a6[3],b1=a6[4],b2=a6[5],b3=c8.a,b4=c8.b,b5=1-b3*b3-b4*b4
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
else a4=a3>=1?1023:B.b.K(a3*1023+0.5)
if(!(a4>=0&&a4<n))return A.a(c1,a4)
a5=c1[a4]
if(o)a5=A.Q(a5,c2)
if(j)a5=A.ag(a5,f)
if(p){if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.r(a5,b6[a0])}else{if(!(a0>=0&&a0<a6))return A.a(b6,a0)
e=A.bc(a5,b6[a0],c3)}b6.$flags&2&&A.c(b6)
if(!(a0>=0&&a0<a6))return A.a(b6,a0)
b6[a0]=e}}},
dF(a){var s,r,q
t.u.a(a)
A:{if(a instanceof A.aR){s=a.c
if(s===$){r=a.b!==1||B.a.aw(a.a,A.k5())
a.c!==$&&A.S()
a.c=r
s=r}q=s
break A}if(a instanceof A.a8){s=a.r
if(s===$){r=B.a.aw(a.a,A.k5())
a.r!==$&&A.S()
a.r=r
s=r}q=s
break A}if(a instanceof A.W){q=A.dF(a.a)
break A}q=!1
break A}return q},
jR(a,b,c,d,e,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(c-b===1){if(!(b<a.length))return A.a(a,b)
s=A.dF(a[b])}else s=!1
if(s){if(!(b<a.length))return A.a(a,b)
A.eH(a[b],d,e,a0,a1,a2,a3,a4)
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
if(!A.dF(j))A.bm(j,d,r,q,p,o,n,m,0.0625,l,a3,0,0)}if(l.r===0)a2.j(0)
else{s=a0.a
a3.aU(l,a1,a2,s[0],s[1],s[2],s[3])}i=a4*2
for(s=a4+1,h=i+1,k=b,g=null,f=null;k<c;++k){if(!(k<a.length))return A.a(a,k)
j=a[k]
if(!A.dF(j))continue
if(a2.b===0)A.eH(j,d,e,a0,a1,a2,a3,s)
else{if(g==null)g=a3.au(i)
A.eH(j,d,e,a0,a1,g,a3,s)
if(f==null)f=a3.au(h)
f.aS(a2)
A.d5(f,g,a2,a1?5:2)}}},
eH(a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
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
if(!s.gaF()){k=a8.d4(a9)
A.eG(s,a3,q,p,o,n,m,l,k)
s=a1.a=new A.bE([k[0],k[1],k[2],k[3],k[4],k[5]])}else s=a4
j=r.a
A.jR(j,0,j.length,a3,s,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.W
i=s?a2:null
if(s){A.eH(i.a,a3,a4,a5,a6,a7,a8,a9+1)
break A}s=a2 instanceof A.aR
h=s?a2:null
if(s){g=h.a
s=h.b
if(s===1){A.jR(g,0,g.length,a3,a4,a5,a6,a7,a8,a9+1)
return}j=g.length
if(j===0){a7.j(0)
return}f=new A.ik(a1,a3,a5,a8,a9)
if(0>=j)return A.a(g,0)
f.$2(g[0],a7)
if(g.length===1){if(s===3||s===4)a7.j(0)
return}e=a9*2
d=a8.au(e)
c=a8.au(e+1)
for(j=s!==3,b=s===4,a=1;a<g.length;++a){if(a7.b===0)a0=!j||b
else a0=!1
if(a0)return
f.$2(g[a],c)
d.aS(a7)
A.d5(d,c,a7,s)}break A}throw A.h(A.aE("Expected a boolean path"))}},
oz(a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=a9.e
if(a8){s=a9.d.q(b0)
if(0>=s.length)return A.a(s,0)
r=s[0]
if(r<=0)return a7}else r=0
q=a9.b9(b0)
if(q==null)return a7
s=B.b.U(A.eK(q,b5,b7,b9))
p=B.b.U(A.eL(q,b6,b8,c0))
o=B.b.Y(A.eI(q,b5,b7,b9))
n=B.b.Y(A.eJ(q,b6,b8,c0))
m=Math.max(b1,s-2)
l=Math.max(b2,p-2)
k=Math.min(b3,o+2)
j=Math.min(b4,n+2)
if(m>=k||l>=j)return a7
i=a9.go
if(i===$){h=a9.fP()
a9.go!==$&&A.S()
a9.go=h
i=h}if(i!=null){g=c1.dv(i,b0)
if(g.r===0)return a7
a8=c1.dy
a8.j(0)
a8.ae(g,b5,b6,b7,b8,b9,c0)
return new A.aM([m,l,k,j])}if(!a8&&a9.z==null&&a9.a.length===1){f=B.a.gah(a9.a)
while(f instanceof A.W)f=f.a
if(f instanceof A.at&&!f.gJ()){e=c1.dy
e.j(0)
A.lh(f,b0,0.0625,e,new A.bE([b5,b6,b7,b8,b9,c0]));++c1.w
return e.r===0?a7:new A.aM([m,l,k,j])}}d=Math.max(Math.sqrt(b5*b5+b6*b6),Math.sqrt(b7*b7+b8*b8))
c=d<=0.000001?0.25:B.b.C(0.25/d,0.005,1.5)
b=c*c
a=c1.db
a.j(0)
a0=a9.a
for(a1=a0.length-1;a1>=0;--a1){if(!(a1<a0.length))return A.a(a0,a1)
A.bm(a0[a1],b0,1,0,0,1,0,0,b,a,c1,0,0)}if(a.r===0)return a7
a2=a9.z
if(a2!=null){a3=c1.dx
a3.j(0)
A.nM(a,a2,b0,a3,c1.RG)
if(a3.r===0)return a7
a4=a3}else a4=a
if(a8){a5=c1.fr
a5.j(0)
A.ld(a4,r*0.5,a9.r,a9.w,a9.x,c,a5,c1.gdw())
if(a5.r===0)return a7
a4=a5}a6=c1.dy
a6.j(0)
a6.ae(a4,b5,b6,b7,b8,b9,c0)
return new A.aM([m,l,k,j])},
jY(a,b,c){var s,r,q=a.b.q(b),p=q.length
if(0>=p)return A.a(q,0)
s=B.c.C(B.b.E(q[0]*255),0,255)
if(1>=p)return A.a(q,1)
r=B.c.C(B.b.E(q[1]*255),0,255)
if(2>=p)return A.a(q,2)
return A.kM(c,s,r,B.c.C(B.b.E(q[2]*255),0,255))},
o3(a,b,c){var s,r,q,p
if(a.c.a!=null){s=c.cq
r=s.h(0,a)
if(r!=null)return r.b
if(s.a>=256)s.B(0,new A.X(s,s.$ti.i("X<1>")).gab(0)).b.a0()
q=A.fi(1024)
p=c.ay
p.toString
s.p(0,a,new A.ad(p,q,t.dL))
A.lg(a,b,q.gt())
return q}q=c.aX
if(q==null)q=c.aX=A.fi(1024)
A.lg(a,b,q.gt())
return q},
lg(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=a8.c.q(a9),a5=a8.a,a6=a8.x,a7=a8.y
for(s=a4.length,r=a7.length,q=0;q<a5;++q){p=4*q
o=3*q
n=p+1
if(!(n<s))return A.a(a4,n)
n=A.fE(a4[n])
a6.$flags&2&&A.c(a6)
m=a6.length
if(!(o<m))return A.a(a6,o)
a6[o]=n
n=o+1
l=p+2
if(!(l<s))return A.a(a4,l)
l=A.fE(a4[l])
a6.$flags&2&&A.c(a6)
if(!(n<m))return A.a(a6,n)
a6[n]=l
l=o+2
n=p+3
if(!(n<s))return A.a(a4,n)
n=A.fE(a4[n])
a6.$flags&2&&A.c(a6)
if(!(l<m))return A.a(a6,l)
a6[l]=n
if(!(p<s))return A.a(a4,p)
k=B.b.C(a4[p],0,1)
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
c=d<=1e-12?0:B.b.C((h-e)/d,0,1)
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
a2=A.kM(B.c.C(B.b.E(a8.eQ(a4,h)*255),0,255),B.c.C(B.b.E((m+(l-m)*c)*255),0,255),B.c.C(B.b.E((a0+(a1-a0)*c)*255),0,255),B.c.C(B.b.E((a2+(a3-a2)*c)*255),0,255))
b0.$flags&2&&A.c(b0)
if(!(i<b0.length))return A.a(b0,i)
b0[i]=a2}},
jC(a){return new A.bA(a,A.f([],t.ch))},
bB(a){var s,r=!1
if(typeof a=="number")if(isFinite(a))r=a===(a<0?Math.ceil(a):Math.floor(a))
if(r){s=B.b.K(a)
return s===a?s:null}return null},
kS(a,b,c,d,e,f,g){var s=a*4,r=Math.max(0,B.c.S(b.gbf()-s,2)),q=new Float32Array(a*3),p=new Float64Array(a),o=Math.max(0,B.c.S(b.gbf()-s,2))
new Float64Array(o)
o=Math.max(2,a+Math.max(0,B.c.S(b.gbf()-s,2)))
new Float64Array(o)
s=Math.max(2,a+Math.max(0,B.c.S(b.gbf()-s,2)))
new Uint32Array(s)
return new A.bh(a,r,b,c,d,f,g,e,q,p)},
nx(a,b,c,d,e){return new A.bF(a,b,c,d,e,A.Y(t.S,t.W))},
kQ(a,b){var s=a.length
return new A.cr(a,b,new Float64Array(s))},
cC(a,b){var s,r,q,p,o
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
jH(a,b,c,d,e,f,g,h,i){return new A.c0(a,b,c,d,e,f,g,h,i)},
jI(a,b,c){var s,r=a.a,q=!1
if(r!=null){s=r.length
if(0>=s)return A.a(r,0)
if(r[0]===b){if(1>=s)return A.a(r,1)
r=r[1]===c}else r=q}else r=q
return r},
eC(a,b){var s
if(a!=null){s=a.a
if(s!=null){if(0>=s.length)return A.a(s,0)
s=s[0]===b}else s=!1}else s=!0
return s},
nl(a,b,c,d,e){return new A.ac(a,b,c,d,e)},
kT(a,b,c){return new A.hH(a,b,c)},
kU(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){return new A.a9(a,b,c,d,e,g,l,m,n,k,j,f,i,h,o)},
jE(a,b,c){return new A.a8(a,b,c)},
nm(a,b){return new A.aR(a,b)},
ij(a,b,c){if(c>0)return new A.N(a,-b)
if(c<0)return new A.N(-a,b)
return B.aD},
jG(a,b,c,d,e,f,g,h,i,j,k){return new A.bk(a,b,c,d,e,f,g,h,i,k,j)},
ih:function ih(a,b){this.a=a
this.b=b},
hW:function hW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
fm:function fm(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9){var _=this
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
_.ry=c1
_.to=c2
_.x1=c3
_.x2=c4
_.xr=c5
_.y1=c6
_.y2=c7
_.aE=c8
_.aN=c9},
ip:function ip(a,b){this.a=a
this.b=b},
iv:function iv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iq:function iq(a,b){this.a=a
this.b=b},
ir:function ir(a,b,c){this.a=a
this.b=b
this.c=c},
is:function is(a,b,c){this.a=a
this.b=b
this.c=c},
it:function it(a,b,c){this.a=a
this.b=b
this.c=c},
io:function io(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iu:function iu(a,b,c){this.a=a
this.b=b
this.c=c},
iw:function iw(a,b){this.a=a
this.b=b},
ix:function ix(a){this.a=a},
iy:function iy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ii:function ii(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ck:function ck(a){this.a=a},
fp:function fp(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1){var _=this
_.b=a
_.y=_.x=_.w=_.r=_.f=0
_.z=null
_.as=_.Q=!1
_.at=b
_.ax=0
_.cy=_.cx=_.CW=_.ch=_.ay=null
_.db=c
_.dx=d
_.dy=e
_.fr=f
_.fx=g
_.fy=h
_.go=i
_.id=j
_.k1=k
_.k2=l
_.k3=null
_.k4=m
_.ok=n
_.p1=o
_.p2=p
_.p3=q
_.p4=r
_.R8=s
_.RG=a0
_.rx=a1
_.ry=null
_.to=a2
_.x1=a3
_.x2=a4
_.xr=a5
_.y1=a6
_.y2=a7
_.aN=_.aE=0
_.bE=a8
_.bF=a9
_.cq=b0
_.aX=null
_.e1=b1},
fq:function fq(a,b){this.a=a
this.b=b},
fr:function fr(a){this.a=a},
fs:function fs(a){this.a=a},
ft:function ft(a){this.a=a},
ad:function ad(a,b,c){this.a=a
this.b=b
this.$ti=c},
bU:function bU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ic:function ic(a,b,c,d,e,f,g,h,i,j){var _=this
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
il:function il(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
ik:function ik(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
d:function d(a,b){this.a=a
this.b=b},
bA:function bA(a,b){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$
_.w=b
_.x=1
_.y=!1
_.z=$
_.as=null},
h2:function h2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fT:function fT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fU:function fU(a,b,c){this.a=a
this.b=b
this.c=c},
fS:function fS(a){this.a=a},
fZ:function fZ(a,b,c){this.a=a
this.b=b
this.c=c},
h_:function h_(a,b,c){this.a=a
this.b=b
this.c=c},
h0:function h0(a,b,c){this.a=a
this.b=b
this.c=c},
fY:function fY(a,b,c){this.a=a
this.b=b
this.c=c},
fW:function fW(){},
fX:function fX(){},
fV:function fV(a,b){this.a=a
this.b=b},
h1:function h1(){},
h8:function h8(a,b){this.a=a
this.b=b},
hT:function hT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
et:function et(a){this.b=a},
hn:function hn(a){this.a=a},
ho:function ho(a,b){this.a=a
this.b=b},
hh:function hh(a,b){this.a=a
this.b=b},
hi:function hi(a,b){this.a=a
this.b=b},
hj:function hj(a,b){this.a=a
this.b=b},
hk:function hk(a,b){this.a=a
this.b=b},
hl:function hl(a,b){this.a=a
this.b=b},
hm:function hm(a,b){this.a=a
this.b=b},
hb:function hb(a,b){this.a=a
this.b=b},
hd:function hd(a,b){this.a=a
this.b=b},
hc:function hc(a,b){this.a=a
this.b=b},
hp:function hp(a,b){this.a=a
this.b=b},
ha:function ha(a,b){this.a=a
this.b=b},
hf:function hf(a,b){this.a=a
this.b=b},
he:function he(a,b){this.a=a
this.b=b},
hg:function hg(a,b){this.a=a
this.b=b},
bh:function bh(a,b,c,d,e,f,g,h,i,j){var _=this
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
bl:function bl(a,b){this.a=a
this.b=b},
bF:function bF(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$
_.as=f},
i_:function i_(){},
cr:function cr(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=$},
h3:function h3(){},
c0:function c0(a,b,c,d,e,f,g,h,i){var _=this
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
hH:function hH(a,b,c){this.a=a
this.b=b
this.c=c},
es:function es(a,b){this.a=a
this.b=b},
h9:function h9(){},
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
_.id=_.go=_.fx=_.fr=_.dy=_.dx=$
_.k2=null
_.k3=0/0},
hM:function hM(){},
hK:function hK(){},
hL:function hL(){},
hN:function hN(){},
a8:function a8(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=$
_.Q=_.z=null
_.at=_.as=0/0
_.ay=_.ax=$},
hD:function hD(){},
hF:function hF(){},
hG:function hG(){},
hE:function hE(){},
aR:function aR(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$
_.w=null
_.x=0/0},
hQ:function hQ(){},
hP:function hP(){},
ev:function ev(){},
at:function at(a,b,c,d){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.c=null
_.d=0/0},
aT:function aT(a,b,c,d,e){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.c=null
_.d=0/0},
b1:function b1(a,b,c,d,e,f,g,h,i){var _=this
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
bk:function bk(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
hX:function hX(){},
cj(a,b){var s=new Float64Array(b),r=new Float64Array(b),q=new Int32Array(a),p=new Int32Array(a)
return new A.a7(s,r,q,p,new Uint8Array(a))},
bs:function bs(a){this.a=a},
a7:function a7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=_.f=0
_.x=!1},
d5(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=65536
if(a9===4){A.fu(a6,a7,a8)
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
break}if(a8.aV(f,c,a0-c,l)){l=a6.a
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
fu(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
if(a3>0&&a7.aV(h,a1,a2-a1,a3)){l=a5.a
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
kq(a){var s=new Int32Array(8192),r=new Int32Array(8192),q=new Int32Array(8192),p=new Int32Array(8192),o=new Int32Array(0),n=Math.max(64,a),m=new Int32Array(n)
B.f.ai(m,0,n,-1)
return new A.eW(n,m,s,r,q,p,o)},
cM(a){if(a>=-1048576&&a<=1048576)return B.b.E(a*256)
if(!isFinite(a))return 0
return a>0?268435456:-268435456},
jd(a,b){var s=B.c.aR(B.c.I(a,9),32)
if(s<0)s=-s
if(!b)return s>=256?256:s
s&=511
return s>256?512-s:s},
as:function as(a){var _=this
_.a=a
_.b=0
_.d=_.c=2147483647
_.f=_.e=0},
eW:function eW(a,b,c,d,e,f,g){var _=this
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
bS(a,b){var s,r,q
if(b<=0)return
if(b<=16384){B.m.A(a,0,b,$.ka())
return}for(s=0;s<b;s=r){r=s+16384
q=r<b?r:b
B.m.A(a,s,q,$.ka())}},
kM(a,b,c,d){if(a===0)return 0
if(a===255)return(b<<16|c<<8|d|4278190080)>>>0
return(a<<24|B.c.S(b*a+127,255)<<16|B.c.S(c*a+127,255)<<8|B.c.S(d*a+127,255))>>>0},
ag(a,b){if(b>=256)return a
if(b<=0||a===0)return 0
return((a&16711935)*b+8388736>>>8&16711935|(a>>>8&16711935)*b+8388736&4278255360)>>>0},
r(a,b){var s,r,q,p
if(a===0)return b
s=a>>>24
if(s===255||b===0)return a
r=255-s
q=(b&16711935)*r+8388736
p=(b>>>8&16711935)*r+8388736
return a+((B.c.I(q+(B.c.I(q,8)&16711935),8)&16711935|p+(B.c.I(p,8)&16711935)&4278255360)>>>0)},
Q(a,b){var s,r
if(b>=255)return a
if(b<=0||a===0)return 0
s=(a&16711935)*b+8388736
r=(a>>>8&16711935)*b+8388736
return(B.c.I(s+(B.c.I(s,8)&16711935),8)&16711935|r+(B.c.I(r,8)&16711935)&4278255360)>>>0},
kL(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(a7===0||a6.b===0)return
if(a8!=null&&A.pn(a8,a3,a4,a5,a6.a,a6.b,a7))return
s=a6.b*2
r=a6.a.gt()
for(q=a2.length,p=a7>>>24===255,o=r.length,n=0;n<s;n+=2){if(!(n<o))return A.a(r,n)
m=r[n]
l=n+1
if(!(l<o))return A.a(r,l)
k=r[l]
j=k>>>8
i=(k&255)+1
h=i===256?a7:A.ag(a7,i)
if(h===0)continue
g=h>>>24
f=((m>>>16)-a4)*a5+((m&65535)-a3)
e=f+j
if(g===255){d=e-3
for(l=a2.$flags|0,c=f;c<d;){l&2&&A.c(a2)
if(!(c>=0&&c<q))return A.a(a2,c)
a2[c]=h
b=c+1
if(!(b<q))return A.a(a2,b)
a2[b]=h
b=c+2
if(!(b<q))return A.a(a2,b)
a2[b]=h
b=c+3
if(!(b<q))return A.a(a2,b)
a2[b]=h
c+=4}for(;c<e;c=a){a=c+1
l&2&&A.c(a2)
if(!(c>=0&&c<q))return A.a(a2,c)
a2[c]=h}}else{a0=255-g
if(p&&j===1){if(!(f>=0&&f<q))return A.a(a2,f)
a1=a2[f]
l=a1===0?h:A.jz(h,a1,a0)
a2.$flags&2&&A.c(a2)
a2[f]=l}else for(c=f;c<e;++c){if(!(c>=0&&c<q))return A.a(a2,c)
a1=a2[c]
l=a1===0?h:A.jz(h,a1,a0)
a2.$flags&2&&A.c(a2)
a2[c]=l}}}},
kJ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j
if(f===0||e<=0)return
s=d+e
r=f>>>24
if(r===255){q=s-3
for(p=a.$flags|0,o=d;o<q;){p&2&&A.c(a)
n=a.length
if(!(o>=0&&o<n))return A.a(a,o)
a[o]=f
m=o+1
if(!(m<n))return A.a(a,m)
a[m]=f
m=o+2
if(!(m<n))return A.a(a,m)
a[m]=f
m=o+3
if(!(m<n))return A.a(a,m)
a[m]=f
o+=4}for(;o<s;o=l){l=o+1
p&2&&A.c(a)
if(!(o>=0&&o<a.length))return A.a(a,o)
a[o]=f}}else{k=255-r
for(p=a.length,n=a.$flags|0,o=d;o<s;++o){if(!(o>=0&&o<p))return A.a(a,o)
j=a[o]
m=j===0?f:A.jz(f,j,k)
n&2&&A.c(a)
a[o]=m}}},
jz(a,b,c){var s=(b&16711935)*c+8388736,r=(b>>>8&16711935)*c+8388736
return a+((B.c.I(s+(B.c.I(s,8)&16711935),8)&16711935|r+(B.c.I(r,8)&16711935)&4278255360)>>>0)},
n8(d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9=1023
if(d6===0||d4.b===0)return
s=e5-e3
r=e6-e4
q=s*s+r*r
if(q<=1e-12){if(0>=d5.length)return A.a(d5,0)
p=d5[0]
A.kL(d0,d1,d2,d3,d4,d6<255?A.Q(p,d6):p,c8)
return}o=1/q
n=(d7*s+d8*r)*o
m=d4.b*2
l=d4.a.gt()
k=d6>=255
j=d5.length
if(k){if(0>=j)return A.a(d5,0)
i=d5[0]}else{if(0>=j)return A.a(d5,0)
i=A.Q(d5[0],d6)}if(k){if(1023>=j)return A.a(d5,1023)
h=d5[1023]}else{if(1023>=j)return A.a(d5,1023)
h=A.Q(d5[1023],d6)}for(g=d0.length,f=l.length,e=n<=0,d=n>=0,c=d0.$flags|0,b=0;b<m;b+=2){if(!(b<f))return A.a(l,b)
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
a8=((d7*a7+d9*a6+e1-e3)*s+(d8*a7+e0*a6+e2-e4)*r)*o
a9=(a2-d2)*d3+(a3-d1)
if(a8<=0&&e){A.kJ(d0,c8,c8,a9,a4,a5===256?i:A.ag(i,a5))
continue}if(a8>=1&&d){A.kJ(d0,c8,c8,a9,a4,a5===256?h:A.ag(h,a5))
continue}b0=a9+a4
a0=a5===256
if(a0&&k){b1=b0-3
for(b2=a9;b2<b1;a8=a0){b3=a8+n
b4=b3+n
b5=b4+n
a0=b5+n
b6=a8>0
if(b6&&a8<1&&b5>0&&b5<1){b7=B.b.K(a8*1023+0.5)
b8=B.b.K(b3*1023+0.5)
b9=B.b.K(b4*1023+0.5)
c0=B.b.K(b5*1023+0.5)}else{if(!b6)b7=0
else b7=a8>=1?c9:B.b.K(a8*1023+0.5)
if(!(b3>0))b8=0
else b8=b3>=1?c9:B.b.K(b3*1023+0.5)
if(!(b4>0))b9=0
else b9=b4>=1?c9:B.b.K(b4*1023+0.5)
if(!(b5>0))c0=0
else c0=b5>=1?c9:B.b.K(b5*1023+0.5)}if(!(b7>=0&&b7<j))return A.a(d5,b7)
c1=d5[b7]
if(!(b8>=0&&b8<j))return A.a(d5,b8)
c2=d5[b8]
if(!(b9>=0&&b9<j))return A.a(d5,b9)
c3=d5[b9]
if(!(c0>=0&&c0<j))return A.a(d5,c0)
c4=d5[c0]
b6=b2+1
c5=b2+2
b3=b2+3
if((c1&c2&c3&c4)>>>0>=4278190080){c&2&&A.c(d0)
if(!(b2>=0&&b2<g))return A.a(d0,b2)
d0[b2]=c1
if(!(b6>=0&&b6<g))return A.a(d0,b6)
d0[b6]=c2
if(!(c5>=0&&c5<g))return A.a(d0,c5)
d0[c5]=c3
if(!(b3>=0&&b3<g))return A.a(d0,b3)
d0[b3]=c4}else{if(!(b2>=0&&b2<g))return A.a(d0,b2)
c6=A.r(c1,d0[b2])
c&2&&A.c(d0)
d0[b2]=c6
if(!(b6>=0&&b6<g))return A.a(d0,b6)
d0[b6]=A.r(c2,d0[b6])
if(!(c5>=0&&c5<g))return A.a(d0,c5)
d0[c5]=A.r(c3,d0[c5])
if(!(b3>=0&&b3<g))return A.a(d0,b3)
d0[b3]=A.r(c4,d0[b3])}b2+=4}while(b2<b0){if(!(a8>0))c7=0
else c7=a8>=1?c9:B.b.K(a8*1023+0.5)
if(!(c7>=0&&c7<j))return A.a(d5,c7)
a0=d5[c7]
if(!(b2>=0&&b2<g))return A.a(d0,b2)
a0=A.r(a0,d0[b2])
c&2&&A.c(d0)
d0[b2]=a0
a8+=n;++b2}}else if(k)for(b2=a9;b2<b0;){if(!(a8>0))c7=0
else c7=a8>=1?c9:B.b.K(a8*1023+0.5)
if(!(c7>=0&&c7<j))return A.a(d5,c7)
a0=A.ag(d5[c7],a5)
if(!(b2>=0&&b2<g))return A.a(d0,b2)
a0=A.r(a0,d0[b2])
c&2&&A.c(d0)
d0[b2]=a0
a8+=n;++b2}else if(a0)for(b2=a9;b2<b0;){if(!(a8>0))c7=0
else c7=a8>=1?c9:B.b.K(a8*1023+0.5)
if(!(c7>=0&&c7<j))return A.a(d5,c7)
a0=A.Q(d5[c7],d6)
if(!(b2>=0&&b2<g))return A.a(d0,b2)
a0=A.r(a0,d0[b2])
c&2&&A.c(d0)
d0[b2]=a0
a8+=n;++b2}else for(b2=a9;b2<b0;){if(!(a8>0))c7=0
else c7=a8>=1?c9:B.b.K(a8*1023+0.5)
if(!(c7>=0&&c7<j))return A.a(d5,c7)
p=A.ag(A.Q(d5[c7],d6),a5)
if(!(b2>=0&&b2<g))return A.a(d0,b2)
a0=A.r(p,d0[b2])
c&2&&A.c(d0)
d0[b2]=a0
a8+=n;++b2}}},
n9(d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=1023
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
a3=!(c0<1)?d3:B.b.K(c0*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c4=d9[a3]
a3=!(c1<1)?d3:B.b.K(c1*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c5=d9[a3]
a3=!(c2<1)?d3:B.b.K(c2*1023+0.5)
if(!(a3>=0&&a3<g))return A.a(d9,a3)
c6=d9[a3]
a3=!(c3<1)?d3:B.b.K(c3*1023+0.5)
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
d1=!(d0<1)?d3:B.b.K(Math.sqrt(d0)*1023+0.5)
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
c8=!(c0<1)?d3:B.b.K(c0*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c4=d9[c8]
c8=!(c1<1)?d3:B.b.K(c1*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c5=d9[c8]
c8=!(c2<1)?d3:B.b.K(c2*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c6=d9[c8]
c8=!(c3<1)?d3:B.b.K(c3*1023+0.5)
if(!(c8>=0&&c8<g))return A.a(d9,c8)
c7=d9[c8]}if(h){c4=A.Q(c4,e0)
c5=A.Q(c5,e0)
c6=A.Q(c6,e0)
c7=A.Q(c7,e0)}if(a3){c4=A.ag(c4,a7)
c5=A.ag(c5,a7)
c6=A.ag(c6,a7)
c7=A.ag(c7,a7)}if(!(b5>=0&&b5<d))return A.a(d4,b5)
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
d1=!(d0<1)?d3:B.b.K(Math.sqrt(d0)*1023+0.5)
if(!(d1>=0&&d1<g))return A.a(d9,d1)
d2=d9[d1]
if(h)d2=A.Q(d2,e0)
if(a3)d2=A.ag(d2,a7)
if(!(b5>=0&&b5<d))return A.a(d4,b5)
c8=A.r(d2,d4[b5])
a0&2&&A.c(d4)
d4[b5]=c8
b0+=p
b1+=o;++b5}}}},
aj(a){var s=A.j(a)+128
return B.c.I(s+B.c.I(s,8),8)},
jx(a,b,c,d,e){var s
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
break}return A.aj(a*(255-d)+b*(255-c)+s)},
bc(a,b,c){var s,r,q,p,o,n,m,l,k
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
k=s+r-A.aj(s*r)
if(A.kN(c))return A.n5(q,o,m,p,n,l,s,r,k,c)
if(c===2)return(k<<24|q+p-A.aj(q*p)<<16|o+n-A.aj(o*n)<<8|m+l-A.aj(m*l))>>>0
return(k<<24|A.jx(q,p,s,r,c)<<16|A.jx(o,n,s,r,c)<<8|A.jx(m,l,s,r,c))>>>0},
kN(a){var s=!0
if(a!==6)if(a!==7)if(a!==9)s=a>=12&&a<=15
return s},
n5(a,b,c,d,e,f,g,h,i,j){var s=a/g,r=b/g,q=c/g,p=new A.aL(s,r,q),o=d/h,n=e/h,m=f/h,l=new A.aL(o,n,m)
switch(j){case 12:s=A.fB(A.kK(p,A.jy(l)),A.ee(l))
break
case 13:s=A.fB(A.kK(l,A.jy(p)),A.ee(l))
break
case 14:s=A.fB(p,A.ee(l))
break
case 15:s=A.fB(l,A.ee(p))
break
default:s=new A.aL(A.jw(o,s,j),A.jw(n,r,j),A.jw(m,q,j))
break}r=new A.fA(h,g,i)
q=r.$3(a,d,s.a)
if(typeof q!=="number")return q.aa()
o=r.$3(b,e,s.b)
if(typeof o!=="number")return o.aa()
s=r.$3(c,f,s.c)
if(typeof s!=="number")return A.ah(s)
return(i<<24|q<<16|o<<8|s)>>>0},
jw(a,b,c){var s,r
if(c===6){if(a===0)s=0
else s=b===1?1:Math.min(1,a/(1-b))
return s}if(c===7){if(a===1)s=1
else s=b===0?0:1-Math.min(1,(1-a)/b)
return s}if(b<=0.5)return a-(1-2*b)*a*(1-a)
r=a<=0.25?((16*a-12)*a+4)*a:Math.sqrt(a)
return a+(2*b-1)*(r-a)},
ee(a){return 0.3*a.a+0.59*a.b+0.11*a.c},
jy(a){var s=a.a,r=a.b,q=a.c
return Math.max(s,Math.max(r,q))-Math.min(s,Math.min(r,q))},
kK(a,b){var s=a.a,r=a.b,q=a.c,p=Math.min(s,Math.min(r,q)),o=A.jy(a)
if(o===0)return B.aK
return new A.aL((s-p)*b/o,(r-p)*b/o,(q-p)*b/o)},
fB(a,b){var s=b-A.ee(a),r=a.a,q=a.b,p=a.c,o=new A.fC(s,Math.min(r,Math.min(q,p))+s,b,Math.max(r,Math.max(q,p))+s)
return new A.aL(o.$1(r),o.$1(q),o.$1(p))},
kH(a,b){var s,r,q,p,o,n,m,l,k,j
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
return(s+r-A.aj(s*r)<<24|A.aj(o*p+n*q+o*n)<<16|A.aj(m*p+l*q+m*l)<<8|A.aj(k*p+j*q+k*j))>>>0},
kI(a,b){var s,r,q,p,o,n,m,l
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
return(s+r-A.aj(s*r)<<24|q+p-A.aj(q*p)<<16|o+n-A.aj(o*n)<<8|m+l-A.aj(m*l))>>>0},
n6(a,b,c,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2===0)return
if(a4!=null){if(A.kN(a3))s=$.k!=null
else s=!0
s=s&&A.pg(a4,b,c,a0,a1.a,a1.b,a2,a3)}else s=!1
if(s)return
r=a1.a.gt()
q=a1.b*2
if(a3===1){for(s=a.length,p=r.length,o=0,n=0,m=0,l=0;l<q;l+=2){if(!(l<p))return A.a(r,l)
k=r[l]
j=l+1
if(!(j<p))return A.a(r,j)
i=r[j]
h=A.ag(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<s))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.kH(h,d)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}return}if(a3===2){for(s=a.length,p=r.length,o=0,n=0,m=0,l=0;l<q;l+=2){if(!(l<p))return A.a(r,l)
k=r[l]
j=l+1
if(!(j<p))return A.a(r,j)
i=r[j]
h=A.ag(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<s))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.kI(h,d)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}return}for(s=a.length,p=r.length,o=0,n=0,m=0,l=0;l<q;l+=2){if(!(l<p))return A.a(r,l)
k=r[l]
j=l+1
if(!(j<p))return A.a(r,j)
i=r[j]
h=A.ag(a2,(i&255)+1)
if(h===0)continue
g=((k>>>16)-c)*a0+(k&65535)-b
f=g+(i>>>8)
for(e=g;e<f;++e){if(!(e>=0&&e<s))return A.a(a,e)
d=a[e]
if(h!==o||d!==n){m=A.bc(h,d,a3)
n=d
o=h}a.$flags&2&&A.c(a)
a[e]=m}}},
n7(a,b,c,d,e,f,g,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i=c*d+b,h=g*a0+f
if(a3===1){for(s=a.length,r=e.length,q=0,p=0,o=0,n=0;n<a2;++n,i+=d,h+=a0)for(m=0;m<a1;++m){l=h+m
if(!(l>=0&&l<r))return A.a(e,l)
k=e[l]
if(k===0)continue
l=i+m
if(!(l>=0&&l<s))return A.a(a,l)
j=a[l]
if(j===0){a.$flags&2&&A.c(a)
a[l]=k
continue}if(k!==q||j!==p){o=A.kH(k,j)
p=j
q=k}a.$flags&2&&A.c(a)
a[l]=o}return}if(a3===2){for(s=a.length,r=e.length,q=0,p=0,o=0,n=0;n<a2;++n,i+=d,h+=a0)for(m=0;m<a1;++m){l=h+m
if(!(l>=0&&l<r))return A.a(e,l)
k=e[l]
if(k===0)continue
l=i+m
if(!(l>=0&&l<s))return A.a(a,l)
j=a[l]
if(j===0){a.$flags&2&&A.c(a)
a[l]=k
continue}if(k!==q||j!==p){o=A.kI(k,j)
p=j
q=k}a.$flags&2&&A.c(a)
a[l]=o}return}for(s=a.length,r=e.length,q=0,p=0,o=0,n=0;n<a2;++n,i+=d,h+=a0)for(m=0;m<a1;++m){l=h+m
if(!(l>=0&&l<r))return A.a(e,l)
k=e[l]
if(k===0)continue
l=i+m
if(!(l>=0&&l<s))return A.a(a,l)
j=a[l]
if(j===0){a.$flags&2&&A.c(a)
a[l]=k
continue}if(k!==q||j!==p){o=A.bc(k,j,a3)
p=j
q=k}a.$flags&2&&A.c(a)
a[l]=o}},
fA:function fA(a,b,c){this.a=a
this.b=b
this.c=c},
fC:function fC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nk(a,b,c){var s,r,q,p,o=null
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
ci:function ci(a,b){this.a=a
this.b=b},
hO:function hO(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=_.c=0
_.e=c
_.f=d},
fH:function fH(a,b,c){this.a=a
this.b=b
this.c=c},
dP:function dP(a){this.a=a},
mI(a,b,c,d,e,f,g,h){return new A.f5(a,b,c,d,e,f,g,g==null||b<2?null:A.kv(a.length,null,!1,t.cn),null)},
nc(a){var s,r,q,p=a.length
if(p===1){if(0>=p)return A.a(a,0)
s=a[0]
if(s===0)return $.j6()
if(s===100)return $.j4()
if(s===1)return $.lT()}else if(p===2){if(0>=p)return A.a(a,0)
r=a[0]
if(1>=p)return A.a(a,1)
q=a[1]
if(r===0&&q===0)return $.j7()
if(r===100&&q===100)return $.j5()}return A.jA(a)},
jA(a){return new A.E(new Float32Array(A.ae(a)),null,!1,$.bp(),!1)},
eg(a){return new A.E(a,null,!1,$.bp(),!1)},
nb(){var s,r,q,p=new Float32Array(256)
for(s=0;s<256;++s){r=s/255
q=r<=0.04045?r/12.92:Math.pow((r+0.055)/1.055,2.4)
if(!(s<256))return A.a(p,s)
p[s]=q}return p},
na(){var s,r,q,p=new Float32Array(4097)
for(s=0;s<=4096;++s){r=s/4096
q=r<=0.0031308?r*12.92:Math.pow(r,0.4166666666666667)*1.055-0.055
if(!(s<4097))return A.a(p,s)
p[s]=q}return p},
fE(a){var s,r,q,p
if(a<=0)return 0
if(a>=1)return 1
if(a<=0.0031308)return a*12.92
s=a*4096
r=B.b.U(s)
if(r>=4096)return 1
q=$.lR()
if(!(r>=0))return A.a(q,r)
p=q[r]
return p+(q[r+1]-p)*(s-r)},
f5:function f5(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
f6:function f6(){},
E:function E(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e
_.r=0
_.w=0/0},
dv:function dv(a,b){this.a=a
this.b=b},
k0(a){var s,r,q,p,o,n,m=[],l=[]
for(s=a.length,r=t.p,q=t.a,p=0;p<a.length;a.length===s||(0,A.a4)(a),++p){o=a[p]
A:{if(r.b(o)){m.push(q.a(o.buffer))
n=o
break A}if(A.n(o)){n=o
break A}if(typeof o=="number"){n=o
break A}if(typeof o=="string"){n=o
break A}if(A.aW(o)){n=o
break A}n=A.z(A.aw("Unsupported raster worker field",null))}l.push(n)}return new A.N(l,m)},
p0(e2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1=null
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
l=A.aW(b9)
if(l){A.aO(b9)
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
break A}b4=A.z(A.aw("Unsupported raster worker reply",e1))}return A.k0(b4)},
fI:function fI(a){this.a=a},
pl(a,b,c){var s
if(c<=0||b<=1)return 0
s=b-1
return B.c.C(B.b.U(Math.min(a*c,s)),0,s)},
po(b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={},b=A.cj(32,512),a=A.cj(32,512),a0=A.cj(32,512),a1=A.cj(32,512),a2=A.cj(32,512),a3=t.fM,a4=A.f([],a3),a5=A.f([],a3),a6=A.f([],a3),a7=A.f([],a3),a8=A.f([],a3),a9=A.f([],a3),b0=t.dh,b1=A.f([],b0),b2=A.f([],t.cU),b3=A.f([],b0),b4=A.f([],t.by),b5=t.n,b6=A.f([],b5)
b5=A.f([],b5)
s=new Float64Array(256)
r=t.bU
q=A.f([],r)
p=A.f([],a3)
a3=A.f([],a3)
o=A.f([],r)
r=A.f([],r)
n=A.f([],t.a2)
b0=A.f([],b0)
m=$.k!=null
l=new A.fp(m,new A.an(t.el),b,a,a0,a1,a2,a4,a5,a6,a7,a8,a9,b1,b2,b3,b4,b6,b5,new A.bs(s),!1,q,p,a3,o,r,n,new A.an(t.gS),new A.an(t.fk),new A.an(t.gj),b0)
b=t.N
k=A.Y(b,b)
a=t.S
a0=new Uint8Array(32)
a1=new Uint8Array(16)
a2=new Uint8Array(65536)
j=new A.eS(null,A.Y(t.fr,t.g2),A.Y(b,t.cJ),A.Y(b,a),A.Y(b,a),A.jn(b),A.Y(b,t.eY),a0,a1,a2)
a0=new Int32Array(16384)
i=new A.fa(a0,new Uint8Array(131072))
h=A.Y(b,t.fW)
g=A.Y(b,t.ae)
f=A.Y(b,a)
e=new A.fx()
$.k9()
b=$.jt.$0()
e.a=b
e.b=null
d=A.fi(65536)
c.a=0
c.b=new Uint8Array(0)
c.c=new Uint8Array(0)
c.d=null
b=new A.iU(e)
a=new A.iT(c,d)
a0=new A.iV(d)
a1=new A.iW(c,d)
a2=new A.j0(h,f,g)
a3=new A.iY(h,g,j,f,l)
a4=new A.j_(k,b7)
a5=b7.a
new A.cp(a5,A.o(a5).i("cp<1>")).hA(new A.iS(c,j,h,g,f,l,d,b7,new A.iX(h,l,g,f,k),k,a2,a,a0,a3,a1,a4,e,b,i,new A.iZ(b7,j,a,d,a2,a1,h,a4,e,l,b,i,a0,a3)))},
iU:function iU(a){this.a=a},
iT:function iT(a,b){this.a=a
this.b=b},
iV:function iV(a){this.a=a},
iW:function iW(a,b){this.a=a
this.b=b},
j0:function j0(a,b,c){this.a=a
this.b=b
this.c=c},
j1:function j1(a,b){this.a=a
this.b=b},
iY:function iY(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iX:function iX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
j_:function j_(a,b){this.a=a
this.b=b},
iZ:function iZ(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
iS:function iS(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0){var _=this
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
pd(){var s,r,q=null,p={}
p.a=!1
s=A.u(v.G.self)
p=new A.iM(p,new A.h5(new A.co(q,q,q,q,t.co)))
if(typeof p=="function")A.z(A.aw("Attempting to rewrap a JS function.",q))
r=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.nU,p)
r[$.j3()]=p
s.onmessage=r},
iL:function iL(a,b){this.a=a
this.b=b},
iM:function iM(a,b){this.a=a
this.b=b},
h5:function h5(a){this.a=a},
eT(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bx(b,c,B.c.a3(a.byteLength,s))
return J.kf(B.d.gan(a),a.byteOffset+b*s,(c-b)*s)},
b0(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bx(b,c,B.c.a3(a.byteLength,s))
return J.cb(J.mg(a),a.byteOffset+b*s,(c-b)*s)},
lK(a){return v.mangledGlobalNames[a]},
p3(a){var s=A.nL(a,1)
return s},
nL(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.c.P(f,65521)
e=B.c.P(e,65521)}return(e<<16|f)>>>0},
lE(a,b){var s,r,q,p=a.length
if(p>=32)return A.o0(a,b)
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
nT(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
o0(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.lx
if(c7==null)c7=$.lx=A.nT(B.j)
s=c8.length
r=J.kf(B.d.gan(c8),c8.byteOffset,s)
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
p_(a){var s=a.length
if(s>=2&&a[0]===31&&a[1]===139)return B.H.h8(a,16777216,!0,!0)
if(s>16777216)throw A.h(B.Z)
return a}},B={}
var w=[A,J,B]
var $={}
A.jk.prototype={}
J.B.prototype={
G(a,b){return a===b},
gZ(a){return A.d3(a)},
u(a){return"Instance of '"+A.e6(a)+"'"},
ga_(a){return A.c6(A.jN(this))}}
J.cN.prototype={
u(a){return String(a)},
bO(a,b){return b||a},
gZ(a){return a?519018:218159},
ga_(a){return A.c6(t.y)},
$iD:1,
$it:1}
J.cP.prototype={
G(a,b){return null==b},
u(a){return"null"},
gZ(a){return 0},
$iD:1,
$ia2:1}
J.T.prototype={$iK:1}
J.bt.prototype={
gZ(a){return 0},
u(a){return String(a)}}
J.e5.prototype={}
J.cm.prototype={}
J.az.prototype={
u(a){var s=a[$.lM()]
if(s==null)s=a[$.j3()]
if(s==null)return this.ey(a)
return"JavaScript function for "+J.bI(s)},
$ibK:1}
J.bM.prototype={
gZ(a){return 0},
u(a){return String(a)}}
J.bN.prototype={
gZ(a){return 0},
u(a){return String(a)}}
J.w.prototype={
l(a,b){A.a3(a).c.a(b)
a.$flags&1&&A.c(a,29)
a.push(b)},
a4(a,b){var s
A.a3(a).i("m<1>").a(b)
a.$flags&1&&A.c(a,"addAll",2)
if(Array.isArray(b)){this.eP(a,b)
return}for(s=J.cc(b);s.v();)a.push(s.gD())},
eP(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.h(A.aP(a))
for(r=0;r<s;++r)a.push(b[r])},
j(a){a.$flags&1&&A.c(a,"clear","clear")
a.length=0},
aL(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ew(a,b,c){var s=a.length
if(b>s)throw A.h(A.ar(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.h(A.ar(c,b,s,"end",null))
if(b===c)return A.f([],A.a3(a))
return A.f(a.slice(b,c),A.a3(a))},
gab(a){if(a.length>0)return a[0]
throw A.h(A.aI())},
gaz(a){var s=a.length
if(s>0)return a[s-1]
throw A.h(A.aI())},
gah(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.h(A.aI())
throw A.h(A.ji())},
aQ(a,b,c){a.$flags&1&&A.c(a,18)
A.bx(b,c,a.length)
a.splice(b,c-b)},
ai(a,b,c,d){var s
a.$flags&2&&A.c(a,"fillRange")
A.bx(b,c,a.length)
A.a3(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
aw(a,b){var s,r
A.a3(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.h(A.aP(a))}return!1},
af(a,b){var s,r
A.a3(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.h(A.aP(a))}return!0},
ar(a,b){var s,r,q,p,o,n=A.a3(a)
n.i("b(1,1)?").a(b)
a.$flags&2&&A.c(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.oh()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cF()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cE(b,2))
if(p>0)this.fN(a,p)},
eu(a){return this.ar(a,null)},
fN(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
gM(a){return a.length===0},
gaP(a){return a.length!==0},
u(a){return A.jj(a,"[","]")},
gH(a){return new J.bJ(a,a.length,A.a3(a).i("bJ<1>"))},
gZ(a){return A.d3(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.c(a,"set length","change the length of")
if(b<0)throw A.h(A.ar(b,0,null,"newLength",null))
if(b>a.length)A.a3(a).c.a(null)
a.length=b},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.h(A.eN(a,b))
return a[b]},
p(a,b,c){A.a3(a).c.a(c)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))throw A.h(A.eN(a,b))
a[b]=c},
$iq:1,
$im:1,
$iv:1}
J.dU.prototype={
hV(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.e6(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.f2.prototype={}
J.bJ.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a4(q)
throw A.h(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iaa:1}
J.cf.prototype={
a6(a,b){var s
A.dE(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcu(b)
if(this.gcu(a)===s)return 0
if(this.gcu(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcu(a){return a===0?1/a<0:a<0},
K(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.h(A.bT(""+a+".toInt()"))},
Y(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.h(A.bT(""+a+".ceil()"))},
U(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.h(A.bT(""+a+".floor()"))},
E(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.h(A.bT(""+a+".round()"))},
eg(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
C(a,b,c){if(this.a6(b,c)>0)throw A.h(A.iB(b))
if(this.a6(a,b)<0)return b
if(this.a6(a,c)>0)return c
return a},
u(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gZ(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
P(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a3(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dC(a,b)},
S(a,b){return(a|0)===a?a/b|0:this.dC(a,b)},
dC(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.h(A.bT("Result of truncating division is "+A.y(s)+": "+A.y(a)+" ~/ "+b))},
aa(a,b){if(b<0)throw A.h(A.iB(b))
return b>31?0:a<<b>>>0},
ds(a,b){return b>31?0:a<<b>>>0},
I(a,b){var s
if(a>0)s=this.ca(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
ca(a,b){return b>31?0:a>>>b},
er(a,b){if(b<0)throw A.h(A.iB(b))
return this.dt(a,b)},
dt(a,b){if(b>31)return 0
return a>>>b},
ga_(a){return A.c6(t.q)},
$ib5:1,
$ii:1,
$iau:1}
J.cO.prototype={
aR(a,b){var s=this.aa(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
ga_(a){return A.c6(t.S)},
$iD:1,
$ib:1}
J.dV.prototype={
ga_(a){return A.c6(t.i)},
$iD:1}
J.bL.prototype={
ev(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bR(a,b,c){return a.substring(b,A.bx(b,c,a.length))},
ex(a,b){return this.bR(a,b,null)},
hS(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.mG(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.mH(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
ac(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.h(B.O)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
a6(a,b){var s
A.C(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
u(a){return a},
gZ(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga_(a){return A.c6(t.N)},
gm(a){return a.length},
h(a,b){A.j(b)
if(!(b>=0&&b<a.length))throw A.h(A.eN(a,b))
return a[b]},
$iD:1,
$ib5:1,
$ifl:1,
$ip:1}
A.b7.prototype={
u(a){return"LateInitializationError: "+this.a}}
A.iO.prototype={
$0(){var s=new A.M($.F,t.U)
s.bU(null)
return s},
$S:29}
A.fv.prototype={}
A.q.prototype={}
A.ab.prototype={
gH(a){var s=this
return new A.bO(s,s.gm(s),A.o(s).i("bO<ab.E>"))},
gM(a){return this.gm(this)===0},
eb(a,b,c){var s=A.o(this)
return new A.Z(this,s.W(c).i("1(ab.E)").a(b),s.i("@<ab.E>").W(c).i("Z<1,2>"))}}
A.bO.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s,r=this,q=r.a,p=J.U(q),o=p.gm(q)
if(r.b!==o)throw A.h(A.aP(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.aL(q,s);++r.c
return!0},
$iaa:1}
A.bP.prototype={
gH(a){return new A.cS(J.cc(this.a),this.b,A.o(this).i("cS<1,2>"))},
gm(a){return J.aH(this.a)},
gM(a){return J.eR(this.a)}}
A.cK.prototype={$iq:1}
A.cS.prototype={
v(){var s=this,r=s.b
if(r.v()){s.a=s.c.$1(r.gD())
return!0}s.a=null
return!1},
gD(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iaa:1}
A.Z.prototype={
gm(a){return J.aH(this.a)},
aL(a,b){return this.b.$1(J.mf(this.a,b))}}
A.da.prototype={
gH(a){return new A.db(J.cc(this.a),this.b,this.$ti.i("db<1>"))}}
A.db.prototype={
v(){var s,r
for(s=this.a,r=this.b;s.v();)if(r.$1(s.gD()))return!0
return!1},
gD(){return this.a.gD()},
$iaa:1}
A.am.prototype={}
A.dk.prototype={$r:"+(1)",$s:1}
A.ct.prototype={$r:"+(1,2,3,4,5,6,7,8,9,10)",$s:18}
A.dl.prototype={$r:"+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(1,2,3,4,5,6,7,8,9,10)",$s:19}
A.dm.prototype={$r:"+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(1,2,3,4,5,6,7,8,9,10,11,12)",$s:21}
A.cu.prototype={$r:"+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13)",$s:22}
A.dn.prototype={$r:"+compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18)",$s:23}
A.N.prototype={$r:"+(1,2)",$s:2}
A.cv.prototype={$r:"+calls,copiedBytes(1,2)",$s:3}
A.dp.prototype={$r:"+lastTouch,requiredFrames(1,2)",$s:4}
A.aL.prototype={$r:"+(1,2,3)",$s:5}
A.dq.prototype={$r:"+contentKey,requestId(1,2,3)",$s:6}
A.cw.prototype={$r:"+entryKey,workerRamBytes(1,2,3)",$s:7}
A.c_.prototype={$r:"+message,requestId(1,2,3)",$s:8}
A.cx.prototype={$r:"+requestId,workerRamBytes(1,2,3)",$s:9}
A.aM.prototype={$r:"+(1,2,3,4)",$s:12}
A.dr.prototype={$r:"+bytes,contentKey,useSimd(1,2,3,4)",$s:13}
A.ds.prototype={$r:"+(1,2,3,4,5)",$s:14}
A.cy.prototype={$r:"+compressedBytes,crc31,entryDiskBytes,fpHi,fpLo(1,2,3,4,5)",$s:16}
A.dt.prototype={$r:"+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(1,2,3,4,5)",$s:15}
A.bE.prototype={$r:"+(1,2,3,4,5,6)",$s:17}
A.de.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iaa:1}
A.cJ.prototype={
l(a,b){A.o(this).c.a(b)
A.mw()}}
A.R.prototype={
gm(a){return this.b},
gM(a){return this.b===0},
gH(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.de(s,s.length,r.$ti.i("de<1>"))},
b8(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.fn.prototype={
$0(){return B.b.U(1000*this.a.now())},
$S:3}
A.d6.prototype={}
A.fF.prototype={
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
A.d2.prototype={
u(a){return"Null check operator used on a null value"}}
A.dX.prototype={
u(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ei.prototype={
u(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fk.prototype={
u(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cL.prototype={}
A.dw.prototype={
u(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaD:1}
A.bq.prototype={
u(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.lL(r==null?"unknown":r)+"'"},
$ibK:1,
ghX(){return this},
$C:"$1",
$R:1,
$D:null}
A.dK.prototype={$C:"$0",$R:0}
A.dL.prototype={$C:"$2",$R:2}
A.ef.prototype={}
A.eb.prototype={
u(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.lL(s)+"'"}}
A.ce.prototype={
G(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ce))return!1
return this.$_target===b.$_target&&this.a===b.a},
gZ(a){return(A.iP(this.a)^A.d3(this.$_target))>>>0},
u(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.e6(this.a)+"'")}}
A.e9.prototype={
u(a){return"RuntimeError: "+this.a}}
A.eD.prototype={
u(a){return"Assertion failed: Reached dead code"}}
A.b6.prototype={
gm(a){return this.a},
gM(a){return this.a===0},
gaP(a){return this.a!==0},
gaj(){return new A.X(this,A.o(this).i("X<1>"))},
ge0(){return new A.b8(this,A.o(this).i("b8<1,2>"))},
aK(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.hu(a)},
hu(a){var s=this.d
if(s==null)return!1
return this.ba(this.d2(s,a),a)>=0},
a4(a,b){A.o(this).i("ai<1,2>").a(b).aO(0,new A.f3(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.hv(b)},
hv(a){var s,r,q=this.d
if(q==null)return null
s=this.d2(q,a)
r=this.ba(s,a)
if(r<0)return null
return s[r].b},
p(a,b,c){var s,r,q,p,o,n,m=this,l=A.o(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.cM(s==null?m.b=m.c1():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.cM(r==null?m.c=m.c1():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.c1()
p=m.bG(b)
o=q[p]
if(o==null)q[p]=[m.bT(b,c)]
else{n=m.ba(o,b)
if(n>=0)o[n].b=c
else o.push(m.bT(b,c))}}},
hF(a,b){var s,r,q=this,p=A.o(q)
p.c.a(a)
p.i("2()").a(b)
if(q.aK(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.p(0,a,r)
return r},
B(a,b){var s=this
if(typeof b=="string")return s.cN(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.cN(s.c,b)
else return s.hw(b)},
hw(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bG(a)
r=n[s]
q=o.ba(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.cO(p)
if(r.length===0)delete n[s]
return p.b},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.bS()}},
aO(a,b){var s,r,q=this
A.o(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.h(A.aP(q))
s=s.c}},
cM(a,b,c){var s,r=A.o(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bT(b,c)
else s.b=c},
cN(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cO(s)
delete a[b]
return s.b},
bS(){this.r=this.r+1&1073741823},
bT(a,b){var s=this,r=A.o(s),q=new A.f8(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bS()
return q},
cO(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bS()},
bG(a){return J.av(a)&1073741823},
d2(a,b){return a[this.bG(b)]},
ba(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1},
u(a){return A.kx(this)},
c1(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ijm:1}
A.f3.prototype={
$2(a,b){var s=this.a,r=A.o(s)
s.p(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.o(this.a).i("~(1,2)")}}
A.f8.prototype={}
A.X.prototype={
gm(a){return this.a.a},
gM(a){return this.a.a===0},
gH(a){var s=this.a
return new A.cR(s,s.r,s.e,this.$ti.i("cR<1>"))}}
A.cR.prototype={
gD(){return this.d},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.aP(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iaa:1}
A.f9.prototype={
gm(a){return this.a.a},
gM(a){return this.a.a===0},
gH(a){var s=this.a
return new A.aB(s,s.r,s.e,this.$ti.i("aB<1>"))}}
A.aB.prototype={
gD(){return this.d},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.aP(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iaa:1}
A.b8.prototype={
gm(a){return this.a.a},
gM(a){return this.a.a===0},
gH(a){var s=this.a
return new A.cQ(s,s.r,s.e,this.$ti.i("cQ<1,2>"))}}
A.cQ.prototype={
gD(){var s=this.d
s.toString
return s},
v(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.aP(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aJ(s.a,s.b,r.$ti.i("aJ<1,2>"))
r.c=s.c
return!0}},
$iaa:1}
A.an.prototype={
bG(a){return A.iP(a)&1073741823},
ba(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.iG.prototype={
$1(a){return this.a(a)},
$S:21}
A.iH.prototype={
$2(a,b){return this.a(a,b)},
$S:67}
A.iI.prototype={
$1(a){return this.a(A.C(a))},
$S:76}
A.I.prototype={
u(a){return this.dE(!1)},
dE(a){var s,r,q,p,o,n=this.fa(),m=this.b1(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.kD(o):l+A.y(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fa(){var s,r=this.$s
while($.hS.length<=r)B.a.l($.hS,null)
s=$.hS[r]
if(s==null){s=this.eY()
B.a.p($.hS,r,s)}return s},
eY(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.f(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.p(k,q,r[s])}}k=A.mM(k,!1,t.K)
k.$flags=3
return k}}
A.bD.prototype={
b1(){return[this.a,this.b]},
G(a,b){if(b==null)return!1
return b instanceof A.bD&&this.$s===b.$s&&J.l(this.a,b.a)&&J.l(this.b,b.b)},
gZ(a){return A.e3(this.$s,this.a,this.b,B.l)}}
A.cs.prototype={
b1(){return[this.a]},
G(a,b){if(b==null)return!1
return b instanceof A.cs&&this.$s===b.$s&&J.l(this.a,b.a)},
gZ(a){return A.e3(this.$s,this.a,B.l,B.l)}}
A.b2.prototype={
b1(){return[this.a,this.b,this.c]},
G(a,b){var s=this
if(b==null)return!1
return b instanceof A.b2&&s.$s===b.$s&&J.l(s.a,b.a)&&J.l(s.b,b.b)&&J.l(s.c,b.c)},
gZ(a){var s=this
return A.e3(s.$s,s.a,s.b,s.c)}}
A.ak.prototype={
b1(){return this.a},
G(a,b){if(b==null)return!1
return b instanceof A.ak&&this.$s===b.$s&&A.nv(this.a,b.a)},
gZ(a){return A.e3(this.$s,A.mU(this.a),B.l,B.l)}}
A.dW.prototype={
u(a){return"RegExp/"+this.a+"/"+this.b.flags},
gfo(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.kt(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
e3(a){var s=this.b.exec(a)
if(s==null)return null
return new A.df(s)},
dN(a,b){return new A.ek(this,b,0)},
f8(a,b){var s,r=this.gfo()
if(r==null)r=A.aV(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.df(s)},
$ifl:1,
$in1:1}
A.df.prototype={
h(a,b){var s
A.j(b)
s=this.b
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
$ie7:1}
A.ek.prototype={
gH(a){return new A.cn(this.a,this.b,this.c)}}
A.cn.prototype={
gD(){var s=this.d
return s==null?t.d.a(s):s},
v(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.f8(l,s)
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
A.fR.prototype={
av(){var s=this.b
if(s===this)throw A.h(new A.b7("Local '' has not been initialized."))
return s},
se2(a){if(this.b!==this)throw A.h(new A.b7("Local '' has already been initialized."))
this.b=a}}
A.bv.prototype={
ga_(a){return B.b6},
dQ(a,b,c){A.c1(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dP(a,b,c){A.c1(a,b,c)
if(c==null)c=B.c.S(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dO(a,b,c){A.c1(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iD:1,
$ibv:1}
A.cg.prototype={$icg:1}
A.d_.prototype={
gan(a){if(((a.$flags|0)&2)!==0)return new A.i2(a.buffer)
else return a.buffer},
fk(a,b,c,d){var s=A.ar(b,0,c,d,null)
throw A.h(s)},
cU(a,b,c,d){if(b>>>0!==b||b>c)this.fk(a,b,c,d)},
$iV:1}
A.i2.prototype={
dQ(a,b,c){var s=A.jq(this.a,b,c)
s.$flags=3
return s},
dP(a,b,c){var s=A.jp(this.a,b,c)
s.$flags=3
return s},
dO(a,b,c){var s=A.mQ(this.a,b,c)
s.$flags=3
return s}}
A.e_.prototype={
ga_(a){return B.b7},
$iD:1}
A.af.prototype={
gm(a){return a.length},
dr(a,b,c,d,e){var s,r,q=a.length
this.cU(a,b,q,"start")
this.cU(a,c,q,"end")
if(b>c)throw A.h(A.ar(b,0,c,null,null))
s=c-b
if(e<0)throw A.h(A.aw(e,null))
r=d.length
if(r-e<s)throw A.h(A.aE("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaA:1}
A.cY.prototype={
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
p(a,b,c){A.a_(c)
a.$flags&2&&A.c(a)
A.bn(b,a,a.length)
a[b]=c},
R(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.c(a,5)
this.dr(a,b,c,d,e)
return},
A(a,b,c,d){return this.R(a,b,c,d,0)},
$iq:1,
$im:1,
$iv:1}
A.cZ.prototype={
p(a,b,c){A.j(c)
a.$flags&2&&A.c(a)
A.bn(b,a,a.length)
a[b]=c},
R(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.c(a,5)
this.dr(a,b,c,d,e)
return},
A(a,b,c,d){return this.R(a,b,c,d,0)},
$iq:1,
$im:1,
$iv:1}
A.ch.prototype={
ga_(a){return B.b8},
$iD:1,
$ich:1,
$ibr:1}
A.cU.prototype={
ga_(a){return B.b9},
$iD:1,
$ieV:1}
A.e1.prototype={
ga_(a){return B.ba},
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
$iD:1}
A.cV.prototype={
ga_(a){return B.bb},
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
$iD:1,
$ijg:1}
A.cX.prototype={
ga_(a){return B.bc},
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
$iD:1,
$ijh:1}
A.e2.prototype={
ga_(a){return B.be},
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
$iD:1}
A.d0.prototype={
ga_(a){return B.bf},
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
$iD:1,
$ijB:1}
A.d1.prototype={
ga_(a){return B.bg},
gm(a){return a.length},
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
$iD:1}
A.bQ.prototype={
ga_(a){return B.bh},
gm(a){return a.length},
h(a,b){A.j(b)
A.bn(b,a,a.length)
return a[b]},
$iD:1,
$ibQ:1,
$ibz:1}
A.dg.prototype={}
A.dh.prototype={}
A.di.prototype={}
A.dj.prototype={}
A.aQ.prototype={
i(a){return A.dD(v.typeUniverse,this,a)},
W(a){return A.l3(v.typeUniverse,this,a)}}
A.eu.prototype={}
A.i0.prototype={
u(a){return A.ao(this.a,null)}}
A.er.prototype={
u(a){return this.a}}
A.cz.prototype={$ibe:1}
A.fN.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:8}
A.fM.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:37}
A.fO.prototype={
$0(){this.a.$0()},
$S:9}
A.fP.prototype={
$0(){this.a.$0()},
$S:9}
A.hY.prototype={
eC(a,b){if(self.setTimeout!=null)self.setTimeout(A.cE(new A.hZ(this,b),0),a)
else throw A.h(A.bT("`setTimeout()` not found."))}}
A.hZ.prototype={
$0(){this.b.$0()},
$S:0}
A.el.prototype={}
A.ia.prototype={
$1(a){return this.a.$2(0,a)},
$S:6}
A.ib.prototype={
$2(a,b){this.a.$2(1,new A.cL(a,t.l.a(b)))},
$S:26}
A.iA.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:27}
A.ax.prototype={
u(a){return A.y(this.a)},
$iP:1,
gb0(){return this.b}}
A.ep.prototype={
dX(a){var s=this.a
if((s.a&30)!==0)throw A.h(A.aE("Future already completed"))
s.bn(A.og(a,null))}}
A.dc.prototype={}
A.bg.prototype={
hD(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.bB(s,t.al.a(this.d),a.a,t.y,t.K)},
hq(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.C.b(q))p=l.fQ(l,q,m,a.b,o,n,t.l)
else p=l.bB(l,t.w.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.k.b(A.al(s))){if((r.c&1)!==0)throw A.h(A.aw("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.h(A.aw("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.M.prototype={
cA(a,b,c){var s,r,q,p=this.$ti
p.W(c).i("1/(2)").a(a)
s=$.F
if(s===B.i){if(b!=null&&!t.C.b(b)&&!t.w.b(b))throw A.h(A.ki(b,"onError",u.c))}else{r=p.c
a=s.bz(s,c.i("@<0/>").W(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.oC(b,s)}q=new A.M(s,c.i("M<0>"))
r=b==null?1:3
this.bm(new A.bg(q,r,a,b,p.i("@<1>").W(c).i("bg<1,2>")))
return q},
dD(a,b,c){var s,r=this.$ti
r.W(c).i("1/(2)").a(a)
s=new A.M($.F,c.i("M<0>"))
this.bm(new A.bg(s,19,a,b,r.i("@<1>").W(c).i("bg<1,2>")))
return s},
cC(a){var s,r,q
t.fO.a(a)
s=this.$ti
r=$.F
q=new A.M(r,s)
if(r!==B.i)a=r.by(r,a,t.z)
this.bm(new A.bg(q,8,a,null,s.i("bg<1,1>")))
return q},
fR(a){this.a=this.a&1|16
this.c=a},
bo(a){this.a=a.a&30|this.a&1
this.c=a.c},
bm(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bm(a)
return}r.bo(s)}q=r.b
q.b5(q,new A.hq(r,a))}},
dj(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.dj(a)
return}m.bo(n)}l.a=m.bA(a)
s=m.b
s.b5(s,new A.hu(l,m))}},
b3(){var s=t.F.a(this.c)
this.c=null
return this.bA(s)},
bA(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
cW(a){var s,r=this
r.$ti.c.a(a)
s=r.b3()
r.a=8
r.c=a
A.bX(r,s)},
eX(a){var s=this.b3()
this.bo(a)
A.bX(this,s)},
bp(a){var s=this.b3()
this.fR(a)
A.bX(this,s)},
eW(a,b){A.aV(a)
t.l.a(b)
this.bp(new A.ax(a,b))},
bU(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("ay<1>").b(a)){this.cT(a)
return}this.eS(a)},
eS(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.b5(s,new A.hs(r,a))},
cT(a){A.jD(this.$ti.i("ay<1>").a(a),this,!1)
return},
bn(a){var s
this.a^=2
s=this.b
s.b5(s,new A.hr(this,a))},
$iay:1}
A.hq.prototype={
$0(){A.bX(this.a,this.b)},
$S:0}
A.hu.prototype={
$0(){A.bX(this.b,this.a.a)},
$S:0}
A.ht.prototype={
$0(){A.jD(this.a.a,this.b,!0)},
$S:0}
A.hs.prototype={
$0(){this.a.cW(this.b)},
$S:0}
A.hr.prototype={
$0(){this.a.bp(this.b)},
$S:0}
A.hx.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bC(p,t.fO.a(q.d),t.z)}catch(o){s=A.al(o)
r=A.bo(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.jb(q)
n=k.a
n.c=new A.ax(q,p)
q=n}q.b=!0
return}if(j instanceof A.M&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.M){m=k.b.a
l=new A.M(m.b,m.$ti)
j.cA(new A.hy(l,m),new A.hz(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.hy.prototype={
$1(a){this.a.eX(this.b)},
$S:8}
A.hz.prototype={
$2(a,b){A.aV(a)
t.l.a(b)
this.a.bp(new A.ax(a,b))},
$S:39}
A.hw.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.bB(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.al(k)
r=A.bo(k)
q=s
p=r
if(p==null)p=A.jb(q)
o=this.a
o.c=new A.ax(q,p)
o.b=!0}},
$S:0}
A.hv.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.hD(s)&&p.a.e!=null){p.c=p.a.hq(s)
p.b=!1}}catch(o){r=A.al(o)
q=A.bo(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.jb(p)
m=l.b
m.c=new A.ax(p,n)
p=m}p.b=!0}},
$S:0}
A.em.prototype={}
A.d8.prototype={
gm(a){var s={},r=new A.M($.F,t.fJ)
s.a=0
this.ea(new A.fy(s,this),!0,new A.fz(s,r),r.geV())
return r}}
A.fy.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.i("~(1)")}}
A.fz.prototype={
$0(){var s=this.b,r=s.$ti,q=r.i("1/").a(this.a.a),p=s.b3()
r.c.a(q)
s.a=8
s.c=q
A.bX(s,p)},
$S:0}
A.dx.prototype={
gfC(){var s,r=this
if((r.b&8)===0)return A.o(r).i("aS<1>?").a(r.a)
s=A.o(r)
return s.i("aS<1>?").a(s.i("dy<1>").a(r.a).gci())},
d_(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.aS(A.o(q).i("aS<1>"))
return A.o(q).i("aS<1>").a(s)}r=A.o(q)
s=r.i("dy<1>").a(q.a).gci()
return r.i("aS<1>").a(s)},
gdz(){var s=this.a
if((this.b&8)!==0)s=t.fv.a(s).gci()
return A.o(this).i("cq<1>").a(s)},
cS(){if((this.b&4)!==0)return new A.by("Cannot add event after closing")
return new A.by("Cannot add event while adding a stream")},
cZ(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.k7():new A.M($.F,t.U)
return s},
cl(){var s=this,r=s.b
if((r&4)!==0)return s.cZ()
if(r>=4)throw A.h(s.cS())
r=s.b=r|4
if((r&1)!==0)s.c9()
else if((r&3)===0)s.d_().l(0,B.z)
return s.cZ()},
fV(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.o(i)
h.i("~(1)?").a(a)
t.g5.a(c)
if((i.b&3)!==0)throw A.h(A.aE("Stream has already been listened to."))
s=h.c
r=$.F
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.bz(r,t.a7.W(s).i("1(2)").a(a),o,s)
A.nj(r,b)
n=c==null?A.oS():c
m=t.O
l=new A.cq(i,s,r.by(r,m.a(n),o),r,q|p,h.i("cq<1>"))
k=i.gfC()
if(((i.b|=1)&8)!==0){j=h.i("dy<1>").a(i.a)
j.sci(l)
j.hN()}else i.a=l
l.fS(k)
h=m.a(new A.hV(i))
s=l.e
l.e=s|64
h.$0()
l.e&=4294967231
l.cV((s&4)!==0)
return l},
fI(a){var s,r,q,p,o,n,m,l,k=this,j=A.o(k)
j.i("ec<1>").a(a)
s=null
if((k.b&8)!==0)s=j.i("dy<1>").a(k.a).i0()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.M)s=q}catch(n){p=A.al(n)
o=A.bo(n)
m=new A.M($.F,t.U)
j=A.aV(p)
l=t.l.a(o)
m.bn(new A.ax(j,l))
s=m}else s=s.cC(r)
j=new A.hU(k)
if(s!=null)s=s.cC(j)
else j.$0()
return s},
$ikF:1,
$ikY:1,
$ibW:1,
$ifw:1}
A.hV.prototype={
$0(){A.jU(this.a.d)},
$S:0}
A.hU.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.bU(null)},
$S:0}
A.en.prototype={
c8(a){var s=this.$ti
s.c.a(a)
this.gdz().cR(new A.bV(a,s.i("bV<1>")))},
c9(){this.gdz().cR(B.z)}}
A.co.prototype={}
A.cp.prototype={
gZ(a){return(A.d3(this.a)^892482866)>>>0},
G(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.cp&&b.a===this.a}}
A.cq.prototype={
de(){return this.w.fI(this)},
df(){var s=this.w,r=A.o(s)
r.i("ec<1>").a(this)
if((s.b&8)!==0)r.i("dy<1>").a(s.a).i4()
A.jU(s.e)},
dg(){var s=this.w,r=A.o(s)
r.i("ec<1>").a(this)
if((s.b&8)!==0)r.i("dy<1>").a(s.a).hN()
A.jU(s.f)}}
A.dd.prototype={
fS(a){var s=this
A.o(s).i("aS<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e|=128
a.bP(s)}},
df(){},
dg(){},
de(){return null},
cR(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.aS(A.o(r).i("aS<1>"))
q.l(0,a)
s=r.e
if((s&128)===0){s|=128
r.e=s
if(s<256)q.bP(r)}},
c8(a){var s,r=this,q=A.o(r).c
q.a(a)
s=r.e
r.e=s|64
r.d.hP(r.a,a,q)
r.e&=4294967231
r.cV((s&4)!==0)},
c9(){var s,r=this,q=new A.fQ(r),p=r.e|=8
if((p&128)!==0){s=r.r
if(s.a===1)s.a=3}if((p&64)===0)r.r=null
p=r.f=r.de()
r.e|=16
if(p!=null&&p!==$.k7())p.cC(q)
else q.$0()},
cV(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=p&4294967167
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p&=4294967291
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=p^64
if(r)q.df()
else q.dg()
p=q.e&=4294967231}if((p&128)!==0&&p<256)q.r.bP(q)},
$iec:1,
$ibW:1}
A.fQ.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=r|74
s.d.hO(s.c)
s.e&=4294967231},
$S:0}
A.dz.prototype={
ea(a,b,c,d){var s=this.$ti
s.i("~(1)?").a(a)
t.g5.a(c)
return this.a.fV(s.i("~(1)?").a(a),d,c,b===!0)},
hA(a){return this.ea(a,null,null,null)}}
A.bC.prototype={
sbc(a){this.a=t.ev.a(a)},
gbc(){return this.a}}
A.bV.prototype={
ed(a){this.$ti.i("bW<1>").a(a).c8(this.b)}}
A.eq.prototype={
ed(a){a.c9()},
gbc(){return null},
sbc(a){throw A.h(A.aE("No events after a done."))},
$ibC:1}
A.aS.prototype={
bP(a){var s,r=this
r.$ti.i("bW<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.pm(new A.hR(r,a))
r.a=1},
l(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sbc(b)
s.c=b}}}
A.hR.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.i("bW<1>").a(this.b)
r=p.b
q=r.gbc()
p.b=q
if(q==null)p.c=null
r.ed(s)},
$S:0}
A.eA.prototype={}
A.fK.prototype={
hO(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.bC(o,a,t.H)
return q}catch(p){s=A.al(p)
r=A.bo(p)
o.b2(o,s,r)}},
hP(a,b,c){var s,r,q,p,o=this
c.i("~(0)").a(a)
c.a(b)
try{q=o.bB(o,a,b,t.H,c)
return q}catch(p){s=A.al(p)
r=A.bo(p)
o.b2(o,s,r)}},
h4(a,b){return new A.fL(this,this.by(this,b.i("0()").a(a),b),b)},
h(a,b){var s
while(!1){s=null.gi3(null).h(0,b)
return s}return null},
b2(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.oE(b,c)
return}r=s.gcD()
q=r.gi_()
p=$.F
try{$.F=q
s.hp(r,r.gc3(),a,b,c)
$.F=p}catch(m){o=A.al(m)
n=A.bo(m)
$.F=p
l=b===o?c:n
q.b2(r,o,l)}},
bC(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.F
if(r===a)return b.$0()
s=r
$.F=a
try{r=b.$0()
return r}finally{$.F=s}q=null.gcD()
return null.i1(q,q.gc3(),a,b)},
bB(a,b,c,d,e){var s,r,q
d.i("@<0>").W(e).i("1(2)").a(b)
e.a(c)
r=$.F
if(r===a)return b.$1(c)
s=r
$.F=a
try{r=b.$1(c)
return r}finally{$.F=s}q=null.gcD()
return null.hp(q,q.gc3(),a,b,c)},
fQ(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").W(f).W(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.F
if(r===a)return b.$2(c,d)
s=r
$.F=a
try{r=b.$2(c,d)
return r}finally{$.F=s}q=null.gcD()
return null.i2(q,q.gc3(),a,b,c,d)},
by(a,b,c){c.i("0()").a(b)
return b},
bz(a,b,c,d){c.i("@<0>").W(d).i("1(2)").a(b)
return b},
c6(a,b,c,d,e){c.i("@<0>").W(d).W(e).i("1(2,3)").a(b)
return b},
f6(a,b,c){return null},
b5(a,b){A.jT(a,t.O.a(b))
return}}
A.fL.prototype={
$0(){var s=this.a
return s.bC(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.im.prototype={
$0(){A.my(this.a,this.b)},
$S:0}
A.bi.prototype={
gH(a){var s=this,r=new A.bj(s,s.r,A.o(s).i("bj<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gM(a){return this.a===0},
b8(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.Q.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.Q.a(r[b])!=null}else return this.eZ(b)},
eZ(a){var s=this.d
if(s==null)return!1
return this.bw(s[this.bq(a)],a)>=0},
l(a,b){var s,r,q=this
A.o(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cQ(s==null?q.b=A.jF():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cQ(r==null?q.c=A.jF():r,b)}else return q.eO(b)},
eO(a){var s,r,q,p=this
A.o(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.jF()
r=p.bq(a)
q=s[r]
if(q==null)s[r]=[p.c2(a)]
else{if(p.bw(q,a)>=0)return!1
q.push(p.c2(a))}return!0},
B(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.dl(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.dl(s.c,b)
else return s.fK(b)},
fK(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.bq(a)
r=n[s]
q=o.bw(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.dH(p)
return!0},
j(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.c0()}},
cQ(a,b){A.o(this).c.a(b)
if(t.Q.a(a[b])!=null)return!1
a[b]=this.c2(b)
return!0},
dl(a,b){var s
if(a==null)return!1
s=t.Q.a(a[b])
if(s==null)return!1
this.dH(s)
delete a[b]
return!0},
c0(){this.r=this.r+1&1073741823},
c2(a){var s,r=this,q=new A.ey(A.o(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.c0()
return q},
dH(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.c0()},
bq(a){return J.av(a)&1073741823},
bw(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1}}
A.bY.prototype={
bq(a){return A.iP(a)&1073741823},
bw(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.ey.prototype={}
A.bj.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
v(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.h(A.aP(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iaa:1}
A.L.prototype={
gH(a){return new A.bO(a,this.gm(a),A.c8(a).i("bO<L.E>"))},
aL(a,b){return this.h(a,b)},
gM(a){return this.gm(a)===0},
gaP(a){return!this.gM(a)},
gab(a){if(this.gm(a)===0)throw A.h(A.aI())
return this.h(a,0)},
gaz(a){if(this.gm(a)===0)throw A.h(A.aI())
return this.h(a,this.gm(a)-1)},
gah(a){if(this.gm(a)===0)throw A.h(A.aI())
if(this.gm(a)>1)throw A.h(A.ji())
return this.h(a,0)},
aw(a,b){var s,r
A.c8(a).i("t(L.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gm(a))throw A.h(A.aP(a))}return!1},
ai(a,b,c,d){var s,r,q=A.c8(a)
q.i("L.E?").a(d)
s=d==null?q.i("L.E").a(d):d
A.bx(b,c,this.gm(a))
for(r=b;r<c;++r)this.p(a,r,s)},
u(a){return A.jj(a,"[","]")}}
A.x.prototype={
aO(a,b){var s,r,q,p=A.o(this)
p.i("~(x.K,x.V)").a(b)
for(s=this.gaj(),s=s.gH(s),p=p.i("x.V");s.v();){r=s.gD()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
a4(a,b){A.o(this).i("ai<x.K,x.V>").a(b).aO(0,new A.fb(this))},
ge0(){return this.gaj().eb(0,new A.fc(this),A.o(this).i("aJ<x.K,x.V>"))},
be(a,b){var s,r,q,p,o,n=this,m=A.o(n)
m.i("t(x.K,x.V)").a(b)
s=A.f([],m.i("w<x.K>"))
for(r=n.gaj(),r=r.gH(r),m=m.i("x.V");r.v();){q=r.gD()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.l(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.a4)(s),++o)n.B(0,s[o])},
gm(a){var s=this.gaj()
return s.gm(s)},
gM(a){var s=this.gaj()
return s.gM(s)},
gaP(a){var s=this.gaj()
return!s.gM(s)},
u(a){return A.kx(this)},
$iai:1}
A.fb.prototype={
$2(a,b){var s=this.a,r=A.o(s)
s.p(0,r.i("x.K").a(a),r.i("x.V").a(b))},
$S(){return A.o(this.a).i("~(x.K,x.V)")}}
A.fc.prototype={
$1(a){var s=this.a,r=A.o(s)
r.i("x.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("x.V").a(s)
return new A.aJ(a,s,r.i("aJ<x.K,x.V>"))},
$S(){return A.o(this.a).i("aJ<x.K,x.V>(x.K)")}}
A.fd.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.y(a)
r.a=(r.a+=s)+": "
s=A.y(b)
r.a+=s},
$S:43}
A.bb.prototype={
gM(a){return this.gm(this)===0},
a4(a,b){var s
A.o(this).i("m<1>").a(b)
for(s=b.gH(b);s.v();)this.l(0,s.gD())},
u(a){return A.jj(this,"{","}")},
$iq:1,
$im:1,
$ib_:1}
A.du.prototype={}
A.ew.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.fD(b):s}},
gm(a){return this.b==null?this.c.a:this.aT().length},
gM(a){return this.gm(0)===0},
gaP(a){return this.gm(0)>0},
gaj(){if(this.b==null){var s=this.c
return new A.X(s,A.o(s).i("X<1>"))}return new A.ex(this)},
p(a,b,c){var s,r,q=this
A.C(b)
if(q.b==null)q.c.p(0,b,c)
else if(q.aK(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.dI().p(0,b,c)},
a4(a,b){t.P.a(b).aO(0,new A.hJ(this))},
aK(a){if(this.b==null)return this.c.aK(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
B(a,b){if(this.b!=null&&!this.aK(b))return null
return this.dI().B(0,b)},
j(a){var s,r=this
if(r.b==null)r.c.j(0)
else{if(r.c!=null)B.a.j(r.aT())
r.a=r.b=null
s=t.z
r.c=A.Y(s,s)}},
aO(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.aO(0,b)
s=o.aT()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.id(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.h(A.aP(o))}},
aT(){var s=t.bF.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
dI(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.Y(t.N,t.z)
r=n.aT()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.p(0,o,n.h(0,o))}if(p===0)B.a.l(r,"")
else B.a.j(r)
n.a=n.b=null
return n.c=s},
fD(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.id(this.a[a])
return this.b[a]=s}}
A.hJ.prototype={
$2(a,b){this.a.p(0,A.C(a),b)},
$S:74}
A.ex.prototype={
gm(a){return this.a.gm(0)},
aL(a,b){var s=this.a
if(s.b==null)s=s.gaj().aL(0,b)
else{s=s.aT()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gH(a){var s=this.a
if(s.b==null){s=s.gaj()
s=s.gH(s)}else{s=s.aT()
s=new J.bJ(s,s.length,A.a3(s).i("bJ<1>"))}return s}}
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
A.dM.prototype={}
A.dO.prototype={}
A.dY.prototype={
dZ(a,b){var s=A.oy(a,this.ghf().a)
return s},
ghf(){return B.a7}}
A.f4.prototype={}
A.eE.prototype={
cX(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bx(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.nJ(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.nI(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.bW(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.nK(o)
l.b=0
throw A.h(A.H(m,a,p+l.c))}return n},
bW(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.c.S(b+c,2)
r=q.bW(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.bW(a,s,c,d)}return q.h9(a,b,c,d)},
h9(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.cl(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.d4(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.d4(h)
e.a+=p
break
case 65:p=A.d4(h)
e.a+=p;--d
break
default:p=A.d4(h)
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
p=A.d4(a[l])
e.a+=p}else{p=A.ed(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.d4(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.h6.prototype={
u(a){return this.f5()}}
A.P.prototype={
gb0(){return A.mW(this)}}
A.cH.prototype={
u(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.eU(s)
return"Assertion failed"}}
A.be.prototype={}
A.aY.prototype={
gbZ(){return"Invalid argument"+(!this.a?"(s)":"")},
gbY(){return""},
u(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.y(p),n=s.gbZ()+q+o
if(!s.a)return n
return n+s.gbY()+": "+A.eU(s.gcr())},
gcr(){return this.b}}
A.ba.prototype={
gcr(){return A.l8(this.b)},
gbZ(){return"RangeError"},
gbY(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.y(q):""
else if(q==null)s=": Not greater than or equal to "+A.y(r)
else if(q>r)s=": Not in inclusive range "+A.y(r)+".."+A.y(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.y(r)
return s}}
A.dQ.prototype={
gcr(){return A.j(this.b)},
gbZ(){return"RangeError"},
gbY(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$iba:1,
gm(a){return this.f}}
A.d9.prototype={
u(a){return"Unsupported operation: "+this.a}}
A.eh.prototype={
u(a){return"UnimplementedError: "+this.a}}
A.by.prototype={
u(a){return"Bad state: "+this.a}}
A.dN.prototype={
u(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.eU(s)+"."}}
A.e4.prototype={
u(a){return"Out of Memory"},
gb0(){return null},
$iP:1}
A.d7.prototype={
u(a){return"Stack Overflow"},
gb0(){return null},
$iP:1}
A.h7.prototype={
u(a){return"Exception: "+this.a}}
A.a1.prototype={
u(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.p.bR(e,0,75)+"..."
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
k=""}return g+l+B.p.bR(e,i,j)+k+"\n"+B.p.ac(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.y(f)+")"):g}}
A.m.prototype={
eb(a,b,c){var s=A.o(this)
return A.mP(this,s.W(c).i("1(m.E)").a(b),s.i("m.E"),c)},
aw(a,b){var s
A.o(this).i("t(m.E)").a(b)
for(s=this.gH(this);s.v();)if(b.$1(s.gD()))return!0
return!1},
gm(a){var s,r=this.gH(this)
for(s=0;r.v();)++s
return s},
gM(a){return!this.gH(this).v()},
gaP(a){return!this.gM(this)},
gab(a){var s=this.gH(this)
if(!s.v())throw A.h(A.aI())
return s.gD()},
gaz(a){var s,r=this.gH(this)
if(!r.v())throw A.h(A.aI())
do s=r.gD()
while(r.v())
return s},
gah(a){var s,r=this.gH(this)
if(!r.v())throw A.h(A.aI())
s=r.gD()
if(r.v())throw A.h(A.ji())
return s},
aL(a,b){var s,r
A.ju(b,"index")
s=this.gH(this)
for(r=b;s.v();){if(r===0)return s.gD();--r}throw A.h(A.kr(b,b-r,this,"index"))},
u(a){return A.mB(this,"(",")")}}
A.aJ.prototype={
u(a){return"MapEntry("+A.y(this.a)+": "+A.y(this.b)+")"}}
A.a2.prototype={
gZ(a){return A.e.prototype.gZ.call(this,0)},
u(a){return"null"}}
A.e.prototype={$ie:1,
G(a,b){return this===b},
gZ(a){return A.d3(this)},
u(a){return"Instance of '"+A.e6(this)+"'"},
ga_(a){return A.iF(this)},
toString(){return this.u(this)}}
A.eB.prototype={
u(a){return""},
$iaD:1}
A.fx.prototype={
gcp(){var s,r=this.b
if(r==null)r=$.jt.$0()
s=r-this.a
if($.k9()===1e6)return s
return s*1000}}
A.cl.prototype={
gm(a){return this.a.length},
u(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.fj.prototype={
u(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.eZ.prototype={
$2(a,b){var s=t.g
this.a.cA(new A.eX(s.a(a)),new A.eY(s.a(b)),t.X)},
$S:85}
A.eX.prototype={
$1(a){var s=this.a
s.call(s,a)
return a},
$S:18}
A.eY.prototype={
$2(a,b){var s=A.o_(A.aV(a),t.l.a(b)),r=this.a
r.call(r,s)
return s},
$S:19}
A.iQ.prototype={
$1(a){var s=this.a,r=s.$ti
a=r.i("1/?").a(this.b.i("0/?").a(a))
s=s.a
if((s.a&30)!==0)A.z(A.aE("Future already completed"))
s.bU(r.i("1/").a(a))
return null},
$S:6}
A.iR.prototype={
$1(a){if(a==null)return this.a.dX(new A.fj(a===undefined))
return this.a.dX(a)},
$S:6}
A.f_.prototype={
h8(a,b,c,d){var s
t.L.a(a)
s=A.jr(32768)
this.hd(A.jf(a,B.o,null,null),s,b,!0,!0)
return s.bg()},
hd(a,b,c,d,e){return A.oZ(b,c,new A.f0(a,!0,!0))}}
A.f0.prototype={
$1(a){return B.P.hc(this.a,a,this.c,this.b)},
$S:20}
A.hA.prototype={
he(a,b,c,d,e){var s,r,q=d==null?e:d,p=a.a
a.a=B.o
s=e||q
try{r=A.lG("gzip",e,q,new A.hC(this,a,b,e,!1,s))
return r}finally{a.sdS(p)}},
hc(a,b,c,d){return this.he(a,b,!1,c,d)},
f0(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=0
for(;;){s=a.c
r=a.d
r===$&&A.G()
if(!(s<r))break
r={}
if(!this.fH(a,e)){if(j!==0)return!1
a.c=s
return B.Q.hb(a,b,!1,c)}q=b.gm(b)
s=r.a=0
if(c){p=new A.ea(new A.ej(b),new Uint8Array(65536),B.o)
p.shW(new A.hB(r))}else p=null
o=p==null
n=o?b:p
m=new A.dR(a,n,!0)
m.d7()
if(!o)p.bt()
if(!m.f)return!1
o=a.b
if((o==null?s:o.length-a.c)<8)return!1
l=a.bd()
k=a.bd()
b.e4()
if(B.c.P(b.gm(b)-q,4294967296)!==k)return!1
if(c&&r.a!==l)throw A.h(A.j8("Invalid gzip checksum"));++j}return j!==0},
fH(a,b){var s,r,q,p,o,n,m,l,k,j,i
if(a.gm(0)<10)return!1
s=a.c
if(a.bJ()!==35615)return!1
if(a.ap()!==8)return!1
r=a.ap()
if(b&&(r&224)!==0)return!1
a.bd()
a.ap()
a.ap()
if((r&4)!==0){if(a.gm(0)<2)return!1
q=a.bJ()
if(a.gm(0)<q)return!1
a.ee(q)}if((r&8)!==0)if(!this.du(a))return!1
if((r&16)!==0)if(!this.du(a))return!1
if((r&2)!==0){if(a.gm(0)<2)return!1
if(b){p=a.bJ()
o=a.bQ(a.c-s-2,s)
n=0
for(;;){m=o.c
l=o.d
l===$&&A.G()
if(!(m<l))break
l=o.b
k=l==null
if((k?0:l.length-m)<8192)j=k?0:l.length-m
else j=8192
i=o.bQ(j,m)
m=o.c
l=i.b
o.c=m+(l==null?0:l.length-i.c)
n=A.lE(i.hQ(),n)}if((n&65535)!==p)throw A.h(A.j8("Invalid gzip header checksum"))}else a.bJ()}return!0},
du(a){var s,r
for(;;){s=a.c
r=a.d
r===$&&A.G()
if(!(s<r))break
r=a.b
r.toString
a.c=s+1
if(!(s>=0&&s<r.length))return A.a(r,s)
if(r[s]===0)return!0}return!1}}
A.hC.prototype={
$0(){var s=this
return s.a.f0(s.b,s.c,s.d,s.e,s.f)},
$S:12}
A.hB.prototype={
$1(a){var s=this.a
return s.a=A.lE(a,s.a)},
$S:22}
A.f1.prototype={
eA(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.h(B.S)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.h(B.a3)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.h(B.a1)
j=B.c.aa(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.fJ.prototype={}
A.i6.prototype={
hb(a,b,c,d){var s,r=d,q=a.a
a.a=B.t
try{s=A.lG("zlib",d,r,new A.i7(this,a,b,d,!1))
return s}finally{a.sdS(q)}},
eD(a,b,c,d){var s,r,q,p,o,n,m,l=a.c,k=a.d
k===$&&A.G()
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
if(B.c.P(q*256+p,31)!==0)return!1
if((p>>>5&1)!==0){a.bd()
return!1}l=new A.bR(new Uint8Array(32768),B.o)
o=new A.dR(a,l,!0)
o.d7()
n=o.c.bg()
if(!o.f){b.ag(n)
return!1}l=a.b
if((l==null?0:l.length-a.c)<4){b.ag(n)
return!1}m=a.bd()
if(c)if(m!==A.p3(n)){b.ag(n)
throw A.h(A.j8("Invalid zlib checksum"))}break A}if(n!=null)b.ag(n)
return!0}}
A.i7.prototype={
$0(){var s=this
return s.a.eD(s.b,s.c,s.d,s.e)},
$S:12}
A.ej.prototype={
l(a,b){t.L.a(b)
this.a.ag(b)
this.b=this.b+b.length},
$ifw:1}
A.dR.prototype={
gam(){var s=this.a
if(s==null)return s
s.d===$&&A.G()
return s},
d7(){var s,r,q,p=this
p.w=p.r=0
if(p.gam()==null)return
s=p.c
if(!(s instanceof A.bR)){p.d=s
p.c=A.jr(32768)}try{for(;;){r=p.gam()
q=r.c
r=r.d
r===$&&A.G()
if(!(q<r))break
if(!p.fq())return
p.d8(32768)}}finally{p.d8(0)
p.c=s
p.d=null}},
d8(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.bl.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bg()
o.ag(A.b0(q,0,r))
p=A.jr(2097152)
p.ag(A.b0(q,r,null))
this.c=p},
fq(){var s,r,q,p=this,o=p.gam()
if(o!=null){s=o.c
r=o.d
r===$&&A.G()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.ad(3)
s=(q&1)===0
switch(B.c.I(q,1)){case 0:if(p.fB()===-1)return!1
break
case 1:if(p.cY($.lO(),$.lN())===-1)return!1
break
case 2:if(p.fs()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
ad(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.w,s<a){s=o.gam()
r=s.c
s=s.d
s===$&&A.G()
if(r>=s)return-1
s=o.gam()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.r
r=o.w
o.r=(s|B.c.aa(q,r))>>>0
o.w=r+8}r=o.r
p=B.c.ds(1,a)
o.r=B.c.ca(r,a)
o.w=s-a
return(r&p-1)>>>0},
c5(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.G()
s=a.b
while(m.w<s){r=m.gam()
q=r.c
r=r.d
r===$&&A.G()
if(q>=r)break
r=m.gam()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.r
q=m.w
m.r=(r|B.c.aa(p,q))>>>0
m.w=q+8}r=m.r
q=(r&B.c.aa(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.w)return-1
m.r=B.c.ca(r,n)
m.w-=n
return o&65535},
fB(){var s,r,q=this
q.w=q.r=0
s=q.ad(16)
if(s!==(q.ad(16)^65535)>>>0)return-1
if(s>q.gam().gm(0))return-1
r=q.gam().ee(s)
q.c.bM(r)
return 0},
fs(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.ad(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.ad(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.ad(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.ad(3)
if(o===-1)return-1
n=B.ab[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.dB(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.cb(B.d.gan(l),0,f)
j=J.cb(B.d.gan(l),f,s)
if(g.fi(n,m,l)===-1)return-1
i=g.dA(k)
n=i==null
h=n?null:g.dA(j)
if(n||h==null)return-1
return g.cY(i,h)},
dB(a,b){var s,r
t.L.a(a)
try{s=A.je(a,b)
return s}catch(r){if(A.al(r) instanceof A.a1)throw r
else throw r}},
dA(a){return this.dB(a,!1)},
cY(a,b){var s,r,q,p,o,n,m,l,k,j=this
for(;;){s=j.c5(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){j.c.bL(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.D,r)
q=j.ad(B.D[r])
if(q<0)return-1
if(!(r<29))return A.a(B.C,r)
p=B.C[r]
o=j.c5(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.A,o)
n=j.ad(B.A[o])
if(n<0)return-1
m=B.ad[o]+n
if(m>=1){l=j.c
l=m>l.gm(l)}else l=!0
if(l)return-1
j.c.bK(m,p+q)}while(p=j.w,p>=8){j.w=p-8
p=j.gam()
l=p.c
if(1>=l)p.c=0
else{k=p.d
k===$&&A.G()
if(1<=l-k)p.c=k
else p.c=l-1}}return 0},
fi(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.c5(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.ad(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.ad(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.ad(7)
if(o===-1)return-1
o+=11
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
default:if(q<0||q>15)return-1
l=r+1
c.$flags&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=q
r=l
s=q
break}}return 0}}
A.dZ.prototype={
bl(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.h(A.ja("The decoded data is larger than the "+s+" bytes allowed"))}},
gm(a){return this.b.b},
e4(){return null},
bL(a){this.bl(1)
this.b.bL(a)},
aZ(a,b){t.L.a(a)
this.bl(a.length)
this.b.aZ(a,b)},
ag(a){return this.aZ(a,null)},
bM(a){this.bl(a.gm(0))
this.b.bM(a)},
bK(a,b){this.bl(b)
this.b.bK(a,b)},
aC(a,b){return this.b.aC(a,b)},
bj(a){return this.aC(a,null)}}
A.cd.prototype={}
A.cG.prototype={}
A.dI.prototype={}
A.cI.prototype={
f5(){return"ByteOrder."+this.b}}
A.ea.prototype={
gm(a){return this.c},
aZ(a,b){var s
t.L.a(a)
s=A.b0(a,0,a.length)
this.bX(s)},
ag(a){return this.aZ(a,null)},
bL(a){var s,r,q,p=this
if(p.r!=null)p.bX(new Uint8Array(A.ae(A.f([a],t.t))))
else{++p.c
s=p.e
r=p.f
q=r+1
p.f=q
s.$flags&2&&A.c(s)
if(!(r>=0&&r<65536))return A.a(s,r)
s[r]=a
if(q===65536)p.bt()}},
bM(a){var s,r,q,p=a.c,o=new Uint8Array(65536)
try{for(;;){r=a.c
q=a.d
q===$&&A.G()
if(!(r<q))break
s=a.hK(o,0,J.aH(o))
r=s
if(typeof r!=="number")return r.hY()
if(r<=0)break
this.bX(A.b0(o,0,s))}}finally{a.c=A.j(p)}},
bX(a){var s,r,q,p,o,n,m=this,l=a.length
if(l===0)return
m.c+=l
s=m.r
if(s!=null)s.$1(a)
if(l>=65536){m.bt()
for(s=m.b,r=0;r<l;r=q){q=r+65536
s.l(0,new Uint8Array(A.ae(A.b0(a,r,q<l?q:l))))}return}for(s=m.e,r=0;r<l;){p=m.f
o=65536-p
n=l-r
if(o>n)o=n
B.d.R(s,p,p+o,a,r)
r+=o
if((m.f+=o)===65536)m.bt()}},
bt(){var s=this,r=s.f
if(r===0)return
s.b.l(0,new Uint8Array(A.ae(A.b0(s.e,0,r))))
s.f=0},
aC(a,b){return A.z(A.bT("a streamed result cannot be read back"))},
bj(a){return this.aC(a,null)},
shW(a){this.r=t.cy.a(a)}}
A.h4.prototype={}
A.dS.prototype={
gm(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s,r
A.j(b)
s=this.b
r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bQ(a,b){var s,r=this,q=r.b
if(q==null)return A.jf(A.f([],t.t),B.o,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.G()
a=s-b}return A.jf(q,r.a,a,b)},
ap(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
hK(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.d.R(a,b,b+q,p,r)
this.c+=q
return q},
hQ(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gm(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.h(A.ar(q,0,r,"position",null))
return J.cb(B.d.gan(n),o.b.byteOffset+o.c,s)}}
A.dT.prototype={
bJ(){var s=this.ap(),r=this.ap()
if(this.a===B.t)return(s<<8|r)>>>0
return(r<<8|s)>>>0},
bd(){var s=this,r=s.ap(),q=s.ap(),p=s.ap(),o=s.ap()
if(s.a===B.t)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
ee(a){var s=this,r=s.bQ(a,s.c)
s.c=s.c+r.gm(0)
return r},
sdS(a){this.a=t.fA.a(a)}}
A.bR.prototype={
e4(){},
bg(){return J.cb(B.d.gan(this.c),this.c.byteOffset,this.b)},
bL(a){var s,r,q=this
if(q.b===q.c.length)q.f9()
s=q.c
r=q.b++
s.$flags&2&&A.c(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
aZ(a,b){var s,r,q,p,o=this
t.L.a(a)
b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.bv(r-p)
B.d.A(q,s,r,a)
o.b+=b},
ag(a){return this.aZ(a,null)},
bM(a){var s,r,q,p,o,n,m=this
for(;;){s=m.b
r=a.b
q=r==null
p=q?0:r.length-a.c
o=m.c
n=o.length
if(!(s+p>n))break
m.bv(s+(q?0:r.length-a.c)-n)}if(!q)B.d.R(o,s,s+a.gm(0),r,a.c)
m.b=m.b+a.gm(0)},
bK(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.bv(r-p)
o=s-a
if(a>=b)B.d.R(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.c(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
aC(a,b){var s=this
if(a<0)a=s.b+a
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.cb(B.d.gan(s.c),s.c.byteOffset+a,b-a)},
bj(a){return this.aC(a,null)},
bv(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.d.A(s,0,q,r)
this.c=s},
f9(){return this.bv(null)},
gm(a){return this.b}}
A.bw.prototype={
bK(a,b){var s,r=this
for(s=-a;b>a;){r.ag(r.bj(s))
b-=a}if(b===a)r.ag(r.bj(s))
else r.ag(r.aC(s,b-a))},
bg(){return this.aC(0,this.gm(this))}}
A.ez.prototype={}
A.eS.prototype={
e6(a,b){var s,r,q
if(b<=0)return!1
s=this.y.h(0,a)
if(s!=null&&s.a>=b)return!0
r=this.CW.h(0,a)
if(r!=null)if(!(r.w&&b===1&&r.y>=1))q=r.x&&r.f===b&&r.y>=b
else q=!0
else q=!1
return q},
eq(a){var s=a==null||a.length===0?null:a
if(s==this.a)return
this.cm()
this.a=s},
cI(){this.dx=0
if(this.db.length>65536)this.db=new Uint8Array(65536)},
ej(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k=this
k.ch=k.ay=0
s=g*d*4
if(c<0||c>=f||a.length<s)return!1
r=new A.N(b,c)
q=k.x
p=q.B(0,r)
if(p!=null){++k.ax
q.p(0,r,p)
q=p.a
o=q.length
n=p.b
if(k.f1(q,0,o,n,a,s)){if(k.r){m=p.d
if(m===0&&p.e===0){l=A.mn(p.c,q,0,o,n)
q=p.d=l.a
p.e=l.b}else q=m
k.ay=q
k.ch=p.e}return!0}k.b4(r)}return!1},
cL(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m,l,k,j,i=this,h=a0*c*4
if(b<0||b>=g||f.length<h)return new A.cy([0,0,0,0,0])
s=h+B.c.S(h,255)+16
r=e.hk(s)
if(h>0)$.j2()
q=A.mN(f,h,r,e.a,h)
p=q<0||q>=h
if(p){o=h
n=f}else{o=q
n=r}if(i.r){m=A.ml(n,o,p)
l=m.a
k=m.b
j=m.c}else{l=A.kj(n,0,o)
k=0
j=0}i.ay=k
i.ch=j
i.fF(n,l,k,j,p,o,new A.N(a,b),0,g)
e.hL(s)
return new A.cy([o,l,0,k,j])},
hg(a){var s,r=this.CW.B(0,a)
if(r!=null)try{r.c.cl()}catch(s){}return!1},
hm(a){var s,r,q,p,o=this
o.as.B(0,a)
o.Q.B(0,a)
o.z.B(0,a)
s=o.y.B(0,a)
if(s==null)return
for(r=s.gH(s),q=o.x;r.v();){p=q.B(0,new A.N(a,r.gD()))
if(p!=null)o.at=o.at-p.a.length}},
cm(){var s,r,q,p
for(r=this.CW,q=new A.aB(r,r.r,r.e,A.o(r).i("aB<2>"));q.v();){s=q.d
try{s.c.cl()}catch(p){}}r.j(0)},
dU(){var s=this
s.x.j(0)
s.y.j(0)
s.z.j(0)
s.Q.j(0)
s.as.j(0)
s.at=0
s.cI()},
f2(a,b,c,d,e,f,g){var s
$.j2()
if(g!=null&&A.kj(a,b,c)!==g)return!1
if(d){if(c!==f)return!1
B.d.R(e,0,f,a,b)
return!0}try{A.mO(a,b,c,e,f)
return!0}catch(s){if(A.al(s) instanceof A.a1)return!1
else throw s}},
f1(a,b,c,d,e,f){return this.f2(a,b,c,d,e,f,null)},
fF(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m,l,k=this,j=k.b
if(j<=0||f>j)return
s=g.a
if(i>0)k.Q.p(0,s,i)
k.b4(g)
j=k.y
r=j.h(0,s)
q=r==null?null:r.a
if(q==null)q=0
p=k.z
o=p.h(0,s)
if(o==null)o=0
k.cg(s,q+1,o+f)
if(k.as.b8(0,s)){k.f7(f)
if(k.at+f>k.b)return}else k.d9(f,s)
n=new Uint8Array(f)
B.d.R(n,0,f,a,h);++k.ax
k.x.p(0,g,new A.ez(n,e,b,c,d))
m=j.h(0,s)
if(m==null){m=A.jn(t.S)
j.p(0,s,m)}m.l(0,g.b)
k.at+=f
j=p.h(0,s)
l=(j==null?0:j)+f
p.p(0,s,l)
k.cg(s,m.a,l)},
cg(a,b,c){var s,r,q=this,p=q.Q.h(0,a)
if(p==null)p=0
if(p>0&&b>=1&&b<p){s=B.c.a3(c*p,b)
r=q.b
if(s>(b===1?B.c.S(r*5,4):r)){q.as.l(0,a)
return}}q.as.B(0,a)},
f7(a){var s,r,q,p,o,n=this,m=n.y,l=n.as,k=A.o(l),j=k.i("bj<1>")
k=k.c
for(;;){if(!(n.at+a>n.b&&l.a!==0))break
r=new A.bj(l,l.r,j)
r.c=l.e
for(;;){if(!r.v()){s=null
break}q=r.d
s=q==null?k.a(q):q
p=m.h(0,s)
if(p!=null&&p.a!==0)break}if(s==null){l.j(0)
break}r=m.h(0,s)
o=r.e
if(o==null)A.z(A.aE("No elements"))
n.b4(new A.N(s,A.o(r).c.a(o.a)))}},
d9(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.x,r=A.o(s).i("X<1>"),q=e.as,p=A.o(q),o=p.i("bj<1>"),n=e.y,p=p.c;e.at+a>e.b;){m=!1
if(q.a!==0){for(l=new A.bj(q,q.r,o),l.c=q.e,k=null;l.v();){j=l.d
i=j==null?p.a(j):j
h=n.h(0,i)
if(h==null||h.a===0)continue
if(i!==b){k=i
break}if(k==null)k=i}if(k!=null){h=n.h(0,k)
m=h!=null&&h.a!==0
if(m){g=h.e
if(g==null)A.z(A.aE("No elements"))
e.b4(new A.N(k,A.o(h).c.a(g.a)))}else q.B(0,k)}}if(m)continue
if(s.a===0)break
f=new A.X(s,r).gH(0)
if(!f.v())A.z(A.aI())
e.b4(f.gD())}},
fn(a){return this.d9(a,null)},
b4(a){var s,r,q,p,o,n,m=this,l=m.x.B(0,a)
if(l==null)return
s=a.a
r=m.at
q=l.a.length
m.at=r-q
r=m.z
p=r.h(0,s)
o=(p==null?0:p)-q
q=m.y
n=q.h(0,s)
if(n!=null){n.B(0,a.b)
if(n.a===0){q.B(0,s)
r.B(0,s)
m.as.B(0,s)}else{r.p(0,s,o>0?o:0)
q=n.a
r=r.h(0,s)
r.toString
m.cg(s,q,r)}}else{r.B(0,s)
m.as.B(0,s)}},
shE(a){this.d=A.j(a)},
sh6(a){this.r=A.aO(a)}}
A.fa.prototype={
hk(a){var s=this.b,r=s.length
if(r>=a)return s
while(r<a)r*=2
this.c=0
return this.b=new Uint8Array(r)},
hL(a){var s=this,r=s.b
if(r.length<=524288){s.c=0
return}if(a<=131072){if(++s.c>=16){s.b=new Uint8Array(131072)
s.c=0}}else s.c=0}}
A.aC.prototype={
gM(a){var s=this
return s.a>=s.c||s.b>=s.d},
ht(a){var s=this
return new A.aC(s.a-a,s.b-a,s.c+a,s.d+a)},
bH(a){var s=this
return new A.aC(Math.max(s.a,a.a),Math.max(s.b,a.b),Math.min(s.c,a.c),Math.min(s.d,a.d))}}
A.b9.prototype={
bk(a){var s=$.k!=null
if(s)this.b=A.aU(a*4)
else this.c=new Int32Array(a)},
gt(){var s=this.b
if(s!=null)s=A.cW(t.a.a(A.u($.k.memory).buffer),s,this.a)
else{s=this.c
s.toString}return s},
aq(a,b){var s,r,q,p,o=this,n=o.b
if(n!=null){s=A.aU(a*4)
r=A.cW(t.a.a(A.u($.k.memory).buffer),s,a)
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
a0(){var s=this.b
if(s!=null){$.k.free(s)
this.b=null}}}
A.aZ.prototype={
gt(){var s=this.c
if(s!=null)s=A.jp(t.a.a(A.u($.k.memory).buffer),s,this.b)
else{s=this.d
s.toString}return s},
es(a,b,c){var s,r,q,p,o=b+c
A.bx(b,o,this.b)
s=this.c
if(s!=null)return new A.aZ(!1,c,s+b*4,null)
r=this.d
q=r.BYTES_PER_ELEMENT
p=(A.bx(b,o,B.c.a3(r.byteLength,q))-b)*q
if(B.c.P(p,4)!==0)A.z(A.aw("The number of bytes to view must be a multiple of 4",null))
return new A.aZ(!1,c,null,J.md(B.m.gan(r),r.byteOffset+b*q,B.c.S(p,4)))},
aq(a,b){var s,r,q,p,o,n=this
if(!n.a)throw A.h(A.aE("Cannot resize a borrowed pixel buffer"))
s=n.c
if(s!=null){r=A.aU(a*4)
q=A.jp(t.a.a(A.u($.k.memory).buffer),r,a)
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
a0(){var s,r,q=this
if(q.a&&q.c!=null){s=$.k
s.toString
r=q.c
r.toString
s.free(r)
q.c=null}}}
A.fe.prototype={
dJ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=this;++k.f
$.eM=$.eM+(e*16+f*8)
m=k.c
if(e>m){if(m>0){$.k.free(k.r)
$.k.free(k.w)
k.c=k.w=k.r=0}s=e*2
m=s
if(typeof m!=="number")return m.ac()
r=A.aU(m*8)
q=null
try{m=s
if(typeof m!=="number")return m.ac()
q=A.aU(m*8)}catch(l){$.k.free(r)
throw l}k.r=r
k.w=q
k.c=s}m=k.d
if(f>m){if(m>0){$.k.free(k.x)
$.k.free(k.y)
k.d=k.y=k.x=0}p=f*2
m=p
if(typeof m!=="number")return m.ac()
o=A.aU(m*4)
n=null
try{m=p
if(typeof m!=="number")return m.ac()
n=A.aU(m*4)}catch(l){$.k.free(o)
throw l}k.x=o
k.y=n
k.d=p}m=t.a
B.e.A(A.ky(m.a(A.u($.k.memory).buffer),k.r,k.c),0,e,a)
B.e.A(A.ky(m.a(A.u($.k.memory).buffer),k.w,k.c),0,e,b)
B.f.A(A.cW(m.a(A.u($.k.memory).buffer),k.x,k.d),0,f,c)
B.f.A(A.cW(m.a(A.u($.k.memory).buffer),k.y,k.d),0,f,d)},
hG(a,b,c,d,e,f,g,h,i,j,k,l,m){var s,r,q,p=this
if(e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dJ(a,b,c,d,e,f)
r=new A.fh(p,f,h,i,j,k,g,l)
q=r.$0()
while(q===-1){l.aq(l.a*2,0)
q=r.$0()}return q},
hH(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,a0,a1){var s,r,q,p=this
if(!$.lk||e<2||f<=0||e>a.length||e>b.length||f>c.length||f>d.length||h<0||i<0||h>=j||i>=k||j>65535||k>65535||l.b==null||m.c==null||a0<=0||a1===0)return-2
s=(j-h)*(k-i)
if(s>262144)return-2
if(s>p.e)p.e=s
p.dJ(a,b,c,d,e,f)
r=new A.fg(p,f,h,i,j,k,g,l,m,n,o,a0,a1)
q=r.$0()
while(q===-1){l.aq(l.a*2,0)
q=r.$0()}return q},
hM(){if($.ff!==this){this.a0()
return}var s=$.cT-1
$.cT=s
if(s>0)return
$.cT=0
$.ff=null
this.a0()},
a0(){var s=this,r=s.a
if(r!==0)$.k.fl_dense_free(r)
$.k.free(s.b)
if(s.c>0){$.k.free(s.r)
$.k.free(s.w)
s.w=s.r=s.c=0}if(s.d>0){$.k.free(s.x)
$.k.free(s.y)
s.y=s.x=s.d=0}}}
A.fh.prototype={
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
return A.c5(s,"fl_dense_raster",[r.a,q,p,o,n,j.b,j.c,j.d,j.e,j.f,m,k,B.c.S(l.a,2),r.b],t.S)},
$S:3}
A.fg.prototype={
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
l=B.c.S(l.a,2)
j=h.x
i=j.c
i.toString
return A.c5(s,"fl_dense_raster_solid",[r.a,q,p,o,n,h.b,h.c,h.d,h.e,h.f,m,k,l,r.b,i,j.b,h.y,h.z,h.Q,h.as],t.S)},
$S:3}
A.ih.prototype={
$8(a,b,c,d,e,f,g,h){this.a.V(g,h,a,b,c,d,e,f,this.b)},
$S:23}
A.hW.prototype={
hn(a,b,c,d,e,f,g){var s,r=!0
if(g.gM(0)){s=a.f
if(s!==0)if(s<=1024){r=a.r
r=r===0||r>128}}if(r)return!1
r=this.f
if(r==null)r=this.f=new A.bs(new Float64Array(256))
r.aM(a.f*4)
g.e_(a.r*2)
for(;;)return!1}}
A.fm.prototype={
f4(a){var s,r,q=this,p=q.a,o=p.length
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
q.y=p
p=new Int32Array(s)
r=q.z
B.f.A(p,0,r.length,r)
q.z=p},
O(a){var s,r,q,p,o=this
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
o.k4.j(0)
B.a.j(o.ok)
B.a.j(o.p1)
B.a.j(o.p2)
B.a.j(o.p3)
B.a.j(o.p4)
B.a.j(o.R8)
B.a.j(o.RG)
B.a.j(o.ry)
B.a.j(o.to)
B.a.j(o.x1)
B.a.j(o.x2)
B.a.j(o.xr)
B.a.j(o.y1)
B.a.j(o.y2)
B.a.j(o.aE)
B.a.j(o.aN)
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
o.z=new Int32Array(256)
B.a.j(o.as)}else for(r=o.as,q=r.length,p=0;p<r.length;r.length===q||(0,A.a4)(r),++p)B.a.j(r[p])
if(!s||o.rx.length>2048)B.a.j(o.rx)
else for(s=o.rx,r=s.length,p=0;p<s.length;s.length===r||(0,A.a4)(s),++p)B.a.j(s[p])}}
A.ip.prototype={
$2(b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
for(s=this.a,r=this.b,q=r.as,p=t.n,o=0;o<b5.r;++o){n=b5.c
if(!(o<n.length))return A.a(n,o)
m=n[o]
n=b5.d
if(!(o<n.length))return A.a(n,o)
l=n[o]
k=l-m
if(k<3)continue
for(n=b5.a,j=n.length,i=b5.b,h=i.length,g=m;g<l;++g){if(!(g>=0&&g<j))return A.a(n,g)
f=n[g]
if(!(g<h))return A.a(i,g)
e=i[g]
if(!isFinite(f)||!isFinite(e)||Math.abs(f)>1e7||Math.abs(e)>1e7)return!1}d=s.b
c=s.a
for(b=0,g=0;g<k;){a=m+g;++g
a0=m+B.c.P(g,k)
n=b5.a
j=n.length
if(!(a>=0&&a<j))return A.a(n,a)
a1=n[a]
i=b5.b
h=i.length
if(!(a<h))return A.a(i,a)
a2=i[a]
if(!(a0>=0&&a0<j))return A.a(n,a0)
a3=n[a0]
if(!(a0<h))return A.a(i,a0)
a4=i[a0]
a5=a3-a1
a6=a4-a2
if(a5*a5+a6*a6<=1e-14)continue
n=s.b
if(n>=8192)return!1
r.f4(n+1)
if(!(a1<a3))a7=a1===a3&&a2<a4
else a7=!0
n=s.b
j=r.a
i=r.b
h=r.c
a8=r.d
a9=r.x
b0=j.$flags|0
b1=i.$flags|0
b2=h.$flags|0
b3=a8.$flags|0
b4=a9.$flags|0
if(a7){b0&2&&A.c(j)
if(!(n<j.length))return A.a(j,n)
j[n]=a1
b1&2&&A.c(i)
if(!(n<i.length))return A.a(i,n)
i[n]=a2
b2&2&&A.c(h)
if(!(n<h.length))return A.a(h,n)
h[n]=a3
b3&2&&A.c(a8)
if(!(n<a8.length))return A.a(a8,n)
a8[n]=a4
b4&2&&A.c(a9)
if(!(n<a9.length))return A.a(a9,n)
a9[n]=1}else{b0&2&&A.c(j)
if(!(n<j.length))return A.a(j,n)
j[n]=a3
b1&2&&A.c(i)
if(!(n<i.length))return A.a(i,n)
i[n]=a4
b2&2&&A.c(h)
if(!(n<h.length))return A.a(h,n)
h[n]=a1
b3&2&&A.c(a8)
if(!(n<a8.length))return A.a(a8,n)
a8[n]=a2
b4&2&&A.c(a9)
if(!(n<a9.length))return A.a(a9,n)
a9[n]=-1}j=r.e
i=a2<a4?a2:a4
j.$flags&2&&A.c(j)
if(!(n<j.length))return A.a(j,n)
j[n]=i
i=r.f
j=a2>a4?a2:a4
i.$flags&2&&A.c(i)
if(!(n<i.length))return A.a(i,n)
i[n]=j
j=r.r
i=c+b
j.$flags&2&&A.c(j)
if(!(n<j.length))return A.a(j,n)
j[n]=i
j=r.w
j.$flags&2&&A.c(j)
if(!(n<j.length))return A.a(j,n)
j[n]=i+1;++b
i=r.y
i.$flags&2&&A.c(i)
if(!(n<i.length))return A.a(i,n)
i[n]=b6
if(q.length<=n)B.a.l(q,A.f([],p))
else B.a.j(q[n])
n=r.z
j=s.b
n.$flags&2&&A.c(n)
if(!(j<n.length))return A.a(n,j)
n[j]=j
s.b=j+1}n=s.b
if(n>d){j=r.w;--n
j.$flags&2&&A.c(j)
if(!(n<j.length))return A.a(j,n)
j[n]=c
s.a=s.a+(b+1)}}return!0},
$S:24}
A.iv.prototype={
$3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.b.E(a*399999.99999999994),b=B.b.E(a0*399999.99999999994)
for(s=d.b,r=d.c,q=d.a,p=-1;p<=1;++p){o=c+p
for(n=-1;n<=1;++n){m=q.h(0,A.jM(o,b+n))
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
e=A.jM(c,b)
s=q.h(0,e)
if(s==null){s=A.f([],t.t)
q.p(0,e,s)}B.a.l(s,h)
return h},
$S:25}
A.iq.prototype={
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
return B.b.a6(p,s[r])},
$S:2}
A.ir.prototype={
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
return B.b.a6(p+l,r+s[n])},
$S:2}
A.is.prototype={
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
return B.b.a6(k,Math.min(r,s[n]))},
$S:2}
A.it.prototype={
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
return B.b.a6(p+l,r+s[n])},
$S:2}
A.io.prototype={
$2(a,b){var s=this,r=s.a,q=r.length
B.a.l(r,a)
B.a.l(s.b,b)
B.a.l(s.c,!1)
r=s.d
if(!(a>=0&&a<r.length))return A.a(r,a)
B.a.l(r[a],q)},
$S:7}
A.iu.prototype={
$2(a,b){var s,r,q,p,o
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.b.a6(q,s[b])
if(p!==0)return p
s=this.b
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
o=B.b.a6(q,s[b])
if(o!==0)return o
s=this.c
r=s.length
if(!(a<r))return A.a(s,a)
q=s[a]
if(!(b<r))return A.a(s,b)
return B.b.a6(q,s[b])},
$S:2}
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
return B.b.a6(p,s[r])},
$S:2}
A.ix.prototype={
$2(a,b){var s,r,q
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
return B.b.a6(q,s[b])},
$S:2}
A.iy.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
A.j(a)
A.j(b)
s=i.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
p=i.b
o=i.c
n=i.d
m=n.length
if(!(a<m))return A.a(n,a)
l=n[a]
k=i.e
j=i.f
if(!(b>=0&&b<r))return A.a(s,b)
s=s[b]
if(!(b<m))return A.a(n,b)
return B.b.a6((q-p)*o+(l-k)*j,(s-p)*o+(n[b]-k)*j)},
$S:2}
A.ii.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=e.b,q=s.length,p=s.$flags|0,o=e.c,n=e.d,m=a;;m=h){l=(m<<1>>>0)+1
if(l>b)break
k=r+m
if(!(k>=0&&k<q))return A.a(s,k)
j=s[k]
i=r+l
if(!(i>=0&&i<q))return A.a(s,i)
h=A.c2(j,s[i],o,n)?l:m
g=l+1
if(g<=b){j=r+h
if(!(j>=0&&j<q))return A.a(s,j)
j=s[j];++i
if(!(i<q))return A.a(s,i)
i=A.c2(j,s[i],o,n)
j=i}else j=!1
if(j)h=g
if(h===m)break
f=s[k]
j=r+h
if(!(j>=0&&j<q))return A.a(s,j)
i=s[j]
p&2&&A.c(s)
s[k]=i
s[j]=f}},
$S:7}
A.ck.prototype={
geU(){var s=this.a
return s}}
A.fp.prototype={
gdd(){var s=this
if(!s.Q&&s.b){s.Q=!0
s.z=A.mR()}return s.z},
aU(a,b,c,d,e,f,g){var s,r,q,p,o=this,n=o.gdd()
if(n!=null){s=a.f
if(s>4096||a.r>256)o.as=!0
r=n.f
q=n.hG(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a,!0)
o.r=o.r+(n.f-r)
if(q>=0){p=A.cW(t.a.a(A.u($.k.memory).buffer),n.b,4)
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
return}}s=o.ch;(s==null?o.ch=A.kq(256):s).hI(a,b,c,d,e,f,g)},
fG(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p,o=this,n=o.gdd()
if(n!=null)s=l===0
else s=!0
if(s)return!1
s=a.f
if(s>4096||a.r>256)o.as=!0
r=n.f
q=n.hH(a.a,a.b,a.c,a.d,s,a.r,b,d,e,f,g,c.a,h,i,j,k,l)
o.r=o.r+(n.f-r)
if(q<0)return!1
p=A.cW(t.a.a(A.u($.k.memory).buffer),n.b,4)
c.b=q
s=p.length
if(0>=s)return A.a(p,0)
c.c=p[0]
if(1>=s)return A.a(p,1)
c.d=p[1]
if(2>=s)return A.a(p,2)
c.e=p[2]
if(3>=s)return A.a(p,3)
c.f=p[3];++o.x
return!0},
dn(a,b){var s=this.at,r=s.B(0,a)
if(r==null)return null
if(r.b.G(0,b)){s.p(0,a,r)
return r.c}this.ax=this.ax-r.d
r.c.a.a0()
return null},
c7(a,b,c){var s,r,q,p,o,n,m=this,l=96+c.b*8
if(l>131072)return
s=m.at
r=s.$ti.i("X<1>")
for(;;){if(!(m.ax+l>1048576||s.a>=256))break
q=new A.X(s,r).gH(0)
if(!q.v())A.z(A.aI())
p=s.B(0,q.gD())
m.ax=m.ax-p.d
o=p.c.a
n=o.b
if(n!=null){$.k.free(n)
o.b=null}}r=m.ay
r.toString
o=Math.max(1,c.b)*2
n=new A.b9(o)
n.bk(o)
n=new A.as(n)
n.dY(c)
s.p(0,a,new A.bU(r,b,n,l))
m.ax+=l},
dv(a,b){var s,r,q,p=this.bE,o=p.B(0,a)
if(o!=null){p.p(0,a,o)
return o.b}if(p.a>=512)p.B(0,new A.X(p,p.$ti.i("X<1>")).gab(0))
s=this.fx
s.j(0)
A.ig(a,b,0.01,s)
r=s.dV()
q=this.ay
q.toString
p.p(0,a,new A.ad(q,r,t.e))
return r},
fU(a,b,c,d){var s,r,q,p,o=this.bE,n=o.B(0,a)
if(n!=null){o.p(0,a,n)
return n.b}s=A.cj(32,512)
A.l6(a,b,0.01,s,this,c,d)
r=s.dV()
for(q=o.$ti.i("X<1>");o.a>=512;){p=new A.X(o,q).gH(0)
if(!p.v())A.z(A.aI())
o.B(0,p.gD())}q=this.ay
q.toString
o.p(0,a,new A.ad(q,r,t.e))
return r},
fe(a){var s=this.bF,r=s.B(0,a)
if(r==null)return null
s.p(0,a,r)
return r.b},
gb6(){var s=this.CW
if(s==null){s=new A.b9(2048)
s.bk(2048)
s=this.CW=new A.as(s)}return s},
gbV(){var s=this.cx
if(s==null){s=new A.b9(2048)
s.bk(2048)
s=this.cx=new A.as(s)}return s},
gbx(){var s=this.cy
if(s==null){s=new A.b9(2048)
s.bk(2048)
s=this.cy=new A.as(s)}return s},
gdw(){var s,r,q=this.ry
if(q==null){q=new Float64Array(256)
s=new Float64Array(256)
r=new Float64Array(256)
q=this.ry=new A.hW(this.rx,new A.bs(q),new A.bs(s),new A.bs(r),new A.bs(new Float64Array(256)))}return q},
fd(a,b,c,d){var s=this,r=s.p3,q=!1
if(a<r.length)if(r[a]===b){r=s.p4
if(!(a<r.length))return A.a(r,a)
if(r[a]===c){r=s.R8
if(!(a<r.length))return A.a(r,a)
r=r[a]===d}else r=q}else r=q
else r=q
if(r){r=s.p2
if(!(a<r.length))return A.a(r,a)
return r[a]}return null},
fE(a,b,c,d){var s,r,q
for(s=this.p3,r=this.p4,q=this.R8;s.length<=a;){B.a.l(s,null)
B.a.l(r,0/0)
B.a.l(q,0/0)}B.a.p(s,a,b)
B.a.p(r,a,c)
B.a.p(q,a,d)},
eL(a,b){var s,r,q,p
for(s=this.p2;s.length<=a;){r=Math.max(16,b)
B.a.l(s,new Float64Array(r))}q=s[a]
p=q.length
if(p<b){while(p<b)p*=2
q=new Float64Array(p)
B.a.p(s,a,q)}return q},
eN(a){var s,r,q,p,o
for(s=this.fy;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eM(a){var s,r,q,p,o
for(s=this.go;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
au(a){var s,r,q
for(s=this.to;s.length<=a;){r=new A.b9(2048)
q=$.k!=null
if(q)r.b=A.aU(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.as(r))}s=s[a]
s.j(0)
return s},
eJ(a){var s,r,q,p,o
for(s=this.id;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eI(a){var s,r,q,p,o
for(s=this.k1;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eK(a){var s,r,q,p,o
for(s=this.k2;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eH(a){var s,r,q,p,o
for(s=this.k4;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
d4(a){var s
for(s=this.ok;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
eG(a){var s,r,q,p,o
for(s=this.x1;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
eF(a){var s,r,q,p,o
for(s=this.x2;s.length<=a;){r=new Float64Array(512)
q=new Float64Array(512)
p=new Int32Array(32)
o=new Int32Array(32)
B.a.l(s,new A.a7(r,q,p,o,new Uint8Array(32)))}s=s[a]
s.j(0)
return s},
cP(a){var s,r,q
for(s=this.xr;s.length<=a;){r=new A.b9(2048)
q=$.k!=null
if(q)r.b=A.aU(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.as(r))}return s[a]},
eE(a){var s,r,q
for(s=this.y1;s.length<=a;){r=new A.b9(2048)
q=$.k!=null
if(q)r.b=A.aU(8192)
else r.c=new Int32Array(2048)
B.a.l(s,new A.as(r))}return s[a]},
fJ(){var s,r,q,p,o
for(s=this.cq,r=new A.aB(s,s.r,s.e,s.$ti.i("aB<2>"));r.v();){q=r.d.b
if(q.a&&q.c!=null){p=$.k
p.toString
o=q.c
o.toString
p.free(o)
q.c=null}}s.j(0)},
cz(a){var s=this,r=a.a,q=s.p3
B.a.ai(q,0,q.length,null)
s.at.be(0,new A.fq(s,r))
s.bE.be(0,new A.fr(r))
s.bF.be(0,new A.fs(r))
s.cq.be(0,new A.ft(r))},
ef(){var s,r,q,p=this,o=p.p3
B.a.ai(o,0,o.length,null)
for(o=p.at,s=new A.aB(o,o.r,o.e,o.$ti.i("aB<2>"));s.v();){r=s.d.c.a
q=r.b
if(q!=null){$.k.free(q)
r.b=null}}o.j(0)
p.ax=0
p.bE.j(0)
p.bF.j(0)
p.fJ()},
a0(){var s,r,q,p,o,n,m=this
m.ef()
s=m.aX
if(s!=null)s.a0()
m.aX=null
s=m.z
if(s!=null)s.hM()
m.z=null
s=m.CW
if(s!=null)s.a.a0()
s=m.cx
if(s!=null)s.a.a0()
s=m.cy
if(s!=null)s.a.a0()
m.CW=m.cx=m.cy=null
for(s=m.xr,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}for(r=m.y1,p=r.length,q=0;q<r.length;r.length===p||(0,A.a4)(r),++q){o=r[q].a
n=o.b
if(n!=null){$.k.free(n)
o.b=null}}B.a.j(s)
B.a.j(r)
B.a.j(m.x1)
B.a.j(m.x2)
for(s=m.to,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q].a
o=p.b
if(o!=null){$.k.free(o)
p.b=null}}B.a.j(s)
m.dk()
m.ch=null},
ei(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.aE=0
if(a){i.aN=0
i.as=!1}s=i.z
if(s!=null)r=a||s.e>65536||s.c>8192||s.d>512
else r=!1
if(r){if(s.e>65536){$.k.fl_dense_trim(s.a,65536)
s.e=0}if(s.c>8192){$.k.free(s.r)
$.k.free(s.w)
s.w=s.r=s.c=0}if(s.d>512){$.k.free(s.x)
$.k.free(s.y)
s.y=s.x=s.d=0}}if(a){r=i.aX
if(r!=null)r.a0()
i.aX=null
i.dk()
B.a.j(i.fy)
B.a.j(i.go)
B.a.j(i.id)
B.a.j(i.k1)
B.a.j(i.k2)
r=i.k3
if(r!=null)r.O(!0)
B.a.j(i.k4)
B.a.j(i.p2)
B.a.j(i.p3)
B.a.j(i.p4)
B.a.j(i.R8)
B.a.j(i.ok)
B.a.j(i.p1)
B.a.j(i.e1)
i.ry=null}else{for(r=i.y2,q=t.a,p=0;o=r.length,p<o;++p){n=r[p]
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
r=i.fy
q=r.length
B.a.aQ(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ak()
r=i.go
q=r.length
B.a.aQ(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ak()
r=i.id
q=r.length
B.a.aQ(r,Math.min(2,q),q)
q=i.k1
r=q.length
B.a.aQ(q,Math.min(2,r),r)
r=i.k2
q=r.length
B.a.aQ(r,Math.min(2,q),q)
q=i.k3
if(q!=null)q.O(!1)
r=i.k4
q=r.length
B.a.aQ(r,Math.min(2,q),q)
for(q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ak()
r=i.p2
q=r.length
B.a.aQ(r,Math.min(2,q),q)
q=i.p3
B.a.ai(q,0,q.length,null)
for(p=0;p<r.length;++p)if(r[p].length>4096)B.a.p(r,p,new Float64Array(64))
r=i.ry
if(r!=null){r.b.ak()
r.c.ak()
r.d.ak()
r.e.ak()
r=r.f
if(r!=null)r.ak()}}i.db.O(a)
i.dx.O(a)
i.dy.O(a)
i.fr.O(a)
i.fx.O(a)
for(r=i.id,p=0;p<r.length;++p)r[p].O(a)
for(r=i.k1,p=0;p<r.length;++p)r[p].O(a)
for(r=i.k2,p=0;p<r.length;++p)r[p].O(a)
if(a){for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k){o=r[k].a
m=o.b
if(m!=null){$.k.free(m)
o.b=null}}B.a.j(r)}else for(r=i.to,q=r.length,k=0;k<r.length;r.length===q||(0,A.a4)(r),++k)r[k].ak()
r=i.CW
if(r!=null)r.O(a)
r=i.cx
if(r!=null)r.O(a)
r=i.cy
if(r!=null)r.O(a)
for(r=i.x1,p=0;p<r.length;++p)r[p].O(a)
for(r=i.x2,p=0;p<r.length;++p)r[p].O(a)
for(r=i.xr,p=0;p<r.length;++p)r[p].O(a)
for(r=i.y1,p=0;p<r.length;++p)r[p].O(a)
if(a)i.ch=null
else{r=i.ch
if(r!=null){r.r=0
r.ok=!1
r.fy=-1
r.fx=0
q=r.a
j=Math.max(q,2048)
if(r.b.length>j){o=new Int32Array(q)
B.f.ai(o,0,q,-1)
r.b=o}if(r.c.length>32768){r.c=new Int32Array(8192)
r.d=new Int32Array(8192)
r.e=new Int32Array(8192)
r.f=new Int32Array(8192)}if(r.w.length>131072){r.w=new Int32Array(0)
r.x=null
r.Q=0
r.as=!1}}}i.RG.O(a)},
hU(){return this.ei(!1)},
dk(){var s,r,q,p,o,n
for(s=this.y2,r=s.length,q=0;q<s.length;s.length===r||(0,A.a4)(s),++q){p=s[q]
if(p!=null)if(p.a&&p.c!=null){o=$.k
o.toString
n=p.c
n.toString
o.free(n)
p.c=null}}B.a.j(s)},
aH(a,b){var s,r,q
if(b>this.aE)this.aE=b
s=this.y2
if(s.length<=a)B.a.sm(s,a+1)
if(!(a<s.length))return A.a(s,a)
r=s[a]
if(r==null){q=A.fi(b)
B.a.p(s,a,q)
return q}if(r.gt().length<b)r.aq(b,0)
return r},
cb(a){var s
for(s=this.e1;s.length<=a;)B.a.l(s,new Float64Array(6))
return s[a]},
sfM(a){this.ay=t.g_.a(a)}}
A.fq.prototype={
$2(a,b){var s
A.aV(a)
t.az.a(b)
if(b.a!==this.b)return!1
s=this.a
s.ax=s.ax-b.d
b.c.a.a0()
return!0},
$S:28}
A.fr.prototype={
$2(a,b){A.aV(a)
return t.e.a(b).a===this.a},
$S:17}
A.fs.prototype={
$2(a,b){A.aV(a)
return t.b_.a(b).a===this.a},
$S:30}
A.ft.prototype={
$2(a,b){t.I.a(a)
t.dL.a(b)
if(b.a!==this.a)return!1
b.b.a0()
return!0},
$S:31}
A.ad.prototype={}
A.bU.prototype={}
A.ic.prototype={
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
if(typeof p!=="number")return A.ah(p)
p=q.$1((a>>>16&255)*(255-p))
if(typeof p!=="number")return p.aa()
m=q.$1(f.x*h)
if(typeof m!=="number")return A.ah(m)
m=q.$1((a>>>8&255)*(255-m))
if(typeof m!=="number")return m.aa()
g=q.$1(f.y*h)
if(typeof g!=="number")return A.ah(g)
g=q.$1((a&255)*(255-g))
if(typeof g!=="number")return A.ah(g)
return(a&4278190080|p<<16|m<<8|g)>>>0},
$S:32}
A.il.prototype={
$2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0.j(0)
s=a.b
s.j(0)
r=a.c
A.ig(a1.a,r,a.d,a0)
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
else{r=f.q(r)
if(0>=r.length)return A.a(r,0)
r=r[0]
e=r}if(e==null)e=0
if(e!==0)r=a2.b===0&&e<0
else r=!0
if(r)return
d=k.fr
d.j(0)
A.o5(a0,e,a.ay,d,k.gdw())
s.j(0)
s.ae(d,q,p,o,n,m,l)
c=k.au(3)
b=k.au(4)
k.aU(s,!1,c,j,i,h,g)
a2.aS(b)
A.d5(b,c,a2,e>0?2:3)},
$S:33}
A.ik.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=A.dF(a),j=l.d,i=l.b,h=l.c,g=l.a.a
if(k)A.eH(a,i,g,h,!1,b,j,l.e+1)
else{k=g.a
s=k[0]
r=k[1]
q=k[2]
p=k[3]
o=k[4]
n=k[5]
m=j.dy
m.j(0)
A.bm(a,i,s,r,q,p,o,n,0.0625,m,j,0,0)
h=h.a
j.aU(m,!1,b,h[0],h[1],h[2],h[3])}},
$S:34}
A.d.prototype={
dL(a){var s,r,q=this.a
if(q==null){a.a+="$"
return}q.dL(a)
s=this.b
if(A.n(s))a.a+="["+A.y(s)+"]"
else{r="."+A.y(s)
a.a+=r}},
u(a){var s,r=new A.cl("")
this.dL(r)
s=r.a
return s.charCodeAt(0)==0?s:s}}
A.bA.prototype={
gdR(){var s,r,q=this,p=q.r
if(p===$){s=q.b
s===$&&A.G()
r=q.c
r===$&&A.G()
p=q.r=new A.aC(0,0,0+s,0+r)}return p},
gJ(){var s,r,q,p=this,o=p.z
if(o===$){s=p.d
s===$&&A.G()
r=p.e
r===$&&A.G()
q=p.hx(s,r)
p.z!==$&&A.S()
p.z=q
o=q}return o},
bb(a,b,c,d){return B.a.af(this.w,new A.h2(a,b,d,c))},
hx(a,b){return this.bb(a,b,!1,!0)},
a8(a,b){var s=this,r="Composition exceeds command budget (200000)",q=s.x+=a,p=s.as
if(p!=null){B.a.p(p,0,p[0]+a)
if(p[0]>2e5)s.k(b,r)}else if(q>2e5)s.k(b,r)},
k(a,b){return A.z(new A.fH(b+" at "+a.u(0),null,null))},
aA(a,b,c){if(!t.P.b(b))this.k(c,"Expected object")
return b},
bI(a,b,c){var s
if(typeof a!="number"||!isFinite(a)){A:{if(A.n(c)){s=new A.d(b,c)
break A}if(typeof c=="string"){s=new A.d(b,c)
break A}s=b
break A}this.k(s,"Expected finite number")}return a},
N(a,b){return this.bI(a,b,null)},
T(a,b,c){var s,r
t.P.a(a)
t.Y.a(c)
for(s=a.gaj(),s=s.gH(s);s.v();){r=s.gD()
if(!c.b8(0,r))this.k(new A.d(b,r),"Unsupported field")}},
el(a,b,c){t.P.a(a)
if(a.h(0,b)!=null&&!J.l(a.h(0,b),0)&&!J.l(a.h(0,b),!1))this.k(new A.d(c,b),"Unsupported nonzero "+b)},
dW(g4,g5,g6,g7,g8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0=this,f1=null,f2="ip",f3="op",f4="fr",f5="Expected object",f6="layers",f7="hasMask",f8="tp",f9="td",g0="masksProperties",g1="shapes",g2="refId",g3=t.P
g3.a(g4)
t.cq.a(g5)
t.Y.a(g7)
t.g7.a(g8)
t.eg.a(g6)
f0.as=g6==null?A.f([1],t.t):g6
f0.T(g4,B.h,B.aT)
f0.el(g4,"ddd",B.h)
for(s=["fonts","chars","slots","props"],r=s.length,q=t.j,p=0;p<r;++p){o=s[p]
n=g4.h(0,o)
m=!1
if(n!=null)if(!(q.b(n)&&J.eR(n)))m=!(n instanceof A.x&&n.gM(n))
if(m)f0.k(new A.d(B.h,o),"Unsupported "+o)}f0.b=f0.N(g4.h(0,"w"),new A.d(B.h,"w"))
f0.c=f0.N(g4.h(0,"h"),new A.d(B.h,"h"))
f0.d=f0.N(g4.h(0,f2),new A.d(B.h,f2))
f0.e=f0.N(g4.h(0,f3),new A.d(B.h,f3))
s=f0.f=f0.N(g4.h(0,f4),new A.d(B.h,f4))
l=f0.e-f0.d
if(f0.b<=0||f0.c<=0||s<0.001||s>1e4||l<=0||l>36e3)f0.k(B.h,"Invalid bounds/timing")
s=g5==null
k=s?A.Y(t.N,g3):g5
if(s)for(s=["assets","comps"],r=s.length,p=0;p<r;++p){j=s[p]
i=g4.h(0,j)
if(i==null)i=[]
if(!q.b(i))f0.k(new A.d(B.h,j),"Expected asset definitions")
for(m=J.cc(i);m.v();){h=m.gD()
if(!g3.b(h))f0.k(new A.d(B.h,j),f5)
g=h.h(0,"id")
if(typeof g!="string")f0.k(new A.d(B.h,j),"Expected asset id")
k.p(0,g,h)}}f=g4.h(0,f6)
if(!q.b(f))f0.k(B.n,"Expected layers")
e=g8==null?A.Y(t.gi,t.E):g8
d=new A.hT(f0,f,new A.an(t.gt),new A.bY(t.ai))
s=t.S
r=t.D
c=A.Y(s,r)
b=A.Y(r,s)
s=A.f([],t.f)
a=new A.h8(f0,s)
a0=A.Y(r,t.eG)
for(r=J.U(f),m=f0.w,a1=t.n,a2=t.r,a3=t.V,a4=t.c2,a5=f0.a,a6=t.N,a7=t.z,a8=0;a8<r.gm(f);++a8){a9=new A.d(B.n,a8)
f0.a8(1,a9)
b0=r.h(f,a8)
if(!g3.b(b0))f0.k(a9,f5)
f0.T(b0,a9,B.aS)
b1=b0.h(0,"bm")
if(b1==null)b2=0
else b2=A.n(b1)?b1:A.bB(b1)
if(b2==null||b2<0||b2>16)f0.k(new A.d(a9,"bm"),"Blend mode "+A.y(b0.h(0,"bm")))
for(b1=["ddd","ao"],b3=b1.length,p=0;p<b3;++p)f0.el(b0,b1[p],a9)
if(b0.h(0,f7)!=null&&!A.aW(b0.h(0,f7))&&!J.l(b0.h(0,f7),0)&&!J.l(b0.h(0,f7),1))f0.k(new A.d(a9,f7),"Expected boolean hasMask")
b1=b0.h(0,"tt")
if(b1==null)b4=0
else b4=A.n(b1)?b1:A.bB(b1)
if(b4==null||b4<0||b4>4)f0.k(new A.d(a9,"tt"),"Matte type")
if(b0.h(0,f8)!=null&&!J.l(b0.h(0,f8),0)){b1=!0
if(b4!==0)if(a8!==0){b1=b0.h(0,f8)
b3=a8-1
b5=J.ap(r.h(f,b3),"ind")
b1=!J.l(b1,b5==null?b3:b5)}if(b1)f0.k(new A.d(a9,f8),"Unsupported nonzero tp")}if(b0.h(0,f9)!=null&&!J.l(b0.h(0,f9),0)&&!J.l(b0.h(0,f9),1))f0.k(new A.d(a9,f9),"Matte source flag")
b6=f0.eT(b0.h(0,g0),new A.d(a9,g0))
g3.a(b0)
a.h1(b0,q.a(q.b(b0.h(0,g1))?b0.h(0,g1):B.B),a9,s)
b1=b0.h(0,"sr")
if(b1==null)b1=1
b7=f0.N(b1,new A.d(a9,"sr"))
if(b7===0)f0.k(new A.d(a9,"sr"),"Invalid zero time stretch")
b8=b0.h(0,"ty")
b1=J.aG(b8)
if(!b1.G(b8,4)&&!b1.G(b8,3)&&!b1.G(b8,0)&&!b1.G(b8,1))f0.k(new A.d(a9,"ty"),"Layer type "+A.y(b8))
b9=f0.f3(b0.h(0,"ef"),new A.d(a9,"ef"),f)
c0=b9.a
c1=b9.b
c2=f0.fj(b0.h(0,"sy"),new A.d(a9,"sy"))
if(c2!=null&&c0!=null)f0.k(new A.d(a9,"ef"),"Fill with Inner Shadow")
b3=c1==null
b5=!b3
if(b5)c3=!b1.G(b8,4)||b4!==0||b2!==0
else c3=!1
if(c3)f0.k(c1.b,"Set Matte requires a normal shape layer without a track matte")
c4=f0.dG(b0.h(0,"ks"),new A.d(a9,"ks"))
if(b1.G(b8,4))c5=f0.fg(b0.h(0,g1),new A.d(a9,g1),d)
else if(b1.G(b8,1)){c3=b0.h(0,"sw")
if(c3==null)c3=0
c6=f0.N(c3,new A.d(a9,"sw"))
c3=b0.h(0,"sh")
if(c3==null)c3=0
c7=f0.N(c3,new A.d(a9,"sh"))
c8=b0.h(0,"sc")
if(typeof c8!="string"||!B.p.ev(c8,"#"))f0.k(new A.d(a9,"sc"),"Invalid solid color")
c9=A.pa(B.p.ex(c8,1),16)
c3=B.c.I(c9,16)
d0=B.c.I(c9,8)
d1=new Float32Array(A.ae(A.f([c6*0.5,c7*0.5],a1)))
d2=$.bp()
d3=new A.W(new A.aT(!1,!1,new A.E(d1,f1,!1,d2,!1),new A.E(new Float32Array(A.ae(A.f([c6,c7],a1))),f1,!1,d2,!1),new A.E(new Float32Array(A.ae(A.f([0],a1))),f1,!1,d2,!1)))
d4=new A.E(new Float32Array(A.ae(A.f([(c3&255)/255,(d0&255)/255,(c9&255)/255],a1))),f1,!1,d2,!1)
d4.f=!0
d0=new Float32Array(A.ae(A.f([100],a1)))
c3=new Float32Array(A.ae(A.f([1],a1)))
d5=A.jG(A.f([d3],a2),d4,new A.E(d0,f1,!1,d2,!1),new A.E(c3,f1,!1,d2,!1),!1,!1,1,1,4,f1,f1)
d2=A.f([d3],a2)
c3=A.f([d5],a3)
d0=$.j7()
c5=A.jE(d2,c3,new A.c0(d0,d0,$.j5(),$.j6(),$.j4(),f1,f1,f1,f1))}else c5=f1
if(b1.G(b8,0)){g=b0.h(0,g2)
d6=k.h(0,g)
if(typeof g!="string"||d6==null||!q.b(d6.h(0,f6)))f0.k(new A.d(a9,g2),"Missing precomposition")
if(g7.b8(0,g))f0.k(new A.d(a9,g2),"Cyclic precomposition")
b1=b0.h(0,"w")
if(b1==null)b1=f0.b
d7=f0.N(b1,new A.d(a9,"w"))
b1=b0.h(0,"h")
if(b1==null)b1=f0.c
d8=f0.N(b1,new A.d(a9,"h"))
d9=d6.h(0,f2)!=null?f0.N(d6.h(0,f2),new A.d(a9,g2)):0
e0=d6.h(0,f3)!=null?f0.N(d6.h(0,f3),new A.d(a9,g2)):d9+(f0.e-f0.d)
e1=e0>d9?e0:d9+(f0.e-f0.d)
e2=d6.h(0,f4)!=null?f0.N(d6.h(0,f4),new A.d(a9,g2)):f0.f
if(e2<0.001||e2>1e4)f0.k(new A.d(a9,g2),"Invalid precomp frame rate")
e3=new A.ds([g,d7,d8,d9,e1])
e4=e.h(0,e3)
if(e4==null){e4=A.jC(a5)
b1=A.mK(["w",d7,"h",d8,"ip",d9,"op",e1,"fr",f0.f,"layers",d6.h(0,f6)],a6,a7)
c3=A.mL(a6)
c3.a4(0,g7)
c3.l(0,g)
e4.dW(b1,k,f0.as,c3,e)
e.p(0,e3,e4)
f0.x=f0.x+e4.x
e5=e4}else{f0.a8(e4.x,new A.d(a9,g2))
e5=new A.et(new A.an(a4)).cH(e4)}f0.y=B.u.bO(f0.y,e5.y)}else e5=f1
e6=b0.h(0,"tm")!=null?f0.L(b0.h(0,"tm"),new A.d(a9,"tm"),1,A.f([0],a1)):f1
b1=b0.h(0,f2)
if(b1==null)b1=f0.d
b1=f0.N(b1,new A.d(a9,f2))
c3=b0.h(0,f3)
if(c3==null)c3=f0.e
c3=f0.N(c3,new A.d(a9,f3))
d0=J.l(b0.h(0,"hd"),!0)
d1=b0.h(0,"st")
if(d1==null)d1=0
d1=f0.N(d1,new A.d(a9,"st"))
e7=A.kU(c4,c5,b1,c3,d0,b2,e5,c0,c2,b6,b3?b4:1,d1,b7,e6,b5)
if(b5)a0.p(0,e7,c1)
B.a.l(m,e7)
b1=b0.h(0,"ind")
if(b1==null)g=a8
else g=A.n(b1)?b1:A.bB(b1)
if(g==null||c.aK(g))f0.k(new A.d(a9,"ind"),"Invalid/duplicate layer id")
c.p(0,g,e7)
e8=b0.h(0,"parent")
if(e8!=null){e9=A.n(e8)?e8:A.bB(e8)
if(e9==null)f0.k(new A.d(a9,"parent"),"Invalid parent id")
b.p(0,e7,e9)}}f0.fl(f,c,a0)
f0.fm(c,b)},
h5(a){return this.dW(a,null,null,B.aY,null)},
eT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="pt"
if(a==null)return g
if(!t.j.b(a))h.k(b,"Expected list")
s=J.U(a)
if(s.gM(a))return g
r=A.f([],t.bE)
for(q=t.n,p=t.P,o=0;o<s.gm(a);++o){n=new A.d(b,o)
m=s.h(a,o)
if(!p.b(m))h.k(n,"Expected object")
h.T(m,n,B.aR)
l=J.l(m.h(0,"inv"),!0)
k=A.i8(m.h(0,"mode"))
if(k==null)k="a"
if(!B.aZ.b8(0,k))h.k(new A.d(n,"mode"),"Unsupported mask mode "+k)
if(m.h(0,f)==null)h.k(new A.d(n,f),"Missing mask path")
j=h.dh(m.h(0,f),new A.d(n,f))
i=m.h(0,"o")!=null?h.L(m.h(0,"o"),new A.d(n,"o"),1,A.f([100],q)):new A.E(new Float32Array(A.ae(A.f([100],q))),g,!1,$.bp(),!1)
B.a.l(r,new A.ac(j,k,i,l,m.h(0,"x")!=null?h.L(m.h(0,"x"),new A.d(n,"x"),1,A.f([0],q)):g))}return r},
fl(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this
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
i.a8(4,new A.d(new A.d(B.n,r),"tt"))}}for(p=new A.b8(c,A.o(c).i("b8<1,2>")).gH(0);p.v();){n=p.d
m=n.a
l=n.b
k=l.b
o=b.h(0,l.a)
j=!0
if(o!=null)if(o.b!=null)if(!o.e)j=o!==m&&o.y!==0
if(j)i.k(k,"Set Matte requires a visible shape source without its own matte")
m.ay=o
i.a8(4,k)}for(p=J.U(a),r=0;r<s.length;++r){if(J.l(J.ap(p.h(a,r),"td"),1)){if(!(r<s.length))return A.a(s,r)
j=!s[r].ch}else j=!1
if(j)i.k(new A.d(new A.d(B.n,r),"td"),"Unpaired matte source")}},
fm(a,b){var s,r,q,p,o,n,m,l,k
t.x.a(a)
t.gq.a(b)
for(s=new A.b8(b,A.o(b).i("b8<1,2>")).gH(0);s.v();){r=s.d
q=r.b
p=a.h(0,q)
if(p==null)this.k(B.n,"Missing parent "+q)
r.a.db=p}for(s=this.w,q=s.length,o=t.D,n=0;n<s.length;s.length===q||(0,A.a4)(s),++n){m=s[n]
l=A.jn(o)
for(k=m;k!=null;k=k.db)if(!l.l(0,k))this.k(B.n,"Cyclic parenting")}},
aB(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=this.w,r=s.length-1,q=null;r>=0;--r){if(!(r<s.length))return A.a(s,r)
p=s[r]
if(!p.ch){if(!p.e)o=(p.b!=null||p.f!=null)&&a>=p.c&&a<p.d
else o=!1
o=!o}else o=!0
if(o)continue
o=p.a.e.q(a)
if(0>=o.length)return A.a(o,0)
if(B.b.E(B.c.C(B.b.K(255*B.b.E(o[0])/100),0,255)*p.b_(a)/255)===0)continue
n=p.ay
m=p.aB(a)
if(m==null)continue
if(n!=null){o=p.y
l=o===2||o===4
if(!n.e)o=(n.b!=null||n.f!=null)&&a>=n.c&&a<n.d
else o=!1
if(o){o=n.a.e.q(a)
if(0>=o.length)return A.a(o,0)
k=B.b.E(B.c.C(B.b.K(255*B.b.E(o[0])/100),0,255)*n.b_(a)/255)>0}else k=!1
if(!k){if(!l)continue}else if(!l){j=n.aB(a)
if(j==null)continue
m=m.bH(j)
if(m.a>=m.c||m.b>=m.d)continue}}q=A.cC(q,m)}if(q==null)return null
i=q.bH(this.gdR())
return i.gM(0)?null:i},
dG(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h="p",g=a==null?A.Y(t.N,t.z):i.aA(0,a,b)
i.T(g,b,B.b4)
for(s=["rx","ry","rz","or"],r=s.length,q=0;q<r;++q){p=s[q]
if(g.h(0,p)!=null)i.k(new A.d(b,p),"3D transform")}s=t.n
o=i.L(g.h(0,"sk"),new A.d(b,"sk"),1,A.f([0],s))
n=i.L(g.h(0,"sa"),new A.d(b,"sa"),1,A.f([0],s))
m=g.h(0,h)
if(m instanceof A.x&&J.l(m.h(0,"s"),!0)){l=i.aA(0,m,new A.d(b,h))
i.T(l,new A.d(b,h),B.aV)
k=i.L(l.h(0,"x"),new A.d(new A.d(b,h),"x"),1,A.f([0],s))
j=i.L(l.h(0,"y"),new A.d(new A.d(b,h),"y"),1,A.f([0],s))
m=null}else{k=null
j=null}return A.jH(i.aJ(g.h(0,"a"),new A.d(b,"a"),2,A.f([0,0],s),!0),i.aJ(m,new A.d(b,h),2,A.f([0,0],s),!0),i.fZ(g.h(0,"s"),new A.d(b,"s"),2,A.f([100,100],s),100),i.L(g.h(0,"r"),new A.d(b,"r"),1,A.f([0],s)),i.L(g.h(0,"o"),new A.d(b,"o"),1,A.f([100],s)),k,j,o,n)},
f3(b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5="Expected object",a6="ty",a7="mn",a8="en",a9="ef",b0=t.j
b0.a(b3)
if(b1==null)return B.aJ
if(!b0.b(b1))a4.k(b2,"Expected effects array")
for(s=J.c7(b3),r=t.n,q=t.P,p=null,o=null,n=0;m=J.U(b1),n<m.gm(b1);++n){l=new A.d(b2,n)
m=m.h(b1,n)
if(!q.b(m))a4.k(new A.d(b2,n),a5)
a4.T(m,l,B.b0)
k=J.l(m.h(0,a6),21)&&J.l(m.h(0,a7),"ADBE Fill")
j=J.l(m.h(0,a6),28)&&J.l(m.h(0,a7),"ADBE Set Matte3")
i=J.l(m.h(0,a6),5)&&J.l(m.h(0,a7),"ADBE Layer Control")
h=!k
if(h&&!j&&!i)a4.k(l,"Unsupported visual effect")
if(J.l(m.h(0,a8),0)||J.l(m.h(0,a8),!1))continue
if(m.h(0,a8)!=null&&!J.l(m.h(0,a8),1)&&!J.l(m.h(0,a8),!0))a4.k(new A.d(l,a8),"Invalid effect enabled flag")
if(!h||j){if(p!=null||o!=null)a4.k(l,"Multiple visual effects")
g=k?B.a9:B.ac
f=m.h(0,a9)
if(!b0.b(f)||J.aH(f)!==g.length)a4.k(new A.d(l,a9),"Invalid effect parameters")
e=new A.fT(a4,l,f,g)
d=new A.fU(a4,e,l)
if(k){for(m=[0,1,3,4,5],h=m.length,c=0;c<h;++c)d.$2(m[c],0)
p=new A.es(e.$2$dimensions(2,3),e.$1(6))}else{for(m=[B.aE,B.aF,B.aG,B.aH,B.aI],h=m.length,c=0;c<h;++c){b=m[c]
d.$2(b.a,b.b)}a=e.$1(0)
m=a.q(0)
if(0>=m.length)return A.a(m,0)
a0=m[0]
a1=new A.d(new A.d(new A.d(l,a9),0),"v")
if(a.a==null||a0<=0||a0!==B.b.eg(a0))a4.k(a1,"Expected a static layer index")
o=new A.N(B.b.K(a0),a1)}continue}a2=m.h(0,a9)
if(!b0.b(a2)||J.aH(a2)!==1)a4.k(l,"Invalid layer control")
m=J.kg(a2)
if(!q.b(m))a4.k(new A.d(new A.d(l,a9),0),a5)
a4.T(m,new A.d(new A.d(l,a9),0),B.F)
if(!J.l(m.h(0,a6),10)||!J.l(m.h(0,a7),"ADBE Layer Control-0001"))a4.k(l,"Unsupported effect control")
a=a4.L(m.h(0,"v"),new A.d(new A.d(new A.d(l,a9),0),"v"),1,A.f([0],r))
a3=a.a
if(a3==null)a3=a.b.e
for(m=a3.length,c=0;c<m;++c){a0=a3[c]
if(a0===B.b.eg(a0))h=a0!==0&&!s.aw(b3,new A.fS(a0))
else h=!0
if(h)a4.k(l,"Missing layer control target")}}return new A.N(p,o)},
fj(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a!=null)s=t.j.b(a)&&J.eR(a)
else s=!0
if(s)return null
if(!t.j.b(a)||J.aH(a)!==1)d.k(b,"Expected one Inner Shadow style")
r=new A.d(b,0)
q=d.aA(0,J.kg(a),r)
if(!J.l(q.h(0,"ty"),2))d.k(new A.d(r,"ty"),"Unsupported layer style")
d.T(q,r,B.aP)
p=new A.fZ(d,q,r)
for(s=["s","ch","no"],o=s.length,n=0;n<o;++n){m=s[n]
if(!J.l(p.$2(m,0),0))d.k(new A.d(r,m),"Unsupported Inner Shadow parameter")}if(!J.l(p.$2("bm",1),1))d.k(new A.d(r,"bm"),"Inner Shadow requires Multiply")
l=d.L(q.h(0,"c"),new A.d(r,"c"),3,A.f([0,0,0],t.n))
if(l.a==null)d.k(new A.d(r,"c"),"Animated Inner Shadow")
k=l.q(0)
s=p.$2("o",100)
if(typeof s!=="number")return s.ac()
j=B.c.C(B.b.E(s*255/100),0,255)
s=p.$2("a",0)
if(typeof s!=="number")return s.P()
i=B.b.P(s,360)*3.141592653589793/180
h=p.$2("d",0)
if(h<0)d.k(new A.d(r,"d"),"Negative Inner Shadow distance")
if(h===0||j===0)return null
s=Math.cos(i)
o=Math.sin(i)
g=k.length
if(0>=g)return A.a(k,0)
f=B.c.C(B.b.E(k[0]*255),0,255)
if(1>=g)return A.a(k,1)
e=B.c.C(B.b.E(k[1]*255),0,255)
if(2>=g)return A.a(k,2)
return A.kT(-s*h,o*h,(j<<24|f<<16|e<<8|B.c.C(B.b.E(k[2]*255),0,255))>>>0)},
dh(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=c.b=null
c.c=!1
s=this.dF(a,b,-1,A.f([],t.n),new A.h_(c,this,a))
r=A.f([],t.hg)
q=s.b
if(q!=null&&c.c){p=c.a
p.toString
o=q.a.length
n=A.kv(o,!1,!1,t.y)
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
B.a.l(r,new A.N(e,d))}}this.a8(s.gbf()/6|0,b)
p=c.b
return new A.at(s,p!==!1,r,!1)},
d3(e4,e5,e6,e7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8=this,d9=null,e0="d",e1="Path direction",e2="ks",e3="r"
if(e7>64)d8.k(e5,"Shape group nesting exceeds 64")
if(!t.j.b(e4))d8.k(e5,"Expected shape list")
s=t.r
r=A.f([],s)
q=A.f([],t.V)
for(p=t.P,o=t.aT,n=t.eU,m=n.i("m.E"),l=t.n,k=t.u,j=t.S,i=t.W,h=t.fq,g=t.bs,f=t.fP,e=e7+1,d=d9,c=0;b=J.U(e4),c<b.gm(e4);++c){a=new A.d(e5,c)
d8.a8(1,a)
a0=b.h(e4,c)
if(!p.b(a0))d8.k(a,"Expected object")
a1=a0.h(0,"ty")
a2=a0.h(0,"bm")
if(a2==null)a3=0
else a3=A.n(a2)?a2:A.bB(a2)
if(a3==null||a3<0||a3>16)d8.k(new A.d(a,"bm"),"Blend mode "+A.y(a0.h(0,"bm")))
a4=J.l(a0.h(0,"hd"),!0)
switch(a1){case"tr":if(d!=null||c!==b.gm(e4)-1)d8.k(a,"Transform must be last and unique")
d=d8.dG(a0,a)
break
case"gr":d8.T(a0,a,B.aU)
a5=d8.d3(a0.h(0,"it"),new A.d(a,"it"),e6,e)
if(!a4){B.a.l(r,a5)
B.a.l(q,a5)}break
case"sh":d8.T(a0,a,B.aW)
if(a0.h(0,e0)!=null&&!J.l(a0.h(0,e0),1)&&!J.l(a0.h(0,e0),2)&&!J.l(a0.h(0,e0),3))d8.k(new A.d(a,e0),e1)
if(a0.h(0,e2)==null)d8.k(new A.d(a,e2),"Missing path data")
a6=e6.cE(a0.h(0,e2),new A.d(a,e2))
if(J.l(a0.h(0,e0),3)&&!a6.w)a6=new A.at(a6.e,a6.f,a6.r,!0)
if(!a4)B.a.l(r,new A.W(a6))
break
case"rc":case"el":d8.T(a0,a,B.b1)
if(a0.h(0,e0)!=null&&!J.l(a0.h(0,e0),1)&&!J.l(a0.h(0,e0),2)&&!J.l(a0.h(0,e0),3))d8.k(new A.d(a,e0),e1)
a7=d8.aJ(a0.h(0,"p"),new A.d(a,"p"),2,A.f([0,0],l),!0)
a8=d8.aJ(a0.h(0,"s"),new A.d(a,"s"),2,A.f([0,0],l),!0)
a9=d8.L(a0.h(0,e3),new A.d(a,e3),1,A.f([0],l))
d8.a8(8,a)
if(!a4)B.a.l(r,new A.W(new A.aT(J.l(a1,"el"),J.l(a0.h(0,e0),3),a7,a8,a9)))
break
case"sr":d8.T(a0,a,B.b_)
b0=a0.h(0,"sy")
if(b0==null)b0=1
b=J.aG(b0)
if(!b.G(b0,1)&&!b.G(b0,2))d8.k(new A.d(a,"sy"),"PolyStar type "+A.y(b0))
if(a0.h(0,e0)!=null&&!J.l(a0.h(0,e0),1)&&!J.l(a0.h(0,e0),2)&&!J.l(a0.h(0,e0),3))d8.k(new A.d(a,e0),e1)
b1=d8.L(a0.h(0,"pt"),new A.d(a,"pt"),1,A.f([5],l))
a7=d8.aJ(a0.h(0,"p"),new A.d(a,"p"),2,A.f([0,0],l),!0)
b2=d8.L(a0.h(0,e3),new A.d(a,e3),1,A.f([0],l))
b3=d8.L(a0.h(0,"or"),new A.d(a,"or"),1,A.f([0],l))
b4=d8.L(a0.h(0,"os"),new A.d(a,"os"),1,A.f([0],l))
if(b.G(b0,1))b5=a0.h(0,"ir")!=null?d8.L(a0.h(0,"ir"),new A.d(a,"ir"),1,A.f([0],l)):new A.E(new Float32Array(A.ae(A.f([0],l))),d9,!1,$.bp(),!1)
else b5=d9
if(b.G(b0,1))b6=a0.h(0,"is")!=null?d8.L(a0.h(0,"is"),new A.d(a,"is"),1,A.f([0],l)):new A.E(new Float32Array(A.ae(A.f([0],l))),d9,!1,$.bp(),!1)
else b6=d9
d8.a8(12,a)
if(!a4)B.a.l(r,new A.W(new A.b1(b.G(b0,1),J.l(a0.h(0,e0),3),b1,a7,b2,b3,b4,b5,b6)))
break
case"tm":d8.T(a0,a,B.b3)
b7=a0.h(0,"m")
if(b7==null)b7=1
b=J.aG(b7)
if(!b.G(b7,1)&&!b.G(b7,2))d8.k(new A.d(a,"m"),"Trim mode")
a2=A.f([],s)
b8=new A.bF(a2,d8.L(a0.h(0,"s"),new A.d(a,"s"),1,A.f([0],l)),d8.L(a0.h(0,"e"),new A.d(a,"e"),1,A.f([100],l)),d8.L(a0.h(0,"o"),new A.d(a,"o"),1,A.f([0],l)),b.G(b7,2),A.Y(j,i))
if(!a4){b9=A.f([],h)
new A.fY(d8,a,b9).$1(r)
B.a.a4(a2,new A.Z(b9,g.a(new A.fW()),f))
for(c0=0;c0<b9.length;++c0)b9[c0].a=new A.bl(b8,c0)}d8.a8(1,a)
break
case"fl":case"st":case"gf":case"gs":d8.T(a0,a,B.aN)
b=J.aG(a1)
c1=b.G(a1,"st")||b.G(a1,"gs")
if(c1)d8.y=!0
c2=c1?d8.f_(a0.h(0,e0),new A.d(a,e0)):d9
c3=a0.h(0,e3)
if(c3==null)c3=1
a2=J.aG(c3)
if(!a2.G(c3,1)&&!a2.G(c3,2))d8.k(new A.d(a,e3),"Fill rule")
c4=a0.h(0,"lc")
if(c4==null)c5=1
else c5=A.n(c4)?c4:A.bB(c4)
c4=a0.h(0,"lj")
if(c4==null)c6=1
else c6=A.n(c4)?c4:A.bB(c4)
if(c5==null||c5<1||c5>3||c6==null||c6<1||c6>3)d8.k(a,"Stroke cap/join")
c7=d8.fY(a0.h(0,"c"),new A.d(a,"c"),3,A.f([0,0,0],l),!1)
c7.f=!0
c8=c7.a
if(c8==null)c8=c7.b.e
for(c4=c8.length,c9=c8.$flags|0,d0=0;d0<c4;d0+=3){d1=!0
if(!(c8[d0]>1)){d2=d0+1
if(!(d2<c4))return A.a(c8,d2)
if(!(c8[d2]>1)){d1=d0+2
if(!(d1<c4))return A.a(c8,d1)
d1=c8[d1]>1}}if(d1)for(d3=0;d3<3;++d3){d1=d0+d3
if(!(d1<c4))return A.a(c8,d1)
d2=c8[d1]
c9&2&&A.c(c8)
c8[d1]=d2/255}}d4=d8.L(a0.h(0,"o"),new A.d(a,"o"),1,A.f([100],l))
d5=d8.L(a0.h(0,"w"),new A.d(a,"w"),1,A.f([1],l))
if(!a4){d8.a8(r.length+2,a)
c4=A.bu(r,k)
a2=a2.G(c3,2)
c9=a0.h(0,"ml")
if(c9==null)c9=4
c9=d8.N(c9,new A.d(a,"ml"))
B.a.l(q,A.jG(c4,c7,d4,d5,c1,a2,c5,c6,c9,c2,b.G(a1,"gf")||b.G(a1,"gs")?d8.ff(a0,a):d9))}else d8.a8(2,a)
break
case"mm":d8.T(a0,a,B.aX)
b=a0.h(0,"mm")
if(b==null)b7=1
else b7=A.n(b)?b:A.bB(b)
if(b7==null||b7<1||b7>5)d8.k(new A.d(a,"mm"),"Shape op mm mode "+A.y(a0.h(0,"mm")))
if(!a4&&r.length!==0){d8.a8(r.length+1,a)
d6=A.bu(new A.da(r,o.a(new A.fX()),n),m)
if(d6.length===1)d7=b7===4||r.length>1
else d7=!1
B.a.j(r)
if(d6.length!==0)B.a.l(r,d7?B.a.gah(d6):new A.W(new A.aR(d6,b7)))}else{if(a4)B.a.j(r)
d8.a8(1,a)}break
default:d8.k(new A.d(a,"ty"),"Shape op "+A.y(a1))}}if(d==null){s=$.j7()
s=A.jH(s,s,$.j5(),$.j6(),$.j4(),d9,d9,d9,d9)}else s=d
return A.jE(r,q,s)},
fg(a,b,c){return this.d3(a,b,c,0)},
f_(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(a==null)return null
if(!t.j.b(a))j.k(b,"Expected dash array")
s=A.f([],t.gC)
for(r=t.n,q=t.P,p=null,o=0;n=J.U(a),o<n.gm(a);++o){m=new A.d(b,o)
n=n.h(a,o)
if(!q.b(n))j.k(new A.d(b,o),"Expected object")
j.T(n,m,B.b2)
l=j.L(n.h(0,"v"),new A.d(m,"v"),1,A.f([0],r))
k=n.h(0,"n")
n=J.aG(k)
if(n.G(k,"o")){if(p!=null)j.k(m,"Duplicate dash offset")
p=l}else if(n.G(k,(s.length&1)===0?"d":"g"))B.a.l(s,l)
else j.k(new A.d(m,"n"),"Expected alternating dash/gap")}q=s.length
if(q===0)return null
if((q&1)===1)B.a.l(s,B.a.gaz(s))
return A.kQ(s,p==null?A.jA(A.f([0],r)):p)},
ff(a,b){var s,r,q,p,o,n,m,l,k=this
t.P.a(a)
s=k.aA(0,a.h(0,"g"),new A.d(b,"g"))
k.T(s,new A.d(b,"g"),B.b5)
r=s.h(0,"p")
r=A.n(r)?r:A.bB(r)
if(r==null||r<=0)k.k(new A.d(new A.d(b,"g"),"p"),"Invalid gradient stop count")
q=t.n
p=k.dF(s.h(0,"k"),new A.d(new A.d(b,"g"),"k"),-1,A.f([],q),new A.fV(k,r))
if(!J.l(a.h(0,"t"),1)&&!J.l(a.h(0,"t"),2))k.k(new A.d(b,"t"),"Gradient type")
o=k.aJ(a.h(0,"s"),new A.d(b,"s"),2,A.f([0,0],q),!0)
n=k.aJ(a.h(0,"e"),new A.d(b,"e"),2,A.f([0,0],q),!0)
m=J.l(a.h(0,"t"),2)
l=a.h(0,"h")==null?null:k.L(a.h(0,"h"),new A.d(b,"h"),1,A.f([0],q))
return A.kS(r,p,o,n,m,l,a.h(0,"a")==null?null:k.L(a.h(0,"a"),new A.d(b,"a"),1,A.f([0],q)))},
b7(a,b,c,d,e,f,g,h){var s,r,q,p,o=this
t.dg.a(d)
t.c.a(e)
if(a==null)return g?A.nc(d):A.jA(d)
s=o.aA(0,a,b)
o.T(s,b,B.G)
if(s.h(0,"a")!=null&&!J.l(s.h(0,"a"),0)&&!J.l(s.h(0,"a"),1))o.k(new A.d(b,"a"),"Invalid animated flag")
if(s.h(0,"x")!=null&&!J.l(s.h(0,"x"),""))o.k(new A.d(b,"x"),"Expressions")
r=new A.d(b,"k")
q=s.h(0,"k")
if(!J.l(s.h(0,"a"),1)){if(t.j.b(q)){p=J.U(q)
p=p.gaP(q)&&p.gab(q) instanceof A.x&&J.ap(p.gab(q),"t")!=null}else p=!1
p=!p}else p=!1
if(p)return new A.E(o.bs(q,r,c,h,e,null,0,0),null,!1,$.bp(),!1)
if(!t.j.b(q)||J.eR(q))o.k(r,"Expected keyframes")
return o.eR(q,r,c,h,f,e)},
L(a,b,c,d){return this.b7(a,b,c,d,null,!1,!0,0)},
aJ(a,b,c,d,e){return this.b7(a,b,c,d,null,e,!0,0)},
fY(a,b,c,d,e){return this.b7(a,b,c,d,null,!1,e,0)},
dF(a,b,c,d,e){return this.b7(a,b,c,d,e,!1,!0,0)},
fZ(a,b,c,d,e){return this.b7(a,b,c,d,null,!1,!0,e)},
cd(a,b,c,d){var s
A.j(c)
if(b==null)return new Float32Array(c)
if(c!==d){s=a.a
s.toString
this.k(s,"Morph topology/component count changes")}return b},
bs(a,b,c,d,e,f,g,h){var s,r,q,p,o,n=this
t.c.a(e)
if(e!=null)return e.$5(a,b,f,g,h)
if(f==null)s=new Float32Array(c)
else s=f
if(t.j.b(a)){r=J.U(a)
if(r.gm(a)<c)n.k(b,"Expected "+c+" components")
for(q=0;q<c;++q){p=g+q
o=n.bI(r.h(a,q),b,q)
s.$flags&2&&A.c(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(c===2&&r.gm(a)>2&&n.N(r.h(a,2),b)!==d)n.k(b,"Non-planar component")}else{if(c!==1)n.k(b,"Expected "+c+" components")
r=n.bI(a,b,0)
s.$flags&2&&A.c(s)
if(!(g>=0&&g<s.length))return A.a(s,g)
s[g]=r}return s},
eR(e5,e6,e7,e8,e9,f0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1=this,e2=null,e3="Expected object",e4=t.j
e4.a(e5)
t.c.a(f0)
s=J.c7(e5)
r=s.gaz(e5)
q=t.P
p=q.b(r)
o=p?r.h(0,"t"):e2
n=!1
if(p)if(r.h(0,"e")!=null){if(!J.l(r.h(0,"h"),1))if(typeof o=="number"){p=e1.e
p===$&&A.G()
p=o<p}else p=n
else p=n
n=p}p=s.gm(e5)
m=p+(n?1:0)
l=new Float64Array(m)
p=m*3
k=new Int32Array(p)
for(j=s.gH(e5),i=0,h=0,g=!1;j.v();){f=j.gD()
if(!q.b(f))continue
if(f.h(0,"e")!=null)++i
if(f.h(0,"i")!=null&&f.h(0,"o")!=null&&!J.l(f.h(0,"h"),1))++h
g=B.u.bO(g,f.h(0,"to")!=null)}j=h*(e9?8:4)
e=new Float64Array(j)
if(g)d=new Float32Array(m*4)
else d=e2
c=A.eo()
b=A.eo()
a=A.eo()
a0=A.eo()
for(a1=2*m,a2=m-1,a3=m+i,a4=e1.a.a,a5=e7===2,a6=m,a7=0,a8=0,a9=0;a9<s.gm(e5);++a9){b0=new A.d(e6,a9)
b1=s.h(e5,a9)
if(!q.b(b1))e1.k(b0,e3)
e1.T(b1,b0,B.aQ)
b2=b1.h(0,"to")
b3=b1.h(0,"ti")
b4=b2==null
b5=!b4
if(b5)e1.dM(b2,"to",e7,b0,d,a9*4)
b6=b3==null
if(!b6)e1.dM(b3,"ti",e7,b0,d,a9*4+2)
if(b4!==b6)e1.k(b0,"Incomplete spatial tangents")
b7=e1.bI(b1.h(0,"t"),b0,"t")
b4=a9===0
if(!b4){b6=a9-1
if(!(b6>=0&&b6<m))return A.a(l,b6)
b6=b7<=l[b6]}else b6=!1
if(b6)e1.k(b0,"Keyframe times must increase")
if(!(a9<m))return A.a(l,a9)
l[a9]=b7
b8=b1.h(0,"s")
b9=b1.h(0,"e")
if(b4){if(b8==null)e1.k(b0,"Missing initial keyframe value")
c0=e1.bs(b8,new A.d(b0,"s"),e7,e8,f0,e2,0,0)
if(b.b!==b)A.z(A.f7(""))
b.b=c0
if(a.b!==a)A.z(A.f7(""))
b4=a.b=c0.length
if(a4)b6=b4>=32
else b6=!1
if(b6)b4=(b4+3&4294967292)>>>0
if(a0.b!==a0)A.z(A.f7(""))
a0.b=b4
b4=new Float32Array(a3*b4)
if(c.b!==c)A.z(A.f7(""))
c.b=b4
b6=a.b
if(b6===a)A.z(A.aq(""))
B.k.A(b4,0,b6,c0)}else{b4=a0.b
if(b4===a0)A.z(A.aq(""))
if(typeof b4!=="number")return A.ah(b4)
c1=a9*b4
if(b8==null){b4=c.b
if(b4===c)A.z(A.aq(""))
b6=a.b
if(b6===a)A.z(A.aq(""))
if(typeof b6!=="number")return A.ah(b6)
J.kh(b4,c1,c1+b6,b4,a8)}else{b4=c.b
if(b4===c)A.z(A.aq(""))
b6=a.b
if(b6===a)A.z(A.aq(""))
e1.bs(b8,new A.d(b0,"s"),e7,e8,f0,b4,c1,b6)}}c2=J.l(b1.h(0,"h"),1)
c3=(c2?1:0)|8
if(b5)c3|=4
b4=a0.b
if(b4===a0)A.z(A.aq(""))
if(typeof b4!=="number")return A.ah(b4)
a8=a9*b4
if(b9!=null){c4=a6+1
c1=a6*b4
b4=c.b
if(b4===c)A.z(A.aq(""))
b5=a.b
if(b5===a)A.z(A.aq(""))
e1.bs(b9,new A.d(b0,"e"),e7,e8,f0,b4,c1,b5)
b4=m+a9
k.$flags&2&&A.c(k)
if(!(b4>=0&&b4<p))return A.a(k,b4)
k[b4]=c1
c3=(c3|2)>>>0
a8=c1
a6=c4}else{b5=Math.min(a9+1,a2)
B.f.p(k,m+a9,b5*b4)}b4=a1+a9
if(!(b4>=0&&b4<p))return A.a(k,b4)
k[b4]=a7
if(!c2&&b1.h(0,"o")!=null&&b1.h(0,"i")!=null){b4=b1.h(0,"o")
if(!q.b(b4))e1.k(new A.d(b0,"o"),e3)
b1=b1.h(0,"i")
if(!q.b(b1))e1.k(new A.d(b0,"i"),e3)
c5=b4.h(0,"x")
c6=b4.h(0,"y")
c7=b1.h(0,"x")
c8=b1.h(0,"y")
c9=e1.bu(c5,b0)
d0=e1.bu(c6,b0)
d1=e1.bu(c7,b0)
d2=e1.bu(c8,b0)
d3=Math.max(Math.max(c9,d0),Math.max(d1,d2))
b1=!1
if(d3!==1){b4=a.b
if(b4===a)A.z(A.aq(""))
if(d3!==b4)b1=!(a5&&d3===3)}if(b1)e1.k(b0,"Easing component count")
b1=!0
if(c9===1||c9===d3)if(d0===1||d0===d3)if(d1===1||d1===d3)b1=!(d2===1||d2===d3)
if(b1)e1.k(b0,"Easing component mismatch")
if(e9){b1=a.b
if(b1===a)A.z(A.aq(""))}else{b1=a.b
if(b1===a)A.z(A.aq(""))
b1=Math.min(A.lB(b1),1)}d4=Math.min(A.lB(b1),d3)
c3=(c3|d4<<4)>>>0
for(b1=e4.b(c8),b4=e4.b(c7),b5=e4.b(c6),b6=e4.b(c5),d5=0;d5<d4;++d5){if(b6){d6=J.U(c5)
d6=d6.h(c5,d6.gm(c5)===1?0:d5)}else d6=c5
d7=B.b.C(A.dE(d6),0,1)
if(b5){d6=J.U(c6)
d6=d6.h(c6,d6.gm(c6)===1?0:d5)}else d6=c6
A.dE(d6)
if(b4){d8=J.U(c7)
d8=d8.h(c7,d8.gm(c7)===1?0:d5)}else d8=c7
d9=B.b.C(A.dE(d8),0,1)
if(b1){d8=J.U(c8)
d8=d8.h(c8,d8.gm(c8)===1?0:d5)}else d8=c8
A.dE(d8)
e0=a7+1
if(!(a7>=0&&a7<j))return A.a(e,a7)
e[a7]=d7
a7=e0+1
if(!(e0>=0&&e0<j))return A.a(e,e0)
e[e0]=d6
e0=a7+1
if(!(a7>=0&&a7<j))return A.a(e,a7)
e[a7]=d9
a7=e0+1
if(!(e0>=0&&e0<j))return A.a(e,e0)
e[e0]=d8
if(d7!==d6||d9!==d8)c3=(c3&4294967287)>>>0}}if(!(a9<p))return A.a(k,a9)
k[a9]=c3}if(m===1)return new A.E(b.av(),e2,!1,$.bp(),!1)
if(n){e4=a0.av()
if(typeof e4!=="number")return A.ah(e4)
c1=a2*e4
e4=e1.e
e4===$&&A.G()
if(!(a2>=0))return A.a(l,a2)
l[a2]=e4
e4=c.av()
s=a.av()
if(typeof s!=="number")return A.ah(s)
J.kh(e4,c1,c1+s,c.av(),a8)
if(!(a2<p))return A.a(k,a2)
k[a2]=8
s=m+a2
k.$flags&2&&A.c(k)
if(!(s>=0&&s<p))return A.a(k,s)
k[s]=c1
a2=a1+a2
if(!(a2>=0&&a2<p))return A.a(k,a2)
k[a2]=a7}e4=a.av()
s=a0.av()
q=c.av()
if(a7===j)p=e
else{p=new Float64Array(a7)
B.e.A(p,0,a7,e)}p=A.mI(l,e4,s,k,q,p,d,a4)
return new A.E(e2,p,a4,new Float32Array(p.b),!1)},
dM(a,b,c,d,e,f){var s,r,q,p,o=this
if(!t.j.b(a)||J.aH(a)<2)o.k(new A.d(d,b),"Invalid spatial tangent")
if(c!==2&&J.mc(a,new A.h1()))o.k(new A.d(d,b),"Spatial tangent on non-position")
s=J.U(a)
r=o.N(s.h(a,0),d)
q=o.N(s.h(a,1),d)
if(e!=null){e.$flags&2&&A.c(e)
s=e.length
if(!(f<s))return A.a(e,f)
e[f]=r
p=f+1
if(!(p<s))return A.a(e,p)
e[p]=q}},
bu(a,b){var s,r
if(!t.j.b(a)){this.N(a,b)
return 1}for(s=J.c7(a),r=s.gH(a);r.v();)this.N(r.gD(),b)
return s.gm(a)}}
A.h2.prototype={
$1(a){var s=this
return t.D.a(a).bb(s.a,s.b,s.d,s.c)},
$S:35}
A.fT.prototype={
$2$dimensions(a,b){var s,r,q=this,p=new A.d(new A.d(q.b,"ef"),a),o=q.a,n=o.aA(0,J.ap(q.c,a),p)
o.T(n,p,B.F)
s=n.h(0,"ty")
r=q.d
if(!(a>=0&&a<r.length))return A.a(r,a)
if(!J.l(s,r[a])||n.h(0,"v")==null)o.k(p,"Invalid effect parameter")
return o.L(n.h(0,"v"),new A.d(p,"v"),b,A.f([],t.n))},
$1(a){return this.$2$dimensions(a,1)},
$S:36}
A.fU.prototype={
$2(a,b){var s,r=this.b.$1(a)
if(r.a!=null){s=r.q(0)
if(0>=s.length)return A.a(s,0)
s=s[0]!==b}else s=!0
if(s)this.a.k(new A.d(new A.d(new A.d(this.c,"ef"),a),"v"),"Unsupported effect parameter value")},
$S:7}
A.fS.prototype={
$1(a){return J.l(J.ap(a,"ind"),this.a)},
$S:13}
A.fZ.prototype={
$2(a,b){var s=this.a,r=this.c,q=s.L(this.b.h(0,a),new A.d(r,a),1,A.f([b],t.n))
if(q.a==null)s.k(new A.d(r,a),"Animated Inner Shadow")
s=q.q(0)
if(0>=s.length)return A.a(s,0)
return s[0]},
$S:38}
A.h_.prototype={
$5(a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="Invalid path topology",a5=t.j
if(a5.b(a6)){s=J.U(a6)
s=s.gm(a6)===1&&s.gab(a6) instanceof A.x}else s=!1
if(s)a6=J.mh(a6)
s=this.b
r=s.aA(0,a6,a7)
s.T(r,a7,B.aO)
q=r.h(0,"c")
if(!A.aW(q))s.k(new A.d(a7,"c"),"Expected closed flag")
p=this.a
o=p.b
if(o==null){p.b=q
o=q}p.c=B.u.bO(p.c,q!==o)
o=a7.a
n=o==null?null:o.b
if(A.n(n)){m=p.a
if(m==null){o=J.aH(a5.a(J.ap(this.c,"k")))
m=p.a=new Uint8Array(o*2)}p=a7.b==="e"?1:0
p=n*2+p
o=q?1:2
m.$flags&2&&A.c(m)
if(!(p>=0&&p<m.length))return A.a(m,p)
m[p]=o}l=r.h(0,"v")
k=r.h(0,"i")
j=r.h(0,"o")
if(l instanceof A.ci&&k instanceof A.ci&&j instanceof A.ci){i=l.b
if(i!==k.b||i!==j.b)s.k(a7,a4)
h=s.cd(a7,a8,i*6,b0)
g=l.a
f=k.a
e=j.a
for(a5=g.length,s=h.$flags|0,p=f.length,o=e.length,d=0;d<i;++d){c=d*2
b=a9+d*6
if(!(c<a5))return A.a(g,c)
a=g[c]
s&2&&A.c(h)
a0=h.length
if(!(b>=0&&b<a0))return A.a(h,b)
h[b]=a
a=b+1
a1=c+1
if(!(a1<a5))return A.a(g,a1)
a2=g[a1]
if(!(a<a0))return A.a(h,a)
h[a]=a2
a2=b+2
if(!(c<p))return A.a(f,c)
a=f[c]
if(!(a2<a0))return A.a(h,a2)
h[a2]=a
a=b+3
if(!(a1<p))return A.a(f,a1)
a2=f[a1]
if(!(a<a0))return A.a(h,a)
h[a]=a2
a2=b+4
if(!(c<o))return A.a(e,c)
a=e[c]
if(!(a2<a0))return A.a(h,a2)
h[a2]=a
a=b+5
if(!(a1<o))return A.a(e,a1)
a1=e[a1]
if(!(a<a0))return A.a(h,a)
h[a]=a1}return h}p=!0
if(a5.b(l))if(a5.b(k))if(a5.b(j)){a5=J.U(l)
a5=a5.gm(l)!==J.aH(k)||a5.gm(l)!==J.aH(j)}else a5=p
else a5=p
else a5=p
if(a5)s.k(a7,a4)
a5=J.U(l)
h=s.cd(a7,a8,a5.gm(l)*6,b0)
a3=new A.h0(s,a7,h)
for(d=0;d<a5.gm(l);++d){b=a9+d*6
a3.$2(a5.h(l,d),b)
a3.$2(J.ap(k,d),b+2)
a3.$2(J.ap(j,d),b+4)}return h},
$S:14}
A.h0.prototype={
$2(a,b){var s,r,q,p,o,n,m=this
if(!t.j.b(a)||J.aH(a)!==2)m.a.k(m.b,"Expected 2D path point")
s=m.c
r=m.a
q=J.U(a)
p=m.b
o=r.N(q.h(a,0),p)
s.$flags&2&&A.c(s)
n=s.length
if(!(b>=0&&b<n))return A.a(s,b)
s[b]=o
o=b+1
p=r.N(q.h(a,1),p)
if(!(o<n))return A.a(s,o)
s[o]=p},
$S:40}
A.fY.prototype={
$1(a){var s,r,q,p,o,n,m=this
t.cH.a(a)
for(s=a.length,r=m.a,q=m.b,p=m.c,o=0;o<a.length;a.length===s||(0,A.a4)(a),++o){n=a[o]
r.a8(1,q)
if(n instanceof A.W)B.a.l(p,n)
if(n instanceof A.a8)m.$1(n.a)}},
$S:41}
A.fW.prototype={
$1(a){return t.bD.a(a).a},
$S:42}
A.fX.prototype={
$1(a){t.u.a(a)
return!(a instanceof A.a8)||a.ge8()},
$S:1}
A.fV.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=this
if(t.j.b(a)){s=J.U(a)
r=k.b*4
s=s.gm(a)<r||(s.gm(a)-r&1)===1}else s=!0
if(s)k.a.k(b,"Invalid gradient stops")
s=k.a
r=J.U(a)
q=s.cd(b,c,r.gm(a),e)
for(p=k.b,o=0;o<r.gm(a);++o){n=s.N(r.h(a,o),b)
if(o<p*4&&B.c.P(o,4)!==0){m=B.c.C(B.b.E(n*255),0,255)/255
n=m<=0.04045?m/12.92:Math.pow((m+0.055)/1.055,2.4)}l=d+o
q.$flags&2&&A.c(q)
if(!(l>=0&&l<q.length))return A.a(q,l)
q[l]=n}return q},
$S:14}
A.h1.prototype={
$1(a){return!J.l(a,0)},
$S:13}
A.h8.prototype={
cj(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h
t.ew.a(d)
t.be.a(e)
s=t.P
if(s.b(a)){r=a.h(0,"x")
if(typeof r=="string"&&r.length!==0){if(f){q=$.kc()
q=q.b.test(r)}else q=!1
if(q)return
for(q=d.length,p=c,o=0;o<q;++o){n=d[o]
p=A.n(n)?new A.d(p,n):new A.d(p,A.C(n))}if(this.fO(a,r,b,p,e==null?new A.bY(t.ao):e))return}for(q=a.gaj(),q=q.gH(q),m=t.j,l=t.h;q.v();){k=q.gD()
if(k==="k")continue
j=a.h(0,k)
if(!s.b(j))i=!m.b(j)||l.b(j)
else i=!1
if(i)continue
B.a.l(d,k)
this.cj(j,b,c,d,e,k==="ks"&&J.l(a.h(0,"ty"),"sh"))
if(0>=d.length)return A.a(d,-1)
d.pop()}}else{q=t.j
if(q.b(a)&&!t.h.b(a))for(m=J.U(a),l=t.h,h=0;h<m.gm(a);++h){j=m.h(a,h)
if(!s.b(j))k=!q.b(j)||l.b(j)
else k=!1
if(k)continue
B.a.l(d,h)
this.dK(j,b,c,d,e)
if(0>=d.length)return A.a(d,-1)
d.pop()}}},
h1(a,b,c,d){return this.cj(a,b,c,d,null,!1)},
dK(a,b,c,d,e){return this.cj(a,b,c,d,e,!1)},
fO(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null
t.P.a(a0)
t.bC.a(a4)
if(!a4.l(0,a0))b.a.k(a3,"Cyclic expression reference")
try{i=$.m5()
if(i.b.test(a1)){a0.B(0,"x")
return!0}s=new A.d(a3,"x")
r=$.m3().e3(a1)
if(r==null)b.a.k(s,"Unsupported expression syntax")
q=a2
p=null
i=$.kd()
h=r.b
if(1>=h.length)return A.a(h,1)
h=h[1]
h.toString
h=i.dN(0,h)
h=new A.cn(h.a,h.b,h.c)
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
p=b.cf(q,"nm",A.C(m))
if(p==null)f.k(s,"Missing/ambiguous content reference")
q=i.a(i.b(p.h(0,"it"))?p.h(0,"it"):B.B)}l=null
i=r.b
if(2>=i.length)return A.a(i,2)
switch(i[2]){case"transform.scale":i=b.cf(q,"ty","tr")
l=i==null?a:i.h(0,"s")
break
case"transform.rotation":i=b.cf(q,"ty","tr")
l=i==null?a:i.h(0,"r")
break
default:i=p
l=i==null?a:J.ap(i,"o")
break}k=l
j=f.aA(0,k,s)
if(j===a0){a0.B(0,"x")
return!0}b.dK(j,a2,s,A.f([],t.f),a4)
a0.j(0)
a0.a4(0,j)
return!1}finally{a4.B(0,a0)}},
cf(a,b,c){var s,r,q,p
for(s=J.cc(a),r=t.P,q=null;s.v();){p=s.gD()
if(!r.b(p)||!J.l(p.h(0,b),c))continue
if(q!=null)return null
q=p}return q}}
A.hT.prototype={
cE(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.aA(0,a,b),i=l.c,h=i.h(0,j)
if(h!=null)return h
n=J.ap(j,"x")
s=typeof n=="string"?$.kc().e3(n):null
if(s==null){k=k.dh(j,b)
i.p(0,j,k)
return k}r=new A.d(b,"x")
k.T(j,b,B.G)
if(J.ap(j,"a")!=null&&!J.l(J.ap(j,"a"),0)&&!J.l(J.ap(j,"a"),1))k.k(new A.d(b,"a"),"Invalid animated flag")
m=l.d
if(!m.l(0,j))k.k(r,"Cyclic path reference")
try{q=null
p=null
o=l.fX(s,r)
q=o.a
p=o.b
k=l.cE(q,p)
i.p(0,j,k)
return k}finally{m.B(0,j)}},
fX(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=a.b
if(1>=i.length)return A.a(i,1)
s=i[1]
s.toString
r=j.dc(j.b,s,B.n,b,"layer")
q=r.a
if(!J.l(q.h(0,"ty"),4))j.a.k(b,"Path reference needs a shape layer")
p=q.h(0,"shapes")
o=new A.d(r.b,"shapes")
s=$.kd()
if(2>=i.length)return A.a(i,2)
i=i[2]
i.toString
i=s.dN(0,i)
i=new A.cn(i.a,i.b,i.c)
s=t.d
while(i.v()){n=i.d
m=(n==null?s.a(n):n).b
if(1>=m.length)return A.a(m,1)
m=m[1]
m.toString
l=j.dc(p,m,o,b,"content")
q=l.a
o=l.b
p=J.l(q.h(0,"ty"),"gr")?q.h(0,"it"):null
if(p!=null)o=new A.d(o,"it")}k=q.h(0,"ks")
if(!J.l(q.h(0,"ty"),"sh")||!t.P.b(k))j.a.k(b,"Path reference needs a B\xe9zier path")
return new A.N(k,new A.d(o,"ks"))},
dc(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(t.j.b(a)){for(s=J.U(a),r=t.P,q=this.a,p="Ambiguous "+e+" reference: "+b,o=null,n=0,m=0;m<s.gm(a);++m){l=s.h(a,m)
if(r.b(l)&&J.l(l.h(0,"nm"),b)){if(o!=null)q.k(d,p)
n=m
o=l}}if(o!=null)return new A.N(o,new A.d(c,n))}this.a.k(d,"Missing "+e+" reference: "+b)}}
A.et.prototype={
a1(a,b,c){var s
A.oW(c,t.K,"T","_copy")
s=c.a(this.b.hF(c.a(a),c.i("0()").a(b)))
return s},
F(a){var s=t.A
s.a(a)
if(a.a!=null)return a
return this.a1(a,new A.hn(a),s)},
eh(a){return this.a1(a,new A.ho(this,a),t.d1)},
cK(a){var s=this,r=t.u
r.a(a)
if(a instanceof A.a8)return s.bN(a)
if(a instanceof A.W)return s.a1(a,new A.hh(s,a),r)
if(a instanceof A.bl)return s.a1(a,new A.hi(s,a),r)
if(a instanceof A.aR)return s.a1(a,new A.hj(s,a),r)
if(a instanceof A.at)return s.a1(a,new A.hk(s,a),r)
if(a instanceof A.aT)return s.a1(a,new A.hl(s,a),r)
if(a instanceof A.b1)return s.a1(a,new A.hm(s,a),r)
throw A.h(A.aE("Unknown compiled geometry"))},
hi(a){var s=t.G
s.a(a)
if(a instanceof A.a8)return this.bN(a)
if(a instanceof A.bk)return this.a1(a,new A.hb(this,a),s)
throw A.h(A.aE("Unknown compiled paint"))},
bN(a){return this.a1(a,new A.hd(this,a),t.eV)},
en(a){return this.a1(a,new A.hc(this,a),t.I)},
hT(a,b){return this.a1(b,new A.hp(this,b),t.e_)},
h7(a){return this.a1(a,new A.ha(this,a),t.bo)},
hC(a){var s=t.J
s.a(a)
return this.a1(a,new A.hf(this,a),s)},
cw(a){var s=t.D
s.a(a)
return this.a1(a,new A.he(this,a),s)},
cH(a){return this.a1(a,new A.hg(this,a),t.E)}}
A.hn.prototype={
$0(){var s=this.a,r=s.d.length
if(r===0)r=$.bp()
else r=new Float32Array(r)
return new A.E(s.a,s.b,s.c,r,s.f)},
$S:49}
A.ho.prototype={
$0(){var s,r,q=null,p=this.a,o=this.b,n=p.F(o.a),m=p.F(o.b),l=p.F(o.c),k=p.F(o.d),j=p.F(o.e),i=o.f
i=i==null?q:p.F(i)
s=o.r
s=s==null?q:p.F(s)
r=o.w
r=r==null?q:p.F(r)
o=o.x
return A.jH(n,m,l,k,j,i,s,r,o==null?q:p.F(o))},
$S:50}
A.hh.prototype={
$0(){return new A.W(this.a.cK(this.b.a))},
$S:51}
A.hi.prototype={
$0(){var s=this.b
return new A.bl(this.a.hT(0,s.a),s.b)},
$S:52}
A.hj.prototype={
$0(){var s=this.b,r=s.a,q=A.a3(r),p=q.i("Z<1,A>")
r=A.bu(new A.Z(r,q.i("A(1)").a(this.a.gbi()),p),p.i("ab.E"))
r.$flags=1
return A.nm(r,s.b)},
$S:53}
A.hk.prototype={
$0(){var s=this.b
return new A.at(this.a.F(s.e),s.f,s.r,s.w)},
$S:54}
A.hl.prototype={
$0(){var s=this.b,r=this.a
return new A.aT(s.e,s.f,r.F(s.r),r.F(s.w),r.F(s.x))},
$S:55}
A.hm.prototype={
$0(){var s,r=this.b,q=this.a,p=q.F(r.r),o=q.F(r.w),n=q.F(r.x),m=q.F(r.y),l=q.F(r.z),k=r.Q
k=k==null?null:q.F(k)
s=r.as
q=s==null?null:q.F(s)
return new A.b1(r.e,r.f,p,o,n,m,l,k,q)},
$S:56}
A.hb.prototype={
$0(){var s,r,q,p=this.b,o=p.a,n=this.a,m=A.a3(o),l=m.i("Z<1,A>")
o=A.bu(new A.Z(o,m.i("A(1)").a(n.gbi()),l),l.i("ab.E"))
o.$flags=1
m=n.F(p.b)
l=n.F(p.c)
s=n.F(p.d)
r=p.y
r=r==null?null:n.en(r)
q=p.z
n=q==null?null:n.h7(q)
return A.jG(o,m,l,s,p.e,p.f,p.r,p.w,p.x,n,r)},
$S:86}
A.hd.prototype={
$0(){var s,r=this.b,q=r.a,p=this.a,o=A.a3(q),n=o.i("Z<1,A>")
q=A.bu(new A.Z(q,o.i("A(1)").a(p.gbi()),n),n.i("ab.E"))
q.$flags=1
o=r.b
n=A.a3(o)
s=n.i("Z<1,aK>")
o=A.bu(new A.Z(o,n.i("aK(1)").a(p.ghh()),s),s.i("ab.E"))
o.$flags=1
return A.jE(q,o,p.eh(r.c))},
$S:58}
A.hc.prototype={
$0(){var s,r=this.b,q=this.a,p=q.F(r.c),o=q.F(r.d),n=q.F(r.e),m=r.f
m=m==null?null:q.F(m)
s=r.r
q=s==null?null:q.F(s)
return A.kS(r.a,p,o,n,r.w,m,q)},
$S:59}
A.hp.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a3(r),o=p.i("Z<1,A>")
r=A.bu(new A.Z(r,p.i("A(1)").a(q.gbi()),o),o.i("ab.E"))
return A.nx(r,q.F(s.b),q.F(s.c),q.F(s.d),s.e)},
$S:60}
A.ha.prototype={
$0(){var s=this.b,r=s.a,q=this.a,p=A.a3(r),o=p.i("Z<1,E>")
r=A.bu(new A.Z(r,p.i("E(1)").a(q.ghR()),o),o.i("ab.E"))
return A.kQ(r,q.F(s.b))},
$S:61}
A.hf.prototype={
$0(){var s=this.a,r=this.b,q=r.a,p=s.F(q.e),o=s.F(r.c),n=r.e
s=n==null?null:s.F(n)
return A.nl(new A.at(p,q.f,q.r,q.w),r.b,o,r.d,s)},
$S:62}
A.he.prototype={
$0(){var s,r,q,p,o,n=null,m=this.a,l=this.b,k=m.eh(l.a),j=l.b
j=j==null?n:m.bN(j)
s=l.f
s=s==null?n:m.cH(s)
r=l.x
r=r==null?n:m.F(r)
q=l.z
if(q==null)q=n
else{p=A.a3(q)
o=p.i("Z<1,ac>")
q=A.bu(new A.Z(q,p.i("ac(1)").a(m.ghB()),o),o.i("ab.E"))}p=l.at
p=p==null?n:new A.es(m.F(p.a),m.F(p.b))
o=l.as
o=o==null?n:A.kT(o.a,o.b,o.c)
r=A.kU(k,j,l.c,l.d,l.e,l.Q,s,p,o,q,l.y,l.r,l.w,r,l.ax)
k=l.db
r.db=k==null?n:m.cw(k)
r.ch=l.ch
return r},
$S:63}
A.hg.prototype={
$0(){var s,r,q,p,o=this.b,n=A.jC(o.a),m=o.b
m===$&&A.G()
n.b=m
m=o.c
m===$&&A.G()
n.c=m
m=o.d
m===$&&A.G()
n.d=m
m=o.e
m===$&&A.G()
n.e=m
m=o.f
m===$&&A.G()
n.f=m
n.x=o.x
n.y=o.y
m=n.w
o=o.w
s=this.a
r=A.a3(o)
B.a.a4(m,new A.Z(o,r.i("a9(1)").a(s.ghy()),r.i("Z<1,a9>")))
for(q=0;q<o.length;++q){p=o[q].ay
if(p!=null){if(!(q<m.length))return A.a(m,q)
m[q].ay=s.cw(p)}}return n},
$S:64}
A.bh.prototype={
ghr(){var s,r=!1
if(this.w){s=this.f
if(s!=null)if(s.a!=null){r=s.q(0)
if(0>=r.length)return A.a(r,0)
r=r[0]!==0}else r=!0}return r},
ho(a,b,c){var s,r,q,p,o=this.f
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
eQ(a,b){var s,r,q,p,o,n,m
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
return q+(a[o]-q)*m}}return B.k.gaz(a)}}
A.W.prototype={
gJ(){return this.a.gJ()},
ga7(){return this.a.ga7()},
a9(a){return this.a.a9(a)},
$iA:1}
A.bl.prototype={
gJ(){return this.a.gJ()},
ga7(){return this.a.gJ()},
a9(a){var s=this.a.a,r=this.b
if(!(r<s.length))return A.a(s,r)
return s[r].a9(a)},
$iA:1}
A.bF.prototype={
gJ(){var s,r=this,q=r.f
if(q===$){s=r.b.a!=null&&r.c.a!=null&&r.d.a!=null&&B.a.af(r.a,new A.i_())
r.f!==$&&A.S()
q=r.f=s}return q}}
A.i_.prototype={
$1(a){return t.u.a(a).ga7()},
$S:1}
A.cr.prototype={
gJ(){var s,r=this,q=r.e
if(q===$){s=r.b.a!=null&&B.a.af(r.a,new A.h3())
r.e!==$&&A.S()
q=r.e=s}return q}}
A.h3.prototype={
$1(a){return t.A.a(a).a!=null},
$S:65}
A.c0.prototype={
gda(){var s=this.y
if(s==null){s=new Float64Array(16)
s[10]=1
s[15]=1
this.y=s}return s},
gaY(){var s,r,q=this,p=null,o=q.at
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
gcv(){var s,r=this,q=r.ax
if(q===$){s=A.jI(r.c,100,100)&&A.eC(r.d,0)&&A.eC(r.w,0)
r.ax!==$&&A.S()
q=r.ax=s}return q},
gaF(){var s,r,q=this,p=q.ay
if(p===$){s=!1
if(q.gcv())if(A.jI(q.a,0,0)){r=q.f
if(r==null&&q.r==null)r=A.jI(q.b,0,0)
else r=A.eC(r,0)&&A.eC(q.r,0)
s=r}q.ay!==$&&A.S()
p=q.ay=s}return p},
gJ(){var s,r=this,q=r.ch
if(q===$){s=r.gaY()&&r.e.a!=null
r.ch!==$&&A.S()
q=r.ch=s}return q},
gcs(){var s,r=this,q=r.CW
if(q===$){s=A.eC(r.e,100)
r.CW!==$&&A.S()
r.CW=s
q=s}return q},
d0(a){var s,r,q,p,o=this
if(o.as!==a)s=o.gaY()&&!isNaN(o.as)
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
ec(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null
if(a4.as!==a6)s=a4.gaY()&&!isNaN(a4.as)
else s=!0
if(s)return a4.gda()
a4.as=a6
r=a4.gda()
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
r.$flags&2&&A.c(r)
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
cB(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
if(b.gaF())return a
if(b.gcv()){b.d0(a0)
s=b.z
if(Math.abs(s)<0.00001&&Math.abs(b.Q)<0.00001)s=a
else{r=b.Q
r=new A.aC(a.a+s,a.b+r,a.c+s,a.d+r)
s=r}return s}q=b.ec(a0)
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
return new A.aC(f-d,e-c,f+d,e+c)}}
A.ac.prototype={
gJ(){var s,r,q=this,p=q.f
if(p===$){s=!1
if(q.a.e.a!=null)if(q.c.a!=null){r=q.e
r=r==null?null:r.a!=null
r=r!==!1
s=r}p=q.f=s}return p},
gbD(){if(!this.d){var s=this.b
s=s==="a"||s==="i"||s==="f"}else s=!1
return s}}
A.hH.prototype={
aW(a){var s=this.c
return 255-A.aj((255-(B.c.dt(s,a)&255))*(s>>>24))}}
A.es.prototype={
h3(a){var s,r,q,p=this.a.q(a),o=new A.h9(),n=this.b.q(a)
if(0>=n.length)return A.a(n,0)
n=o.$1(n[0])
if(typeof n!=="number")return n.aa()
s=p.length
if(0>=s)return A.a(p,0)
r=o.$1(p[0])
if(typeof r!=="number")return r.aa()
if(1>=s)return A.a(p,1)
q=o.$1(p[1])
if(typeof q!=="number")return q.aa()
if(2>=s)return A.a(p,2)
o=o.$1(p[2])
if(typeof o!=="number")return A.ah(o)
return(n<<24|r<<16|q<<8|o)>>>0}}
A.h9.prototype={
$1(a){return B.b.E(B.b.C(a,0,1)*255)},
$S:66}
A.a9.prototype={
gct(){var s,r,q=this,p=null,o=q.dx
if(o===$){s=!1
if(q.a.gJ()){r=q.x
r=r==null?p:r.a!=null
if(r!==!1){r=q.b
r=r==null?p:r.gJ()
if(r!==!1){r=q.at
if(r==null)r=p
else r=r.a.a!=null&&r.b.a!=null
if(r!==!1){r=q.db
r=r==null?p:r.gct()
if(r!==!1){r=q.z
r=r==null?p:B.a.af(r,new A.hM())
r=r!==!1}else r=s}else r=s}else r=s
s=r}}q.dx!==$&&A.S()
o=q.dx=s}return o},
gJ(){var s,r,q=this,p=q.dy
if(p===$){if(q.gct()){s=q.f
s=s==null?null:s.gJ()
r=s!==!1}else r=!1
q.dy!==$&&A.S()
p=q.dy=r}return p},
dT(a){var s,r=this,q=r.x
if(q!=null){q=q.q(a)
if(0>=q.length)return A.a(q,0)
q=q[0]
s=r.f.f
s===$&&A.G()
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
if(!n.gct())return!1
s=n.f
if(s!=null){r=n.x
if(r!=null)return r.a!=null
r=n.w
if(r>0){o=n.r
return s.bb((a-o)/r,(b-o)/r,c,d)}o=n.r
return s.bb((b-o)/r,(a-o)/r,d,c)}return!0},
ge5(){var s,r=this,q=r.fr
if(q===$){s=r.z
s=s==null?null:B.a.aw(s,new A.hK())
r.fr!==$&&A.S()
q=r.fr=s===!0}return q},
ghs(){var s,r=this,q=r.fx
if(q===$){s=r.z
s=s==null?null:B.a.af(s,new A.hL())
r.fx!==$&&A.S()
q=r.fx=s===!0}return q},
ge9(){var s,r,q=this,p=q.go
if(p===$){if(q.a.gaY()){s=q.db
s=s==null?null:s.ge9()
r=s!==!1}else r=!1
q.go!==$&&A.S()
p=q.go=r}return p},
ge7(){var s,r,q=this,p=q.id
if(p===$){if(q.a.gaF()){s=q.db
s=s==null?null:s.ge7()
r=s===!0}else r=!0
q.id!==$&&A.S()
p=q.id=r}return p},
aB(a){var s,r,q,p,o,n,m,l,k,j=this,i=null
if(!j.ek(a))return i
s=j.f
r=s==null
if(r&&j.gJ()&&!isNaN(j.k3))return j.k2
if(j.k3===a)return j.k2
j.k3=a
q=j.b
p=q==null?i:q.b9(a)
if(!r)p=A.cC(p,s.aB(j.dT(a)))
if(p==null)return j.k2=null
s=j.z
if(s!=null)r=s.length===1&&B.a.gah(s).gbD()||B.a.af(s,new A.hN())
else r=!1
if(r){for(o=i,n=0;n<s.length;++n){m=s[n]
if(!m.d){r=m.b
r=r==="a"||r==="i"||r==="f"}else r=!1
if(r){r=m.a.a9(a)
if(r==null)l=i
else{q=m.e
if(q==null)q=i
else{q=q.q(a)
if(0>=q.length)return A.a(q,0)
q=q[0]}if(q==null)q=0
q=Math.max(0,q)
l=new A.aC(r.a-q,r.b-q,r.c+q,r.d+q)}if(l!=null)o=A.cC(o,l)}}if(o!=null){p=p.bH(o)
if(p.gM(0))return j.k2=null}}for(k=j;k!=null;k=k.db)p=k.a.cB(p,a)
return j.k2=p},
ek(a){var s,r=this
if(!r.e)s=(r.b!=null||r.f!=null)&&a>=r.c&&a<r.d
else s=!1
return s},
hz(a,b){var s=this.a.e.q(a)
if(0>=s.length)return A.a(s,0)
return B.c.C(B.b.K(b*B.b.E(s[0])/100),0,255)},
b_(a){var s,r=this.z,q=!1
if(r!=null){s=r.length
if(s===1){if(0>=s)return A.a(r,0)
q=r[0].gbD()}}if(q){if(0>=r.length)return A.a(r,0)
q=r[0].c.q(a)
if(0>=q.length)return A.a(q,0)
return B.c.C(B.b.E(q[0]*255/100),0,255)}return 255},
fh(a){var s,r,q,p=this.z
if(p==null||p.length===0)return!1
s=p.length
if(s===1){if(0>=s)return A.a(p,0)
s=p[0].gbD()}else s=!1
if(s)return!1
for(r=0;r<p.length;++r){q=p[r]
if(q.b==="n")continue
s=q.c.q(a)
if(0>=s.length)return A.a(s,0)
if(B.c.C(B.b.E(s[0]),0,100)<100)return!0}return!1}}
A.hM.prototype={
$1(a){return t.J.a(a).gJ()},
$S:4}
A.hK.prototype={
$1(a){return t.J.a(a).b!=="n"},
$S:4}
A.hL.prototype={
$1(a){t.J.a(a)
return a.b==="n"||a.gJ()},
$S:4}
A.hN.prototype={
$1(a){t.J.a(a)
return a.b==="a"&&!a.d},
$S:4}
A.a8.prototype={
ge8(){var s,r=this,q=r.d
if(q===$){s=B.a.aw(r.a,new A.hD())
r.d!==$&&A.S()
r.d=s
q=s}return q},
gbh(){var s,r=this,q=r.e
if(q===$){s=r.fb()
r.e!==$&&A.S()
r.e=s
q=s}return q},
fb(){var s,r,q,p,o,n=this.b
if(n.length===1){s=B.a.gah(n)
if(s instanceof A.a8){r=s.c
r=r.gaF()&&r.gcs()}else r=!1
return r?s.gbh():n}for(q=null,p=0;p<n.length;++p){o=n[p]
if(o instanceof A.a8){r=o.c
r=r.gaF()&&r.gcs()}else r=!1
if(r){if(q==null)q=B.a.ew(n,0,p)
B.a.a4(q,o.gbh())}else if(q!=null)B.a.l(q,o)}return q==null?n:q},
gcJ(){var s,r,q,p=this,o=p.f
if(o===$){s=p.gbh()
r=null
if(!(s.length!==1)){q=B.a.gah(s)
A:{if(q instanceof A.bk){s=q
break A}if(q instanceof A.a8){s=q.gcJ()
break A}s=r
break A}r=s}p.f!==$&&A.S()
o=p.f=r}return o},
gJ(){var s,r=this,q=r.ax
if(q===$){s=r.c.gJ()&&B.a.af(r.a,new A.hF())&&B.a.af(r.b,new A.hG())
r.ax!==$&&A.S()
q=r.ax=s}return q},
ga7(){var s,r=this,q=r.ay
if(q===$){s=r.c.gaY()&&B.a.af(r.a,new A.hE())
r.ay!==$&&A.S()
q=r.ay=s}return q},
a9(a){var s,r,q,p,o=this
if(o.ga7()&&!isNaN(o.as))return o.z
if(o.as===a)return o.z
o.as=a
for(s=o.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.a4)(s),++p)q=A.cC(q,s[p].a9(a))
if(q==null)return o.z=null
return o.z=o.c.cB(q,a)},
b9(a){var s,r,q,p,o,n=this
if(n.gJ()&&!isNaN(n.at))return n.Q
if(n.at===a)return n.Q
n.at=a
s=n.c
r=s.e.q(a)
if(0>=r.length)return A.a(r,0)
if(B.b.E(r[0])<=0)return n.Q=null
for(r=n.b,q=r.length,p=null,o=0;o<r.length;r.length===q||(0,A.a4)(r),++o)p=A.cC(p,r[o].b9(a))
if(p==null)return n.Q=null
return n.Q=s.cB(p,a)},
$iaK:1,
$iA:1}
A.hD.prototype={
$1(a){t.u.a(a)
return!(a instanceof A.a8)||a.ge8()},
$S:1}
A.hF.prototype={
$1(a){return t.u.a(a).gJ()},
$S:1}
A.hG.prototype={
$1(a){return t.G.a(a).gJ()},
$S:68}
A.hE.prototype={
$1(a){return t.u.a(a).ga7()},
$S:1}
A.aR.prototype={
gJ(){var s,r=this,q=r.d
if(q===$){s=B.a.af(r.a,new A.hQ())
r.d!==$&&A.S()
r.d=s
q=s}return q},
ga7(){var s,r=this,q=r.e
if(q===$){s=B.a.af(r.a,new A.hP())
r.e!==$&&A.S()
r.e=s
q=s}return q},
a9(a){var s,r,q,p,o,n,m,l=this
if(l.ga7()&&!isNaN(l.x))return l.w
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
p=p.bH(n)
if(p.a>=p.c||p.b>=p.d)return l.w=null}return l.w=p}for(m=null,o=0;o<s.length;++o)m=A.cC(m,s[o].a9(a))
return l.w=m},
$iA:1}
A.hQ.prototype={
$1(a){return t.u.a(a).gJ()},
$S:1}
A.hP.prototype={
$1(a){return t.u.a(a).ga7()},
$S:1}
A.ev.prototype={
ga7(){return this.gJ()},
a9(a){var s=this
if(s.gJ()&&!isNaN(s.d))return s.c
if(s.d===a)return s.c
s.d=a
return s.c=s.cn(a)},
$iA:1}
A.at.prototype={
gJ(){return this.e.a!=null},
cn(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.e.q(a),f=g.length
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
if(h>q)q=h}return new A.aC(s,r,p,q)}}
A.aT.prototype={
gJ(){return this.r.a!=null&&this.w.a!=null&&this.x.a!=null},
cn(a){var s,r,q,p=this.r.q(a),o=this.w.q(a),n=o.length
if(0>=n)return A.a(o,0)
s=Math.abs(o[0]*0.5)
if(1>=n)return A.a(o,1)
r=Math.abs(o[1]*0.5)
n=p.length
if(0>=n)return A.a(p,0)
q=p[0]
if(1>=n)return A.a(p,1)
n=p[1]
return new A.aC(q-s,n-r,q+s,n+r)}}
A.b1.prototype={
gJ(){var s,r=this,q=!1
if(r.r.a!=null)if(r.w.a!=null)if(r.x.a!=null)if(r.y.a!=null)if(r.z.a!=null){s=r.Q
s=s==null?null:s.a!=null
if(s!==!1){q=r.as
q=q==null?null:q.a!=null
q=q!==!1}}return q},
cn(a){var s,r,q,p=this,o=p.w.q(a),n=p.y.q(a)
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
return new A.aC(s-r,n-r,s+r,n+r)},
fc(d5,d6,d7,d8,d9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=this,d4=t.bp
d4.a(d6)
d4.a(d7)
t.fi.a(d8)
t.O.a(d9)
s=d3.w.q(d5)
d4=s.length
if(0>=d4)return A.a(s,0)
r=s[0]
if(1>=d4)return A.a(s,1)
q=s[1]
d4=d3.x.q(d5)
if(0>=d4.length)return A.a(d4,0)
p=d4[0]
d4=d3.y.q(d5)
if(0>=d4.length)return A.a(d4,0)
o=d4[0]
d4=d3.z.q(d5)
if(0>=d4.length)return A.a(d4,0)
n=d4[0]
d4=d3.r.q(d5)
if(0>=d4.length)return A.a(d4,0)
m=d4[0]
if(d3.e){l=Math.max(1,m)
d4=d3.Q
if(d4==null)k=null
else{d4=d4.q(d5)
if(0>=d4.length)return A.a(d4,0)
d4=d4[0]
k=d4}if(k==null)k=0
d4=d3.as
if(d4==null)j=null
else{d4=d4.q(d5)
if(0>=d4.length)return A.a(d4,0)
d4=d4[0]
j=d4}if(j==null)j=0
i=(p-90)*3.141592653589793/180
h=6.283185307179586/l
if(d3.f)h*=-1
g=h/2
f=l-Math.floor(l)
e=f<0.0001||f>0.9999?0:f
d4=e===0
d=!d4
if(d)i+=g*(1-e)
c=j/100
b=n/100
a=Math.sin(i)
a0=Math.cos(i)
if(d){a1=k+e*(o-k)
a2=r+a1*a0
a3=q+a1*a
d6.$2(a2,a3)
i+=h*e/2}else{a2=r+o*a0
a3=q+o*a
d6.$2(a2,a3)
i+=g
a1=0}a4=d4?o:a1
a5=B.b.Y(l)*2
for(d4=Math.abs(c)<=0.0001,a6=a1!==0,a7=a5-2,a8=h*e/2,a9=a5-1,b0=Math.abs(b)<=0.0001,b1=!1,b2=0;b2<a5;++b2,a4=b3,a0=b6,a=b5,a3=b8,a2=b7){b3=b1?o:k
b4=a6&&b2===a7?a8:g
if(a6&&b2===a9)b3=a1
b5=Math.sin(i)
b6=Math.cos(i)
b7=r+b3*b6
b8=q+b3*b5
if(d4&&b0)d7.$2(b7,b8)
else{b9=A.ij(a,a0,a4)
c0=A.ij(b5,b6,b3)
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
c9*=e}d8.$8(a2-c6,a3-c7,b7+c8,b8+c9,b7,b8,a2,a3)}i+=b4
b1=!b1}d9.$0()}else{l=Math.max(1,B.b.U(m))
i=(p-90)*3.141592653589793/180
h=6.283185307179586/l
if(d3.f)h*=-1
d0=n/100
a=Math.sin(i)
a0=Math.cos(i)
a2=r+o*a0
a3=q+o*a
d6.$2(a2,a3)
i+=h
for(d4=Math.abs(d0)>0.0001,d=o*d0*0.25,b2=0;b2<l;++b2,a3=b8,a2=b7,a0=b6,a=b5){b5=Math.sin(i)
b6=Math.cos(i)
b7=r+o*b6
b8=q+o*b5
if(d4){d1=A.ij(a,a0,o)
d2=A.ij(b5,b6,o)
d8.$8(a2-d*d1.a,a3-d*d1.b,b7+d*d2.a,b8+d*d2.b,b7,b8,a2,a3)}else d7.$2(b7,b8)
i+=h}d9.$0()}}}
A.bk.prototype={
gcc(){var s,r=this,q=r.fr
if(q===$){s=B.a.af(r.a,new A.hX())
r.fr!==$&&A.S()
r.fr=s
q=s}return q},
fP(){var s,r=this
if(r.e||r.z!=null||r.a.length!==1)return null
s=B.a.gah(r.a)
while(s instanceof A.W)s=s.a
if((s instanceof A.aT||s instanceof A.at||s instanceof A.b1)&&s.gJ())return s
return null},
d1(a){var s,r,q,p
for(s=this.a,r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.a4)(s),++p)q=A.cC(q,s[p].a9(a))
return q},
gJ(){var s,r,q,p=this,o=null,n=!1
if(p.gcc())if(p.b.a!=null)if(p.c.a!=null)if(p.d.a!=null){s=p.y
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
n=n==null?o:n.gJ()
n=n!==!1}}return n},
b9(a){var s,r,q,p,o,n,m=this,l=m.c.q(a)
if(0>=l.length)return A.a(l,0)
if(B.b.E(l[0])<=0)return null
if(m.e){l=m.d.q(a)
if(0>=l.length)return A.a(l,0)
s=l[0]
if(s<=0)return null
r=m.w===1?Math.max(1.42,m.x):1.42
q=s*0.5*r+1}else q=0
if(m.gcc()){p=m.fy
if(p===$){o=m.d1(0)
m.fy!==$&&A.S()
m.fy=o
p=o}n=p}else n=m.d1(a)
if(n==null)return null
return q===0?n:n.ht(q)},
$iaK:1}
A.hX.prototype={
$1(a){return t.u.a(a).ga7()},
$S:1}
A.bs.prototype={
aM(a){var s=this.a,r=s.length
if(r>=a)return s
while(r<a)r*=2
return this.a=new Float64Array(r)},
O(a){var s=a?256:4096
if(this.a.length>s)this.a=new Float64Array(256)},
ak(){return this.O(!1)}}
A.a7.prototype={
gM(a){return this.f===0&&this.r===0&&!this.x},
j(a){var s=this
s.w=s.r=s.f=0
s.x=!1},
O(a){var s,r,q=this
q.j(0)
s=a?512:8192
if(q.a.length>s){q.a=new Float64Array(512)
q.b=new Float64Array(512)}r=a?32:512
if(q.c.length>r){q.c=new Int32Array(32)
q.d=new Int32Array(32)
q.e=new Uint8Array(32)}},
ak(){return this.O(!1)},
dV(){var s=this,r=Math.max(1,s.f),q=A.cj(Math.max(1,s.r),r)
B.e.A(q.a,0,s.f,s.a)
B.e.A(q.b,0,s.f,s.b)
B.f.A(q.c,0,s.r,s.c)
B.f.A(q.d,0,s.r,s.d)
B.d.A(q.e,0,s.r,s.e)
q.f=s.f
q.r=s.r
return q},
hl(a){while(this.a.length<a)this.d6()},
d6(){var s,r=this,q=r.a,p=q.length*2,o=new Float64Array(p)
B.e.A(o,0,r.f,q)
s=new Float64Array(p)
B.e.A(s,0,r.f,r.b)
r.a=o
r.b=s},
e_(a){while(this.c.length<a)this.d5()},
d5(){var s=this,r=s.c,q=r.length*2,p=new Int32Array(q)
B.f.A(p,0,s.r,r)
s.c=p
r=new Int32Array(q)
B.f.A(r,0,s.r,s.d)
s.d=r
r=new Uint8Array(q)
B.d.A(r,0,s.r,s.e)
s.e=r},
a5(a){var s,r,q,p=this
if(p.x)p.a2()
p.x=!0
p.w=p.f
if(p.r===p.c.length)p.d5()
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
n(a,b){var s,r,q,p,o=this
if(!(isFinite(a)&&isFinite(b)))return
s=o.f
if(s>o.w){r=o.a
q=s-1
if(!(q>=0&&q<r.length))return A.a(r,q)
p=r[q]
r=o.b
if(!(q<r.length))return A.a(r,q)
if(Math.abs(a-p)+Math.abs(b-r[q])<1e-7)return}if(s===o.a.length)o.d6()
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
a0.ck(a1,a2,m,l,g,f,c,b,a9,a)
a0.ck(c,b,e,d,i,h,a7,a8,a9,a)},
V(a,b,c,d,e,f,g,h,i){return this.ck(a,b,c,d,e,f,g,h,i,0)},
a2(){var s,r,q,p,o,n,m,l,k,j,i=this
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
a7.hl(a7.f+a9.f)
a7.e_(a7.r+a8)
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
B.e.R(s,a,a0,q,d)
B.e.R(r,a,a0,p,d)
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
a7.a2()}}}
A.as.prototype={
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
O(a){var s
this.j(0)
s=a?1024:16384
if(this.a.gt().length>s*2)this.a.aq(2048,0)},
ak(){return this.O(!1)},
dY(a){var s=this,r=a.b*2
if(s.a.gt().length<r)s.a.aq(r,0)
B.f.A(s.a.gt(),0,r,a.a.gt())
s.b=a.b
s.c=a.c
s.d=a.d
s.e=a.e
s.f=a.f},
aV(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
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
q.aq(q.gt().length*2,f.b*2)}g=f.a.gt()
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
ep(a){var s,r,q,p,o,n,m,l,k,j,i=this
if(a===0){i.j(0)
return}s=i.a.gt()
for(r=i.b*2,q=s.length,p=s.$flags|0,o=0,n=0;n<r;n+=2){m=n+1
if(!(m<q))return A.a(s,m)
l=s[m]
k=B.c.I(((l&255)+1)*a+128,8)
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
s[j]=(l&4294967040|k-1)>>>0}i.b=B.c.S(o,2)}}
A.eW.prototype={
hI(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
c.j(0)
if(a0>=a2||a1>=a3||a.r===0)return
s=d.b
r=s.length
if(a3>r){q=Math.max(a3,r*2)
s=new Int32Array(q)
B.f.ai(s,0,q,-1)
d.b=s}else{p=d.fy
o=d.fx
if(p>=o){n=Math.max(0,o)
m=Math.min(r,p+1)
if(m>n)B.f.ai(s,n,m,-1)}}d.ch=a0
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
for(s=k.length,r=j.length;l<a.r;++l){p=a.c
if(!(l<p.length))return A.a(p,l)
i=p[l]
p=a.d
if(!(l<p.length))return A.a(p,l)
h=p[l]
if(h-i<2)continue
if(!(i>=0&&i<s))return A.a(k,i)
g=k[i]
if(!(i<r))return A.a(j,i)
f=j[i]
d.c_()
d.go=A.cM(g)
d.id=A.cM(f)
for(e=i+1;e<h;++e){if(!(e<s))return A.a(k,e)
p=k[e]
if(!(e<r))return A.a(j,e)
o=j[e]
d.dm(A.cM(p),A.cM(o))}d.dm(A.cM(g),A.cM(f))}d.ez(b,c)},
hJ(a,b,c,d,e,f,g,h,i,j,k){if(k===0||c>=e||d>=f||a.r===0)return!0
return!1},
c_(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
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
dq(a,b){var s=this
if(s.ok){if(s.k1===a&&s.k2===b)return
s.c_()}s.k1=a
s.k2=b
s.k4=s.k3=0
s.ok=!0},
aD(a,b,c,d,e){var s,r=this
if(e===0)return
s=r.ch
if(b<s){r.dq(s,a)
r.k3+=e
return}if(b>=r.cx)return
r.dq(b,a)
r.k3+=e
r.k4=r.k4+(c+d)*e},
aI(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=e-c
if(f===0||a<g.CW||a>=g.cy)return
s=B.c.aR(B.c.I(b,8),32)
r=B.c.aR(B.c.I(d,8),32)
q=s*256
p=r*256
if(s===r){g.aD(a,s,b-q,d-q,f)
return}o=d-b
n=b-q
if(d>b){m=g.ch
if(s<m){if(r<m){g.aD(a,m,0,0,f)
return}l=c+B.c.a3((g.db-b)*f,o)
g.aD(a,m,0,0,l-c)
s=g.ch
k=l
n=0}else k=c
for(;;){if(!(s<r&&s<g.cx))break
j=s+1
i=c+B.c.a3((j*256-b)*f,o)
g.aD(a,s,n,256,i-k)
k=i
s=j
n=0}if(s<g.cx)g.aD(a,s,n,d-p,e-k)}else{m=g.cx
if(s>=m){if(r>=m)return
l=c+B.c.a3((g.dy-b)*f,o)
s=m-1
k=l
n=256}else k=c
for(;;){if(!(s>r&&s>=g.ch))break
i=c+B.c.a3((s*256-b)*f,o)
g.aD(a,s,n,0,i-k);--s
k=i
n=256}m=g.ch
h=e-k
if(s<m)g.aD(a,m,0,0,h)
else g.aD(a,s,n,d-p,h)}},
dm(a,b){this.fL(a,b)
return},
fL(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.go,b=d.id
d.go=a
d.id=a0
s=a0-b
if(s===0)return
r=B.c.aR(B.c.I(b,8),32)
q=B.c.aR(B.c.I(a0,8),32)
p=d.CW
o=r<p
if(o&&q<p)return
n=d.cy
m=r>=n
if(m&&q>=n)return
if(r===q){l=r*256
d.aI(r,c,b-l,a,a0-l)
return}k=a-c
if(s>0){if(o){j=d.dx
i=c+B.c.a3((j-b)*k,s)
r=p}else{j=b
i=c}for(;;){if(!(r<q&&r<d.cy))break
p=r+1
h=p*256
g=c+B.c.a3((h-b)*k,s)
d.aI(r,i,j-r*256,g,256)
j=h
i=g
r=p}if(r<d.cy){o=r*256
d.aI(r,i,j-o,a,a0-o)}}else{if(m){j=d.fr
i=c+B.c.a3((j-b)*k,s)
r=n-1}else{j=b
i=c}if(r===q){if(r>=p){l=r*256
d.aI(r,i,j-l,a,a0-l)}return}f=r*256
e=c+B.c.a3((f-b)*k,s)
if(r>=p)d.aI(r,i,j-f,e,0);--r
i=e
for(;;){if(!(r>q&&r>=d.CW))break
g=c+B.c.a3((r*256-b)*k,s)
d.aI(r,i,256,g,0);--r
i=g}if(r>=d.CW)d.aI(r,i,256,a,a0-r*256)}},
ez(a,b){this.fW(a,b)
return},
fW(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.c_()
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
if(k>m&&l!==0){j=A.jd(l*512,a)
if(j>0)b.aV(o,m,k-m,j)}s=i.d
if(!(n<s.length))return A.a(s,n)
l+=s[n]
s=i.e
if(!(n<s.length))return A.a(s,n)
j=A.jd(l*512-s[n],a)
if(j>0)b.aV(o,k,1,j)
m=k+1
s=i.f
if(!(n<s.length))return A.a(s,n)
n=s[n]}if(l!==0&&m<i.cx){j=A.jd(l*512,a)
if(j>0)b.aV(o,m,i.cx-m,j)}}i.fy=i.CW-1
i.fx=i.cy}}
A.fA.prototype={
$3(a,b,c){var s=this.a,r=this.b
return B.c.C(B.b.E((a*(255-s)+b*(255-r)+r*s*c)/255),0,this.c)},
$S:70}
A.fC.prototype={
$1(a){var s,r,q=this
a+=q.a
s=q.b
if(s<0){r=q.c
a=r+(a-r)*r/(r-s)}s=q.d
if(s>1){r=q.c
a=r+(a-r)*(1-r)/(s-r)}return a},
$S:71}
A.ci.prototype={
gm(a){return this.b}}
A.hO.prototype={
X(){var s,r,q=this,p=q.a,o=q.b,n=q.c
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r!==32&&r!==9&&r!==10&&r!==13)break;++n}q.c=n},
c4(a){var s,r,q=this,p=null,o=q.c
if(o>=q.b)throw A.h(A.H("Unexpected end of JSON at "+o,p,p))
s=q.a
if(!(o>=0&&o<s.length))return A.a(s,o)
r=s[o]
if(r===123)return q.fz()
if(r===91)return q.fp(a)
if(r===34)return q.di(!1)
if(r===116){q.fA()
return!0}if(r===102){q.fu()
return!1}if(r===110)return q.fv()
if(r>=48&&r<=57||r===45)return q.fw()
throw A.h(A.H("Unexpected byte "+r+" at "+o,p,p))},
fz(){var s,r,q,p,o,n,m,l,k=this,j=null
if(++k.d>256)throw A.h(A.H("JSON nesting depth exceeds 256 at "+k.c,j,j));++k.c
k.X()
s=A.Y(t.N,t.z)
r=k.c
q=k.b
if(r<q){p=k.a
if(!(r>=0&&r<p.length))return A.a(p,r)
p=p[r]===125}else p=!1
if(p){k.c=r+1;--k.d
return s}for(r=k.a,p=r.length;;){o=k.c
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==34}else n=!0
if(n)throw A.h(A.H("Expected object key at "+o,j,j))
m=k.di(!0)
k.X()
o=k.c
if(o<q){if(!(o>=0&&o<p))return A.a(r,o)
n=r[o]!==58}else n=!0
if(n)throw A.h(A.H('Expected ":" at '+o,j,j))
k.c=o+1
k.X()
s.p(0,m,k.c4(m))
k.X()
o=k.c
if(o>=q)throw A.h(A.H("Unterminated object at "+o,j,j))
if(!(o>=0&&o<p))return A.a(r,o)
l=r[o]
if(l===44){k.c=o+1
k.X()
continue}if(l===125){k.c=o+1;--k.d
return s}throw A.h(A.H('Expected "," or "}" at '+o,j,j))}},
fp(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(++i.d>256)throw A.h(A.H("JSON nesting depth exceeds 256 at "+i.c,h,h))
s=++i.c
i.X()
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
if(r){n=i.h0()
if(n!=null){--i.d
return n}i.c=s
i.X()}r=i.c
if(r<q){p=i.a
if(!(r>=0&&r<p.length))return A.a(p,r)
m=p[r]}else m=0
if(m>=48&&m<=57||m===45){l=i.h_(a==="k"||a==="s"||a==="e"||a==="to"||a==="ti")
if(l!=null){--i.d
return l}i.c=s
i.X()}k=[]
for(s=i.a,r=s.length;;){k.push(i.c4(h))
i.X()
p=i.c
if(p>=q)throw A.h(A.H("Unterminated array at "+p,h,h))
if(!(p>=0&&p<r))return A.a(s,p)
j=s[p]
if(j===44){i.c=p+1
i.X()
continue}if(j===93){i.c=p+1;--i.d
return k}throw A.h(A.H('Expected "," or "]" at '+p,h,h))}},
h0(){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e,f=i.a,e=i.b
for(s=f.length,r=0;;){q=i.c
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==91}else p=!0
if(p)return h
i.c=q+1
i.X()
o=i.ce()
if(o==null)return h
i.X()
q=i.c
if(q<e){if(!(q>=0&&q<s))return A.a(f,q)
p=f[q]!==44}else p=!0
if(p)return h
i.c=q+1
i.X()
n=i.ce()
if(n==null)return h
i.X()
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
g=l}g.$flags&2&&A.c(g)
q=g.length
if(!(m<q))return A.a(g,m)
g[m]=o
p=m+1
if(!(p<q))return A.a(g,p)
g[p]=n;++r
i.X()
q=i.c
if(q>=e)return h
if(!(q>=0&&q<s))return A.a(f,q)
k=f[q]
if(k===44){i.c=q+1
i.X()
continue}if(k===93){i.c=q+1
s=r*2
j=new Float32Array(s)
B.k.A(j,0,s,g)
return new A.ci(j,r)}return h}},
h_(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.f,g=i.a,f=i.b
for(s=g.length,r=0;;r=n){q=i.ce()
if(q==null)return null
p=h.length
if(r>=p){o=new Float64Array(p*2)
B.e.A(o,0,r,h)
i.f=o
h=o}n=r+1
h.$flags&2&&A.c(h)
p=h.length
if(!(r<p))return A.a(h,r)
h[r]=q
i.X()
m=i.c
if(m>=f)return null
if(!(m>=0&&m<s))return A.a(g,m)
l=g[m]
if(l===44){i.c=m+1
i.X()
continue}if(l===93){i.c=m+1
if(a&&n>=4){k=new Float32Array(n)
for(j=0;j<n;++j){if(!(j<p))return A.a(h,j)
s=h[j]
if(!(j<n))return A.a(k,j)
k[j]=s}return k}k=new Float64Array(n)
B.e.A(k,0,n,h)
return k}return null}},
ce(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=g.b,c=g.c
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
h=A.js(A.ed(e,c,i))
if(h==null||!isFinite(h))return f
g.c=i
return h}if(k){h=A.js(A.ed(e,c,q))
if(h==null||!isFinite(h))return f
g.c=q
return h}g.c=q
if(j===0)h=o
else{if(!(j<16))return A.a(B.r,j)
h=o/B.r[j]}return r?-h:h},
fw(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="Invalid number at ",b=null,a="Non-finite JSON number at ",a0=d.a,a1=d.b,a2=d.c,a3=a0.length
if(!(a2>=0&&a2<a3))return A.a(a0,a2)
s=a0[a2]===45
if(s){r=a2+1
if(r>=a1)throw A.h(A.H(c+a2,b,b))}else r=a2
if(!(r<a3))return A.a(a0,r)
q=a0[r]
if(q<48||q>57)throw A.h(A.H(c+a2,b,b))
p=0
o=0
if(q===48){++r
if(r<a1){if(!(r<a3))return A.a(a0,r)
n=a0[r]
n=n>=48&&n<=57}else n=!1
if(n)throw A.h(A.H("Leading zero in number at "+a2,b,b))}else while(r<a1){if(!(r<a3))return A.a(a0,r)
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
if(o<15){p=p*10+m;++j}else l=!0;++o;++i}if(i===r)throw A.h(A.H("Invalid fraction at "+a2,b,b))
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
if(!n)break;++i}if(i===r)throw A.h(A.H("Invalid exponent at "+a2,b,b))
r=i
k=!0
l=!0}d.c=r
if(!k&&!l){if(s&&p===0)return-0.0
return s?-p:p}if(l){h=A.ed(a0,a2,r)
if(k){g=A.lD(h)
if(!isFinite(g))throw A.h(A.H(a+a2,b,b))
return g}f=A.kC(h,b)
if(f!=null)return f
e=A.lD(h)
if(!isFinite(e))throw A.h(A.H(a+a2,b,b))
return e}if(j===0)g=p
else{if(!(j<16))return A.a(B.r,j)
g=p/B.r[j]}return s?-g:g},
di(a){var s,r,q,p,o,n,m=this,l=null,k=m.a,j=m.b,i=++m.c
for(s=k.length,r=i,q=!0;r<j;){if(!(r>=0&&r<s))return A.a(k,r)
p=k[r]
if(p===34){m.c=r+1
o=r-i
if(o===0)return""
if(a&&q){n=A.nk(k,i,o)
if(n!=null)return n}if(q)return A.ed(k,i,r)
s=t.L.a(A.b0(k,i,r))
return new A.eE(!1).cX(s,0,l,!0)}if(p===92)return m.ft(i-1)
if(p<32)throw A.h(A.H("Unescaped control character in string at "+r,l,l))
if(p>=128)q=!1;++r}throw A.h(A.H("Unterminated string at "+i,l,l))},
ft(a){var s,r,q=null,p=this.a,o=this.b,n=a+1
for(s=p.length;n<o;){if(!(n>=0&&n<s))return A.a(p,n)
r=p[n]
if(r===92){n+=2
continue}if(r===34){s=n+1
this.c=s
s=t.L.a(A.b0(p,a,s))
return A.C(B.y.dZ(new A.eE(!1).cX(s,0,q,!0),q))}++n}throw A.h(A.H("Unterminated escaped string at "+a,q,q))},
fA(){var s,r,q,p=this,o=p.c,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===114){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===101}}}if(m){p.c=n
return!0}throw A.h(A.H("Invalid token at "+o,null,null))},
fu(){var s,r,q,p=this,o=p.c,n=o+5,m=!1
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
return!1}throw A.h(A.H("Invalid token at "+o,null,null))},
fv(){var s,r,q,p=this,o=p.c,n=o+4,m=!1
if(n<=p.b){s=p.a
r=o+1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===117){r=o+2
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===108){m=o+3
if(!(m>=0&&m<q))return A.a(s,m)
m=s[m]===108}}}if(m){p.c=n
return null}throw A.h(A.H("Invalid token at "+o,null,null))}}
A.fH.prototype={}
A.dP.prototype={
G(a,b){var s
if(b==null)return!1
if(this!==b)s=b instanceof A.dP&&A.iF(b)===A.iF(this)&&b.a===this.a
else s=!0
return s},
gZ(a){return A.e3(A.iF(this),this.a,B.l,B.l)}}
A.f5.prototype={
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
h=m+1
if(!(h<q))return A.a(r,h)
h=r[h]
if(!(n>=0&&n<k))return A.a(l,n)
g=l[n]
f=m+2
if(!(f<q))return A.a(r,f)
f=r[f]
e=n+1
if(!(e<k))return A.a(l,e)
e=l[e]
k=m+3
if(!(k<q))return A.a(r,k)
e=new Float32Array(A.ae(A.f([j,i,j+p,i+h,g+f,e+r[k],g,e],t.n)))
q=new A.dv(e,new Float32Array(129))
q.eB(l,o,n,r,m)
B.a.p(b,a,q)
return q}B.a.p(b,a,$.k8())
return c},
co(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
if(b<=0)return 0
if(b>=1)return 1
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
if(q===o&&n===m)return b
l=new A.f6()
for(r=3*n,p=3*q,k=3*(1-r+p),r=2*(r-6*q),j=b,i=0,h=1,g=0;g<16;++g){f=l.$3(j,q,n)
if(typeof f!=="number")return f.hZ()
e=f-b
if(Math.abs(e)<1e-7)break
if(e>0)h=j
else i=j
d=k*j*j+r*j+p
c=Math.abs(d)>1e-7?j-e/d:-1
j=c>i&&c<h?c:(i+h)*0.5}return l.$3(j,o,m)}}
A.f6.prototype={
$3(a,b,c){var s=3*c,r=3*b
return((1-s+r)*a+s-6*b)*a*a+r*a},
$S:72}
A.E.prototype={
gbf(){var s=this.a
s=s==null?null:s.length
return s==null?this.d.length:s},
q(c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=this,c2=c1.a
if(c2!=null)return c2
if(c3===c1.w)return c1.d
c1.w=c3
s=c1.b
r=s.a
q=s.e
p=s.c
c2=c1.d
o=c2.length
if(c3<B.e.gab(r)){B.k.A(c2,0,o,q)
return c2}if(c3>=B.e.gaz(r)){B.k.R(c2,0,o,q,(r.length-1)*p)
return c2}n=c1.r
m=r.length
l=m-1
k=!0
if(n<l){if(!(n<m))return A.a(r,n)
if(!(c3<r[n])){k=n+1
if(!(k<m))return A.a(r,k)
k=c3>=r[k]}}if(k){for(j=0;j+1<l;){i=B.c.I(j+l,1)
if(!(i<m))return A.a(r,i)
if(r[i]<=c3)j=i
else l=i}c1.r=j
n=j}h=n*p
k=s.d
g=k.length
if(!(n>=0&&n<g))return A.a(k,n)
f=k[n]
if((f&1)!==0){B.k.R(c2,0,o,q,h)
return c2}e=m+n
if(!(e<g))return A.a(k,e)
d=k[e]
e=n+1
if(!(e<m))return A.a(r,e)
e=r[e]
if(!(n<m))return A.a(r,n)
c=r[n]
b=e-c
a=b<=0?0:B.b.C((c3-c)/b,0,1)
if(a<=0){B.k.R(c2,0,o,q,h)
return c2}if(a>=1){B.k.R(c2,0,o,q,d)
return c2}m=2*m+n
if(!(m<g))return A.a(k,m)
a0=k[m]
a1=B.c.I(f,4)
m=(f&8)===0
a2=!m
a3=a2?a:s.co(a0,a)
a4=s.fT(n)
if(a4!=null)a4.eo(B.b.C(a3,0,1),c2)
else if(c1.f)for(n=q.length,k=c2.$flags|0,g=a1>1,a5=0;a5<o;++a5){a6=g&&m?s.co(a0+4*B.c.P(a5,a1),a):a3
e=h+a5
if(!(e<n))return A.a(q,e)
e=q[e]
c=$.lS()
e=B.c.C(B.b.E(e*255),0,255)
if(!(e>=0&&e<256))return A.a(c,e)
a7=c[e]
e=d+a5
if(!(e>=0&&e<n))return A.a(q,e)
e=B.c.C(B.b.E(q[e]*255),0,255)
if(!(e>=0&&e<256))return A.a(c,e)
e=A.fE(a7+(c[e]-a7)*B.b.C(a6,0,1))
k&2&&A.c(c2)
c2[a5]=e}else if(a1<=1||a2){a8=o-3
for(n=q.length,m=c2.$flags|0,a9=d,b0=h,a5=0;a5<a8;){if(!(b0<n))return A.a(q,b0)
b1=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
b2=q[a9]
k=b1===b2?b1:b1+(b2-b1)*a3
m&2&&A.c(c2)
c2[a5]=k
k=b0+1
if(!(k<n))return A.a(q,k)
b3=q[k]
k=a9+1
if(!(k<n))return A.a(q,k)
b4=q[k]
k=b3===b4?b3:b3+(b4-b3)*a3
c2[a5+1]=k
k=b0+2
if(!(k<n))return A.a(q,k)
b5=q[k]
k=a9+2
if(!(k<n))return A.a(q,k)
b6=q[k]
k=b5===b6?b5:b5+(b6-b5)*a3
c2[a5+2]=k
k=b0+3
if(!(k<n))return A.a(q,k)
b7=q[k]
k=a9+3
if(!(k<n))return A.a(q,k)
b8=q[k]
k=b7===b8?b7:b7+(b8-b7)*a3
c2[a5+3]=k
a5+=4
b0+=4
a9+=4}for(;a5<o;++a5,++b0,++a9){if(!(b0<n))return A.a(q,b0)
b9=q[b0]
if(!(a9>=0&&a9<n))return A.a(q,a9)
c0=q[a9]
k=b9===c0?b9:b9+(c0-b9)*a3
m&2&&A.c(c2)
c2[a5]=k}}else for(n=q.length,m=c2.$flags|0,a5=0;a5<o;++a5){a6=s.co(a0+4*B.c.P(a5,a1),a)
k=h+a5
if(!(k<n))return A.a(q,k)
b9=q[k]
k=d+a5
if(!(k>=0&&k<n))return A.a(q,k)
c0=q[k]
k=b9===c0?b9:b9+(c0-b9)*a6
m&2&&A.c(c2)
c2[a5]=k}return c2}}
A.dv.prototype={
eB(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.length
if(0>=g)return A.a(h,0)
s=h[0]
if(1>=g)return A.a(h,1)
r=h[1]
for(h=i.b,g=h.length,q=g-1,p=h.$flags|0,o=1;o<g;++o,r=m,s=n){e=o/q
n=i.br(e,0)
m=i.br(e,1)
l=h[o-1]
k=n-s
j=m-r
j=Math.sqrt(k*k+j*j)
p&2&&A.c(h)
h[o]=l+j}},
br(a,b){var s,r,q,p,o,n=1-a,m=this.a,l=m.length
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
return n*n*n*s+r*n*a*q+r*a*a*p+a*a*a*m[o]},
eo(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this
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
o=B.k.gaz(s)*a
r=s.length
n=r-1
for(m=n,l=0;l+1<m;){k=B.c.I(l+m,1)
if(!(k<r))return A.a(s,k)
if(s[k]<=o)l=k
else m=k}if(!(m>=0&&m<r))return A.a(s,m)
q=s[m]
if(!(l>=0&&l<r))return A.a(s,l)
s=s[l]
j=q-s
i=(l+(j===0?0:(o-s)/j))/n
s=h.br(i,0)
b.$flags&2&&A.c(b)
r=b.length
if(0>=r)return A.a(b,0)
b[0]=s
s=h.br(i,1)
b.$flags&2&&A.c(b)
if(1>=r)return A.a(b,1)
b[1]=s}}
A.fI.prototype={
ha(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=J.U(i)
switch(A.j(A.a_(h.h(i,0)))){case 0:s=h.h(i,1)==null?null:A.C(h.h(i,1))
r=A.j(A.a_(h.h(i,2)))
i=new A.dt([0,h.gm(i)<=3||A.aO(h.h(i,3)),s,0,r])
break
case 1:s=A.C(h.h(i,1))
i=new A.dr([1,t.bm.a(h.h(i,2)),s,A.aO(h.h(i,3))])
break
case 2:s=A.j(A.a_(h.h(i,1)))
r=A.C(h.h(i,2))
q=A.C(h.h(i,3))
p=A.a_(h.h(i,4))
o=A.j(A.a_(h.h(i,5)))
n=A.j(A.a_(h.h(i,6)))
m=A.j(A.a_(h.h(i,7)))
l=A.j(A.a_(h.h(i,8)))
n=new A.dl([2,q,r,p,o,m,A.aO(h.h(i,9)),s,l,n])
i=n
break
case 5:s=A.j(A.a_(h.h(i,1)))
r=A.C(h.h(i,2))
q=A.C(h.h(i,3))
p=A.j(A.a_(h.h(i,4)))
o=A.j(A.a_(h.h(i,5)))
n=A.a_(h.h(i,6))
m=A.a_(h.h(i,7))
l=A.j(A.a_(h.h(i,8)))
k=A.j(A.a_(h.h(i,9)))
j=A.j(A.a_(h.h(i,10)))
l=new A.dm([5,q,r,m,k,A.aO(h.h(i,11)),s,n,o,p,j,l])
i=l
break
case 4:i=B.aC
break
default:i=A.z(B.a0)}return i}}
A.iU.prototype={
$3(a,b,c){var s=$.a6,r=$.eM
return new A.aL(this.a.gcp()-a,s-b.a-c,r-b.b)},
$S:73}
A.iT.prototype={
$1(a){var s,r=this.b
if(r.gt().length<a){s=Math.max(65536,r.gt().length)
while(s<a)s*=2
this.a.a=0
r.aq(s,0)}},
$S:15}
A.iV.prototype={
$1(a){return A.b0(this.a.gt(),0,a)},
$S:75}
A.iW.prototype={
$1(a){var s=this,r=s.b,q=r.gt()
if(q.length<=262144){s.a.a=0
return}if(a<=65536){q=s.a
if(++q.a>=16){q.a=0
r.aq(65536,0)}}else s.a.a=0},
$S:15}
A.j0.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n=this.a,m=n.B(0,a)
if(m==null)return
n.p(0,a,m)
n=this.b
s=n.h(0,a)
r=(s==null?0:s)+1
n.p(0,a,r)
n=this.c
q=n.h(0,a)
if(q==null){q=A.Y(t.N,t.B)
n.p(0,a,q)}p=d?1:c
o=q.h(0,b)
q.p(0,b,new A.dp(r,o==null?p:Math.max(o.b,p)))
if(q.gm(q)>1)q.be(0,new A.j1(b,r))},
$S:16}
A.j1.prototype={
$2(a,b){A.C(a)
t.B.a(b)
return a!==this.a&&this.b-b.a>32},
$S:77}
A.iY.prototype={
$4$poster(a,b,c,d){var s,r,q,p,o,n,m=this,l=m.a
if(!l.aK(a))return
s=m.b
r=s.h(0,a)
if(r!=null&&r.gaP(r))for(q=r.ge0(),q=q.gH(q),p=m.c;q.v();){o=q.gD()
if(!p.e6(o.a,o.b.b))return}else{q=d?1:c
if(!m.c.e6(b,q))return}s.B(0,a)
m.d.B(0,a)
n=l.B(0,a)
if(n==null)return
m.e.cz(n)},
$S:16}
A.iX.prototype={
$2(a,b){var s,r,q,p,o,n,m,l=this,k=l.a,j=k.B(0,a)
if(j!=null)l.b.cz(j)
s=l.c
s.B(0,a)
r=l.d
r.B(0,a)
l.e.B(0,a)
for(q=l.b,p=A.o(k).i("X<1>");k.a>=24;){o=new A.X(k,p).gH(0)
if(!o.v())A.z(A.aI())
n=o.gD()
m=k.B(0,n)
m.toString
s.B(0,n)
r.B(0,n)
q.cz(m)}k.p(0,a,b)},
$S:78}
A.j_.prototype={
$2(a,b){var s=this.a.h(0,b),r=s==null?new A.dq(3,b,a):new A.c_(1,s,a)
this.b.al(r)},
$S:79}
A.iZ.prototype={
$13$cancelSlot$cancelToken$contentKey$entryKey$frameStep$height$poster$reqId$startFrame$stripCount$stripStart$totalFrames$width(f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0=this
try{d2=f1>=0
if(d2&&0!==f2){f0.a.al(new A.cx(5,f8,f0.b.at))
return}s=g0>1?1:0
d3=s
if(typeof d3!=="number")return A.ah(d3)
r=g0*f6+(g0-1)*d3
d3=r
if(typeof d3!=="number")return A.ah(d3)
q=g3*d3
p=g3*f6
o=null
n=null
o=null
n=null
f0.c.$1(q)
d3=s
if(typeof d3!=="number")return d3.cF()
if(d3>0){m=1
d3=f0.d
d4=t.a
for(;;){d5=m
if(typeof d5!=="number")return d5.cG()
if(!(d5<g0))break
d5=m
d6=s
if(typeof d6!=="number")return A.ah(d6)
if(typeof d5!=="number")return d5.ac()
l=(d5*(f6+d6)-1)*g3
d5=d3.c
if(d5!=null){d6=d4.a(A.u($.k.memory).buffer)
d7=d3.b
d5=new Uint32Array(d6,d5,d7)}else{d5=d3.d
d5.toString}d6=l
if(typeof d6!=="number")return d6.aG()
B.m.ai(d5,l,d6+g3,0)
d5=m
if(typeof d5!=="number")return d5.aG()
m=d5+1}}k=0
j=0
i=-1
h=0
g=0
f=0
d3=f0.b
e=d3.r
d=2654435769
c=2246822507
b=null
f0.e.$4$poster(f3,f4,g2,f7)
a=0
d4=f0.Q
d5=f0.z
d6=f0.r
d8=f0.x
d9=f0.y
e0=f0.d
e1=0!==f2
e2=t.a
e3=g0===1
for(;;){e4=a
if(typeof e4!=="number")return e4.cG()
if(!(e4<g0))break
A:{if(d2&&e1){f0.a.al(new A.cx(5,f8,d3.at))
f0.f.$1(q)
return}e4=a
if(typeof e4!=="number")return A.ah(e4)
a0=A.pl(g1+e4,g2,f5)
e4=a0
if(typeof e4!=="number")return A.ah(e4)
a1=f9+e4
e4=a
e5=s
if(typeof e5!=="number")return A.ah(e5)
if(typeof e4!=="number")return e4.ac()
a2=e4*(f6+e5)
e5=a2
if(typeof e5!=="number")return e5.ac()
a3=e5*g3
a4=e0.es(0,a3,p)
e5=a4
e4=e5.c
if(e4!=null){e6=e2.a(A.u($.k.memory).buffer)
d7=e5.b
e4=new Uint32Array(e6,e4,d7)}else{e4=e5.d
e4.toString}a5=A.b0(e4,0,null)
a6=d3.ej(a5,f4,a0,f6,f7,g2,g3)
if(a6){e4=j
if(typeof e4!=="number")return e4.aG()
j=e4+1
if(e){a7=d3.ay
a8=d3.ch
if(e3){d=a7
c=a8}else if(J.l(a7,0)&&J.l(a8,0))e=!1
else{a9=A.kk(d,c,a7,a8)
b0=null
b1=null
b0=a9.a
b1=a9.b
d=b0
c=b1}}break A}if(b==null)b=d6.B(0,f3)
if(b==null){f0.w.$2(f8,f3)
return}d6.p(0,f3,b)
e4=a4
e4.toString
b2=e4
b3=d8.gcp()
b4=new A.cv($.a6,$.eM)
b5=0
e4=b.a
A.lu(e4,a1,b2,g3,f6,d9,null)
b6=d5.$3(b3,b4,b5)
e4=h
e5=b6.a
if(typeof e4!=="number")return e4.aG()
h=e4+e5
e5=g
e4=b6.b
if(typeof e5!=="number")return e5.aG()
g=e5+e4
e4=f
e5=b6.c
if(typeof e4!=="number")return e4.aG()
f=e4+e5
e5=k
if(typeof e5!=="number")return e5.aG()
k=e5+1
b7=null
e5=a4
e4=e5.c
if(e4!=null){e6=e2.a(A.u($.k.memory).buffer)
d7=e5.b
e4=new Uint32Array(e6,e4,d7)}else{e4=e5.d
e4.toString}b7=A.b0(e4,0,null)
b8=d3.cL(f4,a0,f6,f7,d4,b7,g2,g3)
if(b8.a[2]>0)i=b8.a[2]
if(e){b9=b8.a[3]
c0=b8.a[4]
if(e3){d=b9
c=c0}else if(J.l(b9,0)&&J.l(c0,0))e=!1
else{c1=A.kk(d,c,b9,c0)
c2=null
c3=null
c2=c1.a
c3=c1.b
d=c2
c=c3}}}e4=a
if(typeof e4!=="number")return e4.aG()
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
d3=d3.at
c3=h
c9=g
d0=f
d2=q
if(typeof d2!=="number")return d2.ac()
f0.a.al(new A.dn([4,b1,c2,f4,c6,c7,d0,c9,c4,c3,f8,g0,r,g1,g3,d2*4,b0,d3]))
f0.f.$1(q)
f0.at.$4$poster(f3,f4,g2,f7)}catch(e9){d1=A.al(e9)
f0.a.al(new A.c_(1,J.bI(d1),f8))}},
$S:80}
A.iS.prototype={
$1(h0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8=this,g9=null
A:{if(h0==null){a8=g8.b
a8.cm()
a8.dU()
g8.c.j(0)
g8.d.j(0)
g8.e.j(0)
g8.f.a0()
g8.r.a0()
a8=g8.a
a9=a8.d
if(a9!=null)a9.a0()
a8.d=null
g8.w.a.cl()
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
if(t.dk.b(b6)){A.i8(b6)
b7=a9[3]
if(A.n(b7)){A.j(b7)
b8=a9[4]
if(A.n(b8)){A.j(b8)
b9=a9[1]
a8=A.aW(b9)
if(a8){A.aO(b9)
b4=b9}b3=b8}b2=b7}b1=b6}}}else b5=g9
if(a8){a8=g8.b
a8.b=A.j(b3)
a8.fn(0)
a8.shE(b2)
a8.sh6(b4)
a8.eq(b1)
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
a8=A.aW(c7)
if(a8)q=A.aO(c7)}}}}if(a8){try{a8=s
a9=A.p_(r)
c6=A.jC(new A.dP(q))
c8=new Float32Array(256)
c9=a9.length
d0=new A.hO(a9,c9,c8,new Float64Array(64))
if(c9>=3&&a9[0]===239&&a9[1]===187&&a9[2]===191)d0.c=3
d0.X()
d1=d0.c4(g9)
d0.X()
a9=d0.c
if(a9!==c9)A.z(A.H("Unexpected trailing character at "+a9,g9,g9))
if(!t.P.b(d1))A.z(B.a2)
c6.h5(d1)
g8.x.$2(a8,new A.ck(c6))}catch(d2){p=A.al(d2)
a8=g8.y
if(a8.a>=24)a8.B(0,new A.X(a8,A.o(a8).i("X<1>")).gab(0))
a8.p(0,s,J.bI(p))}break A}o=null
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
if(typeof e5=="number"){l=A.a_(e5)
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
a8=A.aW(e2)
if(a8){A.aO(e2)
g=e2}}}}}}}}}}}else e4=!1
if(a8){try{g8.z.$4$poster(m,n,h,g)
a8=j
a9=i
if(typeof a8!=="number")return a8.ac()
if(typeof a9!=="number")return A.ah(a9)
f=a8*a9
a9=f
if(typeof a9!=="number")return a9.aa()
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
c=a8.ej(d,c6,e9,c9,e8,e7,c8)
if(c){g8.at.$4$poster(m,n,h,g)
b=new Uint8Array(A.ae(d))
a9=a8.at
c6=a8.ay
g8.w.al(new A.cu([0,-1,n,c6,a8.ch,0,0,b,0,o,e,!1,a9]))
g8.ax.$1(f)
return}c6=g8.c
a=c6.B(0,m)
if(a==null){g8.ay.$2(o,m)
return}c6.p(0,m,a)
a0=g8.ch.gcp()
a1=new A.cv($.a6,$.eM)
a2=0
c6=l
c8=j
c9=i
A.lu(a.geU(),c6,g8.r,c8,c9,g8.f,g9)
a3=g8.CW.$3(a0,a1,a2)
a4=null
a4=a9.$1(f)
a9=n
c9=j
c8=i
c6=h
e7=g
a5=a8.cL(a9,k,c8,e7,g8.cx,a4,c6,c9)
a6=new Uint8Array(A.ae(a4))
c9=a5.a[2]
a8=a8.at
c6=a3.a
e7=a3.b
c8=a3.c
a9=a5.a[3]
g8.w.al(new A.cu([0,c9,n,a9,a5.a[4],c8,e7,a6,c6,o,e,!0,a8]))
g8.ax.$1(f)
g8.at.$4$poster(m,n,h,g)}catch(d2){a7=A.al(d2)
g8.w.al(new A.c_(1,J.bI(a7),o))}break A}f0=g9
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
if(f7){A.a_(f4)
f6=c9[3]
if(typeof f6=="number"){A.a_(f6)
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
e3=g7}a8=A.aW(a8)
if(a8){if(e3)c9=e2
else{e2=c9[5]
c9=e2
e3=g7}A.aO(c9)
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
f5=!0}if(typeof a8=="number"){A.a_(f5?f4:A.O())
if(f7)a8=f6
else{f6=A.O()
a8=f6
f7=!0}if(typeof a8=="number"){A.a_(f7?f6:A.O())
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
e3=!0}if(A.aW(a8)){A.aO(e3?e2:A.O())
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
a8.hg(n)
a8.hm(n)
for(a9=g8.d,a9=new A.aB(a9,a9.r,a9.e,A.o(a9).i("aB<2>"));a9.v();)a9.d.B(0,n)
g8.w.al(new A.cw(2,n,a8.at))
break A}if(t.dn.b(h0))a8=4===(b0?b5:h0.a)
else a8=!1
if(a8){a8=g8.b
a8.dU()
a8.cm()
a8.cI()
g8.c.j(0)
g8.d.j(0)
g8.e.j(0)
g8.y.j(0)
a9=g8.f
a9.ef()
a9.ei(!0)
a9=g8.cx
a9.c=0
if(a9.b.length>131072)a9.b=new Uint8Array(131072)
g8.a.a=0
a9=g8.r
if(a9.gt().length>65536)a9.aq(65536,0)
g8.w.al(new A.cw(2,"",a8.at))}}},
$S:81}
A.iL.prototype={
$1(a){return this.em(a)},
em(a5){var s=0,r=A.lp(t.b),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
var $async$$1=A.ly(function(a6,a7){if(a6===1){p.push(a7)
s=q}for(;;)switch(s){case 0:q=3
e=t.a6.a(a5.data)
n=new A.fI(e)
d=o.a
s=!d.a?6:8
break
case 6:if(A.j(A.a_(J.ap(n.a,0)))!==-1)throw A.h(B.U)
q=10
s=13
return A.i9(A.k4(A.u(A.u(v.G.self).fetch(A.C(J.ap(n.a,1)))),t.m),$async$$1)
case 13:m=a7
s=A.aO(m.ok)?14:15
break
case 14:a3=A
a4=A
s=17
return A.i9(A.k4(A.u(m.arrayBuffer()),t.a),$async$$1)
case 17:s=16
return A.i9(a3.iJ(a4.jq(a7,0,null)),$async$$1)
case 16:case 15:q=3
s=12
break
case 10:q=9
a1=p.pop()
s=12
break
case 9:s=3
break
case 12:A.po(o.b)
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
a=b.c.a(n.ha())
a0=d.b
if(a0>=4)A.z(d.cS())
if((a0&1)!==0)d.c8(a)
else if((a0&3)===0)d.d_().l(0,new A.bV(a,b.i("bV<1>")))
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
case 5:return A.la(null,r)
case 1:return A.l9(p.at(-1),r)}})
return A.lb($async$$1,r)},
$S:82}
A.iM.prototype={
$1(a){return A.mz(new A.iL(this.a,this.b).$1(A.u(a)),t.b)},
$S:83}
A.h5.prototype={
al(a){var s=A.p0(a)
A.u(v.G.self).postMessage(s.a,s.b)}};(function aliases(){var s=J.bt.prototype
s.ey=s.u})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_0,q=hunkHelpers._static_1,p=hunkHelpers._instance_2u,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_0u
s(J,"oh","mF",84)
r(A,"ou","mV",3)
q(A,"oP","ng",5)
q(A,"oQ","nh",5)
q(A,"oR","ni",5)
r(A,"lA","oK",0)
s(A,"oT","ox",10)
r(A,"oS","ow",0)
p(A.M.prototype,"geV","eW",10)
q(A,"k5","dF",1)
var m
o(m=A.et.prototype,"ghR","F",44)
o(m,"gbi","cK",45)
o(m,"ghh","hi",46)
o(m,"ghB","hC",47)
o(m,"ghy","cw",48)
p(m=A.a7.prototype,"gh2","n",69)
n(m,"ghj","a2",0)
q(A,"pp","aj",57)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.e,null)
q(A.e,[A.jk,J.B,A.d6,J.bJ,A.P,A.bq,A.fv,A.m,A.bO,A.cS,A.db,A.am,A.I,A.de,A.bb,A.fF,A.fk,A.cL,A.dw,A.x,A.f8,A.cR,A.aB,A.cQ,A.dW,A.df,A.cn,A.fR,A.i2,A.aQ,A.eu,A.i0,A.hY,A.el,A.ax,A.ep,A.bg,A.M,A.em,A.d8,A.dx,A.en,A.dd,A.bC,A.eq,A.aS,A.eA,A.fK,A.ey,A.bj,A.L,A.dM,A.dO,A.eE,A.h6,A.e4,A.d7,A.h7,A.a1,A.aJ,A.a2,A.eB,A.fx,A.cl,A.fj,A.f_,A.fJ,A.f1,A.ej,A.dR,A.bw,A.h4,A.dT,A.ez,A.eS,A.fa,A.aC,A.b9,A.aZ,A.fe,A.hW,A.fm,A.ck,A.fp,A.ad,A.bU,A.d,A.bA,A.h8,A.hT,A.et,A.bh,A.W,A.bl,A.bF,A.cr,A.c0,A.ac,A.hH,A.es,A.a9,A.a8,A.aR,A.ev,A.bk,A.bs,A.a7,A.as,A.eW,A.ci,A.hO,A.dP,A.f5,A.E,A.dv,A.fI,A.h5])
q(J.B,[J.cN,J.cP,J.T,J.bM,J.bN,J.cf,J.bL])
q(J.T,[J.bt,J.w,A.bv,A.d_])
q(J.bt,[J.e5,J.cm,J.az])
r(J.dU,A.d6)
r(J.f2,J.w)
q(J.cf,[J.cO,J.dV])
q(A.P,[A.b7,A.be,A.dX,A.ei,A.e9,A.cH,A.er,A.aY,A.d9,A.eh,A.by,A.dN])
q(A.bq,[A.dK,A.dL,A.ef,A.iG,A.iI,A.fN,A.fM,A.ia,A.hy,A.fy,A.fc,A.eX,A.iQ,A.iR,A.f0,A.hB,A.ih,A.iv,A.ic,A.h2,A.fT,A.fS,A.h_,A.fY,A.fW,A.fX,A.fV,A.h1,A.i_,A.h3,A.h9,A.hM,A.hK,A.hL,A.hN,A.hD,A.hF,A.hG,A.hE,A.hQ,A.hP,A.hX,A.fA,A.fC,A.f6,A.iU,A.iT,A.iV,A.iW,A.j0,A.iY,A.iZ,A.iS,A.iL,A.iM])
q(A.dK,[A.iO,A.fn,A.fO,A.fP,A.hZ,A.hq,A.hu,A.ht,A.hs,A.hr,A.hx,A.hw,A.hv,A.fz,A.hV,A.hU,A.fQ,A.hR,A.fL,A.im,A.i4,A.i3,A.hC,A.i7,A.fh,A.fg,A.hn,A.ho,A.hh,A.hi,A.hj,A.hk,A.hl,A.hm,A.hb,A.hd,A.hc,A.hp,A.ha,A.hf,A.he,A.hg])
q(A.m,[A.q,A.bP,A.da,A.ek])
q(A.q,[A.ab,A.X,A.f9,A.b8])
r(A.cK,A.bP)
q(A.ab,[A.Z,A.ex])
q(A.I,[A.cs,A.ak,A.bD,A.b2])
r(A.dk,A.cs)
q(A.ak,[A.ct,A.dl,A.dm,A.cu,A.dn,A.aM,A.dr,A.ds,A.cy,A.dt,A.bE])
q(A.bD,[A.N,A.cv,A.dp])
q(A.b2,[A.aL,A.dq,A.cw,A.c_,A.cx])
q(A.bb,[A.cJ,A.du])
r(A.R,A.cJ)
r(A.d2,A.be)
q(A.ef,[A.eb,A.ce])
r(A.eD,A.cH)
q(A.x,[A.b6,A.ew])
q(A.dL,[A.f3,A.iH,A.ib,A.iA,A.hz,A.fb,A.fd,A.hJ,A.eZ,A.eY,A.ip,A.iq,A.ir,A.is,A.it,A.io,A.iu,A.iw,A.ix,A.iy,A.ii,A.fq,A.fr,A.fs,A.ft,A.il,A.ik,A.fU,A.fZ,A.h0,A.j1,A.iX,A.j_])
r(A.an,A.b6)
r(A.cg,A.bv)
q(A.d_,[A.e_,A.af])
q(A.af,[A.dg,A.di])
r(A.dh,A.dg)
r(A.cY,A.dh)
r(A.dj,A.di)
r(A.cZ,A.dj)
q(A.cY,[A.ch,A.cU])
q(A.cZ,[A.e1,A.cV,A.cX,A.e2,A.d0,A.d1,A.bQ])
r(A.cz,A.er)
r(A.dc,A.ep)
r(A.co,A.dx)
r(A.dz,A.d8)
r(A.cp,A.dz)
r(A.cq,A.dd)
r(A.bV,A.bC)
r(A.bi,A.du)
r(A.bY,A.bi)
r(A.dY,A.dM)
r(A.f4,A.dO)
q(A.aY,[A.ba,A.dQ])
q(A.fJ,[A.hA,A.i6])
q(A.bw,[A.dZ,A.ea,A.bR])
q(A.a1,[A.cd,A.fH])
q(A.cd,[A.cG,A.dI])
r(A.cI,A.h6)
r(A.dS,A.dT)
q(A.ev,[A.at,A.aT,A.b1])
s(A.dg,A.L)
s(A.dh,A.am)
s(A.di,A.L)
s(A.dj,A.am)
s(A.co,A.en)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",i:"double",au:"num",p:"String",t:"bool",a2:"Null",v:"List",e:"Object",ai:"Map",K:"JSObject"},mangledNames:{},types:["~()","t(A)","b(b,b)","b()","t(ac)","~(~())","~(@)","~(b,b)","a2(@)","a2()","~(e,aD)","@()","t()","t(@)","br(@,d,br?,b,b)","~(b)","~(p,p,b{poster!t})","t(e,ad<a7>)","e?(e?)","e(e,aD)","t(bw)","@(@)","~(bz)","~(i,i,i,i,i,i,i,i)","t(a7,b)","b(i,i,i)","a2(@,aD)","~(b,@)","t(e,bU)","ay<~>()","t(e,ad<i>)","t(bh,ad<aZ>)","b(b,b,b?,b?)","~(ac,as)","~(A,as)","t(a9)","E(b{dimensions:b})","a2(~())","i(p,i)","a2(e,aD)","~(@,b)","~(v<A>)","A(W)","~(e?,e?)","E(E)","A(A)","aK(aK)","ac(ac)","a9(a9)","E()","c0()","W()","bl()","aR()","at()","aT()","b1()","b(b)","a8()","bh()","bF()","cr()","ac()","a9()","bA()","t(E)","b(i)","@(@,p)","t(aK)","~(i,i)","b(b,b,i)","i(i)","i(i,i,i)","+(b,b,b)(b,+calls,copiedBytes(b,b),b)","~(p,@)","bz(b)","@(p)","t(p,+lastTouch,requiredFrames(b,b))","~(p,ck)","~(b,p)","~({cancelSlot!b,cancelToken!b,contentKey!p,entryKey!p,frameStep!i,height!b,poster!t,reqId!b,startFrame!i,stripCount!b,stripStart!b,totalFrames!b,width!b})","~(e?)","ay<a2>(K)","K(K)","b(@,@)","a2(az,az)","bk()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;":a=>b=>b instanceof A.dk&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.N&&a.b(c.a)&&b.b(c.b),"2;calls,copiedBytes":(a,b)=>c=>c instanceof A.cv&&a.b(c.a)&&b.b(c.b),"2;lastTouch,requiredFrames":(a,b)=>c=>c instanceof A.dp&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.aL&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;contentKey,requestId":(a,b,c)=>d=>d instanceof A.dq&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;entryKey,workerRamBytes":(a,b,c)=>d=>d instanceof A.cw&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;message,requestId":(a,b,c)=>d=>d instanceof A.c_&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;requestId,workerRamBytes":(a,b,c)=>d=>d instanceof A.cx&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.aM&&A.b4(a,b.a),"4;bytes,contentKey,useSimd":a=>b=>b instanceof A.dr&&A.b4(a,b.a),"5;":a=>b=>b instanceof A.ds&&A.b4(a,b.a),"5;deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes":a=>b=>b instanceof A.dt&&A.b4(a,b.a),"5;compressedBytes,crc31,entryDiskBytes,fpHi,fpLo":a=>b=>b instanceof A.cy&&A.b4(a,b.a),"6;":a=>b=>b instanceof A.bE&&A.b4(a,b.a),"10;":a=>b=>b instanceof A.ct&&A.b4(a,b.a),"10;contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width":a=>b=>b instanceof A.dl&&A.b4(a,b.a),"12;contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width":a=>b=>b instanceof A.dm&&A.b4(a,b.a),"13;entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes":a=>b=>b instanceof A.cu&&A.b4(a,b.a),"18;compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes":a=>b=>b instanceof A.dn&&A.b4(a,b.a)}}
A.nF(v.typeUniverse,JSON.parse('{"az":"bt","e5":"bt","cm":"bt","pD":"bv","cN":{"B":[],"t":[],"D":[]},"cP":{"B":[],"a2":[],"D":[]},"T":{"B":[],"K":[]},"bt":{"T":[],"B":[],"K":[]},"bM":{"B":[]},"bN":{"B":[]},"w":{"v":["1"],"T":[],"q":["1"],"B":[],"K":[],"m":["1"]},"dU":{"d6":[]},"f2":{"w":["1"],"v":["1"],"T":[],"q":["1"],"B":[],"K":[],"m":["1"]},"bJ":{"aa":["1"]},"cf":{"i":[],"au":[],"B":[],"b5":["au"]},"cO":{"i":[],"b":[],"au":[],"B":[],"b5":["au"],"D":[]},"dV":{"i":[],"au":[],"B":[],"b5":["au"],"D":[]},"bL":{"p":[],"B":[],"b5":["p"],"fl":[],"D":[]},"b7":{"P":[]},"q":{"m":["1"]},"ab":{"q":["1"],"m":["1"]},"bO":{"aa":["1"]},"bP":{"m":["2"],"m.E":"2"},"cK":{"bP":["1","2"],"q":["2"],"m":["2"],"m.E":"2"},"cS":{"aa":["2"]},"Z":{"ab":["2"],"q":["2"],"m":["2"],"ab.E":"2","m.E":"2"},"da":{"m":["1"],"m.E":"1"},"db":{"aa":["1"]},"dk":{"cs":[],"I":[]},"ct":{"ak":[],"I":[]},"dl":{"ak":[],"I":[]},"dm":{"ak":[],"I":[]},"cu":{"ak":[],"I":[]},"dn":{"ak":[],"I":[]},"N":{"bD":[],"I":[]},"cv":{"bD":[],"I":[]},"dp":{"bD":[],"I":[]},"aL":{"b2":[],"I":[]},"dq":{"b2":[],"I":[]},"cw":{"b2":[],"I":[]},"c_":{"b2":[],"I":[]},"cx":{"b2":[],"I":[]},"aM":{"ak":[],"I":[]},"dr":{"ak":[],"I":[]},"ds":{"ak":[],"I":[]},"cy":{"ak":[],"I":[]},"dt":{"ak":[],"I":[]},"bE":{"ak":[],"I":[]},"de":{"aa":["1"]},"cJ":{"bb":["1"],"b_":["1"],"q":["1"],"m":["1"]},"R":{"cJ":["1"],"bb":["1"],"b_":["1"],"q":["1"],"m":["1"]},"d2":{"be":[],"P":[]},"dX":{"P":[]},"ei":{"P":[]},"dw":{"aD":[]},"bq":{"bK":[]},"dK":{"bK":[]},"dL":{"bK":[]},"ef":{"bK":[]},"eb":{"bK":[]},"ce":{"bK":[]},"e9":{"P":[]},"eD":{"P":[]},"b6":{"x":["1","2"],"jm":["1","2"],"ai":["1","2"],"x.K":"1","x.V":"2"},"X":{"q":["1"],"m":["1"],"m.E":"1"},"cR":{"aa":["1"]},"f9":{"q":["1"],"m":["1"],"m.E":"1"},"aB":{"aa":["1"]},"b8":{"q":["aJ<1,2>"],"m":["aJ<1,2>"],"m.E":"aJ<1,2>"},"cQ":{"aa":["aJ<1,2>"]},"an":{"b6":["1","2"],"x":["1","2"],"jm":["1","2"],"ai":["1","2"],"x.K":"1","x.V":"2"},"bD":{"I":[]},"cs":{"I":[]},"b2":{"I":[]},"ak":{"I":[]},"dW":{"n1":[],"fl":[]},"df":{"e7":[]},"ek":{"m":["e7"],"m.E":"e7"},"cn":{"aa":["e7"]},"cg":{"bv":[],"T":[],"B":[],"K":[],"D":[]},"bv":{"T":[],"B":[],"K":[],"D":[]},"d_":{"T":[],"B":[],"K":[],"V":[]},"e_":{"T":[],"B":[],"K":[],"V":[],"D":[]},"af":{"aA":["1"],"T":[],"B":[],"K":[],"V":[]},"cY":{"L":["i"],"af":["i"],"v":["i"],"aA":["i"],"T":[],"q":["i"],"B":[],"K":[],"V":[],"m":["i"],"am":["i"]},"cZ":{"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"]},"ch":{"br":[],"L":["i"],"af":["i"],"v":["i"],"aA":["i"],"T":[],"q":["i"],"B":[],"K":[],"V":[],"m":["i"],"am":["i"],"D":[],"L.E":"i"},"cU":{"eV":[],"L":["i"],"af":["i"],"v":["i"],"aA":["i"],"T":[],"q":["i"],"B":[],"K":[],"V":[],"m":["i"],"am":["i"],"D":[],"L.E":"i"},"e1":{"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"cV":{"jg":[],"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"cX":{"jh":[],"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"e2":{"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"d0":{"jB":[],"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"d1":{"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"bQ":{"bz":[],"L":["b"],"af":["b"],"v":["b"],"aA":["b"],"T":[],"q":["b"],"B":[],"K":[],"V":[],"m":["b"],"am":["b"],"D":[],"L.E":"b"},"er":{"P":[]},"cz":{"be":[],"P":[]},"ax":{"P":[]},"dc":{"ep":["1"]},"M":{"ay":["1"]},"dx":{"kF":["1"],"fw":["1"],"kY":["1"],"bW":["1"]},"co":{"en":["1"],"dx":["1"],"kF":["1"],"fw":["1"],"kY":["1"],"bW":["1"]},"cp":{"dz":["1"],"d8":["1"]},"cq":{"dd":["1"],"ec":["1"],"bW":["1"]},"dd":{"ec":["1"],"bW":["1"]},"dz":{"d8":["1"]},"bV":{"bC":["1"]},"eq":{"bC":["@"]},"bi":{"bb":["1"],"b_":["1"],"q":["1"],"m":["1"]},"bY":{"bi":["1"],"bb":["1"],"b_":["1"],"q":["1"],"m":["1"]},"bj":{"aa":["1"]},"x":{"ai":["1","2"]},"bb":{"b_":["1"],"q":["1"],"m":["1"]},"du":{"bb":["1"],"b_":["1"],"q":["1"],"m":["1"]},"ew":{"x":["p","@"],"ai":["p","@"],"x.K":"p","x.V":"@"},"ex":{"ab":["p"],"q":["p"],"m":["p"],"ab.E":"p","m.E":"p"},"dY":{"dM":["e?","p"]},"i":{"au":[],"b5":["au"]},"b":{"au":[],"b5":["au"]},"v":{"q":["1"],"m":["1"]},"au":{"b5":["au"]},"b_":{"q":["1"],"m":["1"]},"p":{"b5":["p"],"fl":[]},"cH":{"P":[]},"be":{"P":[]},"aY":{"P":[]},"ba":{"P":[]},"dQ":{"ba":[],"P":[]},"d9":{"P":[]},"eh":{"P":[]},"by":{"P":[]},"dN":{"P":[]},"e4":{"P":[]},"d7":{"P":[]},"eB":{"aD":[]},"ej":{"fw":["v<b>"]},"dZ":{"bw":[]},"ea":{"bw":[]},"dS":{"dT":[]},"bR":{"bw":[]},"W":{"A":[]},"bl":{"A":[]},"a8":{"A":[],"aK":[]},"aR":{"A":[]},"at":{"A":[]},"aT":{"A":[]},"b1":{"A":[]},"bk":{"aK":[]},"ev":{"A":[]},"mq":{"V":[]},"jh":{"v":["b"],"q":["b"],"V":[],"m":["b"]},"bz":{"v":["b"],"q":["b"],"V":[],"m":["b"]},"ne":{"v":["b"],"q":["b"],"V":[],"m":["b"]},"mA":{"v":["b"],"q":["b"],"V":[],"m":["b"]},"nd":{"v":["b"],"q":["b"],"V":[],"m":["b"]},"jg":{"v":["b"],"q":["b"],"V":[],"m":["b"]},"jB":{"v":["b"],"q":["b"],"V":[],"m":["b"]},"br":{"v":["i"],"q":["i"],"V":[],"m":["i"]},"eV":{"v":["i"],"q":["i"],"V":[],"m":["i"]}}'))
A.nE(v.typeUniverse,JSON.parse('{"af":1,"bC":1,"du":1,"dO":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.eO
return{a7:s("@<~>"),v:s("ax"),fA:s("cI"),e8:s("b5<@>"),M:s("R<p>"),gw:s("q<@>"),R:s("P"),Z:s("bK"),gd:s("B"),bM:s("m<i>"),hf:s("m<@>"),hb:s("m<b>"),dh:s("w<eV>"),gy:s("w<v<i>>"),gL:s("w<v<b>>"),f:s("w<e>"),fM:s("w<a7>"),hg:s("w<+(t,t)>"),bU:s("w<as>"),s:s("w<p>"),gC:s("w<E>"),V:s("w<aK>"),ch:s("w<a9>"),bE:s("w<ac>"),r:s("w<A>"),fq:s("w<W>"),f7:s("w<t>"),n:s("w<i>"),o:s("w<@>"),t:s("w<b>"),a2:s("w<aZ?>"),a6:s("w<e?>"),cU:s("w<a9?>"),by:s("w<bF?>"),T:s("cP"),m:s("K"),g:s("az"),aU:s("aA<@>"),aX:s("T"),c2:s("an<e,e>"),el:s("an<e,bU>"),gt:s("an<ai<p,@>,at>"),gS:s("an<e,ad<a7>>"),fk:s("an<e,ad<i>>"),gj:s("an<bh,ad<aZ>>"),ew:s("v<e>"),W:s("v<pE>"),cH:s("v<A>"),dg:s("v<i>"),j:s("v<@>"),L:s("v<b>"),P:s("ai<p,@>"),gq:s("ai<a9,b>"),x:s("ai<b,a9>"),ae:s("ai<p,+lastTouch,requiredFrames(b,b)>"),aj:s("ai<a9,+(b,d)>"),fP:s("Z<W,A>"),a:s("cg"),bm:s("bQ"),b:s("a2"),K:s("e"),bl:s("bR"),b8:s("ba"),fW:s("ck"),gT:s("pF"),bQ:s("+()"),gN:s("+contentKey,entryKey,frame,frameIndex,height,poster,requestId,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),a8:s("+contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),e6:s("+entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,transferBytes,vectorRendered,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),bx:s("+cancelSlot,cancelToken,contentKey,entryKey,frameStep,height,poster,requestId,startFrame,stripCount,stripStart,totalFrames,width(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),f2:s("+compressedCount,entryDiskBytes,entryKey,fpHi,fpLo,geometryCopyBytes,kernelCalls,pixels,renderMicros,requestId,stripCount,stripHeight,stripStart,stripWidth,transferBytes,vectorCount,workerRamBytes(e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?,e?)"),dn:s("+(e?)"),fr:s("+(p,b)"),eG:s("+(b,d)"),B:s("+lastTouch,requiredFrames(b,b)"),bn:s("+entryKey(e?,e?)"),ca:s("+contentKey,requestId(e?,e?,e?)"),hh:s("+contentKey,scene(e?,e?,e?)"),dH:s("+entryKey,workerRamBytes(e?,e?,e?)"),bA:s("+message,requestId(e?,e?,e?)"),cm:s("+bytes,contentKey,useSimd(e?,e?,e?,e?)"),gi:s("+(p,i,i,i,i)"),am:s("+deduplicateUploads,diskDirectory,maximumDiskBytes,maximumRamBytes(e?,e?,e?,e?,e?)"),d:s("e7"),bC:s("b_<e>"),Y:s("b_<p>"),cJ:s("b_<b>"),l:s("aD"),N:s("p"),A:s("E"),dm:s("D"),k:s("be"),h:s("V"),p:s("bz"),ak:s("cm"),eU:s("da<A>"),co:s("co<e?>"),E:s("bA"),az:s("bU"),bo:s("cr"),G:s("aK"),_:s("M<@>"),fJ:s("M<b>"),U:s("M<~>"),I:s("bh"),eV:s("a8"),D:s("a9"),ai:s("bY<ai<p,@>>"),ao:s("bY<e>"),J:s("ac"),eY:s("q4"),u:s("A"),bs:s("A(W)"),g2:s("ez"),dL:s("ad<aZ>"),e:s("ad<a7>"),b_:s("ad<i>"),bD:s("W"),fv:s("dy<e?>"),d1:s("c0"),e_:s("bF"),y:s("t"),al:s("t(e)"),aT:s("t(A)"),i:s("i"),z:s("@"),fO:s("@()"),w:s("@(e)"),C:s("@(e,aD)"),S:s("b"),c:s("br(@,d,br?,b,b)?"),eH:s("ay<a2>?"),an:s("K?"),bF:s("v<@>?"),eg:s("v<b>?"),g7:s("ai<+(p,i,i,i,i),bA>?"),cq:s("ai<p,ai<p,@>>?"),X:s("e?"),be:s("b_<e>?"),dk:s("p?"),g_:s("bA?"),ev:s("bC<@>?"),F:s("bg<@,@>?"),Q:s("ey?"),cn:s("dv?"),fQ:s("t?"),cD:s("i?"),h6:s("b?"),cg:s("au?"),g5:s("~()?"),cy:s("~(bz)?"),q:s("au"),H:s("~"),O:s("~()"),d5:s("~(e)"),da:s("~(e,aD)"),cA:s("~(p,@)"),bp:s("~(i,i)"),fi:s("~(i,i,i,i,i,i,i,i)"),as:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a4=J.B.prototype
B.a=J.w.prototype
B.u=J.cN.prototype
B.c=J.cO.prototype
B.b=J.cf.prototype
B.p=J.bL.prototype
B.a5=J.az.prototype
B.a6=J.T.prototype
B.k=A.ch.prototype
B.e=A.cU.prototype
B.f=A.cV.prototype
B.af=A.cX.prototype
B.m=A.d0.prototype
B.d=A.bQ.prototype
B.E=J.e5.prototype
B.v=J.cm.prototype
B.o=new A.cI(0,"littleEndian")
B.t=new A.cI(1,"bigEndian")
B.H=new A.f_()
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

B.y=new A.dY()
B.O=new A.e4()
B.l=new A.fv()
B.i=new A.fK()
B.z=new A.eq()
B.P=new A.hA()
B.q=new A.eB()
B.Q=new A.i6()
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
B.a7=new A.f4(null)
B.a8=s(["_initialize","malloc","free","fastlottie_clear_pixels","fastlottie_fill_solid_spans_v2","fastlottie_blend_rect","fastlottie_blend_solid_v2","fastlottie_inner_shadow","fastlottie_gradient_spans_v2","fl_dense_new","fl_dense_free","fl_dense_trim","fl_dense_raster"],t.s)
B.A=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.a9=s([10,7,2,7,0,0,0],t.t)
B.B=s([],t.o)
B.aa=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.j=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.ab=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.ac=s([10,7,7,7,7,7],t.t)
B.C=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.ad=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.r=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.n)
B.ae=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.D=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.aC=new A.dk(4)
B.aD=new A.N(0,-1)
B.aE=new A.N(1,4)
B.aF=new A.N(2,0)
B.aG=new A.N(3,1)
B.aH=new A.N(4,1)
B.aI=new A.N(5,1)
B.aJ=new A.N(null,null)
B.aK=new A.aL(0,0,0)
B.aL=new A.aM([0/0,0/0,0/0,0/0])
B.aM=new A.aC(0,0,0,0)
B.at={ty:0,nm:1,mn:2,ix:3,hd:4,c:5,o:6,r:7,w:8,lc:9,lj:10,ml:11,ml2:12,d:13,bm:14,g:15,s:16,e:17,t:18,h:19,a:20}
B.aN=new A.R(B.at,21,t.M)
B.ah={v:0,i:1,o:2,c:3}
B.aO=new A.R(B.ah,4,t.M)
B.av={ty:0,nm:1,mn:2,c:3,o:4,a:5,s:6,d:7,ch:8,bm:9,no:10}
B.aP=new A.R(B.av,11,t.M)
B.am={ty:0,nm:1,mn:2,ix:3,v:4}
B.F=new A.R(B.am,5,t.M)
B.ay={t:0,s:1,e:2,h:3,i:4,o:5,to:6,ti:7,n:8}
B.aQ=new A.R(B.ay,9,t.M)
B.ap={inv:0,mode:1,pt:2,o:3,x:4,nm:5}
B.aR=new A.R(B.ap,6,t.M)
B.aw={ddd:0,ind:1,ty:2,nm:3,sr:4,st:5,ip:6,op:7,ks:8,shapes:9,parent:10,ao:11,bm:12,tt:13,td:14,tp:15,masksProperties:16,hasMask:17,ef:18,hd:19,cl:20,ln:21,refId:22,w:23,h:24,ct:25,sw:26,sh:27,sc:28,tm:29,sy:30}
B.aS=new A.R(B.aw,31,t.M)
B.as={a:0,k:1,ix:2,x:3,l:4}
B.G=new A.R(B.as,5,t.M)
B.aB={v:0,fr:1,ip:2,op:3,w:4,h:5,nm:6,ddd:7,assets:8,layers:9,markers:10,meta:11,fonts:12,chars:13,slots:14,tgs:15,comps:16,fitz:17,props:18}
B.aT=new A.R(B.aB,19,t.M)
B.az={ty:0,nm:1,mn:2,ix:3,hd:4,it:5,np:6,cix:7,bm:8,cl:9}
B.aU=new A.R(B.az,10,t.M)
B.al={s:0,x:1,y:2,ix:3}
B.aV=new A.R(B.al,4,t.M)
B.aj={ty:0,nm:1,mn:2,ix:3,hd:4,ks:5,ind:6,d:7,bm:8}
B.aW=new A.R(B.aj,9,t.M)
B.an={ty:0,nm:1,mn:2,ix:3,hd:4,mm:5,bm:6,cix:7}
B.aX=new A.R(B.an,8,t.M)
B.au={}
B.aY=new A.R(B.au,0,t.M)
B.ak={a:0,s:1,i:2,f:3,n:4}
B.aZ=new A.R(B.ak,5,t.M)
B.aA={ty:0,nm:1,mn:2,ix:3,hd:4,sy:5,pt:6,p:7,r:8,ir:9,is:10,or:11,os:12,d:13,bm:14}
B.b_=new A.R(B.aA,15,t.M)
B.ag={ty:0,nm:1,np:2,mn:3,ix:4,en:5,ef:6}
B.b0=new A.R(B.ag,7,t.M)
B.ai={ty:0,nm:1,mn:2,ix:3,hd:4,p:5,s:6,r:7,d:8,bm:9}
B.b1=new A.R(B.ai,10,t.M)
B.ar={n:0,nm:1,v:2}
B.b2=new A.R(B.ar,3,t.M)
B.aq={ty:0,nm:1,mn:2,ix:3,hd:4,s:5,e:6,o:7,m:8,bm:9}
B.b3=new A.R(B.aq,10,t.M)
B.ao={ty:0,nm:1,mn:2,ix:3,hd:4,a:5,p:6,s:7,r:8,o:9,sk:10,sa:11,rx:12,ry:13,rz:14,or:15}
B.b4=new A.R(B.ao,16,t.M)
B.ax={p:0,k:1}
B.b5=new A.R(B.ax,2,t.M)
B.b6=A.aX("pu")
B.b7=A.aX("mq")
B.b8=A.aX("br")
B.b9=A.aX("eV")
B.ba=A.aX("mA")
B.bb=A.aX("jg")
B.bc=A.aX("jh")
B.bd=A.aX("e")
B.be=A.aX("nd")
B.bf=A.aX("jB")
B.bg=A.aX("ne")
B.bh=A.aX("bz")
B.h=new A.d(null,null)
B.n=new A.d(B.h,"layers")})();(function staticFields(){$.hI=null
$.aF=A.f([],t.f)
$.kB=null
$.fo=0
$.jt=A.ou()
$.kn=null
$.km=null
$.lF=null
$.lz=null
$.lJ=null
$.iC=null
$.iK=null
$.k1=null
$.hS=A.f([],A.eO("w<v<e>?>"))
$.cA=null
$.dG=null
$.dH=null
$.jP=!1
$.F=B.i
$.lx=null
$.jL=null
$.k=null
$.lj=!1
$.lk=!1
$.a6=0
$.eM=0
$.ff=null
$.cT=0})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"pw","lM",()=>A.iD("_$dart_dartClosure"))
s($,"pv","j3",()=>A.iD("_$dart_dartClosure_dartJSInterop"))
s($,"qf","mb",()=>B.i.bC(B.i,A.eO("ay<~>()").a(new A.iO()),A.eO("ay<~>")))
s($,"qc","ma",()=>A.f([new J.dU()],A.eO("w<d6>")))
s($,"pR","lU",()=>A.bf(A.fG({
toString:function(){return"$receiver$"}})))
s($,"pS","lV",()=>A.bf(A.fG({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"pT","lW",()=>A.bf(A.fG(null)))
s($,"pU","lX",()=>A.bf(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pX","m_",()=>A.bf(A.fG(void 0)))
s($,"pY","m0",()=>A.bf(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pW","lZ",()=>A.bf(A.kO(null)))
s($,"pV","lY",()=>A.bf(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"q_","m2",()=>A.bf(A.kO(void 0)))
s($,"pZ","m1",()=>A.bf(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"q0","kb",()=>A.nf())
s($,"px","k7",()=>$.mb())
s($,"q8","m8",()=>A.kA(4096))
s($,"q6","m6",()=>new A.i4().$0())
s($,"q7","m7",()=>new A.i3().$0())
s($,"qa","eQ",()=>A.iP(B.bd))
s($,"pG","k9",()=>{A.mX()
return $.fo})
s($,"qb","m9",()=>Symbol("jsBoxedDartObjectProperty"))
s($,"pz","lO",()=>A.je(B.ae,!1))
s($,"py","lN",()=>A.je(B.aa,!1))
s($,"pt","j2",()=>A.mk())
s($,"ps","k6",()=>A.mj($.j2()))
s($,"pC","lQ",()=>A.kA(65536))
s($,"pB","lP",()=>{var r=A.mT(16384)
B.f.ai(r,0,16384,-1)
return r})
s($,"qd","ke",()=>A.kz(16384))
s($,"q9","kd",()=>A.e8("content\\('([^']*)'\\)"))
s($,"q3","m5",()=>A.e8("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*transform\\.[xy]Position;\\s*$"))
s($,"q1","m3",()=>A.e8("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*((?:content\\('[^']*'\\)\\.)+)(transform\\.scale|transform\\.rotation|opacity);\\s*$"))
s($,"q2","m4",()=>A.e8('[\\\\"\\x00-\\x1f]'))
s($,"q5","kc",()=>A.e8("^var \\$bm_rt;\\s*\\$bm_rt\\s*=\\s*thisComp\\.layer\\('([^']*)'\\)\\.((?:content\\('[^']*'\\)\\.)+)path;\\s*$"))
s($,"pI","ka",()=>A.kz(16384))
s($,"pA","k8",()=>new A.dv(A.jo(0),A.jo(0)))
s($,"pJ","bp",()=>A.jo(0))
s($,"pP","j6",()=>A.eg(A.e0(A.f([0],t.n))))
s($,"pO","lT",()=>A.eg(A.e0(A.f([1],t.n))))
s($,"pM","j4",()=>A.eg(A.e0(A.f([100],t.n))))
s($,"pQ","j7",()=>A.eg(A.e0(A.f([0,0],t.n))))
s($,"pN","j5",()=>A.eg(A.e0(A.f([100,100],t.n))))
s($,"pL","lS",()=>A.nb())
s($,"pK","lR",()=>A.na())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bv,ArrayBuffer:A.cg,ArrayBufferView:A.d_,DataView:A.e_,Float32Array:A.ch,Float64Array:A.cU,Int16Array:A.e1,Int32Array:A.cV,Int8Array:A.cX,Uint16Array:A.e2,Uint32Array:A.d0,Uint8ClampedArray:A.d1,CanvasPixelArray:A.d1,Uint8Array:A.bQ})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.af.$nativeSuperclassTag="ArrayBufferView"
A.dg.$nativeSuperclassTag="ArrayBufferView"
A.dh.$nativeSuperclassTag="ArrayBufferView"
A.cY.$nativeSuperclassTag="ArrayBufferView"
A.di.$nativeSuperclassTag="ArrayBufferView"
A.dj.$nativeSuperclassTag="ArrayBufferView"
A.cZ.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.pd
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()