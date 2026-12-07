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
if(a[b]!==s){A.u1(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.j(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.lx(b)
return new s(c,this)}:function(){if(s===null)s=A.lx(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.lx(a).prototype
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
lD(a,b,c,d){return{i:a,p:b,e:c,x:d}},
kj(a){var s,r,q,p,o,n=a[v.dispatchPropertyName]
if(n==null)if($.lB==null){A.tG()
n=a[v.dispatchPropertyName]}if(n!=null){s=n.p
if(!1===s)return n.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return n.i
if(n.e===r)throw A.c(A.mD("Return interceptor for "+A.y(s(a,n))))}q=a.constructor
if(q==null)p=null
else{o=$.jt
if(o==null)o=$.jt=v.getIsolateTag("_$dart_js")
p=q[o]}if(p!=null)return p
p=A.tN(a)
if(p!=null)return p
if(typeof a=="function")return B.cA
s=Object.getPrototypeOf(a)
if(s==null)return B.ai
if(s===Object.prototype)return B.ai
if(typeof q=="function"){o=$.jt
if(o==null)o=$.jt=v.getIsolateTag("_$dart_js")
Object.defineProperty(q,o,{value:B.X,enumerable:false,writable:true,configurable:true})
return B.X}return B.X},
hK(a,b){if(a<0||a>4294967295)throw A.c(A.a7(a,0,4294967295,"length",null))
return J.p3(new Array(a),b)},
cA(a,b){if(a<0)throw A.c(A.D("Length must be a non-negative integer: "+a,null))
return A.j(new Array(a),b.h("B<0>"))},
p3(a,b){var s=A.j(a,b.h("B<0>"))
s.$flags=1
return s},
p4(a,b){var s=t.e8
return J.oB(s.a(a),s.a(b))},
cp(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dq.prototype
return J.f1.prototype}if(typeof a=="string")return J.bm.prototype
if(a==null)return J.dr.prototype
if(typeof a=="boolean")return J.f0.prototype
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bn.prototype
if(typeof a=="symbol")return J.cD.prototype
if(typeof a=="bigint")return J.cC.prototype
return a}if(a instanceof A.x)return a
return J.kj(a)},
bD(a){if(typeof a=="string")return J.bm.prototype
if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bn.prototype
if(typeof a=="symbol")return J.cD.prototype
if(typeof a=="bigint")return J.cC.prototype
return a}if(a instanceof A.x)return a
return J.kj(a)},
c_(a){if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bn.prototype
if(typeof a=="symbol")return J.cD.prototype
if(typeof a=="bigint")return J.cC.prototype
return a}if(a instanceof A.x)return a
return J.kj(a)},
tB(a){if(typeof a=="number")return J.cB.prototype
if(typeof a=="string")return J.bm.prototype
if(a==null)return a
if(!(a instanceof A.x))return J.cd.prototype
return a},
tC(a){if(typeof a=="string")return J.bm.prototype
if(a==null)return a
if(!(a instanceof A.x))return J.cd.prototype
return a},
ha(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bn.prototype
if(typeof a=="symbol")return J.cD.prototype
if(typeof a=="bigint")return J.cC.prototype
return a}if(a instanceof A.x)return a
return J.kj(a)},
X(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cp(a).a_(a,b)},
c2(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.tL(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.bD(a).u(a,b)},
hf(a,b,c){return J.c_(a).i(a,b,c)},
oA(a,b){return J.tC(a).eG(a,b)},
es(a){return J.ha(a).eI(a)},
d0(a,b,c){return J.ha(a).bO(a,b,c)},
hg(a){return J.ha(a).eJ(a)},
c3(a,b,c){return J.ha(a).bP(a,b,c)},
oB(a,b){return J.tB(a).J(a,b)},
et(a,b){return J.c_(a).X(a,b)},
oC(a,b,c,d){return J.c_(a).bf(a,b,c,d)},
b6(a){return J.cp(a).gK(a)},
kD(a){return J.bD(a).gS(a)},
m4(a){return J.bD(a).gaG(a)},
bi(a){return J.c_(a).gC(a)},
a4(a){return J.bD(a).gk(a)},
oD(a){return J.ha(a).geZ(a)},
oE(a){return J.cp(a).gY(a)},
oF(a){return J.c_(a).gaT(a)},
oG(a,b,c,d,e){return J.c_(a).E(a,b,c,d,e)},
d1(a,b){return J.c_(a).ah(a,b)},
oH(a,b,c){return J.c_(a).aE(a,b,c)},
oI(a,b){return J.c_(a).dg(a,b)},
bE(a){return J.cp(a).j(a)},
eZ:function eZ(){},
f0:function f0(){},
dr:function dr(){},
dt:function dt(){},
bJ:function bJ(){},
fi:function fi(){},
cd:function cd(){},
bn:function bn(){},
cC:function cC(){},
cD:function cD(){},
B:function B(a){this.$ti=a},
f_:function f_(){},
hL:function hL(a){this.$ti=a},
c4:function c4(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cB:function cB(){},
dq:function dq(){},
f1:function f1(){},
bm:function bm(){}},A={kQ:function kQ(){},
kL(a,b,c){if(t.O.b(a))return new A.dY(a,b.h("@<0>").O(c).h("dY<1,2>"))
return new A.c5(a,b.h("@<0>").O(c).h("c5<1,2>"))},
mm(a){return new A.cE("Field '"+a+"' has been assigned during initialization.")},
hN(a){return new A.cE("Field '"+a+"' has not been initialized.")},
p6(a){return new A.cE("Field '"+a+"' has already been initialized.")},
nL(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
bv(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
i3(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
ep(a,b,c){return a},
lC(a){var s,r
for(s=$.aR.length,r=0;r<s;++r)if(a===$.aR[r])return!0
return!1},
cc(a,b,c,d){A.ak(b,"start")
if(c!=null){A.ak(c,"end")
if(b>c)A.f(A.a7(b,0,c,"start",null))}return new A.bS(a,b,c,d.h("bS<0>"))},
pb(a,b,c,d){if(t.O.b(a))return new A.dh(a,b,c.h("@<0>").O(d).h("dh<1,2>"))
return new A.bq(a,b,c.h("@<0>").O(d).h("bq<1,2>"))},
mA(a,b,c){var s="count"
if(t.O.b(a)){A.d9(b,s,t.S)
A.ak(b,s)
return new A.cy(a,b,c.h("cy<0>"))}A.d9(b,s,t.S)
A.ak(b,s)
return new A.bt(a,b,c.h("bt<0>"))},
p0(a,b,c){return new A.cx(a,b,c.h("cx<0>"))},
cz(){return new A.cb("No element")},
mj(){return new A.cb("Too many elements")},
mi(){return new A.cb("Too few elements")},
cf:function cf(a){this.a=0
this.b=a},
bW:function bW(){},
de:function de(a,b){this.a=a
this.$ti=b},
c5:function c5(a,b){this.a=a
this.$ti=b},
dY:function dY(a,b){this.a=a
this.$ti=b},
dW:function dW(){},
bk:function bk(a,b){this.a=a
this.$ti=b},
cE:function cE(a){this.a=a},
i1:function i1(){},
o:function o(){},
a5:function a5(){},
bS:function bS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
b9:function b9(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bq:function bq(a,b,c){this.a=a
this.b=b
this.$ti=c},
dh:function dh(a,b,c){this.a=a
this.b=b
this.$ti=c},
dy:function dy(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aJ:function aJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
aw:function aw(a,b,c){this.a=a
this.b=b
this.$ti=c},
ce:function ce(a,b,c){this.a=a
this.b=b
this.$ti=c},
dl:function dl(a,b,c){this.a=a
this.b=b
this.$ti=c},
dm:function dm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bt:function bt(a,b,c){this.a=a
this.b=b
this.$ti=c},
cy:function cy(a,b,c){this.a=a
this.b=b
this.$ti=c},
dO:function dO(a,b,c){this.a=a
this.b=b
this.$ti=c},
di:function di(a){this.$ti=a},
dj:function dj(a){this.$ti=a},
c7:function c7(a,b,c){this.a=a
this.b=b
this.$ti=c},
cx:function cx(a,b,c){this.a=a
this.b=b
this.$ti=c},
dn:function dn(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
au:function au(){},
bP:function bP(a,b){this.a=a
this.$ti=b},
eg:function eg(){},
nY(a){var s=v.mangledGlobalNames[a]
if(s!=null)return s
return"minified:"+a},
tL(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
y(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bE(a)
return s},
dH(a){var s,r=$.ms
if(r==null)r=$.ms=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
kY(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.c(A.a7(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
fj(a){var s,r,q,p
if(a instanceof A.x)return A.aQ(A.aS(a),null)
s=J.cp(a)
if(s===B.cz||s===B.cB||t.ak.b(a)){r=B.a0(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aQ(A.aS(a),null)},
mt(a){var s,r,q
if(a==null||typeof a=="number"||A.lq(a))return J.bE(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bH)return a.j(0)
if(a instanceof A.bf)return a.eB(!0)
s=$.ou()
for(r=0;r<1;++r){q=s[r].iZ(a)
if(q!=null)return q}return"Instance of '"+A.fj(a)+"'"},
pg(){return Date.now()},
pi(){var s,r
if($.hZ!==0)return
$.hZ=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.hZ=1e6
$.kZ=new A.hY(r)},
mr(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
pj(a){var s,r,q,p=A.j([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.aT)(a),++r){q=a[r]
if(!A.ej(q))throw A.c(A.bY(q))
if(q<=65535)B.b.n(p,q)
else if(q<=1114111){B.b.n(p,55296+(B.a.l(q-65536,10)&1023))
B.b.n(p,56320+(q&1023))}else throw A.c(A.bY(q))}return A.mr(p)},
mu(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.ej(q))throw A.c(A.bY(q))
if(q<0)throw A.c(A.bY(q))
if(q>65535)return A.pj(a)}return A.mr(a)},
pk(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
R(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.l(s,10)|55296)>>>0,s&1023|56320)}}throw A.c(A.a7(a,0,1114111,null,null))},
ph(a){var s=a.$thrownJsError
if(s==null)return null
return A.cq(s)},
mv(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a3(a,s)
a.$thrownJsError=s
s.stack=b.j(0)}},
cr(a){throw A.c(A.bY(a))},
a(a,b){if(a==null)J.a4(a)
throw A.c(A.kg(a,b))},
kg(a,b){var s,r="index"
if(!A.ej(b))return new A.aU(!0,b,r,null)
s=A.P(J.a4(a))
if(b<0||b>=s)return A.hI(b,s,a,r)
return A.mx(b,r)},
tu(a,b,c){if(a<0||a>c)return A.a7(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a7(b,a,c,"end",null)
return new A.aU(!0,b,"end",null)},
bY(a){return new A.aU(!0,a,null,null)},
c(a){return A.a3(a,new Error())},
a3(a,b){var s
if(a==null)a=new A.bw()
b.dartException=a
s=A.u2
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
u2(){return J.bE(this.dartException)},
f(a,b){throw A.a3(a,b==null?new Error():b)},
b(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.f(A.qL(a,b,c),s)},
qL(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.bd("'"+s+"': Cannot "+o+" "+l+k+n)},
aT(a){throw A.c(A.at(a))},
bx(a){var s,r,q,p,o,n
a=A.nR(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.j([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.i4(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
i5(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
mC(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
kR(a,b){var s=b==null,r=s?null:b.method
return new A.f2(a,r,s?null:b.receiver)},
ao(a){var s
if(a==null)return new A.hU(a)
if(a instanceof A.dk){s=a.a
return A.c1(a,s==null?A.cl(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.c1(a,a.dartException)
return A.t8(a)},
c1(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
t8(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.l(r,16)&8191)===10)switch(q){case 438:return A.c1(a,A.kR(A.y(s)+" (Error "+q+")",null))
case 445:case 5007:A.y(s)
return A.c1(a,new A.dF())}}if(a instanceof TypeError){p=$.o5()
o=$.o6()
n=$.o7()
m=$.o8()
l=$.ob()
k=$.oc()
j=$.oa()
$.o9()
i=$.oe()
h=$.od()
g=p.aD(s)
if(g!=null)return A.c1(a,A.kR(A.z(s),g))
else{g=o.aD(s)
if(g!=null){g.method="call"
return A.c1(a,A.kR(A.z(s),g))}else if(n.aD(s)!=null||m.aD(s)!=null||l.aD(s)!=null||k.aD(s)!=null||j.aD(s)!=null||m.aD(s)!=null||i.aD(s)!=null||h.aD(s)!=null){A.z(s)
return A.c1(a,new A.dF())}}return A.c1(a,new A.fu(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dP()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.c1(a,new A.aU(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dP()
return a},
cq(a){var s
if(a instanceof A.dk)return a.b
if(a==null)return new A.e8(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.e8(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
nO(a){if(a==null)return J.b6(a)
if(typeof a=="object")return A.dH(a)
return J.b6(a)},
ty(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
tz(a,b){var s,r=a.length
for(s=0;s<r;++s)b.n(0,a[s])
return b},
r3(a,b,c,d,e,f){t.Z.a(a)
switch(A.P(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.c(A.kN("Unsupported number of arguments for wrapped closure"))},
cX(a,b){var s=a.$identity
if(!!s)return s
s=A.to(a,b)
a.$identity=s
return s},
to(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.r3)},
oW(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.fq().constructor.prototype):Object.create(new A.cw(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.me(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.oS(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.me(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
oS(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.c("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.oP)}throw A.c("Error in functionType of tearoff")},
oT(a,b,c,d){var s=A.md
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
me(a,b,c,d){if(c)return A.oV(a,b,d)
return A.oT(b.length,d,a,b)},
oU(a,b,c,d){var s=A.md,r=A.oQ
switch(b?-1:a){case 0:throw A.c(new A.fn("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
oV(a,b,c){var s,r
if($.mb==null)$.mb=A.ma("interceptor")
if($.mc==null)$.mc=A.ma("receiver")
s=b.length
r=A.oU(s,c,a,b)
return r},
lx(a){return A.oW(a)},
oP(a,b){return A.ee(v.typeUniverse,A.aS(a.a),b)},
md(a){return a.a},
oQ(a){return a.b},
ma(a){var s,r,q,p=new A.cw("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.c(A.D("Field name "+a+" not found.",null))},
nI(a){return v.getIsolateTag(a)},
v0(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
tN(a){var s,r,q,p,o,n=A.z($.nJ.$1(a)),m=$.kh[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.kp[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.h3($.nD.$2(a,n))
if(q!=null){m=$.kh[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.kp[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.kr(s)
$.kh[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.kp[n]=s
return s}if(p==="-"){o=A.kr(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.nP(a,s)
if(p==="*")throw A.c(A.mD(n))
if(v.leafTags[n]===true){o=A.kr(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.nP(a,s)},
nP(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.lD(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
kr(a){return J.lD(a,!1,null,!!a.$iaH)},
tP(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.kr(s)
else return J.lD(s,c,null,null)},
tG(){if(!0===$.lB)return
$.lB=!0
A.tH()},
tH(){var s,r,q,p,o,n,m,l
$.kh=Object.create(null)
$.kp=Object.create(null)
A.tF()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.nQ.$1(o)
if(n!=null){m=A.tP(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
tF(){var s,r,q,p,o,n,m=B.aw()
m=A.cV(B.ax,A.cV(B.ay,A.cV(B.a1,A.cV(B.a1,A.cV(B.az,A.cV(B.aA,A.cV(B.aB(B.a0),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.nJ=new A.kk(p)
$.nD=new A.kl(o)
$.nQ=new A.km(n)},
cV(a,b){return a(b)||b},
qb(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.X(r,b[s]))return!1}return!0},
tr(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
mk(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.c(A.t("Illegal RegExp pattern ("+String(o)+")",a,null))},
tX(a,b,c){var s=a.indexOf(b,c)
return s>=0},
ly(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
u_(a,b,c,d){var s=b.e4(a,d)
if(s==null)return a
return A.nV(a,s.b.index,s.gbT(),c)},
nR(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
eq(a,b,c){var s
if(typeof b=="string")return A.tZ(a,b,c)
if(b instanceof A.ds){s=b.geg()
s.lastIndex=0
return a.replace(s,A.ly(c))}return A.tY(a,b,c)},
tY(a,b,c){var s,r,q,p
for(s=J.oA(b,a),s=s.gC(s),r=0,q="";s.q();){p=s.gB()
q=q+a.substring(r,p.gdu())+c
r=p.gbT()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
tZ(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.nR(b),"g"),A.ly(c))},
u0(a,b,c,d){return d===0?a.replace(b.b,A.ly(c)):A.u_(a,b,c,d)},
nV(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
a0:function a0(a,b){this.a=a
this.b=b},
bA:function bA(a,b){this.a=a
this.b=b},
e6:function e6(a){this.a=a},
dZ:function dZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
df:function df(){},
dg:function dg(a,b,c){this.a=a
this.b=b
this.$ti=c},
hY:function hY(a){this.a=a},
dM:function dM(){},
i4:function i4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dF:function dF(){},
f2:function f2(a,b,c){this.a=a
this.b=b
this.c=c},
fu:function fu(a){this.a=a},
hU:function hU(a){this.a=a},
dk:function dk(a,b){this.a=a
this.b=b},
e8:function e8(a){this.a=a
this.b=null},
bH:function bH(){},
eK:function eK(){},
eL:function eL(){},
fs:function fs(){},
fq:function fq(){},
cw:function cw(a,b){this.a=a
this.b=b},
fn:function fn(a){this.a=a},
bo:function bo(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hM:function hM(a){this.a=a},
hO:function hO(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
aI:function aI(a,b){this.a=a
this.$ti=b},
bp:function bp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dx:function dx(a,b){this.a=a
this.$ti=b},
c9:function c9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ap:function ap(a,b){this.a=a
this.$ti=b},
dw:function dw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
kk:function kk(a){this.a=a},
kl:function kl(a){this.a=a},
km:function km(a){this.a=a},
bf:function bf(){},
ck:function ck(){},
cS:function cS(){},
ds:function ds(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
e0:function e0(a){this.b=a},
fA:function fA(a,b,c){this.a=a
this.b=b
this.c=c},
fB:function fB(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fr:function fr(a,b){this.a=a
this.c=b},
fY:function fY(a,b,c){this.a=a
this.b=b
this.c=c},
fZ:function fZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
u1(a){throw A.a3(A.mm(a),new Error())},
d(){throw A.a3(A.hN(""),new Error())},
nX(){throw A.a3(A.p6(""),new Error())},
nW(){throw A.a3(A.mm(""),new Error())},
q_(){var s=new A.fF("")
return s.b=s},
j5(a){var s=new A.fF(a)
return s.b=s},
fF:function fF(a){this.a=a
this.b=null},
jS(a,b,c){},
S(a){var s,r,q
if(t.aP.b(a))return a
s=J.bD(a)
r=A.cG(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.b.i(r,q,s.u(a,q))
return r},
pc(a){return new DataView(new ArrayBuffer(a))},
pd(a,b,c){A.jS(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
kU(a){return new Int16Array(A.S(a))},
pe(a){return new Int8Array(a)},
pf(a){return new Uint16Array(a)},
dC(a){return new Uint16Array(A.S(a))},
hR(a){return new Uint32Array(A.S(a))},
hS(a){return new Uint8Array(a)},
ba(a){return new Uint8Array(A.S(a))},
kV(a,b,c){A.jS(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bC(a,b,c){if(a>>>0!==a||a>=c)throw A.c(A.kg(b,a))},
ln(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.c(A.tu(a,b,c))
if(b==null)return c
return b},
bL:function bL(){},
cI:function cI(){},
dA:function dA(){},
jH:function jH(a){this.a=a},
dz:function dz(){},
af:function af(){},
bM:function bM(){},
aK:function aK(){},
fb:function fb(){},
fc:function fc(){},
fd:function fd(){},
fe:function fe(){},
ff:function ff(){},
dB:function dB(){},
dD:function dD(){},
dE:function dE(){},
aL:function aL(){},
e1:function e1(){},
e2:function e2(){},
e3:function e3(){},
e4:function e4(){},
l_(a,b){var s=b.c
return s==null?b.c=A.ec(a,"az",[b.x]):s},
mz(a){var s=a.w
if(s===6||s===7)return A.mz(a.x)
return s===11||s===12},
po(a){return a.as},
tQ(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
bZ(a){return A.jG(v.typeUniverse,a,!1)},
cn(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cn(a1,s,a3,a4)
if(r===s)return a2
return A.n5(a1,r,!0)
case 7:s=a2.x
r=A.cn(a1,s,a3,a4)
if(r===s)return a2
return A.n4(a1,r,!0)
case 8:q=a2.y
p=A.cU(a1,q,a3,a4)
if(p===q)return a2
return A.ec(a1,a2.x,p)
case 9:o=a2.x
n=A.cn(a1,o,a3,a4)
m=a2.y
l=A.cU(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.li(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cU(a1,j,a3,a4)
if(i===j)return a2
return A.n6(a1,k,i)
case 11:h=a2.x
g=A.cn(a1,h,a3,a4)
f=a2.y
e=A.t_(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.n3(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cU(a1,d,a3,a4)
o=a2.x
n=A.cn(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.lj(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.c(A.eC("Attempted to substitute unexpected RTI kind "+a0))}},
cU(a,b,c,d){var s,r,q,p,o=b.length,n=A.jL(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cn(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
t0(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.jL(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cn(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
t_(a,b,c,d){var s,r=b.a,q=A.cU(a,r,c,d),p=b.b,o=A.cU(a,p,c,d),n=b.c,m=A.t0(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fJ()
s.a=q
s.b=o
s.c=m
return s},
j(a,b){a[v.arrayRti]=b
return a},
nF(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.tE(s)
return a.$S()}return null},
tJ(a,b){var s
if(A.mz(b))if(a instanceof A.bH){s=A.nF(a)
if(s!=null)return s}return A.aS(a)},
aS(a){if(a instanceof A.x)return A.p(a)
if(Array.isArray(a))return A.V(a)
return A.lp(J.cp(a))},
V(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
p(a){var s=a.$ti
return s!=null?s:A.lp(a)},
lp(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.r_(a,s)},
r_(a,b){var s=a instanceof A.bH?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.ql(v.typeUniverse,s.name)
b.$ccache=r
return r},
tE(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.jG(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
tD(a){return A.co(A.p(a))},
lw(a){var s
if(a instanceof A.bf)return A.tx(a.$r,a.cv())
s=a instanceof A.bH?A.nF(a):null
if(s!=null)return s
if(t.dm.b(a))return J.oE(a).a
if(Array.isArray(a))return A.V(a)
return A.aS(a)},
co(a){var s=a.r
return s==null?a.r=new A.jF(a):s},
tx(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.ee(v.typeUniverse,A.lw(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.n7(v.typeUniverse,s,A.lw(q[r]))}return A.ee(v.typeUniverse,s,a)},
b5(a){return A.co(A.jG(v.typeUniverse,a,!1))},
qZ(a){var s=this
s.b=A.rU(s)
return s.b(a)},
rU(a){var s,r,q,p,o
if(a===t.K)return A.r9
if(A.cs(a))return A.rd
s=a.w
if(s===6)return A.qV
if(s===1)return A.np
if(s===7)return A.r4
r=A.rT(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cs)){a.f="$i"+q
if(q==="n")return A.r7
if(a===t.m)return A.r6
return A.rc}}else if(s===10){p=A.tr(a.x,a.y)
o=p==null?A.np:p
return o==null?A.cl(o):o}return A.qT},
rT(a){if(a.w===8){if(a===t.S)return A.ej
if(a===t.i||a===t.o)return A.r8
if(a===t.N)return A.rb
if(a===t.y)return A.lq}return null},
qY(a){var s=this,r=A.qS
if(A.cs(s))r=A.qu
else if(s===t.K)r=A.cl
else if(A.cY(s)){r=A.qU
if(s===t.h6)r=A.eh
else if(s===t.dk)r=A.h3
else if(s===t.fQ)r=A.qs
else if(s===t.cg)r=A.nf
else if(s===t.cD)r=A.qt
else if(s===t.an)r=A.ll}else if(s===t.S)r=A.P
else if(s===t.N)r=A.z
else if(s===t.y)r=A.nc
else if(s===t.o)r=A.ne
else if(s===t.i)r=A.nd
else if(s===t.m)r=A.q
s.a=r
return s.a(a)},
qT(a){var s=this
if(a==null)return A.cY(s)
return A.tM(v.typeUniverse,A.tJ(a,s),s)},
qV(a){if(a==null)return!0
return this.x.b(a)},
rc(a){var s,r=this
if(a==null)return A.cY(r)
s=r.f
if(a instanceof A.x)return!!a[s]
return!!J.cp(a)[s]},
r7(a){var s,r=this
if(a==null)return A.cY(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.x)return!!a[s]
return!!J.cp(a)[s]},
r6(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.x)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
no(a){if(typeof a=="object"){if(a instanceof A.x)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
qS(a){var s=this
if(a==null){if(A.cY(s))return a}else if(s.b(a))return a
throw A.a3(A.nj(a,s),new Error())},
qU(a){var s=this
if(a==null||s.b(a))return a
throw A.a3(A.nj(a,s),new Error())},
nj(a,b){return new A.ea("TypeError: "+A.mX(a,A.aQ(b,null)))},
mX(a,b){return A.eP(a)+": type '"+A.aQ(A.lw(a),null)+"' is not a subtype of type '"+b+"'"},
aY(a,b){return new A.ea("TypeError: "+A.mX(a,b))},
r4(a){var s=this
return s.x.b(a)||A.l_(v.typeUniverse,s).b(a)},
r9(a){return a!=null},
cl(a){if(a!=null)return a
throw A.a3(A.aY(a,"Object"),new Error())},
rd(a){return!0},
qu(a){return a},
np(a){return!1},
lq(a){return!0===a||!1===a},
nc(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a3(A.aY(a,"bool"),new Error())},
qs(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a3(A.aY(a,"bool?"),new Error())},
nd(a){if(typeof a=="number")return a
throw A.a3(A.aY(a,"double"),new Error())},
qt(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a3(A.aY(a,"double?"),new Error())},
ej(a){return typeof a=="number"&&Math.floor(a)===a},
P(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a3(A.aY(a,"int"),new Error())},
eh(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a3(A.aY(a,"int?"),new Error())},
r8(a){return typeof a=="number"},
ne(a){if(typeof a=="number")return a
throw A.a3(A.aY(a,"num"),new Error())},
nf(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a3(A.aY(a,"num?"),new Error())},
rb(a){return typeof a=="string"},
z(a){if(typeof a=="string")return a
throw A.a3(A.aY(a,"String"),new Error())},
h3(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a3(A.aY(a,"String?"),new Error())},
q(a){if(A.no(a))return a
throw A.a3(A.aY(a,"JSObject"),new Error())},
ll(a){if(a==null)return a
if(A.no(a))return a
throw A.a3(A.aY(a,"JSObject?"),new Error())},
nw(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aQ(a[q],b)
return s},
rA(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.nw(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aQ(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
nk(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.j([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.n(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aQ(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aQ(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aQ(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aQ(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aQ(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aQ(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aQ(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aQ(a.x,b)+">"
if(l===8){p=A.t7(a.x)
o=a.y
return o.length>0?p+("<"+A.nw(o,b)+">"):p}if(l===10)return A.rA(a,b)
if(l===11)return A.nk(a,b,null)
if(l===12)return A.nk(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
t7(a){var s=v.mangledGlobalNames[a]
if(s!=null)return s
return"minified:"+a},
qm(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
ql(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.jG(a,b,!1)
else if(typeof m=="number"){s=m
r=A.ed(a,5,"#")
q=A.jL(s)
for(p=0;p<s;++p)q[p]=r
o=A.ec(a,b,q)
n[b]=o
return o}else return m},
qk(a,b){return A.n9(a.tR,b)},
qj(a,b){return A.n9(a.eT,b)},
jG(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.n1(A.n_(a,null,b,!1))
r.set(b,s)
return s},
ee(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.n1(A.n_(a,b,c,!0))
q.set(c,r)
return r},
n7(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.li(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
bX(a,b){b.a=A.qY
b.b=A.qZ
return b},
ed(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b2(null,null)
s.w=b
s.as=c
r=A.bX(a,s)
a.eC.set(c,r)
return r},
n5(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.qh(a,b,r,c)
a.eC.set(r,s)
return s},
qh(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cs(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.cY(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.b2(null,null)
q.w=6
q.x=b
q.as=c
return A.bX(a,q)},
n4(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.qf(a,b,r,c)
a.eC.set(r,s)
return s},
qf(a,b,c,d){var s,r
if(d){s=b.w
if(A.cs(b)||b===t.K)return b
else if(s===1)return A.ec(a,"az",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.b2(null,null)
r.w=7
r.x=b
r.as=c
return A.bX(a,r)},
qi(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b2(null,null)
s.w=13
s.x=b
s.as=q
r=A.bX(a,s)
a.eC.set(q,r)
return r},
eb(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
qe(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ec(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.eb(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b2(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bX(a,r)
a.eC.set(p,q)
return q},
li(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.eb(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b2(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bX(a,o)
a.eC.set(q,n)
return n},
n6(a,b,c){var s,r,q="+"+(b+"("+A.eb(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b2(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bX(a,s)
a.eC.set(q,r)
return r},
n3(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.eb(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.eb(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.qe(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b2(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bX(a,p)
a.eC.set(r,o)
return o},
lj(a,b,c,d){var s,r=b.as+("<"+A.eb(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.qg(a,b,c,r,d)
a.eC.set(r,s)
return s},
qg(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.jL(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cn(a,b,r,0)
m=A.cU(a,c,r,0)
return A.lj(a,n,m,c!==m)}}l=new A.b2(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bX(a,l)},
n_(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
n1(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.q6(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.n0(a,r,l,k,!1)
else if(q===46)r=A.n0(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.ci(a.u,a.e,k.pop()))
break
case 94:k.push(A.qi(a.u,k.pop()))
break
case 35:k.push(A.ed(a.u,5,"#"))
break
case 64:k.push(A.ed(a.u,2,"@"))
break
case 126:k.push(A.ed(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.q8(a,k)
break
case 38:A.q7(a,k)
break
case 63:p=a.u
k.push(A.n5(p,A.ci(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.n4(p,A.ci(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.q5(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.n2(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.qa(a.u,a.e,o)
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
return A.ci(a.u,a.e,m)},
q6(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
n0(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.qm(s,o.x)[p]
if(n==null)A.f('No "'+p+'" in "'+A.po(o)+'"')
d.push(A.ee(s,o,n))}else d.push(p)
return m},
q8(a,b){var s,r=a.u,q=A.mZ(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ec(r,p,q))
else{s=A.ci(r,a.e,p)
switch(s.w){case 11:b.push(A.lj(r,s,q,a.n))
break
default:b.push(A.li(r,s,q))
break}}},
q5(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.mZ(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.ci(p,a.e,o)
q=new A.fJ()
q.a=s
q.b=n
q.c=m
b.push(A.n3(p,r,q))
return
case-4:b.push(A.n6(p,b.pop(),s))
return
default:throw A.c(A.eC("Unexpected state under `()`: "+A.y(o)))}},
q7(a,b){var s=b.pop()
if(0===s){b.push(A.ed(a.u,1,"0&"))
return}if(1===s){b.push(A.ed(a.u,4,"1&"))
return}throw A.c(A.eC("Unexpected extended operation "+A.y(s)))},
mZ(a,b){var s=b.splice(a.p)
A.n2(a.u,a.e,s)
a.p=b.pop()
return s},
ci(a,b,c){if(typeof c=="string")return A.ec(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.q9(a,b,c)}else return c},
n2(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.ci(a,b,c[s])},
qa(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.ci(a,b,c[s])},
q9(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.c(A.eC("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.c(A.eC("Bad index "+c+" for "+b.j(0)))},
tM(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ab(a,b,null,c,null)
r.set(c,s)}return s},
ab(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cs(d))return!0
s=b.w
if(s===4)return!0
if(A.cs(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ab(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.ab(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ab(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ab(a,b.x,c,d,e))return!1
return A.ab(a,A.l_(a,b),c,d,e)}if(s===6)return A.ab(a,p,c,d,e)&&A.ab(a,b.x,c,d,e)
if(q===7){if(A.ab(a,b,c,d.x,e))return!0
return A.ab(a,b,c,A.l_(a,d),e)}if(q===6)return A.ab(a,b,c,p,e)||A.ab(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.U)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.ab(a,j,c,i,e)||!A.ab(a,i,e,j,c))return!1}return A.nn(a,b.x,c,d.x,e)}if(q===11){if(b===t.U)return!0
if(p)return!1
return A.nn(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.r5(a,b,c,d,e)}if(o&&q===10)return A.ra(a,b,c,d,e)
return!1},
nn(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ab(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ab(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ab(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ab(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ab(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
r5(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ee(a,b,r[o])
return A.nb(a,p,null,c,d.y,e)}return A.nb(a,b.y,null,c,d.y,e)},
nb(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ab(a,b[s],d,e[s],f))return!1
return!0},
ra(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ab(a,r[s],c,q[s],e))return!1
return!0},
cY(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.cs(a))if(s!==6)r=s===7&&A.cY(a.x)
return r},
cs(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
n9(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
jL(a){return a>0?new Array(a):v.typeUniverse.sEA},
b2:function b2(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fJ:function fJ(){this.c=this.b=this.a=null},
jF:function jF(a){this.a=a},
fI:function fI(){},
ea:function ea(a){this.a=a},
pL(){var s,r,q
if(self.scheduleImmediate!=null)return A.tj()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.cX(new A.iU(s),1)).observe(r,{childList:true})
return new A.iT(s,r,q)}else if(self.setImmediate!=null)return A.tk()
return A.tl()},
pM(a){self.scheduleImmediate(A.cX(new A.iV(t.M.a(a)),0))},
pN(a){self.setImmediate(A.cX(new A.iW(t.M.a(a)),0))},
pO(a){A.l0(B.aH,t.M.a(a))},
l0(a,b){var s=B.a.p(a.a,1000)
return A.qc(s,b)},
qc(a,b){var s=new A.jD()
s.fD(a,b)
return s},
K(a){return new A.fC(new A.Z($.U,a.h("Z<0>")),a.h("fC<0>"))},
J(a,b){a.$2(0,null)
b.b=!0
return b.a},
l(a,b){A.qv(a,b)},
I(a,b){b.cR(a)},
H(a,b){b.cS(A.ao(a),A.cq(a))},
qv(a,b){var s,r,q=new A.jP(b),p=new A.jQ(b)
if(a instanceof A.Z)a.eA(q,p,t.z)
else{s=t.z
if(a instanceof A.Z)a.f9(q,p,s)
else{r=new A.Z($.U,t._)
r.a=8
r.c=a
r.eA(q,p,s)}}},
L(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(r){e=r
d=c}}}}(a,1)
return $.U.f5(new A.kb(s),t.H,t.S,t.z)},
kJ(a){var s
if(t.C.b(a)){s=a.gb1()
if(s!=null)return s}return B.H},
mh(a,b){var s
if(!b.b(null))throw A.c(A.b_(null,"computation","The type parameter is not nullable"))
s=new A.Z($.U,b.h("Z<0>"))
A.ps(a,new A.hG(null,s,b))
return s},
r0(a,b){if($.U===B.n)return null
return null},
r1(a,b){if($.U!==B.n)A.r0(a,b)
if(b==null)if(t.C.b(a)){b=a.gb1()
if(b==null){A.mv(a,B.H)
b=B.H}}else b=B.H
else if(t.C.b(a))A.mv(a,b)
return new A.aV(a,b)},
jj(a,b,c){var s,r,q,p,o={},n=o.a=a
for(s=t._;r=n.a,(r&4)!==0;n=a){a=s.a(n.c)
o.a=a}if(n===b){s=A.pp()
b.cc(new A.aV(new A.aU(!0,n,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=n.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=n
n.ek(p)
return}if(!c)if(b.c==null)n=(s&16)===0||q!==0
else n=!1
else n=!0
if(n){p=b.bl()
b.bE(o.a)
A.ch(b,p)
return}b.a^=2
A.h7(null,null,b.b,t.M.a(new A.jk(o,b)))},
ch(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=d.a=a
for(s=t.n,r=t.F;;){q={}
p=c.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(c.c)
A.lv(m.a,m.b)}return}q.a=b
l=b.a
for(c=b;l!=null;c=l,l=k){c.a=null
A.ch(d.a,c)
q.a=l
k=l.a}p=d.a
j=p.c
q.b=n
q.c=j
if(o){i=c.c
i=(i&1)!==0||(i&15)===8}else i=!0
if(i){h=c.b.b
if(n){p=p.b===h
p=!(p||p)}else p=!1
if(p){s.a(j)
A.lv(j.a,j.b)
return}g=$.U
if(g!==h)$.U=h
else g=null
c=c.c
if((c&15)===8)new A.jo(q,d,n).$0()
else if(o){if((c&1)!==0)new A.jn(q,j).$0()}else if((c&2)!==0)new A.jm(d,q).$0()
if(g!=null)$.U=g
c=q.c
if(c instanceof A.Z){p=q.a.$ti
p=p.h("az<2>").b(c)||!p.y[1].b(c)}else p=!1
if(p){f=q.a.b
if((c.a&24)!==0){e=r.a(f.c)
f.c=null
b=f.bJ(e)
f.a=c.a&30|f.a&1
f.c=c.c
d.a=c
continue}else A.jj(c,f,!0)
return}}f=q.a.b
e=r.a(f.c)
f.c=null
b=f.bJ(e)
c=q.b
p=q.c
if(!c){f.$ti.c.a(p)
f.a=8
f.c=p}else{s.a(p)
f.a=f.a&1|16
f.c=p}d.a=f
c=f}},
rB(a,b){var s
if(t.Q.b(a))return b.f5(a,t.z,t.K,t.l)
s=t.w
if(s.b(a))return s.a(a)
throw A.c(A.b_(a,"onError",u.c))},
rn(){var s,r
for(s=$.cT;s!=null;s=$.cT){$.el=null
r=s.b
$.cT=r
if(r==null)$.ek=null
s.a.$0()}},
rW(){$.lr=!0
try{A.rn()}finally{$.el=null
$.lr=!1
if($.cT!=null)$.lO().$1(A.nE())}},
nx(a){var s=new A.fD(a),r=$.ek
if(r==null){$.cT=$.ek=s
if(!$.lr)$.lO().$1(A.nE())}else $.ek=r.b=s},
rQ(a){var s,r,q,p=$.cT
if(p==null){A.nx(a)
$.el=$.ek
return}s=new A.fD(a)
r=$.el
if(r==null){s.b=p
$.cT=$.el=s}else{q=r.b
s.b=q
$.el=r.b=s
if(q==null)$.ek=s}},
uj(a,b){A.ep(a,"stream",t.K)
return new A.fX(b.h("fX<0>"))},
ps(a,b){var s=$.U
if(s===B.n)return A.l0(a,t.M.a(b))
return A.l0(a,t.M.a(s.eL(b)))},
lv(a,b){A.rQ(new A.k6(a,b))},
nu(a,b,c,d,e){var s,r=$.U
if(r===c)return d.$0()
$.U=c
s=r
try{r=d.$0()
return r}finally{$.U=s}},
rM(a,b,c,d,e,f,g){var s,r=$.U
if(r===c)return d.$1(e)
$.U=c
s=r
try{r=d.$1(e)
return r}finally{$.U=s}},
rL(a,b,c,d,e,f,g,h,i){var s,r=$.U
if(r===c)return d.$2(e,f)
$.U=c
s=r
try{r=d.$2(e,f)
return r}finally{$.U=s}},
h7(a,b,c,d){t.M.a(d)
if(B.n!==c){d=c.eL(d)
d=d}A.nx(d)},
iU:function iU(a){this.a=a},
iT:function iT(a,b,c){this.a=a
this.b=b
this.c=c},
iV:function iV(a){this.a=a},
iW:function iW(a){this.a=a},
jD:function jD(){},
jE:function jE(a,b){this.a=a
this.b=b},
fC:function fC(a,b){this.a=a
this.b=!1
this.$ti=b},
jP:function jP(a){this.a=a},
jQ:function jQ(a){this.a=a},
kb:function kb(a){this.a=a},
aV:function aV(a,b){this.a=a
this.b=b},
hG:function hG(a,b,c){this.a=a
this.b=b
this.c=c},
fG:function fG(){},
dU:function dU(a,b){this.a=a
this.$ti=b},
cg:function cg(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
Z:function Z(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
jg:function jg(a,b){this.a=a
this.b=b},
jl:function jl(a,b){this.a=a
this.b=b},
jk:function jk(a,b){this.a=a
this.b=b},
ji:function ji(a,b){this.a=a
this.b=b},
jh:function jh(a,b){this.a=a
this.b=b},
jo:function jo(a,b,c){this.a=a
this.b=b
this.c=c},
jp:function jp(a,b){this.a=a
this.b=b},
jq:function jq(a){this.a=a},
jn:function jn(a,b){this.a=a
this.b=b},
jm:function jm(a,b){this.a=a
this.b=b},
fD:function fD(a){this.a=a
this.b=null},
fX:function fX(a){this.$ti=a},
ef:function ef(){},
fR:function fR(){},
jB:function jB(a,b){this.a=a
this.b=b},
k6:function k6(a,b){this.a=a
this.b=b},
p7(a,b){return new A.bo(a.h("@<0>").O(b).h("bo<1,2>"))},
f9(a,b,c){return b.h("@<0>").O(c).h("mn<1,2>").a(A.ty(a,new A.bo(b.h("@<0>").O(c).h("bo<1,2>"))))},
aA(a,b){return new A.bo(a.h("@<0>").O(b).h("bo<1,2>"))},
p8(a){return new A.bz(a.h("bz<0>"))},
cF(a){return new A.bz(a.h("bz<0>"))},
p9(a,b){return b.h("mo<0>").a(A.tz(a,new A.bz(b.h("bz<0>"))))},
lg(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
mp(a){var s,r
if(A.lC(a))return"{...}"
s=new A.bc("")
try{r={}
B.b.n($.aR,a)
s.a+="{"
r.a=!0
a.bg(0,new A.hQ(r,s))
s.a+="}"}finally{if(0>=$.aR.length)return A.a($.aR,-1)
$.aR.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bz:function bz(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fN:function fN(a){this.a=a
this.b=null},
e_:function e_(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
w:function w(){},
T:function T(){},
hP:function hP(a){this.a=a},
hQ:function hQ(a,b){this.a=a
this.b=b},
bQ:function bQ(){},
e7:function e7(){},
rr(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.ao(r)
q=A.t(String(s),null,null)
throw A.c(q)}q=A.jT(p)
return q},
jT(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.fL(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.jT(a[s])
return a},
qo(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.or()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
qn(a,b,c,d){var s=a?$.oq():$.op()
if(s==null)return null
if(0===c&&d===b.length)return A.n8(s,b)
return A.n8(s,b.subarray(c,d))},
n8(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
m8(a,b,c,d,e,f){if(B.a.v(f,4)!==0)throw A.c(A.t("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.c(A.t("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.c(A.t("Invalid base64 padding, more than two '=' characters",a,b))},
pS(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m,l,k,j,i=a0>>>2,h=3-(a0&3)
for(s=b.length,r=a.length,q=f.$flags|0,p=c,o=0;p<d;++p){if(!(p<s))return A.a(b,p)
n=b[p]
o|=n
i=(i<<8|n)&16777215;--h
if(h===0){m=g+1
l=i>>>18&63
if(!(l<r))return A.a(a,l)
q&2&&A.b(f)
k=f.length
if(!(g<k))return A.a(f,g)
f[g]=a.charCodeAt(l)
g=m+1
l=i>>>12&63
if(!(l<r))return A.a(a,l)
if(!(m<k))return A.a(f,m)
f[m]=a.charCodeAt(l)
m=g+1
l=i>>>6&63
if(!(l<r))return A.a(a,l)
if(!(g<k))return A.a(f,g)
f[g]=a.charCodeAt(l)
g=m+1
l=i&63
if(!(l<r))return A.a(a,l)
if(!(m<k))return A.a(f,m)
f[m]=a.charCodeAt(l)
i=0
h=3}}if(o>=0&&o<=255){if(h<3){m=g+1
j=m+1
if(3-h===1){s=i>>>2&63
if(!(s<r))return A.a(a,s)
q&2&&A.b(f)
q=f.length
if(!(g<q))return A.a(f,g)
f[g]=a.charCodeAt(s)
s=i<<4&63
if(!(s<r))return A.a(a,s)
if(!(m<q))return A.a(f,m)
f[m]=a.charCodeAt(s)
g=j+1
if(!(j<q))return A.a(f,j)
f[j]=61
if(!(g<q))return A.a(f,g)
f[g]=61}else{s=i>>>10&63
if(!(s<r))return A.a(a,s)
q&2&&A.b(f)
q=f.length
if(!(g<q))return A.a(f,g)
f[g]=a.charCodeAt(s)
s=i>>>4&63
if(!(s<r))return A.a(a,s)
if(!(m<q))return A.a(f,m)
f[m]=a.charCodeAt(s)
g=j+1
s=i<<2&63
if(!(s<r))return A.a(a,s)
if(!(j<q))return A.a(f,j)
f[j]=a.charCodeAt(s)
if(!(g<q))return A.a(f,g)
f[g]=61}return 0}return(i<<2|3-h)>>>0}for(p=c;p<d;){if(!(p<s))return A.a(b,p)
n=b[p]
if(n>255)break;++p}if(!(p<s))return A.a(b,p)
throw A.c(A.b_(b,"Not a byte value at index "+p+": 0x"+B.a.ad(b[p],16),null))},
pR(a,b,c,d,a0,a1){var s,r,q,p,o,n,m,l,k,j,i="Invalid encoding before padding",h="Invalid character",g=B.a.l(a1,2),f=a1&3,e=$.lP()
for(s=a.length,r=e.length,q=d.$flags|0,p=b,o=0;p<c;++p){if(!(p<s))return A.a(a,p)
n=a.charCodeAt(p)
o|=n
m=n&127
if(!(m<r))return A.a(e,m)
l=e[m]
if(l>=0){g=(g<<6|l)&16777215
f=f+1&3
if(f===0){k=a0+1
q&2&&A.b(d)
m=d.length
if(!(a0<m))return A.a(d,a0)
d[a0]=g>>>16&255
a0=k+1
if(!(k<m))return A.a(d,k)
d[k]=g>>>8&255
k=a0+1
if(!(a0<m))return A.a(d,a0)
d[a0]=g&255
a0=k
g=0}continue}else if(l===-1&&f>1){if(o>127)break
if(f===3){if((g&3)!==0)throw A.c(A.t(i,a,p))
k=a0+1
q&2&&A.b(d)
s=d.length
if(!(a0<s))return A.a(d,a0)
d[a0]=g>>>10
if(!(k<s))return A.a(d,k)
d[k]=g>>>2}else{if((g&15)!==0)throw A.c(A.t(i,a,p))
q&2&&A.b(d)
if(!(a0<d.length))return A.a(d,a0)
d[a0]=g>>>4}j=(3-f)*3
if(n===37)j+=2
return A.mO(a,p+1,c,-j-1)}throw A.c(A.t(h,a,p))}if(o>=0&&o<=127)return(g<<2|f)>>>0
for(p=b;p<c;++p){if(!(p<s))return A.a(a,p)
if(a.charCodeAt(p)>127)break}throw A.c(A.t(h,a,p))},
pP(a,b,c,d){var s=A.pQ(a,b,c),r=(d&3)+(s-b),q=B.a.l(r,2)*3,p=r&3
if(p!==0&&s<c)q+=p-1
if(q>0)return new Uint8Array(q)
return $.of()},
pQ(a,b,c){var s,r=a.length,q=c,p=q,o=0
for(;;){if(!(p>b&&o<2))break
A:{--p
if(!(p>=0&&p<r))return A.a(a,p)
s=a.charCodeAt(p)
if(s===61){++o
q=p
break A}if((s|32)===100){if(p===b)break;--p
if(!(p>=0&&p<r))return A.a(a,p)
s=a.charCodeAt(p)}if(s===51){if(p===b)break;--p
if(!(p>=0&&p<r))return A.a(a,p)
s=a.charCodeAt(p)}if(s===37){++o
q=p
break A}break}}return q},
mO(a,b,c,d){var s,r,q
if(b===c)return d
s=-d-1
for(r=a.length;s>0;){if(!(b<r))return A.a(a,b)
q=a.charCodeAt(b)
if(s===3){if(q===61){s-=3;++b
break}if(q===37){--s;++b
if(b===c)break
if(!(b<r))return A.a(a,b)
q=a.charCodeAt(b)}else break}if((s>3?s-3:s)===2){if(q!==51)break;++b;--s
if(b===c)break
if(!(b<r))return A.a(a,b)
q=a.charCodeAt(b)}if((q|32)!==100)break;++b;--s
if(b===c)break}if(b!==c)throw A.c(A.t("Invalid padding character",a,b))
return-s-1},
ml(a,b,c){return new A.du(a,b)},
qJ(a){return a.bh()},
q3(a,b){return new A.jw(a,[],A.tp())},
q4(a,b,c){var s,r=new A.bc(""),q=A.q3(r,b)
q.c5(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
qp(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
fL:function fL(a,b){this.a=a
this.b=b
this.c=null},
fM:function fM(a){this.a=a},
jJ:function jJ(){},
jI:function jI(){},
ez:function ez(){},
h1:function h1(){},
eA:function eA(a){this.a=a},
h0:function h0(){},
da:function da(a,b){this.a=a
this.b=b},
cv:function cv(a){this.a=a},
db:function db(a){this.a=a},
iY:function iY(a){this.a=0
this.b=a},
eE:function eE(){},
iX:function iX(){this.a=0},
eJ:function eJ(){},
cP:function cP(a){this.a=a},
as:function as(){},
G:function G(){},
eN:function eN(){},
du:function du(a,b){this.a=a
this.b=b},
f4:function f4(a,b){this.a=a
this.b=b},
f3:function f3(){},
f6:function f6(a){this.b=a},
f5:function f5(a){this.a=a},
jx:function jx(){},
jy:function jy(a,b){this.a=a
this.b=b},
jw:function jw(a,b,c){this.c=a
this.a=b
this.b=c},
f7:function f7(){},
f8:function f8(a,b){this.a=a
this.b=b},
fv:function fv(){},
fx:function fx(){},
jK:function jK(a){this.b=0
this.c=a},
fw:function fw(a){this.a=a},
h2:function h2(a){this.a=a
this.b=16
this.c=0},
mV(a,b){var s=A.pZ(a,b)
if(s==null)throw A.c(A.t("Could not parse BigInt",a,null))
return s},
pW(a,b){var s,r,q=$.a6(),p=a.length,o=4-p%4
if(o===4)o=0
for(s=0,r=0;r<p;++r){s=s*10+a.charCodeAt(r)-48;++o
if(o===4){q=q.a0(0,$.lQ()).D(0,A.bU(s))
s=0
o=0}}if(b)return q.a6(0)
return q},
lb(a){if(48<=a&&a<=57)return a-48
return(a|32)-97+10},
pX(a,b,c){var s,r,q,p,o,n,m,l=a.length,k=l-b,j=B.I.i9(k/4),i=new Uint16Array(j),h=j-1,g=k-h*4
for(s=b,r=0,q=0;q<g;++q,s=p){p=s+1
if(!(s<l))return A.a(a,s)
o=A.lb(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}n=h-1
if(!(h>=0&&h<j))return A.a(i,h)
i[h]=r
for(;s<l;n=m){for(r=0,q=0;q<4;++q,s=p){p=s+1
if(!(s>=0&&s<l))return A.a(a,s)
o=A.lb(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}m=n-1
if(!(n>=0&&n<j))return A.a(i,n)
i[n]=r}if(j===1){if(0>=j)return A.a(i,0)
l=i[0]===0}else l=!1
if(l)return $.a6()
l=A.a2(j,i)
return new A.N(l===0?!1:c,i,l)},
pY(a,b,c){var s,r,q,p=$.a6(),o=A.bU(b)
for(s=a.length,r=0;r<s;++r){q=A.lb(a.charCodeAt(r))
if(q>=b)return null
p=p.a0(0,o).D(0,A.bU(q))}if(c)return p.a6(0)
return p},
pZ(a,b){var s,r,q,p,o,n,m,l=null
if(a==="")return l
s=$.oh().bW(a)
if(s==null)return l
r=s.b
q=r.length
if(1>=q)return A.a(r,1)
p=r[1]==="-"
if(4>=q)return A.a(r,4)
o=r[4]
n=r[3]
if(5>=q)return A.a(r,5)
m=r[5]
if(b<2||b>36)throw A.c(A.a7(b,2,36,"radix",l))
if(b===10&&o!=null)return A.pW(o,p)
if(b===16)r=o!=null||m!=null
else r=!1
if(r){if(o==null){m.toString
r=m}else r=o
return A.pX(r,0,p)}r=o==null?m:o
if(r==null){n.toString
r=n}return A.pY(r,b,p)},
a2(a,b){var s,r=b.length
for(;;){if(a>0){s=a-1
if(!(s<r))return A.a(b,s)
s=b[s]===0}else s=!1
if(!s)break;--a}return a},
cO(a,b,c,d){var s,r,q,p=new Uint16Array(d),o=c-b
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q>=0&&q<s))return A.a(a,q)
q=a[q]
if(!(r<d))return A.a(p,r)
p[r]=q}return p},
cN(a){var s
if(a===0)return $.a6()
if(a===1)return $.ad()
if(a===2)return $.lS()
if(Math.abs(a)<4294967296)return A.bU(B.a.c3(a))
s=A.pT(a)
return s},
bU(a){var s,r,q,p,o=a<0
if(o){if(a===-9223372036854776e3){s=new Uint16Array(4)
s[3]=32768
r=A.a2(4,s)
return new A.N(r!==0,s,r)}a=-a}if(a<65536){s=new Uint16Array(1)
s[0]=a
r=A.a2(1,s)
return new A.N(r===0?!1:o,s,r)}if(a<=4294967295){s=new Uint16Array(2)
s[0]=a&65535
s[1]=B.a.l(a,16)
r=A.a2(2,s)
return new A.N(r===0?!1:o,s,r)}r=B.a.p(B.a.gA(a)-1,16)+1
s=new Uint16Array(r)
for(q=0;a!==0;q=p){p=q+1
if(!(q<r))return A.a(s,q)
s[q]=a&65535
a=B.a.p(a,65536)}r=A.a2(r,s)
return new A.N(r===0?!1:o,s,r)},
pT(a){var s,r,q,p,o,n,m,l
if(isNaN(a)||a==1/0||a==-1/0)throw A.c(A.D("Value must be finite: "+a,null))
s=a<0
if(s)a=-a
a=Math.floor(a)
if(a===0)return $.a6()
r=$.og()
for(q=r.$flags|0,p=0;p<8;++p){q&2&&A.b(r)
if(!(p<8))return A.a(r,p)
r[p]=0}q=J.es(B.c.gN(r))
q.$flags&2&&A.b(q,13)
q.setFloat64(0,a,!0)
o=(r[7]<<4>>>0)+(r[6]>>>4)-1075
n=new Uint16Array(4)
n[0]=(r[1]<<8>>>0)+r[0]
n[1]=(r[3]<<8>>>0)+r[2]
n[2]=(r[5]<<8>>>0)+r[4]
n[3]=r[6]&15|16
m=new A.N(!1,n,4)
if(o<0)l=m.ag(0,-o)
else l=o>0?m.m(0,o):m
if(s)return l.a6(0)
return l},
lc(a,b,c,d){var s,r,q,p,o
if(b===0)return 0
if(c===0&&d===a)return b
for(s=b-1,r=a.length,q=d.$flags|0;s>=0;--s){p=s+c
if(!(s<r))return A.a(a,s)
o=a[s]
q&2&&A.b(d)
if(!(p>=0&&p<d.length))return A.a(d,p)
d[p]=o}for(s=c-1;s>=0;--s){q&2&&A.b(d)
if(!(s<d.length))return A.a(d,s)
d[s]=0}return b+c},
mU(a,b,c,d){var s,r,q,p,o,n,m,l=B.a.p(c,16),k=B.a.v(c,16),j=16-k,i=B.a.m(1,j)-1
for(s=b-1,r=a.length,q=d.$flags|0,p=0;s>=0;--s){if(!(s<r))return A.a(a,s)
o=a[s]
n=s+l+1
m=B.a.aP(o,j)
q&2&&A.b(d)
if(!(n>=0&&n<d.length))return A.a(d,n)
d[n]=(m|p)>>>0
p=B.a.m(o&i,k)}q&2&&A.b(d)
if(!(l>=0&&l<d.length))return A.a(d,l)
d[l]=p},
ld(a,b,c,d){var s,r,q,p=B.a.p(c,16)
if(B.a.v(c,16)===0)return A.lc(a,b,p,d)
s=b+p+1
A.mU(a,b,c,d)
for(r=d.$flags|0,q=p;--q,q>=0;){r&2&&A.b(d)
if(!(q<d.length))return A.a(d,q)
d[q]=0}r=s-1
if(!(r>=0&&r<d.length))return A.a(d,r)
if(d[r]===0)s=r
return s},
bV(a,b,c,d){var s,r,q,p,o,n,m=B.a.p(c,16),l=B.a.v(c,16),k=16-l,j=B.a.m(1,l)-1,i=a.length
if(!(m>=0&&m<i))return A.a(a,m)
s=B.a.aP(a[m],l)
r=b-m-1
for(q=d.$flags|0,p=0;p<r;++p){o=p+m+1
if(!(o<i))return A.a(a,o)
n=a[o]
o=B.a.m((n&j)>>>0,k)
q&2&&A.b(d)
if(!(p<d.length))return A.a(d,p)
d[p]=(o|s)>>>0
s=B.a.aP(n,l)}q&2&&A.b(d)
if(!(r>=0&&r<d.length))return A.a(d,r)
d[r]=s},
ag(a,b,c,d){var s,r,q,p,o=b-d
if(o===0)for(s=b-1,r=a.length,q=c.length;s>=0;--s){if(!(s<r))return A.a(a,s)
p=a[s]
if(!(s<q))return A.a(c,s)
o=p-c[s]
if(o!==0)return o}return o},
be(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.a(a,o)
n=a[o]
if(!(o<r))return A.a(c,o)
p+=n+c[o]
q&2&&A.b(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=p>>>16}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.a(a,o)
p+=a[o]
q&2&&A.b(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=p>>>16}q&2&&A.b(e)
if(!(b>=0&&b<e.length))return A.a(e,b)
e[b]=p},
O(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.a(a,o)
n=a[o]
if(!(o<r))return A.a(c,o)
p+=n-c[o]
q&2&&A.b(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=0-(B.a.l(p,16)&1)}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.a(a,o)
p+=a[o]
q&2&&A.b(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=0-(B.a.l(p,16)&1)}},
le(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k
if(a===0)return
for(s=b.length,r=d.length,q=d.$flags|0,p=0;--f,f>=0;e=l,c=o){o=c+1
if(!(c<s))return A.a(b,c)
n=b[c]
if(!(e>=0&&e<r))return A.a(d,e)
m=a*n+d[e]+p
l=e+1
q&2&&A.b(d)
d[e]=m&65535
p=B.a.p(m,65536)}for(;p!==0;e=l){if(!(e>=0&&e<r))return A.a(d,e)
k=d[e]+p
l=e+1
q&2&&A.b(d)
d[e]=k&65535
p=B.a.p(k,65536)}},
pV(a,b,c,d,e){var s,r,q=b+d
for(s=e.$flags|0,r=q;--r,r>=0;){s&2&&A.b(e)
if(!(r<e.length))return A.a(e,r)
e[r]=0}for(s=c.length,r=0;r<d;){if(!(r<s))return A.a(c,r)
A.le(c[r],a,0,e,r,b);++r}return q},
pU(a,b,c){var s,r,q,p=b.length
if(!(c>=0&&c<p))return A.a(b,c)
s=b[c]
if(s===a)return 65535
r=c-1
if(!(r>=0&&r<p))return A.a(b,r)
q=B.a.P((s<<16|b[r])>>>0,a)
if(q>65535)return 65535
return q},
mP(b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="Not coprime",a8="must not be zero",a9=b5.c,b0=b6.c,b1=a9>b0?a9:b0,b2=A.cO(b5.b,0,a9,b1),b3=A.cO(b6.b,0,b0,b1),b4=0
if(b7){if(b0===1){if(0>=b3.length)return A.a(b3,0)
s=b3[0]===1}else s=!1
if(s)return $.ad()
if(b0!==0){if(0>=b3.length)return A.a(b3,0)
if((b3[0]&1)===0){if(0>=b2.length)return A.a(b2,0)
s=(b2[0]&1)===0}else s=!1}else s=!0
if(s)throw A.c(A.kN(a7))
r=b1}else{if(a9===0)throw A.c(A.b_(0,"this",a8))
if(b0===0)throw A.c(A.b_(0,"other",a8))
if(a9===1){if(0>=b2.length)return A.a(b2,0)
s=b2[0]===1}else s=!1
if(!s)if(b0===1){if(0>=b3.length)return A.a(b3,0)
s=b3[0]===1}else s=!1
else s=!0
if(s)return $.ad()
if(0>=b2.length)return A.a(b2,0)
s=b3.length
for(;;){if((b2[0]&1)===0){if(0>=s)return A.a(b3,0)
q=(b3[0]&1)===0}else q=!1
if(!q)break
A.bV(b2,a9,1,b2)
A.bV(b3,b0,1,b3);++b4}if(b4>=16){p=B.a.p(b4,16)
a9-=p
b0-=p
r=b1-p}else r=b1
if(0>=s)return A.a(b3,0)
if((b3[0]&1)===1){o=b0
b0=a9
a9=o
o=b3
b3=b2
b2=o}}n=A.cO(b2,0,a9,b1)
m=A.cO(b3,0,b0,b1+2)
if(0>=b2.length)return A.a(b2,0)
l=(b2[0]&1)===0
k=r+1
j=k+2
i=$.ot()
if(l){i=new Uint16Array(j)
if(0>=j)return A.a(i,0)
i[0]=1
h=new Uint16Array(j)}else h=i
g=new Uint16Array(j)
f=new Uint16Array(j)
if(0>=j)return A.a(f,0)
f[0]=1
for(s=n.length,q=m.length,e=h.length,d=i.length,c=!1,b=!1,a=!1,a0=!1;;){if(0>=s)return A.a(n,0)
while((n[0]&1)===0){A.bV(n,r,1,n)
if(l){if(0>=d)return A.a(i,0)
if((i[0]&1)!==1){if(0>=j)return A.a(g,0)
a1=(g[0]&1)===1}else a1=!0
if(a1){if(c){if(!(r>=0&&r<d))return A.a(i,r)
c=i[r]!==0||A.ag(i,r,b3,r)>0
if(c)A.O(i,k,b3,r,i)
else A.O(b3,r,i,r,i)}else A.be(i,k,b3,r,i)
if(a)A.be(g,k,b2,r,g)
else{if(!(r>=0&&r<j))return A.a(g,r)
a1=g[r]!==0||A.ag(g,r,b2,r)>0
if(a1)A.O(g,k,b2,r,g)
else A.O(b2,r,g,r,g)
a=!a1}}A.bV(i,k,1,i)}else{if(0>=j)return A.a(g,0)
if((g[0]&1)===1)if(a)A.be(g,k,b2,r,g)
else{if(!(r>=0&&r<j))return A.a(g,r)
a1=g[r]!==0||A.ag(g,r,b2,r)>0
if(a1)A.O(g,k,b2,r,g)
else A.O(b2,r,g,r,g)
a=!a1}}A.bV(g,k,1,g)}if(0>=q)return A.a(m,0)
while((m[0]&1)===0){A.bV(m,r,1,m)
if(l){if(0>=e)return A.a(h,0)
if((h[0]&1)===1||(f[0]&1)===1){if(b){if(!(r>=0&&r<e))return A.a(h,r)
b=h[r]!==0||A.ag(h,r,b3,r)>0
if(b)A.O(h,k,b3,r,h)
else A.O(b3,r,h,r,h)}else A.be(h,k,b3,r,h)
if(a0)A.be(f,k,b2,r,f)
else{if(!(r>=0&&r<j))return A.a(f,r)
a1=f[r]!==0||A.ag(f,r,b2,r)>0
if(a1)A.O(f,k,b2,r,f)
else A.O(b2,r,f,r,f)
a0=!a1}}A.bV(h,k,1,h)}else if((f[0]&1)===1)if(a0)A.be(f,k,b2,r,f)
else{if(!(r>=0&&r<j))return A.a(f,r)
a1=f[r]!==0||A.ag(f,r,b2,r)>0
if(a1)A.O(f,k,b2,r,f)
else A.O(b2,r,f,r,f)
a0=!a1}A.bV(f,k,1,f)}if(A.ag(n,r,m,r)>=0){A.O(n,r,m,r,n)
if(l)if(c===b){a2=A.ag(i,k,h,k)
if(a2>0)A.O(i,k,h,k,i)
else{A.O(h,k,i,k,i)
c=!c&&a2!==0}}else A.be(i,k,h,k,i)
if(a===a0){a3=A.ag(g,k,f,k)
if(a3>0)A.O(g,k,f,k,g)
else{A.O(f,k,g,k,g)
a=!a&&a3!==0}}else A.be(g,k,f,k,g)}else{A.O(m,r,n,r,m)
if(l)if(b===c){a4=A.ag(h,k,i,k)
if(a4>0)A.O(h,k,i,k,h)
else{A.O(i,k,h,k,h)
b=!b&&a4!==0}}else A.be(h,k,i,k,h)
if(a0===a){a5=A.ag(f,k,g,k)
if(a5>0)A.O(f,k,g,k,f)
else{A.O(g,k,f,k,f)
a0=!a0&&a5!==0}}else A.be(f,k,g,k,f)}a6=r
for(;;){if(a6>0){a1=a6-1
if(!(a1<s))return A.a(n,a1)
a1=n[a1]===0}else a1=!1
if(!a1)break;--a6}if(a6===0)break}if(!b7){s=A.a2(b4>0?A.ld(m,r,b4,m):r,m)
return new A.N(!1,m,s)}a6=r-1
for(;;){if(a6>0){if(!(a6<q))return A.a(m,a6)
s=m[a6]===0}else s=!1
if(!s)break;--a6}if(a6===0){if(0>=q)return A.a(m,0)
s=m[0]!==1}else s=!0
if(s)throw A.c(A.kN(a7))
if(a0){if(!(r>=0&&r<j))return A.a(f,r)
for(;;){if(!(f[r]!==0||A.ag(f,r,b2,r)>0))break
A.O(f,k,b2,r,f)}A.O(b2,r,f,r,f)}else{if(!(r>=0&&r<j))return A.a(f,r)
for(;;){if(!(f[r]!==0||A.ag(f,r,b2,r)>=0))break
A.O(f,k,b2,r,f)}}s=A.a2(r,f)
return new A.N(!1,f,s)},
hb(a,b,c){var s
A.z(a)
A.eh(c)
t.ck.a(b)
s=A.kY(a,c)
if(s!=null)return s
if(b!=null)return b.$1(a)
throw A.c(A.t(a,null,null))},
oY(a,b){a=A.a3(a,new Error())
if(a==null)a=A.cl(a)
a.stack=b.j(0)
throw a},
cG(a,b,c,d){var s,r=J.hK(a,d)
if(a!==0&&b!=null)for(s=0;s<a;++s)r[s]=b
return r},
kS(a,b,c){var s,r=A.j([],c.h("B<0>"))
for(s=J.bi(a);s.q();)B.b.n(r,c.a(s.gB()))
if(b)return r
r.$flags=1
return r},
b0(a,b){var s,r
if(Array.isArray(a))return A.j(a.slice(0),b.h("B<0>"))
s=A.j([],b.h("B<0>"))
for(r=J.bi(a);r.q();)B.b.n(s,r.gB())
return s},
pa(a,b,c,d){var s,r=J.hK(a,d)
for(s=0;s<a;++s)B.b.i(r,s,b.$1(s))
return r},
kT(a,b){var s=A.kS(a,!1,b)
s.$flags=3
return s},
bu(a,b,c){var s,r,q,p,o
A.ak(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.c(A.a7(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.mu(b>0||c<o?p.slice(b,c):p)}if(t.B.b(a))return A.pr(a,b,c)
if(r)a=J.oI(a,c)
if(b>0)a=J.d1(a,b)
s=A.b0(a,t.S)
return A.mu(s)},
pr(a,b,c){var s=a.length
if(b>=s)return""
return A.pk(a,b,c==null||c>s?s:c)},
bs(a,b){return new A.ds(a,A.mk(a,!1,b,!1,!1,""))},
mB(a,b,c){var s=J.bi(b)
if(!s.q())return a
if(c.length===0){do a+=A.y(s.gB())
while(s.q())}else{a+=A.y(s.gB())
while(s.q())a=a+c+A.y(s.gB())}return a},
pp(){return A.cq(new Error())},
eP(a){if(typeof a=="number"||A.lq(a)||a==null)return J.bE(a)
if(typeof a=="string")return JSON.stringify(a)
return A.mt(a)},
mg(a,b){A.ep(a,"error",t.K)
A.ep(b,"stackTrace",t.l)
A.oY(a,b)},
eC(a){return new A.eB(a)},
D(a,b){return new A.aU(!1,null,b,a)},
b_(a,b,c){return new A.aU(!0,a,b,c)},
d9(a,b,c){return a},
mx(a,b){return new A.br(null,null,!0,a,b,"Value not in range")},
a7(a,b,c,d,e){return new A.br(b,c,!0,a,d,"Invalid value")},
pm(a,b,c,d){if(a<b||a>c)throw A.c(A.a7(a,b,c,d,null))
return a},
aM(a,b,c){if(0>a||a>c)throw A.c(A.a7(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.c(A.a7(b,a,c,"end",null))
return b}return c},
ak(a,b){if(a<0)throw A.c(A.a7(a,0,null,b,null))
return a},
hI(a,b,c,d){return new A.eT(b,!0,a,d,"Index out of range")},
bT(a){return new A.bd(a)},
mD(a){return new A.ft(a)},
aq(a){return new A.cb(a)},
at(a){return new A.eM(a)},
kN(a){return new A.jf(a)},
t(a,b,c){return new A.h(a,b,c)},
p2(a,b,c){var s,r
if(A.lC(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.j([],t.s)
B.b.n($.aR,a)
try{A.re(a,s)}finally{if(0>=$.aR.length)return A.a($.aR,-1)
$.aR.pop()}r=A.mB(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hJ(a,b,c){var s,r
if(A.lC(a))return b+"..."+c
s=new A.bc(b)
B.b.n($.aR,a)
try{r=s
r.a=A.mB(r.a,a,", ")}finally{if(0>=$.aR.length)return A.a($.aR,-1)
$.aR.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
re(a,b){var s,r,q,p,o,n,m,l=a.gC(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.q())return
s=A.y(l.gB())
B.b.n(b,s)
k+=s.length+2;++j}if(!l.q()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gB();++j
if(!l.q()){if(j<=4){B.b.n(b,A.y(p))
return}r=A.y(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gB();++j
for(;l.q();p=o,o=n){n=l.gB();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.b.n(b,"...")
return}}q=A.y(p)
r=A.y(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.n(b,m)
B.b.n(b,q)
B.b.n(b,r)},
kW(a,b,c,d){var s
if(B.t===c){s=B.a.gK(a)
b=J.b6(b)
return A.i3(A.bv(A.bv($.hd(),s),b))}if(B.t===d){s=B.a.gK(a)
b=J.b6(b)
c=J.b6(c)
return A.i3(A.bv(A.bv(A.bv($.hd(),s),b),c))}s=B.a.gK(a)
b=J.b6(b)
c=J.b6(c)
d=J.b6(d)
d=A.i3(A.bv(A.bv(A.bv(A.bv($.hd(),s),b),c),d))
return d},
mq(a){var s,r,q=$.hd()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.aT)(a),++r)q=A.bv(q,J.b6(a[r]))
return A.i3(q)},
qE(a,b){return 65536+((a&1023)<<10)+(b&1023)},
N:function N(a,b,c){this.a=a
this.b=b
this.c=c},
j_:function j_(){},
j0:function j0(){},
iZ:function iZ(a,b){this.a=a
this.b=b},
bl:function bl(a){this.a=a},
je:function je(){},
M:function M(){},
eB:function eB(a){this.a=a},
bw:function bw(){},
aU:function aU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
br:function br(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
eT:function eT(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bd:function bd(a){this.a=a},
ft:function ft(a){this.a=a},
cb:function cb(a){this.a=a},
eM:function eM(a){this.a=a},
fg:function fg(){},
dP:function dP(){},
jf:function jf(a){this.a=a},
h:function h(a,b,c){this.a=a
this.b=b
this.c=c},
eY:function eY(){},
k:function k(){},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
aj:function aj(){},
x:function x(){},
h_:function h_(){},
i2:function i2(){this.b=this.a=0},
fm:function fm(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bc:function bc(a){this.a=a},
hT:function hT(a){this.a=a},
qC(a,b,c){t.Z.a(a)
if(A.P(c)>=1)return a.$1(b)
return a.$0()},
Q(a,b){var s=new A.Z($.U,b.h("Z<0>")),r=new A.dU(s,b.h("dU<0>"))
a.then(A.cX(new A.kt(r,b),1),A.cX(new A.ku(r),1))
return s},
kt:function kt(a,b){this.a=a
this.b=b},
ku:function ku(a){this.a=a},
fK:function fK(a){this.a=a},
oR(a,b,c){return J.d0(a,b,c)},
i(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.aM(b,c,B.a.P(a.byteLength,s))
return J.d0(B.c.gN(a),a.byteOffset+b*s,(c-b)*s)},
v(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.aM(b,c,B.a.P(a.byteLength,s))
return J.c3(B.c.gN(a),a.byteOffset+b*s,(c-b)*s)},
eO:function eO(){},
kO(a,b){var s=new A.hH()
s.fw(a,b)
return s},
hH:function hH(){this.a=$
this.b=0
this.c=2147483647},
i9:function i9(){},
jM:function jM(){},
jN:function jN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ib:function ib(){},
jO:function jO(){},
oX(a,b,c,d,e){var s=A.lf(),r=A.lf(),q=A.lf(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.hF(a,d,s,r,q,p,o,n)
s.ho(c,b,e)
s.h1(B.G)
return s},
mf(a,b,c,d){var s,r=b*2,q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
r=a[r]
s=c*2
if(!(s>=0&&s<q))return A.a(a,s)
s=a[s]
if(r>=s)if(r===s){if(!(b>=0&&b<573))return A.a(d,b)
r=d[b]
if(!(c>=0&&c<573))return A.a(d,c)
r=r<=d[c]}else r=!1
else r=!0
return r},
lf(){return new A.jr()},
q1(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
for(s=0,r=1;r<=15;++r){s=s+c[r-1]<<1>>>0
if(!(r<16))return A.a(l,r)
l[r]=s}for(q=a.length,p=0;p<=b;++p){o=p*2
n=o+1
if(!(n<q))return A.a(a,n)
m=a[n]
if(m===0)continue
if(!(m<16))return A.a(l,m)
n=l[m]
if(!(m<16))return A.a(l,m)
l[m]=n+1
n=A.q2(n,m)
a.$flags&2&&A.b(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
q2(a,b){var s,r=0
do{s=A.aC(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aC(r,1)},
mY(a){var s,r
if(a<256){s=$.lT()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.lT()
r=256+A.aC(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
lh(a,b,c,d,e){return new A.jC(a,b,c,d,e)},
aC(a,b){if(a>=0)return B.a.ag(a,b)
else return B.a.ag(a,b)+B.a.t(2,(~b>>>0)+65536&65535)},
cQ:function cQ(a,b){this.a=a
this.b=b},
hF:function hF(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=c
_.R8=d
_.RG=e
_.rx=f
_.ry=g
_.x1=_.to=$
_.x2=h
_.ab=_.aa=_.br=_.bV=_.bd=_.aB=_.bU=_.y2=_.y1=_.xr=$},
aX:function aX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jr:function jr(){this.c=this.b=this.a=$},
jC:function jC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eU:function eU(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.w=_.r=0},
i8:function i8(){},
ia:function ia(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dQ:function dQ(a){var _=this
_.c=_.b=_.a=0
_.d=a
_.f=_.e=0
_.r=!1
_.w=32},
pK(a,b,c,d,e){var s,r,q,p,o,n,m,l,k
for(s=a.length,r=a.$flags|0,q=b,p=c,o=d;o>0;){n=e-p
n=n<o?n:o
for(m=0;m<n;++m){l=q+m
k=p+m
if(!(k>=0&&k<s))return A.a(a,k)
k=a[k]
r&2&&A.b(a)
if(!(l>=0&&l<s))return A.a(a,l)
a[l]=k}q+=n
p+=n
o-=n
if(p===e)p=0}return q},
mN(a,b,c,d){var s,r,q
a.$flags&2&&A.b(a,11)
s=d
r=c
q=b
do{a.setUint32(q,a.getUint32(r,!0),!0)
a.setUint32(q+4,a.getUint32(r+4,!0),!0)
q+=8
r+=8
s-=8}while(s>0)},
fz:function fz(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.x=a
_.y=b
_.z=c
_.Q=d
_.ay=_.ax=_.at=_.as=0
_.ch=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j
_.f=k
_.w=_.r=$},
dR:function dR(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.e=b},
dT(a){return new A.ie(a,null,null)},
qw(){return A.f(A.dT("Block header is truncated"))},
rv(){return A.f(A.dT("Raw block is truncated"))},
rH(){return A.f(A.dT("RLE block byte is missing"))},
qF(){return A.f(A.dT("Compressed block is truncated"))},
rG(){return A.f(A.dT("Reserved block type"))},
qy(a){return A.f(A.dT("Block of "+a+" bytes exceeds the block limit"))},
ie:function ie(a,b,c){this.a=a
this.b=b
this.c=c},
ic:function ic(a,b){this.a=a
this.b=b
this.c=!1},
pv(d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=d1.b,c6=A.pG(d1.x,c5),c7=A.mF(),c8=A.mF(),c9=new Uint32Array(256)
c9=new A.iF(c7,c8,c9,new Uint32Array(1024))
s=new Uint32Array(198)
r=new Uint32Array(3)
q=new Uint32Array(3)
p=new Uint32Array(3)
if(c6==null)o=null
else{o=B.a.P(d0,c6.a)+1
n=new Uint32Array(o)
m=new Uint32Array(o)
o=new A.iC(n,m,new Uint32Array(o))}n=A.mK(d1)?B.a.t(1,d1.c):8
n=new Uint8Array(n)
m=$.lM()===B.f?0:7
l=new Uint32Array(4096)
k=new Uint32Array(4096)
j=new Uint32Array(3)
i=new Uint32Array(3)
h=new Int32Array(4099)
g=new Uint32Array(4099)
f=new Uint32Array(4099)
e=new Uint32Array(4099)
d=new Uint32Array(12297)
c=new Uint32Array(256)
b=new Uint32Array(36)
a=new Uint32Array(53)
a0=new Uint32Array(32)
a1=new Uint32Array(256)
a2=new Uint32Array(36)
a3=new Uint32Array(53)
a4=new Uint32Array(32)
a5=J.hg(B.c.gN(n))
a6=d1.a
a7=a6<2||a6>=4||A.iJ(d1)?B.a.t(1,d1.c):1
a7=new Uint32Array(a7)
a8=a6===1||a6>=4||A.iJ(d1)?B.a.m(1,d1.d):1
a8=new Uint32Array(a8)
a9=a6>=4
b0=a9?B.a.m(1,d1.d-1)-1:0
if(a9)a9=2
else a9=A.iJ(d1)?1:0
b1=c5<17
b2=b1?c5:17
b3=d1.w
b4=b3===3
if(b4){b5=B.a.t(1,b1?c5:17)
b1=b5}else b1=1
b1=new Uint32Array(b1)
b5=b4?3:4
b6=A.pI(d1)
b7=d1.c
if(b3<4)b3=4
b8=A.cM(d1)
b9=B.a.t(1,A.cM(d1))
c0=B.a.t(1,A.cM(d1))
c1=B.a.t(1,B.a.t(1,A.cM(d1)))
c2=B.a.m(1,A.cM(d1)-3)
c3=A.cM(d1)
c4=A.mK(d1)?B.a.t(1,b7):1
n=new A.iH(d1,a7,a8,b6,64-b7,b3,b8,b9,c0-1,c1-1,c2,56-b7+c3,b0,a9,b5,b2,b1,new Uint32Array(c4),n,a5,m,l,k,j,i,h,g,f,e,d,new A.iL(c,b,a,a0,a1,a2,a3,a4),new A.iK())
m=b4?3:4
l=new Uint8Array(d0+32)
m=m===3?3:4
A.i(l,0,null)
m=B.a.P(d0,m)
m=new Uint32Array((m+2)*4)
k=new Uint32Array(64)
j=new Uint32Array(32)
i=new Uint32Array(64)
h=new Int16Array(53)
g=new Uint8Array(512)
f=new Uint16Array(53)
e=new Uint32Array(54)
k=new A.iP(k,j,i,h,g,f,e,new Uint8Array(512),new A.e9(A.cK(9,36),A.cK(9,36)),new A.e9(A.cK(8,32),A.cK(8,32)),new A.e9(A.cK(9,53),A.cK(9,53)))
j=B.a.l(d0,1)
j=new Uint8Array(d0+j+1024)
i=a6===5
c5=i&&c5>=17
h=A.nZ(d1)
k.Q=a6
c9.w=A.u4(d1)
c9.x=a6===0&&d1.f>0
c9.Q=A.nZ(d1)
c9.as=a6<3
c8.c=c7.c=i&&d1.r>=2
n.a5()
return new A.id(c9,n,new A.iN(l,m),k,new A.iM(s),j,c6,o,c5,r,q,p,h,null)},
dS(a,b,c,d){var s=b?1:0,r=s|c<<1|d<<3
a.I(r&255)
a.I(r>>>8&255)
a.I(r>>>16&255)},
pw(a,b,c){var s,r,q=a.length
if(!(b>=0&&b<q))return A.a(a,b)
s=a[b]
for(r=b+1;r<c;++r){if(!(r<q))return A.a(a,r)
if(a[r]!==s)return!1}return!0},
id:function id(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.at=!0
_.ax=n},
px(){var s=new Uint32Array(1024),r=new Uint32Array(1024)
return new A.ig(s,r,new Uint32Array(1024))},
ig:function ig(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0},
l3:function l3(a,b,c,d,e,f,g,h,i,j){var _=this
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
ax(a){return new A.ip(a,null,null)},
rs(a){var s,r
for(s=1,r=0;r<a;++r)s*=2
return s},
nS(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(b>=c)throw A.c(A.ax("Frame header is missing"))
s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
if((r&8)!==0)throw A.c(A.ax("Reserved bit is set in the frame header"))
q=b+1
p=(r&32)===0
o=!p
if(p){if(q>=c)throw A.c(A.ax("Window descriptor is missing"))
if(!(q<s))return A.a(a,q)
n=a[q];++q
m=A.rs(10+(n>>>3))
l=m+B.a.p(m,8)*(n&7)}else l=0
k=B.U[r&3]
j=q+k
if(j>c)throw A.c(A.ax("Dictionary id is truncated"))
for(i=0,h=0;h<k;++h){p=q+h
if(!(p<s))return A.a(a,p)
i=(i|B.a.t(a[p],h<<3>>>0))>>>0}g=r>>>6
if(g===0)f=o?1:0
else f=B.a.t(1,g)
q=j+f
if(q>c)throw A.c(A.ax("Frame content size is truncated"))
if(f>0){for(h=f-1,e=0;h>=0;--h){if(e>35184372088832)throw A.c(A.ax("Frame content size is too large to decode"))
p=j+h
if(!(p<s))return A.a(a,p)
e=e*256+a[p]}if(f===2)e+=256
d=e}else{q=j
d=null}if(o){d.toString
l=d}if(l>a0)throw A.c(A.hB("Window of "+l+" bytes is above the "+a0+" limit"))
return new A.iq(q-b,l,d,i,(r&4)!==0)},
pA(a,b){var s=b.c
if(s!=null&&a!==s)throw A.c(A.ax("Frame produced "+a+" bytes against the "+A.y(s)+" it declared"))},
ip:function ip(a,b,c){this.a=a
this.b=b
this.c=c},
iq:function iq(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
im:function im(a,b,c){this.a=a
this.b=b
this.c=c},
pB(a,b,c,d,e,f){var s,r,q,p,o,n,m
if(c&&b<256)s=0
else if(b>=256&&b<65792)s=1
else s=b<4294967295?2:3
if(f===0)r=0
else if(f<256)r=1
else{q=f<65536?2:3
r=q}a.I(40)
a.I(181)
a.I(47)
a.I(253)
q=c?32:0
a.I((s<<6|q|r|4)>>>0)
if(!c)a.I(e-10<<3>>>0)
p=B.U[r]
for(o=0;o<p;++o)a.I(B.a.b8(f,o<<3>>>0)&255)
n=s===1?b-256:b
m=s===0?1:B.a.t(1,s)
for(o=0;o<m;++o){a.I(B.a.v(n,256))
n=B.a.p(n,256)}},
io:function io(a,b,c){this.a=a
this.b=b
this.c=c},
cL(a){return new A.iu(a,null,null)},
nT(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
if(a1>=a2)A.t1()
for(s=a3.$flags|0,r=a4;r>=0;--r){s&2&&A.b(a3)
if(!(r<a3.length))return A.a(a3,r)
a3[r]=0}q=A.i(a0,0,null)
if(!(a1>=0&&a1<a0.length))return A.a(a0,a1)
p=(a0[a1]&15)+5
if(p>a5)A.qq(p,a5)
o=B.a.t(1,p)
n=o+1
m=p+1
s=a4+1
l=o
k=4
j=0
i=!1
for(;;){if(!(n>1&&j<=a4))break
if(i){for(h=0,g=3;g===3;){g=A.lt(q,a1,a2,k,2)
k+=2
h+=g}j+=h
if(j>s)A.tg()
if(j>a4)break}f=(l<<1>>>0)-1-n
e=m-1
d=A.lt(q,a1,a2,k,e)
if(d<f){k+=e
c=d}else{c=A.lt(q,a1,a2,k,m)
if(c>=l)c-=f
k+=m}b=c-1
n-=b<0?-b:b
if(n<0)A.ru()
a3.$flags&2&&A.b(a3)
if(!(j>=0&&j<a3.length))return A.a(a3,j)
a3[j]=b;++j
i=b===0
if(n<l){if(n<=1)break
m=B.a.gA(n)-1+1
l=B.a.m(1,m-1)}}if(n!==1)A.rt()
a=B.a.l(k+7,3)
if(a1+a>a2)A.t2()
return new A.is(a3,j-1,p,a)},
tn(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=B.a.t(1,d)
a.b=d
s=a.a
r=$.lZ()
A.lI(b,c,j,e,f)
for(q=f.$flags|0,p=s.$flags|0,o=0;o<j;++o){if(!(o<64))return A.a(e,o)
n=e[o]
if(!(n<256))return A.a(f,n)
m=f[n]
q&2&&A.b(f)
if(!(n<256))return A.a(f,n)
f[n]=m+1
if(!(m>=0&&m<2048))return A.a(r,m)
l=d-r[m]
k=B.a.m(m,l)
p&2&&A.b(s)
if(!(o<s.length))return A.a(s,o)
s[o]=(n|l<<8|k-j<<16)>>>0}},
lt(a,b,c,d,e){var s,r,q,p
if(e===0)return 0
s=b+B.a.l(d,3)
if(s+4<=c)r=a.getUint32(s,!0)
else for(r=0,q=0;q<4;++q){p=s+q
if(p<c)r|=B.a.t(a.getUint8(p),q<<3>>>0)}return(r>>>(d&7)&B.a.m(1,e)-1)>>>0},
lI(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=c-1
for(s=e.$flags|0,r=a.length,q=d.$flags|0,p=j,o=0;o<=b;++o){if(!(o<r))return A.a(a,o)
n=a[o]
if(n===-1){q&2&&A.b(d)
if(!(p>=0&&p<d.length))return A.a(d,p)
d[p]=o;--p
s&2&&A.b(e)
if(!(o<e.length))return A.a(e,o)
e[o]=1}else{s&2&&A.b(e)
if(!(o<e.length))return A.a(e,o)
e[o]=n}}m=(c>>>1)+(c>>>3)+3
for(l=0,o=0;o<=b;++o){if(!(o<r))return A.a(a,o)
n=a[o]
for(k=0;k<n;++k){q&2&&A.b(d)
if(!(l>=0&&l<d.length))return A.a(d,l)
d[l]=o
do l=(l+m&j)>>>0
while(l>p)}}if(l!==0)A.t4()},
t1(){return A.f(A.cL("Table description is empty"))},
tg(){return A.f(A.cL("Zero run runs past the last symbol"))},
ru(){return A.f(A.cL("Probabilities overshoot the table size"))},
rt(){return A.f(A.cL("Probabilities do not add up to the table size"))},
t2(){return A.f(A.cL("Table description is truncated"))},
t4(){return A.f(A.cL("Table spread did not return to its start"))},
qq(a,b){return A.f(A.cL("Accuracy log "+a+" exceeds the "+b+" allowed here"))},
iv:function iv(a){this.a=a
this.b=0},
is:function is(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iu:function iu(a,b,c){this.a=a
this.b=b
this.c=c},
l4(a){return new A.it(a,null,null)},
lH(a,b,c){var s,r,q,p
if(b<=1)return 5
s=B.a.gA(b-1)-1-2
r=s>=0&&s<a?s:a
s=B.a.gA(b)-1+1
q=B.a.gA(c)-1+2
p=s<q?s:q
if(p>r)r=p
if(r<5)r=5
return r>a?a:r},
lG(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a6?-1:1,a0=B.a.ag(a3,a5)
B.a.P(0,a3)
B.a.m(1,62-a5-20)
s=B.a.m(1,20-a5)
r=new A.fy(a5,s)
r.e_(1048576,0,0,a3)
q=B.a.m(1,a5)
for(p=t.L,o=a2.length,n=21-a5,m=q,l=0,k=0,j=0;j<=a4;++j){if(!(j<o))return A.a(a2,j)
i=a2[j]
if(i===a3)return!1
if(i===0){a1.$flags&2&&A.b(a1)
if(!(j<a1.length))return A.a(a1,j)
a1[j]=0
continue}if(i<=a0){a1.$flags&2&&A.b(a1)
if(!(j<a1.length))return A.a(a1,j)
a1[j]=a;--m
continue}p.a(B.K)
r.ef(i)
h=r.f
g=B.a.P(h,s)
if(g<8){f=h-g*s
if(!(g>=0&&g<B.K.length))return A.a(B.K,g)
e=B.K[g]
d=B.a.aP(e,a5)
c=B.a.m(e&q-1,n)
h=!0
if(f<=d)if(f===d){b=r.r
if(b<=c)h=b===c&&r.w!==0}else h=!1
if(h)++g}if(g>k){k=g
l=j}a1.$flags&2&&A.b(a1)
if(!(j<a1.length))return A.a(a1,j)
a1[j]=g
m-=g}if(!(l>=0&&l<a1.length))return A.a(a1,l)
s=a1[l]
if(-m>=B.a.l(s,1))A.rV(a1,a2,a3,a4,a5,a)
else{a1.$flags&2&&A.b(a1)
a1[l]=s+m}return!0},
rV(a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=2097152,a0=B.a.ag(a4,a6),a1=B.a.ag(a4*3,a6+1)
for(s=a2.$flags|0,r=a3.length,q=a4,p=0,o=0;o<=a5;++o){if(!(o<r))return A.a(a3,o)
n=a3[o]
if(n===0){s&2&&A.b(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=0}else if(n<=a0){s&2&&A.b(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=a7;++p
q-=n}else if(n<=a1){s&2&&A.b(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=1;++p
q-=n}else{s&2&&A.b(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=-2}}m=B.a.m(1,a6)
l=m-p
if(l===0)return
if(B.a.P(q,l)>a1){a1=B.a.P(q*3,l*2)
for(k=a2.length,o=0;o<=a5;++o){if(!(o<k))return A.a(a2,o)
if(a2[o]===-2){if(!(o<r))return A.a(a3,o)
j=a3[o]<=a1}else j=!1
if(j){s&2&&A.b(a2)
a2[o]=1;++p
if(!(o<r))return A.a(a3,o)
q-=a3[o]}}l=m-p}m=a5+1
if(p===m){for(i=0,h=0,o=0;o<=a5;++o){if(!(o<r))return A.a(a3,o)
g=a3[o]
if(g>h){h=g
i=o}}if(!(i>=0&&i<a2.length))return A.a(a2,i)
r=a2[i]
s&2&&A.b(a2)
a2[i]=r+l
return}if(q===0){for(r=a2.length,o=0;l>0;){if(!(o>=0&&o<r))return A.a(a2,o)
k=a2[o]
if(k>0){--l
s&2&&A.b(a2)
a2[o]=k+1}o=B.a.v(o+1,m)}return}s=B.a.m(1,20-a6)
f=new A.fy(a6,s)
m=(s>>>1)-1
f.x=m
f.z=f.y=2097151
f.e_(l*s+m,2097151,2097151,q)
for(m=a2.length,o=0;o<=a5;++o){if(!(o<m))return A.a(a2,o)
if(a2[o]===-2){if(!(o<r))return A.a(a3,o)
k=a3[o]
e=B.a.P(f.x,s)
f.ef(k)
d=f.z+f.w
c=f.y+f.r+B.a.p(d,a)
f.z=B.a.v(d,a)
f.y=B.a.v(c,a)
k=f.x+(f.f+B.a.p(c,a))
f.x=k
b=B.a.P(k,s)-e
if(b<1)throw A.c(A.l4("Accuracy of "+a6+" is too small for "+a5+" symbols"))
a2.$flags&2&&A.b(a2)
a2[o]=b}}return},
kw(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l=B.a.m(1,a3),k=a3-5,j=l+1,i=a3+1,h=a1.length,g=a.$flags|0,f=a0,e=l,d=4,c=0,b=!1
for(;;){if(!(c<=a2&&j>1))break
if(b){s=c
for(;;){if(s<=a2){if(!(s>=0&&s<h))return A.a(a1,s)
r=a1[s]===0}else r=!1
if(!r)break;++s}if(s>a2)break
for(q=c;p=q+24,s>=p;q=p){k|=B.a.m(65535,d)
o=f+1
g&2&&A.b(a)
r=a.length
if(!(f>=0&&f<r))return A.a(a,f)
a[f]=k&255
f=o+1
if(!(o>=0&&o<r))return A.a(a,o)
a[o]=k>>>8&255
k=k>>>16}for(;p=q+3,s>=p;q=p){k|=B.a.m(3,d)
d+=2}k|=B.a.m(s-q,d)
d+=2
if(d>16){o=f+1
g&2&&A.b(a)
r=a.length
if(!(f>=0&&f<r))return A.a(a,f)
a[f]=k&255
f=o+1
if(!(o>=0&&o<r))return A.a(a,o)
a[o]=k>>>8&255
k=k>>>16
d-=16}c=s}s=c+1
if(!(c>=0&&c<h))return A.a(a1,c)
n=a1[c]
m=(e<<1>>>0)-1-j
j-=n<0?-n:n;++n
if(n>=e)n+=m
k=(k|B.a.m(n,d))>>>0
d+=i
if(n<m)--d
b=n===1
if(j<1)throw A.c(A.l4("Probabilities overshoot the table size"))
while(j<e){--i
e=e>>>1}if(d>16){o=f+1
g&2&&A.b(a)
r=a.length
if(!(f>=0&&f<r))return A.a(a,f)
a[f]=k&255
f=o+1
if(!(o>=0&&o<r))return A.a(a,o)
a[o]=k>>>8&255
k=k>>>16
d-=16}c=s}if(j!==1)throw A.c(A.l4("Probabilities do not add up to the table"))
g&2&&A.b(a)
h=a.length
if(!(f>=0&&f<h))return A.a(a,f)
a[f]=k&255
g=f+1
r=B.a.l(k,8)
if(!(g<h))return A.a(a,g)
a[g]=r&255
return f+B.a.l(d+7,3)-a0},
cK(a,b){var s=B.a.m(1,a)
s=new Uint16Array(s)
return new A.ir(s,new Int32Array(b*2))},
it:function it(a,b,c){this.a=a
this.b=b
this.c=c},
ir:function ir(a,b){var _=this
_.a=a
_.b=b
_.c=0
_.d=-1},
al(a){return new A.iy(a,null,null)},
pC(){var s=new Uint8Array(256),r=new Int16Array(256),q=new Uint8Array(64),p=new Uint16Array(256),o=new Uint32Array(13),n=new Uint32Array(64)
return new A.iz(s,r,q,p,o,new A.iv(n),new A.dQ(new DataView(new ArrayBuffer(0))))},
tT(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b>=c)A.t5()
s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=e.a
if(r>=128){p=r-127
o=B.a.l(p+1,1)
n=b+1
if(n+o>c)A.qM()
for(m=q.$flags|0,l=0;l<p;l+=2){k=n+(l>>>1)
if(!(k<s))return A.a(a,k)
j=a[k]
m&2&&A.b(q)
if(!(l<256))return A.a(q,l)
q[l]=j>>>4
k=l+1
if(k<p){if(!(k<256))return A.a(q,k)
q[k]=j&15}}i=1+o}else{s=b+1
if(s+r>c)A.qG()
p=A.rz(a,s,r,q,e)
i=1+r}A.qz(d,q,p,e.e)
return i},
rz(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=A.nT(a,b,b+c,e.b,255,6),i=e.f
A.tn(i,j.a,j.b,j.c,e.c,e.d)
s=e.r
r=j.d
if(!s.c7(a,b+r,c-r))A.t9()
q=i.a
p=i.b
o=s.c0(p)
n=s.c0(p)
if(s.r||s.b>s.w)A.ta()
for(i=q.length,m=0;;){if(m+2>=256)A.nA()
if(!(o>=0&&o<i))return A.a(q,o)
l=q[o]
k=m+1
d.$flags&2&&A.b(d)
if(!(m<256))return A.a(d,m)
d[m]=l&255
o=(l>>>16)+s.c0(l>>>8&255)
s.de()
if(s.r||s.b>s.w){if(!(n>=0&&n<i))return A.a(q,n)
l=q[n]
m=k+1
d.$flags&2&&A.b(d)
if(!(k<256))return A.a(d,k)
d[k]=l&255
break}if(k+2>=256)A.nA()
if(!(n>=0&&n<i))return A.a(q,n)
l=q[n]
m=k+1
d.$flags&2&&A.b(d)
if(!(k<256))return A.a(d,k)
d[k]=l&255
n=(l>>>16)+s.c0(l>>>8&255)
s.de()
if(s.r||s.b>s.w){if(!(o<i))return A.a(q,o)
l=q[o]
k=m+1
d.$flags&2&&A.b(d)
if(!(m<256))return A.a(d,m)
d[m]=l&255
m=k
break}}return m},
qz(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(a1<1||a1>=256)A.tb(a1)
for(s=0,r=0;r<a1;++r){if(!(r<256))return A.a(a0,r)
q=a0[r]
if(q>11)A.td(q)
if(q>0)s+=B.a.m(1,q-1)}if(s===0)A.qO()
p=B.a.gA(s)-1+1
if(p>11)A.t3(p)
o=B.a.m(1,p)
n=o-s
if(n<=0||(n&n-1)>>>0!==0)A.te()
m=B.a.gA(n)
a0.$flags&2&&A.b(a0)
if(!(a1>=0&&a1<256))return A.a(a0,a1)
a0[a1]=m-1+1
l=a.c=a1+1
for(m=a2.$flags|0,q=12;q>=0;--q){m&2&&A.b(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=0}for(k=0;k<l;++k){if(!(k<256))return A.a(a0,k)
q=a0[k]
if(q>0){if(!(q<13))return A.a(a2,q)
j=a2[q]
i=B.a.m(1,q-1)
m&2&&A.b(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=j+i}}h=a2[1]
if(h<2||(h&1)!==0)A.tc(h)
for(m=a2.$flags|0,g=0,q=1;q<=p;++q){if(!(q<13))return A.a(a2,q)
f=a2[q]
m&2&&A.b(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=g
g+=f}if(g!==o)A.tf()
e=a.a
a.b=p
for(m=a2.$flags|0,j=e.$flags|0,i=p+1,k=0;k<l;++k){if(!(k<256))return A.a(a0,k)
q=a0[k]
if(q===0)continue
d=(k|i-q<<8)>>>0
f=B.a.m(1,q-1)
if(!(q<13))return A.a(a2,q)
c=a2[q]
for(r=0;r<f;++r){b=c+r
j&2&&A.b(e)
if(!(b<2048))return A.a(e,b)
e[b]=d}m&2&&A.b(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=c+f}},
nG(a,b,c,d,e,f,g){var s,r,q,p,o,n,m
if(g===0){s=new A.dQ(new DataView(new ArrayBuffer(0)))
if(!s.c7(b,c,d)||!s.geW())A.qN()
return}s=new A.dQ(new DataView(new ArrayBuffer(0)))
if(!s.c7(b,c,d))A.rX()
r=a.a
for(q=32-a.b,p=0;p<g;++p){if(s.r||s.b>s.w)A.rY()
o=s.a
n=s.b
o=B.a.a7(B.a.m(o,n),q)
if(!(o<2048))return A.a(r,o)
m=r[o]
o=f+p
e.$flags&2&&A.b(e)
if(!(o>=0&&o<e.length))return A.a(e,o)
e[o]=m&255
s.b=n+(m>>>8)
s.de()}if(!s.geW())A.rZ()},
t5(){return A.f(A.al("Tree description is empty"))},
qM(){return A.f(A.al("Direct weights are truncated"))},
qG(){return A.f(A.al("Compressed weights are truncated"))},
t9(){return A.f(A.al("Weight bitstream is empty or unterminated"))},
ta(){return A.f(A.al("Weight bitstream lacks its two initial states"))},
nA(){return A.f(A.al("Too many weights"))},
qO(){return A.f(A.al("Every weight is zero"))},
te(){return A.f(A.al("Weights do not complete a Huffman tree"))},
tf(){return A.f(A.al("Weights do not fill the table exactly"))},
rX(){return A.f(A.al("Stream is empty or unterminated"))},
qN(){return A.f(A.al("Stream owes no symbol but carries bits"))},
rY(){return A.f(A.al("Stream is shorter than its literals"))},
rZ(){return A.f(A.al("Stream length does not match its literals"))},
tb(a){return A.f(A.al("Weight count "+a+" is out of range"))},
td(a){return A.f(A.al("Weight "+a+" exceeds the longest code allowed"))},
tc(a){return A.f(A.al("A complete tree needs an even count of two or more longest codes, not "+a))},
t3(a){return A.f(A.al("Table log "+a+" is too large"))},
iA:function iA(a){this.a=a
this.c=this.b=0},
iy:function iy(a,b,c){this.a=a
this.b=b
this.c=c},
iz:function iz(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mF(){var s=new Uint16Array(256),r=new Uint8Array(256),q=new Uint8Array(1024),p=new Uint32Array(256),o=new Uint32Array(514),n=new Uint16Array(514),m=new Uint8Array(514),l=new Uint16Array(514),k=new Uint32Array(192),j=new Uint32Array(192),i=new Uint32Array(14),h=new Uint16Array(12)
return new A.iw(s,r,q,p,o,n,m,l,k,j,i,h,new Uint16Array(12))},
ix:function ix(a,b,c){this.a=a
this.b=b
this.c=c},
iw:function iw(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
_.a=a
_.b=b
_.c=!1
_.d=c
_.e=d
_.r=_.f=0
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i
_.as=j
_.at=k
_.ax=l
_.ay=m
_.ch=!1},
pG(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(a<7||b<27)return null
s=7-(a/3|0)
r=b-s
if(r<6)r=6
else if(r>30)r=30
q=a>=8?32:64
if(a<4)p=4
else p=a>8?8:a
if(p>r)p=r
o=r-p
n=A.pF(q,s)
m=A.l2()
l=new Int32Array(64)
k=new Int32Array(64)
j=new Uint32Array(64)
i=B.a.m(1,o+p)
h=new Uint32Array(i)
i=new Uint32Array(i)
g=B.a.m(1,o)
f=new A.iB(q,p,o,b,h,i,new Uint8Array(g),m,l,k,j,n)
f.ax=A.mG(q,s,32)
return f},
pF(a,b){return A.mG(a,b,0)},
mG(a,b,c){var s,r,q,p,o=a<64?a:64,n=b>0&&b<=o?o-b:0
for(s=n+b,r=c+32,q=n,p=0;q<s;++q)if(q>=c&&q<r)p=(p|B.a.m(1,q-c))>>>0
return p},
pD(a,b,c,d,e){return A.lJ(a,b,c,d,e)},
pE(a,b,c,d,e){var s,r,q,p=a.length,o=0
for(;;){s=b-o
r=!1
if(s>c){q=d-o
if(q>e){--s
if(!(s>=0&&s<p))return A.a(a,s)
s=a[s];--q
if(!(q>=0&&q<p))return A.a(a,q)
q=s===a[q]
s=q}else s=r}else s=r
if(!s)break;++o}return o},
iC:function iC(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0},
iK:function iK(){var _=this
_.a=null
_.f=_.e=_.d=_.c=_.b=0},
iB:function iB(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=0
_.at=l
_.ch=_.ay=_.ax=0
_.CW=1},
u3(a){if(a<-131072)return-131072
if(a===0)return 3
return a>22?22:a},
nZ(a){return a.a===5&&a.r>=2?a.r+5:6},
u4(a){var s
if(a.a!==5)return 64
s=a.r
if(s===0)s=32
else s=s===2?16:8
return s},
u5(a,b){var s,r,q,p,o,n,m,l,k,j,i=A.u3(a),h=b<=262144?1:0,g=b<=131072?1:0,f=b<=16384?1:0,e=B.dc[h+g+f]
h=i<0
s=(h?0:i)*7
g=s+6
if(!(g>=0&&g<161))return A.a(e,g)
r=e[g]
if(!(s>=0&&s<161))return A.a(e,s)
q=e[s]
g=s+1
if(!(g<161))return A.a(e,g)
p=e[g]
g=s+2
if(!(g<161))return A.a(e,g)
o=e[g]
n=6
for(;;){if(!(n<31&&B.a.t(1,n)<b))break;++n}if(q>n)q=n
m=q+1
if(o>m)o=m
l=p-(r>=5?1:0)
if(l>q)p-=l-q
if(q<10)q=10
if(!(r<9))return A.a(B.ac,r)
g=B.ac[r]
f=s+3
if(!(f<161))return A.a(e,f)
f=e[f]
if(h)h=-i
else{h=s+5
if(!(h<161))return A.a(e,h)
h=e[h]}k=B.d5[r]
j=s+4
if(!(j<161))return A.a(e,j)
return new A.iD(g,q,o,p,f,h,k,e[j],r+1)},
iD:function iD(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
b4(a){return new A.iG(a,null,null)},
rk(){return A.f(A.b4("Literals section is empty"))},
ls(){return A.f(A.b4("Literals header is truncated"))},
nq(){return A.f(A.b4("Literals are larger than a block"))},
rI(){return A.f(A.b4("RLE literal byte is missing"))},
rw(){return A.f(A.b4("Raw literals are truncated"))},
qD(){return A.f(A.b4("Coded literals are truncated"))},
t6(){return A.f(A.b4("Treeless literals without an earlier tree"))},
rj(){return A.f(A.b4("Literal streams are missing"))},
qQ(){return A.f(A.b4("Four streams need at least ten bytes"))},
qR(){return A.f(A.b4("Four streams need at least six literals"))},
rg(){return A.f(A.b4("Jump table declares an empty stream"))},
rh(){return A.f(A.b4("Jump table overruns the streams"))},
iG:function iG(a,b,c){this.a=a
this.b=b
this.c=c},
iE:function iE(a,b,c,d,e){var _=this
_.a=a
_.c=_.b=0
_.d=b
_.e=c
_.f=d
_.r=e
_.w=!1},
mH(a,b){var s=b<256?0:6,r=b>=1024?1:0,q=b>=16384?1:0
return a+s+3+r+q},
by(a,b,c,d,e,f){var s,r,q=e>31?1:0,p=e>4095?1:0,o=1+q+p
if(o===1){a.$flags&2&&A.b(a)
if(!(b<a.length))return A.a(a,b)
a[b]=(f|e<<3)>>>0}else{s=f|(o===2?1:3)<<2|e<<4
for(q=a.$flags|0,r=0;r<o;++r){p=b+r
q&2&&A.b(a)
if(!(p<a.length))return A.a(a,p)
a[p]=s&255
s=s>>>8}}if(f===1){q=b+o
if(!(d>=0&&d<c.length))return A.a(c,d)
p=c[d]
a.$flags&2&&A.b(a)
if(!(q<a.length))return A.a(a,q)
a[q]=p
return o+1}if(e>0){q=b+o
B.c.E(a,q,q+e,c,d)}return o+e},
mI(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l
if(e===3){s=c<256||g?0:1
r=10}else if(e===4){s=2
r=14}else{s=3
r=18}for(q=4+r,p=1,o=0;o<q;++o)p*=2
n=f+(s<<2>>>0)+c*16+d*p
for(q=a.$flags|0,o=0;o<e;++o){m=b+o
l=B.a.v(n,256)
q&2&&A.b(a)
if(!(m<a.length))return A.a(a,m)
a[m]=l
n=B.a.p(n,256)}},
iF:function iF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=!1
_.w=64
_.z=_.y=_.x=!1
_.Q=6
_.as=!1},
iJ(a){var s=a.a
return(s===2||s===3)&&a.b<=14},
mK(a){var s=a.a
return(s===2||s===3)&&a.b>14},
cM(a){var s=a.e
if(s<4)return 4
return s>6?6:s},
pI(a){var s,r=B.a.t(1,a.e)
if(a.a>=4)return r
s=B.a.t(1,A.cM(a))
return r<s?r:s},
iI(a,b){var s,r,q,p,o
for(s=a.length,r=a.$flags|0,q=0;q<s;++q){p=a[q]
o=p<=b?0:p-b
r&2&&A.b(a)
a[q]=o}},
mJ(a,b){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=b+2,p=0;p<s;++p){o=a[p]
if(o===1)continue
n=o<q?0:o-b
r&2&&A.b(a)
a[p]=n}},
pH(a,b,c,d,e){var s,r,q,p=a.length,o=0
for(;;){s=b-o
r=!1
if(s>d){q=c-o
if(q>e){--s
if(!(s>=0&&s<p))return A.a(a,s)
s=a[s];--q
if(!(q>=0&&q<p))return A.a(a,q)
q=s===a[q]
s=q}else s=r}else s=r
if(!s)break;++o}return o},
iH:function iH(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var _=this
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
_.CW=0
_.cx=r
_.cy=s
_.db=a0
_.dx=a1
_.dy=a2
_.fr=a3
_.fx=a4
_.fy=a5
_.go=a6
_.id=a7
_.k1=a8
_.k2=a9
_.k3=b0
_.k4=b1
_.ok=b2
_.p1=null
_.R8=_.p4=_.p3=_.p2=0
_.rx=_.RG=!1},
l5(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=b==null,q=0,p=0;p<c;++p){if(r)o=0
else{n=b.b
m=p*2
if(!(m<n.length))return A.a(n,m)
o=B.a.l(n[m]+65536-1,16)}l=o!==0?B.a.m(1,10-o):1
s&2&&A.b(a)
if(!(p<a.length))return A.a(a,p)
a[p]=l
q+=l}return q},
l6(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
return r},
iL:function iL(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.r=_.f=_.e=0
_.x=e
_.y=f
_.z=g
_.Q=h
_.ch=_.ay=_.ax=_.at=_.as=0
_.CW=!1
_.dx=_.db=_.cy=_.cx=null},
o0(a,b,c){var s,r,q
if(b>3){s=a[1]
a.$flags&2&&A.b(a)
a[2]=s
a[1]=a[0]
a[0]=b-3
return}s=c?1:0
r=b-1+s
if(r===0)return
if(r===3)q=a[0]-1
else{if(!(r>=0&&r<3))return A.a(a,r)
q=a[r]}if(r>=2){s=a[1]
a.$flags&2&&A.b(a)
a[2]=s}s=a[0]
a.$flags&2&&A.b(a)
a[1]=s
a[0]=q},
u6(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=c.f
for(s=j.length,r=d;r<e;++r){q=r<<2>>>0
p=q+2
if(!(p<s))return A.a(j,p)
o=j[p]
if(!(q<s))return A.a(j,q)
n=j[q]===0
if(o<=3){m=o-1
l=m+(n?1:0)
if(l===3)k=b[0]-1
else{if(!(l>=0&&l<3))return A.a(b,l)
k=b[l]}l=m+(n?1:0)
if(l===3)m=a[0]-1
else{if(!(l>=0&&l<3))return A.a(a,l)
m=a[l]}if(m!==k){j.$flags&2&&A.b(j)
j[p]=k+3}}A.o0(a,j[p],n)
A.o0(b,o,n)}},
iM:function iM(a){var _=this
_.a=a
_.b=0
_.f=_.e=_.d=_.c=$},
am(a){return new A.iR(a,null,null)},
rS(){return A.f(A.am("Sequences section is empty"))},
ny(){return A.f(A.am("Sequence count is truncated"))},
qP(){return A.f(A.am("Extraneous data present in the sequences section"))},
qH(){return A.f(A.am("Compression modes byte is missing"))},
rF(){return A.f(A.am("Reserved bits in the compression modes"))},
rR(){return A.f(A.am("Sequence bitstream is missing"))},
qx(){return A.f(A.am("Block output is larger than a block"))},
rK(){return A.f(A.am("RLE table symbol is missing"))},
rC(){return A.f(A.am("Repeat mode with no table to repeat"))},
rq(a){return A.f(A.am("Sequences reach outside the block: "+a.j(0)))},
rJ(a){return A.f(A.am("RLE table symbol "+a+" is too large"))},
iR:function iR(a,b,c){this.a=a
this.b=b
this.c=c},
iO:function iO(){},
o_(a){var s
if(a<64){s=$.m0()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else s=A.d_(a)+19
return s},
lF(a){var s
if(a<128){s=$.m1()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else s=A.d_(a)+36
return s},
l7(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l
for(s=b.length,r=0,q=0;q<=c;++q){if(!(q<s))return A.a(b,q)
if(b[q]!==0)r=q}if(a===1)p=0
else if(a===0)p=A.mM(e,f,b,r)
else{o=A.mL(d.r?d.b:d.a,b,r)
if(o<0)return h*10
p=B.a.l(o,8)}for(n=g==null,q=0;q<=r;++q){if(!(q<s))return A.a(b,q)
m=b[q]
if(m!==0){if(n)l=q
else{if(!(q<g.length))return A.a(g,q)
l=g[q]}p+=m*l}}return p>>>3},
mM(a,b,c,d){var s,r,q,p,o,n,m,l,k=8-b
for(s=a.length,r=c.length,q=0,p=0;p<=d;++p){if(!(p<s))return A.a(a,p)
o=a[p]
if(!(p<r))return A.a(c,p)
n=c[p]
m=$.lY()
l=B.a.m(o!==-1?o:1,k)
if(!(l<m.length))return A.a(m,l)
q+=n*m[l]}return q>>>8},
pJ(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=0,q=0;q<=b;++q){if(!(q<s))return A.a(a,q)
p=a[q]
o=B.a.P(256*p,c)
if(p!==0&&o===0)o=1
n=$.lY()
if(!(o>=0&&o<n.length))return A.a(n,o)
r+=p*n[o]}return r>>>8},
mL(a,b,c){var s,r,q,p,o,n,m,l,k,j,i
if(a.d<c)return-1
s=a.c
r=s+1<<8>>>0
for(q=a.b,p=q.length,o=b.length,n=0,m=0;m<=c;++m){if(!(m<o))return A.a(b,m)
l=b[m]
if(l===0)continue
k=m*2
if(!(k<p))return A.a(q,k)
j=q[k]
k=B.a.l(j,16)+1
i=(k<<8>>>0)-B.a.aP((k<<16>>>0)-(j+B.a.m(1,s))<<8>>>0,s)
if(i>=r)return-1
n+=l*i}return n},
iQ:function iQ(a,b,c){this.a=a
this.b=b
this.c=c},
iN:function iN(a,b){var _=this
_.a=a
_.e=0
_.f=b
_.r=0},
e9:function e9(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.e=_.d=_.c=!1},
iP:function iP(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
_.Q=3
_.ax=_.at=_.as=0},
lK(a,b){var s
if(b===0)s=a
else{s=32-b
if(!(s>=0&&s<33))return A.a(B.z,s)
s=B.z[s]
if(!(b>=0&&b<33))return A.a(B.z,b)
s=((a&s-1)>>>0)*B.z[b]}return s},
u(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.getUint32(b,!0),f=a.getUint32(b+4,!0),e=c===4?2654435761:3474701532
if(!(c<9))return A.a(B.ad,c)
s=B.ad[c]
r=g&65535
q=g>>>16
p=f&65535
o=s&65535
n=s>>>16
m=e&65535
l=r*o
k=B.a.p(l,65536)+r*n+q*o
j=B.a.p(k,65536)+r*m+q*n+p*o
i=(j&65535)+(B.a.p(j,65536)+r*(e>>>16)+q*m+p*n+(f>>>16)*o&65535)*65536
if(d>=32)return B.a.a7(i,d-32)
h=32-d
if(!(h<33))return A.a(B.z,h)
return i*B.z[h]+B.a.a7((l&65535)+(k&65535)*65536,d)},
u7(a,b){var s=a&65535,r=b&65535
return s*r+((a>>>16)*r+s*(b>>>16)&65535)*65536>>>0},
lJ(a,b,c,d,e){var s,r,q,p=0
for(;;){s=c+p
if(!(s+4<=e&&b.getUint32(s,!0)===b.getUint32(d+p,!0)))break
p+=4}s=a.length
for(;;){r=c+p
if(r<e){if(!(r>=0&&r<s))return A.a(a,r)
r=a[r]
q=d+p
if(!(q>=0&&q<s))return A.a(a,q)
q=r===a[q]
r=q}else r=!1
if(!r)break;++p}return p},
fy:function fy(a,b){var _=this
_.a=a
_.b=b
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
iS:function iS(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.y=_.x=_.w=_.r=_.f=_.e=_.d=0
_.z=!1},
pz(a){return a.length<B.a.l(J.oD(B.c.gN(a)),1)?new Uint8Array(A.S(a)):a},
py(a,b,c){var s=B.a.p(b+2,3)*c
if(s>268435456)s=268435456
return a<s?a:s},
ii(a,b){var s,r,q,p,o=a.length
if(!(b>=0&&b<o))return A.a(a,b)
s=a[b]
r=b+1
if(!(r<o))return A.a(a,r)
r=a[r]
q=b+2
if(!(q<o))return A.a(a,q)
q=a[q]
p=b+3
if(!(p<o))return A.a(a,p)
return(s|r<<8|q<<16|a[p]<<24)>>>0},
ih:function ih(a,b){this.a=a
this.b=b},
ik:function ik(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ij:function ij(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
il:function il(a,b){this.a=a
this.b=b},
nH(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b==null)return c.$1(a)
s=new A.dv(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.c(A.hB(p+A.y(b)+" bytes allowed"))
throw q}if(s.e)throw A.c(A.hB(p+A.y(b)+" bytes allowed"))
return r},
dv:function dv(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
qd(a,b){return new A.bB(a,b)},
nr(a,b){var s=a&65535,r=b&65535
return s*r+((a>>>16)*r+s*(b>>>16)<<16>>>0)>>>0},
l2(){var s=new A.i7(0,0,new A.bB(0,0),new A.bB(0,0),new A.bB(0,0),new A.bB(0,0),new A.bB(0,0),new Uint8Array(32))
s.a5()
return s},
pu(a,b,c){var s=$.hc()
s.a=b
s.b=c
s.U(3266489917,668265295)
a.L(0,s.a,s.b)
a.aq(31)
a.U(2654435761,2246822535)},
bB:function bB(a,b){this.a=a
this.b=b},
i7:function i7(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0
_.y=h
_.z=$},
kH(a){return new A.bF(a,null,null)},
kG(a){return new A.d8(a,null,null)},
hB(a){return new A.ey(a,null,null)},
bF:function bF(a,b,c){this.a=a
this.b=b
this.c=c},
d8:function d8(a,b,c){this.a=a
this.b=b
this.c=c},
ey:function ey(a,b,c){this.a=a
this.b=b
this.c=c},
dd:function dd(a,b){this.a=a
this.b=b},
nK(a,b,c,d){var s,r,q,p=!0,o=new A.j6($.lk)
$.lk=o
try{if(d.$0())return!0
if(p){r=A.kH("Invalid "+a+" data")
throw A.c(r)}return!1}catch(q){s=A.ao(q)
if(!A.nN(s))throw q
r=s instanceof A.ey
if(r)throw q
if(s instanceof A.d8)throw q
if(s instanceof A.bF){if(p)throw q
return!1}if(p){r=A.kH("Invalid "+a+" data: "+A.y(s))
throw A.c(r)}return!1}finally{$.lk=o.a}},
nN(a){return a instanceof A.bF||a instanceof A.d8||a instanceof A.h||t.D.b(a)||t.J.b(a)},
j6:function j6(a){this.a=a},
dp(a,b,c,d){var s,r,q,p,o=new A.eV(b)
if(d==null)d=0
A.ak(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.S(a))
p=J.c3(B.c.gN(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
eV:function eV(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
eW:function eW(){},
dG(a,b){var s=b==null?32768:b
return new A.b1(new Uint8Array(s),a)},
b1:function b1(a,b){this.b=0
this.c=a
this.a=b},
bN:function bN(){},
an(b0,b1,b2,b3,b4,b5,b6){var s=0,r=A.K(t.cH),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$an=A.L(function(b7,b8){if(b7===1)return A.H(b8,r)
for(;;)switch(s){case 0:a3=new A.kf(null,b5)
a3.$2(0,"inspectingApk")
if(b4.a===0)throw A.c(B.ao)
s=3
return A.l(A.d7(b0),$async$an)
case 3:p=b8
o=p.d
if(!o.az("AndroidManifest.xml")||!o.az("assets/dynamic.rsb.smf"))throw A.c(B.q)
a4=A
s=4
return A.l(p.al("AndroidManifest.xml",4194304),$async$an)
case 4:n=a4.kE(b8)
if(!B.h.aM(n.gaR(),"com.popcap.pvz2cthd")||n.gd7()<24||n.gcY()===!1||!B.b.W(A.j(["com.talkweb.securitypay.TwApplication","com.talkweb.securitypay.HookApplication"],t.s),n.gba()))throw A.c(B.q)
a4=n.gba()==="com.talkweb.securitypay.TwApplication"
if(a4){s=5
break}else b8=a4
s=6
break
case 5:s=7
return A.l(A.ei(p,b0,b6.d),$async$an)
case 7:b8=!b8
case 6:if(b8)throw A.c(B.q)
s=8
return A.l(A.jX(p,null),$async$an)
case 8:m=b8
l=t.N
k=t.p
j=A.aA(l,k)
if(o.az("lib/armeabi-v7a/libSrc.so"))j.i(0,"lib/armeabi-v7a/libSignatureHook.so",b6.b)
if(o.az("lib/arm64-v8a/libSrc.so"))j.i(0,"lib/arm64-v8a/libSignatureHook.so",b6.c)
if(j.a===0)throw A.c(B.q)
s=9
return A.l(A.h6(p,null),$async$an)
case 9:i=b8
A.cW(null)
a3.$2(0.06,"unpackingRsb")
s=10
return A.l(A.k0(p,b4,new A.kc(a3)),$async$an)
case 10:h=b8
o=A.aA(l,k)
o.i(0,"AndroidManifest.xml",n.j2())
o.i(0,"assets/dynamic.rsb.smf",h)
o.i(0,"assets/dynamic.rsb.tag.smf",new Uint8Array(A.S(B.D.F(A.bg(B.aE.F(h).a).toUpperCase()))))
o.i(0,m,b6.a)
o.aX(0,j)
o.aX(0,i)
j=A.aA(l,l)
for(k=o.$ti.h("ap<1,2>"),g=new A.ap(o,k).gC(0),f=t.L;g.q();){e=g.d
d=e.a
c=f.a(e.b)
b=new A.bI()
a=B.p.aL(b).a
if(a.w)A.f(A.aq("Hash.add() called after close()."))
a.r=a.r+c.length
a.b4(c)
a.a3()
j.i(0,d,A.bg(b.a.a))}l=A.aA(l,t.S)
for(g=p.c,d=g.length,a0=0;a0<d;++a0){e=g[a0]
l.i(0,e.a,e.c)}s=11
return A.l(b0.aC(0),$async$an)
case 11:g=b8
d=A.j([],t.u)
for(k=new A.ap(o,k).gC(0);k.q();){e=k.d
c=l.u(0,e.a)
if(c==null)c=0
d.push(new A.a0(c,e.b.length))}s=12
return A.l(b2.$1(A.tw(g,d)),$async$an)
case 12:A.cW(null)
a3.$2(0.46,"writingApk")
s=13
return A.l(p.ap(b1,o,null,new A.kd(a3)),$async$an)
case 13:a3.$2(0.75,"signing")
s=14
return A.l(A.bh(b1,b3,null,new A.ke(a3)),$async$an)
case 14:s=15
return A.l(b1.R(),$async$an)
case 15:a3.$2(0.97,"verifyingApk")
s=16
return A.l(A.d7(b1),$async$an)
case 16:a1=b8
o=new A.ap(j,j.$ti.h("ap<1,2>")).gC(0)
case 17:if(!o.q()){s=18
break}e=o.d
a4=f
s=19
return A.l(a1.al(e.a,268435456),$async$an)
case 19:l=a4.a(b8)
b=new A.bI()
k=B.p.aL(b).a
if(k.w)A.f(A.aq("Hash.add() called after close()."))
k.r=k.r+l.length
k.b4(l)
k.a3()
if(A.bg(b.a.a)!==e.b)throw A.c(B.O)
s=17
break
case 18:a4=A
s=20
return A.l(a1.iP("AndroidManifest.xml"),$async$an)
case 20:a2=a4.kE(b8)
if(a2.gba()!=="com.talkweb.securitypay.HookApplication"||a2.gaR()!==n.gaR())throw A.c(B.O)
a3.$2(1,"verifyingApk")
o=n.gaR()
l=n.b9("manifest","versionName")
l=l==null?null:J.bE(l)
if(l==null)l=""
k=n.gdi()
j=A.bg(B.p.F(b3.c).a)
g=A.p(b4).h("aI<1>")
g=A.b0(new A.aI(b4,g),g.h("k.E"))
g.$flags=1
a4=A
a5=o
a6=l
a7=k
a8=j
a9=g
s=21
return A.l(b1.aC(0),$async$an)
case 21:q=new a4.ev(a5,a6,a7,a8,a9,b8)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$an,r)},
h6(a3,a4){var s=0,r=A.K(t.Y),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
var $async$h6=A.L(function(a5,a6){if(a5===1)return A.H(a6,r)
for(;;)switch(s){case 0:a1=A.aA(t.N,t.p)
a2=A.bs("^lib/([^/]+)/libSrc\\.so$",!0)
p=a3.c,o=p.length,n=null,m=0
case 3:if(!(m<o)){s=5
break}l=p[m].a
k=a2.bW(l)
if(k==null){s=4
break}s=6
return A.l(a3.al(l,268435456),$async$h6)
case 6:j=a6
i=k.b
if(1>=i.length){q=A.a(i,1)
s=1
break}i=i[1]
i.toString
h=A.tS(j,i)
if(n!=null&&n!==h.b)throw A.c(B.am)
n=h.b
a1.i(0,l,h.a)
case 4:++m
s=3
break
case 5:if(n==null)throw A.c(B.q)
l=t.L,g=0,m=0
case 7:if(!(m<o)){s=9
break}j=A.bs("^classes(\\d*)\\.dex$",!0)
i=p[m].a
if(!j.b.test(i)){s=8
break}s=10
return A.l(a3.al(i,33554432),$async$h6)
case 10:f=a6
e=A.nm(f).a
j=e.b
if(j===0){s=8
break}g+=j
if(!e.c||e.f!==n||g!==1)throw A.c(A.bj("unsupportedApk","Unsupported APK library loader: "+i))
d=A.nm(f)
c=d.b
j=d.a
if(!j.c||c==null)A.f(A.bj("unsupportedApk","Unsupported APK library-loader DEX ("+j.a+"; "+j.b+" target definitions)"))
b=new Uint8Array(A.S(f))
if(!j.d){j=c.f
B.c.G(b,j+16,j+20,B.a8)
j=l.a(A.v(b,32,null))
a=new A.bI()
a0=B.a2.aL(a).a
if(a0.w)A.f(A.aq("Hash.add() called after close()."))
a0.r=a0.r+j.length
a0.b4(j)
a0.a3()
B.c.G(b,12,32,a.a.a)
j=A.i(b,0,null)
a0=A.na(b,12)
j.$flags&2&&A.b(j,11)
j.setUint32(8,a0,!0)
l.a(b)
a=new A.bI()
j=B.p.aL(a).a
if(j.w)A.f(A.aq("Hash.add() called after close()."))
j.r=j.r+b.length
j.b4(b)
j.a3()
if(A.bg(a.a.a)!==c.c)A.f(B.al)}a1.i(0,i,b)
case 8:++m
s=7
break
case 9:if(g!==1)throw A.c(B.an)
A.cW(a4)
q=a1
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$h6,r)},
k0(a,b,c){var s=0,r=A.K(t.p),q,p,o,n,m,l
var $async$k0=A.L(function(d,e){if(d===1)return A.H(e,r)
for(;;)switch(s){case 0:s=3
return A.l(a.al("assets/dynamic.rsb.smf",268435456),$async$k0)
case 3:o=e
n=A.tI(o).e
m=A.V(n)
l=new A.aJ(n,m.h("m(1)").a(new A.k1()),m.h("aJ<1,m>")).iY(0)
for(n=new A.bp(b,b.r,b.e,A.p(b).h("bp<1>"));n.q();){m=n.d
p=B.b.gd4(A.eq(m,"\\","/").split("/")).toUpperCase()
if(!l.W(0,p))throw A.c(A.bj("missingLevelSlot",p))}q=A.tR(o,b,new A.k2(c))
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$k0,r)},
nl(a,b){var s,r,q,p,o,n,m=b.length
if(m===0)return!1
for(s=a.length,r=0;r<s;){if(0>=m)return A.a(b,0)
q=B.c.eV(a,b[0],r)
if(q<0||q+m>s)return!1
o=1
for(;;){if(!(o<m)){p=!0
break}n=q+o
if(!(n>=0&&n<s))return A.a(a,n)
if(a[n]!==b[o]){p=!1
break}++o}if(p)return!0
r=q+1}return!1},
ei(a,b,c){var s=0,r=A.K(t.y),q,p,o,n,m,l,k,j
var $async$ei=A.L(function(d,e){if(d===1)return A.H(e,r)
for(;;)switch(s){case 0:if(c.length===0){q=!1
s=1
break}p=a.c,o=p.length,n=0
case 3:if(!(n<o)){s=5
break}m=p[n].a
s=B.h.aM(m.toUpperCase(),"META-INF/")&&B.h.bc(m.toUpperCase(),".RSA")?6:7
break
case 6:j=A
s=8
return A.l(a.al(m,4194304),$async$ei)
case 8:if(j.nl(e,c)){q=!0
s=1
break}case 7:case 4:++n
s=3
break
case 5:s=9
return A.l(A.c0(b),$async$ei)
case 9:l=e
p=l.a
o=l.f
k=p-o
if(k<=0||k>4194304){q=!1
s=1
break}j=A
s=10
return A.l(A.aE(b,o,k),$async$ei)
case 10:q=j.nl(e,c)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$ei,r)},
jX(a0,a1){var s=0,r=A.K(t.N),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
var $async$jX=A.L(function(a2,a3){if(a2===1)return A.H(a3,r)
for(;;)A:switch(s){case 0:b=A.bs("^classes(\\d*)\\.dex$",!0)
a=A.j([],t.e)
for(p=a0.c,o=p.length,n=0,m=0;m<o;++m){l=p[m]
k=l.a
j=b.bW(k)
if(j==null)continue
i=j.b
if(1>=i.length){q=A.a(i,1)
s=1
break A}h=i[1]
g=h.length===0?1:A.kY(h,null)
i=!0
if(g!=null)if(!(g<1))k=k!==(g===1?"classes.dex":"classes"+A.y(g)+".dex")
else k=i
else k=i
if(k)throw A.c(B.q)
B.b.n(a,l)
if(g>n)n=g}p=a.length
if(p===0||n!==p)throw A.c(B.q)
f=null,m=0
case 3:if(!(m<a.length)){s=5
break}l=a[m]
e=l.a
s=6
return A.l(a0.al(e,33554432),$async$jX)
case 6:d=a3
c=A.qK(d)
if(c>0){if(f!=null||c!==1||A.i(d,0,null).getUint32(96,!0)!==1)throw A.c(B.q)
f=e}case 4:a.length===p||(0,A.aT)(a),++m
s=3
break
case 5:q=f==null?"classes"+(n+1)+".dex":f
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$jX,r)},
qK(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a2.length
if(a1<112||B.Y.eR(B.c.aE(a2,0,4),!0)!=="dex\n")throw A.c(B.v)
s=new A.jU(A.i(a2,0,null))
r=s.$1(56)
q=s.$1(60)
p=s.$1(64)
o=s.$1(68)
n=s.$1(96)
m=s.$1(100)
if(q+r*4>a1||o+p*4>a1||m+n*32>a1)throw A.c(B.v)
l=B.D.F("Lcom/talkweb/securitypay/HookApplication;")
k=t.S
j=A.cF(k)
for(i=l.length,h=0;h<r;++h){g=s.$1(q+h*4)
if(g>=a1)throw A.c(B.v)
f=0
for(;;){if(g<a1){e=g+1
if(!(g>=0))return A.a(a2,g)
d=(a2[g]&128)!==0
g=e}else d=!1
if(!d)break;++f
if(f>4)throw A.c(B.v)}d=g+i
if(d<a1){if(!(d>=0&&d<a1))return A.a(a2,d)
d=a2[d]!==0}else d=!0
if(d)continue
b=0
for(;;){if(!(b<i)){c=!0
break}d=g+b
if(!(d>=0&&d<a1))return A.a(a2,d)
if(a2[d]!==l[b]){c=!1
break}++b}if(c)j.n(0,h)}a=A.cF(k)
for(h=0;h<p;++h)if(j.W(0,s.$1(o+h*4)))a.n(0,h)
for(a0=0,h=0;h<n;++h)if(a.W(0,s.$1(m+h*32)))++a0
return a0},
hj:function hj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ev:function ev(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kf:function kf(a,b){this.a=a
this.b=b},
kc:function kc(a){this.a=a},
kd:function kd(a){this.a=a},
ke:function ke(a){this.a=a},
k1:function k1(){},
k2:function k2(a){this.a=a},
jU:function jU(a){this.a=a},
nm(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
try{s=A.q0(a)
r=s.iX()
q=A.bg(B.p.F(a).a)
p=null
o=!1
for(k=0;k<2;++k){n=B.db[k]
if(J.X(q,n.b)||J.X(q,n.c)){p=n
o=J.X(q,n.c)
break}}m=p!=null&&J.a4(r)===1&&A.rm(s,J.oF(r),p,o)
j=J.a4(r)
i=m&&o
h=m?p.a:null
g=m?p:null
return new A.js(new A.hk(q,j,m,i,h),g)}catch(f){j=A.ao(f)
if(j instanceof A.h){l=j
throw A.c(A.bj("invalidApk","Invalid DEX: "+l.a))}else throw f}},
rm(a,b,c,d){var s,r,q,p,o,n,m=b.c,l=a.a,k=l.length
if(k!==c.d||b.a!==c.e||b.b!==2||m!==c.f||a.ar(m)!==8||a.ar(m+2)!==1||a.ar(m+4)!==3||a.ar(m+6)!==0||a.H(m+8)!==c.r||a.H(m+12)!==70)return!1
s=d?B.a8:c.w
r=t.S
q=J.cA(4,r)
for(p=m+16,o=0;o<4;++o){n=p+o
if(!(n<k))return A.a(l,n)
q[o]=l[n]}return A.p0(q,0,r).bq(0,new A.jZ(s))},
q0(a){var s=new A.j7(a,A.i(a,0,null),A.aA(t.S,t.N))
s.fA(a)
return s},
na(a,b){var s,r,q,p,o,n
for(s=a.length,r=b,q=1,p=0;r<s;){o=r+5552
o=o<s?o:s
for(;r<o;r=n){n=r+1
if(!(r>=0))return A.a(a,r)
q+=a[r]
p+=q}q=B.a.v(q,65521)
p=B.a.v(p,65521)}return p*65536+q},
hk:function hk(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.f=e},
e5:function e5(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
js:function js(a,b){this.a=a
this.b=b},
jZ:function jZ(a){this.a=a},
fQ:function fQ(a,b,c){this.a=a
this.b=b
this.c=c},
j7:function j7(a,b,c){var _=this
_.a=a
_.b=b
_.c=$
_.d=c},
j9:function j9(a,b){this.a=a
this.b=b},
ja:function ja(){},
j8:function j8(a,b){this.a=a
this.b=b},
cW(a){},
aE(a,b,c){var s=0,r=A.K(t.p),q,p
var $async$aE=A.L(function(d,e){if(d===1)return A.H(e,r)
for(;;)switch(s){case 0:if(b<0||c<0)throw A.c(B.bv)
s=3
return A.l(a.b0(b,c),$async$aE)
case 3:p=e
if(p.length!==c)throw A.c(B.aJ)
q=p
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$aE,r)},
hh:function hh(){},
kE(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=A.i(a5,0,null),a4=a5.length
if(a4<8||a3.getUint16(0,!0)!==3||a3.getUint16(2,!0)!==8||a3.getUint32(4,!0)!==a4)throw A.c(B.cg)
s=A.j([],t.bS)
for(r=t.gS,q=-1,p=0,o=null,n=8;n<a4;){if(n+8>a4)throw A.c(B.bx)
m=a3.getUint16(n,!0)
l=a3.getUint16(n+2,!0)
k=a3.getUint32(n+4,!0)
if(l<8||k<l||n+k>a4)throw A.c(B.aW)
if(m===1){if(q>=0)throw A.c(B.b3)
o=A.oK(A.v(a5,n,n+k))
p=k
q=n}else if(m===258){if(o==null||k<36)throw A.c(B.cp)
j=a3.getUint32(n+20,!0)
i=o.length
if(j>=i)A.f(B.Q)
if(!(j<i))return A.a(o,j)
h=o[j]
g=a3.getUint16(n+24,!0)
f=a3.getUint16(n+26,!0)
e=a3.getUint16(n+28,!0)
if(f<20||16+g+f*e>k)throw A.c(B.b0)
d=A.j([],r)
for(j=n+16+g,c=0;c<e;++c){b=j+f*c
a=a3.getUint32(b+4,!0)
if(a>=i)A.f(B.Q)
if(!(a<i))return A.a(o,a)
a0=o[a]
a=b+15
if(!(a>=0&&a<a4))return A.a(a5,a)
a1=a5[a]
a2=a3.getUint32(b+16,!0)
if(a1===3){if(a2>=i)A.f(B.Q)
if(!(a2<i))return A.a(o,a2)
a=o[a2]}else a=a2
B.b.n(d,new A.a9(a0,a1,a2,a))}B.b.n(s,new A.aa(h,d))}n+=k}if(n!==a4||q<0||o==null)throw A.c(B.b5)
return new A.hl(a5,q,p,o,s)},
oK(a){var s,r,q,p,o=A.i(a,0,null),n=a.length
if(n<28)throw A.c(B.bL)
s=o.getUint16(2,!0)
r=o.getUint32(8,!0)
q=o.getUint32(16,!0)
p=o.getUint32(20,!0)
if(s<28||s+r*4>n||p>n)throw A.c(B.bK)
return A.pa(r,new A.hm(p,o,s,a,(q&256)!==0),!1,t.N)},
m5(a,b,c){var s,r,q,p,o=b+(c?1:2)>a.length
if(o)throw A.c(B.bV)
s=A.i(a,0,null)
if(c){if(!(b<a.length))return A.a(a,b)
r=a[b]}else r=s.getUint16(b,!0)
if((r&(c?128:32768))===0)return new A.a0(r,b+(c?1:2))
o=c?2:4
q=a.length
if(b+o>q)throw A.c(B.c5)
o=b+2
if(c){p=b+1
if(!(p<q))return A.a(a,p)
o=new A.a0((r&127)<<8|a[p],o)}else o=new A.a0((r&32767)<<16|s.getUint16(o,!0),b+4)
return o},
m6(a,b,c){var s,r,q
if(c){if(b>32767)throw A.c(B.aO)
if(b>=128)a.bN((B.a.l(b,8)|128)>>>0)
a.bN(b&255)}else{s=b<32768
r=s?2:4
q=new DataView(new ArrayBuffer(r))
if(s)q.setUint16(0,b,!0)
else{q.setUint16(0,(B.a.l(b,16)|32768)>>>0,!0)
q.setUint16(2,b&65535,!0)}a.n(0,J.hg(B.W.gN(q)))}},
oL(a0,a1){var s,r,q,p,o,n,m,l,k,j=A.i(a0,0,null),i=j.getUint16(2,!0),h=j.getUint32(16,!0),g=j.getUint32(20,!0),f=j.getUint32(24,!0),e=(h&256)!==0,d=new Uint8Array(A.S(A.v(a0,0,g))),c=A.i(d,0,null),b=t.a,a=new A.cf(A.j([],b))
for(s=c.$flags|0,r=0;r<a1.length;++r){q=a.gk(0)
s&2&&A.b(c,11)
c.setUint32(i+r*4,q,!0)
if(!(r<a1.length))return A.a(a1,r)
p=a1[r]
q=p.length
A.m6(a,q,e)
if(e){o=B.m.F(p)
A.m6(a,o.length,!0)
a.n(0,o)
a.bN(0)}else{o=new DataView(new ArrayBuffer(q*2+2))
for(n=0;n<q;++n)o.setUint16(n*2,p.charCodeAt(n),!0)
a.n(0,J.hg(B.W.gN(o)))}}while(B.a.v(a.gk(0),4)!==0)a.bN(0)
m=a.bu()
q=f===0
if(q)l=new Uint8Array(0)
else l=A.v(a0,f,null)
k=m.length
s&2&&A.b(c,11)
c.setUint32(4,d.length+k+l.length,!0)
c.setUint32(16,(h&4294967294)>>>0,!0)
c.setUint32(24,q?0:g+k,!0)
b=new A.cf(A.j([],b))
b.n(0,d)
b.n(0,m)
b.n(0,l)
return b.bu()},
hl:function hl(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ho:function ho(){},
hp:function hp(){},
hq:function hq(){},
hn:function hn(a){this.a=a},
hr:function hr(a){this.a=a},
hm:function hm(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
aa:function aa(a,b){this.a=a
this.b=b},
a9:function a9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jW(a){var s,r,q,p=A.j([],t.t)
for(s=a.length,r=0;r<s;r=q){q=r+2
p.push(A.hb(B.h.a9(a,r,q),null,16))}return new Uint8Array(A.S(p))},
jV(a,b,c){var s,r,q,p
if(b<0||b+c.length>a.length)return!1
for(s=c.length,r=a.length,q=0;q<s;++q){p=b+q
if(!(p>=0&&p<r))return A.a(a,p)
if(a[p]!==c[q])return!1}return!0},
rp(a,b){var s,r,q,p,o,n
for(s=a.length,r=b.length,q=r===0,p=0,o=0;o<s;){if(q)A.f(A.cz())
if(0>=r)return A.a(b,0)
o=B.c.eV(a,b[0],o)
if(o<0)return p
if(A.jV(a,o,b)){++p
n=p>1}else n=!1
if(n)return p;++o}return p},
tS(a,b){var s,r,q,p,o,n,m,l,k,j="unsupportedApk",i=A.j([],t.ba),h=new A.jb(a,A.i(a,0,null),b,i)
h.fB(a,b)
s=A.bg(B.p.F(a).a)
i=a.length
q=h.f
p=0
for(;;){if(!(p<4)){r=null
break}o=B.cH[p]
n=!1
if(o.b===b)if(o.c===i)if(o.f===q)n=o.d===s||o.e===s
if(n){r=o
break}++p}if(r==null)throw A.c(A.bj(j,"Unsupported libSrc.so ("+b+", SHA256 "+s+")"))
i=r.e
q=h.d
q===$&&A.d()
m=A.jW(q?"4aac8e520b0180522a0da072e8830039281540f9eb230039ea1302b8e00314aa":"47f26250c0f26900cdf811002868436908208df8040028460321012298472968")
l=A.jW(q?"0a008052":"40f20000")
if(s===i)B.c.G(m,0,l.length,l)
q=r.r
if(!h.iv(q,m.length)||!A.jV(a,q,m)||A.rp(a,m)!==1)throw A.c(A.bj(j,"Unexpected native target: "+r.a+"/"+b))
k=new Uint8Array(A.S(a))
B.c.G(k,q,q+l.length,l)
if(A.bg(B.p.F(k).a)!==i)throw A.c(A.bj(j,"Native patch verification failed: "+r.a+"/"+b))
return new A.hs(k,r.a)},
hs:function hs(a,b){this.a=a
this.b=b},
cj:function cj(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
jb:function jb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=$
_.e=d
_.f=""},
jc:function jc(){},
jd:function jd(a,b){this.a=a
this.b=b},
tI(a){var s,r,q=A.mW(a)
A.i(a,4,8).getUint32(0,!0)
s=q.d
r=A.V(s)
return new A.hi(A.kT(new A.bq(new A.aw(s,r.h("A(1)").a(new A.kn()),r.h("aw<1>")),r.h("@(1)").a(new A.ko()),r.h("bq<1,@>")),t.N))},
tR(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null
a7.$2(0,"\u8bfb\u53d6 dynamic \u8d44\u6e90\u7d22\u5f15")
s=A.mW(a5)
r=t.v
q=A.aA(t.N,r)
for(p=s.d,o=A.V(p),n=o.h("A(1)").a(new A.ks()),p=B.b.gC(p),o=new A.ce(p,n,o.h("ce<1>"));o.q();){n=p.gB()
q.i(0,n.a.toUpperCase(),n)}m=A.aA(r,t.p)
for(r=new A.ap(a6,A.p(a6).h("ap<1,2>")).gC(0);r.q();){l=r.d
p=l.a
k=q.u(0,A.ri(p))
if(k==null)throw A.c(A.t("dynamic \u4e2d\u4e0d\u5b58\u5728\u5173\u5361\u69fd\u4f4d\uff1a"+p,a4,a4))
if(m.az(k))throw A.c(A.t("\u91cd\u590d\u7684\u5173\u5361\u69fd\u4f4d\uff1a"+p,a4,a4))
o=l.b
if(o.length===0)throw A.c(A.t("\u5173\u5361 RTON \u5185\u5bb9\u4e3a\u7a7a\uff1a"+p,a4,a4))
m.i(0,k,o)}if(m.a===0){a7.$2(1,"\u65e0\u9700\u66ff\u6362\u5173\u5361")
return a5}a7.$2(0.1,"\u89e3\u538b Packages \u8d44\u6e90")
r=s.f
j=new Uint8Array(A.S(B.c.aE(s.c,0,r)))
i=A.rD(s,m,j)
if(i==null){a7.$2(1,"\u5173\u5361\u5185\u5bb9\u4e0e\u539f\u8d44\u6e90\u4e00\u81f4")
return a5}a7.$2(0.4,"\u538b\u7f29 Packages \u8d44\u6e90")
q=s.e
if(q===258)h=new A.il(3,a4).ip(i,!0)
else if((q&2)!==0){t.L.a(i)
q=i.length
g=A.dG(B.E,q<32768?q+64:a4)
B.aG.is(A.dp(i,B.l,a4,a4),g,a4,!1,15)
h=g.aK()}else h=i
q=h.length
f=B.a.p(q+4095,4096)*4096
p=j.length
e=p+f
o=s.b
n=o.d
d=e-n
A.k3(j,28,f)
c=i.length
A.k3(j,32,c)
A.k3(j,40,e)
a7.$2(0.85,"\u66f4\u65b0 RSB \u957f\u5ea6\u4e0e\u504f\u79fb")
b=a5.length+d
g=new Uint8Array(b)
a=o.c
B.c.G(g,0,a,a5)
p=a+p
B.c.G(g,a,p,j)
B.c.G(g,p,p+q,h)
B.c.E(g,a+e,b,a5,a+n)
for(q=s.a,p=q.length,n=e>4294967295,b=c>4294967295,a0=0;a0<q.length;q.length===p||(0,A.aT)(q),++a0){a1=q[a0]
if(a1===o){a2=a1.b
a3=a2+132
if(n)A.f(B.y)
a3=A.i(g,a3,a3+4)
a3.$flags&2&&A.b(a3,11)
a3.setUint32(0,e,!0)
B.c.E(g,a2+140,a2+196,j,16)
a2+=160
if(b)A.f(B.y)
a2=A.i(g,a2,a2+4)
a2.$flags&2&&A.b(a2,11)
a2.setUint32(0,c,!0)}else{a2=a1.c
if(a2>a){a3=a1.b+128
a2+=d
if(a2<0||a2>4294967295)A.f(B.y)
a3=A.i(g,a3,a3+4)
a3.$flags&2&&A.b(a3,11)
a3.setUint32(0,a2,!0)}}}A.k3(g,s.x+128,r+c)
a7.$2(1,"dynamic \u5173\u5361\u66ff\u6362\u5b8c\u6210")
return g},
ri(a){var s=A.eq(a,"\\","/").toUpperCase()
if(!B.h.W(s,"/"))return"PACKAGES/LEVELS/"+s
return s},
rD(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=4096,a1={},a2=a4.f,a3=A.v(a4.c,a2,a2+a4.r)
a1.a=null
a2=a4.e
if(a2===258){s=A.th(a3)
A.rE(a3,s,a3.length,"Zstandard \u5bf9\u9f50\u586b\u5145")
a2=a4.w
r=a1.a=new A.ih(134217728,null).cV(A.v(a3,0,s),a2,!0)
q=r
r=a2
a2=q}else{r=a4.w
if((a2&2)!==0){p=new A.i8().cV(a3,r,!0)
a1.a=p
a2=p}else{p=A.v(a3,0,r)
a1.a=p
a2=p}}if(a2.length!==r)throw A.c(B.b_)
a2=A.p(a5).h("aI<1>")
r=a2.h("aw<k.E>")
o=A.b0(new A.aw(new A.aI(a5,a2),a2.h("A(k.E)").a(new A.k4(a1,a5)),r),r.h("k.E"))
B.b.bj(o,new A.k5())
a2=o.length
if(a2===0)return null
n=a1.a.length
for(m=0;r=o.length,m<r;o.length===a2||(0,A.aT)(o),++m){l=o[m]
n+=B.a.p(a5.u(0,l).length+4095,a0)*4096-B.a.p(l.d+4095,a0)*4096}A.nh(n)
k=new Uint8Array(n)
for(j=0,i=0,m=0;m<o.length;o.length===r||(0,A.aT)(o),++m){l=o[m]
a2=l.c
B.c.E(k,i,i+a2-j,a1.a,j)
i+=a2-j
h=a5.u(0,l)
g=h.length
B.c.G(k,i,i+g,h)
i+=B.a.p(g+4095,a0)*4096
j=a2+B.a.p(l.d+4095,a0)*4096}B.c.E(k,i,n,a1.a,j)
for(a2=a4.d,r=a2.length,m=0;m<a2.length;a2.length===r||(0,A.aT)(a2),++m){l=a2[m]
g=l.c
f=0
e=0
for(;;){d=o.length
if(!(e<d&&o[e].c<g))break
c=e+1
if(!(e<d))return A.a(o,e)
b=o[e]
f+=B.a.p(a5.u(0,b).length+4095,a0)*4096-B.a.p(b.d+4095,a0)*4096
e=c}d=l.e
a=d+4
g+=f
if(g<0||g>4294967295)A.f(B.y)
a=A.i(a6,a,a+4)
a.$flags&2&&A.b(a,11)
a.setUint32(0,g,!0)
if(a5.az(l)){g=d+8
d=a5.u(0,l).length
if(d>4294967295)A.f(B.y)
g=A.i(a6,g,g+4)
g.$flags&2&&A.b(g,11)
g.setUint32(0,d,!0)}}return k},
rP(a,b,c){var s,r,q,p,o=c.length
if(o!==b.d)return!1
for(s=b.c,r=a.length,q=0;q<o;++q){p=s+q
if(!(p<r))return A.a(a,p)
if(a[p]!==c[q])return!1}return!0},
mW(b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1=4096
A.cm(b2,0,108,"RSB \u5934")
if(A.i(b2,0,4).getUint32(0,!0)!==1920164401)throw A.c(B.bU)
s=A.i(b2,4,8).getUint32(0,!0)
if(s!==3&&s!==4)throw A.c(A.t("\u4e0d\u652f\u6301 RSB \u7248\u672c "+s,b0,b0))
r=A.i(b2,40,44).getUint32(0,!0)
q=A.i(b2,44,48).getUint32(0,!0)
p=A.i(b2,48,52).getUint32(0,!0)
if(r===0||p<204)throw A.c(B.aN)
o=r*p
A.cm(b2,q,o,"RSB RSG \u8868")
n=A.j([],t.gI)
for(m=b2.length,l=0;l<r;++l){k=q+l*p
j=k+128
i=A.i(b2,j,j+4).getUint32(0,!0)
j=k+132
h=A.i(b2,j,j+4).getUint32(0,!0)
j=i+h>m
if(j)A.f(A.t("RSG \u6570\u636e \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",b0,b0))
if(B.a.v(i,b1)!==0||B.a.v(h,b1)!==0||h<4096)throw A.c(B.b8)
B.b.n(n,new A.aO(A.ns(b2,k),k,i,h))}m=A.b0(n,t.x)
B.b.bj(m,new A.j2())
if(q+o>B.b.gcZ(m).c)throw A.c(B.bB)
for(o=m.length,l=1;l<o;++l){j=m[l-1]
if(j.c+j.d>m[l].c)throw A.c(B.aP)}g=new A.aw(n,t.fp.a(new A.j3()),t.gY)
if(g.gk(0)!==1)throw A.c(B.ba)
f=g.gaT(0)
o=f.c
e=A.v(b2,o,o+f.d)
if(A.i(e,0,4).getUint32(0,!0)===1920165744)o=A.i(e,4,8).getUint32(0,!0)!==3&&A.i(e,4,8).getUint32(0,!0)!==4
else o=!0
if(o)throw A.c(B.bY)
d=A.i(e,16,20).getUint32(0,!0)
if(d!==258)o=d>3
else o=!1
if(o)throw A.c(A.t("\u4e0d\u652f\u6301 Packages \u538b\u7f29\u6807\u5fd7 0x"+B.a.ad(d,16),b0,b0))
if(A.i(e,44,48).getUint32(0,!0)!==0||A.i(e,48,52).getUint32(0,!0)!==0)throw A.c(B.aL)
c=A.i(e,24,28).getUint32(0,!0)
b=A.i(e,28,32).getUint32(0,!0)
a=A.i(e,32,36).getUint32(0,!0)
A.cm(e,c,b,"Packages \u538b\u7f29\u6570\u636e")
o=!0
if(c>=80)if(B.a.v(c,b1)===0)if(B.a.v(b,b1)===0)if(B.a.v(a,b1)===0)if(c+b===e.length)o=d<2&&a>b
if(o)throw A.c(B.cv)
a0=A.ry(e,c)
o=A.b0(a0,t.v)
B.b.bj(o,new A.j4())
for(j=o.length,a1=0,a2=0;a2<j;++a2){a3=o[a2]
if(a3.b===0){a4=a3.c
a4=B.a.v(a4,b1)!==0||a4<a1||a4+B.a.p(a3.d+4095,b1)*4096>a}else a4=!0
if(a4)throw A.c(A.t("\u65e0\u6548\u7684 Packages \u6587\u4ef6\u6570\u636e\uff1a"+a3.a,b0,b0))
a1=a3.c+B.a.p(a3.d+4095,b1)*4096}a5=A.i(b2,72,76).getUint32(0,!0)
a6=A.i(b2,76,80).getUint32(0,!0)
a7=A.i(b2,80,84).getUint32(0,!0)
if(a7<136)throw A.c(B.bk)
o=a5*a7
A.cm(b2,a6,o,"RSB AutoPool \u8868")
if(a6+o>B.b.gcZ(m).c)throw A.c(B.cw)
a8=A.j([],t.t)
for(l=0;l<a5;++l){a9=a6+l*a7
if(A.ns(b2,a9).toUpperCase()==="PACKAGES_AUTOPOOL")B.b.n(a8,a9)}if(a8.length===1){o=B.b.gaT(a8)+128
o=A.i(b2,o,o+4).getUint32(0,!0)!==c+a}else o=!0
if(o)throw A.c(B.cm)
return new A.j1(n,f,e,a0,d,c,b,a,B.b.gaT(a8))},
ry(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.i(a2,76,80).getUint32(0,!0),a1=A.i(a2,72,76).getUint32(0,!0)
A.cm(a2,a0,a1,"Packages \u8def\u5f84\u7d22\u5f15")
if(a0<80||a0+a1>a3||B.a.v(a1,4)!==0)throw A.c(B.bl)
s=t.N
r=A.aA(s,t.S)
q=A.j([],t.cs)
p=A.cF(s)
for(s=r.$ti.h("aI<1>"),o=s.h("k.E"),n=0;n<a1;){m=A.b0(new A.aI(r,s),o)
l=m.length
k=""
j=0
for(;j<m.length;m.length===l||(0,A.aT)(m),++j){i=m[j]
h=r.u(0,i)
h.toString
if(h<n)r.f6(0,i)
else k=i}for(;;n=g){g=n+4
if(g>a1)throw A.c(B.bs)
m=a0+n
f=A.i(a2,m,m+4).getUint32(0,!0)
e=f&255
d=(f>>>8)*4
if(d!==0){if(d<g||d>=a1)throw A.c(B.bH)
r.i(0,k,d)}if(e===0){n=g
break}k+=A.R(e)}if(n+12>a1)throw A.c(B.bt)
c=a0+n
m=c+4
b=A.i(a2,c,m).getUint32(0,!0)
a=A.eq(k,"\\","/")
if(!p.n(0,a.toUpperCase()))throw A.c(A.t("\u91cd\u590d\u7684 Packages \u6587\u4ef6\u8def\u5f84\uff1a"+a,null,null))
l=c+8
B.b.n(q,new A.aN(a,b,A.i(a2,m,m+4).getUint32(0,!0),A.i(a2,l,l+4).getUint32(0,!0),c))
n+=12+(b===1?20:0)}if(n!==a1)throw A.c(B.bm)
return q},
th(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Zstandard \u5e27\u5934",e=null
A.cm(a,0,5,f)
if(A.i(a,0,4).getUint32(0,!0)!==4247762216)throw A.c(B.c8)
s=a.length
if(4>=s)return A.a(a,4)
r=a[4]
if((r&24)!==0)throw A.c(B.bq)
q=(r&32)!==0
p=r>>>6
o=B.U[r&3]
if(p===0)n=q?1:0
else{if(!(p<4))return A.a(B.a7,p)
n=B.a7[p]}m=5+(q?0:1)+o+n
A.cm(a,0,m,f)
for(;;){if(m>=0)l=m+3>s
else l=!0
if(l)A.f(A.t("Zstandard \u5757\u5934 \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",e,e))
if(!(m>=0&&m<s))return A.a(a,m)
l=a[m]
k=m+1
if(!(k<s))return A.a(a,k)
k=a[k]
j=m+2
if(!(j<s))return A.a(a,j)
i=l|k<<8|a[j]<<16
h=i>>>1&3
if(h===3)throw A.c(B.c1)
m+=3
g=h===1?1:i>>>3
l=m+g>s
if(l)A.f(A.t("Zstandard \u5757 \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",e,e))
m+=g
if((i&1)!==0)break}if((r&4)!==0)m+=4
A.cm(a,0,m,"Zstandard \u5e27\u6821\u9a8c\u548c")
return m},
rE(a,b,c,d){var s,r
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.a(a,r)
if(a[r]!==0)throw A.c(A.t(d+" \u4e0d\u662f\u5168\u96f6",null,null))}},
k3(a,b,c){var s
A.nh(c)
s=A.i(a,b,b+4)
s.$flags&2&&A.b(s,11)
s.setUint32(0,c,!0)},
nh(a){if(a<0||a>4294967295)throw A.c(B.y)},
cm(a,b,c,d){var s=b+c>a.length
if(s)throw A.c(A.t(d+" \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",null,null))},
ns(a,b){var s,r=b+128,q=a.length,p=b
for(;;){if(p<r){if(!(p<q))return A.a(a,p)
s=a[p]!==0}else s=!1
if(!s)break;++p}if(p===r)throw A.c(B.b4)
return A.bu(A.v(a,b,p),0,null)},
hi:function hi(a){this.e=a},
kn:function kn(){},
ko:function ko(){},
ks:function ks(){},
k4:function k4(a,b){this.a=a
this.b=b},
k5:function k5(){},
j1:function j1(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
j2:function j2(){},
j3:function j3(){},
j4:function j4(){},
aO:function aO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aN:function aN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
C(a){var s,r,q=new A.cf(A.j([],t.a))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.aT)(a),++r)q.n(0,a[r])
return q.bu()},
ac(a){var s,r
if(a<0||a>=4294967295)throw A.c(B.ch)
s=new Uint8Array(4)
r=J.es(B.c.gN(s))
r.$flags&2&&A.b(r,11)
r.setUint32(0,a,!0)
return s},
ah(a,b){var s,r=b.length,q=t.t,p=A.j([],q),o=r
do{B.b.d_(p,0,o&255)
o=o/256|0}while(o!==0)
s=A.j([a],q)
if(r<128)q=A.j([r],q)
else{q=A.j([(p.length|128)>>>0],q)
B.b.aX(q,p)}return A.C(A.j([s,q,b],t.q))},
jY(a){var s,r,q,p,o
if(a.a)throw A.c(A.D("DER integer must be positive",null))
s=a.ad(0,16)
if((s.length&1)===1)s="0"+s
r=A.j([],t.t)
for(q=s.length,p=0;p<q;p=o){o=p+2
r.push(A.hb(B.h.a9(s,p,o),null,16))}if((B.b.gcZ(r)&128)!==0)B.b.d_(r,0,0)
return A.ah(2,r)},
k_(a){var s,r,q,p,o,n,m=t.bt,l=A.b0(new A.aJ(A.j(a.split("."),t.s),t.e4.a(A.tq()),m),m.h("a5.E"))
m=l.length
if(0>=m)return A.a(l,0)
s=l[0]
if(1>=m)return A.a(l,1)
m=t.t
s=A.j([40*s+l[1]],m)
B.b.aX(s,A.cc(l,2,null,A.V(l).c))
r=A.j([],m)
for(q=s.length,p=0;p<s.length;s.length===q||(0,A.aT)(s),++p){o=s[p]
n=A.j([o&127],m)
o=B.a.p(o,128)
while(o>0){B.b.d_(n,0,o&127|128)
o=B.a.p(o,128)}B.b.aX(r,n)}return A.ah(6,r)},
lo(a){var s=t.t,r=t.q
return A.ah(48,A.C(A.j([A.ah(48,A.C(A.j([A.k_("1.2.840.113549.1.1.1"),A.j([5,0],s)],r))),A.ah(3,A.C(A.j([A.j([0],s),A.ah(48,A.C(A.j([A.jY(a.a),A.jY(a.b)],r)))],r)))],r)))},
nv(a,b){var s,r,q,p,o=A.mw(A.i0(),"0609608648016503040201")
o.bs(!0,new A.dI(b,t.eZ))
s=o.d
s===$&&A.d()
if(!s)A.f(A.aq("Signer was not initialised for signature generation"))
r=new Uint8Array(32)
s=o.b
s.a5()
s.ae(a,0,a.length)
s.bR(r,0)
a=o.dV(r)
s=o.a
q=s.gaH()
p=new Uint8Array(q)
return B.c.aE(p,0,s.bt(a,0,a.length,p,0))},
oM(a,b){var s,r,q,p,o,n,m,l=$.kx(),k=J.cA(16,t.N)
for(s=0;s<16;++s)k[s]=B.h.da(B.a.ad(l.f3(256),16),2,"0")
r=A.mV(B.b.bX(k),16).D(0,$.ad())
q=t.t
p=t.q
o=A.ah(48,A.C(A.j([A.k_("1.2.840.113549.1.1.11"),A.j([5,0],q)],p)))
n=A.ah(48,A.C(A.j([A.ah(49,A.ah(48,A.C(A.j([A.k_("2.5.4.3"),A.ah(12,B.m.F("C-Editor Local APK"))],p))))],p)))
m=A.ah(48,A.C(A.j([A.ah(160,A.jY($.lS())),A.jY(r),o,n,A.ah(48,A.C(A.j([A.ah(24,B.D.F("20200101000000Z")),A.ah(24,B.D.F("21200101000000Z"))],p))),n,A.lo(b)],p)))
return new A.d4(a,b,A.ah(48,A.C(A.j([m,o,A.ah(3,A.C(A.j([A.j([0],q),A.nv(m,a)],p)))],p))))},
m7(a){var s,r,q,p,o,n,m
if(!J.X(a.u(0,"version"),1))throw A.c(B.bO)
s=new A.ht(a)
r=s.$1("n")
q=s.$1("e")
p=A.nC(r,q,s.$1("d"),s.$1("p"),s.$1("q"))
o=a.u(0,"certificateDer")
if(typeof o!="string"||o.length>24e3)throw A.c(B.bP)
n=B.Z.F(o)
m=new A.bO(r,q)
A.nB(n,m)
return new A.d4(p,m,n)},
nC(a,b,c,d,e){var s,r,q,p,o,n,m,l=B.a.p(a.gA(0),2),k=!0
if(a.J(0,$.a6())>0)if(a.gA(0)>=2048)if(a.gA(0)<=4096){s=b.J(0,A.cN(65537))
if(s===0){s=$.ad()
if(c.J(0,s)>0)if(c.J(0,a)<0)if(d.J(0,s)>0)if(e.J(0,s)>0){s=d.J(0,e)
if(s!==0)if(!d.geX(0))if(!e.geX(0)){s=l-1
if(d.gA(0)>=s){r=l+2
if(d.gA(0)<=r)if(e.gA(0)>=s)if(e.gA(0)<=r){k=d.a0(0,e).J(0,a)
k=k!==0}}}}}}if(k)throw A.c(B.c4)
k=$.ad()
q=d.a8(0,k)
p=e.a8(0,k)
o=q.a0(0,p)
n=q.P(0,q.ff(0,p)).a0(0,p)
s=c.a0(0,b).v(0,n).J(0,k)
if(s!==0)throw A.c(B.b9)
s=b.d8(0,o)
r=new A.bb(d,e,a,s)
m=d.a0(0,e).J(0,a)
if(m!==0)A.f(A.b_("modulus inconsistent with RSA p and q",null,null))
r.e=s.d8(0,d.a8(0,k).a0(0,e.a8(0,k)))
return r},
nt(a,b,c){var s,r,q,p,o,n,m,l=b+2
if(l>c)throw A.c(B.a6)
s=a.length
if(!(b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
p=a[q]
if(p>=128){o=p&127
q=!0
if(o!==0)if(o<=4)if(l+o<=c){if(!(l<s))return A.a(a,l)
q=a[l]===0}if(q)throw A.c(B.bo)
for(p=0,n=0;n<o;++n,l=m){m=l+1
if(!(l<s))return A.a(a,l)
p=p*256+a[l]}if(p<128)throw A.c(B.c_)}s=l+p
if(s>c)throw A.c(B.a6)
return new A.fH(a,r,b,l,s)},
ni(a,b){var s,r,q=a.length,p=b.length
if(q!==p)return!1
for(s=0;s<q;++s){r=a[s]
if(!(s<p))return A.a(b,s)
if(r!==b[s])return!1}return!0},
nB(a,b){var s,r,q,p,o,n=a.length,m=A.nt(a,0,n)
if(m.b!==48||m.e!==n)throw A.c(B.bM)
s=m.eN()
n=s.length
r=!0
if(n===3){if(0>=n)return A.a(s,0)
if(s[0].b===48){if(2>=n)return A.a(s,2)
r=s[2].b!==3}}if(r)throw A.c(B.c7)
if(0>=n)return A.a(s,0)
q=s[0].eN()
n=q.length
if(n!==0){if(0>=n)return A.a(q,0)
r=q[0].b===160}else r=!1
p=r?6:5
if(n>p){if(!(p<n))return A.a(q,p)
n=q[p]
n=!A.ni(A.v(n.a,n.c,n.e),A.lo(b))}else n=!0
if(n)throw A.c(B.ce)
if(1>=s.length)return A.a(s,1)
n=s[1]
r=!0
if(A.ni(A.v(n.a,n.c,n.e),A.ah(48,A.C(A.j([A.k_("1.2.840.113549.1.1.11"),A.j([5,0],t.t)],t.q))))){if(2>=s.length)return A.a(s,2)
n=s[2]
if(A.v(n.a,n.d,n.e).length!==0){if(2>=s.length)return A.a(s,2)
n=s[2]
n=A.v(n.a,n.d,n.e)
if(0>=n.length)return A.a(n,0)
n=n[0]!==0}else n=r}else n=r
if(n)throw A.c(B.co)
o=A.mw(A.i0(),"0609608648016503040201")
o.bs(!1,new A.dJ(b,t.bL))
if(0>=s.length)return A.a(s,0)
n=s[0]
n=A.v(n.a,n.c,n.e)
if(2>=s.length)return A.a(s,2)
r=s[2]
if(!o.j0(n,new A.fl(A.v(A.v(r.a,r.d,r.e),1,null))))throw A.c(B.cb)},
bh(a,b,c,d){return A.tW(a,b,c,d)},
tW(b2,b3,b4,b5){var s=0,r=A.K(t.H),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bh=A.L(function(b6,b7){if(b6===1)return A.H(b7,r)
for(;;)switch(s){case 0:b0={}
A.cW(b4)
s=2
return A.l(A.c0(b2),$async$bh)
case 2:q=b7
p=q.f
s=3
return A.l(A.aE(b2,q.a,q.b),$async$bh)
case 3:o=b7
n=new Uint8Array(A.S(q.e))
m=A.i(n,0,null)
m.$flags&2&&A.b(m,11)
m.setUint32(16,p,!0)
m=B.a.p(p+1048576-1,1048576)
l=o.length
k=B.a.p(l+1048576-1,1048576)
j=n.length
i=B.a.p(j+1048576-1,1048576)
h=A.i0()
g=t.t
h.ae(new Uint8Array(A.S(A.j([90],g))),0,1)
h.ae(A.ac(m+k+i),0,4)
b0.a=0
f=new A.kv(b0,h,b5,p+l+j)
e=0
case 4:if(!(e<p)){s=6
break}b1=f
s=7
return A.l(A.aE(b2,e,Math.min(1048576,p-e)),$async$bh)
case 7:b1.$1(b7)
case 5:e+=1048576
s=4
break
case 6:for(m=[o,n],d=0;d<2;++d){c=m[d]
for(k=c.length,e=0;e<k;e=b){b=e+1048576
f.$1(A.v(c,e,Math.min(b,k)))}}a=new Uint8Array(32)
h.bR(a,0)
m=t.q
k=A.C(A.j([A.ac(259),A.C(A.j([A.ac(32),a],m))],m))
k=A.C(A.j([A.ac(k.length),k],m))
k=A.C(A.j([A.ac(k.length),k],m))
i=b3.c
i=A.C(A.j([A.ac(i.length),i],m))
i=A.C(A.j([A.ac(i.length),i],m))
g=A.j([],g)
a0=A.C(A.j([k,i,A.C(A.j([A.ac(g.length),g],m))],m))
a1=A.nv(a0,b3.a)
g=A.C(A.j([A.ac(a0.length),a0],m))
i=A.C(A.j([A.ac(259),A.C(A.j([A.ac(a1.length),a1],m))],m))
i=A.C(A.j([A.ac(i.length),i],m))
i=A.C(A.j([A.ac(i.length),i],m))
k=A.lo(b3.b)
a2=A.C(A.j([g,i,A.C(A.j([A.ac(k.length),k],m))],m))
k=A.C(A.j([A.ac(a2.length),a2],m))
a3=A.C(A.j([A.ac(k.length),k],m))
k=A.ac(4+a3.length)
a4=A.C(A.j([A.C(A.j([k,new Uint8Array(4)],m)),A.ac(1896449818),a3],m))
a5=a4.length+24
k=A.ac(a5)
k=A.C(A.j([k,new Uint8Array(4)],m))
i=A.ac(a5)
a6=A.C(A.j([k,a4,A.C(A.j([i,new Uint8Array(4)],m)),B.D.F("APK Sig Block 42")],m))
a7=p+a6.length
m=a7+l
a8=m+j
if(a8>=4294967295)throw A.c(B.bE)
a9=new Uint8Array(A.S(n))
l=A.i(a9,0,null)
l.$flags&2&&A.b(l,11)
l.setUint32(16,a7,!0)
A.cW(b4)
s=8
return A.l(b2.aJ(p,a6),$async$bh)
case 8:s=9
return A.l(b2.aJ(a7,o),$async$bh)
case 9:s=10
return A.l(b2.aJ(m,a9),$async$bh)
case 10:s=11
return A.l(b2.bi(0,a8),$async$bh)
case 11:s=12
return A.l(b2.R(),$async$bh)
case 12:b5.$2(1,"APK v2 \u7b7e\u540d\u5b8c\u6210")
return A.I(null,r)}})
return A.J($async$bh,r)},
d4:function d4(a,b,c){this.a=a
this.b=b
this.c=c},
ht:function ht(a){this.a=a},
fH:function fH(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kv:function kv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oN(a,b,c){return new A.d5(b,c,a)},
tw(a,b){var s,r,q,p,o,n
if(a<0)throw A.c(A.b_(a,null,null))
s=a+67108864
for(r=b.length,q=0;q<r;++q){p=b[q]
o=p.a
n=p.b
if(o<0||n<0)throw A.c(A.D("APK member byte counts must be nonnegative",null))
s+=n-o}return s<67108864?67108864:s},
d6:function d6(a,b,c){this.a=a
this.b=b
this.c=c},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
cu:function cu(a){this.b=a},
en(a){var s=0,r=A.K(t.m),q,p,o,n
var $async$en=A.L(function(b,c){if(b===1)return A.H(c,r)
for(;;)switch(s){case 0:p=t.m
o=A
n=A
s=3
return A.l(A.Q(A.q(a.getDirectory()),p),$async$en)
case 3:q=o.Q(n.q(c.getDirectoryHandle("c_editor_apk_testing",{create:!0})),p)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$en,r)},
h8(a){var s=0,r=A.K(t.m),q,p,o
var $async$h8=A.L(function(b,c){if(b===1)return A.H(c,r)
for(;;)switch(s){case 0:p=A
o=A
s=3
return A.l(A.en(a),$async$h8)
case 3:q=p.Q(o.q(c.getDirectoryHandle("jobs",{create:!0})),t.m)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$h8,r)},
cZ(a,b){return A.tU(a,b)},
tU(a,b){var s=0,r=A.K(t.H),q,p=2,o=[],n,m,l,k,j,i,h
var $async$cZ=A.L(function(c,d){if(c===1){o.push(d)
s=p}for(;;)switch(s){case 0:i=A.bs("^job_[a-zA-Z0-9_]+$",!0)
if(!i.b.test(b)){s=1
break}n=0
i=t.H
l=t.X
case 3:k=n
if(typeof k!=="number"){q=k.dq()
s=1
break}if(!(k<8)){s=4
break}p=6
s=9
return A.l(A.h8(a),$async$cZ)
case 9:m=d
s=10
return A.l(A.Q(A.q(m.removeEntry(b,{recursive:!0})),l),$async$cZ)
case 10:s=1
break
p=2
s=8
break
case 6:p=5
h=o.pop()
if(J.X(n,7)){s=1
break}k=n
if(typeof k!=="number"){q=k.D()
s=1
break}s=11
return A.l(A.mh(new A.bl(1000*(50*(k+1))),i),$async$cZ)
case 11:s=8
break
case 5:s=2
break
case 8:k=n
if(typeof k!=="number"){q=k.D()
s=1
break}n=k+1
s=3
break
case 4:case 1:return A.I(q,r)
case 2:return A.H(o.at(-1),r)}})
return A.J($async$cZ,r)},
d2:function d2(a){this.a=a},
d3:function d3(a){this.a=a
this.b=!1},
em(a){return A.ti(a)},
ti(a){var s=0,r=A.K(t.m),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e
var $async$em=A.L(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("createSyncAccessHandle" in a))throw A.c(B.w)
k=new A.i2()
$.lN()
j=$.kZ.$0()
k.a=j
k.b=null
n=k
j=t.H,i=t.m
case 3:p=6
s=9
return A.l(A.Q(A.q(a.createSyncAccessHandle()),i),$async$em)
case 9:h=c
q=h
s=1
break
p=2
s=8
break
case 6:p=5
e=o.pop()
m=A.ao(e)
l=!1
try{l=A.z(A.q(m).name)==="NoModificationAllowedError"}catch(d){}if(!l||n.gik()>=3000)throw e
s=10
return A.l(A.mh(B.aI,j),$async$em)
case 10:s=8
break
case 5:s=2
break
case 8:s=3
break
case 4:case 1:return A.I(q,r)
case 2:return A.H(o.at(-1),r)}})
return A.J($async$em,r)},
rx(a){var s,r,q,p,o,n,m,l="counters",k="nextIndex"
if(a.length===0)return A.aA(t.N,t.W)
s=B.r.cT(B.P.bp(a),null)
if(!(s instanceof A.T)||!J.X(s.u(0,"version"),1)||!(s.u(0,l) instanceof A.T))throw A.c(B.bn)
r=A.aA(t.N,t.W)
for(q=t.eO.a(s.u(0,l)).geU(),q=q.gC(q);q.q();){p=q.gB()
o=p.b
p=p.a
if(typeof p!="string"||!(o instanceof A.T)||typeof o.u(0,"source")!="string"||!A.ej(o.u(0,k)))throw A.c(B.bR)
n=A.z(o.u(0,"source"))
m=A.P(o.u(0,k))
if(B.m.F(n).length>4096||m<1||m>2147483647||A.h9(n,0).toLowerCase()!==p)throw A.c(B.bN)
r.i(0,p,new A.dX(n,m))}return r},
ro(a,b,c){var s,r,q,p,o,n,m,l=A.h9(a,b).toLowerCase(),k=c.az(l)?b+1:b,j=A.bs("^level_test_([1-9][0-9]*)_",!0).bW(l)
if(j==null)s=null
else{r=j.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
s=A.kY(r,null)}if(s==null)return k
for(r=new A.c9(c,c.r,c.e,A.p(c).h("c9<2>")),q=b+1,p=b>0,o=b===s;r.q();){n=r.d
m=n.b
if(m<=s||A.h9(n.a,s).toLowerCase()!==l)continue
m=p&&o?m:q
if(m>k)k=m}return k},
aZ(b5,b6){var s=0,r=A.K(t.N),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$aZ=A.L(function(b7,b8){if(b7===1){o.push(b8)
s=p}for(;;)A:switch(s){case 0:a9=B.b.gd4(A.eq(b6,"\\","/").split("/"))
if(B.m.F(A.z(a9)).length>4096)throw A.c(B.C)
s=3
return A.l(A.en(b5),$async$aZ)
case 3:m=b8
a0=t.m
b3=A
s=5
return A.l(A.Q(A.q(m.getFileHandle("output_names.lock",{create:!0})),a0),$async$aZ)
case 5:s=4
return A.l(b3.em(b8),$async$aZ)
case 4:l=b8
p=6
s=9
return A.l(A.Q(A.q(m.getFileHandle("output_names.json",{create:!0})),a0),$async$aZ)
case 9:k=b8
if(!("createWritable" in k))throw A.c(B.w)
s=10
return A.l(A.Q(A.q(k.getFile()),a0),$async$aZ)
case 10:j=b8
if(A.P(j.size)>1048576)throw A.c(B.C)
i=null
p=12
b3=A
b4=A
s=15
return A.l(A.Q(A.q(j.arrayBuffer()),t.h),$async$aZ)
case 15:i=b3.rx(b4.kV(b8,0,null))
p=6
s=14
break
case 12:p=11
b0=o.pop()
if(A.ao(b0) instanceof A.h)throw A.c(B.C)
else throw b0
s=14
break
case 11:s=6
break
case 14:h=A.h9(a9,0).toLowerCase()
a2=J.c2(i,h)
a3=a2==null?null:a2.b
g=a3==null?0:a3
for(;;){a2=g
if(typeof a2!=="number"){q=a2.dn()
n=[1]
s=7
break A}if(!(a2<=2147483646))break
f=A.ro(a9,g,i)
if(J.X(f,g))break
g=f}a2=g
if(typeof a2!=="number"){q=a2.dm()
n=[1]
s=7
break}if(a2>2147483646)throw A.c(B.C)
e=A.h9(a9,g)
a2=i
a4=J.c2(i,h)
a4=a4==null?null:a4.a
if(a4==null)a4=a9
a5=g
if(typeof a5!=="number"){q=a5.D()
n=[1]
s=7
break}J.hf(a2,h,new A.dX(a4,a5+1))
a5=t.N
d=A.aA(a5,t.gs)
for(a2=i,a2=new A.ap(a2,A.p(a2).h("ap<1,2>")).gC(0),a4=t.K;a2.q();){a6=a2.d
a6.toString
c=a6
a6=c.a
a7=c.b
J.hf(d,a6,A.f9(["source",a7.a,"nextIndex",a7.b],a5,a4))}b=new Uint8Array(A.S(B.m.F(B.r.bS(A.f9(["version",1,"counters",d],a5,a4),null))))
if(J.a4(b)>1048576)throw A.c(B.C)
s=16
return A.l(A.Q(A.q(k.createWritable()),a0),$async$aZ)
case 16:a=b8
p=18
d=t.X
s=21
return A.l(A.Q(A.q(a.write(b)),d),$async$aZ)
case 21:s=22
return A.l(A.Q(A.q(a.close()),d),$async$aZ)
case 22:p=6
s=20
break
case 18:p=17
b1=o.pop()
p=24
s=27
return A.l(A.Q(A.q(a.abort()),t.X),$async$aZ)
case 27:p=17
s=26
break
case 24:p=23
b2=o.pop()
s=26
break
case 23:s=17
break
case 26:throw b1
s=20
break
case 17:s=6
break
case 20:q=e
n=[1]
s=7
break
n.push(8)
s=7
break
case 6:n=[2]
case 7:p=2
l.close()
s=n.pop()
break
case 8:case 1:return A.I(q,r)
case 2:return A.H(o.at(-1),r)}})
return A.J($async$aZ,r)},
dX:function dX(a,b){this.a=a
this.b=b},
lu(a){if(a<0||a>=4294967295)throw A.c(B.a4)},
c0(a){var s=0,r=A.K(t.eh),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
var $async$c0=A.L(function(b,a0){if(b===1)return A.H(a0,r)
for(;;)switch(s){case 0:s=3
return A.l(a.aC(0),$async$c0)
case 3:c=a0
A.lu(c)
if(c<22)throw A.c(B.cn)
p=Math.max(0,c-65557)
s=4
return A.l(A.aE(a,p,c-p),$async$c0)
case 4:o=a0
m=o.length
l=m-22
for(;;){if(!(l>=0)){n=-1
break}if(A.i(o,0,null).getUint32(l,!0)===101010256&&l+22+A.i(o,0,null).getUint16(l+20,!0)===m){n=l
break}--l}if(n<0)throw A.c(B.aX)
k=new Uint8Array(A.S(B.c.b2(o,n)))
j=A.i(k,0,null).getUint16(10,!0)
i=A.i(k,0,null).getUint32(12,!0)
h=A.i(k,0,null).getUint32(16,!0)
if(A.i(k,0,null).getUint16(4,!0)!==0||A.i(k,0,null).getUint16(6,!0)!==0||A.i(k,0,null).getUint16(8,!0)!==j)throw A.c(B.c2)
if(j===65535||i===4294967295||h===4294967295)throw A.c(B.aR)
if(i>67108864||h+i!==p+n)throw A.c(B.br)
s=h>=24?5:7
break
case 5:s=8
return A.l(A.aE(a,h-24,24),$async$c0)
case 8:g=a0
s=B.Y.eR(B.c.b2(g,8),!0)==="APK Sig Block 42"?9:11
break
case 9:f=A.i(g,0,null).getUint32(0,!0)
if(A.i(g,0,null).getUint32(4,!0)!==0||f<24||f+8>h)throw A.c(B.c9)
e=h-f-8
s=12
return A.l(A.aE(a,e,8),$async$c0)
case 12:d=a0
if(A.i(d,0,null).getUint32(0,!0)!==f||A.i(d,0,null).getUint32(4,!0)!==0)throw A.c(B.aS)
s=10
break
case 11:e=h
case 10:s=6
break
case 7:e=h
case 6:q=new A.ex(h,i,j,k,e)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$c0,r)},
nM(a){var s,r=a.toUpperCase()
if(!B.h.aM(r,"META-INF/"))return!1
s=B.h.bA(r,9)
return r==="META-INF/MANIFEST.MF"||B.h.aM(s,"SIG-")||B.b.eH(A.j([".SF",".RSA",".DSA",".EC"],t.s),B.h.giu(r))},
ng(a){var s,r,q,p
for(s=a.length,r=0;r<s;){if(r+4>s){if(B.c.bq(new Uint8Array(a.subarray(r,A.ln(r,null,s))),new A.jR()))return
throw A.c(B.aM)}q=A.i(a,0,null).getUint16(r,!0)
p=A.i(a,0,null).getUint16(r+2,!0)
if(q===1)throw A.c(B.cs)
r+=4+p
if(r>s)throw A.c(B.ck)}},
rl(a){var s,r,q,p,o,n=new A.cf(A.j([],t.a))
for(s=a.length,r=0;q=r+4,q<=s;r=o){p=A.i(a,0,null).getUint16(r,!0)
o=q+A.i(a,0,null).getUint16(r+2,!0)
if(p!==0&&p!==55605)n.n(0,A.v(a,r,o))}return n.bu()},
oO(a,b,c){var s,r,q,p=A.aA(t.N,t.I)
for(s=c.length,r=0;r<s;++r){q=c[r]
p.i(0,q.a,q)}return new A.ew(a,b,c,p)},
d7(a6){var s=0,r=A.K(t.as),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
var $async$d7=A.L(function(a7,a8){if(a7===1)return A.H(a8,r)
for(;;)switch(s){case 0:s=3
return A.l(A.c0(a6),$async$d7)
case 3:a1=a8
s=4
return A.l(A.aE(a6,a1.a,a1.b),$async$d7)
case 4:a2=a8
a3=A.j([],t.e)
a4=A.cF(t.N)
a5=A.cF(t.S)
for(p=a1.d,o=a2.length,n=t.L,m=a1.f,l=0,k=0;k<p;++k,l=h){if(l+46>o||A.i(a2,0,null).getUint32(l,!0)!==33639248)throw A.c(B.bW)
j=46+A.i(a2,0,null).getUint16(l+28,!0)
i=j+A.i(a2,0,null).getUint16(l+30,!0)
h=l+(i+A.i(a2,0,null).getUint16(l+32,!0))
if(h>o)throw A.c(B.cc)
g=A.v(a2,l,h)
f=A.v(g,46,j)
e=A.i(g,0,null).getUint16(8,!0)
if((e&8257)!==0)A.f(B.cl)
if((e&2048)!==0){n.a(f)
d=new A.h2(!1).dS(f,0,null,!0)}else d=B.aC.bp(f)
if(d.length===0||B.h.W(d,"\x00")||!a4.n(0,d))throw A.c(A.t("Invalid or duplicate APK entry: "+d,null,null))
c=A.i(g,0,null).getUint32(24,!0)
b=A.i(g,0,null).getUint32(20,!0)
a=A.i(g,0,null).getUint32(42,!0)
if(c===4294967295||b===4294967295||a===4294967295||A.i(g,0,null).getUint16(34,!0)!==0)throw A.c(B.bG)
if(!a5.n(0,a)||a+30>m)throw A.c(B.cd)
A.ng(A.v(g,j,i))
a0=A.i(g,0,null).getUint16(10,!0)
j=a0===0
if(!j&&a0!==8)throw A.c(A.t("Unsupported APK ZIP compression: "+a0,null,null))
if(j&&c!==b)throw A.c(B.bf)
B.b.n(a3,new A.aF(d,c,b,A.i(g,0,null).getUint32(16,!0),a0,g,f,a,e))}if(l!==o)throw A.c(B.bb)
q=A.oO(a6,a1,A.kT(a3,t.I))
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$d7,r)},
rO(a,b){var s,r,q=a.length,p=b.length
if(q!==p)return!1
for(s=0;s<q;++s){r=a[s]
if(!(s<p))return A.a(b,s)
if(r!==b[s])return!1}return!0},
ex:function ex(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.f=e},
aF:function aF(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
jR:function jR(){},
cR:function cR(a,b,c){this.a=a
this.b=b
this.c=c},
ew:function ew(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hu:function hu(a,b){this.a=a
this.b=b},
hv:function hv(){},
hw:function hw(){},
hz:function hz(a,b,c){this.a=a
this.b=b
this.c=c},
hA:function hA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hx:function hx(){},
hy:function hy(){},
fE:function fE(a,b,c){var _=this
_.e=a
_.b=0
_.c=b
_.a=c},
bj(a,b){return new A.ar(a,b)},
ar:function ar(a,b){this.a=a
this.b=b},
bg(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bu(l,0,null)},
aG:function aG(a){this.a=a},
bI:function bI(){this.a=null},
eR:function eR(){},
eS:function eS(){},
fO:function fO(){},
fP:function fP(a,b,c,d,e){var _=this
_.y=a
_.a=b
_.b=c
_.c=null
_.d=d
_.e=0
_.f=e
_.r=0
_.w=!1},
jz:function jz(a,b){this.a=a
this.b=b},
fS:function fS(){},
fT:function fT(a,b,c,d,e,f){var _=this
_.y=a
_.z=b
_.a=c
_.b=d
_.c=null
_.d=e
_.e=0
_.f=f
_.r=0
_.w=!1},
fU:function fU(){},
fW:function fW(){},
fV:function fV(a,b,c,d,e,f){var _=this
_.y=a
_.z=b
_.a=c
_.b=d
_.c=null
_.d=e
_.e=0
_.f=f
_.r=0
_.w=!1},
bG:function bG(){},
b7:function b7(){},
c8:function c8(a){this.a=a},
cJ:function cJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
dI:function dI(a,b){this.a=a
this.$ti=b},
dJ:function dJ(a,b){this.a=a
this.$ti=b},
ca:function ca(){},
bb:function bb(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=null
_.a=c
_.b=d},
bO:function bO(a,b){this.a=a
this.b=b},
fl:function fl(a){this.a=a},
fh:function fh(a){var _=this
_.a=a
_.d=_.c=_.b=$},
fk:function fk(){var _=this
_.a=$
_.b=null
_.e=_.d=_.c=$},
eu:function eu(a){var _=this
_.a=0
_.b=$
_.c=!1
_.d=a},
i0(){var s=A.my(0),r=new Uint8Array(4),q=t.S
q=new A.fo(s,r,B.x,8,A.cG(8,0,!1,q),A.cG(64,0,!1,q))
q.a5()
return q},
fo:function fo(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=$
_.d=c
_.e=d
_.f=e
_.r=f
_.w=$},
eD:function eD(a){var _=this
_.a=$
_.b=a
_.c=!1
_.d=$},
hE:function hE(a){this.a=a},
hD:function hD(a,b){this.a=a
this.b=b},
eI:function eI(a){var _=this
_.a=a
_.d=_.c=_.b=$},
eQ:function eQ(a){this.a=a
this.b=$},
mw(a,b){var s=new A.i_(new A.fh(new A.fk()),a)
s.c=s.hk(b)
return s},
i_:function i_(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=$},
eF:function eF(){},
eG:function eG(){},
eH:function eH(){},
fa:function fa(){},
fp:function fp(){},
hW:function hW(){},
hX:function hX(){},
ju:function ju(a){this.a=a},
jv:function jv(){},
lE(a,b){b&=31
return(a&$.a8[b])<<b>>>0},
a1(a,b){b&=31
return(B.a.l(a,b)|A.lE(a,32-b))>>>0},
ct(a,b,c,d){b=J.d0(B.c.gN(b),b.byteOffset,b.length)
b.$flags&2&&A.b(b,11)
b.setUint32(c,a,B.f===d)},
W(a,b,c){a=J.d0(B.c.gN(a),a.byteOffset,a.length)
return a.getUint32(b,B.f===c)},
my(a){var s=new A.dL()
s.dt(a,null)
return s},
dL:function dL(){this.b=this.a=$},
h5(a){var s,r,q,p=B.Z.F(B.at.iG(a)),o=p.length
if(o===0||o>512)throw A.c(B.b1)
s=$.a6()
for(r=0;r<o;++r){q=p[r]
s=s.m(0,8).dr(0,A.cN(q))}return s},
h4(a){return A.qW(a)},
qW(a){var s=0,r=A.K(t.k),q,p=2,o=[],n,m,l,k,j,i,h,g,f
var $async$h4=A.L(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("subtle" in a)||!("generateKey" in A.q(a.subtle))||!("exportKey" in A.q(a.subtle)))throw A.c(B.w)
p=4
l=t.X
f=A
s=7
return A.l(A.Q(A.q(A.q(a.subtle).generateKey({name:"RSASSA-PKCS1-v1_5",modulusLength:2048,publicExponent:new Uint8Array(A.S(A.j([1,0,1],t.t))),hash:"SHA-256"},!0,A.j(["sign","verify"],t.s))),l),$async$h4)
case 7:n=f.q(c)
f=A
s=8
return A.l(A.Q(A.q(A.q(a.subtle).exportKey("jwk",A.q(n.privateKey))),l),$async$h4)
case 8:m=f.q(c)
l=A.h5(A.z(m.n))
k=A.h5(A.z(m.e))
j=new A.bO(l,k)
i=A.oM(A.nC(l,k,A.h5(A.z(m.d)),A.h5(A.z(m.p)),A.h5(A.z(m.q))),j)
A.nB(i.c,j)
q=i
s=1
break
p=2
s=6
break
case 4:p=3
g=o.pop()
throw A.c(B.O)
s=6
break
case 3:s=2
break
case 6:case 1:return A.I(q,r)
case 2:return A.H(o.at(-1),r)}})
return A.J($async$h4,r)},
tO(){var s,r=v.G,q=new A.kq(r)
if(typeof q=="function")A.f(A.D("Attempting to rewrap a JS function.",null))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.qC,q)
s[$.lL()]=q
r.onmessage=s
r.postMessage({kind:"ready"})},
aP(a,b,c,d){return A.qX(a,b,c,d)},
qX(a6,a7,a8,a9){var s=0,r=A.K(t.k),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
var $async$aP=A.L(function(b1,b2){if(b1===1){o.push(b2)
s=p}for(;;)switch(s){case 0:a1=null
if(a9!=null)try{if(B.m.F(a9).length>65536)throw A.c(B.c0)
a1=A.m7(t.A.a(B.r.cT(a9,null)))}catch(b0){throw A.c(B.B)}s=3
return A.l(A.en(a6),$async$aP)
case 3:m=b2
a8.$1(0.001)
c=t.m
s=4
return A.l(A.Q(A.q(m.getFileHandle("identity.lock",{create:!0})),c),$async$aP)
case 4:b=b2
if(!("createSyncAccessHandle" in b))throw A.c(B.w)
s=5
return A.l(A.em(b),$async$aP)
case 5:l=b2
a8.$1(0.002)
p=6
s=9
return A.l(A.Q(A.q(m.getFileHandle("identity.json",{create:!0})),c),$async$aP)
case 9:k=b2
if(!("createWritable" in k))throw A.c(B.w)
s=10
return A.l(A.Q(A.q(k.getFile()),c),$async$aP)
case 10:j=b2
i=A.P(j.size)
h=null
s=a1!=null?11:13
break
case 11:h=a1
s=12
break
case 13:s=J.X(i,0)?14:16
break
case 14:a8.$1(0.003)
s=17
return A.l(A.h4(a7),$async$aP)
case 17:h=b2
a8.$1(0.004)
s=15
break
case 16:a=i
if(typeof a!=="number"){q=a.dm()
n=[1]
s=7
break}if(a>65536)throw A.c(B.B)
g=null
p=19
a5=A
s=22
return A.l(A.Q(A.q(j.arrayBuffer()),t.h),$async$aP)
case 22:g=a5.kV(b2,0,null)
p=6
s=21
break
case 19:p=18
a2=o.pop()
throw A.c(B.ap)
s=21
break
case 18:s=6
break
case 21:try{h=A.m7(t.A.a(B.r.cT(B.P.bp(g),null)))}catch(b0){throw A.c(B.B)}case 15:case 12:s=a1!=null||J.X(i,0)?23:24
break
case 23:f=new Uint8Array(A.S(B.m.F(B.r.bS(h.bh(),null))))
s=25
return A.l(A.Q(A.q(k.createWritable()),c),$async$aP)
case 25:e=b2
p=27
c=t.X
s=30
return A.l(A.Q(A.q(e.write(f)),c),$async$aP)
case 30:s=31
return A.l(A.Q(A.q(e.close()),c),$async$aP)
case 31:p=6
s=29
break
case 27:p=26
a3=o.pop()
p=33
s=36
return A.l(A.Q(A.q(e.abort()),t.X),$async$aP)
case 36:p=26
s=35
break
case 33:p=32
a4=o.pop()
s=35
break
case 32:s=26
break
case 35:throw a3
s=29
break
case 26:s=6
break
case 29:case 24:c=h
q=c
n=[1]
s=7
break
n.push(8)
s=7
break
case 6:n=[2]
case 7:p=2
l.close()
s=n.pop()
break
case 8:case 1:return A.I(q,r)
case 2:return A.H(o.at(-1),r)}})
return A.J($async$aP,r)},
ae(a,b){return A.rN(a,b)},
rN(c7,c8){var s=0,r=A.K(t.H),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6
var $async$ae=A.L(function(c9,d0){if(c9===1){o.push(d0)
s=p}for(;;)A:switch(s){case 0:c0={}
c1=null
c2=!1
c3=A.q(A.q(c7.navigator).storage)
c0.a=65536
p=4
if(!A.nc(c7.isSecureContext)||!("storage" in A.q(c7.navigator))||!("getDirectory" in c3))throw A.c(B.w)
a9=A.bs("^job_[a-zA-Z0-9_]+$",!0)
b0=A.z(c8.jobId)
if(!a9.b.test(b0))throw A.c(B.N)
if(!B.b.W(A.j(["build","backup","restore"],t.s),A.z(c8.operation)))throw A.c(B.N)
if(A.z(c8.operation)==="restore"&&A.h3(c8.signingBackup)==null)throw A.c(B.B)
s=A.z(c8.operation)==="build"?7:8
break
case 7:m=A.ll(c8.source)
if(m==null)throw A.c(B.v)
a9=t.r.a(c8.levelBuffers)
if(a9==null)b1=null
else{a9=t.G.b(a9)?a9:new A.bk(a9,A.V(a9).h("bk<1,aL>"))
a9=J.oC(a9,0,new A.k7(),t.S)
b1=a9}l=b1==null?0:b1
s=9
return A.l(A.ki(c3,A.P(m.size),l),$async$ae)
case 9:k=d0
c0.a=k.b
A.nU(k)
case 8:c7.postMessage({kind:"progress",value:0,phase:"preparingSigning"})
a9=A.q(c7.crypto)
b0=A.z(c8.operation)==="restore"?A.h3(c8.signingBackup):null
s=10
return A.l(A.aP(c3,a9,new A.k8(c7),b0),$async$ae)
case 10:j=d0
if(A.z(c8.operation)!=="build"){if(A.z(c8.operation)==="restore"&&A.h3(c8.signingBackup)==null)throw A.c(B.B)
f=A.bg(B.p.F(j.c).a)
a9=A.z(c8.operation)==="backup"?B.r.bS(j.bh(),null):null
c7.postMessage({kind:"done",fingerprint:f,signingBackup:a9})
n=[1]
s=5
break}i=A.ll(c8.source)
if(i==null||!B.h.bc(A.z(i.name).toLowerCase(),".apk"))throw A.c(B.v)
a9=t.r
b0=a9.a(c8.levelPaths)
if(b0==null)b2=null
else b2=t.dy.b(b0)?b0:new A.bk(b0,A.V(b0).h("bk<1,m>"))
h=b2
a9=a9.a(c8.levelBuffers)
if(a9==null)b3=null
else b3=t.G.b(a9)?a9:new A.bk(a9,A.V(a9).h("bk<1,aL>"))
g=b3
a9=!0
if(h!=null)if(g!=null)if(J.a4(h)===J.a4(g)){a9=t.dE
a9=a9.a(c8.dex)==null||a9.a(c8.arm32)==null||a9.a(c8.arm64)==null||a9.a(c8.originalCertificate)==null}if(a9)throw A.c(B.N)
f=A.aA(t.N,t.p)
e=0
for(;;){a9=e
b0=J.a4(h)
if(typeof a9!=="number"){q=a9.dq()
n=[1]
s=5
break A}if(!(a9<b0))break
J.hf(f,J.c2(h,e),J.c2(g,e))
a9=e
if(typeof a9!=="number"){q=a9.D()
n=[1]
s=5
break A}e=a9+1}d=f
s=11
return A.l(A.h8(c3),$async$ae)
case 11:c=d0
f=t.m
s=12
return A.l(A.Q(A.q(c.getDirectoryHandle(A.z(c8.jobId),{create:!0})),f),$async$ae)
case 12:b=d0
s=13
return A.l(A.Q(A.q(b.getFileHandle("test.apk",{create:!0})),f),$async$ae)
case 13:a=d0
c6=A
s=14
return A.l(A.Q(A.q(a.createSyncAccessHandle()),f),$async$ae)
case 14:c1=new c6.d3(d0)
s=15
return A.l(c1.bi(0,0),$async$ae)
case 15:a9=c1
b0=t.dE
b4=b0.a(c8.dex)
b4.toString
b5=b0.a(c8.arm32)
b5.toString
b6=b0.a(c8.arm64)
b6.toString
b0=b0.a(c8.originalCertificate)
b0.toString
s=16
return A.l(A.an(new A.d2(i),a9,new A.k9(c0,c3),j,d,new A.ka(c7),new A.hj(b4,b5,b6,b0)),$async$ae)
case 16:a0=d0
s=17
return A.l(c1.R(),$async$ae)
case 17:s=18
return A.l(c1.a3(),$async$ae)
case 18:c1=null
s=19
return A.l(A.Q(A.q(a.getFile()),f),$async$ae)
case 19:a1=d0
s=20
return A.l(A.aZ(c3,A.z(i.name)),$async$ae)
case 20:a2=d0
c7.postMessage({kind:"done",output:a1,outputName:a2,reportJson:B.r.bS(a0.bh(),null),fingerprint:A.bg(B.p.F(j.c).a)})
c2=!0
n.push(6)
s=5
break
case 4:p=3
c4=o.pop()
a3=A.ao(c4)
a4=A.tK(a3)
s=c1!=null?21:22
break
case 21:p=24
s=27
return A.l(c1.a3(),$async$ae)
case 27:p=3
s=26
break
case 24:p=23
c5=o.pop()
s=26
break
case 23:s=3
break
case 26:c1=null
case 22:s=A.z(c8.operation)==="build"?28:29
break
case 28:s=30
return A.l(A.cZ(c3,A.z(c8.jobId)),$async$ae)
case 30:case 29:s=a4?31:33
break
case 31:s=34
return A.l(A.eo(c3),$async$ae)
case 34:s=32
break
case 33:d0=null
case 32:a5=d0
a6=a5!=null&&a5<c0.a?a5:null
if(a3 instanceof A.d5)b8=a3
else b8=a4?new A.d5("browser-opfs",c0.a,a6):null
a7=b8
if(a7!=null)b9="storageSpace"
else if(a3 instanceof A.cu)b9="storageAccess"
else{if(a3 instanceof A.ar)f=a3.a
else if(a3 instanceof A.h)f="invalidApk"
else f=a3 instanceof A.hh?"cancelled":"storageAccess"
b9=f}a8=b9
f=a3 instanceof A.ar&&a3.a==="missingLevelSlot"?a3.b:null
a9=a7
a9=a9==null?null:a9.a
if(a9==null)a9="browser-opfs"
b0=a3 instanceof A.cu?a3.b:"write"
b4=a7
b4=b4==null?null:b4.b
b5=a7
b5=b5==null?null:b5.c
c7.postMessage({kind:"error",errorCode:a8,detail:f,storageLocation:a9,storageOperation:b0,requiredBytes:b4,availableBytes:b5})
n.push(6)
s=5
break
case 3:n=[2]
case 5:p=2
f=c1
f=f==null?null:f.a3()
if(!(f instanceof A.Z)){a9=new A.Z($.U,t.cd)
a9.a=8
a9.c=f
f=a9}s=35
return A.l(f,$async$ae)
case 35:s=!c2&&A.z(c8.operation)==="build"?36:37
break
case 36:s=38
return A.l(A.cZ(c3,A.z(c8.jobId)),$async$ae)
case 38:case 37:$.lm=!1
s=n.pop()
break
case 6:case 1:return A.I(q,r)
case 2:return A.H(o.at(-1),r)}})
return A.J($async$ae,r)},
kq:function kq(a){this.a=a},
k7:function k7(){},
k8:function k8(a){this.a=a},
k9:function k9(a,b){this.a=a
this.b=b},
ka:function ka(a){this.a=a},
p5(a,b,c,d,e,f){var s=a[b](c)
return s},
tt(a,b,c,d,e,f,g,h){var s,r,q,p,o=g-3*h
if(o<0||o>h)throw A.c(A.al("Stream split does not add up"))
for(s=0;s<4;++s){r=c[s]
q=d[s]
p=s===3?o:h
A.nG(a,b,r,q,e,f+s*h,p)}},
qA(){var s,r,q=new Uint8Array(2048)
for(s=1;s<2048;++s){r=B.a.gA(s)
if(!(s<2048))return A.a(q,s)
q[s]=r-1}return q},
d_(a){return B.a.gA(a)-1},
tA(a){var s=A.lz(a.dc(a.gk(0)).fb(),1)
return s},
lz(a,b){var s=A.qr(a,b)
return s},
qr(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.a.v(f,65521)
e=B.a.v(e,65521)}return(e<<16|f)>>>0},
lA(a,b){var s,r,q,p=a.length
if(p>=32)return A.qI(a,b)
b^=4294967295
for(s=p,r=0;s>=8;){q=r+1
if(!(r<p))return A.a(a,r)
b=B.o[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.o[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.o[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.o[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.o[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.o[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.o[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.o[(b^a[q])&255]^b>>>8
s-=8}if(s>0)do{q=r+1
if(!(r<p))return A.a(a,r)
b=B.o[(b^a[r])&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
qB(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
qI(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.nz
if(c7==null)c7=$.nz=A.qB(B.o)
s=c8.length
r=J.d0(B.c.gN(c8),c8.byteOffset,s)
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
h9(a,b){var s,r,q,p,o,n,m,l
if(b<0)throw A.c(A.b_(b,"index",null))
s=B.b.gd4(A.eq(a,"\\","/").split("/"))
if(B.h.bc(s.toLowerCase(),".apk"))s=B.h.a9(s,0,s.length-4)
r=A.bs('[<>:"/\\\\|?*\\x00-\\x1f]',!0)
r=A.eq(s,r,"_")
q=A.bs("[. ]+$",!0)
A.pm(0,0,r.length,"startIndex")
s=A.u0(r,q,"",0)
if(s.length===0)s="game"
p=b===0?"level_test_":"level_test_"+b+"_"
o=247-B.m.F(p).length-4
n=new A.bc("")
for(r=new A.fm(s),m=0;r.q();){l=A.R(r.d)
m+=B.m.F(l).length
if(m>o)break
n.a+=l}return p+n.j(0)+".apk"},
eo(a){return A.tm(a)},
tm(a){var s=0,r=A.K(t.h6),q,p=2,o=[],n,m,l,k,j,i
var $async$eo=A.L(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("estimate" in a)){q=null
s=1
break}p=4
s=7
return A.l(A.Q(A.q(a.estimate()),t.m),$async$eo)
case 7:n=c
m=A.eh(n.quota)
l=A.eh(n.usage)
if(m==null||l==null||m<0||l<0){q=null
s=1
break}k=Math.max(0,m-l)
q=k
s=1
break
p=2
s=6
break
case 4:p=3
i=o.pop()
q=null
s=1
break
s=6
break
case 3:s=2
break
case 6:case 1:return A.I(q,r)
case 2:return A.H(o.at(-1),r)}})
return A.J($async$eo,r)},
ki(a,b,c){var s=0,r=A.K(t.fk),q,p,o,n
var $async$ki=A.L(function(d,e){if(d===1)return A.H(e,r)
for(;;)switch(s){case 0:if(b<0||c<0)A.f(A.D("APK storage byte counts must be nonnegative",null))
p=A
o="browser-opfs"
n=b+c+67108864
s=3
return A.l(A.eo(a),$async$ki)
case 3:q=new p.d6(o,n,e)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$ki,r)},
nU(a){var s=a.c
if(s!=null&&s<a.b)throw A.c(A.oN(s,a.a,a.b))},
tK(a){var s,r,q
try{s=A.z(A.q(a).name)
r=J.X(s,"QuotaExceededError")||J.X(s,"NS_ERROR_DOM_QUOTA_REACHED")
return r}catch(q){return!1}},
tV(a,b){var s=b&31
return(a<<s|B.a.aP(a,32-s))>>>0},
ts(a,b){var s,r,q,p
if(a===0)return $.a6()
s=b.length
if(s===1){if(0>=s)return A.a(b,0)
r=A.cN(b[0])}else{r=A.cN(0)
for(q=0;q<s;++q){p=s-q-1
if(!(p>=0))return A.a(b,p)
r=r.dr(0,A.cN(b[p]).m(0,8*q))}}s=r.J(0,$.a6())
if(s!==0){s=r.gA(0)
p=$.ad()
r=r.bz(0,p.m(0,s).a8(0,p))}return r},
tv(a){var s,r,q,p,o,n=$.a6(),m=a.J(0,n)
if(m===0)return new Uint8Array(A.S(A.j([0],t.t)))
if(a.J(0,n)>0){s=B.a.l(a.gA(0)+7,3)
n=a.ag(0,(s-1)*8)
m=$.ov()
n=n.bz(0,m).J(0,m)
r=n===0?1:0}else{s=B.a.l(a.gA(0)+8,3)
r=0}q=s+r
p=new Uint8Array(q)
for(o=0;o<s;++o){n=q-o-1
m=a.bz(0,$.os()).c3(0)
if(!(n>=0&&n<q))return A.a(p,n)
p[n]=m
a=a.ag(0,8)}return p}},B={}
var w=[A,J,B]
var $={}
A.kQ.prototype={}
J.eZ.prototype={
a_(a,b){return a===b},
gK(a){return A.dH(a)},
j(a){return"Instance of '"+A.fj(a)+"'"},
gY(a){return A.co(A.lp(this))}}
J.f0.prototype={
j(a){return String(a)},
gK(a){return a?519018:218159},
gY(a){return A.co(t.y)},
$iF:1,
$iA:1}
J.dr.prototype={
a_(a,b){return null==b},
j(a){return"null"},
gK(a){return 0},
$iF:1}
J.dt.prototype={$iY:1}
J.bJ.prototype={
gK(a){return 0},
j(a){return String(a)}}
J.fi.prototype={}
J.cd.prototype={}
J.bn.prototype={
j(a){var s=a[$.o1()]
if(s==null)s=a[$.lL()]
if(s==null)return this.fq(a)
return"JavaScript function for "+J.bE(s)},
$ic6:1}
J.cC.prototype={
gK(a){return 0},
j(a){return String(a)}}
J.cD.prototype={
gK(a){return 0},
j(a){return String(a)}}
J.B.prototype={
n(a,b){A.V(a).c.a(b)
a.$flags&1&&A.b(a,29)
a.push(b)},
d_(a,b,c){var s
A.V(a).c.a(c)
a.$flags&1&&A.b(a,"insert",2)
s=a.length
if(b>s)throw A.c(A.mx(b,null))
a.splice(b,0,c)},
aX(a,b){var s
A.V(a).h("k<1>").a(b)
a.$flags&1&&A.b(a,"addAll",2)
if(Array.isArray(b)){this.fE(a,b)
return}for(s=J.bi(b);s.q();)a.push(s.gB())},
fE(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.c(A.at(a))
for(r=0;r<s;++r)a.push(b[r])},
eO(a){a.$flags&1&&A.b(a,"clear","clear")
a.length=0},
bX(a){var s,r=A.cG(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.y(a[s]))
return r.join("")},
dg(a,b){return A.cc(a,0,A.ep(b,"count",t.S),A.V(a).c)},
ah(a,b){return A.cc(a,b,null,A.V(a).c)},
bf(a,b,c,d){var s,r,q
d.a(b)
A.V(a).O(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.c(A.at(a))}return r},
X(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gcZ(a){if(a.length>0)return a[0]
throw A.c(A.cz())},
gd4(a){var s=a.length
if(s>0)return a[s-1]
throw A.c(A.cz())},
gaT(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.c(A.cz())
throw A.c(A.mj())},
E(a,b,c,d,e){var s,r,q,p
A.V(a).h("k<1>").a(d)
a.$flags&2&&A.b(a,5)
A.aM(b,c,a.length)
s=c-b
if(s===0)return
A.ak(e,"skipCount")
r=A.p(d)
r=A.kL(J.d1(d.a,e),r.c,r.y[1])
r=A.b0(r,A.p(r).h("k.E"))
r.$flags=1
q=r
if(s>q.length)throw A.c(A.mi())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
M(a,b,c,d){var s
A.V(a).h("1?").a(d)
a.$flags&2&&A.b(a,"fillRange")
A.aM(b,c,a.length)
for(s=b;s<c;++s)a[s]=d},
eH(a,b){var s,r
A.V(a).h("A(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.c(A.at(a))}return!1},
bq(a,b){var s,r
A.V(a).h("A(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.c(A.at(a))}return!0},
bj(a,b){var s,r,q,p,o,n=A.V(a)
n.h("e(1,1)?").a(b)
a.$flags&2&&A.b(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.r2()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.dm()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.cX(b,2))
if(p>0)this.hP(a,p)},
hP(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
W(a,b){var s
for(s=0;s<a.length;++s)if(J.X(a[s],b))return!0
return!1},
gS(a){return a.length===0},
gaG(a){return a.length!==0},
j(a){return A.hJ(a,"[","]")},
gC(a){return new J.c4(a,a.length,A.V(a).h("c4<1>"))},
gK(a){return A.dH(a)},
gk(a){return a.length},
u(a,b){if(!(b>=0&&b<a.length))throw A.c(A.kg(a,b))
return a[b]},
i(a,b,c){A.V(a).c.a(c)
a.$flags&2&&A.b(a)
if(!(b>=0&&b<a.length))throw A.c(A.kg(a,b))
a[b]=c},
$iai:1,
$io:1,
$ik:1,
$in:1}
J.f_.prototype={
iZ(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fj(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.hL.prototype={}
J.c4.prototype={
gB(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.aT(q)
throw A.c(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iE:1}
J.cB.prototype={
J(a,b){var s
A.ne(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gd3(b)
if(this.gd3(a)===s)return 0
if(this.gd3(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gd3(a){return a===0?1/a<0:a<0},
c3(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.c(A.bT(""+a+".toInt()"))},
i9(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.c(A.bT(""+a+".ceil()"))},
ix(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.c(A.bT(""+a+".floor()"))},
ad(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.c(A.a7(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.f(A.bT("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.h.a0("0",o)},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gK(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
v(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
P(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.ez(a,b)},
p(a,b){return(a|0)===a?a/b|0:this.ez(a,b)},
ez(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.c(A.bT("Result of truncating division is "+A.y(s)+": "+A.y(a)+" ~/ "+b))},
m(a,b){if(b<0)throw A.c(A.bY(b))
return b>31?0:a<<b>>>0},
t(a,b){return b>31?0:a<<b>>>0},
ag(a,b){var s
if(b<0)throw A.c(A.bY(b))
if(a>0)s=this.aV(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
l(a,b){var s
if(a>0)s=this.aV(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aP(a,b){if(0>b)throw A.c(A.bY(b))
return this.aV(a,b)},
aV(a,b){return b>31?0:a>>>b},
a7(a,b){if(b<0)throw A.c(A.bY(b))
return this.b8(a,b)},
b8(a,b){if(b>31)return 0
return a>>>b},
gY(a){return A.co(t.o)},
$iay:1,
$ir:1,
$iaD:1}
J.dq.prototype={
gA(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.p(q,4294967296)
s+=32}return s-Math.clz32(q)},
gY(a){return A.co(t.S)},
$iF:1,
$ie:1}
J.f1.prototype={
gY(a){return A.co(t.i)},
$iF:1}
J.bm.prototype={
cO(a,b,c){var s=b.length
if(c>s)throw A.c(A.a7(c,0,s,null,null))
return new A.fY(b,a,c)},
eG(a,b){return this.cO(a,b,0)},
bc(a,b){var s,r
A.z(b)
s=b.length
r=a.length
if(s>r)return!1
return b===this.bA(a,r-s)},
f7(a,b,c,d){var s=A.aM(b,c,a.length)
return A.nV(a,b,s,d)},
aM(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a9(a,b,c){return a.substring(b,A.aM(b,c,a.length))},
bA(a,b){return this.a9(a,b,null)},
a0(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.c(B.aD)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
da(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a0(c,s)+a},
W(a,b){return A.tX(a,b,0)},
J(a,b){var s
A.z(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
j(a){return a},
gK(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gY(a){return A.co(t.N)},
gk(a){return a.length},
$iai:1,
$iF:1,
$iay:1,
$ihV:1,
$im:1}
A.cf.prototype={
n(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.S(b))
B.b.n(this.b,s)
this.a=this.a+s.length},
bN(a){var s=new Uint8Array(1)
s[0]=a
B.b.n(this.b,s);++this.a},
bu(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.oi()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.b.eO(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.aT)(s),++o,p=m){n=s[o]
m=p+n.length
B.c.G(q,p,m,n)}l.a=0
B.b.eO(s)
return q},
gk(a){return this.a}}
A.bW.prototype={
gC(a){return new A.de(J.bi(this.gaQ()),A.p(this).h("de<1,2>"))},
gk(a){return J.a4(this.gaQ())},
gS(a){return J.kD(this.gaQ())},
gaG(a){return J.m4(this.gaQ())},
ah(a,b){var s=A.p(this)
return A.kL(J.d1(this.gaQ(),b),s.c,s.y[1])},
X(a,b){return A.p(this).y[1].a(J.et(this.gaQ(),b))},
j(a){return J.bE(this.gaQ())}}
A.de.prototype={
q(){return this.a.q()},
gB(){return this.$ti.y[1].a(this.a.gB())},
$iE:1}
A.c5.prototype={
gaQ(){return this.a}}
A.dY.prototype={$io:1}
A.dW.prototype={
u(a,b){return this.$ti.y[1].a(J.c2(this.a,b))},
i(a,b,c){var s=this.$ti
J.hf(this.a,b,s.c.a(s.y[1].a(c)))},
E(a,b,c,d,e){var s=this.$ti
J.oG(this.a,b,c,A.kL(s.h("k<2>").a(d),s.y[1],s.c),e)},
G(a,b,c,d){return this.E(0,b,c,d,0)},
$io:1,
$in:1}
A.bk.prototype={
gaQ(){return this.a}}
A.cE.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.i1.prototype={}
A.o.prototype={}
A.a5.prototype={
gC(a){var s=this
return new A.b9(s,s.gk(s),A.p(s).h("b9<a5.E>"))},
gS(a){return this.gk(this)===0},
bX(a){var s,r,q=this,p=q.gk(q)
for(s=0,r="";s<p;++s){r+=A.y(q.X(0,s))
if(p!==q.gk(q))throw A.c(A.at(q))}return r.charCodeAt(0)==0?r:r},
f_(a,b,c){var s=A.p(this)
return new A.aJ(this,s.O(c).h("1(a5.E)").a(b),s.h("@<a5.E>").O(c).h("aJ<1,2>"))},
ah(a,b){return A.cc(this,b,null,A.p(this).h("a5.E"))},
dg(a,b){return A.cc(this,0,A.ep(b,"count",t.S),A.p(this).h("a5.E"))},
iY(a){var s,r=this,q=A.p8(A.p(r).h("a5.E"))
for(s=0;s<r.gk(r);++s)q.n(0,r.X(0,s))
return q}}
A.bS.prototype={
dz(a,b,c,d){var s,r=this.b
A.ak(r,"start")
s=this.c
if(s!=null){A.ak(s,"end")
if(r>s)throw A.c(A.a7(r,0,s,"start",null))}},
gh9(){var s=J.a4(this.a),r=this.c
if(r==null||r>s)return s
return r},
ghY(){var s=J.a4(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.a4(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
X(a,b){var s=this,r=s.ghY()+b
if(b<0||r>=s.gh9())throw A.c(A.hI(b,s.gk(0),s,"index"))
return J.et(s.a,r)},
ah(a,b){var s,r,q=this
A.ak(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.di(q.$ti.h("di<1>"))
return A.cc(q.a,s,r,q.$ti.c)},
fa(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.bD(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=J.hK(0,p.$ti.c)
return n}r=A.cG(s,m.X(n,o),!1,p.$ti.c)
for(q=1;q<s;++q){B.b.i(r,q,m.X(n,o+q))
if(m.gk(n)<l)throw A.c(A.at(p))}return r}}
A.b9.prototype={
gB(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s,r=this,q=r.a,p=J.bD(q),o=p.gk(q)
if(r.b!==o)throw A.c(A.at(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.X(q,s);++r.c
return!0},
$iE:1}
A.bq.prototype={
gC(a){return new A.dy(J.bi(this.a),this.b,A.p(this).h("dy<1,2>"))},
gk(a){return J.a4(this.a)},
gS(a){return J.kD(this.a)},
X(a,b){return this.b.$1(J.et(this.a,b))}}
A.dh.prototype={$io:1}
A.dy.prototype={
q(){var s=this,r=s.b
if(r.q()){s.a=s.c.$1(r.gB())
return!0}s.a=null
return!1},
gB(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iE:1}
A.aJ.prototype={
gk(a){return J.a4(this.a)},
X(a,b){return this.b.$1(J.et(this.a,b))}}
A.aw.prototype={
gC(a){return new A.ce(J.bi(this.a),this.b,this.$ti.h("ce<1>"))}}
A.ce.prototype={
q(){var s,r
for(s=this.a,r=this.b;s.q();)if(r.$1(s.gB()))return!0
return!1},
gB(){return this.a.gB()},
$iE:1}
A.dl.prototype={
gC(a){return new A.dm(J.bi(this.a),this.b,B.a_,this.$ti.h("dm<1,2>"))}}
A.dm.prototype={
gB(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
q(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.q();){q.d=null
if(s.q()){q.c=null
p=J.bi(r.$1(s.gB()))
q.c=p}else return!1}q.d=q.c.gB()
return!0},
$iE:1}
A.bt.prototype={
ah(a,b){A.d9(b,"count",t.S)
A.ak(b,"count")
return new A.bt(this.a,this.b+b,A.p(this).h("bt<1>"))},
gC(a){var s=this.a
return new A.dO(s.gC(s),this.b,A.p(this).h("dO<1>"))}}
A.cy.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
ah(a,b){A.d9(b,"count",t.S)
A.ak(b,"count")
return new A.cy(this.a,this.b+b,this.$ti)},
$io:1}
A.dO.prototype={
q(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.q()
this.b=0
return s.q()},
gB(){return this.a.gB()},
$iE:1}
A.di.prototype={
gC(a){return B.a_},
gS(a){return!0},
gk(a){return 0},
X(a,b){throw A.c(A.a7(b,0,0,"index",null))},
ah(a,b){A.ak(b,"count")
return this}}
A.dj.prototype={
q(){return!1},
gB(){throw A.c(A.cz())},
$iE:1}
A.c7.prototype={
gk(a){return J.a4(this.a)},
gS(a){return J.kD(this.a)},
gaG(a){return J.m4(this.a)},
X(a,b){return new A.a0(b+this.b,J.et(this.a,b))},
ah(a,b){A.d9(b,"count",t.S)
A.ak(b,"count")
return new A.c7(J.d1(this.a,b),b+this.b,A.p(this).h("c7<1>"))},
gC(a){return new A.dn(J.bi(this.a),this.b,A.p(this).h("dn<1>"))}}
A.cx.prototype={
ah(a,b){A.d9(b,"count",t.S)
A.ak(b,"count")
return new A.cx(J.d1(this.a,b),this.b+b,this.$ti)},
$io:1}
A.dn.prototype={
q(){if(++this.c>=0&&this.a.q())return!0
this.c=-2
return!1},
gB(){var s=this.c
return s>=0?new A.a0(this.b+s,this.a.gB()):A.f(A.cz())},
$iE:1}
A.au.prototype={}
A.bP.prototype={
gk(a){return J.a4(this.a)},
X(a,b){var s=this.a,r=J.bD(s)
return r.X(s,r.gk(s)-1-b)}}
A.eg.prototype={}
A.a0.prototype={$r:"+(1,2)",$s:1}
A.bA.prototype={$r:"+mode,size(1,2)",$s:2}
A.e6.prototype={$r:"+(1,2,3,4)",$s:3}
A.dZ.prototype={
gB(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iE:1}
A.df.prototype={}
A.dg.prototype={
gk(a){return this.b},
gS(a){return this.b===0},
gaG(a){return this.b!==0},
gC(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.dZ(s,s.length,r.$ti.h("dZ<1>"))},
W(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.hY.prototype={
$0(){return B.I.ix(1000*this.a.now())},
$S:3}
A.dM.prototype={}
A.i4.prototype={
aD(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.dF.prototype={
j(a){return"Null check operator used on a null value"}}
A.f2.prototype={
j(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fu.prototype={
j(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.hU.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dk.prototype={}
A.e8.prototype={
j(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibR:1}
A.bH.prototype={
j(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.nY(r==null?"unknown":r)+"'"},
$ic6:1,
gj5(){return this},
$C:"$1",
$R:1,
$D:null}
A.eK.prototype={$C:"$0",$R:0}
A.eL.prototype={$C:"$2",$R:2}
A.fs.prototype={}
A.fq.prototype={
j(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.nY(s)+"'"}}
A.cw.prototype={
a_(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cw))return!1
return this.$_target===b.$_target&&this.a===b.a},
gK(a){return(A.nO(this.a)^A.dH(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fj(this.a)+"'")}}
A.fn.prototype={
j(a){return"RuntimeError: "+this.a}}
A.bo.prototype={
gk(a){return this.a},
gS(a){return this.a===0},
gb_(){return new A.aI(this,A.p(this).h("aI<1>"))},
geU(){return new A.ap(this,A.p(this).h("ap<1,2>"))},
az(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.iz(a)},
iz(a){var s=this.d
if(s==null)return!1
return this.d1(s[this.d0(a)],a)>=0},
aX(a,b){A.p(this).h("bK<1,2>").a(b).bg(0,new A.hM(this))},
u(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.iA(b)},
iA(a){var s,r,q=this.d
if(q==null)return null
s=q[this.d0(a)]
r=this.d1(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.p(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.dE(s==null?q.b=q.cz():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.dE(r==null?q.c=q.cz():r,b,c)}else q.iB(b,c)},
iB(a,b){var s,r,q,p,o=this,n=A.p(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.cz()
r=o.d0(a)
q=s[r]
if(q==null)s[r]=[o.cA(a,b)]
else{p=o.d1(q,a)
if(p>=0)q[p].b=b
else q.push(o.cA(a,b))}},
iO(a,b){var s,r,q=this,p=A.p(q)
p.c.a(a)
p.h("2()").a(b)
if(q.az(a)){s=q.u(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.i(0,a,r)
return r},
f6(a,b){var s=this.hO(this.b,b)
return s},
bg(a,b){var s,r,q=this
A.p(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.c(A.at(q))
s=s.c}},
dE(a,b,c){var s,r=A.p(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.cA(b,c)
else s.b=c},
hO(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.i1(s)
delete a[b]
return s.b},
ee(){this.r=this.r+1&1073741823},
cA(a,b){var s=this,r=A.p(s),q=new A.hO(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.ee()
return q},
i1(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.ee()},
d0(a){return J.b6(a)&1073741823},
d1(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.X(a[r].a,b))return r
return-1},
j(a){return A.mp(this)},
cz(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$imn:1}
A.hM.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.p(this.a).h("~(1,2)")}}
A.hO.prototype={}
A.aI.prototype={
gk(a){return this.a.a},
gS(a){return this.a.a===0},
gC(a){var s=this.a
return new A.bp(s,s.r,s.e,this.$ti.h("bp<1>"))}}
A.bp.prototype={
gB(){return this.d},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.at(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iE:1}
A.dx.prototype={
gk(a){return this.a.a},
gS(a){return this.a.a===0},
gC(a){var s=this.a
return new A.c9(s,s.r,s.e,this.$ti.h("c9<1>"))}}
A.c9.prototype={
gB(){return this.d},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.at(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iE:1}
A.ap.prototype={
gk(a){return this.a.a},
gS(a){return this.a.a===0},
gC(a){var s=this.a
return new A.dw(s,s.r,s.e,this.$ti.h("dw<1,2>"))}}
A.dw.prototype={
gB(){var s=this.d
s.toString
return s},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.c(A.at(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aW(s.a,s.b,r.$ti.h("aW<1,2>"))
r.c=s.c
return!0}},
$iE:1}
A.kk.prototype={
$1(a){return this.a(a)},
$S:8}
A.kl.prototype={
$2(a,b){return this.a(a,b)},
$S:52}
A.km.prototype={
$1(a){return this.a(A.z(a))},
$S:20}
A.bf.prototype={
j(a){return this.eB(!1)},
eB(a){var s,r,q,p,o,n=this.hc(),m=this.cv(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.mt(o):l+A.y(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hc(){var s,r=this.$s
while($.jA.length<=r)B.b.n($.jA,null)
s=$.jA[r]
if(s==null){s=this.fS()
B.b.i($.jA,r,s)}return s},
fS(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.cA(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.i(j,q,r[s])}}return A.kT(j,k)}}
A.ck.prototype={
cv(){return[this.a,this.b]},
a_(a,b){if(b==null)return!1
return b instanceof A.ck&&this.$s===b.$s&&J.X(this.a,b.a)&&J.X(this.b,b.b)},
gK(a){return A.kW(this.$s,this.a,this.b,B.t)}}
A.cS.prototype={
cv(){return this.a},
a_(a,b){if(b==null)return!1
return b instanceof A.cS&&this.$s===b.$s&&A.qb(this.a,b.a)},
gK(a){return A.kW(this.$s,A.mq(this.a),B.t,B.t)}}
A.ds.prototype={
j(a){return"RegExp/"+this.a+"/"+this.b.flags},
geg(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.mk(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
bW(a){var s=this.b.exec(a)
if(s==null)return null
return new A.e0(s)},
cO(a,b,c){var s=b.length
if(c>s)throw A.c(A.a7(c,0,s,null,null))
return new A.fA(this,b,c)},
eG(a,b){return this.cO(0,b,0)},
e4(a,b){var s,r=this.geg()
if(r==null)r=A.cl(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.e0(s)},
$ihV:1,
$ipn:1}
A.e0.prototype={
gdu(){return this.b.index},
gbT(){var s=this.b
return s.index+s[0].length},
$icH:1,
$idK:1}
A.fA.prototype={
gC(a){return new A.fB(this.a,this.b,this.c)}}
A.fB.prototype={
gB(){var s=this.d
return s==null?t.cz.a(s):s},
q(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.e4(l,s)
if(p!=null){m.d=p
o=p.gbT()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.a(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.a(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iE:1}
A.fr.prototype={
gbT(){return this.a+this.c.length},
$icH:1,
gdu(){return this.a}}
A.fY.prototype={
gC(a){return new A.fZ(this.a,this.b,this.c)}}
A.fZ.prototype={
q(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fr(s,o)
q.c=r===q.c?r+1:r
return!0},
gB(){var s=this.d
s.toString
return s},
$iE:1}
A.fF.prototype={
a1(){var s=this.b
if(s===this)throw A.c(A.hN(this.a))
return s}}
A.bL.prototype={
geZ(a){return a.byteLength},
gY(a){return B.du},
bP(a,b,c){A.jS(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
eJ(a){return this.bP(a,0,null)},
bO(a,b,c){A.jS(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
eI(a){return this.bO(a,0,null)},
$iF:1,
$ibL:1}
A.cI.prototype={$icI:1}
A.dA.prototype={
gN(a){if(((a.$flags|0)&2)!==0)return new A.jH(a.buffer)
else return a.buffer},
hs(a,b,c,d){var s=A.a7(b,0,c,d,null)
throw A.c(s)},
dM(a,b,c,d){if(b>>>0!==b||b>c)this.hs(a,b,c,d)},
$ia_:1}
A.jH.prototype={
geZ(a){return this.a.byteLength},
bP(a,b,c){var s=A.kV(this.a,b,c)
s.$flags=3
return s},
eJ(a){return this.bP(0,0,null)},
bO(a,b,c){var s=A.pd(this.a,b,c)
s.$flags=3
return s},
eI(a){return this.bO(0,0,null)}}
A.dz.prototype={
gY(a){return B.dv},
$iF:1,
$ikK:1}
A.af.prototype={
gk(a){return a.length},
es(a,b,c,d,e){var s,r,q
t.dn.a(d)
s=a.length
this.dM(a,b,s,"start")
this.dM(a,c,s,"end")
if(b>c)throw A.c(A.a7(b,0,c,null,null))
r=c-b
if(e<0)throw A.c(A.D(e,null))
q=d.length
if(q-e<r)throw A.c(A.aq("Not enough elements"))
if(e!==0||q!==r)d=d.subarray(e,e+r)
a.set(d,b)},
$iai:1,
$iaH:1}
A.bM.prototype={
u(a,b){A.bC(b,a,a.length)
return a[b]},
i(a,b,c){A.nd(c)
a.$flags&2&&A.b(a)
A.bC(b,a,a.length)
a[b]=c},
E(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.b(a,5)
if(t.d4.b(d)){this.es(a,b,c,d,e)
return}this.dw(a,b,c,d,e)},
G(a,b,c,d){return this.E(a,b,c,d,0)},
$io:1,
$ik:1,
$in:1}
A.aK.prototype={
i(a,b,c){A.P(c)
a.$flags&2&&A.b(a)
A.bC(b,a,a.length)
a[b]=c},
E(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.b(a,5)
if(t.eB.b(d)){this.es(a,b,c,d,e)
return}this.dw(a,b,c,d,e)},
G(a,b,c,d){return this.E(a,b,c,d,0)},
$io:1,
$ik:1,
$in:1}
A.fb.prototype={
gY(a){return B.dw},
$iF:1}
A.fc.prototype={
gY(a){return B.dx},
$iF:1}
A.fd.prototype={
gY(a){return B.dy},
u(a,b){A.bC(b,a,a.length)
return a[b]},
$iF:1,
$ieX:1}
A.fe.prototype={
gY(a){return B.dz},
u(a,b){A.bC(b,a,a.length)
return a[b]},
$iF:1,
$ikP:1}
A.ff.prototype={
gY(a){return B.dA},
u(a,b){A.bC(b,a,a.length)
return a[b]},
$iF:1}
A.dB.prototype={
gY(a){return B.dC},
u(a,b){A.bC(b,a,a.length)
return a[b]},
$iF:1,
$il1:1}
A.dD.prototype={
gY(a){return B.dD},
u(a,b){A.bC(b,a,a.length)
return a[b]},
$iF:1,
$ii6:1}
A.dE.prototype={
gY(a){return B.dE},
gk(a){return a.length},
u(a,b){A.bC(b,a,a.length)
return a[b]},
$iF:1}
A.aL.prototype={
gY(a){return B.dF},
gk(a){return a.length},
u(a,b){A.bC(b,a,a.length)
return a[b]},
aE(a,b,c){return new Uint8Array(a.subarray(b,A.ln(b,c,a.length)))},
b2(a,b){return this.aE(a,b,null)},
$iF:1,
$iaL:1,
$iaB:1}
A.e1.prototype={}
A.e2.prototype={}
A.e3.prototype={}
A.e4.prototype={}
A.b2.prototype={
h(a){return A.ee(v.typeUniverse,this,a)},
O(a){return A.n7(v.typeUniverse,this,a)}}
A.fJ.prototype={}
A.jF.prototype={
j(a){return A.aQ(this.a,null)}}
A.fI.prototype={
j(a){return this.a}}
A.ea.prototype={$ibw:1}
A.iU.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:17}
A.iT.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:33}
A.iV.prototype={
$0(){this.a.$0()},
$S:13}
A.iW.prototype={
$0(){this.a.$0()},
$S:13}
A.jD.prototype={
fD(a,b){if(self.setTimeout!=null)self.setTimeout(A.cX(new A.jE(this,b),0),a)
else throw A.c(A.bT("`setTimeout()` not found."))}}
A.jE.prototype={
$0(){this.b.$0()},
$S:0}
A.fC.prototype={
cR(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.dH(a)
else{s=r.a
if(q.h("az<1>").b(a))s.dL(a)
else s.dP(a)}},
cS(a,b){var s=this.a
if(this.b)s.cg(new A.aV(a,b))
else s.cc(new A.aV(a,b))}}
A.jP.prototype={
$1(a){return this.a.$2(0,a)},
$S:4}
A.jQ.prototype={
$2(a,b){this.a.$2(1,new A.dk(a,t.l.a(b)))},
$S:42}
A.kb.prototype={
$2(a,b){this.a(A.P(a),b)},
$S:40}
A.aV.prototype={
j(a){return A.y(this.a)},
$iM:1,
gb1(){return this.b}}
A.hG.prototype={
$0(){this.c.a(null)
this.b.fP(null)},
$S:0}
A.fG.prototype={
cS(a,b){var s=this.a
if((s.a&30)!==0)throw A.c(A.aq("Future already completed"))
s.cc(A.r1(a,b))},
eP(a){return this.cS(a,null)}}
A.dU.prototype={
cR(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.c(A.aq("Future already completed"))
s.dH(r.h("1/").a(a))}}
A.cg.prototype={
iE(a){if((this.c&15)!==6)return!0
return this.b.b.df(t.al.a(this.d),a.a,t.y,t.K)},
iy(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.iV(q,m,a.b,o,n,t.l)
else p=l.df(t.w.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.J.b(A.ao(s))){if((r.c&1)!==0)throw A.c(A.D("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.c(A.D("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.Z.prototype={
f9(a,b,c){var s,r,q=this.$ti
q.O(c).h("1/(2)").a(a)
s=$.U
if(s===B.n){if(!t.Q.b(b)&&!t.w.b(b))throw A.c(A.b_(b,"onError",u.c))}else{c.h("@<0/>").O(q.c).h("1(2)").a(a)
b=A.rB(b,s)}r=new A.Z(s,c.h("Z<0>"))
this.ca(new A.cg(r,3,a,b,q.h("@<1>").O(c).h("cg<1,2>")))
return r},
eA(a,b,c){var s,r=this.$ti
r.O(c).h("1/(2)").a(a)
s=new A.Z($.U,c.h("Z<0>"))
this.ca(new A.cg(s,19,a,b,r.h("@<1>").O(c).h("cg<1,2>")))
return s},
hU(a){this.a=this.a&1|16
this.c=a},
bE(a){this.a=a.a&30|this.a&1
this.c=a.c},
ca(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.ca(a)
return}r.bE(s)}A.h7(null,null,r.b,t.M.a(new A.jg(r,a)))}},
ek(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.ek(a)
return}m.bE(n)}l.a=m.bJ(a)
A.h7(null,null,m.b,t.M.a(new A.jl(l,m)))}},
bl(){var s=t.F.a(this.c)
this.c=null
return this.bJ(s)},
bJ(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
fP(a){var s,r=this,q=r.$ti
q.h("1/").a(a)
if(q.h("az<1>").b(a))A.jj(a,r,!0)
else{s=r.bl()
q.c.a(a)
r.a=8
r.c=a
A.ch(r,s)}},
dP(a){var s,r=this
r.$ti.c.a(a)
s=r.bl()
r.a=8
r.c=a
A.ch(r,s)},
fQ(a){var s,r,q=this
if((a.a&16)!==0){s=q.b===a.b
s=!(s||s)}else s=!1
if(s)return
r=q.bl()
q.bE(a)
A.ch(q,r)},
cg(a){var s=this.bl()
this.hU(a)
A.ch(this,s)},
dH(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("az<1>").b(a)){this.dL(a)
return}this.fF(a)},
fF(a){var s=this
s.$ti.c.a(a)
s.a^=2
A.h7(null,null,s.b,t.M.a(new A.ji(s,a)))},
dL(a){A.jj(this.$ti.h("az<1>").a(a),this,!1)
return},
cc(a){this.a^=2
A.h7(null,null,this.b,t.M.a(new A.jh(this,a)))},
$iaz:1}
A.jg.prototype={
$0(){A.ch(this.a,this.b)},
$S:0}
A.jl.prototype={
$0(){A.ch(this.b,this.a.a)},
$S:0}
A.jk.prototype={
$0(){A.jj(this.a.a,this.b,!0)},
$S:0}
A.ji.prototype={
$0(){this.a.dP(this.b)},
$S:0}
A.jh.prototype={
$0(){this.a.cg(this.b)},
$S:0}
A.jo.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
j=q.b.b.iU(t.fO.a(q.d),t.z)}catch(p){s=A.ao(p)
r=A.cq(p)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
o=r
if(o==null)o=A.kJ(q)
n=k.a
n.c=new A.aV(q,o)
q=n}q.b=!0
return}if(j instanceof A.Z&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.Z){m=k.b.a
l=new A.Z(m.b,m.$ti)
j.f9(new A.jp(l,m),new A.jq(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.jp.prototype={
$1(a){this.a.fQ(this.b)},
$S:17}
A.jq.prototype={
$2(a,b){A.cl(a)
t.l.a(b)
this.a.cg(new A.aV(a,b))},
$S:31}
A.jn.prototype={
$0(){var s,r,q,p,o,n,m,l
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
q.c=p.b.b.df(o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(l){s=A.ao(l)
r=A.cq(l)
q=s
p=r
if(p==null)p=A.kJ(q)
o=this.a
o.c=new A.aV(q,p)
o.b=!0}},
$S:0}
A.jm.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.iE(s)&&p.a.e!=null){p.c=p.a.iy(s)
p.b=!1}}catch(o){r=A.ao(o)
q=A.cq(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.kJ(p)
m=l.b
m.c=new A.aV(p,n)
p=m}p.b=!0}},
$S:0}
A.fD.prototype={}
A.fX.prototype={}
A.ef.prototype={$imE:1}
A.fR.prototype={
iW(a){var s,r,q
t.M.a(a)
try{if(B.n===$.U){a.$0()
return}A.nu(null,null,this,a,t.H)}catch(q){s=A.ao(q)
r=A.cq(q)
A.lv(A.cl(s),t.l.a(r))}},
eL(a){return new A.jB(this,t.M.a(a))},
iU(a,b){b.h("0()").a(a)
if($.U===B.n)return a.$0()
return A.nu(null,null,this,a,b)},
df(a,b,c,d){c.h("@<0>").O(d).h("1(2)").a(a)
d.a(b)
if($.U===B.n)return a.$1(b)
return A.rM(null,null,this,a,b,c,d)},
iV(a,b,c,d,e,f){d.h("@<0>").O(e).O(f).h("1(2,3)").a(a)
e.a(b)
f.a(c)
if($.U===B.n)return a.$2(b,c)
return A.rL(null,null,this,a,b,c,d,e,f)},
f5(a,b,c,d){return b.h("@<0>").O(c).O(d).h("1(2,3)").a(a)}}
A.jB.prototype={
$0(){return this.a.iW(this.b)},
$S:0}
A.k6.prototype={
$0(){A.mg(this.a,this.b)},
$S:0}
A.bz.prototype={
gC(a){var s=this,r=new A.e_(s,s.r,A.p(s).h("e_<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gS(a){return this.a===0},
gaG(a){return this.a!==0},
W(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.fT(b)},
fT(a){var s=this.d
if(s==null)return!1
return this.e6(s[this.dR(a)],a)>=0},
n(a,b){var s,r,q=this
A.p(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.dO(s==null?q.b=A.lg():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.dO(r==null?q.c=A.lg():r,b)}else return q.fO(b)},
fO(a){var s,r,q,p=this
A.p(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.lg()
r=p.dR(a)
q=s[r]
if(q==null)s[r]=[p.cf(a)]
else{if(p.e6(q,a)>=0)return!1
q.push(p.cf(a))}return!0},
dO(a,b){A.p(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.cf(b)
return!0},
cf(a){var s=this,r=new A.fN(A.p(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
dR(a){return J.b6(a)&1073741823},
e6(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.X(a[r].a,b))return r
return-1},
$imo:1}
A.fN.prototype={}
A.e_.prototype={
gB(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.c(A.at(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iE:1}
A.w.prototype={
gC(a){return new A.b9(a,this.gk(a),A.aS(a).h("b9<w.E>"))},
X(a,b){return this.u(a,b)},
gS(a){return this.gk(a)===0},
gaG(a){return!this.gS(a)},
bq(a,b){var s,r
A.aS(a).h("A(w.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(!b.$1(this.u(a,r)))return!1
if(s!==this.gk(a))throw A.c(A.at(a))}return!0},
bf(a,b,c,d){var s,r,q
d.a(b)
A.aS(a).O(d).h("1(1,w.E)").a(c)
s=this.gk(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.u(a,q))
if(s!==this.gk(a))throw A.c(A.at(a))}return r},
ah(a,b){return A.cc(a,b,null,A.aS(a).h("w.E"))},
dg(a,b){return A.cc(a,0,A.ep(b,"count",t.S),A.aS(a).h("w.E"))},
M(a,b,c,d){var s
A.aS(a).h("w.E?").a(d)
A.aM(b,c,this.gk(a))
for(s=b;s<c;++s)this.i(a,s,d)},
E(a,b,c,d,e){var s,r,q,p,o
A.aS(a).h("k<w.E>").a(d)
A.aM(b,c,this.gk(a))
s=c-b
if(s===0)return
A.ak(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.d1(d,e).fa(0,!1)
r=0}p=J.bD(q)
if(r+s>p.gk(q))throw A.c(A.mi())
if(r<b)for(o=s-1;o>=0;--o)this.i(a,b+o,p.u(q,r+o))
else for(o=0;o<s;++o)this.i(a,b+o,p.u(q,r+o))},
G(a,b,c,d){return this.E(a,b,c,d,0)},
eV(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.X(this.u(a,s),b))return s
return-1},
au(a,b,c){A.aS(a).h("k<w.E>").a(c)
this.G(a,b,b+c.length,c)},
j(a){return A.hJ(a,"[","]")}}
A.T.prototype={
bg(a,b){var s,r,q,p=A.p(this)
p.h("~(T.K,T.V)").a(b)
for(s=this.gb_(),s=s.gC(s),p=p.h("T.V");s.q();){r=s.gB()
q=this.u(0,r)
b.$2(r,q==null?p.a(q):q)}},
geU(){return this.gb_().f_(0,new A.hP(this),A.p(this).h("aW<T.K,T.V>"))},
gk(a){var s=this.gb_()
return s.gk(s)},
gS(a){var s=this.gb_()
return s.gS(s)},
j(a){return A.mp(this)},
$ibK:1}
A.hP.prototype={
$1(a){var s=this.a,r=A.p(s)
r.h("T.K").a(a)
s=s.u(0,a)
if(s==null)s=r.h("T.V").a(s)
return new A.aW(a,s,r.h("aW<T.K,T.V>"))},
$S(){return A.p(this.a).h("aW<T.K,T.V>(T.K)")}}
A.hQ.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.y(a)
r.a=(r.a+=s)+": "
s=A.y(b)
r.a+=s},
$S:9}
A.bQ.prototype={
gS(a){return this.gk(this)===0},
gaG(a){return this.gk(this)!==0},
j(a){return A.hJ(this,"{","}")},
ah(a,b){return A.mA(this,b,A.p(this).c)},
X(a,b){var s,r
A.ak(b,"index")
s=this.gC(this)
for(r=b;s.q();){if(r===0)return s.gB();--r}throw A.c(A.hI(b,b-r,this,"index"))},
$io:1,
$ik:1}
A.e7.prototype={}
A.fL.prototype={
u(a,b){var s,r=this.b
if(r==null)return this.c.u(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.hF(b):s}},
gk(a){return this.b==null?this.c.a:this.bF().length},
gS(a){return this.gk(0)===0},
gb_(){if(this.b==null){var s=this.c
return new A.aI(s,A.p(s).h("aI<1>"))}return new A.fM(this)},
bg(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.bg(0,b)
s=o.bF()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.jT(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.c(A.at(o))}},
bF(){var s=t.bE.a(this.c)
if(s==null)s=this.c=A.j(Object.keys(this.a),t.s)
return s},
hF(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.jT(this.a[a])
return this.b[a]=s}}
A.fM.prototype={
gk(a){return this.a.gk(0)},
X(a,b){var s=this.a
if(s.b==null)s=s.gb_().X(0,b)
else{s=s.bF()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gC(a){var s=this.a
if(s.b==null){s=s.gb_()
s=s.gC(s)}else{s=s.bF()
s=new J.c4(s,s.length,A.V(s).h("c4<1>"))}return s}}
A.jJ.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:10}
A.jI.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:10}
A.ez.prototype={
eR(a,b){t.L.a(a)
if(b===!0)return B.ar.F(a)
else return B.aq.F(a)}}
A.h1.prototype={
F(a){var s,r,q,p,o,n
A.z(a)
s=a.length
r=A.aM(0,null,s)
q=new Uint8Array(r)
for(p=~this.a,o=0;o<r;++o){if(!(o<s))return A.a(a,o)
n=a.charCodeAt(o)
if((n&p)!==0)throw A.c(A.b_(a,"string","Contains invalid characters."))
if(!(o<r))return A.a(q,o)
q[o]=n}return q}}
A.eA.prototype={}
A.h0.prototype={
F(a){var s,r,q,p,o
t.L.a(a)
s=a.length
r=A.aM(0,null,s)
for(q=~this.b,p=0;p<r;++p){if(!(p<s))return A.a(a,p)
o=a[p]
if((o&q)!==0){if(!this.a)throw A.c(A.t("Invalid value in input: "+o,null,null))
return this.fU(a,0,r)}}return A.bu(a,0,r)},
fU(a,b,c){var s,r,q,p,o
t.L.a(a)
for(s=~this.b,r=a.length,q=b,p="";q<c;++q){if(!(q<r))return A.a(a,q)
o=a[q]
p+=A.R((o&s)!==0?65533:o)}return p.charCodeAt(0)==0?p:p}}
A.da.prototype={}
A.cv.prototype={
gcW(){return this.a},
iG(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=u.f,a="Invalid base64 encoding length ",a0=a3.length,a1=A.aM(0,null,a0),a2=$.lP()
for(s=a2.length,r=null,q=0,p=-1,o=-1,n=0,m=0;m<a1;m=l){l=m+1
if(!(m<a0))return A.a(a3,m)
k=a3.charCodeAt(m)
if(k===37){j=l+2
if(j<=a1){if(!(l<a0))return A.a(a3,l)
i=A.nL(a3.charCodeAt(l))
h=l+1
if(!(h<a0))return A.a(a3,h)
g=A.nL(a3.charCodeAt(h))
f=i*16+g-(g&256)
if(f===37)f=-1
l=j}else f=-1}else f=k
if(0<=f&&f<=127){if(!(f>=0&&f<s))return A.a(a2,f)
e=a2[f]
if(e>=0){if(!(e<64))return A.a(b,e)
f=b.charCodeAt(e)
if(f===k)continue
k=f}else{if(e===-1){if(p<0){h=r==null?null:r.a.length
if(h==null)h=0
p=h+(m-q)
o=m}++n
if(k===61)continue}k=f}if(e!==-2){if(r==null){r=new A.bc("")
h=r}else h=r
h.a+=B.h.a9(a3,q,m)
d=A.R(k)
h.a+=d
q=l
continue}}throw A.c(A.t("Invalid base64 data",a3,m))}if(r!=null){a0=B.h.a9(a3,q,a1)
a0=r.a+=a0
s=a0.length
if(p>=0)A.m8(a3,o,a1,p,n,s)
else{c=B.a.v(s-1,4)+1
if(c===1)throw A.c(A.t(a,a3,a1))
while(c<4){a0+="="
r.a=a0;++c}}a0=r.a
return B.h.f7(a3,0,a1,a0.charCodeAt(0)==0?a0:a0)}if(p>=0)A.m8(a3,o,a1,p,n,a1)
else{c=B.a.v(a1,4)
if(c===1)throw A.c(A.t(a,a3,a1))
if(c>1)a3=B.h.f7(a3,a1,a1,c===2?"==":"=")}return a3}}
A.db.prototype={
F(a){var s
t.L.a(a)
s=a.length
if(s===0)return""
s=new A.iY(this.a?"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_":u.f).il(a,0,s,!0)
s.toString
return A.bu(s,0,null)}}
A.iY.prototype={
il(a,b,c,d){var s,r,q,p,o
t.L.a(a)
s=this.a
r=(s&3)+(c-b)
q=B.a.p(r,3)
p=q*4
if(r-q*3>0)p+=4
o=new Uint8Array(p)
this.a=A.pS(this.b,a,b,c,!0,o,0,s)
if(p>0)return o
return null}}
A.eE.prototype={
F(a){var s,r,q,p
A.z(a)
s=A.aM(0,null,a.length)
if(0===s)return new Uint8Array(0)
r=new A.iX()
q=r.ia(a,0,s)
q.toString
p=r.a
if(p<-1)A.f(A.t("Missing padding character",a,s))
if(p>0)A.f(A.t("Invalid length, must be multiple of four",a,s))
r.a=-1
return q}}
A.iX.prototype={
ia(a,b,c){var s,r=this,q=r.a
if(q<0){r.a=A.mO(a,b,c,q)
return null}if(b===c)return new Uint8Array(0)
s=A.pP(a,b,c,q)
r.a=A.pR(a,b,c,s,0,r.a)
return s}}
A.eJ.prototype={$ib3:1}
A.cP.prototype={}
A.as.prototype={}
A.G.prototype={
aL(a){A.p(this).h("b3<G.T>").a(a)
throw A.c(A.bT("This converter does not support chunked conversions: "+this.j(0)))}}
A.eN.prototype={}
A.du.prototype={
j(a){var s=A.eP(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.f4.prototype={
j(a){return"Cyclic error in JSON stringify"}}
A.f3.prototype={
cT(a,b){var s=A.rr(a,this.gii().a)
return s},
bS(a,b){var s=A.q4(a,this.gcW().b,null)
return s},
gcW(){return B.cD},
gii(){return B.cC}}
A.f6.prototype={}
A.f5.prototype={}
A.jx.prototype={
fd(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.h.a9(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
o=A.R(117)
s.a+=o
o=A.R(100)
s.a+=o
o=p>>>8&15
o=A.R(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.R(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.R(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.h.a9(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
switch(p){case 8:o=A.R(98)
s.a+=o
break
case 9:o=A.R(116)
s.a+=o
break
case 10:o=A.R(110)
s.a+=o
break
case 12:o=A.R(102)
s.a+=o
break
case 13:o=A.R(114)
s.a+=o
break
default:o=A.R(117)
s.a+=o
o=A.R(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.R(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.R(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.h.a9(a,r,q)
r=q+1
o=A.R(92)
s.a+=o
o=A.R(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.h.a9(a,r,m)},
ce(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.c(new A.f4(a,null))}B.b.n(s,a)},
c5(a){var s,r,q,p,o=this
if(o.fc(a))return
o.ce(a)
try{s=o.b.$1(a)
if(!o.fc(s)){q=A.ml(a,null,o.gej())
throw A.c(q)}q=o.a
if(0>=q.length)return A.a(q,-1)
q.pop()}catch(p){r=A.ao(p)
q=A.ml(a,r,o.gej())
throw A.c(q)}},
fc(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.I.j(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.fd(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.ce(a)
q.j3(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return!0}else if(a instanceof A.T){q.ce(a)
r=q.j4(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return r}else return!1},
j3(a){var s,r,q=this.c
q.a+="["
s=J.bD(a)
if(s.gaG(a)){this.c5(s.u(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.c5(s.u(a,r))}}q.a+="]"},
j4(a){var s,r,q,p,o,n,m=this,l={}
if(a.gS(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.cG(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.bg(0,new A.jy(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.fd(A.z(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.a(r,n)
m.c5(r[n])}p.a+="}"
return!0}}
A.jy.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.i(s,r.a++,a)
B.b.i(s,r.a++,b)},
$S:9}
A.jw.prototype={
gej(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.f7.prototype={
bp(a){var s
t.L.a(a)
s=B.cE.F(a)
return s}}
A.f8.prototype={}
A.fv.prototype={
bp(a){t.L.a(a)
return B.dG.F(a)}}
A.fx.prototype={
F(a){var s,r,q,p,o
A.z(a)
s=a.length
r=A.aM(0,null,s)
if(r===0)return new Uint8Array(0)
q=new Uint8Array(r*3)
p=new A.jK(q)
if(p.hd(a,0,r)!==r){o=r-1
if(!(o>=0&&o<s))return A.a(a,o)
p.cK()}return B.c.aE(q,0,p.b)}}
A.jK.prototype={
cK(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.b(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
i5(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.b(r)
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
return!0}else{n.cK()
return!1}},
hd(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.b(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.i5(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cK()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.b(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.b(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.fw.prototype={
F(a){return new A.h2(this.a).dS(t.L.a(a),0,null,!0)}}
A.h2.prototype={
dS(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.aM(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.qo(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.qn(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.cj(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.qp(o)
l.b=0
throw A.c(A.t(m,a,p+l.c))}return n},
cj(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.p(b+c,2)
r=q.cj(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.cj(a,s,c,d)}return q.ie(a,b,c,d)},
ie(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.bc(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.R(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.R(h)
e.a+=p
break
case 65:p=A.R(h)
e.a+=p;--d
break
default:p=A.R(h)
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
p=A.R(a[l])
e.a+=p}else{p=A.bu(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.R(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.N.prototype={
a6(a){var s,r,q=this,p=q.c
if(p===0)return q
s=!q.a
r=q.b
p=A.a2(p,r)
return new A.N(p===0?!1:s,r,p)},
h5(a){var s,r,q,p,o,n,m,l=this.c
if(l===0)return $.a6()
s=l+a
r=this.b
q=new Uint16Array(s)
for(p=l-1,o=r.length;p>=0;--p){n=p+a
if(!(p<o))return A.a(r,p)
m=r[p]
if(!(n>=0&&n<s))return A.a(q,n)
q[n]=m}o=this.a
n=A.a2(s,q)
return new A.N(n===0?!1:o,q,n)},
h6(a){var s,r,q,p,o,n,m,l,k=this,j=k.c
if(j===0)return $.a6()
s=j-a
if(s<=0)return k.a?$.lR():$.a6()
r=k.b
q=new Uint16Array(s)
for(p=r.length,o=a;o<j;++o){n=o-a
if(!(o>=0&&o<p))return A.a(r,o)
m=r[o]
if(!(n<s))return A.a(q,n)
q[n]=m}n=k.a
m=A.a2(s,q)
l=new A.N(m===0?!1:n,q,m)
if(n)for(o=0;o<a;++o){if(!(o<p))return A.a(r,o)
if(r[o]!==0)return l.a8(0,$.ad())}return l},
m(a,b){var s,r,q,p,o,n=this
if(b<0)throw A.c(A.D("shift-amount must be posititve "+b,null))
s=n.c
if(s===0)return n
r=B.a.p(b,16)
if(B.a.v(b,16)===0)return n.h5(r)
q=s+r+1
p=new Uint16Array(q)
A.mU(n.b,s,b,p)
s=n.a
o=A.a2(q,p)
return new A.N(o===0?!1:s,p,o)},
ag(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(b<0)throw A.c(A.D("shift-amount must be posititve "+b,null))
s=j.c
if(s===0)return j
r=B.a.p(b,16)
q=B.a.v(b,16)
if(q===0)return j.h6(r)
p=s-r
if(p<=0)return j.a?$.lR():$.a6()
o=j.b
n=new Uint16Array(p)
A.bV(o,s,b,n)
s=j.a
m=A.a2(p,n)
l=new A.N(m===0?!1:s,n,m)
if(s){s=o.length
if(!(r>=0&&r<s))return A.a(o,r)
if((o[r]&B.a.m(1,q)-1)!==0)return l.a8(0,$.ad())
for(k=0;k<r;++k){if(!(k<s))return A.a(o,k)
if(o[k]!==0)return l.a8(0,$.ad())}}return l},
J(a,b){var s,r
t.V.a(b)
s=this.a
if(s===b.a){r=A.ag(this.b,this.c,b.b,b.c)
return s?0-r:r}return s?-1:1},
b3(a,b){var s,r,q,p=this,o=p.c,n=a.c
if(o<n)return a.b3(p,b)
if(o===0)return $.a6()
if(n===0)return p.a===b?p:p.a6(0)
s=o+1
r=new Uint16Array(s)
A.be(p.b,o,a.b,n,r)
q=A.a2(s,r)
return new A.N(q===0?!1:b,r,q)},
av(a,b){var s,r,q,p=this,o=p.c
if(o===0)return $.a6()
s=a.c
if(s===0)return p.a===b?p:p.a6(0)
r=new Uint16Array(o)
A.O(p.b,o,a.b,s,r)
q=A.a2(o,r)
return new A.N(q===0?!1:b,r,q)},
dB(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c
k=k<j?k:j
s=this.b
r=a.b
q=new Uint16Array(k)
for(p=s.length,o=r.length,n=0;n<k;++n){if(!(n<p))return A.a(s,n)
m=s[n]
if(!(n<o))return A.a(r,n)
l=r[n]
if(!(n<k))return A.a(q,n)
q[n]=m&l}p=A.a2(k,q)
return new A.N(p===0?!1:b,q,p)},
dA(a,b){var s,r,q,p,o,n=this.c,m=this.b,l=a.b,k=new Uint16Array(n),j=a.c
if(n<j)j=n
for(s=m.length,r=l.length,q=0;q<j;++q){if(!(q<s))return A.a(m,q)
p=m[q]
if(!(q<r))return A.a(l,q)
o=l[q]
if(!(q<n))return A.a(k,q)
k[q]=p&~o}for(q=j;q<n;++q){if(!(q>=0&&q<s))return A.a(m,q)
r=m[q]
if(!(q<n))return A.a(k,q)
k[q]=r}s=A.a2(n,k)
return new A.N(s===0?!1:b,k,s)},
dC(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c,i=k>j?k:j,h=this.b,g=a.b,f=new Uint16Array(i)
if(k<j){s=k
r=a}else{s=j
r=this}for(q=h.length,p=g.length,o=0;o<s;++o){if(!(o<q))return A.a(h,o)
n=h[o]
if(!(o<p))return A.a(g,o)
m=g[o]
if(!(o<i))return A.a(f,o)
f[o]=n|m}l=r.b
for(q=l.length,o=s;o<i;++o){if(!(o>=0&&o<q))return A.a(l,o)
p=l[o]
if(!(o<i))return A.a(f,o)
f[o]=p}q=A.a2(i,f)
return new A.N(q===0?!1:b,f,q)},
bz(a,b){var s,r,q,p=this
t.V.a(b)
if(p.c===0||b.c===0)return $.a6()
s=p.a
if(s===b.a){if(s){s=$.ad()
return p.av(s,!0).dC(b.av(s,!0),!0).b3(s,!0)}return p.dB(b,!1)}if(s){r=p
q=b}else{r=b
q=p}return q.dA(r.av($.ad(),!1),!1)},
dr(a,b){var s,r,q,p=this
if(p.c===0)return b
if(b.c===0)return p
s=p.a
if(s===b.a){if(s){s=$.ad()
return p.av(s,!0).dB(b.av(s,!0),!0).b3(s,!0)}return p.dC(b,!1)}if(s){r=p
q=b}else{r=b
q=p}s=$.ad()
return r.av(s,!0).dA(q,!0).b3(s,!0)},
D(a,b){var s,r,q=this,p=q.c
if(p===0)return b
s=b.c
if(s===0)return q
r=q.a
if(r===b.a)return q.b3(b,r)
if(A.ag(q.b,p,b.b,s)>=0)return q.av(b,r)
return b.av(q,!r)},
a8(a,b){var s,r,q=this,p=q.c
if(p===0)return b.a6(0)
s=b.c
if(s===0)return q
r=q.a
if(r!==b.a)return q.b3(b,r)
if(A.ag(q.b,p,b.b,s)>=0)return q.av(b,r)
return b.av(q,!r)},
a0(a,b){var s,r,q,p,o,n,m,l=this.c,k=b.c
if(l===0||k===0)return $.a6()
s=l+k
r=this.b
q=b.b
p=new Uint16Array(s)
for(o=q.length,n=0;n<k;){if(!(n<o))return A.a(q,n)
A.le(q[n],r,0,p,n,l);++n}o=this.a!==b.a
m=A.a2(s,p)
return new A.N(m===0?!1:o,p,m)},
cm(a){var s,r,q,p
if(this.c<a.c)return $.a6()
this.dZ(a)
s=$.l9.a1()-$.dV.a1()
r=A.cO($.l8.a1(),$.dV.a1(),$.l9.a1(),s)
q=A.a2(s,r)
p=new A.N(!1,r,q)
return this.a!==a.a&&q>0?p.a6(0):p},
b6(a){var s,r,q,p=this
if(p.c<a.c)return p
p.dZ(a)
s=A.cO($.l8.a1(),0,$.dV.a1(),$.dV.a1())
r=A.a2($.dV.a1(),s)
q=new A.N(!1,s,r)
if($.la.a1()>0)q=q.ag(0,$.la.a1())
return p.a&&q.c>0?q.a6(0):q},
dZ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.c
if(b===$.mR&&a.c===$.mT&&c.b===$.mQ&&a.b===$.mS)return
s=a.b
r=a.c
q=r-1
if(!(q>=0&&q<s.length))return A.a(s,q)
p=16-B.a.gA(s[q])
if(p>0){o=new Uint16Array(r+5)
n=A.ld(s,r,p,o)
m=new Uint16Array(b+5)
l=A.ld(c.b,b,p,m)}else{m=A.cO(c.b,0,b,b+2)
n=r
o=s
l=b}q=n-1
if(!(q>=0&&q<o.length))return A.a(o,q)
k=o[q]
j=l-n
i=new Uint16Array(l)
h=A.lc(o,n,j,i)
g=l+1
q=m.$flags|0
if(A.ag(m,l,i,h)>=0){q&2&&A.b(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=1
A.O(m,g,i,h,m)}else{q&2&&A.b(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=0}q=n+2
f=new Uint16Array(q)
if(!(n>=0&&n<q))return A.a(f,n)
f[n]=1
A.O(f,n+1,o,n,f)
e=l-1
for(q=m.length;j>0;){d=A.pU(k,m,e);--j
A.le(d,f,0,m,j,n)
if(!(e>=0&&e<q))return A.a(m,e)
if(m[e]<d){h=A.lc(f,n,j,i)
A.O(m,g,i,h,m)
while(--d,m[e]<d)A.O(m,g,i,h,m)}--e}$.mQ=c.b
$.mR=b
$.mS=s
$.mT=r
$.l8.b=m
$.l9.b=g
$.dV.b=n
$.la.b=p},
gK(a){var s,r,q,p,o=new A.j_(),n=this.c
if(n===0)return 6707
s=this.a?83585:429689
for(r=this.b,q=r.length,p=0;p<n;++p){if(!(p<q))return A.a(r,p)
s=o.$2(s,r[p])}return new A.j0().$1(s)},
a_(a,b){if(b==null)return!1
return b instanceof A.N&&this.J(0,b)===0},
gA(a){var s,r,q,p,o,n,m=this.c
if(m===0)return 0
s=this.b
r=m-1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=16*r+B.a.gA(p)
if(!this.a)return o
if((p&p-1)!==0)return o
for(n=m-2;n>=0;--n){if(!(n<q))return A.a(s,n)
if(s[n]!==0)return o}return o-1},
P(a,b){if(b.c===0)throw A.c(B.F)
return this.cm(b)},
c2(a,b){if(b.c===0)throw A.c(B.F)
return this.b6(b)},
v(a,b){var s
if(b.c===0)throw A.c(B.F)
s=this.b6(b)
if(s.a)s=b.a?s.a8(0,b):s.D(0,b)
return s},
geX(a){var s
if(this.c!==0){s=this.b
if(0>=s.length)return A.a(s,0)
s=(s[0]&1)===0}else s=!0
return s},
d9(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(b.a)throw A.c(A.D("exponent must be positive: "+b.j(0),null))
if(c.J(0,$.a6())<=0)throw A.c(A.D("modulus must be strictly positive: "+c.j(0),null))
if(b.c===0)return $.ad()
s=c.c
r=2*s+4
q=b.gA(0)
if(q<=0)return $.ad()
p=c.b
o=s-1
if(!(o>=0&&o<p.length))return A.a(p,o)
n=new A.iZ(c,c.m(0,16-B.a.gA(p[o])))
m=new Uint16Array(r)
l=new Uint16Array(r)
k=new Uint16Array(s)
j=n.eQ(this,k)
for(i=j-1;i>=0;--i){if(!(i<s))return A.a(k,i)
p=k[i]
if(!(i<r))return A.a(m,i)
m[i]=p}for(h=q-2,g=j;h>=0;--h){f=n.fo(m,g,l)
if(b.bz(0,$.ad().m(0,h)).c!==0)g=n.ep(m,A.pV(l,f,k,j,m))
else{g=f
e=l
l=m
m=e}}p=A.a2(g,m)
return new A.N(!1,m,p)},
d8(a,b){var s,r=this,q=$.a6()
if(b.J(0,q)<=0)throw A.c(A.D("Modulus must be strictly positive: "+b.j(0),null))
s=b.J(0,$.ad())
if(s===0)return q
return A.mP(b,r.a||A.ag(r.b,r.c,b.b,b.c)>=0?r.v(0,b):r,!0)},
ff(a,b){var s=this
if(s.c===0)return b.a?b.a6(0):b
if(b.c===0)return s.a?s.a6(0):s
return A.mP(s,b,!1)},
c3(a){var s,r,q,p
for(s=this.c-1,r=this.b,q=r.length,p=0;s>=0;--s){if(!(s<q))return A.a(r,s)
p=p*65536+r[s]}return this.a?-p:p},
j(a){var s,r,q,p,o,n=this,m=n.c
if(m===0)return"0"
if(m===1){if(n.a){m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.j(-m[0])}m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.j(m[0])}s=A.j([],t.s)
m=n.a
r=m?n.a6(0):n
while(r.c>1){q=$.lQ()
if(q.c===0)A.f(B.F)
p=r.b6(q).j(0)
B.b.n(s,p)
o=p.length
if(o===1)B.b.n(s,"000")
if(o===2)B.b.n(s,"00")
if(o===3)B.b.n(s,"0")
r=r.cm(q)}q=r.b
if(0>=q.length)return A.a(q,0)
B.b.n(s,B.a.j(q[0]))
if(m)B.b.n(s,"-")
return new A.bP(s,t.bJ).bX(0)},
cJ(a){if(a<10)return 48+a
return 97+a-10},
ad(a,b){var s,r,q,p,o,n,m,l=this
if(b<2||b>36)throw A.c(A.a7(b,2,36,null,null))
s=l.c
if(s===0)return"0"
if(s===1){s=l.b
if(0>=s.length)return A.a(s,0)
r=B.a.ad(s[0],b)
if(l.a)return"-"+r
return r}if(b===16)return l.i0()
q=A.bU(b)
p=A.j([],t.t)
s=l.a
o=s?l.a6(0):l
for(n=q.c===0;o.c!==0;){if(n)A.f(B.F)
m=o.b6(q).c3(0)
o=o.cm(q)
B.b.n(p,l.cJ(m))}r=A.bu(new A.bP(p,t.d),0,null)
if(s)return"-"+r
return r},
i0(){var s,r,q,p,o,n,m,l=this,k=A.j([],t.t)
for(s=l.c-1,r=l.b,q=r.length,p=0;p<s;++p){if(!(p<q))return A.a(r,p)
o=r[p]
for(n=0;n<4;++n){B.b.n(k,l.cJ(o&15))
o=o>>>4}}if(!(s>=0&&s<q))return A.a(r,s)
m=r[s]
while(m!==0){B.b.n(k,l.cJ(m&15))
m=m>>>4}if(l.a)B.b.n(k,45)
return A.bu(new A.bP(k,t.d),0,null)},
$idc:1,
$iay:1}
A.j_.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:26}
A.j0.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:11}
A.iZ.prototype={
eQ(a,b){var s,r,q,p,o,n,m=a.a
if(!m){s=this.a
s=A.ag(a.b,a.c,s.b,s.c)>=0}else s=!0
if(s){s=this.a
r=a.b6(s)
if(m&&r.c>0)r=r.D(0,s)
q=r.c
p=r.b}else{q=a.c
p=a.b}for(m=p.length,s=b.$flags|0,o=q;--o,o>=0;){if(!(o<m))return A.a(p,o)
n=p[o]
s&2&&A.b(b)
if(!(o<b.length))return A.a(b,o)
b[o]=n}return q},
ep(a,b){var s
if(b<this.a.c)return b
s=A.a2(b,a)
return this.eQ(new A.N(!1,a,s).b6(this.b),a)},
fo(a,b,c){var s,r,q,p,o,n=A.a2(b,a),m=new A.N(!1,a,n),l=m.a0(0,m)
for(s=l.c,n=l.b,r=n.length,q=c.$flags|0,p=0;p<s;++p){if(!(p<r))return A.a(n,p)
o=n[p]
q&2&&A.b(c)
if(!(p<c.length))return A.a(c,p)
c[p]=o}for(n=2*b;s<n;++s){q&2&&A.b(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=0}return this.ep(c,n)}}
A.bl.prototype={
a_(a,b){if(b==null)return!1
return b instanceof A.bl&&this.a===b.a},
gK(a){return B.a.gK(this.a)},
J(a,b){return B.a.J(this.a,t.fu.a(b).a)},
j(a){var s,r,q,p,o=this.a,n=B.a.p(o,36e8)
o%=36e8
s=B.a.p(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.p(o,1e6)
p=q<10?"0":""
return""+n+":"+r+s+":"+p+q+"."+B.h.da(B.a.j(o%1e6),6,"0")},
$iay:1}
A.je.prototype={
j(a){return this.e3()}}
A.M.prototype={
gb1(){return A.ph(this)}}
A.eB.prototype={
j(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.eP(s)
return"Assertion failed"}}
A.bw.prototype={}
A.aU.prototype={
gcp(){return"Invalid argument"+(!this.a?"(s)":"")},
gco(){return""},
j(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.y(p),n=s.gcp()+q+o
if(!s.a)return n
return n+s.gco()+": "+A.eP(s.gd2())},
gd2(){return this.b}}
A.br.prototype={
gd2(){return A.nf(this.b)},
gcp(){return"RangeError"},
gco(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.y(q):""
else if(q==null)s=": Not greater than or equal to "+A.y(r)
else if(q>r)s=": Not in inclusive range "+A.y(r)+".."+A.y(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.y(r)
return s}}
A.eT.prototype={
gd2(){return A.P(this.b)},
gcp(){return"RangeError"},
gco(){if(A.P(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibr:1,
gk(a){return this.f}}
A.bd.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.ft.prototype={
j(a){return"UnimplementedError: "+this.a},
$ibd:1}
A.cb.prototype={
j(a){return"Bad state: "+this.a}}
A.eM.prototype={
j(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.eP(s)+"."}}
A.fg.prototype={
j(a){return"Out of Memory"},
gb1(){return null},
$iM:1}
A.dP.prototype={
j(a){return"Stack Overflow"},
gb1(){return null},
$iM:1}
A.jf.prototype={
j(a){return"Exception: "+this.a}}
A.h.prototype={
j(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.h.a9(e,0,75)+"..."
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
k=""}return g+l+B.h.a9(e,i,j)+k+"\n"+B.h.a0(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.y(f)+")"):g}}
A.eY.prototype={
gb1(){return null},
j(a){return"IntegerDivisionByZeroException"},
$iM:1,
$ibd:1}
A.k.prototype={
f_(a,b,c){var s=A.p(this)
return A.pb(this,s.O(c).h("1(k.E)").a(b),s.h("k.E"),c)},
bf(a,b,c,d){var s,r
d.a(b)
A.p(this).O(d).h("1(1,k.E)").a(c)
for(s=this.gC(this),r=b;s.q();)r=c.$2(r,s.gB())
return r},
bq(a,b){var s
A.p(this).h("A(k.E)").a(b)
for(s=this.gC(this);s.q();)if(!b.$1(s.gB()))return!1
return!0},
fa(a,b){var s=A.p(this).h("k.E")
if(b)s=A.b0(this,s)
else{s=A.b0(this,s)
s.$flags=1
s=s}return s},
gk(a){var s,r=this.gC(this)
for(s=0;r.q();)++s
return s},
gS(a){return!this.gC(this).q()},
gaG(a){return!this.gS(this)},
ah(a,b){return A.mA(this,b,A.p(this).h("k.E"))},
gaT(a){var s,r=this.gC(this)
if(!r.q())throw A.c(A.cz())
s=r.gB()
if(r.q())throw A.c(A.mj())
return s},
X(a,b){var s,r
A.ak(b,"index")
s=this.gC(this)
for(r=b;s.q();){if(r===0)return s.gB();--r}throw A.c(A.hI(b,b-r,this,"index"))},
j(a){return A.p2(this,"(",")")}}
A.aW.prototype={
j(a){return"MapEntry("+A.y(this.a)+": "+A.y(this.b)+")"}}
A.aj.prototype={
gK(a){return A.x.prototype.gK.call(this,0)},
j(a){return"null"}}
A.x.prototype={$ix:1,
a_(a,b){return this===b},
gK(a){return A.dH(this)},
j(a){return"Instance of '"+A.fj(this)+"'"},
gY(a){return A.tD(this)},
toString(){return this.j(this)}}
A.h_.prototype={
j(a){return""},
$ibR:1}
A.i2.prototype={
gik(){var s,r=this.b
if(r==null)r=$.kZ.$0()
s=r-this.a
if($.lN()===1000)return s
return B.a.p(s,1000)}}
A.fm.prototype={
gB(){return this.d},
q(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.qE(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iE:1}
A.bc.prototype={
gk(a){return this.a.length},
j(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ipq:1}
A.hT.prototype={
j(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.kt.prototype={
$1(a){return this.a.cR(this.b.h("0/?").a(a))},
$S:4}
A.ku.prototype={
$1(a){if(a==null)return this.a.eP(new A.hT(a===undefined))
return this.a.eP(a)},
$S:4}
A.fK.prototype={
fC(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.c(A.bT("No source of cryptographically secure random numbers available."))},
f3(a){var s,r,q,p,o,n,m,l,k=null
if(a<=0||a>4294967296)throw A.c(new A.br(k,k,!1,k,k,"max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.b(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.P(Math.pow(256,s))
for(o=a-1,n=(a&o)===0;;){crypto.getRandomValues(J.c3(B.W.gN(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}},
$ipl:1}
A.eO.prototype={}
A.hH.prototype={
fw(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.c(B.aZ)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.c(B.cj)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.c(B.bZ)
j=B.a.m(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.i9.prototype={}
A.jM.prototype={
ig(a,b,c,d,e){var s,r=!0,q=a.a
a.a=B.E
try{s=A.nK("zlib",!0,r,new A.jN(this,a,b,!0,!1))
return s}finally{a.scQ(q)}},
fX(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i="Invalid zlib checksum",h=a.c,g=a.d
g===$&&A.d()
if(h>=g)return!1
A:{s=null
g=a.b
if((g==null?0:g.length-h)<2)return!1
g.toString
r=a.c=h+1
q=g.length
if(!(h>=0&&h<q))return A.a(g,h)
p=g[h]
h=a.c=r+1
if(!(r>=0&&r<q))return A.a(g,r)
o=g[r]
if((p&15)!==8)return!1
if(p>>>4>7)return!1
if(B.a.v(p*256+o,31)!==0)return!1
if((o>>>5&1)!==0){a.dd()
return!1}n=b instanceof A.b1&&b.b===0
g=n?b:null
r=null
q=a.b
h=q==null?0:q.length-h
if(h>=0&&h<8192)h=h<16?64:h*4
else h=r
if(g==null){if(h==null)h=32768
h=new A.b1(new Uint8Array(h),B.l)}else h=g
m=new A.eU(a,h,!0)
m.e8()
l=m.c.aK()
if(n){if(!m.f)return!1
h=a.b
if((h==null?0:h.length-a.c)<4)return!1
k=a.dd()
h=A.lz(l,1)
if(k!==h)throw A.c(A.kG(i))
break A}if(!m.f){b.af(l)
return!1}h=a.b
if((h==null?0:h.length-a.c)<4){b.af(l)
return!1}k=a.dd()
j=A.lz(l,1)
if(k!==j){b.af(l)
throw A.c(A.kG(i))}s=l
break A}if(s!=null)b.af(s)
return!0}}
A.jN.prototype={
$0(){var s=this
return s.a.fX(s.b,s.c,s.d,s.e)},
$S:7}
A.ib.prototype={}
A.jO.prototype={
is(a,b,c,d,e){var s=b.a
b.a=B.E
try{this.i6(a,b,c,e)}finally{b.scQ(s)}},
i6(a,b,c,d){var s,r,q,p,o,n,m,l,k,j
if(d===8)s=9
else s=d
r=(s-8<<4|8)>>>0
b.I(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.a.v(q+o,31)!==0;)++p
b.I(o)
n=a.c
m=A.tA(a)
a.c=n
o=a.gk(0)
A.oX(a,o,6,b,d)
o=m&255
l=m>>>24&255
k=m>>>16&255
j=m>>>8&255
if(b.a===B.E){b.I(l)
b.I(k)
b.I(j)
b.I(o)}else{b.I(o)
b.I(j)
b.I(k)
b.I(l)}}}
A.cQ.prototype={
e3(){return"_DeflateFlushMode."+this.b}}
A.hF.prototype={
ho(a,b,c){var s,r,q,p,o,n,m=this
if(c===8)c=9
s=!0
if(c>=9)if(c<=15)s=a>9
if(s)throw A.c(A.D("Invalid Deflate parameters",null))
r=m.hi(a)
if(r==null)return!1
$.b8.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(b!=null&&b>=0){s=b+262
q=9
for(;;){if(!(q<c&&B.a.t(1,q)<=s))break;++q}s=b+2
p=10
for(;;){if(!(p<14&&B.a.t(1,p)<s))break;++p}o=p
c=q}else o=14
m.as=c
s=m.Q=B.a.t(1,c)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.a.t(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.bU=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.oo()
s=m.R8
s.a=m.p2
s.c=$.on()
s=m.RG
s.a=m.p3
s.c=$.om()
m.ab=m.aa=0
m.br=8
m.e9()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
h1(a){var s,r,q,p,o=this,n=o.x
n===$&&A.d()
if(n!==0)o.cu()
n=o.a
s=n.c
n=n.d
n===$&&A.d()
r=!0
if(s>=n){n=o.k2
n===$&&A.d()
if(n===0)n=a!==B.M&&o.c!==666
else n=r}else n=r
if(n){switch($.b8.a1().e){case 0:q=o.h4(a)
break
case 1:q=o.h2(a)
break
case 2:q=o.h3(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.dH){o.T(2,3)
n=$.kz()
o.b7(256,n)
o.eK()
s=o.br
s===$&&A.d()
r=o.ab
r===$&&A.d()
if(1+s+10-r<9){o.T(2,3)
o.b7(256,n)
o.eK()}o.br=7}else{o.eC(0,0,!1)
if(a===B.dI){n=o.cy
n===$&&A.d()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.d()
s.$flags&2&&A.b(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.cu()}}if(a!==B.G)return 0
return 1},
e9(){var s=this,r=s.p1
r===$&&A.d()
B.A.M(r,0,572,0)
r=s.p2
r===$&&A.d()
B.A.M(r,0,60,0)
r=s.p3
r===$&&A.d()
B.A.M(r,0,38,0)
r=s.p1
r.$flags&2&&A.b(r)
r[512]=1
s.y2=s.bV=s.aB=s.bd=0},
cC(a,b){var s,r,q,p,o,n,m=this.ry
if(!(b>=0&&b<573))return A.a(m,b)
s=m[b]
r=b<<1>>>0
q=m.$flags|0
p=this.x2
for(;;){o=this.to
o===$&&A.d()
if(!(r<=o))break
if(r<o){o=r+1
if(!(o>=0&&o<573))return A.a(m,o)
o=m[o]
if(!(r>=0&&r<573))return A.a(m,r)
o=A.mf(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.mf(a,s,m[r],p))break
o=m[r]
q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
eq(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
if(1>=h)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}p=(b+1)*2+1
a.$flags&2&&A.b(a)
if(!(p>=0&&p<h))return A.a(a,p)
a[p]=65535
for(p=this.p3,o=0,n=-1,m=0;o<=b;s=k){++o
l=o*2+1
if(!(l<h))return A.a(a,l)
k=a[l];++m
if(m<r&&s===k)continue
else{j=3
if(m<q){p===$&&A.d()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.b(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.d()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.b(p)
p[l]=i+1}p===$&&A.d()
l=p[32]
p.$flags&2&&A.b(p)
p[32]=l+1}else if(m<=10){p===$&&A.d()
l=p[34]
p.$flags&2&&A.b(p)
p[34]=l+1}else{p===$&&A.d()
l=p[36]
p.$flags&2&&A.b(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
fK(){var s,r,q=this,p=q.p1
p===$&&A.d()
s=q.p4.b
s===$&&A.d()
q.eq(p,s)
s=q.p2
s===$&&A.d()
p=q.R8.b
p===$&&A.d()
q.eq(s,p)
q.RG.ck(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.d()
s=$.lU()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aB
p===$&&A.d()
q.aB=p+(3*(r+1)+5+5+4)
return r},
hT(a,b,c){var s,r,q,p,o=this
o.T(a-257,5)
s=b-1
o.T(s,5)
o.T(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.d()
p=$.lU()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.T(q[p],3)}q=o.p1
q===$&&A.d()
o.er(q,a-1)
q=o.p2
q===$&&A.d()
o.er(q,s)},
er(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
if(1>=f)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}for(p=0,o=-1,n=0;p<=b;s=l){++p
m=p*2+1
if(!(m<f))return A.a(a,m)
l=a[m];++n
if(n<r&&s===l)continue
else{k=3
if(n<q){m=s*2
j=m+1
do{i=g.p3
i===$&&A.d()
if(!(m<78))return A.a(i,m)
h=i[m]
if(!(j<78))return A.a(i,j)
g.T(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.d()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.T(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.d()
g.T(m[32]&65535,m[33]&65535)
g.T(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.d()
g.T(m[34]&65535,m[35]&65535)
g.T(n-3,3)}else{m===$&&A.d()
g.T(m[36]&65535,m[37]&65535)
g.T(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
hM(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.d()
r=q.x
r===$&&A.d()
B.c.E(s,r,r+c,a,b)
q.x=q.x+c},
aj(a){var s,r=this.f
r===$&&A.d()
s=this.x
s===$&&A.d()
this.x=s+1
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
b7(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.T(s&65535,b[r]&65535)},
T(a,b){var s,r=this,q=r.ab
q===$&&A.d()
s=r.aa
if(q>16-b){s===$&&A.d()
q=r.aa=(s|B.a.m(a,q)&65535)>>>0
r.aj(q)
r.aj(A.aC(q,8))
r.aa=A.aC(a,16-r.ab)
r.ab=r.ab+(b-16)}else{s===$&&A.d()
r.aa=(s|B.a.m(a,q)&65535)>>>0
r.ab=q+b}},
bo(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.d()
s=n.bU
s===$&&A.d()
r=n.y2
r===$&&A.d()
r=s+r*2
s=A.aC(a,8)
m.$flags&2&&A.b(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.bU
m=n.y2
r=r+m*2+1
s.$flags&2&&A.b(s)
q=s.length
if(!(r<q))return A.a(s,r)
s[r]=a
r=n.xr
r===$&&A.d()
r+=m
if(!(r<q))return A.a(s,r)
s[r]=b
n.y2=m+1
if(a===0){m=n.p1
m===$&&A.d()
s=b*2
if(!(s>=0&&s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.b(m)
m[s]=r+1}else{m=n.bV
m===$&&A.d()
n.bV=m+1
m=n.p1
m===$&&A.d()
s=$.lW()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.b(m)
m[s]=r+1
r=n.p2
r===$&&A.d()
s=A.mY(a-1)*2
if(!(s<122))return A.a(r,s)
m=r[s]
r.$flags&2&&A.b(r)
r[s]=m+1}m=n.y2
if((m&8191)===0){s=n.k4
s===$&&A.d()
s=s>2}else s=!1
if(s){p=m*8
m=n.id
m===$&&A.d()
s=n.fr
s===$&&A.d()
for(o=0;o<30;++o){r=n.p2
r===$&&A.d()
q=o*2
if(!(q<122))return A.a(r,q)
q=r[q]
r=$.ky()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aC(p,3)
r=n.bV
r===$&&A.d()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.d()
return m===s-1},
dQ(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.d()
if(j!==0){s=0
do{j=k.f
j===$&&A.d()
r=k.bU
r===$&&A.d()
r+=s*2
q=j.length
if(!(r<q))return A.a(j,r)
p=j[r];++r
if(!(r<q))return A.a(j,r)
o=p<<8&65280|j[r]&255
r=k.xr
r===$&&A.d()
r+=s
if(!(r<q))return A.a(j,r)
n=j[r]&255;++s
if(o===0)k.b7(n,a)
else{j=$.lW()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.b7(m+256+1,a)
j=$.lV()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.ok()
if(!(m<j.length))return A.a(j,m)
k.T(n-j[m],l)}--o
m=A.mY(o)
k.b7(m,b)
j=$.ky()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.oj()
if(!(m<j.length))return A.a(j,m)
k.T(o-j[m],l)}}}while(s<k.y2)}k.b7(256,a)
if(513>=a.length)return A.a(a,513)
k.br=a[513]},
fj(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.d()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.d()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.d()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aC(o,2)?0:1},
eK(){var s=this,r=s.ab
r===$&&A.d()
if(r===16){r=s.aa
r===$&&A.d()
s.aj(r)
s.aj(A.aC(r,8))
s.ab=s.aa=0}else if(r>=8){r=s.aa
r===$&&A.d()
s.aj(r)
s.aa=A.aC(s.aa,8)
s.ab=s.ab-8}},
dJ(){var s=this,r=s.ab
r===$&&A.d()
if(r>8){r=s.aa
r===$&&A.d()
s.aj(r)
s.aj(A.aC(r,8))}else if(r>0){r=s.aa
r===$&&A.d()
s.aj(r)}s.ab=s.aa=0},
aO(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.d()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.d()
m=r-m
r=n.k4
r===$&&A.d()
if(r>0){if(n.y===2)n.fj()
n.p4.ck(n)
n.R8.ck(n)
q=n.fK()
r=n.aB
r===$&&A.d()
p=A.aC(r+3+7,3)
r=n.bd
r===$&&A.d()
o=A.aC(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.eC(s,m,a)
else if(o===p){n.T(2+(a?1:0),3)
n.dQ($.kz(),$.lX())}else{n.T(4+(a?1:0),3)
m=n.p4.b
m===$&&A.d()
s=n.R8.b
s===$&&A.d()
n.hT(m+1,s+1,q+1)
s=n.p1
s===$&&A.d()
m=n.p2
m===$&&A.d()
n.dQ(s,m)}n.e9()
if(a)n.dJ()
n.fr=n.id
n.cu()},
h4(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.d()
s=m-5
s=65535>s?s:65535
for(m=a===B.M;;){r=n.k2
r===$&&A.d()
if(r<=1){n.cs()
r=n.k2
q=r===0
if(q&&m)return 0
if(q)break}q=n.id
q===$&&A.d()
r=n.id=q+r
n.k2=0
q=n.fr
q===$&&A.d()
p=q+s
if(r>=p){n.k2=r-p
n.id=p
n.aO(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.d()
if(r-q>=o-262)n.aO(!1)}m=a===B.G
n.aO(m)
return m?3:1},
eC(a,b,c){var s,r=this
r.T(c?1:0,3)
r.dJ()
r.br=8
r.aj(b)
r.aj(A.aC(b,8))
s=(~b>>>0)+65536&65535
r.aj(s)
r.aj(A.aC(s,8))
s=r.ax
s===$&&A.d()
r.hM(s,a,b)},
cs(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
do{s=h.ay
s===$&&A.d()
r=h.k2
r===$&&A.d()
q=h.id
q===$&&A.d()
p=s-r-q
if(p===0&&q===0&&r===0){s=h.Q
s===$&&A.d()
p=s}else{s=h.Q
s===$&&A.d()
if(q>=s+s-262){r=h.ax
r===$&&A.d()
B.c.E(r,0,s,r,s)
s=h.k1
o=h.Q
h.k1=s-o
h.id=h.id-o
s=h.fr
s===$&&A.d()
h.fr=s-o
s=h.cy
s===$&&A.d()
r=h.CW
r===$&&A.d()
q=r.length
n=r.$flags|0
m=s
l=m
do{--m
if(!(m>=0&&m<q))return A.a(r,m)
k=r[m]&65535
s=k>=o?k-o:0
n&2&&A.b(r)
r[m]=s}while(--l,l!==0)
s=h.ch
s===$&&A.d()
r=s.length
q=s.$flags|0
m=o
l=m
do{--m
if(!(m>=0&&m<r))return A.a(s,m)
k=s[m]&65535
n=k>=o?k-o:0
q&2&&A.b(s)
s[m]=n}while(--l,l!==0)
p+=o}}s=g.c
r=g.d
r===$&&A.d()
if(s>=r)return
s=h.ax
s===$&&A.d()
l=h.hN(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.d()
i=B.a.m(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.d()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
h2(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.M,r=$.b8.a,q=0;;){p=h.k2
p===$&&A.d()
if(p<262){h.cs()
p=h.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=h.cx
p===$&&A.d()
o=h.dy
o===$&&A.d()
o=B.a.m(p,o)
p=h.ax
p===$&&A.d()
n=h.id
n===$&&A.d()
m=n+2
if(!(m>=0&&m<p.length))return A.a(p,m)
m=p[m]
p=h.dx
p===$&&A.d()
p=((o^m&255)&p)>>>0
h.cx=p
m=h.CW
m===$&&A.d()
if(!(p<m.length))return A.a(m,p)
o=m[p]
q=o&65535
l=h.ch
l===$&&A.d()
k=h.at
k===$&&A.d()
k=(n&k)>>>0
l.$flags&2&&A.b(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=o
m.$flags&2&&A.b(m)
m[p]=n}if(q!==0){p=h.id
p===$&&A.d()
o=h.Q
o===$&&A.d()
o=(p-q&65535)<=o-262
p=o}else p=!1
if(p){p=h.ok
p===$&&A.d()
if(p!==2)h.fx=h.ed(q)}p=h.fx
p===$&&A.d()
o=h.id
if(p>=3){o===$&&A.d()
j=h.bo(o-h.k1,p-3)
p=h.k2
o=h.fx
p-=o
h.k2=p
n=$.b8.b
if(n===$.b8)A.f(A.hN(r))
if(o<=n.b&&p>=3){p=h.fx=o-1
do{o=h.id=h.id+1
n=h.cx
n===$&&A.d()
m=h.dy
m===$&&A.d()
m=B.a.m(n,m)
n=h.ax
n===$&&A.d()
l=o+2
if(!(l>=0&&l<n.length))return A.a(n,l)
l=n[l]
n=h.dx
n===$&&A.d()
n=((m^l&255)&n)>>>0
h.cx=n
l=h.CW
l===$&&A.d()
if(!(n<l.length))return A.a(l,n)
m=l[n]
q=m&65535
k=h.ch
k===$&&A.d()
i=h.at
i===$&&A.d()
i=(o&i)>>>0
k.$flags&2&&A.b(k)
if(!(i>=0&&i<k.length))return A.a(k,i)
k[i]=m
l.$flags&2&&A.b(l)
l[n]=o}while(p=h.fx=p-1,p!==0)
h.id=o+1}else{p=h.id=h.id+o
h.fx=0
o=h.ax
o===$&&A.d()
n=o.length
if(!(p>=0&&p<n))return A.a(o,p)
m=o[p]&255
h.cx=m
l=h.dy
l===$&&A.d()
l=B.a.m(m,l);++p
if(!(p<n))return A.a(o,p)
p=o[p]
o=h.dx
o===$&&A.d()
h.cx=((l^p&255)&o)>>>0}}else{p=h.ax
p===$&&A.d()
o===$&&A.d()
if(!(o>=0&&o<p.length))return A.a(p,o)
j=h.bo(0,p[o]&255)
h.k2=h.k2-1
h.id=h.id+1}if(j)h.aO(!1)}s=a===B.G
h.aO(s)
return s?3:1},
h3(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(s=a===B.M,r=$.b8.a,q=0;;){p=g.k2
p===$&&A.d()
if(p<262){g.cs()
p=g.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=g.cx
p===$&&A.d()
o=g.dy
o===$&&A.d()
o=B.a.m(p,o)
p=g.ax
p===$&&A.d()
n=g.id
n===$&&A.d()
m=n+2
if(!(m>=0&&m<p.length))return A.a(p,m)
m=p[m]
p=g.dx
p===$&&A.d()
p=((o^m&255)&p)>>>0
g.cx=p
m=g.CW
m===$&&A.d()
if(!(p<m.length))return A.a(m,p)
o=m[p]
q=o&65535
l=g.ch
l===$&&A.d()
k=g.at
k===$&&A.d()
k=(n&k)>>>0
l.$flags&2&&A.b(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=o
m.$flags&2&&A.b(m)
m[p]=n}p=g.fx
p===$&&A.d()
g.k3=p
g.fy=g.k1
g.fx=2
o=!1
if(q!==0){n=$.b8.b
if(n===$.b8)A.f(A.hN(r))
if(p<n.b){p=g.id
p===$&&A.d()
o=g.Q
o===$&&A.d()
o=(p-q&65535)<=o-262
p=o}else p=o}else p=o
o=2
if(p){p=g.ok
p===$&&A.d()
if(p!==2){p=g.ed(q)
g.fx=p}else p=o
n=!1
if(p<=5)if(g.ok!==1){if(p===3){n=g.id
n===$&&A.d()
n=n-g.k1>4096}}else n=!0
if(n){g.fx=2
p=o}}else p=o
o=g.k3
if(o>=3&&p<=o){p=g.id
p===$&&A.d()
j=p+g.k2-3
i=g.bo(p-1-g.fy,o-3)
o=g.k2
p=g.k3
g.k2=o-(p-1)
p=g.k3=p-2
do{o=g.id=g.id+1
if(o<=j){n=g.cx
n===$&&A.d()
m=g.dy
m===$&&A.d()
m=B.a.m(n,m)
n=g.ax
n===$&&A.d()
l=o+2
if(!(l>=0&&l<n.length))return A.a(n,l)
l=n[l]
n=g.dx
n===$&&A.d()
n=((m^l&255)&n)>>>0
g.cx=n
l=g.CW
l===$&&A.d()
if(!(n<l.length))return A.a(l,n)
m=l[n]
q=m&65535
k=g.ch
k===$&&A.d()
h=g.at
h===$&&A.d()
h=(o&h)>>>0
k.$flags&2&&A.b(k)
if(!(h>=0&&h<k.length))return A.a(k,h)
k[h]=m
l.$flags&2&&A.b(l)
l[n]=o}}while(p=g.k3=p-1,p!==0)
g.go=0
g.fx=2
g.id=o+1
if(i)g.aO(!1)}else{p=g.go
p===$&&A.d()
if(p!==0){p=g.ax
p===$&&A.d()
o=g.id
o===$&&A.d();--o
if(!(o>=0&&o<p.length))return A.a(p,o)
if(g.bo(0,p[o]&255))g.aO(!1)
g.id=g.id+1
g.k2=g.k2-1}else{g.go=1
p=g.id
p===$&&A.d()
g.id=p+1
g.k2=g.k2-1}}}s=g.go
s===$&&A.d()
if(s!==0){s=g.ax
s===$&&A.d()
r=g.id
r===$&&A.d();--r
if(!(r>=0&&r<s.length))return A.a(s,r)
g.bo(0,s[r]&255)
g.go=0}s=a===B.G
g.aO(s)
return s?3:1},
ed(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.b8.a1().d,a0=b.id
a0===$&&A.d()
s=b.k3
s===$&&A.d()
r=b.Q
r===$&&A.d()
r-=262
q=a0>r?a0-r:0
p=$.b8.a1().c
r=b.at
r===$&&A.d()
o=b.ax
o===$&&A.d()
n=b.ch
n===$&&A.d()
m=b.id+258
l=a0+s
k=l-1
j=o.length
if(!(k>=0&&k<j))return A.a(o,k)
i=o[k]
if(!(l>=0&&l<j))return A.a(o,l)
h=o[l]
if(b.k3>=$.b8.a1().a)a=a>>>2
l=b.k2
l===$&&A.d()
if(p>l)p=l
l=n.length
g=m-258
f=s
e=a0
do{A:{a0=a1+f
if(!(a0>=0&&a0<j))return A.a(o,a0)
s=!0
if(o[a0]===h){--a0
if(!(a0>=0))return A.a(o,a0)
if(o[a0]===i){if(!(a1>=0&&a1<j))return A.a(o,a1)
a0=o[a1]
if(!(e>=0&&e<j))return A.a(o,e)
if(a0===o[e]){d=a1+1
if(!(d<j))return A.a(o,d)
a0=o[d]
s=e+1
if(!(s<j))return A.a(o,s)
s=a0!==o[s]
a0=s}else{a0=s
d=a1}}else{a0=s
d=a1}}else{a0=s
d=a1}if(a0)break A
e+=2;++d
do{++e
if(!(e>=0&&e<j))return A.a(o,e)
a0=o[e];++d
if(!(d>=0&&d<j))return A.a(o,d)
s=!1
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
a0=a0===o[d]&&e<m}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}while(a0)
c=258-(m-e)
if(c>f){b.k1=a1
if(c>=p){f=c
break}a0=g+c
s=a0-1
if(!(s>=0&&s<j))return A.a(o,s)
i=o[s]
if(!(a0<j))return A.a(o,a0)
h=o[a0]
f=c}e=g}a0=a1&r
if(!(a0>=0&&a0<l))return A.a(n,a0)
a1=n[a0]&65535
if(a1>q){--a
a0=a!==0}else a0=!1}while(a0)
a0=b.k2
if(f<=a0)return f
return a0},
hN(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.d()
s=r>=s}else s=!0
if(s)return 0
q=m.a.dc(c)
p=q.gk(0)
if(p===0)return 0
o=q.fb()
n=o.length
if(p>n)p=n
B.c.G(a,b,b+p,o)
m.e+=p
m.d=A.lA(o,m.d)
return p},
cu(){var s,r=this,q=r.x
q===$&&A.d()
s=r.f
s===$&&A.d()
r.b.aS(s,q)
s=r.w
s===$&&A.d()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hi(a){switch(a){case 0:return new A.aX(0,0,0,0,0)
case 1:return new A.aX(4,4,8,4,1)
case 2:return new A.aX(4,5,16,8,1)
case 3:return new A.aX(4,6,32,32,1)
case 4:return new A.aX(4,4,16,16,2)
case 5:return new A.aX(8,16,32,32,2)
case 6:return new A.aX(8,16,128,128,2)
case 7:return new A.aX(8,32,128,256,2)
case 8:return new A.aX(32,128,258,1024,2)
case 9:return new A.aX(32,258,258,4096,2)}return null}}
A.aX.prototype={}
A.jr.prototype={
hg(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
a3===$&&A.d()
s=a2.c
s===$&&A.d()
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a4.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.b(s)
s[m]=0}l=a4.ry
k=a4.x1
k===$&&A.d()
if(!(k>=0&&k<573))return A.a(l,k)
j=l[k]*2+1
a3.$flags&2&&A.b(a3)
i=a3.length
if(!(j>=0&&j<i))return A.a(a3,j)
a3[j]=0
for(h=k+1,k=r!=null,j=q.length,g=0;h<573;++h){f=l[h]
e=f*2
d=e+1
if(!(d>=0&&d<i))return A.a(a3,d)
c=a3[d]*2+1
if(!(c<i))return A.a(a3,c)
m=a3[c]+1
if(m>o){++g
m=o}a3.$flags&2&&A.b(a3)
a3[d]=m
c=a2.b
c===$&&A.d()
if(f>c)continue
if(!(m<16))return A.a(s,m)
c=s[m]
n&2&&A.b(s)
s[m]=c+1
if(f>=p){c=f-p
if(!(c>=0&&c<j))return A.a(q,c)
b=q[c]}else b=0
if(!(e>=0&&e<i))return A.a(a3,e)
a=a3[e]
e=a4.aB
e===$&&A.d()
a4.aB=e+a*(m+b)
if(k){e=a4.bd
e===$&&A.d()
if(!(d<r.length))return A.a(r,d)
a4.bd=e+a*(r[d]+b)}}if(g===0)return
m=o-1
do{a0=m
for(;;){if(!(a0>=0&&a0<16))return A.a(s,a0)
k=s[a0]
if(!(k===0))break;--a0}n&2&&A.b(s)
s[a0]=k-1
k=a0+1
if(!(k<16))return A.a(s,k)
s[k]=s[k]+2
if(!(o<16))return A.a(s,o)
s[o]=s[o]-1
g-=2}while(g>0)
for(m=o;m!==0;--m){if(!(m>=0))return A.a(s,m)
f=s[m]
while(f!==0){--h
if(!(h>=0&&h<573))return A.a(l,h)
a1=l[h]
n=a2.b
n===$&&A.d()
if(a1>n)continue
n=a1*2
k=n+1
if(!(k>=0&&k<i))return A.a(a3,k)
j=a3[k]
if(j!==m){e=a4.aB
e===$&&A.d()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.aB=e+(m-j)*a3[n]
a3.$flags&2&&A.b(a3)
a3[k]=m}--f}}},
ck(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0===$&&A.d()
s=a.c
s===$&&A.d()
r=s.a
q=s.d
a1.to=0
a1.x1=573
for(s=a0.length,p=a1.ry,o=p.$flags|0,n=a1.x2,m=n.$flags|0,l=a0.$flags|0,k=0,j=-1;k<q;++k){i=k*2
if(!(i<s))return A.a(a0,i)
if(a0[i]!==0){i=++a1.to
o&2&&A.b(p)
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k
m&2&&A.b(n)
if(!(k<573))return A.a(n,k)
n[k]=0
j=k}else{++i
l&2&&A.b(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=0}}for(i=r!=null;h=a1.to,h<2;){++h
a1.to=h
if(j<2){++j
g=j}else g=0
o&2&&A.b(p)
if(!(h>=0))return A.a(p,h)
p[h]=g
h=g*2
l&2&&A.b(a0)
if(!(h>=0&&h<s))return A.a(a0,h)
a0[h]=1
m&2&&A.b(n)
if(!(g>=0))return A.a(n,g)
n[g]=0
f=a1.aB
f===$&&A.d()
a1.aB=f-1
if(i){f=a1.bd
f===$&&A.d();++h
if(!(h<r.length))return A.a(r,h)
a1.bd=f-r[h]}}a.b=j
for(k=B.a.p(h,2);k>=1;--k)a1.cC(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.b(p)
p[1]=i
a1.cC(a0,1)
e=p[1]
i=--a1.x1
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k;--i
a1.x1=i
if(!(i>=0))return A.a(p,i)
p[i]=e
i=g*2
h=k*2
if(!(h>=0&&h<s))return A.a(a0,h)
f=a0[h]
d=e*2
if(!(d>=0&&d<s))return A.a(a0,d)
c=a0[d]
l&2&&A.b(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=f+c
if(!(k>=0&&k<573))return A.a(n,k)
c=n[k]
if(!(e>=0&&e<573))return A.a(n,e)
f=n[e]
i=c>f?c:f
m&2&&A.b(n)
if(!(g<573))return A.a(n,g)
n[g]=i+1;++h;++d
if(!(d<s))return A.a(a0,d)
a0[d]=g
if(!(h<s))return A.a(a0,h)
a0[h]=g
b=g+1
p[1]=g
a1.cC(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hg(a1)
A.q1(a0,j,a1.rx)}}
A.jC.prototype={}
A.eU.prototype={
gaw(){var s=this.a
if(s==null)return s
s.d===$&&A.d()
return s},
e8(){var s,r,q,p=this
p.w=p.r=0
if(p.gaw()==null)return
s=p.c
if(!(s instanceof A.b1)){p.d=s
p.c=A.dG(B.l,32768)}try{for(;;){r=p.gaw()
q=r.c
r=r.d
r===$&&A.d()
if(!(q<r))break
if(!p.hw())return
p.e1(32768)}}finally{p.e1(0)
p.c=s
p.d=null}},
e1(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.bl.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.aK()
o.af(A.v(q,0,r))
p=A.dG(B.l,2097152)
p.af(A.v(q,r,null))
this.c=p},
hw(){var s,r,q,p=this,o=p.gaw()
if(o!=null){s=o.c
r=o.d
r===$&&A.d()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.ak(3)
s=(q&1)===0
switch(B.a.l(q,1)){case 0:if(p.hD()===-1)return!1
break
case 1:if(p.dU($.o3(),$.o2())===-1)return!1
break
case 2:if(p.hA()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
ak(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.w,s<a){s=o.gaw()
r=s.c
s=s.d
s===$&&A.d()
if(r>=s)return-1
s=o.gaw()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.r
r=o.w
o.r=(s|B.a.m(q,r))>>>0
o.w=r+8}r=o.r
p=B.a.t(1,a)
o.r=B.a.aV(r,a)
o.w=s-a
return(r&p-1)>>>0},
cE(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.d()
s=a.b
while(m.w<s){r=m.gaw()
q=r.c
r=r.d
r===$&&A.d()
if(q>=r)break
r=m.gaw()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.r
q=m.w
m.r=(r|B.a.m(p,q))>>>0
m.w=q+8}r=m.r
q=(r&B.a.m(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.w)return-1
m.r=B.a.aV(r,n)
m.w-=n
return o&65535},
hD(){var s,r,q=this
q.w=q.r=0
s=q.ak(16)
if(s!==(q.ak(16)^65535)>>>0)return-1
if(s>q.gaw().gk(0))return-1
r=q.gaw().dc(s)
q.c.bx(r)
return 0},
hA(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.ak(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.ak(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.ak(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.ak(3)
if(o===-1)return-1
n=B.af[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.ex(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.c3(B.c.gN(l),0,f)
j=J.c3(B.c.gN(l),f,s)
if(g.hn(n,m,l)===-1)return-1
i=g.ew(k)
n=i==null
h=n?null:g.ew(j)
if(n||h==null)return-1
return g.dU(i,h)},
ex(a,b){var s,r
t.L.a(a)
try{s=A.kO(a,b)
return s}catch(r){if(A.ao(r) instanceof A.h)throw r
else throw r}},
ew(a){return this.ex(a,!1)},
dU(a,b){var s,r,q,p,o,n,m,l,k,j=this
for(;;){s=j.cE(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){j.c.I(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.ah,r)
q=j.ak(B.ah[r])
if(q<0)return-1
if(!(r<29))return A.a(B.ag,r)
p=B.ag[r]
o=j.cE(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.V,o)
n=j.ak(B.V[o])
if(n<0)return-1
m=B.df[o]+n
if(m>=1){l=j.c
l=m>l.gk(l)}else l=!0
if(l)return-1
j.c.bw(m,p+q)}while(p=j.w,p>=8){j.w=p-8
p=j.gaw()
l=p.c
if(1>=l)p.c=0
else{k=p.d
k===$&&A.d()
if(1<=l-k)p.c=k
else p.c=l-1}}return 0},
hn(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.cE(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.ak(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.ak(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.ak(7)
if(o===-1)return-1
o+=11
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
default:if(q<0||q>15)return-1
l=r+1
c.$flags&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=q
r=l
s=q
break}}return 0}}
A.i8.prototype={
cV(a,b,c){var s,r=null
t.L.a(a)
s=A.dG(B.l,b<32768?b:r)
this.ih(A.dp(a,B.l,r,r),s,b,!1,r,!0)
return s.aK()},
ih(a,b,c,d,e,f){return A.nH(b,c,new A.ia(a,!0,!1,e))}}
A.ia.prototype={
$1(a){var s=this
return B.aF.ig(s.a,a,s.c,s.d,s.b)},
$S:12}
A.dQ.prototype={
geW(){var s=this
return!s.r&&s.c===s.e&&s.b===s.w},
c7(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(c<=0||b<0||b+c>a.length)return!1
s=b+c
r=s-1
q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
p=a[r]
if(p===0)return!1
r=A.i(a,0,null)
k.d=r
k.e=b
k.f=s
k.r=!1
if(c>=4){s-=4
k.c=s
k.a=r.getUint32(s,!0)
k.w=32}else{k.c=b
for(o=c-1,n=0;o>=0;--o){s=b+o
if(!(s>=0&&s<q))return A.a(a,s)
n=(n<<8|a[s])>>>0}k.a=B.a.t(n,4-c<<3>>>0)
k.w=c<<3>>>0}if(p>=16){m=p>>>4
l=4}else{m=p
l=0}if(m>=4){m=m>>>2
l+=2}k.b=8-(m>=2?l+1:l)
return!0},
iI(a){return B.a.a7(B.a.m(this.a,this.b),32-a)},
c0(a){var s
if(a===0)return 0
s=this.iI(a)
this.b+=a
return s},
de(){var s,r,q=this,p=q.b,o=q.w
if(p>o){q.r=!0
q.b=o
return}o=q.c
s=q.e
if(o===s)return
r=o-B.a.l(p,3)
if(r<s){q.b=p-(o-s<<3>>>0)
q.c=s
p=s}else{q.c=r
q.b=p&7
p=r}q.a=q.d.getUint32(p,!0)}}
A.fz.prototype={
cP(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=B.a.t(1,a9),a4=$.m2()
if(!(a6<3))return A.a(a4,a6)
s=a4[a6]
r=$.m3()[a6]
q=$.lZ()
a4=a2.e
p=a2.f
A.lI(a7,a8,a3,a4,p)
for(o=p.$flags|0,n=a2.x,m=n.$flags|0,l=a2.y,k=l.$flags|0,j=a2.z,i=r.length,h=j.$flags|0,g=a2.Q,f=s.length,e=g.$flags|0,d=0;d<a3;++d){if(!(d<512))return A.a(a4,d)
c=a4[d]
if(!(c<53))return A.a(p,c)
b=p[c]
o&2&&A.b(p)
p[c]=b+1
if(!(b>=0&&b<2048))return A.a(q,b)
a=a9-q[b]
a0=a5+d
a1=B.a.m(b,a)
m&2&&A.b(n)
if(!(a0<1440))return A.a(n,a0)
n[a0]=a5+a1-a3
k&2&&A.b(l)
l[a0]=a
if(!(c<i))return A.a(r,c)
a1=r[c]
h&2&&A.b(j)
j[a0]=a1
if(!(c<f))return A.a(s,c)
a1=s[c]
e&2&&A.b(g)
g[a0]=a1}},
aF(){var s=this,r=s.at,q=B.a.l(r,3),p=s.as,o=p-q,n=s.ay
if(o<n){s.at=r-(p-n<<3>>>0)
s.as=n
r=n}else{s.as=o
s.at=r&7
r=o}s.ax=s.ch.getUint32(r,!0)},
am(a){var s,r,q
if(a===0)return 0
s=this.ax
r=this.at
q=B.a.a7(B.a.m(s,r),32-a)
this.at=r+a
return q},
hZ(a){var s,r=this
if(a<=24)return r.am(a)
s=r.am(a-24)
r.aF()
return s*16777216+r.am(24)},
f8(b6,b7,b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4="Sequences ran past the block",a5=a3.x,a6=a3.y,a7=a3.z,a8=a3.Q,a9=A.i(c1.c,0,null),b0=c1.r,b1=c0.c,b2=c1.e+c4,b3=b2+64,b4=b8+b9,b5=b4-1
if(!(b5>=0&&b5<b6.length))return A.a(b6,b5)
s=b6[b5]
if(s===0)throw A.c(A.am("Bitstream ends in a zero byte"))
if(b9>=4){a3.ay=b8
r=32}else{a3.ay=b4-4
r=b9<<3>>>0}a3.ch=b7
b4-=4
a3.as=b4
a3.ax=b7.getUint32(b4,!0)
a3.at=8-(B.a.gA(s)-1)
b4=a3.a
b5=a3.b
q=b4[0]+a3.am(b5[0])
a3.aF()
p=b4[1]+a3.am(b5[1])
a3.aF()
o=b4[2]+a3.am(b5[2])
n=c2[0]
m=c2[1]
l=c2[2]
k=c1.e
for(b4=a9.$flags|0,b5=b0!==0,j=c3,i=b3;j>0;--j){a3.aF()
if(!(p>=0&&p<1440))return A.a(a8,p)
h=a8[p]+a3.hZ(a7[p])
a3.aF()
if(!(o>=0&&o<1440))return A.a(a8,o)
g=a8[o]+a3.am(a7[o])
a3.aF()
if(!(q>=0&&q<1440))return A.a(a8,q)
f=a8[q]+a3.am(a7[q])
if(j!==1){a3.aF()
q=a5[q]+a3.am(a6[q])
a3.aF()
o=a5[o]+a3.am(a6[o])
a3.aF()
p=a5[p]+a3.am(a6[p])}if(h>3){e=h-3
l=m
m=n
n=e}else{d=f===0?h+1:h
if(d===1)e=n
else{if(d===2){e=m
c=e}else{if(d===3){e=l
c=e}else{e=n-1
if(e===0)throw A.c(A.am("Repeat offset underflows"))
c=e}l=m}m=n
n=c}}b=k+f
a=b+g
if(a>b2)throw A.c(A.am(a4))
A.mN(a9,k,i,f)
i+=f
a0=b-e
if(a0<0){a0+=b0
if(!b5||a0<=b)throw A.c(A.am("Match offset "+e+" reaches before the start of the output"))
k=A.pK(c1.c,b,a0,g,b0)
continue}if(e>=8){A.mN(a9,b,a0,g)
k=a}else for(k=b;k<a;a0=a1,k=b){b=k+1
a1=a0+1
a2=a9.getUint8(a0)
b4&2&&A.b(a9,9)
a9.setUint8(k,a2)}}if(k>b2||i>b3+b1)throw A.c(A.am(a4))
if(a3.as!==a3.ay||a3.at!==r)throw A.c(A.am("Sequence bitstream was not fully consumed"))
b4=k+(b3+b1-i)
if(b4>b2)throw A.c(A.am("Block output is larger than a block"))
b5=c1.c
B.c.E(b5,k,b4,b5,i)
c2.$flags&2&&A.b(c2)
if(0>=3)return A.a(c2,0)
c2[0]=n
if(1>=3)return A.a(c2,1)
c2[1]=m
if(2>=3)return A.a(c2,2)
c2[2]=l
return b4}}
A.dR.prototype={
L(a,b,c){this.cN(c>=32?b:(b&B.a.m(1,c)-1)>>>0,c)
return},
cN(a,b){var s=this,r=s.d&63
if(r>=32)s.c=(s.c|A.lK(a,r-32))>>>0
else{s.b=(s.b|A.lK(a,r))>>>0
if(r>0)s.c=(s.c|B.a.a7(a,32-r))>>>0}s.d+=b
return},
R(){var s,r=this,q=B.a.l(r.d,3),p=r.a,o=r.e,n=r.b
p.$flags&2&&A.b(p,11)
p.setUint32(o,n,!0)
p.setUint32(r.e+4,r.c,!0)
r.e+=q
r.d&=7
s=q<<3&63
if(s>=32){r.b=B.a.a7(r.c,s-32)
r.c=0}else if(s>0){r.b=(B.a.b8(r.b,s)|A.lK(r.c,32-s))>>>0
r.c=B.a.b8(r.c,s)}return},
a3(){var s,r=this
r.cN(1,1)
r.R()
s=r.e
return s+(r.d>0?1:0)}}
A.ie.prototype={
j(a){return"ZstdBlockException: "+this.a}}
A.ic.prototype={
cU(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=b+3
if(l>c)A.qw()
s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
q=a[q]
p=b+2
if(!(p<s))return A.a(a,p)
o=r|q<<8|a[p]<<16
this.c=(o&1)!==0
n=o>>>3
if(n>f)A.qy(n)
switch(o>>>1&3){case 0:if(l+n>c)A.rv()
d.aI(n)
m=d.e
s=m+n
B.c.E(d.c,m,s,a,l)
d.e=s
return 3+n
case 1:if(l>=c)A.rH()
d.aI(n)
m=d.e
r=d.c
q=m+n
if(!(l>=0&&l<s))return A.a(a,l)
B.c.M(r,m,q,a[l])
d.e=q
return 4
case 2:s=l+n
if(s>c)A.qF()
d.aI(f*2+128)
r=this.a
this.b.ib(a,l+r.cU(a,l,s,f,d.c,d.e+f+64),s,r,d,e,f)
return 3+n
default:A.rG()}}}
A.id.prototype={
iM(a,b,c,d){var s,r,q,p=this,o=null,n=p.b
n.p4=c
n.iL(a,b,c)
s=p.r
if(s!=null)s.iw(a,b,c)
s=p.d
s.d6(d)
if(d.e){r=p.a
r.iC(d.r,d.f.b)
q=n.k4
q.cx=r.e?r.a:o
n=s.x
q.cy=n.e?n.a:o
n=s.y
q.db=n.e?n.a:o
n=s.z
q.dx=n.e?n.a:o}},
eS(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.at
a0.at=!1
if(!a1)a0.d.y.e=!1
s=a4-a3
r=s>0
if(r){q=a8[0]
p=a8[1]
o=a8[2]
n=a0.r
m=a0.w
l=a0.ax
if(n!=null&&m!=null){n.fg(a2,A.i(a2,0,null),a3,a4,m)
a0.b.p1=m}else if(l!=null)a0.b.p1=l
k=a0.b
j=a0.c
j.r=j.e=0
k.rx=!1
i=k.p2
if(i<a5)i=k.p2=a5
if(a3>i+384){h=a3-i-384
k.p2=a3-(h<192?h:192)}g=A.i(a2,0,null)
i=k.p4
f=i>a5
k.RG=f
e=k.a
d=e.a
if(d===5){if(e.r>=3&&k.k4.f===0&&!f&&a3===i){i=k.fx
f=a8[0]
i.$flags&2&&A.b(i)
i[0]=f
i[1]=a8[1]
i[2]=a8[2]
k.eh(a2,g,a3,a4,a5,j,i)
j.r=j.e=0
k.a5()}k.eh(a2,g,a3,a4,a5,j,a8)}else if(d===0)if(k.en(a4,a5))k.hC(a2,g,a3,a4,a5,j,a8)
else k.hB(a2,g,a3,a4,a5,j,a8)
else if(d===1)if(k.en(a4,a5))k.hz(a2,g,a3,a4,a5,j,a8)
else k.hy(a2,g,a3,a4,a5,j,a8)
else k.hx(a2,g,a3,a4,a5,j,a8,d===4)
if(l!=null)l.fl(s)
if(a0.x){c=a0.e.ij(a0.f,j,a0.a,a0.d)
if(c>0){a0.i4(a2,a3,s,a6,a7,a8,a1,c,q,p,o)
return}}b=j.e
a=a0.dN(a2,a3,s,0,j.r,0,b,a1)
if(a===1){a8.$flags&2&&A.b(a8)
a8[0]=q
a8[1]=p
a8[2]=o
A.dS(a6,a7,1,s)
if(!(a3>=0&&a3<a2.length))return A.a(a2,a3)
a6.I(a2[a3])
return}if(a>0){A.dS(a6,a7,2,a)
a6.af(A.v(a0.f,0,a))
a0.d.an()
a0.a.an()
return}a8.$flags&2&&A.b(a8)
a8[0]=q
a8[1]=p
a8[2]=o}A.dS(a6,a7,0,s)
if(r)a6.af(A.v(a2,a3,a4))},
i4(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=a3.y
a4.$flags&2&&A.b(a4)
a4[0]=b3
a4[1]=b4
a4[2]=b5
s=a3.z
B.j.au(s,0,a4)
for(r=a3.Q,q=a3.c,p=a3.e.a,o=a5.length,n=a3.f,m=a3.d,l=m.x,k=m.y,m=m.z,j=a3.a,i=a6,h=0,g=0,f=0;f<=b2;++f,g=e){if(!(f<198))return A.a(p,f)
e=p[f]
d=q.bY(0,g)
c=q.bY(g,e)
b=e===q.r?q.e:d+c
a=c+q.iF(g,e)
h+=a
a0=f===b2
if(a0)a+=a7-h
B.j.au(r,0,a4)
A.u6(a4,s,q,g,e)
a1=a3.dN(a5,i,a,g,e,d,b,b1)
a2=a0&&a9
if(a1>1){A.dS(a8,a2,2,a1)
a8.af(A.v(n,0,a1))
l.an()
k.an()
m.an()
j.an()}else{if(a1===1){A.dS(a8,a2,1,a)
if(!(i>=0&&i<o))return A.a(a5,i)
a8.I(a5[i])}else{A.dS(a8,a2,0,a)
a8.af(A.v(a5,i,i+a))}B.j.au(a4,0,r)}i+=a}s=a4[0]
b0.$flags&2&&A.b(b0)
if(0>=3)return A.a(b0,0)
b0[0]=s
s=a4[1]
if(1>=3)return A.a(b0,1)
b0[1]=s
a4=a4[2]
if(2>=3)return A.a(b0,2)
b0[2]=a4},
dN(a,b,c,d,e,f,g,h){var s=this,r=e-d,q=r===0||B.a.P(g-f,r)>=20,p=s.f,o=s.c,n=s.a.io(p,0,o.a,f,g,q),m=n+s.d.im(p,n,o,d,e)
if(m>=c-(B.a.l(c,s.as)+2))m=0
if(!h&&m<25&&c>1&&A.pw(a,b,b+c))return 1
return m}}
A.ig.prototype={
fk(a,b,c,d,e,f){var s,r,q=c<d?c:d
if(q<131072||f<3)return q
s=e.a
if(!(s<6))return A.a(B.ab,s)
r=B.ab[s]
if(s===3&&e.r>1)r=3
return r===0?this.hf(a,b,q):this.fM(a,b,q,r-1)},
hf(a,b,c){var s,r,q,p,o,n,m=this,l=m.a
m.bk(a,b,512,l,1,8)
m.d=512
s=m.b
m.bk(a,b+c-512,512,s,1,8)
m.e=512
if(!m.dY(0,8))return c
r=B.a.l(c,1)
q=m.c
m.bk(a,b+r-256,512,q,1,8)
p=m.cl(l,m.d,q,512,8)
o=m.cl(s,m.e,q,512,8)
n=p-o
if((n<0?-n:n)<87381)return r
return p>o?B.a.l(c,2):c-B.a.l(c,2)},
fM(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(!(d>=0&&d<4))return A.a(B.aa,d)
s=B.aa[d]
r=B.cU[d]
q=f.a
f.bk(a,b,8191,q,s,r)
p=B.a.P(8191,s)
f.d=p
for(o=c-8192,n=f.b,m=q.$flags|0,l=3,k=8192;k<=o;k+=8192){f.bk(a,b+k,8191,n,s,r)
f.e=p
if(f.dY(l,r))return k
for(j=B.a.t(1,r),i=0;i<j;++i){if(!(i<1024))return A.a(q,i)
h=q[i]
g=n[i]
m&2&&A.b(q)
q[i]=h+g}f.d=f.d+f.e
if(l>0)--l}return c},
bk(a,b,c,d,e,f){var s,r,q,p,o,n
B.j.M(d,0,B.a.t(1,f),0)
if(f===8){for(s=a.length,r=d.$flags|0,q=0;q<c;q+=e){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
p=a[p]
if(!(p<1024))return A.a(d,p)
o=d[p]
r&2&&A.b(d)
if(!(p<1024))return A.a(d,p)
d[p]=o+1}return}n=32-f
for(s=a.length,r=d.$flags|0,q=0;q<c;q+=e){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
o=a[p];++p
if(!(p<s))return A.a(a,p)
p=B.a.a7(((o|a[p]<<8)>>>0)*2654435769>>>0,n)
if(!(p<1024))return A.a(d,p)
o=d[p]
r&2&&A.b(d)
if(!(p<1024))return A.a(d,p)
d[p]=o+1}},
dY(a,b){var s=this
return s.cl(s.a,s.d,s.b,s.e,b)>=B.a.p(s.d*s.e*(14+a),16)},
cl(a,b,c,d,e){var s,r,q,p
for(s=B.a.t(1,e),r=0,q=0;q<s;++q){if(!(q<1024))return A.a(a,q)
p=a[q]*d-c[q]*b
r+=p<0?-p:p}return r}}
A.l3.prototype={}
A.ip.prototype={
j(a){return"ZstdFrameException: "+this.a}}
A.iq.prototype={}
A.im.prototype={
ic(a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.a,a0=a.a
a0.w=!1
a0.c=0
s=a.b
r=s.c
r.$flags&2&&A.b(r)
r[0]=0
r[1]=0
r[2]=0
a.c=!1
r=a7==null
if(!r&&a7.e){q=a0.d
p=a7.f
B.A.au(q.a,0,p.a)
q.b=p.b
a0.w=!0
s.d6(a7)}a0=b.b
s=r?null:a7.d
B.j.au(a0,0,s==null?$.m_():s)
o=a5.e
if(o)b.c.a5()
n=a5.b
s=n<131072
m=s?n:131072
l=(s?n:131072)*2+128
a4.x=l
k=a4.gk(0)
for(j=a5.c,s=b.c,i=a4.b,r=j!=null,q=i!=null,h=a2;;){a4.aI(l)
g=a4.e
h+=a.cU(a1,h,a3,a4,a0,m)
if(o)s.ae(a4.c,g,a4.e-g)
p=a4.f
f=a4.e
e=a4.w
d=p+f-e-k
if(r&&d>j){a4.e=g
if(r&&d!==j)A.f(A.ax("Frame produced "+d+" bytes against the "+A.y(j)+" it declared"))
p=g}else p=f
if(a4.z){g=a4.y
g=g>e?g:e
if(q&&p>g)a4.ct(i,g,p)
a4.y=a4.e}if(a.c)break}A.pA(a4.gk(0)-k,a5)
if(o){c=h+4
if(c>a3)throw A.c(A.ax("Content checksum is truncated"))
a=a1.length
if(!(h>=0&&h<a))return A.a(a1,h)
a0=a1[h]
r=h+1
if(!(r<a))return A.a(a1,r)
r=a1[r]
q=h+2
if(!(q<a))return A.a(a1,q)
q=a1[q]
p=h+3
if(!(p<a))return A.a(a1,p)
p=a1[p]
a=s.b5().b
if(a!==(a0|r<<8|q<<16|p<<24)>>>0)A.f(A.kG("Content checksum does not match"))
h=c}return h-a2}}
A.io.prototype={
it(a,b,c,d,e,f){var s=a.j1(b)
if(s!=null){this.eE(null,s,0,b,c,!0,e,f)
return}this.eE(a,null,0,b,c,!0,e,f)},
eE(c5,c6,c7,c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=null,c1=d1==null,c2=!c1&&d1.c>=8&&!B.c.gS(d1.b)?d1:c0,c3=c2==null,c4=c3?c0:c2.b.length
if(c4==null)c4=0
c1=c1?c0:d1.c
s=A.u5(d2,c8+(c1==null?0:c1))
c1=s.b
r=B.a.t(1,c1)
q=c8<=r
p=q?c8:r
o=c9.b
n=c3?c0:c2.a
A.pB(c9,c8,q,!0,c1,n==null?0:n)
c1=this.a
c1.a5()
if(c6!=null)c1.ae(c6,c7,c8)
m=p<131072?p:131072
l=A.pv(m,s)
n=l.b
k=n.gfn()
j=n.b
i=n.c
h=n.cx
g=n.ch
f=j.length+i.length+h.length+g.length
if(f<r)f=r
e=c6==null
d=!e
if(!d||!c3){c=e&&r+f+m+k<c8?r+f+m+k:c8
b=new Uint8Array(c4+c)
if(!c3)B.c.G(b,0,c4,c2.b)
if(d)B.c.E(b,c4,c4+c8,c6,c7)
a=c4
a0=b}else{a=c7
a0=c6}a1=a-c4
d=this.b
a2=c3?c0:c2.d
B.j.au(d,0,a2==null?$.m_():a2)
if(!c3)l.iM(a0,a1,a,c2)
if(c8===0)l.eS(a0,a,a,a1,c9,!0,d)
a3=e?a:a+c8
a4=e?0:c8
for(c3=this.c,e=a0.length,a2=l.r,a5=0,a6=0;a6<c8;a=b6){if(a3-a<m&&a4<c8){if(a3===e){a7=a>r?a-r:0
a7-=B.a.v(a7,k)
a3-=a7
B.c.E(a0,0,a3,a0,a7)
a-=a7
a1=a1>a7?a1-a7:0
if(n.a.a>=4){A.mJ(j,a7)
A.mJ(i,a7)}else{A.iI(j,a7)
A.iI(i,a7)}A.iI(h,a7)
A.iI(g,a7)
a8=n.p2
n.p2=a8>a7?a8-a7:0
a8=n.CW
n.CW=a8>a7?a8-a7:0
a8=n.p4
n.p4=a8>a7?a8-a7:0
a8=n.R8
n.R8=a8>a7?a8-a7:0
if(a2!=null)a2.fm(a7)}a9=e-a3
b0=c8-a4
if(a9>b0)a9=b0
for(b1=0;b1<a9;){b2=c5.iQ(a0,a3+b1,a9-b1)
if(b2<=0)throw A.c(A.kH("zstd: the input ended "+a9+" bytes early"))
b1+=b2}c1.ae(a0,a3,a9)
a3+=a9
a4+=a9}b3=c3.fk(a0,a,c8-a6,m,s,a5)
a8=n.R8
b4=(a8!==0&&a+b3-a8>r?n.R8=0:a8)!==0?a1:a-r
b5=c9.b
b6=a+b3
a8=b4>a1?b4:a1
a6+=b3
l.eS(a0,a,b6,a8,c9,a6===c8,d)
a8=c9.b
a5+=b3-(a8-b5)
if(a6===b3&&a6<c8){b7=c8+B.a.l(c8,7)+64
b8=a8-o
a9=b8+B.a.P(b8*(c8-a6),a6)
a9+=B.a.l(a9,3)
c9.aI(o+(a9<b7?a9:b7))}}b9=c1.b5().b
c9.I(b9&255)
c9.I(b9>>>8&255)
c9.I(b9>>>16&255)
c9.I(b9>>>24&255)}}
A.iv.prototype={}
A.is.prototype={}
A.iu.prototype={
j(a){return"ZstdFseException: "+this.a}}
A.it.prototype={
j(a){return"ZstdFseEncoderException: "+this.a}}
A.ir.prototype={
bb(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=B.a.m(1,a3)
a.c=a3
a.d=a2
a6.$flags&2&&A.b(a6)
s=a6.length
if(0>=s)return A.a(a6,0)
a6[0]=0
for(r=a2+1,q=a6.$flags|0,p=a1.length,o=1;o<=r;++o){n=o-1
if(!(n<p))return A.a(a1,n)
m=a1[n]
if(!(n<s))return A.a(a6,n)
n=a6[n]
l=m===-1?1:m
q&2&&A.b(a6)
if(!(o<s))return A.a(a6,o)
a6[o]=n+l}A.lI(a1,a2,a0,a4,a5)
for(r=a4.length,q=a.a,n=a6.$flags|0,l=q.$flags|0,k=0;k<a0;++k){if(!(k<r))return A.a(a4,k)
j=a4[k]
if(!(j<s))return A.a(a6,j)
i=a6[j]
n&2&&A.b(a6)
a6[j]=i+1
l&2&&A.b(q)
if(!(i>=0&&i<q.length))return A.a(q,i)
q[i]=a0+k}for(h=a.b,s=h.$flags|0,g=(a3<<16>>>0)-a0,f=(a3+1<<16>>>0)-a0,e=0,o=0;o<=a2;++o){if(!(o<p))return A.a(a1,o)
m=a1[o]
if(m===0){d=f
c=0}else if(m===-1||m===1){c=e-1;++e
d=g}else{b=a3-(B.a.gA(m-1)-1)
d=(b<<16>>>0)-B.a.m(m,b)
c=e-m
e+=m}r=o*2
s&2&&A.b(h)
q=h.length
if(!(r<q))return A.a(h,r)
h[r]=d;++r
if(!(r<q))return A.a(h,r)
h[r]=c}},
aY(a){var s,r,q,p,o=this.b,n=a*2,m=o.length
if(!(n>=0&&n<m))return A.a(o,n)
s=o[n]
r=B.a.l(s+32768,16)
q=this.a
p=B.a.l((r<<16>>>0)-s,r);++n
if(!(n<m))return A.a(o,n)
n=p+o[n]
if(!(n>=0&&n<q.length))return A.a(q,n)
return q[n]},
aA(a,b,c){var s,r,q,p=this.b,o=c*2,n=p.length
if(!(o>=0&&o<n))return A.a(p,o)
s=B.a.l(b+p[o],16)&63
a.L(0,b,s)
r=this.a
q=B.a.aV(b,s);++o
if(!(o<n))return A.a(p,o)
o=q+p[o]
if(!(o>=0&&o<r.length))return A.a(r,o)
return r[o]}}
A.iA.prototype={}
A.iy.prototype={
j(a){return"ZstdHuffmanException: "+this.a}}
A.iz.prototype={}
A.ix.prototype={
j(a){return"ZstdHuffmanEncoderException: "+this.a}}
A.iw.prototype={
eM(a,b){var s,r,q,p,o,n,m,l,k=this
k.r=0
for(s=0,r=0;r<256;++r)if(a[r]!==0){++s
k.r=r}if(s<2)return!1
if(k.c)q=k.hR(a,s)
else{p=B.a.gA(b-1)-1-1
q=p>=0&&p<11?p:11
o=B.a.gA(b)-1+1
n=B.a.gA(k.r)-1+2
m=o<n?o:n
if(m>q)q=m
if(q<5)q=5}k.eu(a)
l=s-1
k.f=k.ec(l,q,k.dK(l))
k.dG(l)
return!0},
hR(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=B.a.gA(b)-1+1
for(s=g.b,r=b-1,q=g.d,p=f,o=4611686018427388e3,n=11;p<=11;++p){g.eu(a)
m=g.ec(r,p,g.dK(r))
if(m<p&&p>f)break
g.f=m
g.dG(r)
l=g.dj(q,0)
if(l<0)continue
for(k=g.r,j=0,i=0;i<=k;++i){if(!(i<256))return A.a(s,i)
j+=s[i]*a[i]}h=B.a.l(j,3)+l
if(h>o+1)break
if(h<o){n=p
o=h}}return n},
eu(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.Q
B.j.M(e,0,192,0)
for(s=0;s<=f.r;++s){if(!(s<256))return A.a(a,s)
r=a[s]
if(r!==0){q=r<165?r:A.d_(r)+158
if(!(q>=0&&q<192))return A.a(e,q)
p=e[q]
e.$flags&2&&A.b(e)
e[q]=p+1}}for(q=e.$flags|0,p=f.as,o=p.$flags|0,n=191;n>0;n=l){m=e[n]
l=n-1
k=e[l]
q&2&&A.b(e)
e[l]=k+m
o&2&&A.b(p)
p[n]=m}for(q=f.w,k=q.$flags|0,j=f.z,i=j.$flags|0,s=0;s<=f.r;++s){if(!(s<256))return A.a(a,s)
r=a[s]
if(r!==0){h=(r<165?r:A.d_(r)+158)+1
if(!(h>=0&&h<192))return A.a(p,h)
g=p[h]
o&2&&A.b(p)
p[h]=g+1
k&2&&A.b(q)
if(!(g<514))return A.a(q,g)
q[g]=r
i&2&&A.b(j)
j[g]=s}}for(n=165;n<191;++n){q=p[n]
o=e[n]
if(q-o>1)f.cD(o,q-1)}},
cD(a,b){var s,r,q,p,o,n=this
if(b-a<8){n.hr(a,b)
return}for(s=b,r=a;r<s;){q=n.hE(r,s)
p=q-1
o=q+1
if(q-r<s-q){n.cD(r,p)
r=o}else{n.cD(o,s)
s=p}}},
hr(a,b){var s,r,q,p,o,n,m,l,k,j
for(s=a+1,r=this.w,q=r.$flags|0,p=this.z,o=p.$flags|0;s<=b;++s){if(!(s>=0&&s<514))return A.a(r,s)
n=r[s]
m=p[s]
l=s
for(;;){if(l>a){k=l-1
if(!(k>=0))return A.a(r,k)
k=r[k]<n}else k=!1
if(!k)break
j=l-1
if(!(j>=0))return A.a(r,j)
k=r[j]
q&2&&A.b(r)
if(!(l>=0))return A.a(r,l)
r[l]=k
k=p[j]
o&2&&A.b(p)
p[l]=k
l=j}q&2&&A.b(r)
if(!(l>=0))return A.a(r,l)
r[l]=n
o&2&&A.b(p)
p[l]=m}},
hE(a,b){var s,r,q,p=this.w
if(!(b>=0&&b<514))return A.a(p,b)
s=p[b]
r=a-1
for(q=a;q<b;++q){if(!(q>=0))return A.a(p,q)
if(p[q]>s){++r
this.ev(r,q)}}p=r+1
this.ev(p,b)
return p},
ev(a,b){var s,r,q,p,o=this.w
if(!(a>=0&&a<514))return A.a(o,a)
s=o[a]
r=this.z
q=r[a]
if(!(b>=0&&b<514))return A.a(o,b)
p=o[b]
o.$flags&2&&A.b(o)
o[a]=p
p=r[b]
r.$flags&2&&A.b(r)
r[a]=p
o[b]=s
r[b]=q},
dK(a){var s,r,q,p,o,n,m,l,k,j=257+a-1,i=this.w
if(!(a>=0&&a<514))return A.a(i,a)
s=i[a]
r=a-1
if(!(r>=0))return A.a(i,r)
q=i[r]
i.$flags&2&&A.b(i)
i[257]=s+q
q=this.x
q.$flags&2&&A.b(q)
q[a]=257
q[r]=257
p=a-2
for(o=258;o<=j;++o){if(!(o<514))return A.a(i,o)
i[o]=1073741824}for(n=258,m=257;n<=j;){if(p>=0){s=i[p]
if(!(m<514))return A.a(i,m)
s=s<i[m]}else s=!1
l=s?p:m
if(l===p)--p
else ++m
if(p>=0){s=i[p]
if(!(m<514))return A.a(i,m)
s=s<i[m]}else s=!1
k=s?p:m
if(k===p)--p
else ++m
if(!(l>=0&&l<514))return A.a(i,l)
s=i[l]
if(!(k>=0&&k<514))return A.a(i,k)
r=i[k]
if(!(n<514))return A.a(i,n)
i[n]=s+r
q[l]=n
q[k]=n;++n}i=this.y
i.$flags&2&&A.b(i)
if(!(j>=0&&j<514))return A.a(i,j)
i[j]=0
for(o=j-1;o>=257;--o){s=q[o]
if(!(s<514))return A.a(i,s)
i[o]=i[s]+1}for(o=0;o<=a;++o){s=q[o]
if(!(s<514))return A.a(i,s)
i[o]=i[s]+1}return j},
ec(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this.y
if(!(a0>=0&&a0<514))return A.a(a,a0)
s=a[a0]
if(s<=a1)return s
r=s-a1
q=B.a.m(1,r)
p=a.$flags|0
o=a0
n=0
for(;;){if(!(o>=0))return A.a(a,o)
m=a[o]
if(!(m>a1))break
n+=q-B.a.m(1,s-m)
p&2&&A.b(a)
a[o]=a1;--o}for(;;){if(!(o>=0&&a[o]===a1))break;--o}n=B.a.ag(n,r)
for(r=this.at,m=r.$flags|0,l=0;l<14;++l){m&2&&A.b(r)
r[l]=4294967295}for(k=o,j=a1;k>=0;--k){i=a[k]
if(i>=j)continue
h=a1-i
m&2&&A.b(r)
if(!(h>=0&&h<14))return A.a(r,h)
r[h]=k
j=i}for(h=this.w;n>0;){g=B.a.gA(n)-1+1
for(;g>1;g=e){if(!(g<14))return A.a(r,g)
f=r[g]
e=g-1
d=r[e]
if(f===4294967295)continue
if(d===4294967295)break
if(!(f>=0&&f<514))return A.a(h,f)
c=h[f]
if(!(d>=0&&d<514))return A.a(h,d)
if(c<=2*h[d])break}for(;;){if(g<14){if(!(g>=0))return A.a(r,g)
c=r[g]===4294967295}else c=!1
if(!c)break;++g}if(g>=14)throw A.c(new A.ix("No rank left to widen",null,null))
c=g-1
n-=B.a.m(1,c)
if(!(g>=0))return A.a(r,g)
k=r[g]
if(!(k>=0&&k<514))return A.a(a,k)
b=a[k]
p&2&&A.b(a)
a[k]=b+1
if(!(c>=0))return A.a(r,c)
if(r[c]===4294967295){m&2&&A.b(r)
r[c]=k}if(k===0){m&2&&A.b(r)
r[g]=4294967295}else{c=k-1
m&2&&A.b(r)
r[g]=c
if(!(c>=0))return A.a(a,c)
if(a[c]!==a1-g)r[g]=4294967295}}while(n<0){h=r[1]
if(h===4294967295){for(;;){if(!(o>=0&&o<514))return A.a(a,o)
if(!(a[o]===a1))break;--o}h=o+1
if(!(h<514))return A.a(a,h)
c=a[h]
p&2&&A.b(a)
a[h]=c-1
m&2&&A.b(r)
r[1]=h;++n
continue}++h
if(!(h>=0&&h<514))return A.a(a,h)
c=a[h]
p&2&&A.b(a)
a[h]=c-1
c=r[1]
m&2&&A.b(r)
r[1]=c+1;++n}return a1},
dG(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
for(s=a0.f,r=a0.ax,q=r.$flags|0,p=0;p<=s;++p){q&2&&A.b(r)
if(!(p<12))return A.a(r,p)
r[p]=0}for(o=a0.y,n=0;n<=a1;++n){if(!(n<514))return A.a(o,n)
m=o[n]
if(!(m>=0&&m<12))return A.a(r,m)
l=r[m]
q&2&&A.b(r)
r[m]=l+1}for(q=a0.ay,m=q.$flags|0,k=0;s>0;--s){m&2&&A.b(q)
if(!(s<12))return A.a(q,s)
q[s]=k
k=k+r[s]>>>1}for(r=a0.b,l=r.$flags|0,j=a0.a,i=j.$flags|0,h=a0.e,g=h.$flags|0,f=0;f<256;++f){l&2&&A.b(r)
r[f]=0
i&2&&A.b(j)
j[f]=0
g&2&&A.b(h)
h[f]=0}for(e=a0.z,s=0;s<=a1;++s){if(!(s<514))return A.a(e,s)
d=e[s]
c=o[s]
l&2&&A.b(r)
if(!(d<256))return A.a(r,d)
r[d]=c}for(o=a0.r,f=0;f<=o;++f){if(!(f<256))return A.a(r,f)
b=r[f]
if(b!==0){if(!(b>=0&&b<12))return A.a(q,b)
a=q[b]
m&2&&A.b(q)
q[b]=a+1
i&2&&A.b(j)
j[f]=a
g&2&&A.b(h)
h[f]=(a|b<<16)>>>0}}},
iD(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
b.f=a0
s=a.length
b.r=s-1
for(r=b.b,q=r.$flags|0,p=b.a,o=p.$flags|0,n=b.e,m=n.$flags|0,l=0;l<256;++l){q&2&&A.b(r)
r[l]=0
o&2&&A.b(p)
p[l]=0
m&2&&A.b(n)
n[l]=0}k=b.ax
B.A.M(k,0,12,0)
for(j=a0+1,i=k.$flags|0,l=0;l<s;++l){h=a[l]
if(h!==0){g=j-h
q&2&&A.b(r)
if(!(l<256))return A.a(r,l)
r[l]=g
if(!(g>=0&&g<12))return A.a(k,g)
f=k[g]
i&2&&A.b(k)
k[g]=f+1}}for(q=b.ay,j=q.$flags|0,e=a0,d=0;e>0;--e){j&2&&A.b(q)
if(!(e<12))return A.a(q,e)
q[e]=d
d=d+k[e]>>>1}for(l=0;l<s;++l){if(!(l<256))return A.a(r,l)
g=r[l]
if(g!==0){if(!(g>=0&&g<12))return A.a(q,g)
c=q[g]
j&2&&A.b(q)
q[g]=c+1
o&2&&A.b(p)
p[l]=c
m&2&&A.b(n)
n[l]=(c|g<<16)>>>0}}},
dj(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.r,i=new Uint8Array(j)
for(s=k.f+1,r=k.b,q=0;q<j;++q){if(!(q<256))return A.a(r,q)
p=r[q]
p=p===0?0:s-p
if(!(q<j))return A.a(i,q)
i[q]=p}s=b+1
o=k.fR(a,s,i)
if(o>1&&o<B.a.p(k.r,2)){a.$flags&2&&A.b(a)
if(!(b<a.length))return A.a(a,b)
a[b]=o
return o+1}r=k.r
if(r>128)return-1
a.$flags&2&&A.b(a)
p=a.length
if(!(b<p))return A.a(a,b)
a[b]=128+r-1
for(q=0;q<r;q+=2){n=q+1
if(n<r){if(!(n<j))return A.a(i,n)
m=i[n]}else m=0
n=s+(q>>>1)
if(!(q<j))return A.a(i,q)
l=i[q]
if(!(n<p))return A.a(a,n)
a[n]=(l<<4|m)>>>0}return B.a.l(r+1,1)+1},
fR(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a1.length
if(b<=2)return 0
s=new Uint32Array(13)
for(r=0,q=0;q<b;++q){p=a1[q]
if(!(p>=0&&p<13))return A.a(s,p)
s[p]=s[p]+1
if(p>r)r=p}for(o=0,p=0;p<=r;++p){if(!(p<13))return A.a(s,p)
n=s[p]
if(n>o)o=n}if(o===b||o===1)return 0
m=A.lH(6,b,r)
l=r+1
k=new Int16Array(l)
if(!A.lG(k,s,b,r,m,!1))return 0
j=A.kw(a,a0,k,r,m)
i=A.cK(m,l)
h=B.a.m(1,m)
h=new Uint8Array(h)
l=new Uint16Array(l)
i.bb(k,r,m,h,l,new Uint32Array(r+2))
g=new A.dR(A.i(a,0,null),a0+j)
f=b-1
e=f-1
if((b&1)!==0){d=i.aY(a1[f])
c=i.aY(a1[e])
f=e-1
d=i.aA(g,d,a1[f])
g.R()}else{c=i.aY(a1[f])
d=i.aY(a1[e])
f=e}if((b-2&2)!==0){--f
if(!(f>=0))return A.a(a1,f)
c=i.aA(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aA(g,d,a1[f])
g.R()}while(f>0){--f
c=i.aA(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aA(g,d,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
c=i.aA(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aA(g,d,a1[f])
g.R()}g.L(0,c,m)
g.R()
g.L(0,d,m)
g.R()
return g.a3()-a0},
eT(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=e-d
if(k<256||this.ch)return this.e2(a,b,c,d,e)
s=B.a.l(k+3,2)
r=b+6
for(q=0;q<4;++q){p=d+q*s
o=this.e2(a,r,c,p,q===3?e:p+s)
if(o>0)n=q<3&&o>65535
else n=!0
if(n)return-1
if(q<3){n=b+q*2
a.$flags&2&&A.b(a)
m=a.length
if(!(n>=0&&n<m))return A.a(a,n)
a[n]=o&255;++n
l=B.a.l(o,8)
if(!(n<m))return A.a(a,n)
a[n]=l&255}r+=o}return r-b},
e2(a,b,c,d,e){var s,r,q,p,o,n,m=new A.dR(A.i(a,0,null),b)
for(s=this.e,r=c.length,q=e;q>d;){p=0
for(;;){if(!(p<4&&q>d))break;--q
if(!(q>=0&&q<r))return A.a(c,q)
o=c[q]
if(!(o<256))return A.a(s,o)
n=s[o]
m.cN(n&65535,n>>>16);++p}m.R()}return m.a3()-b}}
A.iC.prototype={
fl(a){var s,r,q,p=this,o=p.f+a,n=p.a,m=n.length,l=p.b,k=l.length
for(;;){if(!(o!==0&&p.e<p.d))break
s=p.e
if(!(s<m))return A.a(n,s)
r=n[s]
if(!(s<k))return A.a(l,s)
q=r+l[s]
if(o>=q){o-=q
p.e=s+1}else{p.f=o
return}}p.f=0}}
A.iK.prototype={
f4(a,b,c,d,e,f){var s,r,q=this,p=q.a
if(p!=null){s=p.d
s=s===0||q.b>=s}else s=!0
if(s)return c
s=q.e
if(d>=s){if(d>s)q.bL(p,d-s)
q.ey(p,d,e)}if(d<q.d||d>=q.e)return c
r=q.e-d
if(r<f)return c
if(c!==0){s=c-1
if(!(s>=0&&s<4096))return A.a(a,s)
s=r>a[s]&&c<4096}else s=!0
if(s){a.$flags&2&&A.b(a)
if(!(c<4096))return A.a(a,c)
a[c]=r
s=q.f
b.$flags&2&&A.b(b)
b[c]=s+3;++c}return c},
ey(a,b,c){var s,r,q,p,o,n,m,l=this,k=l.b
if(k>=a.d){l.e=l.d=4294967295
return}s=a.a
if(!(k<s.length))return A.a(s,k)
r=s[k]
s=a.b
if(!(k<s.length))return A.a(s,k)
q=s[k]
p=b+c
s=l.c
o=s<r?r-s:0
n=o===0?q-(s-r):q
if(o>=c){l.e=l.d=4294967295
l.bL(a,c)
return}s=b+o
l.d=s
s+=n
l.e=s
m=a.c
if(!(k<m.length))return A.a(m,k)
l.f=m[k]
if(s>p){l.e=p
l.bL(a,p-b)}else l.bL(a,o+n)},
bL(a,b){var s,r,q,p,o=this,n=o.c+b,m=a.a,l=m.length,k=a.b,j=k.length
for(;;){s=n!==0
if(!(s&&o.b<a.d))break
r=o.b
if(!(r<l))return A.a(m,r)
q=m[r]
if(!(r<j))return A.a(k,r)
p=q+k[r]
if(n>=p){n-=p
o.b=r+1}else{o.c=n
break}}if(!s||o.b===a.d)o.c=0}}
A.iB.prototype={
fm(a){var s,r,q,p,o
for(s=this.e,r=s.length,q=0;q<r;++q){p=s[q]
o=p<=a?0:p-a
s.$flags&2&&A.b(s)
s[q]=o}s=this.CW
this.CW=s>a+1?s-a:1},
iw(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.m(1,i.c)-1
i.ay=4294967295
s=i.ch=0
for(r=i.y,q=i.a,p=i.x,o=b+q,n=b;n<c;){m=i.e5(a,n,c-n)
for(l=s;l<i.as;++l){if(!(l<64))return A.a(r,l)
k=n+r[l]
if(k<o)continue
j=k-q
p.a5()
p.ae(a,j,q)
i.bM((p.b5().b&h)>>>0,p.b5().a,j)}n+=m}},
fg(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
a0.f=a0.e=a0.d=0
s=a0.a
r=s.length
q=e.a
p=e.d
o=s.$flags|0
n=c
m=0
l=0
for(;;){if(!(n<d&&l<r))break
k=d-n<1048576?d:n+1048576
j=k+1-B.a.t(1,p)
if(j>e.CW)e.CW=j
i=k-n
h=i<q?i:e.hh(a,b,n,k,a0)
g=a0.d
if(l<g){if(!(l>=0&&l<r))return A.a(s,l)
f=s[l]
o&2&&A.b(s)
s[l]=f+m
m=h}else m+=i
l=g
n=k}},
hh(c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=d2.a,c0=b9.length,c1=d1-8,c2=b8.CW-1,c3=b8.b,c4=B.a.m(1,c3),c5=B.a.m(1,b8.c)-1,c6=b8.a,c7=d0+c6
b8.ay=4294967295
b8.ch=0
for(s=b9.$flags|0,r=d2.b,q=r.$flags|0,p=d2.c,o=p.$flags|0,n=b8.f,m=n.length,l=b8.e,k=l.length,j=b8.y,i=b8.z,h=b8.Q,g=b8.x,f=j.$flags|0,e=i.$flags|0,d=h.$flags|0,c=d0;c7<c1;){b=b8.e5(c8,c7,c1-c7)
a=b8.as
for(a0=0;a0<a;++a0){if(!(a0<64))return A.a(j,a0)
a1=c7+j[a0]-c6
g.a5()
g.ae(c8,a1,c6)
f&2&&A.b(j)
j[a0]=a1
a2=g.b5().b
e&2&&A.b(i)
i[a0]=(a2&c5)>>>0
a2=g.b5().a
d&2&&A.b(h)
h[a0]=a2}for(a2=c7+b,a0=0;a0<a;++a0){if(!(a0<64))return A.a(j,a0)
a1=j[a0]
a3=i[a0]
a4=h[a0]
if(a1<c){b8.bM(a3,a4,a1)
continue}a5=B.a.m(a3,c3)
for(a6=0,a7=0,a8=0,a9=-1,b0=0;b0<c4;++b0){b1=a5+b0
if(!(b1<k))return A.a(l,b1)
b2=l[b1]
if(!(b1<m))return A.a(n,b1)
if(n[b1]!==a4||b2<=b8.CW)continue
b3=b2-1
b4=A.pD(c8,c9,a1,b3,d1)
if(b4<c6)continue
b5=A.pE(c8,a1,c,b3,c2)
b6=b4+b5
if(b6>a6){a9=b3
a8=b5
a7=b4
a6=b6}}if(a9<0){b8.bM(a3,a4,a1)
continue}b7=d2.d
if(b7===c0){b9=d1-c
return b9<0?0:b9}s&2&&A.b(b9)
if(!(b7<c0))return A.a(b9,b7)
b9[b7]=a1-a8-c
q&2&&A.b(r)
if(!(b7<r.length))return A.a(r,b7)
r[b7]=a7+a8
o&2&&A.b(p)
if(!(b7<p.length))return A.a(p,b7)
p[b7]=a1-a9
d2.d=b7+1
b8.bM(a3,a4,a1)
c=a1+a7
if(c>a2){c7=c-b
break}}c7+=b}b9=d1-c
return b9<0?0:b9},
hb(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.ch,d=f.ay
for(s=f.ax,r=a.length,q=f.at,p=f.y,o=p.$flags|0,n=0,m=0;m<c;d=h){l=b+m
if(!(l>=0&&l<r))return A.a(a,l)
k=a[l]
l=k*2
j=l+1
if(!(j<512))return A.a(B.L,j)
i=(d&2147483647)*2+B.L[j]
h=i>>>0
if(!(l<512))return A.a(B.L,l)
l=B.L[l]
j=i>=4294967296?1:0
e=(((e&2147483647)*2|d>>>31)>>>0)+l+j>>>0;++m
if((e&s)>>>0===0&&(h&q)>>>0===0){g=n+1
o&2&&A.b(p)
if(!(n<64))return A.a(p,n)
p[n]=m
if(g===64){n=g
d=h
break}n=g}}f.ch=e
f.ay=d
f.as=n
return m},
e5(a,b,c){return this.hb(a,b,c)},
bM(a,b,c){var s,r=this,q=r.b,p=B.a.m(a,q),o=r.r
if(!(a>=0&&a<o.length))return A.a(o,a)
s=p+o[a]
p=r.e
p.$flags&2&&A.b(p)
if(!(s<p.length))return A.a(p,s)
p[s]=c+1
p=r.f
p.$flags&2&&A.b(p)
if(!(s<p.length))return A.a(p,s)
p[s]=b
p=o[a]
q=B.a.m(1,q)
o.$flags&2&&A.b(o)
o[a]=(p+1&q-1)>>>0}}
A.iD.prototype={}
A.iG.prototype={
j(a){return"ZstdLiteralsException: "+this.a}}
A.iE.prototype={
cU(a,b,c,d,e,f){var s,r,q=this
q.a=e
q.b=f
if(b>=c)A.rk()
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=s&3
if(r===0||r===1)return q.h_(a,b,c,d,r,s)
return q.fZ(a,b,c,d,r,s)},
h_(a,b,c,d,e,f){var s,r,q,p,o,n,m=this,l=f>>>2&3
if((l&1)===0){s=f>>>3
r=1}else if(l===1){if(b+2>c)A.ls()
q=b+1
if(!(q>=0&&q<a.length))return A.a(a,q)
s=(f>>>4|a[q]<<4)>>>0
r=2}else{if(b+3>c)A.ls()
q=b+1
p=a.length
if(!(q>=0&&q<p))return A.a(a,q)
q=a[q]
o=b+2
if(!(o>=0&&o<p))return A.a(a,o)
s=(f>>>4|q<<4|a[o]<<12)>>>0
r=3}if(s>d)A.nq()
n=b+r
if(e===1){if(n>=c)A.rI()
q=m.a
p=m.b
if(!(n>=0&&n<a.length))return A.a(a,n)
B.c.M(q,p,p+s,a[n])
m.c=s
return r+1}if(n+s>c)A.rw()
q=m.a
p=m.b
B.c.E(q,p,p+s,a,n)
m.c=s
return r+s},
fZ(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=a5>>>2&3
if(a<=1){s=10
r=3}else if(a===2){s=14
r=4}else{s=18
r=5}q=a1+r
if(q>a2)A.ls()
for(p=r-1,o=a0.length,n=0;p>=0;--p){m=a1+p
if(!(m>=0&&m<o))return A.a(a0,m)
n=n*256+a0[m]}l=B.a.t(1,s)-1
k=(B.a.p(n,16)&l)>>>0
j=(B.a.P(n,B.a.t(1,4+s))&l)>>>0
if(k>a3)A.nq()
if(j===0||q+j>a2)A.qD()
i=q+j
if(a4===2){q+=A.tT(a0,q,i,b.d,b.e)
b.w=!0}else if(!b.w)A.t6()
h=i-q
if(h<=0)A.rj()
if(a===0)A.nG(b.d,a0,q,h,b.a,b.b,k)
else{if(h<10)A.qQ()
if(k<6)A.qR()
if(!(q>=0&&q<o))return A.a(a0,q)
m=a0[q]
g=q+1
if(!(g<o))return A.a(a0,g)
f=(m|a0[g]<<8)>>>0
g=q+2
if(!(g<o))return A.a(a0,g)
g=a0[g]
m=q+3
if(!(m<o))return A.a(a0,m)
e=(g|a0[m]<<8)>>>0
m=q+4
if(!(m<o))return A.a(a0,m)
m=a0[m]
g=q+5
if(!(g<o))return A.a(a0,g)
d=(m|a0[g]<<8)>>>0
if(f===0||e===0||d===0)A.rg()
c=6+f+e+d
if(c>=h)A.rh()
o=b.f
o.$flags&2&&A.b(o)
o[0]=q+6
o[1]=o[0]+f
o[2]=o[1]+e
o[3]=o[2]+d
m=b.r
m.$flags&2&&A.b(m)
m[0]=f
m[1]=e
m[2]=d
m[3]=h-c
A.tt(b.d,a0,o,m,b.a,b.b,k,k+3>>>2)}b.c=k
return r+j},
gk(a){return this.c}}
A.iF.prototype={
iC(a,b){var s,r,q
this.a.iD(a,b)
this.e=!0
s=a.length
r=s===256
q=0
for(;;){if(!(r&&q<s))break
if(!(q<s))return A.a(a,q)
r=a[q]!==0;++q}this.y=r},
an(){var s,r=this
if(r.r){s=r.a
r.a=r.b
r.b=s}r.e=r.f
r.y=r.z},
io(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.r=!1
g.f=g.e
s=g.y
g.z=s
r=e-d
if(!g.x){q=r<(s?6:g.w)
s=q}else s=!0
if(s)return A.by(a,b,c,d,r,0)
if(f&&r>=40960)if(g.el(c,d)+g.el(c,e-4096)<=68)return A.by(a,b,c,d,r,0)
s=r>=1024
q=s?1:0
p=r>=16384
o=p?1:0
if(g.as&&r<=1024&&g.y)return g.cM(a,b,c,d,e,3+q+o,r)
n=g.eF(c,d,e)
if(n===r)return A.by(a,b,c,d,r,1)
if(n<=B.a.l(r,7)+4)return A.by(a,b,c,d,r,0)
s=s?1:0
q=p?1:0
m=3+s+q
l=g.e?g.bC(g.a):-1
if(g.as&&r<=1024&&l>=0)return g.cM(a,b,c,d,e,m,r)
if(!g.b.eM(g.c,r))return A.by(a,b,c,d,r,0)
s=b+m
k=g.b.dj(a,s)
if(k<0)return A.by(a,b,c,d,r,0)
j=k+12>=r
if(l>=0)q=j||B.a.l(l,3)<=k+B.a.l(g.bC(g.b),3)
else q=!1
if(q)return g.cM(a,b,c,d,e,m,r)
if(j)return A.by(a,b,c,d,r,0)
q=g.b
q.ch=g.y&&m===3
i=q.eT(a,s+k,c,d,e)
if(i<0)return A.by(a,b,c,d,r,0)
h=k+i
if(h>=r-(B.a.l(r,g.Q)+2))return A.by(a,b,c,d,r,0)
g.f=g.r=!0
g.z=!1
A.mI(a,b,r,h,m,2,g.b.ch)
return m+h},
cX(a,b,c,d){var s,r,q,p,o,n,m=this,l=d-c
if(l<=(m.y?6:63))return l
s=m.eF(b,c,d)
if(s===l)return 1
if(s<=B.a.l(l,7)+4)return l
r=m.e?m.bC(m.a):-1
if(!m.b.eM(m.c,l))return l
q=m.b.dj(a,0)
if(q<0)return l
p=B.a.l(m.bC(m.b),3)
if(r>=0){o=B.a.l(r,3)
if(o<l)n=o<=q+p||q+12>=l
else n=!1
if(n)return A.mH(o,l)}n=p+q
if(n>=l)return l
return A.mH(n,l)},
cM(a,b,c,d,e,f,g){var s,r=this,q=r.a
q.ch=r.y&&f===3
s=q.eT(a,b+f,c,d,e)
if(s<0||s>=g-(B.a.l(g,r.Q)+2))return A.by(a,b,c,d,g,0)
A.mI(a,b,g,s,f,3,r.a.ch)
return f+s},
el(a,b){var s,r,q,p,o,n,m=this.c
B.j.M(m,0,256,0)
for(s=a.length,r=m.$flags|0,q=0,p=0;p<4096;++p){o=b+p
if(!(o>=0&&o<s))return A.a(a,o)
o=a[o]
if(!(o<256))return A.a(m,o)
n=m[o]+1
r&2&&A.b(m)
m[o]=n
if(n>q)q=n}return q},
eF(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this.d
B.j.M(f,0,1024,0)
s=A.i(a,0,null)
r=c-8
for(q=f.$flags|0,p=b;p<=r;){o=s.getUint32(p,!0)
n=s.getUint32(p+4,!0)
m=o&255
l=f[m]
q&2&&A.b(f)
f[m]=l+1
l=256+(o>>>8&255)
f[l]=f[l]+1
l=512+(o>>>16&255)
f[l]=f[l]+1
l=768+(o>>>24)
if(!(l<1024))return A.a(f,l)
f[l]=f[l]+1
l=n&255
f[l]=f[l]+1
l=256+(n>>>8&255)
f[l]=f[l]+1
l=512+(n>>>16&255)
f[l]=f[l]+1
l=768+(n>>>24)
if(!(l<1024))return A.a(f,l)
f[l]=f[l]+1
p+=8
continue}for(m=a.length;p<c;p=k){k=p+1
if(!(p>=0&&p<m))return A.a(a,p)
l=a[p]
if(!(l<1024))return A.a(f,l)
j=f[l]
q&2&&A.b(f)
f[l]=j+1}for(q=this.c,m=q.$flags|0,i=0,h=0;h<256;++h){g=f[h]+f[256+h]+f[512+h]+f[768+h]
m&2&&A.b(q)
q[h]=g
if(g>i)i=g}return i},
bC(a){var s,r,q,p,o,n
for(s=a.b,r=this.c,q=0,p=0;p<256;++p){o=r[p]
if(o===0)continue
n=s[p]
if(n===0)return-1
q+=o*n}return q}}
A.iH.prototype={
Z(a,b,c){if(this.R8!==0)return b
return a-b>c?a-c:b},
en(a,b){return this.p4>this.Z(a,b,B.a.t(1,this.a.b))},
a5(){var s=this,r=s.b
B.j.M(r,0,r.length,0)
r=s.c
B.j.M(r,0,r.length,0)
r=s.cx
B.j.M(r,0,r.length,0)
r=s.db
B.c.M(r,0,r.length,0)
s.CW=s.p2=0
r=s.ch
B.j.M(r,0,r.length,0)
s.R8=0},
gfn(){var s=this.a
if(s.a>=4)return this.as+1
return A.iJ(s)?B.a.m(1,s.d):1},
iL(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.a,b=c.c,a=b+3,a0=c.d,a1=a0+1
if(a1>a)a=a1
s=a<31&&a4-a3>B.a.m(1,a)?a4-B.a.m(1,a):a3
d.R8=a4
r=a4-8
if(r<=s){d.CW=d.p2=a4
return}q=A.i(a2,0,null)
c=c.a
if(c===0)for(c=r+2,b=d.b,a0=d.f,p=d.e,o=b.$flags|0,n=s;m=n+3,m<c;n=m){l=A.u(q,n,a0,p)
o&2&&A.b(b)
if(!(l<b.length))return A.a(b,l)
b[l]=n+1}else if(c===1){k=64-b
j=64-a0
for(c=d.b,b=c.$flags|0,a0=d.c,p=d.f,o=a0.$flags|0,n=s;m=n+3,m-1<=r;n=m){l=A.u(q,n,8,k)
i=n+1
b&2&&A.b(c)
if(!(l<c.length))return A.a(c,l)
c[l]=i
l=A.u(q,n,p,j)
o&2&&A.b(a0)
if(!(l<a0.length))return A.a(a0,l)
a0[l]=i
continue}}else{c=d.at
if(c===0)d.cr(q,s,r)
else if(c===1){h=B.a.m(1,a0)-1
for(c=d.f,b=d.e,a0=d.c,p=d.b,o=p.length,l=a0.$flags|0,i=p.$flags|0,n=s;n<r;){g=A.u(q,n,c,b)
f=(n&h)>>>0
if(!(g<o))return A.a(p,g)
e=p[g]
l&2&&A.b(a0)
if(!(f>=0&&f<a0.length))return A.a(a0,f)
a0[f]=e;++n
i&2&&A.b(p)
p[g]=n}}else for(n=s;n<r;)n+=d.eb(a2,q,n,r,s,a4)}d.CW=d.p2=a4},
hB(c3,c4,c5,c6,c7,c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=c6-8,c0=b8.a,c1=B.a.t(1,c0.b),c2=b8.Z(c6,c7,c1)
c0=c0.f
s=c0+(c0===0?1:0)+1
c0=b8.p4
r=c5===(c2>c0?c2:c0)&&c2>=c0?c5+1:c5
q=c9[0]
p=c9[1]
o=b8.Z(r,c7,c1)
n=r-(o>c0?o:c0)
m=b8.b
l=b8.f
k=b8.e
if(p>n){j=p
p=0}else j=0
if(q>n){i=q
q=0}else i=0
for(c0=m.length,o=c3.length,h=m.$flags|0,g=c5;;){f=r+128
e=r+1
d=r+s
c=d+1
if(c>=b9)break
b=A.u(c4,r,l,k)
a=A.u(c4,e,l,k)
if(!(b<c0))return A.a(m,b)
a0=m[b]
a1=q>0
a2=s
do{m.$flags&2&&A.b(m)
if(!(b>=0&&b<c0))return A.a(m,b)
m[b]=r+1
a5=d-q
a6=0
a7=0
if(c4.getUint32(d,!0)===c4.getUint32(a5,!0)&&a1){if(a5>c7){a1=d-1
if(!(a1>=0&&a1<o))return A.a(c3,a1)
a1=c3[a1]
a8=a5-1
if(!(a8>=0&&a8<o))return A.a(c3,a8)
a8=a1===c3[a8]
a1=a8}else a1=!1
a6=a1?1:0
a9=d-a6
b0=a5-a6
a6+=4
m.$flags&2&&A.b(m)
if(!(a>=0&&a<c0))return A.a(m,a)
m[a]=e+1
a3=r
r=a9
a4=b0
a7=1
break}a4=a0-1
if(a4>=c2&&c4.getUint32(r,!0)===c4.getUint32(a4,!0)){m.$flags&2&&A.b(m)
if(!(a>=0&&a<c0))return A.a(m,a)
m[a]=e+1
a3=r
break}if(!(a>=0&&a<c0))return A.a(m,a)
a0=m[a]
b1=A.u(c4,d,l,k)
m.$flags&2&&A.b(m)
m[a]=e+1
a4=a0-1
if(a4>=c2&&c4.getUint32(e,!0)===c4.getUint32(a4,!0)){if(a2<=4){m.$flags&2&&A.b(m)
if(!(b1<c0))return A.a(m,b1)
m[b1]=d+1}a3=e
r=a3
break}if(!(b1<c0))return A.a(m,b1)
a0=m[b1]
a=A.u(c4,c,l,k)
b2=d+a2
b3=c+a2
if(b2>=f){++a2
f+=128}if(b3<b9){b=b1
e=c
c=b3
r=d
d=b2
continue}else{a3=e
r=d
a4=-1
break}}while(!0)
if(a4<0)break
b4=a3+2
if(a7===0){b5=r-a4
a7=b5+3
a6=4
for(;;){a1=!1
if(r>g)if(a4>c2){a1=r-1
if(!(a1>=0&&a1<o))return A.a(c3,a1)
a1=c3[a1]
a5=a4-1
if(!(a5>=0&&a5<o))return A.a(c3,a5)
a5=a1===c3[a5]
a1=a5}if(!a1)break;--r;--a4;++a6}p=q
q=b5}a6+=b8.V(c3,c4,r+a6,a4+a6,c6)
c8.a4(0,c3,g,r-g,a7,a6-3)
r+=a6
if(r<=b9){a1=A.u(c4,b4,l,k)
h&2&&A.b(m)
if(!(a1<c0))return A.a(m,a1)
m[a1]=b4+1
a1=A.u(c4,r-2,l,k)
if(!(a1<c0))return A.a(m,a1)
m[a1]=r-1
g=r
for(;;){if(!(p>0&&r<=b9&&c4.getUint32(r,!0)===c4.getUint32(r-p,!0)))break
b6=4+b8.V(c3,c4,r+4,r-p+4,c6)
a1=A.u(c4,r,l,k)
if(!(a1<c0))return A.a(m,a1)
m[a1]=r+1
r+=b6
c8.a4(0,c3,g,0,1,b6-3)
g=r
b7=p
p=q
q=b7}}else g=r}c8.be(c3,g,c6)
c0=q!==0
o=c0?q:i
c9.$flags&2&&A.b(c9)
if(0>=3)return A.a(c9,0)
c9[0]=o
if(p!==0)c0=p
else c0=i!==0&&c0?i:j
if(1>=3)return A.a(c9,1)
c9[1]=c0
c0=c9[2]
c9.$flags&2&&A.b(c9)
c9[2]=c0},
hC(c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c8-8,c2=c0.a,c3=c0.Z(c8,c9,B.a.t(1,c2.b)),c4=c0.p4
if(c3>c4)c4=c3
c2=c2.f
s=c2+(c2===0?1:0)+1
r=c0.b
q=c0.f
p=c0.e
o=d1[0]
n=d1[1]
m=c7-c3
if(n>=m){l=n
n=0}else l=0
if(o>=m){k=o
o=0}else k=0
for(c2=r.length,j=c4-4,i=c5.length,h=c7,g=h;;){f=h+128
e=h+1
d=h+s
c=d+1
if(c>=c1)break
b=A.u(c6,h,q,p)
a=A.u(c6,e,q,p)
if(!(b<c2))return A.a(r,b)
a0=r[b]-1
a1=o>0
a2=s
do{a5=d-o
r.$flags&2&&A.b(r)
if(!(b>=0&&b<c2))return A.a(r,b)
r[b]=h+1
if(a1)a6=(a5<=j||a5>c4)&&c6.getUint32(d,!0)===c6.getUint32(a5,!0)
else a6=!1
a7=0
a8=0
if(a6){a1=d-1
if(!(a1>=0&&a1<i))return A.a(c5,a1)
a1=c5[a1]
a6=a5-1
if(!(a6>=0&&a6<i))return A.a(c5,a6)
a7=a1===c5[a6]?1:0
a9=d-a7
b0=a5-a7
a7+=4
a3=h
h=a9
a4=b0
a8=1
break}if(a0>=c3&&c6.getUint32(h,!0)===c6.getUint32(a0,!0)){a3=h
a4=a0
break}if(!(a>=0&&a<c2))return A.a(r,a)
a0=r[a]-1
b1=A.u(c6,d,q,p)
r.$flags&2&&A.b(r)
r[a]=e+1
if(a0>=c3&&c6.getUint32(e,!0)===c6.getUint32(a0,!0)){a3=e
e=d
a4=a0
a=b1
h=a3
break}if(!(b1<c2))return A.a(r,b1)
a0=r[b1]-1
a=A.u(c6,c,q,p)
b2=d+a2
b3=c+a2
if(b2>=f){++a2
f+=128}if(b3<c1){b=b1
e=c
c=b3
h=d
d=b2
continue}else{a3=e
e=c
h=d
a4=-1
break}}while(!0)
if(a4<0)break
b4=a3+2
if(a8===0){b5=a3-a4
a8=b5+3
b6=a4<c4?c3:c4
a7=4
for(;;){a1=!1
if(h>g)if(a4>b6){a1=h-1
if(!(a1>=0&&a1<i))return A.a(c5,a1)
a1=c5[a1]
a6=a4-1
if(!(a6>=0&&a6<i))return A.a(c5,a6)
a6=a1===c5[a6]
a1=a6}if(!a1)break;--h;--a4;++a7}n=o
o=b5}a7+=c0.V(c5,c6,h+a7,a4+a7,c8)
d0.a4(0,c5,g,h-g,a8,a7-3)
h+=a7
if(e<h){r.$flags&2&&A.b(r)
if(!(a>=0&&a<c2))return A.a(r,a)
r[a]=e+1}if(h<=c1){a1=A.u(c6,b4,q,p)
r.$flags&2&&A.b(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=b4+1
a1=A.u(c6,h-2,q,p)
r.$flags&2&&A.b(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=h-1
for(g=h;h<=c1;g=h,b7=n,n=o,o=b7){b8=h-n
if(n!==0){a1=c0.p4
a1=b8<a1&&b8>a1-4||c6.getUint32(b8,!0)!==c6.getUint32(h,!0)}else a1=!0
if(a1)break
b9=4+c0.V(c5,c6,h+4,b8+4,c8)
a1=A.u(c6,h,q,p)
r.$flags&2&&A.b(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=h+1
h+=b9
d0.a4(0,c5,g,0,1,b9-3)}}else g=h}d0.be(c5,g,c8)
if(k!==0&&o!==0)l=k
c2=o!==0?o:k
d1.$flags&2&&A.b(d1)
if(0>=3)return A.a(d1,0)
d1[0]=c2
c2=n!==0?n:l
if(1>=3)return A.a(d1,1)
d1[1]=c2},
hz(b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=c1-8,b5=b3.a,b6=b3.Z(c1,c2,B.a.t(1,b5.b)),b7=b3.p4
if(b6>b7)b7=b6
s=64-b5.c
r=64-b5.d
q=c4[0]
p=c4[1]
for(b5=b8.length,o=b3.b,n=o.length,m=o.$flags|0,l=b3.f,k=b3.c,j=k.length,i=k.$flags|0,h=c0,g=h;h<b4;){f=A.u(b9,h,l,r)
e=A.u(b9,h,8,s)
if(!(f<j))return A.a(k,f)
d=k[f]-1
if(!(e<n))return A.a(o,e)
c=o[e]-1
b=h+1
i&2&&A.b(k)
k[f]=b
m&2&&A.b(o)
o[e]=b
a=b-q
a0=b3.p4
if(!(a<a0&&a>a0-4)&&q<=b-b6&&b9.getUint32(a,!0)===b9.getUint32(b,!0)){a1=4+b3.V(b8,b9,h+5,a+4,c1)
c3.a4(0,b8,g,b-g,1,a1-3)}else{if(c>b6&&b9.getUint32(c,!0)===b9.getUint32(h,!0)&&b9.getUint32(c+4,!0)===b9.getUint32(h+4,!0)){a1=8+b3.V(b8,b9,h+8,c+8,c1)
a2=c<b7?b6:b7
a3=c
b=h
for(;;){a0=!1
if(b>g)if(a3>a2){a0=b-1
if(!(a0>=0&&a0<b5))return A.a(b8,a0)
a0=b8[a0]
a4=a3-1
if(!(a4>=0&&a4<b5))return A.a(b8,a4)
a4=a0===b8[a4]
a0=a4}if(!a0)break;--b;--a3;++a1}a5=b-a3
c3.a4(0,b8,g,b-g,a5+3,a1-3)}else if(d>b6&&b9.getUint32(d,!0)===b9.getUint32(h,!0)){a6=A.u(b9,b,8,s)
if(!(a6<n))return A.a(o,a6)
a7=o[a6]-1
o[a6]=h+2
if(a7>b6&&b9.getUint32(a7,!0)===b9.getUint32(b,!0)&&b9.getUint32(a7+4,!0)===b9.getUint32(b+4,!0)){a1=8+b3.V(b8,b9,h+9,a7+8,c1)
a3=a7}else{a1=4+b3.V(b8,b9,h+4,d+4,c1)
a3=d
b=h}a2=a3<b7?b6:b7
for(;;){a0=!1
if(b>g)if(a3>a2){a0=b-1
if(!(a0>=0&&a0<b5))return A.a(b8,a0)
a0=b8[a0]
a4=a3-1
if(!(a4>=0&&a4<b5))return A.a(b8,a4)
a4=a0===b8[a4]
a0=a4}if(!a0)break;--b;--a3;++a1}a5=b-a3
c3.a4(0,b8,g,b-g,a5+3,a1-3)}else{h+=B.a.l(h-g,8)+1
continue}p=q
q=a5}b+=a1
if(b<=b4){a8=h+2
a0=A.u(b9,a8,8,s)
a4=a8+1
if(!(a0<n))return A.a(o,a0)
o[a0]=a4
a0=A.u(b9,b-2,8,s)
a9=b-1
if(!(a0<n))return A.a(o,a0)
o[a0]=a9
a0=A.u(b9,a8,l,r)
if(!(a0<j))return A.a(k,a0)
k[a0]=a4
a9=A.u(b9,a9,l,r)
if(!(a9<j))return A.a(k,a9)
k[a9]=b
for(h=b,g=h;h<=b4;g=h,b0=p,p=q,q=b0){b1=h-p
a0=b3.p4
if(b1<a0&&b1>a0-4||p>h-b6||b9.getUint32(b1,!0)!==b9.getUint32(h,!0))break
b2=4+b3.V(b8,b9,h+4,b1+4,c1)
c3.a4(0,b8,g,0,1,b2-3)
a0=A.u(b9,h,l,r)
a4=h+1
if(!(a0<j))return A.a(k,a0)
k[a0]=a4
a0=A.u(b9,h,8,s)
if(!(a0<n))return A.a(o,a0)
o[a0]=a4
h+=b2}}else{h=b
g=h}}c4.$flags&2&&A.b(c4)
if(0>=3)return A.a(c4,0)
c4[0]=q
if(1>=3)return A.a(c4,1)
c4[1]=p
c3.be(b8,g,c1)},
hy(c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=c8-8,c0=b8.a,c1=B.a.t(1,c0.b),c2=b8.Z(c8,c9,c1),c3=64-c0.c,c4=64-c0.d
c0=b8.p4
s=c7===(c2>c0?c2:c0)&&c2>=c0?c7+1:c7
r=d1[0]
q=d1[1]
p=b8.Z(s,c9,c1)
o=s-(p>c0?p:c0)
if(q>o){n=q
q=0}else n=0
if(r>o){m=r
r=0}else m=0
for(c0=b8.b,p=c0.length,l=b8.f,k=b8.c,j=k.length,i=c0.$flags|0,h=k.$flags|0,g=c5.length,f=c7;;){e=s+256
d=s+1
if(d>b9)break
c=A.u(c6,s,8,c3)
if(!(c<p))return A.a(c0,c)
b=c0[c]
a=r>0
a0=1
a1=0
do{a4=A.u(c6,s,l,c4)
if(!(a4<j))return A.a(k,a4)
a5=k[a4]
a2=s+1
i&2&&A.b(c0)
if(!(c>=0&&c<p))return A.a(c0,c)
c0[c]=a2
h&2&&A.b(k)
k[a4]=a2
a6=-1
a7=!1
if(a&&c6.getUint32(a2-r,!0)===c6.getUint32(a2,!0)){a3=4+b8.aN(c5,c6,a2+4,a2-r+4,c8)
d0.a4(0,c5,f,a2-f,1,a3-3)
a7=!0
break}a1=A.u(c6,d,8,c3)
if(b!==0){a8=b-1
a8=a8>=c2&&c6.getUint32(a8,!0)===c6.getUint32(s,!0)&&c6.getUint32(a8+4,!0)===c6.getUint32(s+4,!0)}else a8=!1
if(a8){a6=b-1
a3=8+b8.aN(c5,c6,s+8,a6+8,c8)
a2=s
for(;;){a=!1
if(a2>f)if(a6>c2){a=a2-1
if(!(a>=0&&a<g))return A.a(c5,a)
a=c5[a]
a8=a6-1
if(!(a8>=0&&a8<g))return A.a(c5,a8)
a8=a===c5[a8]
a=a8}if(!a)break;--a2;--a6;++a3}break}if(!(a1<p))return A.a(c0,a1)
a9=c0[a1]
if(a5!==0){a8=a5-1
a8=a8>=c2&&c6.getUint32(a8,!0)===c6.getUint32(s,!0)}else a8=!1
if(a8){a6=a5-1
a3=4+b8.aN(c5,c6,s+4,a6+4,c8)
b0=a9-1
if(b0>c2&&c6.getUint32(b0,!0)===c6.getUint32(d,!0)&&c6.getUint32(b0+4,!0)===c6.getUint32(d+4,!0)){b1=8+b8.aN(c5,c6,d+8,b0+8,c8)
if(b1>a3){a3=b1
a6=b0
a2=d}else a2=s}else a2=s
for(;;){a=!1
if(a2>f)if(a6>c2){a=a2-1
if(!(a>=0&&a<g))return A.a(c5,a)
a=c5[a]
a8=a6-1
if(!(a8>=0&&a8<g))return A.a(c5,a8)
a8=a===c5[a8]
a=a8}if(!a)break;--a2;--a6;++a3}break}if(d>=e){++a0
e+=256}b2=d+a0
if(b2<=b9){b=a9
c=a1
s=d
d=b2
continue}else{a2=d
d=b2
a3=0
break}}while(!0)
if(!a7){if(a6<0)break
b3=a2-a6
if(a0<4){if(!(a1>=0&&a1<p))return A.a(c0,a1)
c0[a1]=d+1}d0.a4(0,c5,f,a2-f,b3+3,a3-3)
q=r
r=b3}a2+=a3
if(a2<=b9){b4=s+2
a=A.u(c6,b4,8,c3)
a8=b4+1
if(!(a<p))return A.a(c0,a)
c0[a]=a8
a=A.u(c6,a2-2,8,c3)
b5=a2-1
if(!(a<p))return A.a(c0,a)
c0[a]=b5
a=A.u(c6,b4,l,c4)
if(!(a<j))return A.a(k,a)
k[a]=a8
b5=A.u(c6,b5,l,c4)
if(!(b5<j))return A.a(k,b5)
k[b5]=a2
s=a2
f=s
for(;;){if(!(s<=b9&&q>0&&c6.getUint32(s,!0)===c6.getUint32(s-q,!0)))break
b6=4+b8.aN(c5,c6,s+4,s-q+4,c8)
a=A.u(c6,s,l,c4)
a8=s+1
if(!(a<j))return A.a(k,a)
k[a]=a8
a=A.u(c6,s,8,c3)
if(!(a<p))return A.a(c0,a)
c0[a]=a8
d0.a4(0,c5,f,0,1,b6-3)
s+=b6
f=s
b7=q
q=r
r=b7}}else{s=a2
f=s}}d0.be(c5,f,c8)
c0=r!==0
p=c0?r:m
d1.$flags&2&&A.b(d1)
if(0>=3)return A.a(d1,0)
d1[0]=p
if(q!==0)c0=q
else c0=m!==0&&c0?m:n
if(1>=3)return A.a(d1,1)
d1[1]=c0},
hx(b2,b3,b4,b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=a9.at===0?8:0,b1=b5-4-4-b0
b0=a9.a
s=b0.r
r=a9.p4
q=b4===(b6>r?b6:r)?b4+1:b4
if(a9.p2<b6)a9.p2=b6
p=b8[0]
o=b8[1]
n=B.a.t(1,b0.b)
m=q<n?q:n
l=0
k=0
if(!a9.RG){if(o>m){k=o
o=0}if(p>m){l=p
p=0}}for(b0=s>0,r=s===2,j=b4;q<b1;){i=q+1
h=i-p
g=p>0
f=!1
if(g)if(h>=(a9.RG?a9.Z(i,b6,n):b6)){e=a9.p4
e=!(h<e&&h>e-4)&&b3.getUint32(h,!0)===b3.getUint32(i,!0)
f=e}d=f?4+a9.V(b2,b3,i+4,h+4,b5):0
c=1
if(!f||b0){b=a9.cH(b2,b3,q,b6,b5)
if(b>d){a=a9.p3+3
i=q
d=b}else a=c
if(d<4){a0=B.a.l(q-j,8)
a9.rx=(a9.RG?a0:a0+1)>8
q+=a0+1
continue}for(;;){if(!(b0&&q<b1)){c=a
break}A:{++q
a1=q-p
e=!1
if(g)if(a1>=(a9.RG?a9.Z(q,b6,n):b6)){e=a9.p4
e=!(a1<e&&a1>e-4)&&b3.getUint32(a1,!0)===b3.getUint32(q,!0)}if(e){a2=4+a9.V(b2,b3,q+4,a1+4,b5)
if(a2*3>d*3-(B.a.gA(a)-1)+1){i=q
a=c
d=a2}}a3=a9.cH(b2,b3,q,b6,b5)
if(a3>=4&&a3*4-(B.a.gA(a9.p3+3)-1)>d*4-(B.a.gA(a)-1)+4){a=a9.p3+3
i=q
d=a3
break A}if(r&&q<b1){++q
a4=q-p
e=!1
if(g)if(a4>=(a9.RG?a9.Z(q,b6,n):b6)){e=a9.p4
e=!(a4<e&&a4>e-4)&&b3.getUint32(a4,!0)===b3.getUint32(q,!0)}if(e){a2=4+a9.V(b2,b3,q+4,a4+4,b5)
if(a2*4>d*4-(B.a.gA(a)-1)+1){i=q
a=c
d=a2}}a5=a9.cH(b2,b3,q,b6,b5)
if(a5>=4&&a5*4-(B.a.gA(a9.p3+3)-1)>d*4-(B.a.gA(a)-1)+7){a=a9.p3+3
i=q
d=a5
break A}c=a}else c=a
break}}if(c>3){a6=c-3
a7=i-a6
g=a9.p4
if(a7<g)g=b6
else if(b6>g)g=b6
a8=A.pH(b2,i,a7,j,g)
i-=a8
d+=a8
o=p
p=a6}}a9.rx=!1
b7.a4(0,b2,j,i-j,c,d-3)
b8.$flags&2&&A.b(b8)
if(0>=3)return A.a(b8,0)
b8[0]=p
if(1>=3)return A.a(b8,1)
b8[1]=o
q=a9.hl(b2,b3,i+d,b1,b6,b5,b7,b8)
p=b8[0]
o=b8[1]
j=q}b7.be(b2,j,b5)
b0=p!==0
r=b0?p:l
b8.$flags&2&&A.b(b8)
if(0>=3)return A.a(b8,0)
b8[0]=r
if(o!==0)b0=o
else b0=l!==0&&b0?l:k
if(1>=3)return A.a(b8,1)
b8[1]=b0},
hl(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m=this
for(s=h.$flags|0,r=m.a.b;c<=d;){q=h[1]
p=c-q
o=!0
if(q!==0)if(p>=(m.RG?m.Z(c,e,B.a.t(1,r)):e)){o=m.p4
o=p<o&&p>o-4||b.getUint32(p,!0)!==b.getUint32(c,!0)}if(o)break
n=4+m.V(a,b,c+4,p+4,f)
o=h[0]
s&2&&A.b(h)
h[1]=o
h[0]=q
g.a4(0,a,c,0,1,n-3)
c+=n}return c},
cH(a,b,c,d,e){var s=this,r=s.at
if(r===2)return s.fI(a,b,c,d,e)
return r===1?s.fH(a,b,c,d,e):s.fG(a,b,c,d,e)},
fH(a,b,c,d,e){var s,r,q,p,o,n,m=this,l=m.a,k=m.Z(c,d,B.a.t(1,l.b)),j=B.a.m(1,l.d),i=j-1,h=c>j?c-j:0,g=B.a.t(1,l.e),f=m.hq(b,c)-1
l=m.c
s=l.length
r=c+4
q=3
p=0
for(;;){if(!(f>=k&&g>0))break;--g
if(f<m.p4)o=b.getUint32(f,!0)===b.getUint32(c,!0)?4+m.aN(a,b,r,f+4,e):0
else o=b.getUint32(f+q-3,!0)===b.getUint32(c+q-3,!0)?m.aN(a,b,c,f,e):0
if(o>q){p=c-f
if(c+o>=e){q=o
break}q=o}if(f<=h)break
n=(f&i)>>>0
if(!(n>=0&&n<s))return A.a(l,n)
f=l[n]-1}m.p3=p
return q},
hq(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.m(1,i.a.d)-1,g=i.p2
for(s=i.f,r=i.e,q=i.c,p=i.b,o=p.length,n=q.$flags|0,m=p.$flags|0;g<b;){l=A.u(a,g,s,r)
k=(g&h)>>>0
if(!(l<o))return A.a(p,l)
j=p[l]
n&2&&A.b(q)
if(!(k>=0&&k<q.length))return A.a(q,k)
q[k]=j;++g
m&2&&A.b(p)
p[l]=g
if(i.rx)break}i.p2=b
s=A.u(a,b,s,r)
if(!(s<o))return A.a(p,s)
return p[s]},
fJ(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.Z(a5,a6,B.a.t(1,a1.a.b))
a1.hp(a4,a5)
s=A.u(a4,a5,a1.f,a1.Q)
r=s>>>8
q=s&255
p=a1.db
o=B.a.t(r,a1.r)
n=(o^a1.dx)>>>0
m=p.length
if(!(n<m))return A.a(p,n)
l=p[n]
k=a1.d
j=a4.getUint32(a5,!0)
n=a1.cx
i=n.length
h=a1.x
g=a1.w
f=3
e=0
d=0
for(;;){if(!(d<g&&k>0))break
A:{c=(l+d&h)>>>0
if(c!==0){b=o+c
if(!(b<m))return A.a(p,b)
b=p[b]!==q}else b=!0
if(b)break A
b=o+c
if(!(b<i))return A.a(n,b)
a=n[b]-1
if(a<a2)break;--k
if(a4.getUint32(a+f-3,!0)!==j)break A
a0=a1.aN(a3,a4,a5,a,a7)
if(a0>f){e=a5-a
b=a5+a0
if(b>=a7){f=a0
break}j=a4.getUint32(b-3,!0)
f=a0}}++d}a1.ea(r,q,a5)
a1.p2=a5+1
a1.p3=e
return f},
fG(a,b,c,d,e){return this.fJ(a,b,c,d,e)},
fI(a,b,c,d,e){var s=this
s.p3=0
if(c<s.p2)return 0
s.i2(b,c)
return s.hQ(a,b,c,d,e)},
i2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.p2
for(s=f.f,r=f.e,q=f.as,p=f.c,o=f.b,n=o.length,m=p.$flags|0,l=o.$flags|0;e<b;){k=A.u(a,e,s,r)
j=e+2
i=(j&q)<<1>>>0
if(!(k<n))return A.a(o,k)
h=o[k]
m&2&&A.b(p)
g=p.length
if(!(i<g))return A.a(p,i)
p[i]=h
h=i+1
if(!(h<g))return A.a(p,h)
p[h]=1
l&2&&A.b(o)
o[k]=j;++e}f.p2=b},
hQ(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.u(b5,b6,a5.f,a5.e),a7=b6+2,a8=a5.Z(b6,b7,B.a.t(1,a5.a.b))+2,a9=a5.as,b0=a9>=a7?0:a7-a9,b1=b0>a8?b0:a8,b2=a5.d,b3=a5.b
if(!(a6<b3.length))return A.a(b3,a6)
s=b3[a6]
r=a5.c
q=r.$flags|0
p=r.length
o=b2
n=0
for(;;){m=s>b1
if(m){l=((s&a9)<<1>>>0)+1
if(!(l<p))return A.a(r,l)
l=r[l]===1&&o>1}else l=!1
if(!l)break
m=(s&a9)<<1>>>0
l=m+1
q&2&&A.b(r)
if(!(l<p))return A.a(r,l)
r[l]=n
if(!(m<p))return A.a(r,m)
k=r[m];--o
n=s
s=k}if(m){m=((s&a9)<<1>>>0)+1
if(!(m<p))return A.a(r,m)
m=r[m]===1}else m=!1
if(m){j=(s&a9)<<1>>>0
q&2&&A.b(r)
if(!(j<p))return A.a(r,j)
r[j]=0
m=j+1
if(!(m<p))return A.a(r,m)
r[m]=0}for(s=n;s!==0;s=i){m=((s&a9)<<1>>>0)+1
if(!(m<p))return A.a(r,m)
i=r[m]
a5.hX(b4,b5,s,b7,b8,o,b1);++o}h=(a7&a9)<<1>>>0
g=h+1
f=a7+9
s=b3[a6]
b3.$flags&2&&A.b(b3)
b3[a6]=a7
b3=b4.length
e=b2
d=h
c=0
b=0
a=0
a0=0
a1=999999999
for(;;){if(!(e>0&&s>a8))break;--e
a2=s-2
a3=(s&a9)<<1>>>0
a4=c<b?c:b
a4+=a5.V(b4,b5,b6+a4,a2+a4,b8)
if(a4>a){if(a4>f-s)f=s+a4
if(4*(a4-a)>B.a.gA(a7-s+1)-1-(B.a.gA(a1)-1)){a0=b6-a2
a1=a0+3
a=a4}if(b6+a4===b8)break}m=a2+a4
if(!(m>=0&&m<b3))return A.a(b4,m)
m=b4[m]
l=b6+a4
if(!(l>=0&&l<b3))return A.a(b4,l)
if(m<b4[l]){q&2&&A.b(r)
if(!(d>=0&&d<p))return A.a(r,d)
r[d]=s
if(s<=b0){d=-1
break}d=a3+1
if(!(d<p))return A.a(r,d)
s=r[d]
c=a4}else{q&2&&A.b(r)
if(!(g>=0&&g<p))return A.a(r,g)
r[g]=s
if(s<=b0){g=-1
break}if(!(a3<p))return A.a(r,a3)
s=r[a3]
b=a4
g=a3}}if(d>=0){q&2&&A.b(r)
if(!(d<p))return A.a(r,d)
r[d]=0}if(g>=0){q&2&&A.b(r)
if(!(g<p))return A.a(r,g)
r[g]=0}a5.p2=f-8-2
a5.p3=a0
return a},
hX(a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a5-2,a2=a0.p4
a2=a1<a2?a2:a7
s=B.a.t(1,a0.a.b)
r=a6+2
q=a5-r>s?a5-s:r
p=a0.as
o=(a5&p)<<1>>>0
n=o+1
m=a0.c
l=m.length
if(!(o<l))return A.a(m,o)
k=m[o]
j=m.$flags|0
i=a3.length
h=o
g=0
f=0
for(;;){if(!(a8>0&&k>q))break;--a8
e=k-2
d=(k&p)<<1>>>0
c=g<f?g:f
c+=a0.V(a3,a4,a1+c,e+c,a2)
b=a1+c
if(b===a2)break
a=e+c
if(!(a>=0&&a<i))return A.a(a3,a)
a=a3[a]
if(!(b>=0&&b<i))return A.a(a3,b)
if(a<a3[b]){j&2&&A.b(m)
if(!(h>=0&&h<l))return A.a(m,h)
m[h]=k
if(k<=a9){h=-1
break}h=d+1
if(!(h<l))return A.a(m,h)
k=m[h]
g=c}else{j&2&&A.b(m)
if(!(n>=0&&n<l))return A.a(m,n)
m[n]=k
if(k<=a9){n=-1
break}if(!(d<l))return A.a(m,d)
k=m[d]
f=c
n=d}}if(h>=0){j&2&&A.b(m)
if(!(h<l))return A.a(m,h)
m[h]=0}if(n>=0){j&2&&A.b(m)
if(!(n<l))return A.a(m,n)
m[n]=0}},
he(a,b,c,d,e){var s=this.p2
if(s<d)s=d
while(s<c)s+=this.eb(a,b,s,c,d,e)
this.p2=c},
eb(a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.u(a9,b0,a5.f,a5.e),a7=a5.b
if(!(a6<a7.length))return A.a(a7,a6)
s=a7[a6]
r=b0+2
a7.$flags&2&&A.b(a7)
a7[a6]=r
a7=a5.as
q=(r&a7)<<1>>>0
p=q+1
o=a5.Z(b1,b2,B.a.t(1,a5.a.b))
n=b0>a7?b0-a7:0
m=n>b2?n:b2
l=b0+9
k=a5.d
r=a5.c
j=r.length
i=r.$flags|0
h=a8.length
g=q
f=0
e=0
d=8
for(;;){if(!(k>0&&s!==0))break
c=s-2
if(c<o)break;--k
b=(s&a7)<<1>>>0
a=f<e?f:e
a+=a5.V(a8,a9,b0+a,c+a,b3)
if(a>d){a0=c+a
if(a0>l)l=a0
d=a}a1=b0+a
if(a1===b3)break
a2=c+a
if(!(a2>=0&&a2<h))return A.a(a8,a2)
a2=a8[a2]
if(!(a1>=0&&a1<h))return A.a(a8,a1)
if(a2<a8[a1]){i&2&&A.b(r)
if(!(g>=0&&g<j))return A.a(r,g)
r[g]=s
if(c<=m){g=-1
break}g=b+1
if(!(g<j))return A.a(r,g)
s=r[g]
f=a}else{i&2&&A.b(r)
if(!(p>=0&&p<j))return A.a(r,p)
r[p]=s
if(c<=m){p=-1
break}if(!(b<j))return A.a(r,b)
s=r[b]
e=a
p=b}}if(g>=0){i&2&&A.b(r)
if(!(g<j))return A.a(r,g)
r[g]=0}if(p>=0){i&2&&A.b(r)
if(!(p<j))return A.a(r,p)
r[p]=0}a3=l-(b0+8)
if(d>384){a4=d-384
a4=a4<192?a4:192
if(a4>a3)a3=a4}return a3},
dF(b9,c0,c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this
if(c1<b8.p2)return 0
b8.he(b9,c0,c1,c2,c3)
s=b8.ax
r=s-1
q=b8.Z(c1,c2,B.a.t(1,b8.a.b))
p=c5?4:3
o=c5?1:0
n=c1+s
m=s===3
l=b8.dy
k=l.$flags|0
j=b8.fr
i=j.$flags|0
h=0
for(;o<p;++o){if(o===3)g=c4[0]-1
else{if(!(o<3))return A.a(c4,o)
g=c4[o]}f=c1-g
e=!0
if(g>0)if(f>=q){e=b8.p4
if(f<e)e=f>e-4
else e=!1}if(e)continue
d=m?16777215:4294967295
if((c0.getUint32(f,!0)&d)>>>0!==(c0.getUint32(c1,!0)&d)>>>0)continue
c=s+b8.V(b9,c0,n,f+s,c3)
if(c>r){e=c5?1:0
i&2&&A.b(j)
if(!(h<4096))return A.a(j,h)
j[h]=o-e+1
k&2&&A.b(l)
l[h]=c;++h
if(c>c6||c1+c>=c3)return h
r=c}}if(m&&r<3){f=b8.CW
if(f<c2)f=c2
for(n=b8.ch,m=32-b8.ay,e=n.$flags|0;f<c1;){b=B.a.a7(A.u7(c0.getUint32(f,!0)<<8>>>0,506832829),m);++f
e&2&&A.b(n)
if(!(b<n.length))return A.a(n,b)
n[b]=f}b8.CW=c1
m=b8.hV(c0,c1)
if(!(m<n.length))return A.a(n,m)
a=n[m]
a0=a-1
if(a!==0&&a0>=q&&c1-a0<262144){c=b8.V(b9,c0,c1,a0,c3)
if(c>=3){i&2&&A.b(j)
j[0]=c1-a0+3
k&2&&A.b(l)
l[0]=c
if(c>c6||c1+c>=c3){b8.p2=c1+1
return 1}r=c
h=1}}}a1=A.u(c0,c1,b8.f,b8.e)
n=b8.b
if(!(a1<n.length))return A.a(n,a1)
a=n[a1]
m=c1+2
n.$flags&2&&A.b(n)
n[a1]=m
n=b8.as
a2=(m&n)<<1>>>0
a3=a2+1
a4=c1+9
a5=c1>n?c1-n:0
a6=a5>c2?a5:c2
a7=b8.d
m=b8.c
e=m.length
b=m.$flags|0
a8=b9.length
a9=a2
b0=0
b1=0
for(;;){b2=a7-1
if(!(a7>0&&a!==0))break
a0=a-2
if(a0<q)break
b3=(a&n)<<1>>>0
c=b0<b1?b0:b1
c+=b8.V(b9,c0,c1+c,a0+c,c3)
if(c>r){b4=a0+c
if(b4>a4)a4=b4
i&2&&A.b(j)
if(!(h<4096))return A.a(j,h)
j[h]=c1-a0+3
k&2&&A.b(l)
l[h]=c;++h
if(c>4096||c1+c>=c3)break
r=c}b5=a0+c
if(!(b5>=0&&b5<a8))return A.a(b9,b5)
b5=b9[b5]
b6=c1+c
if(!(b6>=0&&b6<a8))return A.a(b9,b6)
if(b5<b9[b6]){b&2&&A.b(m)
if(!(a9>=0&&a9<e))return A.a(m,a9)
m[a9]=a
if(a0<=a6){a9=-1
break}a9=b3+1
if(!(a9<e))return A.a(m,a9)
a=m[a9]
b0=c}else{b&2&&A.b(m)
if(!(a3>=0&&a3<e))return A.a(m,a3)
m[a3]=a
if(a0<=a6){a3=-1
break}if(!(b3<e))return A.a(m,b3)
a=m[b3]
b1=c
a3=b3}a7=b2}if(a9>=0){b&2&&A.b(m)
if(!(a9<e))return A.a(m,a9)
m[a9]=0}if(a3>=0){b&2&&A.b(m)
if(!(a3<e))return A.a(m,a3)
m[a3]=0}b7=a4-8
n=c1+1
b8.p2=b7>n?b7:n
return h},
cB(a,b,c,d){var s,r,q,p,o,n=a*3,m=b*3
if(c>3){s=this.k3
r=m+2
q=n+1
if(!(q>=0&&q<12297))return A.a(s,q)
q=s[q]
s.$flags&2&&A.b(s)
if(!(r<12297))return A.a(s,r)
s[r]=q
q=m+1
if(!(n>=0&&n<12297))return A.a(s,n)
r=s[n]
if(!(q<12297))return A.a(s,q)
s[q]=r
if(!(m<12297))return A.a(s,m)
s[m]=c-3
return}s=d?1:0
p=c-1+s
if(p===0){s=this.k3
if(!(n>=0&&n<12297))return A.a(s,n)
r=s[n]
s.$flags&2&&A.b(s)
if(!(m<12297))return A.a(s,m)
s[m]=r
r=m+1
q=n+1
if(!(q<12297))return A.a(s,q)
q=s[q]
if(!(r<12297))return A.a(s,r)
s[r]=q
q=m+2
r=n+2
if(!(r<12297))return A.a(s,r)
r=s[r]
if(!(q<12297))return A.a(s,q)
s[q]=r
return}s=this.k3
if(p===3){if(!(n>=0&&n<12297))return A.a(s,n)
o=s[n]-1}else{r=n+p
if(!(r>=0&&r<12297))return A.a(s,r)
o=s[r]}r=m+2
if(p>=2){q=n+1
if(!(q>=0&&q<12297))return A.a(s,q)
q=s[q]}else{q=n+2
if(!(q>=0&&q<12297))return A.a(s,q)
q=s[q]}s.$flags&2&&A.b(s)
if(!(r<12297))return A.a(s,r)
s[r]=q
q=m+1
if(!(n>=0&&n<12297))return A.a(s,n)
r=s[n]
if(!(q<12297))return A.a(s,q)
s[q]=r
if(!(m<12297))return A.a(s,m)
s[m]=o},
eh(e2,e3,e4,e5,e6,e7,e8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this,d8=e5-8,d9=d7.k4,e0=d7.a,e1=e0.r
d9.ch=e1>2?2:e1
d9.iS(e2,e4,e5)
e1=d7.ok
s=d7.p1
e1.a=s
r=s==null
q=r?null:s.e
e1.b=q==null?0:q
q=r?null:s.f
e1.c=q==null?0:q
e1.f=e1.e=e1.d=0
if(!r)e1.ey(s,0,e5-e4)
p=e0.f
p=p<4095?p:4095
e0=d7.p4
o=e4===(e6>e0?e6:e0)?e4+1:e4
e0=d7.p2
d7.CW=e0<e6?d7.p2=e6:e0
for(e0=d7.k1,s=d7.id,r=d7.k2,q=s.$flags|0,n=r.$flags|0,m=e0.$flags|0,l=d7.k3,k=d7.go,j=k.$flags|0,i=l.$flags|0,h=d7.dy,g=d7.fr,f=d7.ax,e=d7.fy,d=e.$flags|0,c=e4;o<d8;){b=o-c
a=e1.f4(h,g,d7.dF(e2,e3,o,e6,e5,e8,b===0,p),o-e4,e5-o,f)
if(a===0){++o
continue}q&2&&A.b(s)
s[0]=0
m&2&&A.b(e0)
e0[0]=b
a0=d9.ao(b)
j&2&&A.b(k)
k[0]=a0
a0=e8[0]
i&2&&A.b(l)
l[0]=a0
l[1]=e8[1]
l[2]=e8[2]
a0=a-1
if(!(a0>=0&&a0<4096))return A.a(h,a0)
a1=h[a0]
a2=a1>p
if(a2){a3=g[a0]
a4=a1
a5=a4}else{a5=0
a4=0
a3=0}a6=0
if(!a2){for(a7=1;a7<f;++a7){if(!(a7<4099))return A.a(k,a7)
k[a7]=1073741824
s[a7]=0
e0[a7]=b+a7}for(a8=0;a8<a;++a8){if(!(a8<4096))return A.a(g,a8)
a9=g[a8]
b0=h[a8]
if(d9.ch===0)for(;a7<=b0;++a7){if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=a7
n&2&&A.b(r)
r[a7]=a9
e0[a7]=0
k[a7]=k[0]+d9.f2(a9,a7)+d9.ao(0)}else{b1=d9.f1(a9)
for(;a7<=b0;++a7){if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=a7
n&2&&A.b(r)
r[a7]=a9
e0[a7]=0
k[a7]=k[0]+b1+d9.f0(a7)+d9.ao(0)}}}a5=a7-1
if(!(a7>=0&&a7<4099))return A.a(k,a7)
k[a7]=1073741824
for(b2=1;a2=!1,b2<=a5;++b2){b3=o+b2
a0=b2-1
if(!(a0<4099))return A.a(e0,a0)
b4=e0[a0]+1
b5=k[a0]+d9.d5(e2,b3-1,1)+d9.ao(b4)-d9.ao(b4-1)
if(!(b2<4099))return A.a(k,b2)
b6=k[b2]
if(b5<=b6){b7=s[b2]
b8=r[b2]
b9=e0[b2]
k[b2]=b5
s[b2]=s[a0]
c0=r[a0]
n&2&&A.b(r)
r[b2]=c0
e0[b2]=b4
c1=a0*3
c2=b2*3
if(!(c1<12297))return A.a(l,c1)
a0=l[c1]
if(!(c2<12297))return A.a(l,c2)
l[c2]=a0
a0=c2+1
c0=c1+1
if(!(c0<12297))return A.a(l,c0)
c0=l[c0]
if(!(a0<12297))return A.a(l,a0)
l[a0]=c0
c0=c2+2
a0=c1+2
if(!(a0<12297))return A.a(l,a0)
a0=l[a0]
if(!(c0<12297))return A.a(l,c0)
l[c0]=a0
c3=d9.ao(1)-d9.ao(0)
if(d9.ch>=1&&b9===0&&c3<0&&b3<e5){c4=b6+d9.d5(e2,b3,1)+c3
if(c4<b5+d9.d5(e2,b3,1)+d9.ao(b4+1)-d9.ao(b4)){a0=b2+1
if(!(a0<4099))return A.a(k,a0)
a0=c4<k[a0]}else a0=!1
if(a0){c5=b2-b7
a0=b2+1
if(!(a0<4099))return A.a(s,a0)
s[a0]=b7
r[a0]=b8
if(!(c5>=0&&c5<4099))return A.a(e0,c5)
d7.cB(c5,a0,b8,e0[c5]===0)
e0[a0]=1
k[a0]=c4
if(a5<a0)a5=a0}}}if(e0[b2]===0){a0=b2-s[b2]
b6=r[b2]
if(!(a0>=0&&a0<4099))return A.a(e0,a0)
d7.cB(a0,b2,b6,e0[a0]===0)}if(b3>d8)continue
if(b2===a5)break
if(d9.ch===0){a0=b2+1
if(!(a0<4099))return A.a(k,a0)
a0=k[a0]<=k[b2]+128}else a0=!1
if(a0)continue
c6=k[b2]+d9.ao(0)
c7=b2*3
if(!(c7<12297))return A.a(l,c7)
a0=l[c7]
d&2&&A.b(e)
e[0]=a0
a0=c7+1
if(!(a0<12297))return A.a(l,a0)
e[1]=l[a0]
a0=c7+2
if(!(a0<12297))return A.a(l,a0)
e[2]=l[a0]
a=e1.f4(h,g,d7.dF(e2,e3,b3,e6,e5,e,e0[b2]===0,p),b3-e4,e5-b3,f)
if(a===0)continue
a0=a-1
if(!(a0>=0&&a0<4096))return A.a(h,a0)
c8=h[a0]
if(c8>p||b2+c8>=4096||b3+c8>=e5){a3=g[a0]
a5=b2+c8
a4=c8
a2=!0
break}for(a8=0;a8<a;++a8){if(!(a8<4096))return A.a(g,a8)
a9=g[a8]
b0=h[a8]
c9=a8>0?h[a8-1]+1:f
if(d9.ch===0)for(d0=b0;d0>=c9;--d0){a7=b2+d0
d1=c6+d9.f2(a9,d0)
if(a7<=a5){if(!(a7>=0&&a7<4099))return A.a(k,a7)
a0=d1<k[a7]}else a0=!0
if(a0){while(a5<a7){++a5
if(!(a5>=0&&a5<4099))return A.a(k,a5)
k[a5]=1073741824
e0[a5]=1}if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=d0
n&2&&A.b(r)
r[a7]=a9
e0[a7]=0
k[a7]=d1}else break}else for(a0=c6+d9.f1(a9),d0=b0;d0>=c9;--d0){a7=b2+d0
d1=a0+d9.f0(d0)
if(a7<=a5){if(!(a7>=0&&a7<4099))return A.a(k,a7)
b6=d1<k[a7]}else b6=!0
if(b6){while(a5<a7){++a5
if(!(a5>=0&&a5<4099))return A.a(k,a5)
k[a5]=1073741824
e0[a5]=1}if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=d0
n&2&&A.b(r)
r[a7]=a9
e0[a7]=0
k[a7]=d1}}}a0=a5+1
if(!(a0>=0&&a0<4099))return A.a(k,a0)
k[a0]=1073741824}if(!a2){if(!(a5>=0&&a5<4099))return A.a(s,a5)
a4=s[a5]
a6=e0[a5]
a3=r[a5]
b2=a5-a4}}else b2=0
if(a4===0){o+=a5
continue}if(a6===0){if(!(b2>=0&&b2<4099))return A.a(e0,b2)
d7.cB(b2,4098,a3,e0[b2]===0)
a0=l[12294]
e8.$flags&2&&A.b(e8)
if(0>=3)return A.a(e8,0)
e8[0]=a0
a0=l[12295]
if(1>=3)return A.a(e8,1)
e8[1]=a0
a0=l[12296]
if(2>=3)return A.a(e8,2)
e8[2]=a0}else{a0=a5*3
if(!(a0>=0&&a0<12297))return A.a(l,a0)
b6=l[a0]
e8.$flags&2&&A.b(e8)
if(0>=3)return A.a(e8,0)
e8[0]=b6
b6=a0+1
if(!(b6<12297))return A.a(l,b6)
b6=l[b6]
if(1>=3)return A.a(e8,1)
e8[1]=b6
a0+=2
if(!(a0<12297))return A.a(l,a0)
a0=l[a0]
if(2>=3)return A.a(e8,2)
e8[2]=a0
b2-=a6}d2=b2+2
if(!(d2>=0&&d2<4099))return A.a(s,d2)
s[d2]=a4
n&2&&A.b(r)
r[d2]=a3
e0[d2]=a6
for(d3=b2,d4=d2;;){if(!(d3>=0&&d3<4099))return A.a(s,d3)
d0=s[d3]
d5=e0[d3]
d6=r[d3]
if(!(d4>=0))return A.a(e0,d4)
e0[d4]=d5
if(d0===0)break;--d4
if(!(d4>=0))return A.a(s,d4)
s[d4]=d0
r[d4]=d6
e0[d4]=d5
d3-=d5+d0}for(c7=d4;c7<=d2;++c7){if(!(c7>=0))return A.a(e0,c7)
d5=e0[c7]
d0=s[c7]
a9=r[c7]
if(d0===0){o=c+d5
continue}d9.iR(e2,c,d5,a9,d0)
e7.a4(0,e2,c,d5,a9,d0-3)
c+=d5+d0
o=c}d9.c6()}e7.be(e2,c,e5)},
hp(a,b){var s=this,r=s.p2
if(s.rx||r===b){s.p2=b
return}if(b-r>384){s.cr(a,r,r+96)
r=b-32}s.cr(a,r,b)
s.p2=b},
ea(a,b,c){var s,r,q,p=this,o=B.a.t(a,p.r),n=p.db,m=p.dx,l=(o^m)>>>0,k=n.length
if(!(l<k))return A.a(n,l)
s=p.x
r=(n[l]-1&s)>>>0
s=r===0?s:r
n.$flags&2&&A.b(n)
n[l]=s
l=p.cx
q=(o|s)>>>0
l.$flags&2&&A.b(l)
if(!(q<l.length))return A.a(l,q)
l[q]=c+1
m=(q^m)>>>0
if(!(m<k))return A.a(n,m)
n[m]=b},
cr(a,b,c){var s,r,q,p
for(s=this.Q,r=this.f,q=b;q<c;){p=A.u(a,q,r,s)
this.ea(p>>>8,p&255,q);++q}},
aN(a,b,c,d,e){return A.lJ(a,b,c,d,e)},
V(a,b,c,d,e){return A.lJ(a,b,c,d,e)},
hV(a,b){var s=a.getUint32(b,!0)<<8,r=s&65535
return B.a.a7(r*42941+((s>>>16)*42941+r*7733&65535)*65536>>>0,32-this.ay)}}
A.iL.prototype={
a2(a){var s=a+1,r=B.a.gA(s)-1
if(this.ch===0)return r<<8>>>0
return(r<<8>>>0)+B.a.aP(s<<8>>>0,r)},
iS(a,b,c){var s,r,q,p,o,n,m,l=this
l.CW=!1
if(l.f===0){if(c-b<=8)l.CW=!0
s=l.cx
if(s!=null){l.hS(s)
l.eo()
l.c6()
return}r=l.a
B.j.M(r,0,256,0)
for(q=a.length,p=r.$flags|0,o=b;o<c;++o){if(!(o>=0&&o<q))return A.a(a,o)
n=a[o]
if(!(n<256))return A.a(r,n)
m=r[n]
p&2&&A.b(r)
r[n]=m+1}l.e=l.e0(r,8,!1)
r=l.b
B.j.M(r,0,36,1)
r.$flags&2&&A.b(r)
r[0]=4
r[1]=2
l.f=A.l6(r)
B.j.M(l.c,0,53,1)
l.r=53
r=l.d
B.j.M(r,0,32,1)
for(q=r.$flags|0,o=0;o<11;++o){p=B.dg[o]
q&2&&A.b(r)
r[o]=p}l.w=A.l6(r)}else{l.e=l.bK(l.a,12)
l.f=l.bK(l.b,11)
l.r=l.bK(l.c,11)
l.w=l.bK(l.d,11)}l.eo()
l.c6()},
hS(a){var s,r,q,p,o,n,m,l=this
l.CW=!1
l.e=0
for(s=l.a,r=s.$flags|0,q=a.b,p=0,o=0;p<256;++p){n=p>a.r?0:q[p]
m=n!==0?B.a.m(1,11-n):1
r&2&&A.b(s)
s[p]=m
o+=m
l.e=o}l.f=A.l5(l.b,l.cy,36)
l.r=A.l5(l.c,l.dx,53)
l.w=A.l5(l.d,l.db,32)},
eo(){var s,r,q,p,o,n=this
for(s=n.x,r=n.a,q=s.$flags|0,p=0;p<256;++p){o=n.a2(r[p])
q&2&&A.b(s)
s[p]=o}for(s=n.y,r=n.b,q=s.$flags|0,p=0;p<36;++p){o=n.a2(r[p])
q&2&&A.b(s)
s[p]=o}for(s=n.z,r=n.c,q=s.$flags|0,p=0;p<53;++p){o=n.a2(r[p])
q&2&&A.b(s)
s[p]=o}for(s=n.Q,r=n.d,q=s.$flags|0,p=0;p<32;++p){o=n.a2(r[p])
q&2&&A.b(s)
s[p]=o}},
c6(){var s=this
s.as=s.a2(s.e)
s.at=s.a2(s.f)
s.ax=s.a2(s.r)
s.ay=s.a2(s.w)},
e0(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=0,p=0;p<s;++p){if(c)o=1
else o=a[p]>0?1:0
n=o+B.a.aP(a[p],b)
r&2&&A.b(a)
a[p]=n
q+=n}return q},
bK(a,b){var s=A.l6(a),r=B.a.aV(s,b)
if(r<=1)return s
return this.e0(a,B.a.gA(r)-1,!0)},
d5(a,b,c){var s,r,q,p,o,n,m
if(c===0)return 0
if(this.CW)return c*6*256
s=this.as
r=s*c
q=s-256
for(s=this.x,p=a.length,o=0;o<c;++o){n=b+o
if(!(n>=0&&n<p))return A.a(a,n)
n=a[n]
if(!(n<256))return A.a(s,n)
m=s[n]
r-=m>q?q:m}return r},
ao(a){var s,r,q,p,o=this
if(o.CW)return o.a2(a)
if(a===131072)return 256+o.ao(131071)
s=A.o_(a)
r=$.he()
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]
q=o.at
p=o.y
if(!(s<36))return A.a(p,s)
return(r<<8>>>0)+q-p[s]},
f2(a,b){var s,r,q,p,o,n=this,m=B.a.gA(a)-1,l=b-3
if(n.CW)return n.a2(l)+(16+m<<8>>>0)
s=n.ay
r=n.Q
if(!(m>=0&&m<32))return A.a(r,m)
q=(m<<8>>>0)+(s-r[m])
if(n.ch<2&&m>=20)q+=(m-19)*2*256
p=A.lF(l)
s=$.er()
if(!(p>=0&&p<s.length))return A.a(s,p)
s=s[p]
r=n.ax
o=n.z
if(!(p<53))return A.a(o,p)
return q+((s<<8>>>0)+(r-o[p]))+51},
f1(a){var s,r,q,p=this,o=B.a.gA(a)-1
if(p.CW)return 16+o<<8>>>0
s=p.ay
r=p.Q
if(!(o>=0&&o<32))return A.a(r,o)
q=(o<<8>>>0)+(s-r[o])
return(p.ch<2&&o>=20?q+(o-19)*2*256:q)+51},
f0(a){var s,r,q,p,o=this,n=a-3
if(o.CW)return o.a2(n)
s=A.lF(n)
r=$.er()
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]
q=o.ax
p=o.z
if(!(s<53))return A.a(p,s)
return(r<<8>>>0)+(q-p[s])},
iR(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(s=a.length,r=g.a,q=r.$flags|0,p=g.x,o=p.$flags|0,n=0;n<c;++n){m=b+n
if(!(m>=0&&m<s))return A.a(a,m)
l=a[m]
if(!(l<256))return A.a(r,l)
k=r[l]+2
q&2&&A.b(r)
r[l]=k
m=g.a2(k)
o&2&&A.b(p)
p[l]=m}g.e=g.e+c*2
j=A.o_(c)
s=g.y
r=g.b
if(!(j>=0&&j<36))return A.a(r,j)
q=r[j]+1
r.$flags&2&&A.b(r)
r[j]=q
q=g.a2(q)
s.$flags&2&&A.b(s)
s[j]=q;++g.f
i=B.a.gA(d)-1
q=g.Q
s=g.d
if(!(i>=0&&i<32))return A.a(s,i)
r=s[i]+1
s.$flags&2&&A.b(s)
s[i]=r
r=g.a2(r)
q.$flags&2&&A.b(q)
q[i]=r;++g.w
h=A.lF(e-3)
r=g.z
q=g.c
if(!(h>=0&&h<53))return A.a(q,h)
s=q[h]+1
q.$flags&2&&A.b(q)
q[h]=s
s=g.a2(s)
r.$flags&2&&A.b(r)
r[h]=s;++g.r}}
A.iM.prototype={
ij(a,b,c,d){var s,r,q,p=this
p.b=0
s=b.r
if(s<=4)return 0
p.c=a
p.d=b
p.e=c
p.f=d
p.cG(0,s)
r=p.a
q=p.b
r.$flags&2&&A.b(r)
if(!(q<198))return A.a(r,q)
r[q]=s
return q},
cG(a,b){var s,r,q,p,o=this
if(b-a<300||o.b>=196)return
s=B.a.p(a+b,2)
r=o.cq(a,b)
if(o.cq(a,s)+o.cq(s,b)<r){o.cG(a,s)
q=o.a
p=o.b++
q.$flags&2&&A.b(q)
if(!(p<198))return A.a(q,p)
q[p]=s
o.cG(s,b)}},
cq(a,b){var s,r,q,p=this,o=p.d
o===$&&A.d()
s=o.bY(0,a)
o=p.d
r=b===o.r?o.e:s+o.bY(a,b)
o=p.e
o===$&&A.d()
q=p.c
q===$&&A.d()
q=o.cX(q,p.d.a,s,r)
o=p.f
o===$&&A.d()
return q+o.cX(p.c,p.d,a,b)+3}}
A.iR.prototype={
j(a){return"ZstdSequencesException: "+this.a}}
A.iO.prototype={
giH(){var s=this.r
if(s===$)s=this.r=new Uint8Array(8)
return s},
d6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
for(s=a.w,r=a.x,q=a.y,p=f.a,o=p.$flags|0,n=f.b,m=n.$flags|0,l=f.c,k=l.$flags|0,j=0;j<3;++j){i=B.J[j]
if(!(j<s.length))return A.a(s,j)
h=s[j]
if(!(j<r.length))return A.a(r,j)
g=r[j]
if(!(j<q.length))return A.a(q,j)
f.cP(i,j,h,g,q[j])
g=B.J[j]
o&2&&A.b(p)
p[j]=g
if(!(j<q.length))return A.a(q,j)
g=q[j]
m&2&&A.b(n)
n[j]=g
k&2&&A.b(l)
l[j]=2}},
ib(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(b>=c)A.rS()
s=b
m=B.c.u(a,s)
r=null
if(m<128){r=m
l=s
if(typeof l!=="number")return l.D()
s=l+1}else if(m<255){l=s
if(typeof l!=="number")return l.D()
if(l+2>c)A.ny()
l=s
if(typeof l!=="number")return l.D();++l
if(l>>>0!==l||l>=a.length)return A.a(a,l)
r=(m-128<<8>>>0)+a[l]
l=s
if(typeof l!=="number")return l.D()
s=l+2}else{l=s
if(typeof l!=="number")return l.D()
if(l+3>c)A.ny()
l=s
if(typeof l!=="number")return l.D();++l
k=a.length
if(l>>>0!==l||l>=k)return A.a(a,l)
l=a[l]
j=s
if(typeof j!=="number")return j.D()
j+=2
if(j>>>0!==j||j>=k)return A.a(a,j)
r=l+(a[j]<<8>>>0)+32512
j=s
if(typeof j!=="number")return j.D()
s=j+3}if(J.X(r,0)){if(!J.X(s,c))A.qP()
i=a0.c
if(i>a3)A.qx()
s=a1.e
l=a1.c
k=s+i
B.c.E(l,s,k,l,s+a3+64)
a1.e=k
return}l=s
if(typeof l!=="number")return l.dk()
if(l>=c)A.qH()
h=B.c.u(a,s)
l=s
if(typeof l!=="number")return l.D()
s=l+1
if((h&3)!==0)A.rF()
l=s
k=d.cF(a,s,c,0,h>>>6&3)
if(typeof l!=="number")return l.D()
s=l+k
k=s
l=d.cF(a,s,c,1,h>>>4&3)
if(typeof k!=="number")return k.D()
s=k+l
l=s
k=d.cF(a,s,c,2,h>>>2&3)
if(typeof l!=="number")return l.D()
s=l+k
k=s
if(typeof k!=="number")return A.cr(k)
q=c-k
l=q
if(typeof l!=="number")return l.dn()
if(l<=0)A.rR()
p=null
o=4
try{l=q
k=o
if(typeof l!=="number")return l.dk()
if(typeof k!=="number")return A.cr(k)
if(l>=k)p=d.f8(a,A.i(a,0,null),s,q,a0,a1,a2,r,a3)
else{l=d.giH()
B.c.M(l,0,o,0)
k=o
j=q
if(typeof k!=="number")return k.D()
if(typeof j!=="number")return A.cr(j)
B.c.E(l,o,k+j,a,s)
g=d.w
if(g===$){f=A.i(l,0,null)
d.w!==$&&A.nW()
d.w=f
g=f}p=d.f8(l,g,o,q,a0,a1,a2,r,a3)}}catch(e){l=A.ao(e)
if(t.D.b(l)){n=l
A.rq(n)}else throw e}a1.siK(p)},
cF(a,b,c,d,e){var s,r,q,p,o,n=this
if(!(d<3))return A.a(B.J,d)
s=B.J[d]
switch(e){case 0:r=n.a
q=B.cG[d]
r.$flags&2&&A.b(r)
r[d]=q
q=n.b
r=B.cT[d]
q.$flags&2&&A.b(q)
q[d]=r
r=n.c
r.$flags&2&&A.b(r)
r[d]=1
return 0
case 1:if(b>=c)A.rK()
if(!(b>=0&&b<a.length))return A.a(a,b)
p=a[b]
if(p>B.a9[d])A.rJ(p)
r=n.x
r.$flags&2&&A.b(r)
if(!(s<1440))return A.a(r,s)
r[s]=s
r=n.y
r.$flags&2&&A.b(r)
r[s]=0
r=n.z
q=$.m3()[d]
if(!(p<q.length))return A.a(q,p)
q=q[p]
r.$flags&2&&A.b(r)
r[s]=q
q=n.Q
r=$.m2()[d]
if(!(p<r.length))return A.a(r,p)
r=r[p]
q.$flags&2&&A.b(q)
q[s]=r
r=n.a
r.$flags&2&&A.b(r)
r[d]=s
r=n.b
r.$flags&2&&A.b(r)
r[d]=0
r=n.c
r.$flags&2&&A.b(r)
r[d]=2
return 1
case 2:r=n.d
o=A.nT(a,b,c,r,B.a9[d],B.cW[d])
q=o.c
n.cP(s,d,r,o.b,q)
r=n.a
r.$flags&2&&A.b(r)
r[d]=s
r=n.b
r.$flags&2&&A.b(r)
r[d]=q
q=n.c
q.$flags&2&&A.b(q)
q[d]=2
return o.d
default:if(n.c[d]===0)A.rC()
return 0}}}
A.iQ.prototype={
j(a){return"ZstdSequencesEncoderException: "+this.a}}
A.iN.prototype={
a4(a,b,c,d,e,f){var s,r,q,p,o,n=this
if(d>0){s=n.e
B.c.E(n.a,s,s+d,b,c)
n.e+=d}s=n.r
r=s<<2>>>0
q=n.f
q.$flags&2&&A.b(q)
p=q.length
if(!(r<p))return A.a(q,r)
q[r]=d
o=r+1
if(!(o<p))return A.a(q,o)
q[o]=f
o=r+2
if(!(o<p))return A.a(q,o)
q[o]=e
n.r=s+1},
bY(a,b){var s,r,q,p,o
for(s=a*4,r=b*4,q=this.f,p=q.length,o=0;s<r;s+=4){if(!(s<p))return A.a(q,s)
o+=q[s]}return o},
iF(a,b){var s,r,q,p,o,n
for(s=a*4,r=b*4,q=this.f,p=q.length,o=0;s<r;s+=4){n=s+1
if(!(n<p))return A.a(q,n)
o+=q[n]+3}return o},
be(a,b,c){var s,r=c-b
if(r>0){s=this.e
B.c.E(this.a,s,s+r,a,b)
this.e+=r}}}
A.e9.prototype={
an(){var s,r=this
if(r.r){s=r.a
r.a=r.b
r.b=s}r.c=r.d
r.e=r.f}}
A.iP.prototype={
im(a,b,c,d,e){var s,r,q,p,o,n,m=this,l=e-d
m.e7()
if(l<128){s=b+1
a.$flags&2&&A.b(a)
if(!(b>=0&&b<a.length))return A.a(a,b)
a[b]=l}else{s=b+1
r=a.$flags|0
q=s+1
if(l<32512){p=B.a.l(l,8)
r&2&&A.b(a)
r=a.length
if(!(b>=0&&b<r))return A.a(a,b)
a[b]=p+128
if(!(s>=0&&s<r))return A.a(a,s)
a[s]=l&255
s=q}else{r&2&&A.b(a)
r=a.length
if(!(b>=0&&b<r))return A.a(a,b)
a[b]=255
p=l-32512
if(!(s>=0&&s<r))return A.a(a,s)
a[s]=p&255
s=q+1
p=B.a.l(p,8)
if(!(q>=0&&q<r))return A.a(a,q)
a[q]=p}}if(l===0)return s-b
m.dT(c,d,e)
q=s+1
r=m.dX(a,q,c,l,e)
p=m.as
o=m.at
n=m.ax
a.$flags&2&&A.b(a)
if(!(s>=0&&s<a.length))return A.a(a,s)
a[s]=(p<<6|o<<4|n<<2)>>>0
return m.i3(a,q+r,c,d,e)-b},
cX(a,b,c,d){var s=this,r=d-c,q=r>=128?1:0,p=r>=32512?1:0,o=2+q+p
if(r===0)return o
s.e7()
s.dT(b,c,d)
return o+s.dX(a,0,b,r,d)+A.l7(s.as,s.a,35,s.x,$.kA(),6,$.he(),r)+A.l7(s.at,s.b,31,s.y,$.kC(),5,null,r)+A.l7(s.ax,s.c,52,s.z,$.kB(),6,$.er(),r)},
e7(){var s,r,q
for(s=[this.x,this.y,this.z],r=0;r<3;++r){q=s[r]
q.r=!1
q.d=q.c
q.f=q.e}},
dT(a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this.a
B.j.M(a6,0,64,0)
s=this.b
B.j.M(s,0,32,0)
r=this.c
B.j.M(r,0,64,0)
q=$.m0()
p=$.m1()
o=$.he()
n=$.er()
m=a7.f
l=a9*4
for(k=a8*4,j=m.length,i=o.length,h=n.length,g=a6.$flags|0,f=s.$flags|0,e=r.$flags|0,d=q.length,c=p.length;k<l;k+=4){if(!(k<j))return A.a(m,k)
b=m[k]
if(b<64){if(!(b>=0&&b<d))return A.a(q,b)
a=q[b]}else a=A.d_(b)+19
a0=k+1
if(!(a0<j))return A.a(m,a0)
a1=m[a0]
if(a1<128){if(!(a1>=0&&a1<c))return A.a(p,a1)
a2=p[a1]}else a2=A.d_(a1)+36
a0=k+2
if(!(a0<j))return A.a(m,a0)
a3=A.d_(m[a0])
a0=k+3
if(!(a>=0&&a<i))return A.a(o,a)
a4=o[a]
if(!(a2>=0&&a2<h))return A.a(n,a2)
a5=n[a2]
m.$flags&2&&A.b(m)
if(!(a0<j))return A.a(m,a0)
m[a0]=(a|a2<<6|a3<<12|a4<<18|a5<<23)>>>0
a5=a&63
a4=a6[a5]
g&2&&A.b(a6)
a6[a5]=a4+1
a4=a3&31
a5=s[a4]
f&2&&A.b(s)
s[a4]=a5+1
a5=a2&63
a4=r[a5]
e&2&&A.b(r)
r[a5]=a4+1}},
dX(a,b,c,d,e){var s,r,q,p,o,n=this,m=c.f,l=(e-1<<2>>>0)+3
if(!(l<m.length))return A.a(m,l)
s=m[l]
r=n.cL(a,b,n.a,d,35,9,$.kA(),6,n.x,s&63)
q=b+r.b
p=n.cL(a,q,n.b,d,31,8,$.kC(),5,n.y,B.a.l(s,12)&63)
q+=p.b
o=n.cL(a,q,n.c,d,52,9,$.kB(),6,n.z,B.a.l(s,6)&63)
n.as=r.a
n.at=p.a
n.ax=o.a
return q+o.b-b},
cL(a,b,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=1099511627776
a6.f=a6.d=a6.r=!1
for(s=a0.length,r=0,q=0,p=0,o=0;o<=a2;++o){if(!(o<s))return A.a(a0,o)
n=a0[o]
if(n===0)continue
if(n>q){q=n
r=o}p=o}m=a4.length-1
l=p<=m
if(q===a1){if(l&&a1<=2)return d.cI(a4,m,a5,a6)
a.$flags&2&&A.b(a)
if(!(b>=0&&b<a.length))return A.a(a,b)
a[b]=r
d.fL(a6.b,r)
a6.r=!0
return B.dt}s=d.Q
if(s<3){if(l&&a6.e&&a1<1000){a6.f=a6.d=!0
return B.aj}k=B.a.l(B.a.t(1,a5)*(9-s),3)
if(l)s=a1<k||q<B.a.ag(a1,a5-1)
else s=!1
if(s)return d.cI(a4,m,a5,a6)
j=A.lH(a3,a1,p)
d.dW(a0,a1,p,j,a7)
s=d.d
i=A.kw(a,b,s,p,j)
a6.b.bb(s,p,j,d.e,d.f,d.r)
a6.d=a6.r=!0
return new A.bA(2,i)}j=A.lH(a3,a1,p)
h=l?A.mM(a4,a5,a0,p):c
g=a6.c?A.mL(a6.a,a0,p):-1
f=g<0?c:B.a.l(g,8)
s=d.d
A.lG(s,a0,a1,p,j,a1>=2048)
e=(A.kw(d.w,0,s,p,j)<<3>>>0)+A.pJ(a0,p,a1)
if(l&&h<=f&&h<=e)return d.cI(a4,m,a5,a6)
if(f<=e){a6.d=!0
a6.f=a6.e
return B.aj}d.dW(a0,a1,p,j,a7)
i=A.kw(a,b,s,p,j)
a6.b.bb(s,p,j,d.e,d.f,d.r)
a6.d=a6.r=!0
return new A.bA(2,i)},
dW(a,b,c,d,e){var s,r,q
if(!(e<a.length))return A.a(a,e)
s=a[e]
if(s>1){a.$flags&2&&A.b(a)
a[e]=s-1
r=b-1}else r=b
q=A.lG(this.d,a,r,c,d,r>=2048)
a.$flags&2&&A.b(a)
a[e]=s
if(!q)throw A.c(new A.iQ("One code takes every sequence",null,null))},
cI(a,b,c,d){d.b.bb(a,b,c,this.e,this.f,this.r)
d.r=!0
return B.ds},
d6(a){var s,r=this
if(!a.e)return
s=a.x
if(0>=s.length)return A.a(s,0)
r.cw(r.x,a,0,s[0])
r.cw(r.y,a,1,31)
if(2>=s.length)return A.a(s,2)
r.cw(r.z,a,2,s[2])},
cw(a,b,c,d){var s,r=a.a,q=b.w
if(!(c<q.length))return A.a(q,c)
q=q[c]
s=b.y
if(!(c<s.length))return A.a(s,c)
r.bb(q,d,s[c],this.e,this.f,this.r)
a.e=a.c=!0},
an(){this.x.an()
this.y.an()
this.z.an()},
fL(a,b){var s,r,q,p=this
for(s=p.d,r=s.$flags|0,q=0;q<=b;++q){r&2&&A.b(s)
if(!(q<53))return A.a(s,q)
s[q]=0}r&2&&A.b(s)
if(!(b<53))return A.a(s,b)
s[b]=1
a.bb(s,b,0,p.e,p.f,p.r)},
i3(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=new A.dR(A.i(a0,0,null),a1),b=this.x,a=b.r?b.b:b.a
b=this.y
s=b.r?b.b:b.a
b=this.z
r=b.r?b.b:b.a
q=a2.f
p=(a4-1)*4
b=p+3
o=q.length
if(!(b>=0&&b<o))return A.a(q,b)
n=q[b]
m=r.aY(B.a.l(n,6)&63)
b=B.a.l(n,12)&63
l=s.aY(b)
k=a.aY(n&63)
if(!(p>=0&&p<o))return A.a(q,p)
c.L(0,q[p],B.a.l(n,18)&31)
j=p+1
if(!(j<o))return A.a(q,j)
c.L(0,q[j],B.a.l(n,23)&31)
c.R()
j=p+2
if(!(j<o))return A.a(q,j)
c.L(0,q[j],b)
c.R()
i=a3*4
for(a1=p-4;a1>=i;a1-=4){b=a1+3
if(!(b<o))return A.a(q,b)
h=q[b]
g=B.a.l(h,12)&63
f=B.a.l(h,18)&31
e=B.a.l(h,23)&31
d=g+e+f
l=s.aA(c,l,g)
m=r.aA(c,m,B.a.l(h,6)&63)
k=a.aA(c,k,h&63)
if(d>=31)c.R()
if(!(a1<o))return A.a(q,a1)
c.L(0,q[a1],f)
b=a1+1
if(!(b<o))return A.a(q,b)
c.L(0,q[b],e)
if(d>56)c.R()
b=a1+2
if(!(b<o))return A.a(q,b)
c.L(0,q[b],g)
c.R()}c.L(0,m,r.c)
c.R()
c.L(0,l,s.c)
c.R()
c.L(0,k,a.c)
c.R()
return c.a3()}}
A.fy.prototype={
e_(a,b,c,d){var s
this.c=B.a.P(a,d)
s=B.a.v(a,d)*2097152+b
this.d=B.a.P(s,d)
this.e=B.a.P(B.a.v(s,d)*2097152+c,d)},
ef(a){var s=this,r=2097152,q=a*s.e,p=a*s.d+B.a.p(q,r)
s.w=B.a.v(q,r)
s.r=B.a.v(p,r)
s.f=a*s.c+B.a.p(p,r)}}
A.iS.prototype={
gk(a){return this.f+this.e-this.w},
aI(a){var s,r,q,p,o,n=this,m=n.e
if(m+a<=n.d)return
s=n.b
r=s!=null
if(r){q=n.w
if(q>0&&m-q>=n.a){p=n.c
B.c.E(p,0,m-q,p,q)
q=n.e
p=n.w
q=n.e=q-p
m=n.y
n.y=m>p?m-p:0
m=n.w=0
o=q
q=m
m=o}if(q===0&&a===n.x&&m>=n.a+a){n.ct(s,n.y,m)
m=n.f
r=n.e
n.f=m+r
n.r=r
n.y=n.e=0
return}}n.hj(a,r)},
ct(a,b,c){var s,r,q
for(s=b;s<c;s=q){r=c-s
r=r<1048576?r:1048576
q=s+r
a.af(A.v(this.c,s,q))}},
hj(a,b){var s,r,q=this,p=q.e,o=p+a,n=q.d
if(n===0)n=o
s=b?q.w+q.a+2*a:0
while(n<o){n=n<<1>>>0
if(b&&n>=33554432){n=s
break}}if(b&&n>s)n=s
if(n<o)n=o
r=new Uint8Array(n+32)
B.c.G(r,0,p,q.c)
q.c=r
q.d=n},
siK(a){this.e=A.P(a)}}
A.ih.prototype={
cV(a,b,c){var s,r,q
t.L.a(a)
s=A.dG(B.l,32768)
r=this.j_(a)
if(r!=null&&r>0){q=A.py(r,a.length,131072)
s.aI(b<q?b:q)}A.nH(s,b,new A.ik(this,!0,!0,a,s))
return A.pz(s.aK())},
j_(a){var s,r,q,p,o,n,m,l,k,j
t.L.a(a)
s=a
r=0
q=0
try{m=this.a
for(;;){l=r
if(typeof l!=="number")return l.D()
if(!(l+4<=J.a4(s)))break
A:{p=A.ii(s,r)
l=p
if(typeof l!=="number")return l.dk()
if(l>=407710288){l=p
if(typeof l!=="number")return l.dn()
l=l<=407710303}else l=!1
if(l){l=r
k=r
if(typeof k!=="number")return k.D()
k=A.ii(s,k+4)
if(typeof l!=="number")return l.D()
r=l+(8+k)
break A}if(!J.X(p,4247762216))return null
l=r
if(typeof l!=="number")return l.D()
o=A.nS(s,l+4,J.a4(s),m)
n=o.c
if(n==null)return null
l=q
if(typeof l!=="number")return l.D()
q=l+n
l=r
if(typeof l!=="number")return l.D()
r=this.hW(s,l+4+o.a,o)}}}catch(j){return null}return q},
i7(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
t.hc.a(b7)
s=b4.length
r=0
if(J.X(s,0))throw A.c(A.ax("No frame: the input is empty"))
m=b6==null
l=!m
k=b8 instanceof A.dv
j=b8==null
i=this.a
h=this.b
for(;;){g=r
f=s
if(typeof g!=="number")return g.dq()
if(typeof f!=="number")return A.cr(f)
if(!(g<f))break
A:{g=r
if(typeof g!=="number")return g.D()
f=s
if(typeof f!=="number")return A.cr(f)
if(g+4>f)throw A.c(A.ax("Trailing bytes are not a frame"))
e=A.ii(b4,r)
if(e>=407710288&&e<=407710303){g=r
if(typeof g!=="number")return g.D()
f=s
if(typeof f!=="number")return A.cr(f)
if(g+8>f)throw A.c(A.ax("Skippable frame header is truncated"))
g=r
if(typeof g!=="number")return g.D()
d=A.ii(b4,g+4)
g=r
if(typeof g!=="number")return g.D()
f=s
if(typeof f!=="number")return A.cr(f)
if(g+8+d>f)throw A.c(A.ax("Skippable frame is truncated"))
g=r
if(typeof g!=="number")return g.D()
r=g+(8+d)
break A}if(e!==4247762216)throw A.c(A.ax("Not a zstd frame"))
g=r
if(typeof g!=="number")return g.D()
q=A.nS(b4,g+4,s,i)
p=h
if(q.d!==0)g=p==null||p.a!==q.d
else g=!1
if(g)throw A.c(A.ax("Frame needs dictionary "+q.d))
g=p
c=g==null?null:g.b.length
if(c==null)c=0
g=q.b
f=j?b6:b8
b=new A.iS(g,f,new Uint8Array(0))
b.z=k
o=b
d=q.c
if(m&&d!=null&&d>0){g=s
f=r
if(typeof g!=="number")return g.a8()
if(typeof f!=="number")return A.cr(f)
a=q.a
a0=q.b
a0=a0<131072?a0:131072
a1=B.I.p(g-f-4-a+2,3)*a0
if(a1>268435456)a1=268435456
g=d<a1?d:a1
f=q.b
f=f<131072?f:131072
o.aI(c+g+(f*2+128))}if(c>0){g=o
f=p.b
a=f.length
g.aI(a)
B.c.G(g.c,0,a,f)
g.w=g.e=a}g=new Uint8Array(0)
f=new Uint16Array(2048)
a=A.pC()
a0=new Uint32Array(4)
a2=new Uint32Array(4)
a3=new Uint16Array(1440)
a4=new Uint8Array(1440)
a5=new Uint8Array(1440)
a6=new Uint32Array(1440)
a7=new DataView(new ArrayBuffer(0))
a8=new Int32Array(3)
a9=new Int32Array(3)
b0=new Int32Array(3)
b1=new Int16Array(53)
b2=new Uint8Array(512)
a3=new A.fz(a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,new Uint16Array(53))
a4=a3.gi8()
a4.$5(1280,0,$.kA(),35,6)
a4.$5(1376,2,$.kB(),52,6)
a4.$5(1344,1,$.kC(),28,5)
n=new A.im(new A.ic(new A.iE(g,new A.iA(f),a,a0,a2),a3),new Uint32Array(3),A.l2())
g=r
f=q.a
if(typeof g!=="number")return g.D()
r=g+(4+f)
try{g=r
f=n.ic(b4,r,s,o,q,!0,p)
if(typeof g!=="number")return g.D()
r=g+f}finally{if(l){g=o
b3=g.b
if(b3!=null&&g.e>g.w){f=g.y
a=g.w
f=f>a?f:a
g.ct(b3,f,g.e)
g.f=g.f+(g.e-g.w)
g.y=g.r=g.w=g.e=0}}else{b7.toString
B.b.n(b7,A.v(o.c,o.w,o.e))}}}}},
hW(a,b,c){var s,r,q,p,o,n,m
for(s=a.length,r=b;;){if(r+3>s)throw A.c(A.ax("Block header is truncated"))
if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
p=r+1
if(!(p<s))return A.a(a,p)
p=a[p]
o=r+2
if(!(o<s))return A.a(a,o)
n=q|p<<8|a[o]<<16
m=n>>>3
r+=3+((n>>>1&3)===1?1:m)
if((n&1)!==0)break}return r+(c.e?4:0)}}
A.ik.prototype={
$1(a){var s=this,r=s.b
return A.nK("zstd",r,s.c,new A.ij(s.a,s.d,r,s.e,a))},
$S:12}
A.ij.prototype={
$0(){var s=this
s.a.i7(s.b,s.c,s.d,null,s.e)
return!0},
$S:7}
A.il.prototype={
iq(a,b,c){var s,r
t.L.a(a)
s=a.length
r=A.dG(B.l,s<32768?s+64:null)
this.ir(A.dp(a,B.l,null,null),r,!0,c)
return r.aK()},
ip(a,b){return this.iq(a,b,null)},
ir(a,b,c,d){var s,r,q,p,o,n,m,l
try{q=A.l2()
p=new Uint32Array(3)
o=A.px()
n=a.gk(0)
m=d==null?this.a:d
new A.io(q,p,o).it(a,n,b,!0,this.b,m)}catch(l){s=A.ao(l)
r=A.cq(l)
q=s
if(A.nN(q)&&!(q instanceof A.bF))q=new A.bF("zstd: "+A.y(q),null,null)
A.mg(q,r)}}}
A.dv.prototype={
bB(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.c(A.hB("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
I(a){this.bB(1)
this.b.I(a)},
aS(a,b){t.L.a(a)
this.bB(a.length)
this.b.aS(a,b)},
af(a){return this.aS(a,null)},
bx(a){this.bB(a.gk(0))
this.b.bx(a)},
bw(a,b){this.bB(b)
this.b.bw(a,b)},
c9(a,b){return this.b.c9(a,b)}}
A.bB.prototype={
L(a,b,c){var s,r,q=this,p=q.b+c
q.b=p>>>0
s=q.a
r=p>=4294967296?1:0
q.a=s+b+r>>>0},
by(a,b){var s=this
s.a=(s.a^a)>>>0
s.b=(s.b^b)>>>0},
U(a,b){var s=this,r=s.b,q=r&65535,p=r>>>16,o=b&65535,n=b>>>16,m=q*o,l=q*n,k=p*o,j=(m>>>16)+(l&65535)+(k&65535)
s.a=(j>>>16)+(l>>>16)+(k>>>16)+p*n+A.nr(s.a,b)+A.nr(r,a)>>>0
s.b=(m&65535|(j&65535)<<16)>>>0},
aq(a){var s=this,r=32-a,q=s.a,p=B.a.t(q,a),o=s.b,n=B.a.a7(o,r)
s.b=(B.a.t(o,a)|B.a.a7(q,r))>>>0
s.a=(p|n)>>>0},
c8(a){var s,r,q=this
if(a>=32){q.b=B.a.a7(q.a,a-32)
q.a=0
return}s=B.a.b8(q.b,a)
r=q.a
q.b=(s|B.a.m(r,32-a))>>>0
q.a=B.a.b8(r,a)}}
A.i7.prototype={
gcd(){var s,r=this,q=r.z
if(q===$){s=A.i(r.y,0,null)
r.z!==$&&A.nW()
r.z=s
q=s}return q},
a5(){var s,r=this,q=3266489917,p=r.c,o=p.a=r.a,n=p.b=r.b
p.L(0,2654435761,2246822535)
p.L(0,q,668265295)
p=r.d
p.a=o
p.b=n
p.L(0,q,668265295)
p=r.e
p.a=o
p.b=n
p=r.f
p.a=o
p.b=n
s=n-2246822535
p.b=s>>>0
n=s<0?1:0
p.a=o-2654435761-n>>>0
r.x=r.w=0},
ae(a,b,c){var s,r,q,p,o,n=this
if(c<=0)return
n.w+=c
s=n.x
if(s>0){r=32-s
if(c<r){B.c.E(n.y,s,s+c,a,b)
n.x+=c
return}B.c.E(n.y,s,32,a,b)
n.dD(n.gcd(),0,1)
n.x=0
q=b+r
p=c-r}else{p=c
q=b}o=B.a.l(p,5)
if(o>0){n.dD(A.i(a,0,null),q,o)
s=o<<5>>>0
q+=s
p-=s}if(p>0){B.c.E(n.y,0,p,a,q)
n.x=p}},
b5(){var s,r,q,p,o,n,m=this,l=4294967296,k=3266489917,j=668265295,i=2654435761,h=2246822535,g=2654435833,f=new A.bB(0,0)
if(m.w>=32){s=m.r
r=m.c
q=r.a
p=r.b
s.a=q
s.b=p
s.aq(1)
p=s.a
s=s.b
f.a=p
f.b=s
s=m.d
m.cb(f,s,7)
p=m.e
m.cb(f,p,12)
q=m.f
m.cb(f,q,18)
m.bI(f,r)
m.bI(f,s)
m.bI(f,p)
m.bI(f,q)}else{f.a=m.a
f.b=m.b
f.L(0,668265263,374761413)}s=m.w
f.L(0,B.a.p(s,l),B.a.v(s,l))
o=m.x
for(s=m.r,n=0;o>=8;){s.b=s.a=0
r=m.gcd()
q=r.getUint32(n+4,!0)
r=r.getUint32(n,!0)
p=$.hc()
p.a=q
p.b=r
p.U(k,j)
s.L(0,p.a,p.b)
s.aq(31)
s.U(i,h)
p=s.a
r=s.b
f.a=(f.a^p)>>>0
f.b=(f.b^r)>>>0
f.aq(27)
f.U(i,h)
f.L(0,2246822519,3266489955)
n+=8
o-=8}if(o>=4){r=m.gcd().getUint32(n,!0)
s.a=0
s.b=r
s.U(i,h)
f.by(s.a,s.b)
f.aq(23)
f.U(k,j)
f.L(0,374761393,g)
n+=4
o-=4}for(r=m.y;o>0;){if(!(n<32))return A.a(r,n)
q=r[n]
s.a=0
s.b=q
s.U(668265263,374761413)
q=s.a
p=s.b
f.a=(f.a^q)>>>0
f.b=(f.b^p)>>>0
f.aq(11)
f.U(i,h);++n;--o}s=$.hc()
r=f.a
q=f.b
s.a=r
s.b=q
s.c8(33)
f.by(s.a,s.b)
f.U(k,j)
q=f.a
r=f.b
s.a=q
s.b=r
s.c8(29)
f.by(s.a,s.b)
f.U(374761393,g)
r=f.a
q=f.b
s.a=r
s.b=q
s.c8(32)
f.by(s.a,s.b)
return f},
dD(a,b,c){var s,r,q,p,o,n,m,l,k,j=this,i=3266489917,h=668265295,g=2654435761,f=2246822535
for(s=j.c,r=j.d,q=j.e,p=j.f,o=b,n=0;n<c;++n){m=a.getUint32(o+4,!0)
l=a.getUint32(o,!0)
k=$.hc()
k.a=m
k.b=l
k.U(i,h)
s.L(0,k.a,k.b)
s.aq(31)
s.U(g,f)
l=a.getUint32(o+12,!0)
m=a.getUint32(o+8,!0)
k.a=l
k.b=m
k.U(i,h)
r.L(0,k.a,k.b)
r.aq(31)
r.U(g,f)
m=a.getUint32(o+20,!0)
l=a.getUint32(o+16,!0)
k.a=m
k.b=l
k.U(i,h)
q.L(0,k.a,k.b)
q.aq(31)
q.U(g,f)
l=a.getUint32(o+28,!0)
m=a.getUint32(o+24,!0)
k.a=l
k.b=m
k.U(i,h)
p.L(0,k.a,k.b)
p.aq(31)
p.U(g,f)
o+=32}},
cb(a,b,c){var s=this.r,r=b.a,q=b.b
s.a=r
s.b=q
s.aq(c)
a.L(0,s.a,s.b)},
bI(a,b){var s=this.r
s.b=s.a=0
A.pu(s,b.a,b.b)
a.by(s.a,s.b)
a.U(2654435761,2246822535)
a.L(0,2246822519,3266489955)}}
A.bF.prototype={}
A.d8.prototype={}
A.ey.prototype={}
A.dd.prototype={
e3(){return"ByteOrder."+this.b}}
A.j6.prototype={}
A.eV.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
fp(a,b){var s=this.b
if(s==null)return A.dp(A.j([],t.t),B.l,null,null)
return A.dp(s,this.a,a,b)},
c1(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
j1(a){var s,r,q=this,p=q.b
if(p==null||a>p.length-q.c)return null
s=q.c
r=A.v(p,s,s+a)
q.c+=a
return r},
iQ(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.c.E(a,b,b+q,p,r)
this.c+=q
return q},
fb(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.c(A.a7(q,0,r,"position",null))
return J.c3(B.c.gN(n),o.b.byteOffset+o.c,s)}}
A.eW.prototype={
dd(){var s=this,r=s.c1(),q=s.c1(),p=s.c1(),o=s.c1()
if(s.a===B.E)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dc(a){var s=this,r=s.fp(a,s.c)
s.c=s.c+r.gk(0)
return r},
scQ(a){this.a=t.c.a(a)}}
A.b1.prototype={
aK(){return J.c3(B.c.gN(this.c),this.c.byteOffset,this.b)},
aI(a){var s,r=this.c
if(a>r.length){s=new Uint8Array(a)
B.c.G(s,0,this.b,r)
this.c=s}},
I(a){var s,r,q=this
if(q.b===q.c.length)q.ha()
s=q.c
r=q.b++
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
aS(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.bG(r-p)
B.c.G(q,s,r,a)
o.b+=b},
af(a){return this.aS(a,null)},
bx(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.bG(r-p)
p=a.b
if(p!=null)B.c.E(q,s,r,p,a.c)
o.b+=n
return},
bw(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.bG(r-p)
o=s-a
if(a>=b)B.c.E(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.b(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
c9(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.c3(B.c.gN(s.c),s.c.byteOffset+a,b-a)},
bG(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.c.G(s,0,this.b,r)
this.c=s},
ha(){return this.bG(null)},
gk(a){return this.b}}
A.bN.prototype={
aK(){return this.c9(0,this.gk(this))},
scQ(a){this.a=t.c.a(a)}}
A.hj.prototype={}
A.ev.prototype={
bh(){var s=this
return A.f9(["packageName",s.a,"versionName",s.b,"versionCode",s.c,"certificateSha256",s.d,"replacedSlots",s.e,"bytes",s.f],t.N,t.K)}}
A.kf.prototype={
$2(a,b){A.cW(this.a)
this.b.$2(a,b)},
$S:1}
A.kc.prototype={
$2(a,b){this.a.$2(0.06+a*0.4,b)},
$S:1}
A.kd.prototype={
$2(a,b){return this.a.$2(0.46+a*0.29,"writingApk")},
$S:1}
A.ke.prototype={
$2(a,b){return this.a.$2(0.75+a*0.22,"signing")},
$S:1}
A.k1.prototype={
$1(a){return A.z(a).toUpperCase()},
$S:21}
A.k2.prototype={
$2(a,b){var s
if(a<0.1)s="unpackingRsg"
else s=a<0.4?"injecting":"repackingRsg"
return this.a.$2(a,s)},
$S:1}
A.jU.prototype={
$1(a){return this.a.getUint32(a,!0)},
$S:11}
A.hk.prototype={}
A.e5.prototype={
gk(a){return this.d}}
A.js.prototype={}
A.jZ.prototype={
$1(a){var s,r
t.R.a(a)
s=this.a
r=a.a
if(!(r>=0&&r<4))return A.a(s,r)
return a.b===s[r]},
$S:22}
A.fQ.prototype={}
A.j7.prototype={
fA(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=g.length,e=!0
if(f>=112){if(0>=f)return A.a(g,0)
if(g[0]===100){if(1>=f)return A.a(g,1)
if(g[1]===101){if(2>=f)return A.a(g,2)
if(g[2]===120){if(3>=f)return A.a(g,3)
if(g[3]===10){if(7>=f)return A.a(g,7)
e=g[7]!==0}}}}}if(e)throw A.c(B.bA)
s=A.bu(B.c.aE(g,4,7),0,null)
if(!A.p9(["035","037","038","039","040"],t.N).W(0,s))throw A.c(A.bj("unsupportedApk","Unsupported DEX version "+s))
if(h.H(32)!==f||h.H(36)!==112||h.H(40)!==305419896)throw A.c(B.bg)
if(h.H(8)!==A.na(g,12))throw A.c(B.bX)
g=B.a2.F(A.v(g,32,null))
r=J.cA(20,t.S)
for(q=0;q<20;++q)r[q]=q
if(!B.b.bq(r,new A.j9(h,g.a)))throw A.c(B.bj)
g=h.H(108)
h.c!==$&&A.nX()
h.c=g
if(g<112||B.a.v(g,4)!==0||h.H(104)!==f-g)throw A.c(B.bp)
p=h.H(44)
o=h.H(48)
if(p===0?o!==0:!h.bH(o,p))throw A.c(B.bC)
n=A.j([],t.u)
for(e=h.b,m=0;m<6;++m){l=B.cQ[m]
k=l.a
if(!(k>=0&&k<=f&&4<=f-k))A.f(B.i)
j=e.getUint32(k,!0)
k+=4
if(!(k>=0&&k<=f&&4<=f-k))A.f(B.i)
i=e.getUint32(k,!0)
if(j===0){if(i!==0)throw A.c(B.bu)}else{if(i<112||B.a.v(i,4)!==0||j>B.a.P(g-i,l.b)||i>g)throw A.c(B.b7)
B.b.n(n,new A.a0(i,i+j*l.b))}}B.b.bj(n,new A.ja())
for(g=n.length,q=1;q<g;++q)if(n[q].a<n[q-1].b)throw A.c(B.cx)
h.ht()},
bH(a,b){var s=!1
if(a>=0){s=this.a.length
s=a<=s&&b<=s-a}return s},
ci(a,b){var s=this.c
s===$&&A.d()
if(a<s)throw A.c(B.T)
if(!this.bH(a,b))A.f(B.i)},
fW(a){return this.ci(a,1)},
ar(a){if(!this.bH(a,2))A.f(B.i)
return this.b.getUint16(a,!0)},
H(a){if(!this.bH(a,4))A.f(B.i)
return this.b.getUint32(a,!0)},
ht(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.H(52)
g.ci(f,4)
s=g.H(f)
if(B.a.v(f,4)!==0||s>B.a.p(g.a.length-f-4,12))throw A.c(B.be)
r=A.aA(t.S,t.R)
for(q=g.b,p=f+4,o=g.a.length,n=-1,m=0;m<s;++m,n=h){l=p+m*12
if(!(l<=o&&2<=o-l))A.f(B.i)
k=q.getUint16(l,!0)
j=l+4
if(!(j<=o&&4<=o-j))A.f(B.i)
i=q.getUint32(j,!0)
j=l+8
if(!(j<=o&&4<=o-j))A.f(B.i)
h=q.getUint32(j,!0)
j=l+2
if(!(j<=o&&2<=o-j))A.f(B.i)
if(q.getUint16(j,!0)!==0||i===0||h>=o||h<n||r.az(k))throw A.c(B.bI)
r.i(0,k,new A.a0(i,h))}if(!J.X(r.u(0,0),B.dk)||!J.X(r.u(0,4096),new A.a0(1,f)))throw A.c(B.cf)
for(m=1;m<=6;++m){p=m*8
j=48+p
if(!(j<=o&&4<=o-j))A.f(B.i)
i=q.getUint32(j,!0)
p=52+p
if(!(p<=o&&4<=o-p))A.f(B.i)
h=q.getUint32(p,!0)
if(i===0?r.az(m):!J.X(r.u(0,m),new A.a0(i,h)))throw A.c(B.aT)}},
aW(a){var s,r,q,p,o,n
for(s=this.a,r=s.length,q=0,p=0;p<5;++p,a=o){if(!(a<=r&&1<=r-a))A.f(B.i)
o=a+1
if(!(a<r))return A.a(s,a)
n=s[a]
if(p===4&&n>15)throw A.c(B.b6)
q+=(n&127)*B.a.t(1,p*7)
if((n&128)===0)return new A.a0(q,o)}throw A.c(B.bF)},
bm(a){if(a>=this.H(56))throw A.c(B.aK)
return this.d.iO(a,new A.j8(this,a))},
eD(a){var s=this
if(a>=s.H(64))throw A.c(B.S)
return s.bm(s.H(s.H(68)+a*4))},
i_(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this
if(a2>=a1.H(88))throw A.c(B.aQ)
s=a1.H(92)+a2*8
r=a1.ar(s)
q=a1.ar(s+2)
p=a1.H(s+4)
if(r!==a3||q>=a1.H(72))throw A.c(B.bd)
o=a1.eD(r)
n=a1.bm(p)
m=a1.H(76)+q*12
l=a1.bm(a1.H(m))
k=a1.eD(a1.H(m+4))
j=a1.H(m+8)
if(j!==0){a1.ci(j,4)
i=a1.H(j)
if(B.a.v(j,4)!==0||i>B.a.p(a1.a.length-j-4,2))throw A.c(B.bi)
for(h=a1.b,g=j+4,f=a1.a.length,e=64<=f,d=4<=f-64,c=68<=f,b=4<=f-68,a=0;a<i;++a){a0=g+a*2
if(!(a0<=f&&2<=f-a0))A.f(B.i)
a0=h.getUint16(a0,!0)
if(!(e&&d))A.f(B.i)
if(a0>=h.getUint32(64,!0))A.f(B.S)
if(!(c&&b))A.f(B.i)
a0=h.getUint32(68,!0)+a0*4
if(!(a0<=f&&4<=f-a0))A.f(B.i)
a1.bm(h.getUint32(a0,!0))}}else i=0
return o==="Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;"&&n==="NeedLoadCacheLib"&&l==="Z"&&k==="Z"&&i===0},
iX(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=A.j([],t.gu),a2=t.S,a3=A.cF(a2),a4=t.h9,a5=a4.h("b9<a5.E>"),a6=a0.a.length,a7=a0.b,a8=a4.h("a5.E"),a9=88<=a6,b0=4<=a6-88,b1=80<=a6,b2=4<=a6-80,b3=84<=a6,b4=4<=a6-84,b5=t.t,b6=96<=a6,b7=4<=a6-96,b8=100<=a6,b9=4<=a6-100,c0=64<=a6,c1=4<=a6-64,c2=68<=a6,c3=4<=a6-68,c4=0
for(;;){if(!(b6&&b7))A.f(B.i)
if(!(c4<a7.getUint32(96,!0)))break
A:{if(!(b8&&b9))A.f(B.i)
s=a7.getUint32(100,!0)+c4*32
if(!(s<=a6&&4<=a6-s))A.f(B.i)
r=a7.getUint32(s,!0)
if(!(c0&&c1))A.f(B.i)
if(r>=a7.getUint32(64,!0))A.f(B.S)
if(!(c2&&c3))A.f(B.i)
q=a7.getUint32(68,!0)+r*4
if(!(q<=a6&&4<=a6-q))A.f(B.i)
a0.bm(a7.getUint32(q,!0))
if(!a3.n(0,r))throw A.c(B.b2)
q=s+24
if(!(q<=a6&&4<=a6-q))A.f(B.i)
p=a7.getUint32(q,!0)
if(p===0)break A
q=a0.c
q===$&&A.d()
if(p<q)A.f(B.T)
if(!(p<=a6&&1<=a6-p))A.f(B.i)
o=A.j([],b5)
for(n=0;n<4;++n){m=a0.aW(p)
B.b.n(o,m.a)
p=m.b}l=new A.bS(o,0,2,a4)
l.dz(o,0,2,a2)
l=new A.b9(l,l.gk(0),a5)
while(l.q()){k=l.d
if(k==null)k=a8.a(k)
if(!(b1&&b2))A.f(B.i)
if(k>a7.getUint32(80,!0))throw A.c(B.bT)
for(j=0,n=0;n<k;++n){i=a0.aW(p)
h=i.a
j+=h
p=a0.aW(i.b).b
if(!(b1&&b2))A.f(B.i)
g=!0
if(j<a7.getUint32(80,!0))if(!(n!==0&&h===0)){if(!(b3&&b4))A.f(B.i)
h=a7.getUint32(84,!0)+j*8
if(!(h<=a6&&2<=a6-h))A.f(B.i)
h=a7.getUint16(h,!0)!==r}else h=g
else h=g
if(h)throw A.c(B.aY)}}f=A.cF(a2)
for(l=new A.bS(o,2,null,a4),l.dz(o,2,null,a2),l=new A.b9(l,l.gk(0),a5);l.q();){k=l.d
if(k==null)k=a8.a(k)
if(!(a9&&b0))A.f(B.i)
if(k>a7.getUint32(88,!0))throw A.c(B.by)
for(j=0,n=0;n<k;++n){i=a0.aW(p)
h=i.a
j+=h
e=a0.aW(i.b)
d=a0.aW(e.b)
p=d.b
if(f.n(0,j))h=n!==0&&h===0
else h=!0
if(h)throw A.c(B.ci)
c=a0.i_(j,r)
h=d.a
if(h!==0){if(h<q)A.f(B.T)
if(!(h<=a6&&16<=a6-h))A.f(B.i)
g=!0
if(B.a.v(h,4)===0){if(!(h<=a6&&2<=a6-h))A.f(B.i)
b=a7.getUint16(h,!0)
a=h+2
if(!(a<=a6&&2<=a6-a))A.f(B.i)
if(b>=a7.getUint16(a,!0)){g=h+12
if(!(g<=a6&&4<=a6-g))A.f(B.i)
g=a7.getUint32(g,!0)>B.a.p(a6-h-16,2)}}if(g)throw A.c(B.ct)}if(c)B.b.n(a1,new A.fQ(j,e.a,h))}}}++c4}return a1}}
A.j9.prototype={
$1(a){var s,r
A.P(a)
s=this.a.a
r=12+a
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return r===s[a]},
$S:5}
A.ja.prototype={
$2(a,b){var s=t.R
return B.a.J(s.a(a).a,s.a(b).a)},
$S:24}
A.j8.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=i.H(i.H(60)+this.b*4)
i.fW(h)
s=i.aW(h)
h=s.b
r=A.j([],t.t)
for(q=s.a,i=i.a,p=i.length;;){if(!(h<=p&&1<=p-h))A.f(B.i)
o=h+1
if(!(h<p))return A.a(i,h)
n=i[h]
if(n===0)break
if(n<128){B.b.n(r,n)
h=o}else if((n&224)===192){if(!(o<=p&&1<=p-o))A.f(B.i)
h=o+1
if(!(o<p))return A.a(i,o)
m=i[o]
l=(n&31)*64+(m&63)
if((m&192)===128)k=l<128&&l!==0
else k=!0
if(k)throw A.c(B.R)
B.b.n(r,l)}else{if((n&240)===224){if(!(o<=p&&2<=p-o))A.f(B.i)
h=o+1
if(!(o<p))return A.a(i,o)
m=i[o]
o=h+1
if(!(h<p))return A.a(i,h)
j=i[h]
l=(n&15)*4096+(m&63)*64+(j&63)
if((m&192)!==128||(j&192)!==128||l<2048)throw A.c(B.R)
B.b.n(r,l)}else throw A.c(B.R)
h=o}if(r.length>q)throw A.c(B.a3)}if(r.length!==q)throw A.c(B.a3)
return A.bu(r,0,null)},
$S:25}
A.hh.prototype={}
A.hl.prototype={
b9(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=0;q<r;++q){p=s[q]
if(p.a!==a)continue
for(o=p.b,n=o.length,m=0;m<n;++m){l=o[m]
if(l.a===b)return l.d}}return null},
gaR(){var s=this.b9("manifest","package")
s=s==null?null:J.bE(s)
return s==null?"":s},
gdi(){var s=A.eh(this.b9("manifest","versionCode"))
return s==null?0:s},
gd7(){var s=A.eh(this.b9("uses-sdk","minSdkVersion"))
return s==null?1:s},
gcY(){var s=this.b9("application","extractNativeLibs")
if(s==null)return null
if(!A.ej(s))throw A.c(B.ca)
return s!==0},
gba(){var s=this.b9("application","name"),r=s==null?null:J.bE(s)
if(r==null)r=""
if(B.h.aM(r,"."))return this.gaR()+r
if(r.length!==0&&!B.h.W(r,"."))return this.gaR()+"."+r
return r},
j2(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="com.talkweb.securitypay.HookApplication"
if(h.gba()===g)return new Uint8Array(A.S(h.a))
if(h.gba()!=="com.talkweb.securitypay.TwApplication")throw A.c(B.aV)
s=h.e
r=A.V(s)
q=new A.aw(s,r.h("A(1)").a(new A.ho()),r.h("aw<1>")).gaT(0).b
p=A.V(q)
o=new A.aw(q,p.h("A(1)").a(new A.hp()),p.h("aw<1>")).gaT(0)
if(o.b!==3)throw A.c(B.bQ)
n=o.c
q=r.h("dl<1,+(aa,a9)>")
p=q.h("aw<k.E>")
m=A.b0(new A.aw(new A.dl(s,r.h("k<+(aa,a9)>(1)").a(new A.hq()),q),q.h("A(k.E)").a(new A.hr(n)),p),p.h("k.E"))
if(m.length!==1)throw A.c(B.bw)
s=A.b0(h.d,t.N)
B.b.i(s,n,g)
r=h.a
q=h.b
p=q+h.c
l=A.oL(A.v(r,q,p),s)
k=new A.cf(A.j([],t.a))
k.n(0,A.v(r,0,q))
k.n(0,l)
k.n(0,A.v(r,p,null))
j=k.bu()
s=A.i(j,0,null)
s.$flags&2&&A.b(s,11)
s.setUint32(4,j.length,!0)
i=A.kE(j)
if(i.gaR()!==h.gaR()||i.gdi()!==h.gdi()||i.gd7()!==h.gd7()||i.gcY()!=h.gcY()||i.gba()!==g)throw A.c(B.cy)
return j}}
A.ho.prototype={
$1(a){return t.aW.a(a).a==="application"},
$S:53}
A.hp.prototype={
$1(a){return t.fv.a(a).a==="name"},
$S:27}
A.hq.prototype={
$1(a){var s,r
t.aW.a(a)
s=a.b
r=A.V(s)
return new A.aJ(s,r.h("+(aa,a9)(1)").a(new A.hn(a)),r.h("aJ<1,+(aa,a9)>"))},
$S:28}
A.hn.prototype={
$1(a){return new A.a0(this.a,t.fv.a(a))},
$S:29}
A.hr.prototype={
$1(a){var s=t.bz.a(a).b
return s.b===3&&s.c===this.a},
$S:30}
A.hm.prototype={
$1(a){var s,r,q,p,o=this,n=o.b,m=o.d,l=o.e,k=A.m5(m,o.a+n.getUint32(o.c+a*4,!0),l),j=k.b
if(l){s=A.m5(m,j,!0)
j=s.b
n=j+s.a
l=m.length
if(n<l){if(!(n<l))return A.a(m,n)
l=m[n]!==0}else l=!0
if(l)throw A.c(B.cr)
return B.P.bp(A.v(m,j,n))}r=k.a
l=j+r*2
if(l+2>m.length||n.getUint16(l,!0)!==0)throw A.c(B.bS)
q=J.cA(r,t.S)
for(p=0;p<r;++p)q[p]=n.getUint16(j+p*2,!0)
return A.bu(q,0,null)},
$S:18}
A.aa.prototype={}
A.a9.prototype={}
A.hs.prototype={}
A.cj.prototype={
gk(a){return this.c}}
A.jb.prototype={
fB(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a,c=d.length,b=!0
if(c>=52)if(A.jV(d,0,A.jW("7f454c46"))){if(5>=c)return A.a(d,5)
if(d[5]===1){if(6>=c)return A.a(d,6)
b=d[6]!==1}}if(b)e.ai()
if(4>=c)return A.a(d,4)
s=d[4]
if(s!==1&&s!==2)e.ai()
e.d!==$&&A.nX()
d=e.d=s===2
if(c<(d?64:52)||e.ar(16)!==3||e.H(20)!==1)e.ai()
r=e.ar(18)
c=e.c
if(c==="arm64-v8a")b=!d||r!==183
else b=!1
if(!b){if(c==="armeabi-v7a")b=d||r!==40
else b=!1
b=b||!B.b.W(A.j(["arm64-v8a","armeabi-v7a"],t.s),c)}else b=!0
if(b)throw A.c(A.bj("unsupportedApk","Native ABI mismatch: "+c))
q=d?e.bv(32):e.H(28)
p=e.ar(d?54:42)
o=e.ar(d?56:44)
if(p!==(d?56:32)||o===0||o>128)e.ai()
e.ac(q,p*o)
for(c=e.b,b=e.e,n=0;n<o;++n){m=q+n*p
e.ac(m,4)
l=c.getUint32(m,!0)
if(d)k=e.bv(m+8)
else{j=m+4
e.ac(j,4)
k=c.getUint32(j,!0)}if(d)i=e.bv(m+16)
else{j=m+8
e.ac(j,4)
i=c.getUint32(j,!0)}if(d)h=e.bv(m+32)
else{j=m+16
e.ac(j,4)
h=c.getUint32(j,!0)}if(d)g=e.bv(m+40)
else{j=m+20
e.ac(j,4)
g=c.getUint32(j,!0)}j=m+(d?4:24)
e.ac(j,4)
f=c.getUint32(j,!0)
j=l===1
if(!j&&l!==4)continue
e.ac(k,h)
if(j){if(h>g)e.ai()
B.b.n(b,new A.e6([k,i,h,f]))}else e.hu(k,h)}if(b.length===0)e.ai()},
ai(){return A.f(A.bj("invalidApk","Invalid ELF: "+this.c))},
ac(a,b){var s=!0
s=this.a.length
s=a>s||b>s-a
if(s)this.ai()},
ar(a){this.ac(a,2)
return this.b.getUint16(a,!0)},
H(a){this.ac(a,4)
return this.b.getUint32(a,!0)},
bv(a){var s=this.H(a),r=this.H(a+4)
if(r>2097151)this.ai()
return r*4294967296+s},
hu(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a+b
for(s=f.b,r=f.a,q=r.length,p=a;p<e;p=i){if(e-p<12)f.ai()
f.ac(p,4)
o=s.getUint32(p,!0)
n=p+4
f.ac(n,4)
m=s.getUint32(n,!0)
n=p+8
f.ac(n,4)
l=s.getUint32(n,!0)
k=p+12
j=k+B.a.p(o+3,4)*4
i=j+B.a.p(m+3,4)*4
if(i>e||i<=p)f.ai()
if(l===3&&o===4&&A.jV(r,k,A.jW("474e5500"))){if(m===0||m>64)f.ai()
n=new Uint8Array(r.subarray(j,A.ln(j,j+m,q)))
h=A.aS(n)
g=new A.aJ(n,h.h("m(w.E)").a(new A.jc()),h.h("aJ<w.E,m>")).bX(0)
n=f.f
if(n.length!==0&&n!==g)f.ai()
f.f=g}}},
iv(a,b){return B.b.eH(this.e,new A.jd(a,b))}}
A.jc.prototype={
$1(a){return B.h.da(B.a.ad(A.P(a),16),2,"0")},
$S:18}
A.jd.prototype={
$1(a){var s=this.a,r=t.fC.a(a).a,q=r[0]
return s>=q&&s+this.b<=q+r[2]&&(r[3]&1)!==0&&r[1]+s-q===s},
$S:32}
A.hi.prototype={}
A.kn.prototype={
$1(a){return t.v.a(a).geY()},
$S:6}
A.ko.prototype={
$1(a){return B.h.bA(t.v.a(a).a,16)},
$S:34}
A.ks.prototype={
$1(a){return t.v.a(a).geY()},
$S:6}
A.k4.prototype={
$1(a){var s,r
t.v.a(a)
s=this.a.a
r=this.b.u(0,a)
r.toString
return!A.rP(s,a,r)},
$S:6}
A.k5.prototype={
$2(a,b){var s=t.v
return B.a.J(s.a(a).c,s.a(b).c)},
$S:15}
A.j1.prototype={}
A.j2.prototype={
$2(a,b){var s=t.x
return B.a.J(s.a(a).c,s.a(b).c)},
$S:36}
A.j3.prototype={
$1(a){return t.x.a(a).a.toUpperCase()==="PACKAGES"},
$S:37}
A.j4.prototype={
$2(a,b){var s=t.v
return B.a.J(s.a(a).c,s.a(b).c)},
$S:15}
A.aO.prototype={
gk(a){return this.d}}
A.aN.prototype={
geY(){var s=this.a.toUpperCase()
return B.h.aM(s,"PACKAGES/LEVELS/")&&B.h.bc(s,".RTON")&&!B.h.W(B.h.bA(s,16),"/")}}
A.d4.prototype={
bh(){var s,r,q,p,o=this.b,n=o.a.ad(0,16)
o=o.b.ad(0,16)
s=this.a
r=s.b.ad(0,16)
q=s.c.ad(0,16)
s=s.d.ad(0,16)
p=t.bB.h("as.S").a(this.c)
return A.f9(["version",1,"n",n,"e",o,"d",r,"p",q,"q",s,"certificateDer",B.as.gcW().F(p)],t.N,t.K)}}
A.ht.prototype={
$1(a){var s,r=this.a.u(0,a),q=!0
if(typeof r=="string"){s=r.length
if(s!==0)if(s<=1024){q=A.bs("^[0-9a-fA-F]+$",!0)
q=!q.b.test(r)}}if(q)throw A.c(B.cu)
return A.mV(r,16)},
$S:38}
A.fH.prototype={
eN(){var s,r,q,p=A.j([],t.gn),o=this.d
for(s=this.e,r=this.a;o<s;){q=A.nt(r,o,s)
B.b.n(p,q)
o=q.e}return p}}
A.kv.prototype={
$1(a){var s,r,q=this,p=A.i0(),o=a.length,n=A.C(A.j([A.j([165],t.t),A.ac(o)],t.q))
p.ae(n,0,n.length)
p.ae(a,0,o)
s=new Uint8Array(32)
p.bR(s,0)
q.b.ae(s,0,32)
o=q.a.a+=o
r=q.d
o=r===0?1:o/r
q.c.$2(o,"\u8ba1\u7b97 APK \u7b7e\u540d\u6458\u8981")},
$S:39}
A.d6.prototype={}
A.d5.prototype={
j(a){return"ApkStorageException(location: "+this.a+", required: "+this.b+", available: "+A.y(this.c)+")"}}
A.cu.prototype={
j(a){return"ApkStorageAccessException("+this.b+", browser-opfs, OS null)"}}
A.d2.prototype={
aC(a){var s=0,r=A.K(t.S),q,p=this
var $async$aC=A.L(function(b,c){if(b===1)return A.H(c,r)
for(;;)switch(s){case 0:q=A.P(p.a.size)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$aC,r)},
b0(a,b){var s=0,r=A.K(t.p),q,p=this,o,n,m,l,k,j,i,h,g,f
var $async$b0=A.L(function(c,d){if(c===1)return A.H(d,r)
for(;;)switch(s){case 0:if(a<0||b<0||a>A.P(p.a.size))throw A.c(B.a5)
o=p.a
n=Math.min(b,A.P(o.size)-a)
m=new Uint8Array(n)
l=t.h,k=0
case 3:if(!(k<n)){s=5
break}j=Math.min(1048576,n-k)
i=a+k
s=6
return A.l(A.Q(A.q(A.q(o.slice(i,i+j)).arrayBuffer()),l),$async$b0)
case 6:h=d
g=new Uint8Array(h,0)
if(g.length!==j)throw A.c(B.aU)
f=k+j
B.c.G(m,k,f,g)
case 4:k=f
s=3
break
case 5:q=m
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$b0,r)},
$ikF:1}
A.d3.prototype={
aC(a){var s=0,r=A.K(t.S),q,p=this
var $async$aC=A.L(function(b,c){if(b===1)return A.H(c,r)
for(;;)switch(s){case 0:q=A.P(p.a.getSize())
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$aC,r)},
b0(a,b){var s=0,r=A.K(t.p),q,p=this,o,n,m,l,k
var $async$b0=A.L(function(c,d){if(c===1)return A.H(d,r)
for(;;)switch(s){case 0:if(a<0||b<0)throw A.c(B.a5)
o=p.a
n=Math.min(b,Math.max(0,A.P(o.getSize())-a))
m=new Uint8Array(n)
for(l=0;l<n;){k=A.P(o.read(A.v(m,l,Math.min(l+1048576,n)),{at:a+l}))
if(k<=0)throw A.c(B.bJ)
l+=k}q=m
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$b0,r)},
aJ(a,b){var s=0,r=A.K(t.H),q=this,p,o,n,m
var $async$aJ=A.L(function(c,d){if(c===1)return A.H(d,r)
for(;;)switch(s){case 0:if(a<0)throw A.c(B.bz)
for(p=b.length,o=q.a,n=0;n<p;){m=A.P(o.write(A.v(b,n,Math.min(n+1048576,p)),{at:a+n}))
if(m<=0)throw A.c(A.aq("OPFS write made no progress"))
n+=m}return A.I(null,r)}})
return A.J($async$aJ,r)},
bi(a,b){var s=0,r=A.K(t.H),q,p=this
var $async$bi=A.L(function(c,d){if(c===1)return A.H(d,r)
for(;;)switch(s){case 0:q=p.a.truncate(b)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$bi,r)},
R(){var s=0,r=A.K(t.H),q,p=this
var $async$R=A.L(function(a,b){if(a===1)return A.H(b,r)
for(;;)switch(s){case 0:q=p.a.flush()
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$R,r)},
a3(){var s=0,r=A.K(t.H),q,p=this
var $async$a3=A.L(function(a,b){if(a===1)return A.H(b,r)
for(;;)switch(s){case 0:if(p.b){s=1
break}p.b=!0
p.a.close()
case 1:return A.I(q,r)}})
return A.J($async$a3,r)},
$ikF:1,
$ioJ:1}
A.dX.prototype={
bh(){return A.f9(["source",this.a,"nextIndex",this.b],t.N,t.K)}}
A.ex.prototype={}
A.aF.prototype={}
A.jR.prototype={
$1(a){return A.P(a)===0},
$S:5}
A.cR.prototype={}
A.ew.prototype={
aU(a){var s=0,r=A.K(t.fF),q,p=this,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aU=A.L(function(b,c){if(b===1)return A.H(c,r)
for(;;)switch(s){case 0:f=p.a
e=a.w
s=3
return A.l(A.aE(f,e,30),$async$aU)
case 3:d=c
if(A.i(d,0,null).getUint32(0,!0)!==67324752||A.i(d,0,null).getUint16(8,!0)!==a.e||A.i(d,0,null).getUint16(6,!0)!==a.x)throw A.c(A.t("ZIP local header mismatch: "+a.a,null,null))
o=A.i(d,0,null).getUint16(26,!0)
e+=30
s=4
return A.l(A.aE(f,e,o+A.i(d,0,null).getUint16(28,!0)),$async$aU)
case 4:n=c
m=a.r
if(o!==m.length||!A.rO(A.v(n,0,o),m))throw A.c(A.t("ZIP local name mismatch: "+a.a,null,null))
A.ng(A.v(n,o,null))
if(A.i(d,0,null).getUint32(18,!0)===4294967295||A.i(d,0,null).getUint32(22,!0)===4294967295)throw A.c(B.c6)
m=n.length
l=e+m
e=a.c
k=l+e
j=p.b.f
if(k>j)throw A.c(B.c3)
s=(a.x&8)!==0?5:7
break
case 5:s=8
return A.l(A.aE(f,k,Math.min(16,j-k)),$async$aU)
case 8:i=c
f=new A.hu(i,a)
h=i.length>=16&&A.i(i,0,null).getUint32(0,!0)===134695760&&f.$1(4)
if(!h&&!f.$1(0))throw A.c(A.t("ZIP data descriptor mismatch: "+a.a,null,null))
k+=h?16:12
s=6
break
case 7:if(A.i(d,0,null).getUint32(14,!0)!==a.d||A.i(d,0,null).getUint32(18,!0)!==e||A.i(d,0,null).getUint32(22,!0)!==a.b)throw A.c(A.t("ZIP local size or CRC mismatch: "+a.a,null,null))
case 6:f=30+m
g=new Uint8Array(f)
B.c.G(g,0,30,d)
B.c.G(g,30,f,n)
q=new A.cR(g,l,k)
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$aU,r)},
al(a,b){var s=0,r=A.K(t.p),q,p=this,o,n,m,l,k,j,i,h,g
var $async$al=A.L(function(c,d){if(c===1)return A.H(d,r)
for(;;)switch(s){case 0:i=p.d.u(0,a)
if(i==null)throw A.c(A.t("APK entry not found: "+a,null,null))
if(i.b>b||i.c>b+1048576)throw A.c(A.t("APK entry exceeds the read limit: "+a,null,null))
h=A
g=p.a
s=4
return A.l(p.aU(i),$async$al)
case 4:s=3
return A.l(h.aE(g,d.b,i.c),$async$al)
case 3:o=d
n=i.e
if(n===0)m=o
else if(n===8){n=i.b
l=Math.min(n,32768)
k=new A.fE(n,new Uint8Array(l),B.l)
n=A.dp(o,B.l,null,null)
j=new A.eU(n,k,!0)
j.e8()
if(!j.f)throw A.c(A.t("Truncated deflate entry: "+a,null,null))
m=k.aK()}else throw A.c(A.t("Unsupported ZIP compression: "+n,null,null))
if(m.length!==i.b||A.lA(m,0)!==i.d)throw A.c(A.t("APK entry size or CRC mismatch: "+a,null,null))
q=m
s=1
break
case 1:return A.I(q,r)}})
return A.J($async$al,r)},
iP(a){return this.al(a,67108864)},
ap(a,b,c,d){return this.iT(a,t.Y.a(b),c,t.dI.a(d))},
iT(a2,a3,a4,a5){var s=0,r=A.K(t.H),q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$ap=A.L(function(a6,a7){if(a6===1)return A.H(a7,r)
for(;;)switch(s){case 0:a1={}
if(a2===q.a)throw A.c(A.D("APK rewrite requires a separate output file",null))
p=A.p7(t.N,t.p)
p.aX(0,a3)
for(o=A.p(p),n=new A.bp(p,p.r,p.e,o.h("bp<1>")),m=t.s;n.q();){l=n.d
if(l.length===0||B.h.W(l,"\x00")||B.h.aM(l,"/")||B.h.W(l,"\\")||B.b.W(A.j(l.split("/"),m),".."))throw A.c(A.t("Invalid replacement APK path: "+l,null,null))
if(B.ak.W(0,l)||A.nM(l))throw A.c(A.t("Conflicting APK replacement: "+l,null,null))
l=p.u(0,l).length
if(l>=4294967295)A.f(B.a4)}k=A.j([],t.a)
a1.a=a1.b=0
n=q.c
m=t.S
l=B.b.bf(n,0,new A.hv(),m)
j=new A.dx(p,o.h("dx<2>")).bf(0,0,new A.hw(),m)
s=2
return A.l(a2.bi(0,0),$async$ap)
case 2:i=new A.hA(a1,q,a4,a2,new A.hz(a1,a5,l+j),k)
h=A.j(n.slice(0),A.V(n))
B.b.bj(h,new A.hx())
n=h.length,g=0,f=0
case 3:if(!(f<h.length)){s=5
break}e=h[f]
s=6
return A.l(q.aU(e),$async$ap)
case 6:d=a7
if(e.w<g)throw A.c(B.bD)
g=d.c
l=e.a
if(B.ak.W(0,l)||A.nM(l)){a1.a=a1.a+e.c
s=4
break}c=p.f6(0,l)
if(c!=null)a1.a=a1.a+e.c
s=7
return A.l(i.$4(e,l,c,d),$async$ap)
case 7:case 4:h.length===n||(0,A.aT)(h),++f
s=3
break
case 5:o=new A.ap(p,o.h("ap<1,2>")).gC(0)
case 8:if(!o.q()){s=9
break}c=o.d
s=10
return A.l(i.$4(null,c.a,c.b,null),$async$ap)
case 10:s=8
break
case 9:if(k.length>=65535)throw A.c(B.bh)
b=a1.b
if(B.b.bf(k,0,new A.hy(),m)>67108864)throw A.c(B.bc)
o=k.length,f=0
case 11:if(!(f<k.length)){s=13
break}a=k[f]
s=14
return A.l(a2.aJ(a1.b,a),$async$ap)
case 14:a1.b=a1.b+a.length
case 12:k.length===o||(0,A.aT)(k),++f
s=11
break
case 13:a0=new Uint8Array(A.S(q.b.e))
o=k.length
n=A.i(a0,0,null)
n.$flags&2&&A.b(n,10)
n.setUint16(8,o,!0)
o=k.length
n=A.i(a0,0,null)
n.$flags&2&&A.b(n,10)
n.setUint16(10,o,!0)
o=a1.b
n=A.i(a0,0,null)
n.$flags&2&&A.b(n,11)
n.setUint32(12,o-b,!0)
o=A.i(a0,0,null)
o.$flags&2&&A.b(o,11)
o.setUint32(16,b,!0)
o=a1.b
n=a0.length
A.lu(o+n)
s=15
return A.l(a2.aJ(o,a0),$async$ap)
case 15:s=16
return A.l(a2.bi(0,a1.b+n),$async$ap)
case 16:s=17
return A.l(a2.R(),$async$ap)
case 17:a5.$2(1,"APK \u91cd\u5efa\u5b8c\u6210")
return A.I(null,r)}})
return A.J($async$ap,r)}}
A.hu.prototype={
$1(a){var s,r=this.a
if(r.length>=a+12){s=this.b
r=A.i(r,0,null).getUint32(a,!0)===s.d&&A.i(r,0,null).getUint32(a+4,!0)===s.c&&A.i(r,0,null).getUint32(a+8,!0)===s.b}else r=!1
return r},
$S:5}
A.hv.prototype={
$2(a,b){return A.P(a)+t.I.a(b).c},
$S:41}
A.hw.prototype={
$2(a,b){return A.P(a)+t.p.a(b).length},
$S:14}
A.hz.prototype={
$0(){var s=this.c
s=s===0?1:Math.min(1,this.a.a/s)
s=this.b.$2(s,"\u91cd\u5efa APK")
return s},
$S:0}
A.hA.prototype={
$4(a8,a9,b0,b1){var s=0,r=A.K(t.H),q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$4=A.L(function(b2,b3){if(b2===1)return A.H(b3,r)
for(;;)switch(s){case 0:A.cW(q.c)
p=a8==null
o=p?null:a8.r
if(o==null)o=new Uint8Array(A.S(B.m.F(a9)))
n=b0==null
m=n?null:b0.length
if(m==null)m=a8.b
l=n?null:b0.length
if(l==null)l=a8.c
n=!n
k=n?A.lA(b0,0):a8.d
j=n?0:a8.e
i=p?null:a8.x
if(i==null)i=2048
h=i&(n?4294967281:4294967287)
if(b1==null)g=new Uint8Array(0)
else g=A.rl(A.v(b1.a,30+o.length,null))
f=B.h.aM(a9,"lib/")&&B.h.bc(a9,".so")?16384:4
if(j===0&&B.a.v(q.a.b+30+o.length+g.length,f)!==0){i=g.length
e=B.a.v(f-B.a.v(q.a.b+30+o.length+i+6,f),f)
d=new Uint8Array(i+6+e)
B.c.G(d,0,i,g)
c=A.i(d,0,null)
c.$flags&2&&A.b(c,10)
c.setUint16(i,55605,!0)
c=A.i(d,0,null)
c.$flags&2&&A.b(c,10)
c.setUint16(i+2,2+e,!0)
c=A.i(d,0,null)
c.$flags&2&&A.b(c,10)
c.setUint16(i+4,f,!0)
g=d}i=o.length
if(i>65535||g.length>65535)throw A.c(B.cq)
c=q.a
b=g.length
A.lu(c.b+30+i+b+l)
a=30+i
a0=a+b
a1=new Uint8Array(a0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,11)
a2.setUint32(0,67324752,!0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,10)
a2.setUint16(4,20,!0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,10)
a2.setUint16(6,h,!0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,10)
a2.setUint16(8,j,!0)
if(!p)B.c.E(a1,10,14,a8.f,12)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,11)
a2.setUint32(14,k,!0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,11)
a2.setUint32(18,l,!0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,11)
a2.setUint32(22,m,!0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,10)
a2.setUint16(26,i,!0)
a2=A.i(a1,0,null)
a2.$flags&2&&A.b(a2,10)
a2.setUint16(28,b,!0)
B.c.G(a1,30,a,o)
B.c.G(a1,a,a0,g)
a3=c.b
a=q.d
s=2
return A.l(a.aJ(a3,a1),$async$$4)
case 2:c.b+=a0
b=q.e,a0=q.b.a,a4=0
case 3:if(!(a4<l)){s=5
break}a5=Math.min(1048576,l-a4)
s=n?6:8
break
case 6:b3=A.v(b0,a4,a4+a5)
s=7
break
case 8:s=9
return A.l(A.aE(a0,b1.b+a4,a5),$async$$4)
case 9:case 7:a6=b3
s=10
return A.l(a.aJ(c.b,a6),$async$$4)
case 10:c.b+=a5
c.a+=a5
b.$0()
case 4:a4+=1048576
s=3
break
case 5:if(p)a7=new Uint8Array(46+i)
else a7=new Uint8Array(A.S(a8.f))
n=A.i(a7,0,null)
n.$flags&2&&A.b(n,11)
n.setUint32(0,33639248,!0)
if(p){p=A.i(a7,0,null)
p.$flags&2&&A.b(p,10)
p.setUint16(4,20,!0)
p=A.i(a7,0,null)
p.$flags&2&&A.b(p,10)
p.setUint16(28,i,!0)
B.c.G(a7,46,a7.length,o)}p=A.i(a7,0,null)
p.$flags&2&&A.b(p,10)
p.setUint16(6,20,!0)
p=A.i(a7,0,null)
p.$flags&2&&A.b(p,10)
p.setUint16(8,h,!0)
p=A.i(a7,0,null)
p.$flags&2&&A.b(p,10)
p.setUint16(10,j,!0)
p=A.i(a7,0,null)
p.$flags&2&&A.b(p,11)
p.setUint32(16,k,!0)
p=A.i(a7,0,null)
p.$flags&2&&A.b(p,11)
p.setUint32(20,l,!0)
p=A.i(a7,0,null)
p.$flags&2&&A.b(p,11)
p.setUint32(24,m,!0)
p=A.i(a7,0,null)
p.$flags&2&&A.b(p,11)
p.setUint32(42,a3,!0)
B.b.n(q.f,a7)
return A.I(null,r)}})
return A.J($async$$4,r)},
$S:43}
A.hx.prototype={
$2(a,b){var s=t.I
return B.a.J(s.a(a).w,s.a(b).w)},
$S:44}
A.hy.prototype={
$2(a,b){return A.P(a)+t.p.a(b).length},
$S:14}
A.fE.prototype={
bD(a){if(this.b+a>this.e)throw A.c(A.aq("Deflated APK entry exceeds its declared size"))},
I(a){this.bD(1)
this.ft(a)},
aS(a,b){t.L.a(a)
this.bD(b==null?a.length:b)
this.fu(a,b)},
af(a){return this.aS(a,null)},
bx(a){this.bD(a.gk(0))
this.fv(a)},
bw(a,b){this.bD(b)
this.fs(a,b)}}
A.ar.prototype={
j(a){var s=this.b
s=s==null?"":": "+s
return"ApkExportException("+this.a+s+")"}}
A.aG.prototype={
a_(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.aG){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gK(a){return A.mq(this.a)},
j(a){return A.bg(this.a)}}
A.bI.prototype={$ib3:1}
A.eR.prototype={
F(a){var s,r
t.L.a(a)
s=new A.bI()
r=this.aL(s).a
if(r.w)A.f(A.aq("Hash.add() called after close()."))
r.r=r.r+a.length
r.b4(a)
r.a3()
r=s.a
r.toString
return r}}
A.eS.prototype={
b4(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.L.a(a)
s=g.e
r=g.d
q=r.length
if(g.c==null)g.c=J.es(B.c.gN(r))
for(p=g.f,o=B.f===g.b,n=p.$flags|0,m=p.length,l=a.length,k=0;;s=0){j=s+l-k
if(j<q){B.c.E(r,s,j,a,k)
g.e=j
return}B.c.E(r,s,q,a,k)
k+=q-s
i=0
do{h=g.c.getUint32(i*4,o)
n&2&&A.b(p)
if(!(i<m))return A.a(p,i)
p[i]=h;++i}while(i<m)
g.dh(p)}},
a3(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w)return
i.w=!0
s=i.r
if(s>1125899906842623)A.f(A.bT("Hashing is unsupported for messages with more than 2^53 bits."))
r=i.d.byteLength
r=((s+1+8+r-1&-r)>>>0)-s
q=new Uint8Array(r)
if(0>=r)return A.a(q,0)
q[0]=128
p=s*8
o=r-8
n=J.es(B.c.gN(q))
m=B.a.p(p,4294967296)
l=p>>>0
s=i.b
r=n.$flags|0
k=B.f===s
j=o+4
if(s===B.x){r&2&&A.b(n,11)
n.setUint32(o,m,k)
n.setUint32(j,l,k)}else{r&2&&A.b(n,11)
n.setUint32(o,l,k)
n.setUint32(j,m,k)}i.b4(q)
s=i.a
r=i.fN()
if(s.a!=null)A.f(A.aq("add may only be called once."))
s.a=new A.aG(r)},
fN(){var s,r,q,p,o,n,m
if(this.b===$.lM())return J.hg(B.j.gN(this.gbQ()))
s=this.gbQ()
r=s.byteLength
q=new Uint8Array(r)
p=J.es(B.c.gN(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.b(p,11)
p.setUint32(n*4,m,!1)}return q},
$ib3:1}
A.fO.prototype={
aL(a){var s,r,q
t.E.a(a)
s=new Uint32Array(4)
r=new Uint8Array(64)
q=new Uint32Array(16)
s[0]=1732584193
s[1]=4023233417
s[2]=2562383102
s[3]=271733878
return new A.cP(new A.fP(s,a,B.f,r,q))}}
A.fP.prototype={
dh(a){var s,r,q,p,o,n={}
if(15>=a.length)return A.a(a,15)
s=this.y
n.a=s[3]
n.b=s[2]
n.c=s[1]
n.d=s[0]
n.e=n.f=0
r=new A.jz(n,a)
for(q=0;q<16;++q){p=n.c
n.f=(p&n.b|~p&n.a)>>>0
n.e=q
r.$1(q)}for(q=16;q<32;++q){p=n.a
n.f=(p&n.c|~p&n.b)>>>0
n.e=(5*q+1)%16
r.$1(q)}for(q=32;q<48;++q){n.f=(n.c^n.b^n.a)>>>0
n.e=(3*q+5)%16
r.$1(q)}for(q=48;q<64;++q){n.f=(n.b^(n.c|~n.a))>>>0
n.e=B.a.v(7*q,16)
r.$1(q)}p=n.d
o=s[0]
s.$flags&2&&A.b(s)
s[0]=p+o>>>0
s[1]=n.c+s[1]>>>0
s[2]=n.b+s[2]>>>0
s[3]=n.a+s[3]>>>0},
gbQ(){return this.y}}
A.jz.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=m.a
m.a=m.b
s=m.c
m.b=s
r=m.d
q=m.f
if(!(a<64))return A.a(B.ae,a)
p=B.ae[a]
o=this.b
n=m.e
if(!(n<o.length))return A.a(o,n)
m.c=s+A.tV((r+q>>>0)+(p+o[n]>>>0)>>>0,B.cP[a])>>>0
m.d=l},
$S:45}
A.fS.prototype={
aL(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(5)
r=new Uint32Array(80)
q=new Uint8Array(64)
p=new Uint32Array(16)
s[0]=1732584193
s[1]=4023233417
s[2]=2562383102
s[3]=271733878
s[4]=3285377520
return new A.cP(new A.fT(s,r,a,B.x,q,p))}}
A.fT.prototype={
dh(a){var s,r,q,p,o,n,m,l=this.y,k=l[0],j=l[1],i=l[2],h=l[3],g=l[4]
for(s=this.z,r=s.$flags|0,q=a.length,p=0;p<80;++p,g=h,h=i,i=m,j=k,k=n){if(p<16){if(!(p<q))return A.a(a,p)
o=a[p]
r&2&&A.b(s)
s[p]=o}else{o=s[p-3]^s[p-8]^s[p-14]^s[p-16]
r&2&&A.b(s)
s[p]=(o<<1|o>>>31)>>>0}n=(((k<<5|k>>>27)>>>0)+g>>>0)+s[p]>>>0
if(p<20)n=(n+((j&i|~j&h)>>>0)>>>0)+1518500249>>>0
else if(p<40)n=(n+((j^i^h)>>>0)>>>0)+1859775393>>>0
else n=p<60?(n+((j&i|j&h|i&h)>>>0)>>>0)+2400959708>>>0:(n+((j^i^h)>>>0)>>>0)+3395469782>>>0
m=(j<<30|j>>>2)>>>0}s=l[0]
l.$flags&2&&A.b(l)
l[0]=k+s>>>0
l[1]=j+l[1]>>>0
l[2]=i+l[2]>>>0
l[3]=h+l[3]>>>0
l[4]=g+l[4]>>>0},
gbQ(){return this.y}}
A.fU.prototype={
aL(a){var s,r,q
t.E.a(a)
s=new Uint32Array(A.S(A.j([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
return new A.cP(new A.fV(s,r,a,B.x,q,new Uint32Array(16)))}}
A.fW.prototype={
dh(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
for(s=this.z,r=a0.length,q=s.$flags|0,p=0;p<16;++p){if(!(p<r))return A.a(a0,p)
o=a0[p]
q&2&&A.b(s)
s[p]=o}for(p=16;p<64;++p){r=s[p-2]
o=s[p-7]
n=s[p-15]
m=s[p-16]
q&2&&A.b(s)
s[p]=((((r>>>17|r<<15)^(r>>>19|r<<13)^r>>>10)>>>0)+o>>>0)+((((n>>>7|n<<25)^(n>>>18|n<<14)^n>>>3)>>>0)+m>>>0)>>>0}r=this.y
q=r.length
if(0>=q)return A.a(r,0)
l=r[0]
if(1>=q)return A.a(r,1)
k=r[1]
if(2>=q)return A.a(r,2)
j=r[2]
if(3>=q)return A.a(r,3)
i=r[3]
if(4>=q)return A.a(r,4)
h=r[4]
if(5>=q)return A.a(r,5)
g=r[5]
if(6>=q)return A.a(r,6)
f=r[6]
if(7>=q)return A.a(r,7)
e=r[7]
for(d=l,p=0;p<64;++p,e=f,f=g,g=h,h=b,i=j,j=k,k=d,d=a){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.d_[p]+s[p]>>>0)>>>0)>>>0
b=i+c>>>0
a=c+((((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))>>>0)+((d&k^d&j^k&j)>>>0)>>>0)>>>0}r.$flags&2&&A.b(r)
r[0]=d+l>>>0
r[1]=k+r[1]>>>0
r[2]=j+r[2]>>>0
r[3]=i+r[3]>>>0
r[4]=h+r[4]>>>0
r[5]=g+r[5]>>>0
r[6]=f+r[6]>>>0
r[7]=e+r[7]>>>0}}
A.fV.prototype={
gbQ(){return this.y}}
A.bG.prototype={$ib7:1}
A.b7.prototype={}
A.c8.prototype={}
A.cJ.prototype={$ib7:1}
A.dI.prototype={}
A.dJ.prototype={}
A.ca.prototype={$ihC:1}
A.bb.prototype={
a_(a,b){var s
if(b==null)return!1
if(b instanceof A.bb){if(b.b.a_(0,this.b))s=b.a.J(0,this.a)===0
else s=!1
return s}return!1},
gK(a){return this.a.gK(0)+this.b.gK(0)}}
A.bO.prototype={
a_(a,b){var s
if(b==null)return!1
if(b instanceof A.bO){s=b.a.J(0,this.a)
return s===0&&b.b.a_(0,this.b)}return!1},
gK(a){return this.a.gK(0)+this.b.gK(0)}}
A.fl.prototype={
j(a){return A.hJ(this.a,"[","]")},
a_(a,b){var s,r,q,p,o,n
if(b==null)return!1
if(!(b instanceof A.fl))return!1
s=b.a
r=s.length
q=this.a
p=q.length
if(r!==p)return!1
for(o=0;o<p;++o){n=q[o]
if(!(o<r))return A.a(s,o)
if(n!==s[o])return!1}return!0},
gK(a){return A.dH(this.a)}}
A.fh.prototype={
gaZ(){var s=this.a.gaZ(),r=this.c
r===$&&A.d()
if(r)return s-10
else return s},
gaH(){var s=this.a.gaH(),r=this.c
r===$&&A.d()
if(r)return s
else return s-10},
bt(a,b,c,d,e){var s=this.c
s===$&&A.d()
if(s)return this.h7(a,b,c,d,e)
else return this.fY(a,b,c,d,e)},
h7(a,b,c,d,e){var s,r,q,p,o,n,m,l=this
if(c>l.gaZ())throw A.c(A.D("Input data too large",null))
s=l.a
r=s.gaZ()
q=new Uint8Array(r)
p=r-c-1
o=l.d
o===$&&A.d()
if(o){if(0>=r)return A.a(q,0)
q[0]=1
B.c.M(q,1,p,255)}else{if(0>=r)return A.a(q,0)
q[0]=2
o=l.b
o===$&&A.d()
n=p-1
if(n>1048576)A.f(A.D("Fortuna PRNG cannot generate more than 1MB of random data per invocation",null))
o=o.b
o===$&&A.d()
B.c.G(q,1,p,o.bZ(n))
for(m=1;m<p;++m)while(q[m]===0){o=l.b.b
o===$&&A.d()
q[m]=o.c_()}}if(!(p>=0))return A.a(q,p)
q[p]=0
B.c.G(q,p+1,r,B.c.b2(a,b))
return s.bt(q,0,r,d,e)},
fY(a,b,c,d,e){var s,r,q,p,o,n=null,m=this.a,l=m.gaZ(),k=new Uint8Array(l)
k=B.c.aE(k,0,m.bt(a,b,c,k,0))
l=k.length
if(l<this.gaH())throw A.c(A.D("Block truncated",n))
if(0>=l)return A.a(k,0)
s=k[0]
r=this.d
r===$&&A.d()
if(r&&s!==2)throw A.c(A.D("Unsupported block type for private key: "+s,n))
if(!r&&s!==1)throw A.c(A.D("Unsupported block type for public key: "+s,n))
if(l!==m.gaH())throw A.c(A.D("Block size is incorrect: "+l,n))
for(m=s===1,q=1;q<l;++q){p=k[q]
if(p===0)break
if(m&&p!==255)throw A.c(A.D("Incorrect block padding",n))}++q
if(q>l||q<10)throw A.c(A.D("No data found in block, only padding",n))
o=l-q
B.c.G(d,e,e+o,B.c.b2(k,q))
return o}}
A.fk.prototype={
gaZ(){var s,r,q=this.b
if(q==null)throw A.c(A.aq("Input block size cannot be calculated until init() called"))
s=q.a.gA(0)
q=this.a
q===$&&A.d()
r=s+7
if(q)return B.a.p(r,8)-1
else return B.a.p(r,8)},
gaH(){var s,r,q=this.b
if(q==null)throw A.c(A.aq("Output block size cannot be calculated until init() called"))
s=q.a.gA(0)
q=this.a
q===$&&A.d()
r=s+7
if(q)return B.a.p(r,8)
else return B.a.p(r,8)-1},
bt(a,b,c,d,e){var s,r=this,q=a.length,p=b+c
if(q<p)A.f(A.b_(b,"inpOff","Not enough data for RSA cipher (length="+c+", available="+q+")"))
if(r.gaZ()+1<c)A.f(A.b_(c,"len","Too large for maximum RSA cipher input block size ("+r.gaZ()+")"))
s=A.ts(1,B.c.aE(a,b,p))
if(s.J(0,r.b.a)>=0)A.f(A.D("Input block too large for RSA key size",null))
return r.fV(r.hG(s),d,e)},
fV(a,b,c){var s,r,q=this,p=A.tv(a),o=q.a
o===$&&A.d()
if(o){o=p.length
if(0>=o)return A.a(p,0)
if(p[0]===0&&o>q.gaH()){s=o-1
B.c.G(b,c,c+s,B.c.b2(p,1))
return s}if(o<q.gaH()){s=q.gaH()
r=c+s
B.c.G(b,r-o,r,p)
return s}}else{o=p.length
if(0>=o)return A.a(p,0)
if(p[0]===0){s=o-1
B.c.G(b,c,c+s,B.c.b2(p,1))
return s}}B.c.au(b,c,p)
return p.length},
hG(a){var s,r,q,p,o,n,m=this,l=m.b
if(l instanceof A.bb){s=l.c
r=a.c2(0,s)
q=m.c
q===$&&A.d()
p=r.d9(0,q,s)
l=l.d
q=a.c2(0,l)
r=m.d
r===$&&A.d()
o=q.d9(0,r,l)
n=p.a8(0,o)
r=m.e
r===$&&A.d()
return n.a0(0,r).v(0,s).a0(0,l).D(0,o)}else return a.d9(0,l.b,l.a)}}
A.eu.prototype={
bn(a){return(B.k[a&255]&255|(B.k[a>>>8&255]&255)<<8|(B.k[a>>>16&255]&255)<<16|B.k[a>>>24&255]<<24)>>>0},
bs(a,b){var s,r=this
t.gA.a(b)
r.c=!0
r.b=t.f.a(r.fh(!0,b))
s=t.S
if(r.c)r.d=A.kS(B.k,!0,s)
else r.d=A.kS(B.u,!0,s)},
fh(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=a1.a
a===$&&A.d()
s=a.length
if(s<16||s>32||(s&7)!==0)throw A.c(A.D("Key length not 128/192/256 bits.",null))
r=s>>>2
q=r+6
b.a=q
p=q+1
o=J.cA(p,t.L)
for(q=t.S,n=0;n<p;++n)o[n]=A.cG(4,0,!1,q)
switch(r){case 4:m=A.W(a,0,B.f)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.W(a,4,B.f)
B.b.i(l,1,k)
j=A.W(a,8,B.f)
B.b.i(l,2,j)
i=A.W(a,12,B.f)
B.b.i(l,3,i)
for(n=1;n<=10;++n){m=(m^b.bn((i>>>8|(i&$.a8[24])<<24)>>>0)^B.cS[n-1])>>>0
if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,m)
k=(k^m)>>>0
B.b.i(a,1,k)
j=(j^k)>>>0
B.b.i(a,2,j)
i=(i^j)>>>0
B.b.i(a,3,i)}break
case 6:m=A.W(a,0,B.f)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.W(a,4,B.f)
B.b.i(l,1,k)
j=A.W(a,8,B.f)
B.b.i(l,2,j)
i=A.W(a,12,B.f)
B.b.i(l,3,i)
h=A.W(a,16,B.f)
g=A.W(a,20,B.f)
for(n=1,f=1;;){if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,h)
B.b.i(a,1,g)
e=f<<1
m=(m^b.bn((g>>>8|(g&$.a8[24])<<24)>>>0)^f)>>>0
B.b.i(a,2,m)
k=(k^m)>>>0
B.b.i(a,3,k)
j=(j^k)>>>0
a=n+1
if(!(a<q))return A.a(o,a)
a=o[a]
B.b.i(a,0,j)
i=(i^j)>>>0
B.b.i(a,1,i)
h=(h^i)>>>0
B.b.i(a,2,h)
g=(g^h)>>>0
B.b.i(a,3,g)
f=e<<1
m=(m^b.bn((g>>>8|(g&$.a8[24])<<24)>>>0)^e)>>>0
a=n+2
if(!(a<q))return A.a(o,a)
a=o[a]
B.b.i(a,0,m)
k=(k^m)>>>0
B.b.i(a,1,k)
j=(j^k)>>>0
B.b.i(a,2,j)
i=(i^j)>>>0
B.b.i(a,3,i)
n+=3
if(n>=13)break
h=(h^i)>>>0
g=(g^h)>>>0}break
case 8:m=A.W(a,0,B.f)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.W(a,4,B.f)
B.b.i(l,1,k)
j=A.W(a,8,B.f)
B.b.i(l,2,j)
i=A.W(a,12,B.f)
B.b.i(l,3,i)
h=A.W(a,16,B.f)
if(1>=q)return A.a(o,1)
l=o[1]
B.b.i(l,0,h)
g=A.W(a,20,B.f)
B.b.i(l,1,g)
d=A.W(a,24,B.f)
B.b.i(l,2,d)
c=A.W(a,28,B.f)
B.b.i(l,3,c)
for(n=2,f=1;;f=e){e=f<<1
m=(m^b.bn((c>>>8|(c&$.a8[24])<<24)>>>0)^f)>>>0
if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,m)
k=(k^m)>>>0
B.b.i(a,1,k)
j=(j^k)>>>0
B.b.i(a,2,j)
i=(i^j)>>>0
B.b.i(a,3,i);++n
if(n>=15)break
h=(h^b.bn(i))>>>0
if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,h)
g=(g^h)>>>0
B.b.i(a,1,g)
d=(d^g)>>>0
B.b.i(a,2,d)
c=(c^d)>>>0
B.b.i(a,3,c);++n}break
default:throw A.c(A.aq("Should never get here"))}return o},
h8(b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
t.f.a(b6)
s=A.W(b2,b3,B.f)
r=A.W(b2,b3+4,B.f)
q=A.W(b2,b3+8,B.f)
p=A.W(b2,b3+12,B.f)
o=b6.length
if(0>=o)return A.a(b6,0)
n=b6[0]
m=s^n[0]
l=r^n[1]
k=q^n[2]
j=p^n[3]
for(n=this.a-1,i=1;i<n;){h=B.e[m&255]
g=B.e[l>>>8&255]
f=$.a8[8]
e=B.e[k>>>16&255]
d=$.a8[16]
c=B.e[j>>>24&255]
b=$.a8[24]
if(!(i<o))return A.a(b6,i)
a=b6[i]
a0=h^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^a[0]
c=B.e[l&255]
e=B.e[k>>>8&255]
g=B.e[j>>>16&255]
h=B.e[m>>>24&255]
a1=c^(e>>>24|(e&f)<<8)^(g>>>16|(g&d)<<16)^(h>>>8|(h&b)<<24)^a[1]
h=B.e[k&255]
g=B.e[j>>>8&255]
e=B.e[m>>>16&255]
c=B.e[l>>>24&255]
a2=h^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^a[2]
c=B.e[j&255]
m=B.e[m>>>8&255]
l=B.e[l>>>16&255]
k=B.e[k>>>24&255];++i
j=c^(m>>>24|(m&f)<<8)^(l>>>16|(l&d)<<16)^(k>>>8|(k&b)<<24)^a[3]
a=B.e[a0&255]
k=B.e[a1>>>8&255]
l=B.e[a2>>>16&255]
m=B.e[j>>>24&255]
if(!(i<o))return A.a(b6,i)
c=b6[i]
m=a^(k>>>24|(k&f)<<8)^(l>>>16|(l&d)<<16)^(m>>>8|(m&b)<<24)^c[0]
l=B.e[a1&255]
k=B.e[a2>>>8&255]
a=B.e[j>>>16&255]
e=B.e[a0>>>24&255]
l=l^(k>>>24|(k&f)<<8)^(a>>>16|(a&d)<<16)^(e>>>8|(e&b)<<24)^c[1]
e=B.e[a2&255]
a=B.e[j>>>8&255]
k=B.e[a0>>>16&255]
g=B.e[a1>>>24&255]
k=e^(a>>>24|(a&f)<<8)^(k>>>16|(k&d)<<16)^(g>>>8|(g&b)<<24)^c[2]
g=B.e[j&255]
a=B.e[a0>>>8&255]
e=B.e[a1>>>16&255]
h=B.e[a2>>>24&255];++i
j=g^(a>>>24|(a&f)<<8)^(e>>>16|(e&d)<<16)^(h>>>8|(h&b)<<24)^c[3]}o=B.e[m&255]
n=A.a1(B.e[l>>>8&255],24)
h=A.a1(B.e[k>>>16&255],16)
g=A.a1(B.e[j>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a0=o^n^h^g^b6[i][0]
g=B.e[l&255]
h=A.a1(B.e[k>>>8&255],24)
n=A.a1(B.e[j>>>16&255],16)
o=A.a1(B.e[m>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a1=g^h^n^o^b6[i][1]
o=B.e[k&255]
n=A.a1(B.e[j>>>8&255],24)
h=A.a1(B.e[m>>>16&255],16)
g=A.a1(B.e[l>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a2=o^n^h^g^b6[i][2]
g=B.e[j&255]
m=A.a1(B.e[m>>>8&255],24)
l=A.a1(B.e[l>>>16&255],16)
k=A.a1(B.e[k>>>24&255],8)
j=i+1
h=b6.length
if(!(i<h))return A.a(b6,i)
a3=g^m^l^k^b6[i][3]
k=B.k[a0&255]
l=B.k[a1>>>8&255]
m=this.d
g=a2>>>16&255
n=m.length
if(!(g<n))return A.a(m,g)
g=m[g]
o=a3>>>24&255
if(!(o<n))return A.a(m,o)
o=m[o]
if(!(j<h))return A.a(b6,j)
h=b6[j]
f=h[0]
e=a1&255
if(!(e<n))return A.a(m,e)
e=m[e]
d=B.k[a2>>>8&255]
c=B.k[a3>>>16&255]
b=a0>>>24&255
if(!(b<n))return A.a(m,b)
b=m[b]
a=h[1]
a4=a2&255
if(!(a4<n))return A.a(m,a4)
a4=m[a4]
a5=B.k[a3>>>8&255]
a6=B.k[a0>>>16&255]
a7=B.k[a1>>>24&255]
a8=h[2]
a9=a3&255
if(!(a9<n))return A.a(m,a9)
a9=m[a9]
b0=a0>>>8&255
if(!(b0<n))return A.a(m,b0)
b0=m[b0]
b1=a1>>>16&255
if(!(b1<n))return A.a(m,b1)
b1=m[b1]
m=B.k[a2>>>24&255]
h=h[3]
A.ct((k&255^(l&255)<<8^(g&255)<<16^o<<24^f)>>>0,b4,b5,B.f)
A.ct((e&255^(d&255)<<8^(c&255)<<16^b<<24^a)>>>0,b4,b5+4,B.f)
A.ct((a4&255^(a5&255)<<8^(a6&255)<<16^a7<<24^a8)>>>0,b4,b5+8,B.f)
A.ct((a9&255^(b0&255)<<8^(b1&255)<<16^m<<24^h)>>>0,b4,b5+12,B.f)},
h0(b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
t.f.a(b6)
s=A.W(b2,b3,B.f)
r=A.W(b2,b3+4,B.f)
q=A.W(b2,b3+8,B.f)
p=A.W(b2,b3+12,B.f)
o=this.a
n=b6.length
if(!(o<n))return A.a(b6,o)
m=b6[o]
l=s^m[0]
k=r^m[1]
j=q^m[2]
i=o-1
h=p^m[3]
for(o=k;i>1;){m=B.d[l&255]
g=B.d[h>>>8&255]
f=$.a8[8]
e=B.d[j>>>16&255]
d=$.a8[16]
c=B.d[o>>>24&255]
b=$.a8[24]
if(!(i<n))return A.a(b6,i)
k=b6[i]
a=m^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^k[0]
c=B.d[o&255]
e=B.d[l>>>8&255]
g=B.d[h>>>16&255]
m=B.d[j>>>24&255]
a0=c^(e>>>24|(e&f)<<8)^(g>>>16|(g&d)<<16)^(m>>>8|(m&b)<<24)^k[1]
m=B.d[j&255]
g=B.d[o>>>8&255]
e=B.d[l>>>16&255]
c=B.d[h>>>24&255]
a1=m^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^k[2]
c=B.d[h&255]
j=B.d[j>>>8&255]
o=B.d[o>>>16&255]
l=B.d[l>>>24&255];--i
h=c^(j>>>24|(j&f)<<8)^(o>>>16|(o&d)<<16)^(l>>>8|(l&b)<<24)^k[3]
k=B.d[a&255]
l=B.d[h>>>8&255]
o=B.d[a1>>>16&255]
j=B.d[a0>>>24&255]
if(!(i<n))return A.a(b6,i)
c=b6[i]
l=k^(l>>>24|(l&f)<<8)^(o>>>16|(o&d)<<16)^(j>>>8|(j&b)<<24)^c[0]
j=B.d[a0&255]
o=B.d[a>>>8&255]
k=B.d[h>>>16&255]
e=B.d[a1>>>24&255]
o=j^(o>>>24|(o&f)<<8)^(k>>>16|(k&d)<<16)^(e>>>8|(e&b)<<24)^c[1]
e=B.d[a1&255]
k=B.d[a0>>>8&255]
j=B.d[a>>>16&255]
g=B.d[h>>>24&255]
j=e^(k>>>24|(k&f)<<8)^(j>>>16|(j&d)<<16)^(g>>>8|(g&b)<<24)^c[2]
g=B.d[h&255]
k=B.d[a1>>>8&255]
e=B.d[a0>>>16&255]
m=B.d[a>>>24&255];--i
h=g^(k>>>24|(k&f)<<8)^(e>>>16|(e&d)<<16)^(m>>>8|(m&b)<<24)^c[3]}n=B.d[l&255]
m=A.a1(B.d[h>>>8&255],24)
g=A.a1(B.d[j>>>16&255],16)
f=A.a1(B.d[o>>>24&255],8)
if(!(i>=0&&i<b6.length))return A.a(b6,i)
a=n^m^g^f^b6[i][0]
f=B.d[o&255]
g=A.a1(B.d[l>>>8&255],24)
m=A.a1(B.d[h>>>16&255],16)
n=A.a1(B.d[j>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a0=f^g^m^n^b6[i][1]
n=B.d[j&255]
m=A.a1(B.d[o>>>8&255],24)
g=A.a1(B.d[l>>>16&255],16)
f=A.a1(B.d[h>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a1=n^m^g^f^b6[i][2]
f=B.d[h&255]
j=A.a1(B.d[j>>>8&255],24)
o=A.a1(B.d[o>>>16&255],16)
l=A.a1(B.d[l>>>24&255],8)
g=b6.length
if(!(i<g))return A.a(b6,i)
h=f^j^o^l^b6[i][3]
l=B.u[a&255]
o=this.d
j=h>>>8&255
f=o.length
if(!(j<f))return A.a(o,j)
j=o[j]
m=a1>>>16&255
if(!(m<f))return A.a(o,m)
m=o[m]
n=B.u[a0>>>24&255]
if(0>=g)return A.a(b6,0)
g=b6[0]
e=g[0]
d=a0&255
if(!(d<f))return A.a(o,d)
d=o[d]
c=a>>>8&255
if(!(c<f))return A.a(o,c)
c=o[c]
b=B.u[h>>>16&255]
k=a1>>>24&255
if(!(k<f))return A.a(o,k)
k=o[k]
a2=g[1]
a3=a1&255
if(!(a3<f))return A.a(o,a3)
a3=o[a3]
a4=B.u[a0>>>8&255]
a5=B.u[a>>>16&255]
a6=h>>>24&255
if(!(a6<f))return A.a(o,a6)
a6=o[a6]
a7=g[2]
a8=B.u[h&255]
a9=a1>>>8&255
if(!(a9<f))return A.a(o,a9)
a9=o[a9]
b0=a0>>>16&255
if(!(b0<f))return A.a(o,b0)
b0=o[b0]
b1=a>>>24&255
if(!(b1<f))return A.a(o,b1)
b1=o[b1]
g=g[3]
A.ct((l&255^(j&255)<<8^(m&255)<<16^n<<24^e)>>>0,b4,b5,B.f)
A.ct((d&255^(c&255)<<8^(b&255)<<16^k<<24^a2)>>>0,b4,b5+4,B.f)
A.ct((a3&255^(a4&255)<<8^(a5&255)<<16^a6<<24^a7)>>>0,b4,b5+8,B.f)
A.ct((a8&255^(a9&255)<<8^(b0&255)<<16^b1<<24^g)>>>0,b4,b5+12,B.f)}}
A.fo.prototype={
iN(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
for(s=this.r,r=s.length,q=16;q<64;++q){p=q-2
if(!(p<r))return A.a(s,p)
p=s[p]
o=B.a.l(p,17)
n=$.a8[15]
m=B.a.l(p,19)
l=$.a8[13]
k=B.a.l(p,10)
j=q-7
if(!(j<r))return A.a(s,j)
j=s[j]
i=q-15
if(!(i<r))return A.a(s,i)
i=s[i]
h=B.a.l(i,7)
g=$.a8[25]
f=B.a.l(i,18)
e=$.a8[14]
d=B.a.l(i,3)
c=q-16
if(!(c<r))return A.a(s,c)
B.b.i(s,q,(((o|(p&n)<<15)^(m|(p&l)<<13)^k)>>>0)+j+(((h|(i&g)<<25)^(f|(i&e)<<14)^d)>>>0)+s[c]>>>0)}p=this.f
o=p.length
if(0>=o)return A.a(p,0)
b=p[0]
if(1>=o)return A.a(p,1)
a=p[1]
if(2>=o)return A.a(p,2)
a0=p[2]
if(3>=o)return A.a(p,3)
a1=p[3]
if(4>=o)return A.a(p,4)
a2=p[4]
if(5>=o)return A.a(p,5)
a3=p[5]
if(6>=o)return A.a(p,6)
a4=p[6]
if(7>=o)return A.a(p,7)
a5=p[7]
for(a6=b,q=0,a7=0;a7<8;++a7){o=B.a.l(a2,6)
n=$.a8[26]
m=B.a.l(a2,11)
l=$.a8[21]
k=B.a.l(a2,25)
j=$.a8[7]
if(!(q<64))return A.a($.av,q)
i=$.av[q]
if(!(q<r))return A.a(s,q)
a5=a5+(((o|(a2&n)<<26)^(m|(a2&l)<<21)^(k|(a2&j)<<7))>>>0)+((a2&a3^~a2&a4)>>>0)+i+s[q]>>>0
a1=a1+a5>>>0
i=B.a.l(a6,2)
k=$.a8[30]
m=B.a.l(a6,13)
o=$.a8[19]
h=B.a.l(a6,22)
g=$.a8[10]
f=a6&a
a5=a5+(((i|(a6&k)<<30)^(m|(a6&o)<<19)^(h|(a6&g)<<10))>>>0)+((f^a6&a0^a&a0)>>>0)>>>0;++q
if(!(q<64))return A.a($.av,q)
h=$.av[q]
if(!(q<r))return A.a(s,q)
a4=a4+(((a1>>>6|(a1&n)<<26)^(a1>>>11|(a1&l)<<21)^(a1>>>25|(a1&j)<<7))>>>0)+((a1&a2^~a1&a3)>>>0)+h+s[q]>>>0
a0=a0+a4>>>0
h=a5&a6
a4=a4+(((a5>>>2|(a5&k)<<30)^(a5>>>13|(a5&o)<<19)^(a5>>>22|(a5&g)<<10))>>>0)+((h^a5&a^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.av,q)
f=$.av[q]
if(!(q<r))return A.a(s,q)
a3=a3+(((a0>>>6|(a0&n)<<26)^(a0>>>11|(a0&l)<<21)^(a0>>>25|(a0&j)<<7))>>>0)+((a0&a1^~a0&a2)>>>0)+f+s[q]>>>0
a=a+a3>>>0
f=a4&a5
a3=a3+(((a4>>>2|(a4&k)<<30)^(a4>>>13|(a4&o)<<19)^(a4>>>22|(a4&g)<<10))>>>0)+((f^a4&a6^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.av,q)
h=$.av[q]
if(!(q<r))return A.a(s,q)
a2=a2+(((a>>>6|(a&n)<<26)^(a>>>11|(a&l)<<21)^(a>>>25|(a&j)<<7))>>>0)+((a&a0^~a&a1)>>>0)+h+s[q]>>>0
a6=a6+a2>>>0
h=a3&a4
a2=a2+(((a3>>>2|(a3&k)<<30)^(a3>>>13|(a3&o)<<19)^(a3>>>22|(a3&g)<<10))>>>0)+((h^a3&a5^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.av,q)
f=$.av[q]
if(!(q<r))return A.a(s,q)
a1=a1+(((a6>>>6|(a6&n)<<26)^(a6>>>11|(a6&l)<<21)^(a6>>>25|(a6&j)<<7))>>>0)+((a6&a^~a6&a0)>>>0)+f+s[q]>>>0
a5=a5+a1>>>0
f=a2&a3
a1=a1+(((a2>>>2|(a2&k)<<30)^(a2>>>13|(a2&o)<<19)^(a2>>>22|(a2&g)<<10))>>>0)+((f^a2&a4^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.av,q)
h=$.av[q]
if(!(q<r))return A.a(s,q)
a0=a0+(((a5>>>6|(a5&n)<<26)^(a5>>>11|(a5&l)<<21)^(a5>>>25|(a5&j)<<7))>>>0)+((a5&a6^~a5&a)>>>0)+h+s[q]>>>0
a4=a4+a0>>>0
h=a1&a2
a0=a0+(((a1>>>2|(a1&k)<<30)^(a1>>>13|(a1&o)<<19)^(a1>>>22|(a1&g)<<10))>>>0)+((h^a1&a3^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.av,q)
f=$.av[q]
if(!(q<r))return A.a(s,q)
a=a+(((a4>>>6|(a4&n)<<26)^(a4>>>11|(a4&l)<<21)^(a4>>>25|(a4&j)<<7))>>>0)+((a4&a5^~a4&a6)>>>0)+f+s[q]>>>0
a3=a3+a>>>0
f=a0&a1
a=a+(((a0>>>2|(a0&k)<<30)^(a0>>>13|(a0&o)<<19)^(a0>>>22|(a0&g)<<10))>>>0)+((f^a0&a2^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.av,q)
h=$.av[q]
if(!(q<r))return A.a(s,q)
a6=a6+(((a3>>>6|(a3&n)<<26)^(a3>>>11|(a3&l)<<21)^(a3>>>25|(a3&j)<<7))>>>0)+((a3&a4^~a3&a5)>>>0)+h+s[q]>>>0
a2=a2+a6>>>0
a6=a6+(((a>>>2|(a&k)<<30)^(a>>>13|(a&o)<<19)^(a>>>22|(a&g)<<10))>>>0)+((a&a0^a&a1^f)>>>0)>>>0;++q}B.b.i(p,0,b+a6>>>0)
B.b.i(p,1,p[1]+a>>>0)
B.b.i(p,2,p[2]+a0>>>0)
B.b.i(p,3,p[3]+a1>>>0)
B.b.i(p,4,p[4]+a2>>>0)
B.b.i(p,5,p[5]+a3>>>0)
B.b.i(p,6,p[6]+a4>>>0)
B.b.i(p,7,p[7]+a5>>>0)}}
A.eD.prototype={
c_(){return A.P(this.dI(new A.hE(this)))},
bZ(a){return t.p.a(this.dI(new A.hD(this,a)))},
dI(a){var s,r,q,p=this
if(p.c)return a.$0()
else{p.c=!0
s=a.$0()
r=p.d
r===$&&A.d()
q=p.bZ(r)
r=p.a
r===$&&A.d()
r.ds(new A.c8(q))
p.c=!1
return s}},
$idN:1}
A.hE.prototype={
$0(){var s=this.a.a
s===$&&A.d()
return s.c_()},
$S:3}
A.hD.prototype={
$0(){var s=this.a.a
s===$&&A.d()
return s.bZ(this.b)},
$S:46}
A.eI.prototype={
ds(a){var s,r=this,q=r.c
q===$&&A.d()
r.d=q.length
q=r.a
if(a instanceof A.cJ){s=r.b
s===$&&A.d()
B.c.au(s,0,a.a)
q.bs(!0,a.b)}else q.bs(!0,a)},
c_(){var s,r,q,p,o=this,n=o.d
n===$&&A.d()
s=o.c
s===$&&A.d()
if(n===s.length){n=o.a
r=o.b
r===$&&A.d()
if(16>r.byteLength)A.f(A.D("Input buffer too short",null))
if(16>s.byteLength)A.f(A.D("Output buffer too short",null))
q=n.c
p=n.b
if(q){p===$&&A.d()
n.h8(r,0,s,0,p)}else{p===$&&A.d()
n.h0(r,0,s,0,p)}o.d=0
o.hm()}n=o.c
s=o.d
o.d=s+1
if(s>>>0!==s||s>=n.length)return A.a(n,s)
return n[s]&255},
hm(){var s,r,q,p=this.b
p===$&&A.d()
s=p.length
r=s
do{--r
if(!(r>=0))return A.a(p,r)
q=p[r]
p.$flags&2&&A.b(p)
p[r]=q+1}while(p[r]===0)}}
A.eQ.prototype={$idN:1}
A.i_.prototype={
bs(a,b){var s,r,q,p,o,n,m,l,k,j=null
this.d=a
t.dx.a(b)
s=b.a
if(a&&!(s instanceof A.bb))throw A.c(A.D("Signing requires private key",j))
if(!a&&!(s instanceof A.bO))throw A.c(A.D("Verification requires public key",j))
this.b.a5()
r=this.a
q=J.hK(0,t.S)
q=new A.eu(q)
p=new A.eQ(q)
o=new A.eD(!1)
q=new A.eI(q)
q.b=new Uint8Array(16)
q.c=new Uint8Array(16)
q.d=16
o.a=q
p.b=o
r.b=p
q=$.o4().iJ().dl(32)
o=q.length
if(o!==32)A.f(A.D("Fortuna PRNG can only be used with 256 bits keys",j))
n=new Uint8Array(16)
n[15]=1
p=p.b
p===$&&A.d()
m=t.aw
q=new A.cJ(n,new A.c8(q),m)
if(m.b(q)){p.d=o
p=p.a
p===$&&A.d()
p.ds(q)}else A.f(A.D("Only types ParametersWithIV<KeyParameter> or KeyParameter allowed for seeding",j))
q=r.a
t.eq.a(b)
q.a=a
q.b=s
if(s instanceof A.bb){p=s.c
o=$.ad()
l=p.a8(0,o)
m=s.d
k=m.a8(0,o)
o=s.b
q.c=o.c2(0,l)
q.d=o.c2(0,k)
q.e=m.d8(0,p)}r.d=s instanceof A.bb
r.c=a},
j0(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.d
g===$&&A.d()
if(g)throw A.c(A.aq("Signer was not initialised for signature verification"))
q=new Uint8Array(32)
g=h.b
g.a5()
g.ae(a,0,a.length)
g.bR(q,0)
g=h.a
p=g.gaH()
s=new Uint8Array(p)
try{p=b.a
r=g.bt(p,0,p.length,s,0)
s=J.oH(s,0,r)}catch(o){if(A.ao(o) instanceof A.aU)return!1
else throw o}n=h.dV(q)
g=n.length
if(J.a4(s)===g){for(m=0;m<J.a4(s);++m){p=J.c2(s,m)
if(!(m<g))return A.a(n,m)
if(p!==n[m])return!1}return!0}else if(J.a4(s)===g-2){l=J.a4(s)-32-2
k=g-32-2
if(1>=g)return A.a(n,1)
p=n[1]
n.$flags&2&&A.b(n)
n[1]=p-2
if(3>=g)return A.a(n,3)
n[3]=n[3]-2
for(j=0,m=0;m<32;++m){p=J.c2(s,l+m)
i=k+m
if(!(i>=0))return A.a(n,i)
j|=p^n[i]}for(m=0;m<l;++m){p=J.c2(s,m)
if(!(m<g))return A.a(n,m)
j|=p^n[m]}return j===0}else return!1},
dV(a){var s,r,q,p,o,n,m=this.c
m===$&&A.d()
s=m.length
r=a.length
q=4+s+2+2+r
p=new Uint8Array(q)
p[0]=48
p[1]=q-2
p[2]=48
p[3]=s+2
B.c.au(p,4,m)
o=4+this.c.length
n=o+1
if(!(o<q))return A.a(p,o)
p[o]=5
o=n+1
if(!(n<q))return A.a(p,n)
p[n]=0
n=o+1
if(!(o<q))return A.a(p,o)
p[o]=4
if(!(n<q))return A.a(p,n)
p[n]=r
B.c.au(p,n+1,a)
return p},
hk(a){var s,r,q,p,o=a.length,n=B.a.p(o,2),m=new Uint8Array(n)
for(s=0;s<o;s=r){r=s+2
q=A.hb(B.h.a9(a,s,r),null,16)
p=B.a.p(s,2)
if(!(p<n))return A.a(m,p)
m[p]=q}return m}}
A.eF.prototype={$ikI:1}
A.eG.prototype={$im9:1}
A.eH.prototype={$ikM:1}
A.fa.prototype={
a5(){var s,r=this
r.a.fi(0)
r.c=0
B.c.M(r.b,0,4,0)
r.w=0
s=r.r
B.b.M(s,0,s.length,0)
s=r.f
B.b.i(s,0,1779033703)
B.b.i(s,1,3144134277)
B.b.i(s,2,1013904242)
B.b.i(s,3,2773480762)
B.b.i(s,4,1359893119)
B.b.i(s,5,2600822924)
B.b.i(s,6,528734635)
B.b.i(s,7,1541459225)},
c4(a){var s,r=this,q=r.b,p=r.c
p===$&&A.d()
s=p+1
r.c=s
q.$flags&2&&A.b(q)
if(!(p<4))return A.a(q,p)
q[p]=a&255
if(s===4){r.em(q,0)
r.c=0}r.a.dv(1)},
ae(a,b,c){var s=this.hK(a,b,c)
b+=s
c-=s
s=this.hL(a,b,c)
this.hH(a,b+s,c-s)},
bR(a,b){var s,r=this,q=A.my(r.a),p=q.a
p===$&&A.d()
p=A.lE(p,3)
q.a=p
s=q.b
s===$&&A.d()
q.a=(p|s>>>29)>>>0
q.b=A.lE(s,3)
r.hJ()
r.hI(q)
r.cn()
r.hv(a,b)
r.a5()
return 32},
em(a,b){var s=this,r=s.w
r===$&&A.d()
s.w=r+1
B.b.i(s.r,r,A.W(a,b,s.d))
if(s.w===16)s.cn()},
cn(){this.iN()
this.w=0
B.b.M(this.r,0,16,0)},
hH(a,b,c){var s
for(s=a.length;c>0;){if(!(b<s))return A.a(a,b)
this.c4(a[b]);++b;--c}},
hL(a,b,c){var s,r
for(s=this.a,r=0;c>4;){this.em(a,b)
b+=4
c-=4
s.dv(4)
r+=4}return r},
hK(a,b,c){var s,r=a.length,q=0
for(;;){s=this.c
s===$&&A.d()
if(!(s!==0&&c>0))break
if(!(b<r))return A.a(a,b)
this.c4(a[b]);++b;--c;++q}return q},
hJ(){this.c4(128)
for(;;){var s=this.c
s===$&&A.d()
if(!(s!==0))break
this.c4(0)}},
hI(a){var s,r=this,q=r.w
q===$&&A.d()
if(q>14)r.cn()
q=r.d
switch(q){case B.f:q=r.r
s=a.b
s===$&&A.d()
B.b.i(q,14,s)
s=a.a
s===$&&A.d()
B.b.i(q,15,s)
break
case B.x:q=r.r
s=a.a
s===$&&A.d()
B.b.i(q,14,s)
s=a.b
s===$&&A.d()
B.b.i(q,15,s)
break
default:throw A.c(A.aq("Invalid endianness: "+q.j(0)))}},
hv(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=a.length,q=this.f,p=q.length,o=this.d,n=0;n<s;++n){if(!(n<p))return A.a(q,n)
m=q[n]
l=J.d0(B.c.gN(a),a.byteOffset,r)
l.$flags&2&&A.b(l,11)
l.setUint32(b+n*4,m,B.f===o)}}}
A.fp.prototype={
bZ(a){var s,r,q=new Uint8Array(a)
for(s=0;s<a;++s){r=this.c_()
if(!(s<a))return A.a(q,s)
q[s]=r}return q},
$idN:1}
A.hW.prototype={}
A.hX.prototype={
fz(){var s
try{$.kx()
$.kX=!0}catch(s){if(t.d0.b(A.ao(s)))$.kX=!1
else throw s}},
iJ(){if($.kX)return new A.ju($.kx())
else return new A.jv()}}
A.ju.prototype={
dl(a){var s,r,q=J.cA(a,t.S)
for(s=this.a,r=0;r<a;++r)q[r]=s.f3(256)
return new Uint8Array(A.S(q))}}
A.jv.prototype={
dl(a){var s=new Uint8Array(a),r=t.h.a(B.c.gN(s))
A.cl(A.p5(A.q(v.G.require("crypto")),"randomFillSync",r,null,null,null))
return s}}
A.dL.prototype={
a_(a,b){var s,r,q
if(b==null)return!1
s=!1
if(b instanceof A.dL){r=this.a
r===$&&A.d()
q=b.a
q===$&&A.d()
if(r===q){s=this.b
s===$&&A.d()
r=b.b
r===$&&A.d()
r=s===r
s=r}}return s},
dt(a,b){var s,r=this
if(a instanceof A.dL){s=a.a
s===$&&A.d()
r.a=s
s=a.b
s===$&&A.d()
r.b=s}else{r.a=0
r.b=A.P(a)}},
fi(a){return this.dt(a,null)},
dv(a){var s,r=this,q=r.b
q===$&&A.d()
s=q+a
q=s>>>0
r.b=q
if(s!==q){q=r.a
q===$&&A.d();++q
r.a=q
r.a=q>>>0}},
j(a){var s=this,r=new A.bc(""),q=s.a
q===$&&A.d()
s.ei(r,q)
q=s.b
q===$&&A.d()
s.ei(r,q)
q=r.a
return q.charCodeAt(0)==0?q:q},
ei(a,b){var s,r=B.a.ad(b,16)
for(s=8-r.length;s>0;--s)a.a+="0"
a.a+=r},
gK(a){var s,r=this.a
r===$&&A.d()
s=this.b
s===$&&A.d()
return A.kW(r,s,B.t,B.t)}}
A.kq.prototype={
$1(a){A.q(a)
if($.lm){this.a.postMessage({kind:"error",errorCode:"operationFailed"})
return}$.lm=!0
A.ae(this.a,A.q(a.data))},
$S:47}
A.k7.prototype={
$2(a,b){return A.P(a)+t.B.a(b).length},
$S:48}
A.k8.prototype={
$1(a){return this.a.postMessage({kind:"progress",value:a,phase:"preparingSigning"})},
$S:49}
A.k9.prototype={
$1(a){return this.fe(a)},
fe(a){var s=0,r=A.K(t.H),q=this,p,o,n,m
var $async$$1=A.L(function(b,c){if(b===1)return A.H(c,r)
for(;;)switch(s){case 0:q.a.a=a
p=A
o=A
n="browser-opfs"
m=a
s=2
return A.l(A.eo(q.b),$async$$1)
case 2:p.nU(new o.d6(n,m,c))
return A.I(null,r)}})
return A.J($async$$1,r)},
$S:50}
A.ka.prototype={
$2(a,b){return this.a.postMessage({kind:"progress",value:a,phase:b})},
$S:1};(function aliases(){var s=J.bJ.prototype
s.fq=s.j
s=A.w.prototype
s.dw=s.E
s=A.b1.prototype
s.ft=s.I
s.fu=s.aS
s.fv=s.bx
s.fs=s.bw})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_0,p=hunkHelpers._static_1,o=hunkHelpers.installStaticTearOff,n=hunkHelpers.installInstanceTearOff,m=hunkHelpers._instance_0i
s(J,"r2","p4",51)
r(J.bm.prototype,"giu","bc",23)
q(A,"rf","pg",3)
p(A,"tj","pM",2)
p(A,"tk","pN",2)
p(A,"tl","pO",2)
q(A,"nE","rW",0)
p(A,"tp","qJ",8)
o(A,"tq",1,null,["$3$onError$radix","$1"],["hb",function(a){return A.hb(a,null,null)}],35,0)
n(A.fz.prototype,"gi8",0,5,null,["$5"],["cP"],19,0,0)
m(A.d2.prototype,"gk","aC",16)
m(A.d3.prototype,"gk","aC",16)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.x,null)
q(A.x,[A.kQ,J.eZ,A.dM,J.c4,A.cf,A.k,A.de,A.M,A.i1,A.b9,A.dy,A.ce,A.dm,A.dO,A.dj,A.dn,A.au,A.bf,A.dZ,A.bQ,A.bH,A.i4,A.hU,A.dk,A.e8,A.T,A.hO,A.bp,A.c9,A.dw,A.ds,A.e0,A.fB,A.fr,A.fZ,A.fF,A.jH,A.b2,A.fJ,A.jF,A.jD,A.fC,A.aV,A.fG,A.cg,A.Z,A.fD,A.fX,A.ef,A.fN,A.e_,A.w,A.as,A.G,A.iY,A.iX,A.eJ,A.jx,A.jK,A.h2,A.N,A.iZ,A.bl,A.je,A.fg,A.dP,A.jf,A.h,A.eY,A.aW,A.aj,A.h_,A.i2,A.fm,A.bc,A.hT,A.fK,A.eO,A.hH,A.i9,A.ib,A.hF,A.aX,A.jr,A.jC,A.eU,A.i8,A.dQ,A.iO,A.dR,A.ic,A.id,A.ig,A.l3,A.iq,A.im,A.io,A.iv,A.is,A.ir,A.iA,A.iz,A.iw,A.iC,A.iK,A.iB,A.iD,A.iE,A.iF,A.iH,A.iL,A.iM,A.iN,A.e9,A.iP,A.fy,A.iS,A.ih,A.il,A.bN,A.bB,A.i7,A.j6,A.eW,A.hj,A.ev,A.hk,A.e5,A.js,A.fQ,A.j7,A.hh,A.hl,A.aa,A.a9,A.hs,A.cj,A.jb,A.hi,A.j1,A.aO,A.aN,A.d4,A.fH,A.d6,A.d5,A.cu,A.d2,A.d3,A.dX,A.ex,A.aF,A.cR,A.ew,A.ar,A.aG,A.bI,A.eS,A.bG,A.b7,A.cJ,A.ca,A.fl,A.eF,A.eG,A.eH,A.eD,A.fp,A.eQ,A.i_,A.hW,A.ju,A.jv,A.dL])
q(J.eZ,[J.f0,J.dr,J.dt,J.cC,J.cD,J.cB,J.bm])
q(J.dt,[J.bJ,J.B,A.bL,A.dA])
q(J.bJ,[J.fi,J.cd,J.bn])
r(J.f_,A.dM)
r(J.hL,J.B)
q(J.cB,[J.dq,J.f1])
q(A.k,[A.bW,A.o,A.bq,A.aw,A.dl,A.bt,A.c7,A.fA,A.fY])
q(A.bW,[A.c5,A.eg])
r(A.dY,A.c5)
r(A.dW,A.eg)
r(A.bk,A.dW)
q(A.M,[A.cE,A.bw,A.f2,A.fu,A.fn,A.fI,A.du,A.eB,A.aU,A.bd,A.ft,A.cb,A.eM])
q(A.o,[A.a5,A.di,A.aI,A.dx,A.ap])
q(A.a5,[A.bS,A.aJ,A.bP,A.fM])
r(A.dh,A.bq)
r(A.cy,A.bt)
r(A.cx,A.c7)
q(A.bf,[A.ck,A.cS])
q(A.ck,[A.a0,A.bA])
r(A.e6,A.cS)
q(A.bQ,[A.df,A.e7])
r(A.dg,A.df)
q(A.bH,[A.eK,A.eL,A.fs,A.kk,A.km,A.iU,A.iT,A.jP,A.jp,A.hP,A.j0,A.kt,A.ku,A.ia,A.ik,A.k1,A.jU,A.jZ,A.j9,A.ho,A.hp,A.hq,A.hn,A.hr,A.hm,A.jc,A.jd,A.kn,A.ko,A.ks,A.k4,A.j3,A.ht,A.kv,A.jR,A.hu,A.hA,A.jz,A.kq,A.k8,A.k9])
q(A.eK,[A.hY,A.iV,A.iW,A.jE,A.hG,A.jg,A.jl,A.jk,A.ji,A.jh,A.jo,A.jn,A.jm,A.jB,A.k6,A.jJ,A.jI,A.jN,A.ij,A.j8,A.hz,A.hE,A.hD])
r(A.dF,A.bw)
q(A.fs,[A.fq,A.cw])
q(A.T,[A.bo,A.fL])
q(A.eL,[A.hM,A.kl,A.jQ,A.kb,A.jq,A.hQ,A.jy,A.j_,A.kf,A.kc,A.kd,A.ke,A.k2,A.ja,A.k5,A.j2,A.j4,A.hv,A.hw,A.hx,A.hy,A.k7,A.ka])
r(A.cI,A.bL)
q(A.dA,[A.dz,A.af])
q(A.af,[A.e1,A.e3])
r(A.e2,A.e1)
r(A.bM,A.e2)
r(A.e4,A.e3)
r(A.aK,A.e4)
q(A.bM,[A.fb,A.fc])
q(A.aK,[A.fd,A.fe,A.ff,A.dB,A.dD,A.dE,A.aL])
r(A.ea,A.fI)
r(A.dU,A.fG)
r(A.fR,A.ef)
r(A.bz,A.e7)
q(A.as,[A.eN,A.cv,A.f3])
q(A.eN,[A.ez,A.f7,A.fv])
q(A.G,[A.h1,A.h0,A.db,A.eE,A.f6,A.f5,A.fx,A.fw,A.eR])
r(A.eA,A.h1)
q(A.h0,[A.da,A.f8])
r(A.cP,A.eJ)
r(A.f4,A.du)
r(A.jw,A.jx)
q(A.aU,[A.br,A.eT])
r(A.jM,A.i9)
r(A.jO,A.ib)
q(A.je,[A.cQ,A.dd])
r(A.fz,A.iO)
r(A.bF,A.h)
q(A.bF,[A.ie,A.ip,A.iu,A.it,A.iy,A.ix,A.iG,A.iR,A.iQ,A.d8,A.ey])
q(A.bN,[A.dv,A.b1])
r(A.eV,A.eW)
r(A.fE,A.b1)
q(A.eR,[A.fO,A.fS,A.fU])
q(A.eS,[A.fP,A.fT,A.fW])
r(A.fV,A.fW)
r(A.c8,A.b7)
q(A.bG,[A.dI,A.dJ])
q(A.ca,[A.bb,A.bO])
q(A.eF,[A.fh,A.fk])
r(A.eu,A.eG)
r(A.fa,A.eH)
r(A.fo,A.fa)
r(A.eI,A.fp)
r(A.hX,A.hW)
s(A.eg,A.w)
s(A.e1,A.w)
s(A.e2,A.au)
s(A.e3,A.w)
s(A.e4,A.au)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{e:"int",r:"double",aD:"num",m:"String",A:"bool",aj:"Null",n:"List",x:"Object",bK:"Map",Y:"JSObject"},mangledNames:{},types:["~()","~(r,m)","~(~())","e()","~(@)","A(e)","A(aN)","A()","@(@)","~(x?,x?)","@()","e(e)","A(bN)","aj()","e(e,aB)","e(aN,aN)","az<e>()","aj(@)","m(e)","~(e,e,eX,e,e)","@(m)","m(m)","A(+(e,e))","A(m)","e(+(e,e),+(e,e))","m()","e(e,e)","A(a9)","k<+(aa,a9)>(aa)","+(aa,a9)(a9)","A(+(aa,a9))","aj(x,bR)","A(+(e,e,e,e))","aj(~())","m(aN)","e(m{onError:e(m)?,radix:e?})","e(aO,aO)","A(aO)","dc(m)","~(aB)","~(e,@)","e(e,aF)","aj(@,bR)","az<~>(aF?,m,aB?,cR?)","e(aF,aF)","~(e)","aB()","aj(Y)","e(e,aL)","~(r)","az<~>(e)","e(@,@)","@(@,m)","A(aa)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.a0&&a.b(c.a)&&b.b(c.b),"2;mode,size":(a,b)=>c=>c instanceof A.bA&&a.b(c.a)&&b.b(c.b),"4;":a=>b=>b instanceof A.e6&&A.tQ(a,b.a)}}
A.qk(v.typeUniverse,JSON.parse('{"bn":"bJ","fi":"bJ","cd":"bJ","ue":"bL","B":{"n":["1"],"o":["1"],"Y":[],"k":["1"],"ai":["1"]},"f0":{"A":[],"F":[]},"dr":{"F":[]},"dt":{"Y":[]},"bJ":{"Y":[]},"f_":{"dM":[]},"hL":{"B":["1"],"n":["1"],"o":["1"],"Y":[],"k":["1"],"ai":["1"]},"c4":{"E":["1"]},"cB":{"r":[],"aD":[],"ay":["aD"]},"dq":{"r":[],"e":[],"aD":[],"ay":["aD"],"F":[]},"f1":{"r":[],"aD":[],"ay":["aD"],"F":[]},"bm":{"m":[],"ay":["m"],"hV":[],"ai":["@"],"F":[]},"bW":{"k":["2"]},"de":{"E":["2"]},"c5":{"bW":["1","2"],"k":["2"],"k.E":"2"},"dY":{"c5":["1","2"],"bW":["1","2"],"o":["2"],"k":["2"],"k.E":"2"},"dW":{"w":["2"],"n":["2"],"bW":["1","2"],"o":["2"],"k":["2"]},"bk":{"dW":["1","2"],"w":["2"],"n":["2"],"bW":["1","2"],"o":["2"],"k":["2"],"w.E":"2","k.E":"2"},"cE":{"M":[]},"o":{"k":["1"]},"a5":{"o":["1"],"k":["1"]},"bS":{"a5":["1"],"o":["1"],"k":["1"],"k.E":"1","a5.E":"1"},"b9":{"E":["1"]},"bq":{"k":["2"],"k.E":"2"},"dh":{"bq":["1","2"],"o":["2"],"k":["2"],"k.E":"2"},"dy":{"E":["2"]},"aJ":{"a5":["2"],"o":["2"],"k":["2"],"k.E":"2","a5.E":"2"},"aw":{"k":["1"],"k.E":"1"},"ce":{"E":["1"]},"dl":{"k":["2"],"k.E":"2"},"dm":{"E":["2"]},"bt":{"k":["1"],"k.E":"1"},"cy":{"bt":["1"],"o":["1"],"k":["1"],"k.E":"1"},"dO":{"E":["1"]},"di":{"o":["1"],"k":["1"],"k.E":"1"},"dj":{"E":["1"]},"c7":{"k":["+(e,1)"],"k.E":"+(e,1)"},"cx":{"c7":["1"],"o":["+(e,1)"],"k":["+(e,1)"],"k.E":"+(e,1)"},"dn":{"E":["+(e,1)"]},"bP":{"a5":["1"],"o":["1"],"k":["1"],"k.E":"1","a5.E":"1"},"a0":{"ck":[],"bf":[]},"bA":{"ck":[],"bf":[]},"e6":{"cS":[],"bf":[]},"dZ":{"E":["1"]},"df":{"bQ":["1"],"o":["1"],"k":["1"]},"dg":{"df":["1"],"bQ":["1"],"o":["1"],"k":["1"]},"dF":{"bw":[],"M":[]},"f2":{"M":[]},"fu":{"M":[]},"e8":{"bR":[]},"bH":{"c6":[]},"eK":{"c6":[]},"eL":{"c6":[]},"fs":{"c6":[]},"fq":{"c6":[]},"cw":{"c6":[]},"fn":{"M":[]},"bo":{"T":["1","2"],"mn":["1","2"],"bK":["1","2"],"T.K":"1","T.V":"2"},"aI":{"o":["1"],"k":["1"],"k.E":"1"},"bp":{"E":["1"]},"dx":{"o":["1"],"k":["1"],"k.E":"1"},"c9":{"E":["1"]},"ap":{"o":["aW<1,2>"],"k":["aW<1,2>"],"k.E":"aW<1,2>"},"dw":{"E":["aW<1,2>"]},"ck":{"bf":[]},"cS":{"bf":[]},"ds":{"pn":[],"hV":[]},"e0":{"dK":[],"cH":[]},"fA":{"k":["dK"],"k.E":"dK"},"fB":{"E":["dK"]},"fr":{"cH":[]},"fY":{"k":["cH"],"k.E":"cH"},"fZ":{"E":["cH"]},"cI":{"bL":[],"Y":[],"F":[]},"aL":{"aK":[],"aB":[],"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"],"F":[],"w.E":"e"},"bL":{"Y":[],"F":[]},"dA":{"Y":[],"a_":[]},"dz":{"kK":[],"Y":[],"a_":[],"F":[]},"af":{"aH":["1"],"Y":[],"a_":[],"ai":["1"]},"bM":{"w":["r"],"af":["r"],"n":["r"],"aH":["r"],"o":["r"],"Y":[],"a_":[],"ai":["r"],"k":["r"],"au":["r"]},"aK":{"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"]},"fb":{"bM":[],"w":["r"],"af":["r"],"n":["r"],"aH":["r"],"o":["r"],"Y":[],"a_":[],"ai":["r"],"k":["r"],"au":["r"],"F":[],"w.E":"r"},"fc":{"bM":[],"w":["r"],"af":["r"],"n":["r"],"aH":["r"],"o":["r"],"Y":[],"a_":[],"ai":["r"],"k":["r"],"au":["r"],"F":[],"w.E":"r"},"fd":{"aK":[],"eX":[],"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"],"F":[],"w.E":"e"},"fe":{"aK":[],"kP":[],"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"],"F":[],"w.E":"e"},"ff":{"aK":[],"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"],"F":[],"w.E":"e"},"dB":{"aK":[],"l1":[],"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"],"F":[],"w.E":"e"},"dD":{"aK":[],"i6":[],"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"],"F":[],"w.E":"e"},"dE":{"aK":[],"w":["e"],"af":["e"],"n":["e"],"aH":["e"],"o":["e"],"Y":[],"a_":[],"ai":["e"],"k":["e"],"au":["e"],"F":[],"w.E":"e"},"fI":{"M":[]},"ea":{"bw":[],"M":[]},"aV":{"M":[]},"dU":{"fG":["1"]},"Z":{"az":["1"]},"ef":{"mE":[]},"fR":{"ef":[],"mE":[]},"bz":{"bQ":["1"],"mo":["1"],"o":["1"],"k":["1"]},"e_":{"E":["1"]},"T":{"bK":["1","2"]},"bQ":{"o":["1"],"k":["1"]},"e7":{"bQ":["1"],"o":["1"],"k":["1"]},"fL":{"T":["m","@"],"bK":["m","@"],"T.K":"m","T.V":"@"},"fM":{"a5":["m"],"o":["m"],"k":["m"],"k.E":"m","a5.E":"m"},"ez":{"as":["m","n<e>"],"as.S":"m"},"h1":{"G":["m","n<e>"]},"eA":{"G":["m","n<e>"],"G.T":"n<e>"},"h0":{"G":["n<e>","m"]},"da":{"G":["n<e>","m"],"G.T":"m"},"cv":{"as":["n<e>","m"],"as.S":"n<e>"},"db":{"G":["n<e>","m"],"G.T":"m"},"eE":{"G":["m","n<e>"],"G.T":"n<e>"},"eJ":{"b3":["n<e>"]},"cP":{"b3":["n<e>"]},"eN":{"as":["m","n<e>"]},"du":{"M":[]},"f4":{"M":[]},"f3":{"as":["x?","m"],"as.S":"x?"},"f6":{"G":["x?","m"],"G.T":"m"},"f5":{"G":["m","x?"],"G.T":"x?"},"f7":{"as":["m","n<e>"],"as.S":"m"},"f8":{"G":["n<e>","m"],"G.T":"m"},"fv":{"as":["m","n<e>"],"as.S":"m"},"fx":{"G":["m","n<e>"],"G.T":"n<e>"},"fw":{"G":["n<e>","m"],"G.T":"m"},"dc":{"ay":["dc"]},"r":{"aD":[],"ay":["aD"]},"bl":{"ay":["bl"]},"e":{"aD":[],"ay":["aD"]},"n":{"o":["1"],"k":["1"]},"aD":{"ay":["aD"]},"dK":{"cH":[]},"m":{"ay":["m"],"hV":[]},"N":{"dc":[],"ay":["dc"]},"eB":{"M":[]},"bw":{"M":[]},"aU":{"M":[]},"br":{"M":[]},"eT":{"br":[],"M":[]},"bd":{"M":[]},"ft":{"bd":[],"M":[]},"cb":{"M":[]},"eM":{"M":[]},"fg":{"M":[]},"dP":{"M":[]},"eY":{"bd":[],"M":[]},"h_":{"bR":[]},"fm":{"E":["e"]},"bc":{"pq":[]},"fK":{"pl":[]},"kK":{"a_":[]},"p1":{"n":["e"],"o":["e"],"a_":[],"k":["e"]},"aB":{"n":["e"],"o":["e"],"a_":[],"k":["e"]},"pt":{"n":["e"],"o":["e"],"a_":[],"k":["e"]},"eX":{"n":["e"],"o":["e"],"a_":[],"k":["e"]},"l1":{"n":["e"],"o":["e"],"a_":[],"k":["e"]},"kP":{"n":["e"],"o":["e"],"a_":[],"k":["e"]},"i6":{"n":["e"],"o":["e"],"a_":[],"k":["e"]},"oZ":{"n":["r"],"o":["r"],"a_":[],"k":["r"]},"p_":{"n":["r"],"o":["r"],"a_":[],"k":["r"]},"dv":{"bN":[]},"eV":{"eW":[]},"b1":{"bN":[]},"d2":{"kF":[]},"d3":{"oJ":[],"kF":[]},"fE":{"b1":[],"bN":[]},"bI":{"b3":["aG"]},"eR":{"G":["n<e>","aG"]},"eS":{"b3":["n<e>"]},"fO":{"G":["n<e>","aG"],"G.T":"aG"},"fP":{"b3":["n<e>"]},"fS":{"G":["n<e>","aG"],"G.T":"aG"},"fT":{"b3":["n<e>"]},"fU":{"G":["n<e>","aG"],"G.T":"aG"},"fW":{"b3":["n<e>"]},"fV":{"b3":["n<e>"]},"c8":{"b7":[]},"bG":{"b7":[]},"cJ":{"b7":[]},"dI":{"bG":["1"],"b7":[]},"dJ":{"bG":["1"],"b7":[]},"ca":{"hC":[]},"bb":{"ca":[],"hC":[]},"bO":{"ca":[],"hC":[]},"fh":{"kI":[]},"fk":{"kI":[]},"eu":{"m9":[]},"fo":{"kM":[]},"eD":{"dN":[]},"eI":{"dN":[]},"eQ":{"dN":[]},"eF":{"kI":[]},"eG":{"m9":[]},"eH":{"kM":[]},"fa":{"kM":[]},"fp":{"dN":[]}}'))
A.qj(v.typeUniverse,JSON.parse('{"eg":2,"af":1,"e7":1}'))
var u={f:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.bZ
return{cH:s("ev"),k:s("d4"),fk:s("d6"),as:s("ew"),I:s("aF"),eh:s("ex"),dx:s("bG<hC>"),eq:s("bG<ca>"),n:s("aV"),bB:s("cv"),c:s("dd"),e8:s("ay<@>"),fu:s("bl"),O:s("o<@>"),C:s("M"),Z:s("c6"),bM:s("k<r>"),hf:s("k<@>"),hb:s("k<e>"),e:s("B<aF>"),q:s("B<n<e>>"),u:s("B<+(e,e)>"),ba:s("B<+(e,e,e,e)>"),s:s("B<m>"),a:s("B<aB>"),gn:s("B<fH>"),cs:s("B<aN>"),gI:s("B<aO>"),gS:s("B<a9>"),bS:s("B<aa>"),gu:s("B<fQ>"),b:s("B<@>"),t:s("B<e>"),aP:s("ai<@>"),T:s("dr"),m:s("Y"),U:s("bn"),aU:s("aH<@>"),gA:s("c8"),f:s("n<n<e>>"),G:s("n<aL>"),dy:s("n<m>"),j:s("n<@>"),L:s("n<e>"),gs:s("bK<m,x>"),Y:s("bK<m,aB>"),A:s("bK<m,@>"),eO:s("bK<@,@>"),bt:s("aJ<m,e>"),h:s("cI"),d4:s("bM"),eB:s("aK"),dn:s("af<@>"),B:s("aL"),P:s("aj"),K:s("x"),bl:s("b1"),aw:s("cJ<c8>"),eZ:s("dI<bb>"),bL:s("dJ<bO>"),D:s("br"),gT:s("uh"),bQ:s("+()"),bz:s("+(aa,a9)"),R:s("+(e,e)"),fC:s("+(e,e,e,e)"),cz:s("dK"),bJ:s("bP<m>"),d:s("bP<e>"),E:s("b3<aG>"),l:s("bR"),N:s("m"),h9:s("bS<e>"),dm:s("F"),J:s("bw"),p:s("aB"),ak:s("cd"),d0:s("bd"),gY:s("aw<aO>"),V:s("N"),W:s("dX"),v:s("aN"),_:s("Z<@>"),cd:s("Z<~>"),x:s("aO"),fF:s("cR"),fv:s("a9"),aW:s("aa"),y:s("A"),al:s("A(x)"),fp:s("A(aO)"),i:s("r"),z:s("@"),fO:s("@()"),w:s("@(x)"),Q:s("@(x,bR)"),S:s("e"),e4:s("e(m)"),eH:s("az<aj>?"),r:s("B<x?>?"),an:s("Y?"),hc:s("n<aB>?"),bE:s("n<@>?"),dE:s("aL?"),X:s("x?"),dk:s("m?"),F:s("cg<@,@>?"),g:s("fN?"),fQ:s("A?"),cD:s("r?"),h6:s("e?"),ck:s("e(m)?"),cg:s("aD?"),dI:s("~(r,m)?"),o:s("aD"),H:s("~"),M:s("~()"),cA:s("~(m,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cz=J.eZ.prototype
B.b=J.B.prototype
B.a=J.dq.prototype
B.I=J.cB.prototype
B.h=J.bm.prototype
B.cA=J.bn.prototype
B.cB=J.dt.prototype
B.W=A.dz.prototype
B.A=A.dB.prototype
B.j=A.dD.prototype
B.c=A.aL.prototype
B.ai=J.fi.prototype
B.X=J.cd.prototype
B.al=new A.ar("invalidApk","Unexpected patched DEX digest")
B.am=new A.ar("unsupportedApk","Mixed native versions")
B.an=new A.ar("unsupportedApk","Missing APK library loader")
B.v=new A.ar("invalidApk",null)
B.B=new A.ar("invalidSigningBackup",null)
B.ao=new A.ar("missingLevelSlot",null)
B.N=new A.ar("operationFailed",null)
B.O=new A.ar("signing",null)
B.q=new A.ar("unsupportedApk",null)
B.w=new A.ar("unsupportedBrowser",null)
B.C=new A.cu("nameOutput")
B.ap=new A.cu("read")
B.aq=new A.da(!1,127)
B.ar=new A.da(!0,127)
B.D=new A.eA(127)
B.au=new A.db(!1)
B.as=new A.cv(B.au)
B.av=new A.db(!0)
B.at=new A.cv(B.av)
B.l=new A.dd(0,"littleEndian")
B.E=new A.dd(1,"bigEndian")
B.Y=new A.ez()
B.Z=new A.eE()
B.a_=new A.dj(A.bZ("dj<0&>"))
B.x=new A.eO()
B.f=new A.eO()
B.F=new A.eY()
B.a0=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aw=function() {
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
B.aB=function(getTagFallback) {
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
B.ax=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aA=function(hooks) {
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
B.az=function(hooks) {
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
B.ay=function(hooks) {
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
B.a1=function(hooks) { return hooks; }

B.r=new A.f3()
B.aC=new A.f7()
B.aD=new A.fg()
B.t=new A.i1()
B.P=new A.fv()
B.m=new A.fx()
B.aE=new A.fO()
B.n=new A.fR()
B.a2=new A.fS()
B.p=new A.fU()
B.H=new A.h_()
B.aF=new A.jM()
B.aG=new A.jO()
B.aH=new A.bl(0)
B.aI=new A.bl(25e3)
B.aJ=new A.h("Truncated APK",null,null)
B.aK=new A.h("Invalid string index",null,null)
B.aL=new A.h("\u6682\u4e0d\u652f\u6301\u542b\u56fe\u50cf\u6570\u636e\u7684 Packages RSG",null,null)
B.aM=new A.h("Truncated ZIP extra field",null,null)
B.aN=new A.h("\u65e0\u6548\u7684 RSB RSG \u8868",null,null)
B.aO=new A.h("AXML UTF-8 string too long",null,null)
B.aP=new A.h("RSB RSG \u6570\u636e\u91cd\u53e0",null,null)
B.aQ=new A.h("Invalid method index",null,null)
B.aR=new A.h("ZIP64 APK archives are unsupported",null,null)
B.aS=new A.h("APK signing block sizes differ",null,null)
B.aT=new A.h("DEX map/id-table mismatch",null,null)
B.aU=new A.h("Truncated APK slice",null,null)
B.aV=new A.h("Unsupported Application class",null,null)
B.aW=new A.h("Invalid AXML chunk",null,null)
B.aX=new A.h("Missing ZIP end record",null,null)
B.aY=new A.h("DEX class field index",null,null)
B.aZ=new A.h("Invalid Huffman code length",null,null)
B.b_=new A.h("Packages \u89e3\u538b\u957f\u5ea6\u4e0e RSG \u5934\u4e0d\u4e00\u81f4",null,null)
B.b0=new A.h("Invalid AXML attributes",null,null)
B.b1=new A.h("Invalid Web Crypto RSA parameter",null,null)
B.b2=new A.h("Duplicate DEX class",null,null)
B.b3=new A.h("Multiple AXML string pools",null,null)
B.b4=new A.h("RSB \u540d\u79f0\u7f3a\u5c11\u7ed3\u675f\u6807\u8bb0",null,null)
B.b5=new A.h("Incomplete AXML",null,null)
B.b6=new A.h("DEX ULEB128 overflow",null,null)
B.b7=new A.h("DEX id table bounds",null,null)
B.b8=new A.h("RSG \u672a\u6309 4096 \u5b57\u8282\u5bf9\u9f50",null,null)
B.b9=new A.h("APK RSA private key does not match public key",null,null)
B.ba=new A.h("dynamic \u5fc5\u987b\u5305\u542b\u552f\u4e00\u7684 Packages RSG",null,null)
B.bb=new A.h("Unexpected data in ZIP directory",null,null)
B.Q=new A.h("Invalid AXML string index",null,null)
B.bc=new A.h("APK central directory exceeds the supported 64 MiB limit",null,null)
B.bd=new A.h("DEX method owner/prototype mismatch",null,null)
B.be=new A.h("Invalid DEX map",null,null)
B.bf=new A.h("Stored ZIP sizes differ",null,null)
B.a3=new A.h("DEX string length",null,null)
B.bg=new A.h("DEX size, header or byte order",null,null)
B.bh=new A.h("Too many APK entries; ZIP64 is unsupported",null,null)
B.bi=new A.h("DEX parameter list bounds",null,null)
B.bj=new A.h("DEX SHA1 mismatch",null,null)
B.bk=new A.h("\u65e0\u6548\u7684 RSB AutoPool \u8868",null,null)
B.bl=new A.h("\u65e0\u6548\u7684 Packages \u8def\u5f84\u7d22\u5f15\u8fb9\u754c",null,null)
B.bm=new A.h("Packages \u6587\u4ef6\u7d22\u5f15\u957f\u5ea6\u4e0d\u4e00\u81f4",null,null)
B.bn=new A.h("Invalid output-name counters",null,null)
B.bo=new A.h("Invalid certificate DER length",null,null)
B.bp=new A.h("DEX data section bounds",null,null)
B.bq=new A.h("\u65e0\u6548\u7684 Zstandard \u5e27\u63cf\u8ff0\u7b26",null,null)
B.br=new A.h("Invalid or oversized ZIP central directory",null,null)
B.bt=new A.h("Packages \u6587\u4ef6\u7d22\u5f15\u622a\u65ad",null,null)
B.bs=new A.h("Packages \u8def\u5f84\u7d22\u5f15\u622a\u65ad",null,null)
B.bu=new A.h("Nonempty zero-size table",null,null)
B.bv=new A.h("Invalid APK range",null,null)
B.bw=new A.h("Application string is shared",null,null)
B.bx=new A.h("Truncated AXML",null,null)
B.by=new A.h("DEX class method count",null,null)
B.R=new A.h("Invalid modified UTF8",null,null)
B.bz=new A.h("Invalid APK write range",null,null)
B.bA=new A.h("Missing classic DEX header",null,null)
B.bB=new A.h("RSB RSG \u8868\u4e0e\u6570\u636e\u91cd\u53e0",null,null)
B.bC=new A.h("DEX link section bounds",null,null)
B.bD=new A.h("Overlapping ZIP local entries",null,null)
B.bE=new A.h("Signed APK would require ZIP64",null,null)
B.bF=new A.h("Unterminated DEX ULEB128",null,null)
B.bG=new A.h("ZIP64 or multi-disk entries are unsupported",null,null)
B.bH=new A.h("Packages \u8def\u5f84\u524d\u7f00\u8df3\u8f6c\u8d8a\u754c",null,null)
B.bI=new A.h("Invalid DEX map entry",null,null)
B.bJ=new A.h("Truncated OPFS APK",null,null)
B.bK=new A.h("Invalid AXML string table",null,null)
B.bL=new A.h("Truncated AXML string pool",null,null)
B.bM=new A.h("Invalid X.509 certificate",null,null)
B.bN=new A.h("Invalid output-name counter range",null,null)
B.bO=new A.h("Unsupported APK signing identity",null,null)
B.S=new A.h("Invalid type index",null,null)
B.bP=new A.h("Invalid APK signing certificate",null,null)
B.bQ=new A.h("Application must be a string",null,null)
B.bR=new A.h("Invalid output-name counter",null,null)
B.bS=new A.h("Invalid AXML UTF-16 string",null,null)
B.bT=new A.h("DEX class field count",null,null)
B.bU=new A.h("\u4ec5\u652f\u6301\u539f\u59cb RSB\uff1b\u8bf7\u63d0\u4f9b\u4ee5 1bsr \u5f00\u5934\u7684 dynamic",null,null)
B.T=new A.h("Invalid DEX data offset",null,null)
B.bV=new A.h("Truncated AXML string length",null,null)
B.bW=new A.h("Invalid ZIP central directory entry",null,null)
B.bX=new A.h("DEX Adler32 mismatch",null,null)
B.bY=new A.h("\u65e0\u6548\u7684 Packages RSG \u5934",null,null)
B.bZ=new A.h("Incomplete Huffman table",null,null)
B.c_=new A.h("Non-canonical certificate DER",null,null)
B.a4=new A.h("APK exceeds the supported non-ZIP64 size",null,null)
B.c0=new A.h("Signing backup exceeds size limit",null,null)
B.c1=new A.h("\u65e0\u6548\u7684 Zstandard \u5757\u7c7b\u578b",null,null)
B.c2=new A.h("Multi-disk APK archives are unsupported",null,null)
B.c3=new A.h("ZIP entry payload is out of bounds",null,null)
B.c4=new A.h("Invalid APK RSA parameters",null,null)
B.c5=new A.h("Truncated AXML length",null,null)
B.c6=new A.h("ZIP64 local entries are unsupported",null,null)
B.c7=new A.h("Invalid X.509 certificate fields",null,null)
B.c8=new A.h("Packages 0x102 \u6570\u636e\u4e0d\u662f Zstandard \u5e27",null,null)
B.c9=new A.h("Invalid APK signing block size",null,null)
B.ca=new A.h("Invalid extractNativeLibs attribute",null,null)
B.cb=new A.h("Invalid APK certificate signature",null,null)
B.cc=new A.h("Truncated ZIP directory",null,null)
B.cd=new A.h("Invalid or shared ZIP local record",null,null)
B.ce=new A.h("APK certificate and RSA key do not match",null,null)
B.cf=new A.h("DEX map/header mismatch",null,null)
B.a5=new A.h("Invalid APK read range",null,null)
B.cg=new A.h("Expected binary AndroidManifest.xml",null,null)
B.ch=new A.h("APK v2 field exceeds uint32",null,null)
B.ci=new A.h("Duplicate DEX method definition",null,null)
B.cj=new A.h("Oversubscribed Huffman table",null,null)
B.ck=new A.h("Invalid ZIP extra field length",null,null)
B.cl=new A.h("Encrypted ZIP entries are unsupported",null,null)
B.a6=new A.h("Truncated signing certificate",null,null)
B.cm=new A.h("Packages AutoPool \u957f\u5ea6\u4e0d\u4e00\u81f4",null,null)
B.cn=new A.h("APK is not a ZIP archive",null,null)
B.co=new A.h("Unsupported APK certificate signature",null,null)
B.cp=new A.h("Missing AXML strings",null,null)
B.cq=new A.h("ZIP name or extra field is too large",null,null)
B.y=new A.h("RSB \u8d44\u6e90\u5927\u5c0f\u8d85\u51fa 32 \u4f4d\u683c\u5f0f\u8303\u56f4",null,null)
B.cr=new A.h("Invalid AXML UTF-8 string",null,null)
B.i=new A.h("Truncated DEX item",null,null)
B.cs=new A.h("ZIP64 extra fields are unsupported",null,null)
B.ct=new A.h("DEX code item bounds",null,null)
B.cu=new A.h("Invalid APK RSA key",null,null)
B.cv=new A.h("\u65e0\u6548\u7684 Packages \u6570\u636e\u8fb9\u754c\u6216\u5bf9\u9f50",null,null)
B.cw=new A.h("RSB AutoPool \u8868\u4e0e\u6570\u636e\u91cd\u53e0",null,null)
B.cx=new A.h("Overlapping DEX id tables",null,null)
B.cy=new A.h("Manifest round-trip verification failed",null,null)
B.cC=new A.f5(null)
B.cD=new A.f6(null)
B.cE=new A.f8(!1,255)
B.u=s([82,9,106,213,48,54,165,56,191,64,163,158,129,243,215,251,124,227,57,130,155,47,255,135,52,142,67,68,196,222,233,203,84,123,148,50,166,194,35,61,238,76,149,11,66,250,195,78,8,46,161,102,40,217,36,178,118,91,162,73,109,139,209,37,114,248,246,100,134,104,152,22,212,164,92,204,93,101,182,146,108,112,72,80,253,237,185,218,94,21,70,87,167,141,157,132,144,216,171,0,140,188,211,10,247,228,88,5,184,179,69,6,208,44,30,143,202,63,15,2,193,175,189,3,1,19,138,107,58,145,17,65,79,103,220,234,151,242,207,206,240,180,230,115,150,172,116,34,231,173,53,133,226,249,55,232,28,117,223,110,71,241,26,113,29,41,197,137,111,183,98,14,170,24,190,27,252,86,62,75,198,210,121,32,154,219,192,254,120,205,90,244,31,221,168,51,136,7,199,49,177,18,16,89,39,128,236,95,96,81,127,169,25,181,74,13,45,229,122,159,147,201,156,239,160,224,59,77,174,42,245,176,200,235,187,60,131,83,153,97,23,43,4,126,186,119,214,38,225,105,20,99,85,33,12,125],t.t)
B.U=s([0,1,2,4],t.t)
B.a7=s([0,2,4,8],t.t)
B.J=s([0,512,768],t.t)
B.cG=s([1280,1344,1376],t.t)
B.a8=s([18,16,15,0],t.t)
B.dK=new A.cj("4.3.0","arm64-v8a",101759568,"a16dd0b856223b5760f0844231b89b9e9fa4289541daaeb2db9b9160fc542967","0ff95a6e74f8589bfed58e848e5b351d9a16c7e5deb3114a6224bdcc898b975c","d1c7a18400e7a2bef4dcfff282cfcf80ed421723",36760164)
B.dL=new A.cj("4.3.0","armeabi-v7a",65597240,"51bc1ea3290e123e120f4b8ea45d6aafe7a0782f2d2accb582020542279a42ad","333225608eb6b7585c495d8581b5afeb41411aabc84dbd3280087bc6b61c9f74","ea4d73a113a8a9fde09af915e435c7cca207c1fe",16538376)
B.dN=new A.cj("4.3.2","arm64-v8a",104534176,"6c33c8f241730b8fe004122be8ab5aa239b1138b609bbd8819e4e8f12a6273ec","bcc0dc8b52a0cce5daa383028817d3dcec5804b8ff80304afe5f3338d928a9ae","d5c3aa46f6cf1a64819fe659b0e6b145ee46c6a4",37565648)
B.dJ=new A.cj("4.3.2","armeabi-v7a",67524296,"0678c80fb5cc2f7d574c9bd3467f8d5e38ec5de3b1c0067bccb7593b48bafdf9","1f62365aabdc790bb6fff1e2674e46bfb5300c5ee892850f915cdaf25a791bdb","41ca94c62634dfb50b1e7dd14ea7b19b4addbf01",16936376)
B.cH=s([B.dK,B.dL,B.dN,B.dJ],A.bZ("B<cj>"))
B.cI=s([1,4,8],t.t)
B.cJ=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.cK=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,16,17,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],t.t)
B.cL=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.cM=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.cP=s([7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],t.t)
B.a9=s([35,31,52],t.t)
B.dl=new A.a0(56,4)
B.dm=new A.a0(64,4)
B.dn=new A.a0(72,12)
B.dp=new A.a0(80,8)
B.dq=new A.a0(88,8)
B.dr=new A.a0(96,32)
B.cQ=s([B.dl,B.dm,B.dn,B.dp,B.dq,B.dr],t.u)
B.aa=s([43,11,5,1],t.t)
B.cR=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,7,8,9,10,11,12,13,14,15,16],t.t)
B.cS=s([1,2,4,8,16,32,64,128,27,54,108,216,171,77,154,47,94,188,99,198,151,53,106,212,179,125,250,239,197,145],t.t)
B.cT=s([6,5,6],t.t)
B.cU=s([8,9,10,10],t.t)
B.cV=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.cW=s([9,8,9],t.t)
B.K=s([0,473195,504333,520860,55e4,7e5,75e4,83e4],t.t)
B.cX=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.cY=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,22,24,28,32,40,48,64,128,256,512,1024,2048,4096,8192,16384,32768,65536],t.t)
B.cZ=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.d_=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.V=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.z=s([1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576,2097152,4194304,8388608,16777216,33554432,67108864,134217728,268435456,536870912,1073741824,2147483648,4294967296],t.t)
B.d0=s([1,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1],t.t)
B.d=s([1353184337,1399144830,3282310938,2522752826,3412831035,4047871263,2874735276,2466505547,1442459680,4134368941,2440481928,625738485,4242007375,3620416197,2151953702,2409849525,1230680542,1729870373,2551114309,3787521629,41234371,317738113,2744600205,3338261355,3881799427,2510066197,3950669247,3663286933,763608788,3542185048,694804553,1154009486,1787413109,2021232372,1799248025,3715217703,3058688446,397248752,1722556617,3023752829,407560035,2184256229,1613975959,1165972322,3765920945,2226023355,480281086,2485848313,1483229296,436028815,2272059028,3086515026,601060267,3791801202,1468997603,715871590,120122290,63092015,2591802758,2768779219,4068943920,2997206819,3127509762,1552029421,723308426,2461301159,4042393587,2715969870,3455375973,3586000134,526529745,2331944644,2639474228,2689987490,853641733,1978398372,971801355,2867814464,111112542,1360031421,4186579262,1023860118,2919579357,1186850381,3045938321,90031217,1876166148,4279586912,620468249,2548678102,3426959497,2006899047,3175278768,2290845959,945494503,3689859193,1191869601,3910091388,3374220536,0,2206629897,1223502642,2893025566,1316117100,4227796733,1446544655,517320253,658058550,1691946762,564550760,3511966619,976107044,2976320012,266819475,3533106868,2660342555,1338359936,2720062561,1766553434,370807324,179999714,3844776128,1138762300,488053522,185403662,2915535858,3114841645,3366526484,2233069911,1275557295,3151862254,4250959779,2670068215,3170202204,3309004356,880737115,1982415755,3703972811,1761406390,1676797112,3403428311,277177154,1076008723,538035844,2099530373,4164795346,288553390,1839278535,1261411869,4080055004,3964831245,3504587127,1813426987,2579067049,4199060497,577038663,3297574056,440397984,3626794326,4019204898,3343796615,3251714265,4272081548,906744984,3481400742,685669029,646887386,2764025151,3835509292,227702864,2613862250,1648787028,3256061430,3904428176,1593260334,4121936770,3196083615,2090061929,2838353263,3004310991,999926984,2809993232,1852021992,2075868123,158869197,4095236462,28809964,2828685187,1701746150,2129067946,147831841,3873969647,3650873274,3459673930,3557400554,3598495785,2947720241,824393514,815048134,3227951669,935087732,2798289660,2966458592,366520115,1251476721,4158319681,240176511,804688151,2379631990,1303441219,1414376140,3741619940,3820343710,461924940,3089050817,2136040774,82468509,1563790337,1937016826,776014843,1511876531,1389550482,861278441,323475053,2355222426,2047648055,2383738969,2302415851,3995576782,902390199,3991215329,1018251130,1507840668,1064563285,2043548696,3208103795,3939366739,1537932639,342834655,2262516856,2180231114,1053059257,741614648,1598071746,1925389590,203809468,2336832552,1100287487,1895934009,3736275976,2632234200,2428589668,1636092795,1890988757,1952214088,1113045200],t.t)
B.d1=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.d2=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.ab=s([0,1,2,2,3,4],t.t)
B.d3=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,32,33,33,34,34,35,35,36,36,36,36,37,37,37,37,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42],t.t)
B.ac=s([0,1,2,3,3,4,5,5,5],t.t)
B.d4=s([3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,39,41,43,47,51,59,67,83,99,131,259,515,1027,2051,4099,8195,16387,32771,65539],t.t)
B.k=s([99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22],t.t)
B.d5=s([0,0,0,1,2,2,0,2,3],t.t)
B.d7=s([0,2048,1792,1642,1536,1453,1386,1329,1280,1236,1197,1162,1130,1100,1073,1047,1024,1001,980,960,941,923,906,889,874,859,844,830,817,804,791,779,768,756,745,734,724,714,704,694,685,676,667,658,650,642,633,626,618,610,603,595,588,581,574,567,561,554,548,542,535,529,523,517,512,506,500,495,489,484,478,473,468,463,458,453,448,443,438,434,429,424,420,415,411,407,402,398,394,390,386,382,377,373,370,366,362,358,354,350,347,343,339,336,332,329,325,322,318,315,311,308,305,302,298,295,292,289,286,282,279,276,273,270,267,264,261,258,256,253,250,247,244,241,239,236,233,230,228,225,222,220,217,215,212,209,207,204,202,199,197,194,192,190,187,185,182,180,178,175,173,171,168,166,164,162,159,157,155,153,151,149,146,144,142,140,138,136,134,132,130,128,126,123,121,119,117,115,114,112,110,108,106,104,102,100,98,96,94,93,91,89,87,85,83,82,80,78,76,74,73,71,69,67,66,64,62,61,59,57,55,54,52,50,49,47,46,44,42,41,39,37,36,34,33,31,30,28,26,25,23,22,20,19,17,16,14,13,11,10,8,7,5,4,2,1],t.t)
B.ad=s([0,0,0,0,0,3137339392,3214606336,3215287040,3081069667],t.t)
B.e=s([2774754246,2222750968,2574743534,2373680118,234025727,3177933782,2976870366,1422247313,1345335392,50397442,2842126286,2099981142,436141799,1658312629,3870010189,2591454956,1170918031,2642575903,1086966153,2273148410,368769775,3948501426,3376891790,200339707,3970805057,1742001331,4255294047,3937382213,3214711843,4154762323,2524082916,1539358875,3266819957,486407649,2928907069,1780885068,1513502316,1094664062,49805301,1338821763,1546925160,4104496465,887481809,150073849,2473685474,1943591083,1395732834,1058346282,201589768,1388824469,1696801606,1589887901,672667696,2711000631,251987210,3046808111,151455502,907153956,2608889883,1038279391,652995533,1764173646,3451040383,2675275242,453576978,2659418909,1949051992,773462580,756751158,2993581788,3998898868,4221608027,4132590244,1295727478,1641469623,3467883389,2066295122,1055122397,1898917726,2542044179,4115878822,1758581177,0,753790401,1612718144,536673507,3367088505,3982187446,3194645204,1187761037,3653156455,1262041458,3729410708,3561770136,3898103984,1255133061,1808847035,720367557,3853167183,385612781,3309519750,3612167578,1429418854,2491778321,3477423498,284817897,100794884,2172616702,4031795360,1144798328,3131023141,3819481163,4082192802,4272137053,3225436288,2324664069,2912064063,3164445985,1211644016,83228145,3753688163,3249976951,1977277103,1663115586,806359072,452984805,250868733,1842533055,1288555905,336333848,890442534,804056259,3781124030,2727843637,3427026056,957814574,1472513171,4071073621,2189328124,1195195770,2892260552,3881655738,723065138,2507371494,2690670784,2558624025,3511635870,2145180835,1713513028,2116692564,2878378043,2206763019,3393603212,703524551,3552098411,1007948840,2044649127,3797835452,487262998,1994120109,1004593371,1446130276,1312438900,503974420,3679013266,168166924,1814307912,3831258296,1573044895,1859376061,4021070915,2791465668,2828112185,2761266481,937747667,2339994098,854058965,1137232011,1496790894,3077402074,2358086913,1691735473,3528347292,3769215305,3027004632,4199962284,133494003,636152527,2942657994,2390391540,3920539207,403179536,3585784431,2289596656,1864705354,1915629148,605822008,4054230615,3350508659,1371981463,602466507,2094914977,2624877800,555687742,3712699286,3703422305,2257292045,2240449039,2423288032,1111375484,3300242801,2858837708,3628615824,84083462,32962295,302911004,2741068226,1597322602,4183250862,3501832553,2441512471,1489093017,656219450,3114180135,954327513,335083755,3013122091,856756514,3144247762,1893325225,2307821063,2811532339,3063651117,572399164,2458355477,552200649,1238290055,4283782570,2015897680,2061492133,2408352771,4171342169,2156497161,386731290,3669999461,837215959,3326231172,3093850320,3275833730,2962856233,1999449434,286199582,3417354363,4233385128,3602627437,974525996],t.t)
B.L=s([4122539820,1601664860,2224250662,1803207698,3058150825,3396537548,2959457099,290435550,878202494,2352652240,1318576508,1793223429,973330243,3164186116,3469542436,583271503,1994290885,2233738654,2625972470,1538124490,2253797126,3792270633,688015199,2742409353,2947754647,967175142,3458667738,948168249,35565442,388163230,228194,2250290728,77237573,1569245941,2237060881,3868557632,83340916,4234173471,2191461428,1757231648,1342032005,3324319646,2222185988,2319298331,1358989346,2958444210,1775721746,3000093791,2359118361,361845948,3284930804,2881306627,3496860700,3971576721,3192448743,3984601134,880925489,3470800199,2898523772,3668038160,1707833117,2357171916,2394059127,89596893,3347682573,1154323646,2471488220,922792235,1581801233,3988648322,506341958,4251219578,694798961,3626957436,2638670227,1589361198,3763779198,98992683,2497134421,1939669920,3446673597,3063634435,1163852284,3617293044,2258416970,2269757793,953263354,1636160037,3027572335,2495343035,2752787784,1913215473,2062370688,3127584442,3503171140,970990354,2218159476,1618531592,2832111420,1928140734,566436770,2588084993,2573391383,3819929838,2869750045,2626484059,1393463014,3516550588,787909644,4114570610,3225053206,1084773638,1231965855,2620459367,2019034226,3046839456,657990850,993559927,1723830842,3562845523,1202592346,613595782,904070230,2653066841,1197807658,1183255407,1824175653,3909719058,3719076398,1501897409,1903298670,1717970162,3746563018,1346074679,2294333915,2018917641,1490360421,2902206621,393638318,3327272177,4219066530,1105815511,736223489,3403261082,1713727535,1848186987,966087493,2059431504,56491956,3258628980,1117631065,525642462,3307733672,58527753,1791698744,520824307,4099810641,3998188091,2332992217,2508243703,1005408668,3165970913,267670146,1035665674,2638409057,1329451623,1536365504,1649919355,2702489600,2338198594,3254661404,297876811,1726510654,2739688808,2342005489,3261263965,4001920762,2859858871,2321720528,3513957162,3242038435,3074726551,1841019549,3244098428,3347451935,496165105,3615916457,127973275,4128943913,1657383865,754783996,3553327833,2257345383,1147292961,635850889,2624904663,3120835316,2814604387,1320265017,1180319434,3188317168,990238154,2001623606,726954682,1201742354,701596621,1347095713,2398462687,3757825981,3796201145,1187851055,3202565684,4071553278,2174589123,897536630,3562642785,614811704,2042909667,142616200,2442310841,685413991,394451948,1324579904,1485740714,2285353222,1371316147,3244619585,3555780054,3155384842,1883992250,110942312,4150405850,3157768841,3770269867,1203849729,842355446,1325431115,2901317819,1896341117,1668966869,2293201211,3069322590,4089857643,2274997656,3263743510,2860464985,2177524687,1123853309,2295880398,916612939,218459091,2032372199,3848026476,1318966061,3204141125,1910948006,2527801873,1586620620,3213544216,3733928145,1725621640,23537158,2201706519,2267224059,3095140082,3519621220,3681970804,3851118236,2305138565,3323205566,3369774469,1611786764,1990505829,3070131886,2758398085,4129518354,2867869270,2208557420,1304130671,2217015224,104363354,4108627137,1031276533,3185984646,398355855,1539012153,151253197,1155282396,1740010218,4260436332,2792816531,3981214449,1377636356,3305455005,934976208,2630652418,2229620009,2058156881,168512375,1779708997,136369265,3792385166,410269756,3091023580,2548952775,2716852508,3006326027,467419818,500767061,3463503922,2769604024,2401843669,663823167,3641555411,2070350412,3306125979,2009103658,96919461,3816262502,1188079354,3013381850,1203070793,2470368328,2916871976,2944690934,2877098996,240841224,3949358665,1583751927,892652906,696102602,1122982766,2251140851,3545577894,3867615817,2408455849,2551993097,1036047730,4194939071,3213294581,816965985,1713479445,1894241382,3183803267,1516663662,905095401,3453704658,3082926831,3603419719,3530394006,3930995178,3369999267,1402768305,2678304754,167317068,1607796952,2739820886,4222563205,774868501,490664821,389452265,3091181249,3092942166,3204539257,2206349330,1732283107,3104804891,3183479149,2087375657,868019301,1991990831,747296149,957318426,1827958056,3286632013,2713901682,3307867152,486167433,3616452484,2751186224,931248610,680237438,1942157022,2822571460,69373494,1281056471,2642034399,228866321,2396847834,610821974,1584818087,3081352097,1280260255,2705553693,2961948930,1034407388,2058665530,3844714956,1968070962,3689369593,1902335042,2822364997,795849060,1069437662,2518551106,3480912247,4088683907,3634295530,3997033679,1248738971,3446163540,741512679,3838763366,1282958895,2571588747,1196189892,634861431,2783808267,13178289,3593910268,566409845,3652244186,1600871887,1619682465,3706925861,1610176268,1664848420,416208110,3241598432,2953098058,1489798064,1565208410,1588864221,2727232210,1658799926,2537147800,3034625060,2246364695,383905985,4188590567,2395181415,123080383,1656385069,4073495987,3422156031,2010659350,2027542480,2100018372,4015344865,3760996852,2373288210,2127362381,2847224630,3409742341,952380427,4099690385,1678283725,4098394211,2162963644,1465820520,972236021,3029248576,3923373343,2399097471,2451897349,2361762324,3132752048,1291745089,815439634,265245359,2774070252,1700946450,1112272011,2061155887,1096951059,2796463155,3096290005,843884440,3532092219,609560740,2588174718,1835577027,2064683966,793361192,1354493027,775785133,1826162467,3790242435,2306580084,833629171,564067787,864710727,990056944,2726037078,3675766673,3235616487,2362768747,1317381554,4205867269,1269186717,1087831683,531226585,2939522539,2910681374,3951889957,2791194200,3150697439,350258560,217534962,2127407915,726507855,638834932],t.t)
B.d9=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,6,7,8,9,10,11,12,13,14,15,16],t.t)
B.da=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.ae=s([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745],t.t)
B.cO=s([34,0,79,6],t.t)
B.dM=new A.e5("4.3.0","c18cefb9815c3a3052c9954aded96f3eb5130cad497e69df8560ef189e4cf987","f44038d7d5377762be653d86ef8ac42265f40c94b2f4f264286c60329102a511",1619916,2561,1202916,1061102,B.cO)
B.cN=s([34,0,77,6],t.t)
B.dO=new A.e5("4.3.2","c28b0da939034ca1bf44eeeaa3b495736e271e9cb4aed354b52af7b88b733905","bebe619fbaa6b75638578abe7fd10d0acc26b2cfef180fb30a47dec8fc435cd2",1597196,2651,1187188,1037877,B.cN)
B.db=s([B.dM,B.dO],A.bZ("B<e5>"))
B.o=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.cF=s([19,12,13,1,6,1,0,19,13,14,1,7,0,0,20,15,16,1,6,0,0,21,16,17,1,5,0,1,21,18,18,1,5,0,1,21,18,19,3,5,64,2,21,18,19,3,5,64,3,21,19,20,4,5,96,3,21,19,20,4,5,128,4,22,20,21,4,5,128,4,22,21,22,5,5,192,4,22,21,22,6,5,256,4,22,22,23,6,5,512,4,22,22,22,4,5,32,5,22,22,23,5,5,32,5,22,23,23,6,5,32,5,22,22,22,5,5,48,6,23,23,22,5,4,64,6,23,23,22,6,3,64,7,23,24,22,7,3,256,8,25,25,23,7,3,256,8,26,26,24,7,3,512,8,27,27,25,9,3,999,8],t.t)
B.d6=s([18,12,13,1,5,1,0,18,13,14,1,6,0,0,18,14,14,1,5,0,1,18,16,16,1,4,0,1,18,16,17,3,5,64,2,18,17,18,5,5,64,2,18,18,19,3,5,64,3,18,18,19,4,4,96,3,18,18,19,4,4,128,4,18,18,19,5,4,128,4,18,18,19,6,4,192,4,18,18,19,5,4,12,5,18,19,19,7,4,12,5,18,18,19,4,4,16,6,18,18,19,4,3,32,6,18,18,19,6,3,128,6,18,19,19,6,3,128,7,18,19,19,8,3,256,7,18,19,19,6,3,128,8,18,19,19,8,3,256,8,18,19,19,10,3,512,8,18,19,19,12,3,512,8,18,19,19,13,3,999,8],t.t)
B.d8=s([17,12,12,1,5,1,0,17,12,13,1,6,0,0,17,13,15,1,5,0,0,17,15,16,2,5,0,1,17,17,17,2,4,0,1,17,16,17,3,4,64,2,17,16,17,3,4,64,3,17,16,17,3,4,96,4,17,16,17,4,4,128,4,17,16,17,5,4,128,4,17,16,17,6,4,192,4,17,17,17,5,4,8,5,17,18,17,7,4,12,5,17,18,17,3,4,12,6,17,18,17,4,3,32,6,17,18,17,6,3,256,6,17,18,17,6,3,128,7,17,18,17,8,3,256,7,17,18,17,10,3,512,7,17,18,17,5,3,256,8,17,18,17,7,3,512,8,17,18,17,9,3,512,8,17,18,17,11,3,999,8],t.t)
B.dh=s([14,12,13,1,5,1,0,14,14,15,1,5,0,0,14,14,15,1,4,0,0,14,14,15,2,4,0,1,14,14,14,4,4,64,2,14,14,14,3,4,64,3,14,14,14,4,4,64,4,14,14,14,6,4,96,4,14,14,14,8,4,128,4,14,15,14,5,4,8,5,14,15,14,9,4,8,5,14,15,14,3,4,12,6,14,15,14,4,3,24,6,14,15,14,5,3,32,7,14,15,15,6,3,64,7,14,15,15,7,3,256,7,14,15,15,5,3,48,8,14,15,15,6,3,128,8,14,15,15,7,3,256,8,14,15,15,8,3,256,8,14,15,15,8,3,512,8,14,15,15,9,3,512,8,14,15,15,10,3,999,8],t.t)
B.dc=s([B.cF,B.d6,B.d8,B.dh],t.q)
B.af=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.dd=s([4,3,2,2,2,2,2,2,2,2,2,2,2,1,1,1,2,2,2,2,2,2,2,2,2,3,2,1,1,1,1,1,-1,-1,-1,-1],t.t)
B.de=s([1,4,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.ag=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.df=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.dg=s([6,2,1,1,2,3,4,4,4,3,2],t.t)
B.di=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.ah=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.dk=new A.a0(1,0)
B.ds=new A.bA(0,0)
B.dt=new A.bA(1,1)
B.aj=new A.bA(3,0)
B.dj={}
B.ak=new A.dg(B.dj,0,A.bZ("dg<m>"))
B.du=A.b5("u8")
B.dv=A.b5("kK")
B.dw=A.b5("oZ")
B.dx=A.b5("p_")
B.dy=A.b5("eX")
B.dz=A.b5("kP")
B.dA=A.b5("p1")
B.dB=A.b5("x")
B.dC=A.b5("l1")
B.dD=A.b5("i6")
B.dE=A.b5("pt")
B.dF=A.b5("aB")
B.dG=new A.fw(!1)
B.M=new A.cQ(0,"none")
B.dH=new A.cQ(1,"partial")
B.dI=new A.cQ(2,"full")
B.G=new A.cQ(3,"finish")})();(function staticFields(){$.jt=null
$.aR=A.j([],A.bZ("B<x>"))
$.ms=null
$.hZ=0
$.kZ=A.rf()
$.mc=null
$.mb=null
$.nJ=null
$.nD=null
$.nQ=null
$.kh=null
$.kp=null
$.lB=null
$.jA=A.j([],A.bZ("B<n<x>?>"))
$.cT=null
$.ek=null
$.el=null
$.lr=!1
$.U=B.n
$.mQ=null
$.mR=null
$.mS=null
$.mT=null
$.l8=A.j5("_lastQuoRemDigits")
$.l9=A.j5("_lastQuoRemUsed")
$.dV=A.j5("_lastRemUsed")
$.la=A.j5("_lastRem_nsh")
$.b8=A.q_()
$.nz=null
$.lk=null
$.av=A.j([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
$.kX=!1
$.a8=A.j([4294967295,2147483647,1073741823,536870911,268435455,134217727,67108863,33554431,16777215,8388607,4194303,2097151,1048575,524287,262143,131071,65535,32767,16383,8191,4095,2047,1023,511,255,127,63,31,15,7,3,1,0],t.t)
$.lm=!1})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"ua","o1",()=>A.nI("_$dart_dartClosure"))
s($,"u9","lL",()=>A.nI("_$dart_dartClosure_dartJSInterop"))
s($,"uF","oi",()=>A.hS(0))
s($,"v_","ou",()=>A.j([new J.f_()],A.bZ("B<dM>")))
s($,"uk","o5",()=>A.bx(A.i5({
toString:function(){return"$receiver$"}})))
s($,"ul","o6",()=>A.bx(A.i5({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"um","o7",()=>A.bx(A.i5(null)))
s($,"un","o8",()=>A.bx(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"uq","ob",()=>A.bx(A.i5(void 0)))
s($,"ur","oc",()=>A.bx(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"up","oa",()=>A.bx(A.mC(null)))
s($,"uo","o9",()=>A.bx(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"ut","oe",()=>A.bx(A.mC(void 0)))
s($,"us","od",()=>A.bx(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"uv","lO",()=>A.pL())
s($,"uV","or",()=>A.hS(4096))
s($,"uT","op",()=>new A.jJ().$0())
s($,"uU","oq",()=>new A.jI().$0())
s($,"ux","lP",()=>A.pe(A.S(A.j([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.t))))
s($,"uw","of",()=>A.hS(0))
s($,"uX","ot",()=>A.pf(0))
s($,"uE","a6",()=>A.bU(0))
s($,"uC","ad",()=>A.bU(1))
s($,"uD","lS",()=>A.bU(2))
s($,"uA","lR",()=>$.ad().a6(0))
s($,"uy","lQ",()=>A.bU(1e4))
r($,"uB","oh",()=>A.bs("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1))
s($,"uz","og",()=>A.hS(8))
s($,"uY","hd",()=>A.nO(B.dB))
s($,"ui","lN",()=>{A.pi()
return $.hZ})
s($,"ug","kx",()=>{var q=new A.fK(A.pc(8))
q.fC()
return q})
s($,"ub","lM",()=>A.oR(B.A.gN(A.dC(A.j([1],t.t))),0,null).getInt8(0)===1?B.f:B.x)
s($,"uM","lV",()=>A.ba(B.cJ))
s($,"uL","ky",()=>A.ba(B.V))
s($,"uK","ol",()=>A.ba(B.cM))
s($,"uJ","lU",()=>A.ba(B.af))
s($,"uG","lT",()=>A.ba(B.cX))
s($,"uN","lW",()=>A.ba(B.cZ))
s($,"uI","ok",()=>A.dC(B.cL))
s($,"uH","oj",()=>A.dC(B.cV))
s($,"uS","kz",()=>A.dC(B.d1))
s($,"uQ","lX",()=>A.dC(B.d2))
s($,"uR","oo",()=>A.lh($.kz(),$.lV(),257,286,15))
s($,"uP","on",()=>A.lh($.lX(),$.ky(),0,30,15))
s($,"uO","om",()=>A.lh(null,$.ol(),0,19,7))
s($,"ud","o3",()=>A.kO(B.di,!1))
s($,"uc","o2",()=>A.kO(B.da,!1))
s($,"v3","m_",()=>A.hR(B.cI))
s($,"v4","ow",()=>A.hR(B.cY))
s($,"v6","he",()=>A.ba(B.d9))
s($,"v7","ox",()=>A.hR(B.d4))
s($,"v9","er",()=>A.ba(B.cR))
s($,"va","oy",()=>{var q,p=A.j([],t.t)
for(q=0;q<=31;++q)p.push(B.a.t(1,q))
return A.hR(p)})
s($,"vb","oz",()=>{var q,p=A.j([],t.t)
for(q=0;q<=31;++q)p.push(q)
return A.ba(p)})
s($,"vf","m2",()=>A.j([$.ow(),$.oy(),$.ox()],A.bZ("B<i6>")))
s($,"vg","m3",()=>A.j([$.he(),$.oz(),$.er()],t.a))
s($,"v2","lZ",()=>A.qA())
s($,"vc","kA",()=>A.kU(B.dd))
s($,"vd","kB",()=>A.kU(B.de))
s($,"ve","kC",()=>A.kU(B.d0))
s($,"v5","m0",()=>A.ba(B.cK))
s($,"v8","m1",()=>A.ba(B.d3))
s($,"uZ","lY",()=>A.dC(B.d7))
s($,"uu","hc",()=>A.qd(0,0))
s($,"uf","o4",()=>{var q=new A.hX()
q.fz()
return q})
r($,"uW","os",()=>A.cN(255))
s($,"v1","ov",()=>A.cN(128))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bL,ArrayBuffer:A.cI,ArrayBufferView:A.dA,DataView:A.dz,Float32Array:A.fb,Float64Array:A.fc,Int16Array:A.fd,Int32Array:A.fe,Int8Array:A.ff,Uint16Array:A.dB,Uint32Array:A.dD,Uint8ClampedArray:A.dE,CanvasPixelArray:A.dE,Uint8Array:A.aL})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.af.$nativeSuperclassTag="ArrayBufferView"
A.e1.$nativeSuperclassTag="ArrayBufferView"
A.e2.$nativeSuperclassTag="ArrayBufferView"
A.bM.$nativeSuperclassTag="ArrayBufferView"
A.e3.$nativeSuperclassTag="ArrayBufferView"
A.e4.$nativeSuperclassTag="ArrayBufferView"
A.aK.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$7=function(a,b,c,d,e,f,g){return this(a,b,c,d,e,f,g)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.tO
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=apk_worker.dart.js.map
