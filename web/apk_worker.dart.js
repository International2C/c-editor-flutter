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
if(a[b]!==s){A.us(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.i(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.lR(b)
return new s(c,this)}:function(){if(s===null)s=A.lR(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.lR(a).prototype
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
lX(a,b,c,d){return{i:a,p:b,e:c,x:d}},
kA(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.lV==null){A.u5()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.b(A.mY("Return interceptor for "+A.B(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.jE
if(o==null)o=$.jE=A.kz(n)
p=q[o]}if(p!=null)return p
p=A.ud(a)
if(p!=null)return p
if(typeof a=="function")return B.cU
s=Object.getPrototypeOf(a)
if(s==null)return B.ax
if(s===Object.prototype)return B.ax
if(typeof q=="function"){o=$.jE
if(o==null)o=$.jE=A.kz(n)
Object.defineProperty(q,o,{value:B.a_,enumerable:false,writable:true,configurable:true})
return B.a_}return B.a_},
hP(a,b){if(a<0||a>4294967295)throw A.b(A.a8(a,0,4294967295,"length",null))
return J.po(new Array(a),b)},
mE(a,b){if(a<0)throw A.b(A.E("Length must be a non-negative integer: "+a,null))
return A.i(new Array(a),b.h("C<0>"))},
cE(a,b){if(a<0)throw A.b(A.E("Length must be a non-negative integer: "+a,null))
return A.i(new Array(a),b.h("C<0>"))},
po(a,b){var s=A.i(a,b.h("C<0>"))
s.$flags=1
return s},
pp(a,b){var s=t.e8
return J.oW(s.a(a),s.a(b))},
cx(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dv.prototype
return J.f4.prototype}if(typeof a=="string")return J.bq.prototype
if(a==null)return J.dw.prototype
if(typeof a=="boolean")return J.f3.prototype
if(Array.isArray(a))return J.C.prototype
if(typeof a!="object"){if(typeof a=="function")return J.br.prototype
if(typeof a=="symbol")return J.cH.prototype
if(typeof a=="bigint")return J.cG.prototype
return a}if(a instanceof A.y)return a
return J.kA(a)},
bl(a){if(typeof a=="string")return J.bq.prototype
if(a==null)return a
if(Array.isArray(a))return J.C.prototype
if(typeof a!="object"){if(typeof a=="function")return J.br.prototype
if(typeof a=="symbol")return J.cH.prototype
if(typeof a=="bigint")return J.cG.prototype
return a}if(a instanceof A.y)return a
return J.kA(a)},
bJ(a){if(a==null)return a
if(Array.isArray(a))return J.C.prototype
if(typeof a!="object"){if(typeof a=="function")return J.br.prototype
if(typeof a=="symbol")return J.cH.prototype
if(typeof a=="bigint")return J.cG.prototype
return a}if(a instanceof A.y)return a
return J.kA(a)},
o_(a){if(typeof a=="number")return J.cF.prototype
if(typeof a=="string")return J.bq.prototype
if(a==null)return a
if(!(a instanceof A.y))return J.cj.prototype
return a},
u0(a){if(typeof a=="string")return J.bq.prototype
if(a==null)return a
if(!(a instanceof A.y))return J.cj.prototype
return a},
ha(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.br.prototype
if(typeof a=="symbol")return J.cH.prototype
if(typeof a=="bigint")return J.cG.prototype
return a}if(a instanceof A.y)return a
return J.kA(a)},
oT(a,b){if(typeof a=="number"&&typeof b=="number")return a+b
return J.o_(a).u(a,b)},
O(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cx(a).a3(a,b)},
aW(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.ub(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.bl(a).v(a,b)},
hf(a,b,c){return J.bJ(a).i(a,b,c)},
oU(a,b){return J.bJ(a).l(a,b)},
oV(a,b){return J.u0(a).eV(a,b)},
ew(a){return J.ha(a).eW(a)},
d6(a,b,c){return J.ha(a).bZ(a,b,c)},
hg(a){return J.ha(a).eX(a)},
c7(a,b,c){return J.ha(a).c_(a,b,c)},
oW(a,b){return J.o_(a).J(a,b)},
kW(a,b){return J.bl(a).F(a,b)},
hh(a,b){return J.bJ(a).a_(a,b)},
oX(a,b,c,d){return J.bJ(a).bm(a,b,c,d)},
bb(a){return J.cx(a).gL(a)},
mo(a){return J.bl(a).gS(a)},
oY(a){return J.bl(a).gaM(a)},
bn(a){return J.bJ(a).gE(a)},
a7(a){return J.bl(a).gk(a)},
oZ(a){return J.ha(a).gfc(a)},
p_(a){return J.cx(a).ga0(a)},
p0(a){return J.bJ(a).gaJ(a)},
p1(a,b,c,d,e){return J.bJ(a).G(a,b,c,d,e)},
hi(a,b){return J.bJ(a).aB(a,b)},
p2(a,b,c){return J.bJ(a).aK(a,b,c)},
p3(a,b){return J.bJ(a).du(a,b)},
bK(a){return J.cx(a).j(a)},
f1:function f1(){},
f3:function f3(){},
dw:function dw(){},
dy:function dy(){},
bP:function bP(){},
fl:function fl(){},
cj:function cj(){},
br:function br(){},
cG:function cG(){},
cH:function cH(){},
C:function C(a){this.$ti=a},
f2:function f2(){},
hQ:function hQ(a){this.$ti=a},
c8:function c8(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cF:function cF(){},
dv:function dv(){},
f4:function f4(){},
bq:function bq(){}},A={l6:function l6(){},
l1(a,b,c){if(t.O.b(a))return new A.e3(a,b.h("@<0>").O(c).h("e3<1,2>"))
return new A.c9(a,b.h("@<0>").O(c).h("c9<1,2>"))},
mH(a){return new A.cI("Field '"+a+"' has been assigned during initialization.")},
hS(a){return new A.cI("Field '"+a+"' has not been initialized.")},
pr(a){return new A.cI("Field '"+a+"' has already been initialized.")},
o2(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
bA(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
i8(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
eu(a,b,c){return a},
lW(a){var s,r
for(s=$.aU.length,r=0;r<s;++r)if(a===$.aU[r])return!0
return!1},
ci(a,b,c,d){A.aB(b,"start")
if(c!=null){A.aB(c,"end")
if(b>c)A.d(A.a8(b,0,c,"start",null))}return new A.ch(a,b,c,d.h("ch<0>"))},
pv(a,b,c,d){if(t.O.b(a))return new A.dm(a,b,c.h("@<0>").O(d).h("dm<1,2>"))
return new A.bw(a,b,c.h("@<0>").O(d).h("bw<1,2>"))},
mU(a,b,c){var s="count"
if(t.O.b(a)){A.hF(b,s,t.S)
A.aB(b,s)
return new A.cD(a,b,c.h("cD<0>"))}A.hF(b,s,t.S)
A.aB(b,s)
return new A.by(a,b,c.h("by<0>"))},
du(){return new A.cg("No element")},
mD(){return new A.cg("Too many elements")},
mC(){return new A.cg("Too few elements")},
cl:function cl(a){this.a=0
this.b=a},
c_:function c_(){},
di:function di(a,b){this.a=a
this.$ti=b},
c9:function c9(a,b){this.a=a
this.$ti=b},
e3:function e3(a,b){this.a=a
this.$ti=b},
e1:function e1(){},
bo:function bo(a,b){this.a=a
this.$ti=b},
cI:function cI(a){this.a=a},
i6:function i6(){},
o:function o(){},
a5:function a5(){},
ch:function ch(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bv:function bv(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bw:function bw(a,b,c){this.a=a
this.b=b
this.$ti=c},
dm:function dm(a,b,c){this.a=a
this.b=b
this.$ti=c},
dD:function dD(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aA:function aA(a,b,c){this.a=a
this.b=b
this.$ti=c},
ag:function ag(a,b,c){this.a=a
this.b=b
this.$ti=c},
ck:function ck(a,b,c){this.a=a
this.b=b
this.$ti=c},
dr:function dr(a,b,c){this.a=a
this.b=b
this.$ti=c},
ds:function ds(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
by:function by(a,b,c){this.a=a
this.b=b
this.$ti=c},
cD:function cD(a,b,c){this.a=a
this.b=b
this.$ti=c},
dU:function dU(a,b,c){this.a=a
this.b=b
this.$ti=c},
dn:function dn(a){this.$ti=a},
dp:function dp(a){this.$ti=a},
ay:function ay(){},
bU:function bU(a,b){this.a=a
this.$ti=b},
el:function el(){},
og(a){var s=A.of(a)
if(s!=null)return s
return"minified:"+a},
ub(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
B(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bK(a)
return s},
dM(a){var s,r=$.mM
if(r==null)r=$.mM=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
lf(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.b(A.a8(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
fm(a){var s,r,q,p
if(a instanceof A.y)return A.aT(A.aV(a),null)
s=J.cx(a)
if(s===B.cT||s===B.cV||t.ak.b(a)){r=B.a3(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aT(A.aV(a),null)},
mN(a){var s,r,q
if(a==null||typeof a=="number"||A.lL(a))return J.bK(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bO)return a.j(0)
if(a instanceof A.bk)return a.eR(!0)
s=$.oN()
for(r=0;r<1;++r){q=s[r].ji(a)
if(q!=null)return q}return"Instance of '"+A.fm(a)+"'"},
pA(){return Date.now()},
pC(){var s,r
if($.i3!==0)return
$.i3=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.i3=1e6
$.lg=new A.i2(r)},
mL(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
pD(a){var s,r,q,p=A.i([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.Z)(a),++r){q=a[r]
if(!A.cY(q))throw A.b(A.c1(q))
if(q<=65535)B.b.l(p,q)
else if(q<=1114111){B.b.l(p,55296+(B.a.m(q-65536,10)&1023))
B.b.l(p,56320+(q&1023))}else throw A.b(A.c1(q))}return A.mL(p)},
mO(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.cY(q))throw A.b(A.c1(q))
if(q<0)throw A.b(A.c1(q))
if(q>65535)return A.pD(a)}return A.mL(a)},
pE(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
T(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.m(s,10)|55296)>>>0,s&1023|56320)}}throw A.b(A.a8(a,0,1114111,null,null))},
pB(a){var s=a.$thrownJsError
if(s==null)return null
return A.c3(s)},
mP(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a4(a,s)
a.$thrownJsError=s
s.stack=b.j(0)}},
b9(a){throw A.b(A.c1(a))},
a(a,b){if(a==null)J.a7(a)
throw A.b(A.kw(a,b))},
kw(a,b){var s,r="index"
if(!A.cY(b))return new A.aX(!0,b,r,null)
s=A.w(J.a7(a))
if(b<0||b>=s)return A.hN(b,s,a,r)
return A.mR(b,r)},
tU(a,b,c){if(a<0||a>c)return A.a8(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a8(b,a,c,"end",null)
return new A.aX(!0,b,"end",null)},
c1(a){return new A.aX(!0,a,null,null)},
b(a){return A.a4(a,new Error())},
a4(a,b){var s
if(a==null)a=new A.bB()
b.dartException=a
s=A.ut
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
ut(){return J.bK(this.dartException)},
d(a,b){throw A.a4(a,b==null?new Error():b)},
c(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.d(A.r8(a,b,c),s)},
r8(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.bi("'"+s+"': Cannot "+o+" "+l+k+n)},
Z(a){throw A.b(A.ax(a))},
bC(a){var s,r,q,p,o,n
a=A.o8(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.i([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.i9(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
ia(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
mX(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
l7(a,b){var s=b==null,r=s?null:b.method
return new A.f5(a,r,s?null:b.receiver)},
ae(a){var s
if(a==null)return new A.hZ(a)
if(a instanceof A.dq){s=a.a
return A.c5(a,s==null?A.cX(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.c5(a,a.dartException)
return A.ty(a)},
c5(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
ty(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.m(r,16)&8191)===10)switch(q){case 438:return A.c5(a,A.l7(A.B(s)+" (Error "+q+")",null))
case 445:case 5007:A.B(s)
return A.c5(a,new A.dK())}}if(a instanceof TypeError){p=$.oo()
o=$.op()
n=$.oq()
m=$.or()
l=$.ou()
k=$.ov()
j=$.ot()
$.os()
i=$.ox()
h=$.ow()
g=p.aH(s)
if(g!=null)return A.c5(a,A.l7(A.A(s),g))
else{g=o.aH(s)
if(g!=null){g.method="call"
return A.c5(a,A.l7(A.A(s),g))}else if(n.aH(s)!=null||m.aH(s)!=null||l.aH(s)!=null||k.aH(s)!=null||j.aH(s)!=null||m.aH(s)!=null||i.aH(s)!=null||h.aH(s)!=null){A.A(s)
return A.c5(a,new A.dK())}}return A.c5(a,new A.fx(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dV()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.c5(a,new A.aX(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dV()
return a},
c3(a){var s
if(a instanceof A.dq)return a.b
if(a==null)return new A.ed(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ed(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
o5(a){if(a==null)return J.bb(a)
if(typeof a=="object")return A.dM(a)
return J.bb(a)},
tY(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
tZ(a,b){var s,r=a.length
for(s=0;s<r;++s)b.l(0,a[s])
return b},
rs(a,b,c,d,e,f){t.Z.a(a)
switch(A.w(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.b(A.l3("Unsupported number of arguments for wrapped closure"))},
d2(a,b){var s=a.$identity
if(!!s)return s
s=A.tO(a,b)
a.$identity=s
return s},
tO(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.rs)},
ph(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ft().constructor.prototype):Object.create(new A.cC(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.my(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.pd(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.my(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
pd(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.b("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.pa)}throw A.b("Error in functionType of tearoff")},
pe(a,b,c,d){var s=A.mx
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
my(a,b,c,d){if(c)return A.pg(a,b,d)
return A.pe(b.length,d,a,b)},
pf(a,b,c,d){var s=A.mx,r=A.pb
switch(b?-1:a){case 0:throw A.b(new A.fq("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
pg(a,b,c){var s,r
if($.mv==null)$.mv=A.mu("interceptor")
if($.mw==null)$.mw=A.mu("receiver")
s=b.length
r=A.pf(s,c,a,b)
return r},
lR(a){return A.ph(a)},
pa(a,b){return A.ek(v.typeUniverse,A.aV(a.a),b)},
mx(a){return a.a},
pb(a){return a.b},
mu(a){var s,r,q,p=new A.cC("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.b(A.E("Field name "+a+" not found.",null))},
kz(a){return v.getIsolateTag(a)},
vr(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
ud(a){var s,r,q,p,o,n=A.A($.o0.$1(a)),m=$.kx[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.kI[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.h4($.nV.$2(a,n))
if(q!=null){m=$.kx[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.kI[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.kK(s)
$.kx[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.kI[n]=s
return s}if(p==="-"){o=A.kK(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.o6(a,s)
if(p==="*")throw A.b(A.mY(n))
if(v.leafTags[n]===true){o=A.kK(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.o6(a,s)},
o6(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.lX(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
kK(a){return J.lX(a,!1,null,!!a.$iaL)},
uf(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.kK(s)
else return J.lX(s,c,null,null)},
u5(){if(!0===$.lV)return
$.lV=!0
A.u6()},
u6(){var s,r,q,p,o,n,m,l
$.kx=Object.create(null)
$.kI=Object.create(null)
A.u4()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.o7.$1(o)
if(n!=null){m=A.uf(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
u4(){var s,r,q,p,o,n,m=B.aN()
m=A.d0(B.aO,A.d0(B.aP,A.d0(B.a4,A.d0(B.a4,A.d0(B.aQ,A.d0(B.aR,A.d0(B.aS(B.a3),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.o0=new A.kD(p)
$.nV=new A.kE(o)
$.o7=new A.kF(n)},
d0(a,b){return a(b)||b},
qx(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.O(r,b[s]))return!1}return!0},
tR(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
mF(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.b(A.u("Illegal RegExp pattern ("+String(o)+")",a,null))},
un(a,b,c){var s=a.indexOf(b,c)
return s>=0},
lS(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
uq(a,b,c,d){var s=b.ee(a,d)
if(s==null)return a
return A.oc(a,s.b.index,s.gc3(),c)},
o8(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
c6(a,b,c){var s
if(typeof b=="string")return A.up(a,b,c)
if(b instanceof A.dx){s=b.ges()
s.lastIndex=0
return a.replace(s,A.lS(c))}return A.uo(a,b,c)},
uo(a,b,c){var s,r,q,p
for(s=J.oV(b,a),s=s.gE(s),r=0,q="";s.t();){p=s.gD()
q=q+a.substring(r,p.gdG())+c
r=p.gc3()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
up(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.o8(b),"g"),A.lS(c))},
ur(a,b,c,d){return d===0?a.replace(b.b,A.lS(c)):A.uq(a,b,c,d)},
oc(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
a0:function a0(a,b){this.a=a
this.b=b},
bF:function bF(a,b){this.a=a
this.b=b},
eb:function eb(a){this.a=a},
dj:function dj(){},
ca:function ca(a,b,c){this.a=a
this.b=b
this.$ti=c},
e4:function e4(a,b){this.a=a
this.$ti=b},
cp:function cp(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dk:function dk(){},
dl:function dl(a,b,c){this.a=a
this.b=b
this.$ti=c},
i2:function i2(a){this.a=a},
dR:function dR(){},
i9:function i9(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dK:function dK(){},
f5:function f5(a,b,c){this.a=a
this.b=b
this.c=c},
fx:function fx(a){this.a=a},
hZ:function hZ(a){this.a=a},
dq:function dq(a,b){this.a=a
this.b=b},
ed:function ed(a){this.a=a
this.b=null},
bO:function bO(){},
eN:function eN(){},
eO:function eO(){},
fv:function fv(){},
ft:function ft(){},
cC:function cC(a,b){this.a=a
this.b=b},
fq:function fq(a){this.a=a},
bs:function bs(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hR:function hR(a){this.a=a},
hT:function hT(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
aM:function aM(a,b){this.a=a
this.$ti=b},
bt:function bt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dC:function dC(a,b){this.a=a
this.$ti=b},
bu:function bu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
at:function at(a,b){this.a=a
this.$ti=b},
dB:function dB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
kD:function kD(a){this.a=a},
kE:function kE(a){this.a=a},
kF:function kF(a){this.a=a},
bk:function bk(){},
ct:function ct(){},
cV:function cV(){},
dx:function dx(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
e5:function e5(a){this.b=a},
fD:function fD(a,b,c){this.a=a
this.b=b
this.c=c},
fE:function fE(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fu:function fu(a,b){this.a=a
this.c=b},
fZ:function fZ(a,b,c){this.a=a
this.b=b
this.c=c},
h_:function h_(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
us(a){throw A.a4(A.mH(a),new Error())},
e(){throw A.a4(A.hS(""),new Error())},
oe(){throw A.a4(A.pr(""),new Error())},
od(){throw A.a4(A.mH(""),new Error())},
qj(){var s=new A.fI("")
return s.b=s},
jd(a){var s=new A.fI(a)
return s.b=s},
fI:function fI(a){this.a=a
this.b=null},
k3(a,b,c){},
U(a){var s,r,q
if(t.aP.b(a))return a
s=J.bl(a)
r=A.cJ(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.b.i(r,q,s.v(a,q))
return r},
pw(a){return new DataView(new ArrayBuffer(a))},
px(a,b,c){A.k3(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
lb(a){return new Int16Array(A.U(a))},
py(a){return new Int8Array(a)},
pz(a){return new Uint16Array(a)},
dH(a){return new Uint16Array(A.U(a))},
hW(a){return new Uint32Array(A.U(a))},
hX(a){return new Uint8Array(a)},
be(a){return new Uint8Array(A.U(a))},
lc(a,b,c){A.k3(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bH(a,b,c){if(a>>>0!==a||a>=c)throw A.b(A.kw(b,a))},
lH(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.b(A.tU(a,b,c))
if(b==null)return c
return b},
bQ:function bQ(){},
cL:function cL(){},
dF:function dF(){},
jR:function jR(a){this.a=a},
dE:function dE(){},
aj:function aj(){},
bR:function bR(){},
aN:function aN(){},
fe:function fe(){},
ff:function ff(){},
fg:function fg(){},
fh:function fh(){},
fi:function fi(){},
dG:function dG(){},
dI:function dI(){},
dJ:function dJ(){},
aO:function aO(){},
e7:function e7(){},
e8:function e8(){},
e9:function e9(){},
ea:function ea(){},
lh(a,b){var s=b.c
return s==null?b.c=A.ei(a,"as",[b.x]):s},
mT(a){var s=a.w
if(s===6||s===7)return A.mT(a.x)
return s===11||s===12},
pI(a){return a.as},
ug(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
c2(a){return A.jQ(v.typeUniverse,a,!1)},
cv(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cv(a1,s,a3,a4)
if(r===s)return a2
return A.no(a1,r,!0)
case 7:s=a2.x
r=A.cv(a1,s,a3,a4)
if(r===s)return a2
return A.nn(a1,r,!0)
case 8:q=a2.y
p=A.d_(a1,q,a3,a4)
if(p===q)return a2
return A.ei(a1,a2.x,p)
case 9:o=a2.x
n=A.cv(a1,o,a3,a4)
m=a2.y
l=A.d_(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.lA(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.d_(a1,j,a3,a4)
if(i===j)return a2
return A.np(a1,k,i)
case 11:h=a2.x
g=A.cv(a1,h,a3,a4)
f=a2.y
e=A.tp(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.nm(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.d_(a1,d,a3,a4)
o=a2.x
n=A.cv(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.lB(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.b(A.eF("Attempted to substitute unexpected RTI kind "+a0))}},
d_(a,b,c,d){var s,r,q,p,o=b.length,n=A.jV(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cv(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
tq(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.jV(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cv(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
tp(a,b,c,d){var s,r=b.a,q=A.d_(a,r,c,d),p=b.b,o=A.d_(a,p,c,d),n=b.c,m=A.tq(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fM()
s.a=q
s.b=o
s.c=m
return s},
i(a,b){a[v.arrayRti]=b
return a},
nX(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.u2(s)
return a.$S()}return null},
u9(a,b){var s
if(A.mT(b))if(a instanceof A.bO){s=A.nX(a)
if(s!=null)return s}return A.aV(a)},
aV(a){if(a instanceof A.y)return A.p(a)
if(Array.isArray(a))return A.R(a)
return A.lK(J.cx(a))},
R(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
p(a){var s=a.$ti
return s!=null?s:A.lK(a)},
lK(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.ro(a,s)},
ro(a,b){var s=a instanceof A.bO?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.qH(v.typeUniverse,s.name)
b.$ccache=r
return r},
u2(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.jQ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
u1(a){return A.cw(A.p(a))},
lQ(a){var s
if(a instanceof A.bk)return A.tX(a.$r,a.cJ())
s=a instanceof A.bO?A.nX(a):null
if(s!=null)return s
if(t.dm.b(a))return J.p_(a).a
if(Array.isArray(a))return A.R(a)
return A.aV(a)},
cw(a){var s=a.r
return s==null?a.r=new A.jP(a):s},
tX(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.ek(v.typeUniverse,A.lQ(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.nr(v.typeUniverse,s,A.lQ(q[r]))}return A.ek(v.typeUniverse,s,a)},
ba(a){return A.cw(A.jQ(v.typeUniverse,a,!1))},
rn(a){var s=this
s.b=A.tj(s)
return s.b(a)},
tj(a){var s,r,q,p,o
if(a===t.K)return A.ry
if(A.cy(a))return A.rC
s=a.w
if(s===6)return A.ri
if(s===1)return A.nH
if(s===7)return A.rt
r=A.ti(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cy)){a.f="$i"+q
if(q==="n")return A.rw
if(a===t.m)return A.rv
return A.rB}}else if(s===10){p=A.tR(a.x,a.y)
o=p==null?A.nH:p
return o==null?A.cX(o):o}return A.rg},
ti(a){if(a.w===8){if(a===t.S)return A.cY
if(a===t.i||a===t.o)return A.rx
if(a===t.N)return A.rA
if(a===t.y)return A.lL}return null},
rm(a){var s=this,r=A.rf
if(A.cy(s))r=A.qR
else if(s===t.K)r=A.cX
else if(A.d3(s)){r=A.rh
if(s===t.h6)r=A.em
else if(s===t.dk)r=A.h4
else if(s===t.fQ)r=A.qP
else if(s===t.cg)r=A.ny
else if(s===t.cD)r=A.qQ
else if(s===t.an)r=A.lF}else if(s===t.S)r=A.w
else if(s===t.N)r=A.A
else if(s===t.y)r=A.lE
else if(s===t.o)r=A.nx
else if(s===t.i)r=A.nw
else if(s===t.m)r=A.q
s.a=r
return s.a(a)},
rg(a){var s=this
if(a==null)return A.d3(s)
return A.uc(v.typeUniverse,A.u9(a,s),s)},
ri(a){if(a==null)return!0
return this.x.b(a)},
rB(a){var s,r=this
if(a==null)return A.d3(r)
s=r.f
if(a instanceof A.y)return!!a[s]
return!!J.cx(a)[s]},
rw(a){var s,r=this
if(a==null)return A.d3(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.y)return!!a[s]
return!!J.cx(a)[s]},
rv(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.y)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
nG(a){if(typeof a=="object"){if(a instanceof A.y)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
rf(a){var s=this
if(a==null){if(A.d3(s))return a}else if(s.b(a))return a
throw A.a4(A.nC(a,s),new Error())},
rh(a){var s=this
if(a==null||s.b(a))return a
throw A.a4(A.nC(a,s),new Error())},
nC(a,b){return new A.eg("TypeError: "+A.ng(a,A.aT(b,null)))},
ng(a,b){return A.eS(a)+": type '"+A.aT(A.lQ(a),null)+"' is not a subtype of type '"+b+"'"},
b1(a,b){return new A.eg("TypeError: "+A.ng(a,b))},
rt(a){var s=this
return s.x.b(a)||A.lh(v.typeUniverse,s).b(a)},
ry(a){return a!=null},
cX(a){if(a!=null)return a
throw A.a4(A.b1(a,"Object"),new Error())},
rC(a){return!0},
qR(a){return a},
nH(a){return!1},
lL(a){return!0===a||!1===a},
lE(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a4(A.b1(a,"bool"),new Error())},
qP(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a4(A.b1(a,"bool?"),new Error())},
nw(a){if(typeof a=="number")return a
throw A.a4(A.b1(a,"double"),new Error())},
qQ(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a4(A.b1(a,"double?"),new Error())},
cY(a){return typeof a=="number"&&Math.floor(a)===a},
w(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a4(A.b1(a,"int"),new Error())},
em(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a4(A.b1(a,"int?"),new Error())},
rx(a){return typeof a=="number"},
nx(a){if(typeof a=="number")return a
throw A.a4(A.b1(a,"num"),new Error())},
ny(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a4(A.b1(a,"num?"),new Error())},
rA(a){return typeof a=="string"},
A(a){if(typeof a=="string")return a
throw A.a4(A.b1(a,"String"),new Error())},
h4(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a4(A.b1(a,"String?"),new Error())},
q(a){if(A.nG(a))return a
throw A.a4(A.b1(a,"JSObject"),new Error())},
lF(a){if(a==null)return a
if(A.nG(a))return a
throw A.a4(A.b1(a,"JSObject?"),new Error())},
nN(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aT(a[q],b)
return s},
t_(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.nN(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aT(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
nD(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.i([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.l(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aT(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aT(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aT(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aT(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aT(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aT(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aT(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aT(a.x,b)+">"
if(l===8){p=A.tx(a.x)
o=a.y
return o.length>0?p+("<"+A.nN(o,b)+">"):p}if(l===10)return A.t_(a,b)
if(l===11)return A.nD(a,b,null)
if(l===12)return A.nD(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
tx(a){var s=A.of(a)
if(s!=null)return s
return"minified:"+a},
qI(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
qH(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.jQ(a,b,!1)
else if(typeof m=="number"){s=m
r=A.ej(a,5,"#")
q=A.jV(s)
for(p=0;p<s;++p)q[p]=r
o=A.ei(a,b,q)
n[b]=o
return o}else return m},
qG(a,b){return A.nt(a.tR,b)},
qF(a,b){return A.nt(a.eT,b)},
jQ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.nq(a,null,b,!1)
r.set(b,s)
return s},
ek(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.nq(a,b,c,!0)
q.set(c,r)
return r},
nr(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.lA(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
nq(a,b,c,d){return A.qv(A.qp(a,b,c,d))},
c0(a,b){b.a=A.rm
b.b=A.rn
return b},
ej(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b6(null,null)
s.w=b
s.as=c
r=A.c0(a,s)
a.eC.set(c,r)
return r},
no(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.qD(a,b,r,c)
a.eC.set(r,s)
return s},
qD(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cy(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.d3(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.b6(null,null)
q.w=6
q.x=b
q.as=c
return A.c0(a,q)},
nn(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.qB(a,b,r,c)
a.eC.set(r,s)
return s},
qB(a,b,c,d){var s,r
if(d){s=b.w
if(A.cy(b)||b===t.K)return b
else if(s===1)return A.ei(a,"as",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.b6(null,null)
r.w=7
r.x=b
r.as=c
return A.c0(a,r)},
qE(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b6(null,null)
s.w=13
s.x=b
s.as=q
r=A.c0(a,s)
a.eC.set(q,r)
return r},
eh(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
qA(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ei(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.eh(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b6(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.c0(a,r)
a.eC.set(p,q)
return q},
lA(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.eh(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b6(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.c0(a,o)
a.eC.set(q,n)
return n},
np(a,b,c){var s,r,q="+"+(b+"("+A.eh(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b6(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.c0(a,s)
a.eC.set(q,r)
return r},
nm(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.eh(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.eh(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.qA(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b6(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.c0(a,p)
a.eC.set(r,o)
return o},
lB(a,b,c,d){var s,r=b.as+("<"+A.eh(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.qC(a,b,c,r,d)
a.eC.set(r,s)
return s},
qC(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.jV(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cv(a,b,r,0)
m=A.d_(a,c,r,0)
return A.lB(a,n,m,c!==m)}}l=new A.b6(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.c0(a,l)},
qp(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
qv(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.qr(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.nj(a,r,l,k,!1)
else if(q===46)r=A.nj(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cr(a.u,a.e,k.pop()))
break
case 94:k.push(A.qE(a.u,k.pop()))
break
case 35:k.push(A.ej(a.u,5,"#"))
break
case 64:k.push(A.ej(a.u,2,"@"))
break
case 126:k.push(A.ej(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.qt(a,k)
break
case 38:A.qs(a,k)
break
case 63:p=a.u
k.push(A.no(p,A.cr(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.nn(p,A.cr(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.qq(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.nk(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.qw(a.u,a.e,o)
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
return A.cr(a.u,a.e,m)},
qr(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
nj(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.qI(s,o.x)[p]
if(n==null)A.d('No "'+p+'" in "'+A.pI(o)+'"')
d.push(A.ek(s,o,n))}else d.push(p)
return m},
qt(a,b){var s,r=a.u,q=A.ni(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ei(r,p,q))
else{s=A.cr(r,a.e,p)
switch(s.w){case 11:b.push(A.lB(r,s,q,a.n))
break
default:b.push(A.lA(r,s,q))
break}}},
qq(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.ni(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cr(p,a.e,o)
q=new A.fM()
q.a=s
q.b=n
q.c=m
b.push(A.nm(p,r,q))
return
case-4:b.push(A.np(p,b.pop(),s))
return
default:throw A.b(A.eF("Unexpected state under `()`: "+A.B(o)))}},
qs(a,b){var s=b.pop()
if(0===s){b.push(A.ej(a.u,1,"0&"))
return}if(1===s){b.push(A.ej(a.u,4,"1&"))
return}throw A.b(A.eF("Unexpected extended operation "+A.B(s)))},
ni(a,b){var s=b.splice(a.p)
A.nk(a.u,a.e,s)
a.p=b.pop()
return s},
cr(a,b,c){if(typeof c=="string")return A.ei(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.qu(a,b,c)}else return c},
nk(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cr(a,b,c[s])},
qw(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cr(a,b,c[s])},
qu(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.b(A.eF("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.b(A.eF("Bad index "+c+" for "+b.j(0)))},
uc(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ac(a,b,null,c,null)
r.set(c,s)}return s},
ac(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cy(d))return!0
s=b.w
if(s===4)return!0
if(A.cy(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ac(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.ac(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ac(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ac(a,b.x,c,d,e))return!1
return A.ac(a,A.lh(a,b),c,d,e)}if(s===6)return A.ac(a,p,c,d,e)&&A.ac(a,b.x,c,d,e)
if(q===7){if(A.ac(a,b,c,d.x,e))return!0
return A.ac(a,b,c,A.lh(a,d),e)}if(q===6)return A.ac(a,b,c,p,e)||A.ac(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.W)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.ac(a,j,c,i,e)||!A.ac(a,i,e,j,c))return!1}return A.nF(a,b.x,c,d.x,e)}if(q===11){if(b===t.W)return!0
if(p)return!1
return A.nF(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.ru(a,b,c,d,e)}if(o&&q===10)return A.rz(a,b,c,d,e)
return!1},
nF(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
ru(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ek(a,b,r[o])
return A.nv(a,p,null,c,d.y,e)}return A.nv(a,b.y,null,c,d.y,e)},
nv(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ac(a,b[s],d,e[s],f))return!1
return!0},
rz(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ac(a,r[s],c,q[s],e))return!1
return!0},
d3(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.cy(a))if(s!==6)r=s===7&&A.d3(a.x)
return r},
cy(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
nt(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
jV(a){return a>0?new Array(a):v.typeUniverse.sEA},
b6:function b6(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fM:function fM(){this.c=this.b=this.a=null},
jP:function jP(a){this.a=a},
fL:function fL(){},
eg:function eg(a){this.a=a},
q4(){var s,r,q
if(self.scheduleImmediate!=null)return A.tJ()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.d2(new A.j1(s),1)).observe(r,{childList:true})
return new A.j0(s,r,q)}else if(self.setImmediate!=null)return A.tK()
return A.tL()},
q5(a){self.scheduleImmediate(A.d2(new A.j2(t.M.a(a)),0))},
q6(a){self.setImmediate(A.d2(new A.j3(t.M.a(a)),0))},
q7(a){A.mW(B.aY,t.M.a(a))},
mW(a,b){var s=B.a.p(a.a,1000)
return A.qy(s,b)},
qy(a,b){var s=new A.jN()
s.fT(a,b)
return s},
I(a){return new A.fF(new A.Y($.V,a.h("Y<0>")),a.h("fF<0>"))},
H(a,b){a.$2(0,null)
b.b=!0
return b.a},
k(a,b){A.qS(a,b)},
G(a,b){b.d6(a)},
F(a,b){b.d7(A.ae(a),A.c3(a))},
qS(a,b){var s,r,q=new A.k_(b),p=new A.k0(b)
if(a instanceof A.Y)a.eQ(q,p,t.z)
else{s=t.z
if(a instanceof A.Y)a.fn(q,p,s)
else{r=new A.Y($.V,t._)
r.a=8
r.c=a
r.eQ(q,p,s)}}},
J(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.V
return r.eD(r,t.cm.a(new A.kr(s)),t.H,t.S,t.z)},
nl(a,b,c){return 0},
hH(a){var s
if(t.C.b(a)){s=a.gba()
if(s!=null)return s}return B.K},
mB(a,b){var s
if(!b.b(null))throw A.b(A.b3(null,"computation","The type parameter is not nullable"))
s=new A.Y($.V,b.h("Y<0>"))
A.pM(a,new A.hL(null,s,b))
return s},
rp(a,b){var s=$.V
if(s===B.u)return null
s.hr(s,a,b)
return null},
rq(a,b){if($.V!==B.u)A.rp(a,b)
if(b==null)if(t.C.b(a)){b=a.gba()
if(b==null){A.mP(a,B.K)
b=B.K}}else b=B.K
else if(t.C.b(a))A.mP(a,b)
return new A.aY(a,b)},
ju(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.pJ()
b.cq(new A.aY(new A.aX(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.ex(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.bt()
b.bO(n.a)
A.cn(b,p)
return}b.a^=2
o=b.b
o.bu(o,new A.jv(n,b))},
cn(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.cK(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.cn(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.V
if(h!==i)$.V=i
else h=null
d=d.c
if((d&15)===8)new A.jz(q,e,n).$0()
else if(o){if((d&1)!==0)new A.jy(q,j).$0()}else if((d&2)!==0)new A.jx(e,q).$0()
if(h!=null)$.V=h
d=q.c
if(d instanceof A.Y){p=q.a.$ti
p=p.h("as<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bT(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.ju(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bT(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
t0(a,b){var s=t.U
if(s.b(a))return b.eD(b,s.a(a),t.z,t.K,t.l)
s=t.w
if(s.b(a))return b.eF(b,s.a(a),t.z,t.K)
throw A.b(A.b3(a,"onError",u.c))},
rN(){var s,r
for(s=$.cZ;s!=null;s=$.cZ){$.ep=null
r=s.b
$.cZ=r
if(r==null)$.eo=null
s.a.$0()}},
tl(){$.lM=!0
try{A.rN()}finally{$.ep=null
$.lM=!1
if($.cZ!=null)$.m7().$1(A.nW())}},
nO(a){var s=new A.fG(a),r=$.eo
if(r==null){$.cZ=$.eo=s
if(!$.lM)$.m7().$1(A.nW())}else $.eo=r.b=s},
tf(a){var s,r,q,p=$.cZ
if(p==null){A.nO(a)
$.ep=$.eo
return}s=new A.fG(a)
r=$.ep
if(r==null){s.b=p
$.cZ=$.ep=s}else{q=r.b
s.b=q
$.ep=r.b=s
if(q==null)$.eo=s}},
uK(a,b){A.eu(a,"stream",t.K)
return new A.fY(b.h("fY<0>"))},
pM(a,b){var s=$.V
if(s===B.u)return s.e2(s,a,t.M.a(b))
return s.e2(s,a,t.M.a(s.iv(b)))},
ta(a,b){A.tf(new A.kk(a,b))},
tb(a,b){if(B.u!==a)b=a.eZ(b,t.H)
A.nO(b)},
j1:function j1(a){this.a=a},
j0:function j0(a,b,c){this.a=a
this.b=b
this.c=c},
j2:function j2(a){this.a=a},
j3:function j3(a){this.a=a},
jN:function jN(){},
jO:function jO(a,b){this.a=a
this.b=b},
fF:function fF(a,b){this.a=a
this.b=!1
this.$ti=b},
k_:function k_(a){this.a=a},
k0:function k0(a){this.a=a},
kr:function kr(a){this.a=a},
ee:function ee(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
cW:function cW(a,b){this.a=a
this.$ti=b},
aY:function aY(a,b){this.a=a
this.b=b},
hL:function hL(a,b,c){this.a=a
this.b=b
this.c=c},
fJ:function fJ(){},
e_:function e_(a,b){this.a=a
this.$ti=b},
cm:function cm(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
Y:function Y(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
jr:function jr(a,b){this.a=a
this.b=b},
jw:function jw(a,b){this.a=a
this.b=b},
jv:function jv(a,b){this.a=a
this.b=b},
jt:function jt(a,b){this.a=a
this.b=b},
js:function js(a,b){this.a=a
this.b=b},
jz:function jz(a,b,c){this.a=a
this.b=b
this.c=c},
jA:function jA(a,b){this.a=a
this.b=b},
jB:function jB(a){this.a=a},
jy:function jy(a,b){this.a=a
this.b=b},
jx:function jx(a,b){this.a=a
this.b=b},
fG:function fG(a){this.a=a
this.b=null},
fY:function fY(a){this.$ti=a},
ii:function ii(){},
ik:function ik(a,b,c){this.a=a
this.b=b
this.c=c},
ij:function ij(a,b){this.a=a
this.b=b},
kk:function kk(a,b){this.a=a
this.b=b},
ps(a,b){return new A.bs(a.h("@<0>").O(b).h("bs<1,2>"))},
fc(a,b,c){return b.h("@<0>").O(c).h("mI<1,2>").a(A.tY(a,new A.bs(b.h("@<0>").O(c).h("bs<1,2>"))))},
ai(a,b){return new A.bs(a.h("@<0>").O(b).h("bs<1,2>"))},
pt(a){return new A.bE(a.h("bE<0>"))},
aZ(a){return new A.bE(a.h("bE<0>"))},
ce(a,b){return b.h("mJ<0>").a(A.tZ(a,new A.bE(b.h("bE<0>"))))},
ly(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
qo(a,b,c){var s=new A.cq(a,b,c.h("cq<0>"))
s.c=a.e
return s},
la(a){var s,r
if(A.lW(a))return"{...}"
s=new A.bh("")
try{r={}
B.b.l($.aU,a)
s.a+="{"
r.a=!0
a.b5(0,new A.hV(r,s))
s.a+="}"}finally{if(0>=$.aU.length)return A.a($.aU,-1)
$.aU.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bE:function bE(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fQ:function fQ(a){this.a=a
this.b=null},
cq:function cq(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
x:function x(){},
a2:function a2(){},
hU:function hU(a){this.a=a},
hV:function hV(a,b){this.a=a
this.b=b},
bV:function bV(){},
ec:function ec(){},
rR(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.ae(r)
q=A.u(String(s),null,null)
throw A.b(q)}q=A.k4(p)
return q},
k4(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.fO(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.k4(a[s])
return a},
qK(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.oK()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
qJ(a,b,c,d){var s=a?$.oJ():$.oI()
if(s==null)return null
if(0===c&&d===b.length)return A.ns(s,b)
return A.ns(s,b.subarray(c,d))},
ns(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
ms(a,b,c,d,e,f){if(B.a.B(f,4)!==0)throw A.b(A.u("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.b(A.u("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.b(A.u("Invalid base64 padding, more than two '=' characters",a,b))},
qb(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m,l,k,j,i=a0>>>2,h=3-(a0&3)
for(s=b.length,r=a.length,q=f.$flags|0,p=c,o=0;p<d;++p){if(!(p<s))return A.a(b,p)
n=b[p]
o|=n
i=(i<<8|n)&16777215;--h
if(h===0){m=g+1
l=i>>>18&63
if(!(l<r))return A.a(a,l)
q&2&&A.c(f)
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
q&2&&A.c(f)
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
q&2&&A.c(f)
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
throw A.b(A.b3(b,"Not a byte value at index "+p+": 0x"+B.a.ai(b[p],16),null))},
qa(a,b,c,d,a0,a1){var s,r,q,p,o,n,m,l,k,j,i="Invalid encoding before padding",h="Invalid character",g=B.a.m(a1,2),f=a1&3,e=$.m8()
for(s=a.length,r=e.length,q=d.$flags|0,p=b,o=0;p<c;++p){if(!(p<s))return A.a(a,p)
n=a.charCodeAt(p)
o|=n
m=n&127
if(!(m<r))return A.a(e,m)
l=e[m]
if(l>=0){g=(g<<6|l)&16777215
f=f+1&3
if(f===0){k=a0+1
q&2&&A.c(d)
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
if(f===3){if((g&3)!==0)throw A.b(A.u(i,a,p))
k=a0+1
q&2&&A.c(d)
s=d.length
if(!(a0<s))return A.a(d,a0)
d[a0]=g>>>10
if(!(k<s))return A.a(d,k)
d[k]=g>>>2}else{if((g&15)!==0)throw A.b(A.u(i,a,p))
q&2&&A.c(d)
if(!(a0<d.length))return A.a(d,a0)
d[a0]=g>>>4}j=(3-f)*3
if(n===37)j+=2
return A.n7(a,p+1,c,-j-1)}throw A.b(A.u(h,a,p))}if(o>=0&&o<=127)return(g<<2|f)>>>0
for(p=b;p<c;++p){if(!(p<s))return A.a(a,p)
if(a.charCodeAt(p)>127)break}throw A.b(A.u(h,a,p))},
q8(a,b,c,d){var s=A.q9(a,b,c),r=(d&3)+(s-b),q=B.a.m(r,2)*3,p=r&3
if(p!==0&&s<c)q+=p-1
if(q>0)return new Uint8Array(q)
return $.oy()},
q9(a,b,c){var s,r=a.length,q=c,p=q,o=0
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
n7(a,b,c,d){var s,r,q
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
if(b===c)break}if(b!==c)throw A.b(A.u("Invalid padding character",a,b))
return-s-1},
mG(a,b,c){return new A.dz(a,b)},
r6(a){return a.bo()},
qm(a,b){return new A.jH(a,[],A.tP())},
qn(a,b,c){var s,r=new A.bh(""),q=A.qm(r,b)
q.ci(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
qL(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
fO:function fO(a,b){this.a=a
this.b=b
this.c=null},
fP:function fP(a){this.a=a},
jT:function jT(){},
jS:function jS(){},
eC:function eC(){},
h2:function h2(){},
eD:function eD(a){this.a=a},
h1:function h1(){},
de:function de(a,b){this.a=a
this.b=b},
cB:function cB(a){this.a=a},
df:function df(a){this.a=a},
j5:function j5(a){this.a=0
this.b=a},
eH:function eH(){},
j4:function j4(){this.a=0},
eM:function eM(){},
cS:function cS(a){this.a=a},
aw:function aw(){},
M:function M(){},
eQ:function eQ(){},
dz:function dz(a,b){this.a=a
this.b=b},
f7:function f7(a,b){this.a=a
this.b=b},
f6:function f6(){},
f9:function f9(a){this.b=a},
f8:function f8(a){this.a=a},
jI:function jI(){},
jJ:function jJ(a,b){this.a=a
this.b=b},
jH:function jH(a,b,c){this.c=a
this.a=b
this.b=c},
fa:function fa(){},
fb:function fb(a,b){this.a=a
this.b=b},
fy:function fy(){},
fA:function fA(){},
jU:function jU(a){this.b=0
this.c=a},
fz:function fz(a){this.a=a},
h3:function h3(a){this.a=a
this.b=16
this.c=0},
ne(a,b){var s=A.qi(a,b)
if(s==null)throw A.b(A.u("Could not parse BigInt",a,null))
return s},
qf(a,b){var s,r,q=$.a6(),p=a.length,o=4-p%4
if(o===4)o=0
for(s=0,r=0;r<p;++r){s=s*10+a.charCodeAt(r)-48;++o
if(o===4){q=q.T(0,$.m9()).u(0,A.bY(s))
s=0
o=0}}if(b)return q.ac(0)
return q},
ls(a){if(48<=a&&a<=57)return a-48
return(a|32)-97+10},
qg(a,b,c){var s,r,q,p,o,n,m,l=a.length,k=l-b,j=B.w.ix(k/4),i=new Uint16Array(j),h=j-1,g=k-h*4
for(s=b,r=0,q=0;q<g;++q,s=p){p=s+1
if(!(s<l))return A.a(a,s)
o=A.ls(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}n=h-1
if(!(h>=0&&h<j))return A.a(i,h)
i[h]=r
for(;s<l;n=m){for(r=0,q=0;q<4;++q,s=p){p=s+1
if(!(s>=0&&s<l))return A.a(a,s)
o=A.ls(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}m=n-1
if(!(n>=0&&n<j))return A.a(i,n)
i[n]=r}if(j===1){if(0>=j)return A.a(i,0)
l=i[0]===0}else l=!1
if(l)return $.a6()
l=A.a3(j,i)
return new A.P(l===0?!1:c,i,l)},
qh(a,b,c){var s,r,q,p=$.a6(),o=A.bY(b)
for(s=a.length,r=0;r<s;++r){q=A.ls(a.charCodeAt(r))
if(q>=b)return null
p=p.T(0,o).u(0,A.bY(q))}if(c)return p.ac(0)
return p},
qi(a,b){var s,r,q,p,o,n,m,l=null
if(a==="")return l
s=$.oA().c8(a)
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
if(b<2||b>36)throw A.b(A.a8(b,2,36,"radix",l))
if(b===10&&o!=null)return A.qf(o,p)
if(b===16)r=o!=null||m!=null
else r=!1
if(r){if(o==null){m.toString
r=m}else r=o
return A.qg(r,0,p)}r=o==null?m:o
if(r==null){n.toString
r=n}return A.qh(r,b,p)},
a3(a,b){var s,r=b.length
for(;;){if(a>0){s=a-1
if(!(s<r))return A.a(b,s)
s=b[s]===0}else s=!1
if(!s)break;--a}return a},
cR(a,b,c,d){var s,r,q,p=new Uint16Array(d),o=c-b
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q>=0&&q<s))return A.a(a,q)
q=a[q]
if(!(r<d))return A.a(p,r)
p[r]=q}return p},
cQ(a){var s
if(a===0)return $.a6()
if(a===1)return $.af()
if(a===2)return $.mb()
if(Math.abs(a)<4294967296)return A.bY(B.a.cf(a))
s=A.qc(a)
return s},
bY(a){var s,r,q,p,o=a<0
if(o){if(a===-9223372036854776e3){s=new Uint16Array(4)
s[3]=32768
r=A.a3(4,s)
return new A.P(r!==0,s,r)}a=-a}if(a<65536){s=new Uint16Array(1)
s[0]=a
r=A.a3(1,s)
return new A.P(r===0?!1:o,s,r)}if(a<=4294967295){s=new Uint16Array(2)
s[0]=a&65535
s[1]=B.a.m(a,16)
r=A.a3(2,s)
return new A.P(r===0?!1:o,s,r)}r=B.a.p(B.a.gC(a)-1,16)+1
s=new Uint16Array(r)
for(q=0;a!==0;q=p){p=q+1
if(!(q<r))return A.a(s,q)
s[q]=a&65535
a=B.a.p(a,65536)}r=A.a3(r,s)
return new A.P(r===0?!1:o,s,r)},
qc(a){var s,r,q,p,o,n,m,l
if(isNaN(a)||a==1/0||a==-1/0)throw A.b(A.E("Value must be finite: "+a,null))
s=a<0
if(s)a=-a
a=Math.floor(a)
if(a===0)return $.a6()
r=$.oz()
for(q=r.$flags|0,p=0;p<8;++p){q&2&&A.c(r)
if(!(p<8))return A.a(r,p)
r[p]=0}q=J.ew(B.d.gP(r))
q.$flags&2&&A.c(q,13)
q.setFloat64(0,a,!0)
o=(r[7]<<4>>>0)+(r[6]>>>4)-1075
n=new Uint16Array(4)
n[0]=(r[1]<<8>>>0)+r[0]
n[1]=(r[3]<<8>>>0)+r[2]
n[2]=(r[5]<<8>>>0)+r[4]
n[3]=r[6]&15|16
m=new A.P(!1,n,4)
if(o<0)l=m.al(0,-o)
else l=o>0?m.n(0,o):m
if(s)return l.ac(0)
return l},
lt(a,b,c,d){var s,r,q,p,o
if(b===0)return 0
if(c===0&&d===a)return b
for(s=b-1,r=a.length,q=d.$flags|0;s>=0;--s){p=s+c
if(!(s<r))return A.a(a,s)
o=a[s]
q&2&&A.c(d)
if(!(p>=0&&p<d.length))return A.a(d,p)
d[p]=o}for(s=c-1;s>=0;--s){q&2&&A.c(d)
if(!(s<d.length))return A.a(d,s)
d[s]=0}return b+c},
nd(a,b,c,d){var s,r,q,p,o,n,m,l=B.a.p(c,16),k=B.a.B(c,16),j=16-k,i=B.a.n(1,j)-1
for(s=b-1,r=a.length,q=d.$flags|0,p=0;s>=0;--s){if(!(s<r))return A.a(a,s)
o=a[s]
n=s+l+1
m=B.a.aV(o,j)
q&2&&A.c(d)
if(!(n>=0&&n<d.length))return A.a(d,n)
d[n]=(m|p)>>>0
p=B.a.n(o&i,k)}q&2&&A.c(d)
if(!(l>=0&&l<d.length))return A.a(d,l)
d[l]=p},
lu(a,b,c,d){var s,r,q,p=B.a.p(c,16)
if(B.a.B(c,16)===0)return A.lt(a,b,p,d)
s=b+p+1
A.nd(a,b,c,d)
for(r=d.$flags|0,q=p;--q,q>=0;){r&2&&A.c(d)
if(!(q<d.length))return A.a(d,q)
d[q]=0}r=s-1
if(!(r>=0&&r<d.length))return A.a(d,r)
if(d[r]===0)s=r
return s},
bZ(a,b,c,d){var s,r,q,p,o,n,m=B.a.p(c,16),l=B.a.B(c,16),k=16-l,j=B.a.n(1,l)-1,i=a.length
if(!(m>=0&&m<i))return A.a(a,m)
s=B.a.aV(a[m],l)
r=b-m-1
for(q=d.$flags|0,p=0;p<r;++p){o=p+m+1
if(!(o<i))return A.a(a,o)
n=a[o]
o=B.a.n((n&j)>>>0,k)
q&2&&A.c(d)
if(!(p<d.length))return A.a(d,p)
d[p]=(o|s)>>>0
s=B.a.aV(n,l)}q&2&&A.c(d)
if(!(r>=0&&r<d.length))return A.a(d,r)
d[r]=s},
ak(a,b,c,d){var s,r,q,p,o=b-d
if(o===0)for(s=b-1,r=a.length,q=c.length;s>=0;--s){if(!(s<r))return A.a(a,s)
p=a[s]
if(!(s<q))return A.a(c,s)
o=p-c[s]
if(o!==0)return o}return o},
bj(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.a(a,o)
n=a[o]
if(!(o<r))return A.a(c,o)
p+=n+c[o]
q&2&&A.c(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=p>>>16}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.a(a,o)
p+=a[o]
q&2&&A.c(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=p>>>16}q&2&&A.c(e)
if(!(b>=0&&b<e.length))return A.a(e,b)
e[b]=p},
Q(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.a(a,o)
n=a[o]
if(!(o<r))return A.a(c,o)
p+=n-c[o]
q&2&&A.c(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=0-(B.a.m(p,16)&1)}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.a(a,o)
p+=a[o]
q&2&&A.c(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=0-(B.a.m(p,16)&1)}},
lv(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k
if(a===0)return
for(s=b.length,r=d.length,q=d.$flags|0,p=0;--f,f>=0;e=l,c=o){o=c+1
if(!(c<s))return A.a(b,c)
n=b[c]
if(!(e>=0&&e<r))return A.a(d,e)
m=a*n+d[e]+p
l=e+1
q&2&&A.c(d)
d[e]=m&65535
p=B.a.p(m,65536)}for(;p!==0;e=l){if(!(e>=0&&e<r))return A.a(d,e)
k=d[e]+p
l=e+1
q&2&&A.c(d)
d[e]=k&65535
p=B.a.p(k,65536)}},
qe(a,b,c,d,e){var s,r,q=b+d
for(s=e.$flags|0,r=q;--r,r>=0;){s&2&&A.c(e)
if(!(r<e.length))return A.a(e,r)
e[r]=0}for(s=c.length,r=0;r<d;){if(!(r<s))return A.a(c,r)
A.lv(c[r],a,0,e,r,b);++r}return q},
qd(a,b,c){var s,r,q,p=b.length
if(!(c>=0&&c<p))return A.a(b,c)
s=b[c]
if(s===a)return 65535
r=c-1
if(!(r>=0&&r<p))return A.a(b,r)
q=B.a.U((s<<16|b[r])>>>0,a)
if(q>65535)return 65535
return q},
n8(b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="Not coprime",a8="must not be zero",a9=b5.c,b0=b6.c,b1=a9>b0?a9:b0,b2=A.cR(b5.b,0,a9,b1),b3=A.cR(b6.b,0,b0,b1),b4=0
if(b7){if(b0===1){if(0>=b3.length)return A.a(b3,0)
s=b3[0]===1}else s=!1
if(s)return $.af()
if(b0!==0){if(0>=b3.length)return A.a(b3,0)
if((b3[0]&1)===0){if(0>=b2.length)return A.a(b2,0)
s=(b2[0]&1)===0}else s=!1}else s=!0
if(s)throw A.b(A.l3(a7))
r=b1}else{if(a9===0)throw A.b(A.b3(0,"this",a8))
if(b0===0)throw A.b(A.b3(0,"other",a8))
if(a9===1){if(0>=b2.length)return A.a(b2,0)
s=b2[0]===1}else s=!1
if(!s)if(b0===1){if(0>=b3.length)return A.a(b3,0)
s=b3[0]===1}else s=!1
else s=!0
if(s)return $.af()
if(0>=b2.length)return A.a(b2,0)
s=b3.length
for(;;){if((b2[0]&1)===0){if(0>=s)return A.a(b3,0)
q=(b3[0]&1)===0}else q=!1
if(!q)break
A.bZ(b2,a9,1,b2)
A.bZ(b3,b0,1,b3);++b4}if(b4>=16){p=B.a.p(b4,16)
a9-=p
b0-=p
r=b1-p}else r=b1
if(0>=s)return A.a(b3,0)
if((b3[0]&1)===1){o=b0
b0=a9
a9=o
o=b3
b3=b2
b2=o}}n=A.cR(b2,0,a9,b1)
m=A.cR(b3,0,b0,b1+2)
if(0>=b2.length)return A.a(b2,0)
l=(b2[0]&1)===0
k=r+1
j=k+2
i=$.oM()
if(l){i=new Uint16Array(j)
if(0>=j)return A.a(i,0)
i[0]=1
h=new Uint16Array(j)}else h=i
g=new Uint16Array(j)
f=new Uint16Array(j)
if(0>=j)return A.a(f,0)
f[0]=1
for(s=n.length,q=m.length,e=h.length,d=i.length,c=!1,b=!1,a=!1,a0=!1;;){if(0>=s)return A.a(n,0)
while((n[0]&1)===0){A.bZ(n,r,1,n)
if(l){if(0>=d)return A.a(i,0)
if((i[0]&1)!==1){if(0>=j)return A.a(g,0)
a1=(g[0]&1)===1}else a1=!0
if(a1){if(c){if(!(r>=0&&r<d))return A.a(i,r)
c=i[r]!==0||A.ak(i,r,b3,r)>0
if(c)A.Q(i,k,b3,r,i)
else A.Q(b3,r,i,r,i)}else A.bj(i,k,b3,r,i)
if(a)A.bj(g,k,b2,r,g)
else{if(!(r>=0&&r<j))return A.a(g,r)
a1=g[r]!==0||A.ak(g,r,b2,r)>0
if(a1)A.Q(g,k,b2,r,g)
else A.Q(b2,r,g,r,g)
a=!a1}}A.bZ(i,k,1,i)}else{if(0>=j)return A.a(g,0)
if((g[0]&1)===1)if(a)A.bj(g,k,b2,r,g)
else{if(!(r>=0&&r<j))return A.a(g,r)
a1=g[r]!==0||A.ak(g,r,b2,r)>0
if(a1)A.Q(g,k,b2,r,g)
else A.Q(b2,r,g,r,g)
a=!a1}}A.bZ(g,k,1,g)}if(0>=q)return A.a(m,0)
while((m[0]&1)===0){A.bZ(m,r,1,m)
if(l){if(0>=e)return A.a(h,0)
if((h[0]&1)===1||(f[0]&1)===1){if(b){if(!(r>=0&&r<e))return A.a(h,r)
b=h[r]!==0||A.ak(h,r,b3,r)>0
if(b)A.Q(h,k,b3,r,h)
else A.Q(b3,r,h,r,h)}else A.bj(h,k,b3,r,h)
if(a0)A.bj(f,k,b2,r,f)
else{if(!(r>=0&&r<j))return A.a(f,r)
a1=f[r]!==0||A.ak(f,r,b2,r)>0
if(a1)A.Q(f,k,b2,r,f)
else A.Q(b2,r,f,r,f)
a0=!a1}}A.bZ(h,k,1,h)}else if((f[0]&1)===1)if(a0)A.bj(f,k,b2,r,f)
else{if(!(r>=0&&r<j))return A.a(f,r)
a1=f[r]!==0||A.ak(f,r,b2,r)>0
if(a1)A.Q(f,k,b2,r,f)
else A.Q(b2,r,f,r,f)
a0=!a1}A.bZ(f,k,1,f)}if(A.ak(n,r,m,r)>=0){A.Q(n,r,m,r,n)
if(l)if(c===b){a2=A.ak(i,k,h,k)
if(a2>0)A.Q(i,k,h,k,i)
else{A.Q(h,k,i,k,i)
c=!c&&a2!==0}}else A.bj(i,k,h,k,i)
if(a===a0){a3=A.ak(g,k,f,k)
if(a3>0)A.Q(g,k,f,k,g)
else{A.Q(f,k,g,k,g)
a=!a&&a3!==0}}else A.bj(g,k,f,k,g)}else{A.Q(m,r,n,r,m)
if(l)if(b===c){a4=A.ak(h,k,i,k)
if(a4>0)A.Q(h,k,i,k,h)
else{A.Q(i,k,h,k,h)
b=!b&&a4!==0}}else A.bj(h,k,i,k,h)
if(a0===a){a5=A.ak(f,k,g,k)
if(a5>0)A.Q(f,k,g,k,f)
else{A.Q(g,k,f,k,f)
a0=!a0&&a5!==0}}else A.bj(f,k,g,k,f)}a6=r
for(;;){if(a6>0){a1=a6-1
if(!(a1<s))return A.a(n,a1)
a1=n[a1]===0}else a1=!1
if(!a1)break;--a6}if(a6===0)break}if(!b7){s=A.a3(b4>0?A.lu(m,r,b4,m):r,m)
return new A.P(!1,m,s)}a6=r-1
for(;;){if(a6>0){if(!(a6<q))return A.a(m,a6)
s=m[a6]===0}else s=!1
if(!s)break;--a6}if(a6===0){if(0>=q)return A.a(m,0)
s=m[0]!==1}else s=!0
if(s)throw A.b(A.l3(a7))
if(a0){if(!(r>=0&&r<j))return A.a(f,r)
for(;;){if(!(f[r]!==0||A.ak(f,r,b2,r)>0))break
A.Q(f,k,b2,r,f)}A.Q(b2,r,f,r,f)}else{if(!(r>=0&&r<j))return A.a(f,r)
for(;;){if(!(f[r]!==0||A.ak(f,r,b2,r)>=0))break
A.Q(f,k,b2,r,f)}}s=A.a3(r,f)
return new A.P(!1,f,s)},
hb(a,b,c){var s
A.A(a)
A.em(c)
t.ck.a(b)
s=A.lf(a,c)
if(s!=null)return s
if(b!=null)return b.$1(a)
throw A.b(A.u(a,null,null))},
pj(a,b){a=A.a4(a,new Error())
if(a==null)a=A.cX(a)
a.stack=b.j(0)
throw a},
cJ(a,b,c,d){var s,r=c?J.mE(a,d):J.hP(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
l8(a,b,c){var s,r=A.i([],c.h("C<0>"))
for(s=J.bn(a);s.t();)B.b.l(r,c.a(s.gD()))
if(b)return r
r.$flags=1
return r},
b_(a,b){var s,r
if(Array.isArray(a))return A.i(a.slice(0),b.h("C<0>"))
s=A.i([],b.h("C<0>"))
for(r=J.bn(a);r.t();)B.b.l(s,r.gD())
return s},
pu(a,b,c,d){var s,r=J.hP(a,d)
for(s=0;s<a;++s)B.b.i(r,s,b.$1(s))
return r},
l9(a,b){var s=A.l8(a,!1,b)
s.$flags=3
return s},
bz(a,b,c){var s,r,q,p,o
A.aB(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.b(A.a8(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.mO(b>0||c<o?p.slice(b,c):p)}if(t.bm.b(a))return A.pL(a,b,c)
if(r)a=J.p3(a,c)
if(b>0)a=J.hi(a,b)
s=A.b_(a,t.S)
return A.mO(s)},
pL(a,b,c){var s=a.length
if(b>=s)return""
return A.pE(a,b,c==null||c>s?s:c)},
bg(a,b){return new A.dx(a,A.mF(a,!1,b,!1,!1,""))},
mV(a,b,c){var s=J.bn(b)
if(!s.t())return a
if(c.length===0){do a+=A.B(s.gD())
while(s.t())}else{a+=A.B(s.gD())
while(s.t())a=a+c+A.B(s.gD())}return a},
pJ(){return A.c3(new Error())},
eS(a){if(typeof a=="number"||A.lL(a)||a==null)return J.bK(a)
if(typeof a=="string")return JSON.stringify(a)
return A.mN(a)},
mA(a,b){A.eu(a,"error",t.K)
A.eu(b,"stackTrace",t.l)
A.pj(a,b)},
eF(a){return new A.eE(a)},
E(a,b){return new A.aX(!1,null,b,a)},
b3(a,b,c){return new A.aX(!0,a,b,c)},
hF(a,b,c){return a},
mR(a,b){return new A.bx(null,null,!0,a,b,"Value not in range")},
a8(a,b,c,d,e){return new A.bx(b,c,!0,a,d,"Invalid value")},
pG(a,b,c,d){if(a<b||a>c)throw A.b(A.a8(a,b,c,d,null))
return a},
aP(a,b,c){if(0>a||a>c)throw A.b(A.a8(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.b(A.a8(b,a,c,"end",null))
return b}return c},
aB(a,b){if(a<0)throw A.b(A.a8(a,0,null,b,null))
return a},
hN(a,b,c,d){return new A.eW(b,!0,a,d,"Index out of range")},
bX(a){return new A.bi(a)},
mY(a){return new A.fw(a)},
au(a){return new A.cg(a)},
ax(a){return new A.eP(a)},
l3(a){return new A.jq(a)},
u(a,b,c){return new A.h(a,b,c)},
pn(a,b,c){var s,r
if(A.lW(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.i([],t.s)
B.b.l($.aU,a)
try{A.rD(a,s)}finally{if(0>=$.aU.length)return A.a($.aU,-1)
$.aU.pop()}r=A.mV(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hO(a,b,c){var s,r
if(A.lW(a))return b+"..."+c
s=new A.bh(b)
B.b.l($.aU,a)
try{r=s
r.a=A.mV(r.a,a,", ")}finally{if(0>=$.aU.length)return A.a($.aU,-1)
$.aU.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
rD(a,b){var s,r,q,p,o,n,m,l=a.gE(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.t())return
s=A.B(l.gD())
B.b.l(b,s)
k+=s.length+2;++j}if(!l.t()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gD();++j
if(!l.t()){if(j<=4){B.b.l(b,A.B(p))
return}r=A.B(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gD();++j
for(;l.t();p=o,o=n){n=l.gD();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.b.l(b,"...")
return}}q=A.B(p)
r=A.B(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.l(b,m)
B.b.l(b,q)
B.b.l(b,r)},
ld(a,b,c,d){var s
if(B.t===c){s=B.a.gL(a)
b=J.bb(b)
return A.i8(A.bA(A.bA($.hd(),s),b))}if(B.t===d){s=B.a.gL(a)
b=J.bb(b)
c=J.bb(c)
return A.i8(A.bA(A.bA(A.bA($.hd(),s),b),c))}s=B.a.gL(a)
b=J.bb(b)
c=J.bb(c)
d=J.bb(d)
d=A.i8(A.bA(A.bA(A.bA(A.bA($.hd(),s),b),c),d))
return d},
mK(a){var s,r,q=$.hd()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.Z)(a),++r)q=A.bA(q,J.bb(a[r]))
return A.i8(q)},
r1(a,b){return 65536+((a&1023)<<10)+(b&1023)},
P:function P(a,b,c){this.a=a
this.b=b
this.c=c},
j7:function j7(){},
j8:function j8(){},
j6:function j6(a,b){this.a=a
this.b=b},
bp:function bp(a){this.a=a},
jp:function jp(){},
N:function N(){},
eE:function eE(a){this.a=a},
bB:function bB(){},
aX:function aX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bx:function bx(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
eW:function eW(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bi:function bi(a){this.a=a},
fw:function fw(a){this.a=a},
cg:function cg(a){this.a=a},
eP:function eP(a){this.a=a},
fj:function fj(){},
dV:function dV(){},
jq:function jq(a){this.a=a},
h:function h(a,b,c){this.a=a
this.b=b
this.c=c},
f0:function f0(){},
l:function l(){},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
ap:function ap(){},
y:function y(){},
h0:function h0(){},
i7:function i7(){this.b=this.a=0},
fp:function fp(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bh:function bh(a){this.a=a},
hY:function hY(a){this.a=a},
r_(a,b,c){t.Z.a(a)
if(A.w(c)>=1)return a.$1(b)
return a.$0()},
S(a,b){var s=new A.Y($.V,b.h("Y<0>")),r=new A.e_(s,b.h("e_<0>"))
a.then(A.d2(new A.kM(r,b),1),A.d2(new A.kN(r),1))
return s},
kM:function kM(a,b){this.a=a
this.b=b},
kN:function kN(a){this.a=a},
fN:function fN(a){this.a=a},
pc(a,b,c){return J.d6(a,b,c)},
j(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.aP(b,c,B.a.U(a.byteLength,s))
return J.d6(B.d.gP(a),a.byteOffset+b*s,(c-b)*s)},
z(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.aP(b,c,B.a.U(a.byteLength,s))
return J.c7(B.d.gP(a),a.byteOffset+b*s,(c-b)*s)},
eR:function eR(){},
l4(a,b){var s=new A.hM()
s.fN(a,b)
return s},
hM:function hM(){this.a=$
this.b=0
this.c=2147483647},
ie:function ie(){},
jW:function jW(){},
jX:function jX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ih:function ih(){},
jY:function jY(){},
pi(a,b,c,d,e){var s=A.lx(),r=A.lx(),q=A.lx(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.hK(a,d,s,r,q,p,o,n)
s.hG(c,b,e)
s.hi(B.J)
return s},
mz(a,b,c,d){var s,r=b*2,q=a.length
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
lx(){return new A.jC()},
qk(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.ql(n,m)
a.$flags&2&&A.c(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
ql(a,b){var s,r=0
do{s=A.aH(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aH(r,1)},
nh(a){var s,r
if(a<256){s=$.mc()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.mc()
r=256+A.aH(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
lz(a,b,c,d,e){return new A.jM(a,b,c,d,e)},
aH(a,b){if(a>=0)return B.a.al(a,b)
else return B.a.al(a,b)+B.a.A(2,(~b>>>0)+65536&65535)},
cT:function cT(a,b){this.a=a
this.b=b},
hK:function hK(a,b,c,d,e,f,g,h){var _=this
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
_.ag=_.af=_.by=_.c7=_.bk=_.aF=_.c6=_.y2=_.y1=_.xr=$},
b0:function b0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jC:function jC(){this.c=this.b=this.a=$},
jM:function jM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eX:function eX(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.w=_.r=0},
id:function id(){},
ig:function ig(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dW:function dW(a){var _=this
_.c=_.b=_.a=0
_.d=a
_.f=_.e=0
_.r=!1
_.w=32},
q3(a,b,c,d,e){var s,r,q,p,o,n,m,l,k
for(s=a.length,r=a.$flags|0,q=b,p=c,o=d;o>0;){n=e-p
n=n<o?n:o
for(m=0;m<n;++m){l=q+m
k=p+m
if(!(k>=0&&k<s))return A.a(a,k)
k=a[k]
r&2&&A.c(a)
if(!(l>=0&&l<s))return A.a(a,l)
a[l]=k}q+=n
p+=n
o-=n
if(p===e)p=0}return q},
n6(a,b,c,d){var s,r,q
a.$flags&2&&A.c(a,11)
s=d
r=c
q=b
do{a.setUint32(q,a.getUint32(r,!0),!0)
a.setUint32(q+4,a.getUint32(r+4,!0),!0)
q+=8
r+=8
s-=8}while(s>0)},
fC:function fC(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
dX:function dX(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.e=b},
dZ(a){return new A.io(a,null,null)},
qT(){return A.d(A.dZ("Block header is truncated"))},
rV(){return A.d(A.dZ("Raw block is truncated"))},
t6(){return A.d(A.dZ("RLE block byte is missing"))},
r2(){return A.d(A.dZ("Compressed block is truncated"))},
t5(){return A.d(A.dZ("Reserved block type"))},
qV(a){return A.d(A.dZ("Block of "+a+" bytes exceeds the block limit"))},
io:function io(a,b,c){this.a=a
this.b=b
this.c=c},
il:function il(a,b){this.a=a
this.b=b
this.c=!1},
pP(d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=d1.b,c6=A.q_(d1.x,c5),c7=A.mZ(),c8=A.mZ(),c9=new Uint32Array(256)
c9=new A.iN(c7,c8,c9,new Uint32Array(1024))
s=new Uint32Array(198)
r=new Uint32Array(3)
q=new Uint32Array(3)
p=new Uint32Array(3)
if(c6==null)o=null
else{o=B.a.U(d0,c6.a)+1
n=new Uint32Array(o)
m=new Uint32Array(o)
o=new A.iK(n,m,new Uint32Array(o))}n=A.n3(d1)?B.a.A(1,d1.c):8
n=new Uint8Array(n)
m=$.m5()===B.i?0:7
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
a5=J.hg(B.d.gP(n))
a6=d1.a
a7=a6<2||a6>=4||A.iR(d1)?B.a.A(1,d1.c):1
a7=new Uint32Array(a7)
a8=a6===1||a6>=4||A.iR(d1)?B.a.n(1,d1.d):1
a8=new Uint32Array(a8)
a9=a6>=4
b0=a9?B.a.n(1,d1.d-1)-1:0
if(a9)a9=2
else a9=A.iR(d1)?1:0
b1=c5<17
b2=b1?c5:17
b3=d1.w
b4=b3===3
if(b4){b5=B.a.A(1,b1?c5:17)
b1=b5}else b1=1
b1=new Uint32Array(b1)
b5=b4?3:4
b6=A.q1(d1)
b7=d1.c
if(b3<4)b3=4
b8=A.cP(d1)
b9=B.a.A(1,A.cP(d1))
c0=B.a.A(1,A.cP(d1))
c1=B.a.A(1,B.a.A(1,A.cP(d1)))
c2=B.a.n(1,A.cP(d1)-3)
c3=A.cP(d1)
c4=A.n3(d1)?B.a.A(1,b7):1
n=new A.iP(d1,a7,a8,b6,64-b7,b3,b8,b9,c0-1,c1-1,c2,56-b7+c3,b0,a9,b5,b2,b1,new Uint32Array(c4),n,a5,m,l,k,j,i,h,g,f,e,d,new A.iT(c,b,a,a0,a1,a2,a3,a4),new A.iS())
m=b4?3:4
l=new Uint8Array(d0+32)
m=m===3?3:4
A.j(l,0,null)
m=B.a.U(d0,m)
m=new Uint32Array((m+2)*4)
k=new Uint32Array(64)
j=new Uint32Array(32)
i=new Uint32Array(64)
h=new Int16Array(53)
g=new Uint8Array(512)
f=new Uint16Array(53)
e=new Uint32Array(54)
k=new A.iX(k,j,i,h,g,f,e,new Uint8Array(512),new A.ef(A.cN(9,36),A.cN(9,36)),new A.ef(A.cN(8,32),A.cN(8,32)),new A.ef(A.cN(9,53),A.cN(9,53)))
j=B.a.m(d0,1)
j=new Uint8Array(d0+j+1024)
i=a6===5
c5=i&&c5>=17
h=A.oh(d1)
k.Q=a6
c9.w=A.uv(d1)
c9.x=a6===0&&d1.f>0
c9.Q=A.oh(d1)
c9.as=a6<3
c8.c=c7.c=i&&d1.r>=2
n.ab()
return new A.im(c9,n,new A.iV(l,m),k,new A.iU(s),j,c6,o,c5,r,q,p,h,null)},
dY(a,b,c,d){var s=b?1:0,r=s|c<<1|d<<3
a.K(r&255)
a.K(r>>>8&255)
a.K(r>>>16&255)},
pQ(a,b,c){var s,r,q=a.length
if(!(b>=0&&b<q))return A.a(a,b)
s=a[b]
for(r=b+1;r<c;++r){if(!(r<q))return A.a(a,r)
if(a[r]!==s)return!1}return!0},
im:function im(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
pR(){var s=new Uint32Array(1024),r=new Uint32Array(1024)
return new A.ip(s,r,new Uint32Array(1024))},
ip:function ip(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0},
lk:function lk(a,b,c,d,e,f,g,h,i,j){var _=this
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
aD(a){return new A.ix(a,null,null)},
rS(a){var s,r
for(s=1,r=0;r<a;++r)s*=2
return s},
o9(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(b>=c)throw A.b(A.aD("Frame header is missing"))
s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
if((r&8)!==0)throw A.b(A.aD("Reserved bit is set in the frame header"))
q=b+1
p=(r&32)===0
o=!p
if(p){if(q>=c)throw A.b(A.aD("Window descriptor is missing"))
if(!(q<s))return A.a(a,q)
n=a[q];++q
m=A.rS(10+(n>>>3))
l=m+B.a.p(m,8)*(n&7)}else l=0
k=B.W[r&3]
j=q+k
if(j>c)throw A.b(A.aD("Dictionary id is truncated"))
for(i=0,h=0;h<k;++h){p=q+h
if(!(p<s))return A.a(a,p)
i=(i|B.a.A(a[p],h<<3>>>0))>>>0}g=r>>>6
if(g===0)f=o?1:0
else f=B.a.A(1,g)
q=j+f
if(q>c)throw A.b(A.aD("Frame content size is truncated"))
if(f>0){for(h=f-1,e=0;h>=0;--h){if(e>35184372088832)throw A.b(A.aD("Frame content size is too large to decode"))
p=j+h
if(!(p<s))return A.a(a,p)
e=e*256+a[p]}if(f===2)e+=256
d=e}else{q=j
d=null}if(o){d.toString
l=d}if(l>a0)throw A.b(A.hE("Window of "+l+" bytes is above the "+a0+" limit"))
return new A.iy(q-b,l,d,i,(r&4)!==0)},
pU(a,b){var s=b.c
if(s!=null&&a!==s)throw A.b(A.aD("Frame produced "+a+" bytes against the "+A.B(s)+" it declared"))},
ix:function ix(a,b,c){this.a=a
this.b=b
this.c=c},
iy:function iy(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iv:function iv(a,b,c){this.a=a
this.b=b
this.c=c},
pV(a,b,c,d,e,f){var s,r,q,p,o,n,m
if(c&&b<256)s=0
else if(b>=256&&b<65792)s=1
else s=b<4294967295?2:3
if(f===0)r=0
else if(f<256)r=1
else{q=f<65536?2:3
r=q}a.K(40)
a.K(181)
a.K(47)
a.K(253)
q=c?32:0
a.K((s<<6|q|r|4)>>>0)
if(!c)a.K(e-10<<3>>>0)
p=B.W[r]
for(o=0;o<p;++o)a.K(B.a.bg(f,o<<3>>>0)&255)
n=s===1?b-256:b
m=s===0?1:B.a.A(1,s)
for(o=0;o<m;++o){a.K(B.a.B(n,256))
n=B.a.p(n,256)}},
iw:function iw(a,b,c){this.a=a
this.b=b
this.c=c},
cO(a){return new A.iC(a,null,null)},
oa(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
if(a1>=a2)A.tr()
for(s=a3.$flags|0,r=a4;r>=0;--r){s&2&&A.c(a3)
if(!(r<a3.length))return A.a(a3,r)
a3[r]=0}q=A.j(a0,0,null)
if(!(a1>=0&&a1<a0.length))return A.a(a0,a1)
p=(a0[a1]&15)+5
if(p>a5)A.qM(p,a5)
o=B.a.A(1,p)
n=o+1
m=p+1
s=a4+1
l=o
k=4
j=0
i=!1
for(;;){if(!(n>1&&j<=a4))break
if(i){for(h=0,g=3;g===3;){g=A.lO(q,a1,a2,k,2)
k+=2
h+=g}j+=h
if(j>s)A.tG()
if(j>a4)break}f=(l<<1>>>0)-1-n
e=m-1
d=A.lO(q,a1,a2,k,e)
if(d<f){k+=e
c=d}else{c=A.lO(q,a1,a2,k,m)
if(c>=l)c-=f
k+=m}b=c-1
n-=b<0?-b:b
if(n<0)A.rU()
a3.$flags&2&&A.c(a3)
if(!(j>=0&&j<a3.length))return A.a(a3,j)
a3[j]=b;++j
i=b===0
if(n<l){if(n<=1)break
m=B.a.gC(n)-1+1
l=B.a.n(1,m-1)}}if(n!==1)A.rT()
a=B.a.m(k+7,3)
if(a1+a>a2)A.ts()
return new A.iA(a3,j-1,p,a)},
tN(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=B.a.A(1,d)
a.b=d
s=a.a
r=$.mi()
A.m1(b,c,j,e,f)
for(q=f.$flags|0,p=s.$flags|0,o=0;o<j;++o){if(!(o<64))return A.a(e,o)
n=e[o]
if(!(n<256))return A.a(f,n)
m=f[n]
q&2&&A.c(f)
if(!(n<256))return A.a(f,n)
f[n]=m+1
if(!(m>=0&&m<2048))return A.a(r,m)
l=d-r[m]
k=B.a.n(m,l)
p&2&&A.c(s)
if(!(o<s.length))return A.a(s,o)
s[o]=(n|l<<8|k-j<<16)>>>0}},
lO(a,b,c,d,e){var s,r,q,p
if(e===0)return 0
s=b+B.a.m(d,3)
if(s+4<=c)r=a.getUint32(s,!0)
else for(r=0,q=0;q<4;++q){p=s+q
if(p<c)r|=B.a.A(a.getUint8(p),q<<3>>>0)}return(r>>>(d&7)&B.a.n(1,e)-1)>>>0},
m1(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=c-1
for(s=e.$flags|0,r=a.length,q=d.$flags|0,p=j,o=0;o<=b;++o){if(!(o<r))return A.a(a,o)
n=a[o]
if(n===-1){q&2&&A.c(d)
if(!(p>=0&&p<d.length))return A.a(d,p)
d[p]=o;--p
s&2&&A.c(e)
if(!(o<e.length))return A.a(e,o)
e[o]=1}else{s&2&&A.c(e)
if(!(o<e.length))return A.a(e,o)
e[o]=n}}m=(c>>>1)+(c>>>3)+3
for(l=0,o=0;o<=b;++o){if(!(o<r))return A.a(a,o)
n=a[o]
for(k=0;k<n;++k){q&2&&A.c(d)
if(!(l>=0&&l<d.length))return A.a(d,l)
d[l]=o
do l=(l+m&j)>>>0
while(l>p)}}if(l!==0)A.tu()},
tr(){return A.d(A.cO("Table description is empty"))},
tG(){return A.d(A.cO("Zero run runs past the last symbol"))},
rU(){return A.d(A.cO("Probabilities overshoot the table size"))},
rT(){return A.d(A.cO("Probabilities do not add up to the table size"))},
ts(){return A.d(A.cO("Table description is truncated"))},
tu(){return A.d(A.cO("Table spread did not return to its start"))},
qM(a,b){return A.d(A.cO("Accuracy log "+a+" exceeds the "+b+" allowed here"))},
iD:function iD(a){this.a=a
this.b=0},
iA:function iA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iC:function iC(a,b,c){this.a=a
this.b=b
this.c=c},
ll(a){return new A.iB(a,null,null)},
m0(a,b,c){var s,r,q,p
if(b<=1)return 5
s=B.a.gC(b-1)-1-2
r=s>=0&&s<a?s:a
s=B.a.gC(b)-1+1
q=B.a.gC(c)-1+2
p=s<q?s:q
if(p>r)r=p
if(r<5)r=5
return r>a?a:r},
m_(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a6?-1:1,a0=B.a.al(a3,a5)
B.a.U(0,a3)
B.a.n(1,62-a5-20)
s=B.a.n(1,20-a5)
r=new A.fB(a5,s)
r.e9(1048576,0,0,a3)
q=B.a.n(1,a5)
for(p=t.L,o=a2.length,n=21-a5,m=q,l=0,k=0,j=0;j<=a4;++j){if(!(j<o))return A.a(a2,j)
i=a2[j]
if(i===a3)return!1
if(i===0){a1.$flags&2&&A.c(a1)
if(!(j<a1.length))return A.a(a1,j)
a1[j]=0
continue}if(i<=a0){a1.$flags&2&&A.c(a1)
if(!(j<a1.length))return A.a(a1,j)
a1[j]=a;--m
continue}p.a(B.N)
r.er(i)
h=r.f
g=B.a.U(h,s)
if(g<8){f=h-g*s
if(!(g>=0&&g<B.N.length))return A.a(B.N,g)
e=B.N[g]
d=B.a.aV(e,a5)
c=B.a.n(e&q-1,n)
h=!0
if(f<=d)if(f===d){b=r.r
if(b<=c)h=b===c&&r.w!==0}else h=!1
if(h)++g}if(g>k){k=g
l=j}a1.$flags&2&&A.c(a1)
if(!(j<a1.length))return A.a(a1,j)
a1[j]=g
m-=g}if(!(l>=0&&l<a1.length))return A.a(a1,l)
s=a1[l]
if(-m>=B.a.m(s,1))A.tk(a1,a2,a3,a4,a5,a)
else{a1.$flags&2&&A.c(a1)
a1[l]=s+m}return!0},
tk(a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=2097152,a0=B.a.al(a4,a6),a1=B.a.al(a4*3,a6+1)
for(s=a2.$flags|0,r=a3.length,q=a4,p=0,o=0;o<=a5;++o){if(!(o<r))return A.a(a3,o)
n=a3[o]
if(n===0){s&2&&A.c(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=0}else if(n<=a0){s&2&&A.c(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=a7;++p
q-=n}else if(n<=a1){s&2&&A.c(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=1;++p
q-=n}else{s&2&&A.c(a2)
if(!(o<a2.length))return A.a(a2,o)
a2[o]=-2}}m=B.a.n(1,a6)
l=m-p
if(l===0)return
if(B.a.U(q,l)>a1){a1=B.a.U(q*3,l*2)
for(k=a2.length,o=0;o<=a5;++o){if(!(o<k))return A.a(a2,o)
if(a2[o]===-2){if(!(o<r))return A.a(a3,o)
j=a3[o]<=a1}else j=!1
if(j){s&2&&A.c(a2)
a2[o]=1;++p
if(!(o<r))return A.a(a3,o)
q-=a3[o]}}l=m-p}m=a5+1
if(p===m){for(i=0,h=0,o=0;o<=a5;++o){if(!(o<r))return A.a(a3,o)
g=a3[o]
if(g>h){h=g
i=o}}if(!(i>=0&&i<a2.length))return A.a(a2,i)
r=a2[i]
s&2&&A.c(a2)
a2[i]=r+l
return}if(q===0){for(r=a2.length,o=0;l>0;){if(!(o>=0&&o<r))return A.a(a2,o)
k=a2[o]
if(k>0){--l
s&2&&A.c(a2)
a2[o]=k+1}o=B.a.B(o+1,m)}return}s=B.a.n(1,20-a6)
f=new A.fB(a6,s)
m=(s>>>1)-1
f.x=m
f.z=f.y=2097151
f.e9(l*s+m,2097151,2097151,q)
for(m=a2.length,o=0;o<=a5;++o){if(!(o<m))return A.a(a2,o)
if(a2[o]===-2){if(!(o<r))return A.a(a3,o)
k=a3[o]
e=B.a.U(f.x,s)
f.er(k)
d=f.z+f.w
c=f.y+f.r+B.a.p(d,a)
f.z=B.a.B(d,a)
f.y=B.a.B(c,a)
k=f.x+(f.f+B.a.p(c,a))
f.x=k
b=B.a.U(k,s)-e
if(b<1)throw A.b(A.ll("Accuracy of "+a6+" is too small for "+a5+" symbols"))
a2.$flags&2&&A.c(a2)
a2[o]=b}}return},
kP(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l=B.a.n(1,a3),k=a3-5,j=l+1,i=a3+1,h=a1.length,g=a.$flags|0,f=a0,e=l,d=4,c=0,b=!1
for(;;){if(!(c<=a2&&j>1))break
if(b){s=c
for(;;){if(s<=a2){if(!(s>=0&&s<h))return A.a(a1,s)
r=a1[s]===0}else r=!1
if(!r)break;++s}if(s>a2)break
for(q=c;p=q+24,s>=p;q=p){k|=B.a.n(65535,d)
o=f+1
g&2&&A.c(a)
r=a.length
if(!(f>=0&&f<r))return A.a(a,f)
a[f]=k&255
f=o+1
if(!(o>=0&&o<r))return A.a(a,o)
a[o]=k>>>8&255
k=k>>>16}for(;p=q+3,s>=p;q=p){k|=B.a.n(3,d)
d+=2}k|=B.a.n(s-q,d)
d+=2
if(d>16){o=f+1
g&2&&A.c(a)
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
k=(k|B.a.n(n,d))>>>0
d+=i
if(n<m)--d
b=n===1
if(j<1)throw A.b(A.ll("Probabilities overshoot the table size"))
while(j<e){--i
e=e>>>1}if(d>16){o=f+1
g&2&&A.c(a)
r=a.length
if(!(f>=0&&f<r))return A.a(a,f)
a[f]=k&255
f=o+1
if(!(o>=0&&o<r))return A.a(a,o)
a[o]=k>>>8&255
k=k>>>16
d-=16}c=s}if(j!==1)throw A.b(A.ll("Probabilities do not add up to the table"))
g&2&&A.c(a)
h=a.length
if(!(f>=0&&f<h))return A.a(a,f)
a[f]=k&255
g=f+1
r=B.a.m(k,8)
if(!(g<h))return A.a(a,g)
a[g]=r&255
return f+B.a.m(d+7,3)-a0},
cN(a,b){var s=B.a.n(1,a)
s=new Uint16Array(s)
return new A.iz(s,new Int32Array(b*2))},
iB:function iB(a,b,c){this.a=a
this.b=b
this.c=c},
iz:function iz(a,b){var _=this
_.a=a
_.b=b
_.c=0
_.d=-1},
aq(a){return new A.iG(a,null,null)},
pW(){var s=new Uint8Array(256),r=new Int16Array(256),q=new Uint8Array(64),p=new Uint16Array(256),o=new Uint32Array(13),n=new Uint32Array(64)
return new A.iH(s,r,q,p,o,new A.iD(n),new A.dW(new DataView(new ArrayBuffer(0))))},
uj(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b>=c)A.tv()
s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=e.a
if(r>=128){p=r-127
o=B.a.m(p+1,1)
n=b+1
if(n+o>c)A.r9()
for(m=q.$flags|0,l=0;l<p;l+=2){k=n+(l>>>1)
if(!(k<s))return A.a(a,k)
j=a[k]
m&2&&A.c(q)
if(!(l<256))return A.a(q,l)
q[l]=j>>>4
k=l+1
if(k<p){if(!(k<256))return A.a(q,k)
q[k]=j&15}}i=1+o}else{s=b+1
if(s+r>c)A.r3()
p=A.rZ(a,s,r,q,e)
i=1+r}A.qX(d,q,p,e.e)
return i},
rZ(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=A.oa(a,b,b+c,e.b,255,6),i=e.f
A.tN(i,j.a,j.b,j.c,e.c,e.d)
s=e.r
r=j.d
if(!s.cl(a,b+r,c-r))A.tz()
q=i.a
p=i.b
o=s.cc(p)
n=s.cc(p)
if(s.r||s.b>s.w)A.tA()
for(i=q.length,m=0;;){if(m+2>=256)A.nS()
if(!(o>=0&&o<i))return A.a(q,o)
l=q[o]
k=m+1
d.$flags&2&&A.c(d)
if(!(m<256))return A.a(d,m)
d[m]=l&255
o=(l>>>16)+s.cc(l>>>8&255)
s.dt()
if(s.r||s.b>s.w){if(!(n>=0&&n<i))return A.a(q,n)
l=q[n]
m=k+1
d.$flags&2&&A.c(d)
if(!(k<256))return A.a(d,k)
d[k]=l&255
break}if(k+2>=256)A.nS()
if(!(n>=0&&n<i))return A.a(q,n)
l=q[n]
m=k+1
d.$flags&2&&A.c(d)
if(!(k<256))return A.a(d,k)
d[k]=l&255
n=(l>>>16)+s.cc(l>>>8&255)
s.dt()
if(s.r||s.b>s.w){if(!(o<i))return A.a(q,o)
l=q[o]
k=m+1
d.$flags&2&&A.c(d)
if(!(m<256))return A.a(d,m)
d[m]=l&255
m=k
break}}return m},
qX(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(a1<1||a1>=256)A.tB(a1)
for(s=0,r=0;r<a1;++r){if(!(r<256))return A.a(a0,r)
q=a0[r]
if(q>11)A.tD(q)
if(q>0)s+=B.a.n(1,q-1)}if(s===0)A.rb()
p=B.a.gC(s)-1+1
if(p>11)A.tt(p)
o=B.a.n(1,p)
n=o-s
if(n<=0||(n&n-1)>>>0!==0)A.tE()
m=B.a.gC(n)
a0.$flags&2&&A.c(a0)
if(!(a1>=0&&a1<256))return A.a(a0,a1)
a0[a1]=m-1+1
l=a.c=a1+1
for(m=a2.$flags|0,q=12;q>=0;--q){m&2&&A.c(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=0}for(k=0;k<l;++k){if(!(k<256))return A.a(a0,k)
q=a0[k]
if(q>0){if(!(q<13))return A.a(a2,q)
j=a2[q]
i=B.a.n(1,q-1)
m&2&&A.c(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=j+i}}h=a2[1]
if(h<2||(h&1)!==0)A.tC(h)
for(m=a2.$flags|0,g=0,q=1;q<=p;++q){if(!(q<13))return A.a(a2,q)
f=a2[q]
m&2&&A.c(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=g
g+=f}if(g!==o)A.tF()
e=a.a
a.b=p
for(m=a2.$flags|0,j=e.$flags|0,i=p+1,k=0;k<l;++k){if(!(k<256))return A.a(a0,k)
q=a0[k]
if(q===0)continue
d=(k|i-q<<8)>>>0
f=B.a.n(1,q-1)
if(!(q<13))return A.a(a2,q)
c=a2[q]
for(r=0;r<f;++r){b=c+r
j&2&&A.c(e)
if(!(b<2048))return A.a(e,b)
e[b]=d}m&2&&A.c(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=c+f}},
nY(a,b,c,d,e,f,g){var s,r,q,p,o,n,m
if(g===0){s=new A.dW(new DataView(new ArrayBuffer(0)))
if(!s.cl(b,c,d)||!s.gf9())A.ra()
return}s=new A.dW(new DataView(new ArrayBuffer(0)))
if(!s.cl(b,c,d))A.tm()
r=a.a
for(q=32-a.b,p=0;p<g;++p){if(s.r||s.b>s.w)A.tn()
o=s.a
n=s.b
o=B.a.ad(B.a.n(o,n),q)
if(!(o<2048))return A.a(r,o)
m=r[o]
o=f+p
e.$flags&2&&A.c(e)
if(!(o>=0&&o<e.length))return A.a(e,o)
e[o]=m&255
s.b=n+(m>>>8)
s.dt()}if(!s.gf9())A.to()},
tv(){return A.d(A.aq("Tree description is empty"))},
r9(){return A.d(A.aq("Direct weights are truncated"))},
r3(){return A.d(A.aq("Compressed weights are truncated"))},
tz(){return A.d(A.aq("Weight bitstream is empty or unterminated"))},
tA(){return A.d(A.aq("Weight bitstream lacks its two initial states"))},
nS(){return A.d(A.aq("Too many weights"))},
rb(){return A.d(A.aq("Every weight is zero"))},
tE(){return A.d(A.aq("Weights do not complete a Huffman tree"))},
tF(){return A.d(A.aq("Weights do not fill the table exactly"))},
tm(){return A.d(A.aq("Stream is empty or unterminated"))},
ra(){return A.d(A.aq("Stream owes no symbol but carries bits"))},
tn(){return A.d(A.aq("Stream is shorter than its literals"))},
to(){return A.d(A.aq("Stream length does not match its literals"))},
tB(a){return A.d(A.aq("Weight count "+a+" is out of range"))},
tD(a){return A.d(A.aq("Weight "+a+" exceeds the longest code allowed"))},
tC(a){return A.d(A.aq("A complete tree needs an even count of two or more longest codes, not "+a))},
tt(a){return A.d(A.aq("Table log "+a+" is too large"))},
iI:function iI(a){this.a=a
this.c=this.b=0},
iG:function iG(a,b,c){this.a=a
this.b=b
this.c=c},
iH:function iH(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mZ(){var s=new Uint16Array(256),r=new Uint8Array(256),q=new Uint8Array(1024),p=new Uint32Array(256),o=new Uint32Array(514),n=new Uint16Array(514),m=new Uint8Array(514),l=new Uint16Array(514),k=new Uint32Array(192),j=new Uint32Array(192),i=new Uint32Array(14),h=new Uint16Array(12)
return new A.iE(s,r,q,p,o,n,m,l,k,j,i,h,new Uint16Array(12))},
iF:function iF(a,b,c){this.a=a
this.b=b
this.c=c},
iE:function iE(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
q_(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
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
n=A.pZ(q,s)
m=A.lj()
l=new Int32Array(64)
k=new Int32Array(64)
j=new Uint32Array(64)
i=B.a.n(1,o+p)
h=new Uint32Array(i)
i=new Uint32Array(i)
g=B.a.n(1,o)
f=new A.iJ(q,p,o,b,h,i,new Uint8Array(g),m,l,k,j,n)
f.ax=A.n_(q,s,32)
return f},
pZ(a,b){return A.n_(a,b,0)},
n_(a,b,c){var s,r,q,p,o=a<64?a:64,n=b>0&&b<=o?o-b:0
for(s=n+b,r=c+32,q=n,p=0;q<s;++q)if(q>=c&&q<r)p=(p|B.a.n(1,q-c))>>>0
return p},
pX(a,b,c,d,e){return A.m2(a,b,c,d,e)},
pY(a,b,c,d,e){var s,r,q,p=a.length,o=0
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
iK:function iK(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0},
iS:function iS(){var _=this
_.a=null
_.f=_.e=_.d=_.c=_.b=0},
iJ:function iJ(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
uu(a){if(a<-131072)return-131072
if(a===0)return 3
return a>22?22:a},
oh(a){return a.a===5&&a.r>=2?a.r+5:6},
uv(a){var s
if(a.a!==5)return 64
s=a.r
if(s===0)s=32
else s=s===2?16:8
return s},
uw(a,b){var s,r,q,p,o,n,m,l,k,j,i=A.uu(a),h=b<=262144?1:0,g=b<=131072?1:0,f=b<=16384?1:0,e=B.e5[h+g+f]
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
for(;;){if(!(n<31&&B.a.A(1,n)<b))break;++n}if(q>n)q=n
m=q+1
if(o>m)o=m
l=p-(r>=5?1:0)
if(l>q)p-=l-q
if(q<10)q=10
if(!(r<9))return A.a(B.aq,r)
g=B.aq[r]
f=s+3
if(!(f<161))return A.a(e,f)
f=e[f]
if(h)h=-i
else{h=s+5
if(!(h<161))return A.a(e,h)
h=e[h]}k=B.dV[r]
j=s+4
if(!(j<161))return A.a(e,j)
return new A.iL(g,q,o,p,f,h,k,e[j],r+1)},
iL:function iL(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
b8(a){return new A.iO(a,null,null)},
rJ(){return A.d(A.b8("Literals section is empty"))},
lN(){return A.d(A.b8("Literals header is truncated"))},
nI(){return A.d(A.b8("Literals are larger than a block"))},
t7(){return A.d(A.b8("RLE literal byte is missing"))},
rW(){return A.d(A.b8("Raw literals are truncated"))},
r0(){return A.d(A.b8("Coded literals are truncated"))},
tw(){return A.d(A.b8("Treeless literals without an earlier tree"))},
rI(){return A.d(A.b8("Literal streams are missing"))},
rd(){return A.d(A.b8("Four streams need at least ten bytes"))},
re(){return A.d(A.b8("Four streams need at least six literals"))},
rF(){return A.d(A.b8("Jump table declares an empty stream"))},
rG(){return A.d(A.b8("Jump table overruns the streams"))},
iO:function iO(a,b,c){this.a=a
this.b=b
this.c=c},
iM:function iM(a,b,c,d,e){var _=this
_.a=a
_.c=_.b=0
_.d=b
_.e=c
_.f=d
_.r=e
_.w=!1},
n0(a,b){var s=b<256?0:6,r=b>=1024?1:0,q=b>=16384?1:0
return a+s+3+r+q},
bD(a,b,c,d,e,f){var s,r,q=e>31?1:0,p=e>4095?1:0,o=1+q+p
if(o===1){a.$flags&2&&A.c(a)
if(!(b<a.length))return A.a(a,b)
a[b]=(f|e<<3)>>>0}else{s=f|(o===2?1:3)<<2|e<<4
for(q=a.$flags|0,r=0;r<o;++r){p=b+r
q&2&&A.c(a)
if(!(p<a.length))return A.a(a,p)
a[p]=s&255
s=s>>>8}}if(f===1){q=b+o
if(!(d>=0&&d<c.length))return A.a(c,d)
p=c[d]
a.$flags&2&&A.c(a)
if(!(q<a.length))return A.a(a,q)
a[q]=p
return o+1}if(e>0){q=b+o
B.d.G(a,q,q+e,c,d)}return o+e},
n1(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l
if(e===3){s=c<256||g?0:1
r=10}else if(e===4){s=2
r=14}else{s=3
r=18}for(q=4+r,p=1,o=0;o<q;++o)p*=2
n=f+(s<<2>>>0)+c*16+d*p
for(q=a.$flags|0,o=0;o<e;++o){m=b+o
l=B.a.B(n,256)
q&2&&A.c(a)
if(!(m<a.length))return A.a(a,m)
a[m]=l
n=B.a.p(n,256)}},
iN:function iN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=!1
_.w=64
_.z=_.y=_.x=!1
_.Q=6
_.as=!1},
iR(a){var s=a.a
return(s===2||s===3)&&a.b<=14},
n3(a){var s=a.a
return(s===2||s===3)&&a.b>14},
cP(a){var s=a.e
if(s<4)return 4
return s>6?6:s},
q1(a){var s,r=B.a.A(1,a.e)
if(a.a>=4)return r
s=B.a.A(1,A.cP(a))
return r<s?r:s},
iQ(a,b){var s,r,q,p,o
for(s=a.length,r=a.$flags|0,q=0;q<s;++q){p=a[q]
o=p<=b?0:p-b
r&2&&A.c(a)
a[q]=o}},
n2(a,b){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=b+2,p=0;p<s;++p){o=a[p]
if(o===1)continue
n=o<q?0:o-b
r&2&&A.c(a)
a[p]=n}},
q0(a,b,c,d,e){var s,r,q,p=a.length,o=0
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
iP:function iP(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var _=this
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
lm(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=b==null,q=0,p=0;p<c;++p){if(r)o=0
else{n=b.b
m=p*2
if(!(m<n.length))return A.a(n,m)
o=B.a.m(n[m]+65536-1,16)}l=o!==0?B.a.n(1,10-o):1
s&2&&A.c(a)
if(!(p<a.length))return A.a(a,p)
a[p]=l
q+=l}return q},
ln(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
return r},
iT:function iT(a,b,c,d,e,f,g,h){var _=this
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
oj(a,b,c){var s,r,q
if(b>3){s=a[1]
a.$flags&2&&A.c(a)
a[2]=s
a[1]=a[0]
a[0]=b-3
return}s=c?1:0
r=b-1+s
if(r===0)return
if(r===3)q=a[0]-1
else{if(!(r>=0&&r<3))return A.a(a,r)
q=a[r]}if(r>=2){s=a[1]
a.$flags&2&&A.c(a)
a[2]=s}s=a[0]
a.$flags&2&&A.c(a)
a[1]=s
a[0]=q},
ux(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=c.f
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
m=a[l]}if(m!==k){j.$flags&2&&A.c(j)
j[p]=k+3}}A.oj(a,j[p],n)
A.oj(b,o,n)}},
iU:function iU(a){var _=this
_.a=a
_.b=0
_.f=_.e=_.d=_.c=$},
ar(a){return new A.iZ(a,null,null)},
th(){return A.d(A.ar("Sequences section is empty"))},
nP(){return A.d(A.ar("Sequence count is truncated"))},
rc(){return A.d(A.ar("Extraneous data present in the sequences section"))},
r4(){return A.d(A.ar("Compression modes byte is missing"))},
t4(){return A.d(A.ar("Reserved bits in the compression modes"))},
tg(){return A.d(A.ar("Sequence bitstream is missing"))},
qU(){return A.d(A.ar("Block output is larger than a block"))},
t9(){return A.d(A.ar("RLE table symbol is missing"))},
t1(){return A.d(A.ar("Repeat mode with no table to repeat"))},
rQ(a){return A.d(A.ar("Sequences reach outside the block: "+a.j(0)))},
t8(a){return A.d(A.ar("RLE table symbol "+a+" is too large"))},
iZ:function iZ(a,b,c){this.a=a
this.b=b
this.c=c},
iW:function iW(){},
oi(a){var s
if(a<64){s=$.mk()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else s=A.d5(a)+19
return s},
lZ(a){var s
if(a<128){s=$.ml()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else s=A.d5(a)+36
return s},
lo(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l
for(s=b.length,r=0,q=0;q<=c;++q){if(!(q<s))return A.a(b,q)
if(b[q]!==0)r=q}if(a===1)p=0
else if(a===0)p=A.n5(e,f,b,r)
else{o=A.n4(d.r?d.b:d.a,b,r)
if(o<0)return h*10
p=B.a.m(o,8)}for(n=g==null,q=0;q<=r;++q){if(!(q<s))return A.a(b,q)
m=b[q]
if(m!==0){if(n)l=q
else{if(!(q<g.length))return A.a(g,q)
l=g[q]}p+=m*l}}return p>>>3},
n5(a,b,c,d){var s,r,q,p,o,n,m,l,k=8-b
for(s=a.length,r=c.length,q=0,p=0;p<=d;++p){if(!(p<s))return A.a(a,p)
o=a[p]
if(!(p<r))return A.a(c,p)
n=c[p]
m=$.mh()
l=B.a.n(o!==-1?o:1,k)
if(!(l<m.length))return A.a(m,l)
q+=n*m[l]}return q>>>8},
q2(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=0,q=0;q<=b;++q){if(!(q<s))return A.a(a,q)
p=a[q]
o=B.a.U(256*p,c)
if(p!==0&&o===0)o=1
n=$.mh()
if(!(o>=0&&o<n.length))return A.a(n,o)
r+=p*n[o]}return r>>>8},
n4(a,b,c){var s,r,q,p,o,n,m,l,k,j,i
if(a.d<c)return-1
s=a.c
r=s+1<<8>>>0
for(q=a.b,p=q.length,o=b.length,n=0,m=0;m<=c;++m){if(!(m<o))return A.a(b,m)
l=b[m]
if(l===0)continue
k=m*2
if(!(k<p))return A.a(q,k)
j=q[k]
k=B.a.m(j,16)+1
i=(k<<8>>>0)-B.a.aV((k<<16>>>0)-(j+B.a.n(1,s))<<8>>>0,s)
if(i>=r)return-1
n+=l*i}return n},
iY:function iY(a,b,c){this.a=a
this.b=b
this.c=c},
iV:function iV(a,b){var _=this
_.a=a
_.e=0
_.f=b
_.r=0},
ef:function ef(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.e=_.d=_.c=!1},
iX:function iX(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
m3(a,b){var s
if(b===0)s=a
else{s=32-b
if(!(s>=0&&s<33))return A.a(B.C,s)
s=B.C[s]
if(!(b>=0&&b<33))return A.a(B.C,b)
s=((a&s-1)>>>0)*B.C[b]}return s},
v(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.getUint32(b,!0),f=a.getUint32(b+4,!0),e=c===4?2654435761:3474701532
if(!(c<9))return A.a(B.as,c)
s=B.as[c]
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
if(d>=32)return B.a.ad(i,d-32)
h=32-d
if(!(h<33))return A.a(B.C,h)
return i*B.C[h]+B.a.ad((l&65535)+(k&65535)*65536,d)},
uy(a,b){var s=a&65535,r=b&65535
return s*r+((a>>>16)*r+s*(b>>>16)&65535)*65536>>>0},
m2(a,b,c,d,e){var s,r,q,p=0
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
fB:function fB(a,b){var _=this
_.a=a
_.b=b
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
j_:function j_(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.y=_.x=_.w=_.r=_.f=_.e=_.d=0
_.z=!1},
pT(a){return a.length<B.a.m(J.oZ(B.d.gP(a)),1)?new Uint8Array(A.U(a)):a},
pS(a,b,c){var s=B.a.p(b+2,3)*c
if(s>268435456)s=268435456
return a<s?a:s},
ir(a,b){var s,r,q,p,o=a.length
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
iq:function iq(a,b){this.a=a
this.b=b},
it:function it(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
is:function is(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iu:function iu(a,b){this.a=a
this.b=b},
nZ(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b==null)return c.$1(a)
s=new A.dA(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.b(A.hE(p+A.B(b)+" bytes allowed"))
throw q}if(s.e)throw A.b(A.hE(p+A.B(b)+" bytes allowed"))
return r},
dA:function dA(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
qz(a,b){return new A.bG(a,b)},
nJ(a,b){var s=a&65535,r=b&65535
return s*r+((a>>>16)*r+s*(b>>>16)<<16>>>0)>>>0},
lj(){var s=new A.ic(0,0,new A.bG(0,0),new A.bG(0,0),new A.bG(0,0),new A.bG(0,0),new A.bG(0,0),new Uint8Array(32))
s.ab()
return s},
pO(a,b,c){var s=$.hc()
s.a=b
s.b=c
s.Y(3266489917,668265295)
a.M(0,s.a,s.b)
a.az(31)
a.Y(2654435761,2246822535)},
bG:function bG(a,b){this.a=a
this.b=b},
ic:function ic(a,b,c,d,e,f,g,h){var _=this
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
hD(a){return new A.bM(a,null,null)},
kZ(a){return new A.dd(a,null,null)},
hE(a){return new A.eB(a,null,null)},
bM:function bM(a,b,c){this.a=a
this.b=b
this.c=c},
dd:function dd(a,b,c){this.a=a
this.b=b
this.c=c},
eB:function eB(a,b,c){this.a=a
this.b=b
this.c=c},
dh:function dh(a,b){this.a=a
this.b=b},
o1(a,b,c,d){var s,r,q,p=c,o=new A.je($.lC)
$.lC=o
try{if(d.$0())return!0
if(p){r=A.hD("Invalid "+a+" data")
throw A.b(r)}return!1}catch(q){s=A.ae(q)
if(!A.o4(s))throw q
r=s instanceof A.eB
if(r)throw q
if(s instanceof A.dd){if(b&&c)throw q
if(c){r=A.hD(s.a)
throw A.b(r)}return!1}if(s instanceof A.bM){if(p)throw q
return!1}if(p){r=A.hD("Invalid "+a+" data: "+A.B(s))
throw A.b(r)}return!1}finally{$.lC=o.a}},
o4(a){return a instanceof A.bM||a instanceof A.dd||a instanceof A.h||t.b8.b(a)||t.eK.b(a)},
je:function je(a){this.a=a},
dt(a,b,c,d){var s,r,q,p,o=new A.eY(b)
if(d==null)d=0
A.aB(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.U(a))
p=J.c7(B.d.gP(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
eY:function eY(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
eZ:function eZ(){},
dL(a,b){var s=b==null?32768:b
return new A.b5(new Uint8Array(s),a)},
b5:function b5(a,b){this.b=0
this.c=a
this.a=b},
bS:function bS(){},
am(b1,b2,b3,b4,b5,b6,b7){var s=0,r=A.I(t.cH),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$am=A.J(function(b8,b9){if(b8===1)return A.F(b9,r)
for(;;)switch(s){case 0:a4=new A.kv(null,b6)
a4.$2(0,"inspectingApk")
if(b5.a===0)throw A.b(B.aD)
s=3
return A.k(A.dc(b1),$async$am)
case 3:p=b9
o=p.d
if(!o.a9("AndroidManifest.xml")||!o.a9("assets/dynamic.rsb.smf"))throw A.b(B.p)
a5=A
s=4
return A.k(p.aa("AndroidManifest.xml",4194304),$async$am)
case 4:n=a5.kX(b9)
if(!B.e.am(n.gaY(),"com.popcap.pvz2cthd")||n.gdl()<24||n.gde()===!1)throw A.b(B.p)
a5=n.gbi()!=="com.talkweb.securitypay.HookApplication"
if(a5){s=5
break}else b9=a5
s=6
break
case 5:s=7
return A.k(A.en(p,b1,b7.d),$async$am)
case 7:b9=!b9
case 6:if(b9)throw A.b(B.p)
s=8
return A.k(A.eq(p,n.gbi(),null),$async$am)
case 8:m=b9
s=9
return A.k(A.k8(p,null),$async$am)
case 9:l=b9
k=t.N
j=t.p
i=A.ai(k,j)
if(o.a9("lib/armeabi-v7a/libSrc.so"))i.i(0,"lib/armeabi-v7a/libSignatureHook.so",b7.b)
if(o.a9("lib/arm64-v8a/libSrc.so"))i.i(0,"lib/arm64-v8a/libSignatureHook.so",b7.c)
if(i.a===0)throw A.b(B.p)
s=10
return A.k(A.h7(p,null),$async$am)
case 10:h=b9
A.d1(null)
a4.$2(0.06,"unpackingRsb")
s=11
return A.k(A.ke(p,b5,new A.ks(a4)),$async$am)
case 11:g=b9
o=A.ai(k,j)
o.i(0,"AndroidManifest.xml",n.jm(m))
o.i(0,"assets/dynamic.rsb.smf",g)
o.i(0,"assets/dynamic.rsb.tag.smf",new Uint8Array(A.U(B.G.H(A.bI(B.aV.H(g).a).toUpperCase()))))
o.i(0,l,b7.a)
o.b2(0,i)
o.b2(0,h)
i=A.ai(k,k)
for(j=o.$ti.h("at<1,2>"),f=new A.at(o,j).gE(0),e=t.L;f.t();){d=f.d
c=d.a
b=e.a(d.b)
a=new A.cb()
a0=B.q.b_(a).a
if(a0.w)A.d(A.au("Hash.add() called after close()."))
a0.r=a0.r+b.length
a0.br(b)
a0.a8()
i.i(0,c,A.bI(a.a.a))}k=A.ai(k,t.S)
for(f=p.c,c=f.length,a1=0;a1<c;++a1){d=f[a1]
k.i(0,d.a,d.c)}s=12
return A.k(b1.aG(0),$async$am)
case 12:f=b9
c=A.i([],t.u)
for(j=new A.at(o,j).gE(0);j.t();){d=j.d
b=k.v(0,d.a)
if(b==null)b=0
c.push(new A.a0(b,d.b.length))}s=13
return A.k(b3.$1(A.tW(f,c)),$async$am)
case 13:A.d1(null)
a4.$2(0.46,"writingApk")
s=14
return A.k(p.aw(b2,o,null,new A.kt(a4)),$async$am)
case 14:a4.$2(0.75,"signing")
s=15
return A.k(A.bm(b2,b4,null,new A.ku(a4)),$async$am)
case 15:s=16
return A.k(b2.W(),$async$am)
case 16:a4.$2(0.97,"verifyingApk")
s=17
return A.k(A.dc(b2),$async$am)
case 17:a2=b9
o=new A.at(i,i.$ti.h("at<1,2>")).gE(0)
case 18:if(!o.t()){s=19
break}d=o.d
a5=e
s=20
return A.k(a2.aa(d.a,268435456),$async$am)
case 20:k=a5.a(b9)
a=new A.cb()
j=B.q.b_(a).a
if(j.w)A.d(A.au("Hash.add() called after close()."))
j.r=j.r+k.length
j.br(k)
j.a8()
if(A.bI(a.a.a)!==d.b)throw A.b(B.R)
s=18
break
case 19:a5=A
s=21
return A.k(a2.jb("AndroidManifest.xml"),$async$am)
case 21:a3=a5.kX(b9)
if(a3.gbi()!=="com.talkweb.securitypay.HookApplication"||a3.gaY()!==n.gaY())throw A.b(B.R)
a4.$2(1,"verifyingApk")
o=n.gaY()
k=n.bh("manifest","versionName")
k=k==null?null:J.bK(k)
if(k==null)k=""
j=n.gdz()
i=A.bI(B.q.H(b4.c).a)
f=A.p(b5).h("aM<1>")
f=A.b_(new A.aM(b5,f),f.h("l.E"))
f.$flags=1
a5=A
a6=o
a7=k
a8=j
a9=i
b0=f
s=22
return A.k(b2.aG(0),$async$am)
case 22:q=new a5.ey(a6,a7,a8,a9,b0,b9)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$am,r)},
eq(a,b,c){var s=0,r=A.I(t.N),q,p,o,n,m,l,k,j,i,h,g,f
var $async$eq=A.J(function(d,e){if(d===1)return A.F(e,r)
for(;;)switch(s){case 0:if(b==="com.talkweb.securitypay.TwApplication"||b==="com.talkweb.securitypay.HookApplication"){q=b
s=1
break}p=a.c
o=A.R(p)
n=o.h("ag<1>")
p=A.b_(new A.ag(p,o.h("r(1)").a(new A.kp()),n),n.h("l.E"))
p.$flags=1
m=p
p=t.N
l=new A.kq(A.ai(p,t.V),m,c,a)
k=A.aZ(p)
j=b
case 3:if(!(j!=="com.talkweb.securitypay.TwApplication")){s=5
break}if(j.length===0||k.a>=16||!k.l(0,j))throw A.b(B.aA)
s=6
return A.k(l.$1(j),$async$eq)
case 6:i=e
if(!i.c||i.b==null){p=i.e
if(p==null)p="unknown superclass"
throw A.b(A.aE("unsupportedApk","Unsupported Application initializer: "+j+" ("+p+")"))}p=i.b
p.toString
case 4:j=p
s=3
break
case 5:s=7
return A.k(l.$1("com.talkweb.securitypay.TwApplication"),$async$eq)
case 7:p=m.length,h=0
case 8:if(!(h<m.length)){s=10
break}g=m[h]
f=A
s=11
return A.k(a.aa(g.a,33554432),$async$eq)
case 11:if(f.u3(e,k))throw A.b(B.aF)
case 9:m.length===p||(0,A.Z)(m),++h
s=8
break
case 10:q=b
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$eq,r)},
h7(a5,a6){var s=0,r=A.I(t.Y),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
var $async$h7=A.J(function(a7,a8){if(a7===1)return A.F(a8,r)
for(;;)switch(s){case 0:a3=A.ai(t.N,t.p)
a4=A.bg("^lib/([^/]+)/libSrc\\.so$",!0)
p=a5.c,o=p.length,n=null,m=0
case 3:if(!(m<o)){s=5
break}l=p[m].a
k=a4.c8(l)
if(k==null){s=4
break}s=6
return A.k(a5.aa(l,268435456),$async$h7)
case 6:j=a8
i=k.b
if(1>=i.length){q=A.a(i,1)
s=1
break}i=i[1]
i.toString
h=A.ui(j,i)
if(n!=null&&n!==h.b)throw A.b(B.aB)
n=h.b
a3.i(0,l,h.a)
case 4:++m
s=3
break
case 5:if(n==null)throw A.b(B.p)
l=t.L,g=0,m=0
case 7:if(!(m<o)){s=9
break}j=A.bg("^classes(\\d*)\\.dex$",!0)
i=p[m].a
if(!j.b.test(i)){s=8
break}s=10
return A.k(a5.aa(i,33554432),$async$h7)
case 10:f=a8
e=A.lJ(f).a
j=e.b
if(j===0){s=8
break}g+=j
if(!e.c||g!==1)throw A.b(A.aE("unsupportedApk","Unsupported APK library loader: "+i))
d=A.lJ(f)
c=d.b
j=d.a
if(!j.c||c==null)A.d(A.aE("unsupportedApk","Unsupported APK library-loader DEX ("+j.a+"; "+j.b+" target definitions)"))
b=new Uint8Array(A.U(f))
if(!j.d){j=c.c
B.d.I(b,j+16,j+20,B.d8)
a=l.a(A.z(b,32,null))
a0=new A.cb()
a1=B.a5.b_(a0).a
if(a1.w)A.d(A.au("Hash.add() called after close()."))
a1.r=a1.r+a.length
a1.br(a)
a1.a8()
B.d.I(b,12,32,a0.a.a)
a=A.j(b,0,null)
a1=A.nu(b,12)
a.$flags&2&&A.c(a,11)
a.setUint32(8,a1,!0)
a2=A.lJ(b)
a=a2.a
a1=!0
if(a.c)if(a.d){a=a2.b
j=(a==null?null:a.c)!==j}else j=a1
else j=a1
if(j)A.d(B.aE)}a3.i(0,i,b)
case 8:++m
s=7
break
case 9:if(g!==1)throw A.b(B.aC)
A.d1(a6)
q=a3
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$h7,r)},
ke(a,b,c){var s=0,r=A.I(t.p),q,p,o,n,m,l
var $async$ke=A.J(function(d,e){if(d===1)return A.F(e,r)
for(;;)switch(s){case 0:s=3
return A.k(a.aa("assets/dynamic.rsb.smf",268435456),$async$ke)
case 3:o=e
n=A.u8(o).e
m=A.R(n)
l=new A.aA(n,m.h("m(1)").a(new A.kf()),m.h("aA<1,m>")).jh(0)
for(n=new A.bt(b,b.r,b.e,A.p(b).h("bt<1>"));n.t();){m=n.d
p=B.b.gbB(A.c6(m,"\\","/").split("/")).toUpperCase()
if(!l.F(0,p))throw A.b(A.aE("missingLevelSlot",p))}q=A.uh(o,b,new A.kg(c))
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$ke,r)},
nE(a,b){var s,r,q,p,o,n,m=b.length
if(m===0)return!1
for(s=a.length,r=0;r<s;){if(0>=m)return A.a(b,0)
q=B.d.f7(a,b[0],r)
if(q<0||q+m>s)return!1
o=1
for(;;){if(!(o<m)){p=!0
break}n=q+o
if(!(n>=0&&n<s))return A.a(a,n)
if(a[n]!==b[o]){p=!1
break}++o}if(p)return!0
r=q+1}return!1},
en(a,b,c){var s=0,r=A.I(t.y),q,p,o,n,m,l,k,j
var $async$en=A.J(function(d,e){if(d===1)return A.F(e,r)
for(;;)switch(s){case 0:if(c.length===0){q=!1
s=1
break}p=a.c,o=p.length,n=0
case 3:if(!(n<o)){s=5
break}m=p[n].a
s=B.e.am(m.toUpperCase(),"META-INF/")&&B.e.b3(m.toUpperCase(),".RSA")?6:7
break
case 6:j=A
s=8
return A.k(a.aa(m,4194304),$async$en)
case 8:if(j.nE(e,c)){q=!0
s=1
break}case 7:case 4:++n
s=3
break
case 5:s=9
return A.k(A.c4(b),$async$en)
case 9:l=e
p=l.a
o=l.f
k=p-o
if(k<=0||k>4194304){q=!1
s=1
break}j=A
s=10
return A.k(A.aJ(b,o,k),$async$en)
case 10:q=j.nE(e,c)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$en,r)},
k8(a0,a1){var s=0,r=A.I(t.N),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
var $async$k8=A.J(function(a2,a3){if(a2===1)return A.F(a3,r)
for(;;)A:switch(s){case 0:b=A.bg("^classes(\\d*)\\.dex$",!0)
a=A.i([],t.A)
for(p=a0.c,o=p.length,n=0,m=0;m<o;++m){l=p[m]
k=l.a
j=b.c8(k)
if(j==null)continue
i=j.b
if(1>=i.length){q=A.a(i,1)
s=1
break A}h=i[1]
g=h.length===0?1:A.lf(h,null)
i=!0
if(g!=null)if(!(g<1))k=k!==(g===1?"classes.dex":"classes"+A.B(g)+".dex")
else k=i
else k=i
if(k)throw A.b(B.p)
B.b.l(a,l)
if(g>n)n=g}p=a.length
if(p===0||n!==p)throw A.b(B.p)
f=null,m=0
case 3:if(!(m<a.length)){s=5
break}l=a[m]
e=l.a
s=6
return A.k(a0.aa(e,33554432),$async$k8)
case 6:d=a3
c=A.r7(d)
if(c>0){if(f!=null||c!==1||A.j(d,0,null).getUint32(96,!0)!==1)throw A.b(B.p)
f=e}case 4:a.length===p||(0,A.Z)(a),++m
s=3
break
case 5:q=f==null?"classes"+(n+1)+".dex":f
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$k8,r)},
r7(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a2.length
if(a1<112||B.a0.f4(B.d.aK(a2,0,4),!0)!=="dex\n")throw A.b(B.y)
s=new A.k5(A.j(a2,0,null))
r=s.$1(56)
q=s.$1(60)
p=s.$1(64)
o=s.$1(68)
n=s.$1(96)
m=s.$1(100)
if(q+r*4>a1||o+p*4>a1||m+n*32>a1)throw A.b(B.y)
l=B.G.H("Lcom/talkweb/securitypay/HookApplication;")
k=t.S
j=A.aZ(k)
for(i=l.length,h=0;h<r;++h){g=s.$1(q+h*4)
if(g>=a1)throw A.b(B.y)
f=0
for(;;){if(g<a1){e=g+1
if(!(g>=0))return A.a(a2,g)
d=(a2[g]&128)!==0
g=e}else d=!1
if(!d)break;++f
if(f>4)throw A.b(B.y)}d=g+i
if(d<a1){if(!(d>=0&&d<a1))return A.a(a2,d)
d=a2[d]!==0}else d=!0
if(d)continue
b=0
for(;;){if(!(b<i)){c=!0
break}d=g+b
if(!(d>=0&&d<a1))return A.a(a2,d)
if(a2[d]!==l[b]){c=!1
break}++b}if(c)j.l(0,h)}a=A.aZ(k)
for(h=0;h<p;++h)if(j.F(0,s.$1(o+h*4)))a.l(0,h)
for(a0=0,h=0;h<n;++h)if(a.F(0,s.$1(m+h*32)))++a0
return a0},
hl:function hl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ey:function ey(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kv:function kv(a,b){this.a=a
this.b=b},
ks:function ks(a){this.a=a},
kt:function kt(a){this.a=a},
ku:function ku(a){this.a=a},
kp:function kp(){},
kq:function kq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kf:function kf(){},
kg:function kg(a){this.a=a},
k5:function k5(a){this.a=a},
u7(a,b){var s,r,q,p,o,n,m,l,k,j,i
try{s=A.lw(a)
s.dv()
r="L"+A.c6(b,".","/")+";"
q=null
p=0
for(;;){m=p
l=s
k=!1
k=l.a.length
k=96<=k&&4<=k-96
if(!k)A.d(B.c)
l=l.b.getUint32(96,!0)
if(typeof m!=="number")return m.aI()
if(!(m<l))break
m=s
l=!1
l=m.a.length
l=100<=l&&4<=l-100
if(!l)A.d(B.c)
m=m.b.getUint32(100,!0)
l=p
if(typeof l!=="number")return l.T()
o=m+l*32
m=s
l=s
k=A.w(o)
j=!1
if(k>=0){j=l.a.length
j=k<=j&&4<=j-k}if(!j)A.d(B.c)
l=l.b.getUint32(k,!0)
k=!1
k=m.a.length
k=64<=k&&4<=k-64
if(!k)A.d(B.c)
k=m.b
if(l>=k.getUint32(64,!0))A.d(B.k)
j=!1
j=m.a.length
j=68<=j&&4<=j-68
if(!j)A.d(B.c)
l=k.getUint32(68,!0)+l*4
j=!1
j=m.a.length
j=l<=j&&4<=j-l
if(!j)A.d(B.c)
if(m.V(k.getUint32(l,!0))===r)q=o
m=p
if(typeof m!=="number")return m.u()
p=m+1}if(q==null)return null
m=A.rl(s,q,b,r)
return m}catch(i){m=A.ae(i)
if(m instanceof A.h){n=m
throw A.b(A.aE("invalidApk","Invalid DEX: "+n.a))}else throw i}},
rl(b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4="Landroidx/multidex/MultiDex;->install(Landroid/content/Context;)V",b5={},b6=b8.q(b9+8),b7=b6===4294967295?null:b8.aX(b6)
if(b7!=null&&B.e.am(b7,"L")&&B.e.b3(b7,";")){s=B.e.a6(b7,1,b7.length-1)
r=A.c6(s,"/",".")}else r=null
b5.a=!1
q=new A.k9(b5,c0,r)
s=t.S
if(!A.ce([1,17],s).F(0,b8.q(b9+4)))return q.$1("Application wrapper must be a concrete public class")
if(r==null||b7===c1)return q.$1("Application wrapper has no usable direct superclass")
p=b8.q(b9+12)
if(p!==0){b8.aS(p,4)
o=b8.q(p)
if(B.a.B(p,4)!==0||o>B.a.p(b8.a.length-p-4,2))throw A.b(B.ac)
for(n=b8.b,m=p+4,l=b8.a.length,k=64<=l,j=4<=l-64,i=68<=l,h=4<=l-68,g=0;g<o;++g){f=m+g*2
if(!(f<=l&&2<=l-f))A.d(B.c)
f=n.getUint16(f,!0)
if(!(k&&j))A.d(B.c)
if(f>=n.getUint32(64,!0))A.d(B.k)
if(!(i&&h))A.d(B.c)
f=n.getUint32(68,!0)+f*4
if(!(f<=l&&4<=l-f))A.d(B.c)
b8.V(n.getUint32(f,!0))}if(o!==0)return q.$1("Application wrapper declares interfaces")}if(b8.q(b9+28)!==0)return q.$1("Application wrapper declares static values")
e=b8.q(b9+24)
if(e===0)return q.$1("Application wrapper has no public constructor")
n=t.t
d=A.i([],n)
for(g=0;g<4;++g){c=b8.a2(e)
B.b.l(d,c.a)
e=c.b}m=d.length
if(0>=m)return A.a(d,0)
if(d[0]===0){if(1>=m)return A.a(d,1)
m=d[1]!==0}else m=!0
if(m)return q.$1("Application wrapper declares fields")
b=A.aZ(t.N)
for(m=b8.f,l=m.length,k=c1.length+2,j=c1+"->",i=b8.b,h=b8.a.length,f=A.B(b7)+"->",a=0,a0=0;a0<m.length;m.length===l||(0,A.Z)(m),++a0){a1=m[a0]
a2=b8.av(a1.a)
if(!B.e.am(a2,j))continue
a3=B.e.bq(a2,k)
if(!b.l(0,a3))return q.$1("Application wrapper has duplicate method signatures")
a4=a3==="<init>()V"
a5=a3==="attachBaseContext(Landroid/content/Context;)V"
a6=B.eg.v(0,a3)
a7=!0
if(!(!a4&&!a5&&a6==null))if(a1.d===a4)if(a4)a7=a1.b!==65537
else{a7=a1.b
a7=a5?!A.ce([1,4],s).F(0,a7):a7!==1}if(a7)return q.$1("Application wrapper declares an unsupported method")
if(a4)++a
if(a4)a8=1
else if(a5)a8=2
else{a6.toString
a8=a6}a9=a1.c
a7=!0
if(a9!==0){if(!(a9<=h&&2<=h-a9))A.d(B.c)
if(i.getUint16(a9,!0)===a8){b0=a9+2
if(!(b0<=h&&2<=h-b0))A.d(B.c)
if(i.getUint16(b0,!0)===a8){b0=a9+4
if(!(b0<=h&&2<=h-b0))A.d(B.c)
if(i.getUint16(b0,!0)===a8){a7=a9+6
if(!(a7<=h&&2<=h-a7))A.d(B.c)
a7=i.getUint16(a7,!0)!==0}}}}if(a7)return q.$1("Application wrapper method has unsupported code metadata")
b1=A.ka(b8,a1)
a7=!0
if(b1!=null){b0=b1.length
if(b0!==2)b0=!(a5&&b0===3)
else b0=!1
if(!b0)if(B.b.gbB(b1).c.length===1)if(B.b.gaJ(B.b.gbB(b1).c)===14){a7=B.b.gb4(b1)
b0=a4?112:111
b2=A.i(new Array(a8),n)
for(g=0;g<a8;++g)b2[g]=g
a7=!A.lD(b8,a7,b0,f+a3,b2)}}if(a7)return q.$1("Application wrapper does more than forward to its superclass")
a7=b1.length
if(a7===3){if(1>=a7)return A.a(b1,1)
b3=b1[1]
if(!A.lD(b8,b3,113,b4,B.cZ)&&!A.lD(b8,b3,113,b4,B.d0))return q.$1("Application wrapper has an unsupported MultiDex call")
b5.a=!0}}if(a!==1)return q.$1("Application wrapper must have one public no-argument constructor")
return q.$0()},
lD(a,b,c,d,e){var s,r,q,p,o,n,m=b.c,l=!0
if(!b.d){s=m.length
if(s===3){if(1>=s)return A.a(m,1)
l=a.av(m[1])!==d}}if(l)return!1
l=b.b
if(l===c){for(l=e.length,r=0,q=0;q<l;++q)r=(r|B.a.A(e[q],q*4))>>>0
s=m.length
if(0>=s)return A.a(m,0)
if(m[0]===(c|l<<12)>>>0){if(2>=s)return A.a(m,2)
l=m[2]===r}else l=!1
return l}s=c+6
p=!0
if(l===s){l=m.length
if(0>=l)return A.a(m,0)
if(m[0]===(s|e.length<<8)>>>0){if(2>=l)return A.a(m,2)
l=m[2]!==B.b.gb4(e)}else l=p}else l=p
if(l)return!1
o=e.length
n=J.cE(o,t.y)
for(q=0;q<o;++q){if(!(q<e.length))return A.a(e,q)
n[q]=e[q]===B.b.gb4(e)+q}return B.b.c5(n,new A.jZ())},
u3(c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
try{s=A.lw(c3)
s.dv()
r=A.aZ(t.N)
for(b2=A.qo(c4,c4.r,A.p(c4).c),b3=b2.$ti.c;b2.t();){b4=b2.d
q=b4==null?b3.a(b4):b4
J.oU(r,"L"+A.c6(q,".","/")+";")}p=r
if(p.a===0)return!1
o=new A.kB(p)
n=0
for(;;){r=n
b2=s
b3=!1
b3=b2.a.length
b3=96<=b3&&4<=b3-96
if(!b3)A.d(B.c)
b2=b2.b.getUint32(96,!0)
if(typeof r!=="number")return r.aI()
if(!(r<b2))break
A:{r=s
b2=!1
b2=r.a.length
b2=100<=b2&&4<=b2-100
if(!b2)A.d(B.c)
r=r.b.getUint32(100,!0)
b2=n
if(typeof b2!=="number")return b2.T()
m=r+b2*32
r=s
b2=s
b3=A.w(m)
b4=!1
if(b3>=0){b4=b2.a.length
b4=b3<=b4&&4<=b4-b3}if(!b4)A.d(B.c)
b2=b2.b.getUint32(b3,!0)
b3=!1
b3=r.a.length
b3=64<=b3&&4<=b3-64
if(!b3)A.d(B.c)
b3=r.b
if(b2>=b3.getUint32(64,!0))A.d(B.k)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
b4=r.a.length
b4=b2<=b4&&4<=b4-b2
if(!b4)A.d(B.c)
if(J.kW(p,r.V(b3.getUint32(b2,!0))))break A
r=s
b2=m
if(typeof b2!=="number")return b2.u()
b2+=8
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
l=r.b.getUint32(b2,!0)
if(!J.O(l,4294967295)){r=s
b2=A.w(l)
b3=!1
b3=r.a.length
b3=64<=b3&&4<=b3-64
if(!b3)A.d(B.c)
b3=r.b
if(b2>=b3.getUint32(64,!0))A.d(B.k)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
if(b2>=0){b4=r.a.length
b4=b2<=b4&&4<=b4-b2}if(!b4)A.d(B.c)
r=o.$1(r.V(b3.getUint32(b2,!0)))}else r=!1
if(r)return!0
r=s
b2=m
if(typeof b2!=="number")return b2.u()
b2+=12
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
k=r.b.getUint32(b2,!0)
if(!J.O(k,0)){r=s
b2=A.w(k)
b3=r.c
b3===$&&A.e()
if(b2<b3)A.d(B.v)
b3=!1
if(b2>=0){r=r.a.length
r=b2<=r&&4<=r-b2}else r=b3
if(!r)A.d(B.c)
r=s
b2=A.w(k)
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
j=r.b.getUint32(b2,!0)
r=k
if(typeof r!=="number")return r.B()
if(B.w.B(r,4)===0){r=j
b2=s.a
b3=k
if(typeof b3!=="number")return A.b9(b3)
b3=B.w.p(b2.length-b3-4,2)
if(typeof r!=="number")return r.bK()
b3=r>b3
r=b3}else r=!0
if(r)throw A.b(B.ac)
i=0
for(;;){r=i
b2=j
if(typeof r!=="number")return r.aI()
if(typeof b2!=="number")return A.b9(b2)
if(!(r<b2))break
r=s
b2=s
b3=k
if(typeof b3!=="number")return b3.u()
b4=i
if(typeof b4!=="number")return b4.T()
b4=b3+4+b4*2
b3=!1
if(b4>=0){b3=b2.a.length
b3=b4<=b3&&2<=b3-b4}if(!b3)A.d(B.c)
b2=b2.b.getUint16(b4,!0)
b3=!1
b3=r.a.length
b3=64<=b3&&4<=b3-64
if(!b3)A.d(B.c)
b3=r.b
if(b2>=b3.getUint32(64,!0))A.d(B.k)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
b4=r.a.length
b4=b2<=b4&&4<=b4-b2
if(!b4)A.d(B.c)
if(o.$1(r.V(b3.getUint32(b2,!0))))return!0
r=i
if(typeof r!=="number")return r.u()
i=r+1}}}r=n
if(typeof r!=="number")return r.u()
n=r+1}h=0
for(;;){r=h
b2=s
b3=!1
b3=b2.a.length
b3=88<=b3&&4<=b3-88
if(!b3)A.d(B.c)
b2=b2.b.getUint32(88,!0)
if(typeof r!=="number")return r.aI()
if(!(r<b2))break
r=s
b2=!1
b2=r.a.length
b2=92<=b2&&4<=b2-92
if(!b2)A.d(B.c)
r=r.b.getUint32(92,!0)
b2=h
if(typeof b2!=="number")return b2.T()
g=r+b2*8
r=s
b2=s
b3=A.w(g)
b4=!1
if(b3>=0){b4=b2.a.length
b4=b3<=b4&&2<=b4-b3}if(!b4)A.d(B.c)
b2=b2.b.getUint16(b3,!0)
b3=!1
b3=r.a.length
b3=64<=b3&&4<=b3-64
if(!b3)A.d(B.c)
b3=r.b
if(b2>=b3.getUint32(64,!0))A.d(B.k)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
b4=r.a.length
b4=b2<=b4&&4<=b4-b2
if(!b4)A.d(B.c)
if(!J.kW(p,r.V(b3.getUint32(b2,!0)))&&o.$1(s.av(h)))return!0
r=h
if(typeof r!=="number")return r.u()
h=r+1}f=0
for(;;){r=f
b2=s
b3=!1
b3=b2.a.length
b3=80<=b3&&4<=b3-80
if(!b3)A.d(B.c)
b2=b2.b.getUint32(80,!0)
if(typeof r!=="number")return r.aI()
if(!(r<b2))break
if(o.$1(s.bz(f)))return!0
r=f
if(typeof r!=="number")return r.u()
f=r+1}e=s.q(52)
d=s.q(e)
c=0
for(;;){r=c
b2=d
if(typeof r!=="number")return r.aI()
if(typeof b2!=="number")return A.b9(b2)
if(!(r<b2))break
B:{r=e
if(typeof r!=="number")return r.u()
b2=c
if(typeof b2!=="number")return b2.T()
b=r+4+b2*12
r=s
b2=A.w(b)
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&2<=b3-b2}if(!b3)A.d(B.c)
if(r.b.getUint16(b2,!0)!==8)break B
r=s
b2=b
if(typeof b2!=="number")return b2.u()
b2+=4
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
a=r.b.getUint32(b2,!0)
r=s
b2=b
if(typeof b2!=="number")return b2.u()
b2+=8
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
a0=r.b.getUint32(b2,!0)
r=s
b2=a
if(typeof b2!=="number")return b2.T()
b2*=8
b3=A.w(a0)
b4=r.c
b4===$&&A.e()
if(b3<b4)A.d(B.v)
b4=!1
if(b3>=0)if(b2>=0){r=r.a.length
r=b3<=r&&b2<=r-b3}else r=b4
else r=b4
if(!r)A.d(B.c)
r=a0
if(typeof r!=="number")return r.B()
if(B.w.B(r,4)!==0)throw A.b(B.a9)
a1=0
for(;;){r=a1
b2=a
if(typeof r!=="number")return r.aI()
if(typeof b2!=="number")return A.b9(b2)
if(!(r<b2))break
r=a0
b2=a1
if(typeof b2!=="number")return b2.T()
if(typeof r!=="number")return r.u()
a2=r+b2*8
b2=s
r=A.w(a2)
b3=!1
if(r>=0){b3=b2.a.length
b3=r<=b3&&2<=b3-r}if(!b3)A.d(B.c)
a3=b2.b.getUint16(r,!0)
r=a3
if(typeof r!=="number")return r.bK()
b2=!0
if(!(r>8)){r=s
b3=a2
if(typeof b3!=="number")return b3.u()
b3+=2
b4=!1
if(b3>=0){b4=r.a.length
b4=b3<=b4&&2<=b4-b3}if(!b4)A.d(B.c)
if(r.b.getUint16(b3,!0)===0){r=s
b2=a2
if(typeof b2!=="number")return b2.u()
b2+=6
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&2<=b3-b2}if(!b3)A.d(B.c)
r=r.b.getUint16(b2,!0)!==0}else r=b2}else r=b2
if(r)throw A.b(B.ab)
r=s
b2=a2
if(typeof b2!=="number")return b2.u()
b2+=4
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&2<=b3-b2}if(!b3)A.d(B.c)
a4=r.b.getUint16(b2,!0)
r=a3
if(typeof r!=="number")return r.bJ()
r=r>=4?s.av(a4):s.bz(a4)
if(o.$1(r))return!0
r=a1
if(typeof r!=="number")return r.u()
a1=r+1}}r=c
if(typeof r!=="number")return r.u()
c=r+1}for(r=s.f,b2=r.length,b3=t.S,b5=0;b5<r.length;r.length===b2||(0,A.Z)(r),++b5){a5=r[b5]
b4=s
b6=!1
b6=b4.a.length
b6=92<=b6&&4<=b6-92
if(!b6)A.d(B.c)
a6=b4.b.getUint32(92,!0)+a5.a*8
b4=s
b6=s
b7=A.w(a6)
b8=!1
if(b7>=0){b8=b6.a.length
b8=b7<=b8&&2<=b8-b7}if(!b8)A.d(B.c)
b6=b6.b.getUint16(b7,!0)
b7=!1
b7=b4.a.length
b7=64<=b7&&4<=b7-64
if(!b7)A.d(B.c)
b7=b4.b
if(b6>=b7.getUint32(64,!0))A.d(B.k)
b8=!1
b8=b4.a.length
b8=68<=b8&&4<=b8-68
if(!b8)A.d(B.c)
b6=b7.getUint32(68,!0)+b6*4
b8=!1
b8=b4.a.length
b8=b6<=b8&&4<=b8-b6
if(!b8)A.d(B.c)
if(J.kW(p,b4.V(b7.getUint32(b6,!0)))||a5.c===0)continue
a7=A.ka(s,a5)
if(a7==null)return!0
for(b4=a7,b6=b4.length,b9=0;b9<b4.length;b4.length===b6||(0,A.Z)(b4),++b9){a8=b4[b9]
if(a8.d)continue
a9=a8.b
b0=a8.c
if(A.ce([28,31,32,34,35,36,37],b3).F(0,a9)){b7=s
b8=J.aW(b0,1)
c0=!1
c0=b7.a.length
c0=64<=c0&&4<=c0-64
if(!c0)A.d(B.c)
c0=b7.b
if(b8>=c0.getUint32(64,!0))A.d(B.k)
c1=!1
c1=b7.a.length
c1=68<=c1&&4<=c1-68
if(!c1)A.d(B.c)
b8=c0.getUint32(68,!0)+b8*4
c1=!1
c1=b7.a.length
c1=b8<=c1&&4<=c1-b8
if(!c1)A.d(B.c)
b7=o.$1(b7.V(c0.getUint32(b8,!0)))}else b7=!1
if(b7)return!0
b7=a9
if(typeof b7!=="number")return b7.bJ()
if(b7>=82){b7=a9
if(typeof b7!=="number")return b7.cj()
b7=b7<=109&&o.$1(s.bz(J.aW(b0,1)))}else b7=!1
if(b7)return!0
b7=a9
if(!(b7>=110&&b7<=114))b7=b7>=116&&b7<=120||b7===250||b7===251
else b7=!0
if(b7&&o.$1(s.av(J.aW(b0,1))))return!0
if(J.O(a9,250)||J.O(a9,251)||J.O(a9,255)){b7=J.O(a9,255)?J.aW(b0,1):J.aW(b0,3)
b7=A.qO(s,b7,o)}else b7=!1
if(b7)return!0
if(J.O(a9,252)||J.O(a9,253))return!0}}return!1}catch(c2){r=A.ae(c2)
if(r instanceof A.h){b1=r
throw A.b(A.aE("invalidApk","Invalid DEX: "+b1.a))}else throw c2}},
qO(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h
if(b>=a.q(72))throw A.b(B.a6)
s=a.q(76)+b*12
if(c.$1(a.aX(a.q(s+4))))return!0
r=a.q(s+8)
if(r===0)return!1
a.aS(r,4)
q=a.q(r)
if(B.a.B(r,4)!==0||q>B.a.p(a.a.length-r-4,2))throw A.b(B.U)
for(p=a.b,o=r+4,n=a.a.length,m=64<=n,l=4<=n-64,k=68<=n,j=4<=n-68,i=0;i<q;++i){h=o+i*2
if(!(h<=n&&2<=n-h))A.d(B.c)
h=p.getUint16(h,!0)
if(!(m&&l))A.d(B.c)
if(h>=p.getUint32(64,!0))A.d(B.k)
if(!(k&&j))A.d(B.c)
h=p.getUint32(68,!0)+h*4
if(!(h<=n&&4<=n-h))A.d(B.c)
if(c.$1(a.V(p.getUint32(h,!0))))return!0}return!1},
lJ(a){var s,r,q,p,o,n,m,l,k,j,i
try{s=A.lw(a)
r=s.dv()
q=A.bI(B.q.H(a).a)
p=J.a7(r)===1?J.p0(r):null
o=p!=null&&p.c!==0&&s.q(p.c+12)>=2&&s.q(p.c+16)===987154
n=p!=null&&A.rL(s,p,o)
l=J.a7(r)
k=n&&o
if(n)B.eh.v(0,q)
j=n?p:null
return new A.jD(new A.hm(q,l,n,k),j)}catch(i){l=A.ae(i)
if(l instanceof A.h){m=l
throw A.b(A.aE("invalidApk","Invalid DEX: "+m.a))}else throw i}},
rL(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=b.c
if(d===0||b.b!==2||!b.d||a.R(d)!==8||a.R(d+2)!==1||a.R(d+4)!==3||a.R(d+6)!==0||a.q(d+12)!==70)return!1
if(!A.kc(a,b,0,B.dL,c))return!1
if(a.iW())return!1
s=A.ai(t.N,t.c2)
for(r=a.r,q=r.length,p=0;p<r.length;r.length===q||(0,A.Z)(r),++p){o=r[p]
n=a.av(o.a)
if(n==="Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->LazyCreate(Landroid/os/Bundle;)V"||n==="Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->onCreate(Landroid/os/Bundle;)V"){if(s.a9(n))return!1
s.i(0,n,o)}}if(s.a!==2)return!1
r=t.S
m=A.ai(r,r)
for(r=new A.bu(s,s.r,s.e,s.$ti.h("bu<2>"));r.t();){q=r.d
l=q.a
k=B.e.F(a.av(l),"->LazyCreate(")
if(!A.rM(a,q,k))return!1
m.i(0,l,k?3:22)}for(r=a.f,q=r.length,j=0,p=0;p<r.length;r.length===q||(0,A.Z)(r),++p){o=r[p]
if(o.c===0)continue
i=A.ka(a,o)
if(i==null)return!1
for(l=i.length,h=o.a,g=0;g<i.length;i.length===l||(0,A.Z)(i),++g){f=i[g]
e=f.b
if(!(e>=110&&e<=114))e=e>=116&&e<=120||e===250||e===251
else e=!0
if(e){e=f.c
if(1>=e.length)return A.a(e,1)
e=a.av(e[1])===u.k}else e=!1
if(e){if(m.v(0,h)!==f.a)return!1;++j}}}return j===2},
kc(a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a3.c
for(s=a2.b,r=a2.a.length,q=64<=r,p=4<=r-64,o=68<=r,n=4<=r-68,m=a1+16,l=a1+12,k=l<=r,j=4<=r-l,i=a4,h=0;h<a5.length;++h){g=a5[h]
f=g.length
if(!(k&&j))A.d(B.c)
if(i+f>s.getUint32(l,!0))return!1
e=m+i*2
if(a6&&h===0){if(!(e<=r&&4<=r-e))A.d(B.c)
if(s.getUint32(e,!0)!==987154)return!1}else for(d=0;d<g.length;++d){f=e+d*2
if(!(f<=r&&2<=r-f))A.d(B.c)
c=s.getUint16(f,!0)
if(!(d<g.length))return A.a(g,d)
b=g[d]
if(A.cY(b)){if(c!==b)return!1}else{a=A.w(B.b.gb4(g))&255
if(a===26)a0=a2.V(c)
else if(a===34){if(!(q&&p))A.d(B.c)
if(c>=s.getUint32(64,!0))A.d(B.k)
if(!(o&&n))A.d(B.c)
f=s.getUint32(68,!0)+c*4
if(!(f<=r&&4<=r-f))A.d(B.c)
f=a2.V(s.getUint32(f,!0))
a0=f}else{f=a===99?a2.bz(c):a2.av(c)
a0=f}if(a0!==b)return!1}}i+=g.length}return!0},
rM(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=u.x,b="Ljava/lang/System;->load(Ljava/lang/String;)V",a="Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V",a0=a5.c,a1=a6?3:22,a2=a6?41:60,a3=!0
if(a0!==0)if(a5.b===1)if(!a5.d){s=a4.R(a0)
if(s===(a6?15:18))if(a4.R(a0+2)===2){s=a0+4
if(a4.R(s)>=2)if(a4.R(s)<=a4.R(a0))if(a4.q(a0+12)>a2){r=a6?13:16
q=a6?1:3
p=a6?4208:374
a3=t.f
s=q<<8
o=q<<4>>>0
a3=!A.kc(a4,a5,a1,A.i([A.i([p,u.k,r],a3),A.i([10],a3),A.i([57,29],a3),A.i([34,"Ljava/lang/StringBuilder;"],a3),A.i([4208,"Ljava/lang/StringBuilder;-><init>()V",0],a3),A.i([p,u.l,r],a3),A.i([(s|12)>>>0],a3),A.i([8302,c,o],a3),A.i([12],a3),A.i([(s|26)>>>0,"/libSrc.so"],a3),A.i([8302,c,o],a3),A.i([12],a3),A.i([4206,u.A,0],a3),A.i([12],a3),A.i([4209,b,0],a3),A.i([1576],a3),A.i([26,"Src"],a3),A.i([4209,a,0],a3)],t.Q),!1)}}}if(a3)return!1
if(a6&&!A.kc(a4,a5,0,B.eb,!1))return!1
if(!a6&&!A.kc(a4,a5,0,B.dn,!1))return!1
n=A.ka(a4,a5)
if(n==null)return!1
a3=A.aZ(t.S)
for(s=n.length,m=0;m<n.length;n.length===s||(0,A.Z)(n),++m){l=n[m]
if(!l.d)a3.l(0,l.a)}if(!a3.F(0,a1)||!a3.F(0,a2))return!1
for(s=n.length,o=a1+29,k=a1+35,m=0;m<n.length;n.length===s||(0,A.Z)(n),++m){l=n[m]
j=l.b
if(!(j>=110&&j<=114))j=j>=116&&j<=120||j===250||j===251
else j=!0
if(j){j=l.c
if(1>=j.length)return A.a(j,1)
i=a4.av(j[1])
if(!(i===b&&l.a!==o))j=i===a&&l.a!==k
else j=!0
if(j)return!1}h=A.qW(n,l)
if(h==null)return!1
for(j=h.length,g=l.a>=a2,f=0;f<h.length;h.length===j||(0,A.Z)(h),++f){e=h[f]
if(a3.F(0,e))d=g&&e<a2
else d=!0
if(d)return!1}}return a4.fz(a5,a3,0,a2)},
ka(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c=a1.c,b=a0.q(c+12),a=A.i([],t.fL)
for(s=a0.b,r=a0.a.length,q=t.t,p=t.S,o=c+16,n=0;n<b;){m=o+n*2
if(!(m<=r&&2<=r-m))A.d(B.c)
l=s.getUint16(m,!0)
k=l&255
j=k===0&&l!==0
if(j){if((n&1)===1||n+2>b)return d
i=m+2
if(!(i<=r&&2<=r-i))A.d(B.c)
h=s.getUint16(i,!0)
if(l===256)g=4+h*2
else if(l===512)g=2+h*4
else if(l===768){if(n+4>b||!A.ce([1,2,4,8],p).F(0,h))return d
i=m+4
if(!(i<=r&&4<=r-i))A.d(B.c)
g=4+B.a.p(h*s.getUint32(i,!0)+1,2)}else return d}else if(k===24)g=5
else{i=k!==250
if(!i||k===251)g=4
else{f=!0
if(!A.ce([3,6,9,20,23,27,36,37,38,42,43,44,252,253],p).F(0,k))if(!(k>=110&&k<=114))i=k>=116&&k<=120||!i||k===251
else i=f
else i=f
if(i)g=3
else{i=!0
if(!A.ce([2,5,8,19,21,22,25,26,28,31,32,34,35,41,254,255],p).F(0,k))if(!(k>=45&&k<=61))if(!(k>=68&&k<=109))if(!(k>=144&&k<=175))i=k>=208&&k<=226
if(i)g=2
else{i=!0
if(k>18)if(!A.ce([29,30,33,39,40],p).F(0,k))if(!(k>=123&&k<=143))i=k>=176&&k<=207
if(!i)return d
g=1}}}}if(g>b-n)return d
i=A.i([],q)
for(e=0;e<g;++e){f=m+e*2
if(!(f<=r&&2<=r-f))A.d(B.c)
i.push(s.getUint16(f,!0))}B.b.l(a,new A.co(n,k,i,j))
n+=g}return a},
nQ(a,b){var s=a+b*65536
return s>=2147483648?s-4294967296:s},
qW(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(b.d)return B.Y
s=b.b
r=b.c
q=b.a
if(s===40){if(0>=r.length)return A.a(r,0)
p=r[0]>>>8
return A.i([q+(p>=128?p-256:p)],t.t)}if(s!==41)o=s>=50&&s<=61
else o=!0
if(o){if(1>=r.length)return A.a(r,1)
o=r[1]
return A.i([q+(o>=32768?o-65536:o)],t.t)}if(s===42){o=r.length
if(1>=o)return A.a(r,1)
n=r[1]
if(2>=o)return A.a(r,2)
return A.i([q+A.nQ(n,r[2])],t.t)}o=s===38
if(!o&&s!==43&&s!==44)return B.Y
n=r.length
if(1>=n)return A.a(r,1)
m=r[1]
if(2>=n)return A.a(r,2)
n=A.R(a)
l=new A.ag(a,n.h("r(1)").a(new A.k1(q+A.nQ(m,r[2]))),n.h("ag<1>"))
if(l.gk(0)!==1)return null
k=l.gaJ(0).c
n=k.length
if(0>=n)return A.a(k,0)
m=k[0]
if(o)j=768
else j=s===43?256:512
if(m!==j)return null
if(o)return B.Y
if(1>=n)return A.a(k,1)
p=k[1]
i=s===43?4:2+p*2
o=A.i([],t.t)
for(h=0;h<p;++h){n=i+h*2
m=k.length
if(!(n<m))return A.a(k,n)
j=k[n];++n
if(!(n<m))return A.a(k,n)
g=j+k[n]*65536
o.push(q+(g>=2147483648?g-4294967296:g))}return o},
lw(a){var s=t.S,r=t.N,q=t.e,p=A.i([],q)
q=A.i([],q)
q=new A.jf(a,A.j(a,0,null),A.ai(s,r),A.ai(s,r),p,q)
q.fQ(a)
return q},
nu(a,b){var s,r,q,p,o,n
for(s=a.length,r=b,q=1,p=0;r<s;){o=r+5552
o=o<s?o:s
for(;r<o;r=n){n=r+1
if(!(r>=0))return A.a(a,r)
q+=a[r]
p+=q}q=B.a.B(q,65521)
p=B.a.B(p,65521)}return p*65536+q},
bL:function bL(a,b,c){this.b=a
this.c=b
this.e=c},
k9:function k9(a,b,c){this.a=a
this.b=b
this.c=c},
jZ:function jZ(){},
kB:function kB(a){this.a=a},
kC:function kC(a){this.a=a},
hm:function hm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jD:function jD(a,b){this.a=a
this.b=b},
e6:function e6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
co:function co(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k1:function k1(a){this.a=a},
jf:function jf(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=$
_.d=c
_.e=d
_.f=e
_.r=f},
jh:function jh(a,b){this.a=a
this.b=b},
ji:function ji(){},
jg:function jg(a,b){this.a=a
this.b=b},
jj:function jj(a,b){this.a=a
this.b=b},
jk:function jk(){},
jl:function jl(){},
d1(a){},
aJ(a,b,c){var s=0,r=A.I(t.p),q,p
var $async$aJ=A.J(function(d,e){if(d===1)return A.F(e,r)
for(;;)switch(s){case 0:if(b<0||c<0)throw A.b(B.bM)
s=3
return A.k(a.b8(b,c),$async$aJ)
case 3:p=e
if(p.length!==c)throw A.b(B.b_)
q=p
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$aJ,r)},
hj:function hj(){},
kX(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=A.j(a5,0,null),a4=a5.length
if(a4<8||a3.getUint16(0,!0)!==3||a3.getUint16(2,!0)!==8||a3.getUint32(4,!0)!==a4)throw A.b(B.cA)
s=A.i([],t.bS)
for(r=t.gS,q=-1,p=0,o=null,n=8;n<a4;){if(n+8>a4)throw A.b(B.bO)
m=a3.getUint16(n,!0)
l=a3.getUint16(n+2,!0)
k=a3.getUint32(n+4,!0)
if(l<8||k<l||n+k>a4)throw A.b(B.bb)
if(m===1){if(q>=0)throw A.b(B.bj)
o=A.p5(A.z(a5,n,n+k))
p=k
q=n}else if(m===258){if(o==null||k<36)throw A.b(B.cJ)
j=a3.getUint32(n+20,!0)
i=o.length
if(j>=i)A.d(B.T)
if(!(j<i))return A.a(o,j)
h=o[j]
g=a3.getUint16(n+24,!0)
f=a3.getUint16(n+26,!0)
e=a3.getUint16(n+28,!0)
if(f<20||16+g+f*e>k)throw A.b(B.bg)
d=A.i([],r)
for(j=n+16+g,c=0;c<e;++c){b=j+f*c
a=a3.getUint32(b+4,!0)
if(a>=i)A.d(B.T)
if(!(a<i))return A.a(o,a)
a0=o[a]
a=b+15
if(!(a>=0&&a<a4))return A.a(a5,a)
a1=a5[a]
a2=a3.getUint32(b+16,!0)
if(a1===3){if(a2>=i)A.d(B.T)
if(!(a2<i))return A.a(o,a2)
a=o[a2]}else a=a2
B.b.l(d,new A.aa(a0,a1,a2,a))}B.b.l(s,new A.ab(h,d))}n+=k}if(n!==a4||q<0||o==null)throw A.b(B.bl)
return new A.hn(a5,q,p,o,s)},
p5(a){var s,r,q,p,o=A.j(a,0,null),n=a.length
if(n<28)throw A.b(B.c3)
s=o.getUint16(2,!0)
r=o.getUint32(8,!0)
q=o.getUint32(16,!0)
p=o.getUint32(20,!0)
if(s<28||s+r*4>n||p>n)throw A.b(B.c2)
return A.pu(r,new A.ho(p,o,s,a,(q&256)!==0),!1,t.N)},
mp(a,b,c){var s,r,q,p,o=b+(c?1:2)>a.length
if(o)throw A.b(B.cd)
s=A.j(a,0,null)
if(c){if(!(b<a.length))return A.a(a,b)
r=a[b]}else r=s.getUint16(b,!0)
if((r&(c?128:32768))===0)return new A.a0(r,b+(c?1:2))
o=c?2:4
q=a.length
if(b+o>q)throw A.b(B.co)
o=b+2
if(c){p=b+1
if(!(p<q))return A.a(a,p)
o=new A.a0((r&127)<<8|a[p],o)}else o=new A.a0((r&32767)<<16|s.getUint16(o,!0),b+4)
return o},
mq(a,b,c){var s,r,q
if(c){if(b>32767)throw A.b(B.b4)
if(b>=128)a.bX((B.a.m(b,8)|128)>>>0)
a.bX(b&255)}else{s=b<32768
r=s?2:4
q=new DataView(new ArrayBuffer(r))
if(s)q.setUint16(0,b,!0)
else{q.setUint16(0,(B.a.m(b,16)|32768)>>>0,!0)
q.setUint16(2,b&65535,!0)}a.l(0,J.hg(B.Z.gP(q)))}},
p6(a0,a1){var s,r,q,p,o,n,m,l,k,j=A.j(a0,0,null),i=j.getUint16(2,!0),h=j.getUint32(16,!0),g=j.getUint32(20,!0),f=j.getUint32(24,!0),e=(h&256)!==0,d=new Uint8Array(A.U(A.z(a0,0,g))),c=A.j(d,0,null),b=t.a,a=new A.cl(A.i([],b))
for(s=c.$flags|0,r=0;r<a1.length;++r){q=a.gk(0)
s&2&&A.c(c,11)
c.setUint32(i+r*4,q,!0)
if(!(r<a1.length))return A.a(a1,r)
p=a1[r]
q=p.length
A.mq(a,q,e)
if(e){o=B.n.H(p)
A.mq(a,o.length,!0)
a.l(0,o)
a.bX(0)}else{o=new DataView(new ArrayBuffer(q*2+2))
for(n=0;n<q;++n)o.setUint16(n*2,p.charCodeAt(n),!0)
a.l(0,J.hg(B.Z.gP(o)))}}while(B.a.B(a.gk(0),4)!==0)a.bX(0)
m=a.bD()
q=f===0
if(q)l=new Uint8Array(0)
else l=A.z(a0,f,null)
k=m.length
s&2&&A.c(c,11)
c.setUint32(4,d.length+k+l.length,!0)
c.setUint32(16,(h&4294967294)>>>0,!0)
c.setUint32(24,q?0:g+k,!0)
b=new A.cl(A.i([],b))
b.l(0,d)
b.l(0,m)
b.l(0,l)
return b.bD()},
hn:function hn(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hq:function hq(){},
hr:function hr(){},
hs:function hs(){},
hp:function hp(a){this.a=a},
ht:function ht(a){this.a=a},
ho:function ho(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ab:function ab(a,b){this.a=a
this.b=b},
aa:function aa(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k7(a){var s,r,q,p=A.i([],t.t)
for(s=a.length,r=0;r<s;r=q){q=r+2
p.push(A.hb(B.e.a6(a,r,q),null,16))}return new Uint8Array(A.U(p))},
k6(a,b,c){var s,r,q,p
if(b<0||b+c.length>a.length)return!1
for(s=c.length,r=a.length,q=0;q<s;++q){p=b+q
if(!(p>=0&&p<r))return A.a(a,p)
if(a[p]!==c[q])return!1}return!0},
rP(a,b){var s,r,q,p,o,n
for(s=a.length,r=b.length,q=r===0,p=0,o=0;o<s;){if(q)A.d(A.du())
if(0>=r)return A.a(b,0)
o=B.d.f7(a,b[0],o)
if(o<0)return p
if(A.k6(a,o,b)){++p
n=p>1}else n=!1
if(n)return p;++o}return p},
ui(a,b){var s,r,q,p,o,n,m,l,k,j="unsupportedApk",i=A.i([],t.ba),h=new A.jm(a,A.j(a,0,null),b,i)
h.fR(a,b)
s=A.bI(B.q.H(a).a)
i=a.length
q=h.f
p=0
for(;;){if(!(p<4)){r=null
break}o=B.d9[p]
n=!1
if(o.b===b)if(o.c===i)if(o.f===q)n=o.d===s||o.e===s
if(n){r=o
break}++p}if(r==null)throw A.b(A.aE(j,"Unsupported libSrc.so ("+b+", SHA256 "+s+")"))
i=r.e
q=h.d
q===$&&A.e()
m=A.k7(q?"4aac8e520b0180522a0da072e8830039281540f9eb230039ea1302b8e00314aa":"47f26250c0f26900cdf811002868436908208df8040028460321012298472968")
l=A.k7(q?"0a008052":"40f20000")
if(s===i)B.d.I(m,0,l.length,l)
q=r.r
if(!h.iR(q,m.length)||!A.k6(a,q,m)||A.rP(a,m)!==1)throw A.b(A.aE(j,"Unexpected native target: "+r.a+"/"+b))
k=new Uint8Array(A.U(a))
B.d.I(k,q,q+l.length,l)
if(A.bI(B.q.H(k).a)!==i)throw A.b(A.aE(j,"Native patch verification failed: "+r.a+"/"+b))
return new A.hu(k,r.a)},
hu:function hu(a,b){this.a=a
this.b=b},
cs:function cs(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
jm:function jm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=$
_.e=d
_.f=""},
jn:function jn(){},
jo:function jo(a,b){this.a=a
this.b=b},
u8(a){var s,r,q=A.nf(a)
A.j(a,4,8).getUint32(0,!0)
s=q.d
r=A.R(s)
return new A.hk(A.l9(new A.bw(new A.ag(s,r.h("r(1)").a(new A.kG()),r.h("ag<1>")),r.h("@(1)").a(new A.kH()),r.h("bw<1,@>")),t.N))},
uh(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null
a7.$2(0,"\u8bfb\u53d6 dynamic \u8d44\u6e90\u7d22\u5f15")
s=A.nf(a5)
r=t.v
q=A.ai(t.N,r)
for(p=s.d,o=A.R(p),n=o.h("r(1)").a(new A.kL()),p=B.b.gE(p),o=new A.ck(p,n,o.h("ck<1>"));o.t();){n=p.gD()
q.i(0,n.a.toUpperCase(),n)}m=A.ai(r,t.p)
for(r=new A.at(a6,A.p(a6).h("at<1,2>")).gE(0);r.t();){l=r.d
p=l.a
k=q.v(0,A.rH(p))
if(k==null)throw A.b(A.u("dynamic \u4e2d\u4e0d\u5b58\u5728\u5173\u5361\u69fd\u4f4d\uff1a"+p,a4,a4))
if(m.a9(k))throw A.b(A.u("\u91cd\u590d\u7684\u5173\u5361\u69fd\u4f4d\uff1a"+p,a4,a4))
o=l.b
if(o.length===0)throw A.b(A.u("\u5173\u5361 RTON \u5185\u5bb9\u4e3a\u7a7a\uff1a"+p,a4,a4))
m.i(0,k,o)}if(m.a===0){a7.$2(1,"\u65e0\u9700\u66ff\u6362\u5173\u5361")
return a5}a7.$2(0.1,"\u89e3\u538b Packages \u8d44\u6e90")
r=s.f
j=new Uint8Array(A.U(B.d.aK(s.c,0,r)))
i=A.t2(s,m,j)
if(i==null){a7.$2(1,"\u5173\u5361\u5185\u5bb9\u4e0e\u539f\u8d44\u6e90\u4e00\u81f4")
return a5}a7.$2(0.4,"\u538b\u7f29 Packages \u8d44\u6e90")
q=s.e
if(q===258)h=new A.iu(3,a4).iK(i,!0)
else if((q&2)!==0){t.L.a(i)
q=i.length
g=A.dL(B.H,q<32768?q+64:a4)
B.aX.iN(A.dt(i,B.m,a4,a4),g,a4,!1,15)
h=g.aR()}else h=i
q=h.length
f=B.a.p(q+4095,4096)*4096
p=j.length
e=p+f
o=s.b
n=o.d
d=e-n
A.kh(j,28,f)
c=i.length
A.kh(j,32,c)
A.kh(j,40,e)
a7.$2(0.85,"\u66f4\u65b0 RSB \u957f\u5ea6\u4e0e\u504f\u79fb")
b=a5.length+d
g=new Uint8Array(b)
a=o.c
B.d.I(g,0,a,a5)
p=a+p
B.d.I(g,a,p,j)
B.d.I(g,p,p+q,h)
B.d.G(g,a+e,b,a5,a+n)
for(q=s.a,p=q.length,n=e>4294967295,b=c>4294967295,a0=0;a0<q.length;q.length===p||(0,A.Z)(q),++a0){a1=q[a0]
if(a1===o){a2=a1.b
a3=a2+132
if(n)A.d(B.B)
a3=A.j(g,a3,a3+4)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(0,e,!0)
B.d.G(g,a2+140,a2+196,j,16)
a2+=160
if(b)A.d(B.B)
a2=A.j(g,a2,a2+4)
a2.$flags&2&&A.c(a2,11)
a2.setUint32(0,c,!0)}else{a2=a1.c
if(a2>a){a3=a1.b+128
a2+=d
if(a2<0||a2>4294967295)A.d(B.B)
a3=A.j(g,a3,a3+4)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(0,a2,!0)}}}A.kh(g,s.x+128,r+c)
a7.$2(1,"dynamic \u5173\u5361\u66ff\u6362\u5b8c\u6210")
return g},
rH(a){var s=A.c6(a,"\\","/").toUpperCase()
if(!B.e.F(s,"/"))return"PACKAGES/LEVELS/"+s
return s},
t2(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=4096,a1={},a2=a4.f,a3=A.z(a4.c,a2,a2+a4.r)
a1.a=null
a2=a4.e
if(a2===258){s=A.tH(a3)
A.t3(a3,s,a3.length,"Zstandard \u5bf9\u9f50\u586b\u5145")
a2=a4.w
r=a1.a=new A.iq(134217728,null).da(A.z(a3,0,s),a2,!0)
q=r
r=a2
a2=q}else{r=a4.w
if((a2&2)!==0){p=new A.id().da(a3,r,!0)
a1.a=p
a2=p}else{p=A.z(a3,0,r)
a1.a=p
a2=p}}if(a2.length!==r)throw A.b(B.bf)
a2=A.p(a5).h("aM<1>")
r=a2.h("ag<l.E>")
o=A.b_(new A.ag(new A.aM(a5,a2),a2.h("r(l.E)").a(new A.ki(a1,a5)),r),r.h("l.E"))
B.b.b9(o,new A.kj())
a2=o.length
if(a2===0)return null
n=a1.a.length
for(m=0;r=o.length,m<r;o.length===a2||(0,A.Z)(o),++m){l=o[m]
n+=B.a.p(a5.v(0,l).length+4095,a0)*4096-B.a.p(l.d+4095,a0)*4096}A.nA(n)
k=new Uint8Array(n)
for(j=0,i=0,m=0;m<o.length;o.length===r||(0,A.Z)(o),++m){l=o[m]
a2=l.c
B.d.G(k,i,i+a2-j,a1.a,j)
i+=a2-j
h=a5.v(0,l)
g=h.length
B.d.I(k,i,i+g,h)
i+=B.a.p(g+4095,a0)*4096
j=a2+B.a.p(l.d+4095,a0)*4096}B.d.G(k,i,n,a1.a,j)
for(a2=a4.d,r=a2.length,m=0;m<a2.length;a2.length===r||(0,A.Z)(a2),++m){l=a2[m]
g=l.c
f=0
e=0
for(;;){d=o.length
if(!(e<d&&o[e].c<g))break
c=e+1
if(!(e<d))return A.a(o,e)
b=o[e]
f+=B.a.p(a5.v(0,b).length+4095,a0)*4096-B.a.p(b.d+4095,a0)*4096
e=c}d=l.e
a=d+4
g+=f
if(g<0||g>4294967295)A.d(B.B)
a=A.j(a6,a,a+4)
a.$flags&2&&A.c(a,11)
a.setUint32(0,g,!0)
if(a5.a9(l)){g=d+8
d=a5.v(0,l).length
if(d>4294967295)A.d(B.B)
g=A.j(a6,g,g+4)
g.$flags&2&&A.c(g,11)
g.setUint32(0,d,!0)}}return k},
te(a,b,c){var s,r,q,p,o=c.length
if(o!==b.d)return!1
for(s=b.c,r=a.length,q=0;q<o;++q){p=s+q
if(!(p<r))return A.a(a,p)
if(a[p]!==c[q])return!1}return!0},
nf(b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1=4096
A.cu(b2,0,108,"RSB \u5934")
if(A.j(b2,0,4).getUint32(0,!0)!==1920164401)throw A.b(B.cc)
s=A.j(b2,4,8).getUint32(0,!0)
if(s!==3&&s!==4)throw A.b(A.u("\u4e0d\u652f\u6301 RSB \u7248\u672c "+s,b0,b0))
r=A.j(b2,40,44).getUint32(0,!0)
q=A.j(b2,44,48).getUint32(0,!0)
p=A.j(b2,48,52).getUint32(0,!0)
if(r===0||p<204)throw A.b(B.b3)
o=r*p
A.cu(b2,q,o,"RSB RSG \u8868")
n=A.i([],t.gI)
for(m=b2.length,l=0;l<r;++l){k=q+l*p
j=k+128
i=A.j(b2,j,j+4).getUint32(0,!0)
j=k+132
h=A.j(b2,j,j+4).getUint32(0,!0)
j=i+h>m
if(j)A.d(A.u("RSG \u6570\u636e \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",b0,b0))
if(B.a.B(i,b1)!==0||B.a.B(h,b1)!==0||h<4096)throw A.b(B.bo)
B.b.l(n,new A.aR(A.nK(b2,k),k,i,h))}m=A.b_(n,t.x)
B.b.b9(m,new A.ja())
if(q+o>B.b.gb4(m).c)throw A.b(B.bS)
for(o=m.length,l=1;l<o;++l){j=m[l-1]
if(j.c+j.d>m[l].c)throw A.b(B.b5)}g=new A.ag(n,t.fp.a(new A.jb()),t.gY)
if(g.gk(0)!==1)throw A.b(B.bq)
f=g.gaJ(0)
o=f.c
e=A.z(b2,o,o+f.d)
if(A.j(e,0,4).getUint32(0,!0)===1920165744)o=A.j(e,4,8).getUint32(0,!0)!==3&&A.j(e,4,8).getUint32(0,!0)!==4
else o=!0
if(o)throw A.b(B.cg)
d=A.j(e,16,20).getUint32(0,!0)
if(d!==258)o=d>3
else o=!1
if(o)throw A.b(A.u("\u4e0d\u652f\u6301 Packages \u538b\u7f29\u6807\u5fd7 0x"+B.a.ai(d,16),b0,b0))
if(A.j(e,44,48).getUint32(0,!0)!==0||A.j(e,48,52).getUint32(0,!0)!==0)throw A.b(B.b1)
c=A.j(e,24,28).getUint32(0,!0)
b=A.j(e,28,32).getUint32(0,!0)
a=A.j(e,32,36).getUint32(0,!0)
A.cu(e,c,b,"Packages \u538b\u7f29\u6570\u636e")
o=!0
if(c>=80)if(B.a.B(c,b1)===0)if(B.a.B(b,b1)===0)if(B.a.B(a,b1)===0)if(c+b===e.length)o=d<2&&a>b
if(o)throw A.b(B.cP)
a0=A.rY(e,c)
o=A.b_(a0,t.v)
B.b.b9(o,new A.jc())
for(j=o.length,a1=0,a2=0;a2<j;++a2){a3=o[a2]
if(a3.b===0){a4=a3.c
a4=B.a.B(a4,b1)!==0||a4<a1||a4+B.a.p(a3.d+4095,b1)*4096>a}else a4=!0
if(a4)throw A.b(A.u("\u65e0\u6548\u7684 Packages \u6587\u4ef6\u6570\u636e\uff1a"+a3.a,b0,b0))
a1=a3.c+B.a.p(a3.d+4095,b1)*4096}a5=A.j(b2,72,76).getUint32(0,!0)
a6=A.j(b2,76,80).getUint32(0,!0)
a7=A.j(b2,80,84).getUint32(0,!0)
if(a7<136)throw A.b(B.bB)
o=a5*a7
A.cu(b2,a6,o,"RSB AutoPool \u8868")
if(a6+o>B.b.gb4(m).c)throw A.b(B.cQ)
a8=A.i([],t.t)
for(l=0;l<a5;++l){a9=a6+l*a7
if(A.nK(b2,a9).toUpperCase()==="PACKAGES_AUTOPOOL")B.b.l(a8,a9)}if(a8.length===1){o=B.b.gaJ(a8)+128
o=A.j(b2,o,o+4).getUint32(0,!0)!==c+a}else o=!0
if(o)throw A.b(B.cG)
return new A.j9(n,f,e,a0,d,c,b,a,B.b.gaJ(a8))},
rY(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.j(a2,76,80).getUint32(0,!0),a1=A.j(a2,72,76).getUint32(0,!0)
A.cu(a2,a0,a1,"Packages \u8def\u5f84\u7d22\u5f15")
if(a0<80||a0+a1>a3||B.a.B(a1,4)!==0)throw A.b(B.bC)
s=t.N
r=A.ai(s,t.S)
q=A.i([],t.cs)
p=A.aZ(s)
for(s=r.$ti.h("aM<1>"),o=s.h("l.E"),n=0;n<a1;){m=A.b_(new A.aM(r,s),o)
l=m.length
k=""
j=0
for(;j<m.length;m.length===l||(0,A.Z)(m),++j){i=m[j]
h=r.v(0,i)
h.toString
if(h<n)r.fk(0,i)
else k=i}for(;;n=g){g=n+4
if(g>a1)throw A.b(B.bJ)
m=a0+n
f=A.j(a2,m,m+4).getUint32(0,!0)
e=f&255
d=(f>>>8)*4
if(d!==0){if(d<g||d>=a1)throw A.b(B.bZ)
r.i(0,k,d)}if(e===0){n=g
break}k+=A.T(e)}if(n+12>a1)throw A.b(B.bK)
c=a0+n
m=c+4
b=A.j(a2,c,m).getUint32(0,!0)
a=A.c6(k,"\\","/")
if(!p.l(0,a.toUpperCase()))throw A.b(A.u("\u91cd\u590d\u7684 Packages \u6587\u4ef6\u8def\u5f84\uff1a"+a,null,null))
l=c+8
B.b.l(q,new A.aQ(a,b,A.j(a2,m,m+4).getUint32(0,!0),A.j(a2,l,l+4).getUint32(0,!0),c))
n+=12+(b===1?20:0)}if(n!==a1)throw A.b(B.bD)
return q},
tH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Zstandard \u5e27\u5934",e=null
A.cu(a,0,5,f)
if(A.j(a,0,4).getUint32(0,!0)!==4247762216)throw A.b(B.cs)
s=a.length
if(4>=s)return A.a(a,4)
r=a[4]
if((r&24)!==0)throw A.b(B.bH)
q=(r&32)!==0
p=r>>>6
o=B.W[r&3]
if(p===0)n=q?1:0
else{if(!(p<4))return A.a(B.ak,p)
n=B.ak[p]}m=5+(q?0:1)+o+n
A.cu(a,0,m,f)
for(;;){if(m>=0)l=m+3>s
else l=!0
if(l)A.d(A.u("Zstandard \u5757\u5934 \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",e,e))
if(!(m>=0&&m<s))return A.a(a,m)
l=a[m]
k=m+1
if(!(k<s))return A.a(a,k)
k=a[k]
j=m+2
if(!(j<s))return A.a(a,j)
i=l|k<<8|a[j]<<16
h=i>>>1&3
if(h===3)throw A.b(B.ck)
m+=3
g=h===1?1:i>>>3
l=m+g>s
if(l)A.d(A.u("Zstandard \u5757 \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",e,e))
m+=g
if((i&1)!==0)break}if((r&4)!==0)m+=4
A.cu(a,0,m,"Zstandard \u5e27\u6821\u9a8c\u548c")
return m},
t3(a,b,c,d){var s,r
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.a(a,r)
if(a[r]!==0)throw A.b(A.u(d+" \u4e0d\u662f\u5168\u96f6",null,null))}},
kh(a,b,c){var s
A.nA(c)
s=A.j(a,b,b+4)
s.$flags&2&&A.c(s,11)
s.setUint32(0,c,!0)},
nA(a){if(a<0||a>4294967295)throw A.b(B.B)},
cu(a,b,c,d){var s=b+c>a.length
if(s)throw A.b(A.u(d+" \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",null,null))},
nK(a,b){var s,r=b+128,q=a.length,p=b
for(;;){if(p<r){if(!(p<q))return A.a(a,p)
s=a[p]!==0}else s=!1
if(!s)break;++p}if(p===r)throw A.b(B.bk)
return A.bz(A.z(a,b,p),0,null)},
hk:function hk(a){this.e=a},
kG:function kG(){},
kH:function kH(){},
kL:function kL(){},
ki:function ki(a,b){this.a=a
this.b=b},
kj:function kj(){},
j9:function j9(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
ja:function ja(){},
jb:function jb(){},
jc:function jc(){},
aR:function aR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aQ:function aQ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
D(a){var s,r,q=new A.cl(A.i([],t.a))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.Z)(a),++r)q.l(0,a[r])
return q.bD()},
ad(a){var s,r
if(a<0||a>=4294967295)throw A.b(B.cB)
s=new Uint8Array(4)
r=J.ew(B.d.gP(s))
r.$flags&2&&A.c(r,11)
r.setUint32(0,a,!0)
return s},
al(a,b){var s,r=b.length,q=t.t,p=A.i([],q),o=r
do{B.b.df(p,0,o&255)
o=o/256|0}while(o!==0)
s=A.i([a],q)
if(r<128)q=A.i([r],q)
else{q=A.i([(p.length|128)>>>0],q)
B.b.b2(q,p)}return A.D(A.i([s,q,b],t.q))},
kb(a){var s,r,q,p,o
if(a.a)throw A.b(A.E("DER integer must be positive",null))
s=a.ai(0,16)
if((s.length&1)===1)s="0"+s
r=A.i([],t.t)
for(q=s.length,p=0;p<q;p=o){o=p+2
r.push(A.hb(B.e.a6(s,p,o),null,16))}if((B.b.gb4(r)&128)!==0)B.b.df(r,0,0)
return A.al(2,r)},
kd(a){var s,r,q,p,o,n,m=t.bt,l=A.b_(new A.aA(A.i(a.split("."),t.s),t.e4.a(A.tQ()),m),m.h("a5.E"))
m=l.length
if(0>=m)return A.a(l,0)
s=l[0]
if(1>=m)return A.a(l,1)
m=t.t
s=A.i([40*s+l[1]],m)
B.b.b2(s,A.ci(l,2,null,A.R(l).c))
r=A.i([],m)
for(q=s.length,p=0;p<s.length;s.length===q||(0,A.Z)(s),++p){o=s[p]
n=A.i([o&127],m)
o=B.a.p(o,128)
while(o>0){B.b.df(n,0,o&127|128)
o=B.a.p(o,128)}B.b.b2(r,n)}return A.al(6,r)},
lI(a){var s=t.t,r=t.q
return A.al(48,A.D(A.i([A.al(48,A.D(A.i([A.kd("1.2.840.113549.1.1.1"),A.i([5,0],s)],r))),A.al(3,A.D(A.i([A.i([0],s),A.al(48,A.D(A.i([A.kb(a.a),A.kb(a.b)],r)))],r)))],r)))},
nM(a,b){var s,r,q,p,o=A.mQ(A.i5(),"0609608648016503040201")
o.bA(!0,new A.dN(b,t.eZ))
s=o.d
s===$&&A.e()
if(!s)A.d(A.au("Signer was not initialised for signature generation"))
r=new Uint8Array(32)
s=o.b
s.ab()
s.aj(a,0,a.length)
s.c1(r,0)
a=o.e4(r)
s=o.a
q=s.gaO()
p=new Uint8Array(q)
return B.d.aK(p,0,s.bC(a,0,a.length,p,0))},
p7(a,b){var s,r,q,p,o,n,m,l=$.kQ(),k=J.cE(16,t.N)
for(s=0;s<16;++s)k[s]=B.e.dq(B.a.ai(l.fh(256),16),2,"0")
r=A.ne(B.b.bn(k),16).u(0,$.af())
q=t.t
p=t.q
o=A.al(48,A.D(A.i([A.kd("1.2.840.113549.1.1.11"),A.i([5,0],q)],p)))
n=A.al(48,A.D(A.i([A.al(49,A.al(48,A.D(A.i([A.kd("2.5.4.3"),A.al(12,B.n.H("C-Editor Local APK"))],p))))],p)))
m=A.al(48,A.D(A.i([A.al(160,A.kb($.mb())),A.kb(r),o,n,A.al(48,A.D(A.i([A.al(24,B.G.H("20200101000000Z")),A.al(24,B.G.H("21200101000000Z"))],p))),n,A.lI(b)],p)))
return new A.d9(a,b,A.al(48,A.D(A.i([m,o,A.al(3,A.D(A.i([A.i([0],q),A.nM(m,a)],p)))],p))))},
mr(a){var s,r,q,p,o,n,m
if(!J.O(a.v(0,"version"),1))throw A.b(B.c6)
s=new A.hv(a)
r=s.$1("n")
q=s.$1("e")
p=A.nU(r,q,s.$1("d"),s.$1("p"),s.$1("q"))
o=a.v(0,"certificateDer")
if(typeof o!="string"||o.length>24e3)throw A.b(B.c7)
n=B.a1.H(o)
m=new A.bT(r,q)
A.nT(n,m)
return new A.d9(p,m,n)},
nU(a,b,c,d,e){var s,r,q,p,o,n,m,l=B.a.p(a.gC(0),2),k=!0
if(a.J(0,$.a6())>0)if(a.gC(0)>=2048)if(a.gC(0)<=4096){s=b.J(0,A.cQ(65537))
if(s===0){s=$.af()
if(c.J(0,s)>0)if(c.J(0,a)<0)if(d.J(0,s)>0)if(e.J(0,s)>0){s=d.J(0,e)
if(s!==0)if(!d.gfa(0))if(!e.gfa(0)){s=l-1
if(d.gC(0)>=s){r=l+2
if(d.gC(0)<=r)if(e.gC(0)>=s)if(e.gC(0)<=r){k=d.T(0,e).J(0,a)
k=k!==0}}}}}}if(k)throw A.b(B.cn)
k=$.af()
q=d.ae(0,k)
p=e.ae(0,k)
o=q.T(0,p)
n=q.U(0,q.fu(0,p)).T(0,p)
s=c.T(0,b).B(0,n).J(0,k)
if(s!==0)throw A.b(B.bp)
s=b.dm(0,o)
r=new A.bf(d,e,a,s)
m=d.T(0,e).J(0,a)
if(m!==0)A.d(A.b3("modulus inconsistent with RSA p and q",null,null))
r.e=s.dm(0,d.ae(0,k).T(0,e.ae(0,k)))
return r},
nL(a,b,c){var s,r,q,p,o,n,m,l=b+2
if(l>c)throw A.b(B.aj)
s=a.length
if(!(b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
p=a[q]
if(p>=128){o=p&127
q=!0
if(o!==0)if(o<=4)if(l+o<=c){if(!(l<s))return A.a(a,l)
q=a[l]===0}if(q)throw A.b(B.bF)
for(p=0,n=0;n<o;++n,l=m){m=l+1
if(!(l<s))return A.a(a,l)
p=p*256+a[l]}if(p<128)throw A.b(B.ci)}s=l+p
if(s>c)throw A.b(B.aj)
return new A.fK(a,r,b,l,s)},
nB(a,b){var s,r,q=a.length,p=b.length
if(q!==p)return!1
for(s=0;s<q;++s){r=a[s]
if(!(s<p))return A.a(b,s)
if(r!==b[s])return!1}return!0},
nT(a,b){var s,r,q,p,o,n=a.length,m=A.nL(a,0,n)
if(m.b!==48||m.e!==n)throw A.b(B.c4)
s=m.f0()
n=s.length
r=!0
if(n===3){if(0>=n)return A.a(s,0)
if(s[0].b===48){if(2>=n)return A.a(s,2)
r=s[2].b!==3}}if(r)throw A.b(B.cr)
if(0>=n)return A.a(s,0)
q=s[0].f0()
n=q.length
if(n!==0){if(0>=n)return A.a(q,0)
r=q[0].b===160}else r=!1
p=r?6:5
if(n>p){if(!(p<n))return A.a(q,p)
n=q[p]
n=!A.nB(A.z(n.a,n.c,n.e),A.lI(b))}else n=!0
if(n)throw A.b(B.cy)
if(1>=s.length)return A.a(s,1)
n=s[1]
r=!0
if(A.nB(A.z(n.a,n.c,n.e),A.al(48,A.D(A.i([A.kd("1.2.840.113549.1.1.11"),A.i([5,0],t.t)],t.q))))){if(2>=s.length)return A.a(s,2)
n=s[2]
if(A.z(n.a,n.d,n.e).length!==0){if(2>=s.length)return A.a(s,2)
n=s[2]
n=A.z(n.a,n.d,n.e)
if(0>=n.length)return A.a(n,0)
n=n[0]!==0}else n=r}else n=r
if(n)throw A.b(B.cI)
o=A.mQ(A.i5(),"0609608648016503040201")
o.bA(!1,new A.dO(b,t.bL))
if(0>=s.length)return A.a(s,0)
n=s[0]
n=A.z(n.a,n.c,n.e)
if(2>=s.length)return A.a(s,2)
r=s[2]
if(!o.jk(n,new A.fo(A.z(A.z(r.a,r.d,r.e),1,null))))throw A.b(B.cv)},
bm(a,b,c,d){return A.um(a,b,c,d)},
um(b2,b3,b4,b5){var s=0,r=A.I(t.H),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bm=A.J(function(b6,b7){if(b6===1)return A.F(b7,r)
for(;;)switch(s){case 0:b0={}
A.d1(b4)
s=2
return A.k(A.c4(b2),$async$bm)
case 2:q=b7
p=q.f
s=3
return A.k(A.aJ(b2,q.a,q.b),$async$bm)
case 3:o=b7
n=new Uint8Array(A.U(q.e))
m=A.j(n,0,null)
m.$flags&2&&A.c(m,11)
m.setUint32(16,p,!0)
m=B.a.p(p+1048576-1,1048576)
l=o.length
k=B.a.p(l+1048576-1,1048576)
j=n.length
i=B.a.p(j+1048576-1,1048576)
h=A.i5()
g=t.t
h.aj(new Uint8Array(A.U(A.i([90],g))),0,1)
h.aj(A.ad(m+k+i),0,4)
b0.a=0
f=new A.kO(b0,h,b5,p+l+j)
e=0
case 4:if(!(e<p)){s=6
break}b1=f
s=7
return A.k(A.aJ(b2,e,Math.min(1048576,p-e)),$async$bm)
case 7:b1.$1(b7)
case 5:e+=1048576
s=4
break
case 6:for(m=[o,n],k=m.length,d=0;d<k;++d){c=m[d]
for(i=c.length,e=0;e<i;e=b){b=e+1048576
f.$1(A.z(c,e,Math.min(b,i)))}}a=new Uint8Array(32)
h.c1(a,0)
m=t.q
k=A.D(A.i([A.ad(259),A.D(A.i([A.ad(32),a],m))],m))
k=A.D(A.i([A.ad(k.length),k],m))
k=A.D(A.i([A.ad(k.length),k],m))
i=b3.c
i=A.D(A.i([A.ad(i.length),i],m))
i=A.D(A.i([A.ad(i.length),i],m))
g=A.i([],g)
a0=A.D(A.i([k,i,A.D(A.i([A.ad(g.length),g],m))],m))
a1=A.nM(a0,b3.a)
g=A.D(A.i([A.ad(a0.length),a0],m))
i=A.D(A.i([A.ad(259),A.D(A.i([A.ad(a1.length),a1],m))],m))
i=A.D(A.i([A.ad(i.length),i],m))
i=A.D(A.i([A.ad(i.length),i],m))
k=A.lI(b3.b)
a2=A.D(A.i([g,i,A.D(A.i([A.ad(k.length),k],m))],m))
k=A.D(A.i([A.ad(a2.length),a2],m))
a3=A.D(A.i([A.ad(k.length),k],m))
k=A.ad(4+a3.length)
a4=A.D(A.i([A.D(A.i([k,new Uint8Array(4)],m)),A.ad(1896449818),a3],m))
a5=a4.length+24
k=A.ad(a5)
k=A.D(A.i([k,new Uint8Array(4)],m))
i=A.ad(a5)
a6=A.D(A.i([k,a4,A.D(A.i([i,new Uint8Array(4)],m)),B.G.H("APK Sig Block 42")],m))
a7=p+a6.length
m=a7+l
a8=m+j
if(a8>=4294967295)throw A.b(B.bV)
a9=new Uint8Array(A.U(n))
l=A.j(a9,0,null)
l.$flags&2&&A.c(l,11)
l.setUint32(16,a7,!0)
A.d1(b4)
s=8
return A.k(b2.aQ(p,a6),$async$bm)
case 8:s=9
return A.k(b2.aQ(a7,o),$async$bm)
case 9:s=10
return A.k(b2.aQ(m,a9),$async$bm)
case 10:s=11
return A.k(b2.bp(0,a8),$async$bm)
case 11:s=12
return A.k(b2.W(),$async$bm)
case 12:b5.$2(1,"APK v2 \u7b7e\u540d\u5b8c\u6210")
return A.G(null,r)}})
return A.H($async$bm,r)},
d9:function d9(a,b,c){this.a=a
this.b=b
this.c=c},
hv:function hv(a){this.a=a},
fK:function fK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kO:function kO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p8(a,b,c){return new A.da(b,c,a)},
tW(a,b){var s,r,q,p,o,n
if(a<0)throw A.b(A.b3(a,null,null))
s=a+67108864
for(r=b.length,q=0;q<r;++q){p=b[q]
o=p.a
n=p.b
if(o<0||n<0)throw A.b(A.E("APK member byte counts must be nonnegative",null))
s+=n-o}return s<67108864?67108864:s},
db:function db(a,b,c){this.a=a
this.b=b
this.c=c},
da:function da(a,b,c){this.a=a
this.b=b
this.c=c},
cA:function cA(a){this.b=a},
es(a){var s=0,r=A.I(t.m),q,p,o,n
var $async$es=A.J(function(b,c){if(b===1)return A.F(c,r)
for(;;)switch(s){case 0:p=t.m
o=A
n=A
s=3
return A.k(A.S(A.q(a.getDirectory()),p),$async$es)
case 3:q=o.S(n.q(c.getDirectoryHandle("c_editor_apk_testing",{create:!0})),p)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$es,r)},
h8(a){var s=0,r=A.I(t.m),q,p,o
var $async$h8=A.J(function(b,c){if(b===1)return A.F(c,r)
for(;;)switch(s){case 0:p=A
o=A
s=3
return A.k(A.es(a),$async$h8)
case 3:q=p.S(o.q(c.getDirectoryHandle("jobs",{create:!0})),t.m)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$h8,r)},
d4(a,b){return A.uk(a,b)},
uk(a,b){var s=0,r=A.I(t.H),q,p=2,o=[],n,m,l,k,j,i,h
var $async$d4=A.J(function(c,d){if(c===1){o.push(d)
s=p}for(;;)switch(s){case 0:i=A.bg("^job_[a-zA-Z0-9_]+$",!0)
if(!i.b.test(b)){s=1
break}n=0
i=t.H
l=t.X
case 3:k=n
if(typeof k!=="number"){q=k.aI()
s=1
break}if(!(k<8)){s=4
break}p=6
s=9
return A.k(A.h8(a),$async$d4)
case 9:m=d
s=10
return A.k(A.S(A.q(m.removeEntry(b,{recursive:!0})),l),$async$d4)
case 10:s=1
break
p=2
s=8
break
case 6:p=5
h=o.pop()
if(J.O(n,7)){s=1
break}k=n
if(typeof k!=="number"){q=k.u()
s=1
break}s=11
return A.k(A.mB(new A.bp(1000*(50*(k+1))),i),$async$d4)
case 11:s=8
break
case 5:s=2
break
case 8:k=n
if(typeof k!=="number"){q=k.u()
s=1
break}n=k+1
s=3
break
case 4:case 1:return A.G(q,r)
case 2:return A.F(o.at(-1),r)}})
return A.H($async$d4,r)},
d7:function d7(a){this.a=a},
d8:function d8(a){this.a=a
this.b=!1},
er(a){return A.tI(a)},
tI(a){var s=0,r=A.I(t.m),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e
var $async$er=A.J(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("createSyncAccessHandle" in a))throw A.b(B.z)
k=new A.i7()
$.m6()
j=$.lg.$0()
k.a=j
k.b=null
n=k
j=t.H,i=t.m
case 3:p=6
s=9
return A.k(A.S(A.q(a.createSyncAccessHandle()),i),$async$er)
case 9:h=c
q=h
s=1
break
p=2
s=8
break
case 6:p=5
e=o.pop()
m=A.ae(e)
l=!1
try{l=A.A(A.q(m).name)==="NoModificationAllowedError"}catch(d){}if(!l||n.giG()>=3000)throw e
s=10
return A.k(A.mB(B.aZ,j),$async$er)
case 10:s=8
break
case 5:s=2
break
case 8:s=3
break
case 4:case 1:return A.G(q,r)
case 2:return A.F(o.at(-1),r)}})
return A.H($async$er,r)},
rX(a){var s,r,q,p,o,n,m,l,k="counters",j="nextIndex"
if(a.length===0)return A.ai(t.N,t.gg)
s=B.r.d8(B.S.bx(a),null)
r=t.J
if(!r.b(s)||!J.O(s.v(0,"version"),1)||!r.b(s.v(0,k)))throw A.b(B.bE)
q=A.ai(t.N,t.gg)
for(p=r.a(s.v(0,k)).gc4(),p=p.gE(p);p.t();){o=p.gD()
n=o.b
o=o.a
if(typeof o!="string"||!r.b(n)||typeof n.v(0,"source")!="string"||!A.cY(n.v(0,j)))throw A.b(B.c9)
m=A.A(n.v(0,"source"))
l=A.w(n.v(0,j))
if(B.n.H(m).length>4096||l<1||l>2147483647||A.h9(m,0).toLowerCase()!==o)throw A.b(B.c5)
q.i(0,o,new A.e2(m,l))}return q},
rO(a,b,c){var s,r,q,p,o,n,m,l=A.h9(a,b).toLowerCase(),k=c.a9(l)?b+1:b,j=A.bg("^level_test_([1-9][0-9]*)_",!0).c8(l)
if(j==null)s=null
else{r=j.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
s=A.lf(r,null)}if(s==null)return k
for(r=new A.bu(c,c.r,c.e,A.p(c).h("bu<2>")),q=b+1,p=b>0,o=b===s;r.t();){n=r.d
m=n.b
if(m<=s||A.h9(n.a,s).toLowerCase()!==l)continue
m=p&&o?m:q
if(m>k)k=m}return k},
b2(b5,b6){var s=0,r=A.I(t.N),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$b2=A.J(function(b7,b8){if(b7===1){o.push(b8)
s=p}for(;;)A:switch(s){case 0:a9=B.b.gbB(A.c6(b6,"\\","/").split("/"))
if(B.n.H(A.A(a9)).length>4096)throw A.b(B.F)
s=3
return A.k(A.es(b5),$async$b2)
case 3:m=b8
a0=t.m
b3=A
s=5
return A.k(A.S(A.q(m.getFileHandle("output_names.lock",{create:!0})),a0),$async$b2)
case 5:s=4
return A.k(b3.er(b8),$async$b2)
case 4:l=b8
p=6
s=9
return A.k(A.S(A.q(m.getFileHandle("output_names.json",{create:!0})),a0),$async$b2)
case 9:k=b8
if(!("createWritable" in k))throw A.b(B.z)
s=10
return A.k(A.S(A.q(k.getFile()),a0),$async$b2)
case 10:j=b8
if(A.w(j.size)>1048576)throw A.b(B.F)
i=null
p=12
b3=A
b4=A
s=15
return A.k(A.S(A.q(j.arrayBuffer()),t.h),$async$b2)
case 15:i=b3.rX(b4.lc(b8,0,null))
p=6
s=14
break
case 12:p=11
b0=o.pop()
if(A.ae(b0) instanceof A.h)throw A.b(B.F)
else throw b0
s=14
break
case 11:s=6
break
case 14:h=A.h9(a9,0).toLowerCase()
a2=J.aW(i,h)
a3=a2==null?null:a2.b
g=a3==null?0:a3
for(;;){a2=g
if(typeof a2!=="number"){q=a2.cj()
n=[1]
s=7
break A}if(!(a2<=2147483646))break
f=A.rO(a9,g,i)
if(J.O(f,g))break
g=f}a2=g
if(typeof a2!=="number"){q=a2.bK()
n=[1]
s=7
break}if(a2>2147483646)throw A.b(B.F)
e=A.h9(a9,g)
a2=i
a4=J.aW(i,h)
a4=a4==null?null:a4.a
if(a4==null)a4=a9
a5=g
if(typeof a5!=="number"){q=a5.u()
n=[1]
s=7
break}J.hf(a2,h,new A.e2(a4,a5+1))
a5=t.N
d=A.ai(a5,t.gs)
for(a2=i,a2=new A.at(a2,A.p(a2).h("at<1,2>")).gE(0),a4=t.K;a2.t();){a6=a2.d
a6.toString
c=a6
a6=c.a
a7=c.b
J.hf(d,a6,A.fc(["source",a7.a,"nextIndex",a7.b],a5,a4))}b=new Uint8Array(A.U(B.n.H(B.r.c2(A.fc(["version",1,"counters",d],a5,a4),null))))
if(J.a7(b)>1048576)throw A.b(B.F)
s=16
return A.k(A.S(A.q(k.createWritable()),a0),$async$b2)
case 16:a=b8
p=18
d=t.X
s=21
return A.k(A.S(A.q(a.write(b)),d),$async$b2)
case 21:s=22
return A.k(A.S(A.q(a.close()),d),$async$b2)
case 22:p=6
s=20
break
case 18:p=17
b1=o.pop()
p=24
s=27
return A.k(A.S(A.q(a.abort()),t.X),$async$b2)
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
case 8:case 1:return A.G(q,r)
case 2:return A.F(o.at(-1),r)}})
return A.H($async$b2,r)},
e2:function e2(a,b){this.a=a
this.b=b},
lP(a){if(a<0||a>=4294967295)throw A.b(B.ad)},
c4(a){var s=0,r=A.I(t.eh),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
var $async$c4=A.J(function(b,a0){if(b===1)return A.F(a0,r)
for(;;)switch(s){case 0:s=3
return A.k(a.aG(0),$async$c4)
case 3:c=a0
A.lP(c)
if(c<22)throw A.b(B.cH)
p=Math.max(0,c-65557)
s=4
return A.k(A.aJ(a,p,c-p),$async$c4)
case 4:o=a0
m=o.length
l=m-22
for(;;){if(!(l>=0)){n=-1
break}if(A.j(o,0,null).getUint32(l,!0)===101010256&&l+22+A.j(o,0,null).getUint16(l+20,!0)===m){n=l
break}--l}if(n<0)throw A.b(B.bc)
k=new Uint8Array(A.U(B.d.bb(o,n)))
j=A.j(k,0,null).getUint16(10,!0)
i=A.j(k,0,null).getUint32(12,!0)
h=A.j(k,0,null).getUint32(16,!0)
if(A.j(k,0,null).getUint16(4,!0)!==0||A.j(k,0,null).getUint16(6,!0)!==0||A.j(k,0,null).getUint16(8,!0)!==j)throw A.b(B.cl)
if(j===65535||i===4294967295||h===4294967295)throw A.b(B.b6)
if(i>67108864||h+i!==p+n)throw A.b(B.bI)
s=h>=24?5:7
break
case 5:s=8
return A.k(A.aJ(a,h-24,24),$async$c4)
case 8:g=a0
s=B.a0.f4(B.d.bb(g,8),!0)==="APK Sig Block 42"?9:11
break
case 9:f=A.j(g,0,null).getUint32(0,!0)
if(A.j(g,0,null).getUint32(4,!0)!==0||f<24||f+8>h)throw A.b(B.ct)
e=h-f-8
s=12
return A.k(A.aJ(a,e,8),$async$c4)
case 12:d=a0
if(A.j(d,0,null).getUint32(0,!0)!==f||A.j(d,0,null).getUint32(4,!0)!==0)throw A.b(B.b7)
s=10
break
case 11:e=h
case 10:s=6
break
case 7:e=h
case 6:q=new A.eA(h,i,j,k,e)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$c4,r)},
o3(a){var s,r=a.toUpperCase()
if(!B.e.am(r,"META-INF/"))return!1
s=B.e.bq(r,9)
return r==="META-INF/MANIFEST.MF"||B.e.am(s,"SIG-")||B.b.bY(A.i([".SF",".RSA",".DSA",".EC"],t.s),B.e.giP(r))},
nz(a){var s,r,q,p
for(s=a.length,r=0;r<s;){if(r+4>s){if(B.d.c5(new Uint8Array(a.subarray(r,A.lH(r,null,s))),new A.k2()))return
throw A.b(B.b2)}q=A.j(a,0,null).getUint16(r,!0)
p=A.j(a,0,null).getUint16(r+2,!0)
if(q===1)throw A.b(B.cM)
r+=4+p
if(r>s)throw A.b(B.cE)}},
rK(a){var s,r,q,p,o,n=new A.cl(A.i([],t.a))
for(s=a.length,r=0;q=r+4,q<=s;r=o){p=A.j(a,0,null).getUint16(r,!0)
o=q+A.j(a,0,null).getUint16(r+2,!0)
if(p!==0&&p!==55605)n.l(0,A.z(a,r,o))}return n.bD()},
p9(a,b,c){var s,r,q,p=A.ai(t.N,t.I)
for(s=c.length,r=0;r<s;++r){q=c[r]
p.i(0,q.a,q)}return new A.ez(a,b,c,p)},
dc(a6){var s=0,r=A.I(t.as),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
var $async$dc=A.J(function(a7,a8){if(a7===1)return A.F(a8,r)
for(;;)switch(s){case 0:s=3
return A.k(A.c4(a6),$async$dc)
case 3:a1=a8
s=4
return A.k(A.aJ(a6,a1.a,a1.b),$async$dc)
case 4:a2=a8
a3=A.i([],t.A)
a4=A.aZ(t.N)
a5=A.aZ(t.S)
for(p=a1.d,o=a2.length,n=t.L,m=a1.f,l=0,k=0;k<p;++k,l=h){if(l+46>o||A.j(a2,0,null).getUint32(l,!0)!==33639248)throw A.b(B.ce)
j=46+A.j(a2,0,null).getUint16(l+28,!0)
i=j+A.j(a2,0,null).getUint16(l+30,!0)
h=l+(i+A.j(a2,0,null).getUint16(l+32,!0))
if(h>o)throw A.b(B.cw)
g=A.z(a2,l,h)
f=A.z(g,46,j)
e=A.j(g,0,null).getUint16(8,!0)
if((e&8257)!==0)A.d(B.cF)
if((e&2048)!==0){n.a(f)
d=new A.h3(!1).e0(f,0,null,!0)}else d=B.aT.bx(f)
if(d.length===0||B.e.F(d,"\x00")||!a4.l(0,d))throw A.b(A.u("Invalid or duplicate APK entry: "+d,null,null))
c=A.j(g,0,null).getUint32(24,!0)
b=A.j(g,0,null).getUint32(20,!0)
a=A.j(g,0,null).getUint32(42,!0)
if(c===4294967295||b===4294967295||a===4294967295||A.j(g,0,null).getUint16(34,!0)!==0)throw A.b(B.bY)
if(!a5.l(0,a)||a+30>m)throw A.b(B.cx)
A.nz(A.z(g,j,i))
a0=A.j(g,0,null).getUint16(10,!0)
j=a0===0
if(!j&&a0!==8)throw A.b(A.u("Unsupported APK ZIP compression: "+a0,null,null))
if(j&&c!==b)throw A.b(B.bw)
B.b.l(a3,new A.av(d,c,b,A.j(g,0,null).getUint32(16,!0),a0,g,f,a,e))}if(l!==o)throw A.b(B.br)
q=A.p9(a6,a1,A.l9(a3,t.I))
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$dc,r)},
td(a,b){var s,r,q=a.length,p=b.length
if(q!==p)return!1
for(s=0;s<q;++s){r=a[s]
if(!(s<p))return A.a(b,s)
if(r!==b[s])return!1}return!0},
eA:function eA(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.f=e},
av:function av(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
k2:function k2(){},
cU:function cU(a,b,c){this.a=a
this.b=b
this.c=c},
ez:function ez(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hw:function hw(a,b){this.a=a
this.b=b},
hx:function hx(){},
hy:function hy(){},
hB:function hB(a,b,c){this.a=a
this.b=b
this.c=c},
hC:function hC(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hz:function hz(){},
hA:function hA(){},
fH:function fH(a,b,c){var _=this
_.e=a
_.b=0
_.c=b
_.a=c},
aE(a,b){return new A.an(a,b)},
an:function an(a,b){this.a=a
this.b=b},
bI(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bz(l,0,null)},
aK:function aK(a){this.a=a},
cb:function cb(){this.a=null},
eU:function eU(){},
eV:function eV(){},
fR:function fR(){},
fS:function fS(a,b,c,d,e){var _=this
_.y=a
_.a=b
_.b=c
_.c=null
_.d=d
_.e=0
_.f=e
_.r=0
_.w=!1},
jK:function jK(a,b){this.a=a
this.b=b},
fT:function fT(){},
fU:function fU(a,b,c,d,e,f){var _=this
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
fV:function fV(){},
fX:function fX(){},
fW:function fW(a,b,c,d,e,f){var _=this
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
bN:function bN(){},
bc:function bc(){},
cd:function cd(a){this.a=a},
cM:function cM(a,b,c){this.a=a
this.b=b
this.$ti=c},
dN:function dN(a,b){this.a=a
this.$ti=b},
dO:function dO(a,b){this.a=a
this.$ti=b},
cf:function cf(){},
bf:function bf(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=null
_.a=c
_.b=d},
bT:function bT(a,b){this.a=a
this.b=b},
fo:function fo(a){this.a=a},
fk:function fk(a){var _=this
_.a=a
_.d=_.c=_.b=$},
fn:function fn(){var _=this
_.a=$
_.b=null
_.e=_.d=_.c=$},
ex:function ex(a){var _=this
_.a=0
_.b=$
_.c=!1
_.d=a},
i5(){var s=A.mS(0),r=new Uint8Array(4),q=t.S
q=new A.fr(s,r,B.A,8,A.cJ(8,0,!1,q),A.cJ(64,0,!1,q))
q.ab()
return q},
fr:function fr(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=$
_.d=c
_.e=d
_.f=e
_.r=f
_.w=$},
eG:function eG(a){var _=this
_.a=$
_.b=a
_.c=!1
_.d=$},
hJ:function hJ(a){this.a=a},
hI:function hI(a,b){this.a=a
this.b=b},
eL:function eL(a){var _=this
_.a=a
_.d=_.c=_.b=$},
eT:function eT(a){this.a=a
this.b=$},
mQ(a,b){var s=new A.i4(new A.fk(new A.fn()),a)
s.c=s.hC(b)
return s},
i4:function i4(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=$},
eI:function eI(){},
eJ:function eJ(){},
eK:function eK(){},
fd:function fd(){},
fs:function fs(){},
i0:function i0(){},
i1:function i1(){},
jF:function jF(a){this.a=a},
jG:function jG(){},
lY(a,b){b&=31
return(a&$.a9[b])<<b>>>0},
a1(a,b){b&=31
return(B.a.m(a,b)|A.lY(a,32-b))>>>0},
cz(a,b,c,d){b=J.d6(B.d.gP(b),b.byteOffset,b.length)
b.$flags&2&&A.c(b,11)
b.setUint32(c,a,B.i===d)},
W(a,b,c){a=J.d6(B.d.gP(a),a.byteOffset,a.length)
return a.getUint32(b,B.i===c)},
mS(a){var s=new A.dQ()
s.dF(a,null)
return s},
dQ:function dQ(){this.b=this.a=$},
h6(a){var s,r,q,p=B.a1.H(B.aK.j3(a)),o=p.length
if(o===0||o>512)throw A.b(B.bh)
s=$.a6()
for(r=0;r<o;++r){q=p[r]
s=s.n(0,8).dD(0,A.cQ(q))}return s},
h5(a){return A.rj(a)},
rj(a){var s=0,r=A.I(t.k),q,p=2,o=[],n,m,l,k,j,i,h,g,f
var $async$h5=A.J(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("subtle" in a)||!("generateKey" in A.q(a.subtle))||!("exportKey" in A.q(a.subtle)))throw A.b(B.z)
p=4
l=t.X
f=A
s=7
return A.k(A.S(A.q(A.q(a.subtle).generateKey({name:"RSASSA-PKCS1-v1_5",modulusLength:2048,publicExponent:new Uint8Array(A.U(A.i([1,0,1],t.t))),hash:"SHA-256"},!0,A.i(["sign","verify"],t.s))),l),$async$h5)
case 7:n=f.q(c)
f=A
s=8
return A.k(A.S(A.q(A.q(a.subtle).exportKey("jwk",A.q(n.privateKey))),l),$async$h5)
case 8:m=f.q(c)
l=A.h6(A.A(m.n))
k=A.h6(A.A(m.e))
j=new A.bT(l,k)
i=A.p7(A.nU(l,k,A.h6(A.A(m.d)),A.h6(A.A(m.p)),A.h6(A.A(m.q))),j)
A.nT(i.c,j)
q=i
s=1
break
p=2
s=6
break
case 4:p=3
g=o.pop()
throw A.b(B.R)
s=6
break
case 3:s=2
break
case 6:case 1:return A.G(q,r)
case 2:return A.F(o.at(-1),r)}})
return A.H($async$h5,r)},
ue(){var s,r=v.G,q=new A.kJ(r)
if(typeof q=="function")A.d(A.E("Attempting to rewrap a JS function.",null))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.r_,q)
s[$.m4()]=q
r.onmessage=s
r.postMessage({kind:"ready"})},
aS(a,b,c,d){return A.rk(a,b,c,d)},
rk(a6,a7,a8,a9){var s=0,r=A.I(t.k),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
var $async$aS=A.J(function(b1,b2){if(b1===1){o.push(b2)
s=p}for(;;)switch(s){case 0:a1=null
if(a9!=null)try{if(B.n.H(a9).length>65536)throw A.b(B.cj)
a1=A.mr(t.D.a(B.r.d8(a9,null)))}catch(b0){throw A.b(B.E)}s=3
return A.k(A.es(a6),$async$aS)
case 3:m=b2
a8.$1(0.001)
c=t.m
s=4
return A.k(A.S(A.q(m.getFileHandle("identity.lock",{create:!0})),c),$async$aS)
case 4:b=b2
if(!("createSyncAccessHandle" in b))throw A.b(B.z)
s=5
return A.k(A.er(b),$async$aS)
case 5:l=b2
a8.$1(0.002)
p=6
s=9
return A.k(A.S(A.q(m.getFileHandle("identity.json",{create:!0})),c),$async$aS)
case 9:k=b2
if(!("createWritable" in k))throw A.b(B.z)
s=10
return A.k(A.S(A.q(k.getFile()),c),$async$aS)
case 10:j=b2
i=A.w(j.size)
h=null
s=a1!=null?11:13
break
case 11:h=a1
s=12
break
case 13:s=J.O(i,0)?14:16
break
case 14:a8.$1(0.003)
s=17
return A.k(A.h5(a7),$async$aS)
case 17:h=b2
a8.$1(0.004)
s=15
break
case 16:a=i
if(typeof a!=="number"){q=a.bK()
n=[1]
s=7
break}if(a>65536)throw A.b(B.E)
g=null
p=19
a5=A
s=22
return A.k(A.S(A.q(j.arrayBuffer()),t.h),$async$aS)
case 22:g=a5.lc(b2,0,null)
p=6
s=21
break
case 19:p=18
a2=o.pop()
throw A.b(B.aG)
s=21
break
case 18:s=6
break
case 21:try{h=A.mr(t.D.a(B.r.d8(B.S.bx(g),null)))}catch(b0){throw A.b(B.E)}case 15:case 12:s=a1!=null||J.O(i,0)?23:24
break
case 23:f=new Uint8Array(A.U(B.n.H(B.r.c2(h.bo(),null))))
s=25
return A.k(A.S(A.q(k.createWritable()),c),$async$aS)
case 25:e=b2
p=27
c=t.X
s=30
return A.k(A.S(A.q(e.write(f)),c),$async$aS)
case 30:s=31
return A.k(A.S(A.q(e.close()),c),$async$aS)
case 31:p=6
s=29
break
case 27:p=26
a3=o.pop()
p=33
s=36
return A.k(A.S(A.q(e.abort()),t.X),$async$aS)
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
case 8:case 1:return A.G(q,r)
case 2:return A.F(o.at(-1),r)}})
return A.H($async$aS,r)},
ah(a,b){return A.tc(a,b)},
tc(c7,c8){var s=0,r=A.I(t.H),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6
var $async$ah=A.J(function(c9,d0){if(c9===1){o.push(d0)
s=p}for(;;)A:switch(s){case 0:c0={}
c1=null
c2=!1
c3=A.q(A.q(c7.navigator).storage)
c0.a=65536
p=4
if(!A.lE(c7.isSecureContext)||!("storage" in A.q(c7.navigator))||!("getDirectory" in c3))throw A.b(B.z)
a9=A.bg("^job_[a-zA-Z0-9_]+$",!0)
b0=A.A(c8.jobId)
if(!a9.b.test(b0))throw A.b(B.Q)
if(!B.b.F(A.i(["build","backup","restore"],t.s),A.A(c8.operation)))throw A.b(B.Q)
if(A.A(c8.operation)==="restore"&&A.h4(c8.signingBackup)==null)throw A.b(B.E)
s=A.A(c8.operation)==="build"?7:8
break
case 7:m=A.lF(c8.source)
if(m==null)throw A.b(B.y)
a9=t.r.a(c8.levelBuffers)
if(a9==null)b1=null
else{a9=t.B.b(a9)?a9:new A.bo(a9,A.R(a9).h("bo<1,aO>"))
a9=J.oX(a9,0,new A.kl(),t.S)
b1=a9}l=b1==null?0:b1
s=9
return A.k(A.ky(c3,A.w(m.size),l),$async$ah)
case 9:k=d0
c0.a=k.b
A.ob(k)
case 8:c7.postMessage({kind:"progress",value:0,phase:"preparingSigning"})
a9=A.q(c7.crypto)
b0=A.A(c8.operation)==="restore"?A.h4(c8.signingBackup):null
s=10
return A.k(A.aS(c3,a9,new A.km(c7),b0),$async$ah)
case 10:j=d0
if(A.A(c8.operation)!=="build"){if(A.A(c8.operation)==="restore"&&A.h4(c8.signingBackup)==null)throw A.b(B.E)
f=A.bI(B.q.H(j.c).a)
a9=A.A(c8.operation)==="backup"?B.r.c2(j.bo(),null):null
c7.postMessage({kind:"done",fingerprint:f,signingBackup:a9})
n=[1]
s=5
break}i=A.lF(c8.source)
if(i==null||!B.e.b3(A.A(i.name).toLowerCase(),".apk"))throw A.b(B.y)
a9=t.r
b0=a9.a(c8.levelPaths)
if(b0==null)b2=null
else b2=t.dy.b(b0)?b0:new A.bo(b0,A.R(b0).h("bo<1,m>"))
h=b2
a9=a9.a(c8.levelBuffers)
if(a9==null)b3=null
else b3=t.B.b(a9)?a9:new A.bo(a9,A.R(a9).h("bo<1,aO>"))
g=b3
a9=!0
if(h!=null)if(g!=null)if(J.a7(h)===J.a7(g)){a9=t.dE
a9=a9.a(c8.dex)==null||a9.a(c8.arm32)==null||a9.a(c8.arm64)==null||a9.a(c8.originalCertificate)==null}if(a9)throw A.b(B.Q)
f=A.ai(t.N,t.p)
e=0
for(;;){a9=e
b0=J.a7(h)
if(typeof a9!=="number"){q=a9.aI()
n=[1]
s=5
break A}if(!(a9<b0))break
J.hf(f,J.aW(h,e),J.aW(g,e))
a9=e
if(typeof a9!=="number"){q=a9.u()
n=[1]
s=5
break A}e=a9+1}d=f
s=11
return A.k(A.h8(c3),$async$ah)
case 11:c=d0
f=t.m
s=12
return A.k(A.S(A.q(c.getDirectoryHandle(A.A(c8.jobId),{create:!0})),f),$async$ah)
case 12:b=d0
s=13
return A.k(A.S(A.q(b.getFileHandle("test.apk",{create:!0})),f),$async$ah)
case 13:a=d0
c6=A
s=14
return A.k(A.S(A.q(a.createSyncAccessHandle()),f),$async$ah)
case 14:c1=new c6.d8(d0)
s=15
return A.k(c1.bp(0,0),$async$ah)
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
return A.k(A.am(new A.d7(i),a9,new A.kn(c0,c3),j,d,new A.ko(c7),new A.hl(b4,b5,b6,b0)),$async$ah)
case 16:a0=d0
s=17
return A.k(c1.W(),$async$ah)
case 17:s=18
return A.k(c1.a8(),$async$ah)
case 18:c1=null
s=19
return A.k(A.S(A.q(a.getFile()),f),$async$ah)
case 19:a1=d0
s=20
return A.k(A.b2(c3,A.A(i.name)),$async$ah)
case 20:a2=d0
c7.postMessage({kind:"done",output:a1,outputName:a2,reportJson:B.r.c2(a0.bo(),null),fingerprint:A.bI(B.q.H(j.c).a)})
c2=!0
n.push(6)
s=5
break
case 4:p=3
c4=o.pop()
a3=A.ae(c4)
a4=A.ua(a3)
s=c1!=null?21:22
break
case 21:p=24
s=27
return A.k(c1.a8(),$async$ah)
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
case 22:s=A.A(c8.operation)==="build"?28:29
break
case 28:s=30
return A.k(A.d4(c3,A.A(c8.jobId)),$async$ah)
case 30:case 29:s=a4?31:33
break
case 31:s=34
return A.k(A.et(c3),$async$ah)
case 34:s=32
break
case 33:d0=null
case 32:a5=d0
a6=a5!=null&&a5<c0.a?a5:null
if(a3 instanceof A.da)b8=a3
else b8=a4?new A.da("browser-opfs",c0.a,a6):null
a7=b8
if(a7!=null)b9="storageSpace"
else if(a3 instanceof A.cA)b9="storageAccess"
else{if(a3 instanceof A.an)f=a3.a
else if(a3 instanceof A.h)f="invalidApk"
else f=a3 instanceof A.hj?"cancelled":"storageAccess"
b9=f}a8=b9
f=a3 instanceof A.an&&a3.a==="missingLevelSlot"?a3.b:null
a9=a7
a9=a9==null?null:a9.a
if(a9==null)a9="browser-opfs"
b0=a3 instanceof A.cA?a3.b:"write"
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
f=f==null?null:f.a8()
if(!(f instanceof A.Y)){a9=new A.Y($.V,t.cd)
a9.a=8
a9.c=f
f=a9}s=35
return A.k(f,$async$ah)
case 35:s=!c2&&A.A(c8.operation)==="build"?36:37
break
case 36:s=38
return A.k(A.d4(c3,A.A(c8.jobId)),$async$ah)
case 38:case 37:$.lG=!1
s=n.pop()
break
case 6:case 1:return A.G(q,r)
case 2:return A.F(o.at(-1),r)}})
return A.H($async$ah,r)},
kJ:function kJ(a){this.a=a},
kl:function kl(){},
km:function km(a){this.a=a},
kn:function kn(a,b){this.a=a
this.b=b},
ko:function ko(a){this.a=a},
of(a){return v.mangledGlobalNames[a]},
pq(a,b,c,d,e,f){var s=a[b](c)
return s},
tT(a,b,c,d,e,f,g,h){var s,r,q,p,o=g-3*h
if(o<0||o>h)throw A.b(A.aq("Stream split does not add up"))
for(s=0;s<4;++s){r=c[s]
q=d[s]
p=s===3?o:h
A.nY(a,b,r,q,e,f+s*h,p)}},
qY(){var s,r,q=new Uint8Array(2048)
for(s=1;s<2048;++s){r=B.a.gC(s)
if(!(s<2048))return A.a(q,s)
q[s]=r-1}return q},
d5(a){return B.a.gC(a)-1},
u_(a){var s=A.lT(a.dr(a.gk(0)).fp(),1)
return s},
lT(a,b){var s=A.qN(a,b)
return s},
qN(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.a.B(f,65521)
e=B.a.B(e,65521)}return(e<<16|f)>>>0},
lU(a,b){var s,r,q,p=a.length
if(p>=32)return A.r5(a,b)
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
qZ(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
r5(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.nR
if(c7==null)c7=$.nR=A.qZ(B.o)
s=c8.length
r=J.d6(B.d.gP(c8),c8.byteOffset,s)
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
if(b<0)throw A.b(A.b3(b,"index",null))
s=B.b.gbB(A.c6(a,"\\","/").split("/"))
if(B.e.b3(s.toLowerCase(),".apk"))s=B.e.a6(s,0,s.length-4)
r=A.bg('[<>:"/\\\\|?*\\x00-\\x1f]',!0)
r=A.c6(s,r,"_")
q=A.bg("[. ]+$",!0)
A.pG(0,0,r.length,"startIndex")
s=A.ur(r,q,"",0)
if(s.length===0)s="game"
p=b===0?"level_test_":"level_test_"+b+"_"
o=247-B.n.H(p).length-4
n=new A.bh("")
for(r=new A.fp(s),m=0;r.t();){l=A.T(r.d)
m+=B.n.H(l).length
if(m>o)break
n.a+=l}return p+n.j(0)+".apk"},
et(a){return A.tM(a)},
tM(a){var s=0,r=A.I(t.h6),q,p=2,o=[],n,m,l,k,j,i
var $async$et=A.J(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("estimate" in a)){q=null
s=1
break}p=4
s=7
return A.k(A.S(A.q(a.estimate()),t.m),$async$et)
case 7:n=c
m=A.em(n.quota)
l=A.em(n.usage)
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
case 6:case 1:return A.G(q,r)
case 2:return A.F(o.at(-1),r)}})
return A.H($async$et,r)},
ky(a,b,c){var s=0,r=A.I(t.fk),q,p,o,n
var $async$ky=A.J(function(d,e){if(d===1)return A.F(e,r)
for(;;)switch(s){case 0:if(b<0||c<0)A.d(A.E("APK storage byte counts must be nonnegative",null))
p=A
o="browser-opfs"
n=b+c+67108864
s=3
return A.k(A.et(a),$async$ky)
case 3:q=new p.db(o,n,e)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$ky,r)},
ob(a){var s=a.c
if(s!=null&&s<a.b)throw A.b(A.p8(s,a.a,a.b))},
ua(a){var s,r,q
try{s=A.A(A.q(a).name)
r=J.O(s,"QuotaExceededError")||J.O(s,"NS_ERROR_DOM_QUOTA_REACHED")
return r}catch(q){return!1}},
ul(a,b){var s=b&31
return(a<<s|B.a.aV(a,32-s))>>>0},
tS(a,b){var s,r,q,p
if(a===0)return $.a6()
s=b.length
if(s===1){if(0>=s)return A.a(b,0)
r=A.cQ(b[0])}else{r=A.cQ(0)
for(q=0;q<s;++q){p=s-q-1
if(!(p>=0))return A.a(b,p)
r=r.dD(0,A.cQ(b[p]).n(0,8*q))}}s=r.J(0,$.a6())
if(s!==0){s=r.gC(0)
p=$.af()
r=r.bI(0,p.n(0,s).ae(0,p))}return r},
tV(a){var s,r,q,p,o,n=$.a6(),m=a.J(0,n)
if(m===0)return new Uint8Array(A.U(A.i([0],t.t)))
if(a.J(0,n)>0){s=B.a.m(a.gC(0)+7,3)
n=a.al(0,(s-1)*8)
m=$.oO()
n=n.bI(0,m).J(0,m)
r=n===0?1:0}else{s=B.a.m(a.gC(0)+8,3)
r=0}q=s+r
p=new Uint8Array(q)
for(o=0;o<s;++o){n=q-o-1
m=a.bI(0,$.oL()).cf(0)
if(!(n>=0&&n<q))return A.a(p,n)
p[n]=m
a=a.al(0,8)}return p}},B={}
var w=[A,J,B]
var $={}
A.l6.prototype={}
J.f1.prototype={
a3(a,b){return a===b},
gL(a){return A.dM(a)},
j(a){return"Instance of '"+A.fm(a)+"'"},
ga0(a){return A.cw(A.lK(this))}}
J.f3.prototype={
j(a){return String(a)},
gL(a){return a?519018:218159},
ga0(a){return A.cw(t.y)},
$iL:1,
$ir:1}
J.dw.prototype={
a3(a,b){return null==b},
j(a){return"null"},
gL(a){return 0},
$iL:1}
J.dy.prototype={$iX:1}
J.bP.prototype={
gL(a){return 0},
j(a){return String(a)}}
J.fl.prototype={}
J.cj.prototype={}
J.br.prototype={
j(a){var s=a[$.ok()]
if(s==null)s=a[$.m4()]
if(s==null)return this.fI(a)
return"JavaScript function for "+J.bK(s)},
$icc:1}
J.cG.prototype={
gL(a){return 0},
j(a){return String(a)}}
J.cH.prototype={
gL(a){return 0},
j(a){return String(a)}}
J.C.prototype={
l(a,b){A.R(a).c.a(b)
a.$flags&1&&A.c(a,29)
a.push(b)},
df(a,b,c){var s
A.R(a).c.a(c)
a.$flags&1&&A.c(a,"insert",2)
s=a.length
if(b>s)throw A.b(A.mR(b,null))
a.splice(b,0,c)},
b2(a,b){var s
A.R(a).h("l<1>").a(b)
a.$flags&1&&A.c(a,"addAll",2)
if(Array.isArray(b)){this.fU(a,b)
return}for(s=J.bn(b);s.t();)a.push(s.gD())},
fU(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.b(A.ax(a))
for(r=0;r<s;++r)a.push(b[r])},
f1(a){a.$flags&1&&A.c(a,"clear","clear")
a.length=0},
bn(a){var s,r=A.cJ(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.B(a[s]))
return r.join("")},
du(a,b){return A.ci(a,0,A.eu(b,"count",t.S),A.R(a).c)},
aB(a,b){return A.ci(a,b,null,A.R(a).c)},
bm(a,b,c,d){var s,r,q
d.a(b)
A.R(a).O(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.b(A.ax(a))}return r},
a_(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gb4(a){if(a.length>0)return a[0]
throw A.b(A.du())},
gbB(a){var s=a.length
if(s>0)return a[s-1]
throw A.b(A.du())},
gaJ(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.b(A.du())
throw A.b(A.mD())},
G(a,b,c,d,e){var s,r,q,p
A.R(a).h("l<1>").a(d)
a.$flags&2&&A.c(a,5)
A.aP(b,c,a.length)
s=c-b
if(s===0)return
A.aB(e,"skipCount")
r=A.p(d)
r=A.l1(J.hi(d.a,e),r.c,r.y[1])
r=A.b_(r,A.p(r).h("l.E"))
r.$flags=1
q=r
if(s>q.length)throw A.b(A.mC())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
N(a,b,c,d){var s,r,q=A.R(a)
q.h("1?").a(d)
a.$flags&2&&A.c(a,"fillRange")
A.aP(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
bY(a,b){var s,r
A.R(a).h("r(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.b(A.ax(a))}return!1},
c5(a,b){var s,r
A.R(a).h("r(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.b(A.ax(a))}return!0},
b9(a,b){var s,r,q,p,o,n=A.R(a)
n.h("f(1,1)?").a(b)
a.$flags&2&&A.c(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.rr()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.bK()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.d2(b,2))
if(p>0)this.i6(a,p)},
i6(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
F(a,b){var s
for(s=0;s<a.length;++s)if(J.O(a[s],b))return!0
return!1},
gS(a){return a.length===0},
gaM(a){return a.length!==0},
j(a){return A.hO(a,"[","]")},
gE(a){return new J.c8(a,a.length,A.R(a).h("c8<1>"))},
gL(a){return A.dM(a)},
gk(a){return a.length},
v(a,b){if(!(b>=0&&b<a.length))throw A.b(A.kw(a,b))
return a[b]},
i(a,b,c){A.R(a).c.a(c)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))throw A.b(A.kw(a,b))
a[b]=c},
$iao:1,
$io:1,
$il:1,
$in:1}
J.f2.prototype={
ji(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fm(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.hQ.prototype={}
J.c8.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
t(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.Z(q)
throw A.b(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iK:1}
J.cF.prototype={
J(a,b){var s
A.nx(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gdi(b)
if(this.gdi(a)===s)return 0
if(this.gdi(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gdi(a){return a===0?1/a<0:a<0},
cf(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.b(A.bX(""+a+".toInt()"))},
ix(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.b(A.bX(""+a+".ceil()"))},
iT(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.b(A.bX(""+a+".floor()"))},
ai(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.b(A.a8(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.d(A.bX("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.e.T("0",o)},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gL(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
B(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
U(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.eP(a,b)},
p(a,b){return(a|0)===a?a/b|0:this.eP(a,b)},
eP(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.b(A.bX("Result of truncating division is "+A.B(s)+": "+A.B(a)+" ~/ "+b))},
n(a,b){if(b<0)throw A.b(A.c1(b))
return b>31?0:a<<b>>>0},
A(a,b){return b>31?0:a<<b>>>0},
al(a,b){var s
if(b<0)throw A.b(A.c1(b))
if(a>0)s=this.b1(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
m(a,b){var s
if(a>0)s=this.b1(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aV(a,b){if(0>b)throw A.b(A.c1(b))
return this.b1(a,b)},
b1(a,b){return b>31?0:a>>>b},
ad(a,b){if(b<0)throw A.b(A.c1(b))
return this.bg(a,b)},
bg(a,b){if(b>31)return 0
return a>>>b},
ga0(a){return A.cw(t.o)},
$iaF:1,
$it:1,
$iaI:1}
J.dv.prototype={
gC(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.p(q,4294967296)
s+=32}return s-Math.clz32(q)},
ga0(a){return A.cw(t.S)},
$iL:1,
$if:1}
J.f4.prototype={
ga0(a){return A.cw(t.i)},
$iL:1}
J.bq.prototype={
d3(a,b,c){var s=b.length
if(c>s)throw A.b(A.a8(c,0,s,null,null))
return new A.fZ(b,a,c)},
eV(a,b){return this.d3(a,b,0)},
u(a,b){return a+b},
b3(a,b){var s,r
A.A(b)
s=b.length
r=a.length
if(s>r)return!1
return b===this.bq(a,r-s)},
fl(a,b,c,d){var s=A.aP(b,c,a.length)
return A.oc(a,b,s,d)},
am(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a6(a,b,c){return a.substring(b,A.aP(b,c,a.length))},
bq(a,b){return this.a6(a,b,null)},
T(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.b(B.aU)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
dq(a,b,c){var s=b-a.length
if(s<=0)return a
return this.T(c,s)+a},
F(a,b){return A.un(a,b,0)},
J(a,b){var s
A.A(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
j(a){return a},
gL(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga0(a){return A.cw(t.N)},
gk(a){return a.length},
$iao:1,
$iL:1,
$iaF:1,
$ii_:1,
$im:1}
A.cl.prototype={
l(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.U(b))
B.b.l(this.b,s)
this.a=this.a+s.length},
bX(a){var s=new Uint8Array(1)
s[0]=a
B.b.l(this.b,s);++this.a},
bD(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.oB()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.b.f1(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.Z)(s),++o,p=m){n=s[o]
m=p+n.length
B.d.I(q,p,m,n)}l.a=0
B.b.f1(s)
return q},
gk(a){return this.a}}
A.c_.prototype={
gE(a){return new A.di(J.bn(this.gaW()),A.p(this).h("di<1,2>"))},
gk(a){return J.a7(this.gaW())},
gS(a){return J.mo(this.gaW())},
gaM(a){return J.oY(this.gaW())},
aB(a,b){var s=A.p(this)
return A.l1(J.hi(this.gaW(),b),s.c,s.y[1])},
a_(a,b){return A.p(this).y[1].a(J.hh(this.gaW(),b))},
j(a){return J.bK(this.gaW())}}
A.di.prototype={
t(){return this.a.t()},
gD(){return this.$ti.y[1].a(this.a.gD())},
$iK:1}
A.c9.prototype={
gaW(){return this.a}}
A.e3.prototype={$io:1}
A.e1.prototype={
v(a,b){return this.$ti.y[1].a(J.aW(this.a,b))},
i(a,b,c){var s=this.$ti
J.hf(this.a,b,s.c.a(s.y[1].a(c)))},
G(a,b,c,d,e){var s=this.$ti
J.p1(this.a,b,c,A.l1(s.h("l<2>").a(d),s.y[1],s.c),e)},
I(a,b,c,d){return this.G(0,b,c,d,0)},
$io:1,
$in:1}
A.bo.prototype={
gaW(){return this.a}}
A.cI.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.i6.prototype={}
A.o.prototype={}
A.a5.prototype={
gE(a){var s=this
return new A.bv(s,s.gk(s),A.p(s).h("bv<a5.E>"))},
gS(a){return this.gk(this)===0},
bn(a){var s,r,q=this,p=q.gk(q)
for(s=0,r="";s<p;++s){r+=A.B(q.a_(0,s))
if(p!==q.gk(q))throw A.b(A.ax(q))}return r.charCodeAt(0)==0?r:r},
fd(a,b,c){var s=A.p(this)
return new A.aA(this,s.O(c).h("1(a5.E)").a(b),s.h("@<a5.E>").O(c).h("aA<1,2>"))},
aB(a,b){return A.ci(this,b,null,A.p(this).h("a5.E"))},
du(a,b){return A.ci(this,0,A.eu(b,"count",t.S),A.p(this).h("a5.E"))},
jh(a){var s,r=this,q=A.pt(A.p(r).h("a5.E"))
for(s=0;s<r.gk(r);++s)q.l(0,r.a_(0,s))
return q}}
A.ch.prototype={
fP(a,b,c,d){var s,r=this.b
A.aB(r,"start")
s=this.c
if(s!=null){A.aB(s,"end")
if(r>s)throw A.b(A.a8(r,0,s,"start",null))}},
ghq(){var s=J.a7(this.a),r=this.c
if(r==null||r>s)return s
return r},
gij(){var s=J.a7(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.a7(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a_(a,b){var s=this,r=s.gij()+b
if(b<0||r>=s.ghq())throw A.b(A.hN(b,s.gk(0),s,"index"))
return J.hh(s.a,r)},
aB(a,b){var s,r,q=this
A.aB(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.dn(q.$ti.h("dn<1>"))
return A.ci(q.a,s,r,q.$ti.c)},
fo(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.bl(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.mE(0,n):J.hP(0,n)}r=A.cJ(s,m.a_(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.b.i(r,q,m.a_(n,o+q))
if(m.gk(n)<l)throw A.b(A.ax(p))}return r}}
A.bv.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
t(){var s,r=this,q=r.a,p=J.bl(q),o=p.gk(q)
if(r.b!==o)throw A.b(A.ax(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a_(q,s);++r.c
return!0},
$iK:1}
A.bw.prototype={
gE(a){return new A.dD(J.bn(this.a),this.b,A.p(this).h("dD<1,2>"))},
gk(a){return J.a7(this.a)},
gS(a){return J.mo(this.a)},
a_(a,b){return this.b.$1(J.hh(this.a,b))}}
A.dm.prototype={$io:1}
A.dD.prototype={
t(){var s=this,r=s.b
if(r.t()){s.a=s.c.$1(r.gD())
return!0}s.a=null
return!1},
gD(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iK:1}
A.aA.prototype={
gk(a){return J.a7(this.a)},
a_(a,b){return this.b.$1(J.hh(this.a,b))}}
A.ag.prototype={
gE(a){return new A.ck(J.bn(this.a),this.b,this.$ti.h("ck<1>"))}}
A.ck.prototype={
t(){var s,r
for(s=this.a,r=this.b;s.t();)if(r.$1(s.gD()))return!0
return!1},
gD(){return this.a.gD()},
$iK:1}
A.dr.prototype={
gE(a){return new A.ds(J.bn(this.a),this.b,B.a2,this.$ti.h("ds<1,2>"))}}
A.ds.prototype={
gD(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
t(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.t();){q.d=null
if(s.t()){q.c=null
p=J.bn(r.$1(s.gD()))
q.c=p}else return!1}q.d=q.c.gD()
return!0},
$iK:1}
A.by.prototype={
aB(a,b){A.hF(b,"count",t.S)
A.aB(b,"count")
return new A.by(this.a,this.b+b,A.p(this).h("by<1>"))},
gE(a){var s=this.a
return new A.dU(s.gE(s),this.b,A.p(this).h("dU<1>"))}}
A.cD.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
aB(a,b){A.hF(b,"count",t.S)
A.aB(b,"count")
return new A.cD(this.a,this.b+b,this.$ti)},
$io:1}
A.dU.prototype={
t(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.t()
this.b=0
return s.t()},
gD(){return this.a.gD()},
$iK:1}
A.dn.prototype={
gE(a){return B.a2},
gS(a){return!0},
gk(a){return 0},
a_(a,b){throw A.b(A.a8(b,0,0,"index",null))},
aB(a,b){A.aB(b,"count")
return this}}
A.dp.prototype={
t(){return!1},
gD(){throw A.b(A.du())},
$iK:1}
A.ay.prototype={}
A.bU.prototype={
gk(a){return J.a7(this.a)},
a_(a,b){var s=this.a,r=J.bl(s)
return r.a_(s,r.gk(s)-1-b)}}
A.el.prototype={}
A.a0.prototype={$r:"+(1,2)",$s:1}
A.bF.prototype={$r:"+mode,size(1,2)",$s:2}
A.eb.prototype={$r:"+(1,2,3,4)",$s:3}
A.dj.prototype={
gS(a){return this.gk(this)===0},
j(a){return A.la(this)},
gc4(){return new A.cW(this.iQ(),A.p(this).h("cW<az<1,2>>"))},
iQ(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gc4(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gaN(),o=o.gE(o),n=A.p(s),m=n.y[1],n=n.h("az<1,2>")
case 2:if(!o.t()){r=3
break}l=o.gD()
k=s.v(0,l)
r=4
return a.b=new A.az(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$ib4:1}
A.ca.prototype={
gk(a){return this.b.length},
gen(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
a9(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
v(a,b){if(!this.a9(b))return null
return this.b[this.a[b]]},
b5(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gen()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gaN(){return new A.e4(this.gen(),this.$ti.h("e4<1>"))}}
A.e4.prototype={
gk(a){return this.a.length},
gS(a){return 0===this.a.length},
gaM(a){return 0!==this.a.length},
gE(a){var s=this.a
return new A.cp(s,s.length,this.$ti.h("cp<1>"))}}
A.cp.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
t(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iK:1}
A.dk.prototype={}
A.dl.prototype={
gk(a){return this.b},
gS(a){return this.b===0},
gaM(a){return this.b!==0},
gE(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cp(s,s.length,r.$ti.h("cp<1>"))},
F(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.i2.prototype={
$0(){return B.w.iT(1000*this.a.now())},
$S:3}
A.dR.prototype={}
A.i9.prototype={
aH(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.dK.prototype={
j(a){return"Null check operator used on a null value"}}
A.f5.prototype={
j(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fx.prototype={
j(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.hZ.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dq.prototype={}
A.ed.prototype={
j(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibW:1}
A.bO.prototype={
j(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.og(r==null?"unknown":r)+"'"},
$icc:1,
gjp(){return this},
$C:"$1",
$R:1,
$D:null}
A.eN.prototype={$C:"$0",$R:0}
A.eO.prototype={$C:"$2",$R:2}
A.fv.prototype={}
A.ft.prototype={
j(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.og(s)+"'"}}
A.cC.prototype={
a3(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cC))return!1
return this.$_target===b.$_target&&this.a===b.a},
gL(a){return(A.o5(this.a)^A.dM(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fm(this.a)+"'")}}
A.fq.prototype={
j(a){return"RuntimeError: "+this.a}}
A.bs.prototype={
gk(a){return this.a},
gS(a){return this.a===0},
gaN(){return new A.aM(this,A.p(this).h("aM<1>"))},
gc4(){return new A.at(this,A.p(this).h("at<1,2>"))},
a9(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.iX(a)},
iX(a){var s=this.d
if(s==null)return!1
return this.dg(this.eh(s,a),a)>=0},
b2(a,b){A.p(this).h("b4<1,2>").a(b).b5(0,new A.hR(this))},
v(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.iY(b)},
iY(a){var s,r,q=this.d
if(q==null)return null
s=this.eh(q,a)
r=this.dg(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.p(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.dN(s==null?q.b=q.cM():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.dN(r==null?q.c=q.cM():r,b,c)}else q.iZ(b,c)},
iZ(a,b){var s,r,q,p,o=this,n=A.p(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.cM()
r=o.f8(a)
q=s[r]
if(q==null)s[r]=[o.cN(a,b)]
else{p=o.dg(q,a)
if(p>=0)q[p].b=b
else q.push(o.cN(a,b))}},
fj(a,b){var s,r,q=this,p=A.p(q)
p.c.a(a)
p.h("2()").a(b)
if(q.a9(a)){s=q.v(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.i(0,a,r)
return r},
fk(a,b){var s=this.i5(this.b,b)
return s},
b5(a,b){var s,r,q=this
A.p(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.b(A.ax(q))
s=s.c}},
dN(a,b,c){var s,r=A.p(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.cN(b,c)
else s.b=c},
i5(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.io(s)
delete a[b]
return s.b},
eq(){this.r=this.r+1&1073741823},
cN(a,b){var s=this,r=A.p(s),q=new A.hT(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.eq()
return q},
io(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.eq()},
f8(a){return J.bb(a)&1073741823},
eh(a,b){return a[this.f8(b)]},
dg(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.O(a[r].a,b))return r
return-1},
j(a){return A.la(this)},
cM(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$imI:1}
A.hR.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.p(this.a).h("~(1,2)")}}
A.hT.prototype={}
A.aM.prototype={
gk(a){return this.a.a},
gS(a){return this.a.a===0},
gE(a){var s=this.a
return new A.bt(s,s.r,s.e,this.$ti.h("bt<1>"))}}
A.bt.prototype={
gD(){return this.d},
t(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.ax(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iK:1}
A.dC.prototype={
gk(a){return this.a.a},
gS(a){return this.a.a===0},
gE(a){var s=this.a
return new A.bu(s,s.r,s.e,this.$ti.h("bu<1>"))}}
A.bu.prototype={
gD(){return this.d},
t(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.ax(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iK:1}
A.at.prototype={
gk(a){return this.a.a},
gS(a){return this.a.a===0},
gE(a){var s=this.a
return new A.dB(s,s.r,s.e,this.$ti.h("dB<1,2>"))}}
A.dB.prototype={
gD(){var s=this.d
s.toString
return s},
t(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.ax(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.az(s.a,s.b,r.$ti.h("az<1,2>"))
r.c=s.c
return!0}},
$iK:1}
A.kD.prototype={
$1(a){return this.a(a)},
$S:21}
A.kE.prototype={
$2(a,b){return this.a(a,b)},
$S:56}
A.kF.prototype={
$1(a){return this.a(A.A(a))},
$S:46}
A.bk.prototype={
j(a){return this.eR(!1)},
eR(a){var s,r,q,p,o,n=this.hu(),m=this.cJ(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.mN(o):l+A.B(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hu(){var s,r=this.$s
while($.jL.length<=r)B.b.l($.jL,null)
s=$.jL[r]
if(s==null){s=this.h8()
B.b.i($.jL,r,s)}return s},
h8(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.cE(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.i(j,q,r[s])}}return A.l9(j,k)}}
A.ct.prototype={
cJ(){return[this.a,this.b]},
a3(a,b){if(b==null)return!1
return b instanceof A.ct&&this.$s===b.$s&&J.O(this.a,b.a)&&J.O(this.b,b.b)},
gL(a){return A.ld(this.$s,this.a,this.b,B.t)}}
A.cV.prototype={
cJ(){return this.a},
a3(a,b){if(b==null)return!1
return b instanceof A.cV&&this.$s===b.$s&&A.qx(this.a,b.a)},
gL(a){return A.ld(this.$s,A.mK(this.a),B.t,B.t)}}
A.dx.prototype={
j(a){return"RegExp/"+this.a+"/"+this.b.flags},
ges(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.mF(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
c8(a){var s=this.b.exec(a)
if(s==null)return null
return new A.e5(s)},
d3(a,b,c){var s=b.length
if(c>s)throw A.b(A.a8(c,0,s,null,null))
return new A.fD(this,b,c)},
eV(a,b){return this.d3(0,b,0)},
ee(a,b){var s,r=this.ges()
if(r==null)r=A.cX(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.e5(s)},
$ii_:1,
$ipH:1}
A.e5.prototype={
gdG(){return this.b.index},
gc3(){var s=this.b
return s.index+s[0].length},
$icK:1,
$idP:1}
A.fD.prototype={
gE(a){return new A.fE(this.a,this.b,this.c)}}
A.fE.prototype={
gD(){var s=this.d
return s==null?t.cz.a(s):s},
t(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.ee(l,s)
if(p!=null){m.d=p
o=p.gc3()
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
$iK:1}
A.fu.prototype={
gc3(){return this.a+this.c.length},
$icK:1,
gdG(){return this.a}}
A.fZ.prototype={
gE(a){return new A.h_(this.a,this.b,this.c)}}
A.h_.prototype={
t(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fu(s,o)
q.c=r===q.c?r+1:r
return!0},
gD(){var s=this.d
s.toString
return s},
$iK:1}
A.fI.prototype={
a4(){var s=this.b
if(s===this)throw A.b(A.hS(this.a))
return s}}
A.bQ.prototype={
gfc(a){return a.byteLength},
ga0(a){return B.eu},
c_(a,b,c){A.k3(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
eX(a){return this.c_(a,0,null)},
bZ(a,b,c){A.k3(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
eW(a){return this.bZ(a,0,null)},
$iL:1,
$ibQ:1}
A.cL.prototype={$icL:1}
A.dF.prototype={
gP(a){if(((a.$flags|0)&2)!==0)return new A.jR(a.buffer)
else return a.buffer},
hK(a,b,c,d){var s=A.a8(b,0,c,d,null)
throw A.b(s)},
dV(a,b,c,d){if(b>>>0!==b||b>c)this.hK(a,b,c,d)},
$ia_:1}
A.jR.prototype={
gfc(a){return this.a.byteLength},
c_(a,b,c){var s=A.lc(this.a,b,c)
s.$flags=3
return s},
eX(a){return this.c_(0,0,null)},
bZ(a,b,c){var s=A.px(this.a,b,c)
s.$flags=3
return s},
eW(a){return this.bZ(0,0,null)}}
A.dE.prototype={
ga0(a){return B.ev},
$iL:1,
$il0:1}
A.aj.prototype={
gk(a){return a.length},
eI(a,b,c,d,e){var s,r,q
t.gu.a(d)
s=a.length
this.dV(a,b,s,"start")
this.dV(a,c,s,"end")
if(b>c)throw A.b(A.a8(b,0,c,null,null))
r=c-b
if(e<0)throw A.b(A.E(e,null))
q=d.length
if(q-e<r)throw A.b(A.au("Not enough elements"))
if(e!==0||q!==r)d=d.subarray(e,e+r)
a.set(d,b)},
$iao:1,
$iaL:1}
A.bR.prototype={
v(a,b){A.bH(b,a,a.length)
return a[b]},
i(a,b,c){A.nw(c)
a.$flags&2&&A.c(a)
A.bH(b,a,a.length)
a[b]=c},
G(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.c(a,5)
if(t.d4.b(d)){this.eI(a,b,c,d,e)
return}this.dI(a,b,c,d,e)},
I(a,b,c,d){return this.G(a,b,c,d,0)},
$io:1,
$il:1,
$in:1}
A.aN.prototype={
i(a,b,c){A.w(c)
a.$flags&2&&A.c(a)
A.bH(b,a,a.length)
a[b]=c},
G(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.c(a,5)
if(t.eB.b(d)){this.eI(a,b,c,d,e)
return}this.dI(a,b,c,d,e)},
I(a,b,c,d){return this.G(a,b,c,d,0)},
$io:1,
$il:1,
$in:1}
A.fe.prototype={
ga0(a){return B.ew},
$iL:1}
A.ff.prototype={
ga0(a){return B.ex},
$iL:1}
A.fg.prototype={
ga0(a){return B.ey},
v(a,b){A.bH(b,a,a.length)
return a[b]},
$iL:1,
$if_:1}
A.fh.prototype={
ga0(a){return B.ez},
v(a,b){A.bH(b,a,a.length)
return a[b]},
$iL:1,
$il5:1}
A.fi.prototype={
ga0(a){return B.eA},
v(a,b){A.bH(b,a,a.length)
return a[b]},
$iL:1}
A.dG.prototype={
ga0(a){return B.eC},
v(a,b){A.bH(b,a,a.length)
return a[b]},
$iL:1,
$ili:1}
A.dI.prototype={
ga0(a){return B.eD},
v(a,b){A.bH(b,a,a.length)
return a[b]},
$iL:1,
$iib:1}
A.dJ.prototype={
ga0(a){return B.eE},
gk(a){return a.length},
v(a,b){A.bH(b,a,a.length)
return a[b]},
$iL:1}
A.aO.prototype={
ga0(a){return B.eF},
gk(a){return a.length},
v(a,b){A.bH(b,a,a.length)
return a[b]},
aK(a,b,c){return new Uint8Array(a.subarray(b,A.lH(b,c,a.length)))},
bb(a,b){return this.aK(a,b,null)},
$iL:1,
$iaO:1,
$iaG:1}
A.e7.prototype={}
A.e8.prototype={}
A.e9.prototype={}
A.ea.prototype={}
A.b6.prototype={
h(a){return A.ek(v.typeUniverse,this,a)},
O(a){return A.nr(v.typeUniverse,this,a)}}
A.fM.prototype={}
A.jP.prototype={
j(a){return A.aT(this.a,null)}}
A.fL.prototype={
j(a){return this.a}}
A.eg.prototype={$ibB:1}
A.j1.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:20}
A.j0.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:44}
A.j2.prototype={
$0(){this.a.$0()},
$S:9}
A.j3.prototype={
$0(){this.a.$0()},
$S:9}
A.jN.prototype={
fT(a,b){if(self.setTimeout!=null)self.setTimeout(A.d2(new A.jO(this,b),0),a)
else throw A.b(A.bX("`setTimeout()` not found."))}}
A.jO.prototype={
$0(){this.b.$0()},
$S:0}
A.fF.prototype={
d6(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.dQ(a)
else{s=r.a
if(q.h("as<1>").b(a))s.dU(a)
else s.dY(a)}},
d7(a,b){var s
if(b==null)b=A.hH(a)
s=this.a
if(this.b)s.cu(new A.aY(a,b))
else s.cq(new A.aY(a,b))}}
A.k_.prototype={
$1(a){return this.a.$2(0,a)},
$S:4}
A.k0.prototype={
$2(a,b){this.a.$2(1,new A.dq(a,t.l.a(b)))},
$S:39}
A.kr.prototype={
$2(a,b){this.a(A.w(a),b)},
$S:35}
A.ee.prototype={
gD(){var s=this.b
return s==null?this.$ti.c.a(s):s},
i7(a,b){var s,r,q
a=A.w(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
t(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.t()){o.b=s.gD()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.i7(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.nl
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.nl
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.b(A.au("sync*"))}return!1},
jr(a){var s,r,q=this
if(a instanceof A.cW){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.l(r,q.a)
q.a=s
return 2}else{q.d=J.bn(a)
return 2}},
$iK:1}
A.cW.prototype={
gE(a){return new A.ee(this.a(),this.$ti.h("ee<1>"))}}
A.aY.prototype={
j(a){return A.B(this.a)},
$iN:1,
gba(){return this.b}}
A.hL.prototype={
$0(){this.c.a(null)
this.b.h5(null)},
$S:0}
A.fJ.prototype={
d7(a,b){var s=this.a
if((s.a&30)!==0)throw A.b(A.au("Future already completed"))
s.cq(A.rq(a,b))},
f2(a){return this.d7(a,null)}}
A.e_.prototype={
d6(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.b(A.au("Future already completed"))
s.dQ(r.h("1/").a(a))}}
A.cm.prototype={
j1(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.cU(s,t.al.a(this.d),a.a,t.y,t.K)},
iV(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.U.b(q))p=l.i8(l,q,m,a.b,o,n,t.l)
else p=l.cU(l,t.w.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.ae(s))){if((r.c&1)!==0)throw A.b(A.E("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.b(A.E("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.Y.prototype={
fn(a,b,c){var s,r,q,p=this.$ti
p.O(c).h("1/(2)").a(a)
s=$.V
if(s===B.u){if(b!=null&&!t.U.b(b)&&!t.w.b(b))throw A.b(A.b3(b,"onError",u.c))}else{r=p.c
a=s.eF(s,c.h("@<0/>").O(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.t0(b,s)}q=new A.Y(s,c.h("Y<0>"))
r=b==null?1:3
this.co(new A.cm(q,r,a,b,p.h("@<1>").O(c).h("cm<1,2>")))
return q},
eQ(a,b,c){var s,r=this.$ti
r.O(c).h("1/(2)").a(a)
s=new A.Y($.V,c.h("Y<0>"))
this.co(new A.cm(s,19,a,b,r.h("@<1>").O(c).h("cm<1,2>")))
return s},
ie(a){this.a=this.a&1|16
this.c=a},
bO(a){this.a=a.a&30|this.a&1
this.c=a.c},
co(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.co(a)
return}r.bO(s)}q=r.b
q.bu(q,new A.jr(r,a))}},
ex(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.ex(a)
return}m.bO(n)}l.a=m.bT(a)
s=m.b
s.bu(s,new A.jw(l,m))}},
bt(){var s=t.F.a(this.c)
this.c=null
return this.bT(s)},
bT(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
h5(a){var s,r=this,q=r.$ti
q.h("1/").a(a)
if(q.h("as<1>").b(a))A.ju(a,r,!0)
else{s=r.bt()
q.c.a(a)
r.a=8
r.c=a
A.cn(r,s)}},
dY(a){var s,r=this
r.$ti.c.a(a)
s=r.bt()
r.a=8
r.c=a
A.cn(r,s)},
h6(a){var s=this.bt()
this.bO(a)
A.cn(this,s)},
cu(a){var s=this.bt()
this.ie(a)
A.cn(this,s)},
dQ(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("as<1>").b(a)){this.dU(a)
return}this.fV(a)},
fV(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bu(s,new A.jt(r,a))},
dU(a){A.ju(this.$ti.h("as<1>").a(a),this,!1)
return},
cq(a){var s
this.a^=2
s=this.b
s.bu(s,new A.js(this,a))},
$ias:1}
A.jr.prototype={
$0(){A.cn(this.a,this.b)},
$S:0}
A.jw.prototype={
$0(){A.cn(this.b,this.a.a)},
$S:0}
A.jv.prototype={
$0(){A.ju(this.a.a,this.b,!0)},
$S:0}
A.jt.prototype={
$0(){this.a.dY(this.b)},
$S:0}
A.js.prototype={
$0(){this.a.cu(this.b)},
$S:0}
A.jz.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.cV(p,t.fO.a(q.d),t.z)}catch(o){s=A.ae(o)
r=A.c3(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.hH(q)
n=k.a
n.c=new A.aY(q,p)
q=n}q.b=!0
return}if(j instanceof A.Y&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.Y){m=k.b.a
l=new A.Y(m.b,m.$ti)
j.fn(new A.jA(l,m),new A.jB(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.jA.prototype={
$1(a){this.a.h6(this.b)},
$S:20}
A.jB.prototype={
$2(a,b){A.cX(a)
t.l.a(b)
this.a.cu(new A.aY(a,b))},
$S:29}
A.jy.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.cU(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.ae(k)
r=A.c3(k)
q=s
p=r
if(p==null)p=A.hH(q)
o=this.a
o.c=new A.aY(q,p)
o.b=!0}},
$S:0}
A.jx.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.j1(s)&&p.a.e!=null){p.c=p.a.iV(s)
p.b=!1}}catch(o){r=A.ae(o)
q=A.c3(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.hH(p)
m=l.b
m.c=new A.aY(p,n)
p=m}p.b=!0}},
$S:0}
A.fG.prototype={}
A.fY.prototype={}
A.ii.prototype={
jg(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.cV(o,a,t.H)
return q}catch(p){s=A.ae(p)
r=A.c3(p)
o.cK(o,s,r)}},
eZ(a,b){return new A.ik(this,this.eE(this,b.h("0()").a(a),b),b)},
iv(a){return new A.ij(this,this.eE(this,t.M.a(a),t.H))},
cK(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.ta(b,c)
return}r=s.gdB()
q=r.gjq()
p=$.V
try{$.V=q
s.iU(r,r.gcP(),a,b,c)
$.V=p}catch(m){o=A.ae(m)
n=A.c3(m)
$.V=p
l=b===o?c:n
q.cK(r,o,l)}},
cV(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.V
if(r===a)return b.$0()
s=r
$.V=a
try{r=b.$0()
return r}finally{$.V=s}q=null.gdB()
return null.js(q,q.gcP(),a,b)},
cU(a,b,c,d,e){var s,r,q
d.h("@<0>").O(e).h("1(2)").a(b)
e.a(c)
r=$.V
if(r===a)return b.$1(c)
s=r
$.V=a
try{r=b.$1(c)
return r}finally{$.V=s}q=null.gdB()
return null.iU(q,q.gcP(),a,b,c)},
i8(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").O(f).O(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.V
if(r===a)return b.$2(c,d)
s=r
$.V=a
try{r=b.$2(c,d)
return r}finally{$.V=s}q=null.gdB()
return null.jt(q,q.gcP(),a,b,c,d)},
eE(a,b,c){c.h("0()").a(b)
return b},
eF(a,b,c,d){c.h("@<0>").O(d).h("1(2)").a(b)
return b},
eD(a,b,c,d,e){c.h("@<0>").O(d).O(e).h("1(2,3)").a(b)
return b},
hr(a,b,c){return null},
bu(a,b){A.tb(a,t.M.a(b))
return},
e2(a,b,c){t.M.a(c)
return A.mW(b,B.u!==a?a.eZ(c,t.H):c)}}
A.ik.prototype={
$0(){var s=this.a
return s.cV(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.ij.prototype={
$0(){return this.a.jg(this.b)},
$S:0}
A.kk.prototype={
$0(){A.mA(this.a,this.b)},
$S:0}
A.bE.prototype={
gE(a){var s=this,r=new A.cq(s,s.r,A.p(s).h("cq<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gS(a){return this.a===0},
gaM(a){return this.a!==0},
F(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.h9(b)},
h9(a){var s=this.d
if(s==null)return!1
return this.eg(s[this.e_(a)],a)>=0},
l(a,b){var s,r,q=this
A.p(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.dX(s==null?q.b=A.ly():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.dX(r==null?q.c=A.ly():r,b)}else return q.h4(b)},
h4(a){var s,r,q,p=this
A.p(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.ly()
r=p.e_(a)
q=s[r]
if(q==null)s[r]=[p.ct(a)]
else{if(p.eg(q,a)>=0)return!1
q.push(p.ct(a))}return!0},
dX(a,b){A.p(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.ct(b)
return!0},
ct(a){var s=this,r=new A.fQ(A.p(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
e_(a){return J.bb(a)&1073741823},
eg(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.O(a[r].a,b))return r
return-1},
$imJ:1}
A.fQ.prototype={}
A.cq.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
t(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.b(A.ax(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iK:1}
A.x.prototype={
gE(a){return new A.bv(a,this.gk(a),A.aV(a).h("bv<x.E>"))},
a_(a,b){return this.v(a,b)},
gS(a){return this.gk(a)===0},
gaM(a){return!this.gS(a)},
c5(a,b){var s,r
A.aV(a).h("r(x.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(!b.$1(this.v(a,r)))return!1
if(s!==this.gk(a))throw A.b(A.ax(a))}return!0},
bm(a,b,c,d){var s,r,q
d.a(b)
A.aV(a).O(d).h("1(1,x.E)").a(c)
s=this.gk(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.v(a,q))
if(s!==this.gk(a))throw A.b(A.ax(a))}return r},
aB(a,b){return A.ci(a,b,null,A.aV(a).h("x.E"))},
du(a,b){return A.ci(a,0,A.eu(b,"count",t.S),A.aV(a).h("x.E"))},
N(a,b,c,d){var s,r,q=A.aV(a)
q.h("x.E?").a(d)
s=d==null?q.h("x.E").a(d):d
A.aP(b,c,this.gk(a))
for(r=b;r<c;++r)this.i(a,r,s)},
G(a,b,c,d,e){var s,r,q,p,o
A.aV(a).h("l<x.E>").a(d)
A.aP(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aB(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.hi(d,e).fo(0,!1)
r=0}p=J.bl(q)
if(r+s>p.gk(q))throw A.b(A.mC())
if(r<b)for(o=s-1;o>=0;--o)this.i(a,b+o,p.v(q,r+o))
else for(o=0;o<s;++o)this.i(a,b+o,p.v(q,r+o))},
I(a,b,c,d){return this.G(a,b,c,d,0)},
f7(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.O(this.v(a,s),b))return s
return-1},
aA(a,b,c){A.aV(a).h("l<x.E>").a(c)
this.I(a,b,b+c.length,c)},
j(a){return A.hO(a,"[","]")}}
A.a2.prototype={
b5(a,b){var s,r,q,p=A.p(this)
p.h("~(a2.K,a2.V)").a(b)
for(s=this.gaN(),s=s.gE(s),p=p.h("a2.V");s.t();){r=s.gD()
q=this.v(0,r)
b.$2(r,q==null?p.a(q):q)}},
gc4(){return this.gaN().fd(0,new A.hU(this),A.p(this).h("az<a2.K,a2.V>"))},
gk(a){var s=this.gaN()
return s.gk(s)},
gS(a){var s=this.gaN()
return s.gS(s)},
j(a){return A.la(this)},
$ib4:1}
A.hU.prototype={
$1(a){var s=this.a,r=A.p(s)
r.h("a2.K").a(a)
s=s.v(0,a)
if(s==null)s=r.h("a2.V").a(s)
return new A.az(a,s,r.h("az<a2.K,a2.V>"))},
$S(){return A.p(this.a).h("az<a2.K,a2.V>(a2.K)")}}
A.hV.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.B(a)
r.a=(r.a+=s)+": "
s=A.B(b)
r.a+=s},
$S:14}
A.bV.prototype={
gS(a){return this.gk(this)===0},
gaM(a){return this.gk(this)!==0},
j(a){return A.hO(this,"{","}")},
bY(a,b){var s
A.p(this).h("r(1)").a(b)
for(s=this.gE(this);s.t();)if(b.$1(s.gD()))return!0
return!1},
aB(a,b){return A.mU(this,b,A.p(this).c)},
a_(a,b){var s,r
A.aB(b,"index")
s=this.gE(this)
for(r=b;s.t();){if(r===0)return s.gD();--r}throw A.b(A.hN(b,b-r,this,"index"))},
$io:1,
$il:1,
$idT:1}
A.ec.prototype={}
A.fO.prototype={
v(a,b){var s,r=this.b
if(r==null)return this.c.v(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.hX(b):s}},
gk(a){return this.b==null?this.c.a:this.bP().length},
gS(a){return this.gk(0)===0},
gaN(){if(this.b==null){var s=this.c
return new A.aM(s,A.p(s).h("aM<1>"))}return new A.fP(this)},
b5(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.b5(0,b)
s=o.bP()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.k4(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.b(A.ax(o))}},
bP(){var s=t.bE.a(this.c)
if(s==null)s=this.c=A.i(Object.keys(this.a),t.s)
return s},
hX(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.k4(this.a[a])
return this.b[a]=s}}
A.fP.prototype={
gk(a){return this.a.gk(0)},
a_(a,b){var s=this.a
if(s.b==null)s=s.gaN().a_(0,b)
else{s=s.bP()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gE(a){var s=this.a
if(s.b==null){s=s.gaN()
s=s.gE(s)}else{s=s.bP()
s=new J.c8(s,s.length,A.R(s).h("c8<1>"))}return s}}
A.jT.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:15}
A.jS.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:15}
A.eC.prototype={
f4(a,b){t.L.a(a)
if(b===!0)return B.aI.H(a)
else return B.aH.H(a)}}
A.h2.prototype={
H(a){var s,r,q,p,o,n
A.A(a)
s=a.length
r=A.aP(0,null,s)
q=new Uint8Array(r)
for(p=~this.a,o=0;o<r;++o){if(!(o<s))return A.a(a,o)
n=a.charCodeAt(o)
if((n&p)!==0)throw A.b(A.b3(a,"string","Contains invalid characters."))
if(!(o<r))return A.a(q,o)
q[o]=n}return q}}
A.eD.prototype={}
A.h1.prototype={
H(a){var s,r,q,p,o
t.L.a(a)
s=a.length
r=A.aP(0,null,s)
for(q=~this.b,p=0;p<r;++p){if(!(p<s))return A.a(a,p)
o=a[p]
if((o&q)!==0){if(!this.a)throw A.b(A.u("Invalid value in input: "+o,null,null))
return this.ha(a,0,r)}}return A.bz(a,0,r)},
ha(a,b,c){var s,r,q,p,o
t.L.a(a)
for(s=~this.b,r=a.length,q=b,p="";q<c;++q){if(!(q<r))return A.a(a,q)
o=a[q]
p+=A.T((o&s)!==0?65533:o)}return p.charCodeAt(0)==0?p:p}}
A.de.prototype={}
A.cB.prototype={
gdc(){return this.a},
j3(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=u.n,a="Invalid base64 encoding length ",a0=a3.length,a1=A.aP(0,null,a0),a2=$.m8()
for(s=a2.length,r=null,q=0,p=-1,o=-1,n=0,m=0;m<a1;m=l){l=m+1
if(!(m<a0))return A.a(a3,m)
k=a3.charCodeAt(m)
if(k===37){j=l+2
if(j<=a1){if(!(l<a0))return A.a(a3,l)
i=A.o2(a3.charCodeAt(l))
h=l+1
if(!(h<a0))return A.a(a3,h)
g=A.o2(a3.charCodeAt(h))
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
if(k===61)continue}k=f}if(e!==-2){if(r==null){r=new A.bh("")
h=r}else h=r
h.a+=B.e.a6(a3,q,m)
d=A.T(k)
h.a+=d
q=l
continue}}throw A.b(A.u("Invalid base64 data",a3,m))}if(r!=null){a0=B.e.a6(a3,q,a1)
a0=r.a+=a0
s=a0.length
if(p>=0)A.ms(a3,o,a1,p,n,s)
else{c=B.a.B(s-1,4)+1
if(c===1)throw A.b(A.u(a,a3,a1))
while(c<4){a0+="="
r.a=a0;++c}}a0=r.a
return B.e.fl(a3,0,a1,a0.charCodeAt(0)==0?a0:a0)}if(p>=0)A.ms(a3,o,a1,p,n,a1)
else{c=B.a.B(a1,4)
if(c===1)throw A.b(A.u(a,a3,a1))
if(c>1)a3=B.e.fl(a3,a1,a1,c===2?"==":"=")}return a3}}
A.df.prototype={
H(a){var s
t.L.a(a)
s=a.length
if(s===0)return""
s=new A.j5(this.a?"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_":u.n).iH(a,0,s,!0)
s.toString
return A.bz(s,0,null)}}
A.j5.prototype={
iH(a,b,c,d){var s,r,q,p,o
t.L.a(a)
s=this.a
r=(s&3)+(c-b)
q=B.a.p(r,3)
p=q*4
if(r-q*3>0)p+=4
o=new Uint8Array(p)
this.a=A.qb(this.b,a,b,c,!0,o,0,s)
if(p>0)return o
return null}}
A.eH.prototype={
H(a){var s,r,q,p
A.A(a)
s=A.aP(0,null,a.length)
if(0===s)return new Uint8Array(0)
r=new A.j4()
q=r.iy(a,0,s)
q.toString
p=r.a
if(p<-1)A.d(A.u("Missing padding character",a,s))
if(p>0)A.d(A.u("Invalid length, must be multiple of four",a,s))
r.a=-1
return q}}
A.j4.prototype={
iy(a,b,c){var s,r=this,q=r.a
if(q<0){r.a=A.n7(a,b,c,q)
return null}if(b===c)return new Uint8Array(0)
s=A.q8(a,b,c,q)
r.a=A.qa(a,b,c,s,0,r.a)
return s}}
A.eM.prototype={$ib7:1}
A.cS.prototype={}
A.aw.prototype={}
A.M.prototype={
b_(a){A.p(this).h("b7<M.T>").a(a)
throw A.b(A.bX("This converter does not support chunked conversions: "+this.j(0)))}}
A.eQ.prototype={}
A.dz.prototype={
j(a){var s=A.eS(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.f7.prototype={
j(a){return"Cyclic error in JSON stringify"}}
A.f6.prototype={
d8(a,b){var s=A.rR(a,this.giE().a)
return s},
c2(a,b){var s=A.qn(a,this.gdc().b,null)
return s},
gdc(){return B.cX},
giE(){return B.cW}}
A.f9.prototype={}
A.f8.prototype={}
A.jI.prototype={
fs(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.e.a6(a,r,q)
r=q+1
o=A.T(92)
s.a+=o
o=A.T(117)
s.a+=o
o=A.T(100)
s.a+=o
o=p>>>8&15
o=A.T(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.T(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.T(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.e.a6(a,r,q)
r=q+1
o=A.T(92)
s.a+=o
switch(p){case 8:o=A.T(98)
s.a+=o
break
case 9:o=A.T(116)
s.a+=o
break
case 10:o=A.T(110)
s.a+=o
break
case 12:o=A.T(102)
s.a+=o
break
case 13:o=A.T(114)
s.a+=o
break
default:o=A.T(117)
s.a+=o
o=A.T(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.T(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.T(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.e.a6(a,r,q)
r=q+1
o=A.T(92)
s.a+=o
o=A.T(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.e.a6(a,r,m)},
cs(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.b(new A.f7(a,null))}B.b.l(s,a)},
ci(a){var s,r,q,p,o=this
if(o.fq(a))return
o.cs(a)
try{s=o.b.$1(a)
if(!o.fq(s)){q=A.mG(a,null,o.gew())
throw A.b(q)}q=o.a
if(0>=q.length)return A.a(q,-1)
q.pop()}catch(p){r=A.ae(p)
q=A.mG(a,r,o.gew())
throw A.b(q)}},
fq(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.w.j(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.fs(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.cs(a)
q.jn(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return!0}else if(t.J.b(a)){q.cs(a)
r=q.jo(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return r}else return!1},
jn(a){var s,r,q=this.c
q.a+="["
s=J.bl(a)
if(s.gaM(a)){this.ci(s.v(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.ci(s.v(a,r))}}q.a+="]"},
jo(a){var s,r,q,p,o,n,m=this,l={}
if(a.gS(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.cJ(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.b5(0,new A.jJ(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.fs(A.A(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.a(r,n)
m.ci(r[n])}p.a+="}"
return!0}}
A.jJ.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.i(s,r.a++,a)
B.b.i(s,r.a++,b)},
$S:14}
A.jH.prototype={
gew(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fa.prototype={
bx(a){var s
t.L.a(a)
s=B.cY.H(a)
return s}}
A.fb.prototype={}
A.fy.prototype={
bx(a){t.L.a(a)
return B.eG.H(a)}}
A.fA.prototype={
H(a){var s,r,q,p,o
A.A(a)
s=a.length
r=A.aP(0,null,s)
if(r===0)return new Uint8Array(0)
q=new Uint8Array(r*3)
p=new A.jU(q)
if(p.hv(a,0,r)!==r){o=r-1
if(!(o>=0&&o<s))return A.a(a,o)
p.d_()}return B.d.aK(q,0,p.b)}}
A.jU.prototype={
d_(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
is(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.d_()
return!1}},
hv(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.is(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.d_()}else if(n<=2047){m=k.b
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
A.fz.prototype={
H(a){return new A.h3(this.a).e0(t.L.a(a),0,null,!0)}}
A.h3.prototype={
e0(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.aP(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.qK(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.qJ(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.cv(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.qL(o)
l.b=0
throw A.b(A.u(m,a,p+l.c))}return n},
cv(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.p(b+c,2)
r=q.cv(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.cv(a,s,c,d)}return q.iB(a,b,c,d)},
iB(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.bh(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.T(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.T(h)
e.a+=p
break
case 65:p=A.T(h)
e.a+=p;--d
break
default:p=A.T(h)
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
p=A.T(a[l])
e.a+=p}else{p=A.bz(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.T(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.P.prototype={
ac(a){var s,r,q=this,p=q.c
if(p===0)return q
s=!q.a
r=q.b
p=A.a3(p,r)
return new A.P(p===0?!1:s,r,p)},
hm(a){var s,r,q,p,o,n,m,l=this.c
if(l===0)return $.a6()
s=l+a
r=this.b
q=new Uint16Array(s)
for(p=l-1,o=r.length;p>=0;--p){n=p+a
if(!(p<o))return A.a(r,p)
m=r[p]
if(!(n>=0&&n<s))return A.a(q,n)
q[n]=m}o=this.a
n=A.a3(s,q)
return new A.P(n===0?!1:o,q,n)},
hn(a){var s,r,q,p,o,n,m,l,k=this,j=k.c
if(j===0)return $.a6()
s=j-a
if(s<=0)return k.a?$.ma():$.a6()
r=k.b
q=new Uint16Array(s)
for(p=r.length,o=a;o<j;++o){n=o-a
if(!(o>=0&&o<p))return A.a(r,o)
m=r[o]
if(!(n<s))return A.a(q,n)
q[n]=m}n=k.a
m=A.a3(s,q)
l=new A.P(m===0?!1:n,q,m)
if(n)for(o=0;o<a;++o){if(!(o<p))return A.a(r,o)
if(r[o]!==0)return l.ae(0,$.af())}return l},
n(a,b){var s,r,q,p,o,n=this
if(b<0)throw A.b(A.E("shift-amount must be posititve "+b,null))
s=n.c
if(s===0)return n
r=B.a.p(b,16)
if(B.a.B(b,16)===0)return n.hm(r)
q=s+r+1
p=new Uint16Array(q)
A.nd(n.b,s,b,p)
s=n.a
o=A.a3(q,p)
return new A.P(o===0?!1:s,p,o)},
al(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(b<0)throw A.b(A.E("shift-amount must be posititve "+b,null))
s=j.c
if(s===0)return j
r=B.a.p(b,16)
q=B.a.B(b,16)
if(q===0)return j.hn(r)
p=s-r
if(p<=0)return j.a?$.ma():$.a6()
o=j.b
n=new Uint16Array(p)
A.bZ(o,s,b,n)
s=j.a
m=A.a3(p,n)
l=new A.P(m===0?!1:s,n,m)
if(s){s=o.length
if(!(r>=0&&r<s))return A.a(o,r)
if((o[r]&B.a.n(1,q)-1)!==0)return l.ae(0,$.af())
for(k=0;k<r;++k){if(!(k<s))return A.a(o,k)
if(o[k]!==0)return l.ae(0,$.af())}}return l},
J(a,b){var s,r
t.cl.a(b)
s=this.a
if(s===b.a){r=A.ak(this.b,this.c,b.b,b.c)
return s?0-r:r}return s?-1:1},
bc(a,b){var s,r,q,p=this,o=p.c,n=a.c
if(o<n)return a.bc(p,b)
if(o===0)return $.a6()
if(n===0)return p.a===b?p:p.ac(0)
s=o+1
r=new Uint16Array(s)
A.bj(p.b,o,a.b,n,r)
q=A.a3(s,r)
return new A.P(q===0?!1:b,r,q)},
aC(a,b){var s,r,q,p=this,o=p.c
if(o===0)return $.a6()
s=a.c
if(s===0)return p.a===b?p:p.ac(0)
r=new Uint16Array(o)
A.Q(p.b,o,a.b,s,r)
q=A.a3(o,r)
return new A.P(q===0?!1:b,r,q)},
dK(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c
k=k<j?k:j
s=this.b
r=a.b
q=new Uint16Array(k)
for(p=s.length,o=r.length,n=0;n<k;++n){if(!(n<p))return A.a(s,n)
m=s[n]
if(!(n<o))return A.a(r,n)
l=r[n]
if(!(n<k))return A.a(q,n)
q[n]=m&l}p=A.a3(k,q)
return new A.P(p===0?!1:b,q,p)},
dJ(a,b){var s,r,q,p,o,n=this.c,m=this.b,l=a.b,k=new Uint16Array(n),j=a.c
if(n<j)j=n
for(s=m.length,r=l.length,q=0;q<j;++q){if(!(q<s))return A.a(m,q)
p=m[q]
if(!(q<r))return A.a(l,q)
o=l[q]
if(!(q<n))return A.a(k,q)
k[q]=p&~o}for(q=j;q<n;++q){if(!(q>=0&&q<s))return A.a(m,q)
r=m[q]
if(!(q<n))return A.a(k,q)
k[q]=r}s=A.a3(n,k)
return new A.P(s===0?!1:b,k,s)},
dL(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c,i=k>j?k:j,h=this.b,g=a.b,f=new Uint16Array(i)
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
f[o]=p}q=A.a3(i,f)
return new A.P(q===0?!1:b,f,q)},
bI(a,b){var s,r,q,p=this
t.cl.a(b)
if(p.c===0||b.c===0)return $.a6()
s=p.a
if(s===b.a){if(s){s=$.af()
return p.aC(s,!0).dL(b.aC(s,!0),!0).bc(s,!0)}return p.dK(b,!1)}if(s){r=p
q=b}else{r=b
q=p}return q.dJ(r.aC($.af(),!1),!1)},
dD(a,b){var s,r,q,p=this
if(p.c===0)return b
if(b.c===0)return p
s=p.a
if(s===b.a){if(s){s=$.af()
return p.aC(s,!0).dK(b.aC(s,!0),!0).bc(s,!0)}return p.dL(b,!1)}if(s){r=p
q=b}else{r=b
q=p}s=$.af()
return r.aC(s,!0).dJ(q,!0).bc(s,!0)},
u(a,b){var s,r,q=this,p=q.c
if(p===0)return b
s=b.c
if(s===0)return q
r=q.a
if(r===b.a)return q.bc(b,r)
if(A.ak(q.b,p,b.b,s)>=0)return q.aC(b,r)
return b.aC(q,!r)},
ae(a,b){var s,r,q=this,p=q.c
if(p===0)return b.ac(0)
s=b.c
if(s===0)return q
r=q.a
if(r!==b.a)return q.bc(b,r)
if(A.ak(q.b,p,b.b,s)>=0)return q.aC(b,r)
return b.aC(q,!r)},
T(a,b){var s,r,q,p,o,n,m,l=this.c,k=b.c
if(l===0||k===0)return $.a6()
s=l+k
r=this.b
q=b.b
p=new Uint16Array(s)
for(o=q.length,n=0;n<k;){if(!(n<o))return A.a(q,n)
A.lv(q[n],r,0,p,n,l);++n}o=this.a!==b.a
m=A.a3(s,p)
return new A.P(m===0?!1:o,p,m)},
cA(a){var s,r,q,p
if(this.c<a.c)return $.a6()
this.e8(a)
s=$.lq.a4()-$.e0.a4()
r=A.cR($.lp.a4(),$.e0.a4(),$.lq.a4(),s)
q=A.a3(s,r)
p=new A.P(!1,r,q)
return this.a!==a.a&&q>0?p.ac(0):p},
be(a){var s,r,q,p=this
if(p.c<a.c)return p
p.e8(a)
s=A.cR($.lp.a4(),0,$.e0.a4(),$.e0.a4())
r=A.a3($.e0.a4(),s)
q=new A.P(!1,s,r)
if($.lr.a4()>0)q=q.al(0,$.lr.a4())
return p.a&&q.c>0?q.ac(0):q},
e8(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.c
if(b===$.na&&a.c===$.nc&&c.b===$.n9&&a.b===$.nb)return
s=a.b
r=a.c
q=r-1
if(!(q>=0&&q<s.length))return A.a(s,q)
p=16-B.a.gC(s[q])
if(p>0){o=new Uint16Array(r+5)
n=A.lu(s,r,p,o)
m=new Uint16Array(b+5)
l=A.lu(c.b,b,p,m)}else{m=A.cR(c.b,0,b,b+2)
n=r
o=s
l=b}q=n-1
if(!(q>=0&&q<o.length))return A.a(o,q)
k=o[q]
j=l-n
i=new Uint16Array(l)
h=A.lt(o,n,j,i)
g=l+1
q=m.$flags|0
if(A.ak(m,l,i,h)>=0){q&2&&A.c(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=1
A.Q(m,g,i,h,m)}else{q&2&&A.c(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=0}q=n+2
f=new Uint16Array(q)
if(!(n>=0&&n<q))return A.a(f,n)
f[n]=1
A.Q(f,n+1,o,n,f)
e=l-1
for(q=m.length;j>0;){d=A.qd(k,m,e);--j
A.lv(d,f,0,m,j,n)
if(!(e>=0&&e<q))return A.a(m,e)
if(m[e]<d){h=A.lt(f,n,j,i)
A.Q(m,g,i,h,m)
while(--d,m[e]<d)A.Q(m,g,i,h,m)}--e}$.n9=c.b
$.na=b
$.nb=s
$.nc=r
$.lp.b=m
$.lq.b=g
$.e0.b=n
$.lr.b=p},
gL(a){var s,r,q,p,o=new A.j7(),n=this.c
if(n===0)return 6707
s=this.a?83585:429689
for(r=this.b,q=r.length,p=0;p<n;++p){if(!(p<q))return A.a(r,p)
s=o.$2(s,r[p])}return new A.j8().$1(s)},
a3(a,b){if(b==null)return!1
return b instanceof A.P&&this.J(0,b)===0},
gC(a){var s,r,q,p,o,n,m=this.c
if(m===0)return 0
s=this.b
r=m-1
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=16*r+B.a.gC(p)
if(!this.a)return o
if((p&p-1)!==0)return o
for(n=m-2;n>=0;--n){if(!(n<q))return A.a(s,n)
if(s[n]!==0)return o}return o-1},
U(a,b){if(b.c===0)throw A.b(B.I)
return this.cA(b)},
ce(a,b){if(b.c===0)throw A.b(B.I)
return this.be(b)},
B(a,b){var s
if(b.c===0)throw A.b(B.I)
s=this.be(b)
if(s.a)s=b.a?s.ae(0,b):s.u(0,b)
return s},
gfa(a){var s
if(this.c!==0){s=this.b
if(0>=s.length)return A.a(s,0)
s=(s[0]&1)===0}else s=!0
return s},
dn(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(b.a)throw A.b(A.E("exponent must be positive: "+b.j(0),null))
if(c.J(0,$.a6())<=0)throw A.b(A.E("modulus must be strictly positive: "+c.j(0),null))
if(b.c===0)return $.af()
s=c.c
r=2*s+4
q=b.gC(0)
if(q<=0)return $.af()
p=c.b
o=s-1
if(!(o>=0&&o<p.length))return A.a(p,o)
n=new A.j6(c,c.n(0,16-B.a.gC(p[o])))
m=new Uint16Array(r)
l=new Uint16Array(r)
k=new Uint16Array(s)
j=n.f3(this,k)
for(i=j-1;i>=0;--i){if(!(i<s))return A.a(k,i)
p=k[i]
if(!(i<r))return A.a(m,i)
m[i]=p}for(h=q-2,g=j;h>=0;--h){f=n.fG(m,g,l)
if(b.bI(0,$.af().n(0,h)).c!==0)g=n.eC(m,A.qe(l,f,k,j,m))
else{g=f
e=l
l=m
m=e}}p=A.a3(g,m)
return new A.P(!1,m,p)},
dm(a,b){var s,r=this,q=$.a6()
if(b.J(0,q)<=0)throw A.b(A.E("Modulus must be strictly positive: "+b.j(0),null))
s=b.J(0,$.af())
if(s===0)return q
return A.n8(b,r.a||A.ak(r.b,r.c,b.b,b.c)>=0?r.B(0,b):r,!0)},
fu(a,b){var s=this
if(s.c===0)return b.a?b.ac(0):b
if(b.c===0)return s.a?s.ac(0):s
return A.n8(s,b,!1)},
cf(a){var s,r,q,p
for(s=this.c-1,r=this.b,q=r.length,p=0;s>=0;--s){if(!(s<q))return A.a(r,s)
p=p*65536+r[s]}return this.a?-p:p},
j(a){var s,r,q,p,o,n=this,m=n.c
if(m===0)return"0"
if(m===1){if(n.a){m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.j(-m[0])}m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.j(m[0])}s=A.i([],t.s)
m=n.a
r=m?n.ac(0):n
while(r.c>1){q=$.m9()
if(q.c===0)A.d(B.I)
p=r.be(q).j(0)
B.b.l(s,p)
o=p.length
if(o===1)B.b.l(s,"000")
if(o===2)B.b.l(s,"00")
if(o===3)B.b.l(s,"0")
r=r.cA(q)}q=r.b
if(0>=q.length)return A.a(q,0)
B.b.l(s,B.a.j(q[0]))
if(m)B.b.l(s,"-")
return new A.bU(s,t.bJ).bn(0)},
cZ(a){if(a<10)return 48+a
return 97+a-10},
ai(a,b){var s,r,q,p,o,n,m,l=this
if(b<2||b>36)throw A.b(A.a8(b,2,36,null,null))
s=l.c
if(s===0)return"0"
if(s===1){s=l.b
if(0>=s.length)return A.a(s,0)
r=B.a.ai(s[0],b)
if(l.a)return"-"+r
return r}if(b===16)return l.im()
q=A.bY(b)
p=A.i([],t.t)
s=l.a
o=s?l.ac(0):l
for(n=q.c===0;o.c!==0;){if(n)A.d(B.I)
m=o.be(q).cf(0)
o=o.cA(q)
B.b.l(p,l.cZ(m))}r=A.bz(new A.bU(p,t.d),0,null)
if(s)return"-"+r
return r},
im(){var s,r,q,p,o,n,m,l=this,k=A.i([],t.t)
for(s=l.c-1,r=l.b,q=r.length,p=0;p<s;++p){if(!(p<q))return A.a(r,p)
o=r[p]
for(n=0;n<4;++n){B.b.l(k,l.cZ(o&15))
o=o>>>4}}if(!(s>=0&&s<q))return A.a(r,s)
m=r[s]
while(m!==0){B.b.l(k,l.cZ(m&15))
m=m>>>4}if(l.a)B.b.l(k,45)
return A.bz(new A.bU(k,t.d),0,null)},
$idg:1,
$iaF:1}
A.j7.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:28}
A.j8.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:17}
A.j6.prototype={
f3(a,b){var s,r,q,p,o,n,m=a.a
if(!m){s=this.a
s=A.ak(a.b,a.c,s.b,s.c)>=0}else s=!0
if(s){s=this.a
r=a.be(s)
if(m&&r.c>0)r=r.u(0,s)
q=r.c
p=r.b}else{q=a.c
p=a.b}for(m=p.length,s=b.$flags|0,o=q;--o,o>=0;){if(!(o<m))return A.a(p,o)
n=p[o]
s&2&&A.c(b)
if(!(o<b.length))return A.a(b,o)
b[o]=n}return q},
eC(a,b){var s
if(b<this.a.c)return b
s=A.a3(b,a)
return this.f3(new A.P(!1,a,s).be(this.b),a)},
fG(a,b,c){var s,r,q,p,o,n=A.a3(b,a),m=new A.P(!1,a,n),l=m.T(0,m)
for(s=l.c,n=l.b,r=n.length,q=c.$flags|0,p=0;p<s;++p){if(!(p<r))return A.a(n,p)
o=n[p]
q&2&&A.c(c)
if(!(p<c.length))return A.a(c,p)
c[p]=o}for(n=2*b;s<n;++s){q&2&&A.c(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=0}return this.eC(c,n)}}
A.bp.prototype={
a3(a,b){if(b==null)return!1
return b instanceof A.bp&&this.a===b.a},
gL(a){return B.a.gL(this.a)},
J(a,b){return B.a.J(this.a,t.fu.a(b).a)},
j(a){var s,r,q,p,o=this.a,n=B.a.p(o,36e8)
o%=36e8
s=B.a.p(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.p(o,1e6)
p=q<10?"0":""
return""+n+":"+r+s+":"+p+q+"."+B.e.dq(B.a.j(o%1e6),6,"0")},
$iaF:1}
A.jp.prototype={
j(a){return this.ed()}}
A.N.prototype={
gba(){return A.pB(this)}}
A.eE.prototype={
j(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.eS(s)
return"Assertion failed"}}
A.bB.prototype={}
A.aX.prototype={
gcD(){return"Invalid argument"+(!this.a?"(s)":"")},
gcC(){return""},
j(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.B(p),n=s.gcD()+q+o
if(!s.a)return n
return n+s.gcC()+": "+A.eS(s.gdh())},
gdh(){return this.b}}
A.bx.prototype={
gdh(){return A.ny(this.b)},
gcD(){return"RangeError"},
gcC(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.B(q):""
else if(q==null)s=": Not greater than or equal to "+A.B(r)
else if(q>r)s=": Not in inclusive range "+A.B(r)+".."+A.B(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.B(r)
return s}}
A.eW.prototype={
gdh(){return A.w(this.b)},
gcD(){return"RangeError"},
gcC(){if(A.w(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibx:1,
gk(a){return this.f}}
A.bi.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.fw.prototype={
j(a){return"UnimplementedError: "+this.a},
$ibi:1}
A.cg.prototype={
j(a){return"Bad state: "+this.a}}
A.eP.prototype={
j(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.eS(s)+"."}}
A.fj.prototype={
j(a){return"Out of Memory"},
gba(){return null},
$iN:1}
A.dV.prototype={
j(a){return"Stack Overflow"},
gba(){return null},
$iN:1}
A.jq.prototype={
j(a){return"Exception: "+this.a}}
A.h.prototype={
j(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.e.a6(e,0,75)+"..."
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
k=""}return g+l+B.e.a6(e,i,j)+k+"\n"+B.e.T(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.B(f)+")"):g}}
A.f0.prototype={
gba(){return null},
j(a){return"IntegerDivisionByZeroException"},
$iN:1,
$ibi:1}
A.l.prototype={
fd(a,b,c){var s=A.p(this)
return A.pv(this,s.O(c).h("1(l.E)").a(b),s.h("l.E"),c)},
bm(a,b,c,d){var s,r
d.a(b)
A.p(this).O(d).h("1(1,l.E)").a(c)
for(s=this.gE(this),r=b;s.t();)r=c.$2(r,s.gD())
return r},
fo(a,b){var s=A.p(this).h("l.E")
if(b)s=A.b_(this,s)
else{s=A.b_(this,s)
s.$flags=1
s=s}return s},
gk(a){var s,r=this.gE(this)
for(s=0;r.t();)++s
return s},
gS(a){return!this.gE(this).t()},
gaM(a){return!this.gS(this)},
aB(a,b){return A.mU(this,b,A.p(this).h("l.E"))},
gaJ(a){var s,r=this.gE(this)
if(!r.t())throw A.b(A.du())
s=r.gD()
if(r.t())throw A.b(A.mD())
return s},
a_(a,b){var s,r
A.aB(b,"index")
s=this.gE(this)
for(r=b;s.t();){if(r===0)return s.gD();--r}throw A.b(A.hN(b,b-r,this,"index"))},
j(a){return A.pn(this,"(",")")}}
A.az.prototype={
j(a){return"MapEntry("+A.B(this.a)+": "+A.B(this.b)+")"}}
A.ap.prototype={
gL(a){return A.y.prototype.gL.call(this,0)},
j(a){return"null"}}
A.y.prototype={$iy:1,
a3(a,b){return this===b},
gL(a){return A.dM(this)},
j(a){return"Instance of '"+A.fm(this)+"'"},
ga0(a){return A.u1(this)},
toString(){return this.j(this)}}
A.h0.prototype={
j(a){return""},
$ibW:1}
A.i7.prototype={
giG(){var s,r=this.b
if(r==null)r=$.lg.$0()
s=r-this.a
if($.m6()===1000)return s
return B.a.p(s,1000)}}
A.fp.prototype={
gD(){return this.d},
t(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.r1(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iK:1}
A.bh.prototype={
gk(a){return this.a.length},
j(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ipK:1}
A.hY.prototype={
j(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.kM.prototype={
$1(a){return this.a.d6(this.b.h("0/?").a(a))},
$S:4}
A.kN.prototype={
$1(a){if(a==null)return this.a.f2(new A.hY(a===undefined))
return this.a.f2(a)},
$S:4}
A.fN.prototype={
fS(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.b(A.bX("No source of cryptographically secure random numbers available."))},
fh(a){var s,r,q,p,o,n,m,l,k=null
if(a<=0||a>4294967296)throw A.b(new A.bx(k,k,!1,k,k,"max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.c(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.w(Math.pow(256,s))
for(o=a-1,n=(a&o)===0;;){crypto.getRandomValues(J.c7(B.Z.gP(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}},
$ipF:1}
A.eR.prototype={}
A.hM.prototype={
fN(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.b(B.be)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.b(B.cD)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.b(B.ch)
j=B.a.n(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.ie.prototype={}
A.jW.prototype={
iC(a,b,c,d,e){var s,r=e,q=a.a
a.a=B.H
try{s=A.o1("zlib",e,r,new A.jX(this,a,b,e,!1))
return s}finally{a.sd5(q)}},
hd(a,b,c,d){var s,r,q,p,o,n,m,l,k,j="Invalid zlib checksum",i=a.c,h=a.d
h===$&&A.e()
if(i>=h)return!1
A:{s=null
h=a.b
if((h==null?0:h.length-i)<2)return!1
h.toString
r=a.c=i+1
q=h.length
if(!(i>=0&&i<q))return A.a(h,i)
p=h[i]
i=a.c=r+1
if(!(r>=0&&r<q))return A.a(h,r)
o=h[r]
if((p&15)!==8)return!1
if(p>>>4>7)return!1
if(B.a.B(p*256+o,31)!==0)return!1
if((o>>>5&1)!==0){a.ds()
return!1}n=b instanceof A.b5&&b.b===0
h=n?b:null
r=null
q=a.b
i=q==null?0:q.length-i
if(i>=0&&i<8192)i=i<16?64:i*4
else i=r
if(h==null){if(i==null)i=32768
i=new A.b5(new Uint8Array(i),B.m)}else i=h
m=new A.eX(a,i,!0)
m.ej()
l=m.c.aR()
if(n){if(!m.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
k=a.ds()
if(c&&k!==A.lT(l,1))throw A.b(A.kZ(j))
break A}if(!m.f){b.ak(l)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.ak(l)
return!1}k=a.ds()
if(c)if(k!==A.lT(l,1)){b.ak(l)
throw A.b(A.kZ(j))}s=l
break A}if(s!=null)b.ak(s)
return!0}}
A.jX.prototype={
$0(){var s=this
return s.a.hd(s.b,s.c,s.d,s.e)},
$S:18}
A.ih.prototype={}
A.jY.prototype={
iN(a,b,c,d,e){var s=b.a
b.a=B.H
try{this.it(a,b,c,e)}finally{b.sd5(s)}},
it(a,b,c,d){var s,r,q,p,o,n,m,l,k,j
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.K(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.a.B(q+o,31)!==0;)++p
b.K(o)
n=a.c
m=A.u_(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.pi(a,l,6,b,o)
o=m&255
l=m>>>24&255
k=m>>>16&255
j=m>>>8&255
if(b.a===B.H){b.K(l)
b.K(k)
b.K(j)
b.K(o)}else{b.K(o)
b.K(j)
b.K(k)
b.K(l)}}}
A.cT.prototype={
ed(){return"_DeflateFlushMode."+this.b}}
A.hK.prototype={
hG(a,b,c){var s,r,q,p,o,n,m=this
if(c===8)c=9
s=!0
if(c>=9)if(c<=15)s=a>9
if(s)throw A.b(A.E("Invalid Deflate parameters",null))
r=m.hA(a)
if(r==null)return!1
$.bd.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(b!=null&&b>=0){s=b+262
q=9
for(;;){if(!(q<c&&B.a.A(1,q)<=s))break;++q}s=b+2
p=10
for(;;){if(!(p<14&&B.a.A(1,p)<s))break;++p}o=p
c=q}else o=14
m.as=c
s=m.Q=B.a.A(1,c)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.a.A(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.c6=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.oH()
s=m.R8
s.a=m.p2
s.c=$.oG()
s=m.RG
s.a=m.p3
s.c=$.oF()
m.ag=m.af=0
m.by=8
m.ek()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
hi(a){var s,r,q,p,o=this,n=o.x
n===$&&A.e()
if(n!==0)o.cI()
n=o.a
s=n.c
n=n.d
n===$&&A.e()
r=!0
if(s>=n){n=o.k2
n===$&&A.e()
if(n===0)n=a!==B.P&&o.c!==666
else n=r}else n=r
if(n){switch($.bd.a4().e){case 0:q=o.hl(a)
break
case 1:q=o.hj(a)
break
case 2:q=o.hk(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.eH){o.X(2,3)
n=$.kS()
o.bf(256,n)
o.eY()
s=o.by
s===$&&A.e()
r=o.ag
r===$&&A.e()
if(1+s+10-r<9){o.X(2,3)
o.bf(256,n)
o.eY()}o.by=7}else{o.eS(0,0,!1)
if(a===B.eI){n=o.cy
n===$&&A.e()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.e()
s.$flags&2&&A.c(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.cI()}}if(a!==B.J)return 0
return 1},
ek(){var s=this,r=s.p1
r===$&&A.e()
B.D.N(r,0,572,0)
r=s.p2
r===$&&A.e()
B.D.N(r,0,60,0)
r=s.p3
r===$&&A.e()
B.D.N(r,0,38,0)
r=s.p1
r.$flags&2&&A.c(r)
r[512]=1
s.y2=s.c7=s.aF=s.bk=0},
cQ(a,b){var s,r,q,p,o,n,m=this.ry
if(!(b>=0&&b<573))return A.a(m,b)
s=m[b]
r=b<<1>>>0
q=m.$flags|0
p=this.x2
for(;;){o=this.to
o===$&&A.e()
if(!(r<=o))break
if(r<o){o=r+1
if(!(o>=0&&o<573))return A.a(m,o)
o=m[o]
if(!(r>=0&&r<573))return A.a(m,r)
o=A.mz(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.mz(a,s,m[r],p))break
o=m[r]
q&2&&A.c(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.c(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
eG(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
if(1>=h)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}p=(b+1)*2+1
a.$flags&2&&A.c(a)
if(!(p>=0&&p<h))return A.a(a,p)
a[p]=65535
for(p=this.p3,o=0,n=-1,m=0;o<=b;s=k){++o
l=o*2+1
if(!(l<h))return A.a(a,l)
k=a[l];++m
if(m<r&&s===k)continue
else{j=3
if(m<q){p===$&&A.e()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.c(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.e()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.c(p)
p[l]=i+1}p===$&&A.e()
l=p[32]
p.$flags&2&&A.c(p)
p[32]=l+1}else if(m<=10){p===$&&A.e()
l=p[34]
p.$flags&2&&A.c(p)
p[34]=l+1}else{p===$&&A.e()
l=p[36]
p.$flags&2&&A.c(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
h_(){var s,r,q=this,p=q.p1
p===$&&A.e()
s=q.p4.b
s===$&&A.e()
q.eG(p,s)
s=q.p2
s===$&&A.e()
p=q.R8.b
p===$&&A.e()
q.eG(s,p)
q.RG.cw(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.e()
s=$.md()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aF
p===$&&A.e()
q.aF=p+(3*(r+1)+5+5+4)
return r},
ic(a,b,c){var s,r,q,p,o=this
o.X(a-257,5)
s=b-1
o.X(s,5)
o.X(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.e()
p=$.md()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.X(q[p],3)}q=o.p1
q===$&&A.e()
o.eH(q,a-1)
q=o.p2
q===$&&A.e()
o.eH(q,s)},
eH(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
i===$&&A.e()
if(!(m<78))return A.a(i,m)
h=i[m]
if(!(j<78))return A.a(i,j)
g.X(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.e()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.X(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.e()
g.X(m[32]&65535,m[33]&65535)
g.X(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.e()
g.X(m[34]&65535,m[35]&65535)
g.X(n-3,3)}else{m===$&&A.e()
g.X(m[36]&65535,m[37]&65535)
g.X(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
i3(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.e()
r=q.x
r===$&&A.e()
B.d.G(s,r,r+c,a,b)
q.x=q.x+c},
ao(a){var s,r=this.f
r===$&&A.e()
s=this.x
s===$&&A.e()
this.x=s+1
r.$flags&2&&A.c(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bf(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.X(s&65535,b[r]&65535)},
X(a,b){var s,r=this,q=r.ag
q===$&&A.e()
s=r.af
if(q>16-b){s===$&&A.e()
q=r.af=(s|B.a.n(a,q)&65535)>>>0
r.ao(q)
r.ao(A.aH(q,8))
r.af=A.aH(a,16-r.ag)
r.ag=r.ag+(b-16)}else{s===$&&A.e()
r.af=(s|B.a.n(a,q)&65535)>>>0
r.ag=q+b}},
bw(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.e()
s=n.c6
s===$&&A.e()
r=n.y2
r===$&&A.e()
r=s+r*2
s=A.aH(a,8)
m.$flags&2&&A.c(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.c6
m=n.y2
r=r+m*2+1
s.$flags&2&&A.c(s)
q=s.length
if(!(r<q))return A.a(s,r)
s[r]=a
r=n.xr
r===$&&A.e()
r+=m
if(!(r<q))return A.a(s,r)
s[r]=b
n.y2=m+1
if(a===0){m=n.p1
m===$&&A.e()
s=b*2
if(!(s>=0&&s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.c(m)
m[s]=r+1}else{m=n.c7
m===$&&A.e()
n.c7=m+1
m=n.p1
m===$&&A.e()
s=$.mf()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.c(m)
m[s]=r+1
r=n.p2
r===$&&A.e()
s=A.nh(a-1)*2
if(!(s<122))return A.a(r,s)
m=r[s]
r.$flags&2&&A.c(r)
r[s]=m+1}m=n.y2
if((m&8191)===0){s=n.k4
s===$&&A.e()
s=s>2}else s=!1
if(s){p=m*8
m=n.id
m===$&&A.e()
s=n.fr
s===$&&A.e()
for(o=0;o<30;++o){r=n.p2
r===$&&A.e()
q=o*2
if(!(q<122))return A.a(r,q)
q=r[q]
r=$.kR()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aH(p,3)
r=n.c7
r===$&&A.e()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.e()
return m===s-1},
dZ(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.e()
if(j!==0){s=0
do{j=k.f
j===$&&A.e()
r=k.c6
r===$&&A.e()
r+=s*2
q=j.length
if(!(r<q))return A.a(j,r)
p=j[r];++r
if(!(r<q))return A.a(j,r)
o=p<<8&65280|j[r]&255
r=k.xr
r===$&&A.e()
r+=s
if(!(r<q))return A.a(j,r)
n=j[r]&255;++s
if(o===0)k.bf(n,a)
else{j=$.mf()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bf(m+256+1,a)
j=$.me()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.oD()
if(!(m<j.length))return A.a(j,m)
k.X(n-j[m],l)}--o
m=A.nh(o)
k.bf(m,b)
j=$.kR()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.oC()
if(!(m<j.length))return A.a(j,m)
k.X(o-j[m],l)}}}while(s<k.y2)}k.bf(256,a)
if(513>=a.length)return A.a(a,513)
k.by=a[513]},
fB(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.e()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.e()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.e()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aH(o,2)?0:1},
eY(){var s=this,r=s.ag
r===$&&A.e()
if(r===16){r=s.af
r===$&&A.e()
s.ao(r)
s.ao(A.aH(r,8))
s.ag=s.af=0}else if(r>=8){r=s.af
r===$&&A.e()
s.ao(r)
s.af=A.aH(s.af,8)
s.ag=s.ag-8}},
dS(){var s=this,r=s.ag
r===$&&A.e()
if(r>8){r=s.af
r===$&&A.e()
s.ao(r)
s.ao(A.aH(r,8))}else if(r>0){r=s.af
r===$&&A.e()
s.ao(r)}s.ag=s.af=0},
aU(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.e()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.e()
m=r-m
r=n.k4
r===$&&A.e()
if(r>0){if(n.y===2)n.fB()
n.p4.cw(n)
n.R8.cw(n)
q=n.h_()
r=n.aF
r===$&&A.e()
p=A.aH(r+3+7,3)
r=n.bk
r===$&&A.e()
o=A.aH(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.eS(s,m,a)
else if(o===p){n.X(2+(a?1:0),3)
n.dZ($.kS(),$.mg())}else{n.X(4+(a?1:0),3)
m=n.p4.b
m===$&&A.e()
s=n.R8.b
s===$&&A.e()
n.ic(m+1,s+1,q+1)
s=n.p1
s===$&&A.e()
m=n.p2
m===$&&A.e()
n.dZ(s,m)}n.ek()
if(a)n.dS()
n.fr=n.id
n.cI()},
hl(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.e()
s=m-5
s=65535>s?s:65535
for(m=a===B.P;;){r=n.k2
r===$&&A.e()
if(r<=1){n.cG()
r=n.k2
q=r===0
if(q&&m)return 0
if(q)break}q=n.id
q===$&&A.e()
r=n.id=q+r
n.k2=0
q=n.fr
q===$&&A.e()
p=q+s
if(r>=p){n.k2=r-p
n.id=p
n.aU(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.e()
if(r-q>=o-262)n.aU(!1)}m=a===B.J
n.aU(m)
return m?3:1},
eS(a,b,c){var s,r=this
r.X(c?1:0,3)
r.dS()
r.by=8
r.ao(b)
r.ao(A.aH(b,8))
s=(~b>>>0)+65536&65535
r.ao(s)
r.ao(A.aH(s,8))
s=r.ax
s===$&&A.e()
r.i3(s,a,b)},
cG(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
do{s=h.ay
s===$&&A.e()
r=h.k2
r===$&&A.e()
q=h.id
q===$&&A.e()
p=s-r-q
if(p===0&&q===0&&r===0){s=h.Q
s===$&&A.e()
p=s}else{s=h.Q
s===$&&A.e()
if(q>=s+s-262){r=h.ax
r===$&&A.e()
B.d.G(r,0,s,r,s)
s=h.k1
o=h.Q
h.k1=s-o
h.id=h.id-o
s=h.fr
s===$&&A.e()
h.fr=s-o
s=h.cy
s===$&&A.e()
r=h.CW
r===$&&A.e()
q=r.length
n=r.$flags|0
m=s
l=m
do{--m
if(!(m>=0&&m<q))return A.a(r,m)
k=r[m]&65535
s=k>=o?k-o:0
n&2&&A.c(r)
r[m]=s}while(--l,l!==0)
s=h.ch
s===$&&A.e()
r=s.length
q=s.$flags|0
m=o
l=m
do{--m
if(!(m>=0&&m<r))return A.a(s,m)
k=s[m]&65535
n=k>=o?k-o:0
q&2&&A.c(s)
s[m]=n}while(--l,l!==0)
p+=o}}s=g.c
r=g.d
r===$&&A.e()
if(s>=r)return
s=h.ax
s===$&&A.e()
l=h.i4(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.e()
i=B.a.n(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.e()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
hj(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.P,r=$.bd.a,q=0;;){p=h.k2
p===$&&A.e()
if(p<262){h.cG()
p=h.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=h.cx
p===$&&A.e()
o=h.dy
o===$&&A.e()
o=B.a.n(p,o)
p=h.ax
p===$&&A.e()
n=h.id
n===$&&A.e()
m=n+2
if(!(m>=0&&m<p.length))return A.a(p,m)
m=p[m]
p=h.dx
p===$&&A.e()
p=((o^m&255)&p)>>>0
h.cx=p
m=h.CW
m===$&&A.e()
if(!(p<m.length))return A.a(m,p)
o=m[p]
q=o&65535
l=h.ch
l===$&&A.e()
k=h.at
k===$&&A.e()
k=(n&k)>>>0
l.$flags&2&&A.c(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=o
m.$flags&2&&A.c(m)
m[p]=n}if(q!==0){p=h.id
p===$&&A.e()
o=h.Q
o===$&&A.e()
o=(p-q&65535)<=o-262
p=o}else p=!1
if(p){p=h.ok
p===$&&A.e()
if(p!==2)h.fx=h.ep(q)}p=h.fx
p===$&&A.e()
o=h.id
if(p>=3){o===$&&A.e()
j=h.bw(o-h.k1,p-3)
p=h.k2
o=h.fx
p-=o
h.k2=p
n=$.bd.b
if(n===$.bd)A.d(A.hS(r))
if(o<=n.b&&p>=3){p=h.fx=o-1
do{o=h.id=h.id+1
n=h.cx
n===$&&A.e()
m=h.dy
m===$&&A.e()
m=B.a.n(n,m)
n=h.ax
n===$&&A.e()
l=o+2
if(!(l>=0&&l<n.length))return A.a(n,l)
l=n[l]
n=h.dx
n===$&&A.e()
n=((m^l&255)&n)>>>0
h.cx=n
l=h.CW
l===$&&A.e()
if(!(n<l.length))return A.a(l,n)
m=l[n]
q=m&65535
k=h.ch
k===$&&A.e()
i=h.at
i===$&&A.e()
i=(o&i)>>>0
k.$flags&2&&A.c(k)
if(!(i>=0&&i<k.length))return A.a(k,i)
k[i]=m
l.$flags&2&&A.c(l)
l[n]=o}while(p=h.fx=p-1,p!==0)
h.id=o+1}else{p=h.id=h.id+o
h.fx=0
o=h.ax
o===$&&A.e()
n=o.length
if(!(p>=0&&p<n))return A.a(o,p)
m=o[p]&255
h.cx=m
l=h.dy
l===$&&A.e()
l=B.a.n(m,l);++p
if(!(p<n))return A.a(o,p)
p=o[p]
o=h.dx
o===$&&A.e()
h.cx=((l^p&255)&o)>>>0}}else{p=h.ax
p===$&&A.e()
o===$&&A.e()
if(!(o>=0&&o<p.length))return A.a(p,o)
j=h.bw(0,p[o]&255)
h.k2=h.k2-1
h.id=h.id+1}if(j)h.aU(!1)}s=a===B.J
h.aU(s)
return s?3:1},
hk(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(s=a===B.P,r=$.bd.a,q=0;;){p=g.k2
p===$&&A.e()
if(p<262){g.cG()
p=g.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=g.cx
p===$&&A.e()
o=g.dy
o===$&&A.e()
o=B.a.n(p,o)
p=g.ax
p===$&&A.e()
n=g.id
n===$&&A.e()
m=n+2
if(!(m>=0&&m<p.length))return A.a(p,m)
m=p[m]
p=g.dx
p===$&&A.e()
p=((o^m&255)&p)>>>0
g.cx=p
m=g.CW
m===$&&A.e()
if(!(p<m.length))return A.a(m,p)
o=m[p]
q=o&65535
l=g.ch
l===$&&A.e()
k=g.at
k===$&&A.e()
k=(n&k)>>>0
l.$flags&2&&A.c(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=o
m.$flags&2&&A.c(m)
m[p]=n}p=g.fx
p===$&&A.e()
g.k3=p
g.fy=g.k1
g.fx=2
o=!1
if(q!==0){n=$.bd.b
if(n===$.bd)A.d(A.hS(r))
if(p<n.b){p=g.id
p===$&&A.e()
o=g.Q
o===$&&A.e()
o=(p-q&65535)<=o-262
p=o}else p=o}else p=o
o=2
if(p){p=g.ok
p===$&&A.e()
if(p!==2){p=g.ep(q)
g.fx=p}else p=o
n=!1
if(p<=5)if(g.ok!==1){if(p===3){n=g.id
n===$&&A.e()
n=n-g.k1>4096}}else n=!0
if(n){g.fx=2
p=o}}else p=o
o=g.k3
if(o>=3&&p<=o){p=g.id
p===$&&A.e()
j=p+g.k2-3
i=g.bw(p-1-g.fy,o-3)
o=g.k2
p=g.k3
g.k2=o-(p-1)
p=g.k3=p-2
do{o=g.id=g.id+1
if(o<=j){n=g.cx
n===$&&A.e()
m=g.dy
m===$&&A.e()
m=B.a.n(n,m)
n=g.ax
n===$&&A.e()
l=o+2
if(!(l>=0&&l<n.length))return A.a(n,l)
l=n[l]
n=g.dx
n===$&&A.e()
n=((m^l&255)&n)>>>0
g.cx=n
l=g.CW
l===$&&A.e()
if(!(n<l.length))return A.a(l,n)
m=l[n]
q=m&65535
k=g.ch
k===$&&A.e()
h=g.at
h===$&&A.e()
h=(o&h)>>>0
k.$flags&2&&A.c(k)
if(!(h>=0&&h<k.length))return A.a(k,h)
k[h]=m
l.$flags&2&&A.c(l)
l[n]=o}}while(p=g.k3=p-1,p!==0)
g.go=0
g.fx=2
g.id=o+1
if(i)g.aU(!1)}else{p=g.go
p===$&&A.e()
if(p!==0){p=g.ax
p===$&&A.e()
o=g.id
o===$&&A.e();--o
if(!(o>=0&&o<p.length))return A.a(p,o)
if(g.bw(0,p[o]&255))g.aU(!1)
g.id=g.id+1
g.k2=g.k2-1}else{g.go=1
p=g.id
p===$&&A.e()
g.id=p+1
g.k2=g.k2-1}}}s=g.go
s===$&&A.e()
if(s!==0){s=g.ax
s===$&&A.e()
r=g.id
r===$&&A.e();--r
if(!(r>=0&&r<s.length))return A.a(s,r)
g.bw(0,s[r]&255)
g.go=0}s=a===B.J
g.aU(s)
return s?3:1},
ep(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.bd.a4().d,a0=b.id
a0===$&&A.e()
s=b.k3
s===$&&A.e()
r=b.Q
r===$&&A.e()
r-=262
q=a0>r?a0-r:0
p=$.bd.a4().c
r=b.at
r===$&&A.e()
o=b.ax
o===$&&A.e()
n=b.ch
n===$&&A.e()
m=b.id+258
l=a0+s
k=l-1
j=o.length
if(!(k>=0&&k<j))return A.a(o,k)
i=o[k]
if(!(l>=0&&l<j))return A.a(o,l)
h=o[l]
if(b.k3>=$.bd.a4().a)a=a>>>2
l=b.k2
l===$&&A.e()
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
i4(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.e()
s=r>=s}else s=!0
if(s)return 0
q=m.a.dr(c)
p=q.gk(0)
if(p===0)return 0
o=q.fp()
n=o.length
if(p>n)p=n
B.d.I(a,b,b+p,o)
m.e+=p
m.d=A.lU(o,m.d)
return p},
cI(){var s,r=this,q=r.x
q===$&&A.e()
s=r.f
s===$&&A.e()
r.b.aZ(s,q)
s=r.w
s===$&&A.e()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hA(a){switch(a){case 0:return new A.b0(0,0,0,0,0)
case 1:return new A.b0(4,4,8,4,1)
case 2:return new A.b0(4,5,16,8,1)
case 3:return new A.b0(4,6,32,32,1)
case 4:return new A.b0(4,4,16,16,2)
case 5:return new A.b0(8,16,32,32,2)
case 6:return new A.b0(8,16,128,128,2)
case 7:return new A.b0(8,32,128,256,2)
case 8:return new A.b0(32,128,258,1024,2)
case 9:return new A.b0(32,258,258,4096,2)}return null}}
A.b0.prototype={}
A.jC.prototype={
hy(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
a3===$&&A.e()
s=a2.c
s===$&&A.e()
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a4.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.c(s)
s[m]=0}l=a4.ry
k=a4.x1
k===$&&A.e()
if(!(k>=0&&k<573))return A.a(l,k)
j=l[k]*2+1
a3.$flags&2&&A.c(a3)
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
m=o}a3.$flags&2&&A.c(a3)
a3[d]=m
c=a2.b
c===$&&A.e()
if(f>c)continue
if(!(m<16))return A.a(s,m)
c=s[m]
n&2&&A.c(s)
s[m]=c+1
if(f>=p){c=f-p
if(!(c>=0&&c<j))return A.a(q,c)
b=q[c]}else b=0
if(!(e>=0&&e<i))return A.a(a3,e)
a=a3[e]
e=a4.aF
e===$&&A.e()
a4.aF=e+a*(m+b)
if(k){e=a4.bk
e===$&&A.e()
if(!(d<r.length))return A.a(r,d)
a4.bk=e+a*(r[d]+b)}}if(g===0)return
m=o-1
do{a0=m
for(;;){if(!(a0>=0&&a0<16))return A.a(s,a0)
k=s[a0]
if(!(k===0))break;--a0}n&2&&A.c(s)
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
n===$&&A.e()
if(a1>n)continue
n=a1*2
k=n+1
if(!(k>=0&&k<i))return A.a(a3,k)
j=a3[k]
if(j!==m){e=a4.aF
e===$&&A.e()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.aF=e+(m-j)*a3[n]
a3.$flags&2&&A.c(a3)
a3[k]=m}--f}}},
cw(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0===$&&A.e()
s=a.c
s===$&&A.e()
r=s.a
q=s.d
a1.to=0
a1.x1=573
for(s=a0.length,p=a1.ry,o=p.$flags|0,n=a1.x2,m=n.$flags|0,l=a0.$flags|0,k=0,j=-1;k<q;++k){i=k*2
if(!(i<s))return A.a(a0,i)
if(a0[i]!==0){i=++a1.to
o&2&&A.c(p)
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k
m&2&&A.c(n)
if(!(k<573))return A.a(n,k)
n[k]=0
j=k}else{++i
l&2&&A.c(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=0}}for(i=r!=null;h=a1.to,h<2;){++h
a1.to=h
if(j<2){++j
g=j}else g=0
o&2&&A.c(p)
if(!(h>=0))return A.a(p,h)
p[h]=g
h=g*2
l&2&&A.c(a0)
if(!(h>=0&&h<s))return A.a(a0,h)
a0[h]=1
m&2&&A.c(n)
if(!(g>=0))return A.a(n,g)
n[g]=0
f=a1.aF
f===$&&A.e()
a1.aF=f-1
if(i){f=a1.bk
f===$&&A.e();++h
if(!(h<r.length))return A.a(r,h)
a1.bk=f-r[h]}}a.b=j
for(k=B.a.p(h,2);k>=1;--k)a1.cQ(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.c(p)
p[1]=i
a1.cQ(a0,1)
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
l&2&&A.c(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=f+c
if(!(k>=0&&k<573))return A.a(n,k)
c=n[k]
if(!(e>=0&&e<573))return A.a(n,e)
f=n[e]
i=c>f?c:f
m&2&&A.c(n)
if(!(g<573))return A.a(n,g)
n[g]=i+1;++h;++d
if(!(d<s))return A.a(a0,d)
a0[d]=g
if(!(h<s))return A.a(a0,h)
a0[h]=g
b=g+1
p[1]=g
a1.cQ(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hy(a1)
A.qk(a0,j,a1.rx)}}
A.jM.prototype={}
A.eX.prototype={
gaD(){var s=this.a
if(s==null)return s
s.d===$&&A.e()
return s},
ej(){var s,r,q,p=this
p.w=p.r=0
if(p.gaD()==null)return
s=p.c
if(!(s instanceof A.b5)){p.d=s
p.c=A.dL(B.m,32768)}try{for(;;){r=p.gaD()
q=r.c
r=r.d
r===$&&A.e()
if(!(q<r))break
if(!p.hO())return
p.eb(32768)}}finally{p.eb(0)
p.c=s
p.d=null}},
eb(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.bl.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.aR()
o.ak(A.z(q,0,r))
p=A.dL(B.m,2097152)
p.ak(A.z(q,r,null))
this.c=p},
hO(){var s,r,q,p=this,o=p.gaD()
if(o!=null){s=o.c
r=o.d
r===$&&A.e()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.ap(3)
s=(q&1)===0
switch(B.a.m(q,1)){case 0:if(p.hV()===-1)return!1
break
case 1:if(p.e3($.om(),$.ol())===-1)return!1
break
case 2:if(p.hS()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
ap(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.w,s<a){s=o.gaD()
r=s.c
s=s.d
s===$&&A.e()
if(r>=s)return-1
s=o.gaD()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.r
r=o.w
o.r=(s|B.a.n(q,r))>>>0
o.w=r+8}r=o.r
p=B.a.A(1,a)
o.r=B.a.b1(r,a)
o.w=s-a
return(r&p-1)>>>0},
cS(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.e()
s=a.b
while(m.w<s){r=m.gaD()
q=r.c
r=r.d
r===$&&A.e()
if(q>=r)break
r=m.gaD()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.r
q=m.w
m.r=(r|B.a.n(p,q))>>>0
m.w=q+8}r=m.r
q=(r&B.a.n(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.w)return-1
m.r=B.a.b1(r,n)
m.w-=n
return o&65535},
hV(){var s,r,q=this
q.w=q.r=0
s=q.ap(16)
if(s!==(q.ap(16)^65535)>>>0)return-1
if(s>q.gaD().gk(0))return-1
r=q.gaD().dr(s)
q.c.bG(r)
return 0},
hS(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.ap(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.ap(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.ap(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.ap(3)
if(o===-1)return-1
n=B.au[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.eN(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.c7(B.d.gP(l),0,f)
j=J.c7(B.d.gP(l),f,s)
if(g.hF(n,m,l)===-1)return-1
i=g.eM(k)
n=i==null
h=n?null:g.eM(j)
if(n||h==null)return-1
return g.e3(i,h)},
eN(a,b){var s,r
t.L.a(a)
try{s=A.l4(a,b)
return s}catch(r){if(A.ae(r) instanceof A.h)throw r
else throw r}},
eM(a){return this.eN(a,!1)},
e3(a,b){var s,r,q,p,o,n,m,l,k,j=this
for(;;){s=j.cS(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){j.c.K(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.aw,r)
q=j.ap(B.aw[r])
if(q<0)return-1
if(!(r<29))return A.a(B.av,r)
p=B.av[r]
o=j.cS(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.X,o)
n=j.ap(B.X[o])
if(n<0)return-1
m=B.e9[o]+n
if(m>=1){l=j.c
l=m>l.gk(l)}else l=!0
if(l)return-1
j.c.bF(m,p+q)}while(p=j.w,p>=8){j.w=p-8
p=j.gaD()
l=p.c
if(1>=l)p.c=0
else{k=p.d
k===$&&A.e()
if(1<=l-k)p.c=k
else p.c=l-1}}return 0},
hF(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.cS(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.ap(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.ap(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.ap(7)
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
A.id.prototype={
da(a,b,c){var s,r=null
t.L.a(a)
s=A.dL(B.m,b<32768?b:r)
this.iD(A.dt(a,B.m,r,r),s,b,!1,r,!0)
return s.aR()},
iD(a,b,c,d,e,f){return A.nZ(b,c,new A.ig(a,!0,!1,e))}}
A.ig.prototype={
$1(a){var s=this
return B.aW.iC(s.a,a,s.c,s.d,s.b)},
$S:19}
A.dW.prototype={
gf9(){var s=this
return!s.r&&s.c===s.e&&s.b===s.w},
cl(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(c<=0||b<0||b+c>a.length)return!1
s=b+c
r=s-1
q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
p=a[r]
if(p===0)return!1
r=A.j(a,0,null)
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
n=(n<<8|a[s])>>>0}k.a=B.a.A(n,4-c<<3>>>0)
k.w=c<<3>>>0}if(p>=16){m=p>>>4
l=4}else{m=p
l=0}if(m>=4){m=m>>>2
l+=2}k.b=8-(m>=2?l+1:l)
return!0},
j5(a){return B.a.ad(B.a.n(this.a,this.b),32-a)},
cc(a){var s
if(a===0)return 0
s=this.j5(a)
this.b+=a
return s},
dt(){var s,r,q=this,p=q.b,o=q.w
if(p>o){q.r=!0
q.b=o
return}o=q.c
s=q.e
if(o===s)return
r=o-B.a.m(p,3)
if(r<s){q.b=p-(o-s<<3>>>0)
q.c=s
p=s}else{q.c=r
q.b=p&7
p=r}q.a=q.d.getUint32(p,!0)}}
A.fC.prototype={
d4(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=B.a.A(1,a9),a4=$.mm()
if(!(a6<3))return A.a(a4,a6)
s=a4[a6]
r=$.mn()[a6]
q=$.mi()
a4=a2.e
p=a2.f
A.m1(a7,a8,a3,a4,p)
for(o=p.$flags|0,n=a2.x,m=n.$flags|0,l=a2.y,k=l.$flags|0,j=a2.z,i=r.length,h=j.$flags|0,g=a2.Q,f=s.length,e=g.$flags|0,d=0;d<a3;++d){if(!(d<512))return A.a(a4,d)
c=a4[d]
if(!(c<53))return A.a(p,c)
b=p[c]
o&2&&A.c(p)
p[c]=b+1
if(!(b>=0&&b<2048))return A.a(q,b)
a=a9-q[b]
a0=a5+d
a1=B.a.n(b,a)
m&2&&A.c(n)
if(!(a0<1440))return A.a(n,a0)
n[a0]=a5+a1-a3
k&2&&A.c(l)
l[a0]=a
if(!(c<i))return A.a(r,c)
a1=r[c]
h&2&&A.c(j)
j[a0]=a1
if(!(c<f))return A.a(s,c)
a1=s[c]
e&2&&A.c(g)
g[a0]=a1}},
aL(){var s=this,r=s.at,q=B.a.m(r,3),p=s.as,o=p-q,n=s.ay
if(o<n){s.at=r-(p-n<<3>>>0)
s.as=n
r=n}else{s.as=o
s.at=r&7
r=o}s.ax=s.ch.getUint32(r,!0)},
aq(a){var s,r,q
if(a===0)return 0
s=this.ax
r=this.at
q=B.a.ad(B.a.n(s,r),32-a)
this.at=r+a
return q},
ik(a){var s,r=this
if(a<=24)return r.aq(a)
s=r.aq(a-24)
r.aL()
return s*16777216+r.aq(24)},
fm(b6,b7,b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4="Sequences ran past the block",a5=a3.x,a6=a3.y,a7=a3.z,a8=a3.Q,a9=A.j(c1.c,0,null),b0=c1.r,b1=c0.c,b2=c1.e+c4,b3=b2+64,b4=b8+b9,b5=b4-1
if(!(b5>=0&&b5<b6.length))return A.a(b6,b5)
s=b6[b5]
if(s===0)throw A.b(A.ar("Bitstream ends in a zero byte"))
if(b9>=4){a3.ay=b8
r=32}else{a3.ay=b4-4
r=b9<<3>>>0}a3.ch=b7
b4-=4
a3.as=b4
a3.ax=b7.getUint32(b4,!0)
a3.at=8-(B.a.gC(s)-1)
b4=a3.a
b5=a3.b
q=b4[0]+a3.aq(b5[0])
a3.aL()
p=b4[1]+a3.aq(b5[1])
a3.aL()
o=b4[2]+a3.aq(b5[2])
n=c2[0]
m=c2[1]
l=c2[2]
k=c1.e
for(b4=a9.$flags|0,b5=b0!==0,j=c3,i=b3;j>0;--j){a3.aL()
if(!(p>=0&&p<1440))return A.a(a8,p)
h=a8[p]+a3.ik(a7[p])
a3.aL()
if(!(o>=0&&o<1440))return A.a(a8,o)
g=a8[o]+a3.aq(a7[o])
a3.aL()
if(!(q>=0&&q<1440))return A.a(a8,q)
f=a8[q]+a3.aq(a7[q])
if(j!==1){a3.aL()
q=a5[q]+a3.aq(a6[q])
a3.aL()
o=a5[o]+a3.aq(a6[o])
a3.aL()
p=a5[p]+a3.aq(a6[p])}if(h>3){e=h-3
l=m
m=n
n=e}else{d=f===0?h+1:h
if(d===1)e=n
else{if(d===2){e=m
c=e}else{if(d===3){e=l
c=e}else{e=n-1
if(e===0)throw A.b(A.ar("Repeat offset underflows"))
c=e}l=m}m=n
n=c}}b=k+f
a=b+g
if(a>b2)throw A.b(A.ar(a4))
A.n6(a9,k,i,f)
i+=f
a0=b-e
if(a0<0){a0+=b0
if(!b5||a0<=b)throw A.b(A.ar("Match offset "+e+" reaches before the start of the output"))
k=A.q3(c1.c,b,a0,g,b0)
continue}if(e>=8){A.n6(a9,b,a0,g)
k=a}else for(k=b;k<a;a0=a1,k=b){b=k+1
a1=a0+1
a2=a9.getUint8(a0)
b4&2&&A.c(a9,9)
a9.setUint8(k,a2)}}if(k>b2||i>b3+b1)throw A.b(A.ar(a4))
if(a3.as!==a3.ay||a3.at!==r)throw A.b(A.ar("Sequence bitstream was not fully consumed"))
b4=k+(b3+b1-i)
if(b4>b2)throw A.b(A.ar("Block output is larger than a block"))
b5=c1.c
B.d.G(b5,k,b4,b5,i)
c2.$flags&2&&A.c(c2)
if(0>=3)return A.a(c2,0)
c2[0]=n
if(1>=3)return A.a(c2,1)
c2[1]=m
if(2>=3)return A.a(c2,2)
c2[2]=l
return b4}}
A.dX.prototype={
M(a,b,c){this.d2(c>=32?b:(b&B.a.n(1,c)-1)>>>0,c)
return},
d2(a,b){var s=this,r=s.d&63
if(r>=32)s.c=(s.c|A.m3(a,r-32))>>>0
else{s.b=(s.b|A.m3(a,r))>>>0
if(r>0)s.c=(s.c|B.a.ad(a,32-r))>>>0}s.d+=b
return},
W(){var s,r=this,q=B.a.m(r.d,3),p=r.a,o=r.e,n=r.b
p.$flags&2&&A.c(p,11)
p.setUint32(o,n,!0)
p.setUint32(r.e+4,r.c,!0)
r.e+=q
r.d&=7
s=q<<3&63
if(s>=32){r.b=B.a.ad(r.c,s-32)
r.c=0}else if(s>0){r.b=(B.a.bg(r.b,s)|A.m3(r.c,32-s))>>>0
r.c=B.a.bg(r.c,s)}return},
a8(){var s,r=this
r.d2(1,1)
r.W()
s=r.e
return s+(r.d>0?1:0)}}
A.io.prototype={
j(a){return"ZstdBlockException: "+this.a}}
A.il.prototype={
d9(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=b+3
if(l>c)A.qT()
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
if(n>f)A.qV(n)
switch(o>>>1&3){case 0:if(l+n>c)A.rV()
d.aP(n)
m=d.e
s=m+n
B.d.G(d.c,m,s,a,l)
d.e=s
return 3+n
case 1:if(l>=c)A.t6()
d.aP(n)
m=d.e
r=d.c
q=m+n
if(!(l>=0&&l<s))return A.a(a,l)
B.d.N(r,m,q,a[l])
d.e=q
return 4
case 2:s=l+n
if(s>c)A.r2()
d.aP(f*2+128)
r=this.a
this.b.iz(a,l+r.d9(a,l,s,f,d.c,d.e+f+64),s,r,d,e,f)
return 3+n
default:A.t5()}}}
A.im.prototype={
j9(a,b,c,d){var s,r,q,p=this,o=null,n=p.b
n.p4=c
n.j8(a,b,c)
s=p.r
if(s!=null)s.iS(a,b,c)
s=p.d
s.dk(d)
if(d.e){r=p.a
r.j_(d.r,d.f.b)
q=n.k4
q.cx=r.e?r.a:o
n=s.x
q.cy=n.e?n.a:o
n=s.y
q.db=n.e?n.a:o
n=s.z
q.dx=n.e?n.a:o}},
f5(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.at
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
if(n!=null&&m!=null){n.fv(a2,A.j(a2,0,null),a3,a4,m)
a0.b.p1=m}else if(l!=null)a0.b.p1=l
k=a0.b
j=a0.c
j.r=j.e=0
k.rx=!1
i=k.p2
if(i<a5)i=k.p2=a5
if(a3>i+384){h=a3-i-384
k.p2=a3-(h<192?h:192)}g=A.j(a2,0,null)
i=k.p4
f=i>a5
k.RG=f
e=k.a
d=e.a
if(d===5){if(e.r>=3&&k.k4.f===0&&!f&&a3===i){i=k.fx
f=a8[0]
i.$flags&2&&A.c(i)
i[0]=f
i[1]=a8[1]
i[2]=a8[2]
k.eu(a2,g,a3,a4,a5,j,i)
j.r=j.e=0
k.ab()}k.eu(a2,g,a3,a4,a5,j,a8)}else if(d===0)if(k.eA(a4,a5))k.hU(a2,g,a3,a4,a5,j,a8)
else k.hT(a2,g,a3,a4,a5,j,a8)
else if(d===1)if(k.eA(a4,a5))k.hR(a2,g,a3,a4,a5,j,a8)
else k.hQ(a2,g,a3,a4,a5,j,a8)
else k.hP(a2,g,a3,a4,a5,j,a8,d===4)
if(l!=null)l.fD(s)
if(a0.x){c=a0.e.iF(a0.f,j,a0.a,a0.d)
if(c>0){a0.ir(a2,a3,s,a6,a7,a8,a1,c,q,p,o)
return}}b=j.e
a=a0.dW(a2,a3,s,0,j.r,0,b,a1)
if(a===1){a8.$flags&2&&A.c(a8)
a8[0]=q
a8[1]=p
a8[2]=o
A.dY(a6,a7,1,s)
if(!(a3>=0&&a3<a2.length))return A.a(a2,a3)
a6.K(a2[a3])
return}if(a>0){A.dY(a6,a7,2,a)
a6.ak(A.z(a0.f,0,a))
a0.d.ar()
a0.a.ar()
return}a8.$flags&2&&A.c(a8)
a8[0]=q
a8[1]=p
a8[2]=o}A.dY(a6,a7,0,s)
if(r)a6.ak(A.z(a2,a3,a4))},
ir(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=a3.y
a4.$flags&2&&A.c(a4)
a4[0]=b3
a4[1]=b4
a4[2]=b5
s=a3.z
B.j.aA(s,0,a4)
for(r=a3.Q,q=a3.c,p=a3.e.a,o=a5.length,n=a3.f,m=a3.d,l=m.x,k=m.y,m=m.z,j=a3.a,i=a6,h=0,g=0,f=0;f<=b2;++f,g=e){if(!(f<198))return A.a(p,f)
e=p[f]
d=q.c9(0,g)
c=q.c9(g,e)
b=e===q.r?q.e:d+c
a=c+q.j2(g,e)
h+=a
a0=f===b2
if(a0)a+=a7-h
B.j.aA(r,0,a4)
A.ux(a4,s,q,g,e)
a1=a3.dW(a5,i,a,g,e,d,b,b1)
a2=a0&&a9
if(a1>1){A.dY(a8,a2,2,a1)
a8.ak(A.z(n,0,a1))
l.ar()
k.ar()
m.ar()
j.ar()}else{if(a1===1){A.dY(a8,a2,1,a)
if(!(i>=0&&i<o))return A.a(a5,i)
a8.K(a5[i])}else{A.dY(a8,a2,0,a)
a8.ak(A.z(a5,i,i+a))}B.j.aA(a4,0,r)}i+=a}s=a4[0]
b0.$flags&2&&A.c(b0)
if(0>=3)return A.a(b0,0)
b0[0]=s
s=a4[1]
if(1>=3)return A.a(b0,1)
b0[1]=s
a4=a4[2]
if(2>=3)return A.a(b0,2)
b0[2]=a4},
dW(a,b,c,d,e,f,g,h){var s=this,r=e-d,q=r===0||B.a.U(g-f,r)>=20,p=s.f,o=s.c,n=s.a.iJ(p,0,o.a,f,g,q),m=n+s.d.iI(p,n,o,d,e)
if(m>=c-(B.a.m(c,s.as)+2))m=0
if(!h&&m<25&&c>1&&A.pQ(a,b,b+c))return 1
return m}}
A.ip.prototype={
fC(a,b,c,d,e,f){var s,r,q=c<d?c:d
if(q<131072||f<3)return q
s=e.a
if(!(s<6))return A.a(B.ap,s)
r=B.ap[s]
if(s===3&&e.r>1)r=3
return r===0?this.hx(a,b,q):this.h1(a,b,q,r-1)},
hx(a,b,c){var s,r,q,p,o,n,m=this,l=m.a
m.bs(a,b,512,l,1,8)
m.d=512
s=m.b
m.bs(a,b+c-512,512,s,1,8)
m.e=512
if(!m.e7(0,8))return c
r=B.a.m(c,1)
q=m.c
m.bs(a,b+r-256,512,q,1,8)
p=m.cz(l,m.d,q,512,8)
o=m.cz(s,m.e,q,512,8)
n=p-o
if((n<0?-n:n)<87381)return r
return p>o?B.a.m(c,2):c-B.a.m(c,2)},
h1(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(!(d>=0&&d<4))return A.a(B.an,d)
s=B.an[d]
r=B.dy[d]
q=f.a
f.bs(a,b,8191,q,s,r)
p=B.a.U(8191,s)
f.d=p
for(o=c-8192,n=f.b,m=q.$flags|0,l=3,k=8192;k<=o;k+=8192){f.bs(a,b+k,8191,n,s,r)
f.e=p
if(f.e7(l,r))return k
for(j=B.a.A(1,r),i=0;i<j;++i){if(!(i<1024))return A.a(q,i)
h=q[i]
g=n[i]
m&2&&A.c(q)
q[i]=h+g}f.d=f.d+f.e
if(l>0)--l}return c},
bs(a,b,c,d,e,f){var s,r,q,p,o,n
B.j.N(d,0,B.a.A(1,f),0)
if(f===8){for(s=a.length,r=d.$flags|0,q=0;q<c;q+=e){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
p=a[p]
if(!(p<1024))return A.a(d,p)
o=d[p]
r&2&&A.c(d)
if(!(p<1024))return A.a(d,p)
d[p]=o+1}return}n=32-f
for(s=a.length,r=d.$flags|0,q=0;q<c;q+=e){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
o=a[p];++p
if(!(p<s))return A.a(a,p)
p=B.a.ad(((o|a[p]<<8)>>>0)*2654435769>>>0,n)
if(!(p<1024))return A.a(d,p)
o=d[p]
r&2&&A.c(d)
if(!(p<1024))return A.a(d,p)
d[p]=o+1}},
e7(a,b){var s=this
return s.cz(s.a,s.d,s.b,s.e,b)>=B.a.p(s.d*s.e*(14+a),16)},
cz(a,b,c,d,e){var s,r,q,p
for(s=B.a.A(1,e),r=0,q=0;q<s;++q){if(!(q<1024))return A.a(a,q)
p=a[q]*d-c[q]*b
r+=p<0?-p:p}return r}}
A.lk.prototype={}
A.ix.prototype={
j(a){return"ZstdFrameException: "+this.a}}
A.iy.prototype={}
A.iv.prototype={
iA(a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.a,a0=a.a
a0.w=!1
a0.c=0
s=a.b
r=s.c
r.$flags&2&&A.c(r)
r[0]=0
r[1]=0
r[2]=0
a.c=!1
r=a7==null
if(!r&&a7.e){q=a0.d
p=a7.f
B.D.aA(q.a,0,p.a)
q.b=p.b
a0.w=!0
s.dk(a7)}a0=b.b
s=r?null:a7.d
B.j.aA(a0,0,s==null?$.mj():s)
o=a5.e
if(o)b.c.ab()
n=a5.b
s=n<131072
m=s?n:131072
l=(s?n:131072)*2+128
a4.x=l
k=a4.gk(0)
for(j=a5.c,s=b.c,i=a4.b,r=j!=null,q=i!=null,h=a2;;){a4.aP(l)
g=a4.e
h+=a.d9(a1,h,a3,a4,a0,m)
if(o)s.aj(a4.c,g,a4.e-g)
p=a4.f
f=a4.e
e=a4.w
d=p+f-e-k
if(r&&d>j){a4.e=g
if(r&&d!==j)A.d(A.aD("Frame produced "+d+" bytes against the "+A.B(j)+" it declared"))
p=g}else p=f
if(a4.z){g=a4.y
g=g>e?g:e
if(q&&p>g)a4.cH(i,g,p)
a4.y=a4.e}if(a.c)break}A.pU(a4.gk(0)-k,a5)
if(o){c=h+4
if(c>a3)throw A.b(A.aD("Content checksum is truncated"))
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
a=s.bd().b
if(a!==(a0|r<<8|q<<16|p<<24)>>>0)A.d(A.kZ("Content checksum does not match"))
h=c}return h-a2}}
A.iw.prototype={
iO(a,b,c,d,e,f){var s=a.jl(b)
if(s!=null){this.eT(null,s,0,b,c,!0,e,f)
return}this.eT(a,null,0,b,c,!0,e,f)},
eT(c5,c6,c7,c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=null,c1=d1==null,c2=!c1&&d1.c>=8&&!B.d.gS(d1.b)?d1:c0,c3=c2==null,c4=c3?c0:c2.b.length
if(c4==null)c4=0
c1=c1?c0:d1.c
s=A.uw(d2,c8+(c1==null?0:c1))
c1=s.b
r=B.a.A(1,c1)
q=c8<=r
p=q?c8:r
o=c9.b
n=c3?c0:c2.a
A.pV(c9,c8,q,!0,c1,n==null?0:n)
c1=this.a
c1.ab()
if(c6!=null)c1.aj(c6,c7,c8)
m=p<131072?p:131072
l=A.pP(m,s)
n=l.b
k=n.gfF()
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
if(!c3)B.d.I(b,0,c4,c2.b)
if(d)B.d.G(b,c4,c4+c8,c6,c7)
a=c4
a0=b}else{a=c7
a0=c6}a1=a-c4
d=this.b
a2=c3?c0:c2.d
B.j.aA(d,0,a2==null?$.mj():a2)
if(!c3)l.j9(a0,a1,a,c2)
if(c8===0)l.f5(a0,a,a,a1,c9,!0,d)
a3=e?a:a+c8
a4=e?0:c8
for(c3=this.c,e=a0.length,a2=l.r,a5=0,a6=0;a6<c8;a=b6){if(a3-a<m&&a4<c8){if(a3===e){a7=a>r?a-r:0
a7-=B.a.B(a7,k)
a3-=a7
B.d.G(a0,0,a3,a0,a7)
a-=a7
a1=a1>a7?a1-a7:0
if(n.a.a>=4){A.n2(j,a7)
A.n2(i,a7)}else{A.iQ(j,a7)
A.iQ(i,a7)}A.iQ(h,a7)
A.iQ(g,a7)
a8=n.p2
n.p2=a8>a7?a8-a7:0
a8=n.CW
n.CW=a8>a7?a8-a7:0
a8=n.p4
n.p4=a8>a7?a8-a7:0
a8=n.R8
n.R8=a8>a7?a8-a7:0
if(a2!=null)a2.fE(a7)}a9=e-a3
b0=c8-a4
if(a9>b0)a9=b0
for(b1=0;b1<a9;){b2=c5.jc(a0,a3+b1,a9-b1)
if(b2<=0)throw A.b(A.hD("zstd: the input ended "+a9+" bytes early"))
b1+=b2}c1.aj(a0,a3,a9)
a3+=a9
a4+=a9}b3=c3.fC(a0,a,c8-a6,m,s,a5)
a8=n.R8
b4=(a8!==0&&a+b3-a8>r?n.R8=0:a8)!==0?a1:a-r
b5=c9.b
b6=a+b3
a8=b4>a1?b4:a1
a6+=b3
l.f5(a0,a,b6,a8,c9,a6===c8,d)
a8=c9.b
a5+=b3-(a8-b5)
if(a6===b3&&a6<c8){b7=c8+B.a.m(c8,7)+64
b8=a8-o
a9=b8+B.a.U(b8*(c8-a6),a6)
a9+=B.a.m(a9,3)
c9.aP(o+(a9<b7?a9:b7))}}b9=c1.bd().b
c9.K(b9&255)
c9.K(b9>>>8&255)
c9.K(b9>>>16&255)
c9.K(b9>>>24&255)}}
A.iD.prototype={}
A.iA.prototype={}
A.iC.prototype={
j(a){return"ZstdFseException: "+this.a}}
A.iB.prototype={
j(a){return"ZstdFseEncoderException: "+this.a}}
A.iz.prototype={
bj(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=B.a.n(1,a3)
a.c=a3
a.d=a2
a6.$flags&2&&A.c(a6)
s=a6.length
if(0>=s)return A.a(a6,0)
a6[0]=0
for(r=a2+1,q=a6.$flags|0,p=a1.length,o=1;o<=r;++o){n=o-1
if(!(n<p))return A.a(a1,n)
m=a1[n]
if(!(n<s))return A.a(a6,n)
n=a6[n]
l=m===-1?1:m
q&2&&A.c(a6)
if(!(o<s))return A.a(a6,o)
a6[o]=n+l}A.m1(a1,a2,a0,a4,a5)
for(r=a4.length,q=a.a,n=a6.$flags|0,l=q.$flags|0,k=0;k<a0;++k){if(!(k<r))return A.a(a4,k)
j=a4[k]
if(!(j<s))return A.a(a6,j)
i=a6[j]
n&2&&A.c(a6)
a6[j]=i+1
l&2&&A.c(q)
if(!(i>=0&&i<q.length))return A.a(q,i)
q[i]=a0+k}for(h=a.b,s=h.$flags|0,g=(a3<<16>>>0)-a0,f=(a3+1<<16>>>0)-a0,e=0,o=0;o<=a2;++o){if(!(o<p))return A.a(a1,o)
m=a1[o]
if(m===0){d=f
c=0}else if(m===-1||m===1){c=e-1;++e
d=g}else{b=a3-(B.a.gC(m-1)-1)
d=(b<<16>>>0)-B.a.n(m,b)
c=e-m
e+=m}r=o*2
s&2&&A.c(h)
q=h.length
if(!(r<q))return A.a(h,r)
h[r]=d;++r
if(!(r<q))return A.a(h,r)
h[r]=c}},
b6(a){var s,r,q,p,o=this.b,n=a*2,m=o.length
if(!(n>=0&&n<m))return A.a(o,n)
s=o[n]
r=B.a.m(s+32768,16)
q=this.a
p=B.a.m((r<<16>>>0)-s,r);++n
if(!(n<m))return A.a(o,n)
n=p+o[n]
if(!(n>=0&&n<q.length))return A.a(q,n)
return q[n]},
aE(a,b,c){var s,r,q,p=this.b,o=c*2,n=p.length
if(!(o>=0&&o<n))return A.a(p,o)
s=B.a.m(b+p[o],16)&63
a.M(0,b,s)
r=this.a
q=B.a.b1(b,s);++o
if(!(o<n))return A.a(p,o)
o=q+p[o]
if(!(o>=0&&o<r.length))return A.a(r,o)
return r[o]}}
A.iI.prototype={}
A.iG.prototype={
j(a){return"ZstdHuffmanException: "+this.a}}
A.iH.prototype={}
A.iF.prototype={
j(a){return"ZstdHuffmanEncoderException: "+this.a}}
A.iE.prototype={
f_(a,b){var s,r,q,p,o,n,m,l,k=this
k.r=0
for(s=0,r=0;r<256;++r)if(a[r]!==0){++s
k.r=r}if(s<2)return!1
if(k.c)q=k.ia(a,s)
else{p=B.a.gC(b-1)-1-1
q=p>=0&&p<11?p:11
o=B.a.gC(b)-1+1
n=B.a.gC(k.r)-1+2
m=o<n?o:n
if(m>q)q=m
if(q<5)q=5}k.eK(a)
l=s-1
k.f=k.eo(l,q,k.dT(l))
k.dP(l)
return!0},
ia(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=B.a.gC(b)-1+1
for(s=g.b,r=b-1,q=g.d,p=f,o=4611686018427388e3,n=11;p<=11;++p){g.eK(a)
m=g.eo(r,p,g.dT(r))
if(m<p&&p>f)break
g.f=m
g.dP(r)
l=g.dA(q,0)
if(l<0)continue
for(k=g.r,j=0,i=0;i<=k;++i){if(!(i<256))return A.a(s,i)
j+=s[i]*a[i]}h=B.a.m(j,3)+l
if(h>o+1)break
if(h<o){n=p
o=h}}return n},
eK(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.Q
B.j.N(e,0,192,0)
for(s=0;s<=f.r;++s){if(!(s<256))return A.a(a,s)
r=a[s]
if(r!==0){q=r<165?r:A.d5(r)+158
if(!(q>=0&&q<192))return A.a(e,q)
p=e[q]
e.$flags&2&&A.c(e)
e[q]=p+1}}for(q=e.$flags|0,p=f.as,o=p.$flags|0,n=191;n>0;n=l){m=e[n]
l=n-1
k=e[l]
q&2&&A.c(e)
e[l]=k+m
o&2&&A.c(p)
p[n]=m}for(q=f.w,k=q.$flags|0,j=f.z,i=j.$flags|0,s=0;s<=f.r;++s){if(!(s<256))return A.a(a,s)
r=a[s]
if(r!==0){h=(r<165?r:A.d5(r)+158)+1
if(!(h>=0&&h<192))return A.a(p,h)
g=p[h]
o&2&&A.c(p)
p[h]=g+1
k&2&&A.c(q)
if(!(g<514))return A.a(q,g)
q[g]=r
i&2&&A.c(j)
j[g]=s}}for(n=165;n<191;++n){q=p[n]
o=e[n]
if(q-o>1)f.cR(o,q-1)}},
cR(a,b){var s,r,q,p,o,n=this
if(b-a<8){n.hJ(a,b)
return}for(s=b,r=a;r<s;){q=n.hW(r,s)
p=q-1
o=q+1
if(q-r<s-q){n.cR(r,p)
r=o}else{n.cR(o,s)
s=p}}},
hJ(a,b){var s,r,q,p,o,n,m,l,k,j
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
q&2&&A.c(r)
if(!(l>=0))return A.a(r,l)
r[l]=k
k=p[j]
o&2&&A.c(p)
p[l]=k
l=j}q&2&&A.c(r)
if(!(l>=0))return A.a(r,l)
r[l]=n
o&2&&A.c(p)
p[l]=m}},
hW(a,b){var s,r,q,p=this.w
if(!(b>=0&&b<514))return A.a(p,b)
s=p[b]
r=a-1
for(q=a;q<b;++q){if(!(q>=0))return A.a(p,q)
if(p[q]>s){++r
this.eL(r,q)}}p=r+1
this.eL(p,b)
return p},
eL(a,b){var s,r,q,p,o=this.w
if(!(a>=0&&a<514))return A.a(o,a)
s=o[a]
r=this.z
q=r[a]
if(!(b>=0&&b<514))return A.a(o,b)
p=o[b]
o.$flags&2&&A.c(o)
o[a]=p
p=r[b]
r.$flags&2&&A.c(r)
r[a]=p
o[b]=s
r[b]=q},
dT(a){var s,r,q,p,o,n,m,l,k,j=257+a-1,i=this.w
if(!(a>=0&&a<514))return A.a(i,a)
s=i[a]
r=a-1
if(!(r>=0))return A.a(i,r)
q=i[r]
i.$flags&2&&A.c(i)
i[257]=s+q
q=this.x
q.$flags&2&&A.c(q)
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
i.$flags&2&&A.c(i)
if(!(j>=0&&j<514))return A.a(i,j)
i[j]=0
for(o=j-1;o>=257;--o){s=q[o]
if(!(s<514))return A.a(i,s)
i[o]=i[s]+1}for(o=0;o<=a;++o){s=q[o]
if(!(s<514))return A.a(i,s)
i[o]=i[s]+1}return j},
eo(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this.y
if(!(a0>=0&&a0<514))return A.a(a,a0)
s=a[a0]
if(s<=a1)return s
r=s-a1
q=B.a.n(1,r)
p=a.$flags|0
o=a0
n=0
for(;;){if(!(o>=0))return A.a(a,o)
m=a[o]
if(!(m>a1))break
n+=q-B.a.n(1,s-m)
p&2&&A.c(a)
a[o]=a1;--o}for(;;){if(!(o>=0&&a[o]===a1))break;--o}n=B.a.al(n,r)
for(r=this.at,m=r.$flags|0,l=0;l<14;++l){m&2&&A.c(r)
r[l]=4294967295}for(k=o,j=a1;k>=0;--k){i=a[k]
if(i>=j)continue
h=a1-i
m&2&&A.c(r)
if(!(h>=0&&h<14))return A.a(r,h)
r[h]=k
j=i}for(h=this.w;n>0;){g=B.a.gC(n)-1+1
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
if(!c)break;++g}if(g>=14)throw A.b(new A.iF("No rank left to widen",null,null))
c=g-1
n-=B.a.n(1,c)
if(!(g>=0))return A.a(r,g)
k=r[g]
if(!(k>=0&&k<514))return A.a(a,k)
b=a[k]
p&2&&A.c(a)
a[k]=b+1
if(!(c>=0))return A.a(r,c)
if(r[c]===4294967295){m&2&&A.c(r)
r[c]=k}if(k===0){m&2&&A.c(r)
r[g]=4294967295}else{c=k-1
m&2&&A.c(r)
r[g]=c
if(!(c>=0))return A.a(a,c)
if(a[c]!==a1-g)r[g]=4294967295}}while(n<0){h=r[1]
if(h===4294967295){for(;;){if(!(o>=0&&o<514))return A.a(a,o)
if(!(a[o]===a1))break;--o}h=o+1
if(!(h<514))return A.a(a,h)
c=a[h]
p&2&&A.c(a)
a[h]=c-1
m&2&&A.c(r)
r[1]=h;++n
continue}++h
if(!(h>=0&&h<514))return A.a(a,h)
c=a[h]
p&2&&A.c(a)
a[h]=c-1
c=r[1]
m&2&&A.c(r)
r[1]=c+1;++n}return a1},
dP(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
for(s=a0.f,r=a0.ax,q=r.$flags|0,p=0;p<=s;++p){q&2&&A.c(r)
if(!(p<12))return A.a(r,p)
r[p]=0}for(o=a0.y,n=0;n<=a1;++n){if(!(n<514))return A.a(o,n)
m=o[n]
if(!(m>=0&&m<12))return A.a(r,m)
l=r[m]
q&2&&A.c(r)
r[m]=l+1}for(q=a0.ay,m=q.$flags|0,k=0;s>0;--s){m&2&&A.c(q)
if(!(s<12))return A.a(q,s)
q[s]=k
k=k+r[s]>>>1}for(r=a0.b,l=r.$flags|0,j=a0.a,i=j.$flags|0,h=a0.e,g=h.$flags|0,f=0;f<256;++f){l&2&&A.c(r)
r[f]=0
i&2&&A.c(j)
j[f]=0
g&2&&A.c(h)
h[f]=0}for(e=a0.z,s=0;s<=a1;++s){if(!(s<514))return A.a(e,s)
d=e[s]
c=o[s]
l&2&&A.c(r)
if(!(d<256))return A.a(r,d)
r[d]=c}for(o=a0.r,f=0;f<=o;++f){if(!(f<256))return A.a(r,f)
b=r[f]
if(b!==0){if(!(b>=0&&b<12))return A.a(q,b)
a=q[b]
m&2&&A.c(q)
q[b]=a+1
i&2&&A.c(j)
j[f]=a
g&2&&A.c(h)
h[f]=(a|b<<16)>>>0}}},
j0(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
b.f=a0
s=a.length
b.r=s-1
for(r=b.b,q=r.$flags|0,p=b.a,o=p.$flags|0,n=b.e,m=n.$flags|0,l=0;l<256;++l){q&2&&A.c(r)
r[l]=0
o&2&&A.c(p)
p[l]=0
m&2&&A.c(n)
n[l]=0}k=b.ax
B.D.N(k,0,12,0)
for(j=a0+1,i=k.$flags|0,l=0;l<s;++l){h=a[l]
if(h!==0){g=j-h
q&2&&A.c(r)
if(!(l<256))return A.a(r,l)
r[l]=g
if(!(g>=0&&g<12))return A.a(k,g)
f=k[g]
i&2&&A.c(k)
k[g]=f+1}}for(q=b.ay,j=q.$flags|0,e=a0,d=0;e>0;--e){j&2&&A.c(q)
if(!(e<12))return A.a(q,e)
q[e]=d
d=d+k[e]>>>1}for(l=0;l<s;++l){if(!(l<256))return A.a(r,l)
g=r[l]
if(g!==0){if(!(g>=0&&g<12))return A.a(q,g)
c=q[g]
j&2&&A.c(q)
q[g]=c+1
o&2&&A.c(p)
p[l]=c
m&2&&A.c(n)
n[l]=(c|g<<16)>>>0}}},
dA(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.r,i=new Uint8Array(j)
for(s=k.f+1,r=k.b,q=0;q<j;++q){if(!(q<256))return A.a(r,q)
p=r[q]
p=p===0?0:s-p
if(!(q<j))return A.a(i,q)
i[q]=p}s=b+1
o=k.h7(a,s,i)
if(o>1&&o<B.a.p(k.r,2)){a.$flags&2&&A.c(a)
if(!(b<a.length))return A.a(a,b)
a[b]=o
return o+1}r=k.r
if(r>128)return-1
a.$flags&2&&A.c(a)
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
a[n]=(l<<4|m)>>>0}return B.a.m(r+1,1)+1},
h7(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a1.length
if(b<=2)return 0
s=new Uint32Array(13)
for(r=0,q=0;q<b;++q){p=a1[q]
if(!(p>=0&&p<13))return A.a(s,p)
s[p]=s[p]+1
if(p>r)r=p}for(o=0,p=0;p<=r;++p){if(!(p<13))return A.a(s,p)
n=s[p]
if(n>o)o=n}if(o===b||o===1)return 0
m=A.m0(6,b,r)
l=r+1
k=new Int16Array(l)
if(!A.m_(k,s,b,r,m,!1))return 0
j=A.kP(a,a0,k,r,m)
i=A.cN(m,l)
h=B.a.n(1,m)
h=new Uint8Array(h)
l=new Uint16Array(l)
i.bj(k,r,m,h,l,new Uint32Array(r+2))
g=new A.dX(A.j(a,0,null),a0+j)
f=b-1
e=f-1
if((b&1)!==0){d=i.b6(a1[f])
c=i.b6(a1[e])
f=e-1
d=i.aE(g,d,a1[f])
g.W()}else{c=i.b6(a1[f])
d=i.b6(a1[e])
f=e}if((b-2&2)!==0){--f
if(!(f>=0))return A.a(a1,f)
c=i.aE(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aE(g,d,a1[f])
g.W()}while(f>0){--f
c=i.aE(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aE(g,d,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
c=i.aE(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aE(g,d,a1[f])
g.W()}g.M(0,c,m)
g.W()
g.M(0,d,m)
g.W()
return g.a8()-a0},
f6(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=e-d
if(k<256||this.ch)return this.ec(a,b,c,d,e)
s=B.a.m(k+3,2)
r=b+6
for(q=0;q<4;++q){p=d+q*s
o=this.ec(a,r,c,p,q===3?e:p+s)
if(o>0)n=q<3&&o>65535
else n=!0
if(n)return-1
if(q<3){n=b+q*2
a.$flags&2&&A.c(a)
m=a.length
if(!(n>=0&&n<m))return A.a(a,n)
a[n]=o&255;++n
l=B.a.m(o,8)
if(!(n<m))return A.a(a,n)
a[n]=l&255}r+=o}return r-b},
ec(a,b,c,d,e){var s,r,q,p,o,n,m=new A.dX(A.j(a,0,null),b)
for(s=this.e,r=c.length,q=e;q>d;){p=0
for(;;){if(!(p<4&&q>d))break;--q
if(!(q>=0&&q<r))return A.a(c,q)
o=c[q]
if(!(o<256))return A.a(s,o)
n=s[o]
m.d2(n&65535,n>>>16);++p}m.W()}return m.a8()-b}}
A.iK.prototype={
fD(a){var s,r,q,p=this,o=p.f+a,n=p.a,m=n.length,l=p.b,k=l.length
for(;;){if(!(o!==0&&p.e<p.d))break
s=p.e
if(!(s<m))return A.a(n,s)
r=n[s]
if(!(s<k))return A.a(l,s)
q=r+l[s]
if(o>=q){o-=q
p.e=s+1}else{p.f=o
return}}p.f=0}}
A.iS.prototype={
fi(a,b,c,d,e,f){var s,r,q=this,p=q.a
if(p!=null){s=p.d
s=s===0||q.b>=s}else s=!0
if(s)return c
s=q.e
if(d>=s){if(d>s)q.bV(p,d-s)
q.eO(p,d,e)}if(d<q.d||d>=q.e)return c
r=q.e-d
if(r<f)return c
if(c!==0){s=c-1
if(!(s>=0&&s<4096))return A.a(a,s)
s=r>a[s]&&c<4096}else s=!0
if(s){a.$flags&2&&A.c(a)
if(!(c<4096))return A.a(a,c)
a[c]=r
s=q.f
b.$flags&2&&A.c(b)
b[c]=s+3;++c}return c},
eO(a,b,c){var s,r,q,p,o,n,m,l=this,k=l.b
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
l.bV(a,c)
return}s=b+o
l.d=s
s+=n
l.e=s
m=a.c
if(!(k<m.length))return A.a(m,k)
l.f=m[k]
if(s>p){l.e=p
l.bV(a,p-b)}else l.bV(a,o+n)},
bV(a,b){var s,r,q,p,o=this,n=o.c+b,m=a.a,l=m.length,k=a.b,j=k.length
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
A.iJ.prototype={
fE(a){var s,r,q,p,o
for(s=this.e,r=s.length,q=0;q<r;++q){p=s[q]
o=p<=a?0:p-a
s.$flags&2&&A.c(s)
s[q]=o}s=this.CW
this.CW=s>a+1?s-a:1},
iS(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.n(1,i.c)-1
i.ay=4294967295
s=i.ch=0
for(r=i.y,q=i.a,p=i.x,o=b+q,n=b;n<c;){m=i.ef(a,n,c-n)
for(l=s;l<i.as;++l){if(!(l<64))return A.a(r,l)
k=n+r[l]
if(k<o)continue
j=k-q
p.ab()
p.aj(a,j,q)
i.bW((p.bd().b&h)>>>0,p.bd().a,j)}n+=m}},
fv(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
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
j=k+1-B.a.A(1,p)
if(j>e.CW)e.CW=j
i=k-n
h=i<q?i:e.hz(a,b,n,k,a0)
g=a0.d
if(l<g){if(!(l>=0&&l<r))return A.a(s,l)
f=s[l]
o&2&&A.c(s)
s[l]=f+m
m=h}else m+=i
l=g
n=k}},
hz(c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=d2.a,c0=b9.length,c1=d1-8,c2=b8.CW-1,c3=b8.b,c4=B.a.n(1,c3),c5=B.a.n(1,b8.c)-1,c6=b8.a,c7=d0+c6
b8.ay=4294967295
b8.ch=0
for(s=b9.$flags|0,r=d2.b,q=r.$flags|0,p=d2.c,o=p.$flags|0,n=b8.f,m=n.length,l=b8.e,k=l.length,j=b8.y,i=b8.z,h=b8.Q,g=b8.x,f=j.$flags|0,e=i.$flags|0,d=h.$flags|0,c=d0;c7<c1;){b=b8.ef(c8,c7,c1-c7)
a=b8.as
for(a0=0;a0<a;++a0){if(!(a0<64))return A.a(j,a0)
a1=c7+j[a0]-c6
g.ab()
g.aj(c8,a1,c6)
f&2&&A.c(j)
j[a0]=a1
a2=g.bd().b
e&2&&A.c(i)
i[a0]=(a2&c5)>>>0
a2=g.bd().a
d&2&&A.c(h)
h[a0]=a2}for(a2=c7+b,a0=0;a0<a;++a0){if(!(a0<64))return A.a(j,a0)
a1=j[a0]
a3=i[a0]
a4=h[a0]
if(a1<c){b8.bW(a3,a4,a1)
continue}a5=B.a.n(a3,c3)
for(a6=0,a7=0,a8=0,a9=-1,b0=0;b0<c4;++b0){b1=a5+b0
if(!(b1<k))return A.a(l,b1)
b2=l[b1]
if(!(b1<m))return A.a(n,b1)
if(n[b1]!==a4||b2<=b8.CW)continue
b3=b2-1
b4=A.pX(c8,c9,a1,b3,d1)
if(b4<c6)continue
b5=A.pY(c8,a1,c,b3,c2)
b6=b4+b5
if(b6>a6){a9=b3
a8=b5
a7=b4
a6=b6}}if(a9<0){b8.bW(a3,a4,a1)
continue}b7=d2.d
if(b7===c0){b9=d1-c
return b9<0?0:b9}s&2&&A.c(b9)
if(!(b7<c0))return A.a(b9,b7)
b9[b7]=a1-a8-c
q&2&&A.c(r)
if(!(b7<r.length))return A.a(r,b7)
r[b7]=a7+a8
o&2&&A.c(p)
if(!(b7<p.length))return A.a(p,b7)
p[b7]=a1-a9
d2.d=b7+1
b8.bW(a3,a4,a1)
c=a1+a7
if(c>a2){c7=c-b
break}}c7+=b}b9=d1-c
return b9<0?0:b9},
ht(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.ch,d=f.ay
for(s=f.ax,r=a.length,q=f.at,p=f.y,o=p.$flags|0,n=0,m=0;m<c;d=h){l=b+m
if(!(l>=0&&l<r))return A.a(a,l)
k=a[l]
l=k*2
j=l+1
if(!(j<512))return A.a(B.O,j)
i=(d&2147483647)*2+B.O[j]
h=i>>>0
if(!(l<512))return A.a(B.O,l)
l=B.O[l]
j=i>=4294967296?1:0
e=(((e&2147483647)*2|d>>>31)>>>0)+l+j>>>0;++m
if((e&s)>>>0===0&&(h&q)>>>0===0){g=n+1
o&2&&A.c(p)
if(!(n<64))return A.a(p,n)
p[n]=m
if(g===64){n=g
d=h
break}n=g}}f.ch=e
f.ay=d
f.as=n
return m},
ef(a,b,c){return this.ht(a,b,c)},
bW(a,b,c){var s,r=this,q=r.b,p=B.a.n(a,q),o=r.r
if(!(a>=0&&a<o.length))return A.a(o,a)
s=p+o[a]
p=r.e
p.$flags&2&&A.c(p)
if(!(s<p.length))return A.a(p,s)
p[s]=c+1
p=r.f
p.$flags&2&&A.c(p)
if(!(s<p.length))return A.a(p,s)
p[s]=b
p=o[a]
q=B.a.n(1,q)
o.$flags&2&&A.c(o)
o[a]=(p+1&q-1)>>>0}}
A.iL.prototype={}
A.iO.prototype={
j(a){return"ZstdLiteralsException: "+this.a}}
A.iM.prototype={
d9(a,b,c,d,e,f){var s,r,q=this
q.a=e
q.b=f
if(b>=c)A.rJ()
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=s&3
if(r===0||r===1)return q.hg(a,b,c,d,r,s)
return q.hf(a,b,c,d,r,s)},
hg(a,b,c,d,e,f){var s,r,q,p,o,n,m=this,l=f>>>2&3
if((l&1)===0){s=f>>>3
r=1}else if(l===1){if(b+2>c)A.lN()
q=b+1
if(!(q>=0&&q<a.length))return A.a(a,q)
s=(f>>>4|a[q]<<4)>>>0
r=2}else{if(b+3>c)A.lN()
q=b+1
p=a.length
if(!(q>=0&&q<p))return A.a(a,q)
q=a[q]
o=b+2
if(!(o>=0&&o<p))return A.a(a,o)
s=(f>>>4|q<<4|a[o]<<12)>>>0
r=3}if(s>d)A.nI()
n=b+r
if(e===1){if(n>=c)A.t7()
q=m.a
p=m.b
if(!(n>=0&&n<a.length))return A.a(a,n)
B.d.N(q,p,p+s,a[n])
m.c=s
return r+1}if(n+s>c)A.rW()
q=m.a
p=m.b
B.d.G(q,p,p+s,a,n)
m.c=s
return r+s},
hf(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=a5>>>2&3
if(a<=1){s=10
r=3}else if(a===2){s=14
r=4}else{s=18
r=5}q=a1+r
if(q>a2)A.lN()
for(p=r-1,o=a0.length,n=0;p>=0;--p){m=a1+p
if(!(m>=0&&m<o))return A.a(a0,m)
n=n*256+a0[m]}l=B.a.A(1,s)-1
k=(B.a.p(n,16)&l)>>>0
j=(B.a.U(n,B.a.A(1,4+s))&l)>>>0
if(k>a3)A.nI()
if(j===0||q+j>a2)A.r0()
i=q+j
if(a4===2){q+=A.uj(a0,q,i,b.d,b.e)
b.w=!0}else if(!b.w)A.tw()
h=i-q
if(h<=0)A.rI()
if(a===0)A.nY(b.d,a0,q,h,b.a,b.b,k)
else{if(h<10)A.rd()
if(k<6)A.re()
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
if(f===0||e===0||d===0)A.rF()
c=6+f+e+d
if(c>=h)A.rG()
o=b.f
o.$flags&2&&A.c(o)
o[0]=q+6
o[1]=o[0]+f
o[2]=o[1]+e
o[3]=o[2]+d
m=b.r
m.$flags&2&&A.c(m)
m[0]=f
m[1]=e
m[2]=d
m[3]=h-c
A.tT(b.d,a0,o,m,b.a,b.b,k,k+3>>>2)}b.c=k
return r+j},
gk(a){return this.c}}
A.iN.prototype={
j_(a,b){var s,r,q
this.a.j0(a,b)
this.e=!0
s=a.length
r=s===256
q=0
for(;;){if(!(r&&q<s))break
if(!(q<s))return A.a(a,q)
r=a[q]!==0;++q}this.y=r},
ar(){var s,r=this
if(r.r){s=r.a
r.a=r.b
r.b=s}r.e=r.f
r.y=r.z},
iJ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.r=!1
g.f=g.e
s=g.y
g.z=s
r=e-d
if(!g.x){q=r<(s?6:g.w)
s=q}else s=!0
if(s)return A.bD(a,b,c,d,r,0)
if(f&&r>=40960)if(g.ey(c,d)+g.ey(c,e-4096)<=68)return A.bD(a,b,c,d,r,0)
s=r>=1024
q=s?1:0
p=r>=16384
o=p?1:0
if(g.as&&r<=1024&&g.y)return g.d1(a,b,c,d,e,3+q+o,r)
n=g.eU(c,d,e)
if(n===r)return A.bD(a,b,c,d,r,1)
if(n<=B.a.m(r,7)+4)return A.bD(a,b,c,d,r,0)
s=s?1:0
q=p?1:0
m=3+s+q
l=g.e?g.bM(g.a):-1
if(g.as&&r<=1024&&l>=0)return g.d1(a,b,c,d,e,m,r)
if(!g.b.f_(g.c,r))return A.bD(a,b,c,d,r,0)
s=b+m
k=g.b.dA(a,s)
if(k<0)return A.bD(a,b,c,d,r,0)
j=k+12>=r
if(l>=0)q=j||B.a.m(l,3)<=k+B.a.m(g.bM(g.b),3)
else q=!1
if(q)return g.d1(a,b,c,d,e,m,r)
if(j)return A.bD(a,b,c,d,r,0)
q=g.b
q.ch=g.y&&m===3
i=q.f6(a,s+k,c,d,e)
if(i<0)return A.bD(a,b,c,d,r,0)
h=k+i
if(h>=r-(B.a.m(r,g.Q)+2))return A.bD(a,b,c,d,r,0)
g.f=g.r=!0
g.z=!1
A.n1(a,b,r,h,m,2,g.b.ch)
return m+h},
dd(a,b,c,d){var s,r,q,p,o,n,m=this,l=d-c
if(l<=(m.y?6:63))return l
s=m.eU(b,c,d)
if(s===l)return 1
if(s<=B.a.m(l,7)+4)return l
r=m.e?m.bM(m.a):-1
if(!m.b.f_(m.c,l))return l
q=m.b.dA(a,0)
if(q<0)return l
p=B.a.m(m.bM(m.b),3)
if(r>=0){o=B.a.m(r,3)
if(o<l)n=o<=q+p||q+12>=l
else n=!1
if(n)return A.n0(o,l)}n=p+q
if(n>=l)return l
return A.n0(n,l)},
d1(a,b,c,d,e,f,g){var s,r=this,q=r.a
q.ch=r.y&&f===3
s=q.f6(a,b+f,c,d,e)
if(s<0||s>=g-(B.a.m(g,r.Q)+2))return A.bD(a,b,c,d,g,0)
A.n1(a,b,g,s,f,3,r.a.ch)
return f+s},
ey(a,b){var s,r,q,p,o,n,m=this.c
B.j.N(m,0,256,0)
for(s=a.length,r=m.$flags|0,q=0,p=0;p<4096;++p){o=b+p
if(!(o>=0&&o<s))return A.a(a,o)
o=a[o]
if(!(o<256))return A.a(m,o)
n=m[o]+1
r&2&&A.c(m)
m[o]=n
if(n>q)q=n}return q},
eU(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this.d
B.j.N(f,0,1024,0)
s=A.j(a,0,null)
r=c-8
for(q=f.$flags|0,p=b;p<=r;){o=s.getUint32(p,!0)
n=s.getUint32(p+4,!0)
m=o&255
l=f[m]
q&2&&A.c(f)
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
q&2&&A.c(f)
f[l]=j+1}for(q=this.c,m=q.$flags|0,i=0,h=0;h<256;++h){g=f[h]+f[256+h]+f[512+h]+f[768+h]
m&2&&A.c(q)
q[h]=g
if(g>i)i=g}return i},
bM(a){var s,r,q,p,o,n
for(s=a.b,r=this.c,q=0,p=0;p<256;++p){o=r[p]
if(o===0)continue
n=s[p]
if(n===0)return-1
q+=o*n}return q}}
A.iP.prototype={
a1(a,b,c){if(this.R8!==0)return b
return a-b>c?a-c:b},
eA(a,b){return this.p4>this.a1(a,b,B.a.A(1,this.a.b))},
ab(){var s=this,r=s.b
B.j.N(r,0,r.length,0)
r=s.c
B.j.N(r,0,r.length,0)
r=s.cx
B.j.N(r,0,r.length,0)
r=s.db
B.d.N(r,0,r.length,0)
s.CW=s.p2=0
r=s.ch
B.j.N(r,0,r.length,0)
s.R8=0},
gfF(){var s=this.a
if(s.a>=4)return this.as+1
return A.iR(s)?B.a.n(1,s.d):1},
j8(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.a,b=c.c,a=b+3,a0=c.d,a1=a0+1
if(a1>a)a=a1
s=a<31&&a4-a3>B.a.n(1,a)?a4-B.a.n(1,a):a3
d.R8=a4
r=a4-8
if(r<=s){d.CW=d.p2=a4
return}q=A.j(a2,0,null)
c=c.a
if(c===0)for(c=r+2,b=d.b,a0=d.f,p=d.e,o=b.$flags|0,n=s;m=n+3,m<c;n=m){l=A.v(q,n,a0,p)
o&2&&A.c(b)
if(!(l<b.length))return A.a(b,l)
b[l]=n+1}else if(c===1){k=64-b
j=64-a0
for(c=d.b,b=c.$flags|0,a0=d.c,p=d.f,o=a0.$flags|0,n=s;m=n+3,m-1<=r;n=m){l=A.v(q,n,8,k)
i=n+1
b&2&&A.c(c)
if(!(l<c.length))return A.a(c,l)
c[l]=i
l=A.v(q,n,p,j)
o&2&&A.c(a0)
if(!(l<a0.length))return A.a(a0,l)
a0[l]=i
continue}}else{c=d.at
if(c===0)d.cF(q,s,r)
else if(c===1){h=B.a.n(1,a0)-1
for(c=d.f,b=d.e,a0=d.c,p=d.b,o=p.length,l=a0.$flags|0,i=p.$flags|0,n=s;n<r;){g=A.v(q,n,c,b)
f=(n&h)>>>0
if(!(g<o))return A.a(p,g)
e=p[g]
l&2&&A.c(a0)
if(!(f>=0&&f<a0.length))return A.a(a0,f)
a0[f]=e;++n
i&2&&A.c(p)
p[g]=n}}else for(n=s;n<r;)n+=d.em(a2,q,n,r,s,a4)}d.CW=d.p2=a4},
hT(c3,c4,c5,c6,c7,c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=c6-8,c0=b8.a,c1=B.a.A(1,c0.b),c2=b8.a1(c6,c7,c1)
c0=c0.f
s=c0+(c0===0?1:0)+1
c0=b8.p4
r=c5===(c2>c0?c2:c0)&&c2>=c0?c5+1:c5
q=c9[0]
p=c9[1]
o=b8.a1(r,c7,c1)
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
b=A.v(c4,r,l,k)
a=A.v(c4,e,l,k)
if(!(b<c0))return A.a(m,b)
a0=m[b]
a1=q>0
a2=s
do{m.$flags&2&&A.c(m)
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
m.$flags&2&&A.c(m)
if(!(a>=0&&a<c0))return A.a(m,a)
m[a]=e+1
a3=r
r=a9
a4=b0
a7=1
break}a4=a0-1
if(a4>=c2&&c4.getUint32(r,!0)===c4.getUint32(a4,!0)){m.$flags&2&&A.c(m)
if(!(a>=0&&a<c0))return A.a(m,a)
m[a]=e+1
a3=r
break}if(!(a>=0&&a<c0))return A.a(m,a)
a0=m[a]
b1=A.v(c4,d,l,k)
m.$flags&2&&A.c(m)
m[a]=e+1
a4=a0-1
if(a4>=c2&&c4.getUint32(e,!0)===c4.getUint32(a4,!0)){if(a2<=4){m.$flags&2&&A.c(m)
if(!(b1<c0))return A.a(m,b1)
m[b1]=d+1}a3=e
r=a3
break}if(!(b1<c0))return A.a(m,b1)
a0=m[b1]
a=A.v(c4,c,l,k)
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
q=b5}a6+=b8.Z(c3,c4,r+a6,a4+a6,c6)
c8.a7(0,c3,g,r-g,a7,a6-3)
r+=a6
if(r<=b9){a1=A.v(c4,b4,l,k)
h&2&&A.c(m)
if(!(a1<c0))return A.a(m,a1)
m[a1]=b4+1
a1=A.v(c4,r-2,l,k)
if(!(a1<c0))return A.a(m,a1)
m[a1]=r-1
g=r
for(;;){if(!(p>0&&r<=b9&&c4.getUint32(r,!0)===c4.getUint32(r-p,!0)))break
b6=4+b8.Z(c3,c4,r+4,r-p+4,c6)
a1=A.v(c4,r,l,k)
if(!(a1<c0))return A.a(m,a1)
m[a1]=r+1
r+=b6
c8.a7(0,c3,g,0,1,b6-3)
g=r
b7=p
p=q
q=b7}}else g=r}c8.bl(c3,g,c6)
c0=q!==0
o=c0?q:i
c9.$flags&2&&A.c(c9)
if(0>=3)return A.a(c9,0)
c9[0]=o
if(p!==0)c0=p
else c0=i!==0&&c0?i:j
if(1>=3)return A.a(c9,1)
c9[1]=c0
c0=c9[2]
c9.$flags&2&&A.c(c9)
c9[2]=c0},
hU(c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c8-8,c2=c0.a,c3=c0.a1(c8,c9,B.a.A(1,c2.b)),c4=c0.p4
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
b=A.v(c6,h,q,p)
a=A.v(c6,e,q,p)
if(!(b<c2))return A.a(r,b)
a0=r[b]-1
a1=o>0
a2=s
do{a5=d-o
r.$flags&2&&A.c(r)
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
b1=A.v(c6,d,q,p)
r.$flags&2&&A.c(r)
r[a]=e+1
if(a0>=c3&&c6.getUint32(e,!0)===c6.getUint32(a0,!0)){a3=e
e=d
a4=a0
a=b1
h=a3
break}if(!(b1<c2))return A.a(r,b1)
a0=r[b1]-1
a=A.v(c6,c,q,p)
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
o=b5}a7+=c0.Z(c5,c6,h+a7,a4+a7,c8)
d0.a7(0,c5,g,h-g,a8,a7-3)
h+=a7
if(e<h){r.$flags&2&&A.c(r)
if(!(a>=0&&a<c2))return A.a(r,a)
r[a]=e+1}if(h<=c1){a1=A.v(c6,b4,q,p)
r.$flags&2&&A.c(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=b4+1
a1=A.v(c6,h-2,q,p)
r.$flags&2&&A.c(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=h-1
for(g=h;h<=c1;g=h,b7=n,n=o,o=b7){b8=h-n
if(n!==0){a1=c0.p4
a1=b8<a1&&b8>a1-4||c6.getUint32(b8,!0)!==c6.getUint32(h,!0)}else a1=!0
if(a1)break
b9=4+c0.Z(c5,c6,h+4,b8+4,c8)
a1=A.v(c6,h,q,p)
r.$flags&2&&A.c(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=h+1
h+=b9
d0.a7(0,c5,g,0,1,b9-3)}}else g=h}d0.bl(c5,g,c8)
if(k!==0&&o!==0)l=k
c2=o!==0?o:k
d1.$flags&2&&A.c(d1)
if(0>=3)return A.a(d1,0)
d1[0]=c2
c2=n!==0?n:l
if(1>=3)return A.a(d1,1)
d1[1]=c2},
hR(b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=c1-8,b5=b3.a,b6=b3.a1(c1,c2,B.a.A(1,b5.b)),b7=b3.p4
if(b6>b7)b7=b6
s=64-b5.c
r=64-b5.d
q=c4[0]
p=c4[1]
for(b5=b8.length,o=b3.b,n=o.length,m=o.$flags|0,l=b3.f,k=b3.c,j=k.length,i=k.$flags|0,h=c0,g=h;h<b4;){f=A.v(b9,h,l,r)
e=A.v(b9,h,8,s)
if(!(f<j))return A.a(k,f)
d=k[f]-1
if(!(e<n))return A.a(o,e)
c=o[e]-1
b=h+1
i&2&&A.c(k)
k[f]=b
m&2&&A.c(o)
o[e]=b
a=b-q
a0=b3.p4
if(!(a<a0&&a>a0-4)&&q<=b-b6&&b9.getUint32(a,!0)===b9.getUint32(b,!0)){a1=4+b3.Z(b8,b9,h+5,a+4,c1)
c3.a7(0,b8,g,b-g,1,a1-3)}else{if(c>b6&&b9.getUint32(c,!0)===b9.getUint32(h,!0)&&b9.getUint32(c+4,!0)===b9.getUint32(h+4,!0)){a1=8+b3.Z(b8,b9,h+8,c+8,c1)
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
c3.a7(0,b8,g,b-g,a5+3,a1-3)}else if(d>b6&&b9.getUint32(d,!0)===b9.getUint32(h,!0)){a6=A.v(b9,b,8,s)
if(!(a6<n))return A.a(o,a6)
a7=o[a6]-1
o[a6]=h+2
if(a7>b6&&b9.getUint32(a7,!0)===b9.getUint32(b,!0)&&b9.getUint32(a7+4,!0)===b9.getUint32(b+4,!0)){a1=8+b3.Z(b8,b9,h+9,a7+8,c1)
a3=a7}else{a1=4+b3.Z(b8,b9,h+4,d+4,c1)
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
c3.a7(0,b8,g,b-g,a5+3,a1-3)}else{h+=B.a.m(h-g,8)+1
continue}p=q
q=a5}b+=a1
if(b<=b4){a8=h+2
a0=A.v(b9,a8,8,s)
a4=a8+1
if(!(a0<n))return A.a(o,a0)
o[a0]=a4
a0=A.v(b9,b-2,8,s)
a9=b-1
if(!(a0<n))return A.a(o,a0)
o[a0]=a9
a0=A.v(b9,a8,l,r)
if(!(a0<j))return A.a(k,a0)
k[a0]=a4
a9=A.v(b9,a9,l,r)
if(!(a9<j))return A.a(k,a9)
k[a9]=b
for(h=b,g=h;h<=b4;g=h,b0=p,p=q,q=b0){b1=h-p
a0=b3.p4
if(b1<a0&&b1>a0-4||p>h-b6||b9.getUint32(b1,!0)!==b9.getUint32(h,!0))break
b2=4+b3.Z(b8,b9,h+4,b1+4,c1)
c3.a7(0,b8,g,0,1,b2-3)
a0=A.v(b9,h,l,r)
a4=h+1
if(!(a0<j))return A.a(k,a0)
k[a0]=a4
a0=A.v(b9,h,8,s)
if(!(a0<n))return A.a(o,a0)
o[a0]=a4
h+=b2}}else{h=b
g=h}}c4.$flags&2&&A.c(c4)
if(0>=3)return A.a(c4,0)
c4[0]=q
if(1>=3)return A.a(c4,1)
c4[1]=p
c3.bl(b8,g,c1)},
hQ(c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=c8-8,c0=b8.a,c1=B.a.A(1,c0.b),c2=b8.a1(c8,c9,c1),c3=64-c0.c,c4=64-c0.d
c0=b8.p4
s=c7===(c2>c0?c2:c0)&&c2>=c0?c7+1:c7
r=d1[0]
q=d1[1]
p=b8.a1(s,c9,c1)
o=s-(p>c0?p:c0)
if(q>o){n=q
q=0}else n=0
if(r>o){m=r
r=0}else m=0
for(c0=b8.b,p=c0.length,l=b8.f,k=b8.c,j=k.length,i=c0.$flags|0,h=k.$flags|0,g=c5.length,f=c7;;){e=s+256
d=s+1
if(d>b9)break
c=A.v(c6,s,8,c3)
if(!(c<p))return A.a(c0,c)
b=c0[c]
a=r>0
a0=1
a1=0
do{a4=A.v(c6,s,l,c4)
if(!(a4<j))return A.a(k,a4)
a5=k[a4]
a2=s+1
i&2&&A.c(c0)
if(!(c>=0&&c<p))return A.a(c0,c)
c0[c]=a2
h&2&&A.c(k)
k[a4]=a2
a6=-1
a7=!1
if(a&&c6.getUint32(a2-r,!0)===c6.getUint32(a2,!0)){a3=4+b8.aT(c5,c6,a2+4,a2-r+4,c8)
d0.a7(0,c5,f,a2-f,1,a3-3)
a7=!0
break}a1=A.v(c6,d,8,c3)
if(b!==0){a8=b-1
a8=a8>=c2&&c6.getUint32(a8,!0)===c6.getUint32(s,!0)&&c6.getUint32(a8+4,!0)===c6.getUint32(s+4,!0)}else a8=!1
if(a8){a6=b-1
a3=8+b8.aT(c5,c6,s+8,a6+8,c8)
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
a3=4+b8.aT(c5,c6,s+4,a6+4,c8)
b0=a9-1
if(b0>c2&&c6.getUint32(b0,!0)===c6.getUint32(d,!0)&&c6.getUint32(b0+4,!0)===c6.getUint32(d+4,!0)){b1=8+b8.aT(c5,c6,d+8,b0+8,c8)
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
c0[a1]=d+1}d0.a7(0,c5,f,a2-f,b3+3,a3-3)
q=r
r=b3}a2+=a3
if(a2<=b9){b4=s+2
a=A.v(c6,b4,8,c3)
a8=b4+1
if(!(a<p))return A.a(c0,a)
c0[a]=a8
a=A.v(c6,a2-2,8,c3)
b5=a2-1
if(!(a<p))return A.a(c0,a)
c0[a]=b5
a=A.v(c6,b4,l,c4)
if(!(a<j))return A.a(k,a)
k[a]=a8
b5=A.v(c6,b5,l,c4)
if(!(b5<j))return A.a(k,b5)
k[b5]=a2
s=a2
f=s
for(;;){if(!(s<=b9&&q>0&&c6.getUint32(s,!0)===c6.getUint32(s-q,!0)))break
b6=4+b8.aT(c5,c6,s+4,s-q+4,c8)
a=A.v(c6,s,l,c4)
a8=s+1
if(!(a<j))return A.a(k,a)
k[a]=a8
a=A.v(c6,s,8,c3)
if(!(a<p))return A.a(c0,a)
c0[a]=a8
d0.a7(0,c5,f,0,1,b6-3)
s+=b6
f=s
b7=q
q=r
r=b7}}else{s=a2
f=s}}d0.bl(c5,f,c8)
c0=r!==0
p=c0?r:m
d1.$flags&2&&A.c(d1)
if(0>=3)return A.a(d1,0)
d1[0]=p
if(q!==0)c0=q
else c0=m!==0&&c0?m:n
if(1>=3)return A.a(d1,1)
d1[1]=c0},
hP(b2,b3,b4,b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=a9.at===0?8:0,b1=b5-4-4-b0
b0=a9.a
s=b0.r
r=a9.p4
q=b4===(b6>r?b6:r)?b4+1:b4
if(a9.p2<b6)a9.p2=b6
p=b8[0]
o=b8[1]
n=B.a.A(1,b0.b)
m=q<n?q:n
l=0
k=0
if(!a9.RG){if(o>m){k=o
o=0}if(p>m){l=p
p=0}}for(b0=s>0,r=s===2,j=b4;q<b1;){i=q+1
h=i-p
g=p>0
f=!1
if(g)if(h>=(a9.RG?a9.a1(i,b6,n):b6)){e=a9.p4
e=!(h<e&&h>e-4)&&b3.getUint32(h,!0)===b3.getUint32(i,!0)
f=e}d=f?4+a9.Z(b2,b3,i+4,h+4,b5):0
c=1
if(!f||b0){b=a9.cX(b2,b3,q,b6,b5)
if(b>d){a=a9.p3+3
i=q
d=b}else a=c
if(d<4){a0=B.a.m(q-j,8)
a9.rx=(a9.RG?a0:a0+1)>8
q+=a0+1
continue}for(;;){if(!(b0&&q<b1)){c=a
break}A:{++q
a1=q-p
e=!1
if(g)if(a1>=(a9.RG?a9.a1(q,b6,n):b6)){e=a9.p4
e=!(a1<e&&a1>e-4)&&b3.getUint32(a1,!0)===b3.getUint32(q,!0)}if(e){a2=4+a9.Z(b2,b3,q+4,a1+4,b5)
if(a2*3>d*3-(B.a.gC(a)-1)+1){i=q
a=c
d=a2}}a3=a9.cX(b2,b3,q,b6,b5)
if(a3>=4&&a3*4-(B.a.gC(a9.p3+3)-1)>d*4-(B.a.gC(a)-1)+4){a=a9.p3+3
i=q
d=a3
break A}if(r&&q<b1){++q
a4=q-p
e=!1
if(g)if(a4>=(a9.RG?a9.a1(q,b6,n):b6)){e=a9.p4
e=!(a4<e&&a4>e-4)&&b3.getUint32(a4,!0)===b3.getUint32(q,!0)}if(e){a2=4+a9.Z(b2,b3,q+4,a4+4,b5)
if(a2*4>d*4-(B.a.gC(a)-1)+1){i=q
a=c
d=a2}}a5=a9.cX(b2,b3,q,b6,b5)
if(a5>=4&&a5*4-(B.a.gC(a9.p3+3)-1)>d*4-(B.a.gC(a)-1)+7){a=a9.p3+3
i=q
d=a5
break A}c=a}else c=a
break}}if(c>3){a6=c-3
a7=i-a6
g=a9.p4
if(a7<g)g=b6
else if(b6>g)g=b6
a8=A.q0(b2,i,a7,j,g)
i-=a8
d+=a8
o=p
p=a6}}a9.rx=!1
b7.a7(0,b2,j,i-j,c,d-3)
b8.$flags&2&&A.c(b8)
if(0>=3)return A.a(b8,0)
b8[0]=p
if(1>=3)return A.a(b8,1)
b8[1]=o
q=a9.hD(b2,b3,i+d,b1,b6,b5,b7,b8)
p=b8[0]
o=b8[1]
j=q}b7.bl(b2,j,b5)
b0=p!==0
r=b0?p:l
b8.$flags&2&&A.c(b8)
if(0>=3)return A.a(b8,0)
b8[0]=r
if(o!==0)b0=o
else b0=l!==0&&b0?l:k
if(1>=3)return A.a(b8,1)
b8[1]=b0},
hD(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m=this
for(s=h.$flags|0,r=m.a.b;c<=d;){q=h[1]
p=c-q
o=!0
if(q!==0)if(p>=(m.RG?m.a1(c,e,B.a.A(1,r)):e)){o=m.p4
o=p<o&&p>o-4||b.getUint32(p,!0)!==b.getUint32(c,!0)}if(o)break
n=4+m.Z(a,b,c+4,p+4,f)
o=h[0]
s&2&&A.c(h)
h[1]=o
h[0]=q
g.a7(0,a,c,0,1,n-3)
c+=n}return c},
cX(a,b,c,d,e){var s=this,r=s.at
if(r===2)return s.fY(a,b,c,d,e)
return r===1?s.fX(a,b,c,d,e):s.fW(a,b,c,d,e)},
fX(a,b,c,d,e){var s,r,q,p,o,n,m=this,l=m.a,k=m.a1(c,d,B.a.A(1,l.b)),j=B.a.n(1,l.d),i=j-1,h=c>j?c-j:0,g=B.a.A(1,l.e),f=m.hI(b,c)-1
l=m.c
s=l.length
r=c+4
q=3
p=0
for(;;){if(!(f>=k&&g>0))break;--g
if(f<m.p4)o=b.getUint32(f,!0)===b.getUint32(c,!0)?4+m.aT(a,b,r,f+4,e):0
else o=b.getUint32(f+q-3,!0)===b.getUint32(c+q-3,!0)?m.aT(a,b,c,f,e):0
if(o>q){p=c-f
if(c+o>=e){q=o
break}q=o}if(f<=h)break
n=(f&i)>>>0
if(!(n>=0&&n<s))return A.a(l,n)
f=l[n]-1}m.p3=p
return q},
hI(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.n(1,i.a.d)-1,g=i.p2
for(s=i.f,r=i.e,q=i.c,p=i.b,o=p.length,n=q.$flags|0,m=p.$flags|0;g<b;){l=A.v(a,g,s,r)
k=(g&h)>>>0
if(!(l<o))return A.a(p,l)
j=p[l]
n&2&&A.c(q)
if(!(k>=0&&k<q.length))return A.a(q,k)
q[k]=j;++g
m&2&&A.c(p)
p[l]=g
if(i.rx)break}i.p2=b
s=A.v(a,b,s,r)
if(!(s<o))return A.a(p,s)
return p[s]},
fZ(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a1(a5,a6,B.a.A(1,a1.a.b))
a1.hH(a4,a5)
s=A.v(a4,a5,a1.f,a1.Q)
r=s>>>8
q=s&255
p=a1.db
o=B.a.A(r,a1.r)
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
a0=a1.aT(a3,a4,a5,a,a7)
if(a0>f){e=a5-a
b=a5+a0
if(b>=a7){f=a0
break}j=a4.getUint32(b-3,!0)
f=a0}}++d}a1.el(r,q,a5)
a1.p2=a5+1
a1.p3=e
return f},
fW(a,b,c,d,e){return this.fZ(a,b,c,d,e)},
fY(a,b,c,d,e){var s=this
s.p3=0
if(c<s.p2)return 0
s.ip(b,c)
return s.i9(a,b,c,d,e)},
ip(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.p2
for(s=f.f,r=f.e,q=f.as,p=f.c,o=f.b,n=o.length,m=p.$flags|0,l=o.$flags|0;e<b;){k=A.v(a,e,s,r)
j=e+2
i=(j&q)<<1>>>0
if(!(k<n))return A.a(o,k)
h=o[k]
m&2&&A.c(p)
g=p.length
if(!(i<g))return A.a(p,i)
p[i]=h
h=i+1
if(!(h<g))return A.a(p,h)
p[h]=1
l&2&&A.c(o)
o[k]=j;++e}f.p2=b},
i9(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.v(b5,b6,a5.f,a5.e),a7=b6+2,a8=a5.a1(b6,b7,B.a.A(1,a5.a.b))+2,a9=a5.as,b0=a9>=a7?0:a7-a9,b1=b0>a8?b0:a8,b2=a5.d,b3=a5.b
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
q&2&&A.c(r)
if(!(l<p))return A.a(r,l)
r[l]=n
if(!(m<p))return A.a(r,m)
k=r[m];--o
n=s
s=k}if(m){m=((s&a9)<<1>>>0)+1
if(!(m<p))return A.a(r,m)
m=r[m]===1}else m=!1
if(m){j=(s&a9)<<1>>>0
q&2&&A.c(r)
if(!(j<p))return A.a(r,j)
r[j]=0
m=j+1
if(!(m<p))return A.a(r,m)
r[m]=0}for(s=n;s!==0;s=i){m=((s&a9)<<1>>>0)+1
if(!(m<p))return A.a(r,m)
i=r[m]
a5.ii(b4,b5,s,b7,b8,o,b1);++o}h=(a7&a9)<<1>>>0
g=h+1
f=a7+9
s=b3[a6]
b3.$flags&2&&A.c(b3)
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
a4+=a5.Z(b4,b5,b6+a4,a2+a4,b8)
if(a4>a){if(a4>f-s)f=s+a4
if(4*(a4-a)>B.a.gC(a7-s+1)-1-(B.a.gC(a1)-1)){a0=b6-a2
a1=a0+3
a=a4}if(b6+a4===b8)break}m=a2+a4
if(!(m>=0&&m<b3))return A.a(b4,m)
m=b4[m]
l=b6+a4
if(!(l>=0&&l<b3))return A.a(b4,l)
if(m<b4[l]){q&2&&A.c(r)
if(!(d>=0&&d<p))return A.a(r,d)
r[d]=s
if(s<=b0){d=-1
break}d=a3+1
if(!(d<p))return A.a(r,d)
s=r[d]
c=a4}else{q&2&&A.c(r)
if(!(g>=0&&g<p))return A.a(r,g)
r[g]=s
if(s<=b0){g=-1
break}if(!(a3<p))return A.a(r,a3)
s=r[a3]
b=a4
g=a3}}if(d>=0){q&2&&A.c(r)
if(!(d<p))return A.a(r,d)
r[d]=0}if(g>=0){q&2&&A.c(r)
if(!(g<p))return A.a(r,g)
r[g]=0}a5.p2=f-8-2
a5.p3=a0
return a},
ii(a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a5-2,a2=a0.p4
a2=a1<a2?a2:a7
s=B.a.A(1,a0.a.b)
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
c+=a0.Z(a3,a4,a1+c,e+c,a2)
b=a1+c
if(b===a2)break
a=e+c
if(!(a>=0&&a<i))return A.a(a3,a)
a=a3[a]
if(!(b>=0&&b<i))return A.a(a3,b)
if(a<a3[b]){j&2&&A.c(m)
if(!(h>=0&&h<l))return A.a(m,h)
m[h]=k
if(k<=a9){h=-1
break}h=d+1
if(!(h<l))return A.a(m,h)
k=m[h]
g=c}else{j&2&&A.c(m)
if(!(n>=0&&n<l))return A.a(m,n)
m[n]=k
if(k<=a9){n=-1
break}if(!(d<l))return A.a(m,d)
k=m[d]
f=c
n=d}}if(h>=0){j&2&&A.c(m)
if(!(h<l))return A.a(m,h)
m[h]=0}if(n>=0){j&2&&A.c(m)
if(!(n<l))return A.a(m,n)
m[n]=0}},
hw(a,b,c,d,e){var s=this.p2
if(s<d)s=d
while(s<c)s+=this.em(a,b,s,c,d,e)
this.p2=c},
em(a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.v(a9,b0,a5.f,a5.e),a7=a5.b
if(!(a6<a7.length))return A.a(a7,a6)
s=a7[a6]
r=b0+2
a7.$flags&2&&A.c(a7)
a7[a6]=r
a7=a5.as
q=(r&a7)<<1>>>0
p=q+1
o=a5.a1(b1,b2,B.a.A(1,a5.a.b))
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
a+=a5.Z(a8,a9,b0+a,c+a,b3)
if(a>d){a0=c+a
if(a0>l)l=a0
d=a}a1=b0+a
if(a1===b3)break
a2=c+a
if(!(a2>=0&&a2<h))return A.a(a8,a2)
a2=a8[a2]
if(!(a1>=0&&a1<h))return A.a(a8,a1)
if(a2<a8[a1]){i&2&&A.c(r)
if(!(g>=0&&g<j))return A.a(r,g)
r[g]=s
if(c<=m){g=-1
break}g=b+1
if(!(g<j))return A.a(r,g)
s=r[g]
f=a}else{i&2&&A.c(r)
if(!(p>=0&&p<j))return A.a(r,p)
r[p]=s
if(c<=m){p=-1
break}if(!(b<j))return A.a(r,b)
s=r[b]
e=a
p=b}}if(g>=0){i&2&&A.c(r)
if(!(g<j))return A.a(r,g)
r[g]=0}if(p>=0){i&2&&A.c(r)
if(!(p<j))return A.a(r,p)
r[p]=0}a3=l-(b0+8)
if(d>384){a4=d-384
a4=a4<192?a4:192
if(a4>a3)a3=a4}return a3},
dO(b9,c0,c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this
if(c1<b8.p2)return 0
b8.hw(b9,c0,c1,c2,c3)
s=b8.ax
r=s-1
q=b8.a1(c1,c2,B.a.A(1,b8.a.b))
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
c=s+b8.Z(b9,c0,n,f+s,c3)
if(c>r){e=c5?1:0
i&2&&A.c(j)
if(!(h<4096))return A.a(j,h)
j[h]=o-e+1
k&2&&A.c(l)
l[h]=c;++h
if(c>c6||c1+c>=c3)return h
r=c}}if(m&&r<3){f=b8.CW
if(f<c2)f=c2
for(n=b8.ch,m=32-b8.ay,e=n.$flags|0;f<c1;){b=B.a.ad(A.uy(c0.getUint32(f,!0)<<8>>>0,506832829),m);++f
e&2&&A.c(n)
if(!(b<n.length))return A.a(n,b)
n[b]=f}b8.CW=c1
m=b8.ig(c0,c1)
if(!(m<n.length))return A.a(n,m)
a=n[m]
a0=a-1
if(a!==0&&a0>=q&&c1-a0<262144){c=b8.Z(b9,c0,c1,a0,c3)
if(c>=3){i&2&&A.c(j)
j[0]=c1-a0+3
k&2&&A.c(l)
l[0]=c
if(c>c6||c1+c>=c3){b8.p2=c1+1
return 1}r=c
h=1}}}a1=A.v(c0,c1,b8.f,b8.e)
n=b8.b
if(!(a1<n.length))return A.a(n,a1)
a=n[a1]
m=c1+2
n.$flags&2&&A.c(n)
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
c+=b8.Z(b9,c0,c1+c,a0+c,c3)
if(c>r){b4=a0+c
if(b4>a4)a4=b4
i&2&&A.c(j)
if(!(h<4096))return A.a(j,h)
j[h]=c1-a0+3
k&2&&A.c(l)
l[h]=c;++h
if(c>4096||c1+c>=c3)break
r=c}b5=a0+c
if(!(b5>=0&&b5<a8))return A.a(b9,b5)
b5=b9[b5]
b6=c1+c
if(!(b6>=0&&b6<a8))return A.a(b9,b6)
if(b5<b9[b6]){b&2&&A.c(m)
if(!(a9>=0&&a9<e))return A.a(m,a9)
m[a9]=a
if(a0<=a6){a9=-1
break}a9=b3+1
if(!(a9<e))return A.a(m,a9)
a=m[a9]
b0=c}else{b&2&&A.c(m)
if(!(a3>=0&&a3<e))return A.a(m,a3)
m[a3]=a
if(a0<=a6){a3=-1
break}if(!(b3<e))return A.a(m,b3)
a=m[b3]
b1=c
a3=b3}a7=b2}if(a9>=0){b&2&&A.c(m)
if(!(a9<e))return A.a(m,a9)
m[a9]=0}if(a3>=0){b&2&&A.c(m)
if(!(a3<e))return A.a(m,a3)
m[a3]=0}b7=a4-8
n=c1+1
b8.p2=b7>n?b7:n
return h},
cO(a,b,c,d){var s,r,q,p,o,n=a*3,m=b*3
if(c>3){s=this.k3
r=m+2
q=n+1
if(!(q>=0&&q<12297))return A.a(s,q)
q=s[q]
s.$flags&2&&A.c(s)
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
s.$flags&2&&A.c(s)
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
q=s[q]}s.$flags&2&&A.c(s)
if(!(r<12297))return A.a(s,r)
s[r]=q
q=m+1
if(!(n>=0&&n<12297))return A.a(s,n)
r=s[n]
if(!(q<12297))return A.a(s,q)
s[q]=r
if(!(m<12297))return A.a(s,m)
s[m]=o},
eu(e2,e3,e4,e5,e6,e7,e8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this,d8=e5-8,d9=d7.k4,e0=d7.a,e1=e0.r
d9.ch=e1>2?2:e1
d9.je(e2,e4,e5)
e1=d7.ok
s=d7.p1
e1.a=s
r=s==null
q=r?null:s.e
e1.b=q==null?0:q
q=r?null:s.f
e1.c=q==null?0:q
e1.f=e1.e=e1.d=0
if(!r)e1.eO(s,0,e5-e4)
p=e0.f
p=p<4095?p:4095
e0=d7.p4
o=e4===(e6>e0?e6:e0)?e4+1:e4
e0=d7.p2
d7.CW=e0<e6?d7.p2=e6:e0
for(e0=d7.k1,s=d7.id,r=d7.k2,q=s.$flags|0,n=r.$flags|0,m=e0.$flags|0,l=d7.k3,k=d7.go,j=k.$flags|0,i=l.$flags|0,h=d7.dy,g=d7.fr,f=d7.ax,e=d7.fy,d=e.$flags|0,c=e4;o<d8;){b=o-c
a=e1.fi(h,g,d7.dO(e2,e3,o,e6,e5,e8,b===0,p),o-e4,e5-o,f)
if(a===0){++o
continue}q&2&&A.c(s)
s[0]=0
m&2&&A.c(e0)
e0[0]=b
a0=d9.au(b)
j&2&&A.c(k)
k[0]=a0
a0=e8[0]
i&2&&A.c(l)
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
n&2&&A.c(r)
r[a7]=a9
e0[a7]=0
k[a7]=k[0]+d9.fg(a9,a7)+d9.au(0)}else{b1=d9.ff(a9)
for(;a7<=b0;++a7){if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=a7
n&2&&A.c(r)
r[a7]=a9
e0[a7]=0
k[a7]=k[0]+b1+d9.fe(a7)+d9.au(0)}}}a5=a7-1
if(!(a7>=0&&a7<4099))return A.a(k,a7)
k[a7]=1073741824
for(b2=1;a2=!1,b2<=a5;++b2){b3=o+b2
a0=b2-1
if(!(a0<4099))return A.a(e0,a0)
b4=e0[a0]+1
b5=k[a0]+d9.dj(e2,b3-1,1)+d9.au(b4)-d9.au(b4-1)
if(!(b2<4099))return A.a(k,b2)
b6=k[b2]
if(b5<=b6){b7=s[b2]
b8=r[b2]
b9=e0[b2]
k[b2]=b5
s[b2]=s[a0]
c0=r[a0]
n&2&&A.c(r)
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
c3=d9.au(1)-d9.au(0)
if(d9.ch>=1&&b9===0&&c3<0&&b3<e5){c4=b6+d9.dj(e2,b3,1)+c3
if(c4<b5+d9.dj(e2,b3,1)+d9.au(b4+1)-d9.au(b4)){a0=b2+1
if(!(a0<4099))return A.a(k,a0)
a0=c4<k[a0]}else a0=!1
if(a0){c5=b2-b7
a0=b2+1
if(!(a0<4099))return A.a(s,a0)
s[a0]=b7
r[a0]=b8
if(!(c5>=0&&c5<4099))return A.a(e0,c5)
d7.cO(c5,a0,b8,e0[c5]===0)
e0[a0]=1
k[a0]=c4
if(a5<a0)a5=a0}}}if(e0[b2]===0){a0=b2-s[b2]
b6=r[b2]
if(!(a0>=0&&a0<4099))return A.a(e0,a0)
d7.cO(a0,b2,b6,e0[a0]===0)}if(b3>d8)continue
if(b2===a5)break
if(d9.ch===0){a0=b2+1
if(!(a0<4099))return A.a(k,a0)
a0=k[a0]<=k[b2]+128}else a0=!1
if(a0)continue
c6=k[b2]+d9.au(0)
c7=b2*3
if(!(c7<12297))return A.a(l,c7)
a0=l[c7]
d&2&&A.c(e)
e[0]=a0
a0=c7+1
if(!(a0<12297))return A.a(l,a0)
e[1]=l[a0]
a0=c7+2
if(!(a0<12297))return A.a(l,a0)
e[2]=l[a0]
a=e1.fi(h,g,d7.dO(e2,e3,b3,e6,e5,e,e0[b2]===0,p),b3-e4,e5-b3,f)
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
d1=c6+d9.fg(a9,d0)
if(a7<=a5){if(!(a7>=0&&a7<4099))return A.a(k,a7)
a0=d1<k[a7]}else a0=!0
if(a0){while(a5<a7){++a5
if(!(a5>=0&&a5<4099))return A.a(k,a5)
k[a5]=1073741824
e0[a5]=1}if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=d0
n&2&&A.c(r)
r[a7]=a9
e0[a7]=0
k[a7]=d1}else break}else for(a0=c6+d9.ff(a9),d0=b0;d0>=c9;--d0){a7=b2+d0
d1=a0+d9.fe(d0)
if(a7<=a5){if(!(a7>=0&&a7<4099))return A.a(k,a7)
b6=d1<k[a7]}else b6=!0
if(b6){while(a5<a7){++a5
if(!(a5>=0&&a5<4099))return A.a(k,a5)
k[a5]=1073741824
e0[a5]=1}if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=d0
n&2&&A.c(r)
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
d7.cO(b2,4098,a3,e0[b2]===0)
a0=l[12294]
e8.$flags&2&&A.c(e8)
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
e8.$flags&2&&A.c(e8)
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
n&2&&A.c(r)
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
continue}d9.jd(e2,c,d5,a9,d0)
e7.a7(0,e2,c,d5,a9,d0-3)
c+=d5+d0
o=c}d9.ck()}e7.bl(e2,c,e5)},
hH(a,b){var s=this,r=s.p2
if(s.rx||r===b){s.p2=b
return}if(b-r>384){s.cF(a,r,r+96)
r=b-32}s.cF(a,r,b)
s.p2=b},
el(a,b,c){var s,r,q,p=this,o=B.a.A(a,p.r),n=p.db,m=p.dx,l=(o^m)>>>0,k=n.length
if(!(l<k))return A.a(n,l)
s=p.x
r=(n[l]-1&s)>>>0
s=r===0?s:r
n.$flags&2&&A.c(n)
n[l]=s
l=p.cx
q=(o|s)>>>0
l.$flags&2&&A.c(l)
if(!(q<l.length))return A.a(l,q)
l[q]=c+1
m=(q^m)>>>0
if(!(m<k))return A.a(n,m)
n[m]=b},
cF(a,b,c){var s,r,q,p
for(s=this.Q,r=this.f,q=b;q<c;){p=A.v(a,q,r,s)
this.el(p>>>8,p&255,q);++q}},
aT(a,b,c,d,e){return A.m2(a,b,c,d,e)},
Z(a,b,c,d,e){return A.m2(a,b,c,d,e)},
ig(a,b){var s=a.getUint32(b,!0)<<8,r=s&65535
return B.a.ad(r*42941+((s>>>16)*42941+r*7733&65535)*65536>>>0,32-this.ay)}}
A.iT.prototype={
a5(a){var s=a+1,r=B.a.gC(s)-1
if(this.ch===0)return r<<8>>>0
return(r<<8>>>0)+B.a.aV(s<<8>>>0,r)},
je(a,b,c){var s,r,q,p,o,n,m,l=this
l.CW=!1
if(l.f===0){if(c-b<=8)l.CW=!0
s=l.cx
if(s!=null){l.ib(s)
l.eB()
l.ck()
return}r=l.a
B.j.N(r,0,256,0)
for(q=a.length,p=r.$flags|0,o=b;o<c;++o){if(!(o>=0&&o<q))return A.a(a,o)
n=a[o]
if(!(n<256))return A.a(r,n)
m=r[n]
p&2&&A.c(r)
r[n]=m+1}l.e=l.ea(r,8,!1)
r=l.b
B.j.N(r,0,36,1)
r.$flags&2&&A.c(r)
r[0]=4
r[1]=2
l.f=A.ln(r)
B.j.N(l.c,0,53,1)
l.r=53
r=l.d
B.j.N(r,0,32,1)
for(q=r.$flags|0,o=0;o<11;++o){p=B.ed[o]
q&2&&A.c(r)
r[o]=p}l.w=A.ln(r)}else{l.e=l.bU(l.a,12)
l.f=l.bU(l.b,11)
l.r=l.bU(l.c,11)
l.w=l.bU(l.d,11)}l.eB()
l.ck()},
ib(a){var s,r,q,p,o,n,m,l=this
l.CW=!1
l.e=0
for(s=l.a,r=s.$flags|0,q=a.b,p=0,o=0;p<256;++p){n=p>a.r?0:q[p]
m=n!==0?B.a.n(1,11-n):1
r&2&&A.c(s)
s[p]=m
o+=m
l.e=o}l.f=A.lm(l.b,l.cy,36)
l.r=A.lm(l.c,l.dx,53)
l.w=A.lm(l.d,l.db,32)},
eB(){var s,r,q,p,o,n=this
for(s=n.x,r=n.a,q=s.$flags|0,p=0;p<256;++p){o=n.a5(r[p])
q&2&&A.c(s)
s[p]=o}for(s=n.y,r=n.b,q=s.$flags|0,p=0;p<36;++p){o=n.a5(r[p])
q&2&&A.c(s)
s[p]=o}for(s=n.z,r=n.c,q=s.$flags|0,p=0;p<53;++p){o=n.a5(r[p])
q&2&&A.c(s)
s[p]=o}for(s=n.Q,r=n.d,q=s.$flags|0,p=0;p<32;++p){o=n.a5(r[p])
q&2&&A.c(s)
s[p]=o}},
ck(){var s=this
s.as=s.a5(s.e)
s.at=s.a5(s.f)
s.ax=s.a5(s.r)
s.ay=s.a5(s.w)},
ea(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=0,p=0;p<s;++p){if(c)o=1
else o=a[p]>0?1:0
n=o+B.a.aV(a[p],b)
r&2&&A.c(a)
a[p]=n
q+=n}return q},
bU(a,b){var s=A.ln(a),r=B.a.b1(s,b)
if(r<=1)return s
return this.ea(a,B.a.gC(r)-1,!0)},
dj(a,b,c){var s,r,q,p,o,n,m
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
au(a){var s,r,q,p,o=this
if(o.CW)return o.a5(a)
if(a===131072)return 256+o.au(131071)
s=A.oi(a)
r=$.he()
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]
q=o.at
p=o.y
if(!(s<36))return A.a(p,s)
return(r<<8>>>0)+q-p[s]},
fg(a,b){var s,r,q,p,o,n=this,m=B.a.gC(a)-1,l=b-3
if(n.CW)return n.a5(l)+(16+m<<8>>>0)
s=n.ay
r=n.Q
if(!(m>=0&&m<32))return A.a(r,m)
q=(m<<8>>>0)+(s-r[m])
if(n.ch<2&&m>=20)q+=(m-19)*2*256
p=A.lZ(l)
s=$.ev()
if(!(p>=0&&p<s.length))return A.a(s,p)
s=s[p]
r=n.ax
o=n.z
if(!(p<53))return A.a(o,p)
return q+((s<<8>>>0)+(r-o[p]))+51},
ff(a){var s,r,q,p=this,o=B.a.gC(a)-1
if(p.CW)return 16+o<<8>>>0
s=p.ay
r=p.Q
if(!(o>=0&&o<32))return A.a(r,o)
q=(o<<8>>>0)+(s-r[o])
return(p.ch<2&&o>=20?q+(o-19)*2*256:q)+51},
fe(a){var s,r,q,p,o=this,n=a-3
if(o.CW)return o.a5(n)
s=A.lZ(n)
r=$.ev()
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]
q=o.ax
p=o.z
if(!(s<53))return A.a(p,s)
return(r<<8>>>0)+(q-p[s])},
jd(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(s=a.length,r=g.a,q=r.$flags|0,p=g.x,o=p.$flags|0,n=0;n<c;++n){m=b+n
if(!(m>=0&&m<s))return A.a(a,m)
l=a[m]
if(!(l<256))return A.a(r,l)
k=r[l]+2
q&2&&A.c(r)
r[l]=k
m=g.a5(k)
o&2&&A.c(p)
p[l]=m}g.e=g.e+c*2
j=A.oi(c)
s=g.y
r=g.b
if(!(j>=0&&j<36))return A.a(r,j)
q=r[j]+1
r.$flags&2&&A.c(r)
r[j]=q
q=g.a5(q)
s.$flags&2&&A.c(s)
s[j]=q;++g.f
i=B.a.gC(d)-1
q=g.Q
s=g.d
if(!(i>=0&&i<32))return A.a(s,i)
r=s[i]+1
s.$flags&2&&A.c(s)
s[i]=r
r=g.a5(r)
q.$flags&2&&A.c(q)
q[i]=r;++g.w
h=A.lZ(e-3)
r=g.z
q=g.c
if(!(h>=0&&h<53))return A.a(q,h)
s=q[h]+1
q.$flags&2&&A.c(q)
q[h]=s
s=g.a5(s)
r.$flags&2&&A.c(r)
r[h]=s;++g.r}}
A.iU.prototype={
iF(a,b,c,d){var s,r,q,p=this
p.b=0
s=b.r
if(s<=4)return 0
p.c=a
p.d=b
p.e=c
p.f=d
p.cW(0,s)
r=p.a
q=p.b
r.$flags&2&&A.c(r)
if(!(q<198))return A.a(r,q)
r[q]=s
return q},
cW(a,b){var s,r,q,p,o=this
if(b-a<300||o.b>=196)return
s=B.a.p(a+b,2)
r=o.cE(a,b)
if(o.cE(a,s)+o.cE(s,b)<r){o.cW(a,s)
q=o.a
p=o.b++
q.$flags&2&&A.c(q)
if(!(p<198))return A.a(q,p)
q[p]=s
o.cW(s,b)}},
cE(a,b){var s,r,q,p=this,o=p.d
o===$&&A.e()
s=o.c9(0,a)
o=p.d
r=b===o.r?o.e:s+o.c9(a,b)
o=p.e
o===$&&A.e()
q=p.c
q===$&&A.e()
q=o.dd(q,p.d.a,s,r)
o=p.f
o===$&&A.e()
return q+o.dd(p.c,p.d,a,b)+3}}
A.iZ.prototype={
j(a){return"ZstdSequencesException: "+this.a}}
A.iW.prototype={
gj4(){var s=this.r
if(s===$)s=this.r=new Uint8Array(8)
return s},
dk(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
for(s=a.w,r=a.x,q=a.y,p=f.a,o=p.$flags|0,n=f.b,m=n.$flags|0,l=f.c,k=l.$flags|0,j=0;j<3;++j){i=B.L[j]
if(!(j<s.length))return A.a(s,j)
h=s[j]
if(!(j<r.length))return A.a(r,j)
g=r[j]
if(!(j<q.length))return A.a(q,j)
f.d4(i,j,h,g,q[j])
g=B.L[j]
o&2&&A.c(p)
p[j]=g
if(!(j<q.length))return A.a(q,j)
g=q[j]
m&2&&A.c(n)
n[j]=g
k&2&&A.c(l)
l[j]=2}},
iz(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(b>=c)A.th()
s=b
m=B.d.v(a,s)
r=null
if(m<128){r=m
l=s
if(typeof l!=="number")return l.u()
s=l+1}else if(m<255){l=s
if(typeof l!=="number")return l.u()
if(l+2>c)A.nP()
l=s
if(typeof l!=="number")return l.u();++l
if(l>>>0!==l||l>=a.length)return A.a(a,l)
r=(m-128<<8>>>0)+a[l]
l=s
if(typeof l!=="number")return l.u()
s=l+2}else{l=s
if(typeof l!=="number")return l.u()
if(l+3>c)A.nP()
l=s
if(typeof l!=="number")return l.u();++l
k=a.length
if(l>>>0!==l||l>=k)return A.a(a,l)
l=a[l]
j=s
if(typeof j!=="number")return j.u()
j+=2
if(j>>>0!==j||j>=k)return A.a(a,j)
r=l+(a[j]<<8>>>0)+32512
j=s
if(typeof j!=="number")return j.u()
s=j+3}if(J.O(r,0)){if(!J.O(s,c))A.rc()
i=a0.c
if(i>a3)A.qU()
s=a1.e
l=a1.c
k=s+i
B.d.G(l,s,k,l,s+a3+64)
a1.e=k
return}l=s
if(typeof l!=="number")return l.bJ()
if(l>=c)A.r4()
h=B.d.v(a,s)
l=s
if(typeof l!=="number")return l.u()
s=l+1
if((h&3)!==0)A.t4()
l=s
k=d.cT(a,s,c,0,h>>>6&3)
if(typeof l!=="number")return l.u()
s=l+k
k=s
l=d.cT(a,s,c,1,h>>>4&3)
if(typeof k!=="number")return k.u()
s=k+l
l=s
k=d.cT(a,s,c,2,h>>>2&3)
if(typeof l!=="number")return l.u()
s=l+k
k=s
if(typeof k!=="number")return A.b9(k)
q=c-k
l=q
if(typeof l!=="number")return l.cj()
if(l<=0)A.tg()
p=null
o=4
try{l=q
k=o
if(typeof l!=="number")return l.bJ()
if(typeof k!=="number")return A.b9(k)
if(l>=k)p=d.fm(a,A.j(a,0,null),s,q,a0,a1,a2,r,a3)
else{l=d.gj4()
B.d.N(l,0,o,0)
k=o
j=q
if(typeof k!=="number")return k.u()
if(typeof j!=="number")return A.b9(j)
B.d.G(l,o,k+j,a,s)
g=d.w
if(g===$){f=A.j(l,0,null)
d.w!==$&&A.od()
d.w=f
g=f}p=d.fm(l,g,o,q,a0,a1,a2,r,a3)}}catch(e){l=A.ae(e)
if(t.b8.b(l)){n=l
A.rQ(n)}else throw e}a1.sj7(p)},
cT(a,b,c,d,e){var s,r,q,p,o,n=this
if(!(d<3))return A.a(B.L,d)
s=B.L[d]
switch(e){case 0:r=n.a
q=B.d2[d]
r.$flags&2&&A.c(r)
r[d]=q
q=n.b
r=B.dv[d]
q.$flags&2&&A.c(q)
q[d]=r
r=n.c
r.$flags&2&&A.c(r)
r[d]=1
return 0
case 1:if(b>=c)A.t9()
if(!(b>=0&&b<a.length))return A.a(a,b)
p=a[b]
if(p>B.am[d])A.t8(p)
r=n.x
r.$flags&2&&A.c(r)
if(!(s<1440))return A.a(r,s)
r[s]=s
r=n.y
r.$flags&2&&A.c(r)
r[s]=0
r=n.z
q=$.mn()[d]
if(!(p<q.length))return A.a(q,p)
q=q[p]
r.$flags&2&&A.c(r)
r[s]=q
q=n.Q
r=$.mm()[d]
if(!(p<r.length))return A.a(r,p)
r=r[p]
q.$flags&2&&A.c(q)
q[s]=r
r=n.a
r.$flags&2&&A.c(r)
r[d]=s
r=n.b
r.$flags&2&&A.c(r)
r[d]=0
r=n.c
r.$flags&2&&A.c(r)
r[d]=2
return 1
case 2:r=n.d
o=A.oa(a,b,c,r,B.am[d],B.dC[d])
q=o.c
n.d4(s,d,r,o.b,q)
r=n.a
r.$flags&2&&A.c(r)
r[d]=s
r=n.b
r.$flags&2&&A.c(r)
r[d]=q
q=n.c
q.$flags&2&&A.c(q)
q[d]=2
return o.d
default:if(n.c[d]===0)A.t1()
return 0}}}
A.iY.prototype={
j(a){return"ZstdSequencesEncoderException: "+this.a}}
A.iV.prototype={
a7(a,b,c,d,e,f){var s,r,q,p,o,n=this
if(d>0){s=n.e
B.d.G(n.a,s,s+d,b,c)
n.e+=d}s=n.r
r=s<<2>>>0
q=n.f
q.$flags&2&&A.c(q)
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
c9(a,b){var s,r,q,p,o
for(s=a*4,r=b*4,q=this.f,p=q.length,o=0;s<r;s+=4){if(!(s<p))return A.a(q,s)
o+=q[s]}return o},
j2(a,b){var s,r,q,p,o,n
for(s=a*4,r=b*4,q=this.f,p=q.length,o=0;s<r;s+=4){n=s+1
if(!(n<p))return A.a(q,n)
o+=q[n]+3}return o},
bl(a,b,c){var s,r=c-b
if(r>0){s=this.e
B.d.G(this.a,s,s+r,a,b)
this.e+=r}}}
A.ef.prototype={
ar(){var s,r=this
if(r.r){s=r.a
r.a=r.b
r.b=s}r.c=r.d
r.e=r.f}}
A.iX.prototype={
iI(a,b,c,d,e){var s,r,q,p,o,n,m=this,l=e-d
m.ei()
if(l<128){s=b+1
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))return A.a(a,b)
a[b]=l}else{s=b+1
r=a.$flags|0
q=s+1
if(l<32512){p=B.a.m(l,8)
r&2&&A.c(a)
r=a.length
if(!(b>=0&&b<r))return A.a(a,b)
a[b]=p+128
if(!(s>=0&&s<r))return A.a(a,s)
a[s]=l&255
s=q}else{r&2&&A.c(a)
r=a.length
if(!(b>=0&&b<r))return A.a(a,b)
a[b]=255
p=l-32512
if(!(s>=0&&s<r))return A.a(a,s)
a[s]=p&255
s=q+1
p=B.a.m(p,8)
if(!(q>=0&&q<r))return A.a(a,q)
a[q]=p}}if(l===0)return s-b
m.e1(c,d,e)
q=s+1
r=m.e6(a,q,c,l,e)
p=m.as
o=m.at
n=m.ax
a.$flags&2&&A.c(a)
if(!(s>=0&&s<a.length))return A.a(a,s)
a[s]=(p<<6|o<<4|n<<2)>>>0
return m.iq(a,q+r,c,d,e)-b},
dd(a,b,c,d){var s=this,r=d-c,q=r>=128?1:0,p=r>=32512?1:0,o=2+q+p
if(r===0)return o
s.ei()
s.e1(b,c,d)
return o+s.e6(a,0,b,r,d)+A.lo(s.as,s.a,35,s.x,$.kT(),6,$.he(),r)+A.lo(s.at,s.b,31,s.y,$.kV(),5,null,r)+A.lo(s.ax,s.c,52,s.z,$.kU(),6,$.ev(),r)},
ei(){var s,r,q,p
for(s=[this.x,this.y,this.z],r=s.length,q=0;q<r;++q){p=s[q]
p.r=!1
p.d=p.c
p.f=p.e}},
e1(a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this.a
B.j.N(a6,0,64,0)
s=this.b
B.j.N(s,0,32,0)
r=this.c
B.j.N(r,0,64,0)
q=$.mk()
p=$.ml()
o=$.he()
n=$.ev()
m=a7.f
l=a9*4
for(k=a8*4,j=m.length,i=o.length,h=n.length,g=a6.$flags|0,f=s.$flags|0,e=r.$flags|0,d=q.length,c=p.length;k<l;k+=4){if(!(k<j))return A.a(m,k)
b=m[k]
if(b<64){if(!(b>=0&&b<d))return A.a(q,b)
a=q[b]}else a=A.d5(b)+19
a0=k+1
if(!(a0<j))return A.a(m,a0)
a1=m[a0]
if(a1<128){if(!(a1>=0&&a1<c))return A.a(p,a1)
a2=p[a1]}else a2=A.d5(a1)+36
a0=k+2
if(!(a0<j))return A.a(m,a0)
a3=A.d5(m[a0])
a0=k+3
if(!(a>=0&&a<i))return A.a(o,a)
a4=o[a]
if(!(a2>=0&&a2<h))return A.a(n,a2)
a5=n[a2]
m.$flags&2&&A.c(m)
if(!(a0<j))return A.a(m,a0)
m[a0]=(a|a2<<6|a3<<12|a4<<18|a5<<23)>>>0
a5=a&63
a4=a6[a5]
g&2&&A.c(a6)
a6[a5]=a4+1
a4=a3&31
a5=s[a4]
f&2&&A.c(s)
s[a4]=a5+1
a5=a2&63
a4=r[a5]
e&2&&A.c(r)
r[a5]=a4+1}},
e6(a,b,c,d,e){var s,r,q,p,o,n=this,m=c.f,l=(e-1<<2>>>0)+3
if(!(l<m.length))return A.a(m,l)
s=m[l]
r=n.d0(a,b,n.a,d,35,9,$.kT(),6,n.x,s&63)
q=b+r.b
p=n.d0(a,q,n.b,d,31,8,$.kV(),5,n.y,B.a.m(s,12)&63)
q+=p.b
o=n.d0(a,q,n.c,d,52,9,$.kU(),6,n.z,B.a.m(s,6)&63)
n.as=r.a
n.at=p.a
n.ax=o.a
return q+o.b-b},
d0(a,b,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=1099511627776
a6.f=a6.d=a6.r=!1
for(s=a0.length,r=0,q=0,p=0,o=0;o<=a2;++o){if(!(o<s))return A.a(a0,o)
n=a0[o]
if(n===0)continue
if(n>q){q=n
r=o}p=o}m=a4.length-1
l=p<=m
if(q===a1){if(l&&a1<=2)return d.cY(a4,m,a5,a6)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))return A.a(a,b)
a[b]=r
d.h0(a6.b,r)
a6.r=!0
return B.et}s=d.Q
if(s<3){if(l&&a6.e&&a1<1000){a6.f=a6.d=!0
return B.ay}k=B.a.m(B.a.A(1,a5)*(9-s),3)
if(l)s=a1<k||q<B.a.al(a1,a5-1)
else s=!1
if(s)return d.cY(a4,m,a5,a6)
j=A.m0(a3,a1,p)
d.e5(a0,a1,p,j,a7)
s=d.d
i=A.kP(a,b,s,p,j)
a6.b.bj(s,p,j,d.e,d.f,d.r)
a6.d=a6.r=!0
return new A.bF(2,i)}j=A.m0(a3,a1,p)
h=l?A.n5(a4,a5,a0,p):c
g=a6.c?A.n4(a6.a,a0,p):-1
f=g<0?c:B.a.m(g,8)
s=d.d
A.m_(s,a0,a1,p,j,a1>=2048)
e=(A.kP(d.w,0,s,p,j)<<3>>>0)+A.q2(a0,p,a1)
if(l&&h<=f&&h<=e)return d.cY(a4,m,a5,a6)
if(f<=e){a6.d=!0
a6.f=a6.e
return B.ay}d.e5(a0,a1,p,j,a7)
i=A.kP(a,b,s,p,j)
a6.b.bj(s,p,j,d.e,d.f,d.r)
a6.d=a6.r=!0
return new A.bF(2,i)},
e5(a,b,c,d,e){var s,r,q
if(!(e<a.length))return A.a(a,e)
s=a[e]
if(s>1){a.$flags&2&&A.c(a)
a[e]=s-1
r=b-1}else r=b
q=A.m_(this.d,a,r,c,d,r>=2048)
a.$flags&2&&A.c(a)
a[e]=s
if(!q)throw A.b(new A.iY("One code takes every sequence",null,null))},
cY(a,b,c,d){d.b.bj(a,b,c,this.e,this.f,this.r)
d.r=!0
return B.es},
dk(a){var s,r=this
if(!a.e)return
s=a.x
if(0>=s.length)return A.a(s,0)
r.cL(r.x,a,0,s[0])
r.cL(r.y,a,1,31)
if(2>=s.length)return A.a(s,2)
r.cL(r.z,a,2,s[2])},
cL(a,b,c,d){var s,r=a.a,q=b.w
if(!(c<q.length))return A.a(q,c)
q=q[c]
s=b.y
if(!(c<s.length))return A.a(s,c)
r.bj(q,d,s[c],this.e,this.f,this.r)
a.e=a.c=!0},
ar(){this.x.ar()
this.y.ar()
this.z.ar()},
h0(a,b){var s,r,q,p=this
for(s=p.d,r=s.$flags|0,q=0;q<=b;++q){r&2&&A.c(s)
if(!(q<53))return A.a(s,q)
s[q]=0}r&2&&A.c(s)
if(!(b<53))return A.a(s,b)
s[b]=1
a.bj(s,b,0,p.e,p.f,p.r)},
iq(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=new A.dX(A.j(a0,0,null),a1),b=this.x,a=b.r?b.b:b.a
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
m=r.b6(B.a.m(n,6)&63)
b=B.a.m(n,12)&63
l=s.b6(b)
k=a.b6(n&63)
if(!(p>=0&&p<o))return A.a(q,p)
c.M(0,q[p],B.a.m(n,18)&31)
j=p+1
if(!(j<o))return A.a(q,j)
c.M(0,q[j],B.a.m(n,23)&31)
c.W()
j=p+2
if(!(j<o))return A.a(q,j)
c.M(0,q[j],b)
c.W()
i=a3*4
for(a1=p-4;a1>=i;a1-=4){b=a1+3
if(!(b<o))return A.a(q,b)
h=q[b]
g=B.a.m(h,12)&63
f=B.a.m(h,18)&31
e=B.a.m(h,23)&31
d=g+e+f
l=s.aE(c,l,g)
m=r.aE(c,m,B.a.m(h,6)&63)
k=a.aE(c,k,h&63)
if(d>=31)c.W()
if(!(a1<o))return A.a(q,a1)
c.M(0,q[a1],f)
b=a1+1
if(!(b<o))return A.a(q,b)
c.M(0,q[b],e)
if(d>56)c.W()
b=a1+2
if(!(b<o))return A.a(q,b)
c.M(0,q[b],g)
c.W()}c.M(0,m,r.c)
c.W()
c.M(0,l,s.c)
c.W()
c.M(0,k,a.c)
c.W()
return c.a8()}}
A.fB.prototype={
e9(a,b,c,d){var s
this.c=B.a.U(a,d)
s=B.a.B(a,d)*2097152+b
this.d=B.a.U(s,d)
this.e=B.a.U(B.a.B(s,d)*2097152+c,d)},
er(a){var s=this,r=2097152,q=a*s.e,p=a*s.d+B.a.p(q,r)
s.w=B.a.B(q,r)
s.r=B.a.B(p,r)
s.f=a*s.c+B.a.p(p,r)}}
A.j_.prototype={
gk(a){return this.f+this.e-this.w},
aP(a){var s,r,q,p,o,n=this,m=n.e
if(m+a<=n.d)return
s=n.b
r=s!=null
if(r){q=n.w
if(q>0&&m-q>=n.a){p=n.c
B.d.G(p,0,m-q,p,q)
q=n.e
p=n.w
q=n.e=q-p
m=n.y
n.y=m>p?m-p:0
m=n.w=0
o=q
q=m
m=o}if(q===0&&a===n.x&&m>=n.a+a){n.cH(s,n.y,m)
m=n.f
r=n.e
n.f=m+r
n.r=r
n.y=n.e=0
return}}n.hB(a,r)},
cH(a,b,c){var s,r,q
for(s=b;s<c;s=q){r=c-s
r=r<1048576?r:1048576
q=s+r
a.ak(A.z(this.c,s,q))}},
hB(a,b){var s,r,q=this,p=q.e,o=p+a,n=q.d
if(n===0)n=o
s=b?q.w+q.a+2*a:0
while(n<o){n=n<<1>>>0
if(b&&n>=33554432){n=s
break}}if(b&&n>s)n=s
if(n<o)n=o
r=new Uint8Array(n+32)
B.d.I(r,0,p,q.c)
q.c=r
q.d=n},
sj7(a){this.e=A.w(a)}}
A.iq.prototype={
da(a,b,c){var s,r,q
t.L.a(a)
s=A.dL(B.m,32768)
r=this.jj(a)
if(r!=null&&r>0){q=A.pS(r,a.length,131072)
s.aP(b<q?b:q)}A.nZ(s,b,new A.it(this,!0,!0,a,s))
return A.pT(s.aR())},
jj(a){var s,r,q,p,o,n,m,l,k,j
t.L.a(a)
s=a
r=0
q=0
try{m=this.a
for(;;){l=r
if(typeof l!=="number")return l.u()
if(!(l+4<=J.a7(s)))break
A:{p=A.ir(s,r)
l=p
if(typeof l!=="number")return l.bJ()
if(l>=407710288){l=p
if(typeof l!=="number")return l.cj()
l=l<=407710303}else l=!1
if(l){l=r
k=r
if(typeof k!=="number")return k.u()
k=A.ir(s,k+4)
if(typeof l!=="number")return l.u()
r=l+(8+k)
break A}if(!J.O(p,4247762216))return null
l=r
if(typeof l!=="number")return l.u()
o=A.o9(s,l+4,J.a7(s),m)
n=o.c
if(n==null)return null
l=q
if(typeof l!=="number")return l.u()
q=l+n
l=r
if(typeof l!=="number")return l.u()
r=this.ih(s,l+4+o.a,o)}}}catch(j){return null}return q},
iu(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
t.hc.a(b7)
s=b4.length
r=0
if(J.O(s,0))throw A.b(A.aD("No frame: the input is empty"))
m=b6==null
l=!m
k=b8 instanceof A.dA
j=b8==null
i=this.a
h=this.b
for(;;){g=r
f=s
if(typeof g!=="number")return g.aI()
if(typeof f!=="number")return A.b9(f)
if(!(g<f))break
A:{g=r
if(typeof g!=="number")return g.u()
f=s
if(typeof f!=="number")return A.b9(f)
if(g+4>f)throw A.b(A.aD("Trailing bytes are not a frame"))
e=A.ir(b4,r)
if(e>=407710288&&e<=407710303){g=r
if(typeof g!=="number")return g.u()
f=s
if(typeof f!=="number")return A.b9(f)
if(g+8>f)throw A.b(A.aD("Skippable frame header is truncated"))
g=r
if(typeof g!=="number")return g.u()
d=A.ir(b4,g+4)
g=r
if(typeof g!=="number")return g.u()
f=s
if(typeof f!=="number")return A.b9(f)
if(g+8+d>f)throw A.b(A.aD("Skippable frame is truncated"))
g=r
if(typeof g!=="number")return g.u()
r=g+(8+d)
break A}if(e!==4247762216)throw A.b(A.aD("Not a zstd frame"))
g=r
if(typeof g!=="number")return g.u()
q=A.o9(b4,g+4,s,i)
p=h
if(q.d!==0)g=p==null||p.a!==q.d
else g=!1
if(g)throw A.b(A.aD("Frame needs dictionary "+q.d))
g=p
c=g==null?null:g.b.length
if(c==null)c=0
g=q.b
f=j?b6:b8
b=new A.j_(g,f,new Uint8Array(0))
b.z=k
o=b
d=q.c
if(m&&d!=null&&d>0){g=s
f=r
if(typeof g!=="number")return g.ae()
if(typeof f!=="number")return A.b9(f)
a=q.a
a0=q.b
a0=a0<131072?a0:131072
a1=B.w.p(g-f-4-a+2,3)*a0
if(a1>268435456)a1=268435456
g=d<a1?d:a1
f=q.b
f=f<131072?f:131072
o.aP(c+g+(f*2+128))}if(c>0){g=o
f=p.b
a=f.length
g.aP(a)
B.d.I(g.c,0,a,f)
g.w=g.e=a}g=new Uint8Array(0)
f=new Uint16Array(2048)
a=A.pW()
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
a3=new A.fC(a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,new Uint16Array(53))
a4=a3.giw()
a4.$5(1280,0,$.kT(),35,6)
a4.$5(1376,2,$.kU(),52,6)
a4.$5(1344,1,$.kV(),28,5)
n=new A.iv(new A.il(new A.iM(g,new A.iI(f),a,a0,a2),a3),new Uint32Array(3),A.lj())
g=r
f=q.a
if(typeof g!=="number")return g.u()
r=g+(4+f)
try{g=r
f=n.iA(b4,r,s,o,q,!0,p)
if(typeof g!=="number")return g.u()
r=g+f}finally{if(l){g=o
b3=g.b
if(b3!=null&&g.e>g.w){f=g.y
a=g.w
f=f>a?f:a
g.cH(b3,f,g.e)
g.f=g.f+(g.e-g.w)
g.y=g.r=g.w=g.e=0}}else{b7.toString
B.b.l(b7,A.z(o.c,o.w,o.e))}}}}},
ih(a,b,c){var s,r,q,p,o,n,m
for(s=a.length,r=b;;){if(r+3>s)throw A.b(A.aD("Block header is truncated"))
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
A.it.prototype={
$1(a){var s=this,r=s.b
return A.o1("zstd",r,s.c,new A.is(s.a,s.d,r,s.e,a))},
$S:19}
A.is.prototype={
$0(){var s=this
s.a.iu(s.b,s.c,s.d,null,s.e)
return!0},
$S:18}
A.iu.prototype={
iL(a,b,c){var s,r
t.L.a(a)
s=a.length
r=A.dL(B.m,s<32768?s+64:null)
this.iM(A.dt(a,B.m,null,null),r,!0,c)
return r.aR()},
iK(a,b){return this.iL(a,b,null)},
iM(a,b,c,d){var s,r,q,p,o,n,m,l
try{q=A.lj()
p=new Uint32Array(3)
o=A.pR()
n=a.gk(0)
m=d==null?this.a:d
new A.iw(q,p,o).iO(a,n,b,!0,this.b,m)}catch(l){s=A.ae(l)
r=A.c3(l)
q=s
if(A.o4(q)&&!(q instanceof A.bM))q=new A.bM("zstd: "+A.B(q),null,null)
A.mA(q,r)}}}
A.dA.prototype={
bL(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.b(A.hE("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
K(a){this.bL(1)
this.b.K(a)},
aZ(a,b){t.L.a(a)
this.bL(a.length)
this.b.aZ(a,b)},
ak(a){return this.aZ(a,null)},
bG(a){this.bL(a.gk(0))
this.b.bG(a)},
bF(a,b){this.bL(b)
this.b.bF(a,b)},
cn(a,b){return this.b.cn(a,b)}}
A.bG.prototype={
M(a,b,c){var s,r,q=this,p=q.b+c
q.b=p>>>0
s=q.a
r=p>=4294967296?1:0
q.a=s+b+r>>>0},
bH(a,b){var s=this
s.a=(s.a^a)>>>0
s.b=(s.b^b)>>>0},
Y(a,b){var s=this,r=s.b,q=r&65535,p=r>>>16,o=b&65535,n=b>>>16,m=q*o,l=q*n,k=p*o,j=(m>>>16)+(l&65535)+(k&65535)
s.a=(j>>>16)+(l>>>16)+(k>>>16)+p*n+A.nJ(s.a,b)+A.nJ(r,a)>>>0
s.b=(m&65535|(j&65535)<<16)>>>0},
az(a){var s=this,r=32-a,q=s.a,p=B.a.A(q,a),o=s.b,n=B.a.ad(o,r)
s.b=(B.a.A(o,a)|B.a.ad(q,r))>>>0
s.a=(p|n)>>>0},
cm(a){var s,r,q=this
if(a>=32){q.b=B.a.ad(q.a,a-32)
q.a=0
return}s=B.a.bg(q.b,a)
r=q.a
q.b=(s|B.a.n(r,32-a))>>>0
q.a=B.a.bg(r,a)}}
A.ic.prototype={
gcr(){var s,r=this,q=r.z
if(q===$){s=A.j(r.y,0,null)
r.z!==$&&A.od()
r.z=s
q=s}return q},
ab(){var s,r=this,q=3266489917,p=r.c,o=p.a=r.a,n=p.b=r.b
p.M(0,2654435761,2246822535)
p.M(0,q,668265295)
p=r.d
p.a=o
p.b=n
p.M(0,q,668265295)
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
aj(a,b,c){var s,r,q,p,o,n=this
if(c<=0)return
n.w+=c
s=n.x
if(s>0){r=32-s
if(c<r){B.d.G(n.y,s,s+c,a,b)
n.x+=c
return}B.d.G(n.y,s,32,a,b)
n.dM(n.gcr(),0,1)
n.x=0
q=b+r
p=c-r}else{p=c
q=b}o=B.a.m(p,5)
if(o>0){n.dM(A.j(a,0,null),q,o)
s=o<<5>>>0
q+=s
p-=s}if(p>0){B.d.G(n.y,0,p,a,q)
n.x=p}},
bd(){var s,r,q,p,o,n,m=this,l=4294967296,k=3266489917,j=668265295,i=2654435761,h=2246822535,g=2654435833,f=new A.bG(0,0)
if(m.w>=32){s=m.r
r=m.c
q=r.a
p=r.b
s.a=q
s.b=p
s.az(1)
p=s.a
s=s.b
f.a=p
f.b=s
s=m.d
m.cp(f,s,7)
p=m.e
m.cp(f,p,12)
q=m.f
m.cp(f,q,18)
m.bS(f,r)
m.bS(f,s)
m.bS(f,p)
m.bS(f,q)}else{f.a=m.a
f.b=m.b
f.M(0,668265263,374761413)}s=m.w
f.M(0,B.a.p(s,l),B.a.B(s,l))
o=m.x
for(s=m.r,n=0;o>=8;){s.b=s.a=0
r=m.gcr()
q=r.getUint32(n+4,!0)
r=r.getUint32(n,!0)
p=$.hc()
p.a=q
p.b=r
p.Y(k,j)
s.M(0,p.a,p.b)
s.az(31)
s.Y(i,h)
p=s.a
r=s.b
f.a=(f.a^p)>>>0
f.b=(f.b^r)>>>0
f.az(27)
f.Y(i,h)
f.M(0,2246822519,3266489955)
n+=8
o-=8}if(o>=4){r=m.gcr().getUint32(n,!0)
s.a=0
s.b=r
s.Y(i,h)
f.bH(s.a,s.b)
f.az(23)
f.Y(k,j)
f.M(0,374761393,g)
n+=4
o-=4}for(r=m.y;o>0;){if(!(n<32))return A.a(r,n)
q=r[n]
s.a=0
s.b=q
s.Y(668265263,374761413)
q=s.a
p=s.b
f.a=(f.a^q)>>>0
f.b=(f.b^p)>>>0
f.az(11)
f.Y(i,h);++n;--o}s=$.hc()
r=f.a
q=f.b
s.a=r
s.b=q
s.cm(33)
f.bH(s.a,s.b)
f.Y(k,j)
q=f.a
r=f.b
s.a=q
s.b=r
s.cm(29)
f.bH(s.a,s.b)
f.Y(374761393,g)
r=f.a
q=f.b
s.a=r
s.b=q
s.cm(32)
f.bH(s.a,s.b)
return f},
dM(a,b,c){var s,r,q,p,o,n,m,l,k,j=this,i=3266489917,h=668265295,g=2654435761,f=2246822535
for(s=j.c,r=j.d,q=j.e,p=j.f,o=b,n=0;n<c;++n){m=a.getUint32(o+4,!0)
l=a.getUint32(o,!0)
k=$.hc()
k.a=m
k.b=l
k.Y(i,h)
s.M(0,k.a,k.b)
s.az(31)
s.Y(g,f)
l=a.getUint32(o+12,!0)
m=a.getUint32(o+8,!0)
k.a=l
k.b=m
k.Y(i,h)
r.M(0,k.a,k.b)
r.az(31)
r.Y(g,f)
m=a.getUint32(o+20,!0)
l=a.getUint32(o+16,!0)
k.a=m
k.b=l
k.Y(i,h)
q.M(0,k.a,k.b)
q.az(31)
q.Y(g,f)
l=a.getUint32(o+28,!0)
m=a.getUint32(o+24,!0)
k.a=l
k.b=m
k.Y(i,h)
p.M(0,k.a,k.b)
p.az(31)
p.Y(g,f)
o+=32}},
cp(a,b,c){var s=this.r,r=b.a,q=b.b
s.a=r
s.b=q
s.az(c)
a.M(0,s.a,s.b)},
bS(a,b){var s=this.r
s.b=s.a=0
A.pO(s,b.a,b.b)
a.bH(s.a,s.b)
a.Y(2654435761,2246822535)
a.M(0,2246822519,3266489955)}}
A.bM.prototype={}
A.dd.prototype={}
A.eB.prototype={}
A.dh.prototype={
ed(){return"ByteOrder."+this.b}}
A.je.prototype={}
A.eY.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
fH(a,b){var s,r=this,q=r.b
if(q==null)return A.dt(A.i([],t.t),B.m,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.e()
a=s-b}return A.dt(q,r.a,a,b)},
cd(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
jl(a){var s,r,q=this,p=q.b
if(p==null||a>p.length-q.c)return null
s=q.c
r=A.z(p,s,s+a)
q.c+=a
return r},
jc(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.d.G(a,b,b+q,p,r)
this.c+=q
return q},
fp(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.b(A.a8(q,0,r,"position",null))
return J.c7(B.d.gP(n),o.b.byteOffset+o.c,s)}}
A.eZ.prototype={
ds(){var s=this,r=s.cd(),q=s.cd(),p=s.cd(),o=s.cd()
if(s.a===B.H)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dr(a){var s=this,r=s.fH(a,s.c)
s.c=s.c+r.gk(0)
return r},
sd5(a){this.a=t.c.a(a)}}
A.b5.prototype={
aR(){return J.c7(B.d.gP(this.c),this.c.byteOffset,this.b)},
aP(a){var s,r=this.c
if(a>r.length){s=new Uint8Array(a)
B.d.I(s,0,this.b,r)
this.c=s}},
K(a){var s,r,q=this
if(q.b===q.c.length)q.hs()
s=q.c
r=q.b++
s.$flags&2&&A.c(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
aZ(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.bQ(r-p)
B.d.I(q,s,r,a)
o.b+=b},
ak(a){return this.aZ(a,null)},
bG(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.bQ(r-p)
p=a.b
if(p!=null)B.d.G(q,s,r,p,a.c)
o.b+=n
return},
bF(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.bQ(r-p)
o=s-a
if(a>=b)B.d.G(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.c(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
cn(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.c7(B.d.gP(s.c),s.c.byteOffset+a,b-a)},
bQ(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.d.I(s,0,this.b,r)
this.c=s},
hs(){return this.bQ(null)},
gk(a){return this.b}}
A.bS.prototype={
aR(){return this.cn(0,this.gk(this))},
sd5(a){this.a=t.c.a(a)}}
A.hl.prototype={}
A.ey.prototype={
bo(){var s=this
return A.fc(["packageName",s.a,"versionName",s.b,"versionCode",s.c,"certificateSha256",s.d,"replacedSlots",s.e,"bytes",s.f],t.N,t.K)}}
A.kv.prototype={
$2(a,b){A.d1(this.a)
this.b.$2(a,b)},
$S:1}
A.ks.prototype={
$2(a,b){this.a.$2(0.06+a*0.4,b)},
$S:1}
A.kt.prototype={
$2(a,b){return this.a.$2(0.46+a*0.29,"writingApk")},
$S:1}
A.ku.prototype={
$2(a,b){return this.a.$2(0.75+a*0.22,"signing")},
$S:1}
A.kp.prototype={
$1(a){var s
t.I.a(a)
s=A.bg("^classes(\\d*)\\.dex$",!0)
return s.b.test(a.a)},
$S:27}
A.kq.prototype={
$1(a){var s=0,r=A.I(t.V),q,p=this,o,n,m,l,k,j,i,h,g
var $async$$1=A.J(function(b,c){if(b===1)return A.F(c,r)
for(;;)switch(s){case 0:h=p.a
if(h.a9(a)){h=h.v(0,a)
h.toString
q=h
s=1
break}o=p.b,n=o.length,m=p.d,l=null,k=0
case 3:if(!(k<o.length)){s=5
break}j=o[k]
g=A
s=6
return A.k(m.aa(j.a,33554432),$async$$1)
case 6:i=g.u7(c,a)
if(i==null){s=4
break}if(l!=null)throw A.b(A.aE("unsupportedApk","Duplicate Application definition: "+a))
l=i
case 4:o.length===n||(0,A.Z)(o),++k
s=3
break
case 5:if(l==null)throw A.b(A.aE("unsupportedApk","Missing Application definition: "+a))
h.i(0,a,l)
q=l
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$$1,r)},
$S:23}
A.kf.prototype={
$1(a){return A.A(a).toUpperCase()},
$S:22}
A.kg.prototype={
$2(a,b){var s
if(a<0.1)s="unpackingRsg"
else s=a<0.4?"injecting":"repackingRsg"
return this.a.$2(a,s)},
$S:1}
A.k5.prototype={
$1(a){return this.a.getUint32(a,!0)},
$S:17}
A.bL.prototype={}
A.k9.prototype={
$1(a){return new A.bL(this.c,a==null,a)},
$0(){return this.$1(null)},
$S:24}
A.jZ.prototype={
$1(a){return A.lE(a)},
$S:25}
A.kB.prototype={
$1(a){return this.a.bY(0,new A.kC(a))},
$S:5}
A.kC.prototype={
$1(a){return B.e.F(this.a,A.A(a))},
$S:5}
A.hm.prototype={}
A.jD.prototype={}
A.e6.prototype={}
A.co.prototype={}
A.k1.prototype={
$1(a){t.e1.a(a)
return a.a===this.a&&a.d},
$S:26}
A.jf.prototype={
fQ(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=g.length,e=!0
if(f>=112){if(0>=f)return A.a(g,0)
if(g[0]===100){if(1>=f)return A.a(g,1)
if(g[1]===101){if(2>=f)return A.a(g,2)
if(g[2]===120){if(3>=f)return A.a(g,3)
if(g[3]===10){if(7>=f)return A.a(g,7)
e=g[7]!==0}}}}}if(e)throw A.b(B.bR)
s=A.bz(B.d.aK(g,4,7),0,null)
if(!A.ce(["035","037","038","039","040"],t.N).F(0,s))throw A.b(A.aE("unsupportedApk","Unsupported DEX version "+s))
if(h.q(32)!==f||h.q(36)!==112||h.q(40)!==305419896)throw A.b(B.bx)
if(h.q(8)!==A.nu(g,12))throw A.b(B.cf)
g=B.a5.H(A.z(g,32,null))
r=J.cE(20,t.S)
for(q=0;q<20;++q)r[q]=q
if(!B.b.c5(r,new A.jh(h,g.a)))throw A.b(B.bA)
g=h.q(108)
h.c!==$&&A.oe()
h.c=g
if(g<112||B.a.B(g,4)!==0||h.q(104)!==f-g)throw A.b(B.bG)
p=h.q(44)
o=h.q(48)
if(p===0?o!==0:!h.bR(o,p))throw A.b(B.bT)
n=A.i([],t.u)
for(e=h.b,m=0;m<6;++m){l=B.dj[m]
k=l.a
if(!(k>=0&&k<=f&&4<=f-k))A.d(B.c)
j=e.getUint32(k,!0)
k+=4
if(!(k>=0&&k<=f&&4<=f-k))A.d(B.c)
i=e.getUint32(k,!0)
if(j===0){if(i!==0)throw A.b(B.bL)}else{if(i<112||B.a.B(i,4)!==0||j>B.a.U(g-i,l.b)||i>g)throw A.b(B.bn)
B.b.l(n,new A.a0(i,i+j*l.b))}}B.b.b9(n,new A.ji())
for(g=n.length,q=1;q<g;++q)if(n[q].a<n[q-1].b)throw A.b(B.cR)
h.hL()},
bR(a,b){var s=!1
if(a>=0){s=this.a.length
s=a<=s&&b<=s-a}return s},
aS(a,b){var s=this.c
s===$&&A.e()
if(a<s)throw A.b(B.v)
if(!this.bR(a,b))A.d(B.c)},
hc(a){return this.aS(a,1)},
R(a){if(!this.bR(a,2))A.d(B.c)
return this.b.getUint16(a,!0)},
q(a){if(!this.bR(a,4))A.d(B.c)
return this.b.getUint32(a,!0)},
hL(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.q(52)
g.aS(f,4)
s=g.q(f)
if(B.a.B(f,4)!==0||s>B.a.p(g.a.length-f-4,12))throw A.b(B.bu)
r=A.ai(t.S,t.R)
for(q=g.b,p=f+4,o=g.a.length,n=-1,m=0;m<s;++m,n=h){l=p+m*12
if(!(l<=o&&2<=o-l))A.d(B.c)
k=q.getUint16(l,!0)
j=l+4
if(!(j<=o&&4<=o-j))A.d(B.c)
i=q.getUint32(j,!0)
j=l+8
if(!(j<=o&&4<=o-j))A.d(B.c)
h=q.getUint32(j,!0)
j=l+2
if(!(j<=o&&2<=o-j))A.d(B.c)
if(q.getUint16(j,!0)!==0||i===0||h>=o||h<n||r.a9(k))throw A.b(B.c_)
r.i(0,k,new A.a0(i,h))}if(!J.O(r.v(0,0),B.el)||!J.O(r.v(0,4096),new A.a0(1,f)))throw A.b(B.cz)
for(m=1;m<=6;++m){p=m*8
j=48+p
if(!(j<=o&&4<=o-j))A.d(B.c)
i=q.getUint32(j,!0)
p=52+p
if(!(p<=o&&4<=o-p))A.d(B.c)
h=q.getUint32(p,!0)
if(i===0?r.a9(m):!J.O(r.v(0,m),new A.a0(i,h)))throw A.b(B.b8)}},
a2(a){var s,r,q,p,o,n
for(s=this.a,r=s.length,q=0,p=0;p<5;++p,a=o){if(!(a<=r&&1<=r-a))A.d(B.c)
o=a+1
if(!(a<r))return A.a(s,a)
n=s[a]
if(p===4&&n>15)throw A.b(B.bm)
q+=(n&127)*B.a.A(1,p*7)
if((n&128)===0)return new A.a0(q,o)}throw A.b(B.bX)},
V(a){if(a>=this.q(56))throw A.b(B.b0)
return this.d.fj(a,new A.jg(this,a))},
aX(a){var s=this
if(a>=s.q(64))throw A.b(B.k)
return s.V(s.q(s.q(68)+a*4))},
bz(a){var s,r=this,q=r.q(80)
if(a>=q)throw A.b(B.bv)
s=r.q(84)+a*8
return r.aX(r.R(s))+"->"+r.V(r.q(s+4))+":"+r.aX(r.R(s+2))},
iW(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.q(52),d=f.q(e)
for(s=f.b,r=f.a.length,q=e+4,p=0;p<d;++p){o=q+p*12
if(!(o<=r&&2<=r-o))A.d(B.c)
if(s.getUint16(o,!0)!==8)continue
n=o+4
if(!(n<=r&&4<=r-n))A.d(B.c)
m=s.getUint32(n,!0)
n=o+8
if(!(n<=r&&4<=r-n))A.d(B.c)
l=s.getUint32(n,!0)
n=f.c
n===$&&A.e()
if(l<n)A.d(B.v)
if(!(l<=r&&m*8<=r-l))A.d(B.c)
if(B.a.B(l,4)!==0)throw A.b(B.a9)
for(k=0;k<m;++k){j=l+k*8
if(!(j<=r&&2<=r-j))A.d(B.c)
i=s.getUint16(j,!0)
n=j+4
if(!(n<=r&&2<=r-n))A.d(B.c)
h=s.getUint16(n,!0)
n=!0
if(i<=8){g=j+2
if(!(g<=r&&2<=r-g))A.d(B.c)
if(s.getUint16(g,!0)===0){n=j+6
if(!(n<=r&&2<=r-n))A.d(B.c)
n=s.getUint16(n,!0)!==0}}if(n)throw A.b(B.ab)
if(i>=4){if(f.av(h)===u.k)return!0}else f.bz(h)}}return!1},
av(a){return this.e.fj(a,new A.jj(this,a))},
eJ(a){var s,r,q,p,o,n,m
for(s=this.a,r=s.length,q=0,p=0,o=0;o<5;++o,a=n){if(!(a<=r&&1<=r-a))A.d(B.c)
n=a+1
if(!(a<r))return A.a(s,a)
m=s[a]
if(o===4&&m>7&&m<120)throw A.b(B.bz)
q+=(m&127)*B.a.A(1,p)
p+=7
if((m&128)===0)return new A.a0((m&64)!==0?q-B.a.A(1,p):q,n)}throw A.b(B.bW)},
h3(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.q(a8+12),a6=a4.R(a8+6),a7=a8+16+a5*2
if(a6===0)return a7
if((a5&1)===1){if(a4.R(a7)!==0)throw A.b(B.ag)
a7+=2}s=a6*8
a4.aS(a7,s+1)
r=a7+s
q=a4.a2(r)
p=q.b
s=q.a
o=a4.a.length
if(s>o-p)throw A.b(B.ae)
n=A.aZ(t.S)
for(m=a4.b,l=64<=o,k=4<=o-64,j=68<=o,i=4<=o-68,h=0;h<s;++h){n.l(0,p-r)
g=a4.eJ(p)
p=g.b
f=g.a
e=Math.abs(f)
if(!(l&&k))A.d(B.c)
if(e>m.getUint32(64,!0))throw A.b(B.ai)
for(d=0;d<e;++d){c=a4.a2(p)
b=c.a
if(!(l&&k))A.d(B.c)
if(b>=m.getUint32(64,!0))A.d(B.k)
if(!(j&&i))A.d(B.c)
b=m.getUint32(68,!0)+b*4
if(!(b<=o&&4<=o-b))A.d(B.c)
a4.V(m.getUint32(b,!0))
a=a4.a2(c.b)
p=a.b
if(a.a>=a5)throw A.b(B.a8)}if(f<=0){a=a4.a2(p)
p=a.b
if(a.a>=a5)throw A.b(B.a8)}}for(a0=0,h=0;h<a6;++h,a0=a3){a1=a7+h*8
if(!(a1<=o&&4<=o-a1))A.d(B.c)
a2=m.getUint32(a1,!0)
s=a1+4
if(!(s<=o&&2<=o-s))A.d(B.c)
a3=a2+m.getUint16(s,!0)
s=!0
if(a2>=a0)if(a2<a3)if(a3<=a5){s=a1+6
if(!(s<=o&&2<=o-s))A.d(B.c)
s=!n.F(0,m.getUint16(s,!0))}if(s)throw A.b(B.af)}return p},
fz(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this
t.cJ.a(b0)
s=a9.c
r=a8.q(s+12)
q=a8.R(s+6)
if(q===0)return!0
p=s+16+r*2
if((r&1)===1){if(a8.R(p)!==0)throw A.b(B.ag)
p+=2}o=q*8
a8.aS(p,o+1)
n=p+o
m=a8.a2(n)
l=m.b
o=m.a
k=a8.a.length
if(o>k-l)throw A.b(B.ae)
j=A.aZ(t.S)
for(i=a8.b,h=64<=k,g=4<=k-64,f=68<=k,e=4<=k-68,d=0;d<o;++d){j.l(0,l-n)
c=a8.eJ(l)
l=c.b
b=c.a
a=Math.abs(b)
if(!(h&&g))A.d(B.c)
if(a>i.getUint32(64,!0))throw A.b(B.ai)
for(a0=0;a0<a;++a0){a1=a8.a2(l)
a2=a1.a
if(!(h&&g))A.d(B.c)
if(a2>=i.getUint32(64,!0))A.d(B.k)
if(!(f&&e))A.d(B.c)
a2=i.getUint32(68,!0)+a2*4
if(!(a2<=k&&4<=k-a2))A.d(B.c)
a8.V(i.getUint32(a2,!0))
a3=a8.a2(a1.b)
l=a3.b
a2=a3.a
if(b0.F(0,a2))a2=a2>=b1&&a2<b2
else a2=!0
if(a2)return!1}if(b<=0){a3=a8.a2(l)
l=a3.b
b=a3.a
if(b0.F(0,b))b=b>=b1&&b<b2
else b=!0
if(b)return!1}}for(a4=0,d=0;d<q;++d,a4=a7){a5=p+d*8
if(!(a5<=k&&4<=k-a5))A.d(B.c)
a6=i.getUint32(a5,!0)
o=a5+4
if(!(o<=k&&2<=k-o))A.d(B.c)
a7=a6+i.getUint16(o,!0)
o=!0
if(a6>=a4)if(a6<a7)if(a7<=r)if(b0.F(0,a6))if(!(a7!==r&&!b0.F(0,a7))){o=a5+6
if(!(o<=k&&2<=k-o))A.d(B.c)
o=!j.F(0,i.getUint16(o,!0))}if(o)throw A.b(B.af)
if(a6<b2&&a7>b1)return!1}return!0},
il(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this
if(a2>=a1.q(88))throw A.b(B.a7)
s=a1.q(92)+a2*8
r=a1.R(s)
q=a1.R(s+2)
p=a1.q(s+4)
if(r!==a3||q>=a1.q(72))throw A.b(B.bt)
o=a1.aX(r)
n=a1.V(p)
m=a1.q(76)+q*12
l=a1.V(a1.q(m))
k=a1.aX(a1.q(m+4))
j=a1.q(m+8)
if(j!==0){a1.aS(j,4)
i=a1.q(j)
if(B.a.B(j,4)!==0||i>B.a.p(a1.a.length-j-4,2))throw A.b(B.U)
for(h=a1.b,g=j+4,f=a1.a.length,e=64<=f,d=4<=f-64,c=68<=f,b=4<=f-68,a=0;a<i;++a){a0=g+a*2
if(!(a0<=f&&2<=f-a0))A.d(B.c)
a0=h.getUint16(a0,!0)
if(!(e&&d))A.d(B.c)
if(a0>=h.getUint32(64,!0))A.d(B.k)
if(!(c&&b))A.d(B.c)
a0=h.getUint32(68,!0)+a0*4
if(!(a0<=f&&4<=f-a0))A.d(B.c)
a1.V(h.getUint32(a0,!0))}}else i=0
return o===u.u&&n==="NeedLoadCacheLib"&&l==="Z"&&k==="Z"&&i===0},
dv(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.i([],t.e),a7=A.aZ(t.N),a8=A.i([],t.u),a9=a5.f,b0=a5.b,b1=a5.a.length,b2=a5.r,b3=88<=b1,b4=4<=b1-88,b5=t.S,b6=t.h9,b7=b6.h("bv<a5.E>"),b8=80<=b1,b9=4<=b1-80,c0=84<=b1,c1=4<=b1-84,c2=b6.h("a5.E"),c3=t.t,c4=96<=b1,c5=4<=b1-96,c6=100<=b1,c7=4<=b1-100,c8=64<=b1,c9=4<=b1-64,d0=68<=b1,d1=4<=b1-68,d2=0
for(;;){if(!(c4&&c5))A.d(B.c)
if(!(d2<b0.getUint32(96,!0)))break
A:{if(!(c6&&c7))A.d(B.c)
s=b0.getUint32(100,!0)+d2*32
if(!(s<=b1&&4<=b1-s))A.d(B.c)
r=b0.getUint32(s,!0)
if(!(c8&&c9))A.d(B.c)
if(r>=b0.getUint32(64,!0))A.d(B.k)
if(!(d0&&d1))A.d(B.c)
q=b0.getUint32(68,!0)+r*4
if(!(q<=b1&&4<=b1-q))A.d(B.c)
p=a5.V(b0.getUint32(q,!0))
if(!a7.l(0,p))throw A.b(B.bi)
q=s+24
if(!(q<=b1&&4<=b1-q))A.d(B.c)
o=b0.getUint32(q,!0)
if(o===0)break A
q=a5.c
q===$&&A.e()
if(o<q)A.d(B.v)
if(!(o<=b1&&1<=b1-o))A.d(B.c)
n=A.i([],c3)
for(m=0;m<4;++m){l=a5.a2(o)
B.b.l(n,l.a)
o=l.b}k=new A.ch(n,0,2,b6)
k.fP(n,0,2,b5)
k=new A.bv(k,k.gk(0),b7)
while(k.t()){j=k.d
if(j==null)j=c2.a(j)
if(!(b8&&b9))A.d(B.c)
if(j>b0.getUint32(80,!0))throw A.b(B.cb)
for(i=0,m=0;m<j;++m){h=a5.a2(o)
g=h.a
i+=g
o=a5.a2(h.b).b
if(!(b8&&b9))A.d(B.c)
f=!0
if(i<b0.getUint32(80,!0))if(!(m!==0&&g===0)){if(!(c0&&c1))A.d(B.c)
g=b0.getUint32(84,!0)+i*8
if(!(g<=b1&&2<=b1-g))A.d(B.c)
g=b0.getUint16(g,!0)!==r}else g=f
else g=f
if(g)throw A.b(B.bd)}}e=A.aZ(b5)
for(k=p===u.u,d=2;d<4;++d){if(!(d<n.length))return A.a(n,d)
c=n[d]
if(!(b3&&b4))A.d(B.c)
if(c>b0.getUint32(88,!0))throw A.b(B.bP)
for(j=d===2,i=0,m=0;m<c;++m){h=a5.a2(o)
g=h.a
i+=g
b=a5.a2(h.b)
a=a5.a2(b.b)
o=a.b
if(e.l(0,i))g=m!==0&&g===0
else g=!0
if(g)throw A.b(B.cC)
a0=a5.il(i,r)
g=a.a
if(g!==0){if(g<q)A.d(B.v)
if(!(g<=b1&&16<=b1-g))A.d(B.c)
f=!0
if(B.a.B(g,4)===0){if(!(g<=b1&&2<=b1-g))A.d(B.c)
a1=b0.getUint16(g,!0)
a2=g+2
if(!(a2<=b1&&2<=b1-a2))A.d(B.c)
if(a1>=b0.getUint16(a2,!0)){f=g+12
if(!(f<=b1&&4<=b1-f))A.d(B.c)
f=b0.getUint32(f,!0)>B.a.p(b1-g-16,2)}}if(f)throw A.b(B.cN)
f=g+8
if(!(f<=b1&&4<=b1-f))A.d(B.c)
a3=b0.getUint32(f,!0)
if(a3!==0){if(a3<q)A.d(B.v)
if(!(a3<=b1&&1<=b1-a3))A.d(B.c)}B.b.l(a8,new A.a0(g,a5.h3(g)))}a4=new A.e6(i,b.a,g,j)
B.b.l(a9,a4)
if(k)B.b.l(b2,a4)
if(a0)B.b.l(a6,a4)}}}++d2}B.b.b9(a8,new A.jl())
for(a9=a8.length,d2=1;d2<a9;++d2)if(a8[d2].a<a8[d2-1].b)throw A.b(B.c0)
return a6}}
A.jh.prototype={
$1(a){var s,r
A.w(a)
s=this.a.a
r=12+a
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return r===s[a]},
$S:7}
A.ji.prototype={
$2(a,b){var s=t.R
return B.a.J(s.a(a).a,s.a(b).a)},
$S:16}
A.jg.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=i.q(i.q(60)+this.b*4)
i.hc(h)
s=i.a2(h)
h=s.b
r=A.i([],t.t)
for(q=s.a,i=i.a,p=i.length;;){if(!(h<=p&&1<=p-h))A.d(B.c)
o=h+1
if(!(h<p))return A.a(i,h)
n=i[h]
if(n===0)break
if(n<128){B.b.l(r,n)
h=o}else if((n&224)===192){if(!(o<=p&&1<=p-o))A.d(B.c)
h=o+1
if(!(o<p))return A.a(i,o)
m=i[o]
l=(n&31)*64+(m&63)
if((m&192)===128)k=l<128&&l!==0
else k=!0
if(k)throw A.b(B.V)
B.b.l(r,l)}else{if((n&240)===224){if(!(o<=p&&2<=p-o))A.d(B.c)
h=o+1
if(!(o<p))return A.a(i,o)
m=i[o]
o=h+1
if(!(h<p))return A.a(i,h)
j=i[h]
l=(n&15)*4096+(m&63)*64+(j&63)
if((m&192)!==128||(j&192)!==128||l<2048)throw A.b(B.V)
B.b.l(r,l)}else throw A.b(B.V)
h=o}if(r.length>q)throw A.b(B.aa)}if(r.length!==q)throw A.b(B.aa)
return A.bz(r,0,null)},
$S:13}
A.jj.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b,b=this.a,a=b.q(88)
if(c>=a)throw A.b(B.a7)
s=b.q(92)+c*8
r=b.aX(b.R(s))
q=b.V(b.q(s+4))
p=b.R(s+2)
if(p>=b.q(72))throw A.b(B.a6)
o=b.q(76)+p*12
n=b.aX(b.q(o+4))
m=b.q(o+8)
l=A.i([],t.s)
if(m!==0){b.aS(m,4)
k=b.q(m)
if(B.a.B(m,4)!==0||k>B.a.p(b.a.length-m-4,2))throw A.b(B.U)
for(c=m+4,a=b.a.length,j=64<=a,i=4<=a-64,h=68<=a,g=4<=a-68,f=b.b,e=0;e<k;++e){d=c+e*2
if(!(d<=a&&2<=a-d))A.d(B.c)
d=f.getUint16(d,!0)
if(!(j&&i))A.d(B.c)
if(d>=f.getUint32(64,!0))A.d(B.k)
if(!(h&&g))A.d(B.c)
d=f.getUint32(68,!0)+d*4
if(!(d<=a&&4<=a-d))A.d(B.c)
B.b.l(l,b.V(f.getUint32(d,!0)))}}c=new A.jk()
if(b.V(b.q(o))!==J.oT(c.$1(n),new A.aA(l,t.dG.a(c),t.dv).bn(0)))throw A.b(B.cp)
return r+"->"+q+"("+B.b.bn(l)+")"+n},
$S:13}
A.jk.prototype={
$1(a){A.A(a)
return B.e.am(a,"L")||B.e.am(a,"[")?"L":a},
$S:22}
A.jl.prototype={
$2(a,b){var s=t.R
return B.a.J(s.a(a).a,s.a(b).a)},
$S:16}
A.hj.prototype={}
A.hn.prototype={
bh(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=0;q<r;++q){p=s[q]
if(p.a!==a)continue
for(o=p.b,n=o.length,m=0;m<n;++m){l=o[m]
if(l.a===b)return l.d}}return null},
gaY(){var s=this.bh("manifest","package")
s=s==null?null:J.bK(s)
return s==null?"":s},
gdz(){var s=A.em(this.bh("manifest","versionCode"))
return s==null?0:s},
gdl(){var s=A.em(this.bh("uses-sdk","minSdkVersion"))
return s==null?1:s},
gde(){var s=this.bh("application","extractNativeLibs")
if(s==null)return null
if(!A.cY(s))throw A.b(B.cu)
return s!==0},
gbi(){var s=this.bh("application","name"),r=s==null?null:J.bK(s)
if(r==null)r=""
if(B.e.am(r,"."))return this.gaY()+r
if(r.length!==0&&!B.e.F(r,"."))return this.gaY()+"."+r
return r},
jm(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="com.talkweb.securitypay.HookApplication"
if(h.gbi()===g)return new Uint8Array(A.U(h.a))
if(a.length===0||h.gbi()!==a)throw A.b(B.ba)
s=h.e
r=A.R(s)
q=new A.ag(s,r.h("r(1)").a(new A.hq()),r.h("ag<1>")).gaJ(0).b
p=A.R(q)
o=new A.ag(q,p.h("r(1)").a(new A.hr()),p.h("ag<1>")).gaJ(0)
if(o.b!==3)throw A.b(B.c8)
n=o.c
q=r.h("dr<1,+(ab,aa)>")
p=q.h("ag<l.E>")
m=A.b_(new A.ag(new A.dr(s,r.h("l<+(ab,aa)>(1)").a(new A.hs()),q),q.h("r(l.E)").a(new A.ht(n)),p),p.h("l.E"))
if(m.length!==1)throw A.b(B.bN)
s=A.b_(h.d,t.N)
B.b.i(s,n,g)
r=h.a
q=h.b
p=q+h.c
l=A.p6(A.z(r,q,p),s)
k=new A.cl(A.i([],t.a))
k.l(0,A.z(r,0,q))
k.l(0,l)
k.l(0,A.z(r,p,null))
j=k.bD()
s=A.j(j,0,null)
s.$flags&2&&A.c(s,11)
s.setUint32(4,j.length,!0)
i=A.kX(j)
if(i.gaY()!==h.gaY()||i.gdz()!==h.gdz()||i.gdl()!==h.gdl()||i.gde()!=h.gde()||i.gbi()!==g)throw A.b(B.cS)
return j}}
A.hq.prototype={
$1(a){return t.aW.a(a).a==="application"},
$S:30}
A.hr.prototype={
$1(a){return t.fv.a(a).a==="name"},
$S:31}
A.hs.prototype={
$1(a){var s,r
t.aW.a(a)
s=a.b
r=A.R(s)
return new A.aA(s,r.h("+(ab,aa)(1)").a(new A.hp(a)),r.h("aA<1,+(ab,aa)>"))},
$S:32}
A.hp.prototype={
$1(a){return new A.a0(this.a,t.fv.a(a))},
$S:33}
A.ht.prototype={
$1(a){var s=t.bz.a(a).b
return s.b===3&&s.c===this.a},
$S:34}
A.ho.prototype={
$1(a){var s,r,q,p,o=this,n=o.b,m=o.d,l=o.e,k=A.mp(m,o.a+n.getUint32(o.c+a*4,!0),l),j=k.b
if(l){s=A.mp(m,j,!0)
j=s.b
n=j+s.a
l=m.length
if(n<l){if(!(n<l))return A.a(m,n)
l=m[n]!==0}else l=!0
if(l)throw A.b(B.cL)
return B.S.bx(A.z(m,j,n))}r=k.a
l=j+r*2
if(l+2>m.length||n.getUint16(l,!0)!==0)throw A.b(B.ca)
q=J.cE(r,t.S)
for(p=0;p<r;++p)q[p]=n.getUint16(j+p*2,!0)
return A.bz(q,0,null)},
$S:12}
A.ab.prototype={}
A.aa.prototype={}
A.hu.prototype={}
A.cs.prototype={
gk(a){return this.c}}
A.jm.prototype={
fR(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a,c=d.length,b=!0
if(c>=52)if(A.k6(d,0,A.k7("7f454c46"))){if(5>=c)return A.a(d,5)
if(d[5]===1){if(6>=c)return A.a(d,6)
b=d[6]!==1}}if(b)e.an()
if(4>=c)return A.a(d,4)
s=d[4]
if(s!==1&&s!==2)e.an()
e.d!==$&&A.oe()
d=e.d=s===2
if(c<(d?64:52)||e.R(16)!==3||e.q(20)!==1)e.an()
r=e.R(18)
c=e.c
if(c==="arm64-v8a")b=!d||r!==183
else b=!1
if(!b){if(c==="armeabi-v7a")b=d||r!==40
else b=!1
b=b||!B.b.F(A.i(["arm64-v8a","armeabi-v7a"],t.s),c)}else b=!0
if(b)throw A.b(A.aE("unsupportedApk","Native ABI mismatch: "+c))
q=d?e.bE(32):e.q(28)
p=e.R(d?54:42)
o=e.R(d?56:44)
if(p!==(d?56:32)||o===0||o>128)e.an()
e.ah(q,p*o)
for(c=e.b,b=e.e,n=0;n<o;++n){m=q+n*p
e.ah(m,4)
l=c.getUint32(m,!0)
if(d)k=e.bE(m+8)
else{j=m+4
e.ah(j,4)
k=c.getUint32(j,!0)}if(d)i=e.bE(m+16)
else{j=m+8
e.ah(j,4)
i=c.getUint32(j,!0)}if(d)h=e.bE(m+32)
else{j=m+16
e.ah(j,4)
h=c.getUint32(j,!0)}if(d)g=e.bE(m+40)
else{j=m+20
e.ah(j,4)
g=c.getUint32(j,!0)}j=m+(d?4:24)
e.ah(j,4)
f=c.getUint32(j,!0)
j=l===1
if(!j&&l!==4)continue
e.ah(k,h)
if(j){if(h>g)e.an()
B.b.l(b,new A.eb([k,i,h,f]))}else e.hM(k,h)}if(b.length===0)e.an()},
an(){return A.d(A.aE("invalidApk","Invalid ELF: "+this.c))},
ah(a,b){var s=!0
s=this.a.length
s=a>s||b>s-a
if(s)this.an()},
R(a){this.ah(a,2)
return this.b.getUint16(a,!0)},
q(a){this.ah(a,4)
return this.b.getUint32(a,!0)},
bE(a){var s=this.q(a),r=this.q(a+4)
if(r>2097151)this.an()
return r*4294967296+s},
hM(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a+b
for(s=f.b,r=f.a,q=r.length,p=a;p<e;p=i){if(e-p<12)f.an()
f.ah(p,4)
o=s.getUint32(p,!0)
n=p+4
f.ah(n,4)
m=s.getUint32(n,!0)
n=p+8
f.ah(n,4)
l=s.getUint32(n,!0)
k=p+12
j=k+B.a.p(o+3,4)*4
i=j+B.a.p(m+3,4)*4
if(i>e||i<=p)f.an()
if(l===3&&o===4&&A.k6(r,k,A.k7("474e5500"))){if(m===0||m>64)f.an()
n=new Uint8Array(r.subarray(j,A.lH(j,j+m,q)))
h=A.aV(n)
g=new A.aA(n,h.h("m(x.E)").a(new A.jn()),h.h("aA<x.E,m>")).bn(0)
n=f.f
if(n.length!==0&&n!==g)f.an()
f.f=g}}},
iR(a,b){return B.b.bY(this.e,new A.jo(a,b))}}
A.jn.prototype={
$1(a){return B.e.dq(B.a.ai(A.w(a),16),2,"0")},
$S:12}
A.jo.prototype={
$1(a){var s=this.a,r=t.fC.a(a).a,q=r[0]
return s>=q&&s+this.b<=q+r[2]&&(r[3]&1)!==0&&r[1]+s-q===s},
$S:36}
A.hk.prototype={}
A.kG.prototype={
$1(a){return t.v.a(a).gfb()},
$S:2}
A.kH.prototype={
$1(a){return B.e.bq(t.v.a(a).a,16)},
$S:38}
A.kL.prototype={
$1(a){return t.v.a(a).gfb()},
$S:2}
A.ki.prototype={
$1(a){var s,r
t.v.a(a)
s=this.a.a
r=this.b.v(0,a)
r.toString
return!A.te(s,a,r)},
$S:2}
A.kj.prototype={
$2(a,b){var s=t.v
return B.a.J(s.a(a).c,s.a(b).c)},
$S:11}
A.j9.prototype={}
A.ja.prototype={
$2(a,b){var s=t.x
return B.a.J(s.a(a).c,s.a(b).c)},
$S:40}
A.jb.prototype={
$1(a){return t.x.a(a).a.toUpperCase()==="PACKAGES"},
$S:41}
A.jc.prototype={
$2(a,b){var s=t.v
return B.a.J(s.a(a).c,s.a(b).c)},
$S:11}
A.aR.prototype={
gk(a){return this.d}}
A.aQ.prototype={
gfb(){var s=this.a.toUpperCase()
return B.e.am(s,"PACKAGES/LEVELS/")&&B.e.b3(s,".RTON")&&!B.e.F(B.e.bq(s,16),"/")}}
A.d9.prototype={
bo(){var s,r,q,p,o=this.b,n=o.a.ai(0,16)
o=o.b.ai(0,16)
s=this.a
r=s.b.ai(0,16)
q=s.c.ai(0,16)
s=s.d.ai(0,16)
p=t.bB.h("aw.S").a(this.c)
return A.fc(["version",1,"n",n,"e",o,"d",r,"p",q,"q",s,"certificateDer",B.aJ.gdc().H(p)],t.N,t.K)}}
A.hv.prototype={
$1(a){var s,r=this.a.v(0,a),q=!0
if(typeof r=="string"){s=r.length
if(s!==0)if(s<=1024){q=A.bg("^[0-9a-fA-F]+$",!0)
q=!q.b.test(r)}}if(q)throw A.b(B.cO)
return A.ne(r,16)},
$S:42}
A.fK.prototype={
f0(){var s,r,q,p=A.i([],t.gn),o=this.d
for(s=this.e,r=this.a;o<s;){q=A.nL(r,o,s)
B.b.l(p,q)
o=q.e}return p}}
A.kO.prototype={
$1(a){var s,r,q=this,p=A.i5(),o=a.length,n=A.D(A.i([A.i([165],t.t),A.ad(o)],t.q))
p.aj(n,0,n.length)
p.aj(a,0,o)
s=new Uint8Array(32)
p.c1(s,0)
q.b.aj(s,0,32)
o=q.a.a+=o
r=q.d
o=r===0?1:o/r
q.c.$2(o,"\u8ba1\u7b97 APK \u7b7e\u540d\u6458\u8981")},
$S:43}
A.db.prototype={}
A.da.prototype={
j(a){return"ApkStorageException(location: "+this.a+", required: "+this.b+", available: "+A.B(this.c)+")"}}
A.cA.prototype={
j(a){return"ApkStorageAccessException("+this.b+", browser-opfs, OS null)"}}
A.d7.prototype={
aG(a){var s=0,r=A.I(t.S),q,p=this
var $async$aG=A.J(function(b,c){if(b===1)return A.F(c,r)
for(;;)switch(s){case 0:q=A.w(p.a.size)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$aG,r)},
b8(a,b){var s=0,r=A.I(t.p),q,p=this,o,n,m,l,k,j,i,h,g,f
var $async$b8=A.J(function(c,d){if(c===1)return A.F(d,r)
for(;;)switch(s){case 0:if(a<0||b<0||a>A.w(p.a.size))throw A.b(B.ah)
o=p.a
n=Math.min(b,A.w(o.size)-a)
m=new Uint8Array(n)
l=t.h,k=0
case 3:if(!(k<n)){s=5
break}j=Math.min(1048576,n-k)
i=a+k
s=6
return A.k(A.S(A.q(A.q(o.slice(i,i+j)).arrayBuffer()),l),$async$b8)
case 6:h=d
g=new Uint8Array(h,0)
if(g.length!==j)throw A.b(B.b9)
f=k+j
B.d.I(m,k,f,g)
case 4:k=f
s=3
break
case 5:q=m
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$b8,r)},
$ikY:1}
A.d8.prototype={
aG(a){var s=0,r=A.I(t.S),q,p=this
var $async$aG=A.J(function(b,c){if(b===1)return A.F(c,r)
for(;;)switch(s){case 0:q=A.w(p.a.getSize())
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$aG,r)},
b8(a,b){var s=0,r=A.I(t.p),q,p=this,o,n,m,l,k
var $async$b8=A.J(function(c,d){if(c===1)return A.F(d,r)
for(;;)switch(s){case 0:if(a<0||b<0)throw A.b(B.ah)
o=p.a
n=Math.min(b,Math.max(0,A.w(o.getSize())-a))
m=new Uint8Array(n)
for(l=0;l<n;){k=A.w(o.read(A.z(m,l,Math.min(l+1048576,n)),{at:a+l}))
if(k<=0)throw A.b(B.c1)
l+=k}q=m
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$b8,r)},
aQ(a,b){var s=0,r=A.I(t.H),q=this,p,o,n,m
var $async$aQ=A.J(function(c,d){if(c===1)return A.F(d,r)
for(;;)switch(s){case 0:if(a<0)throw A.b(B.bQ)
for(p=b.length,o=q.a,n=0;n<p;){m=A.w(o.write(A.z(b,n,Math.min(n+1048576,p)),{at:a+n}))
if(m<=0)throw A.b(A.au("OPFS write made no progress"))
n+=m}return A.G(null,r)}})
return A.H($async$aQ,r)},
bp(a,b){var s=0,r=A.I(t.H),q,p=this
var $async$bp=A.J(function(c,d){if(c===1)return A.F(d,r)
for(;;)switch(s){case 0:q=p.a.truncate(b)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$bp,r)},
W(){var s=0,r=A.I(t.H),q,p=this
var $async$W=A.J(function(a,b){if(a===1)return A.F(b,r)
for(;;)switch(s){case 0:q=p.a.flush()
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$W,r)},
a8(){var s=0,r=A.I(t.H),q,p=this
var $async$a8=A.J(function(a,b){if(a===1)return A.F(b,r)
for(;;)switch(s){case 0:if(p.b){s=1
break}p.b=!0
p.a.close()
case 1:return A.G(q,r)}})
return A.H($async$a8,r)},
$ikY:1,
$ip4:1}
A.e2.prototype={
bo(){return A.fc(["source",this.a,"nextIndex",this.b],t.N,t.K)}}
A.eA.prototype={}
A.av.prototype={}
A.k2.prototype={
$1(a){return A.w(a)===0},
$S:7}
A.cU.prototype={}
A.ez.prototype={
b0(a){var s=0,r=A.I(t.fF),q,p=this,o,n,m,l,k,j,i,h,g,f,e,d
var $async$b0=A.J(function(b,c){if(b===1)return A.F(c,r)
for(;;)switch(s){case 0:f=p.a
e=a.w
s=3
return A.k(A.aJ(f,e,30),$async$b0)
case 3:d=c
if(A.j(d,0,null).getUint32(0,!0)!==67324752||A.j(d,0,null).getUint16(8,!0)!==a.e||A.j(d,0,null).getUint16(6,!0)!==a.x)throw A.b(A.u("ZIP local header mismatch: "+a.a,null,null))
o=A.j(d,0,null).getUint16(26,!0)
e+=30
s=4
return A.k(A.aJ(f,e,o+A.j(d,0,null).getUint16(28,!0)),$async$b0)
case 4:n=c
m=a.r
if(o!==m.length||!A.td(A.z(n,0,o),m))throw A.b(A.u("ZIP local name mismatch: "+a.a,null,null))
A.nz(A.z(n,o,null))
if(A.j(d,0,null).getUint32(18,!0)===4294967295||A.j(d,0,null).getUint32(22,!0)===4294967295)throw A.b(B.cq)
m=n.length
l=e+m
e=a.c
k=l+e
j=p.b.f
if(k>j)throw A.b(B.cm)
s=(a.x&8)!==0?5:7
break
case 5:s=8
return A.k(A.aJ(f,k,Math.min(16,j-k)),$async$b0)
case 8:i=c
f=new A.hw(i,a)
h=i.length>=16&&A.j(i,0,null).getUint32(0,!0)===134695760&&f.$1(4)
if(!h&&!f.$1(0))throw A.b(A.u("ZIP data descriptor mismatch: "+a.a,null,null))
k+=h?16:12
s=6
break
case 7:if(A.j(d,0,null).getUint32(14,!0)!==a.d||A.j(d,0,null).getUint32(18,!0)!==e||A.j(d,0,null).getUint32(22,!0)!==a.b)throw A.b(A.u("ZIP local size or CRC mismatch: "+a.a,null,null))
case 6:f=30+m
g=new Uint8Array(f)
B.d.I(g,0,30,d)
B.d.I(g,30,f,n)
q=new A.cU(g,l,k)
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$b0,r)},
aa(a,b){var s=0,r=A.I(t.p),q,p=this,o,n,m,l,k,j,i,h,g
var $async$aa=A.J(function(c,d){if(c===1)return A.F(d,r)
for(;;)switch(s){case 0:i=p.d.v(0,a)
if(i==null)throw A.b(A.u("APK entry not found: "+a,null,null))
if(i.b>b||i.c>b+1048576)throw A.b(A.u("APK entry exceeds the read limit: "+a,null,null))
h=A
g=p.a
s=4
return A.k(p.b0(i),$async$aa)
case 4:s=3
return A.k(h.aJ(g,d.b,i.c),$async$aa)
case 3:o=d
n=i.e
if(n===0)m=o
else if(n===8){n=i.b
l=Math.min(n,32768)
k=new A.fH(n,new Uint8Array(l),B.m)
n=A.dt(o,B.m,null,null)
j=new A.eX(n,k,!0)
j.ej()
if(!j.f)throw A.b(A.u("Truncated deflate entry: "+a,null,null))
m=k.aR()}else throw A.b(A.u("Unsupported ZIP compression: "+n,null,null))
if(m.length!==i.b||A.lU(m,0)!==i.d)throw A.b(A.u("APK entry size or CRC mismatch: "+a,null,null))
q=m
s=1
break
case 1:return A.G(q,r)}})
return A.H($async$aa,r)},
jb(a){return this.aa(a,67108864)},
aw(a,b,c,d){return this.jf(a,t.Y.a(b),c,t.dI.a(d))},
jf(a2,a3,a4,a5){var s=0,r=A.I(t.H),q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$aw=A.J(function(a6,a7){if(a6===1)return A.F(a7,r)
for(;;)switch(s){case 0:a1={}
if(a2===q.a)throw A.b(A.E("APK rewrite requires a separate output file",null))
p=A.ps(t.N,t.p)
p.b2(0,a3)
for(o=A.p(p),n=new A.bt(p,p.r,p.e,o.h("bt<1>")),m=t.s;n.t();){l=n.d
if(l.length===0||B.e.F(l,"\x00")||B.e.am(l,"/")||B.e.F(l,"\\")||B.b.F(A.i(l.split("/"),m),".."))throw A.b(A.u("Invalid replacement APK path: "+l,null,null))
if(B.az.F(0,l)||A.o3(l))throw A.b(A.u("Conflicting APK replacement: "+l,null,null))
l=p.v(0,l).length
if(l>=4294967295)A.d(B.ad)}k=A.i([],t.a)
a1.a=a1.b=0
n=q.c
m=t.S
l=B.b.bm(n,0,new A.hx(),m)
j=new A.dC(p,o.h("dC<2>")).bm(0,0,new A.hy(),m)
s=2
return A.k(a2.bp(0,0),$async$aw)
case 2:i=new A.hC(a1,q,a4,a2,new A.hB(a1,a5,l+j),k)
h=A.i(n.slice(0),A.R(n))
B.b.b9(h,new A.hz())
n=h.length,g=0,f=0
case 3:if(!(f<h.length)){s=5
break}e=h[f]
s=6
return A.k(q.b0(e),$async$aw)
case 6:d=a7
if(e.w<g)throw A.b(B.bU)
g=d.c
l=e.a
if(B.az.F(0,l)||A.o3(l)){a1.a=a1.a+e.c
s=4
break}c=p.fk(0,l)
if(c!=null)a1.a=a1.a+e.c
s=7
return A.k(i.$4(e,l,c,d),$async$aw)
case 7:case 4:h.length===n||(0,A.Z)(h),++f
s=3
break
case 5:o=new A.at(p,o.h("at<1,2>")).gE(0)
case 8:if(!o.t()){s=9
break}c=o.d
s=10
return A.k(i.$4(null,c.a,c.b,null),$async$aw)
case 10:s=8
break
case 9:if(k.length>=65535)throw A.b(B.by)
b=a1.b
if(B.b.bm(k,0,new A.hA(),m)>67108864)throw A.b(B.bs)
o=k.length,f=0
case 11:if(!(f<k.length)){s=13
break}a=k[f]
s=14
return A.k(a2.aQ(a1.b,a),$async$aw)
case 14:a1.b=a1.b+a.length
case 12:k.length===o||(0,A.Z)(k),++f
s=11
break
case 13:a0=new Uint8Array(A.U(q.b.e))
o=k.length
n=A.j(a0,0,null)
n.$flags&2&&A.c(n,10)
n.setUint16(8,o,!0)
o=k.length
n=A.j(a0,0,null)
n.$flags&2&&A.c(n,10)
n.setUint16(10,o,!0)
o=a1.b
n=A.j(a0,0,null)
n.$flags&2&&A.c(n,11)
n.setUint32(12,o-b,!0)
o=A.j(a0,0,null)
o.$flags&2&&A.c(o,11)
o.setUint32(16,b,!0)
o=a1.b
n=a0.length
A.lP(o+n)
s=15
return A.k(a2.aQ(o,a0),$async$aw)
case 15:s=16
return A.k(a2.bp(0,a1.b+n),$async$aw)
case 16:s=17
return A.k(a2.W(),$async$aw)
case 17:a5.$2(1,"APK \u91cd\u5efa\u5b8c\u6210")
return A.G(null,r)}})
return A.H($async$aw,r)}}
A.hw.prototype={
$1(a){var s,r=this.a
if(r.length>=a+12){s=this.b
r=A.j(r,0,null).getUint32(a,!0)===s.d&&A.j(r,0,null).getUint32(a+4,!0)===s.c&&A.j(r,0,null).getUint32(a+8,!0)===s.b}else r=!1
return r},
$S:7}
A.hx.prototype={
$2(a,b){return A.w(a)+t.I.a(b).c},
$S:45}
A.hy.prototype={
$2(a,b){return A.w(a)+t.p.a(b).length},
$S:10}
A.hB.prototype={
$0(){var s=this.c
s=s===0?1:Math.min(1,this.a.a/s)
s=this.b.$2(s,"\u91cd\u5efa APK")
return s},
$S:0}
A.hC.prototype={
$4(a8,a9,b0,b1){var s=0,r=A.I(t.H),q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$4=A.J(function(b2,b3){if(b2===1)return A.F(b3,r)
for(;;)switch(s){case 0:A.d1(q.c)
p=a8==null
o=p?null:a8.r
if(o==null)o=new Uint8Array(A.U(B.n.H(a9)))
n=b0==null
m=n?null:b0.length
if(m==null)m=a8.b
l=n?null:b0.length
if(l==null)l=a8.c
n=!n
k=n?A.lU(b0,0):a8.d
j=n?0:a8.e
i=p?null:a8.x
if(i==null)i=2048
h=i&(n?4294967281:4294967287)
if(b1==null)g=new Uint8Array(0)
else g=A.rK(A.z(b1.a,30+o.length,null))
f=B.e.am(a9,"lib/")&&B.e.b3(a9,".so")?16384:4
if(j===0&&B.a.B(q.a.b+30+o.length+g.length,f)!==0){i=g.length
e=B.a.B(f-B.a.B(q.a.b+30+o.length+i+6,f),f)
d=new Uint8Array(i+6+e)
B.d.I(d,0,i,g)
c=A.j(d,0,null)
c.$flags&2&&A.c(c,10)
c.setUint16(i,55605,!0)
c=A.j(d,0,null)
c.$flags&2&&A.c(c,10)
c.setUint16(i+2,2+e,!0)
c=A.j(d,0,null)
c.$flags&2&&A.c(c,10)
c.setUint16(i+4,f,!0)
g=d}i=o.length
if(i>65535||g.length>65535)throw A.b(B.cK)
c=q.a
b=g.length
A.lP(c.b+30+i+b+l)
a=30+i
a0=a+b
a1=new Uint8Array(a0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,11)
a2.setUint32(0,67324752,!0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,10)
a2.setUint16(4,20,!0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,10)
a2.setUint16(6,h,!0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,10)
a2.setUint16(8,j,!0)
if(!p)B.d.G(a1,10,14,a8.f,12)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,11)
a2.setUint32(14,k,!0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,11)
a2.setUint32(18,l,!0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,11)
a2.setUint32(22,m,!0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,10)
a2.setUint16(26,i,!0)
a2=A.j(a1,0,null)
a2.$flags&2&&A.c(a2,10)
a2.setUint16(28,b,!0)
B.d.I(a1,30,a,o)
B.d.I(a1,a,a0,g)
a3=c.b
a=q.d
s=2
return A.k(a.aQ(a3,a1),$async$$4)
case 2:c.b+=a0
b=q.e,a0=q.b.a,a4=0
case 3:if(!(a4<l)){s=5
break}a5=Math.min(1048576,l-a4)
s=n?6:8
break
case 6:b3=A.z(b0,a4,a4+a5)
s=7
break
case 8:s=9
return A.k(A.aJ(a0,b1.b+a4,a5),$async$$4)
case 9:case 7:a6=b3
s=10
return A.k(a.aQ(c.b,a6),$async$$4)
case 10:c.b+=a5
c.a+=a5
b.$0()
case 4:a4+=1048576
s=3
break
case 5:if(p)a7=new Uint8Array(46+i)
else a7=new Uint8Array(A.U(a8.f))
n=A.j(a7,0,null)
n.$flags&2&&A.c(n,11)
n.setUint32(0,33639248,!0)
if(p){p=A.j(a7,0,null)
p.$flags&2&&A.c(p,10)
p.setUint16(4,20,!0)
p=A.j(a7,0,null)
p.$flags&2&&A.c(p,10)
p.setUint16(28,i,!0)
B.d.I(a7,46,a7.length,o)}p=A.j(a7,0,null)
p.$flags&2&&A.c(p,10)
p.setUint16(6,20,!0)
p=A.j(a7,0,null)
p.$flags&2&&A.c(p,10)
p.setUint16(8,h,!0)
p=A.j(a7,0,null)
p.$flags&2&&A.c(p,10)
p.setUint16(10,j,!0)
p=A.j(a7,0,null)
p.$flags&2&&A.c(p,11)
p.setUint32(16,k,!0)
p=A.j(a7,0,null)
p.$flags&2&&A.c(p,11)
p.setUint32(20,l,!0)
p=A.j(a7,0,null)
p.$flags&2&&A.c(p,11)
p.setUint32(24,m,!0)
p=A.j(a7,0,null)
p.$flags&2&&A.c(p,11)
p.setUint32(42,a3,!0)
B.b.l(q.f,a7)
return A.G(null,r)}})
return A.H($async$$4,r)},
$S:47}
A.hz.prototype={
$2(a,b){var s=t.I
return B.a.J(s.a(a).w,s.a(b).w)},
$S:48}
A.hA.prototype={
$2(a,b){return A.w(a)+t.p.a(b).length},
$S:10}
A.fH.prototype={
bN(a){if(this.b+a>this.e)throw A.b(A.au("Deflated APK entry exceeds its declared size"))},
K(a){this.bN(1)
this.fK(a)},
aZ(a,b){t.L.a(a)
this.bN(b==null?a.length:b)
this.fL(a,b)},
ak(a){return this.aZ(a,null)},
bG(a){this.bN(a.gk(0))
this.fM(a)},
bF(a,b){this.bN(b)
this.fJ(a,b)}}
A.an.prototype={
j(a){var s=this.b
s=s==null?"":": "+s
return"ApkExportException("+this.a+s+")"}}
A.aK.prototype={
a3(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.aK){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gL(a){return A.mK(this.a)},
j(a){return A.bI(this.a)}}
A.cb.prototype={$ib7:1}
A.eU.prototype={
H(a){var s,r
t.L.a(a)
s=new A.cb()
r=this.b_(s).a
if(r.w)A.d(A.au("Hash.add() called after close()."))
r.r=r.r+a.length
r.br(a)
r.a8()
r=s.a
r.toString
return r}}
A.eV.prototype={
br(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.L.a(a)
s=g.e
r=g.d
q=r.length
if(g.c==null)g.c=J.ew(B.d.gP(r))
for(p=g.f,o=B.i===g.b,n=p.$flags|0,m=p.length,l=a.length,k=0;;s=0){j=s+l-k
if(j<q){B.d.G(r,s,j,a,k)
g.e=j
return}B.d.G(r,s,q,a,k)
k+=q-s
i=0
do{h=g.c.getUint32(i*4,o)
n&2&&A.c(p)
if(!(i<m))return A.a(p,i)
p[i]=h;++i}while(i<m)
g.dw(p)}},
a8(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w)return
i.w=!0
s=i.r
if(s>1125899906842623)A.d(A.bX("Hashing is unsupported for messages with more than 2^53 bits."))
r=i.d.byteLength
r=((s+1+8+r-1&-r)>>>0)-s
q=new Uint8Array(r)
if(0>=r)return A.a(q,0)
q[0]=128
p=s*8
o=r-8
n=J.ew(B.d.gP(q))
m=B.a.p(p,4294967296)
l=p>>>0
s=i.b
r=n.$flags|0
k=B.i===s
j=o+4
if(s===B.A){r&2&&A.c(n,11)
n.setUint32(o,m,k)
n.setUint32(j,l,k)}else{r&2&&A.c(n,11)
n.setUint32(o,l,k)
n.setUint32(j,m,k)}i.br(q)
s=i.a
r=i.h2()
if(s.a!=null)A.d(A.au("add may only be called once."))
s.a=new A.aK(r)},
h2(){var s,r,q,p,o,n,m
if(this.b===$.m5())return J.hg(B.j.gP(this.gc0()))
s=this.gc0()
r=s.byteLength
q=new Uint8Array(r)
p=J.ew(B.d.gP(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.c(p,11)
p.setUint32(n*4,m,!1)}return q},
$ib7:1}
A.fR.prototype={
b_(a){var s,r,q
t.E.a(a)
s=new Uint32Array(4)
r=new Uint8Array(64)
q=new Uint32Array(16)
s[0]=1732584193
s[1]=4023233417
s[2]=2562383102
s[3]=271733878
return new A.cS(new A.fS(s,a,B.i,r,q))}}
A.fS.prototype={
dw(a){var s,r,q,p,o,n={}
if(15>=a.length)return A.a(a,15)
s=this.y
n.a=s[3]
n.b=s[2]
n.c=s[1]
n.d=s[0]
n.e=n.f=0
r=new A.jK(n,a)
for(q=0;q<16;++q){p=n.c
n.f=(p&n.b|~p&n.a)>>>0
n.e=q
r.$1(q)}for(q=16;q<32;++q){p=n.a
n.f=(p&n.c|~p&n.b)>>>0
n.e=(5*q+1)%16
r.$1(q)}for(q=32;q<48;++q){n.f=(n.c^n.b^n.a)>>>0
n.e=(3*q+5)%16
r.$1(q)}for(q=48;q<64;++q){n.f=(n.b^(n.c|~n.a))>>>0
n.e=B.a.B(7*q,16)
r.$1(q)}p=n.d
o=s[0]
s.$flags&2&&A.c(s)
s[0]=p+o>>>0
s[1]=n.c+s[1]>>>0
s[2]=n.b+s[2]>>>0
s[3]=n.a+s[3]>>>0},
gc0(){return this.y}}
A.jK.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=m.a
m.a=m.b
s=m.c
m.b=s
r=m.d
q=m.f
if(!(a<64))return A.a(B.at,a)
p=B.at[a]
o=this.b
n=m.e
if(!(n<o.length))return A.a(o,n)
m.c=s+A.ul((r+q>>>0)+(p+o[n]>>>0)>>>0,B.di[a])>>>0
m.d=l},
$S:49}
A.fT.prototype={
b_(a){var s,r,q,p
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
return new A.cS(new A.fU(s,r,a,B.A,q,p))}}
A.fU.prototype={
dw(a){var s,r,q,p,o,n,m,l=this.y,k=l[0],j=l[1],i=l[2],h=l[3],g=l[4]
for(s=this.z,r=s.$flags|0,q=a.length,p=0;p<80;++p,g=h,h=i,i=m,j=k,k=n){if(p<16){if(!(p<q))return A.a(a,p)
o=a[p]
r&2&&A.c(s)
s[p]=o}else{o=s[p-3]^s[p-8]^s[p-14]^s[p-16]
r&2&&A.c(s)
s[p]=(o<<1|o>>>31)>>>0}n=(((k<<5|k>>>27)>>>0)+g>>>0)+s[p]>>>0
if(p<20)n=(n+((j&i|~j&h)>>>0)>>>0)+1518500249>>>0
else if(p<40)n=(n+((j^i^h)>>>0)>>>0)+1859775393>>>0
else n=p<60?(n+((j&i|j&h|i&h)>>>0)>>>0)+2400959708>>>0:(n+((j^i^h)>>>0)>>>0)+3395469782>>>0
m=(j<<30|j>>>2)>>>0}s=l[0]
l.$flags&2&&A.c(l)
l[0]=k+s>>>0
l[1]=j+l[1]>>>0
l[2]=i+l[2]>>>0
l[3]=h+l[3]>>>0
l[4]=g+l[4]>>>0},
gc0(){return this.y}}
A.fV.prototype={
b_(a){var s,r,q
t.E.a(a)
s=new Uint32Array(A.U(A.i([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
return new A.cS(new A.fW(s,r,a,B.A,q,new Uint32Array(16)))}}
A.fX.prototype={
dw(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
for(s=this.z,r=a0.length,q=s.$flags|0,p=0;p<16;++p){if(!(p<r))return A.a(a0,p)
o=a0[p]
q&2&&A.c(s)
s[p]=o}for(p=16;p<64;++p){r=s[p-2]
o=s[p-7]
n=s[p-15]
m=s[p-16]
q&2&&A.c(s)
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
for(d=l,p=0;p<64;++p,e=f,f=g,g=h,h=b,i=j,j=k,k=d,d=a){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.dJ[p]+s[p]>>>0)>>>0)>>>0
b=i+c>>>0
a=c+((((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))>>>0)+((d&k^d&j^k&j)>>>0)>>>0)>>>0}r.$flags&2&&A.c(r)
r[0]=d+l>>>0
r[1]=k+r[1]>>>0
r[2]=j+r[2]>>>0
r[3]=i+r[3]>>>0
r[4]=h+r[4]>>>0
r[5]=g+r[5]>>>0
r[6]=f+r[6]>>>0
r[7]=e+r[7]>>>0}}
A.fW.prototype={
gc0(){return this.y}}
A.bN.prototype={$ibc:1}
A.bc.prototype={}
A.cd.prototype={}
A.cM.prototype={$ibc:1}
A.dN.prototype={}
A.dO.prototype={}
A.cf.prototype={$ihG:1}
A.bf.prototype={
a3(a,b){var s
if(b==null)return!1
if(b instanceof A.bf){if(b.b.a3(0,this.b))s=b.a.J(0,this.a)===0
else s=!1
return s}return!1},
gL(a){return this.a.gL(0)+this.b.gL(0)}}
A.bT.prototype={
a3(a,b){var s
if(b==null)return!1
if(b instanceof A.bT){s=b.a.J(0,this.a)
return s===0&&b.b.a3(0,this.b)}return!1},
gL(a){return this.a.gL(0)+this.b.gL(0)}}
A.fo.prototype={
j(a){return A.hO(this.a,"[","]")},
a3(a,b){var s,r,q,p,o,n
if(b==null)return!1
if(!(b instanceof A.fo))return!1
s=b.a
r=s.length
q=this.a
p=q.length
if(r!==p)return!1
for(o=0;o<p;++o){n=q[o]
if(!(o<r))return A.a(s,o)
if(n!==s[o])return!1}return!0},
gL(a){return A.dM(this.a)}}
A.fk.prototype={
gb7(){var s=this.a.gb7(),r=this.c
r===$&&A.e()
if(r)return s-10
else return s},
gaO(){var s=this.a.gaO(),r=this.c
r===$&&A.e()
if(r)return s
else return s-10},
bC(a,b,c,d,e){var s=this.c
s===$&&A.e()
if(s)return this.ho(a,b,c,d,e)
else return this.he(a,b,c,d,e)},
ho(a,b,c,d,e){var s,r,q,p,o,n,m,l=this
if(c>l.gb7())throw A.b(A.E("Input data too large",null))
s=l.a
r=s.gb7()
q=new Uint8Array(r)
p=r-c-1
o=l.d
o===$&&A.e()
if(o){if(0>=r)return A.a(q,0)
q[0]=1
B.d.N(q,1,p,255)}else{if(0>=r)return A.a(q,0)
q[0]=2
o=l.b
o===$&&A.e()
n=p-1
if(n>1048576)A.d(A.E("Fortuna PRNG cannot generate more than 1MB of random data per invocation",null))
o=o.b
o===$&&A.e()
B.d.I(q,1,p,o.ca(n))
for(m=1;m<p;++m)while(q[m]===0){o=l.b.b
o===$&&A.e()
q[m]=o.cb()}}if(!(p>=0))return A.a(q,p)
q[p]=0
B.d.I(q,p+1,r,B.d.bb(a,b))
return s.bC(q,0,r,d,e)},
he(a,b,c,d,e){var s,r,q,p,o,n=null,m=this.a,l=m.gb7(),k=new Uint8Array(l)
k=B.d.aK(k,0,m.bC(a,b,c,k,0))
l=k.length
if(l<this.gaO())throw A.b(A.E("Block truncated",n))
if(0>=l)return A.a(k,0)
s=k[0]
r=this.d
r===$&&A.e()
if(r&&s!==2)throw A.b(A.E("Unsupported block type for private key: "+s,n))
if(!r&&s!==1)throw A.b(A.E("Unsupported block type for public key: "+s,n))
if(l!==m.gaO())throw A.b(A.E("Block size is incorrect: "+l,n))
for(m=s===1,q=1;q<l;++q){p=k[q]
if(p===0)break
if(m&&p!==255)throw A.b(A.E("Incorrect block padding",n))}++q
if(q>l||q<10)throw A.b(A.E("No data found in block, only padding",n))
o=l-q
B.d.I(d,e,e+o,B.d.bb(k,q))
return o}}
A.fn.prototype={
gb7(){var s,r,q=this.b
if(q==null)throw A.b(A.au("Input block size cannot be calculated until init() called"))
s=q.a.gC(0)
q=this.a
q===$&&A.e()
r=s+7
if(q)return B.a.p(r,8)-1
else return B.a.p(r,8)},
gaO(){var s,r,q=this.b
if(q==null)throw A.b(A.au("Output block size cannot be calculated until init() called"))
s=q.a.gC(0)
q=this.a
q===$&&A.e()
r=s+7
if(q)return B.a.p(r,8)
else return B.a.p(r,8)-1},
bC(a,b,c,d,e){var s,r=this,q=a.length,p=b+c
if(q<p)A.d(A.b3(b,"inpOff","Not enough data for RSA cipher (length="+c+", available="+q+")"))
if(r.gb7()+1<c)A.d(A.b3(c,"len","Too large for maximum RSA cipher input block size ("+r.gb7()+")"))
s=A.tS(1,B.d.aK(a,b,p))
if(s.J(0,r.b.a)>=0)A.d(A.E("Input block too large for RSA key size",null))
return r.hb(r.hY(s),d,e)},
hb(a,b,c){var s,r,q=this,p=A.tV(a),o=q.a
o===$&&A.e()
if(o){o=p.length
if(0>=o)return A.a(p,0)
if(p[0]===0&&o>q.gaO()){s=o-1
B.d.I(b,c,c+s,B.d.bb(p,1))
return s}if(o<q.gaO()){s=q.gaO()
r=c+s
B.d.I(b,r-o,r,p)
return s}}else{o=p.length
if(0>=o)return A.a(p,0)
if(p[0]===0){s=o-1
B.d.I(b,c,c+s,B.d.bb(p,1))
return s}}B.d.aA(b,c,p)
return p.length},
hY(a){var s,r,q,p,o,n,m=this,l=m.b
if(l instanceof A.bf){s=l.c
r=a.ce(0,s)
q=m.c
q===$&&A.e()
p=r.dn(0,q,s)
l=l.d
q=a.ce(0,l)
r=m.d
r===$&&A.e()
o=q.dn(0,r,l)
n=p.ae(0,o)
r=m.e
r===$&&A.e()
return n.T(0,r).B(0,s).T(0,l).u(0,o)}else return a.dn(0,l.b,l.a)}}
A.ex.prototype={
bv(a){return(B.l[a&255]&255|(B.l[a>>>8&255]&255)<<8|(B.l[a>>>16&255]&255)<<16|B.l[a>>>24&255]<<24)>>>0},
bA(a,b){var s,r=this
t.gA.a(b)
r.c=!0
r.b=t.G.a(r.fw(!0,b))
s=t.S
if(r.c)r.d=A.l8(B.l,!0,s)
else r.d=A.l8(B.x,!0,s)},
fw(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=a1.a
a===$&&A.e()
s=a.length
if(s<16||s>32||(s&7)!==0)throw A.b(A.E("Key length not 128/192/256 bits.",null))
r=s>>>2
q=r+6
b.a=q
p=q+1
o=J.cE(p,t.L)
for(q=t.S,n=0;n<p;++n)o[n]=A.cJ(4,0,!1,q)
switch(r){case 4:m=A.W(a,0,B.i)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.W(a,4,B.i)
B.b.i(l,1,k)
j=A.W(a,8,B.i)
B.b.i(l,2,j)
i=A.W(a,12,B.i)
B.b.i(l,3,i)
for(n=1;n<=10;++n){m=(m^b.bv((i>>>8|(i&$.a9[24])<<24)>>>0)^B.du[n-1])>>>0
if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,m)
k=(k^m)>>>0
B.b.i(a,1,k)
j=(j^k)>>>0
B.b.i(a,2,j)
i=(i^j)>>>0
B.b.i(a,3,i)}break
case 6:m=A.W(a,0,B.i)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.W(a,4,B.i)
B.b.i(l,1,k)
j=A.W(a,8,B.i)
B.b.i(l,2,j)
i=A.W(a,12,B.i)
B.b.i(l,3,i)
h=A.W(a,16,B.i)
g=A.W(a,20,B.i)
for(n=1,f=1;;){if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,h)
B.b.i(a,1,g)
e=f<<1
m=(m^b.bv((g>>>8|(g&$.a9[24])<<24)>>>0)^f)>>>0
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
m=(m^b.bv((g>>>8|(g&$.a9[24])<<24)>>>0)^e)>>>0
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
case 8:m=A.W(a,0,B.i)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.W(a,4,B.i)
B.b.i(l,1,k)
j=A.W(a,8,B.i)
B.b.i(l,2,j)
i=A.W(a,12,B.i)
B.b.i(l,3,i)
h=A.W(a,16,B.i)
if(1>=q)return A.a(o,1)
l=o[1]
B.b.i(l,0,h)
g=A.W(a,20,B.i)
B.b.i(l,1,g)
d=A.W(a,24,B.i)
B.b.i(l,2,d)
c=A.W(a,28,B.i)
B.b.i(l,3,c)
for(n=2,f=1;;f=e){e=f<<1
m=(m^b.bv((c>>>8|(c&$.a9[24])<<24)>>>0)^f)>>>0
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
h=(h^b.bv(i))>>>0
if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,h)
g=(g^h)>>>0
B.b.i(a,1,g)
d=(d^g)>>>0
B.b.i(a,2,d)
c=(c^d)>>>0
B.b.i(a,3,c);++n}break
default:throw A.b(A.au("Should never get here"))}return o},
hp(b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
t.G.a(b6)
s=A.W(b2,b3,B.i)
r=A.W(b2,b3+4,B.i)
q=A.W(b2,b3+8,B.i)
p=A.W(b2,b3+12,B.i)
o=b6.length
if(0>=o)return A.a(b6,0)
n=b6[0]
m=s^n[0]
l=r^n[1]
k=q^n[2]
j=p^n[3]
for(n=this.a-1,i=1;i<n;){h=B.h[m&255]
g=B.h[l>>>8&255]
f=$.a9[8]
e=B.h[k>>>16&255]
d=$.a9[16]
c=B.h[j>>>24&255]
b=$.a9[24]
if(!(i<o))return A.a(b6,i)
a=b6[i]
a0=h^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^a[0]
c=B.h[l&255]
e=B.h[k>>>8&255]
g=B.h[j>>>16&255]
h=B.h[m>>>24&255]
a1=c^(e>>>24|(e&f)<<8)^(g>>>16|(g&d)<<16)^(h>>>8|(h&b)<<24)^a[1]
h=B.h[k&255]
g=B.h[j>>>8&255]
e=B.h[m>>>16&255]
c=B.h[l>>>24&255]
a2=h^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^a[2]
c=B.h[j&255]
m=B.h[m>>>8&255]
l=B.h[l>>>16&255]
k=B.h[k>>>24&255];++i
j=c^(m>>>24|(m&f)<<8)^(l>>>16|(l&d)<<16)^(k>>>8|(k&b)<<24)^a[3]
a=B.h[a0&255]
k=B.h[a1>>>8&255]
l=B.h[a2>>>16&255]
m=B.h[j>>>24&255]
if(!(i<o))return A.a(b6,i)
c=b6[i]
m=a^(k>>>24|(k&f)<<8)^(l>>>16|(l&d)<<16)^(m>>>8|(m&b)<<24)^c[0]
l=B.h[a1&255]
k=B.h[a2>>>8&255]
a=B.h[j>>>16&255]
e=B.h[a0>>>24&255]
l=l^(k>>>24|(k&f)<<8)^(a>>>16|(a&d)<<16)^(e>>>8|(e&b)<<24)^c[1]
e=B.h[a2&255]
a=B.h[j>>>8&255]
k=B.h[a0>>>16&255]
g=B.h[a1>>>24&255]
k=e^(a>>>24|(a&f)<<8)^(k>>>16|(k&d)<<16)^(g>>>8|(g&b)<<24)^c[2]
g=B.h[j&255]
a=B.h[a0>>>8&255]
e=B.h[a1>>>16&255]
h=B.h[a2>>>24&255];++i
j=g^(a>>>24|(a&f)<<8)^(e>>>16|(e&d)<<16)^(h>>>8|(h&b)<<24)^c[3]}o=B.h[m&255]
n=A.a1(B.h[l>>>8&255],24)
h=A.a1(B.h[k>>>16&255],16)
g=A.a1(B.h[j>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a0=o^n^h^g^b6[i][0]
g=B.h[l&255]
h=A.a1(B.h[k>>>8&255],24)
n=A.a1(B.h[j>>>16&255],16)
o=A.a1(B.h[m>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a1=g^h^n^o^b6[i][1]
o=B.h[k&255]
n=A.a1(B.h[j>>>8&255],24)
h=A.a1(B.h[m>>>16&255],16)
g=A.a1(B.h[l>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a2=o^n^h^g^b6[i][2]
g=B.h[j&255]
m=A.a1(B.h[m>>>8&255],24)
l=A.a1(B.h[l>>>16&255],16)
k=A.a1(B.h[k>>>24&255],8)
j=i+1
h=b6.length
if(!(i<h))return A.a(b6,i)
a3=g^m^l^k^b6[i][3]
k=B.l[a0&255]
l=B.l[a1>>>8&255]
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
d=B.l[a2>>>8&255]
c=B.l[a3>>>16&255]
b=a0>>>24&255
if(!(b<n))return A.a(m,b)
b=m[b]
a=h[1]
a4=a2&255
if(!(a4<n))return A.a(m,a4)
a4=m[a4]
a5=B.l[a3>>>8&255]
a6=B.l[a0>>>16&255]
a7=B.l[a1>>>24&255]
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
m=B.l[a2>>>24&255]
h=h[3]
A.cz((k&255^(l&255)<<8^(g&255)<<16^o<<24^f)>>>0,b4,b5,B.i)
A.cz((e&255^(d&255)<<8^(c&255)<<16^b<<24^a)>>>0,b4,b5+4,B.i)
A.cz((a4&255^(a5&255)<<8^(a6&255)<<16^a7<<24^a8)>>>0,b4,b5+8,B.i)
A.cz((a9&255^(b0&255)<<8^(b1&255)<<16^m<<24^h)>>>0,b4,b5+12,B.i)},
hh(b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
t.G.a(b6)
s=A.W(b2,b3,B.i)
r=A.W(b2,b3+4,B.i)
q=A.W(b2,b3+8,B.i)
p=A.W(b2,b3+12,B.i)
o=this.a
n=b6.length
if(!(o<n))return A.a(b6,o)
m=b6[o]
l=s^m[0]
k=r^m[1]
j=q^m[2]
i=o-1
h=p^m[3]
for(o=k;i>1;){m=B.f[l&255]
g=B.f[h>>>8&255]
f=$.a9[8]
e=B.f[j>>>16&255]
d=$.a9[16]
c=B.f[o>>>24&255]
b=$.a9[24]
if(!(i<n))return A.a(b6,i)
k=b6[i]
a=m^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^k[0]
c=B.f[o&255]
e=B.f[l>>>8&255]
g=B.f[h>>>16&255]
m=B.f[j>>>24&255]
a0=c^(e>>>24|(e&f)<<8)^(g>>>16|(g&d)<<16)^(m>>>8|(m&b)<<24)^k[1]
m=B.f[j&255]
g=B.f[o>>>8&255]
e=B.f[l>>>16&255]
c=B.f[h>>>24&255]
a1=m^(g>>>24|(g&f)<<8)^(e>>>16|(e&d)<<16)^(c>>>8|(c&b)<<24)^k[2]
c=B.f[h&255]
j=B.f[j>>>8&255]
o=B.f[o>>>16&255]
l=B.f[l>>>24&255];--i
h=c^(j>>>24|(j&f)<<8)^(o>>>16|(o&d)<<16)^(l>>>8|(l&b)<<24)^k[3]
k=B.f[a&255]
l=B.f[h>>>8&255]
o=B.f[a1>>>16&255]
j=B.f[a0>>>24&255]
if(!(i<n))return A.a(b6,i)
c=b6[i]
l=k^(l>>>24|(l&f)<<8)^(o>>>16|(o&d)<<16)^(j>>>8|(j&b)<<24)^c[0]
j=B.f[a0&255]
o=B.f[a>>>8&255]
k=B.f[h>>>16&255]
e=B.f[a1>>>24&255]
o=j^(o>>>24|(o&f)<<8)^(k>>>16|(k&d)<<16)^(e>>>8|(e&b)<<24)^c[1]
e=B.f[a1&255]
k=B.f[a0>>>8&255]
j=B.f[a>>>16&255]
g=B.f[h>>>24&255]
j=e^(k>>>24|(k&f)<<8)^(j>>>16|(j&d)<<16)^(g>>>8|(g&b)<<24)^c[2]
g=B.f[h&255]
k=B.f[a1>>>8&255]
e=B.f[a0>>>16&255]
m=B.f[a>>>24&255];--i
h=g^(k>>>24|(k&f)<<8)^(e>>>16|(e&d)<<16)^(m>>>8|(m&b)<<24)^c[3]}n=B.f[l&255]
m=A.a1(B.f[h>>>8&255],24)
g=A.a1(B.f[j>>>16&255],16)
f=A.a1(B.f[o>>>24&255],8)
if(!(i>=0&&i<b6.length))return A.a(b6,i)
a=n^m^g^f^b6[i][0]
f=B.f[o&255]
g=A.a1(B.f[l>>>8&255],24)
m=A.a1(B.f[h>>>16&255],16)
n=A.a1(B.f[j>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a0=f^g^m^n^b6[i][1]
n=B.f[j&255]
m=A.a1(B.f[o>>>8&255],24)
g=A.a1(B.f[l>>>16&255],16)
f=A.a1(B.f[h>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a1=n^m^g^f^b6[i][2]
f=B.f[h&255]
j=A.a1(B.f[j>>>8&255],24)
o=A.a1(B.f[o>>>16&255],16)
l=A.a1(B.f[l>>>24&255],8)
g=b6.length
if(!(i<g))return A.a(b6,i)
h=f^j^o^l^b6[i][3]
l=B.x[a&255]
o=this.d
j=h>>>8&255
f=o.length
if(!(j<f))return A.a(o,j)
j=o[j]
m=a1>>>16&255
if(!(m<f))return A.a(o,m)
m=o[m]
n=B.x[a0>>>24&255]
if(0>=g)return A.a(b6,0)
g=b6[0]
e=g[0]
d=a0&255
if(!(d<f))return A.a(o,d)
d=o[d]
c=a>>>8&255
if(!(c<f))return A.a(o,c)
c=o[c]
b=B.x[h>>>16&255]
k=a1>>>24&255
if(!(k<f))return A.a(o,k)
k=o[k]
a2=g[1]
a3=a1&255
if(!(a3<f))return A.a(o,a3)
a3=o[a3]
a4=B.x[a0>>>8&255]
a5=B.x[a>>>16&255]
a6=h>>>24&255
if(!(a6<f))return A.a(o,a6)
a6=o[a6]
a7=g[2]
a8=B.x[h&255]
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
A.cz((l&255^(j&255)<<8^(m&255)<<16^n<<24^e)>>>0,b4,b5,B.i)
A.cz((d&255^(c&255)<<8^(b&255)<<16^k<<24^a2)>>>0,b4,b5+4,B.i)
A.cz((a3&255^(a4&255)<<8^(a5&255)<<16^a6<<24^a7)>>>0,b4,b5+8,B.i)
A.cz((a8&255^(a9&255)<<8^(b0&255)<<16^b1<<24^g)>>>0,b4,b5+12,B.i)}}
A.fr.prototype={
ja(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
for(s=this.r,r=s.length,q=16;q<64;++q){p=q-2
if(!(p<r))return A.a(s,p)
p=s[p]
o=B.a.m(p,17)
n=$.a9[15]
m=B.a.m(p,19)
l=$.a9[13]
k=B.a.m(p,10)
j=q-7
if(!(j<r))return A.a(s,j)
j=s[j]
i=q-15
if(!(i<r))return A.a(s,i)
i=s[i]
h=B.a.m(i,7)
g=$.a9[25]
f=B.a.m(i,18)
e=$.a9[14]
d=B.a.m(i,3)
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
for(a6=b,q=0,a7=0;a7<8;++a7){o=B.a.m(a2,6)
n=$.a9[26]
m=B.a.m(a2,11)
l=$.a9[21]
k=B.a.m(a2,25)
j=$.a9[7]
if(!(q<64))return A.a($.aC,q)
i=$.aC[q]
if(!(q<r))return A.a(s,q)
a5=a5+(((o|(a2&n)<<26)^(m|(a2&l)<<21)^(k|(a2&j)<<7))>>>0)+((a2&a3^~a2&a4)>>>0)+i+s[q]>>>0
a1=a1+a5>>>0
i=B.a.m(a6,2)
k=$.a9[30]
m=B.a.m(a6,13)
o=$.a9[19]
h=B.a.m(a6,22)
g=$.a9[10]
f=a6&a
a5=a5+(((i|(a6&k)<<30)^(m|(a6&o)<<19)^(h|(a6&g)<<10))>>>0)+((f^a6&a0^a&a0)>>>0)>>>0;++q
if(!(q<64))return A.a($.aC,q)
h=$.aC[q]
if(!(q<r))return A.a(s,q)
a4=a4+(((a1>>>6|(a1&n)<<26)^(a1>>>11|(a1&l)<<21)^(a1>>>25|(a1&j)<<7))>>>0)+((a1&a2^~a1&a3)>>>0)+h+s[q]>>>0
a0=a0+a4>>>0
h=a5&a6
a4=a4+(((a5>>>2|(a5&k)<<30)^(a5>>>13|(a5&o)<<19)^(a5>>>22|(a5&g)<<10))>>>0)+((h^a5&a^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.aC,q)
f=$.aC[q]
if(!(q<r))return A.a(s,q)
a3=a3+(((a0>>>6|(a0&n)<<26)^(a0>>>11|(a0&l)<<21)^(a0>>>25|(a0&j)<<7))>>>0)+((a0&a1^~a0&a2)>>>0)+f+s[q]>>>0
a=a+a3>>>0
f=a4&a5
a3=a3+(((a4>>>2|(a4&k)<<30)^(a4>>>13|(a4&o)<<19)^(a4>>>22|(a4&g)<<10))>>>0)+((f^a4&a6^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.aC,q)
h=$.aC[q]
if(!(q<r))return A.a(s,q)
a2=a2+(((a>>>6|(a&n)<<26)^(a>>>11|(a&l)<<21)^(a>>>25|(a&j)<<7))>>>0)+((a&a0^~a&a1)>>>0)+h+s[q]>>>0
a6=a6+a2>>>0
h=a3&a4
a2=a2+(((a3>>>2|(a3&k)<<30)^(a3>>>13|(a3&o)<<19)^(a3>>>22|(a3&g)<<10))>>>0)+((h^a3&a5^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.aC,q)
f=$.aC[q]
if(!(q<r))return A.a(s,q)
a1=a1+(((a6>>>6|(a6&n)<<26)^(a6>>>11|(a6&l)<<21)^(a6>>>25|(a6&j)<<7))>>>0)+((a6&a^~a6&a0)>>>0)+f+s[q]>>>0
a5=a5+a1>>>0
f=a2&a3
a1=a1+(((a2>>>2|(a2&k)<<30)^(a2>>>13|(a2&o)<<19)^(a2>>>22|(a2&g)<<10))>>>0)+((f^a2&a4^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.aC,q)
h=$.aC[q]
if(!(q<r))return A.a(s,q)
a0=a0+(((a5>>>6|(a5&n)<<26)^(a5>>>11|(a5&l)<<21)^(a5>>>25|(a5&j)<<7))>>>0)+((a5&a6^~a5&a)>>>0)+h+s[q]>>>0
a4=a4+a0>>>0
h=a1&a2
a0=a0+(((a1>>>2|(a1&k)<<30)^(a1>>>13|(a1&o)<<19)^(a1>>>22|(a1&g)<<10))>>>0)+((h^a1&a3^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.aC,q)
f=$.aC[q]
if(!(q<r))return A.a(s,q)
a=a+(((a4>>>6|(a4&n)<<26)^(a4>>>11|(a4&l)<<21)^(a4>>>25|(a4&j)<<7))>>>0)+((a4&a5^~a4&a6)>>>0)+f+s[q]>>>0
a3=a3+a>>>0
f=a0&a1
a=a+(((a0>>>2|(a0&k)<<30)^(a0>>>13|(a0&o)<<19)^(a0>>>22|(a0&g)<<10))>>>0)+((f^a0&a2^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.aC,q)
h=$.aC[q]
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
A.eG.prototype={
cb(){return A.w(this.dR(new A.hJ(this)))},
ca(a){return t.p.a(this.dR(new A.hI(this,a)))},
dR(a){var s,r,q,p=this
if(p.c)return a.$0()
else{p.c=!0
s=a.$0()
r=p.d
r===$&&A.e()
q=p.ca(r)
r=p.a
r===$&&A.e()
r.dE(new A.cd(q))
p.c=!1
return s}},
$idS:1}
A.hJ.prototype={
$0(){var s=this.a.a
s===$&&A.e()
return s.cb()},
$S:3}
A.hI.prototype={
$0(){var s=this.a.a
s===$&&A.e()
return s.ca(this.b)},
$S:50}
A.eL.prototype={
dE(a){var s,r=this,q=r.c
q===$&&A.e()
r.d=q.length
q=r.a
if(a instanceof A.cM){s=r.b
s===$&&A.e()
B.d.aA(s,0,a.a)
q.bA(!0,a.b)}else q.bA(!0,a)},
cb(){var s,r,q,p,o=this,n=o.d
n===$&&A.e()
s=o.c
s===$&&A.e()
if(n===s.length){n=o.a
r=o.b
r===$&&A.e()
if(16>r.byteLength)A.d(A.E("Input buffer too short",null))
if(16>s.byteLength)A.d(A.E("Output buffer too short",null))
q=n.c
p=n.b
if(q){p===$&&A.e()
n.hp(r,0,s,0,p)}else{p===$&&A.e()
n.hh(r,0,s,0,p)}o.d=0
o.hE()}n=o.c
s=o.d
o.d=s+1
if(s>>>0!==s||s>=n.length)return A.a(n,s)
return n[s]&255},
hE(){var s,r,q,p=this.b
p===$&&A.e()
s=p.length
r=s
do{--r
if(!(r>=0))return A.a(p,r)
q=p[r]
p.$flags&2&&A.c(p)
p[r]=q+1}while(p[r]===0)}}
A.eT.prototype={$idS:1}
A.i4.prototype={
bA(a,b){var s,r,q,p,o,n,m,l,k,j=null
this.d=a
t.dx.a(b)
s=b.a
if(a&&!(s instanceof A.bf))throw A.b(A.E("Signing requires private key",j))
if(!a&&!(s instanceof A.bT))throw A.b(A.E("Verification requires public key",j))
this.b.ab()
r=this.a
q=J.hP(0,t.S)
q=new A.ex(q)
p=new A.eT(q)
o=new A.eG(!1)
q=new A.eL(q)
q.b=new Uint8Array(16)
q.c=new Uint8Array(16)
q.d=16
o.a=q
p.b=o
r.b=p
q=$.on().j6().dC(32)
o=q.length
if(o!==32)A.d(A.E("Fortuna PRNG can only be used with 256 bits keys",j))
n=new Uint8Array(16)
n[15]=1
p=p.b
p===$&&A.e()
m=t.aw
q=new A.cM(n,new A.cd(q),m)
if(m.b(q)){p.d=o
p=p.a
p===$&&A.e()
p.dE(q)}else A.d(A.E("Only types ParametersWithIV<KeyParameter> or KeyParameter allowed for seeding",j))
q=r.a
t.eq.a(b)
q.a=a
q.b=s
if(s instanceof A.bf){p=s.c
o=$.af()
l=p.ae(0,o)
m=s.d
k=m.ae(0,o)
o=s.b
q.c=o.ce(0,l)
q.d=o.ce(0,k)
q.e=m.dm(0,p)}r.d=s instanceof A.bf
r.c=a},
jk(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.d
g===$&&A.e()
if(g)throw A.b(A.au("Signer was not initialised for signature verification"))
q=new Uint8Array(32)
g=h.b
g.ab()
g.aj(a,0,a.length)
g.c1(q,0)
g=h.a
p=g.gaO()
s=new Uint8Array(p)
try{p=b.a
r=g.bC(p,0,p.length,s,0)
s=J.p2(s,0,r)}catch(o){if(A.ae(o) instanceof A.aX)return!1
else throw o}n=h.e4(q)
g=n.length
if(J.a7(s)===g){for(m=0;m<J.a7(s);++m){p=J.aW(s,m)
if(!(m<g))return A.a(n,m)
if(p!==n[m])return!1}return!0}else if(J.a7(s)===g-2){l=J.a7(s)-32-2
k=g-32-2
if(1>=g)return A.a(n,1)
p=n[1]
n.$flags&2&&A.c(n)
n[1]=p-2
if(3>=g)return A.a(n,3)
n[3]=n[3]-2
for(j=0,m=0;m<32;++m){p=J.aW(s,l+m)
i=k+m
if(!(i>=0))return A.a(n,i)
j|=p^n[i]}for(m=0;m<l;++m){p=J.aW(s,m)
if(!(m<g))return A.a(n,m)
j|=p^n[m]}return j===0}else return!1},
e4(a){var s,r,q,p,o,n,m=this.c
m===$&&A.e()
s=m.length
r=a.length
q=4+s+2+2+r
p=new Uint8Array(q)
p[0]=48
p[1]=q-2
p[2]=48
p[3]=s+2
B.d.aA(p,4,m)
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
B.d.aA(p,n+1,a)
return p},
hC(a){var s,r,q,p,o=a.length,n=B.a.p(o,2),m=new Uint8Array(n)
for(s=0;s<o;s=r){r=s+2
q=A.hb(B.e.a6(a,s,r),null,16)
p=B.a.p(s,2)
if(!(p<n))return A.a(m,p)
m[p]=q}return m}}
A.eI.prototype={$il_:1}
A.eJ.prototype={$imt:1}
A.eK.prototype={$il2:1}
A.fd.prototype={
ab(){var s,r=this
r.a.fA(0)
r.c=0
B.d.N(r.b,0,4,0)
r.w=0
s=r.r
B.b.N(s,0,s.length,0)
s=r.f
B.b.i(s,0,1779033703)
B.b.i(s,1,3144134277)
B.b.i(s,2,1013904242)
B.b.i(s,3,2773480762)
B.b.i(s,4,1359893119)
B.b.i(s,5,2600822924)
B.b.i(s,6,528734635)
B.b.i(s,7,1541459225)},
cg(a){var s,r=this,q=r.b,p=r.c
p===$&&A.e()
s=p+1
r.c=s
q.$flags&2&&A.c(q)
if(!(p<4))return A.a(q,p)
q[p]=a&255
if(s===4){r.ez(q,0)
r.c=0}r.a.dH(1)},
aj(a,b,c){var s=this.i1(a,b,c)
b+=s
c-=s
s=this.i2(a,b,c)
this.hZ(a,b+s,c-s)},
c1(a,b){var s,r=this,q=A.mS(r.a),p=q.a
p===$&&A.e()
p=A.lY(p,3)
q.a=p
s=q.b
s===$&&A.e()
q.a=(p|s>>>29)>>>0
q.b=A.lY(s,3)
r.i0()
r.i_(q)
r.cB()
r.hN(a,b)
r.ab()
return 32},
ez(a,b){var s=this,r=s.w
r===$&&A.e()
s.w=r+1
B.b.i(s.r,r,A.W(a,b,s.d))
if(s.w===16)s.cB()},
cB(){this.ja()
this.w=0
B.b.N(this.r,0,16,0)},
hZ(a,b,c){var s
for(s=a.length;c>0;){if(!(b<s))return A.a(a,b)
this.cg(a[b]);++b;--c}},
i2(a,b,c){var s,r
for(s=this.a,r=0;c>4;){this.ez(a,b)
b+=4
c-=4
s.dH(4)
r+=4}return r},
i1(a,b,c){var s,r=a.length,q=0
for(;;){s=this.c
s===$&&A.e()
if(!(s!==0&&c>0))break
if(!(b<r))return A.a(a,b)
this.cg(a[b]);++b;--c;++q}return q},
i0(){this.cg(128)
for(;;){var s=this.c
s===$&&A.e()
if(!(s!==0))break
this.cg(0)}},
i_(a){var s,r=this,q=r.w
q===$&&A.e()
if(q>14)r.cB()
q=r.d
switch(q){case B.i:q=r.r
s=a.b
s===$&&A.e()
B.b.i(q,14,s)
s=a.a
s===$&&A.e()
B.b.i(q,15,s)
break
case B.A:q=r.r
s=a.a
s===$&&A.e()
B.b.i(q,14,s)
s=a.b
s===$&&A.e()
B.b.i(q,15,s)
break
default:throw A.b(A.au("Invalid endianness: "+q.j(0)))}},
hN(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=a.length,q=this.f,p=q.length,o=this.d,n=0;n<s;++n){if(!(n<p))return A.a(q,n)
m=q[n]
l=J.d6(B.d.gP(a),a.byteOffset,r)
l.$flags&2&&A.c(l,11)
l.setUint32(b+n*4,m,B.i===o)}}}
A.fs.prototype={
ca(a){var s,r,q=new Uint8Array(a)
for(s=0;s<a;++s){r=this.cb()
if(!(s<a))return A.a(q,s)
q[s]=r}return q},
$idS:1}
A.i0.prototype={}
A.i1.prototype={
fO(){var s
try{$.kQ()
$.le=!0}catch(s){if(t.d0.b(A.ae(s)))$.le=!1
else throw s}},
j6(){if($.le)return new A.jF($.kQ())
else return new A.jG()}}
A.jF.prototype={
dC(a){var s,r,q=J.cE(a,t.S)
for(s=this.a,r=0;r<a;++r)q[r]=s.fh(256)
return new Uint8Array(A.U(q))}}
A.jG.prototype={
dC(a){var s=new Uint8Array(a),r=t.h.a(B.d.gP(s))
A.cX(A.pq(A.q(v.G.require("crypto")),"randomFillSync",r,null,null,null))
return s}}
A.dQ.prototype={
a3(a,b){var s,r,q
if(b==null)return!1
s=!1
if(b instanceof A.dQ){r=this.a
r===$&&A.e()
q=b.a
q===$&&A.e()
if(r===q){s=this.b
s===$&&A.e()
r=b.b
r===$&&A.e()
r=s===r
s=r}}return s},
dF(a,b){var s,r=this
if(a instanceof A.dQ){s=a.a
s===$&&A.e()
r.a=s
s=a.b
s===$&&A.e()
r.b=s}else{r.a=0
r.b=A.w(a)}},
fA(a){return this.dF(a,null)},
dH(a){var s,r=this,q=r.b
q===$&&A.e()
s=q+a
q=s>>>0
r.b=q
if(s!==q){q=r.a
q===$&&A.e();++q
r.a=q
r.a=q>>>0}},
j(a){var s=this,r=new A.bh(""),q=s.a
q===$&&A.e()
s.ev(r,q)
q=s.b
q===$&&A.e()
s.ev(r,q)
q=r.a
return q.charCodeAt(0)==0?q:q},
ev(a,b){var s,r=B.a.ai(b,16)
for(s=8-r.length;s>0;--s)a.a+="0"
a.a+=r},
gL(a){var s,r=this.a
r===$&&A.e()
s=this.b
s===$&&A.e()
return A.ld(r,s,B.t,B.t)}}
A.kJ.prototype={
$1(a){A.q(a)
if($.lG){this.a.postMessage({kind:"error",errorCode:"operationFailed"})
return}$.lG=!0
A.ah(this.a,A.q(a.data))},
$S:51}
A.kl.prototype={
$2(a,b){return A.w(a)+t.bm.a(b).length},
$S:52}
A.km.prototype={
$1(a){return this.a.postMessage({kind:"progress",value:a,phase:"preparingSigning"})},
$S:53}
A.kn.prototype={
$1(a){return this.ft(a)},
ft(a){var s=0,r=A.I(t.H),q=this,p,o,n,m
var $async$$1=A.J(function(b,c){if(b===1)return A.F(c,r)
for(;;)switch(s){case 0:q.a.a=a
p=A
o=A
n="browser-opfs"
m=a
s=2
return A.k(A.et(q.b),$async$$1)
case 2:p.ob(new o.db(n,m,c))
return A.G(null,r)}})
return A.H($async$$1,r)},
$S:54}
A.ko.prototype={
$2(a,b){return this.a.postMessage({kind:"progress",value:a,phase:b})},
$S:1};(function aliases(){var s=J.bP.prototype
s.fI=s.j
s=A.x.prototype
s.dI=s.G
s=A.b5.prototype
s.fK=s.K
s.fL=s.aZ
s.fM=s.bG
s.fJ=s.bF})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_0,p=hunkHelpers._static_1,o=hunkHelpers.installStaticTearOff,n=hunkHelpers.installInstanceTearOff,m=hunkHelpers._instance_0i
s(J,"rr","pp",55)
r(J.bq.prototype,"giP","b3",5)
q(A,"rE","pA",3)
p(A,"tJ","q5",6)
p(A,"tK","q6",6)
p(A,"tL","q7",6)
q(A,"nW","tl",0)
p(A,"tP","r6",21)
o(A,"tQ",1,null,["$3$onError$radix","$1"],["hb",function(a){return A.hb(a,null,null)}],37,0)
n(A.fC.prototype,"giw",0,5,null,["$5"],["d4"],57,0,0)
m(A.d7.prototype,"gk","aG",8)
m(A.d8.prototype,"gk","aG",8)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.y,null)
q(A.y,[A.l6,J.f1,A.dR,J.c8,A.cl,A.l,A.di,A.N,A.i6,A.bv,A.dD,A.ck,A.ds,A.dU,A.dp,A.ay,A.bk,A.dj,A.cp,A.bV,A.bO,A.i9,A.hZ,A.dq,A.ed,A.a2,A.hT,A.bt,A.bu,A.dB,A.dx,A.e5,A.fE,A.fu,A.h_,A.fI,A.jR,A.b6,A.fM,A.jP,A.jN,A.fF,A.ee,A.aY,A.fJ,A.cm,A.Y,A.fG,A.fY,A.ii,A.fQ,A.cq,A.x,A.aw,A.M,A.j5,A.j4,A.eM,A.jI,A.jU,A.h3,A.P,A.j6,A.bp,A.jp,A.fj,A.dV,A.jq,A.h,A.f0,A.az,A.ap,A.h0,A.i7,A.fp,A.bh,A.hY,A.fN,A.eR,A.hM,A.ie,A.ih,A.hK,A.b0,A.jC,A.jM,A.eX,A.id,A.dW,A.iW,A.dX,A.il,A.im,A.ip,A.lk,A.iy,A.iv,A.iw,A.iD,A.iA,A.iz,A.iI,A.iH,A.iE,A.iK,A.iS,A.iJ,A.iL,A.iM,A.iN,A.iP,A.iT,A.iU,A.iV,A.ef,A.iX,A.fB,A.j_,A.iq,A.iu,A.bS,A.bG,A.ic,A.je,A.eZ,A.hl,A.ey,A.bL,A.hm,A.jD,A.e6,A.co,A.jf,A.hj,A.hn,A.ab,A.aa,A.hu,A.cs,A.jm,A.hk,A.j9,A.aR,A.aQ,A.d9,A.fK,A.db,A.da,A.cA,A.d7,A.d8,A.e2,A.eA,A.av,A.cU,A.ez,A.an,A.aK,A.cb,A.eV,A.bN,A.bc,A.cM,A.cf,A.fo,A.eI,A.eJ,A.eK,A.eG,A.fs,A.eT,A.i4,A.i0,A.jF,A.jG,A.dQ])
q(J.f1,[J.f3,J.dw,J.dy,J.cG,J.cH,J.cF,J.bq])
q(J.dy,[J.bP,J.C,A.bQ,A.dF])
q(J.bP,[J.fl,J.cj,J.br])
r(J.f2,A.dR)
r(J.hQ,J.C)
q(J.cF,[J.dv,J.f4])
q(A.l,[A.c_,A.o,A.bw,A.ag,A.dr,A.by,A.e4,A.fD,A.fZ,A.cW])
q(A.c_,[A.c9,A.el])
r(A.e3,A.c9)
r(A.e1,A.el)
r(A.bo,A.e1)
q(A.N,[A.cI,A.bB,A.f5,A.fx,A.fq,A.fL,A.dz,A.eE,A.aX,A.bi,A.fw,A.cg,A.eP])
q(A.o,[A.a5,A.dn,A.aM,A.dC,A.at])
q(A.a5,[A.ch,A.aA,A.bU,A.fP])
r(A.dm,A.bw)
r(A.cD,A.by)
q(A.bk,[A.ct,A.cV])
q(A.ct,[A.a0,A.bF])
r(A.eb,A.cV)
r(A.ca,A.dj)
q(A.bV,[A.dk,A.ec])
r(A.dl,A.dk)
q(A.bO,[A.eN,A.eO,A.fv,A.kD,A.kF,A.j1,A.j0,A.k_,A.jA,A.hU,A.j8,A.kM,A.kN,A.ig,A.it,A.kp,A.kq,A.kf,A.k5,A.k9,A.jZ,A.kB,A.kC,A.k1,A.jh,A.jk,A.hq,A.hr,A.hs,A.hp,A.ht,A.ho,A.jn,A.jo,A.kG,A.kH,A.kL,A.ki,A.jb,A.hv,A.kO,A.k2,A.hw,A.hC,A.jK,A.kJ,A.km,A.kn])
q(A.eN,[A.i2,A.j2,A.j3,A.jO,A.hL,A.jr,A.jw,A.jv,A.jt,A.js,A.jz,A.jy,A.jx,A.ik,A.ij,A.kk,A.jT,A.jS,A.jX,A.is,A.jg,A.jj,A.hB,A.hJ,A.hI])
r(A.dK,A.bB)
q(A.fv,[A.ft,A.cC])
q(A.a2,[A.bs,A.fO])
q(A.eO,[A.hR,A.kE,A.k0,A.kr,A.jB,A.hV,A.jJ,A.j7,A.kv,A.ks,A.kt,A.ku,A.kg,A.ji,A.jl,A.kj,A.ja,A.jc,A.hx,A.hy,A.hz,A.hA,A.kl,A.ko])
r(A.cL,A.bQ)
q(A.dF,[A.dE,A.aj])
q(A.aj,[A.e7,A.e9])
r(A.e8,A.e7)
r(A.bR,A.e8)
r(A.ea,A.e9)
r(A.aN,A.ea)
q(A.bR,[A.fe,A.ff])
q(A.aN,[A.fg,A.fh,A.fi,A.dG,A.dI,A.dJ,A.aO])
r(A.eg,A.fL)
r(A.e_,A.fJ)
r(A.bE,A.ec)
q(A.aw,[A.eQ,A.cB,A.f6])
q(A.eQ,[A.eC,A.fa,A.fy])
q(A.M,[A.h2,A.h1,A.df,A.eH,A.f9,A.f8,A.fA,A.fz,A.eU])
r(A.eD,A.h2)
q(A.h1,[A.de,A.fb])
r(A.cS,A.eM)
r(A.f7,A.dz)
r(A.jH,A.jI)
q(A.aX,[A.bx,A.eW])
r(A.jW,A.ie)
r(A.jY,A.ih)
q(A.jp,[A.cT,A.dh])
r(A.fC,A.iW)
r(A.bM,A.h)
q(A.bM,[A.io,A.ix,A.iC,A.iB,A.iG,A.iF,A.iO,A.iZ,A.iY,A.dd,A.eB])
q(A.bS,[A.dA,A.b5])
r(A.eY,A.eZ)
r(A.fH,A.b5)
q(A.eU,[A.fR,A.fT,A.fV])
q(A.eV,[A.fS,A.fU,A.fX])
r(A.fW,A.fX)
r(A.cd,A.bc)
q(A.bN,[A.dN,A.dO])
q(A.cf,[A.bf,A.bT])
q(A.eI,[A.fk,A.fn])
r(A.ex,A.eJ)
r(A.fd,A.eK)
r(A.fr,A.fd)
r(A.eL,A.fs)
r(A.i1,A.i0)
s(A.el,A.x)
s(A.e7,A.x)
s(A.e8,A.ay)
s(A.e9,A.x)
s(A.ea,A.ay)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{f:"int",t:"double",aI:"num",m:"String",r:"bool",ap:"Null",n:"List",y:"Object",b4:"Map",X:"JSObject"},mangledNames:{},types:["~()","~(t,m)","r(aQ)","f()","~(@)","r(m)","~(~())","r(f)","as<f>()","ap()","f(f,aG)","f(aQ,aQ)","m(f)","m()","~(y?,y?)","@()","f(+(f,f),+(f,f))","f(f)","r()","r(bS)","ap(@)","@(@)","m(m)","as<bL>(m)","bL([m?])","r(r)","r(co)","r(av)","f(f,f)","ap(y,bW)","r(ab)","r(aa)","l<+(ab,aa)>(ab)","+(ab,aa)(aa)","r(+(ab,aa))","~(f,@)","r(+(f,f,f,f))","f(m{onError:f(m)?,radix:f?})","m(aQ)","ap(@,bW)","f(aR,aR)","r(aR)","dg(m)","~(aG)","ap(~())","f(f,av)","@(m)","as<~>(av?,m,aG?,cU?)","f(av,av)","~(f)","aG()","ap(X)","f(f,aO)","~(t)","as<~>(f)","f(@,@)","@(@,m)","~(f,f,f_,f,f)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.a0&&a.b(c.a)&&b.b(c.b),"2;mode,size":(a,b)=>c=>c instanceof A.bF&&a.b(c.a)&&b.b(c.b),"4;":a=>b=>b instanceof A.eb&&A.ug(a,b.a)}}
A.qG(v.typeUniverse,JSON.parse('{"br":"bP","fl":"bP","cj":"bP","uF":"bQ","C":{"n":["1"],"o":["1"],"X":[],"l":["1"],"ao":["1"]},"f3":{"r":[],"L":[]},"dw":{"L":[]},"dy":{"X":[]},"bP":{"X":[]},"f2":{"dR":[]},"hQ":{"C":["1"],"n":["1"],"o":["1"],"X":[],"l":["1"],"ao":["1"]},"c8":{"K":["1"]},"cF":{"t":[],"aI":[],"aF":["aI"]},"dv":{"t":[],"f":[],"aI":[],"aF":["aI"],"L":[]},"f4":{"t":[],"aI":[],"aF":["aI"],"L":[]},"bq":{"m":[],"aF":["m"],"i_":[],"ao":["@"],"L":[]},"c_":{"l":["2"]},"di":{"K":["2"]},"c9":{"c_":["1","2"],"l":["2"],"l.E":"2"},"e3":{"c9":["1","2"],"c_":["1","2"],"o":["2"],"l":["2"],"l.E":"2"},"e1":{"x":["2"],"n":["2"],"c_":["1","2"],"o":["2"],"l":["2"]},"bo":{"e1":["1","2"],"x":["2"],"n":["2"],"c_":["1","2"],"o":["2"],"l":["2"],"x.E":"2","l.E":"2"},"cI":{"N":[]},"o":{"l":["1"]},"a5":{"o":["1"],"l":["1"]},"ch":{"a5":["1"],"o":["1"],"l":["1"],"l.E":"1","a5.E":"1"},"bv":{"K":["1"]},"bw":{"l":["2"],"l.E":"2"},"dm":{"bw":["1","2"],"o":["2"],"l":["2"],"l.E":"2"},"dD":{"K":["2"]},"aA":{"a5":["2"],"o":["2"],"l":["2"],"l.E":"2","a5.E":"2"},"ag":{"l":["1"],"l.E":"1"},"ck":{"K":["1"]},"dr":{"l":["2"],"l.E":"2"},"ds":{"K":["2"]},"by":{"l":["1"],"l.E":"1"},"cD":{"by":["1"],"o":["1"],"l":["1"],"l.E":"1"},"dU":{"K":["1"]},"dn":{"o":["1"],"l":["1"],"l.E":"1"},"dp":{"K":["1"]},"bU":{"a5":["1"],"o":["1"],"l":["1"],"l.E":"1","a5.E":"1"},"a0":{"ct":[],"bk":[]},"bF":{"ct":[],"bk":[]},"eb":{"cV":[],"bk":[]},"dj":{"b4":["1","2"]},"ca":{"dj":["1","2"],"b4":["1","2"]},"e4":{"l":["1"],"l.E":"1"},"cp":{"K":["1"]},"dk":{"bV":["1"],"dT":["1"],"o":["1"],"l":["1"]},"dl":{"dk":["1"],"bV":["1"],"dT":["1"],"o":["1"],"l":["1"]},"dK":{"bB":[],"N":[]},"f5":{"N":[]},"fx":{"N":[]},"ed":{"bW":[]},"bO":{"cc":[]},"eN":{"cc":[]},"eO":{"cc":[]},"fv":{"cc":[]},"ft":{"cc":[]},"cC":{"cc":[]},"fq":{"N":[]},"bs":{"a2":["1","2"],"mI":["1","2"],"b4":["1","2"],"a2.K":"1","a2.V":"2"},"aM":{"o":["1"],"l":["1"],"l.E":"1"},"bt":{"K":["1"]},"dC":{"o":["1"],"l":["1"],"l.E":"1"},"bu":{"K":["1"]},"at":{"o":["az<1,2>"],"l":["az<1,2>"],"l.E":"az<1,2>"},"dB":{"K":["az<1,2>"]},"ct":{"bk":[]},"cV":{"bk":[]},"dx":{"pH":[],"i_":[]},"e5":{"dP":[],"cK":[]},"fD":{"l":["dP"],"l.E":"dP"},"fE":{"K":["dP"]},"fu":{"cK":[]},"fZ":{"l":["cK"],"l.E":"cK"},"h_":{"K":["cK"]},"cL":{"bQ":[],"X":[],"L":[]},"aO":{"aN":[],"aG":[],"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"],"L":[],"x.E":"f"},"bQ":{"X":[],"L":[]},"dF":{"X":[],"a_":[]},"dE":{"l0":[],"X":[],"a_":[],"L":[]},"aj":{"aL":["1"],"X":[],"a_":[],"ao":["1"]},"bR":{"x":["t"],"aj":["t"],"n":["t"],"aL":["t"],"o":["t"],"X":[],"a_":[],"ao":["t"],"l":["t"],"ay":["t"]},"aN":{"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"]},"fe":{"bR":[],"x":["t"],"aj":["t"],"n":["t"],"aL":["t"],"o":["t"],"X":[],"a_":[],"ao":["t"],"l":["t"],"ay":["t"],"L":[],"x.E":"t"},"ff":{"bR":[],"x":["t"],"aj":["t"],"n":["t"],"aL":["t"],"o":["t"],"X":[],"a_":[],"ao":["t"],"l":["t"],"ay":["t"],"L":[],"x.E":"t"},"fg":{"aN":[],"f_":[],"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"],"L":[],"x.E":"f"},"fh":{"aN":[],"l5":[],"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"],"L":[],"x.E":"f"},"fi":{"aN":[],"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"],"L":[],"x.E":"f"},"dG":{"aN":[],"li":[],"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"],"L":[],"x.E":"f"},"dI":{"aN":[],"ib":[],"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"],"L":[],"x.E":"f"},"dJ":{"aN":[],"x":["f"],"aj":["f"],"n":["f"],"aL":["f"],"o":["f"],"X":[],"a_":[],"ao":["f"],"l":["f"],"ay":["f"],"L":[],"x.E":"f"},"fL":{"N":[]},"eg":{"bB":[],"N":[]},"ee":{"K":["1"]},"cW":{"l":["1"],"l.E":"1"},"aY":{"N":[]},"e_":{"fJ":["1"]},"Y":{"as":["1"]},"bE":{"bV":["1"],"mJ":["1"],"dT":["1"],"o":["1"],"l":["1"]},"cq":{"K":["1"]},"a2":{"b4":["1","2"]},"bV":{"dT":["1"],"o":["1"],"l":["1"]},"ec":{"bV":["1"],"dT":["1"],"o":["1"],"l":["1"]},"fO":{"a2":["m","@"],"b4":["m","@"],"a2.K":"m","a2.V":"@"},"fP":{"a5":["m"],"o":["m"],"l":["m"],"l.E":"m","a5.E":"m"},"eC":{"aw":["m","n<f>"],"aw.S":"m"},"h2":{"M":["m","n<f>"]},"eD":{"M":["m","n<f>"],"M.T":"n<f>"},"h1":{"M":["n<f>","m"]},"de":{"M":["n<f>","m"],"M.T":"m"},"cB":{"aw":["n<f>","m"],"aw.S":"n<f>"},"df":{"M":["n<f>","m"],"M.T":"m"},"eH":{"M":["m","n<f>"],"M.T":"n<f>"},"eM":{"b7":["n<f>"]},"cS":{"b7":["n<f>"]},"eQ":{"aw":["m","n<f>"]},"dz":{"N":[]},"f7":{"N":[]},"f6":{"aw":["y?","m"],"aw.S":"y?"},"f9":{"M":["y?","m"],"M.T":"m"},"f8":{"M":["m","y?"],"M.T":"y?"},"fa":{"aw":["m","n<f>"],"aw.S":"m"},"fb":{"M":["n<f>","m"],"M.T":"m"},"fy":{"aw":["m","n<f>"],"aw.S":"m"},"fA":{"M":["m","n<f>"],"M.T":"n<f>"},"fz":{"M":["n<f>","m"],"M.T":"m"},"dg":{"aF":["dg"]},"t":{"aI":[],"aF":["aI"]},"bp":{"aF":["bp"]},"f":{"aI":[],"aF":["aI"]},"n":{"o":["1"],"l":["1"]},"aI":{"aF":["aI"]},"dP":{"cK":[]},"m":{"aF":["m"],"i_":[]},"P":{"dg":[],"aF":["dg"]},"eE":{"N":[]},"bB":{"N":[]},"aX":{"N":[]},"bx":{"N":[]},"eW":{"bx":[],"N":[]},"bi":{"N":[]},"fw":{"bi":[],"N":[]},"cg":{"N":[]},"eP":{"N":[]},"fj":{"N":[]},"dV":{"N":[]},"f0":{"bi":[],"N":[]},"h0":{"bW":[]},"fp":{"K":["f"]},"bh":{"pK":[]},"fN":{"pF":[]},"l0":{"a_":[]},"pm":{"n":["f"],"o":["f"],"a_":[],"l":["f"]},"aG":{"n":["f"],"o":["f"],"a_":[],"l":["f"]},"pN":{"n":["f"],"o":["f"],"a_":[],"l":["f"]},"f_":{"n":["f"],"o":["f"],"a_":[],"l":["f"]},"li":{"n":["f"],"o":["f"],"a_":[],"l":["f"]},"l5":{"n":["f"],"o":["f"],"a_":[],"l":["f"]},"ib":{"n":["f"],"o":["f"],"a_":[],"l":["f"]},"pk":{"n":["t"],"o":["t"],"a_":[],"l":["t"]},"pl":{"n":["t"],"o":["t"],"a_":[],"l":["t"]},"dA":{"bS":[]},"eY":{"eZ":[]},"b5":{"bS":[]},"d7":{"kY":[]},"d8":{"p4":[],"kY":[]},"fH":{"b5":[],"bS":[]},"cb":{"b7":["aK"]},"eU":{"M":["n<f>","aK"]},"eV":{"b7":["n<f>"]},"fR":{"M":["n<f>","aK"],"M.T":"aK"},"fS":{"b7":["n<f>"]},"fT":{"M":["n<f>","aK"],"M.T":"aK"},"fU":{"b7":["n<f>"]},"fV":{"M":["n<f>","aK"],"M.T":"aK"},"fX":{"b7":["n<f>"]},"fW":{"b7":["n<f>"]},"cd":{"bc":[]},"bN":{"bc":[]},"cM":{"bc":[]},"dN":{"bN":["1"],"bc":[]},"dO":{"bN":["1"],"bc":[]},"cf":{"hG":[]},"bf":{"cf":[],"hG":[]},"bT":{"cf":[],"hG":[]},"fk":{"l_":[]},"fn":{"l_":[]},"ex":{"mt":[]},"fr":{"l2":[]},"eG":{"dS":[]},"eL":{"dS":[]},"eT":{"dS":[]},"eI":{"l_":[]},"eJ":{"mt":[]},"eK":{"l2":[]},"fd":{"l2":[]},"fs":{"dS":[]}}'))
A.qF(v.typeUniverse,JSON.parse('{"el":2,"aj":1,"ec":1}'))
var u={n:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",u:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;",l:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->GetUserDataFolder()Ljava/lang/String;",i:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->HideBottomUIMenu()V",k:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->NeedLoadCacheLib()Z",x:"Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;",A:"Ljava/lang/StringBuilder;->toString()Ljava/lang/String;"}
var t=(function rtii(){var s=A.c2
return{V:s("bL"),cH:s("ey"),k:s("d9"),fk:s("db"),as:s("ez"),I:s("av"),eh:s("eA"),dx:s("bN<hG>"),eq:s("bN<cf>"),n:s("aY"),bB:s("cB"),c:s("dh"),e8:s("aF<@>"),fu:s("bp"),O:s("o<@>"),C:s("N"),Z:s("cc"),bM:s("l<t>"),hf:s("l<@>"),hb:s("l<f>"),A:s("C<av>"),Q:s("C<n<y>>"),q:s("C<n<f>>"),f:s("C<y>"),u:s("C<+(f,f)>"),ba:s("C<+(f,f,f,f)>"),s:s("C<m>"),a:s("C<aG>"),gn:s("C<fK>"),cs:s("C<aQ>"),gI:s("C<aR>"),fL:s("C<co>"),gS:s("C<aa>"),bS:s("C<ab>"),e:s("C<e6>"),b:s("C<@>"),t:s("C<f>"),aP:s("ao<@>"),T:s("dw"),m:s("X"),W:s("br"),aU:s("aL<@>"),gA:s("cd"),G:s("n<n<f>>"),B:s("n<aO>"),dy:s("n<m>"),j:s("n<@>"),L:s("n<f>"),gs:s("b4<m,y>"),Y:s("b4<m,aG>"),D:s("b4<m,@>"),J:s("b4<@,@>"),dv:s("aA<m,m>"),bt:s("aA<m,f>"),h:s("cL"),d4:s("bR"),eB:s("aN"),gu:s("aj<@>"),bm:s("aO"),P:s("ap"),K:s("y"),bl:s("b5"),aw:s("cM<cd>"),eZ:s("dN<bf>"),bL:s("dO<bT>"),b8:s("bx"),gT:s("uI"),bQ:s("+()"),bz:s("+(ab,aa)"),R:s("+(f,f)"),fC:s("+(f,f,f,f)"),cz:s("dP"),bJ:s("bU<m>"),d:s("bU<f>"),cJ:s("dT<f>"),E:s("b7<aK>"),l:s("bW"),N:s("m"),dG:s("m(m)"),h9:s("ch<f>"),dm:s("L"),eK:s("bB"),p:s("aG"),ak:s("cj"),d0:s("bi"),gY:s("ag<aR>"),cl:s("P"),gg:s("e2"),v:s("aQ"),_:s("Y<@>"),cd:s("Y<~>"),x:s("aR"),e1:s("co"),fF:s("cU"),fv:s("aa"),aW:s("ab"),c2:s("e6"),y:s("r"),al:s("r(y)"),fp:s("r(aR)"),i:s("t"),z:s("@"),fO:s("@()"),w:s("@(y)"),U:s("@(y,bW)"),S:s("f"),e4:s("f(m)"),eH:s("as<ap>?"),r:s("C<y?>?"),an:s("X?"),hc:s("n<aG>?"),bE:s("n<@>?"),dE:s("aO?"),X:s("y?"),dk:s("m?"),F:s("cm<@,@>?"),g:s("fQ?"),fQ:s("r?"),cD:s("t?"),h6:s("f?"),ck:s("f(m)?"),cg:s("aI?"),dI:s("~(t,m)?"),o:s("aI"),H:s("~"),M:s("~()"),cA:s("~(m,@)"),cm:s("~(f,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cT=J.f1.prototype
B.b=J.C.prototype
B.a=J.dv.prototype
B.w=J.cF.prototype
B.e=J.bq.prototype
B.cU=J.br.prototype
B.cV=J.dy.prototype
B.Z=A.dE.prototype
B.D=A.dG.prototype
B.j=A.dI.prototype
B.d=A.aO.prototype
B.ax=J.fl.prototype
B.a_=J.cj.prototype
B.aA=new A.an("unsupportedApk","Invalid Application inheritance chain")
B.aB=new A.an("unsupportedApk","Mixed native versions")
B.aC=new A.an("unsupportedApk","Missing APK library loader")
B.y=new A.an("invalidApk",null)
B.E=new A.an("invalidSigningBackup",null)
B.aD=new A.an("missingLevelSlot",null)
B.Q=new A.an("operationFailed",null)
B.aE=new A.an("invalidApk","Patched DEX failed library-loader verification")
B.R=new A.an("signing",null)
B.p=new A.an("unsupportedApk",null)
B.z=new A.an("unsupportedBrowser",null)
B.aF=new A.an("unsupportedApk","Application wrapper has external type dependencies")
B.F=new A.cA("nameOutput")
B.aG=new A.cA("read")
B.aH=new A.de(!1,127)
B.aI=new A.de(!0,127)
B.G=new A.eD(127)
B.aL=new A.df(!1)
B.aJ=new A.cB(B.aL)
B.aM=new A.df(!0)
B.aK=new A.cB(B.aM)
B.m=new A.dh(0,"littleEndian")
B.H=new A.dh(1,"bigEndian")
B.a0=new A.eC()
B.a1=new A.eH()
B.a2=new A.dp(A.c2("dp<0&>"))
B.A=new A.eR()
B.i=new A.eR()
B.I=new A.f0()
B.a3=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aN=function() {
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
B.aS=function(getTagFallback) {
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
B.aO=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aR=function(hooks) {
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
B.aQ=function(hooks) {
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
B.aP=function(hooks) {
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
B.a4=function(hooks) { return hooks; }

B.r=new A.f6()
B.aT=new A.fa()
B.aU=new A.fj()
B.t=new A.i6()
B.S=new A.fy()
B.n=new A.fA()
B.u=new A.ii()
B.aV=new A.fR()
B.a5=new A.fT()
B.q=new A.fV()
B.K=new A.h0()
B.aW=new A.jW()
B.aX=new A.jY()
B.aY=new A.bp(0)
B.aZ=new A.bp(25e3)
B.b_=new A.h("Truncated APK",null,null)
B.a6=new A.h("Invalid prototype index",null,null)
B.b0=new A.h("Invalid string index",null,null)
B.b1=new A.h("\u6682\u4e0d\u652f\u6301\u542b\u56fe\u50cf\u6570\u636e\u7684 Packages RSG",null,null)
B.b2=new A.h("Truncated ZIP extra field",null,null)
B.b3=new A.h("\u65e0\u6548\u7684 RSB RSG \u8868",null,null)
B.b4=new A.h("AXML UTF-8 string too long",null,null)
B.b5=new A.h("RSB RSG \u6570\u636e\u91cd\u53e0",null,null)
B.a7=new A.h("Invalid method index",null,null)
B.b6=new A.h("ZIP64 APK archives are unsupported",null,null)
B.b7=new A.h("APK signing block sizes differ",null,null)
B.b8=new A.h("DEX map/id-table mismatch",null,null)
B.b9=new A.h("Truncated APK slice",null,null)
B.ba=new A.h("Unsupported Application class",null,null)
B.bb=new A.h("Invalid AXML chunk",null,null)
B.bc=new A.h("Missing ZIP end record",null,null)
B.bd=new A.h("DEX class field index",null,null)
B.be=new A.h("Invalid Huffman code length",null,null)
B.bf=new A.h("Packages \u89e3\u538b\u957f\u5ea6\u4e0e RSG \u5934\u4e0d\u4e00\u81f4",null,null)
B.bg=new A.h("Invalid AXML attributes",null,null)
B.bh=new A.h("Invalid Web Crypto RSA parameter",null,null)
B.bi=new A.h("Duplicate DEX class",null,null)
B.bj=new A.h("Multiple AXML string pools",null,null)
B.bk=new A.h("RSB \u540d\u79f0\u7f3a\u5c11\u7ed3\u675f\u6807\u8bb0",null,null)
B.bl=new A.h("Incomplete AXML",null,null)
B.bm=new A.h("DEX ULEB128 overflow",null,null)
B.bn=new A.h("DEX id table bounds",null,null)
B.bo=new A.h("RSG \u672a\u6309 4096 \u5b57\u8282\u5bf9\u9f50",null,null)
B.bp=new A.h("APK RSA private key does not match public key",null,null)
B.bq=new A.h("dynamic \u5fc5\u987b\u5305\u542b\u552f\u4e00\u7684 Packages RSG",null,null)
B.br=new A.h("Unexpected data in ZIP directory",null,null)
B.T=new A.h("Invalid AXML string index",null,null)
B.bs=new A.h("APK central directory exceeds the supported 64 MiB limit",null,null)
B.bt=new A.h("DEX method owner/prototype mismatch",null,null)
B.bu=new A.h("Invalid DEX map",null,null)
B.a8=new A.h("DEX catch address",null,null)
B.bv=new A.h("Invalid field index",null,null)
B.a9=new A.h("DEX method handle alignment",null,null)
B.bw=new A.h("Stored ZIP sizes differ",null,null)
B.aa=new A.h("DEX string length",null,null)
B.bx=new A.h("DEX size, header or byte order",null,null)
B.by=new A.h("Too many APK entries; ZIP64 is unsupported",null,null)
B.U=new A.h("DEX parameter list bounds",null,null)
B.bz=new A.h("DEX SLEB128 overflow",null,null)
B.bA=new A.h("DEX SHA1 mismatch",null,null)
B.bB=new A.h("\u65e0\u6548\u7684 RSB AutoPool \u8868",null,null)
B.bC=new A.h("\u65e0\u6548\u7684 Packages \u8def\u5f84\u7d22\u5f15\u8fb9\u754c",null,null)
B.bD=new A.h("Packages \u6587\u4ef6\u7d22\u5f15\u957f\u5ea6\u4e0d\u4e00\u81f4",null,null)
B.ab=new A.h("Invalid DEX method handle",null,null)
B.bE=new A.h("Invalid output-name counters",null,null)
B.bF=new A.h("Invalid certificate DER length",null,null)
B.bG=new A.h("DEX data section bounds",null,null)
B.bH=new A.h("\u65e0\u6548\u7684 Zstandard \u5e27\u63cf\u8ff0\u7b26",null,null)
B.bI=new A.h("Invalid or oversized ZIP central directory",null,null)
B.bK=new A.h("Packages \u6587\u4ef6\u7d22\u5f15\u622a\u65ad",null,null)
B.bJ=new A.h("Packages \u8def\u5f84\u7d22\u5f15\u622a\u65ad",null,null)
B.bL=new A.h("Nonempty zero-size table",null,null)
B.bM=new A.h("Invalid APK range",null,null)
B.bN=new A.h("Application string is shared",null,null)
B.bO=new A.h("Truncated AXML",null,null)
B.bP=new A.h("DEX class method count",null,null)
B.V=new A.h("Invalid modified UTF8",null,null)
B.bQ=new A.h("Invalid APK write range",null,null)
B.ac=new A.h("DEX class interface list bounds",null,null)
B.bR=new A.h("Missing classic DEX header",null,null)
B.bS=new A.h("RSB RSG \u8868\u4e0e\u6570\u636e\u91cd\u53e0",null,null)
B.bT=new A.h("DEX link section bounds",null,null)
B.bU=new A.h("Overlapping ZIP local entries",null,null)
B.bV=new A.h("Signed APK would require ZIP64",null,null)
B.bW=new A.h("Unterminated DEX SLEB128",null,null)
B.bX=new A.h("Unterminated DEX ULEB128",null,null)
B.bY=new A.h("ZIP64 or multi-disk entries are unsupported",null,null)
B.bZ=new A.h("Packages \u8def\u5f84\u524d\u7f00\u8df3\u8f6c\u8d8a\u754c",null,null)
B.c_=new A.h("Invalid DEX map entry",null,null)
B.c0=new A.h("Overlapping DEX method code",null,null)
B.c1=new A.h("Truncated OPFS APK",null,null)
B.c2=new A.h("Invalid AXML string table",null,null)
B.c3=new A.h("Truncated AXML string pool",null,null)
B.c4=new A.h("Invalid X.509 certificate",null,null)
B.c5=new A.h("Invalid output-name counter range",null,null)
B.c6=new A.h("Unsupported APK signing identity",null,null)
B.k=new A.h("Invalid type index",null,null)
B.c7=new A.h("Invalid APK signing certificate",null,null)
B.c8=new A.h("Application must be a string",null,null)
B.c9=new A.h("Invalid output-name counter",null,null)
B.ca=new A.h("Invalid AXML UTF-16 string",null,null)
B.cb=new A.h("DEX class field count",null,null)
B.cc=new A.h("\u4ec5\u652f\u6301\u539f\u59cb RSB\uff1b\u8bf7\u63d0\u4f9b\u4ee5 1bsr \u5f00\u5934\u7684 dynamic",null,null)
B.v=new A.h("Invalid DEX data offset",null,null)
B.cd=new A.h("Truncated AXML string length",null,null)
B.ce=new A.h("Invalid ZIP central directory entry",null,null)
B.cf=new A.h("DEX Adler32 mismatch",null,null)
B.cg=new A.h("\u65e0\u6548\u7684 Packages RSG \u5934",null,null)
B.ch=new A.h("Incomplete Huffman table",null,null)
B.ci=new A.h("Non-canonical certificate DER",null,null)
B.ad=new A.h("APK exceeds the supported non-ZIP64 size",null,null)
B.cj=new A.h("Signing backup exceeds size limit",null,null)
B.ck=new A.h("\u65e0\u6548\u7684 Zstandard \u5757\u7c7b\u578b",null,null)
B.cl=new A.h("Multi-disk APK archives are unsupported",null,null)
B.cm=new A.h("ZIP entry payload is out of bounds",null,null)
B.cn=new A.h("Invalid APK RSA parameters",null,null)
B.co=new A.h("Truncated AXML length",null,null)
B.ae=new A.h("DEX catch handler count",null,null)
B.cp=new A.h("DEX prototype shorty mismatch",null,null)
B.cq=new A.h("ZIP64 local entries are unsupported",null,null)
B.cr=new A.h("Invalid X.509 certificate fields",null,null)
B.af=new A.h("DEX try item bounds or handler",null,null)
B.ag=new A.h("DEX code padding",null,null)
B.cs=new A.h("Packages 0x102 \u6570\u636e\u4e0d\u662f Zstandard \u5e27",null,null)
B.ct=new A.h("Invalid APK signing block size",null,null)
B.cu=new A.h("Invalid extractNativeLibs attribute",null,null)
B.cv=new A.h("Invalid APK certificate signature",null,null)
B.cw=new A.h("Truncated ZIP directory",null,null)
B.cx=new A.h("Invalid or shared ZIP local record",null,null)
B.cy=new A.h("APK certificate and RSA key do not match",null,null)
B.cz=new A.h("DEX map/header mismatch",null,null)
B.ah=new A.h("Invalid APK read range",null,null)
B.cA=new A.h("Expected binary AndroidManifest.xml",null,null)
B.cB=new A.h("APK v2 field exceeds uint32",null,null)
B.ai=new A.h("DEX catch type count",null,null)
B.cC=new A.h("Duplicate DEX method definition",null,null)
B.cD=new A.h("Oversubscribed Huffman table",null,null)
B.cE=new A.h("Invalid ZIP extra field length",null,null)
B.cF=new A.h("Encrypted ZIP entries are unsupported",null,null)
B.aj=new A.h("Truncated signing certificate",null,null)
B.cG=new A.h("Packages AutoPool \u957f\u5ea6\u4e0d\u4e00\u81f4",null,null)
B.cH=new A.h("APK is not a ZIP archive",null,null)
B.cI=new A.h("Unsupported APK certificate signature",null,null)
B.cJ=new A.h("Missing AXML strings",null,null)
B.cK=new A.h("ZIP name or extra field is too large",null,null)
B.B=new A.h("RSB \u8d44\u6e90\u5927\u5c0f\u8d85\u51fa 32 \u4f4d\u683c\u5f0f\u8303\u56f4",null,null)
B.cL=new A.h("Invalid AXML UTF-8 string",null,null)
B.c=new A.h("Truncated DEX item",null,null)
B.cM=new A.h("ZIP64 extra fields are unsupported",null,null)
B.cN=new A.h("DEX code item bounds",null,null)
B.cO=new A.h("Invalid APK RSA key",null,null)
B.cP=new A.h("\u65e0\u6548\u7684 Packages \u6570\u636e\u8fb9\u754c\u6216\u5bf9\u9f50",null,null)
B.cQ=new A.h("RSB AutoPool \u8868\u4e0e\u6570\u636e\u91cd\u53e0",null,null)
B.cR=new A.h("Overlapping DEX id tables",null,null)
B.cS=new A.h("Manifest round-trip verification failed",null,null)
B.cW=new A.f8(null)
B.cX=new A.f9(null)
B.cY=new A.fb(!1,255)
B.cZ=s([0],t.t)
B.x=s([82,9,106,213,48,54,165,56,191,64,163,158,129,243,215,251,124,227,57,130,155,47,255,135,52,142,67,68,196,222,233,203,84,123,148,50,166,194,35,61,238,76,149,11,66,250,195,78,8,46,161,102,40,217,36,178,118,91,162,73,109,139,209,37,114,248,246,100,134,104,152,22,212,164,92,204,93,101,182,146,108,112,72,80,253,237,185,218,94,21,70,87,167,141,157,132,144,216,171,0,140,188,211,10,247,228,88,5,184,179,69,6,208,44,30,143,202,63,15,2,193,175,189,3,1,19,138,107,58,145,17,65,79,103,220,234,151,242,207,206,240,180,230,115,150,172,116,34,231,173,53,133,226,249,55,232,28,117,223,110,71,241,26,113,29,41,197,137,111,183,98,14,170,24,190,27,252,86,62,75,198,210,121,32,154,219,192,254,120,205,90,244,31,221,168,51,136,7,199,49,177,18,16,89,39,128,236,95,96,81,127,169,25,181,74,13,45,229,122,159,147,201,156,239,160,224,59,77,174,42,245,176,200,235,187,60,131,83,153,97,23,43,4,126,186,119,214,38,225,105,20,99,85,33,12,125],t.t)
B.W=s([0,1,2,4],t.t)
B.ak=s([0,2,4,8],t.t)
B.L=s([0,512,768],t.t)
B.d0=s([1],t.t)
B.d2=s([1280,1344,1376],t.t)
B.d8=s([18,16,15,0],t.t)
B.eK=new A.cs("4.3.0","arm64-v8a",101759568,"a16dd0b856223b5760f0844231b89b9e9fa4289541daaeb2db9b9160fc542967","0ff95a6e74f8589bfed58e848e5b351d9a16c7e5deb3114a6224bdcc898b975c","d1c7a18400e7a2bef4dcfff282cfcf80ed421723",36760164)
B.eL=new A.cs("4.3.0","armeabi-v7a",65597240,"51bc1ea3290e123e120f4b8ea45d6aafe7a0782f2d2accb582020542279a42ad","333225608eb6b7585c495d8581b5afeb41411aabc84dbd3280087bc6b61c9f74","ea4d73a113a8a9fde09af915e435c7cca207c1fe",16538376)
B.eM=new A.cs("4.3.2","arm64-v8a",104534176,"6c33c8f241730b8fe004122be8ab5aa239b1138b609bbd8819e4e8f12a6273ec","bcc0dc8b52a0cce5daa383028817d3dcec5804b8ff80304afe5f3338d928a9ae","d5c3aa46f6cf1a64819fe659b0e6b145ee46c6a4",37565648)
B.eJ=new A.cs("4.3.2","armeabi-v7a",67524296,"0678c80fb5cc2f7d574c9bd3467f8d5e38ec5de3b1c0067bccb7593b48bafdf9","1f62365aabdc790bb6fff1e2674e46bfb5300c5ee892850f915cdaf25a791bdb","41ca94c62634dfb50b1e7dd14ea7b19b4addbf01",16936376)
B.d9=s([B.eK,B.eL,B.eM,B.eJ],A.c2("C<cs>"))
B.da=s([1,4,8],t.t)
B.db=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.dc=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,16,17,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],t.t)
B.df=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.dh=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.di=s([7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],t.t)
B.am=s([35,31,52],t.t)
B.em=new A.a0(56,4)
B.en=new A.a0(64,4)
B.eo=new A.a0(72,12)
B.ep=new A.a0(80,8)
B.eq=new A.a0(88,8)
B.er=new A.a0(96,32)
B.dj=s([B.em,B.en,B.eo,B.ep,B.eq,B.er],t.u)
B.an=s([43,11,5,1],t.t)
B.dd=s([264,16],t.f)
B.dD=s([99,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->DEBUG:Z"],t.f)
B.dm=s([538,"Activity"],t.f)
B.dq=s([56,7],t.f)
B.e7=s([26,"onCreate."],t.f)
B.dM=s([8305,"Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I",2],t.f)
B.dP=s([375,"Lcom/talkweb/twOfflineSdk/TwOfflineSDK;->onCreate(Landroid/app/Activity;)V",16],t.f)
B.dg=s([629,"Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V",16],t.f)
B.dk=s([372,u.i,16],t.f)
B.dn=s([B.dd,B.dD,B.dm,B.dq,B.e7,B.dM,B.dP,B.dg,B.dk],t.Q)
B.ds=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,7,8,9,10,11,12,13,14,15,16],t.t)
B.du=s([1,2,4,8,16,32,64,128,27,54,108,216,171,77,154,47,94,188,99,198,151,53,106,212,179,125,250,239,197,145],t.t)
B.dv=s([6,5,6],t.t)
B.dy=s([8,9,10,10],t.t)
B.dB=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.dC=s([9,8,9],t.t)
B.N=s([0,473195,504333,520860,55e4,7e5,75e4,83e4],t.t)
B.dE=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.dF=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,22,24,28,32,40,48,64,128,256,512,1024,2048,4096,8192,16384,32768,65536],t.t)
B.dI=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.dJ=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.X=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.C=s([1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576,2097152,4194304,8388608,16777216,33554432,67108864,134217728,268435456,536870912,1073741824,2147483648,4294967296],t.t)
B.dK=s([1,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1],t.t)
B.dH=s([34,"Ljava/lang/StringBuilder;"],t.f)
B.dG=s([4208,"Ljava/lang/StringBuilder;-><init>()V",0],t.f)
B.dT=s([4208,u.l,7],t.f)
B.de=s([268],t.f)
B.ar=s([8302,u.x,16],t.f)
B.M=s([12],t.f)
B.dA=s([282,"/libSrc.so"],t.f)
B.dz=s([4206,u.A,0],t.f)
B.ec=s([290,"Ljava/io/File;"],t.f)
B.e4=s([8304,"Ljava/io/File;-><init>(Ljava/lang/String;)V",1],t.f)
B.dW=s([4206,"Ljava/io/File;->exists()Z",1],t.f)
B.al=s([10],t.f)
B.dl=s([4626],t.f)
B.dr=s([57,3],t.f)
B.ao=s([527],t.f)
B.ea=s([4208,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->GetCurrentVersionCode()Ljava/lang/String;",7],t.f)
B.dx=s([786],t.f)
B.d5=s([8302,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->getPreferences(I)Landroid/content/SharedPreferences;",55],t.f)
B.d1=s([1036],t.f)
B.d4=s([1306,"HotUpdateSOHostVersionCode"],t.f)
B.dt=s([1562,""],t.f)
B.dR=s([12402,"Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;",1620],t.f)
B.d3=s([1292],t.f)
B.e3=s([4206,"Ljava/lang/String;->isEmpty()Z",0],t.f)
B.d6=s([1546],t.f)
B.d7=s([1593,9],t.f)
B.dY=s([8302,"Ljava/lang/String;->equals(Ljava/lang/Object;)Z",80],t.f)
B.dp=s([56,3],t.f)
B.dw=s([783],t.f)
B.dZ=s([12400,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->InvalidateHotUpdateSO(Ljava/io/File;Landroid/content/SharedPreferences;)V",1047],t.f)
B.dL=s([B.dH,B.dG,B.dT,B.de,B.ar,B.M,B.dA,B.ar,B.M,B.dz,B.M,B.ec,B.e4,B.dW,B.al,B.dl,B.dr,B.ao,B.ea,B.M,B.dx,B.d5,B.d1,B.d4,B.dt,B.dR,B.d3,B.e3,B.d6,B.d7,B.dY,B.al,B.dp,B.dw,B.dZ,B.ao],t.Q)
B.f=s([1353184337,1399144830,3282310938,2522752826,3412831035,4047871263,2874735276,2466505547,1442459680,4134368941,2440481928,625738485,4242007375,3620416197,2151953702,2409849525,1230680542,1729870373,2551114309,3787521629,41234371,317738113,2744600205,3338261355,3881799427,2510066197,3950669247,3663286933,763608788,3542185048,694804553,1154009486,1787413109,2021232372,1799248025,3715217703,3058688446,397248752,1722556617,3023752829,407560035,2184256229,1613975959,1165972322,3765920945,2226023355,480281086,2485848313,1483229296,436028815,2272059028,3086515026,601060267,3791801202,1468997603,715871590,120122290,63092015,2591802758,2768779219,4068943920,2997206819,3127509762,1552029421,723308426,2461301159,4042393587,2715969870,3455375973,3586000134,526529745,2331944644,2639474228,2689987490,853641733,1978398372,971801355,2867814464,111112542,1360031421,4186579262,1023860118,2919579357,1186850381,3045938321,90031217,1876166148,4279586912,620468249,2548678102,3426959497,2006899047,3175278768,2290845959,945494503,3689859193,1191869601,3910091388,3374220536,0,2206629897,1223502642,2893025566,1316117100,4227796733,1446544655,517320253,658058550,1691946762,564550760,3511966619,976107044,2976320012,266819475,3533106868,2660342555,1338359936,2720062561,1766553434,370807324,179999714,3844776128,1138762300,488053522,185403662,2915535858,3114841645,3366526484,2233069911,1275557295,3151862254,4250959779,2670068215,3170202204,3309004356,880737115,1982415755,3703972811,1761406390,1676797112,3403428311,277177154,1076008723,538035844,2099530373,4164795346,288553390,1839278535,1261411869,4080055004,3964831245,3504587127,1813426987,2579067049,4199060497,577038663,3297574056,440397984,3626794326,4019204898,3343796615,3251714265,4272081548,906744984,3481400742,685669029,646887386,2764025151,3835509292,227702864,2613862250,1648787028,3256061430,3904428176,1593260334,4121936770,3196083615,2090061929,2838353263,3004310991,999926984,2809993232,1852021992,2075868123,158869197,4095236462,28809964,2828685187,1701746150,2129067946,147831841,3873969647,3650873274,3459673930,3557400554,3598495785,2947720241,824393514,815048134,3227951669,935087732,2798289660,2966458592,366520115,1251476721,4158319681,240176511,804688151,2379631990,1303441219,1414376140,3741619940,3820343710,461924940,3089050817,2136040774,82468509,1563790337,1937016826,776014843,1511876531,1389550482,861278441,323475053,2355222426,2047648055,2383738969,2302415851,3995576782,902390199,3991215329,1018251130,1507840668,1064563285,2043548696,3208103795,3939366739,1537932639,342834655,2262516856,2180231114,1053059257,741614648,1598071746,1925389590,203809468,2336832552,1100287487,1895934009,3736275976,2632234200,2428589668,1636092795,1890988757,1952214088,1113045200],t.t)
B.dN=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.dO=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.ap=s([0,1,2,2,3,4],t.t)
B.dQ=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,32,33,33,34,34,35,35,36,36,36,36,37,37,37,37,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42],t.t)
B.aq=s([0,1,2,3,3,4,5,5,5],t.t)
B.dU=s([3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,39,41,43,47,51,59,67,83,99,131,259,515,1027,2051,4099,8195,16387,32771,65539],t.t)
B.l=s([99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22],t.t)
B.dV=s([0,0,0,1,2,2,0,2,3],t.t)
B.e_=s([0,2048,1792,1642,1536,1453,1386,1329,1280,1236,1197,1162,1130,1100,1073,1047,1024,1001,980,960,941,923,906,889,874,859,844,830,817,804,791,779,768,756,745,734,724,714,704,694,685,676,667,658,650,642,633,626,618,610,603,595,588,581,574,567,561,554,548,542,535,529,523,517,512,506,500,495,489,484,478,473,468,463,458,453,448,443,438,434,429,424,420,415,411,407,402,398,394,390,386,382,377,373,370,366,362,358,354,350,347,343,339,336,332,329,325,322,318,315,311,308,305,302,298,295,292,289,286,282,279,276,273,270,267,264,261,258,256,253,250,247,244,241,239,236,233,230,228,225,222,220,217,215,212,209,207,204,202,199,197,194,192,190,187,185,182,180,178,175,173,171,168,166,164,162,159,157,155,153,151,149,146,144,142,140,138,136,134,132,130,128,126,123,121,119,117,115,114,112,110,108,106,104,102,100,98,96,94,93,91,89,87,85,83,82,80,78,76,74,73,71,69,67,66,64,62,61,59,57,55,54,52,50,49,47,46,44,42,41,39,37,36,34,33,31,30,28,26,25,23,22,20,19,17,16,14,13,11,10,8,7,5,4,2,1],t.t)
B.as=s([0,0,0,0,0,3137339392,3214606336,3215287040,3081069667],t.t)
B.h=s([2774754246,2222750968,2574743534,2373680118,234025727,3177933782,2976870366,1422247313,1345335392,50397442,2842126286,2099981142,436141799,1658312629,3870010189,2591454956,1170918031,2642575903,1086966153,2273148410,368769775,3948501426,3376891790,200339707,3970805057,1742001331,4255294047,3937382213,3214711843,4154762323,2524082916,1539358875,3266819957,486407649,2928907069,1780885068,1513502316,1094664062,49805301,1338821763,1546925160,4104496465,887481809,150073849,2473685474,1943591083,1395732834,1058346282,201589768,1388824469,1696801606,1589887901,672667696,2711000631,251987210,3046808111,151455502,907153956,2608889883,1038279391,652995533,1764173646,3451040383,2675275242,453576978,2659418909,1949051992,773462580,756751158,2993581788,3998898868,4221608027,4132590244,1295727478,1641469623,3467883389,2066295122,1055122397,1898917726,2542044179,4115878822,1758581177,0,753790401,1612718144,536673507,3367088505,3982187446,3194645204,1187761037,3653156455,1262041458,3729410708,3561770136,3898103984,1255133061,1808847035,720367557,3853167183,385612781,3309519750,3612167578,1429418854,2491778321,3477423498,284817897,100794884,2172616702,4031795360,1144798328,3131023141,3819481163,4082192802,4272137053,3225436288,2324664069,2912064063,3164445985,1211644016,83228145,3753688163,3249976951,1977277103,1663115586,806359072,452984805,250868733,1842533055,1288555905,336333848,890442534,804056259,3781124030,2727843637,3427026056,957814574,1472513171,4071073621,2189328124,1195195770,2892260552,3881655738,723065138,2507371494,2690670784,2558624025,3511635870,2145180835,1713513028,2116692564,2878378043,2206763019,3393603212,703524551,3552098411,1007948840,2044649127,3797835452,487262998,1994120109,1004593371,1446130276,1312438900,503974420,3679013266,168166924,1814307912,3831258296,1573044895,1859376061,4021070915,2791465668,2828112185,2761266481,937747667,2339994098,854058965,1137232011,1496790894,3077402074,2358086913,1691735473,3528347292,3769215305,3027004632,4199962284,133494003,636152527,2942657994,2390391540,3920539207,403179536,3585784431,2289596656,1864705354,1915629148,605822008,4054230615,3350508659,1371981463,602466507,2094914977,2624877800,555687742,3712699286,3703422305,2257292045,2240449039,2423288032,1111375484,3300242801,2858837708,3628615824,84083462,32962295,302911004,2741068226,1597322602,4183250862,3501832553,2441512471,1489093017,656219450,3114180135,954327513,335083755,3013122091,856756514,3144247762,1893325225,2307821063,2811532339,3063651117,572399164,2458355477,552200649,1238290055,4283782570,2015897680,2061492133,2408352771,4171342169,2156497161,386731290,3669999461,837215959,3326231172,3093850320,3275833730,2962856233,1999449434,286199582,3417354363,4233385128,3602627437,974525996],t.t)
B.O=s([4122539820,1601664860,2224250662,1803207698,3058150825,3396537548,2959457099,290435550,878202494,2352652240,1318576508,1793223429,973330243,3164186116,3469542436,583271503,1994290885,2233738654,2625972470,1538124490,2253797126,3792270633,688015199,2742409353,2947754647,967175142,3458667738,948168249,35565442,388163230,228194,2250290728,77237573,1569245941,2237060881,3868557632,83340916,4234173471,2191461428,1757231648,1342032005,3324319646,2222185988,2319298331,1358989346,2958444210,1775721746,3000093791,2359118361,361845948,3284930804,2881306627,3496860700,3971576721,3192448743,3984601134,880925489,3470800199,2898523772,3668038160,1707833117,2357171916,2394059127,89596893,3347682573,1154323646,2471488220,922792235,1581801233,3988648322,506341958,4251219578,694798961,3626957436,2638670227,1589361198,3763779198,98992683,2497134421,1939669920,3446673597,3063634435,1163852284,3617293044,2258416970,2269757793,953263354,1636160037,3027572335,2495343035,2752787784,1913215473,2062370688,3127584442,3503171140,970990354,2218159476,1618531592,2832111420,1928140734,566436770,2588084993,2573391383,3819929838,2869750045,2626484059,1393463014,3516550588,787909644,4114570610,3225053206,1084773638,1231965855,2620459367,2019034226,3046839456,657990850,993559927,1723830842,3562845523,1202592346,613595782,904070230,2653066841,1197807658,1183255407,1824175653,3909719058,3719076398,1501897409,1903298670,1717970162,3746563018,1346074679,2294333915,2018917641,1490360421,2902206621,393638318,3327272177,4219066530,1105815511,736223489,3403261082,1713727535,1848186987,966087493,2059431504,56491956,3258628980,1117631065,525642462,3307733672,58527753,1791698744,520824307,4099810641,3998188091,2332992217,2508243703,1005408668,3165970913,267670146,1035665674,2638409057,1329451623,1536365504,1649919355,2702489600,2338198594,3254661404,297876811,1726510654,2739688808,2342005489,3261263965,4001920762,2859858871,2321720528,3513957162,3242038435,3074726551,1841019549,3244098428,3347451935,496165105,3615916457,127973275,4128943913,1657383865,754783996,3553327833,2257345383,1147292961,635850889,2624904663,3120835316,2814604387,1320265017,1180319434,3188317168,990238154,2001623606,726954682,1201742354,701596621,1347095713,2398462687,3757825981,3796201145,1187851055,3202565684,4071553278,2174589123,897536630,3562642785,614811704,2042909667,142616200,2442310841,685413991,394451948,1324579904,1485740714,2285353222,1371316147,3244619585,3555780054,3155384842,1883992250,110942312,4150405850,3157768841,3770269867,1203849729,842355446,1325431115,2901317819,1896341117,1668966869,2293201211,3069322590,4089857643,2274997656,3263743510,2860464985,2177524687,1123853309,2295880398,916612939,218459091,2032372199,3848026476,1318966061,3204141125,1910948006,2527801873,1586620620,3213544216,3733928145,1725621640,23537158,2201706519,2267224059,3095140082,3519621220,3681970804,3851118236,2305138565,3323205566,3369774469,1611786764,1990505829,3070131886,2758398085,4129518354,2867869270,2208557420,1304130671,2217015224,104363354,4108627137,1031276533,3185984646,398355855,1539012153,151253197,1155282396,1740010218,4260436332,2792816531,3981214449,1377636356,3305455005,934976208,2630652418,2229620009,2058156881,168512375,1779708997,136369265,3792385166,410269756,3091023580,2548952775,2716852508,3006326027,467419818,500767061,3463503922,2769604024,2401843669,663823167,3641555411,2070350412,3306125979,2009103658,96919461,3816262502,1188079354,3013381850,1203070793,2470368328,2916871976,2944690934,2877098996,240841224,3949358665,1583751927,892652906,696102602,1122982766,2251140851,3545577894,3867615817,2408455849,2551993097,1036047730,4194939071,3213294581,816965985,1713479445,1894241382,3183803267,1516663662,905095401,3453704658,3082926831,3603419719,3530394006,3930995178,3369999267,1402768305,2678304754,167317068,1607796952,2739820886,4222563205,774868501,490664821,389452265,3091181249,3092942166,3204539257,2206349330,1732283107,3104804891,3183479149,2087375657,868019301,1991990831,747296149,957318426,1827958056,3286632013,2713901682,3307867152,486167433,3616452484,2751186224,931248610,680237438,1942157022,2822571460,69373494,1281056471,2642034399,228866321,2396847834,610821974,1584818087,3081352097,1280260255,2705553693,2961948930,1034407388,2058665530,3844714956,1968070962,3689369593,1902335042,2822364997,795849060,1069437662,2518551106,3480912247,4088683907,3634295530,3997033679,1248738971,3446163540,741512679,3838763366,1282958895,2571588747,1196189892,634861431,2783808267,13178289,3593910268,566409845,3652244186,1600871887,1619682465,3706925861,1610176268,1664848420,416208110,3241598432,2953098058,1489798064,1565208410,1588864221,2727232210,1658799926,2537147800,3034625060,2246364695,383905985,4188590567,2395181415,123080383,1656385069,4073495987,3422156031,2010659350,2027542480,2100018372,4015344865,3760996852,2373288210,2127362381,2847224630,3409742341,952380427,4099690385,1678283725,4098394211,2162963644,1465820520,972236021,3029248576,3923373343,2399097471,2451897349,2361762324,3132752048,1291745089,815439634,265245359,2774070252,1700946450,1112272011,2061155887,1096951059,2796463155,3096290005,843884440,3532092219,609560740,2588174718,1835577027,2064683966,793361192,1354493027,775785133,1826162467,3790242435,2306580084,833629171,564067787,864710727,990056944,2726037078,3675766673,3235616487,2362768747,1317381554,4205867269,1269186717,1087831683,531226585,2939522539,2910681374,3951889957,2791194200,3150697439,350258560,217534962,2127407915,726507855,638834932],t.t)
B.e1=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,6,7,8,9,10,11,12,13,14,15,16],t.t)
B.Y=s([],t.t)
B.e2=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.at=s([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745],t.t)
B.o=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.d_=s([19,12,13,1,6,1,0,19,13,14,1,7,0,0,20,15,16,1,6,0,0,21,16,17,1,5,0,1,21,18,18,1,5,0,1,21,18,19,3,5,64,2,21,18,19,3,5,64,3,21,19,20,4,5,96,3,21,19,20,4,5,128,4,22,20,21,4,5,128,4,22,21,22,5,5,192,4,22,21,22,6,5,256,4,22,22,23,6,5,512,4,22,22,22,4,5,32,5,22,22,23,5,5,32,5,22,23,23,6,5,32,5,22,22,22,5,5,48,6,23,23,22,5,4,64,6,23,23,22,6,3,64,7,23,24,22,7,3,256,8,25,25,23,7,3,256,8,26,26,24,7,3,512,8,27,27,25,9,3,999,8],t.t)
B.dX=s([18,12,13,1,5,1,0,18,13,14,1,6,0,0,18,14,14,1,5,0,1,18,16,16,1,4,0,1,18,16,17,3,5,64,2,18,17,18,5,5,64,2,18,18,19,3,5,64,3,18,18,19,4,4,96,3,18,18,19,4,4,128,4,18,18,19,5,4,128,4,18,18,19,6,4,192,4,18,18,19,5,4,12,5,18,19,19,7,4,12,5,18,18,19,4,4,16,6,18,18,19,4,3,32,6,18,18,19,6,3,128,6,18,19,19,6,3,128,7,18,19,19,8,3,256,7,18,19,19,6,3,128,8,18,19,19,8,3,256,8,18,19,19,10,3,512,8,18,19,19,12,3,512,8,18,19,19,13,3,999,8],t.t)
B.e0=s([17,12,12,1,5,1,0,17,12,13,1,6,0,0,17,13,15,1,5,0,0,17,15,16,2,5,0,1,17,17,17,2,4,0,1,17,16,17,3,4,64,2,17,16,17,3,4,64,3,17,16,17,3,4,96,4,17,16,17,4,4,128,4,17,16,17,5,4,128,4,17,16,17,6,4,192,4,17,17,17,5,4,8,5,17,18,17,7,4,12,5,17,18,17,3,4,12,6,17,18,17,4,3,32,6,17,18,17,6,3,256,6,17,18,17,6,3,128,7,17,18,17,8,3,256,7,17,18,17,10,3,512,7,17,18,17,5,3,256,8,17,18,17,7,3,512,8,17,18,17,9,3,512,8,17,18,17,11,3,999,8],t.t)
B.ee=s([14,12,13,1,5,1,0,14,14,15,1,5,0,0,14,14,15,1,4,0,0,14,14,15,2,4,0,1,14,14,14,4,4,64,2,14,14,14,3,4,64,3,14,14,14,4,4,64,4,14,14,14,6,4,96,4,14,14,14,8,4,128,4,14,15,14,5,4,8,5,14,15,14,9,4,8,5,14,15,14,3,4,12,6,14,15,14,4,3,24,6,14,15,14,5,3,32,7,14,15,15,6,3,64,7,14,15,15,7,3,256,7,14,15,15,5,3,48,8,14,15,15,6,3,128,8,14,15,15,7,3,256,8,14,15,15,8,3,256,8,14,15,15,8,3,512,8,14,15,15,9,3,512,8,14,15,15,10,3,999,8],t.t)
B.e5=s([B.d_,B.dX,B.e0,B.ee],t.q)
B.au=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.e6=s([4,3,2,2,2,2,2,2,2,2,2,2,2,1,1,1,2,2,2,2,2,2,2,2,2,3,2,1,1,1,1,1,-1,-1,-1,-1],t.t)
B.e8=s([1,4,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.av=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.e9=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.dS=s([4206,u.i,13],t.f)
B.eb=s([B.dS],t.Q)
B.ed=s([6,2,1,1,2,3,4,4,4,3,2],t.t)
B.ef=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.aw=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.ei={"onCreate()V":0,"onTerminate()V":1,"onConfigurationChanged(Landroid/content/res/Configuration;)V":2,"onLowMemory()V":3,"onTrimMemory(I)V":4}
B.eg=new A.ca(B.ei,[1,1,2,1,2],A.c2("ca<m,f>"))
B.ek={c18cefb9815c3a3052c9954aded96f3eb5130cad497e69df8560ef189e4cf987:0,f44038d7d5377762be653d86ef8ac42265f40c94b2f4f264286c60329102a511:1,c28b0da939034ca1bf44eeeaa3b495736e271e9cb4aed354b52af7b88b733905:2,bebe619fbaa6b75638578abe7fd10d0acc26b2cfef180fb30a47dec8fc435cd2:3}
B.eh=new A.ca(B.ek,["4.3.0","4.3.0","4.3.2","4.3.2"],A.c2("ca<m,m>"))
B.el=new A.a0(1,0)
B.es=new A.bF(0,0)
B.et=new A.bF(1,1)
B.ay=new A.bF(3,0)
B.ej={}
B.az=new A.dl(B.ej,0,A.c2("dl<m>"))
B.eu=A.ba("uz")
B.ev=A.ba("l0")
B.ew=A.ba("pk")
B.ex=A.ba("pl")
B.ey=A.ba("f_")
B.ez=A.ba("l5")
B.eA=A.ba("pm")
B.eB=A.ba("y")
B.eC=A.ba("li")
B.eD=A.ba("ib")
B.eE=A.ba("pN")
B.eF=A.ba("aG")
B.eG=new A.fz(!1)
B.P=new A.cT(0,"none")
B.eH=new A.cT(1,"partial")
B.eI=new A.cT(2,"full")
B.J=new A.cT(3,"finish")})();(function staticFields(){$.jE=null
$.aU=A.i([],t.f)
$.mM=null
$.i3=0
$.lg=A.rE()
$.mw=null
$.mv=null
$.o0=null
$.nV=null
$.o7=null
$.kx=null
$.kI=null
$.lV=null
$.jL=A.i([],A.c2("C<n<y>?>"))
$.cZ=null
$.eo=null
$.ep=null
$.lM=!1
$.V=B.u
$.n9=null
$.na=null
$.nb=null
$.nc=null
$.lp=A.jd("_lastQuoRemDigits")
$.lq=A.jd("_lastQuoRemUsed")
$.e0=A.jd("_lastRemUsed")
$.lr=A.jd("_lastRem_nsh")
$.bd=A.qj()
$.nR=null
$.lC=null
$.aC=A.i([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
$.le=!1
$.a9=A.i([4294967295,2147483647,1073741823,536870911,268435455,134217727,67108863,33554431,16777215,8388607,4194303,2097151,1048575,524287,262143,131071,65535,32767,16383,8191,4095,2047,1023,511,255,127,63,31,15,7,3,1,0],t.t)
$.lG=!1})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"uB","ok",()=>A.kz("_$dart_dartClosure"))
s($,"uA","m4",()=>A.kz("_$dart_dartClosure_dartJSInterop"))
s($,"v5","oB",()=>A.hX(0))
s($,"vq","oN",()=>A.i([new J.f2()],A.c2("C<dR>")))
s($,"uL","oo",()=>A.bC(A.ia({
toString:function(){return"$receiver$"}})))
s($,"uM","op",()=>A.bC(A.ia({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"uN","oq",()=>A.bC(A.ia(null)))
s($,"uO","or",()=>A.bC(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"uR","ou",()=>A.bC(A.ia(void 0)))
s($,"uS","ov",()=>A.bC(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"uQ","ot",()=>A.bC(A.mX(null)))
s($,"uP","os",()=>A.bC(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"uU","ox",()=>A.bC(A.mX(void 0)))
s($,"uT","ow",()=>A.bC(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"uW","m7",()=>A.q4())
s($,"vl","oK",()=>A.hX(4096))
s($,"vj","oI",()=>new A.jT().$0())
s($,"vk","oJ",()=>new A.jS().$0())
s($,"uY","m8",()=>A.py(A.U(A.i([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.t))))
s($,"uX","oy",()=>A.hX(0))
s($,"vn","oM",()=>A.pz(0))
s($,"v4","a6",()=>A.bY(0))
s($,"v2","af",()=>A.bY(1))
s($,"v3","mb",()=>A.bY(2))
s($,"v0","ma",()=>$.af().ac(0))
s($,"uZ","m9",()=>A.bY(1e4))
r($,"v1","oA",()=>A.bg("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1))
s($,"v_","oz",()=>A.hX(8))
s($,"vo","hd",()=>A.o5(B.eB))
s($,"uJ","m6",()=>{A.pC()
return $.i3})
s($,"uH","kQ",()=>{var q=new A.fN(A.pw(8))
q.fS()
return q})
s($,"uC","m5",()=>A.pc(B.D.gP(A.dH(A.i([1],t.t))),0,null).getInt8(0)===1?B.i:B.A)
s($,"vc","me",()=>A.be(B.db))
s($,"vb","kR",()=>A.be(B.X))
s($,"va","oE",()=>A.be(B.dh))
s($,"v9","md",()=>A.be(B.au))
s($,"v6","mc",()=>A.be(B.dE))
s($,"vd","mf",()=>A.be(B.dI))
s($,"v8","oD",()=>A.dH(B.df))
s($,"v7","oC",()=>A.dH(B.dB))
s($,"vi","kS",()=>A.dH(B.dN))
s($,"vg","mg",()=>A.dH(B.dO))
s($,"vh","oH",()=>A.lz($.kS(),$.me(),257,286,15))
s($,"vf","oG",()=>A.lz($.mg(),$.kR(),0,30,15))
s($,"ve","oF",()=>A.lz(null,$.oE(),0,19,7))
s($,"uE","om",()=>A.l4(B.ef,!1))
s($,"uD","ol",()=>A.l4(B.e2,!1))
s($,"vu","mj",()=>A.hW(B.da))
s($,"vv","oP",()=>A.hW(B.dF))
s($,"vx","he",()=>A.be(B.e1))
s($,"vy","oQ",()=>A.hW(B.dU))
s($,"vA","ev",()=>A.be(B.ds))
s($,"vB","oR",()=>{var q,p=A.i([],t.t)
for(q=0;q<=31;++q)p.push(B.a.A(1,q))
return A.hW(p)})
s($,"vC","oS",()=>{var q,p=A.i([],t.t)
for(q=0;q<=31;++q)p.push(q)
return A.be(p)})
s($,"vG","mm",()=>A.i([$.oP(),$.oR(),$.oQ()],A.c2("C<ib>")))
s($,"vH","mn",()=>A.i([$.he(),$.oS(),$.ev()],t.a))
s($,"vt","mi",()=>A.qY())
s($,"vD","kT",()=>A.lb(B.e6))
s($,"vE","kU",()=>A.lb(B.e8))
s($,"vF","kV",()=>A.lb(B.dK))
s($,"vw","mk",()=>A.be(B.dc))
s($,"vz","ml",()=>A.be(B.dQ))
s($,"vp","mh",()=>A.dH(B.e_))
s($,"uV","hc",()=>A.qz(0,0))
s($,"uG","on",()=>{var q=new A.i1()
q.fO()
return q})
r($,"vm","oL",()=>A.cQ(255))
s($,"vs","oO",()=>A.cQ(128))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bQ,ArrayBuffer:A.cL,ArrayBufferView:A.dF,DataView:A.dE,Float32Array:A.fe,Float64Array:A.ff,Int16Array:A.fg,Int32Array:A.fh,Int8Array:A.fi,Uint16Array:A.dG,Uint32Array:A.dI,Uint8ClampedArray:A.dJ,CanvasPixelArray:A.dJ,Uint8Array:A.aO})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aj.$nativeSuperclassTag="ArrayBufferView"
A.e7.$nativeSuperclassTag="ArrayBufferView"
A.e8.$nativeSuperclassTag="ArrayBufferView"
A.bR.$nativeSuperclassTag="ArrayBufferView"
A.e9.$nativeSuperclassTag="ArrayBufferView"
A.ea.$nativeSuperclassTag="ArrayBufferView"
A.aN.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$7=function(a,b,c,d,e,f,g){return this(a,b,c,d,e,f,g)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.ue
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()